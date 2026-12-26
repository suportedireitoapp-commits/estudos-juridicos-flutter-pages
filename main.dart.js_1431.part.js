((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Aj,AI,Aa,F,Ak,AJ,AK,AL,A0,R,V,AM,Ab,AN,Al,A1,AO,AP,Am,An,AQ,H,AR,AS,Ac,Ao,Ap,I,W,Aq,AT,Ar,Ad,C={
e7P(d,e,f,g,h,i,j){return new C.UJ(d,j,h,i,g,e,f,null)},
kh(d){var w
switch(d){case"cornell":w=D.dJi
break
case"feynman":w=D.dL8
break
case"sq3r":w=D.dJN
break
case"comparativas":w=D.dLp
break
case"fluxograma":w=D.dJ2
break
case"mapas":w=D.dJl
break
case"palacio":w=D.dIr
break
default:w=D.dJG
break}return w},
kg(d){var w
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
case"palacio":w="palacio"
break
default:w="conceituais"
break}return w},
Dk(d){var w
switch(C.kg(d)){case"cornell":w="Cornell"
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
case"palacio":w="Pal\xe1cio da Mem\xf3ria"
break
default:w="Conceitual"
break}return w},
De(d){var w=d.d
if(w==null)w=""
return new A.ab(A.a([d.a,d.b,d.c,w],x.s),A.erJ(),x.e).a5(0,"|")},
Ac(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.aq(o)<4)return p
try{v=o
u=A.a2(v).i("ab<1,c>")
t=A.I(new A.ab(v,A.erI(),u),u.i("at.E"))
w=t
if(J.w(w,1).length===0||J.w(w,2).length===0)return p
v=J.w(w,0)
u=J.w(w,1)
s=J.w(w,2)
r=J.w(w,3).length===0?p:J.w(w,3)
return new E.hT(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
eu_(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=A3.et8("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.J)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hT("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a5(t,"\n\n"),m,m)},
etk(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a5(t,v,u)}return t},
eBC(d){var w=J.S(d),v=E.iM(w.h(d,"area"))
w=E.b59(w.h(d,"total"))
return new C.lk(v,w==null?0:w)},
e40(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.eJ),h=J.S(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.ag(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.S(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.q(J.a0(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.q(J.a0(t))
i.push(new C.acH(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.q(J.a0(u))
if((s==null?"":s).length!==0){t=t?l:B.b.q(J.a0(u))
i.push(new C.acH(t==null?"":t,""))}}}q=A.a([],x.gG)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.ag(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.w(o,k)
t=t==null?l:B.b.q(J.a0(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.S(o)
s=t.h(o,"topico")
s=s==null?l:B.b.q(J.a0(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.q(J.a0(t))
q.push(new C.aw8(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bI(m,E.f6E(),x.N).bK(0,new C.bfX()))
return new C.bfW(n,i,q,E.iM(h.h(d,j)).length===0?l:E.iM(h.h(d,j)))},
e4E(d){var w="revisao_final",v=new C.blM(),u=J.S(d),t=E.iM(u.h(d,"conceito")),s=E.iM(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.blL(t,s,r,v,E.iM(u.h(d,w)).length===0?null:E.iM(u.h(d,w)))},
ehS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.b9(d,d.gD(d),w.i("b9<b7.E>")),u=x.f,w=w.i("b7.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.S(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cL(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cL(u.a(B.R.bx(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.q(J.a0(l))
if((l==null?"":l)==="cornell"){k=C.e40(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.q(J.a0(p))
if((p==null?"":p)==="feynman"){j=C.e4E(m)
if(!j.gqf())r=j}}}return new C.YP(q,r)},
eZx(d){var w,v,u,t,s=A.K(x.N,x.S)
for(w=J.ag(d);w.t();){v=J.w(w.gC(w),"area")
u=v==null?null:B.b.q(J.a0(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}w=s.$ti.i("by<1,2>")
w=A.eU(new A.by(s,w),new C.dSH(),w.i("L.E"),x.U)
t=A.I(w,A.N(w).i("L.E"))
B.c.bh(t,new C.dSI())
return t},
b6c(){var w=0,v=A.m(x.eP),u,t=2,s=[],r,q,p,o,n,m,l
var $async$b6c=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b5().b
p===$&&A.e()
w=7
return A.b(p.AN("get_resumos_areas_counts",x.z).aH(0,B.bf),$async$b6c)
case 7:r=e
p=J.dB(x.j.a(r),x.P)
p=new A.ab(p,C.eu0(),A.N(p).i("ab<b7.E,lk>")).bK(0,new C.dUI())
o=A.I(p,p.$ti.i("L.E"))
B.c.bh(o,new C.dUJ())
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
return A.b(E.b5C("area",B.GZ),$async$b6c)
case 8:u=l.eZx(e)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6c,v)},
dUk(d){var w=0,v=A.m(x.Z),u,t,s,r
var $async$dUk=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=B.b.q(d)
s=A.a5(s,"%","")
t=A.a5(s,","," ")
if(t.length<2){u=D.ada
w=1
break}s=$.b5().b
s===$&&A.e()
r=J
w=3
return A.b(s.a3("resumos_juridicos").aB(0,"id, area, tema, subtema, ordem_subtema").jr("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").bH(80).aH(0,B.bf),$async$dUk)
case 3:s=r.dB(f,x.P)
s=new A.ab(s,E.eb6(),A.N(s).i("ab<b7.E,hT>")).bK(0,new C.dUl())
s=A.I(s,s.$ti.i("L.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dUk,v)},
dVi(d,e,f,g){var w=0,v=A.m(x.d),u,t,s,r
var $async$dVi=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=$.b5().b
r===$&&A.e()
t=r.a3("resumos_juridicos").aB(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.q(e)
if(r.length!==0)t=t.ab("id",r)
else{if(d.length!==0)t=t.ab("area",d)
if(g.length!==0)t=t.ab("tema",g)
if(f.length!==0)t=t.ab("subtema",f)}r=t.bH(1).ev().aH(0,B.bf)
w=3
return A.b(r,$async$dVi)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.ejd(J.cL(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dVi,v)},
dV4(d){return C.f04(d)},
f04(d){var w=0,v=A.m(x.g6),u,t,s,r
var $async$dV4=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.b5().b
t===$&&A.e()
s=C
r=J
w=3
return A.b(t.a3("resumo_metodologias").aB(0,"metodo, conteudo").ab("resumo_id",d).aH(0,B.bf),$async$dV4)
case 3:u=s.ehS(r.dB(f,x.P))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dV4,v)},
auW(d,e){return C.f2M(d,e)},
f2M(b5,b6){var w=0,v=A.m(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$auW=A.i(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b5().b
b1===$&&A.e()
r=b1
q=r.gaO().e.a
if(q==null)throw A.y(D.bpx)
t=4
w=7
return A.b(r.a3("resumo_metodologias").aB(0,"conteudo").ab("resumo_id",b5.a).ab("metodo",b6).ev().aH(0,B.bf),$async$auW)
case 7:p=b9
b1=p
o=b1==null?null:J.w(b1,"conteudo")
if(x.f.b(o)&&J.ch(o)){b1=J.cL(o,x.N,x.z)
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
b1===$&&A.e()
e=x.N
d=A.a6(["Authorization","Bearer "+q.c],e,e)
a0=x.z
a1=A.a6(["role","system","content","Voc\xea \xe9 um professor de direito muito did\xe1tico. Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos. Retorne apenas JSON puro sem blocos de markdown."],e,a0)
a2=b5.f
if(a2==null)a2=""
a3=a2.length>2e4?B.b.a_(a2,0,2e4):a2
a4="LEGISLA\xc7\xc3O: "+b5.b+" / "+b5.c+" / "+A.n(b5.d)+"\nRESUMO ORIGINAL: "+a3+"\n\n"
w=12
return A.b(b1.kw("assistente-juridica",BH.dVZ(A.a([a1,A.a6(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aH(0,B.ML),$async$auW)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a3(b3)
if(b1 instanceof A.wl){l=b1
if(l.a===403)throw A.y(D.bpz)
if(l.a===429)throw A.y(D.bpy)
throw A.y(D.uV)}else throw A.y(D.uV)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.R.bx(0,n,null)}catch(b7){k=A.a3(b7)
j=A.al(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.w(n,"error")!=null)throw A.y(D.uV)
a5=J.w(n,"choices")
if(x.j.b(a5)){e=J.S(a5)
e=e.gbE(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.w(b1.a(J.eL(a5)),"message")
if(b1.b(a6)){e=J.w(a6,"content")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0){e=J.w(n,"reply")
if(e==null)e=J.w(n,"text")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uV)
e=A.a5(a3,"```json","")
a7=B.b.q(A.a5(e,"```",""))
a8=B.b.cc(a7,"{")
a9=B.b.nP(a7,"}")
b0=B.R.bx(0,a8>=0&&a9>=a8?B.b.a_(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.az(D.uV)
b1=x.N
i=J.cL(b0,b1,x.z)
if(!(b6==="cornell"?!C.e40(i).gqf():!C.e4E(i).gqf()))throw A.y(D.uV)
t=14
w=17
return A.b(r.a3("resumo_metodologias").hC(A.a6(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.aU),"resumo_id,metodo").aH(0,B.dq),$async$auW)
case 17:t=2
w=16
break
case 14:t=13
b4=s.pop()
h=A.a3(b4)
g=A.al(b4)
w=16
break
case 13:w=2
break
case 16:u=i
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$auW,v)},
el0(d,e,f,g,h,i,j,k,l,m){return new C.CA(l,i,j,k,e,g,d,f,h,m,null)},
b5D(d){var w=E.dD(d)
if(B.b.k(w,"lei penal especial"))return D.dJb
if(B.b.k(w,"processual penal"))return D.dKH
if(B.b.k(w,"penal"))return D.dKC
if(B.b.k(w,"processual civil"))return D.dJm
if(B.b.k(w,"civil"))return D.dIp
if(B.b.k(w,"constitucional"))return D.dKu
if(B.b.k(w,"administrativo"))return D.dLn
if(B.b.k(w,"tributario"))return D.dIy
if(B.b.k(w,"processual do trabalho"))return D.dIP
if(B.b.k(w,"trabalho"))return D.dKz
if(B.b.k(w,"empresarial"))return D.dII
if(B.b.k(w,"financeiro"))return D.dJ9
if(B.b.k(w,"previdenciario"))return D.dIA
if(B.b.k(w,"ambiental"))return D.dJk
if(B.b.k(w,"urbanistico"))return D.dLa
if(B.b.k(w,"humanos"))return D.dJ8
if(B.b.k(w,"internacional"))return D.dL7
if(B.b.k(w,"desportivo"))return D.dIt
if(B.b.k(w,"portugues"))return D.dJZ
if(B.b.k(w,"politicas publicas"))return D.dKb
if(B.b.k(w,"formacao"))return D.dJK
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dLm
if(B.b.k(w,"concorrencial"))return D.dLG
return D.dLC},
UJ:function UJ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0g:function b0g(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cWu:function cWu(d){this.a=d},
cWv:function cWv(d){this.a=d},
cWt:function cWt(d,e){this.a=d
this.b=e},
cWw:function cWw(d){this.a=d},
cWs:function cWs(){},
GP:function GP(d,e){this.c=d
this.a=e},
c5V:function c5V(d){this.a=d},
aRI:function aRI(d,e){this.b=d
this.a=e},
a29:function a29(d,e){this.c=d
this.a=e},
a2a:function a2a(d,e){this.c=d
this.a=e},
cbU:function cbU(d){this.a=d},
cbV:function cbV(d){this.a=d},
TS:function TS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aky:function aky(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
cnk:function cnk(d){this.a=d},
cnl:function cnl(d,e){this.a=d
this.b=e},
cnm:function cnm(d){this.a=d},
cno:function cno(d,e){this.a=d
this.b=e},
cnn:function cnn(d){this.a=d},
ML:function ML(d,e){this.a=d
this.b=e},
lk:function lk(d,e){this.a=d
this.b=e},
acH:function acH(d,e){this.a=d
this.b=e},
aw8:function aw8(d,e){this.a=d
this.b=e},
bfW:function bfW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfX:function bfX(){},
K3:function K3(d,e){this.a=d
this.b=e},
blL:function blL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
blM:function blM(){},
YP:function YP(d,e){this.a=d
this.b=e},
dSH:function dSH(){},
dSI:function dSI(){},
dUI:function dUI(){},
dUJ:function dUJ(){},
dUl:function dUl(){},
J3:function J3(d){this.a=d},
aaW:function aaW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
alo:function alo(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
cs_:function cs_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crZ:function crZ(d){this.a=d},
cs0:function cs0(d){this.a=d},
crO:function crO(d,e){this.a=d
this.b=e},
crP:function crP(d){this.a=d},
crN:function crN(d,e){this.a=d
this.b=e},
csf:function csf(d,e){this.a=d
this.b=e},
csg:function csg(d,e){this.a=d
this.b=e},
cs1:function cs1(d,e){this.a=d
this.b=e},
cs2:function cs2(d,e){this.a=d
this.b=e},
cs3:function cs3(d){this.a=d},
cs7:function cs7(d,e){this.a=d
this.b=e},
cs8:function cs8(d,e,f){this.a=d
this.b=e
this.c=f},
cs9:function cs9(d,e){this.a=d
this.b=e},
csa:function csa(d){this.a=d},
cs5:function cs5(d){this.a=d},
cs6:function cs6(d){this.a=d},
cs4:function cs4(d){this.a=d},
crY:function crY(d,e,f){this.a=d
this.b=e
this.c=f},
crX:function crX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cse:function cse(d,e){this.a=d
this.b=e},
csc:function csc(d,e){this.a=d
this.b=e},
csd:function csd(d){this.a=d},
csb:function csb(d){this.a=d},
csj:function csj(){},
csk:function csk(d){this.a=d},
csl:function csl(d){this.a=d},
csm:function csm(d,e){this.a=d
this.b=e},
csi:function csi(d,e){this.a=d
this.b=e},
csn:function csn(){},
csp:function csp(d){this.a=d},
cso:function cso(d){this.a=d},
crV:function crV(){},
crW:function crW(d){this.a=d},
csq:function csq(){},
csh:function csh(d){this.a=d},
crS:function crS(d){this.a=d},
crR:function crR(d){this.a=d},
crT:function crT(d){this.a=d},
crQ:function crQ(d){this.a=d},
crU:function crU(d){this.a=d},
amw:function amw(d,e,f){this.c=d
this.d=e
this.a=f},
aVm:function aVm(){this.d=!1
this.c=this.a=null},
cEg:function cEg(d){this.a=d},
cEf:function cEf(d){this.a=d},
aKe:function aKe(d,e,f){this.c=d
this.d=e
this.a=f},
bZV:function bZV(d){this.a=d},
bZX:function bZX(d,e){this.a=d
this.b=e},
bZW:function bZW(){},
bZY:function bZY(){},
bZZ:function bZZ(){},
c__:function c__(){},
c_0:function c_0(){},
c_1:function c_1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
CA:function CA(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aqk:function aqk(d,e,f,g,h,i,j,k){var _=this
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
_.c=_.a=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=null},
dDD:function dDD(){},
dDE:function dDE(){},
dDa:function dDa(){},
dCQ:function dCQ(){},
dCR:function dCR(){},
dCS:function dCS(d,e){this.a=d
this.b=e},
dCT:function dCT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dDm:function dDm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dCY:function dCY(){},
dCZ:function dCZ(){},
dD_:function dD_(){},
dD5:function dD5(){},
dD6:function dD6(){},
dD7:function dD7(){},
dD4:function dD4(d,e){this.a=d
this.b=e},
dCW:function dCW(d){this.a=d},
dCX:function dCX(d,e){this.a=d
this.b=e},
dCK:function dCK(){},
dDC:function dDC(d){this.a=d},
dCM:function dCM(d,e){this.a=d
this.b=e},
dCN:function dCN(d,e){this.a=d
this.b=e},
dCO:function dCO(){},
dCP:function dCP(d){this.a=d},
dCe:function dCe(d,e){this.a=d
this.b=e},
dCf:function dCf(d,e,f){this.a=d
this.b=e
this.c=f},
dCg:function dCg(d,e){this.a=d
this.b=e},
dCh:function dCh(){},
dCi:function dCi(d){this.a=d},
dD8:function dD8(d){this.a=d},
dCG:function dCG(d,e){this.a=d
this.b=e},
dCH:function dCH(d){this.a=d},
dCI:function dCI(d){this.a=d},
dCJ:function dCJ(d,e){this.a=d
this.b=e},
dD1:function dD1(d){this.a=d},
dD2:function dD2(d,e){this.a=d
this.b=e},
dD3:function dD3(d,e,f){this.a=d
this.b=e
this.c=f},
dCD:function dCD(d,e,f){this.a=d
this.b=e
this.c=f},
dCC:function dCC(d,e,f){this.a=d
this.b=e
this.c=f},
dCB:function dCB(){},
dCz:function dCz(d){this.a=d},
dCA:function dCA(d){this.a=d},
dCx:function dCx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dCw:function dCw(d){this.a=d},
dCy:function dCy(){},
dDl:function dDl(d,e){this.a=d
this.b=e},
dDi:function dDi(d){this.a=d},
dDj:function dDj(d){this.a=d},
dDk:function dDk(d){this.a=d},
dCl:function dCl(d,e,f){this.a=d
this.b=e
this.c=f},
dCk:function dCk(d,e){this.a=d
this.b=e},
dCj:function dCj(d,e,f){this.a=d
this.b=e
this.c=f},
dCv:function dCv(d){this.a=d},
dCu:function dCu(d){this.a=d},
dCs:function dCs(){},
dCt:function dCt(){},
dCr:function dCr(d){this.a=d},
dCp:function dCp(d){this.a=d},
dCq:function dCq(d){this.a=d},
dCn:function dCn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dCm:function dCm(d,e,f){this.a=d
this.b=e
this.c=f},
dCo:function dCo(d,e,f){this.a=d
this.b=e
this.c=f},
dD9:function dD9(d){this.a=d},
dD0:function dD0(d,e,f){this.a=d
this.b=e
this.c=f},
dCF:function dCF(d){this.a=d},
dCE:function dCE(d,e){this.a=d
this.b=e},
dDb:function dDb(d,e){this.a=d
this.b=e},
dDd:function dDd(d){this.a=d},
dDv:function dDv(d){this.a=d},
dDw:function dDw(d){this.a=d},
dDt:function dDt(d){this.a=d},
dDu:function dDu(d,e){this.a=d
this.b=e},
dDs:function dDs(d,e){this.a=d
this.b=e},
dDr:function dDr(){},
dDq:function dDq(d){this.a=d},
dDh:function dDh(d){this.a=d},
dDg:function dDg(d){this.a=d},
dDf:function dDf(d,e){this.a=d
this.b=e},
dDe:function dDe(d,e,f){this.a=d
this.b=e
this.c=f},
dCL:function dCL(d,e){this.a=d
this.b=e},
dDc:function dDc(){},
dCU:function dCU(d,e,f){this.a=d
this.b=e
this.c=f},
dDp:function dDp(d,e){this.a=d
this.b=e},
dDn:function dDn(d){this.a=d},
dDo:function dDo(d,e){this.a=d
this.b=e},
dDy:function dDy(d,e,f){this.a=d
this.b=e
this.c=f},
dDz:function dDz(){},
dDA:function dDA(d){this.a=d},
dDx:function dDx(d,e){this.a=d
this.b=e},
dDB:function dDB(d,e){this.a=d
this.b=e},
dCV:function dCV(d,e,f){this.a=d
this.b=e
this.c=f},
f8Z(d,e,f){var w,v,u,t,s,r=E.b5P(d,e)
if(r==null)return null
w=E.dD(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
if(E.dD(s.a)===w)return s}return null},
euJ(d){var w,v,u="process",t=E.dD(d),s=A.a5(t," ","-")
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
f3G(d){var w
if(!x.f.b(d))return null
w=AB.edO(J.cL(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.c1(w.c,0,new C.dYk())===0?null:w},
err(d,e){var w,v=C.euJ(d),u=$.a4y.I(0,v)
if(u!=null){$.a4y.n(0,v,u)
return A.dC(u,x.K)}w=$.e95.h(0,v)
if(w==null){w=new C.dV3(e,d,v).$0()
$.e95.n(0,v,w)}return w},
f1G(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.q(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.q(p).length!==0}else p=!1
if(p)return q}o=E.dD(g)
n=E.dD(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.J)(l),++u){m=l[u]
if(E.dD(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.J)(v),++r){q=v[r]
if(E.dD(q.b)===n){s=q.d
s=s!=null&&B.b.q(s).length!==0}else s=!1
if(s)return q}}return null},
dUR(d,e,f,g){var w=0,v=A.m(x.cK),u,t
var $async$dUR=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.err(d,null),$async$dUR)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.f1G(t,e,f,g)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dUR,v)},
f_w(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.dD(e)
if(i.length===0)return D.FZ
w=A.a([],x.a)
for(v=J.ag(d);v.t();){u=v.gC(v)
t=u.a
s=E.dD(t)
if(A.dn(s,i,0))w.push(new C.yX(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.J)(u),++r){q=u[r]
p=q.a
o=E.dD(p)
if(A.dn(o,i,0))w.push(new C.yX(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){l=o[m]
k=l.b
j=E.dD(k)
if(A.dn(j,i,0))w.push(new C.yX(t,p,k,l.a))
if(w.length>=80)return w}}}return A.bV(w,0,A.cu(80,"count",x.S),x.g).bv(0)},
dYk:function dYk(){},
dYj:function dYj(){},
dV3:function dV3(d,e,f){this.a=d
this.b=e
this.c=f},
yX:function yX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6z(d,e,f,g){return C.f1S(d,e,f,g)},
f1S(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b6z=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f2N(e,f)
p=$.rY()
o=A.a([A6.T3(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.a_(g,0,g.length-4)
w=6
return A.b(p.hE(0,X.tJ(n,o,m,m)),$async$b6z)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a3(k)
q=A.al(k)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b6z,v)},
epF(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.U("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eXZ(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.epF(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.q(w[u]),A.U("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f2N(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.15 0.39 0.92",b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.J)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dXn(s)
q=t.x
if(q==null)q="Art. "+t.a+"\xba"
r.$7("METODO CORNELL, "+b8.toUpperCase()+", "+q.toUpperCase(),10,!0,a9,a8,0,92)
r.$7(t.b,20,!0,b0,a8,6,46)
r.$7("Texto da lei",11,!0,b0,b1,14,88)
r.$7(t.c,11,!1,b2,b1,4,88)
r.$7("Perguntas",12,!0,a9,a8,16,88)
for(q=t.d,p=0;p<q.length;p=o){o=p+1
r.$7(""+o+". "+q[p],11,!0,b0,a8,5,88)}r.$7("Anotacoes",12,!0,a9,a8,16,88)
for(q=t.e,n=q.length,m=0;m<q.length;q.length===n||(0,A.J)(q),++m)r.$7("- "+q[m],11,!1,b2,a8,5,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.f,n=q.length,m=0;m<q.length;q.length===n||(0,A.J)(q),++m)r.$7("- "+q[m],11,!1,b2,b3,4,88)
r.$7("Sintese Cornell",11,!0,b4,b5,16,88)
r.$7(t.r,11,!1,b2,b5,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b4,b5,6,88)
r.$7("Estudos Juridicos, Resumos Cornell",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.J)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b6.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.py([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dXo(),x.E).a5(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.ez("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n0.12 0.23 0.54 rg 0 796 595 4 re f\n"
for(q=b6[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.J)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.k.aZ(a2-4,1)+" 515 "+B.k.aZ(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.k.aZ(a2,1)
a3=C.epF(f)
a3=A.a5(a3,"\\","\\\\")
a3=A.a5(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a5(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fz.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.p(0)+"endstream")}a4=new A.CT($.xK())
a5=new C.dXp(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aP(B.m.p(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qd()},
DF:function DF(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aHL:function aHL(d){this.a=d},
bL1:function bL1(d){this.a=d},
bL2:function bL2(d,e){this.a=d
this.b=e},
bL0:function bL0(d){this.a=d},
IX:function IX(d,e,f){this.c=d
this.d=e
this.a=f},
aRs:function aRs(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
ck5:function ck5(d){this.a=d},
ck6:function ck6(d){this.a=d},
ck4:function ck4(d){this.a=d},
ck7:function ck7(d,e,f){this.a=d
this.b=e
this.c=f},
ck3:function ck3(d,e){this.a=d
this.b=e},
ck2:function ck2(d,e){this.a=d
this.b=e},
dXn:function dXn(d){this.a=d},
dXo:function dXo(){},
dXp:function dXp(d){this.a=d},
b6A(d,e,f,g){return C.f1T(d,e,f,g)},
f1T(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b6A=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f2O(e,f)
p=$.rY()
o=A.a([A6.T3(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.a_(g,0,g.length-4)
w=6
return A.b(p.hE(0,X.tJ(n,o,m,m)),$async$b6A)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a3(k)
q=A.al(k)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b6A,v)},
epE(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.U("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eXY(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.epE(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.q(w[u]),A.U("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f2O(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.57 0.25 0.05",b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.J)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dXq(s)
q=t.z
if(q==null)q="Art. "+t.a+"\xba"
r.$7("METODO FEYNMAN, "+b6.toUpperCase()+", "+q.toUpperCase(),10,!0,a9,a8,0,92)
r.$7(t.b,20,!0,a9,a8,6,46)
r.$7("Texto da lei",11,!0,a9,b0,14,88)
r.$7(t.c,11,!1,b1,b0,4,88)
r.$7("1. Explique simples",12,!0,a9,a8,16,88)
r.$7(t.d,11,!1,b1,a8,4,88)
r.$7("2. Analogia do dia a dia",12,!0,a9,a8,14,88)
r.$7(t.e,11,!1,b1,a8,4,88)
r.$7("3. Exemplo resolvido",12,!0,a9,a8,14,88)
r.$7(t.f,11,!1,b1,a8,4,88)
r.$7("4. Lacunas, onde trava",12,!0,a9,a8,14,88)
for(q=t.r,p=q.length,o=0;o<q.length;q.length===p||(0,A.J)(q),++o)r.$7("- "+q[o],11,!1,b1,a8,5,88)
r.$7("5. Ensine de volta, sem olhar",11,!0,"0.60 0.20 0.07",b2,16,88)
for(q=t.w,n=0;n<q.length;n=m){m=n+1
r.$7(""+m+". "+q[n],11,!0,b1,b2,5,88)}r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.x,p=q.length,o=0;o<q.length;q.length===p||(0,A.J)(q),++o)r.$7("- "+q[o],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.y,11,!0,a9,b0,14,88)
r.$7("Estudos Juridicos, Resumos Feynman",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,o=0;o<s.length;s.length===q||(0,A.J)(s),++o){p=s[o].a
if(k-(p[1]*1.45+p[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=p[5]
i=p[1]
k-=j+i
l.push(new A.py([p[0],i,p[2],p[3],p[4],k]))
k-=p[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(n=0;n<b4.length;++n)v.push(5+n*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dXr(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(n=0;n<b4.length;){h.push(y.s+(v[n]+1)+" 0 R >>")
g=new A.ez("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n0.57 0.25 0.05 rg 0 796 595 4 re f\n"
for(q=b4[n],p=q.length,u=0;u<q.length;q.length===p||(0,A.J)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.k.aZ(a2-4,1)+" 515 "+B.k.aZ(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.k.aZ(a2,1)
a3=C.epE(f)
a3=A.a5(a3,"\\","\\\\")
a3=A.a5(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a5(a3,")","\\)")+") Tj ET\n"
g.a+=j}++n
q=g.a+=y.x+n+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fz.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.p(0)+"endstream")}a4=new A.CT($.xK())
a5=new C.dXs(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(n=0;n<h.length;n=m){a6.push(a4.gD(0))
m=n+1
a5.$1(""+m+" 0 obj\n"+h[n]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aP(B.m.p(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qd()},
DG:function DG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
aHM:function aHM(d){this.a=d},
bL4:function bL4(d){this.a=d},
bL5:function bL5(d,e){this.a=d
this.b=e},
bL3:function bL3(d){this.a=d},
IY:function IY(d,e,f){this.c=d
this.d=e
this.a=f},
aRv:function aRv(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
ckG:function ckG(d){this.a=d},
ckH:function ckH(d){this.a=d},
ckF:function ckF(d){this.a=d},
ckI:function ckI(d,e,f){this.a=d
this.b=e
this.c=f},
ckE:function ckE(d,e){this.a=d
this.b=e},
ckD:function ckD(d,e){this.a=d
this.b=e},
ckC:function ckC(d,e){this.a=d
this.b=e},
ckB:function ckB(d,e){this.a=d
this.b=e},
dXq:function dXq(d){this.a=d},
dXr:function dXr(){},
dXs:function dXs(d){this.a=d},
b6B(d,e,f,g){return C.f1U(d,e,f,g)},
f1U(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b6B=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f2P(e,f)
p=$.rY()
o=A.a([A6.T3(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.a_(g,0,g.length-4)
w=6
return A.b(p.hE(0,X.tJ(n,o,m,m)),$async$b6B)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a3(k)
q=A.al(k)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b6B,v)},
epD(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.U("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eXX(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.epD(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.q(w[u]),A.U("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f2P(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="0.25 0.38 0.07",b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.J)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dXt(s)
q=t.x
if(q==null)q="Art. "+t.a+"\xba"
r.$7("FLUXOGRAMA, "+b6.toUpperCase()+", "+q.toUpperCase(),10,!0,b0,a9,0,92)
r.$7(t.b,20,!0,b0,a9,6,46)
r.$7("Fluxo de decisao",12,!0,b0,a9,16,88)
for(q=t.e,p=0;p<q.length;){o=q[p]
r.$7("v",11,!0,b0,a9,2,88);++p
r.$7(""+p+". "+o.a,11,!0,b1,"1.00 0.98 0.92",4,88)
n=o.d
if(n==null)n=b2
r.$7("SIM, "+o.b+": "+n,11,!1,b1,"0.95 0.99 0.88",5,88)
n=o.e
if(n==null)n=b2
r.$7("NAO, "+o.c+": "+n,11,!1,b1,b3,5,88)}r.$7("Exemplo percorrendo o fluxo",12,!0,b0,a9,16,88)
r.$7(t.f,11,!1,b1,a9,4,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.r,n=q.length,m=0;m<q.length;q.length===n||(0,A.J)(q),++m)r.$7("- "+q[m],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b0,"0.97 1.00 0.93",14,88)
r.$7("Estudos Juridicos, Resumos Fluxograma",9,!1,"0.42 0.45 0.50",a9,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.J)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.py([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b4.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dXu(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b4.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.ez("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n0.25 0.38 0.07 rg 0 796 595 4 re f\n"
for(q=b4[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.J)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.k.aZ(a2-4,1)+" 515 "+B.k.aZ(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.k.aZ(a2,1)
a3=C.epD(f)
a3=A.a5(a3,"\\","\\\\")
a3=A.a5(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a5(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fz.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.p(0)+"endstream")}a4=new A.CT($.xK())
a5=new C.dXv(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=a7){a6.push(a4.gD(0))
a7=p+1
a5.$1(""+a7+" 0 obj\n"+h[p]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aP(B.m.p(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.qd()},
q9:function q9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ui:function ui(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
aHN:function aHN(d){this.a=d},
bL7:function bL7(d){this.a=d},
bL8:function bL8(d,e){this.a=d
this.b=e},
bL6:function bL6(d){this.a=d},
Eo:function Eo(d,e,f){this.c=d
this.d=e
this.a=f},
akp:function akp(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
ckP:function ckP(){},
ckO:function ckO(d){this.a=d},
ckK:function ckK(d){this.a=d},
ckL:function ckL(d,e){this.a=d
this.b=e},
ckJ:function ckJ(d,e){this.a=d
this.b=e},
ckM:function ckM(d,e){this.a=d
this.b=e},
ckN:function ckN(d){this.a=d},
ckQ:function ckQ(d){this.a=d},
ckS:function ckS(d,e,f){this.a=d
this.b=e
this.c=f},
ckR:function ckR(d){this.a=d},
ckT:function ckT(d){this.a=d},
ckU:function ckU(d,e,f){this.a=d
this.b=e
this.c=f},
ckV:function ckV(d){this.a=d},
ckW:function ckW(d){this.a=d},
ckX:function ckX(d,e,f){this.a=d
this.b=e
this.c=f},
dXt:function dXt(d){this.a=d},
dXu:function dXu(){},
dXv:function dXv(d){this.a=d},
jX(d){var w,v=B.b.q(d==null?"":d)
v=A.a5(v.toLowerCase(),"\xe1","a")
v=A.a5(v," ","_")
w=A.a5(v,"-","_")
A:{if("cornell"===w){v="cornell"
break A}if("feynman"===w){v="feynman"
break A}if("sq3r"===w){v="sq3r"
break A}if("comparativas"===w||"comparativa"===w||"tabelas_comparativas"===w){v="comparativas"
break A}if("fluxograma"===w||"fluxogramas"===w){v="fluxograma"
break A}if("mapas"===w||"mapa"===w||"mapas_mentais"===w||"mapa_mental"===w){v="mapas"
break A}if("palacio"===w||"palacio_da_memoria"===w||"palacio_memoria"===w){v="palacio"
break A}v="conceituais"
break A}return v},
Ad(d){var w
switch(C.jX(d)){case"cornell":w="Cornell"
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
case"palacio":w="Pal\xe1cio da Mem\xf3ria"
break
default:w="Conceitual"
break}return w},
Hx(d){var w
switch(C.jX(d)){case"cornell":w=B.bl
break
case"feynman":w=B.ar
break
case"sq3r":w=B.ft
break
case"comparativas":w=T.oZ
break
case"fluxograma":w=B.dS
break
case"mapas":w=B.np
break
case"palacio":w=B.mb
break
default:w=B.an
break}return w},
esF(d){var w
switch(C.jX(d)){case"cornell":w=L.EL
break
case"feynman":w=B.mp
break
case"sq3r":w=D.bsj
break
case"comparativas":w=BL.EK
break
case"fluxograma":w=BF.im
break
case"mapas":w=B.fX
break
case"palacio":w=D.bsP
break
default:w=B.aU
break}return w},
vL(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
eX7(d){var w,v,u=x.f
if(u.b(d))return J.cL(d,x.N,x.z)
if(typeof d=="string"&&B.b.q(d).length!==0)try{w=B.R.bx(0,d,null)
if(u.b(w)){u=J.cL(w,x.N,x.z)
return u}if(typeof w=="string"&&B.b.q(w).length!==0){u=A.a6(["texto",w],x.N,x.z)
return u}}catch(v){u=A.a6(["texto",B.b.q(d)],x.N,x.z)
return u}return B.bN},
dPH(d){var w,v,u=x.j
if(u.b(d))return d
if(typeof d=="string"&&B.b.q(d).length!==0)try{w=B.R.bx(0,d,null)
if(u.b(w))return w}catch(v){u=new A.ab(A.a(d.split("\n"),x.s),new C.dPI(),x.e).bK(0,new C.dPJ())
u=A.I(u,u.$ti.i("L.E"))
return u}if(d==null)return B.d5
return[d]},
a4I(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.a([],x.s)
for(w=J.ag(C.dPH(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s)){r=J.cL(s,u,t)
q=r.h(0,"texto")
if(q==null)q=r.h(0,"conteudo")
if(q==null)q=r.h(0,"resposta")
if(q==null)q=r.h(0,"explicacao")
if(q==null)q=r.h(0,"descricao")
p=q==null?m:B.b.q(J.a0(q))
if(p==null)p=""
q=r.h(0,"titulo")
if(q==null)q=r.h(0,"topico")
if(q==null)q=r.h(0,"nome")
o=q==null?m:B.b.q(J.a0(q))
if(o==null)o=""
q=o.length!==0
if(q&&p.length!==0)l.push(o+": "+p)
else if(p.length!==0)l.push(p)
else if(q)l.push(o)}else{q=s==null
n=q?m:B.b.q(J.a0(s))
if((n==null?"":n).length!==0){q=q?m:B.b.q(J.a0(s))
l.push(q==null?"":q)}}}return l},
eX8(d){var w,v,u,t,s,r=A.a([],x.t)
for(w=J.ag(C.dPH(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s))r.push(J.cL(s,u,t))}return r},
bJ3(d,e){var w,v,u,t,s,r,q,p,o,n=J.S(d),m=C.eX7(n.h(d,"conteudo")),l=n.h(d,"artigo_id")
l=C.vL(l==null?n.h(d,"id"):l)
w=n.h(d,"lei_slug")
w=C.vL(w==null?n.h(d,"slug"):w)
v=n.h(d,"numero_canonico")
if(v==null)v=n.h(d,"numero")
v=C.vL(v==null?n.h(d,"artigo_numero"):v)
u=C.jX(C.vL(n.h(d,"metodo")))
t=C.vL(n.h(d,"titulo"))
s=n.h(d,"frase_guardar")
if(s==null)s=n.h(d,"frase_para_guardar")
s=C.vL(s==null?n.h(d,"frase"):s)
r=C.a4I(n.h(d,"pegadinhas"))
q=new C.bJ4().$1(n.h(d,"aplicavel"))
p=n.h(d,"motivo_nao_aplicavel")
if(p==null)p=n.h(d,"motivo")
p=C.vL(p==null?n.h(d,"nao_aplicavel_motivo"):p)
o=n.h(d,"versao_padrao")
n=C.vL(o==null?n.h(d,"versao"):o)
o=e&&m.gbE(m)
return new C.mq(l,w.toLowerCase(),v,u,t,s,r,q,p,m,n,o)},
f0y(d,e){var w,v="^\\D*\\d+"
if(d.guD()!==e.guD())return B.m.ad(d.guD(),e.guD())
w=d.c
if(B.b.q(B.b.cD(w,A.U(v,!0,!1,!1,!1),"")).length===0&&B.b.q(B.b.cD(e.c,A.U(v,!0,!1,!1,!1),"")).length!==0)return-1
if(B.b.q(B.b.cD(w,A.U(v,!0,!1,!1,!1),"")).length!==0&&B.b.q(B.b.cD(e.c,A.U(v,!0,!1,!1,!1),"")).length===0)return 1
return B.b.ad(w,e.c)},
e4W(d,e,f,g,h,i,j,k,l,m){return new C.aB_(f,g,j,m,k,l,i,e,d,h,null)},
dPI:function dPI(){},
dPJ:function dPJ(){},
mq:function mq(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
bJ4:function bJ4(){},
bJ5:function bJ5(){},
bJ6:function bJ6(){},
bJ7:function bJ7(d){this.a=d},
bJ8:function bJ8(){},
bJ9:function bJ9(){},
bJa:function bJa(){},
OW:function OW(d){this.a=d},
bOy:function bOy(){},
bOA:function bOA(){},
bOB:function bOB(){},
bOz:function bOz(){},
aeD:function aeD(d,e){this.c=d
this.a=e},
aZe:function aZe(){var _=this
_.f=_.e=_.d=null
_.r=""
_.c=_.a=_.w=null},
cM1:function cM1(d,e){this.a=d
this.b=e},
cM6:function cM6(d,e){this.a=d
this.b=e},
cM5:function cM5(d,e){this.a=d
this.b=e},
cM7:function cM7(d){this.a=d},
cM4:function cM4(d,e){this.a=d
this.b=e},
cM8:function cM8(d,e,f){this.a=d
this.b=e
this.c=f},
cM3:function cM3(d,e){this.a=d
this.b=e},
cM9:function cM9(d){this.a=d},
cM2:function cM2(d){this.a=d},
RT:function RT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b07:function b07(d){var _=this
_.d=d
_.e=!0
_.f=null
_.r=""
_.c=_.a=_.w=null},
cVe:function cVe(d){this.a=d},
cVf:function cVf(d,e){this.a=d
this.b=e},
cVg:function cVg(d,e){this.a=d
this.b=e},
cVh:function cVh(d){this.a=d},
cVd:function cVd(d,e){this.a=d
this.b=e},
cVj:function cVj(){},
cVk:function cVk(d){this.a=d},
cVl:function cVl(d){this.a=d},
cVi:function cVi(d,e){this.a=d
this.b=e},
cVm:function cVm(d){this.a=d},
cVn:function cVn(d,e){this.a=d
this.b=e},
Sa:function Sa(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apF:function apF(){var _=this
_.d=null
_.e=!0
_.c=_.a=_.f=null},
dd1:function dd1(d){this.a=d},
dd2:function dd2(d,e){this.a=d
this.b=e},
dd3:function dd3(d,e){this.a=d
this.b=e},
dd4:function dd4(d){this.a=d},
dd5:function dd5(d){this.a=d},
aB1:function aB1(d,e,f){this.c=d
this.d=e
this.a=f},
bnm:function bnm(d){this.a=d},
aB_:function aB_(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.a=n},
bnh:function bnh(d){this.a=d},
ck:function ck(d,e,f){this.a=d
this.b=e
this.c=f},
enx(d,e,f,g,h,i,j,k){return new C.aZd(d,f,g,k,i,e,j,h,null)},
emB(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aRq(e,f,g,h,p,d,k,l,o,m,n,i,j,null)},
b4S(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)},
eom(d){var w,v,u,t=null,s=x.p,r=A.a([],s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=d[v]
r.push(new A.B(B.bm,A.F(A.a([A.v(t,t,B.h,t,t,new A.t(B.dR,t,t,t,t,t,B.af),t,7,t,G.nG,t,t,t,7),B.ah,new A.aQ(1,B.P,A.d(u,t,t,t,t,t,D.q3,t,t,t),t)],s),B.n,t,B.d,B.e,0,t),t))}return C.b4S(B.eZ,D.Lo,B.dR,r,"Pegadinhas de prova")},
eol(d,e,f,g){var w=null
return C.b4S(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a4t(d,e,f,g){return C.eVe(d,e,f,g)},
eVe(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a4t=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.rY()
p=A.a([A6.T3(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.a_(f,0,f.length-4)
w=6
return A.b(q.hE(0,X.tJ(o,p,n,n)),$async$a4t)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a3(l)
r=A.al(l)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a4t,v)},
epC(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.U("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eXW(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.epC(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.q(w[u]),A.U("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
esv(d,e){var w,v,u,t,s,r,q,p,o,n,m="0.08 0.37 0.45",l="0.98 0.98 0.98",k="0.12 0.16 0.22",j="1.00 0.95 0.95",i=A.a([],x.I)
for(w=d.length,v=x.s,u=x.R,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=new C.akv("0.03 0.57 0.70",m,A.a([],u))
q=s.z
if(q==null)q="Art. "+s.a+"\xba"
r.DW(0,"SQ3R, "+e.toUpperCase()+", "+q.toUpperCase(),10,!0,m,null,0,92)
r.DW(0,s.b,20,!0,m,null,6,46)
r.kS(0,"Texto da lei",11,!0,m,l,14)
r.kS(0,s.c,11,!1,k,l,4)
p=new C.dXy(r)
p.$3(1,"Explorar",A.a([s.d],v))
p.$4$numerado(2,"Perguntar",s.e,!0)
p.$3(3,"Ler",s.f)
p.$4$numerado(4,"Recitar sem olhar",s.r,!0)
p.$3(5,"Revisar",s.w)
r.kS(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",j,16)
for(q=s.x,o=q.length,n=0;n<q.length;q.length===o||(0,A.J)(q),++n)r.kS(0,"- "+q[n],11,!1,k,j,4)
r.kS(0,"Frase para guardar: "+s.y,11,!0,m,"0.93 0.99 1.00",14)
r.DW(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
i.push(r)}return C.epR(i)},
esu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l="0.62 0.09 0.30",k=null,j="0.98 0.98 0.98",i="0.12 0.16 0.22",h="0.99 0.95 0.97",g="1.00 0.95 0.95",f=A.a([],x.I)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
s=new C.akv("0.86 0.15 0.47",l,A.a([],v))
r=t.y
if(r==null)r="Art. "+t.a+"\xba"
s.DW(0,"TABELAS COMPARATIVAS, "+e.toUpperCase()+", "+r.toUpperCase(),10,!0,l,k,0,92)
s.DW(0,t.b,20,!0,l,k,6,46)
s.kS(0,"Texto da lei",11,!0,l,j,14)
s.kS(0,t.c,11,!1,i,j,4)
r=t.d
q=t.e
s.kS(0,r+"  x  "+q,12,!0,l,h,16)
for(p=t.f,o=p.length,r+=": ",q+=": ",n=0;n<p.length;p.length===o||(0,A.J)(p),++n){m=p[n]
s.kS(0,m.a.toUpperCase(),11,!0,l,h,12)
s.kS(0,r+m.b,11,!1,i,k,4)
s.kS(0,q+m.c,11,!1,i,"1.00 0.98 0.92",4)}s.kS(0,"Conclusao da comparacao",12,!0,l,h,16)
s.kS(0,t.r,11,!1,i,h,4)
s.kS(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",g,16)
for(r=t.w,q=r.length,n=0;n<r.length;r.length===q||(0,A.J)(r),++n)s.kS(0,"- "+r[n],11,!1,i,g,4)
s.kS(0,"Frase para guardar: "+t.x,11,!0,l,h,14)
s.DW(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",k,18,100)
f.push(s)}return C.epR(f)},
epR(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.aX)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.J)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.J)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aJ(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.py([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aJ(s,p,o))}if(b2.length===0)b2.push(new A.aJ(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.X
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dQs(),x.E).a5(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.ez("")
d.a=b1
r=b1+(f.b+" rg 0 800 595 42 re f\n")
d.a=r
d.a=r+(f.c+" rg 0 796 595 4 re f\n")
for(r=e.length,u=0;u<e.length;e.length===r||(0,A.J)(e),++u){q=e[u].a
a0=q[0]
a1=q[1]
a2=q[2]
a3=q[3]
a4=q[4]
a5=q[5]
if(a0.length===0)continue
if(a4!=null){q=a4+" rg 40 "+B.k.aZ(a5-4,1)+" 515 "+B.k.aZ(a1*1.45,1)+" re f\n"
d.a+=q}q=a2?"F2":"F1"
p=B.k.aZ(a5,1)
o=C.epC(a0)
o=A.a5(o,"\\","\\\\")
o=A.a5(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a5(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fz.bL(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.p(0)+"endstream")}a6=new A.CT($.xK())
a7=new C.dQt(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.J)(a8),++u)a7.$1(B.b.aP(B.m.p(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.qd()},
DH:function DH(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
jG:function jG(d,e,f){this.a=d
this.b=e
this.c=f},
DE:function DE(d,e,f,g,h,i,j,k,l,m){var _=this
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
aHO:function aHO(d){this.a=d},
bLb:function bLb(d){this.a=d},
bLa:function bLa(d){this.a=d},
bL9:function bL9(d){this.a=d},
aHK:function aHK(d){this.a=d},
bL_:function bL_(d){this.a=d},
bKZ:function bKZ(d){this.a=d},
bKY:function bKY(d){this.a=d},
aZd:function aZd(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cM0:function cM0(d,e){this.a=d
this.b=e},
Ph:function Ph(d,e,f){this.c=d
this.d=e
this.a=f},
bnn:function bnn(d,e){this.a=d
this.b=e},
Pe:function Pe(d,e,f){this.c=d
this.d=e
this.a=f},
bng:function bng(d,e){this.a=d
this.b=e},
bnf:function bnf(){},
aRq:function aRq(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ax=p
_.a=q},
cjI:function cjI(d){this.a=d},
akv:function akv(d,e,f){this.a=d
this.b=e
this.c=f},
dXy:function dXy(d){this.a=d},
dQs:function dQs(){},
dQt:function dQt(d){this.a=d},
eec(d,e,f,g){return new C.ax9(g,e,f,d,null)},
ax9:function ax9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bcd:function bcd(){},
bce:function bce(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcc:function bcc(d){this.a=d}},D,AU,AV,AW,As,AX,AY,AZ,S,B_,At,B0,T,B1,B2,B3,B4,B5,B6,A2,Ae,Au,Av,B7,Aw,B8,B9,K,Ba,Ax,Ay,Bb,Bc,Bd,X,Be,Az,Bf,Bg,AA,Bh,Bi,Af,Bj,Bk,Bl,Bm,Bn,Bo,Bp,Bq,Br,A3,G,Bs,Bt,Ag,Y,Bu,Bv,Bw,Bx,By,Bz,Ah,BA,Ai,A4,L,BB,Z,BC,O,A5,BD,E,M,AB,AC,N,BE,BF,A6,P,BG,AD,AE,AF,BH,BI,BJ,AG,BK,BL,A7,BM,BN,U,BO,BP,BQ,BR,Q,AH,A8,BS,A9,A_
J=c[1]
A=c[0]
B=c[2]
Aj=c[541]
AI=c[1058]
Aa=c[468]
F=c[234]
Ak=c[1078]
AJ=c[271]
AK=c[449]
AL=c[540]
A0=c[605]
R=c[763]
V=c[539]
AM=c[529]
Ab=c[994]
AN=c[912]
Al=c[673]
A1=c[583]
AO=c[1031]
AP=c[494]
Am=c[693]
An=c[699]
AQ=c[779]
H=c[300]
AR=c[600]
AS=c[588]
Ac=c[290]
Ao=c[218]
Ap=c[562]
I=c[254]
W=c[555]
Aq=c[576]
AT=c[457]
Ar=c[263]
Ad=c[446]
C=a.updateHolder(c[30],C)
D=c[1077]
AU=c[613]
AV=c[905]
AW=c[537]
As=c[175]
AX=c[364]
AY=c[872]
AZ=c[1074]
S=c[484]
B_=c[738]
At=c[167]
B0=c[148]
T=c[967]
B1=c[245]
B2=c[262]
B3=c[470]
B4=c[198]
B5=c[533]
B6=c[1067]
A2=c[892]
Ae=c[715]
Au=c[383]
Av=c[219]
B7=c[983]
Aw=c[700]
B8=c[597]
B9=c[394]
K=c[310]
Ba=c[510]
Ax=c[431]
Ay=c[640]
Bb=c[490]
Bc=c[306]
Bd=c[459]
X=c[284]
Be=c[820]
Az=c[608]
Bf=c[709]
Bg=c[725]
AA=c[721]
Bh=c[706]
Bi=c[301]
Af=c[462]
Bj=c[343]
Bk=c[293]
Bl=c[489]
Bm=c[606]
Bn=c[406]
Bo=c[598]
Bp=c[507]
Bq=c[866]
Br=c[214]
A3=c[142]
G=c[749]
Bs=c[554]
Bt=c[735]
Ag=c[835]
Y=c[578]
Bu=c[285]
Bv=c[488]
Bw=c[528]
Bx=c[674]
By=c[483]
Bz=c[244]
Ah=c[1079]
BA=c[823]
Ai=c[411]
A4=c[430]
L=c[970]
BB=c[602]
Z=c[516]
BC=c[566]
O=c[227]
A5=c[524]
BD=c[183]
E=c[150]
M=c[907]
AB=c[173]
AC=c[904]
N=c[220]
BE=c[565]
BF=c[599]
A6=c[217]
P=c[910]
BG=c[485]
AD=c[627]
AE=c[387]
AF=c[502]
BH=c[162]
BI=c[636]
BJ=c[416]
AG=c[1080]
BK=c[270]
BL=c[522]
A7=c[259]
BM=c[264]
BN=c[272]
U=c[311]
BO=c[523]
BP=c[919]
BQ=c[534]
BR=c[536]
Q=c[325]
AH=c[375]
A8=c[538]
BS=c[482]
A9=c[748]
A_=c[338]
C.UJ.prototype={
J(){return new C.b0g(new A.cq(B.aX,$.aA()))},
c1H(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.b0g.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.Y$=0
this.Z()},
A(d){var w,v,u,t,s=this,r=null,q=A.ad(d,B.X,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.eS(r,B.L,r,r,r,r,B.nV,A.f5(new A.z("resumos-atalho-voltar-"+o,n),new C.cWu(d)),64,r,A.F(A.a([A.am(p.f,p.r,r,r,r,24),B.ah,A.a1(A.d(p.d,r,1,B.x,r,r,AT.J6,r,r,r),1)],m),B.i,r,B.d,B.e,0,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,B3.Jd,r,r,r),B.J],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([I.ur(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cWv(s),r),B.J],m))}w.push(s.a.c1H(d,s.e,new C.cWw(s)))
return A.bD(p,B.L,A.bu(!0,r,w,r,r,new A.P(q,12,q,110),r,r,B.B,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.GP.prototype={
A(d){var w=null,v=this.c
return A.b4(w,w,w,new A.ew(!0,A.d9(new C.c5V(C.b5D(v))),w),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)}}
C.aRI.prototype={
ag(d,e){var w,v,u,t,s,r,q,p,o
$.ar()
w=A.aC()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bQ(new A.q(q,t),new A.q(q,s),w)}t=v*0.82
s=$.ar()
p=A.aC()
p.r=B.f.j(0.1).gB(0)
d.aX(new A.q(t,u*0.16),v*0.34,p)
o=new A.bi(s.r,B.a7,null,null,A.a([],x.gr))
o.H(new A.c3(-v*0.2,u))
o.H(new A.aY(v*0.55,0))
o.H(new A.aY(t,0))
o.H(new A.aY(v*0.08,u))
o.H(new A.di())
t=A.aC()
t.r=B.f.j(0.07).gB(0)
d.b0(o,t)
u-=3
t=A.aC()
t.r=A.aH(this.b,B.f,0.35).gB(0)
d.cJ(new A.ac(0,u,0+v,u+3),t)},
bj(d){return!d.b.u(0,this.b)}}
C.a29.prototype={
A(d){var w=null,v=A.ad(d,B.X,x.w).w.a.a,u=A.r(20),t=v<420?v-96:340
return Ac.mG(w,B.y,new A.a9(t,w,A.x(A.a([D.YS,B.J,A.d(this.c.gaq(),w,3,B.x,w,w,Bl.dN,B.I,w,w),B.ai,D.enp],x.p),B.i,w,B.d,B.F,0,B.j),w),D.fmJ,new A.bl(u,B.A),w)}}
C.a2a.prototype={
A(d){var w=null,v=A.r(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AY.Jh,w,w,w)
return Ac.mG(A.a([A.ds(Bh.B8,w,w,w,new C.cbU(d),w,w),A.cK(B.cM,D.fjI,new C.cbV(d),A.c_(B.an,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.y,u,D.fku,new A.bl(v,B.A),D.epF)}}
C.TS.prototype={
J(){return new C.aky(D.ada)},
hg(){return this.f.$0()}}
C.aky.prototype={
a1(){this.a7()
this.ST()},
ST(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$ST=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cnk(r))
t=4
w=7
return A.b(r.a.hg(),$async$ST)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.cnl(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.cnm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ST,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bG(l.d)){w=A.ad(d,B.X,x.w).w
if(l.e)v=Aq.a2b
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.fb,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a8,A.fu(B.cM,k,l.gbPW(),k)],v))
v=A.x(u,B.i,k,B.d,B.F,0,B.j)}return A.v(k,new A.B(M.Ny,v,k),B.h,k,new A.aE(0,1/0,0,w.a.b*0.88),D.aLb,k,k,k,k,k,k,k,k)}w=l.a
v=C.kg(w.e)
w=w.d
u=A.a([],x.dB)
for(t=J.ag(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.ab(A.a([p,o,n,m?"":q],s),A.erJ(),r).a5(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new As.ok(p,q,o.c+" \xb7 "+C.Dk(o.e),!0))}return new As.En(w,"resumo_"+v,u,new C.cno(l,d),k)}}
C.ML.prototype={
P(){return"_MetodoResumo."+this.b}}
C.lk.prototype={
aJ(){return A.a6(["area",this.a,"total",this.b],x.N,x.z)}}
C.acH.prototype={}
C.aw8.prototype={}
C.bfW.prototype={
gqf(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.K3.prototype={
gaq(){return this.a}}
C.blL.prototype={
gqf(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.YP.prototype={}
C.J3.prototype={
p(d){return this.a},
$ibE:1}
C.aaW.prototype={
J(){return new C.alo(D.Bs,D.ddk)}}
C.alo.prototype={
ga4J(){var w=this.at
return w==null?this.at=!1:w},
a1(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.tB
break
case"feynman":w=D.tC
break
case"sq3r":w=D.aB1
break
case"comparativas":w=D.aB2
break
case"fluxograma":w=D.aB3
break
default:w=D.Bs
break}v.d=w
v.vt()
v.vu()},
IL(d){return this.bEN(d)},
bEN(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$IL=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$IL)
case 7:r=f
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dB(x.j.a(B.R.bx(0,q,null)),x.P)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IL,v)},
vt(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vt=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IL("resumos:favoritos"),$async$vt)
case 3:j=e
w=4
return A.b(A7.HB("resumos"),$async$vt)
case 4:i=e
f=J
w=5
return A.b(N.rw("resumo_"+C.kg(r.d.b)),$async$vt)
case 5:h=f.w(e,C.De(r.a.c))
if(r.c==null){w=1
break}r.l(new C.cs_(r,h,j,i))
m=r.a
if(m.x)N.jv("resumo_"+C.kg(r.d.b),C.De(m.c),!0,null,null,null)
w=6
return A.b(r.IL("resumos:recentes"),$async$vt)
case 6:l=e
J.a5A(l,new C.cs0(r))
q=l
m=r.a.c
J.VF(q,0,A.a6(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.kg(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bj(),$async$vt)
case 11:p=e
w=12
return A.b(p.aW("String","resumos:recentes",B.R.bn(J.oL(q,500).bv(0),null)),$async$vt)
case 12:t=2
w=10
break
case 8:t=7
g=s.pop()
o=A.a3(g)
n=A.al(g)
w=10
break
case 7:w=2
break
case 10:BN.Ab("resumos",r.a.c.a,0)
m=r.a.c
A7.Vv(m.gaq(),1,"resumos",m.b,1)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vt,v)},
Dl(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Dl=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.crO(r,j))
w=3
return A.b(N.jv("resumo_"+C.kg(r.d.b),C.De(r.a.c),!1,null,j,null),$async$Dl)
case 3:if(r.d!==D.Bs){w=1
break}w=4
return A.b(r.IL("resumos:favoritos"),$async$Dl)
case 4:m=e
J.a5A(m,new C.crP(r))
q=m
if(j){l=r.a.c
J.VF(q,0,A.a6(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bj(),$async$Dl)
case 9:p=e
w=10
return A.b(p.aW("String","resumos:favoritos",B.R.bn(q,null)),$async$Dl)
case 10:t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a3(i)
n=A.al(i)
w=8
break
case 5:w=2
break
case 8:BM.Ny("resumos",r.a.c.a,j)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dl,v)},
a_0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$a_0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=!u.ga4J()
if(u.c!=null)u.l(new C.crN(u,q))
t=C.kg(u.d.b)
s=C.De(u.a.c)
r=q?100:0
w=2
return A.b(N.jv("resumo_"+t,s,!1,q,null,r),$async$a_0)
case 2:return A.k(null,v)}})
return A.l($async$a_0,v)},
a5W(d){return this.bWt(d)},
bWt(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a5W=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.csf(t,d))
r=J
w=3
return A.b(N.rw("resumo_"+C.kg(t.d.b)),$async$a5W)
case 3:s=r.w(f,C.De(t.a.c))
N.jv("resumo_"+C.kg(t.d.b),C.De(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.csg(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a5W,v)},
vu(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$vu=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$vu)
case 7:q=a5
d=r.a.c
p=A.bh(J.w(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dB(x.j.a(B.R.bx(0,p,null)),x.P)
n=C.ehS(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.cs1(r,n))}t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a3(a1)
l=A.al(a1)
w=6
break
case 3:w=2
break
case 6:t=9
d=r.a
w=12
return A.b(C.dV4(d.c.a),$async$vu)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.cs2(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.bf(j,A.a6(["metodo","cornell","conteudo",r.aBJ(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.bf(j,A.a6(["metodo","feynman","conteudo",r.aDw(d)],x.N,x.z))}i=j
w=J.aq(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bj(),$async$vu)
case 19:h=a5
w=20
return A.b(h.aW("String","metodologias_"+r.a.c.a,B.R.bn(i,null)),$async$vu)
case 20:t=9
w=18
break
case 16:t=15
a2=s.pop()
g=A.a3(a2)
f=A.al(a2)
w=18
break
case 15:w=9
break
case 18:case 14:e=r.a.w
if(!(J.D(e,"cornell")&&k.a==null))j=J.D(e,"feynman")&&k.b==null
else j=!0
w=j?21:22
break
case 21:w=23
return A.b(r.Cz(J.D(e,"cornell")?D.tB:D.tC),$async$vu)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.cs3(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vu,v)},
Cz(d){return this.bvx(d)},
bvx(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Cz=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.tB
if(!g&&d!==D.tC||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.cs7(q,d))
t=4
g=q.a
w=7
return A.b(C.auW(g.c,p),$async$Cz)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.cs8(q,d,o))
t=9
w=12
return A.b(A.bj(),$async$Cz)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.bf(m,A.a6(["metodo","cornell","conteudo",q.aBJ(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.bf(m,A.a6(["metodo","feynman","conteudo",q.aDw(g)],x.N,x.z))
l=m
w=13
return A.b(n.aW("String","metodologias_"+q.a.c.a,B.R.bn(l,null)),$async$Cz)
case 13:t=4
w=11
break
case 9:t=8
f=s.pop()
k=A.a3(f)
j=A.al(f)
w=11
break
case 8:w=4
break
case 11:r.push(6)
w=5
break
case 4:t=3
e=s.pop()
i=A.a3(e)
if(q.c==null){r=[1]
w=5
break}q.l(new C.cs9(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.csa(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Cz,v)},
aBJ(d){var w,v,u,t,s,r,q=x.v,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
p.push(A.a6(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){r=w[t]
q.push(A.a6(["topico",r.a,"conteudo",r.b],u,u))}return A.a6(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aDw(d){var w,v,u,t,s,r,q=x.v,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
p.push(A.a6(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){r=w[t]
q.push(A.a6(["analogia",r.a,"relacao",r.b],u,u))}return A.a6(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aOh(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.tB&&m.as.a!=null){j=m.as.a
j.toString
w=x.s
v=A.a(["Palavras-chave"],w)
B.c.v(v,j.a)
v.push("")
v.push("Perguntas de revis\xe3o")
for(u=j.b,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s){r=u[s]
v.push(r.a)
q=r.b
if(q.length!==0)v.push(q)}B.c.v(v,A.a(["","Anota\xe7\xf5es"],w))
for(u=j.c,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s){p=u[s]
B.c.v(v,A.a([p.a,p.b,""],w))}j=j.d
if(j!=null)B.c.v(v,A.a(["Resumo-s\xedntese",j],w))
return k+B.c.a5(v,"\n")}if(j===D.tC&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a5(w,"\n")}j=new A.ed(A.a([l.f,l.r,l.w],x.m),x.y).a5(0,"\n\n")
w=A.U("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a5(j,w,"")
w=A.U("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a5(j,w,"")
w=A.U(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a5(j,w,"")
w=A.U("[#*`>]",!0,!1,!1,!1)
return k+A.a5(j,w,"")},
a4K(){var w=0,v=A.m(x.H),u,t=this
var $async$a4K=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.oa(new A.mP(t.aOh())),$async$a4K)
case 3:if(t.c==null){w=1
break}t.l(new C.cs5(t))
A.fO(B.nB,new C.cs6(t),x.H)
case 1:return A.k(u,v)}})
return A.l($async$a4K,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,B.X,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aIR:o
v=l?o:B9.i6
u=p.bPV(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e8W,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.e7e,o,o,o),B.J,D.yb,B.J,p.bSh()],s)
q=k.x
if(q!=null&&B.b.q(q).length!==0)B.c.v(r,A.a([B.a8,p.bjh(k)],s))
r.push(B.J)
r.push(p.bPY(k))
return A.b3(!1,B.H,!0,o,A.v(o,A.x(A.a([u,A.a1(A.bu(!0,o,r,o,o,new A.P(t,20,m,96),o,o,B.B,!1),1),p.biM()],s),B.i,o,B.d,B.e,0,B.j),B.a0,o,o,new A.t(B.y,o,w,v,o,o,B.l),o,i,o,o,o,o,o,j),B.h,B.y,0,o,o,o,o,o,B.T)},
bPV(d){var w,v,u,t,s=null,r=this.a.r
r=A.b3(!1,B.H,!0,s,A.aG(!1,s,!0,D.dWu,B.b8,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.b8,s,s,B.T)
w=x.p
v=A.a1(A.x(A.a([A.d(d.c,s,1,B.x,s,s,D.e3d,B.I,s,s),B.aO,A.d(d.b,s,1,B.x,s,s,B.dF,B.I,s,s)],w),B.i,s,B.d,B.e,0,B.j),1)
u=this.r
t=u?B.dr:B.ci
return A.v(s,A.F(A.a([r,v,A.b3(!1,B.H,!0,s,A.aG(!1,s,!0,new A.a9(44,44,A.am(t,u?D.M5:B.f,s,s,s,22),s),B.b8,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbPT(),s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.b8,s,s,B.T)],w),B.i,s,B.d,B.e,0,s),B.h,s,s,M.KN,s,s,s,s,B.fT,s,s,s)},
bjh(d){var w=$.cR()
return A.cS(w,new C.crY(w,"resumo:"+d.a,d),null,null)},
bSh(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dET,D.dEU,D.dEV,D.dEX,D.dEY,D.dEW],l=A.r(999),k=A.ai(B.d_,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.an:B.K
p=new A.ao(999,999)
o=new A.ao(999,999)
r=r?B.f:B.a4
j.push(new A.fK(A.aG(!1,new A.aD(o,o,o,o),!0,new A.B(AS.yo,A.d(t.b,n,1,n,n,n,new A.u(!0,r,n,n,n,n,13,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.cse(u,this),n,n,n,n,n,n,n),B.T,!1,0,q,n,n,n,n,!0,B.h,B.H,new A.aD(p,p,p,p),n))}return A.dp(A.v(n,A.F(j,B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(B.y,n,k,l,n,n,B.l),n,n,n,n,B.f3,n,n,n),n,B.E,n,n,n,n,!1,B.a9)},
bPY(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.aA0("Cornell")
w=u.as.a
if(w==null)return u.aHX("Cornell")
return u.bYv(w)
case 2:if(u.x&&u.as.b==null)return u.aA0("Feynman")
v=u.as.b
if(v==null)return u.aHX("Feynman")
return u.bYw(v)
case 0:return u.bYu(d)
case 3:return u.bYC(d)
case 4:return u.bYt(d)
case 5:return u.bYx(d)}},
aA0(d){var w=null
return new A.B(Az.qX,A.x(A.a([D.YS,B.a8,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Aw.mX,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),w)},
aHX(d){var w,v,u,t=this,s=null,r=A.r(16),q=A.ai(D.aUx,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.eg7,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.ax8,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.ax8,B.I,s,s))
o.push(B.a8)
n=t.z!=null?s:new C.csc(t,d)
w=A.c_(D.M5,s,s,s,s,s,s,s,BI.jw,s,new A.bl(A.r(999),B.A),s,s,s)
v=t.z!=null
u=v?B.th:Ab.a52
o.push(K.dd(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.ca,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a8,A.fu(B.cM,s,new C.csd(t),s)],p))
return A.v(s,A.x(o,B.i,s,B.d,B.e,0,B.j),B.h,s,s,new A.t(s,s,q,r,s,s,B.l),s,s,s,s,B.c7,s,s,s)},
bYu(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.gz,i=A.I(new A.V(A.a([new A.aJ("resumo","Resumo",d.f),new A.aJ("exemplos","Exemplos",l),new A.aJ("termos","Termos",k)],x.gE),new C.csj(),j),j.i("L.E"))
if(i.length===0)return D.dmr
w=B.c.aN(i,new C.csk(n))?n.e:B.c.gN(i).a
j=B.c.hi(i,new C.csl(w)).c
j.toString
v=x.p
u=A.a([],v)
if(l!=null||k!=null){l=A.a([],v)
for(k=i.length,t=0;t<i.length;i.length===k||(0,A.J)(i),++t){s={}
r=i[t]
s.a=null
q=r.a
s.a=q
p=w===q
o=p?B.an:B.K
p=p?B.f:B.a4
l.push(A.aG(!1,m,!0,A.v(m,A.d(r.b,m,m,m,m,m,new A.u(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.t(m,m,new A.br(B.A,B.A,new A.av(o,2,B.D,-1),B.A),m,m,m,B.l),m,m,m,m,B.lo,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.csm(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.F(l,B.i,m,B.d,B.e,0,m),D.yb,B.J],v))}u.push(new C.aKe(j,n.f,m))
return A.x(u,B.n,m,B.d,B.e,0,B.j)},
bYv(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ad(h,B.X,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.B3,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
p=B.an.j(0.12)
o=new A.ao(999,999)
n=j.f
u.push(A.v(i,A.d(q,i,i,i,i,i,new A.u(!0,A1.eq,i,i,i,i,13*n,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.t(p,i,i,new A.aD(o,o,o,o),i,i,B.l),i,i,i,i,B.fS,i,i,i))}w=A.a([new A.B(B.cn,w,i),A.cH(B.aH,u,B.b1,i,8,8),B.bp,new A.B(B.cn,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.B3,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.J)(u),++r)B.c.v(w,A.a([new C.amw(u[r],j.f,i),B.M],v))
m=A.x(w,B.n,i,B.d,B.e,0,B.j)
w=A.a([new A.B(B.cn,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.B3,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.J)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.u(!0,B.f,i,i,i,i,s,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.u(!0,B.nf,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.J],v))}k=A.x(w,B.n,i,B.d,B.e,0,B.j)
w=A.r(16)
u=A.ai(B.d_,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.q0(A.F(A.a([A.a1(new A.B(B.ad,m,i),36),D.fot,A.a1(new A.B(B.ad,k,i),64)],v),B.as,i,B.d,B.e,0,i),i))
else B.c.v(t,A.a([new A.B(B.ad,m,i),D.yb,new A.B(B.ad,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.yb,new A.B(B.ad,A.x(A.a([new A.B(B.cn,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.B3,i,i,i),i),A.d(h,i,i,i,i,i,A.ae(i,i,B.eF,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.j),i)],v))
return A.v(i,A.x(t,B.i,i,B.d,B.e,0,B.j),B.a0,i,i,new A.t(i,i,u,w,i,i,B.l),i,i,i,i,i,i,i,i)},
bYw(d){var w,v,u=null,t=new C.csn(),s=new C.csp(this),r=new C.cso(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.r(16)
v=A.ai(B.d_,1)
r.push(A.v(u,A.x(A.a([new A.B(B.cn,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.B3,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.t(u,u,v,w,u,u,B.l),u,u,u,u,B.ad,u,u,1/0))}return A.x(r,B.i,u,B.d,B.e,0,B.j)},
aft(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.crV(),j=A.a([],x.gd),i=new C.crW(j),h=new A.ed(A.a([d.f,d.r,d.w],x.m),x.y).a5(0,"\n\n"),g=A.U("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a5(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.q(h[t])
if(s.length===0||B.b.S(s,"|"))continue
r=A.U("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).br(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.U("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).br(s)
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
for(q=j.length,t=0;t<j.length;j.length===q||(0,A.J)(j),++t){o=j[t]
r=o.a
o=o.b.a
o=B.b.q(o.charCodeAt(0)==0?o:o)
if(o.length!==0){if(r.length===0)l=!v||w.length===0?u:w
else l=r
g.push(new A.W(l,o))}}if(g.length!==0)return A.bV(g,0,A.cu(14,"count",x.S),x.fz).bv(0)
return A.a([new A.W(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
Pc(d,e){var w=null,v=A.r(16),u=A.ai(B.d_,1),t=this.f
return A.v(w,A.x(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,V.qD,w,w,w,w,w,w,w,w,15*t,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.M,e],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(B.y,w,u,v,w,w,B.l),w,w,w,B.cn,B.ad,w,w,1/0)},
amF(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.eF,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bYC(d){var w,v,u,t,s,r,q=this,p=null,o=q.aft(d),n=q.Pc("1 \xb7 Explore",q.amF("Passe os olhos pelos pontos do tema: "+new A.ab(o,new C.csq(),A.a2(o).i("ab<1,c>")).a5(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.J)(o),++v){u=o[v]
t=q.f
l.push(new A.B(B8.kG,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.u(!0,B.eF,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Pc("2 \xb7 Pergunte",A.x(l,B.n,p,B.d,B.e,0,B.j))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.J)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.u(!0,B.f,p,p,p,p,s,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.u(!0,B.eF,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a8],m))}return A.x(A.a([n,l,q.Pc("3 \xb7 Leia",A.x(w,B.n,p,B.d,B.e,0,B.j)),q.Pc("4 \xb7 Recite",q.amF("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Pc("5 \xb7 Revise",q.amF("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.i,p,B.d,B.e,0,B.j)},
bYt(d){var w,v,u,t=null,s=this.aft(d),r=new C.csh(this),q=A.r(16),p=A.ai(B.d_,1),o=x.p,n=A.a([new O.kp(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.V)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.J)(s),++v){u=s[v]
n.push(new O.kp(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.v(t,O.a0e(D.dZQ,n,D.d65,A5.uS,A5.tl),B.a0,t,t,new A.t(B.y,t,p,q,t,t,B.l),t,t,t,t,t,t,t,t)},
bYx(d){var w,v,u,t,s,r,q=null,p=this.aft(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ao(16,16)
u=new A.av(B.an,1.4,B.D,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.u(!0,V.qD,q,q,q,q,15*s,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.v(q,A.x(A.a([r,B.M,A.d(t.b,q,q,q,q,q,new A.u(!0,B.eF,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.t(B.y,q,new A.br(u,u,u,u),new A.aD(v,v,v,v),q,q,B.l),q,q,q,q,B.ad,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dnL)
B.c.v(n,v)}return A.x(n,B.i,q,B.d,B.e,0,B.j)},
biM(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ad(i,B.X,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.az4("A",13,new C.crS(k),v)
s=w?40:52
r=A.d(""+B.k.a6(k.f*100)+"%",j,j,j,j,j,Bd.lN,B.I,j,j)
q=k.az4("A",18,new C.crT(k),v)
p=k.ga4J()?B.an:B.y
o=w?10:12
o=A.c_(p,j,j,j,j,B.f,j,AP.pZ,new A.P(o,0,o,0),j,new A.bl(A.r(999),B.A),j,j,B.Uw)
p=A.am(k.ga4J()?Bb.ef:B.d0,j,j,j,j,17)
p=K.dd(p,D.fkU,A.d(k.ga4J()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbfU(),o)
o=A.jL(v,v)
n=k.w
m=n?B.dI:Bx.mn
l=x.p
return A.v(j,A.F(A.a([t,new A.a9(s,j,r,j),q,B.N,new A.bR(1,B.ap,new A.bK(B.aE,j,j,new A.cM(B.aV,B.aE,B.h,A.F(A.a([p,A.bd(j,o,j,j,A.am(m,n?Bp.kA:B.f,j,j,j,20),j,j,k.gbPX(),B.W,j,j,"Copiar",j),A.bd(j,A.jL(v,v),j,j,D.bwx,j,j,new C.crU(k),B.W,j,j,"Enviar",j)],l),B.i,j,B.d,B.F,0,j),j),j),j)],l),B.i,j,B.d,B.e,0,j),B.h,j,j,D.aLJ,j,j,j,j,new A.P(i,10,u,14),j,j,j)},
az4(d,e,f,g){var w=null
return A.b3(!1,B.H,!0,A.r(8),A.aG(!1,A.r(8),!0,new A.a9(g,40,A.aP(A.d(d,w,w,w,w,w,A.ae(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.y,0,w,w,w,w,w,B.T)}}
C.amw.prototype={
J(){return new C.aVm()}}
C.aVm.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.y.j(0.5),s=A.r(12),r=A.ai(B.d_,1),q=A.r(12),p=A.a1(A.d(u.a,v,v,v,v,v,A.ae(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.q,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aG(!1,q,!0,new A.B(B.bc,A.F(A.a([p,B.N,A.am(w.d?Bt.rc:BC.ls,B.a4,v,v,v,16)],o),B.n,v,B.d,B.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.cEg(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(B_.a12,new A.bK(B.a2,v,v,A.d(u.b,v,v,v,v,v,A.ae(v,v,B.a4,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.v(v,A.DA(B.aQ,A.x(o,B.i,v,B.d,B.e,0,B.j),B.t,B.aw,Aa.dU,v),B.h,v,v,new A.t(t,v,r,s,v,v,B.l),v,v,v,v,v,v,v,v)}}
C.aKe.prototype={
Dn(d,e){var w,v,u,t,s,r,q,p=A.a([],x.ce),o=new C.bZV(p)
for(w=A.U("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).hd(0,d),w=new A.nT(w.a,w.b,w.c),v=x.cz,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.a_(d,u,r),e)
q=s[0]
q.toString
if(B.b.S(q,"**")||B.b.S(q,"__"))o.$2(B.b.a_(q,2,q.length-2),e.pM(B.f,B.q))
else if(B.b.S(q,"`"))o.$2(B.b.a_(q,1,q.length-1),e.c3n(Ai.fO,"monospace"))
else if(B.b.S(q,"["))o.$2(B.b.a_(q,1,B.b.cc(q,"]")),e.UK(Ai.fO,B.l3))
else o.$2(B.b.a_(q,1,q.length-1),e.c3p(B.b9,B.bG))
u=r+s[0].length}o.$2(B.b.aC(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ae(b6,b6,B.eF,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.U("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a5(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.o,s=x.V,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.q(p)
if(o.length===0){c2.push(B.M)
continue}n=A.U("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).br(o)
if(n!=null){c2.push(new A.B(B.p9,new A.q2(new C.bZX(A.le(n.b[2]),n),b6),b6))
continue}if(B.b.S(o,"|")&&B.b.cS(o,"|")){m=A.a([],t)
while(r<q){l=B.b.q(c4[r])
if(!B.b.S(l,"|")||!B.b.cS(l,"|"))break
k=A.I(new A.ab(A.a(B.b.a_(l,1,l.length-1).split("|"),w),new C.bZY(),v),u)
if(!B.c.cK(k,new C.bZZ()))m.push(k);++r}--r
if(m.length!==0){j=B.c.c1(m,0,new C.c__())
q=BD.bT8(B.d_)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.an.j(0.16):B.K
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.Dn(a0,g?c0.pM(B.f,B.q):c0)
e.push(new A.b6(D.aJI,new A.B(B.hd,A.eO(new A.bo(b6,a0,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new O.kp(new A.t(f,b6,b6,b6,b6,b6,B.l),e))}c2.push(new A.B(B.mg,new A.KK(B.a9,!1,b6,b6,b6,O.a0e(q,i,b6,AR.Y5,A5.tl),B.E,b6,b6),b6))}continue}i=A.U("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.dm0)
continue}if(B.b.S(o,"#")){a1=A.U("^#{1,6}",!0,!1,!1,!1).br(o).b[0].length
q=A.U("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.q(A.a5(o,q,""))
if(c2.length!==0)if(J.D(B.c.gam(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.Dn(a2,new A.u(!0,B.f,b6,b6,b6,b6,q*b9,B.q,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.P(0,i,0,7),A.eO(new A.bo(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.U(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.U("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.U("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).br(o)
a4=B.m.K(p.length-B.b.aZo(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(Ba.uA,A.v(b6,b6,B.h,b6,b6,D.aJX,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pM(B.an,B.q),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.U(b8,!0,!1,!1,!1)
q=A.h6(o,q,"",0)}q=b5.Dn(q,c0)
c2.push(new A.B(new A.P(8+a4*2,0,0,5),A.F(A.a([new A.a9(i,b6,g,b6),new A.aQ(1,B.P,A.eO(new A.bo(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),B.n,b6,B.d,B.e,0,b6),b6))}else if(B.b.S(o,">")){i=A.U("^>\\s?",!0,!1,!1,!1)
a5=B.b.q(A.h6(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.S(B.b.q(c4[a6]),">")))break
i=B.b.q(c4[a6])
g=A.U("^>\\s?",!0,!1,!1,!1)
a7=B.b.q(A.h6(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.U("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).br(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.q(B.b.aC(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.ar:B.an
b1=B.c.aN(c2,new C.c_0())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.aA8
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ao(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.am(S.a4f,b0,b6,b6,b6,20),An.j3],c1))
e=b5.Dn(a5,c0)
f.push(new A.aQ(1,B.P,A.eO(new A.bo(b6,e,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.v(b6,A.F(f,B.n,b6,B.d,B.e,0,b6),B.h,b6,b6,new A.t(i,b6,new A.br(B.A,B.A,B.A,new A.av(b0,4,B.D,-1)),new A.aD(g,g,g,g),b6,b6,B.l),b6,b6,q,AD.kI,B.hx,b6,b6,1/0))}else{b2=A.U("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).br(o)
if(b2!=null&&!B.b.S(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.q(i)
q=q[2]
q.toString
i=new A.ao(10,10)
b4=new A.av(B.d_,1,B.D,-1)
c2.push(A.v(b6,new A.q2(new C.c_1(b5,b3,c0,B.b.q(q)),b6),B.h,b6,b6,new A.t(B.f.j(0.035),b6,new A.br(b4,b4,b4,b4),new A.aD(i,i,i,i),b6,b6,B.l),b6,b6,b6,B.bM,BO.ym,b6,b6,1/0))}else{q=b5.Dn(o,c0)
c2.push(new A.B(B.bM,A.eO(new A.bo(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b6(Bg.qp,Br.e6g(A.x(c2,B.n,b6,B.d,B.e,0,B.j)),b6)}}
C.CA.prototype={
J(){return new C.aqk(D.cAD,D.ad9,AC.FV,U.bi,U.bi,D.FZ,B.r,new A.cq(B.aX,$.aA()))}}
C.aqk.prototype={
galx(){var w=this.dx
return w==null?this.dx=A.ix(0,!0,null,null):w},
gaDS(){var w=this.dy
return w==null?this.dy=A.jE(!0,null,!0,!0,null,null,!1):w},
ga0b(){var w=this.fx
return w==null?this.fx="materias":w},
ga1x(){var w=this.fy
return w==null?this.fy="todos":w},
gz9(){var w=this.go
return w==null?this.go=AV.Rx:w},
gaK9(){var w,v,u,t,s=A.a([],x.t)
for(w=J.ag(this.w);w.t();){v=w.gC(w)
u=J.S(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.q(J.a0(t))
if((t==null?"":t).length===0)u=C.kg(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.q(J.a0(u))
u=C.kg(u==null?"":u)===C.kg(this.a.d)}if(u)s.push(v)}return s},
gaOH(){return J.kI(this.d,0,new C.dDD())},
gbW5(){return J.kI(this.f,0,new C.dDE())},
a1(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gazC()
v.cx=w
v.cy.sd8(0,w)}v.BY()
v.vs()},
m(){var w=this,v=w.db
if(v!=null)v.V(0)
v=w.cy
v.a4$=$.aA()
v.Y$=0
v=w.dx
if(v!=null)v.m()
v=w.dy
if(v!=null)v.m()
v=w.fr
if(v!=null)v.m()
w.Z()},
CN(d){return this.bER(d)},
bER(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$CN=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$CN)
case 7:r=f
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){u=U.bi
w=1
break}p=J.fx(x.j.a(B.R.bx(0,q,null)),x.f)
p=A.eU(p,new C.dDa(),p.$ti.i("L.E"),x.P)
p=A.I(p,A.N(p).i("L.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=U.bi
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$CN,v)},
vs(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$vs=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=AB.dUO().c4(new C.dCQ())
m=t.CN("resumos:favoritos")
l=t.CN("resumos:recentes")
k=A7.HB("resumos").c4(new C.dCR())
w=3
return A.b(n,$async$vs)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dCS(t,j))
w=4
return A.b(m,$async$vs)
case 4:s=e
w=5
return A.b(l,$async$vs)
case 5:r=e
w=6
return A.b(k,$async$vs)
case 6:q=e
w=7
return A.b(N.rw("resumo_"+C.kg(t.a.d)),$async$vs)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dCT(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Tu(),$async$vs)
case 11:w=9
break
case 10:o=t.cx
if(B.b.q(o).length!==0)t.I3(o)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vs,v)},
De(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$De=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.CN("resumos:favoritos"),$async$De)
case 3:s=e
w=4
return A.b(t.CN("resumos:recentes"),$async$De)
case 4:r=e
w=5
return A.b(A7.HB("resumos"),$async$De)
case 5:q=e
w=6
return A.b(N.rw("resumo_"+C.kg(t.a.d)),$async$De)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dDm(t,s,r,q,p))
case 1:return A.k(u,v)}})
return A.l($async$De,v)},
aBp(d){var w=J.dw(this.gz9()),v=x.c,u=v.i("eT<L.E,c>")
return A.cw(new A.eT(new A.V(new A.ed(w.eo(w,new C.dCY()).e1(0,new C.dCZ(),x.d),v),d,v.i("V<L.E>")),new C.dD_(),u),u.i("L.E")).a},
btP(d){var w=J.dw(this.gz9()),v=x.c,u=v.i("eT<L.E,c>")
return A.cw(new A.eT(new A.V(new A.ed(w.eo(w,new C.dD5()).e1(0,new C.dD6(),x.d),v),d,v.i("V<L.E>")),new C.dD7(),u),u.i("L.E")).a},
aDn(d,e){return this.btP(new C.dD4(E.dD(d),E.dD(e)))},
aBn(d){return this.aBp(new C.dCW(E.dD(d)))},
aBo(d,e){return this.aBp(new C.dCX(E.dD(d),E.dD(e)))},
IK(d,e,f){return this.bEI(d,e,f,f.i("O<0>?"))},
bEI(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$IK=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$IK)
case 7:r=i
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dB(x.j.a(B.R.bx(0,q,null)),x.P)
n=A.N(o).i("@<b7.E>").cw(f).i("ab<1,2>")
m=A.I(new A.ab(o,e,n),n.i("at.E"))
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IK,v)},
Dm(d,e){return this.bwS(d,e)},
bwS(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$Dm=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$Dm)
case 6:s=g
w=7
return A.b(s.aW("String",d,B.R.bn(e,null)),$async$Dm)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a3(o)
q=A.al(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Dm,v)},
gazC(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.V(v,new C.dCK(),x.an).a5(0," ")},
bPK(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.dD(d.a+" "+w+" "+v+" "+d.gaq())
v=A.U("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.dD(w==null?"":w)
w=r.a.ay
s=E.dD(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.dD(w==null?"":w))}return w},
Tu(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$Tu=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.I3(t.gazC()),$async$Tu)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a2(s).i("V<1>")
q=A.I(new A.V(s,t.gbPJ(),r),r.i("L.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.BJ(B.c.gN(q)),$async$Tu)
case 6:w=1
break
case 5:t.l(new C.dDC(t))
case 1:return A.k(u,v)}})
return A.l($async$Tu,v)},
BY(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$BY=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IK("resumos_areas_cache_v1",C.eu0(),x.U),$async$BY)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dCM(r,n))
t=5
r.a.toString
w=8
return A.b(C.b6c(),$async$BY)
case 8:q=e
if(r.c==null){w=1
break}if(J.bG(q)){p=A.aX("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dCN(r,q))
p=J.bI(q,new C.dCO(),x.P)
p=A.I(p,p.$ti.i("at.E"))
w=9
return A.b(r.Dm("resumos_areas_cache_v1",p),$async$BY)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dCP(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BY,v)},
pr(d){return this.bcL(d)},
bcL(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$pr=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.err(d,null)
r.cy.cm(0,B.bO)
p=r.dy
if(p!=null)p.h8()
r.l(new C.dCe(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.IK(p,E.eu1(),x.cm),$async$pr)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.b5P(r.f,d)
if(o!=null||n!=null)r.l(new C.dCf(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.auJ(d),$async$pr)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bG(q)){p=A.aX("Temas vazios.")
throw A.y(p)}r.l(new C.dCg(r,q))
m=J.bI(q,new C.dCh(),x.P)
m=A.I(m,m.$ti.i("at.E"))
w=9
return A.b(r.Dm(p,m),$async$pr)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.dCi(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$pr,v)},
btV(){var w,v=this
v.cy.cm(0,B.bO)
w=v.fr
if(w!=null)w.h8()
v.l(new C.dD8(v))},
bPU(d){var w,v=this
v.l(new C.dCG(v,d))
w=v.db
if(w!=null)w.V(0)
if(v.z!=null)return
if(B.b.q(d).length===0){v.l(new C.dCH(v))
return}v.l(new C.dCI(v))
v.db=A.cD(B.jr,new C.dCJ(v,d))},
I3(d){return this.btm(d)},
btm(a5){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$I3=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.f_w(r.f,a5)
a1=E.dD(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.ag(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.dD(g)
if(A.dn(f,a1,0)&&!B.c.aN(a0,new C.dD1(h)))a3.push(new C.yX(g,null,null,""))}a3=A.I(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dD2(r,q))
t=4
w=7
return A.b(C.dUk(a5),$async$I3)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bG(p)){w=1
break}o=A.as(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.J)(a3),++e){n=a3[e]
h=E.dD(n.a)
g=n.b
g=E.dD(g==null?"":g)
f=n.c
J.bf(o,h+"|"+g+"|"+E.dD(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.ag(p);o.t();){k=o.gC(o)
a2=E.dD(k.b)
a3=E.dD(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.dD(i==null?"":i)
if(J.bf(m,j))J.bf(l,new C.yX(k.b,k.c,k.d,k.a))}r.l(new C.dD3(r,q,l))
t=2
w=6
break
case 4:t=3
a4=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$I3,v)},
JA(d,e){return this.bex(d,e)},
bex(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$JA=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dI(B.K,null,new C.dCD(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$JA)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.t0(s,!1),$async$JA)
case 4:case 1:return A.k(u,v)}})
return A.l($async$JA,v)},
HC(d){return this.bog(d)},
bog(a7){var w=0,v=A.m(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$HC=A.i(function(a8,a9){if(a8===1){s.push(a9)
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
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$HC)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dUR(a4,i,h,j),$async$HC)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaZ5()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.bb(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hT(i,a4,j,h,f,e,d,a0,a1,a2)
w=1
break}t=2
w=6
break
case 4:t=3
a5=s.pop()
o=A.a3(a5)
n=A.al(a5)
w=6
break
case 3:w=2
break
case 6:r.a.toString
t=13
a4=a7.d
if(a4==null)a4=""
w=16
return A.b(C.dVi(a7.b,a7.a,a4,a7.c),$async$HC)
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
l=A.a3(a6)
k=A.al(a6)
w=15
break
case 12:w=2
break
case 15:u=a7
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$HC,v)},
t0(d,e){return this.bel(d,e)},
ZH(d){return this.t0(d,!0)},
bel(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$t0=A.i(function(f,g){if(f===1){s.push(g)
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
A.lg(null,null,!1,null,new C.dCz(d),m,null,!0,x.H)
w=8
return A.b(q.HC(d),$async$t0)
case 8:o=g
m=q.c
if(m!=null&&p){A.af(m,!0).cb()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.q(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.lg(null,null,!0,null,new C.dCA(d),m,null,!0,x.cJ),$async$t0)
case 11:n=g
w=J.D(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.t0(d,e),$async$t0)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.ZC(o,e),$async$t0)
case 15:w=16
return A.b(q.De(),$async$t0)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.af(m,!0).cb()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t0,v)},
BI(d){return this.bej(d)},
bej(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$BI=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=J.S(d)
r=E.iM(s.h(d,"id"))
q=E.iM(s.h(d,"area"))
p=E.iM(s.h(d,"tema"))
s=E.iM(s.h(d,"subtema")).length===0?null:E.iM(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.pr(q),$async$BI)
case 5:w=1
break
case 4:w=6
return A.b(t.ZH(new E.hT(r,q,p,s,null,null,null,null,null,null)),$async$BI)
case 6:case 1:return A.k(u,v)}})
return A.l($async$BI,v)},
BJ(d){return this.bek(d)},
bek(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BJ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.ZH(new E.hT(d.d,d.a,t,s,null,null,null,null,null,null)),$async$BJ)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.JA(s,t),$async$BJ)
case 9:w=7
break
case 8:w=10
return A.b(u.pr(t),$async$BJ)
case 10:case 7:case 3:return A.k(null,v)}})
return A.l($async$BJ,v)},
ZC(d,e){return this.bdR(d,e)},
bdR(d,e){var w=0,v=A.m(x.H),u=this,t,s
var $async$ZC=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ad(s,B.X,x.w).w
t=u.c
t.toString
w=2
return A.b(BK.HG(B.C.j(0.8),!0,"Fechar resumo",t,new C.dCx(u,s.a.a>=1024,d,e),new C.dCy(),B.jr,x.H),$async$ZC)
case 2:return A.k(null,v)}})
return A.l($async$ZC,v)},
A(d){var w=null,v=this.z
return A.v(w,v==null?this.bUF(d):this.bUP(d,v),B.h,B.L,w,w,w,w,w,w,w,w,w,w)},
bVq(){switch(this.a.d){case"cornell":var w=D.dKr
break
case"feynman":w=D.dKS
break
case"sq3r":w=D.dLk
break
case"comparativas":w=D.dJC
break
case"fluxograma":w=D.dL0
break
case"mapas":w=D.dKj
break
case"palacio":w=D.dIw
break
default:w=D.dIE
break}return w},
bKE(d){var w=this,v=C.kh(w.a.d),u=w.bVq(),t=w.gaDS(),s=B1.a4P(null,w.gbdp(),new C.dDi(w),new C.dDj(w))
s=A.I(A.bV(s,0,A.cu(3,"count",x.S),A.a2(s).c),x.bJ)
s.push(new A.ct([B.d0,"Conclu\xeddos",new C.dDk(w),!1]))
s.push(new A.ct([B.f6,"Estat\xedsticas",w.gbdr(),!1]))
return B2.JS(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaL7(),new C.dDl(w,d),!1,u.a,u.b)},
aet(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aJ("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.Dk(w.d)+").",B.d0)
break
case"recentes":w=new A.aJ("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.Dk(w.d)+").",B.e7)
break
default:w=new A.aJ("Favoritos","Resumos guardados neste m\xe9todo ("+C.Dk(w.d)+").",B.d8)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.af(w,!1).al(A.mZ(new C.dCl(v,this,d),x.H))},
bds(){var w=this.c
w.toString
A.af(w,!1).al(A.mZ(new C.dCv(this),x.H))},
ak3(d,e,f){var w=null,v=A.r(16)
return A.a1(A.v(w,A.x(A.a([A.am(d,Bj.bF,w,w,w,21),B.ai,A.d(E.vP(e),w,w,w,w,w,B.wz,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.eez,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(B.y,w,w,v,w,w,B.l),w,w,w,w,BS.DX,w,w,w),1)},
bdq(){var w,v=this
v.id=B4.Rs("resumo_"+C.kg(v.a.d))
w=v.c
w.toString
A.af(w,!1).al(A.mZ(new C.dCr(v),x.H))},
bv2(d,e,f,g,h,i){var w=null,v=A.ad(d,B.X,x.w).w,u=A.aP(A.v(w,w,B.h,w,w,new A.t(B.f.j(0.22),w,w,A.r(999),w,w,B.l),w,6,w,w,w,w,w,48),w,w,w),t=A.v(w,w,B.h,w,w,new A.t(e,w,w,A.r(999),w,w,B.l),w,22,D.flb,w,w,w,w,4),s=A.am(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.iE,w,w,w)],r)
B.c.v(q,A.a([B.aO,A.d(h,w,w,w,w,w,B.bz,w,w,w)],r))
return A.cp(!0,A.v(w,A.dp(A.x(A.a([u,B.J,A.F(A.a([t,B.ah,s,An.j3,A.a1(A.x(q,B.n,w,B.d,B.e,0,B.j),1),A.bd(w,w,w,w,BA.EW,w,w,new C.dD9(d),w,w,w,"Fechar",w)],r),B.i,w,B.d,B.e,0,w),B.a_,f],r),B.as,w,B.d,B.e,0,B.j),w,B.E,w,w,w,w,!1,B.B),B.h,w,new A.aE(0,1/0,0,v.a.b*0.88),D.aL6,w,w,w,B.f4,BP.DT,w,w,w),B.W,!1)},
alo(d,e){var w=null,v=x.p,u=A.a([D.bup,B.a_,A.d(d,w,w,w,w,w,B.fb,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.J,A.fu(B.cM,w,e,A.hi(w,w,w,w,w,w,w,w,w,Ai.fO,w,w,w,w,w,D.aIs,w,w,w,w))],v))
return new A.B(M.Ny,A.x(u,B.i,w,B.d,B.e,0,B.j),w)},
SU(d){return this.alo(d,null)},
aBE(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eW(n.gaK9()),k=l==null,j=k?"Direito Constitucional":E.iM(J.w(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.S(l)
w=E.iM(k.h(l,"subtema")).length===0?E.iM(k.h(l,"tema")):E.iM(k.h(l,"subtema"))}k=A.r(16)
v=A.r(16)
u=A.a([C.kh(n.a.d).a.j(0.2),C.kh(n.a.d).a.j(0.05)],x.Y)
t=A.r(16)
s=A.dO(By.xb,new A.a9(76,88,new C.GP(j,m),m),B.a0,m)
r=n.a.d
q=x.p
r=A.F(A.a([A.am(B.k6,C.kh(r).b,m,m,m,12),Bn.j2,A.a1(new A.cM(B.aV,B.a2,B.h,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.ae(m,m,C.kh(r).b,m,m,m,m,m,m,m,m,10,m,m,B.V,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),m),1)],q),B.i,m,B.d,B.e,0,m)
p=A.d(w,m,1,B.x,m,m,S.awQ,m,m,m)
o=n.a.d
return A.b3(!1,B.H,!0,k,A.aG(!1,v,!0,A.wp(A.F(A.a([s,BG.wm,A.a1(A.x(A.a([r,B.cz,p,B.cz,A.F(A.a([A.v(m,m,B.h,m,m,new A.t(C.kh(o).b,m,m,m,m,m,B.af),m,6,m,m,m,m,m,6),B.b_,A.a1(A.d(j,m,1,B.x,m,m,A.ae(m,m,C.kh(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.i,m,B.d,B.e,0,m)],q),B.n,m,B.aq,B.e,0,B.j),1),new A.B(S.a0F,A.am(B.kM,C.kh(n.a.d).b,m,m,m,28),m)],q),B.i,m,B.d,B.e,0,m),m,new A.t(m,m,m,t,m,new A.aZ(B.a2,B.aE,B.O,u,m,m),B.l),88,m,m),m,!0,m,m,m,m,D.fim,m,m,m,m,m,m,new C.dD0(n,l,j),m,m,m,m,m,m,m),B.h,B.K,0,m,m,m,m,m,B.T)},
bfI(){return new Ao.Em(this.ga0b(),C.kh(this.a.d).a,new C.dCF(this),D.cqv,"resumos-feynman-categoria",null)},
bFx(){var w,v,u,t,s,r=null,q=A.a([],x.p)
for(w=x.O,v=0;v<11;++v){u=B.FE[v]
t=u.a
if(t!=="S\xfamulas"){s=this.a.y==null?r:new C.dDb(this,u)
q.push(new A.B(M.MZ,new I.ny(t,"",u.c,!0,!1,r,s,r,r,r,u.b,r,new A.z("resumos-feynman-lei-"+t,w),r,64,r),r))}}return A.x(q,B.as,D.feL,B.d,B.e,0,B.j)},
bFB(){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u=D.c6V[v]
t=this.a.y==null?s:new C.dDd(this)
r.push(new A.B(M.MZ,new I.ny(u,"",B.cF,!0,!1,s,t,s,s,s,B.dh,s,new A.z("resumos-feynman-sumula-"+u,w),s,64,s),s))}return A.x(r,B.as,D.fil,B.d,B.e,0,B.j)},
bUF(d){var w,v,u,t,s,r=this,q=null,p=A.ad(d,B.X,x.w).w.a.a>=1024?32:16,o=B.b.q(r.cx).length===0,n=r.galx(),m=r.bKE(d),l=x.p,k=A.a([],l)
if(o&&C.kg(r.a.d)==="feynman"){w=A.a([r.bfI(),B.by],l)
if(r.ga0b()==="materias")B.c.v(w,A.a([r.aBE(),B.cS],l))
B.c.v(k,w)}else if(o)B.c.v(k,A.a([r.aBE(),B.cS],l))
if(!o)k.push(r.bPN())
else if(C.kg(r.a.d)==="feynman"&&r.ga0b()==="lei-seca")k.push(r.bFx())
else if(C.kg(r.a.d)==="feynman"&&r.ga0b()==="sumulas")k.push(r.bFB())
else if(r.Q&&J.bG(r.d))k.push(Ad.uJ)
else if(r.ch)k.push(r.alo("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbm1()))
else if(J.bG(r.d))k.push(r.SU("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=A.a([r.bRF()],l)
v=r.a
u=v.d
if(C.kg(u)!=="feynman"){t=v.Q
u=C.kh(u)
s=v.z
v=v.y==null?q:new C.dDv(r)
B.c.v(w,A.a([B.bp,new A.IP(v,s,u.a,t,B.FE,q)],l))}if(C.kg(r.a.d)==="conceituais")B.c.v(w,A.a([B.bp,r.bRH()],l))
if(C.kg(r.a.d)==="cornell")B.c.v(w,A.a([B.bp,D.dRp],l))
if(C.kg(r.a.d)==="feynman")B.c.v(w,A.a([B.bp,D.dRE],l))
if(C.kg(r.a.d)==="fluxograma")B.c.v(w,A.a([B.bp,D.dRF],l))
if(C.kg(r.a.d)==="sq3r")B.c.v(w,A.a([B.bp,D.dRG],l))
if(C.kg(r.a.d)==="comparativas")B.c.v(w,A.a([B.bp,D.dRo],l))
w.push(B.bp)
w.push(new C.aeD(r.a.d,q))
B.c.v(o,w)
B.c.v(k,o)}o=A.bu(!0,q,A.a([m,new A.B(new A.P(p,14,p,48),A.aP(new A.b6(Ag.oC,A.x(k,B.as,q,B.d,B.e,0,B.j),q),q,q,q),q)],l),n,q,B.W,q,q,B.B,!1)
n=r.galx()
return new A.aK(B.Q,q,B.Y,B.t,A.a([o,C.eec("resumos",C.kh(r.a.d).a,new C.dDw(r),n)],l),q)},
bRH(){var w,v,u,t,s,r,q,p,o,n=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.eu_(w)!=null){v=C.eu_(w)
v.toString
n.push(v)}u=new A.V(n,new C.dDt(this),x.b3).gD(0)
v=n.length
t=v===0?0:u/v
s=this.a.d
r=C.kh(s)
q=B.k.a6(t*100)
p=x.p
v=A.a([new Ar.ox("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aU,r.a,null),B.z,Av.ZS(D.fhj,C.kh(s).a,t,D.fnN,q,""+u+" de "+v+" conclu\xeddos"),B.z],p)
for(s=n.length,o=0;o<n.length;n.length===s||(0,A.J)(n),++o)B.c.v(v,A.a([new A.eh(new C.dDu(this,n[o]),null),B.a_],p))
return A.x(v,B.n,D.fk9,B.d,B.e,0,B.j)},
bRF(){var w,v,u=this,t=null,s=u.c
s.toString
A.ad(s,B.X,x.w).toString
s=u.a.d
w=C.kh(s)
v=C.kh(s)
s=C.kh(s).a.r8()>0.45?B.L:B.f
return A.x(A.a([new A.zD("\xc1reas do Direito",A.cK(B.Jp,D.fnY,u.gbH7(),A.c_(v.a,t,t,t,t,s,t,B.kg,B.e5,t,new A.bl(A.r(999),B.A),t,B.eu,B.q2)),w.a,t),B.z,new A.a9(t,164,Bc.h2(!0,180,t,new C.dDq(u),J.aq(u.d),D.fdt,t,B.ep,t,B.a9,new C.dDr(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.j)},
bH8(){var w=null,v=this.c
v.toString
A.dI(B.K,w,new C.dDh(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
blo(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ad(n,B.X,x.w).w
w=d.a
C.b5D(w)
v=E.dD(w)
v=A.a5(v," ","-")
u=A.r(18)
n=n.a.a>=1024?176:148
t=A.r(18)
s=A.d(w,o,2,B.x,o,o,D.ea_,o,o,o)
r=d.b
q=E.vP(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.b3(!1,B.H,!0,o,A.aG(!1,u,!0,A.v(o,new A.aK(B.Q,o,B.bK,B.t,A.a([new C.GP(w,o),D.b2F,new A.B(B.bb,A.x(A.a([B.bJ,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.e69,o,o,o)],p),B.n,o,B.d,B.e,0,B.j),o)],p),o),B.a0,o,o,new A.t(o,o,o,t,M.a9x,o,B.l),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.dCL(this,d),o,o,o,o,o,o,o),B.h,B.K,0,o,o,o,o,o,B.T)},
bFz(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dw(k.gz9()),w=w.gU(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.Ac(t)!=null)f.push(A.a6(["id",C.Ac(t).a,"area",C.Ac(t).b,"tema",C.Ac(t).c,"subtema",C.Ac(t).d],v,u))}}r=new A.ab(f,new C.dDc(),x.bi).di(0)
if(h)q=f
else if(i){f=A.I(f,x.P)
if(C.kg(k.a.d)==="conceituais")for(w=J.ag(k.r);w.t();){v=w.gC(w)
u=J.w(v,"id")
u=u==null?j:B.b.q(J.a0(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaK9()
q=f}p=C.kg(k.a.d)==="conceituais"?k.y:B.r
o=E.dD(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.J)(q),++m){l=q[m]
w=J.S(l)
v=w.h(l,"area")
v=v==null?j:B.b.q(J.a0(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.q(J.a0(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.q(J.a0(w))
if(w==null)w=""
w=E.dD(v+" "+u+" "+w)
if(A.dn(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gbE(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.SU(g))}else{w=n.length
if(w===0)f.push(k.SU("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.J)(n),++m)B.c.v(f,A.a([k.bmz(n[m],e,h,i),Z.f9],g))}if(i&&p.gbE(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(AE.mh,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.bz,j,j,j),j))}return A.x(f,B.as,j,B.d,B.e,0,B.j)},
bmz(d,e,f,g){var w,v,u=null,t=J.S(d),s=E.iM(t.h(d,"area")),r=E.iM(t.h(d,"subtema")).length===0?E.iM(t.h(d,"tema")):E.iM(t.h(d,"subtema"))
t=E.iM(t.h(d,"tema"))
w=C.kh(this.a.d)
if(f)v=B.d0
else v=g?B.ci:B.e7
return I.p5(56,u,u,f,w.a,!0,u,v,u,new C.dCU(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.F(A.a([A.dO(A.r(8),new A.a9(34,44,new C.GP(s,u),u),B.a0,u),B.N,D.B9,W.ps],x.p),B.i,u,B.d,B.F,0,u))},
bPN(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return Ad.uJ
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAe,q,q,q,q,Ak.Vh,q,q,q),B.z],w))
v.push(r.SU("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.x(v,B.as,q,B.d,B.e,0,B.j)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAe,q,q,q,q,Ak.Vh,q,q,q),B.a_],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,Y.fa,q,q,q))
v.push(B.a_)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([new A.eh(new C.dDp(r,u[s]),q),Z.f9],w))
return A.x(v,B.as,q,B.d,B.e,0,B.j)},
bmh(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.aBn(p),n=d.b,m=n===0?0:B.k.K(o/n,0,1),l=E.dD(p)
l=A.a5(l," ","-")
w=B.b.aP(B.m.p(e+1),2,"0")
v=E.vP(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.k.a6(m*100)+"%"
t=C.kh(this.a.d)
s=C.b5D(p)
r=A.F(A.a([A.dO(A.r(8),new A.a9(34,44,new C.GP(p,q),q),B.a0,q),B.N,D.B9,W.ps],x.p),B.i,q,B.d,B.F,0,q)
return I.p5(56,q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bUP(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ad(d,B.X,x.w).w.a.a>=1024?32:16,n=C.etk(B.b.q(q.cx)),m=J.bM(q.e,new C.dDy(q,n,e)),l=A.I(m,m.$ti.i("L.E")),k=J.kI(q.e,0,new C.dDz()),j=q.aBn(e),i=k===0?0:B.k.K(j/k,0,1)
m=C.Dk(q.a.d)
w=J.aq(q.e)
v=J.aq(q.e)===1?"tema":"temas"
u=E.vP(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.F(A.a([new A.dV(q.gbtU(),"Voltar",p),B.U,A.a1(new Ar.ox(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.b5D(e).b,C.kh(q.a.d).a,p),1)],s),B.i,p,B.d,B.e,0,p)
u=E.vP(k)
v=B.k.a6(i*100)
w=q.a.d
u=Av.ZS(D.fe2,C.kh(w).a,i,D.ffO,v,""+j+" de "+u+" conclu\xeddos neste m\xe9todo")
w=C.kh(w)
v=q.fr
m=v==null?q.fr=A.jE(!0,p,!0,!0,p,p,!1):v
m=A.v(p,A.aP(new A.b6(Ag.oC,A.x(A.a([t,B.a8,u,B.z,I.ur(D.feu,p,q.cy,w.a,"Buscar tema ou t\xf3pico",m,q.gaL7(),p),B.z,new Ao.Em(q.ga1x(),C.kh(q.a.d).a,new C.dDA(q),Ap.aeI,"resumos-temas-filtro",p)],s),B.as,p,B.d,B.e,0,B.j),p),p,p,p),B.h,B.L,p,p,p,p,p,p,new A.P(o,12,o,12),p,p,p)
w=A.a([],s)
if(q.Q&&J.bG(q.e))w.push(Ad.uJ)
else if(q.ch)w.push(q.alo("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dDB(q,e)))
else if(l.length===0){if(n.length!==0)v="Nenhum tema com esse nome."
else if(q.ga1x()==="concluidos")v="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else v=q.ga1x()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
w.push(q.SU(v))}else for(r=0;r<l.length;++r)B.c.v(w,A.a([q.bmB(l[r],e,r),Z.f9],s))
return A.x(A.a([m,A.a1(A.bu(!0,p,A.a([A.aP(new A.b6(Ag.oC,A.x(w,B.as,p,B.d,B.e,0,B.j),p),p,p,p)],s),p,p,new A.P(o,16,o,48),p,p,B.B,!1),1)],s),B.i,p,B.d,B.e,0,B.j)},
bmB(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.aBo(e,l),j=n.aDn(e,l),i=d.c,h=i===0?0:B.k.K(k/i,0,1),g=E.dD(l)
g=A.a5(g," ","-")
w=B.b.aP(B.m.p(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.kh(n.a.d)
r=C.b5D(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a4X,B.N],p))
o.push(A.dO(A.r(8),new A.a9(34,44,new C.GP(e,m),m),B.a0,m))
o.push(B.N)
o.push(D.B9)
o.push(W.ps)
return I.p5(56,m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.dCV(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.F(o,B.i,m,B.d,B.F,0,m))}}
C.yX.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.DF.prototype={
geb(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHL.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.F(A.a([A.v(n,n,B.h,n,n,new A.t(B.bl,n,n,A.r(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E3,K.dd(D.pq,D.fhm,D.qa,new C.bL1(d),A.c_(B.bl,n,n,n,n,B.f,n,B.kg,B.e5,n,new A.bl(A.r(999),B.A),n,n,B.q2))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.aaA[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a1,1,B.D,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.fK(A.aG(!1,n,!0,A.v(n,A.F(A.a([A.v(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Af.fm,n,n,n),B.h,n,n,new A.t(B.bl,n,n,new A.aD(p,p,p,p),n,n,B.l),n,n,n,n,R.fw,n,n,n),B.U,new A.aQ(1,B.P,A.x(A.a([A.d(u.b,n,n,n,n,n,B.mV,n,n,n),B.aO,A.d(""+u.d.length+" perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",n,n,n,n,n,Q.bg,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),A_.pt],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(n,n,new A.br(q,q,q,q),new A.aD(r,r,r,r),n,n,B.l),n,n,n,n,B.bb,n,n,n),n,!0,n,n,n,n,new A.z("cornell-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bL2(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.y,n,n,n,n,!0,B.a0,B.H,new A.aD(t,t,t,t),n),B.a_],m))}return A.x(l,B.n,D.fji,B.d,B.e,0,B.j)}}
C.IX.prototype={
J(){return new C.aRs(A.as(x.S))}}
C.aRs.prototype={
A(d){var w,v,u,t=this,s=null,r=t.a.c,q=A.ad(d,B.X,x.w).w,p=H.dM(d)?64:s,o=H.dM(d)?A.f5(s,new C.ck5(d)):s,n=A.d("Cornell, "+t.a.d+" "+r.geb(),s,s,s,s,s,B.dx,s,s,s),m=t.d,l=m?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",k=""+r.a,j=x.O,i=x.p
n=A.eS(A.a([A.bd(s,s,s,s,A.am(m?B.rn:B.vb,s,s,s,s,s),s,D.fh7,new C.ck6(t),s,s,s,l,s),new A.B(A4.iO,K.dd(D.pq,new A.z("cornell-cp-exportar-pdf-"+k,j),D.qa,new C.ck7(t,d,r),A.c_(B.y,s,s,s,s,A8.iL,s,B.kg,B.e5,s,new A.bl(A.r(999),B.A),s,s,A9.mZ)),s)],i),B.jX,s,s,s,B.f,s,o,p,s,n,s)
p=A.r(18)
o=A.v(s,A.x(A.a([A.d(t.a.d.toUpperCase()+", "+r.geb().toUpperCase(),s,s,s,s,s,D.e8V,s,s,s),B.ai,A.d(r.b,s,s,s,s,s,S.J5,s,s,s),B.aa,D.ev0],i),B.n,s,B.d,B.e,0,B.j),B.h,B.bl,s,s,s,s,s,s,B.ao,s,s,1/0)
l=A.a([t.alp(B.a1,L.jZ,A8.iL,A.a([A.d(r.c,s,s,s,s,s,D.UP,s,s,s)],i),"Texto da lei"),B.by],i)
if(q.a.a>=768)l.push(new A.q0(A.F(A.a([A.a1(t.aJr(r),36),D.fou,A.a1(t.axR(r),64)],i),B.as,s,B.d,B.e,0,s),s))
else B.c.v(l,A.a([t.aJr(r),D.b3X,t.axR(r)],i))
l.push(B.by)
q=A.a([],i)
for(m=r.f,w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
q.push(new A.B(B.bm,A.F(A.a([A.v(s,s,B.h,s,s,new A.t(B.dR,s,s,s,s,s,B.af),s,7,s,G.nG,s,s,s,7),B.ah,new A.aQ(1,B.P,A.d(u,s,s,s,s,s,D.q3,s,s,s),s)],i),B.n,s,B.d,B.e,0,s),s))}l.push(t.alp(B.eZ,D.Lo,B.dR,q,"Pegadinhas de prova"))
l.push(B.a8)
l.push(t.alp(B.ic,G.xB,B.be,A.a([A.d(r.r,s,s,s,s,s,D.q3,s,s,s),B.a_,A.d("Frase para guardar: "+r.w,s,s,s,s,s,D.e6v,s,s,s)],i),"S\xedntese Cornell"))
return A.bD(n,B.L,A.dp(A.aP(new A.b6(B.i8,A.v(s,A.x(A.a([o,new A.B(B.ao,A.x(l,B.n,s,B.d,B.e,0,B.j),s)],i),B.n,s,B.d,B.e,0,B.j),B.a0,s,s,new A.t(B.y,s,s,p,D.R1,s,B.l),s,s,new A.z("cornell-cp-folha-"+k,j),s,s,s,s,s),s),s,s,s),s,B.E,s,B.ad,s,s,!1,B.B),s,s,s)},
aJr(d){var w,v,u,t=null,s=x.p,r=A.a([D.eqE,B.a_],s)
for(w=d.d,v=0;v<w.length;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.efx,t,t,t),B.z],s))}return A.x(r,B.n,t,B.d,B.e,0,B.j)},
axR(d){var w,v,u,t,s,r,q=this,p=null,o=x.p,n=A.a([D.emo,B.a_],o)
for(w=d.e,v=q.e,u=0;u<w.length;++u){t=q.d
s=t?new C.ck3(q,u):p
t=t&&!v.k(0,u)?0.12:1
r=w[u]
n.push(A.ca(p,new A.mm(t,new A.B(B.bm,A.F(A.a([A.v(p,p,B.h,p,p,new A.t(B.bl,p,p,p,p,p,B.af),p,7,p,G.nG,p,p,p,7),B.ah,new A.aQ(1,B.P,A.d(r,p,p,p,p,p,D.q3,p,p,p),p)],o),B.n,p,B.d,B.e,0,p),p),p),B.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,p,p,p,p,p,p,p,p,p,p,p,!1,B.at))}if(q.d)n.push(D.dng)
return A.x(n,B.n,p,B.d,B.e,0,B.j)},
alp(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)}}
C.DG.prototype={
geb(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHM.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.F(A.a([A.v(n,n,B.h,n,n,new A.t(B.ar,n,n,A.r(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E3,K.dd(D.pq,D.fdp,D.qa,new C.bL4(d),A.c_(B.ar,n,n,n,n,B.L,n,B.kg,B.e5,n,new A.bl(A.r(999),B.A),n,n,B.q2))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.ab9[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a1,1,B.D,-1)
p=new A.ao(999,999)
o=u.z
B.c.v(l,A.a([new A.fK(A.aG(!1,n,!0,A.v(n,A.F(A.a([A.v(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,D.eb5,n,n,n),B.h,n,n,new A.t(B.ar,n,n,new A.aD(p,p,p,p),n,n,B.l),n,n,n,n,R.fw,n,n,n),B.U,new A.aQ(1,B.P,A.x(A.a([A.d(u.b,n,n,n,n,n,B.mV,n,n,n),B.aO,A.d("Explique simples, analogia, lacunas e ensine de volta",n,n,n,n,n,Q.bg,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),A_.pt],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(n,n,new A.br(q,q,q,q),new A.aD(r,r,r,r),n,n,B.l),n,n,n,n,B.bb,n,n,n),n,!0,n,n,n,n,new A.z("feynman-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bL5(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.y,n,n,n,n,!0,B.a0,B.H,new A.aD(t,t,t,t),n),B.a_],m))}return A.x(l,B.n,D.fkM,B.d,B.e,0,B.j)}}
C.IY.prototype={
J(){return new C.aRv(A.as(x.S))}}
C.aRv.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.a.c,n=H.dM(d)?64:p,m=H.dM(d)?A.f5(p,new C.ckG(d)):p,l=A.d("Feynman, "+q.a.d+" "+o.geb(),p,p,p,p,p,B.dx,p,p,p),k=q.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=""+o.a,h=x.O,g=x.p
l=A.eS(A.a([A.bd(p,p,p,p,A.am(k?B.rn:B.vb,p,p,p,p,p),p,D.fnO,new C.ckH(q),p,p,p,j,p),new A.B(A4.iO,K.dd(D.pq,new A.z("feynman-cp-exportar-pdf-"+i,h),D.qa,new C.ckI(q,d,o),A.c_(B.y,p,p,p,p,B.be,p,B.kg,B.e5,p,new A.bl(A.r(999),B.A),p,p,A9.mZ)),p)],g),B.ic,p,p,p,B.f,p,m,n,p,l,p)
n=A.r(18)
m=A.v(p,A.x(A.a([A.d(q.a.d.toUpperCase()+", "+o.geb().toUpperCase(),p,p,p,p,p,D.ech,p,p,p),B.ai,A.d(o.b,p,p,p,p,p,D.e3X,p,p,p),B.aa,D.ehZ],g),B.n,p,B.d,B.e,0,B.j),B.h,B.ar,p,p,p,p,p,p,B.ao,p,p,1/0)
j=A.a([q.a4L(B.ic,G.xB,B.be,A.a([A.d(o.c,p,p,p,p,p,D.UP,p,p,p)],g),"Texto da lei"),B.by,q.alq(0,"1. Explique simples",o.d),q.alq(1,"2. Analogia do dia a dia",o.e),q.alq(2,"3. Exemplo resolvido",o.f),q.bLq(3,"4. Lacunas, onde trava",o.r)],g)
if(q.d)j.push(D.dne)
k=A.a([],g)
for(w=o.w,v=0;v<w.length;v=u){u=v+1
k.push(new A.B(B.bM,A.d(""+u+". "+w[v],p,p,p,p,p,D.e3D,p,p,p),p))}j.push(q.a4L(B.a1,L.jZ,V.CK,k,"5. Ensine de volta, sem olhar"))
j.push(B.a8)
k=A.a([],g)
for(w=o.x,t=w.length,s=0;s<w.length;w.length===t||(0,A.J)(w),++s){r=w[s]
k.push(new A.B(B.bm,A.F(A.a([A.v(p,p,B.h,p,p,new A.t(B.dR,p,p,p,p,p,B.af),p,7,p,G.nG,p,p,p,7),B.ah,new A.aQ(1,B.P,A.d(r,p,p,p,p,p,D.q3,p,p,p),p)],g),B.n,p,B.d,B.e,0,p),p))}j.push(q.a4L(B.eZ,D.Lo,B.dR,k,"Pegadinhas de prova"))
j.push(B.a8)
j.push(q.a4L(B.ic,G.xB,B.be,A.a([A.d(o.y,p,p,p,p,p,D.efb,p,p,p)],g),"Frase para guardar"))
return A.bD(l,B.L,A.dp(A.aP(new A.b6(B.i8,A.v(p,A.x(A.a([m,new A.B(B.ao,A.x(j,B.n,p,B.d,B.e,0,B.j),p)],g),B.n,p,B.d,B.e,0,B.j),B.a0,p,p,new A.t(B.y,p,p,n,D.R1,p,B.l),p,p,new A.z("feynman-cp-folha-"+i,h),p,p,p,p,p),p),p,p,p),p,B.E,p,B.ad,p,p,!1,B.B),p,p,p)},
alq(d,e,f){var w=null,v=this.d,u=v?new C.ckE(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.ayb,w,w,w)
return new A.B(B.kF,A.ca(w,A.x(A.a([t,B.M,A.d(f,w,w,w,w,w,A.ae(w,w,B.a5.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,w,!1,B.at),w)},
bLq(d,e,f){var w,v,u,t,s,r=null,q=this.d,p=q?new C.ckC(this,d):r,o=A.d(e.toUpperCase(),r,r,r,r,r,D.ayb,r,r,r)
q=q&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=f.length,t=0;t<f.length;f.length===u||(0,A.J)(f),++t){s=f[t]
v.push(new A.B(B.bm,A.F(A.a([A.v(r,r,B.h,r,r,new A.t(B.ar,r,r,r,r,r,B.af),r,7,r,G.nG,r,r,r,7),B.ah,new A.aQ(1,B.P,A.d(s,r,r,r,r,r,D.q3,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))}return new A.B(B.kF,A.ca(r,A.x(A.a([o,B.M,A.fj(A.x(v,B.i,r,B.d,B.e,0,B.j),r,q)],w),B.n,r,B.d,B.e,0,B.j),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,r,r,r,r,r,!1,B.at),r)},
a4L(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)}}
C.q9.prototype={}
C.ui.prototype={
geb(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHN.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.F(A.a([A.v(n,n,B.h,n,n,new A.t(B.dS,n,n,A.r(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E3,K.dd(D.pq,D.fhx,D.qa,new C.bL7(d),A.c_(B.dS,n,n,n,n,B.f,n,B.kg,B.e5,n,new A.bl(A.r(999),B.A),n,n,B.q2))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.Q_[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a1,1,B.D,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.fK(A.aG(!1,n,!0,A.v(n,A.F(A.a([A.v(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Af.fm,n,n,n),B.h,n,n,new A.t(B.dS,n,n,new A.aD(p,p,p,p),n,n,B.l),n,n,n,n,R.fw,n,n,n),B.U,new A.aQ(1,B.P,A.x(A.a([A.d(u.b,n,n,n,n,n,Bv.ex,n,n,n),B.aO,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",n,n,n,n,n,D.e7I,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),D.byf],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(n,n,new A.br(q,q,q,q),new A.aD(r,r,r,r),n,n,B.l),n,n,n,n,B.bb,n,n,n),n,!0,n,n,n,n,new A.z("fluxograma-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bL8(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.y,n,n,n,n,!0,B.a0,B.H,new A.aD(t,t,t,t),n),B.a_],m))}return A.x(l,B.n,D.fhA,B.d,B.e,0,B.j)}}
C.Eo.prototype={
J(){return new C.akp(A.a([],x.f7))}}
C.akp.prototype={
galw(){var w=this.r
return w==null?this.r=A.ix(0,!0,null,null):w},
m(){var w=this.r
if(w!=null)w.m()
this.Z()},
a3R(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a3R=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.lg(null,null,!0,null,new C.ckP(),r,null,!0,x.e_),$async$a3R)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.galw().fl(0,B.aw,B.dH)
w=1
break}A.af(r,!1).ceN(A.bn(new C.ckQ(s),null,x.H))
case 1:return A.k(u,v)}})
return A.l($async$a3R,v)},
aL9(d){var w=this
w.l(new C.ckS(w,d,w.a.c.e[w.d]))},
bQ_(){return this.l(new C.ckR(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=H.dM(a0)?64:k,h=H.dM(a0)?A.f5(k,new C.ckT(a0)):k,g=A.d("Fluxograma, "+l.a.d+" "+j.geb(),k,k,k,k,k,G.Vd,k,k,k),f=""+j.a,e=x.O,d=x.p
g=A.eS(A.a([new A.B(A4.iO,K.dd(D.pq,new A.z("fluxograma-cp-exportar-pdf-"+f,e),D.qa,new C.ckU(l,a0,j),A.c_(B.f,k,k,k,k,D.a_B,k,B.kg,B.e5,k,new A.bl(A.r(999),B.A),k,k,A9.mZ)),k)],d),D.a_B,k,k,k,B.f,k,h,i,k,g,k)
i=l.galw()
h=A.r(18)
w=A.ai(B.a1,1)
v=A.v(k,A.x(A.a([A.d(l.a.d.toUpperCase()+", "+j.geb().toUpperCase(),k,k,k,k,k,D.e8h,k,k,k),B.ai,A.d(j.b,k,k,k,k,k,S.J5,k,k,k),B.aa,D.egH],d),B.n,k,B.d,B.e,0,B.j),B.h,B.dS,k,k,k,k,k,k,B.ao,k,k,1/0)
u=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),k,k,k,k,k,D.axm,k,k,k),B.a_],d)
for(t=l.f,s=j.e,r=0;r<t.length;++r){q=A.a([],d)
if(r>0)q.push(D.Cf)
p=s[r]
o=t[r]?"SIM, "+p.b:"N\xc3O, "+p.c
q.push(l.bkS(p.a+"\nResposta: "+o,!0))
B.c.v(u,q)}q=l.e
if(q==null){q=A.a([],d)
if(t.length!==0)q.push(D.Cf)
q.push(l.azL(s[l.d].a,!0))
q.push(B.a8)
t=A.c_(B.dS,k,k,k,k,B.f,k,D.auU,k,k,k,k,k,B.dx)
t=A.a1(A.cK(A.d("SIM, "+s[l.d].b,k,k,k,k,k,k,k,k,k),D.fi3,new C.ckV(l),t),1)
p=A.c_(B.cZ,k,k,k,k,B.f,k,D.auU,k,k,k,k,k,B.dx)
q.push(A.F(A.a([t,B.U,A.a1(A.cK(A.d("N\xc3O, "+s[l.d].c,k,k,k,k,k,k,k,k,k),D.fiX,new C.ckW(l),p),1)],d),B.i,k,B.d,B.e,0,k))
B.c.v(u,q)}else{t=A.r(16)
B.c.v(u,A.a([D.Cf,A.v(k,A.d(q,k,k,k,k,k,D.eae,k,k,k),B.h,k,k,new A.t(D.aUm,k,k,t,k,k,B.l),k,k,D.fgu,k,B.ad,k,k,1/0),B.a8,A.fA(D.bvx,D.fht,D.ewU,l.gbPZ(),A.hi(k,k,k,k,k,k,k,k,k,D.ne,k,B.j0,k,k,k,k,k,k,k,k))],d))}u.push(B.bp)
u.push(A.d("Mapa completo do fluxo".toUpperCase(),k,k,k,k,k,D.axm,k,k,k))
u.push(B.a_)
for(r=0;r<s.length;++r){t=A.a([],d)
if(r>0)t.push(D.Cf)
t.push(new C.ckX(l,j,r).$0())
B.c.v(u,t)}u.push(B.aR)
u.push(l.alr(D.Zz,D.a_Q,D.ne,A.a([A.d(j.f,k,k,k,k,k,Au.V7,k,k,k)],d),"Exemplo percorrendo o fluxo"))
u.push(B.a8)
t=A.a([],d)
for(s=j.r,q=s.length,n=0;n<s.length;s.length===q||(0,A.J)(s),++n){m=s[n]
t.push(new A.B(B.bm,A.F(A.a([A.v(k,k,B.h,k,k,new A.t(B.dR,k,k,k,k,k,B.af),k,7,k,G.nG,k,k,k,7),B.ah,new A.aQ(1,B.P,A.d(m,k,k,k,k,k,Au.V7,k,k,k),k)],d),B.n,k,B.d,B.e,0,k),k))}u.push(l.alr(B.eZ,D.aZd,A0.m8,t,"Pegadinhas de prova"))
u.push(B.a8)
u.push(l.alr(D.Zz,D.a_Q,D.ne,A.a([A.d(j.w,k,k,k,k,k,D.edr,k,k,k)],d),"Frase para guardar"))
return A.bD(g,B.L,new A.aK(B.Q,k,B.Y,B.t,A.a([A.dp(A.aP(new A.b6(B.i8,A.v(k,A.x(A.a([v,new A.B(B.ao,A.x(u,B.n,k,B.d,B.e,0,B.j),k)],d),B.n,k,B.d,B.e,0,B.j),B.a0,k,k,new A.t(L.jZ,k,w,h,k,k,B.l),k,k,new A.z("fluxograma-cp-folha-"+f,e),k,k,k,k,k),k),k,k,k),i,B.E,k,B.ad,k,k,!1,B.B),C.eec("fluxograma-cp",B.dS,l.gbM7(),l.galw())],d),k),k,k,k)},
azM(d,e,f){var w,v,u,t=null
if(e)w=D.aX8
else w=f?D.aTu:B.y
v=A.r(16)
u=f?B.ar:B.dS
u=A.ai(u,f||e?2:1)
return A.v(t,A.d(d,t,t,t,t,t,D.eg0,t,t,t),B.h,t,t,new A.t(w,t,u,v,t,t,B.l),t,t,t,t,B.bb,t,t,1/0)},
bkS(d,e){return this.azM(d,e,!1)},
azL(d,e){return this.azM(d,!1,e)},
aL8(d,e,f,g){var w=null,v=g.j(0.08),u=A.r(14),t=A.ai(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ae(w,w,g.u(0,B.dS)?D.ne:A0.m8,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.v(w,A.x(A.a([s,B.ai,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.e3K,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(v,w,t,u,w,w,B.l),w,w,w,w,B.bc,w,w,w)},
alr(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)}}
C.mq.prototype={
guD(){var w,v,u=this.c,t=A.U("\\d+",!0,!1,!1,!1).br(u)
if(t==null)w=0
else{v=t.b[0]
v.toString
v=A.bb(v,null)
w=v==null?0:v}if(B.b.S(u.toUpperCase(),"ADCT"))return 1e5+w
return w},
M4(){var w=this
return A.a6(["artigo_id",w.a,"lei_slug",w.b,"numero_canonico",w.c,"metodo",w.d,"titulo",w.e,"frase_guardar",w.f,"pegadinhas",w.r,"aplicavel",w.w,"motivo_nao_aplicavel",w.x,"conteudo",w.y,"versao_padrao",w.z],x.N,x.z)},
hs(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=d.length,v=x.f,u=this.y,t=x.N,s=x.z,r=0;r<w;++r){q=u.h(0,d[r])
if(v.b(q)){p=J.cL(q,t,s)
o=p.h(0,"texto")
if(o==null)o=p.h(0,"conteudo")
n=o==null?null:B.b.q(J.a0(o))
if(n==null)n=""
if(n.length!==0)return n}else{o=q==null
m=o?null:B.b.q(J.a0(q))
if((m==null?"":m).length!==0){w=o?null:B.b.q(J.a0(q))
return w==null?"":w}}}return""},
qN(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.a4I(v.h(0,t))
if(s.length!==0)return s}return B.u},
z7(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.eX8(v.h(0,t))
if(s.length!==0)return s}return U.bi},
gS7(){var w=this.r
return w.length!==0?w:this.qN(D.cNx)},
cdo(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.z7(D.cNC),j=x.s,i=A.a([],j),h=A.a([],j)
for(j=k.length,w=0;w<k.length;k.length===j||(0,A.J)(k),++w){v=k[w]
u=v.h(0,"pergunta")
if(u==null)u=v.h(0,"titulo")
if(u==null)u=v.h(0,"texto")
t=u==null?null:B.b.q(J.a0(u))
if(t==null)t=""
if(t.length===0)continue
i.push(t)
u=v.h(0,"resposta")
if(u==null)u=v.h(0,"conteudo")
s=u==null?null:B.b.q(J.a0(u))
if(s==null)s=""
if(s.length!==0)h.push(s)}if(i.length===0)B.c.v(i,l.qN(D.cNB))
r=l.qN(D.ch9)
if(r.length===0&&h.length!==0)r=h
q=l.hs(D.cFf)
if(i.length===0&&r.length===0&&q.length===0)return null
j=l.guD()
u=F.fZ(l.c)
p=l.e
p=p.length!==0?p:l.hs(D.zq)
o=l.hs(D.vB)
n=l.gS7()
m=l.f
return new C.DF(j,p,o,i,r,n,q,m.length!==0?m:l.hs(D.za),u)},
cdp(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="explicacao",k=n.hs(D.cIx),j=n.qN(D.cv3),i=n.hs(D.adH),h=n.z7(D.cIE),g=x.s,f=A.a([],g)
for(w=h.length,v=x.J,u=0;u<h.length;h.length===w||(0,A.J)(h),++u){t=h[u]
s=t.h(0,"ponto")
if(s==null)s=t.h(0,"titulo")
s=s==null?m:B.b.q(J.a0(s))
if((s==null?"":s).length===0){s=t.h(0,l)
if(s==null)s=t.h(0,"texto")
s=s==null?m:B.b.q(J.a0(s))
s=(s==null?"":s).length!==0}else s=!0
if(s){s=t.h(0,"ponto")
if(s==null)s=t.h(0,"titulo")
s=s==null?m:B.b.q(J.a0(s))
if(s==null)s=""
r=t.h(0,l)
if(r==null)r=t.h(0,"texto")
r=r==null?m:B.b.q(J.a0(r))
f.push(new A.V(A.a([s,r==null?"":r],g),new C.bJ5(),v).a5(0,": "))}}if(f.length===0)B.c.v(f,n.qN(D.cIF))
q=n.qN(D.cGr)
if(k.length===0&&j.length===0&&i.length===0)return m
g=n.guD()
w=F.fZ(n.c)
v=n.e
v=v.length!==0?v:n.hs(D.zq)
s=n.hs(D.vB)
r=B.c.a5(j,"\n\n")
p=n.gS7()
o=n.f
return new C.DG(g,v,s,k,r,i,f,q,p,o.length!==0?o:n.hs(D.za),w)},
cdr(){var w,v,u,t,s,r,q=this,p=q.hs(D.cld),o=q.qN(D.cND),n=q.qN(D.cIL),m=q.qN(D.cPK),l=q.qN(D.cPN)
if(p.length===0&&o.length===0&&n.length===0)return null
w=q.guD()
v=F.fZ(q.c)
u=q.e
u=u.length!==0?u:q.hs(D.zq)
t=q.hs(D.vB)
s=q.gS7()
r=q.f
return new C.DH(w,u,t,p,o,n,m,l,s,r.length!==0?r:q.hs(D.za),v)},
cdn(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.z7(D.cIN),e=A.a([],x.W)
for(w=f.length,v=0;v<f.length;f.length===w||(0,A.J)(f),++v){u=f[v]
t=u.h(0,"criterio")
if(t==null)t=u.h(0,"item")
if(t==null)t=u.h(0,"aspecto")
s=t==null?g:B.b.q(J.a0(t))
if(s==null)s=""
t=u.h(0,"primeira")
if(t==null)t=u.h(0,"a")
if(t==null)t=u.h(0,"coluna_a")
if(t==null)t=u.h(0,"primeiro")
r=t==null?g:B.b.q(J.a0(t))
if(r==null)r=""
t=u.h(0,"segunda")
if(t==null)t=u.h(0,"b")
if(t==null)t=u.h(0,"coluna_b")
if(t==null)t=u.h(0,"segundo")
q=t==null?g:B.b.q(J.a0(t))
if(q==null)q=""
if(s.length===0&&r.length===0&&q.length===0)continue
e.push(new C.jG(s,r,q))}if(e.length===0)for(w=J.ag(C.dPH(h.y.h(0,"linhas"))),t=x.j;w.t();){p=w.gC(w)
if(t.b(p)&&J.aq(p)>=3){o=J.S(p)
n=o.h(p,0)
n=n==null?g:B.b.q(J.a0(n))
if(n==null)n=""
m=o.h(p,1)
m=m==null?g:B.b.q(J.a0(m))
if(m==null)m=""
o=o.h(p,2)
o=o==null?g:B.b.q(J.a0(o))
e.push(new C.jG(n,m,o==null?"":o))}}if(e.length===0)return g
w=h.guD()
t=F.fZ(h.c)
o=h.e
o=o.length!==0?o:h.hs(D.zq)
n=h.hs(D.vB)
m=h.hs(D.ca_)
l=h.hs(D.cnQ)
k=h.hs(D.cxP)
j=h.gS7()
i=h.f
return new C.DE(w,o,n,m,l,e,k,j,i.length!==0?i:h.hs(D.za),t)},
cdq(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="caminho_sim",j="caminho_nao",i=m.z7(D.cNl),h=A.a([],x.l)
for(w=i.length,v=0;v<i.length;i.length===w||(0,A.J)(i),++v){u=i[v]
t=u.h(0,"pergunta")
if(t==null)t=u.h(0,"decisao")
if(t==null)t=u.h(0,"titulo")
s=t==null?l:B.b.q(J.a0(t))
if(s==null)s=""
if(s.length===0)continue
t=new C.bJ6()
r=u.h(0,"sim")
if(r==null)r=u.h(0,k)
r=r==null?l:B.b.q(J.a0(r))
if((r==null?"":r).length===0)r="Segue"
else{r=u.h(0,"sim")
if(r==null)r=u.h(0,k)
r=r==null?l:B.b.q(J.a0(r))
if(r==null)r=""}q=u.h(0,"nao")
if(q==null)q=u.h(0,"n\xe3o")
if(q==null)q=u.h(0,j)
q=q==null?l:B.b.q(J.a0(q))
if((q==null?"":q).length===0)q="Para aqui"
else{q=u.h(0,"nao")
if(q==null)q=u.h(0,"n\xe3o")
if(q==null)q=u.h(0,j)
q=q==null?l:B.b.q(J.a0(q))
if(q==null)q=""}p=u.h(0,"resultado_sim")
p=t.$1(p==null?u.h(0,"resultadoSim"):p)
o=u.h(0,"resultado_nao")
h.push(new C.q9(s,r,q,p,t.$1(o==null?u.h(0,"resultadoNao"):o)))}if(h.length===0)return l
n=m.hs(D.cFV)
w=m.guD()
t=m.c
r=F.fZ(t)
q=m.e
q=q.length!==0?q:m.hs(D.zq)
m.hs(D.vB)
if(n.length===0)F.fZ(t)
t=m.hs(D.adH)
p=m.gS7()
o=m.f
return new C.ui(w,q,h,t,p,o.length!==0?o:m.hs(D.za),r)},
cf4(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=this.z7(D.cPD),a4=A.a([],x.aq)
for(w=a3.length,v=x.f,u=x.j,t=x.s,s=x.N,r=x.z,q=x.o,p=0;p<a3.length;a3.length===w||(0,A.J)(a3),++p){o=a3[p]
n=o.h(0,"titulo")
if(n==null)n=o.h(0,"nome")
if(n==null)n=o.h(0,"topico")
m=n==null?a2:B.b.q(J.a0(n))
if(m==null)m=""
n=o.h(0,"resumo")
if(n==null)n=o.h(0,"texto")
if(n==null)n=o.h(0,"conteudo")
l=n==null?a2:B.b.q(J.a0(n))
if(l==null)l=""
if(m.length===0&&l.length===0)continue
k=o.h(0,"tabela")
j=a2
if(v.b(k)){i=J.cL(k,s,r)
h=C.a4I(i.h(0,"colunas"))
n=A.a([],q)
for(g=J.ag(C.dPH(i.h(0,"linhas")));g.t();){f=g.gC(g)
if(u.b(f)){e=A.a([],t)
for(d=J.ag(f);d.t();){a0=d.gC(d)
a1=a0==null?a2:B.b.q(J.a0(a0))
e.push(a1==null?"":a1)}n.push(e)}}if(h.length!==0&&n.length!==0){g=i.h(0,"titulo")
g=g==null?a2:B.b.q(J.a0(g))
j=new A3.aJI(g==null?"":g,h,n)}}n=o.h(0,"palavra_chave")
if(n==null)n=o.h(0,"palavraChave")
if(n==null)n=o.h(0,"chave")
n=n==null?a2:B.b.q(J.a0(n))
if(n==null)n=""
g=o.h(0,"itens")
g=C.a4I(g==null?o.h(0,"pontos"):g)
e=o.h(0,"nota")
if(e==null)e=o.h(0,"observacao")
e=e==null?a2:B.b.q(J.a0(e))
if(e==null)e=""
a4.push(new A3.hr(m,n,l,g,e,a2,C.a4I(o.h(0,"destaques")),j,C.a4I(o.h(0,"fluxo"))))}return a4},
b1C(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="titulo",a0=null,a1="nome",a2="texto",a3="conteudo",a4=A.a([],x.k),a5=new C.bJ7(a4),a6=e.d
if(a6==="conceituais"){w=x.s
a5.$2("Ideia central",A.a([e.hs(D.cFE),e.hs(D.cxD)],w))
for(v=e.z7(D.cw8),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
r=s.h(0,d)
if(r==null)r=s.h(0,a1)
r=r==null?a0:B.b.q(J.a0(r))
if((r==null?"":r).length===0)r="Bloco"
else{r=s.h(0,d)
if(r==null)r=s.h(0,a1)
r=r==null?a0:B.b.q(J.a0(r))
if(r==null)r=""}q=s.h(0,a2)
if(q==null)q=s.h(0,a3)
q=q==null?a0:B.b.q(J.a0(q))
a5.$2(r,A.a([q==null?"":q],w))}p=e.y.h(0,"exemplo")
if(x.f.b(p)){o=J.cL(p,x.N,x.z)
v=C.vL(o.h(0,d))
u=o.h(0,a2)
a5.$2("Exemplo",A.a([v,C.vL(u==null?o.h(0,a3):u)],w))}else a5.$2("Exemplo",A.a([C.vL(p)],w))
v=A.a([],w)
for(u=e.z7(D.cSX),r=u.length,q=x.J,t=0;t<u.length;u.length===r||(0,A.J)(u),++t){n=u[t]
m=n.h(0,d)
if(m==null)m=n.h(0,"termo")
m=m==null?a0:B.b.q(J.a0(m))
if(m==null)m=""
l=n.h(0,a2)
if(l==null)l=n.h(0,"definicao")
l=l==null?a0:B.b.q(J.a0(l))
v.push(new A.V(A.a([m,l==null?"":l],w),new C.bJ9(),q).a5(0,": "))}a5.$2("Termos",v)}if(a6==="palacio"){a6=x.s
a5.$2("O pal\xe1cio",A.a([e.hs(D.cc1)],a6))
k=e.z7(D.cEm)
for(j=0;j<k.length;){i=k[j]
w=i.h(0,a1)
if(w==null)w=i.h(0,"lugar")
if(w==null)w=i.h(0,"comodo")
if(w==null)w=i.h(0,d)
h=w==null?a0:B.b.q(J.a0(w))
if(h==null)h="";++j
w=""+j
w=h.length===0?"Parada "+w:w+". "+h
v=i.h(0,"imagem")
if(v==null)v=i.h(0,"cena")
v=v==null?a0:B.b.q(J.a0(v))
if(v==null)v=""
u=i.h(0,"associacao")
if(u==null)u=i.h(0,a2)
if(u==null)u=i.h(0,a3)
u=u==null?a0:B.b.q(J.a0(u))
if(u==null)u=""
r=i.h(0,"item")
if(r==null)r=i.h(0,"regra")
r=r==null?a0:B.b.q(J.a0(r))
a5.$2(w,A.a([v,u,r==null?"":r],a6))}a5.$2("Percurso de revis\xe3o",e.qN(D.cNA))}if(a4.length===0)for(a6=e.y,a6=a6.gc0(a6),a6=a6.gU(a6),w=x.f,v=x.s,u=x.N,r=x.z;a6.t();){q=a6.gC(a6)
m=q.a
if(D.dSX.k(0,m))continue
m=A.a5(m,"_"," ")
l=A.U("^\\w",!0,!1,!1,!1)
h=A.e1M(m,l,new C.bJa(),0)
g=q.b
if(w.b(g)){f=J.cL(g,u,r)
q=f.h(0,d)
q=q==null?a0:B.b.q(J.a0(q))
if(q==null)q=""
m=f.h(0,a2)
if(m==null)m=f.h(0,a3)
if(m==null)m=f.h(0,"resumo")
m=m==null?a0:B.b.q(J.a0(m))
a5.$2(h,A.a([q,m==null?"":m],v))}else a5.$2(h,C.a4I(g))}return a4},
gaq(){return this.e}}
C.OW.prototype={
p(d){return this.a},
$ibE:1}
C.bOy.prototype={
Ws(d,e,f){return this.cah(d,e,f)},
cah(a2,a3,a4){var w=0,v=A.m(x.fw),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ws=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:f=B.b.q(a2).toLowerCase()
e=C.jX(a3)
d=C.jX(e)+":"+B.b.q(f).toLowerCase()
a0=$.ejt.h(0,d)
if(!a4&&a0!=null&&new A.aN(Date.now(),0,!1).cR(a0.a).a<18e8){u=a0.b
w=1
break}t=4
q=A.a([],x.t)
p=0
case 7:w=9
return A.b(r.a4M(f,e,!1,p,p+500-1),$async$Ws)
case 9:o=a6
J.em(q,o)
if(J.aq(o)<500){w=8
break}p+=500
if(p>6e4){w=8
break}w=7
break
case 8:j=q
j=new A.ab(j,new C.bOA(),A.a2(j).i("ab<1,mq>")).bK(0,new C.bOB())
i=A.I(j,j.$ti.i("L.E"))
B.c.bh(i,C.eu2())
n=i
$.ejt.n(0,d,new A.W(new A.aN(Date.now(),0,!1),n))
r.QN(d,n)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a3(a1)
l=A.al(a1)
w=10
return A.b(r.a2U(d),$async$Ws)
case 10:g=a6
k=g
if(k!=null){u=k
w=1
break}if(a0!=null){u=a0.b
w=1
break}throw A.y(D.b9N)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ws,v)},
Ea(d,e,f,g){return this.c0D(d,e,f,g)},
c0D(a1,a2,a3,a4){var w=0,v=A.m(x.M),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Ea=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:i=B.b.q(a1).toLowerCase()
h=C.jX(a3)
g=B.b.q(a4)
f=g.length!==0
e=f?A.n(h)+":id:"+g:C.jX(h)+":"+B.b.q(i).toLowerCase()+":"+a2
d=$.ejs.h(0,e)
if(d!=null&&new A.aN(Date.now(),0,!1).cR(d.a).a<18e8){u=d.b
w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(r.a_b(g,h),$async$Ea)
case 10:g=a6
w=g==null?11:13
break
case 11:w=14
return A.b(r.SV(i,a2,h),$async$Ea)
case 14:w=12
break
case 13:a6=g
case 12:l=a6
w=8
break
case 9:w=15
return A.b(r.SV(i,a2,h),$async$Ea)
case 15:l=a6
case 8:q=l
if(q==null){u=null
w=1
break}p=C.bJ3(q,!0)
$.ejs.n(0,e,new A.W(new A.aN(Date.now(),0,!1),p))
r.QM(e,p)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a0=s.pop()
o=A.a3(a0)
n=A.al(a0)
w=16
return A.b(r.a2S(e),$async$Ea)
case 16:j=a6
m=j
if(m!=null){u=m
w=1
break}if(d!=null){u=d.b
w=1
break}throw A.y(D.b9M)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ea,v)},
a4M(d,e,f,g,h){return this.bKz(d,e,!1,g,h)},
bKz(d,e,f,g,h){var w=0,v=A.m(x.D),u,t,s
var $async$a4M=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:t=$.b5().b
t===$&&A.e()
s=J
w=3
return A.b(t.a3("resumos_lei_seca_metodos").aB(0,"artigo_id, lei_slug, numero_canonico, metodo, titulo, aplicavel, motivo_nao_aplicavel, versao_padrao").ab("lei_slug",d).ab("metodo",e).iV(g,h).aH(0,B.dq),$async$a4M)
case 3:u=s.dB(j,x.P)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a4M,v)},
SV(d,e,f){return this.bhG(d,e,f)},
bhG(d,e,f){var w=0,v=A.m(x.h),u,t,s
var $async$SV=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:s=$.b5().b
s===$&&A.e()
w=3
return A.b(s.a3("resumos_lei_seca_metodos").aB(0,y.q).ab("lei_slug",d).ab("metodo",f).ab("numero_canonico",e).bH(1).ev().aH(0,B.dq),$async$SV)
case 3:t=h
if(t==null){u=null
w=1
break}u=J.cL(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$SV,v)},
a_b(d,e){return this.bhI(d,e)},
bhI(d,e){var w=0,v=A.m(x.h),u,t,s
var $async$a_b=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=$.b5().b
s===$&&A.e()
w=3
return A.b(s.a3("resumos_lei_seca_metodos").aB(0,y.q).ab("artigo_id",d).ab("metodo",e).bH(1).ev().aH(0,B.dq),$async$a_b)
case 3:t=g
if(t==null){u=null
w=1
break}u=J.cL(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_b,v)},
QN(d,e){return this.bwT(d,e)},
bwT(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$QN=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$QN)
case 6:s=g
r=A.a([],x.t)
for(n=e.length,m=0;m<e.length;e.length===n||(0,A.J)(e),++m){q=e[m]
J.bf(r,q.M4())}w=7
return A.b(s.aW("String","resumos_lei_seca_indice_v1:"+d,B.R.bn(r,null)),$async$QN)
case 7:u=1
w=5
break
case 3:u=2
k=t.pop()
p=A.a3(k)
o=A.al(k)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$QN,v)},
a2U(d){return this.bEM(d)},
bEM(d){var w=0,v=A.m(x.bA),u,t=2,s=[],r,q,p,o,n,m,l
var $async$a2U=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a2U)
case 7:r=f
q=A.bh(J.w(r.a,"resumos_lei_seca_indice_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}o=J.fx(x.j.a(B.R.bx(0,q,null)),x.f)
o=A.eU(o,new C.bOz(),o.$ti.i("L.E"),x.ak)
n=A.I(o,A.N(o).i("L.E"))
B.c.bh(n,C.eu2())
p=n
o=J.aq(p)===0?null:p
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a2U,v)},
QM(d,e){return this.bwQ(d,e)},
bwQ(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$QM=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$QM)
case 6:s=g
w=7
return A.b(s.aW("String","resumos_lei_seca_artigo_v1:"+d,B.R.bn(e.M4(),null)),$async$QM)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a3(o)
q=A.al(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$QM,v)},
a2S(d){return this.bEH(d)},
bEH(d){var w=0,v=A.m(x.M),u,t=2,s=[],r,q,p,o,n,m
var $async$a2S=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a2S)
case 7:r=f
q=A.bh(J.w(r.a,"resumos_lei_seca_artigo_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}p=J.cL(x.f.a(B.R.bx(0,q,null)),x.N,x.z)
o=C.bJ3(p,!0)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a2S,v)}}
C.aeD.prototype={
J(){return new C.aZe()}}
C.aZe.prototype={
gajP(){var w=this.d
return w==null?this.d=C.jX(this.a.c):w},
gaQ8(){var w=this.e
return w==null?this.e=!1:w},
a1(){this.a7()
this.a02()},
a02(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a02=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(B0.a4T(),$async$a02)
case 7:q=a5
if(r.c==null||J.bG(q)){w=1
break}p=A.as(x.N)
for(f=0;f<130;++f){o=D.ag9[f]
J.bf(p,o.a)}n=p
m=A.a([],x.C)
for(p=J.ag(q);p.t();){l=p.gC(p)
e=J.w(l,"slug")
e=e==null?null:B.b.q(J.a0(e))
if(e==null)e=""
k=e.toLowerCase()
e=J.w(l,"nome")
d=e==null?null:B.b.q(J.a0(e))
j=d==null?"":d
if(J.aq(k)===0||J.aq(j)===0||J.mb(n,k))continue
if(J.xL(k,"constituicao-"))continue
J.bf(n,k)
e=J.w(l,"sigla")
if(e==null)e=J.w(l,"abreviacao")
a0=e==null?null:B.b.q(J.a0(e))
i=a0==null?"":a0
e=J.aq(i)===0?k.toUpperCase():i
a1=J.w(l,"categoria")
if(a1==null)a1=J.w(l,"tipo")
if(a1!=null)B.b.q(J.a0(a1))
J.bf(m,new C.ck(k,j,e))}if(J.aq(m)!==0&&r.c!=null)r.l(new C.cM1(r,m))
t=2
w=6
break
case 4:t=3
a3=s.pop()
h=A.a3(a3)
g=A.al(a3)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a02,v)},
m(){var w=this.f
if(w!=null){w.a4$=$.aA()
w.Y$=0}this.Z()},
aI8(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a5(t,v,u)}return t},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.Hx(i.gajP()),f=i.aI8(B.b.q(i.r)),e=A.a([],x.C),d=x.dd,a0=A.I(D.ag9,d),a1=i.w
B.c.v(a0,a1==null?i.w=D.cAE:a1)
a1=a0.length
w=f.length===0
v=!w
u=0
for(;u<a0.length;a0.length===a1||(0,A.J)(a0),++u){t=a0[u]
if(v){s=i.aI8(t.b+" "+t.c+" "+t.a)
s=A.dn(s,f,0)}else s=!0
if(s)e.push(t)}r=!w||i.gaQ8()?e:A.bV(e,0,A.cu(10,"count",x.S),d).bv(0)
d=x.p
a0=A.F(A.a([A.v(h,h,B.h,h,h,new A.t(g,h,h,A.r(2),h,h,B.l),h,18,h,h,h,h,h,3),B.N,D.baF],d),B.i,h,B.d,B.e,0,h)
a1=A.d("Resumos prontos de cada artigo em "+C.Ad(i.gajP())+". Escolha a lei e toque no artigo.",h,h,h,h,h,B.hL,h,h,h)
v=A.a([],d)
for(s=x.O,u=0;u<8;++u){q=D.c82[u]
p=i.d
p=q===(p==null?i.d=C.jX(i.a.c):p)?C.Hx(q):B.y
o=new A.ao(999,999)
n=new A.ao(999,999)
m=C.esF(q)
l=i.d
m=A.am(m,q===(l==null?i.d=C.jX(i.a.c):l)?B.f:B.a6,h,h,h,15)
k=C.Ad(q)
l=i.d
l=q===(l==null?i.d=C.jX(i.a.c):l)?B.f:B.a6
B.c.v(v,A.a([new A.fK(A.aG(!1,new A.aD(n,n,n,n),!0,new A.B(D.b6i,A.F(A.a([m,B.b_,A.d(k,h,h,h,h,h,new A.u(!0,l,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],d),B.i,h,B.d,B.F,0,h),h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-formato-"+q,s),h,h,h,h,h,h,new C.cM6(i,q),h,h,h,h,h,h,h),B.T,!1,0,p,h,h,h,h,!0,B.h,B.H,new A.aD(o,o,o,o),h),B.N],d))}v=A.dp(A.F(v,B.i,h,B.d,B.e,0,h),h,B.E,h,h,h,h,!1,B.a9)
p=i.f
if(p==null)p=i.f=new A.cq(B.aX,$.aA())
p=A.a([a0,B.aa,a1,B.z,v,B.z,A.d5(h,B.u,!1,h,!0,B.t,h,A.d7(),p,h,h,h,h,h,2,A.en(h,new A.cb(4,A.r(14),B.bk),h,h,h,h,h,h,!0,new A.cb(4,A.r(14),B.bk),h,h,h,h,h,B.y,!0,h,h,h,h,new A.cb(4,A.r(14),new A.av(g,1,B.D,-1)),h,h,h,h,h,h,h,h,B.i_,"Buscar lei, por exemplo C\xf3digo Penal ou CDC",h,h,h,h,h,h,h,h,h,h,!0,!0,!1,h,AH.vf,h,h,h,h,h,h,h,h,h,h,h,h,h),B.E,!0,h,h,!0,h,!1,h,B.aT,h,h,h,D.fhl,h,h,h,h,h,1,h,h,!1,"\u2022",h,new C.cM7(i),h,h,h,!1,h,h,!1,h,!0,h,B.ao,h,h,h,h,h,h,h,h,h,h,h,Al.mW,!0,B.ag,h,B.b0,h,h,h,h),B.z],d)
a0=r.length
if(a0===0)p.push(D.dmJ)
else for(u=0;u<r.length;r.length===a0||(0,A.J)(r),++u){t=r[u]
a1=new A.ao(16,16)
v=new A.ao(16,16)
j=new A.av(B.a1,1,B.D,-1)
o=new A.ao(999,999)
o=A.v(h,A.d(t.c,h,h,h,h,h,Ay.mU,h,h,h),B.h,h,h,new A.t(g,h,h,new A.aD(o,o,o,o),h,h,B.l),h,h,h,h,R.fw,h,h,h)
n=A.d(t.b,h,h,h,h,h,Ab.UT,h,h,h)
m=i.d
B.c.v(p,A.a([new A.fK(A.aG(!1,h,!0,A.v(h,A.F(A.a([o,B.U,new A.aQ(1,B.P,A.x(A.a([n,B.aO,A.d("Artigos em "+C.Ad(m==null?i.d=C.jX(i.a.c):m),h,h,h,h,h,Q.bg,h,h,h)],d),B.n,h,B.d,B.e,0,B.j),h),A_.pt],d),B.i,h,B.d,B.e,0,h),B.h,h,h,new A.t(h,h,new A.br(j,j,j,j),new A.aD(v,v,v,v),h,h,B.l),h,h,h,h,B.bb,h,h,h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-lei-"+t.a,s),h,h,h,h,h,h,new C.cM8(i,a2,t),h,h,h,h,h,h,h),B.T,!1,0,B.y,h,h,h,h,!0,B.a0,B.H,new A.aD(a1,a1,a1,a1),h),B.a_],d))}if(w&&!i.gaQ8()&&e.length>r.length){d=g.j(0.6)
d=A.hi(h,h,h,h,h,h,h,h,h,g,h,B.kg,h,h,new A.bl(A.r(999),B.A),new A.av(d,1,B.D,-1),h,h,h,h)
p.push(A.fu(A.d("Ver todas as "+e.length+" leis",h,h,h,h,h,h,h,h,h),D.fm4,new C.cM9(i),d))}return A.x(p,B.n,D.fgc,B.d,B.e,0,B.j)}}
C.RT.prototype={
J(){return new C.b07(D.cAF)}}
C.b07.prototype={
gaLa(){var w=this.a.e
return w},
a1(){this.a7()
this.Do()},
m(){var w=this.w
if(w!=null){w.a4$=$.aA()
w.Y$=0}this.Z()},
SW(d){return this.blL(d)},
Do(){return this.SW(!1)},
blL(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$SW=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.l(new C.cVe(r))
t=4
o=r.gaLa()
n=r.a
w=7
return A.b(o.Ws(n.c.a,C.jX(n.d),d),$async$SW)
case 7:q=f
if(r.c==null){w=1
break}r.l(new C.cVf(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a3(l)
if(o instanceof C.OW){p=o
if(r.c==null){w=1
break}r.l(new C.cVg(r,p))}else{if(r.c==null){w=1
break}r.l(new C.cVh(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$SW,v)},
Zu(d){return this.bcN(d)},
bcN(d){var w=0,v=A.m(x.H),u=this,t
var $async$Zu=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.af(t,!1).al(A.bn(new C.cVd(u,d),null,x.H)),$async$Zu)
case 2:return A.k(null,v)}})
return A.l($async$Zu,v)},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=B.b.q(g.r).toLowerCase(),d=A.a([],x.T)
for(w=J.ag(g.d),v=e.length!==0;w.t();){u=w.gC(w)
if(v){t=u.c
s=F.fZ(t)
r=u.e
t=A.dn((s+" "+t+" "+r).toLowerCase(),e,0)}else t=!0
if(t)d.push(u)}q=J.bM(g.d,new C.cVj()).gD(0)
w=H.dM(a0)?64:f
v=H.dM(a0)?A.f5(f,new C.cVk(a0)):f
w=A.eS(f,C.Hx(C.jX(g.a.d)),f,f,f,B.f,f,v,w,f,A.d(C.Ad(C.jX(g.a.d))+", "+g.a.c.b,f,f,f,f,f,A2.AT,f,f,f),f)
v=x.p
u=A.a([],v)
if(!g.e&&g.f==null)u.push(A.d(J.bG(g.d)?"Nenhum artigo publicado ainda":""+q+" de "+J.aq(g.d)+" artigos com resumo em "+C.Ad(C.jX(g.a.d)),D.ffB,f,f,f,f,B.hL,f,f,f))
u.push(B.z)
t=g.w
if(t==null)t=g.w=new A.cq(B.aX,$.aA())
u.push(A.d5(f,B.u,!1,f,!0,B.t,f,A.d7(),t,f,f,f,f,f,2,A.en(f,new A.cb(4,A.r(14),B.bk),f,f,f,f,f,f,!0,new A.cb(4,A.r(14),B.bk),f,f,f,f,f,B.y,!0,f,f,f,f,new A.cb(4,A.r(14),new A.av(C.Hx(C.jX(g.a.d)),1,B.D,-1)),f,f,f,f,f,f,f,f,B.i_,"Buscar artigo, por exemplo 121 ou furto",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,AH.vf,f,f,f,f,f,f,f,f,f,f,f,f,f),B.E,!0,f,f,!0,f,!1,f,B.aT,f,f,f,D.fdr,f,f,f,f,f,1,f,f,!1,"\u2022",f,new C.cVl(g),f,f,f,!1,f,f,!1,f,!0,f,B.ao,f,f,f,f,f,f,f,f,f,f,f,Al.mW,!0,B.ag,f,B.b0,f,f,f,f))
u.push(B.a8)
if(g.e)u.push(D.dnz)
else{t=g.f
if(t!=null)u.push(g.aD9(t,"resumos-lei-seca-erro",new C.cVm(g)))
else if(J.bG(g.d))u.push(g.aD8("Nenhum resumo de "+C.Ad(C.jX(g.a.d))+" publicado ainda para "+g.a.c.b+". Assim que a produ\xe7\xe3o publicar, ele aparece aqui, artigo por artigo.","resumos-lei-seca-vazio"))
else{t=d.length
if(t===0)u.push(g.aD8("Nenhum artigo com esse nome ou n\xfamero aqui.","resumos-lei-seca-busca-vazia"))
else for(s=x.O,p=0;p<d.length;d.length===t||(0,A.J)(d),++p){o=d[p]
r=new A.ao(16,16)
n=g.a
m=n.c
l=o.c
k=new A.ao(16,16)
j=new A.av(B.a1,1,B.D,-1)
i=o.w
n=i?C.Hx(C.jX(n.d)):B.a1
h=new A.ao(999,999)
h=A.v(f,A.d(F.fZ(l),f,f,f,f,f,Ay.mU,f,f,f),B.h,f,f,new A.t(n,f,f,new A.aD(h,h,h,h),f,f,B.l),f,f,f,f,R.fw,f,f,f)
n=o.e
n=A.d(n.length===0?F.fZ(l):n,f,f,f,f,f,Ab.UT,f,f,f)
if(i){i=g.a
i=i.c.b+" \xb7 "+C.Ad(C.jX(i.d))}else i="N\xe3o se aplica neste formato"
B.c.v(u,A.a([new A.fK(A.aG(!1,f,!0,A.v(f,A.F(A.a([h,B.U,new A.aQ(1,B.P,A.x(A.a([n,B.aO,A.d(i,f,f,f,f,f,Q.bg,f,f,f)],v),B.n,f,B.d,B.e,0,B.j),f),A_.pt],v),B.i,f,B.d,B.e,0,f),B.h,f,f,new A.t(f,f,new A.br(j,j,j,j),new A.aD(k,k,k,k),f,f,B.l),f,f,f,f,B.bb,f,f,f),f,!0,f,f,f,f,new A.z("resumos-lei-seca-artigo-"+m.a+"-"+l+"-"+o.a,s),f,f,f,f,f,f,new C.cVn(g,o),f,f,f,f,f,f,f),B.T,!1,0,B.y,f,f,f,f,!0,B.a0,B.H,new A.aD(r,r,r,r),f),B.a_],v))}}}return A.bD(w,B.L,A.bu(!0,f,A.a([A.aP(new A.b6(B.i8,A.x(u,B.as,f,B.d,B.e,0,B.j),f),f,f,f)],v),f,f,Bf.Ni,f,f,B.B,!1),f,f,f)},
aD9(d,e,f){var w,v,u=null,t=x.p,s=A.a([A.am(C.esF(C.jX(this.a.d)),B.a6.j(0.6),u,u,u,40),B.z,A.d(d,new A.z(e,x.O),u,u,u,u,D.axi,B.I,u,u)],t)
if(f!=null){w=C.Hx(C.jX(this.a.d))
v=C.Hx(C.jX(this.a.d)).j(0.6)
B.c.v(s,A.a([B.J,A.fu(B.cM,D.fno,f,A.hi(u,u,u,u,u,u,u,u,u,w,u,B.kg,u,u,new A.bl(A.r(999),B.A),new A.av(v,1,B.D,-1),u,u,u,u))],t))}return new A.B(D.b7f,A.x(s,B.i,u,B.d,B.e,0,B.j),u)},
aD8(d,e){return this.aD9(d,e,null)}}
C.Sa.prototype={
J(){return new C.apF()}}
C.apF.prototype={
a1(){var w,v=this
v.a7()
w=v.a.e
if(!w.w){v.d=w
v.e=!1}else if(w.Q){v.d=w
v.e=!1}else v.Do()},
Do(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Do=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.dd1(r))
t=4
o=r.a
n=o.f
w=7
return A.b(n.Ea(o.c.a,o.e.c,C.jX(o.d),r.a.e.a),$async$Do)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.dd2(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a3(l)
if(o instanceof C.OW){p=o
if(r.c==null){w=1
break}r.l(new C.dd3(r,p))}else{if(r.c==null){w=1
break}r.l(new C.dd4(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Do,v)},
A(d){var w,v,u,t,s,r,q=this,p=null
if(q.e){w=H.dM(d)?64:p
v=H.dM(d)?A.f5(p,new C.dd5(d)):p
u=C.Hx(C.jX(q.a.d))
t=C.Ad(C.jX(q.a.d))
s=q.a
return A.bD(A.eS(p,u,p,p,p,B.f,p,v,w,p,A.d(t+", "+s.c.b+" "+F.fZ(s.e.c),p,p,p,p,p,A2.AT,p,p,p),p),B.L,D.aRp,p,p,p)}if(q.f!=null||q.d==null){w=q.a
v=w.c
w=C.jX(w.d)
u=F.fZ(q.a.e.c)
t=q.a.e
s=t.e
t=s.length===0?F.fZ(t.c):s
s=q.f
s=A.a([new A.W("Resumo ainda n\xe3o publicado",A.a([s==null?"Este artigo ainda n\xe3o tem resumo de "+C.Ad(C.jX(q.a.d))+" publicado. Assim que a produ\xe7\xe3o publicar, ele aparece aqui.":s],x.s))],x.k)
r=q.f==null?p:q.gbQ0()
return C.e4W("resumos-lei-seca-folha-vazia","",v.b,w,r,B.u,u,s,"",t)}w=q.d
w.toString
return new C.aB1(w,q.a.c.b,p)}}
C.aB1.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
if(!m.w){w=m.d
v=m.c
u=F.fZ(v)
t=m.e
v=t.length===0?F.fZ(v):t
m=m.x
return C.e4W("resumos-lei-seca-nao-aplicavel","",o.d,w,n,B.u,u,A.a([new A.W("Este formato n\xe3o se aplica a este artigo",A.a([m.length===0?"A produ\xe7\xe3o marcou este artigo como n\xe3o aplic\xe1vel em "+C.Ad(w)+".":m],x.s))],x.k),"",v)}w=m.d
switch(w){case"cornell":s=m.cdo()
if(s!=null)return new C.IX(s,o.d,n)
break
case"feynman":s=m.cdp()
if(s!=null)return new C.IY(s,o.d,n)
break
case"sq3r":s=m.cdr()
if(s!=null)return new C.Ph(s,o.d,n)
break
case"comparativas":s=m.cdn()
if(s!=null)return new C.Pe(s,o.d,n)
break
case"fluxograma":s=m.cdq()
if(s!=null)return new C.Eo(s,o.d,n)
break
case"mapas":r=m.cf4()
if(r.length!==0){w=H.dM(d)?64:n
v=H.dM(d)?A.f5(n,new C.bnm(d)):n
u=o.d
t=m.c
w=A.eS(n,C.Hx("mapas"),n,n,n,B.f,n,v,w,n,A.d("Mapas Mentais, "+u+" "+F.fZ(t),n,n,n,n,n,A2.AT,n,n,n),n)
v=m.guD()
q=m.e
if(q.length===0)q=F.fZ(t)
p=F.fZ(t)
return A.bD(w,B.L,A.dp(A3.IZ(m.hs(D.c8L),15,"Mapa Mental",m.b+"-"+t+"-mapas",n,u,!0,v,r,m.f,n,p,t,q),n,B.E,n,n,n,n,!1,B.B),n,n,n)}break}v=m.c
u=F.fZ(v)
t=m.e
v=t.length===0?F.fZ(v):t
t=m.hs(D.vB)
return C.e4W(n,m.f,o.d,w,n,m.r,u,m.b1C(),t,v)}}
C.aB_.prototype={
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=C.Hx(j),h=j==="feynman"||j==="fluxograma"?B.L:B.f,g=H.dM(a0)?64:k,f=H.dM(a0)?A.f5(k,new C.bnh(a0)):k,e=l.c,d=l.e
g=A.eS(k,i,k,k,k,h,k,f,g,k,A.d(C.Ad(j)+", "+e+" "+d,k,k,k,k,k,A2.AT,k,k,k),k)
f=A.a5(d," ","-")
w=x.O
v=A.r(18)
u=A.ai(B.a1,1)
t=x.p
d=A.v(k,A.x(A.a([A.d(e.toUpperCase()+", "+d.toUpperCase(),k,k,k,k,k,A.ae(k,k,h.j(0.85),k,k,k,k,k,k,k,k,12,k,k,B.V,k,k,!0,k,1.2,k,k,k,k,k,k),k,k,k),B.ai,A.d(l.f,k,k,k,k,k,A.ae(k,k,h,k,k,k,k,k,k,k,k,26,k,k,B.e6,k,1.15,!0,k,k,k,k,k,k,k,k),k,k,k),B.aa,A.d(C.Ad(j),k,k,k,k,k,A.ae(k,k,h.j(0.9),k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,i,k,k,k,k,k,k,B.ao,k,k,1/0)
e=A.a([],t)
s=l.w
if(s.length!==0){r=A.r(14)
q=A.ai(B.a1,1)
B.c.v(e,A.a([A.v(k,A.x(A.a([D.eiH,B.ai,A.d(s,k,k,k,k,k,D.axn,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(L.jZ,k,q,r,k,k,B.l),k,k,k,k,B.bb,k,k,1/0),B.J],t))}s=l.r
r=s.length
if(r===0){s=l.z
e.push(A.d("Conte\xfado ainda n\xe3o publicado para este artigo neste formato.",s==null?k:new A.z(s,w),k,k,k,k,D.axi,k,k,k))}else for(q=l.z,p=q==null,o=0;o<s.length;s.length===r||(0,A.J)(s),++o){n=s[o]
m=p?k:new A.z(q,w)
m=A.a([A.d(n.a,m,k,k,k,k,new A.u(!0,i,k,k,k,k,16,B.al,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.M],t)
for(n=J.ag(n.b);n.t();)B.c.v(m,A.a([A.d(n.gC(n),k,k,k,k,k,D.edG,k,k,k),B.M],t))
m.push(B.M)
B.c.v(e,m)}s=l.x
if(s.length!==0){r=A.r(14)
q=A.ai(D.aZz,1)
p=A.a([D.eqN,B.M],t)
for(n=s.length,o=0;o<s.length;s.length===n||(0,A.J)(s),++o)B.c.v(p,A.a([A.d(s[o],k,k,k,k,k,D.axn,k,k,k),B.ai],t))
B.c.v(e,A.a([A.v(k,A.x(p,B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(Am.ZW,k,q,r,k,k,B.l),k,k,k,k,B.bb,k,k,1/0),B.J],t))}s=l.y
if(s.length!==0){r=i.j(0.14)
q=A.r(14)
p=A.ai(i.j(0.5),1)
e.push(A.v(k,A.x(A.a([A.d("FRASE PARA GUARDAR",k,k,k,k,k,A.ae(k,k,i,k,k,k,k,k,k,k,k,11,k,k,B.V,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k),B.ai,A.d(s,k,k,k,k,k,D.e4M,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(r,k,p,q,k,k,B.l),k,k,k,k,B.bb,k,k,1/0))}s=l.Q
if(s!=null){r=i.j(0.6)
B.c.v(e,A.a([B.J,A.fu(B.cM,D.fgN,s,A.hi(k,k,k,k,k,k,k,k,k,i,k,B.kg,k,k,new A.bl(A.r(999),B.A),new A.av(r,1,B.D,-1),k,k,k,k))],t))}return A.bD(g,B.L,A.dp(A.aP(new A.b6(B.i8,A.v(k,A.x(A.a([d,new A.B(B.ao,A.x(e,B.n,k,B.d,B.e,0,B.j),k)],t),B.n,k,B.d,B.e,0,B.j),B.a0,k,k,new A.t(B.y,k,u,v,k,k,B.l),k,k,new A.z("resumos-lei-seca-folha-"+j+"-"+f,w),k,k,k,k,k),k),k,k,k),k,B.E,k,B.ad,k,k,!1,B.B),k,k,k)},
gaq(){return this.f}}
C.ck.prototype={}
C.DH.prototype={
geb(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.jG.prototype={}
C.DE.prototype={
geb(){var w=this.y
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHO.prototype={
A(d){var w,v,u,t,s=A.a([],x.G)
for(w=0;w<5;++w){v=D.R6[w]
u=v.a
t=v.z
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aJ(u,t,v.b))}return C.enx("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.ft,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bLa(d),new C.bLb(d),"sq3r-cp-artigo",s)}}
C.aHK.prototype={
A(d){var w,v,u,t,s=A.a([],x.G)
for(w=0;w<5;++w){v=D.PO[w]
u=v.a
t=v.y
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aJ(u,t,v.b))}return C.enx("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",T.oZ,"Tabela lado a lado para n\xe3o confundir",new C.bKZ(d),new C.bL_(d),"comparativas-cp-artigo",s)}}
C.aZd.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.F(A.a([A.v(j,j,B.h,j,j,new A.t(h,j,j,A.r(2),j,j,B.l),j,18,j,j,j,j,j,3),B.N,D.E3,K.dd(D.pq,new A.z(k.w,i),D.qa,k.r,A.c_(h,j,j,j,j,B.f,j,B.kg,B.e5,j,new A.bl(A.r(999),B.A),j,j,B.q2))],g),B.i,j,B.d,B.e,0,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ao(16,16)
n=new A.ao(16,16)
m=new A.av(B.a1,1,B.D,-1)
l=new A.ao(999,999)
B.c.v(f,A.a([new A.fK(A.aG(!1,j,!0,A.v(j,A.F(A.a([A.v(j,A.d(q.b,j,j,j,j,j,Af.fm,j,j,j),B.h,j,j,new A.t(h,j,j,new A.aD(l,l,l,l),j,j,B.l),j,j,j,j,R.fw,j,j,j),B.U,new A.aQ(1,B.P,A.x(A.a([A.d(q.c,j,j,j,j,j,B.mV,j,j,j),B.aO,A.d(t,j,j,j,j,j,Q.bg,j,j,j)],g),B.n,j,B.d,B.e,0,B.j),j),A_.pt],g),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.t(j,j,new A.br(m,m,m,m),new A.aD(n,n,n,n),j,j,B.l),j,j,j,j,B.bb,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.cM0(r,k),j,j,j,j,j,j,j),B.T,!1,0,B.y,j,j,j,j,!0,B.a0,B.H,new A.aD(o,o,o,o),j),B.a_],g))}return A.x(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.j)}}
C.Ph.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t=w.d,s=v.geb(),r=v.geb()
return C.emB("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.ft,D.aXn,B.p_,A.a([w.akq(1,"Explorar",A.a([v.d],x.s)),w.akr(2,"Perguntar",v.e,!0),w.akq(3,"Ler",v.f),w.akr(4,"Recitar sem olhar",v.r,!0),w.akq(5,"Revisar",v.w),C.eom(v.x),B.a8,C.eol(v.y,B.p_,L.jZ,B.a1)],x.p),t,new C.bnn(w,d),r,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, "+t+" "+s)},
akr(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(B.bm,A.F(A.a([A.v(u,u,B.h,u,u,new A.t(B.ft,u,u,u,u,u,B.af),u,7,u,G.nG,u,u,u,7),B.ah,new A.aQ(1,B.P,A.d(v,u,u,u,u,u,D.q3,u,u,u),u)],t),B.n,u,B.d,B.e,0,u),u))}return new A.B(B.fR,C.b4S(B.a1,L.jZ,B.p_,s,""+d+". "+e),u)},
akq(d,e,f){return this.akr(d,e,f,!1)}}
C.Pe.prototype={
A(d){var w=this,v=null,u=w.c,t=""+u.a,s=w.d,r=u.geb(),q=u.geb(),p=x.p
return C.emB("comparativas-cp-exportar-pdf-"+t,"comparativas-cp-folha-"+t,T.oZ,D.Z3,G.ub,A.a([w.bQ1(),B.a8,C.b4S(B.a1,L.jZ,G.ub,A.a([A.d(u.r,v,v,v,v,v,D.q3,v,v,v)],p),"Conclus\xe3o da compara\xe7\xe3o"),B.a8,C.eom(u.w),B.a8,C.eol(u.x,G.ub,L.jZ,B.a1)],p),s,new C.bng(w,d),q,"Tabela comparativa, lado a lado para n\xe3o confundir",u.c,u.b,"Comparativas, "+s+" "+r)},
bQ1(){var w,v,u,t,s=null,r=new C.bnf(),q=this.c,p=A.ai(B.a1,1),o=A.r(14),n=x.p,m=A.a([A.F(A.a([A.a1(r.$4$cabecalho$corTexto$fundo(q.d,!0,B.f,T.oZ),1),A.a1(r.$4$cabecalho$corTexto$fundo(q.e,!0,B.f,D.Z3),1)],n),B.n,s,B.d,B.e,0,s)],n)
for(w=q.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
B.c.v(m,A.a([r.$3$cabecalho$fundo(t.a.toUpperCase(),!0,L.jZ),A.F(A.a([new A.aQ(1,B.P,r.$1(t.b),s),new A.aQ(1,B.P,r.$2$fundo(t.c,G.xB),s)],n),B.n,s,B.d,B.e,0,s)],n))}return A.v(s,A.x(m,B.i,s,B.d,B.e,0,B.j),B.a0,s,s,new A.t(s,s,p,o,s,s,B.l),s,s,new A.z("comparativas-cp-tabela-"+q.a,x.O),s,s,s,s,s)}}
C.aRq.prototype={
A(d){var w=this,v=null,u=H.dM(d)?64:v,t=H.dM(d)?A.f5(v,new C.cjI(d)):v,s=A.d(w.r,v,v,v,v,v,G.Vd,v,v,v),r=x.O,q=w.f,p=x.p
s=A.eS(A.a([new A.B(A4.iO,K.dd(D.pq,new A.z(w.w,r),D.qa,w.x,A.c_(B.y,v,v,v,v,q,v,B.kg,B.e5,v,new A.bl(A.r(999),B.A),v,v,A9.mZ)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.r(18)
t=A.v(v,A.x(A.a([A.d(w.ax.toUpperCase()+", "+w.y.toUpperCase(),v,v,v,v,v,B.UM,v,v,v),B.ai,A.d(w.z,v,v,v,v,v,S.J5,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.AW,v,v,v)],p),B.n,v,B.d,B.e,0,B.j),B.h,w.d,v,v,v,v,v,v,B.ao,v,v,1/0)
q=A.a([C.b4S(B.a1,L.jZ,q,A.a([A.d(w.as,v,v,v,v,v,D.UP,v,v,v)],p),"Texto da lei"),B.a8],p)
B.c.v(q,w.at)
return A.bD(s,B.L,A.dp(A.aP(new A.b6(B.i8,A.v(v,A.x(A.a([t,new A.B(B.ao,A.x(q,B.n,v,B.d,B.e,0,B.j),v)],p),B.n,v,B.d,B.e,0,B.j),B.a0,v,v,new A.t(B.y,v,v,u,D.R1,v,B.l),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.E,v,B.ad,v,v,!1,B.B),v,v,v)},
gaq(){return this.z}}
C.akv.prototype={
DW(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eXW(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.py([r,f,g,h,i,t?j:0]))}},
kS(d,e,f,g,h,i,j){return this.DW(0,e,f,g,h,i,j,88)}}
C.ax9.prototype={
A(d){var w=A.ad(d,B.bw,x.w).w,v=this.d.r8()>0.45?B.uq:B.f
return A.cS(this.c,new C.bce(this,w.r.b+10+0,new C.bcd(),v),null,null)}}
var z=a.updateTypes(["aa<~>()","C(hT)","~()","UJ(A)","C(b2<c,fF>)","C(mq)","hT?(b2<c,fF>)","C(yX)","Eo(A)","ny(A)","C(fF)","p(lk,lk)","c(hT)","O<lL>(@)","O<K3>(T?,c,c)","lk(b2<c,p>)","p(p,lL)","X<c,@>(lk)","X<c,@>(l4)","TS(A)","aa<O<hT>>()","X<c,@>(hT)","h(O<K3>)","a2a(A)","p(p,lk)","~(c)","~(ok)","C(l4)","p(p,l4)","p(mq,mq)","C(Cg)","aa<lL?>()","IX(A)","IY(A)","C(lk)","id(A,~(~()))","C(ui)","mq(X<c,@>)","p(p,pv)","mq(X<@,@>)","RT(A)","Sa(A)","Ph(A)","Pe(A)","lk(X<c,@>)","a29(A)"])
C.cWu.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cWv.prototype={
$1(d){var w=this.a
return w.l(new C.cWt(w,d))},
$S:2}
C.cWt.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cWw.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cWs())},
$S:0}
C.cWs.prototype={
$0(){},
$S:0}
C.c5V.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.b
m=isFinite(m)?m:64
w=e.d
w=isFinite(w)?w:92
v=m<52||w<66
u=this.a
t=u.a
s=A.aH(t,B.f,0.18)
s.toString
r=A.aH(t,B.C,0.62)
r.toString
r=A.a([s,t,r],x.Y)
t=A.cB(n,n,n,new C.aRI(t,n),B.ay)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.b8(q,A.am(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aP(new A.B(new A.P(0,0,0,q),A.am(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.c8(new A.t(n,n,n,n,n,new A.aZ(B.aI,B.b2,B.O,r,B.Gu,n),B.l),B.ax,new A.aK(B.Q,n,B.bK,B.t,A.a([t,s,q,A.b8(6,A.d(u.c,n,1,B.x,n,n,A.ae(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.V,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.fdR)},
$S:1658}
C.cbU.prototype={
$0(){return A.af(this.a,!1).aK(!1)},
$S:0}
C.cbV.prototype={
$0(){return A.af(this.a,!1).aK(!0)},
$S:0}
C.cnk.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cnl.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cnm.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cno.prototype={
$1(d){var w=A.eW(J.bM(this.a.d,new C.cnn(d)))
if(w!=null)A.af(this.b,!1).aK(w)},
$S:z+26}
C.cnn.prototype={
$1(d){return C.De(d)===this.a.b},
$S:z+1}
C.bfX.prototype={
$1(d){return d.length!==0},
$S:1}
C.blM.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.ev)
if(x.j.b(d))for(w=J.ag(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.S(u)
s=t.h(u,e)
r=s==null?null:B.b.q(J.a0(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.q(J.a0(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.K3(r,q))}}return p},
$S:z+14}
C.dSH.prototype={
$1(d){return new C.lk(d.a,d.b)},
$S:z+15}
C.dSI.prototype={
$2(d,e){return B.b.ad(d.a,e.a)},
$S:z+11}
C.dUI.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+34}
C.dUJ.prototype={
$2(d,e){return B.b.ad(d.a,e.a)},
$S:z+11}
C.dUl.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.cs_.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.Bs)w=J.jg(v.c,new C.crZ(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.crZ.prototype={
$1(d){return E.iM(J.w(d,"id"))===this.a.a.c.a},
$S:16}
C.cs0.prototype={
$1(d){var w=J.S(d),v=this.a
return E.iM(w.h(d,"id"))===v.a.c.a&&C.kg(E.iM(w.h(d,"metodo")))===C.kg(v.d.b)},
$S:16}
C.crO.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.crP.prototype={
$1(d){return E.iM(J.w(d,"id"))===this.a.a.c.a},
$S:16}
C.crN.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.csf.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.csg.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.cs1.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.cs2.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.cs3.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.cs7.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.cs8.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.tB?C.e40(w.c):v.as.a
v.as=new C.YP(t,u===D.tC?C.e4E(w.c):v.as.b)
v.y=!1},
$S:0}
C.cs9.prototype={
$0(){var w=this.b
w=w instanceof C.J3?w.a:y.Y
return this.a.Q=w},
$S:0}
C.csa.prototype={
$0(){return this.a.z=null},
$S:0}
C.cs5.prototype={
$0(){return this.a.w=!0},
$S:0}
C.cs6.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cs4(w))},
$S:12}
C.cs4.prototype={
$0(){return this.a.w=!1},
$S:0}
C.crY.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gfe()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.c_(B.an,s,s,s,s,B.f,s,Ap.wl,s,s,new A.bl(A.r(14),B.A),s,s,s)
t=A.am(u?B.nO:B.ds,s,s,s,s,s)
return new A.a9(1/0,s,K.dd(t,D.ffy,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.crX(v,r,w,this.c),q),s)},
$S:618}
C.crX.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.kq(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.kF(A.a([AJ.oY(null,null,null,B.an,AK.f8,null,null,!1,null,null,BJ.eJ,t.c,!1,!0,null,null,null,s.b+" \xb7 "+s.c,B.et,s.gaq(),B.eO,null,A.le(s.x))],x.gU)),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.cse.prototype={
$0(){return this.b.a5W(this.a.a)},
$S:0}
C.csc.prototype={
$0(){var w=this.b==="Cornell"?D.tB:D.tC
return this.a.Cz(w)},
$S:0}
C.csd.prototype={
$0(){var w=this.a
w.l(new C.csb(w))
w.vu()},
$S:0}
C.csb.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.csj.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:376}
C.csk.prototype={
$1(d){return d.a===this.a.e},
$S:376}
C.csl.prototype={
$1(d){return d.a===this.a},
$S:376}
C.csm.prototype={
$0(){var w=this.b
return w.l(new C.csi(this.a,w))},
$S:0}
C.csi.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.csn.prototype={
$3(d,e,f){var w=null,v=A.r(16),u=A.ai(B.d_,1),t=A.ai(B.an,1),s=x.p
return A.v(w,A.x(A.a([A.F(A.a([A.v(w,A.aP(A.d(""+d,w,w,w,w,w,AZ.axJ,w,w,w),w,w,w),B.h,w,w,new A.t(w,w,t,w,w,w,B.af),w,28,w,w,w,w,w,28),B.N,A.d(e,w,w,w,w,w,D.e3b,w,w,w)],s),B.i,w,B.d,B.e,0,w),B.z,f],s),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(w,w,u,v,w,w,B.l),w,w,w,B.cn,B.ad,w,w,w)},
$S:1660}
C.csp.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.eF,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:125}
C.cso.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
s=new A.ao(12,12)
r=new A.av(B.d_,1,B.D,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.u(!0,A1.eq,o,o,o,o,q,B.q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.v(o,A.x(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.u(!0,B.a4,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.j),B.h,o,o,new A.t(o,o,new A.br(r,r,r,r),new A.aD(s,s,s,s),o,o,B.l),o,o,o,o,B.bc,o,o,1/0),B.z],n))}return A.x(m,B.i,o,B.d,B.e,0,B.j)},
$S:z+22}
C.crV.prototype={
$1(d){var w,v=A.U("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a5(d,v,"")
w=A.U("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a5(v,w,"$1")
w=A.U("[*_`>]",!0,!1,!1,!1)
return B.b.q(A.a5(v,w,""))},
$S:7}
C.crW.prototype={
$1(d){return this.a.push(new A.W(B.b.q(d),new A.ez("")))},
$S:2}
C.csq.prototype={
$1(d){return d.a},
$S:1661}
C.csh.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?V.qD:B.eF
return new A.B(B.bc,A.d(d,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:318}
C.crS.prototype={
$0(){var w=this.a
w.l(new C.crR(w))},
$S:0}
C.crR.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f-0.1,0.9,1.6)},
$S:0}
C.crT.prototype={
$0(){var w=this.a
w.l(new C.crQ(w))},
$S:0}
C.crQ.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f+0.1,0.9,1.6)},
$S:0}
C.crU.prototype={
$0(){var w=$.rY(),v=this.a,u=v.aOh()
return w.hE(0,X.tJ(null,null,v.a.c.gaq(),u))},
$S:0}
C.cEg.prototype={
$0(){var w=this.a
return w.l(new C.cEf(w))},
$S:0}
C.cEf.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.bZV.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bB(w,w,w,w,w,w,w,w,w,e,d))},
$S:1662}
C.bZX.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ad(d,B.X,x.w).w.a.a-40
return A.dO(A.r(16),A.i_(this.a,B.v,B.m.K(B.k.a6(v*A.ad(d,B.fc,x.w).w.b),320,1600),new C.bZW(),B.b3,!1,w,w,w,w,this.b.b[1],B.cm,v),B.a0,w)},
$S:1663}
C.bZW.prototype={
$3(d,e,f){return B.ba},
$S:70}
C.bZY.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.bZZ.prototype={
$1(d){var w=A.U("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.c__.prototype={
$2(d,e){var w=J.S(e)
return w.gD(e)>d?w.gD(e):d},
$S:578}
C.c_0.prototype={
$1(d){return J.D(d.a,D.aA8)},
$S:435}
C.c_1.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pM(B.an,B.q),v,v,v)
if(e.b>=600)return A.F(A.a([new A.a9(170,v,t,v),B.U,A.a1(A.eO(A.bB(w.a.Dn(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v)
return A.x(A.a([t,B.cz,A.eO(A.bB(w.a.Dn(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.j)},
$S:130}
C.dDD.prototype={
$2(d,e){return d+e.b},
$S:z+24}
C.dDE.prototype={
$2(d,e){return d+e.c.length},
$S:z+16}
C.dDa.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:47}
C.dCQ.prototype={
$1(d){return AC.FV},
$S:z+13}
C.dCR.prototype={
$1(d){return B.r},
$S:1664}
C.dCS.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bG(u.d)){u.a.toString
w=J.ch(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.ag(t);t.t();){v=t.gC(t)
w.push(new C.lk(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.dCT.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dDm.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dCY.prototype={
$1(d){return d.b.b},
$S:z+4}
C.dCZ.prototype={
$1(d){return C.Ac(d.a)},
$S:z+6}
C.dD_.prototype={
$1(d){var w=d.a
return w.length===0?C.De(d):w},
$S:z+12}
C.dD5.prototype={
$1(d){return d.b.c},
$S:z+4}
C.dD6.prototype={
$1(d){return C.Ac(d.a)},
$S:z+6}
C.dD7.prototype={
$1(d){var w=d.a
return w.length===0?C.De(d):w},
$S:z+12}
C.dD4.prototype={
$1(d){return E.dD(d.b)===this.a&&E.dD(d.c)===this.b},
$S:z+1}
C.dCW.prototype={
$1(d){return E.dD(d.b)===this.a},
$S:z+1}
C.dCX.prototype={
$1(d){return E.dD(d.b)===this.a&&E.dD(d.c)===this.b},
$S:z+1}
C.dCK.prototype={
$1(d){return d!=null&&B.b.q(d).length!==0},
$S:167}
C.dDC.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.dCM.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.dCN.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.dCO.prototype={
$1(d){return d.aJ()},
$S:z+17}
C.dCP.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bG(w.d)
J.ch(w.d)},
$S:0}
C.dCe.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.ad9
w.cx=""
w.fy="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dCf.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
r.push(new E.l4(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dCg.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.dCh.prototype={
$1(d){return d.aJ()},
$S:z+18}
C.dCi.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bG(w.e)
J.ch(w.e)},
$S:0}
C.dD8.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fy="todos"
w.x=D.FZ
w.Q=w.ch=!1},
$S:0}
C.dCG.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dCH.prototype={
$0(){var w=this.a
w.x=D.FZ
w.as=!1},
$S:0}
C.dCI.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dCJ.prototype={
$0(){this.a.I3(this.b)},
$S:0}
C.dD1.prototype={
$1(d){return d.b==null&&d.c==null&&E.dD(d.a)===E.dD(this.a.a)},
$S:z+7}
C.dD2.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dD3.prototype={
$0(){var w=A.I(this.b,x.g),v=w
J.em(v,this.c)
v=v
return this.a.x=A.bV(v,0,A.cu(100,"count",x.S),A.a2(v).c).bv(0)},
$S:0}
C.dCD.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.TS(w,v,u.a.d,new C.dCC(u,w,v),null)},
$S:z+19}
C.dCC.prototype={
$0(){var w=0,v=A.m(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.b6o(k,j),$async$$0)
case 7:q=a1
if(J.bG(q)){l=A.aX("Subtemas vazios.")
throw A.y(l)}i=J.bI(q,new C.dCB(),x.P)
i=A.I(i,i.$ti.i("at.E"))
w=8
return A.b(l.Dm("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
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
return A.b(l.IK("resumos_subtemas_cache_v1:"+k+"::"+j,E.eb6(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.f8Z(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.bb(o.c[m].c,null)
if(e==null)e=m+1
J.bf(n,new E.hT(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
w=1
break}throw d
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+20}
C.dCB.prototype={
$1(d){return d.aJ()},
$S:z+21}
C.dCz.prototype={
$1(d){return new C.a29(this.a,null)},
$S:z+45}
C.dCA.prototype={
$1(d){return new C.a2a(this.a,null)},
$S:z+23}
C.dCx.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.v:B.aW
return new A.bK(u,v,v,new C.aaW(w.c,v,new C.dCw(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:292}
C.dCw.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.dCy.prototype={
$4(d,e,f,g){var w=x.dJ
return A.hd(g,new A.b_(A.dr(AO.MB,e,null),new A.aL(B.hX,B.G,w),w.i("b_<bp.T>")),null,!0)},
$S:107}
C.dDl.prototype={
$0(){return Bi.oI(this.b,this.a.a.c)},
$S:0}
C.dDi.prototype={
$0(){return this.a.aet("favoritos")},
$S:0}
C.dDj.prototype={
$0(){return this.a.aet("recentes")},
$S:0}
C.dDk.prototype={
$0(){return this.a.aet("concluidos")},
$S:0}
C.dCl.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.e7P(v,!0,new C.dCk(w,v),C.kh(w.a.d).a,s,u,t)},
$S:z+3}
C.dCk.prototype={
$3(d,e,f){var w=this.a
return w.bFz(this.b,new C.dCj(w,d,f),e)},
$C:"$3",
$R:3,
$S:140}
C.dCj.prototype={
$1(d){return this.b_G(d)},
b_G(d){var w=0,v=A.m(x.H),u,t=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=E.iM(J.w(d,"tema")).length===0?3:4
break
case 3:A.af(t.b,!1).cb()
w=5
return A.b(t.a.BI(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.BI(d),$async$$1)
case 6:t.c.$0()
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1665}
C.dCv.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Dk(v)
return C.e7P("estatisticas",!1,new C.dCu(w),C.kh(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.f6,"Estat\xedsticas")},
$S:z+3}
C.dCu.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.F(A.a([v.ak3(B.aU,v.gaOH(),"Resumos"),B.ah,v.ak3(D.brC,J.aq(v.d),"\xc1reas"),B.ah,v.ak3(BE.jD,v.gbW5(),"Temas")],u),B.i,w,B.d,B.e,0,w),s=C.Dk(v.a.d),r=J.bM(J.hI(v.gz9()),new C.dCs())
r=r.gD(r)
v=J.bM(J.hI(v.gz9()),new C.dCt())
return A.x(A.a([t,B.a8,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.fk8,w,w,w,w,B.iC,w,w,w),B.a8,A.v(w,D.eik,B.h,w,w,new A.t(B.f.j(0.04),w,w,A.r(16),w,w,B.l),w,w,w,w,B.bb,w,w,w)],u),B.i,w,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:653}
C.dCs.prototype={
$1(d){return d.b},
$S:z+10}
C.dCt.prototype={
$1(d){return d.c},
$S:z+10}
C.dCr.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Dk(v)
return C.e7P("em-alta",!0,new C.dCp(w),C.kh(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dY,"Em Alta")},
$S:z+3}
C.dCp.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.dD(e),n=new C.dCq(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.c5l[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.tm(new C.dCn(u,n,o,f),u.id,x.D),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.J)(m),++w){v=m[w]
B.c.v(s,A.a([new I.ny(v.a,v.b,B.ar,!0,!1,p,new C.dCo(u,d,v),p,p,"Abrir",B.dY,p,p,p,56,p),Z.f9],t))}if(q===0&&o.length!==0)s.push(D.ejW)
return A.x(s,B.as,p,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:653}
C.dCq.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.dD(d),w)},
$S:1}
C.dCn.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=U.bi
w=A.a([],x.eQ)
for(v=J.ag(i),u=l.b;v.t();){t=v.gC(v)
s=J.S(t)
r=s.h(t,j)
r=r==null?k:B.b.q(J.a0(r))
if(C.Ac(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.q(J.a0(r))
r=C.Ac(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.q(J.a0(q))
if(u.$1(r+" "+C.Ac(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.q(J.a0(s))
s=C.Ac(s==null?"":s)
s.toString
w.push(new A.W(t,s))}}}if(e.a!==B.nv)return D.b9P
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.Dk(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.fo0,k,k,k,k,Y.fa,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.Dk(v.a.d)+":",k,k,k,k,k,Y.fa,k,k,k),B.z],u)
for(w=A.bV(w,0,A.cu(10,"count",x.S),x.dI),s=w.$ti,w=new A.b9(w,w.gD(0),s.i("b9<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new I.ny(o,m.b+" \xb7 "+A.n(J.w(n,"aberturas"))+" aberturas",B.ar,!0,!1,k,new C.dCm(p,v,r),k,k,"Abrir",B.dY,k,new A.z("resumos-em-alta-"+m.a,q),k,56,k),Z.f9],u))}t.push(B.ai)
t.push(D.eql)
return A.x(t,B.as,k,B.d,B.e,0,B.j)},
$S:1667}
C.dCm.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.ZH(u.a.a),$async$$0)
case 2:u.c.$0()
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.dCo.prototype={
$0(){A.af(this.b,!1).cb()
this.a.pr(this.c.a)},
$S:0}
C.dD9.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dD0.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.pr(this.c):v.BI(w)},
$S:0}
C.dCF.prototype={
$1(d){var w=this.a
return w.l(new C.dCE(w,d))},
$S:2}
C.dCE.prototype={
$0(){return this.a.fx=this.b},
$S:0}
C.dDb.prototype={
$0(){return this.a.a.y.$1(this.b.a)},
$S:0}
C.dDd.prototype={
$0(){return this.a.a.y.$1("S\xfamulas")},
$S:0}
C.dDv.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:232}
C.dDw.prototype={
$0(){var w=this.a
return Bz.Ae(w.galx(),w.gaDS())},
$S:0}
C.dDt.prototype={
$1(d){var w=J.w(this.a.gz9(),C.De(d))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dDu.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.w(v.gz9(),C.De(u)),s=A.n(u.e),r=u.gaq(),q=C.kh(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dPZ:w
return I.p5(56,w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aU,w,new C.dDs(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+9}
C.dDs.prototype={
$0(){return this.a.ZH(this.b)},
$S:0}
C.dDr.prototype={
$2(d,e){return B.U},
$S:11}
C.dDq.prototype={
$2(d,e){var w=this.a
return w.blo(J.w(w.d,e))},
$S:27}
C.dDh.prototype={
$1(d){var w=this.a,v=E.vP(w.gaOH()),u=J.aq(w.d)
return w.bv2(d,C.kh(w.a.d).a,A.d9(new C.dDg(w)),Bo.yZ,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:23}
C.dDg.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.og(null,B.E,new A.kT(w,12,12,1,78),new C.dDf(v,d),J.aq(v.d),D.ffg,null,B.d6,!0)},
$S:148}
C.dDf.prototype={
$2(d,e){var w=this.a
return w.bmh(J.w(w.d,e),e,new C.dDe(w,this.b,e))},
$S:27}
C.dDe.prototype={
$0(){A.af(this.b,!1).aK(null)
var w=this.a
w.pr(J.w(w.d,this.c).a)},
$S:0}
C.dCL.prototype={
$0(){return this.a.pr(this.b.a)},
$S:0}
C.dDc.prototype={
$1(d){return E.iM(J.w(d,"id"))},
$S:73}
C.dCU.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dDp.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dw(q.gz9()),o=this.b,n=p.aN(p,new C.dDn(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.Dk(t)
return I.p5(56,r,r,n,C.kh(t).a,!0,r,B.aU,r,new C.dDo(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.F(A.a([A.dO(A.r(8),new A.a9(34,44,new C.GP(v,r),r),B.a0,r),B.N,D.B9,W.ps],x.p),B.i,r,B.d,B.F,0,r))},
$S:z+9}
C.dDn.prototype={
$1(d){var w,v
if(d.b.b){w=C.Ac(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+4}
C.dDo.prototype={
$0(){return this.a.BJ(this.b)},
$S:0}
C.dDy.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.etk(d.a),v))return!1
v=w.a
switch(v.ga1x()){case"concluidos":v=v.aBo(w.c,d.a)>0
break
case"favoritos":v=v.aDn(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dDz.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dDA.prototype={
$1(d){var w=this.a
return w.l(new C.dDx(w,d))},
$S:2}
C.dDx.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.dDB.prototype={
$0(){return this.a.pr(this.b)},
$S:0}
C.dCV.prototype={
$0(){return this.a.JA(this.b.a,this.c)},
$S:0}
C.dYk.prototype={
$2(d,e){var w=e.c
return d+new A.V(w,new C.dYj(),A.a2(w).i("V<1>")).gD(0)},
$S:z+38}
C.dYj.prototype={
$1(d){return d.gaZ5()},
$S:z+30}
C.dV3.prototype={
$0(){var w=0,v=A.m(x.K),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.avi()
n=m==null?new A.AB(A.a([],x.eO)):m
w=7
return A.b(n.a53("GET",A.dh("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.euJ(q.b)+".json",0,null),null).aH(0,B.lm),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.f3G(B.R.bx(0,B.aY.cu(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a4y.n(0,q.c,o)
for(n=A.N($.a4y).i("bz<1>");$.a4y.a>2;){l=new A.bz($.a4y,n).gU(0)
if(!l.t())A.az(A.de())
$.a4y.I(0,l.gC(0))}u=o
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
$.e95.I(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+31}
C.bL1.prototype={
$0(){return C.b6z(this.a,D.aaA,"C\xf3digo Penal","Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bL2.prototype={
$0(){return A.af(this.a,!1).al(A.bn(new C.bL0(this.b),null,x.H))},
$S:0}
C.bL0.prototype={
$1(d){return new C.IX(this.a,"C\xf3digo Penal",null)},
$S:z+32}
C.ck5.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.ck6.prototype={
$0(){var w=this.a
return w.l(new C.ck4(w))},
$S:0}
C.ck4.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.ck7.prototype={
$0(){var w=this.c,v=A.a([w],x.i),u=this.a,t=u.a.d
w=w.geb()
return C.b6z(this.b,v,u.a.d,"Resumo Cornell - "+t+" - "+w+".pdf")},
$S:0}
C.ck3.prototype={
$0(){var w=this.a
return w.l(new C.ck2(w,this.b))},
$S:0}
C.ck2.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.I(0,v))w.E(0,v)},
$S:0}
C.dXn.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eXZ(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.py([r,e,f,g,h,t?i:0]))}},
$S:290}
C.dXo.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dXp.prototype={
$1(d){return this.a.E(0,B.fz.bL(d))},
$S:2}
C.bL4.prototype={
$0(){return C.b6A(this.a,D.ab9,"C\xf3digo Penal","Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bL5.prototype={
$0(){return A.af(this.a,!1).al(A.bn(new C.bL3(this.b),null,x.H))},
$S:0}
C.bL3.prototype={
$1(d){return new C.IY(this.a,"C\xf3digo Penal",null)},
$S:z+33}
C.ckG.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.ckH.prototype={
$0(){var w=this.a
return w.l(new C.ckF(w))},
$S:0}
C.ckF.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.ckI.prototype={
$0(){var w=this.c,v=A.a([w],x.n),u=this.a,t=u.a.d
w=w.geb()
return C.b6A(this.b,v,u.a.d,"Resumo Feynman - "+t+" - "+w+".pdf")},
$S:0}
C.ckE.prototype={
$0(){var w=this.a
return w.l(new C.ckD(w,this.b))},
$S:0}
C.ckD.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.I(0,v))w.E(0,v)},
$S:0}
C.ckC.prototype={
$0(){var w=this.a
return w.l(new C.ckB(w,this.b))},
$S:0}
C.ckB.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.I(0,v))w.E(0,v)},
$S:0}
C.dXq.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eXY(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.py([r,e,f,g,h,t?i:0]))}},
$S:290}
C.dXr.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dXs.prototype={
$1(d){return this.a.E(0,B.fz.bL(d))},
$S:2}
C.bL7.prototype={
$0(){return C.b6B(this.a,D.Q_,"C\xf3digo Penal","Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bL8.prototype={
$0(){return A.af(this.a,!1).al(A.bn(new C.bL6(this.b),null,x.H))},
$S:0}
C.bL6.prototype={
$1(d){return new C.Eo(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.ckP.prototype={
$1(d){var w={}
w.a=""
return new A.lB(new C.ckO(w),null)},
$S:78}
C.ckO.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=x.bV,k=A.I(new A.V(D.Q_,new C.ckK(B.b.q(m.a).toLowerCase()),l),l.i("L.E"))
m=A.d5(n,B.u,!0,n,!0,B.t,n,A.d7(),n,n,n,n,n,n,2,D.bCf,B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,D.fhX,n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.ckL(m,e),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ag,n,B.b0,n,n,n,n)
l=x.p
w=A.a([],l)
for(v=k.length,u=x.O,t=0;s=k.length,t<s;k.length===v||(0,A.J)(k),++t){r=k[t]
s=""+r.a
q=A.d(s,n,n,n,n,n,Ax.bY,n,n,n)
p=A.d(r.b,n,n,n,n,n,B.bu,n,n,n)
o=r.x
w.push(A.is(!1,n,n,n,!0,n,n,n,!0,n,new A.z("fluxograma-cp-busca-artigo-"+s,u),new Bk.us(q,B.dS,n,n,n,n),n,n,n,n,new C.ckM(d,r),!1,n,n,n,n,n,A.d("Codigo Penal, "+(o==null?"Art. "+s+"\xba":o),n,n,n,n,n,Ae.lO,n,n,n),n,p,n,n))}if(s===0)w.push(D.dnf)
m=A.x(A.a([m,B.z,new A.bR(1,B.ap,A.bu(!0,n,w,n,n,n,n,n,B.B,!0),n)],l),B.i,n,B.d,B.F,0,B.j)
return Ac.mG(A.a([A.ds(D.esE,n,n,n,new C.ckN(d),n,n)],l),B.y,new A.a9(420,n,m,n),n,n,D.euT)},
$S:z+35}
C.ckK.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.b.toLowerCase(),w)||B.b.k(""+d.a,w)||B.b.k(d.geb().toLowerCase(),w)},
$S:z+36}
C.ckL.prototype={
$1(d){return this.b.$1(new C.ckJ(this.a,d))},
$S:2}
C.ckJ.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.ckM.prototype={
$0(){return A.af(this.a,!1).aK(this.b)},
$S:0}
C.ckN.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.ckQ.prototype={
$1(d){return new C.Eo(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.ckS.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.ckR.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a9(w.f)},
$S:0}
C.ckT.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.ckU.prototype={
$0(){var w=this.c,v=A.a([w],x.F),u=this.a,t=u.a.d
w=w.geb()
return C.b6B(this.b,v,u.a.d,"Resumo Fluxograma - "+t+" - "+w+".pdf")},
$S:0}
C.ckV.prototype={
$0(){return this.a.aL9(!0)},
$S:0}
C.ckW.prototype={
$0(){return this.a.aL9(!1)},
$S:0}
C.ckX.prototype={
$0(){var w=this.b.e[this.c],v=this.a,u=x.p
return A.x(A.a([v.azL(w.a,!0),B.M,A.F(A.a([A.a1(v.aL8("SIM",w.b,w.d,B.dS),1),B.ah,A.a1(v.aL8("N\xc3O",w.c,w.e,B.cZ),1)],u),B.n,null,B.d,B.e,0,null)],u),B.n,null,B.d,B.e,0,B.j)},
$S:1669}
C.dXt.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eXX(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.py([r,e,f,g,h,t?i:0]))}},
$S:290}
C.dXu.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dXv.prototype={
$1(d){return this.a.E(0,B.fz.bL(d))},
$S:2}
C.dPI.prototype={
$1(d){return B.b.q(B.b.cD(d,A.U("^[-\u2022*]\\s*",!0,!1,!1,!1),""))},
$S:7}
C.dPJ.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJ4.prototype={
$1(d){var w
if(A.hG(d))return d
w=C.vL(d).toLowerCase()
if(w==="false"||w==="f"||w==="0"||w==="nao"||w==="n\xe3o")return!1
return!0},
$S:19}
C.bJ5.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJ6.prototype={
$1(d){return C.vL(d).length===0?null:C.vL(d)},
$S:222}
C.bJ7.prototype={
$2(d,e){var w=A.a2(e).i("V<1>"),v=A.I(new A.V(e,new C.bJ8(),w),w.i("L.E"))
if(v.length!==0)this.a.push(new A.W(d,v))},
$S:1670}
C.bJ8.prototype={
$1(d){return B.b.q(d).length!==0},
$S:1}
C.bJ9.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJa.prototype={
$1(d){return d.b[0].toUpperCase()},
$S:13}
C.bOA.prototype={
$1(d){return C.bJ3(d,!1)},
$S:z+37}
C.bOB.prototype={
$1(d){return d.c.length!==0},
$S:z+5}
C.bOz.prototype={
$1(d){return C.bJ3(J.cL(d,x.N,x.z),!1)},
$S:z+39}
C.cM1.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cM6.prototype={
$0(){var w=this.a
return w.l(new C.cM5(w,this.b))},
$S:0}
C.cM5.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cM7.prototype={
$1(d){var w=this.a
return w.l(new C.cM4(w,d))},
$S:2}
C.cM4.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cM8.prototype={
$0(){return A.af(this.b,!1).al(A.bn(new C.cM3(this.a,this.c),null,x.H))},
$S:0}
C.cM3.prototype={
$1(d){var w=this.a,v=w.gajP()
w.a.toString
return new C.RT(this.b,v,new C.bOy(),null)},
$S:z+40}
C.cM9.prototype={
$0(){var w=this.a
return w.l(new C.cM2(w))},
$S:0}
C.cM2.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cVe.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.cVf.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cVg.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.cVh.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.y},
$S:0}
C.cVd.prototype={
$1(d){var w=this.a,v=w.a
return new C.Sa(v.c,C.jX(v.d),this.b,w.gaLa(),null)},
$S:z+41}
C.cVj.prototype={
$1(d){return d.w},
$S:z+5}
C.cVk.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cVl.prototype={
$1(d){var w=this.a
return w.l(new C.cVi(w,d))},
$S:2}
C.cVi.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cVm.prototype={
$0(){return this.a.SW(!0)},
$S:0}
C.cVn.prototype={
$0(){return this.a.Zu(this.b)},
$S:0}
C.dd1.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.dd2.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dd3.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.dd4.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.W},
$S:0}
C.dd5.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.bnm.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.bnh.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.bLb.prototype={
$0(){return C.a4t(this.a,C.esv(D.R6,"C\xf3digo Penal"),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bLa.prototype={
$1(d){return A.af(this.a,!1).al(A.bn(new C.bL9(d),null,x.H))},
$S:26}
C.bL9.prototype={
$1(d){return new C.Ph(D.R6[this.a-1],"C\xf3digo Penal",null)},
$S:z+42}
C.bL_.prototype={
$0(){return C.a4t(this.a,C.esu(D.PO,"C\xf3digo Penal"),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bKZ.prototype={
$1(d){return A.af(this.a,!1).al(A.bn(new C.bKY(d),null,x.H))},
$S:26}
C.bKY.prototype={
$1(d){return new C.Pe(D.PO[this.a-1],"C\xf3digo Penal",null)},
$S:z+43}
C.cM0.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bnn.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.B)
w=w.d
v=v.geb()
return C.a4t(this.b,C.esv(u,w),"Resumo SQ3R - "+w+" - "+v+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bng.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.u)
w=w.d
v=v.geb()
return C.a4t(this.b,C.esu(u,w),"Resumo Tabelas Comparativas - "+w+" - "+v+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bnf.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,f==null?B.a5:f,w,w,w,w,w,w,w,w,v,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bc,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1671}
C.cjI.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dXy.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kS(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kS(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1672}
C.dQs.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dQt.prototype={
$1(d){return this.a.E(0,B.fz.bL(d))},
$S:2}
C.bcd.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.b4(w,!0,w,A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,new A.a9(48,48,A.am(h,f,w,w,w,21),w),B.b8,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hz(0,new A.av(v,1,B.D,-1)),w,w,B.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1673}
C.bce.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd9(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.G:Ah.anR
u=r.c
t=p.r
s=p.d
return A.b8(q,new A.dL(!w,A.qR(Bu.NU(A.x(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,Ah.Mh,Ah.a3X,new C.bcc(d),"Voltar"),B.a_,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cW,p.e,"Pesquisar")],x.p),B.i,q,B.d,B.e,0,B.j),B.aw,Aa.dU,v),B.ac,Aa.dU,o),q),q,q,16,q,r.b,q)},
$S:183}
C.bcc.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u,t=a._static_2
w(C,"eu0","eBC",44)
v(C.aky.prototype,"gbPW","ST",0)
var s
v(s=C.alo.prototype,"gbPT","Dl",0)
v(s,"gbfU","a_0",0)
v(s,"gbPX","a4K",0)
u(s=C.aqk.prototype,"gbPJ","bPK",7)
v(s,"gbm1","BY",0)
v(s,"gbtU","btV",2)
u(s,"gaL7","bPU",25)
v(s,"gbdr","bds",2)
v(s,"gbdp","bdq",2)
v(s,"gbH7","bH8",2)
v(s=C.akp.prototype,"gbM7","a3R",0)
v(s,"gbPZ","bQ_",2)
t(C,"eu2","f0y",29)
v(C.apF.prototype,"gbQ0","Do",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[C.UJ,C.TS,C.aaW,C.amw,C.CA,C.IX,C.IY,C.Eo,C.aeD,C.RT,C.Sa])
w(A.Z,[C.b0g,C.aky,C.alo,C.aVm,C.aqk,C.aRs,C.aRv,C.akp,C.aZe,C.b07,C.apF])
w(A.c7,[C.cWu,C.cWt,C.cWw,C.cWs,C.cbU,C.cbV,C.cnk,C.cnl,C.cnm,C.cs_,C.crO,C.crN,C.csf,C.csg,C.cs1,C.cs2,C.cs3,C.cs7,C.cs8,C.cs9,C.csa,C.cs5,C.cs6,C.cs4,C.crX,C.cse,C.csc,C.csd,C.csb,C.csm,C.csi,C.crS,C.crR,C.crT,C.crQ,C.crU,C.cEg,C.cEf,C.dCS,C.dCT,C.dDm,C.dDC,C.dCM,C.dCN,C.dCP,C.dCe,C.dCf,C.dCg,C.dCi,C.dD8,C.dCG,C.dCH,C.dCI,C.dCJ,C.dD2,C.dD3,C.dCC,C.dCw,C.dDl,C.dDi,C.dDj,C.dDk,C.dCm,C.dCo,C.dD9,C.dD0,C.dCE,C.dDb,C.dDd,C.dDw,C.dDs,C.dDe,C.dCL,C.dCU,C.dDo,C.dDx,C.dDB,C.dCV,C.dV3,C.bL1,C.bL2,C.ck5,C.ck6,C.ck4,C.ck7,C.ck3,C.ck2,C.bL4,C.bL5,C.ckG,C.ckH,C.ckF,C.ckI,C.ckE,C.ckD,C.ckC,C.ckB,C.bL7,C.bL8,C.ckJ,C.ckM,C.ckN,C.ckS,C.ckR,C.ckT,C.ckU,C.ckV,C.ckW,C.ckX,C.cM1,C.cM6,C.cM5,C.cM4,C.cM8,C.cM9,C.cM2,C.cVe,C.cVf,C.cVg,C.cVh,C.cVk,C.cVi,C.cVm,C.cVn,C.dd1,C.dd2,C.dd3,C.dd4,C.dd5,C.bnm,C.bnh,C.bLb,C.bL_,C.cM0,C.bnn,C.bng,C.cjI,C.bcc])
w(A.bA,[C.cWv,C.cno,C.cnn,C.bfX,C.blM,C.dSH,C.dUI,C.dUl,C.crZ,C.cs0,C.crP,C.csj,C.csk,C.csl,C.csn,C.csp,C.cso,C.crV,C.crW,C.csq,C.csh,C.bZW,C.bZY,C.bZZ,C.c_0,C.dDa,C.dCQ,C.dCR,C.dCY,C.dCZ,C.dD_,C.dD5,C.dD6,C.dD7,C.dD4,C.dCW,C.dCX,C.dCK,C.dCO,C.dCh,C.dD1,C.dCD,C.dCB,C.dCz,C.dCA,C.dCx,C.dCy,C.dCl,C.dCk,C.dCj,C.dCv,C.dCu,C.dCs,C.dCt,C.dCr,C.dCp,C.dCq,C.dCF,C.dDv,C.dDt,C.dDu,C.dDh,C.dDc,C.dDp,C.dDn,C.dDy,C.dDA,C.dYj,C.bL0,C.dXn,C.dXo,C.dXp,C.bL3,C.dXq,C.dXr,C.dXs,C.bL6,C.ckP,C.ckK,C.ckL,C.ckQ,C.dXt,C.dXu,C.dXv,C.dPI,C.dPJ,C.bJ4,C.bJ5,C.bJ6,C.bJ8,C.bJ9,C.bJa,C.bOA,C.bOB,C.bOz,C.cM7,C.cM3,C.cVd,C.cVj,C.cVl,C.bLa,C.bL9,C.bKZ,C.bKY,C.bnf,C.dXy,C.dQs,C.dQt,C.bcd])
w(A.R,[C.GP,C.a29,C.a2a,C.aKe,C.aHL,C.aHM,C.aHN,C.aB1,C.aB_,C.aHO,C.aHK,C.aZd,C.Ph,C.Pe,C.aRq,C.ax9])
w(A.co,[C.c5V,C.dSI,C.dUJ,C.crY,C.bZV,C.bZX,C.c__,C.c_1,C.dDD,C.dDE,C.dCn,C.dDr,C.dDq,C.dDg,C.dDf,C.dDz,C.dYk,C.ckO,C.bJ7,C.bce])
v(C.aRI,A.bw)
v(C.ML,A.eQ)
w(A.T,[C.lk,C.acH,C.aw8,C.bfW,C.K3,C.blL,C.YP,C.J3,C.yX,C.DF,C.DG,C.q9,C.ui,C.mq,C.OW,C.bOy,C.ck,C.DH,C.jG,C.DE,C.akv])})()
A.bm(b.typeUniverse,JSON.parse('{"UJ":{"Q":[],"h":[]},"a29":{"R":[],"h":[]},"a2a":{"R":[],"h":[]},"TS":{"Q":[],"h":[]},"aaW":{"Q":[],"h":[]},"amw":{"Q":[],"h":[]},"b0g":{"Z":["UJ"]},"GP":{"R":[],"h":[]},"aRI":{"bw":[],"aO":[]},"aky":{"Z":["TS"]},"J3":{"bE":[]},"alo":{"Z":["aaW"]},"aVm":{"Z":["amw"]},"aKe":{"R":[],"h":[]},"CA":{"Q":[],"h":[]},"aqk":{"Z":["CA"]},"IX":{"Q":[],"h":[]},"aHL":{"R":[],"h":[]},"aRs":{"Z":["IX"]},"IY":{"Q":[],"h":[]},"aHM":{"R":[],"h":[]},"aRv":{"Z":["IY"]},"Eo":{"Q":[],"h":[]},"aHN":{"R":[],"h":[]},"akp":{"Z":["Eo"]},"aeD":{"Q":[],"h":[]},"RT":{"Q":[],"h":[]},"Sa":{"Q":[],"h":[]},"OW":{"bE":[]},"aZe":{"Z":["aeD"]},"b07":{"Z":["RT"]},"apF":{"Z":["Sa"]},"aB1":{"R":[],"h":[]},"aB_":{"R":[],"h":[]},"Ph":{"R":[],"h":[]},"Pe":{"R":[],"h":[]},"aHO":{"R":[],"h":[]},"aHK":{"R":[],"h":[]},"aZd":{"R":[],"h":[]},"aRq":{"R":[],"h":[]},"ax9":{"R":[],"h":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",X:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",W:"N\xe3o foi poss\xedvel abrir este resumo agora. Confira a conex\xe3o e tente de novo.",y:"N\xe3o foi poss\xedvel consultar os resumos da Lei Seca agora. Confira a conex\xe3o e tente de novo.",Y:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar.",q:"artigo_id, lei_slug, numero_canonico, metodo, titulo, frase_guardar, pegadinhas, aplicavel, motivo_nao_aplicavel, conteudo, versao_padrao"}
var x=(function rtii(){var w=A.G
return{U:w("lk"),e_:w("ui"),gG:w("o<aw8>"),x:w("o<lk>"),u:w("o<DE>"),i:w("o<DF>"),n:w("o<DG>"),F:w("o<ui>"),B:w("o<DH>"),Y:w("o<E>"),gU:w("o<jl>"),dB:w("o<ok>"),eO:w("o<aV>"),C:w("o<ck>"),W:w("o<jG>"),_:w("o<O<+(c,p,C,c,c?,M)>>"),o:w("o<O<c>>"),v:w("o<X<c,c>>"),t:w("o<X<c,@>>"),l:w("o<q9>"),gr:w("o<dG>"),eJ:w("o<acH>"),ev:w("o<K3>"),aq:w("o<hr>"),eQ:w("o<+(X<c,@>,hT)>"),k:w("o<+(c,O<c>)>"),L:w("o<+(c,c)>"),gd:w("o<+(c,ez)>"),aX:w("o<+(O<+(c,p,C,c,c?,M)>,c,c)>"),gE:w("o<+(c,c,c?)>"),G:w("o<+(p,c,c)>"),R:w("o<+(c,p,C,c,c?,M)>"),a:w("o<yX>"),Q:w("o<hT>"),T:w("o<mq>"),s:w("o<c>"),V:w("o<kp>"),b:w("o<l4>"),ce:w("o<bo>"),p:w("o<h>"),r:w("o<qw>"),I:w("o<akv>"),f7:w("o<C>"),X:w("o<p>"),m:w("o<c?>"),dd:w("ck"),eP:w("O<lk>"),D:w("O<X<c,@>>"),Z:w("O<hT>"),fw:w("O<mq>"),j:w("O<@>"),P:w("X<c,@>"),f:w("X<@,@>"),e:w("ab<c,c>"),E:w("ab<p,c>"),bi:w("ab<X<c,@>,c>"),w:w("dc"),g6:w("YP"),aU:w("T"),dI:w("+(X<c,@>,hT)"),fz:w("+(c,c)"),bJ:w("+(ah,c,~()?,C)"),cz:w("oo"),g:w("yX"),A:w("hT"),ak:w("mq"),N:w("c"),cm:w("l4"),dJ:w("aL<q>"),O:w("z<c>"),bV:w("V<ui>"),gz:w("V<+(c,c,c?)>"),b3:w("V<hT>"),J:w("V<c>"),an:w("V<c?>"),c:w("ed<hT>"),y:w("ed<c>"),q:w("fC"),cJ:w("C"),z:w("@"),S:w("p"),K:w("lL?"),bA:w("O<mq>?"),h:w("X<c,@>?"),d:w("hT?"),M:w("mq?"),cK:w("Cg?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aIs=new A.av(M.a_X,1,B.D,-1)
D.aIR=new A.br(B.A,P.oz,B.A,P.oz)
D.aJI=new A.aE(96,260,0,1/0)
D.aJX=new A.t(B.an,null,null,null,null,null,B.af)
D.aL6=new A.t(B.y,null,P.tS,B.Ky,null,null,B.l)
D.aLb=new A.t(B.y,null,P.tS,AX.Kx,null,null,B.l)
D.aLJ=new A.t(B.y,null,P.tS,null,null,null,B.l)
D.eq9=new A.H("Carregando o resumo do artigo...",null,B.i_,null,null,null,null,null,null,null,null)
D.cBK=w([AG.Lc,B.a8,D.eq9],x.p)
D.b0d=new A.ee(B.B,B.d,B.F,B.i,null,B.j,null,0,D.cBK,null)
D.aRp=new A.cV(B.v,null,null,D.b0d,null)
D.ne=new A.E(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.byJ=new A.a7(AF.pf,22,D.ne,null,null,null)
D.dnA=new A.B(B.yj,D.byJ,null)
D.Cf=new A.cV(B.v,null,null,D.dnA,null)
D.YS=new A.i3(null,null,null,null,null,B.an,null,null,null,null)
D.aTu=new A.E(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.Z3=new A.E(1,0.615686274509804,0.09019607843137255,0.30196078431372547,B.p)
D.Lo=new A.E(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.p)
D.aUm=new A.E(1,0.21176470588235294,0.3254901960784314,0.0784313725490196,B.p)
D.aUx=new A.E(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.Zz=new A.E(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aX8=new A.E(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.aXn=new A.E(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.p)
D.a_B=new A.E(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.M5=new A.E(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aZd=new A.E(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.aZz=new A.E(1,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.a_Q=new A.E(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.coj=w([B.K,B7.CE],x.Y)
D.c4v=new A.aZ(B.aQ,B.aW,B.O,D.coj,AU.a67,null)
D.aLd=new A.t(null,null,null,null,null,D.c4v,B.l)
D.b2F=new A.c8(D.aLd,B.ax,null,null)
D.b3X=new A.ip(36,null,null,null,B.a1,null)
D.yb=new A.ip(1,null,null,null,B.d_,null)
D.b6i=new A.P(13,9,13,9)
D.b7f=new A.P(16,48,16,48)
D.b9M=new C.OW(y.W)
D.b9N=new C.OW(y.y)
D.b9P=new I.qZ(4,null)
D.awJ=new A.u(!0,B.f,null,null,null,null,16,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ev_=new A.H("Lei Seca, artigo por artigo",null,D.awJ,null,null,null,null,null,null,null,null)
D.baF=new A.aQ(1,B.P,D.ev_,null)
D.elU=new A.H("C\xf3digo Penal, artigos 1 a 5",null,D.awJ,null,null,null,null,null,null,null,null)
D.E3=new A.aQ(1,B.P,D.elU,null)
D.bpx=new C.J3("Entre na sua conta para gerar este m\xe9todo.")
D.uV=new C.J3(y.Y)
D.bpy=new C.J3("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bpz=new C.J3("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.brC=new A.ah(61792,"MaterialIcons",!1)
D.bsj=new A.ah(62559,"MaterialIcons",!1)
D.bsP=new A.ah(984518,"MaterialIcons",!1)
D.bup=new A.a7(B.aU,40,B.no,null,null,null)
D.bqF=new A.ah(58673,"MaterialIcons",!1)
D.bvx=new A.a7(D.bqF,18,null,null,null,null)
D.brA=new A.ah(61752,"MaterialIcons",!1)
D.bwx=new A.a7(D.brA,20,B.f,null,null,null)
D.a4X=new A.a7(B.dr,19,D.M5,null,null,null)
D.byf=new A.a7(B.c1,20,AA.ht,null,null,null)
D.pq=new A.a7(Bs.v9,16,null,null,null,null)
D.btk=new A.a7(B.cW,null,D.ne,null,null,null)
D.bCf=new A.hc(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,Ae.lO,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.btk,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dEl=new A.W("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dDf=new A.W("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dDm=new A.W("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dBH=new A.W("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dE6=new A.W("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dDd=new A.W("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dIc=new A.W("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dBR=new A.W("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.c5l=w([D.dEl,D.dDf,D.dDm,D.dBH,D.dE6,D.dDd,D.dIc,D.dBR],x.L)
D.c51=new C.jG("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.c54=new C.jG("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.c4V=new C.jG("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.c57=new C.jG("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.c4T=new C.jG("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.cdq=w([D.c51,D.c54,D.c4V,D.c57,D.c4T],x.W)
D.cVz=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aF0=new C.DE(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.cdq,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cVz,y.l,null)
D.c4Q=new C.jG("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.c56=new C.jG("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.c4O=new C.jG("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.c4M=new C.jG("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.c4S=new C.jG("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cmT=w([D.c4Q,D.c56,D.c4O,D.c4M,D.c4S],x.W)
D.cYp=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aEZ=new C.DE(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cmT,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cYp,y.Q,null)
D.c50=new C.jG("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.c4Y=new C.jG("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.c4N=new C.jG("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.c5_=new C.jG("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.c4U=new C.jG("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.cs7=w([D.c50,D.c4Y,D.c4N,D.c5_,D.c4U],x.W)
D.cUb=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aEY=new C.DE(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.cs7,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cUb,y.C,null)
D.c52=new C.jG("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.c4P=new C.jG("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.c4R=new C.jG("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.c4Z=new C.jG("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.c4X=new C.jG("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c7E=w([D.c52,D.c4P,D.c4R,D.c4Z,D.c4X],x.W)
D.ceE=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aF_=new C.DE(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c7E,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.ceE,y.L,null)
D.c4W=new C.jG("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.c4L=new C.jG("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.c53=new C.jG("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.c4K=new C.jG("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.c55=new C.jG("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cWO=w([D.c4W,D.c4L,D.c53,D.c4K,D.c55],x.W)
D.cVD=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aEX=new C.DE(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cWO,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cVD,y.j,null)
D.PO=w([D.aF0,D.aEZ,D.aEY,D.aF_,D.aEX],x.u)
D.c6V=w(["S\xfamulas Vinculantes","STF","STJ","TST","TSE","STM"],x.s)
D.c82=w(["conceituais","cornell","feynman","sq3r","comparativas","fluxograma","mapas","palacio"],x.s)
D.c8L=w(["imagem_url","imagem","cena_url","personagem_url"],x.s)
D.ca_=w(["primeira_coluna","coluna_a","primeiro_lado","lado_a"],x.s)
D.cc1=w(["palacio","cenario","descricao","ideia_central"],x.s)
D.dvw=new C.q9("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.dvx=new C.q9("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cYF=w([D.dvw,D.dvx],x.l)
D.cbj=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aFb=new C.ui(1,"Anterioridade da lei penal (legalidade)",D.cYF,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.cbj,y.l,null)
D.dvF=new C.q9("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.dvC=new C.q9("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.cjS=w([D.dvF,D.dvC],x.l)
D.cKX=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aFe=new C.ui(2,"Lei penal no tempo",D.cjS,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cKX,y.Q,null)
D.dvB=new C.q9("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.dvE=new C.q9("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cyH=w([D.dvB,D.dvE],x.l)
D.cn6=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aFd=new C.ui(3,"Lei excepcional ou tempor\xe1ria",D.cyH,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cn6,y.C,null)
D.dvA=new C.q9("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dvD=new C.q9("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.cGA=w([D.dvA,D.dvD],x.l)
D.cJn=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aFf=new C.ui(4,"Tempo do crime",D.cGA,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cJn,y.L,null)
D.dvv=new C.q9("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.dvz=new C.q9("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dvy=new C.q9("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.dvG=new C.q9("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cD1=w([D.dvv,D.dvz,D.dvy,D.dvG],x.l)
D.cQg=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFc=new C.ui(5,"Territorialidade",D.cD1,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cQg,y.j,null)
D.Q_=w([D.aFb,D.aFe,D.aFd,D.aFf,D.aFc],x.F)
D.ch9=w(["anotacoes","notas","conteudo_principal","explicacao"],x.s)
D.za=w(["frase_guardar","frase_para_guardar","frase"],x.s)
D.cld=w(["explorar","survey","visao_geral","exploracao"],x.s)
D.cak=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.coo=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.cel=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aF2=new C.DF(1,"Anterioridade da lei penal (legalidade)",y.U,D.cak,D.coo,D.cel,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l,null)
D.cam=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.cf0=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.clo=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.X],x.s)
D.aF4=new C.DF(2,"Lei penal no tempo",y.i,D.cam,D.cf0,D.clo,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q,null)
D.cyh=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cw6=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.cct=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aF3=new C.DF(3,"Lei excepcional ou tempor\xe1ria",y.w,D.cyh,D.cw6,D.cct,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C,null)
D.cer=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cF2=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.cd6=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aF1=new C.DF(4,"Tempo do crime",y.I,D.cer,D.cF2,D.cd6,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L,null)
D.cd9=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.caU=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cCR=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aF5=new C.DF(5,"Territorialidade",y.O,D.cd9,D.caU,D.cCR,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j,null)
D.aaA=w([D.aF2,D.aF4,D.aF3,D.aF1,D.aF5],x.i)
D.cnQ=w(["segunda_coluna","coluna_b","segundo_lado","lado_b"],x.s)
D.c6m=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.coO=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.cb0=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aFa=new C.DG(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c6m,D.coO,D.cb0,y.l,null)
D.crb=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.cau=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c8t=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aF6=new C.DG(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.crb,D.cau,D.c8t,y.Q,null)
D.cjQ=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cqq=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.cg_=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aF7=new C.DG(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.cjQ,D.cqq,D.cg_,y.C,null)
D.csv=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cDt=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.ccV=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aF9=new C.DG(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.csv,D.cDt,D.ccV,y.L,null)
D.cM2=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c6x=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c5A=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aF8=new C.DG(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cM2,D.c6x,D.c5A,y.j,null)
D.ab9=w([D.aFa,D.aF6,D.aF7,D.aF9,D.aF8],x.n)
D.dG7=new A.W("materias","Mat\xe9rias")
D.dCg=new A.W("lei-seca","Lei Seca")
D.dDb=new A.W("sumulas","S\xfamulas")
D.cqv=w([D.dG7,D.dCg,D.dDb],x.L)
D.cv3=w(["analogia","analogias"],x.s)
D.cw8=w(["blocos","secoes","topicos"],x.s)
D.cxD=w(["complemento","explicacao"],x.s)
D.cxP=w(["conclusao","sintese","resumo"],x.s)
D.cAD=w([],x.x)
D.cAE=w([],x.C)
D.FZ=w([],x.a)
D.ada=w([],x.Q)
D.cAF=w([],x.T)
D.ad9=w([],x.b)
D.adH=w(["exemplo","exemplo_texto","caso"],x.s)
D.vB=w(["texto_lei","texto_artigo","artigo_texto","texto_integral"],x.s)
D.cEm=w(["comodos","lugares","estacoes","paradas","rota"],x.s)
D.cFf=w(["sintese","resumo_geral","resumo","ideia_central"],x.s)
D.cFE=w(["ideia_central","ideia","conceito"],x.s)
D.cFV=w(["inicio","comeco","fato"],x.s)
D.cGr=w(["ensine_de_volta","ensinar_de_volta","perguntas"],x.s)
D.cIx=w(["explique_simples","explicacao_simples","explicacao","ideia_central","conceito"],x.s)
D.cIE=w(["lacunas"],x.s)
D.cIF=w(["lacunas","onde_trava"],x.s)
D.cIL=w(["leitura","read","ler","anotacoes"],x.s)
D.cIN=w(["linhas","tabela","comparacao"],x.s)
D.cNl=w(["passos","decisoes","fluxo","etapas"],x.s)
D.cNx=w(["pegadinhas","armadilhas"],x.s)
D.cNA=w(["percurso","revisao"],x.s)
D.cNB=w(["perguntas"],x.s)
D.cNC=w(["perguntas","perguntas_revisao"],x.s)
D.cND=w(["perguntas","question","questoes"],x.s)
D.aMP=new A.bt(0,B.am,B.a_a,B.iv,18)
D.R1=w([D.aMP],A.G("o<bt>"))
D.cPD=w(["ramos","galhos","topicos","secoes"],x.s)
D.cPK=w(["recitar","recite","recitacao"],x.s)
D.cPN=w(["revisar","review","revisao"],x.s)
D.cSX=w(["termos"],x.s)
D.c_a=new C.ck("cf","Constitui\xe7\xe3o Federal de 1988","CF/88")
D.c_G=new C.ck("cp","C\xf3digo Penal","CP")
D.bZK=new C.ck("cc","C\xf3digo Civil","CC")
D.c_l=new C.ck("cpc","C\xf3digo de Processo Civil","CPC")
D.c0w=new C.ck("cpp","C\xf3digo de Processo Penal","CPP")
D.c0f=new C.ck("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN")
D.c0q=new C.ck("cdc","C\xf3digo de Defesa do Consumidor","CDC")
D.c02=new C.ck("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT")
D.c_B=new C.ck("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB")
D.c_z=new C.ck("ce","C\xf3digo Eleitoral","CE")
D.bZW=new C.ck("cpm","C\xf3digo Penal Militar","CPM")
D.c0F=new C.ck("cppm","C\xf3digo de Processo Penal Militar","CPPM")
D.c05=new C.ck("cflorestal","C\xf3digo Florestal","CF/2012")
D.c_t=new C.ck("ccom","C\xf3digo Comercial","CCom")
D.c_n=new C.ck("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA")
D.c_H=new C.ck("ca","C\xf3digo de \xc1guas","CAgua")
D.c0D=new C.ck("cdm","C\xf3digo de Minas","CMin")
D.c0r=new C.ck("cbt","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel")
D.c_K=new C.ck("estatuto-eca","Estatuto da Crian\xe7a e do Adolescente","ECA")
D.c_F=new C.ck("estatuto-idoso","Estatuto do Idoso","EI")
D.c0u=new C.ck("estatuto-pessoa-deficiencia","Estatuto da Pessoa com Defici\xeancia","PCD")
D.c_R=new C.ck("estatuto-igualdade-racial","Estatuto da Igualdade Racial","EIR")
D.c_q=new C.ck("estatuto-cidade","Estatuto da Cidade","EC")
D.bZJ=new C.ck("estatuto-desarmamento","Estatuto do Desarmamento","ED")
D.c0z=new C.ck("estatuto-oab","Estatuto da OAB","EOAB")
D.c_9=new C.ck("estatuto-torcedor","Estatuto do Torcedor","ET")
D.bZO=new C.ck("estatuto-juventude","Estatuto da Juventude","EJ")
D.c0_=new C.ck("estatuto-militares","Estatuto dos Militares","EM")
D.c00=new C.ck("estatuto-indio","Estatuto do \xcdndio","EInd")
D.bZY=new C.ck("estatuto-terra","Estatuto da Terra","ETerra")
D.c_4=new C.ck("estatuto-migracao","Estatuto da Migra\xe7\xe3o","EMig")
D.c_E=new C.ck("estatuto-refugiado","Estatuto do Refugiado","ERef")
D.c0A=new C.ck("estatuto-metropole","Estatuto da Metr\xf3pole","EMet")
D.bZR=new C.ck("emus","Estatuto dos Museus","EMus")
D.c_N=new C.ck("lc-simples-nacional","Estatuto Nacional da Microempresa","EME")
D.c0c=new C.ck("estatuto-cancer","Estatuto da Pessoa com C\xe2ncer","EPC")
D.c0l=new C.ck("lei-lep","Lei de Execu\xe7\xe3o Penal","LEP")
D.bZL=new C.ck("lei-maria-penha","Lei Maria da Penha","LMP")
D.c0g=new C.ck("lei-drogas","Lei de Drogas","LD")
D.c0o=new C.ck("lei-organizacoes-criminosas","Lei de Organiza\xe7\xe3o Criminosa","LOC")
D.c_U=new C.ck("lei-abuso-autoridade","Lei de Abuso de Autoridade","LAA")
D.c_L=new C.ck("lei-interceptacao-telefonica","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT")
D.c_p=new C.ck("lei-servidor","Estatuto dos Servidores Federais","L8112")
D.c_i=new C.ck("lei-improbidade","Lei de Improbidade Administrativa","LIA")
D.bZN=new C.ck("lei-licitacoes","Nova Lei de Licita\xe7\xf5es","NLL")
D.c_Z=new C.ck("lei-mandado-seguranca","Lei do Mandado de Seguran\xe7a","LMS")
D.c_v=new C.ck("lei-acao-civil-publica","Lei da A\xe7\xe3o Civil P\xfablica","LACP")
D.c0a=new C.ck("lje","Lei dos Juizados Especiais","LJE")
D.c0C=new C.ck("lei-lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD")
D.c_d=new C.ck("lei-marco-civil","Marco Civil da Internet","MCI")
D.c0b=new C.ck("lei-falencia","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF")
D.c07=new C.ck("lei-arbitragem","Lei de Arbitragem","LA")
D.c_I=new C.ck("lei-inquilinato","Lei do Inquilinato","LI")
D.bZE=new C.ck("lei-registros-publicos","Lei de Registros P\xfablicos","LRP")
D.c01=new C.ck("lc-loman","Lei Org\xe2nica da Magistratura","LOMAN")
D.c_w=new C.ck("lei-antiterrorismo","Lei Antiterrorismo","LAT")
D.c_P=new C.ck("lei-lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB")
D.c08=new C.ck("lei-crimes-hediondos","Lei de Crimes Hediondos","LCH")
D.c_y=new C.ck("lei-tortura","Lei de Tortura","LTort")
D.c04=new C.ck("lei-crimes-ambientais","Lei de Crimes Ambientais","LCA")
D.c0s=new C.ck("lrac","Lei de Racismo","LRac")
D.c_X=new C.ck("lei-lavagem-dinheiro","Lei de Lavagem de Dinheiro","LLav")
D.bZV=new C.ck("lei-processo-administrativo","Lei de Processo Administrativo Federal","LPAF")
D.c_j=new C.ck("lei-lrf","Lei de Responsabilidade Fiscal","LRF")
D.bZZ=new C.ck("lei-acesso-informacao","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI")
D.c0H=new C.ck("lei-acao-popular","Lei da A\xe7\xe3o Popular","LAP")
D.c_D=new C.ck("lei-contravencoes","Lei de Contraven\xe7\xf5es Penais","LCP")
D.c_m=new C.ck("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB")
D.c0t=new C.ck("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP")
D.c_h=new C.ck("lei-sa","Lei das Sociedades por A\xe7\xf5es","LSA")
D.c0B=new C.ck("cpi","Lei de Propriedade Industrial","LPI")
D.c_S=new C.ck("lda","Lei de Direitos Autorais","LDA")
D.c_r=new C.ck("lei-anticorrupcao","Lei Anticorrup\xe7\xe3o Empresarial","LACE")
D.c_0=new C.ck("lei-concessoes","Lei de Concess\xf5es","LCon")
D.c_x=new C.ck("lei-ppp","Lei de PPPs","LPPP")
D.c_1=new C.ck("lei-habeas-data","Lei do Habeas Data","LHD")
D.c0m=new C.ck("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI")
D.c0k=new C.ck("lpp","Lei dos Partidos Pol\xedticos","LPP")
D.c_s=new C.ck("lele","Lei das Elei\xe7\xf5es","LEle")
D.c_c=new C.ck("lei-ficha-limpa","Lei da Ficha Limpa","LFL")
D.c_V=new C.ck("lei-crimes-financeiro","Lei de Crimes contra o Sistema Financeiro","LCSF")
D.bZG=new C.ck("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT")
D.c_5=new C.ck("lpsu","Lei de Parcelamento do Solo Urbano","LPSU")
D.c_A=new C.ck("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP")
D.c_C=new C.ck("lalim","Lei de Alimentos","LAlim")
D.bZM=new C.ck("lcade","Lei do CADE / Antitruste","LCADE")
D.c_W=new C.ck("lsus","Lei do SUS","LSUS")
D.c_b=new C.ck("lbio","Lei de Biosseguran\xe7a","LBio")
D.c0y=new C.ck("lci","Lei de Crimes Inform\xe1ticos","LCI")
D.bZX=new C.ck("lc-inelegibilidades","Lei de Inelegibilidades","LIne")
D.bZP=new C.ck("lotcu","Lei Org\xe2nica do TCU","LOTCU")
D.c0j=new C.ck("lle","Lei de Liberdade Econ\xf4mica","LLE")
D.c_T=new C.ck("decreto-etica","C\xf3digo de \xc9tica do Servidor P\xfablico","CES")
D.c0x=new C.ck("lmls","Marco Legal das Startups","LMLS")
D.c03=new C.ck("lrt","Reforma Tribut\xe1ria","LRT")
D.c09=new C.ck("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES")
D.bZU=new C.ck("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC")
D.c_M=new C.ck("lei-adpf","Lei da ADPF","ADPF")
D.c_3=new C.ck("lei-adi-adc","Lei da ADI e ADC","ADI/ADC")
D.c0i=new C.ck("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP")
D.bZT=new C.ck("lei-juizados-federais","Juizados Especiais Federais","JEF")
D.c_O=new C.ck("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR")
D.c0v=new C.ck("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT")
D.bZS=new C.ck("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP")
D.c_Q=new C.ck("lei-governo-digital","Lei do Governo Digital","LGD")
D.c_g=new C.ck("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS")
D.c_8=new C.ck("lei-superendividamento","Lei do Superendividamento","LSUPER")
D.c_J=new C.ck("lei-greve","Lei de Greve","LGREV")
D.c_Y=new C.ck("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP")
D.bZQ=new C.ck("lei-pacote-anticrime","Pacote Anticrime","PAC")
D.c0E=new C.ck("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA")
D.c_7=new C.ck("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH")
D.c_f=new C.ck("lei-mediacao","Lei de Media\xe7\xe3o","LMED")
D.c06=new C.ck("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF")
D.c_u=new C.ck("lei-henry-borel","Lei Henry Borel","LHB")
D.c0p=new C.ck("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT")
D.bZF=new C.ck("lei-sinase","SINASE","SINASE")
D.c_k=new C.ck("lei-oscip","Lei das OSCIP","LOSCIP")
D.c0G=new C.ck("lei-beneficios","Lei de Benef\xedcios da Previd\xeancia","LBPS")
D.c0d=new C.ck("lei-custeio","Lei do Custeio da Seguridade Social","LCSS")
D.bZH=new C.ck("complementar","Lei da Previd\xeancia Complementar","LPC")
D.c__=new C.ck("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS")
D.c_6=new C.ck("codigo-etica-oab-2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015")
D.c0h=new C.ck("regulamento-geral-oab","Regulamento Geral da OAB","RG/OAB")
D.c_o=new C.ck("provimento-205-2021-oab","Marketing e Publicidade na Internet","PROV. 205/21")
D.c0e=new C.ck("provimento-188-2018-oab","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18")
D.c_e=new C.ck("provimento-112-2006-oab","Sociedades de Advogados","PROV. 112/06")
D.c_2=new C.ck("provimento-144-2011-oab","Exame de Ordem Unificado","PROV. 144/11")
D.bZI=new C.ck("resolucao-02-2015-oab","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15")
D.c0n=new C.ck("resolucao-01-2011-oab","Regimento Interno do CFOAB","RES. 01/11")
D.ag9=w([D.c_a,D.c_G,D.bZK,D.c_l,D.c0w,D.c0f,D.c0q,D.c02,D.c_B,D.c_z,D.bZW,D.c0F,D.c05,D.c_t,D.c_n,D.c_H,D.c0D,D.c0r,D.c_K,D.c_F,D.c0u,D.c_R,D.c_q,D.bZJ,D.c0z,D.c_9,D.bZO,D.c0_,D.c00,D.bZY,D.c_4,D.c_E,D.c0A,D.bZR,D.c_N,D.c0c,D.c0l,D.bZL,D.c0g,D.c0o,D.c_U,D.c_L,D.c_p,D.c_i,D.bZN,D.c_Z,D.c_v,D.c0a,D.c0C,D.c_d,D.c0b,D.c07,D.c_I,D.bZE,D.c01,D.c_w,D.c_P,D.c08,D.c_y,D.c04,D.c0s,D.c_X,D.bZV,D.c_j,D.bZZ,D.c0H,D.c_D,D.c_m,D.c0t,D.c_h,D.c0B,D.c_S,D.c_r,D.c_0,D.c_x,D.c_1,D.c0m,D.c0k,D.c_s,D.c_c,D.c_V,D.bZG,D.c_5,D.c_A,D.c_C,D.bZM,D.c_W,D.c_b,D.c0y,D.bZX,D.bZP,D.c0j,D.c_T,D.c0x,D.c03,D.c09,D.bZU,D.c_M,D.c_3,D.c0i,D.bZT,D.c_O,D.c0v,D.bZS,D.c_Q,D.c_g,D.c_8,D.c_J,D.c_Y,D.bZQ,D.c0E,D.c_7,D.c_f,D.c06,D.c_u,D.c0p,D.bZF,D.c_k,D.c0G,D.c0d,D.bZH,D.c__,D.c_6,D.c0h,D.c_o,D.c0e,D.c_e,D.c_2,D.bZI,D.c0n],x.C)
D.zq=w(["titulo","tema"],x.s)
D.cqz=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.cop=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.com=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cIk=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.cnN=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aFn=new C.DH(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cqz,D.cop,D.com,D.cIk,D.cnN,y.l,null)
D.c7m=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.ctL=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cMo=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c75=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cxV=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.X,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aFm=new C.DH(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c7m,D.ctL,D.cMo,D.c75,D.cxV,y.Q,null)
D.cOK=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.cir=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.cdM=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.cA2=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c7f=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aFp=new C.DH(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cOK,D.cir,D.cdM,D.cA2,D.c7f,y.C,null)
D.chC=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cqO=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.czI=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cP8=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cWE=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aFl=new C.DH(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.chC,D.cqO,D.czI,D.cP8,D.cWE,y.L,null)
D.cq6=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cDd=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.cjj=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cSm=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.ccU=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFo=new C.DH(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cq6,D.cDd,D.cjj,D.cSm,D.ccU,y.j,null)
D.R6=w([D.aFn,D.aFm,D.aFp,D.aFl,D.aFo],x.B)
D.bcV=new O.a9x(2)
D.d65=new A.dx([0,A5.uS,1,D.bcV],A.G("dx<p,za>"))
D.ddk=new C.YP(null,null)
D.dm0=new A.B(B.jt,D.yb,null)
D.esa=new A.H("Sem conte\xfado neste t\xf3pico.",null,B.fb,null,null,null,null,null,null,null,null)
D.dmr=new A.B(Be.ju,D.esa,null)
D.fjC=new A.z("resumos-lei-seca-lei-vazia",x.O)
D.ekI=new A.H("Nenhuma lei com esse nome no cat\xe1logo.",null,B.i_,null,null,null,null,null,null,null,D.fjC)
D.dmJ=new A.B(BB.N1,D.ekI,null)
D.ei1=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,Q.bg,null,null,null,null,null,null,null,null)
D.dne=new A.B(B.cn,D.ei1,null)
D.epP=new A.H("Nenhum fluxograma encontrado.",null,Ae.lO,null,null,null,null,null,null,null,null)
D.dnf=new A.B(B.ih,D.epP,null)
D.egL=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,Q.bg,null,null,null,null,null,null,null,null)
D.dng=new A.B(AE.mh,D.egL,null)
D.etw=new A.H("Carregando os artigos publicados...",null,B.i_,null,null,null,null,null,null,null,null)
D.cpH=w([AG.Lc,B.a8,D.etw],x.p)
D.b_v=new A.ee(B.B,B.d,B.e,B.i,null,B.j,null,0,D.cpH,null)
D.dnz=new A.B(Az.qX,D.b_v,null)
D.bz1=new A.a7(AF.pf,26,B.an,null,null,null)
D.dnL=new A.B(AD.kI,D.bz1,null)
D.Bs=new C.ML(0,"conceitos")
D.dET=new A.W(D.Bs,"Conceitual")
D.tB=new C.ML(1,"cornell")
D.dEU=new A.W(D.tB,"Cornell")
D.tC=new C.ML(2,"feynman")
D.dEV=new A.W(D.tC,"Feynman")
D.aB1=new C.ML(3,"sq3r")
D.dEW=new A.W(D.aB1,"SQ3R")
D.aB2=new C.ML(4,"comparativas")
D.dEX=new A.W(D.aB2,"Comparativas")
D.aB3=new C.ML(5,"fluxograma")
D.dEY=new A.W(D.aB3,"Fluxograma")
D.dIp=new A.aJ(B.mc,AM.rr,"CIV")
D.dIr=new A.aJ(B.mb,B.lj,"assets/images/praticar/resumos-hero.webp")
D.dIt=new A.aJ(B.dS,Aj.yW,"DESP")
D.dIw=new A.aJ("M\xe9todo","Pal\xe1cio da Mem\xf3ria","Guarde cada regra num lugar do pal\xe1cio.")
D.dIy=new A.aJ(B.ea,B5.pm,"TRIB")
D.dIA=new A.aJ(B.qL,B.EA,"PREV")
D.dIE=new A.aJ("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dII=new A.aJ(Am.xE,BQ.v3,"EMP")
D.bsU=new A.ah(984875,"MaterialIcons",!1)
D.dIP=new A.aJ(B.xX,D.bsU,"PT")
D.dJ2=new A.aJ(B.dS,Aq.a_h,"assets/images/fluxogramas-painel.webp")
D.dJ8=new A.aJ(T.oZ,AW.Pi,"DH")
D.dJ9=new A.aJ(B.xA,G.P6,"FIN")
D.dJb=new A.aJ(B.cZ,B.ck,"LPE")
D.dJi=new A.aJ(B.bl,A8.iL,"assets/images/cornell-painel.webp")
D.dJk=new A.aJ(B.fu,BR.v5,"AMB")
D.dJl=new A.aJ(B.np,Bq.nd,"assets/images/praticar/resumos-hero.webp")
D.dJm=new A.aJ(B.bl,B.bW,"PC")
D.dJC=new A.aJ("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dJG=new A.aJ(B.an,V.qD,"assets/images/praticar/resumos-hero.webp")
D.dJK=new A.aJ(B.ft,B.co,"FORM")
D.dJN=new A.aJ(B.ft,B.p_,"assets/images/sq3r-painel.webp")
D.dJZ=new A.aJ(AN.jl,AL.lv,"PORT")
D.dKb=new A.aJ(B6.YZ,B.v4,"POL")
D.dKj=new A.aJ("M\xe9todo","Mapas Mentais","O artigo inteiro em ramos, de uma vez.")
D.dKr=new A.aJ("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dKu=new A.aJ(B.qA,B.eg,"CF")
D.bri=new A.ah(61474,"MaterialIcons",!1)
D.dKz=new A.aJ(B.kx,D.bri,"TRAB")
D.dKC=new A.aJ(B.jp,B.er,"PEN")
D.dKH=new A.aJ(B.cA,B.eg,"PP")
D.dKS=new A.aJ("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dL0=new A.aJ("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dL7=new A.aJ(B.jX,B.pl,"INT")
D.dL8=new A.aJ(B.ar,Bm.lh,"assets/images/feynman-painel.webp")
D.dLa=new A.aJ(B.kv,Aj.yS,"URB")
D.dLk=new A.aJ("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dLm=new A.aJ(B.mb,B.fW,"TEO")
D.dLn=new A.aJ(B.k2,Bw.nP,"ADM")
D.dLp=new A.aJ(T.oZ,G.ub,"assets/images/comparativas-painel.webp")
D.dLC=new A.aJ(B.an,B.aU,"RES")
D.dLG=new A.aJ(B.mc,B.P5,"CONC")
D.B9=new A.H("Abrir",null,B.h5,null,null,null,null,null,null,null,null)
D.cXD=w([D.a4X,B.N,D.B9,W.ps],x.p)
D.dPZ=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cXD,null)
D.dRo=new C.aHK(null)
D.dRp=new C.aHL(null)
D.dRE=new C.aHM(null)
D.dRF=new C.aHN(null)
D.dRG=new C.aHO(null)
D.dhw={texto_lei:0,lei:1,texto_artigo:2,pegadinhas:3,frase_guardar:4,frase_para_guardar:5,titulo:6,imagem_url:7,imagem:8}
D.dSX=new A.c5(D.dhw,9,A.G("c5<c>"))
D.auU=new A.ak(48,52)
D.dWu=new A.a9(44,44,G.a4p,null)
D.dZQ=new O.RL(B.A,B.A,B.A,B.A,P.oz,P.oz,B.cK)
D.e3b=new A.u(!0,A1.eq,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3d=new A.u(!0,B.f,null,null,null,null,17,B.al,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3D=new A.u(!0,B.a5,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3K=new A.u(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3X=new A.u(!0,B.L,null,null,null,null,26,B.e6,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.q3=new A.u(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4M=new A.u(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e69=new A.u(!0,B.eF,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6v=new A.u(!0,B.be,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UP=new A.u(!0,B.a5,null,null,null,null,15,null,B.bG,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7e=new A.u(!0,B.f,null,null,null,null,24,B.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7I=new A.u(!0,AA.ht,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_S=new A.E(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e8h=new A.u(!0,D.a_S,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ax8=new A.u(!0,A0.m8,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8V=new A.u(!0,AI.Cu,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8W=new A.u(!0,B.a4,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axi=new A.u(!0,B.a6,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axm=new A.u(!0,D.ne,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axn=new A.u(!0,B.a5,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea_=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,AQ.abm,null,null,null)
D.eae=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb5=new A.u(!0,B.L,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ech=new A.u(!0,B.xI,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.B3=new A.u(!0,A1.eq,null,null,null,null,12,B.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edr=new A.u(!0,D.ne,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edG=new A.u(!0,B.a5,null,null,null,null,14.5,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayb=new A.u(!0,B.be,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eez=new A.u(!0,B.a4,null,null,null,null,9.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efb=new A.u(!0,B.be,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efx=new A.u(!0,A8.iL,null,null,null,null,15,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg0=new A.u(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg7=new A.u(!0,B.a4,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5A=new A.u(!0,D.a_S,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egH=new A.H("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.e5A,null,null,null,null,null,null,null,null)
D.qa=new A.H("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e8r=new A.u(!0,B.ma,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehZ=new A.H("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e8r,null,null,null,null,null,null,null,null)
D.eaJ=new A.u(!0,B.a4,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eik=new A.H("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.eaJ,null,null,null,null,null,null,null,null)
D.eb7=new A.u(!0,B.a6,null,null,null,null,11,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiH=new A.H("TEXTO DA LEI",null,D.eb7,null,null,null,null,null,null,null,null)
D.ejW=new A.H("Nenhuma disciplina fundamental com esse nome.",null,Y.fa,null,null,null,null,null,null,null,null)
D.awE=new A.u(!0,B.bl,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emo=new A.H("Anota\xe7\xf5es",null,D.awE,null,null,null,null,null,null,null,null)
D.enp=new A.H("Abrindo o resumo...",null,Aw.mX,null,null,null,null,null,null,null,null)
D.epF=new A.H("N\xe3o foi poss\xedvel abrir",null,Ax.bY,null,null,null,null,null,null,null,null)
D.eql=new A.H("Disciplinas fundamentais para estudo di\xe1rio:",null,Y.fa,null,null,null,null,null,null,null,null)
D.eqE=new A.H("Perguntas",null,D.awE,null,null,null,null,null,null,null,null)
D.e1R=new A.u(!0,A0.m8,null,null,null,null,11,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqN=new A.H("PEGADINHAS",null,D.e1R,null,null,null,null,null,null,null,null)
D.ecx=new A.u(!0,D.ne,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.esE=new A.H("Fechar",null,D.ecx,null,null,null,null,null,null,null,null)
D.euT=new A.H("Pesquisar fluxograma",null,B.bu,null,null,null,null,null,null,null,null)
D.aU3=new A.E(1,0.8588235294117647,0.9176470588235294,0.996078431372549,B.p)
D.e3z=new A.u(!0,D.aU3,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ev0=new A.H("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.e3z,null,null,null,null,null,null,null,null)
D.ewU=new A.H("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.fdp=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.fdr=new A.z("resumos-lei-seca-busca-artigo",x.O)
D.fdt=new A.z("resumos-areas-carrossel",x.O)
D.fdR=new A.z("resumos-capa-materia-codigo",x.O)
D.fe2=new A.z("resumos-temas-progresso-barra",x.O)
D.feu=new A.z("resumos-busca",x.O)
D.feL=new A.z("resumos-feynman-lei-seca",x.O)
D.ffg=new A.z("resumos-areas-todas",x.O)
D.ffy=new A.z("resumos-ouvir",x.O)
D.ffB=new A.z("resumos-lei-seca-contagem",x.O)
D.ffO=new A.z("resumos-temas-progresso",x.O)
D.fgc=new A.z("resumos-lei-seca-secao",x.O)
D.fgu=new A.z("fluxograma-cp-resultado",x.O)
D.aA8=new A.z("resumos-alerta-prova",x.O)
D.fgN=new A.z("resumos-lei-seca-folha-tentar-de-novo",x.O)
D.fh7=new A.z("cornell-cp-modo-revisao",x.O)
D.fhj=new A.z("conceituais-cp-barra",x.O)
D.fhl=new A.z("resumos-lei-seca-busca-lei",x.O)
D.fhm=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.fht=new A.z("fluxograma-cp-recomecar",x.O)
D.fhx=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.fhA=new A.z("fluxograma-codigo-penal-secao",x.O)
D.fhX=new A.z("fluxograma-cp-busca-campo",x.O)
D.fi3=new A.z("fluxograma-cp-sim",x.O)
D.fil=new A.z("resumos-feynman-sumulas",x.O)
D.fim=new A.z("resumos-continuar",x.O)
D.fiX=new A.z("fluxograma-cp-nao",x.O)
D.fji=new A.z("cornell-codigo-penal-secao",x.O)
D.fjI=new A.z("resumos-tentar-de-novo",x.O)
D.aAe=new A.z("resumos-atlas-vazio",x.O)
D.fk8=new A.z("resumos-estatisticas-metodo",x.O)
D.fk9=new A.z("conceituais-codigo-penal-secao",x.O)
D.fku=new A.z("resumos-erro-topico",x.O)
D.fkM=new A.z("feynman-codigo-penal-secao",x.O)
D.fkU=new A.z("resumo-concluir",x.O)
D.flb=new A.z("resumos-folha-risquinho",x.O)
D.fm4=new A.z("resumos-lei-seca-ver-todas",x.O)
D.fmJ=new A.z("resumos-carregando-topico",x.O)
D.fno=new A.z("resumos-lei-seca-tentar-de-novo",x.O)
D.fnN=new A.z("conceituais-cp-progresso",x.O)
D.fnO=new A.z("feynman-cp-modo-revisao",x.O)
D.fnY=new A.z("resumos-areas-ver-todos",x.O)
D.fo0=new A.z("resumos-em-alta-vazio",x.O)
D.fot=new At.SY(1,B.d_,null)
D.fou=new At.SY(32,B.a1,null)})();(function staticFields(){$.a4y=A.K(x.N,A.G("lL"))
$.e95=A.K(x.N,A.G("aa<lL?>"))
$.ejt=A.K(x.N,A.G("+(aN,O<mq>)"))
$.ejs=A.K(x.N,A.G("+(aN,mq)"))})()};
(a=>{a["YO1f+2xAZ5ZmpsXO0H00f6fPKRw="]=a.current})($__dart_deferred_initializers__);