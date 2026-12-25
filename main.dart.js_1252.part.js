((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ar,As,L,W,At,Au,Av,A2,Aw,Ax,Ay,Az,AA,AB,Ac,H,P,AC,AD,AE,A3,C={
dT1(d,e,f,g,h,i,j){return new C.Tr(d,j,h,i,g,e,f,null)},
k9(d){var w
switch(d){case"cornell":w=D.dB8
break
case"feynman":w=D.dCY
break
case"sq3r":w=D.dBC
break
case"comparativas":w=D.dDe
break
case"fluxograma":w=D.dAT
break
default:w=D.dBv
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
return new A.aa(A.a([d.a,d.b,d.c,w],x.s),A.ebs(),x.e).a3(0,"|")},
zu(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.aq(o)<4)return p
try{v=o
u=A.a0(v).i("aa<1,c>")
t=A.G(new A.aa(v,A.ebr(),u),u.i("at.E"))
w=t
if(J.w(w,1).length===0||J.w(w,2).length===0)return p
v=J.w(w,0)
u=J.w(w,1)
s=J.w(w,2)
r=J.w(w,3).length===0?p:J.w(w,3)
return new E.hx(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
edD(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=B1.ecP("",l,w,"CP","","")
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
ed_(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a6(t,v,u)}return t},
elf(d){var w=J.P(d),v=E.is(w.h(d,"area"))
w=E.aYp(w.h(d,"total"))
return new C.l7(v,w==null?0:w)},
dPm(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.cL),h=J.P(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.aj(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.q(J.a3(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.q(J.a3(t))
i.push(new C.aaj(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.q(J.a3(u))
if((s==null?"":s).length!==0){t=t?l:B.b.q(J.a3(u))
i.push(new C.aaj(t==null?"":t,""))}}}q=A.a([],x.cb)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.aj(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.w(o,k)
t=t==null?l:B.b.q(J.a3(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.P(o)
s=t.h(o,"topico")
s=s==null?l:B.b.q(J.a3(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.q(J.a3(t))
q.push(new C.arL(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bB(m,E.eQF(),x.N).bE(0,new C.b84()))
return new C.b83(n,i,q,E.is(h.h(d,j)).length===0?l:E.is(h.h(d,j)))},
dPZ(d){var w="revisao_final",v=new C.bdC(),u=J.P(d),t=E.is(u.h(d,"conceito")),s=E.is(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.bdB(t,s,r,v,E.is(u.h(d,w)).length===0?null:E.is(u.h(d,w)))},
e1T(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.bi(d,d.gD(d),w.i("bi<b0.E>")),u=x.f,w=w.i("b0.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.P(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cY(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cY(u.a(B.S.bx(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.q(J.a3(l))
if((l==null?"":l)==="cornell"){k=C.dPm(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.q(J.a3(p))
if((p==null?"":p)==="feynman"){j=C.dPZ(m)
if(!j.gpT())r=j}}}return new C.Xr(q,r)},
eIF(d){var w,v,u,t,s=A.H(x.N,x.S)
for(w=J.aj(d);w.t();){v=J.w(w.gC(w),"area")
u=v==null?null:B.b.q(J.a3(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}w=s.$ti.i("bt<1,2>")
w=A.eZ(new A.bt(s,w),new C.dDm(),w.i("J.E"),x.U)
t=A.G(w,A.N(w).i("J.E"))
B.c.b9(t,new C.dDn())
return t},
aZr(){var w=0,v=A.l(x.a5),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aZr=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b_().b
p===$&&A.f()
w=7
return A.b(p.Aj("get_resumos_areas_counts",x.z).aF(0,B.bf),$async$aZr)
case 7:r=e
p=J.dw(x.j.a(r),x.P)
p=new A.aa(p,C.edE(),A.N(p).i("aa<b0.E,l7>")).bE(0,new C.dFm())
o=A.G(p,p.$ti.i("J.E"))
B.c.b9(o,new C.dFn())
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
return A.b(E.aYR("area",B.Gw),$async$aZr)
case 8:u=l.eIF(e)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZr,v)},
dF0(d){var w=0,v=A.l(x.Z),u,t,s,r
var $async$dF0=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=B.b.q(d)
s=A.a6(s,"%","")
t=A.a6(s,","," ")
if(t.length<2){u=D.abF
w=1
break}s=$.b_().b
s===$&&A.f()
r=J
w=3
return A.b(s.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema").jO("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").bB(80).aF(0,B.bf),$async$dF0)
case 3:s=r.dw(f,x.P)
s=new A.aa(s,E.dWf(),A.N(s).i("aa<b0.E,hx>")).bE(0,new C.dF1())
s=A.G(s,s.$ti.i("J.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dF0,v)},
dFV(d,e,f,g){var w=0,v=A.l(x.d),u,t,s,r
var $async$dFV=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=$.b_().b
r===$&&A.f()
t=r.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.q(e)
if(r.length!==0)t=t.a9("id",r)
else{if(d.length!==0)t=t.a9("area",d)
if(g.length!==0)t=t.a9("tema",g)
if(f.length!==0)t=t.a9("subtema",f)}r=t.bB(1).eD().aF(0,B.bf)
w=3
return A.b(r,$async$dFV)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.e39(J.cY(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFV,v)},
dFH(d){return C.eKc(d)},
eKc(d){var w=0,v=A.l(x.cU),u,t,s,r
var $async$dFH=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=$.b_().b
t===$&&A.f()
s=C
r=J
w=3
return A.b(t.a0("resumo_metodologias").aD(0,"metodo, conteudo").a9("resumo_id",d).aF(0,B.bf),$async$dFH)
case 3:u=s.e1T(r.dw(f,x.P))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFH,v)},
aqA(d,e){return C.eMQ(d,e)},
eMQ(b5,b6){var w=0,v=A.l(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aqA=A.h(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b_().b
b1===$&&A.f()
r=b1
q=r.gaM().e.a
if(q==null)throw A.y(D.bm_)
t=4
w=7
return A.b(r.a0("resumo_metodologias").aD(0,"conteudo").a9("resumo_id",b5.a).a9("metodo",b6).eD().aF(0,B.bf),$async$aqA)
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
a1=A.a5(["role","system","content","Voc\xea \xe9 um professor de direito muito did\xe1tico. Retorne apenas JSON puro sem blocos de markdown."],e,a0)
a2=b5.f
if(a2==null)a2=""
a3=a2.length>2e4?B.b.Z(a2,0,2e4):a2
a4="LEGISLA\xc7\xc3O: "+b5.b+" / "+b5.c+" / "+A.n(b5.d)+"\nRESUMO ORIGINAL: "+a3+"\n\n"
w=12
return A.b(b1.kc("assistente-juridica",Bh.dGz(A.a([a1,A.a5(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aF(0,B.M2),$async$aqA)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a1(b3)
if(b1 instanceof A.vM){l=b1
if(l.a===403)throw A.y(D.bm1)
if(l.a===429)throw A.y(D.bm0)
throw A.y(D.uK)}else throw A.y(D.uK)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.S.bx(0,n,null)}catch(b7){k=A.a1(b7)
j=A.ak(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.w(n,"error")!=null)throw A.y(D.uK)
a5=J.w(n,"choices")
if(x.j.b(a5)){e=J.P(a5)
e=e.gbz(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.w(b1.a(J.eK(a5)),"message")
if(b1.b(a6)){e=J.w(a6,"content")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0){e=J.w(n,"reply")
if(e==null)e=J.w(n,"text")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uK)
e=A.a6(a3,"```json","")
a7=B.b.q(A.a6(e,"```",""))
a8=B.b.cl(a7,"{")
a9=B.b.ny(a7,"}")
b0=B.S.bx(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.aF(D.uK)
b1=x.N
i=J.cY(b0,b1,x.z)
if(!(b6==="cornell"?!C.dPm(i).gpT():!C.dPZ(i).gpT()))throw A.y(D.uK)
t=14
w=17
return A.b(r.a0("resumo_metodologias").hc(A.a5(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.K),"resumo_id,metodo").aF(0,B.dX),$async$aqA)
case 17:t=2
w=16
break
case 14:t=13
b4=s.pop()
h=A.a1(b4)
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
return A.k($async$aqA,v)},
e4W(d,e,f,g,h,i,j,k,l,m){return new C.BQ(l,i,j,k,e,g,d,f,h,m,null)},
aYS(d){var w=E.dr(d)
if(B.b.k(w,"lei penal especial"))return D.dB1
if(B.b.k(w,"processual penal"))return D.dCw
if(B.b.k(w,"penal"))return D.dCr
if(B.b.k(w,"processual civil"))return D.dBb
if(B.b.k(w,"civil"))return D.dAh
if(B.b.k(w,"constitucional"))return D.dCj
if(B.b.k(w,"administrativo"))return D.dDc
if(B.b.k(w,"tributario"))return D.dAo
if(B.b.k(w,"processual do trabalho"))return D.dAF
if(B.b.k(w,"trabalho"))return D.dCo
if(B.b.k(w,"empresarial"))return D.dAy
if(B.b.k(w,"financeiro"))return D.dB_
if(B.b.k(w,"previdenciario"))return D.dAq
if(B.b.k(w,"ambiental"))return D.dBa
if(B.b.k(w,"urbanistico"))return D.dD_
if(B.b.k(w,"humanos"))return D.dAZ
if(B.b.k(w,"internacional"))return D.dCX
if(B.b.k(w,"desportivo"))return D.dAk
if(B.b.k(w,"portugues"))return D.dBO
if(B.b.k(w,"politicas publicas"))return D.dC0
if(B.b.k(w,"formacao"))return D.dBz
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dDb
if(B.b.k(w,"concorrencial"))return D.dDv
return D.dDq},
Tr:function Tr(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTN:function aTN(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cJ3:function cJ3(d){this.a=d},
cJ4:function cJ4(d){this.a=d},
cJ2:function cJ2(d,e){this.a=d
this.b=e},
cJ5:function cJ5(d){this.a=d},
cJ1:function cJ1(){},
FX:function FX(d,e){this.c=d
this.a=e},
bXR:function bXR(d){this.a=d},
aLk:function aLk(d,e){this.b=d
this.a=e},
a0B:function a0B(d,e){this.c=d
this.a=e},
a0C:function a0C(d,e){this.c=d
this.a=e},
c2h:function c2h(d){this.a=d},
c2i:function c2i(d){this.a=d},
SA:function SA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahn:function ahn(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
cdw:function cdw(d){this.a=d},
cdx:function cdx(d,e){this.a=d
this.b=e},
cdy:function cdy(d){this.a=d},
cdA:function cdA(d,e){this.a=d
this.b=e},
cdz:function cdz(d){this.a=d},
LK:function LK(d,e){this.a=d
this.b=e},
l7:function l7(d,e){this.a=d
this.b=e},
aaj:function aaj(d,e){this.a=d
this.b=e},
arL:function arL(d,e){this.a=d
this.b=e},
b83:function b83(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b84:function b84(){},
J1:function J1(d,e){this.a=d
this.b=e},
bdB:function bdB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdC:function bdC(){},
Xr:function Xr(d,e){this.a=d
this.b=e},
dDm:function dDm(){},
dDn:function dDn(){},
dFm:function dFm(){},
dFn:function dFn(){},
dF1:function dF1(){},
I7:function I7(d){this.a=d},
a8N:function a8N(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
ai9:function ai9(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
ch7:function ch7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ch6:function ch6(d){this.a=d},
ch8:function ch8(d){this.a=d},
cgW:function cgW(d,e){this.a=d
this.b=e},
cgX:function cgX(d){this.a=d},
cgV:function cgV(d,e){this.a=d
this.b=e},
chn:function chn(d,e){this.a=d
this.b=e},
cho:function cho(d,e){this.a=d
this.b=e},
ch9:function ch9(d,e){this.a=d
this.b=e},
cha:function cha(d,e){this.a=d
this.b=e},
chb:function chb(d){this.a=d},
chf:function chf(d,e){this.a=d
this.b=e},
chg:function chg(d,e,f){this.a=d
this.b=e
this.c=f},
chh:function chh(d,e){this.a=d
this.b=e},
chi:function chi(d){this.a=d},
chd:function chd(d){this.a=d},
che:function che(d){this.a=d},
chc:function chc(d){this.a=d},
ch5:function ch5(d,e,f){this.a=d
this.b=e
this.c=f},
ch4:function ch4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chm:function chm(d,e){this.a=d
this.b=e},
chk:function chk(d,e){this.a=d
this.b=e},
chl:function chl(d){this.a=d},
chj:function chj(d){this.a=d},
chr:function chr(){},
chs:function chs(d){this.a=d},
cht:function cht(d){this.a=d},
chu:function chu(d,e){this.a=d
this.b=e},
chq:function chq(d,e){this.a=d
this.b=e},
chv:function chv(){},
chx:function chx(d){this.a=d},
chw:function chw(d){this.a=d},
ch2:function ch2(){},
ch3:function ch3(d){this.a=d},
chy:function chy(){},
chp:function chp(d){this.a=d},
ch_:function ch_(d){this.a=d},
cgZ:function cgZ(d){this.a=d},
ch0:function ch0(d){this.a=d},
cgY:function cgY(d){this.a=d},
ch1:function ch1(d){this.a=d},
ajb:function ajb(d,e,f){this.c=d
this.d=e
this.a=f},
aOv:function aOv(){this.d=!1
this.c=this.a=null},
csF:function csF(d){this.a=d},
csE:function csE(d){this.a=d},
aEy:function aEy(d,e,f){this.c=d
this.d=e
this.a=f},
bRB:function bRB(d){this.a=d},
bRD:function bRD(d,e){this.a=d
this.b=e},
bRC:function bRC(){},
bRE:function bRE(){},
bRF:function bRF(){},
bRG:function bRG(){},
bRH:function bRH(){},
bRI:function bRI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
BQ:function BQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
amV:function amV(d,e,f,g,h,i,j,k){var _=this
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
dpq:function dpq(){},
dpr:function dpr(){},
dp_:function dp_(){},
doF:function doF(){},
doG:function doG(){},
doH:function doH(d,e){this.a=d
this.b=e},
doI:function doI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dp9:function dp9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doN:function doN(){},
doO:function doO(){},
doP:function doP(){},
doV:function doV(){},
doW:function doW(){},
doX:function doX(){},
doU:function doU(d,e){this.a=d
this.b=e},
doL:function doL(d){this.a=d},
doM:function doM(d,e){this.a=d
this.b=e},
doz:function doz(){},
dpp:function dpp(d){this.a=d},
doB:function doB(d,e){this.a=d
this.b=e},
doC:function doC(d,e){this.a=d
this.b=e},
doD:function doD(){},
doE:function doE(d){this.a=d},
do5:function do5(d,e){this.a=d
this.b=e},
do6:function do6(d,e,f){this.a=d
this.b=e
this.c=f},
do7:function do7(d,e){this.a=d
this.b=e},
do8:function do8(){},
do9:function do9(d){this.a=d},
doY:function doY(d){this.a=d},
dov:function dov(d,e){this.a=d
this.b=e},
dow:function dow(d){this.a=d},
dox:function dox(d){this.a=d},
doy:function doy(d,e){this.a=d
this.b=e},
doR:function doR(d){this.a=d},
doS:function doS(d,e){this.a=d
this.b=e},
doT:function doT(d,e,f){this.a=d
this.b=e
this.c=f},
dou:function dou(d,e,f){this.a=d
this.b=e
this.c=f},
dot:function dot(d,e,f){this.a=d
this.b=e
this.c=f},
dos:function dos(){},
doq:function doq(d){this.a=d},
dor:function dor(d){this.a=d},
doo:function doo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
don:function don(d){this.a=d},
dop:function dop(){},
dp8:function dp8(d,e){this.a=d
this.b=e},
dp5:function dp5(d){this.a=d},
dp6:function dp6(d){this.a=d},
dp7:function dp7(d){this.a=d},
doc:function doc(d,e,f){this.a=d
this.b=e
this.c=f},
dob:function dob(d,e){this.a=d
this.b=e},
doa:function doa(d,e,f){this.a=d
this.b=e
this.c=f},
dom:function dom(d){this.a=d},
dol:function dol(d){this.a=d},
doj:function doj(){},
dok:function dok(){},
doi:function doi(d){this.a=d},
dog:function dog(d){this.a=d},
doh:function doh(d){this.a=d},
doe:function doe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dod:function dod(d,e,f){this.a=d
this.b=e
this.c=f},
dof:function dof(d,e,f){this.a=d
this.b=e
this.c=f},
doZ:function doZ(d){this.a=d},
doQ:function doQ(d,e,f){this.a=d
this.b=e
this.c=f},
dpi:function dpi(d){this.a=d},
dpj:function dpj(d){this.a=d},
dpg:function dpg(d){this.a=d},
dph:function dph(d,e){this.a=d
this.b=e},
dpf:function dpf(d,e){this.a=d
this.b=e},
dpe:function dpe(){},
dpd:function dpd(d){this.a=d},
dp4:function dp4(d){this.a=d},
dp3:function dp3(d){this.a=d},
dp2:function dp2(d,e){this.a=d
this.b=e},
dp1:function dp1(d,e,f){this.a=d
this.b=e
this.c=f},
doA:function doA(d,e){this.a=d
this.b=e},
dp0:function dp0(){},
doJ:function doJ(d,e,f){this.a=d
this.b=e
this.c=f},
dpc:function dpc(d,e){this.a=d
this.b=e},
dpa:function dpa(d){this.a=d},
dpb:function dpb(d,e){this.a=d
this.b=e},
dpl:function dpl(d,e,f){this.a=d
this.b=e
this.c=f},
dpm:function dpm(){},
dpn:function dpn(d){this.a=d},
dpk:function dpk(d,e){this.a=d
this.b=e},
dpo:function dpo(d,e){this.a=d
this.b=e},
doK:function doK(d,e,f){this.a=d
this.b=e
this.c=f},
eSZ(d,e,f){var w,v,u,t,s,r=E.aZ3(d,e)
if(r==null)return null
w=E.dr(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
if(E.dr(s.a)===w)return s}return null},
een(d){var w,v,u="process",t=E.dr(d),s=A.a6(t," ","-")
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
eNJ(d){var w
if(!x.f.b(d))return null
w=Ak.dYV(J.cY(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.cf(w.c,0,new C.dIT())===0?null:w},
ebb(d,e){var w,v=C.een(d),u=$.a2X.H(0,v)
if(u!=null){$.a2X.m(0,v,u)
return A.dt(u,x.G)}w=$.dUg.h(0,v)
if(w==null){w=new C.dFG(e,d,v).$0()
$.dUg.m(0,v,w)}return w},
eLL(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.q(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.q(p).length!==0}else p=!1
if(p)return q}o=E.dr(g)
n=E.dr(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.I)(l),++u){m=l[u]
if(E.dr(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.I)(v),++r){q=v[r]
if(E.dr(q.b)===n){s=q.d
s=s!=null&&B.b.q(s).length!==0}else s=!1
if(s)return q}}return null},
dFt(d,e,f,g){var w=0,v=A.l(x.a8),u,t
var $async$dFt=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.ebb(d,null),$async$dFt)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.eLL(t,e,f,g)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFt,v)},
eJE(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.dr(e)
if(i.length===0)return D.Fw
w=A.a([],x.a)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.a
s=E.dr(t)
if(A.ds(s,i,0))w.push(new C.yh(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){q=u[r]
p=q.a
o=E.dr(p)
if(A.ds(o,i,0))w.push(new C.yh(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){l=o[m]
k=l.b
j=E.dr(k)
if(A.ds(j,i,0))w.push(new C.yh(t,p,k,l.a))
if(w.length>=80)return w}}}return A.c3(w,0,A.cx(80,"count",x.S),x.g).bo(0)},
dIT:function dIT(){},
dIS:function dIS(){},
dFG:function dFG(d,e,f){this.a=d
this.b=e
this.c=f},
yh:function yh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aZP(d,e,f){return C.eLX(d,e,f)},
eLX(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZP=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eMR(e)
p=$.rp()
o=A.a([Z.RN(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hq(0,T.t8(n,o,m,m)),$async$aZP)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aJ(K.zX)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZP,v)},
e9q(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.T("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eH9(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9q(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dl(B.b.q(w[u]),A.T("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eMR(b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.15 0.39 0.92",a9=null,b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.I)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dHX(s)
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
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dHY(),x.D).a3(0," ")+"] /Count "+b6.length+" >>")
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
a3=C.e9q(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cb($.x8())
a5=new C.dHZ(a4)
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
Hc:function Hc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCb:function aCb(d){this.a=d},
bCy:function bCy(d){this.a=d},
bCz:function bCz(d,e){this.a=d
this.b=e},
bCx:function bCx(d){this.a=d},
Oa:function Oa(d,e){this.c=d
this.a=e},
aL5:function aL5(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
caj:function caj(d){this.a=d},
cak:function cak(d){this.a=d},
cai:function cai(d){this.a=d},
cal:function cal(d,e){this.a=d
this.b=e},
cah:function cah(d,e){this.a=d
this.b=e},
cag:function cag(d,e){this.a=d
this.b=e},
dHX:function dHX(d){this.a=d},
dHY:function dHY(){},
dHZ:function dHZ(d){this.a=d},
aZQ(d,e,f){return C.eLY(d,e,f)},
eLY(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZQ=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eMS(e)
p=$.rp()
o=A.a([Z.RN(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hq(0,T.t8(n,o,m,m)),$async$aZQ)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aJ(K.zX)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZQ,v)},
e9p(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.T("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eH8(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9p(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dl(B.b.q(w[u]),A.T("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eMS(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.57 0.25 0.05",a9=null,b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dI_(s)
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
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dI0(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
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
a3=C.e9p(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=j}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cb($.x8())
a5=new C.dI1(a4)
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
Hd:function Hd(d,e,f,g,h,i,j,k,l,m){var _=this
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
aCc:function aCc(d){this.a=d},
bCB:function bCB(d){this.a=d},
bCC:function bCC(d,e){this.a=d
this.b=e},
bCA:function bCA(d){this.a=d},
Ob:function Ob(d,e){this.c=d
this.a=e},
aL8:function aL8(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
caU:function caU(d){this.a=d},
caV:function caV(d){this.a=d},
caT:function caT(d){this.a=d},
caW:function caW(d,e){this.a=d
this.b=e},
caS:function caS(d,e){this.a=d
this.b=e},
caR:function caR(d,e){this.a=d
this.b=e},
caQ:function caQ(d,e){this.a=d
this.b=e},
caP:function caP(d,e){this.a=d
this.b=e},
dI_:function dI_(d){this.a=d},
dI0:function dI0(){},
dI1:function dI1(d){this.a=d},
aZR(d,e,f){return C.eLZ(d,e,f)},
eLZ(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZR=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eMT(e)
p=$.rp()
o=A.a([Z.RN(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hq(0,T.t8(n,o,m,m)),$async$aZR)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aJ(K.zX)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZR,v)},
e9o(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.T("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eH7(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9o(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dl(B.b.q(w[u]),A.T("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eMT(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9="0.25 0.38 0.07",b0=null,b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dI2(s)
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
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dI3(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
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
a3=C.e9o(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
m="BT /"+m+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=m}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cb($.x8())
a5=new C.dI4(a4)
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
aCd:function aCd(d){this.a=d},
bCE:function bCE(d){this.a=d},
bCF:function bCF(d,e){this.a=d
this.b=e},
bCD:function bCD(d){this.a=d},
I3:function I3(d,e){this.c=d
this.a=e},
ahe:function ahe(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
cb2:function cb2(){},
cb1:function cb1(d){this.a=d},
caY:function caY(d){this.a=d},
caZ:function caZ(d,e){this.a=d
this.b=e},
caX:function caX(d,e){this.a=d
this.b=e},
cb_:function cb_(d,e){this.a=d
this.b=e},
cb0:function cb0(d){this.a=d},
cb3:function cb3(d){this.a=d},
cb5:function cb5(d,e,f){this.a=d
this.b=e
this.c=f},
cb4:function cb4(d){this.a=d},
cb6:function cb6(d){this.a=d},
cb7:function cb7(d,e){this.a=d
this.b=e},
cb8:function cb8(d){this.a=d},
cb9:function cb9(d){this.a=d},
cba:function cba(d,e,f){this.a=d
this.b=e
this.c=f},
dI2:function dI2(d){this.a=d},
dI3:function dI3(){},
dI4:function dI4(d){this.a=d},
e7m(d,e,f,g,h,i,j,k){return new C.aS4(d,f,g,k,i,e,j,h,null)},
e6s(d,e,f,g,h,i,j,k,l,m,n,o){return new C.aL3(e,f,g,h,o,d,j,k,n,l,m,i,null)},
aY8(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)},
e88(d){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<3;++w){v=d[w]
s.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,u,B.i,u,0,A.a([A.r(u,u,B.h,u,u,new A.u(B.dL,u,u,u,u,u,B.ad),u,7,u,F.no,u,u,u,7),B.ae,new A.aO(1,B.P,A.d(v,u,u,u,u,u,D.pH,u,u,u),u)],t),u),u))}return C.aY8(B.eh,D.KK,B.dL,s,"Pegadinhas de prova")},
e87(d,e,f,g){var w=null
return C.aY8(g,f,e,A.a([A.d(d,w,w,w,w,w,A.af(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a2S(d,e,f,g){return C.eEx(d,e,f,g)},
eEx(d,e,f,g){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a2S=A.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.rp()
p=A.a([Z.RN(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.hq(0,T.t8(o,p,n,n)),$async$a2S)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a1(l)
r=A.ak(l)
if(d.e!=null)d.a_(x.q).f.aJ(K.zX)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a2S,v)},
e9n(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.T("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eH6(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9n(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dl(B.b.q(w[u]),A.T("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ecd(d){var w,v,u,t,s,r,q,p,o,n="0.08 0.37 0.45",m="0.98 0.98 0.98",l="0.12 0.16 0.22",k="1.00 0.95 0.95",j=A.a([],x.C)
for(w=d.length,v=x.R,u=x.s,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=new C.ahk("0.03 0.57 0.70",n,A.a([],v))
r.Dk(0,"SQ3R, CODIGO PENAL, ART. "+s.a,10,!0,n,null,0,92)
r.Dk(0,s.b,20,!0,n,null,6,46)
r.kx(0,"Texto da lei",11,!0,n,m,14)
r.kx(0,s.c,11,!1,l,m,4)
q=new C.dI7(r)
q.$3(1,"Explorar",A.a([s.d],u))
q.$4$numerado(2,"Perguntar",s.e,!0)
q.$3(3,"Ler",s.f)
q.$4$numerado(4,"Recitar sem olhar",s.r,!0)
q.$3(5,"Revisar",s.w)
r.kx(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",k,16)
for(p=s.x,o=0;o<3;++o)r.kx(0,"- "+p[o],11,!1,l,k,4)
r.kx(0,"Frase para guardar: "+s.y,11,!0,n,"0.93 0.99 1.00",14)
r.Dk(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
j.push(r)}return C.e9C(j)},
ecc(d){var w,v,u,t,s,r,q,p,o,n,m="0.62 0.09 0.30",l=null,k="0.98 0.98 0.98",j="0.12 0.16 0.22",i="0.99 0.95 0.97",h="1.00 0.95 0.95",g=A.a([],x.C)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new C.ahk("0.86 0.15 0.47",m,A.a([],v))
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
g.push(s)}return C.e9C(g)},
e9C(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.bl)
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
i.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dBb(),x.D).a3(0," ")+"] /Count "+b2.length+" >>")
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
o=C.e9n(a0)
o=A.a6(o,"\\","\\\\")
o=A.a6(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a6(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fv.bF(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.n(0)+"endstream")}a6=new A.Cb($.x8())
a7=new C.dBc(a6)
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
Hf:function Hf(d,e,f,g,h,i,j,k,l,m){var _=this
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
Hb:function Hb(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aCf:function aCf(d){this.a=d},
bCJ:function bCJ(d){this.a=d},
bCI:function bCI(d){this.a=d},
bCH:function bCH(d){this.a=d},
aCa:function aCa(d){this.a=d},
bCw:function bCw(d){this.a=d},
bCv:function bCv(d){this.a=d},
bCu:function bCu(d){this.a=d},
aS4:function aS4(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
czT:function czT(d,e){this.a=d
this.b=e},
Wt:function Wt(d,e){this.c=d
this.a=e},
bfa:function bfa(d,e){this.a=d
this.b=e},
Ws:function Ws(d,e){this.c=d
this.a=e},
bf5:function bf5(d,e){this.a=d
this.b=e},
bf4:function bf4(){},
aL3:function aL3(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
c9W:function c9W(d){this.a=d},
ahk:function ahk(d,e,f){this.a=d
this.b=e
this.c=f},
dI7:function dI7(d){this.a=d},
dBb:function dBb(){},
dBc:function dBc(d){this.a=d},
dZi(d,e,f,g){return new C.asz(g,e,f,d,null)},
asz:function asz(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b4l:function b4l(){},
b4m:function b4m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b4k:function b4k(d){this.a=d}},D,AF,AG,A4,AH,AI,Q,AJ,Ad,Ae,AK,AL,AM,AN,AO,A5,Af,AP,AQ,AR,A6,AS,AT,Ag,AU,AV,AW,AX,AY,AZ,G,B_,B0,B1,F,A7,B2,A8,R,Ah,B3,B4,B5,B6,B7,B8,A9,Aa,B9,Ab,X,Ai,Aj,I,Ba,S,N,Y,Bb,E,K,Bc,Ak,Al,M,Bd,Be,Z,O,Bf,Bg,Am,An,Ao,Bh,Bi,Bj,Bk,Bl,T,Bm,A_,Bn,Bo,Bp,Bq,Br,Bs,U,Bt,A0,Ap,Bu,Aq,Bv,Bw,Bx,A1,V,By,Bz
J=c[1]
A=c[0]
B=c[2]
Ar=c[884]
As=c[810]
L=c[241]
W=c[491]
At=c[919]
Au=c[419]
Av=c[598]
A2=c[272]
Aw=c[674]
Ax=c[510]
Ay=c[778]
Az=c[515]
AA=c[178]
AB=c[471]
Ac=c[197]
H=c[205]
P=c[464]
AC=c[485]
AD=c[382]
AE=c[768]
A3=c[373]
C=a.updateHolder(c[30],C)
D=c[963]
AF=c[520]
AG=c[448]
A4=c[162]
AH=c[300]
AI=c[770]
Q=c[409]
AJ=c[634]
Ad=c[144]
Ae=c[959]
AK=c[198]
AL=c[211]
AM=c[395]
AN=c[622]
AO=c[443]
A5=c[614]
Af=c[188]
AP=c[876]
AQ=c[624]
AR=c[604]
A6=c[387]
AS=c[238]
AT=c[414]
Ag=c[359]
AU=c[325]
AV=c[384]
AW=c[335]
AX=c[509]
AY=c[415]
AZ=c[426]
G=c[245]
B_=c[175]
B0=c[463]
B1=c[127]
F=c[645]
A7=c[237]
B2=c[631]
A8=c[730]
R=c[487]
Ah=c[599]
B3=c[413]
B4=c[441]
B5=c[578]
B6=c[408]
B7=c[278]
B8=c[196]
A9=c[965]
Aa=c[393]
B9=c[718]
Ab=c[340]
X=c[358]
Ai=c[724]
Aj=c[806]
I=c[863]
Ba=c[475]
S=c[431]
N=c[185]
Y=c[438]
Bb=c[155]
E=c[132]
K=c[807]
Bc=c[233]
Ak=c[149]
Al=c[803]
M=c[179]
Bd=c[804]
Be=c[476]
Z=c[177]
O=c[809]
Bf=c[477]
Bg=c[410]
Am=c[533]
An=c[321]
Ao=c[499]
Bh=c[140]
Bi=c[220]
Bj=c[542]
Bk=c[346]
Bl=c[508]
T=c[230]
Bm=c[243]
A_=c[207]
Bn=c[212]
Bo=c[222]
Bp=c[872]
Bq=c[817]
Br=c[444]
Bs=c[447]
U=c[259]
Bt=c[407]
A0=c[644]
Ap=c[451]
Bu=c[948]
Aq=c[964]
Bv=c[221]
Bw=c[376]
Bx=c[450]
A1=c[658]
V=c[449]
By=c[429]
Bz=c[442]
C.Tr.prototype={
K(){return new C.aTN(new A.ci(B.aS,$.aD()))},
bWO(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.aTN.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s=this,r=null,q=A.ab(d,B.T,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.eX(r,B.L,r,r,r,r,B.nA,A.fc(new A.z("resumos-atalho-voltar-"+o,n),new C.cJ3(d)),64,r,A.M(A.a([A.al(p.f,p.r,r,r,r,24),B.ae,A.Z(A.d(p.d,r,1,B.x,r,r,AD.Iu,r,r,r),1)],m),B.j,r,B.d,B.e,0,r,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,AM.IA,r,r,r),B.K],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([Ac.vv(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cJ4(s),r),B.K],m))}w.push(s.a.bWO(d,s.e,new C.cJ5(s)))
return A.by(p,B.L,A.bn(!0,r,w,r,r,new A.O(q,12,q,110),r,r,B.B,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.FX.prototype={
A(d){var w=null,v=this.c
return A.bA(w,w,w,new A.fp(!0,A.dh(new C.bXR(C.aYS(v))),w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a7,w)}}
C.aLk.prototype={
aL(d,e){var w,v,u,t,s,r,q,p,o
$.aH()
w=A.b4()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bM(new A.v(q,t),new A.v(q,s),w)}t=v*0.82
s=$.aH()
p=A.b4()
p.r=B.f.j(0.1).gB(0)
d.b0(new A.v(t,u*0.16),v*0.34,p)
o=new A.bW(s.r,B.an,null,null,A.a([],x.v))
o.L(new A.cQ(-v*0.2,u))
o.L(new A.bj(v*0.55,0))
o.L(new A.bj(t,0))
o.L(new A.bj(v*0.08,u))
o.L(new A.dP())
t=A.b4()
t.r=B.f.j(0.07).gB(0)
d.bu(o,t)
u-=3
t=A.b4()
t.r=A.aI(this.b,B.f,0.35).gB(0)
d.di(new A.ae(0,u,0+v,u+3),t)},
cJ(d){return!d.b.u(0,this.b)}}
C.a0B.prototype={
A(d){var w=null,v=A.ab(d,B.T,x.w).w.a.a,u=A.p(20),t=v<420?v-96:340
return A7.nC(w,B.y,new A.ac(t,w,A.x(A.a([Ai.Kv,B.K,A.d(this.c.gaq(),w,3,B.x,w,w,AT.e2,B.I,w,w),B.ah,D.eeo],x.p),B.j,w,B.d,B.F,0,B.i),w),D.fd7,new A.bg(u,B.A),w)}}
C.a0C.prototype={
A(d){var w=null,v=A.p(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AI.IE,w,w,w)
return A7.nC(A.a([A.dq(AR.AJ,w,w,w,new C.c2h(d),w,w),A.cp(B.cP,D.fac,new C.c2i(d),A.bP(B.aj,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.y,u,D.faX,new A.bg(v,B.A),D.egF)}}
C.SA.prototype={
K(){return new C.ahn(D.abF)},
h7(){return this.f.$0()}}
C.ahn.prototype={
a2(){this.a7()
this.RK()},
RK(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$RK=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cdw(r))
t=4
w=7
return A.b(r.a.h7(),$async$RK)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.cdx(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdy(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$RK,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bF(l.d)){w=A.ab(d,B.T,x.w).w
if(l.e)v=AC.a0M
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.eP,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a6,A.fr(B.cP,k,l.gbKE(),k)],v))
v=A.x(u,B.j,k,B.d,B.F,0,B.i)}return A.r(k,new A.B(K.MJ,v,k),B.h,k,new A.ay(0,1/0,0,w.a.b*0.88),D.aJH,k,k,k,k,k,k,k,k)}w=l.a
v=C.nw(w.e)
w=w.d
u=A.a([],x.n)
for(t=J.aj(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.aa(A.a([p,o,n,m?"":q],s),A.ebs(),r).a3(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new A4.kQ(p,q,o.c+" \xb7 "+C.CC(o.e),!0))}return new A4.vL(w,"resumo_"+v,u,new C.cdA(l,d),k)}}
C.LK.prototype={
R(){return"_MetodoResumo."+this.b}}
C.l7.prototype={
aE(){return A.a5(["area",this.a,"total",this.b],x.N,x.z)}}
C.aaj.prototype={}
C.arL.prototype={}
C.b83.prototype={
gpT(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.J1.prototype={
gaq(){return this.a}}
C.bdB.prototype={
gpT(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.Xr.prototype={}
C.I7.prototype={
n(d){return this.a},
$ibv:1}
C.a8N.prototype={
K(){return new C.ai9(D.B3,D.d5p)}}
C.ai9.prototype={
ga3a(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.tg
break
case"feynman":w=D.th
break
case"sq3r":w=D.azE
break
case"comparativas":w=D.azF
break
case"fluxograma":w=D.azG
break
default:w=D.B3
break}v.d=w
v.v0()
v.v1()},
I4(d){return this.bzX(d)},
bzX(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$I4=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$I4)
case 7:r=f
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dw(x.j.a(B.S.bx(0,q,null)),x.P)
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
return A.b(A_.GI("resumos"),$async$v0)
case 4:i=e
f=J
w=5
return A.b(M.qZ("resumo_"+C.nw(r.d.b)),$async$v0)
case 5:h=f.w(e,C.Cw(r.a.c))
if(r.c==null){w=1
break}r.l(new C.ch7(r,h,j,i))
m=r.a
if(m.x)M.j7("resumo_"+C.nw(r.d.b),C.Cw(m.c),!0,null,null,null)
w=6
return A.b(r.I4("resumos:recentes"),$async$v0)
case 6:l=e
J.a3W(l,new C.ch8(r))
q=l
m=r.a.c
J.Ul(q,0,A.a5(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.nw(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bl(),$async$v0)
case 11:p=e
w=12
return A.b(p.aQ("String","resumos:recentes",B.S.bi(J.od(q,500).bo(0),null)),$async$v0)
case 12:t=2
w=10
break
case 8:t=7
g=s.pop()
o=A.a1(g)
n=A.ak(g)
w=10
break
case 7:w=2
break
case 10:Bo.zt("resumos",r.a.c.a,0)
m=r.a.c
A_.Ue(m.gaq(),1,"resumos",m.b,1)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v0,v)},
CN(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$CN=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.cgW(r,j))
w=3
return A.b(M.j7("resumo_"+C.nw(r.d.b),C.Cw(r.a.c),!1,null,j,null),$async$CN)
case 3:if(r.d!==D.B3){w=1
break}w=4
return A.b(r.I4("resumos:favoritos"),$async$CN)
case 4:m=e
J.a3W(m,new C.cgX(r))
q=m
if(j){l=r.a.c
J.Ul(q,0,A.a5(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bl(),$async$CN)
case 9:p=e
w=10
return A.b(p.aQ("String","resumos:favoritos",B.S.bi(q,null)),$async$CN)
case 10:t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a1(i)
n=A.ak(i)
w=8
break
case 5:w=2
break
case 8:Bn.My("resumos",r.a.c.a,j)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CN,v)},
YM(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$YM=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=!u.ga3a()
if(u.c!=null)u.l(new C.cgV(u,q))
t=C.nw(u.d.b)
s=C.Cw(u.a.c)
r=q?100:0
w=2
return A.b(M.j7("resumo_"+t,s,!1,q,null,r),$async$YM)
case 2:return A.j(null,v)}})
return A.k($async$YM,v)},
a4f(d){return this.bQN(d)},
bQN(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a4f=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.chn(t,d))
r=J
w=3
return A.b(M.qZ("resumo_"+C.nw(t.d.b)),$async$a4f)
case 3:s=r.w(f,C.Cw(t.a.c))
M.j7("resumo_"+C.nw(t.d.b),C.Cw(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.cho(t,s))
case 1:return A.j(u,v)}})
return A.k($async$a4f,v)},
v1(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$v1=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$v1)
case 7:q=a5
d=r.a.c
p=A.bh(J.w(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dw(x.j.a(B.S.bx(0,p,null)),x.P)
n=C.e1T(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.ch9(r,n))}t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a1(a1)
l=A.ak(a1)
w=6
break
case 3:w=2
break
case 6:t=9
d=r.a
w=12
return A.b(C.dFH(d.c.a),$async$v1)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.cha(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.be(j,A.a5(["metodo","cornell","conteudo",r.azh(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.be(j,A.a5(["metodo","feynman","conteudo",r.aB7(d)],x.N,x.z))}i=j
w=J.aq(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bl(),$async$v1)
case 19:h=a5
w=20
return A.b(h.aQ("String","metodologias_"+r.a.c.a,B.S.bi(i,null)),$async$v1)
case 20:t=9
w=18
break
case 16:t=15
a2=s.pop()
g=A.a1(a2)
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
return A.b(r.C6(J.A(e,"cornell")?D.tg:D.th),$async$v1)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.chb(r))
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
w=t}for(;;)switch(w){case 0:g=d===D.tg
if(!g&&d!==D.th||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.chf(q,d))
t=4
g=q.a
w=7
return A.b(C.aqA(g.c,p),$async$C6)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.chg(q,d,o))
t=9
w=12
return A.b(A.bl(),$async$C6)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.be(m,A.a5(["metodo","cornell","conteudo",q.azh(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.be(m,A.a5(["metodo","feynman","conteudo",q.aB7(g)],x.N,x.z))
l=m
w=13
return A.b(n.aQ("String","metodologias_"+q.a.c.a,B.S.bi(l,null)),$async$C6)
case 13:t=4
w=11
break
case 9:t=8
f=s.pop()
k=A.a1(f)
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
i=A.a1(e)
if(q.c==null){r=[1]
w=5
break}q.l(new C.chh(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.chi(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C6,v)},
azh(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["topico",r.a,"conteudo",r.b],u,u))}return A.a5(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aB7(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["analogia",r.a,"relacao",r.b],u,u))}return A.a5(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aLh(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.tg&&m.as.a!=null){j=m.as.a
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
return k+B.c.a3(v,"\n")}if(j===D.th&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a3(w,"\n")}j=new A.e2(A.a([l.f,l.r,l.w],x.m),x.y).a3(0,"\n\n")
w=A.T("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a6(j,w,"")
w=A.T("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a6(j,w,"")
w=A.T(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a6(j,w,"")
w=A.T("[#*`>]",!0,!1,!1,!1)
return k+A.a6(j,w,"")},
a3b(){var w=0,v=A.l(x.H),u,t=this
var $async$a3b=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.nL(new A.mw(t.aLh())),$async$a3b)
case 3:if(t.c==null){w=1
break}t.l(new C.chd(t))
A.fK(B.ug,new C.che(t),x.H)
case 1:return A.j(u,v)}})
return A.k($async$a3b,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ab(d,B.T,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aHh:o
v=l?o:AU.i1
u=p.bKD(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e0c,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.dZu,o,o,o),B.K,D.xX,B.K,p.bMU()],s)
q=k.x
if(q!=null&&B.b.q(q).length!==0)B.c.v(r,A.a([B.a6,p.beM(k)],s))
r.push(B.K)
r.push(p.bKG(k))
return A.aX(!1,B.H,!0,o,A.r(o,A.x(A.a([u,A.Z(A.bn(!0,o,r,o,o,new A.O(t,20,m,96),o,o,B.B,!1),1),p.bef()],s),B.j,o,B.d,B.e,0,B.i),B.a1,o,o,new A.u(B.y,o,w,v,o,o,B.k),o,i,o,o,o,o,o,j),B.h,B.y,0,o,o,o,o,o,B.R)},
bKD(d){var w,v,u,t,s=null,r=this.a.r
r=A.aX(!1,B.H,!0,s,A.aA(!1,s,!0,D.dO_,B.b1,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.b1,s,s,B.R)
w=x.p
v=A.Z(A.x(A.a([A.d(d.c,s,1,B.x,s,s,D.dVy,B.I,s,s),B.aD,A.d(d.b,s,1,B.x,s,s,B.dD,B.I,s,s)],w),B.j,s,B.d,B.e,0,B.i),1)
u=this.r
t=u?B.df:B.c7
return A.r(s,A.M(A.a([r,v,A.aX(!1,B.H,!0,s,A.aA(!1,s,!0,new A.ac(44,44,A.al(t,u?D.Lq:B.f,s,s,s,22),s),B.b1,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbKB(),s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.b1,s,s,B.R)],w),B.j,s,B.d,B.e,0,s,s),B.h,s,s,K.Kb,s,s,s,s,B.fr,s,s,s)},
beM(d){var w=$.cE()
return A.dm(w,new C.ch5(w,"resumo:"+d.a,d),null,null)},
bMU(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dwP,D.dwQ,D.dwR,D.dwT,D.dwU,D.dwS],l=A.p(999),k=A.ah(B.d2,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.aj:B.J
p=new A.ap(999,999)
o=new A.ap(999,999)
r=r?B.f:B.a2
j.push(new A.fZ(A.aA(!1,new A.aB(o,o,o,o),!0,new A.B(B.us,A.d(t.b,n,1,n,n,n,new A.t(!0,r,n,n,n,n,13,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.chm(u,this),n,n,n,n,n,n,n),B.R,!1,0,q,n,n,n,n,!0,B.h,B.H,new A.aB(p,p,p,p),n))}return A.dz(A.r(n,A.M(j,B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.y,n,k,l,n,n,B.k),n,n,n,n,B.fc,n,n,n),n,B.G,n,n,n,n,!1,B.E)},
bKG(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.axC("Cornell")
w=u.as.a
if(w==null)return u.aFn("Cornell")
return u.bSN(w)
case 2:if(u.x&&u.as.b==null)return u.axC("Feynman")
v=u.as.b
if(v==null)return u.aFn("Feynman")
return u.bSO(v)
case 0:return u.bSM(d)
case 3:return u.bSU(d)
case 4:return u.bSL(d)
case 5:return u.bSP(d)}},
axC(d){var w=null
return new A.B(Az.un,A.x(A.a([Ai.Kv,B.a6,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Ah.mL,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),w)},
aFn(d){var w,v,u,t=this,s=null,r=A.p(16),q=A.ah(D.aSB,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.e7b,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.avL,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.avL,B.I,s,s))
o.push(B.a6)
n=t.z!=null?s:new C.chk(t,d)
w=A.bP(D.Lq,s,s,s,s,s,s,s,Bj.jM,s,new A.bg(A.p(999),B.A),s,s,s)
v=t.z!=null
u=v?B.lG:Ar.a3A
o.push(G.d_(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.c4,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a6,A.fr(B.cP,s,new C.chl(t),s)],p))
return A.r(s,A.x(o,B.j,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(s,s,q,r,s,s,B.k),s,s,s,s,B.cb,s,s,s)},
bSM(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.as,i=A.G(new A.R(A.a([new A.aG("resumo","Resumo",d.f),new A.aG("exemplos","Exemplos",l),new A.aG("termos","Termos",k)],x.aR),new C.chr(),j),j.i("J.E"))
if(i.length===0)return D.deH
w=B.c.aO(i,new C.chs(n))?n.e:B.c.gN(i).a
j=B.c.h9(i,new C.cht(w)).c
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
l.push(A.aA(!1,m,!0,A.r(m,A.d(r.b,m,m,m,m,m,new A.t(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.u(m,m,new A.br(B.A,B.A,new A.as(o,2,B.D,-1),B.A),m,m,m,B.k),m,m,m,m,B.lm,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.chu(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.M(l,B.j,m,B.d,B.e,0,m,m),D.xX,B.K],v))}u.push(new C.aEy(j,n.f,m))
return A.x(u,B.n,m,B.d,B.e,0,B.i)},
bSN(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ab(h,B.T,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.AD,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
p=B.aj.j(0.12)
o=new A.ap(999,999)
n=j.f
u.push(A.r(i,A.d(q,i,i,i,i,i,new A.t(!0,W.e4,i,i,i,i,13*n,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.u(p,i,i,new A.aB(o,o,o,o),i,i,B.k),i,i,i,i,B.fL,i,i,i))}w=A.a([new A.B(B.ce,w,i),A.cs(B.az,u,B.aM,i,8,8),B.bp,new A.B(B.ce,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.AD,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r)B.c.v(w,A.a([new C.ajb(u[r],j.f,i),B.M],v))
m=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.a([new A.B(B.ce,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.AD,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.t(!0,B.f,i,i,i,i,s,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.t(!0,B.n2,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.K],v))}k=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.p(16)
u=A.ah(B.d2,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.pv(A.M(A.a([A.Z(new A.B(B.ac,m,i),36),D.feQ,A.Z(new A.B(B.ac,k,i),64)],v),B.av,i,B.d,B.e,0,i,i),i))
else B.c.v(t,A.a([new A.B(B.ac,m,i),D.xX,new A.B(B.ac,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.xX,new A.B(B.ac,A.x(A.a([new A.B(B.ce,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.AD,i,i,i),i),A.d(h,i,i,i,i,i,A.af(i,i,B.ey,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.i),i)],v))
return A.r(i,A.x(t,B.j,i,B.d,B.e,0,B.i),B.a1,i,i,new A.u(i,i,u,w,i,i,B.k),i,i,i,i,i,i,i,i)},
bSO(d){var w,v,u=null,t=new C.chv(),s=new C.chx(this),r=new C.chw(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.p(16)
v=A.ah(B.d2,1)
r.push(A.r(u,A.x(A.a([new A.B(B.ce,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.AD,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,v,w,u,u,B.k),u,u,u,u,B.ac,u,u,1/0))}return A.x(r,B.j,u,B.d,B.e,0,B.i)},
adx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.ch2(),j=A.a([],x.bJ),i=new C.ch3(j),h=new A.e2(A.a([d.f,d.r,d.w],x.m),x.y).a3(0,"\n\n"),g=A.T("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a6(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.q(h[t])
if(s.length===0||B.b.O(s,"|"))continue
r=A.T("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).br(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.T("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).br(s)
q=p==null
o=q?null:p.b[2]
n=k.$1(o==null?s:o)
if(n.length===0)continue
if(j.length===0)i.$1(!v||w.length===0?u:w)
m=B.c.gal(j).b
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
g.push(new A.X(l,o))}}if(g.length!==0)return A.c3(g,0,A.cx(14,"count",x.S),x.aY).bo(0)
return A.a([new A.X(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
Ok(d,e){var w=null,v=A.p(16),u=A.ah(B.d2,1),t=this.f
return A.r(w,A.x(A.a([A.d(d,w,w,w,w,w,A.af(w,w,V.qn,w,w,w,w,w,w,w,w,15*t,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.M,e],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.y,w,u,v,w,w,B.k),w,w,w,B.ce,B.ac,w,w,1/0)},
akl(d){var w=null
return A.d(d,w,w,w,w,w,A.af(w,w,B.ey,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bSU(d){var w,v,u,t,s,r,q=this,p=null,o=q.adx(d),n=q.Ok("1 \xb7 Explore",q.akl("Passe os olhos pelos pontos do tema: "+new A.aa(o,new C.chy(),A.a0(o).i("aa<1,c>")).a3(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.I)(o),++v){u=o[v]
t=q.f
l.push(new A.B(Bl.kp,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.t(!0,B.ey,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Ok("2 \xb7 Pergunte",A.x(l,B.n,p,B.d,B.e,0,B.i))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.I)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.t(!0,B.f,p,p,p,p,s,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.t(!0,B.ey,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a6],m))}return A.x(A.a([n,l,q.Ok("3 \xb7 Leia",A.x(w,B.n,p,B.d,B.e,0,B.i)),q.Ok("4 \xb7 Recite",q.akl("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Ok("5 \xb7 Revise",q.akl("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.j,p,B.d,B.e,0,B.i)},
bSL(d){var w,v,u,t=null,s=this.adx(d),r=new C.chp(this),q=A.p(16),p=A.ah(B.d2,1),o=x.p,n=A.a([new N.k3(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.T)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.I)(s),++v){u=s[v]
n.push(new N.k3(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.r(t,N.ZH(D.dRf,n,D.cZf,Y.uH,Y.rZ),B.a1,t,t,new A.u(B.y,t,p,q,t,t,B.k),t,t,t,t,t,t,t,t)},
bSP(d){var w,v,u,t,s,r,q=null,p=this.adx(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ap(16,16)
u=new A.as(B.aj,1.4,B.D,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.t(!0,V.qn,q,q,q,q,15*s,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.r(q,A.x(A.a([r,B.M,A.d(t.b,q,q,q,q,q,new A.t(!0,B.ey,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.y,q,new A.br(u,u,u,u),new A.aB(v,v,v,v),q,q,B.k),q,q,q,q,B.ac,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dfV)
B.c.v(n,v)}return A.x(n,B.j,q,B.d,B.e,0,B.i)},
bef(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ab(i,B.T,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.awI("A",13,new C.ch_(k),v)
s=w?40:52
r=A.d(""+B.l.ac(k.f*100)+"%",j,j,j,j,j,AV.lL,B.I,j,j)
q=k.awI("A",18,new C.ch0(k),v)
p=k.ga3a()?B.aj:B.y
o=w?10:12
o=A.bP(p,j,j,j,j,B.f,j,Au.nR,new A.O(o,0,o,0),j,new A.bg(A.p(999),B.A),j,j,B.To)
p=A.al(k.ga3a()?AY.em:B.d4,j,j,j,j,17)
p=G.d_(p,D.fbl,A.d(k.ga3a()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbbs(),o)
o=A.jr(v,v)
n=k.w
m=n?Ba.dq:B5.lq
l=x.p
return A.r(j,A.M(A.a([t,new A.ac(s,j,r,j),q,B.O,new A.bU(1,B.al,new A.bV(B.aB,j,j,A.de(B.aB,A.M(A.a([p,A.b5(j,o,j,j,A.al(m,n?AZ.kh:B.f,j,j,j,20),j,j,k.gbKF(),B.W,j,j,"Copiar",j),A.b5(j,A.jr(v,v),j,j,D.bt3,j,j,new C.ch1(k),B.W,j,j,"Enviar",j)],l),B.j,j,B.d,B.F,0,j,j),B.h,B.aN),j),j)],l),B.j,j,B.d,B.e,0,j,j),B.h,j,j,D.aKf,j,j,j,j,new A.O(i,10,u,14),j,j,j)},
awI(d,e,f,g){var w=null
return A.aX(!1,B.H,!0,A.p(8),A.aA(!1,A.p(8),!0,new A.ac(g,40,A.aR(A.d(d,w,w,w,w,w,A.af(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.y,0,w,w,w,w,w,B.R)}}
C.ajb.prototype={
K(){return new C.aOv()}}
C.aOv.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.y.j(0.5),s=A.p(12),r=A.ah(B.d2,1),q=A.p(12),p=A.Z(A.d(u.a,v,v,v,v,v,A.af(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.q,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aA(!1,q,!0,new A.B(B.bc,A.M(A.a([p,B.O,A.al(w.d?B2.qW:Bf.lo,B.a2,v,v,v,16)],o),B.n,v,B.d,B.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.csF(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(AJ.a_z,new A.bV(B.a8,v,v,A.d(u.b,v,v,v,v,v,A.af(v,v,B.a2,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.r(v,A.xe(B.aT,A.x(o,B.j,v,B.d,B.e,0,B.i),B.v,B.aC,Aa.e5,v),B.h,v,v,new A.u(t,v,r,s,v,v,B.k),v,v,v,v,v,v,v,v)}}
C.aEy.prototype={
CP(d,e){var w,v,u,t,s,r,q,p=A.a([],x.c0),o=new C.bRB(p)
for(w=A.T("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).iu(0,d),w=new A.o4(w.a,w.b,w.c),v=x.a0,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.O(q,"**")||B.b.O(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.pq(B.f,B.q))
else if(B.b.O(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.bYs(Ab.fH,"monospace"))
else if(B.b.O(q,"["))o.$2(B.b.Z(q,1,B.b.cl(q,"]")),e.Tu(Ab.fH,B.kW))
else o.$2(B.b.Z(q,1,q.length-1),e.bYt(B.b6,B.bx))
u=r+s[0].length}o.$2(B.b.aA(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.af(b6,b6,B.ey,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.T("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a6(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.a4,s=x.T,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.q(p)
if(o.length===0){c2.push(B.M)
continue}n=A.T("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).br(o)
if(n!=null){c2.push(new A.B(B.oN,new A.px(new C.bRD(A.lt(n.b[2]),n),b6),b6))
continue}if(B.b.O(o,"|")&&B.b.cK(o,"|")){m=A.a([],t)
while(r<q){l=B.b.q(c4[r])
if(!B.b.O(l,"|")||!B.b.cK(l,"|"))break
k=A.G(new A.aa(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.bRE(),v),u)
if(!B.c.cG(k,new C.bRF()))m.push(k);++r}--r
if(m.length!==0){j=B.c.cf(m,0,new C.bRG())
q=Bb.bK9(B.d2)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.aj.j(0.16):B.J
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.CP(a0,g?c0.pq(B.f,B.q):c0)
e.push(new A.b2(D.aI9,new A.B(B.hn,A.eG(new A.bm(b6,a0,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new N.k3(new A.u(f,b6,b6,b6,b6,b6,B.k),e))}c2.push(new A.B(B.m6,new A.JI(B.E,!1,b6,b6,b6,N.ZH(q,i,b6,Ax.WK,Y.rZ),B.G,b6,b6),b6))}continue}i=A.T("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.dei)
continue}if(B.b.O(o,"#")){a1=A.T("^#{1,6}",!0,!1,!1,!1).br(o).b[0].length
q=A.T("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.q(A.a6(o,q,""))
if(c2.length!==0)if(J.A(B.c.gal(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.CP(a2,new A.t(!0,B.f,b6,b6,b6,b6,q*b9,B.q,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.O(0,i,0,7),A.eG(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.T(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.T("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.T("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).br(o)
a4=B.m.U(p.length-B.b.aWg(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(By.um,A.r(b6,b6,B.h,b6,b6,D.aIq,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pq(B.aj,B.q),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.T(b8,!0,!1,!1,!1)
q=A.h3(o,q,"",0)}q=b5.CP(q,c0)
c2.push(new A.B(new A.O(8+a4*2,0,0,5),new A.aU(B.E,B.d,B.e,B.n,b6,B.i,b6,0,A.a([new A.ac(i,b6,g,b6),new A.aO(1,B.P,A.eG(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),b6),b6))}else if(B.b.O(o,">")){i=A.T("^>\\s?",!0,!1,!1,!1)
a5=B.b.q(A.h3(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.O(B.b.q(c4[a6]),">")))break
i=B.b.q(c4[a6])
g=A.T("^>\\s?",!0,!1,!1,!1)
a7=B.b.q(A.h3(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.T("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).br(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.q(B.b.aA(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.ai:B.aj
b1=B.c.aO(c2,new C.bRH())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.ayL
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ap(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.al(D.bpd,b0,b6,b6,b6,20),Aj.jW],c1))
e=b5.CP(a5,c0)
f.push(new A.aO(1,B.P,A.eG(new A.bm(b6,e,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.r(b6,new A.aU(B.E,B.d,B.e,B.n,b6,B.i,b6,0,f,b6),B.h,b6,b6,new A.u(i,b6,new A.br(B.A,B.A,B.A,new A.as(b0,4,B.D,-1)),new A.aB(g,g,g,g),b6,b6,B.k),b6,b6,q,Am.kr,B.hL,b6,b6,1/0))}else{b2=A.T("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).br(o)
if(b2!=null&&!B.b.O(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.q(i)
q=q[2]
q.toString
i=new A.ap(10,10)
b4=new A.as(B.d2,1,B.D,-1)
c2.push(A.r(b6,new A.px(new C.bRI(b5,b3,c0,B.b.q(q)),b6),B.h,b6,b6,new A.u(B.f.j(0.035),b6,new A.br(b4,b4,b4,b4),new A.aB(i,i,i,i),b6,b6,B.k),b6,b6,b6,B.bS,Bp.Di,b6,b6,1/0))}else{q=b5.CP(o,c0)
c2.push(new A.B(B.bS,A.eG(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b2(AN.q4,B_.dRw(A.x(c2,B.n,b6,B.d,B.e,0,B.i)),b6)}}
C.BQ.prototype={
K(){return new C.amV(D.ctu,D.abE,Al.Fs,B.bk,B.bk,D.Fw,B.r,new A.ci(B.aS,$.aD()))}}
C.amV.prototype={
gajh(){var w=this.dx
return w==null?this.dx=A.i9(0,!0,null,null):w},
gafE(){var w=this.dy
return w==null?this.dy=A.kf(!0,null,!0,!0,null,null,!1):w},
ga0c(){var w=this.fr
return w==null?this.fr="todos":w},
gyI(){var w=this.fx
return w==null?this.fx=Bd.QE:w},
gaHw(){var w,v,u,t,s=A.a([],x.t)
for(w=J.aj(this.w);w.t();){v=w.gC(w)
u=J.P(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.q(J.a3(t))
if((t==null?"":t).length===0)u=C.nw(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.q(J.a3(u))
u=C.nw(u==null?"":u)===C.nw(this.a.d)}if(u)s.push(v)}return s},
gaLD(){return J.kG(this.d,0,new C.dpq())},
gbQs(){return J.kG(this.f,0,new C.dpr())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gaxe()
v.cx=w
v.cy.sd0(0,w)}v.Bw()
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
return A.b(A.bl(),$async$Ci)
case 7:r=f
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){u=B.bk
w=1
break}p=J.fn(x.j.a(B.S.bx(0,q,null)),x.f)
p=A.eZ(p,new C.dp_(),p.$ti.i("J.E"),x.P)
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
for(;;)switch(w){case 0:n=Ak.dFq().bZ(new C.doF())
m=t.Ci("resumos:favoritos")
l=t.Ci("resumos:recentes")
k=A_.GI("resumos").bZ(new C.doG())
w=3
return A.b(n,$async$v_)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.doH(t,j))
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
break}t.l(new C.doI(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Sf(),$async$v_)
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
return A.b(A_.GI("resumos"),$async$CG)
case 5:q=e
w=6
return A.b(M.qZ("resumo_"+C.nw(t.a.d)),$async$CG)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dp9(t,s,r,q,p))
case 1:return A.j(u,v)}})
return A.k($async$CG,v)},
ayZ(d){var w=J.dl(this.gyI()),v=x.c,u=v.i("eL<J.E,c>")
return A.ck(new A.eL(new A.R(new A.e2(w.ed(w,new C.doN()).dJ(0,new C.doO(),x.d),v),d,v.i("R<J.E>")),new C.doP(),u),u.i("J.E")).a},
bpc(d){var w=J.dl(this.gyI()),v=x.c,u=v.i("eL<J.E,c>")
return A.ck(new A.eL(new A.R(new A.e2(w.ed(w,new C.doV()).dJ(0,new C.doW(),x.d),v),d,v.i("R<J.E>")),new C.doX(),u),u.i("J.E")).a},
aAZ(d,e){return this.bpc(new C.doU(E.dr(d),E.dr(e)))},
ayX(d){return this.ayZ(new C.doL(E.dr(d)))},
ayY(d,e){return this.ayZ(new C.doM(E.dr(d),E.dr(e)))},
I3(d,e,f){return this.bzT(d,e,f,f.i("L<0>?"))},
bzT(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$I3=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$I3)
case 7:r=i
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dw(x.j.a(B.S.bx(0,q,null)),x.P)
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
return A.b(A.bl(),$async$CO)
case 6:s=g
w=7
return A.b(s.aQ("String",d,B.S.bi(e,null)),$async$CO)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a1(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$CO,v)},
gaxe(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.R(v,new C.doz(),x.bR).a3(0," ")},
bKs(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.dr(d.a+" "+w+" "+v+" "+d.gaq())
v=A.T("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.dr(w==null?"":w)
w=r.a.ay
s=E.dr(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.dr(w==null?"":w))}return w},
Sf(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Sf=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.Hp(t.gaxe()),$async$Sf)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a0(s).i("R<1>")
q=A.G(new A.R(s,t.gbKr(),r),r.i("J.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.Bg(B.c.gN(q)),$async$Sf)
case 6:w=1
break
case 5:t.l(new C.dpp(t))
case 1:return A.j(u,v)}})
return A.k($async$Sf,v)},
Bw(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Bw=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.I3("resumos_areas_cache_v1",C.edE(),x.U),$async$Bw)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.doB(r,n))
t=5
r.a.toString
w=8
return A.b(C.aZr(),$async$Bw)
case 8:q=e
if(r.c==null){w=1
break}if(J.bF(q)){p=A.aS("Base de resumos vazia.")
throw A.y(p)}r.l(new C.doC(r,q))
p=J.bB(q,new C.doD(),x.P)
p=A.G(p,p.$ti.i("at.E"))
w=9
return A.b(r.CO("resumos_areas_cache_v1",p),$async$Bw)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.doE(r))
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
C.ebb(d,null)
r.cy.cc(0,B.bL)
r.l(new C.do5(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.I3(p,E.edF(),x.bg),$async$p6)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.aZ3(r.f,d)
if(o!=null||n!=null)r.l(new C.do6(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.aqn(d),$async$p6)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bF(q)){p=A.aS("Temas vazios.")
throw A.y(p)}r.l(new C.do7(r,q))
m=J.bB(q,new C.do8(),x.P)
m=A.G(m,m.$ti.i("at.E"))
w=9
return A.b(r.CO(p,m),$async$p6)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.do9(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$p6,v)},
bpi(){this.cy.cc(0,B.bL)
this.l(new C.doY(this))},
bKC(d){var w,v=this
v.l(new C.dov(v,d))
w=v.db
if(w!=null)w.T(0)
if(v.z!=null)return
if(B.b.q(d).length===0){v.l(new C.dow(v))
return}v.l(new C.dox(v))
v.db=A.cB(B.kn,new C.doy(v,d))},
Hp(d){return this.boL(d)},
boL(a5){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Hp=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.eJE(r.f,a5)
a1=E.dr(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.aj(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.dr(g)
if(A.ds(f,a1,0)&&!B.c.aO(a0,new C.doR(h)))a3.push(new C.yh(g,null,null,""))}a3=A.G(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.doS(r,q))
t=4
w=7
return A.b(C.dF0(a5),$async$Hp)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bF(p)){w=1
break}o=A.au(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.I)(a3),++e){n=a3[e]
h=E.dr(n.a)
g=n.b
g=E.dr(g==null?"":g)
f=n.c
J.be(o,h+"|"+g+"|"+E.dr(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.aj(p);o.t();){k=o.gC(o)
a2=E.dr(k.b)
a3=E.dr(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.dr(i==null?"":i)
if(J.be(m,j))J.be(l,new C.yh(k.b,k.c,k.d,k.a))}r.l(new C.doT(r,q,l))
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
IV(d,e){return this.ba6(d,e)},
ba6(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$IV=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dk(B.J,null,new C.dou(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$IV)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.rz(s,!1),$async$IV)
case 4:case 1:return A.j(u,v)}})
return A.k($async$IV,v)},
GY(d){return this.bjG(d)},
bjG(a7){var w=0,v=A.l(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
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
return A.b(C.dFt(a4,i,h,j),$async$GY)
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
o=A.a1(a5)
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
return A.b(C.dFV(a7.b,a7.a,a4,a7.c),$async$GY)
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
l=A.a1(a6)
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
rz(d,e){return this.b9V(d,e)},
Yr(d){return this.rz(d,!0)},
b9V(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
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
A.lV(null,null,!1,null,new C.doq(d),m,null,!0,x.H)
w=8
return A.b(q.GY(d),$async$rz)
case 8:o=g
m=q.c
if(m!=null&&p){A.ad(m,!0).bX()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.q(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.lV(null,null,!0,null,new C.dor(d),m,null,!0,x.cB),$async$rz)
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
return A.b(q.Ym(o,e),$async$rz)
case 15:w=16
return A.b(q.CG(),$async$rz)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.ad(m,!0).bX()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rz,v)},
Bf(d){return this.b9T(d)},
b9T(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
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
return A.b(t.Yr(new E.hx(r,q,p,s,null,null,null,null,null,null)),$async$Bf)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Bf,v)},
Bg(d){return this.b9U(d)},
b9U(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.Yr(new E.hx(d.d,d.a,t,s,null,null,null,null,null,null)),$async$Bg)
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
Ym(d,e){return this.b9r(d,e)},
b9r(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$Ym=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ab(s,B.T,x.w).w
t=u.c
t.toString
w=2
return A.b(Bi.GO(B.C.j(0.8),!0,"Fechar resumo",t,new C.doo(u,s.a.a>=1024,d,e),new C.dop(),B.kn,x.H),$async$Ym)
case 2:return A.j(null,v)}})
return A.k($async$Ym,v)},
A(d){var w=null,v=this.z
return A.r(w,v==null?this.bP3(d):this.bPf(d,v),B.h,B.L,w,w,w,w,w,w,w,w,w,w)},
bPR(){switch(this.a.d){case"cornell":var w=D.dCf
break
case"feynman":w=D.dCI
break
case"sq3r":w=D.dD9
break
case"comparativas":w=D.dBr
break
case"fluxograma":w=D.dCR
break
default:w=D.dAu
break}return w},
bFu(d){var w=this,v=C.k9(w.a.d),u=w.bPR(),t=w.gafE(),s=AK.a3d(null,w.gb8Y(),new C.dp5(w),new C.dp6(w))
s=A.G(A.c3(s,0,A.cx(3,"count",x.S),A.a0(s).c),x.c3)
s.push(new A.d0([B.d4,"Conclu\xeddos",new C.dp7(w),!1]))
s.push(new A.d0([B.fg,"Estat\xedsticas",w.gb9_(),!1]))
return AL.IQ(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaIt(),new C.dp8(w,d),u.a,u.b)},
acx(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aG("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.CC(w.d)+").",B.d4)
break
case"recentes":w=new A.aG("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.CC(w.d)+").",B.dY)
break
default:w=new A.aG("Favoritos","Resumos guardados neste m\xe9todo ("+C.CC(w.d)+").",B.cW)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.ad(w,!1).ai(A.nj(new C.doc(v,this,d),x.H))},
b90(){var w=this.c
w.toString
A.ad(w,!1).ai(A.nj(new C.dom(this),x.H))},
ahU(d,e,f){var w=null,v=A.p(16)
return A.Z(A.r(w,A.x(A.a([A.al(d,B7.bC,w,w,w,21),B.ah,A.d(E.vf(e),w,w,w,w,w,B.wr,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.e5H,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.y,w,w,v,w,w,B.k),w,w,w,w,Bt.MO,w,w,w),1)},
b8Z(){var w,v=this
v.fy=A4.Qk("resumo_"+C.nw(v.a.d))
w=v.c
w.toString
A.ad(w,!1).ai(A.nj(new C.doi(v),x.H))},
bqr(d,e,f,g,h,i){var w=null,v=A.ab(d,B.T,x.w).w,u=A.aR(A.r(w,w,B.h,w,w,new A.u(B.f.j(0.22),w,w,A.p(999),w,w,B.k),w,6,w,w,w,w,w,48),w,w,w),t=A.r(w,w,B.h,w,w,new A.u(e,w,w,A.p(999),w,w,B.k),w,22,D.fbD,w,w,w,w,4),s=A.al(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.is,w,w,w)],r)
B.c.v(q,A.a([B.aD,A.d(h,w,w,w,w,w,B.by,w,w,w)],r))
return A.ch(!0,A.r(w,A.dz(A.x(A.a([u,B.K,A.M(A.a([t,B.ae,s,Aj.jW,A.Z(A.x(q,B.n,w,B.d,B.e,0,B.i),1),A.b5(w,w,w,w,B9.Ev,w,w,new C.doZ(d),w,w,w,"Fechar",w)],r),B.j,w,B.d,B.e,0,w,w),B.X,f],r),B.av,w,B.d,B.e,0,B.i),w,B.G,w,w,w,w,!1,B.B),B.h,w,new A.ay(0,1/0,0,v.a.b*0.88),D.aJB,w,w,w,B.fM,Bq.Ds,w,w,w),B.W,!1)},
ajb(d,e){var w=null,v=x.p,u=A.a([D.bqS,B.X,A.d(d,w,w,w,w,w,B.eP,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.K,A.fr(B.cP,w,e,A.hu(w,w,w,w,w,w,w,w,w,Ab.fH,w,w,w,w,w,D.aGT,w,w,w,w))],v))
return new A.B(K.MJ,A.x(u,B.j,w,B.d,B.e,0,B.i),w)},
RL(d){return this.ajb(d,null)},
bkF(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eQ(n.gaHw()),k=l==null,j=k?"Direito Constitucional":E.is(J.w(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.P(l)
w=E.is(k.h(l,"subtema")).length===0?E.is(k.h(l,"tema")):E.is(k.h(l,"subtema"))}k=A.p(16)
v=A.p(16)
u=A.a([C.k9(n.a.d).a.j(0.2),C.k9(n.a.d).a.j(0.05)],x.Y)
t=A.p(16)
s=A.dE(B6.tw,new A.ac(76,88,new C.FX(j,m),m),B.a1,m)
r=n.a.d
q=x.p
r=A.M(A.a([A.al(B.kz,C.k9(r).b,m,m,m,12),AW.iR,A.Z(A.de(B.a8,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.af(m,m,C.k9(r).b,m,m,m,m,m,m,m,m,10,m,m,B.Y,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),B.h,B.aN),1)],q),B.j,m,B.d,B.e,0,m,m)
p=A.d(w,m,1,B.x,m,m,Q.avs,m,m,m)
o=n.a.d
return A.aX(!1,B.H,!0,k,A.aA(!1,v,!0,A.vR(A.M(A.a([s,Bg.zU,A.Z(A.x(A.a([r,B.cB,p,B.cB,A.M(A.a([A.r(m,m,B.h,m,m,new A.u(C.k9(o).b,m,m,m,m,m,B.ad),m,6,m,m,m,m,m,6),B.aL,A.Z(A.d(j,m,1,B.x,m,m,A.af(m,m,C.k9(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.j,m,B.d,B.e,0,m,m)],q),B.n,m,B.am,B.e,0,B.i),1),new A.B(Q.a_a,A.al(B.kw,C.k9(n.a.d).b,m,m,m,28),m)],q),B.j,m,B.d,B.e,0,m,m),m,new A.u(m,m,m,t,m,new A.aY(B.a8,B.aB,B.Q,u,m,m),B.k),88,m,m),m,!0,m,m,m,m,D.f8O,m,m,m,m,m,m,new C.doQ(n,l,j),m,m,m,m,m,m,m),B.h,B.J,0,m,m,m,m,m,B.R)},
bP3(d){var w,v,u,t,s,r=this,q=null,p=A.ab(d,B.T,x.w).w.a.a>=1024?32:16,o=B.b.q(r.cx).length===0,n=r.gajh(),m=r.bFu(d),l=x.p,k=A.a([],l)
if(o)B.c.v(k,A.a([r.bkF(),B.d_],l))
if(!o)k.push(r.bKv())
else if(r.Q&&J.bF(r.d))k.push(A3.uz)
else if(r.ch)k.push(r.ajb("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbhs()))
else if(J.bF(r.d))k.push(r.RL("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=r.bMi()
v=r.a
u=v.Q
t=C.k9(v.d)
s=v.z
v=v.y==null?q:new C.dpi(r)
u=A.a([w,B.bp,new A.HV(v,s,t.a,u,B.Pn,q)],l)
if(C.nw(r.a.d)==="conceituais")B.c.v(u,A.a([B.bp,r.bMk()],l))
if(r.a.d==="cornell")B.c.v(u,A.a([B.bp,D.dJ6],l))
if(r.a.d==="feynman")B.c.v(u,A.a([B.bp,D.dJl],l))
if(r.a.d==="fluxograma")B.c.v(u,A.a([B.bp,D.dJm],l))
if(r.a.d==="sq3r")B.c.v(u,A.a([B.bp,D.dJn],l))
if(r.a.d==="comparativas")B.c.v(u,A.a([B.bp,D.dJ5],l))
B.c.v(o,u)
B.c.v(k,o)}o=A.bn(!0,q,A.a([m,new A.B(new A.O(p,14,p,48),A.aR(new A.b2(A8.oh,A.x(k,B.av,q,B.d,B.e,0,B.i),q),q,q,q),q)],l),n,q,B.W,q,q,B.B,!1)
n=r.gajh()
return new A.aN(B.V,q,B.a_,B.v,A.a([o,C.dZi("resumos",C.k9(r.a.d).a,new C.dpj(r),n)],l),q)},
bMk(){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.edD(w)!=null){v=C.edD(w)
v.toString
m.push(v)}u=new A.R(m,new C.dpg(this),x.bI).gD(0)
v=m.length
t=v===0?0:u/v
s=this.a.d
r=C.k9(s)
q=B.l.ac(t*100)
p=x.p
q=A.a([new H.p_("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aK,r.a,n),B.z,new Af.yb(""+u+" de "+v+" conclu\xeddos",t,C.k9(s).a,q,n,n,n,D.f7P,D.fea),B.z],p)
for(v=m.length,o=0;o<m.length;m.length===v||(0,A.I)(m),++o)B.c.v(q,A.a([new A.e5(new C.dph(this,m[o]),n),B.X],p))
return A.x(q,B.n,D.faD,B.d,B.e,0,B.i)},
bMi(){var w,v,u=this,t=null,s=u.c
s.toString
A.ab(s,B.T,x.w).toString
s=u.a.d
w=C.k9(s)
v=C.k9(s)
s=C.k9(s).a.tF()>0.45?B.L:B.f
return A.x(A.a([new A.wy("\xc1reas do Direito",A.cp(B.IM,D.fel,u.gbC5(),A.bP(v.a,t,t,t,t,s,t,B.mI,B.dF,t,new A.bg(A.p(999),B.A),t,B.eG,B.pG)),w.a,t),B.z,new A.ac(t,164,Bm.fU(!0,180,t,new C.dpd(u),J.aq(u.d),D.f43,t,B.eg,t,B.E,new C.dpe(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.i)},
bC6(){var w=null,v=this.c
v.toString
A.dk(B.J,w,new C.dp4(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
bgQ(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ab(n,B.T,x.w).w
w=d.a
C.aYS(w)
v=E.dr(w)
v=A.a6(v," ","-")
u=A.p(18)
n=n.a.a>=1024?176:148
t=A.p(18)
s=A.d(w,o,2,B.x,o,o,D.e1g,o,o,o)
r=d.b
q=E.vf(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.aX(!1,B.H,!0,o,A.aA(!1,u,!0,A.r(o,new A.aN(B.V,o,B.c0,B.v,A.a([new C.FX(w,o),D.b_N,new A.B(B.bd,A.x(A.a([B.bF,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.dYp,o,o,o)],p),B.n,o,B.d,B.e,0,B.i),o)],p),o),B.a1,o,o,new A.u(o,o,o,t,K.a83,o,B.k),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.doA(this,d),o,o,o,o,o,o,o),B.h,B.J,0,o,o,o,o,o,B.R)},
bAE(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dl(k.gyI()),w=w.gS(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.zu(t)!=null)f.push(A.a5(["id",C.zu(t).a,"area",C.zu(t).b,"tema",C.zu(t).c,"subtema",C.zu(t).d],v,u))}}r=new A.aa(f,new C.dp0(),x.M).dc(0)
if(h)q=f
else if(i){f=A.G(f,x.P)
if(C.nw(k.a.d)==="conceituais")for(w=J.aj(k.r);w.t();){v=w.gC(w)
u=J.w(v,"id")
u=u==null?j:B.b.q(J.a3(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaHw()
q=f}p=C.nw(k.a.d)==="conceituais"?k.y:B.r
o=E.dr(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.I)(q),++m){l=q[m]
w=J.P(l)
v=w.h(l,"area")
v=v==null?j:B.b.q(J.a3(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.q(J.a3(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.q(J.a3(w))
if(w==null)w=""
w=E.dr(v+" "+u+" "+w)
if(A.ds(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gbz(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.RL(g))}else{w=n.length
if(w===0)f.push(k.RL("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.I)(n),++m)B.c.v(f,A.a([k.bi0(n[m],e,h,i),S.fj],g))}if(i&&p.gbz(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(An.m7,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.by,j,j,j),j))}return A.x(f,B.av,j,B.d,B.e,0,B.i)},
bi0(d,e,f,g){var w,v,u=null,t=J.P(d),s=E.is(t.h(d,"area")),r=E.is(t.h(d,"subtema")).length===0?E.is(t.h(d,"tema")):E.is(t.h(d,"subtema"))
t=E.is(t.h(d,"tema"))
w=C.k9(this.a.d)
if(f)v=B.d4
else v=g?B.c7:B.dY
return H.oy(u,u,f,w.a,!0,u,v,u,new C.doJ(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.M(A.a([A.dE(A.p(8),new A.ac(34,44,new C.FX(s,u),u),B.a1,u),B.O,D.AK,P.p6],x.p),B.j,u,B.d,B.F,0,u,u))},
bKv(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return A3.uz
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.ayR,q,q,q,q,Aq.U8,q,q,q),B.z],w))
v.push(r.RL("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.x(v,B.av,q,B.d,B.e,0,B.i)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.ayR,q,q,q,q,Aq.U8,q,q,q),B.X],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,R.f3,q,q,q))
v.push(B.X)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([new A.e5(new C.dpc(r,u[s]),q),S.fj],w))
return A.x(v,B.av,q,B.d,B.e,0,B.i)},
bhI(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.ayX(p),n=d.b,m=n===0?0:B.l.U(o/n,0,1),l=E.dr(p)
l=A.a6(l," ","-")
w=B.b.aN(B.m.n(e+1),2,"0")
v=E.vf(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.l.ac(m*100)+"%"
t=C.k9(this.a.d)
s=C.aYS(p)
r=A.M(A.a([A.dE(A.p(8),new A.ac(34,44,new C.FX(p,q),q),B.a1,q),B.O,D.AK,P.p6],x.p),B.j,q,B.d,B.F,0,q,q)
return H.oy(q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bPf(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ab(d,B.T,x.w).w.a.a>=1024?32:16,n=C.ed_(B.b.q(q.cx)),m=J.bO(q.e,new C.dpl(q,n,e)),l=A.G(m,m.$ti.i("J.E")),k=J.kG(q.e,0,new C.dpm()),j=q.ayX(e),i=k===0?0:B.l.U(j/k,0,1)
m=C.CC(q.a.d)
w=J.aq(q.e)
v=J.aq(q.e)===1?"tema":"temas"
u=E.vf(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.M(A.a([new A.dL(q.gbph(),"Voltar",p),B.U,A.Z(new H.p_(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.aYS(e).b,C.k9(q.a.d).a,p),1)],s),B.j,p,B.d,B.e,0,p,p)
u=E.vf(k)
v=B.l.ac(i*100)
w=q.a.d
w=A.r(p,A.aR(new A.b2(A8.oh,A.x(A.a([t,B.a6,new Af.yb(""+j+" de "+u+" conclu\xeddos neste m\xe9todo",i,C.k9(w).a,v,p,p,p,D.f4C,D.f6k),B.z,Ac.vv(D.f54,p,q.cy,C.k9(w).a,"Buscar tema ou t\xf3pico",q.gafE(),q.gaIt(),p),B.z,new AA.HZ(q.ga0c(),C.k9(q.a.d).a,new C.dpn(q),AE.FT,"resumos-temas-filtro",p)],s),B.av,p,B.d,B.e,0,B.i),p),p,p,p),B.h,B.L,p,p,p,p,p,p,new A.O(o,12,o,12),p,p,p)
v=A.a([],s)
if(q.Q&&J.bF(q.e))v.push(A3.uz)
else if(q.ch)v.push(q.ajb("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dpo(q,e)))
else if(l.length===0){if(n.length!==0)m="Nenhum tema com esse nome."
else if(q.ga0c()==="concluidos")m="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else m=q.ga0c()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
v.push(q.RL(m))}else for(r=0;r<l.length;++r)B.c.v(v,A.a([q.bi2(l[r],e,r),S.fj],s))
return A.x(A.a([w,A.Z(A.bn(!0,p,A.a([A.aR(new A.b2(A8.oh,A.x(v,B.av,p,B.d,B.e,0,B.i),p),p,p,p)],s),p,p,new A.O(o,16,o,48),p,p,B.B,!1),1)],s),B.j,p,B.d,B.e,0,B.i)},
bi2(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.ayY(e,l),j=n.aAZ(e,l),i=d.c,h=i===0?0:B.l.U(k/i,0,1),g=E.dr(l)
g=A.a6(g," ","-")
w=B.b.aN(B.m.n(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.k9(n.a.d)
r=C.aYS(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a3u,B.O],p))
o.push(A.dE(A.p(8),new A.ac(34,44,new C.FX(e,m),m),B.a1,m))
o.push(B.O)
o.push(D.AK)
o.push(P.p6)
return H.oy(m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.doK(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.M(o,B.j,m,B.d,B.F,0,m,m))}}
C.yh.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.Hc.prototype={
gaq(){return this.b}}
C.aCb.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.bj,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DC,G.d_(D.p4,D.f7R,D.pO,new C.bCy(d),A.bP(B.bj,o,o,o,o,B.f,o,B.mI,B.dF,o,new A.bg(A.p(999),B.A),o,o,B.pG))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.a4V[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.aA(!1,o,!0,A.r(o,new A.aU(B.E,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A6.fB,o,o,o),B.h,o,o,new A.u(B.bj,o,o,new A.aB(p,p,p,p),o,o,B.k),o,o,o,o,A1.h4,o,o,o),B.U,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B.nX,o,o,o),B.aD,A.d("5 perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",o,o,o,o,o,U.bh,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),A2.yH],n),o),B.h,o,o,new A.u(o,o,new A.br(q,q,q,q),new A.aB(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("cornell-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCz(d,u),o,o,o,o,o,o,o),B.R,!1,0,B.y,o,o,o,o,!0,B.a1,B.H,new A.aB(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.f9M,B.d,B.e,0,B.i)}}
C.Oa.prototype={
K(){return new C.aL5(A.au(x.S))}}
C.aL5.prototype={
A(d){var w,v,u=this,t=null,s=u.a.c,r=A.ab(d,B.T,x.w).w,q=L.dZ(d)?64:t,p=L.dZ(d)?A.fc(t,new C.caj(d)):t,o=""+s.a,n="Art. "+o+"\xba",m=A.d("Cornell, C\xf3digo Penal "+n,t,t,t,t,t,B.dc,t,t,t),l=u.d,k=l?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",j=x.O,i=x.p
m=A.eX(A.a([A.b5(t,t,t,t,A.al(l?B.r5:B.v2,t,t,t,t,t),t,D.f7D,new C.cak(u),t,t,t,k,t),new A.B(X.iF,G.d_(D.p4,new A.z("cornell-cp-exportar-pdf-"+o,j),D.pO,new C.cal(d,s),A.bP(B.y,t,t,t,t,B.hH,t,B.mI,B.dF,t,new A.bg(A.p(999),B.A),t,t,A0.mN)),t)],i),B.j4,t,t,t,B.f,t,p,q,t,m,t)
q=A.p(18)
n=A.r(t,A.x(A.a([A.d("C\xd3DIGO PENAL, "+n.toUpperCase(),t,t,t,t,t,D.e0b,t,t,t),B.ah,A.d(s.b,t,t,t,t,t,Q.It,t,t,t),B.aa,D.elW],i),B.n,t,B.d,B.e,0,B.i),B.h,B.bj,t,t,t,t,t,t,B.ak,t,t,1/0)
p=A.a([u.ajc(B.a0,I.kb,B.hH,A.a([A.d(s.c,t,t,t,t,t,D.TG,t,t,t)],i),"Texto da lei"),B.bJ],i)
if(r.a.a>=768)p.push(new A.pv(A.M(A.a([A.Z(u.aGN(s),36),D.feR,A.Z(u.avw(s),64)],i),B.av,t,B.d,B.e,0,t,t),t))
else B.c.v(p,A.a([u.aGN(s),D.b10,u.avw(s)],i))
p.push(B.bJ)
r=A.a([],i)
for(l=s.f,w=0;w<3;++w){v=l[w]
r.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,t,B.i,t,0,A.a([A.r(t,t,B.h,t,t,new A.u(B.dL,t,t,t,t,t,B.ad),t,7,t,F.no,t,t,t,7),B.ae,new A.aO(1,B.P,A.d(v,t,t,t,t,t,D.pH,t,t,t),t)],i),t),t))}p.push(u.ajc(B.eh,D.KK,B.dL,r,"Pegadinhas de prova"))
p.push(B.a6)
p.push(u.ajc(B.hl,F.xo,B.bb,A.a([A.d(s.r,t,t,t,t,t,D.pH,t,t,t),B.X,A.d("Frase para guardar: "+s.w,t,t,t,t,t,D.dYL,t,t,t)],i),"S\xedntese Cornell"))
return A.by(m,B.L,A.dz(A.aR(new A.b2(B.j3,A.r(t,A.x(A.a([n,new A.B(B.ak,A.x(p,B.n,t,B.d,B.e,0,B.i),t)],i),B.n,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(B.y,t,t,q,D.Qa,t,B.k),t,t,new A.z("cornell-cp-folha-"+o,j),t,t,t,t,t),t),t,t,t),t,B.G,t,B.ac,t,t,!1,B.B),t,t,t)},
aGN(d){var w,v,u,t=null,s=x.p,r=A.a([D.ehD,B.X],s)
for(w=d.d,v=0;v<5;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.e6F,t,t,t),B.z],s))}return A.x(r,B.n,t,B.d,B.e,0,B.i)},
avw(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.p,m=A.a([D.edo,B.X],n)
for(w=d.e,v=w.length,u=p.e,t=0;t<v;++t){s=p.d
r=s?new C.cah(p,t):o
s=s&&!u.k(0,t)?0.12:1
q=w[t]
m.push(A.cK(o,new A.mC(s,new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,o,B.i,o,0,A.a([A.r(o,o,B.h,o,o,new A.u(B.bj,o,o,o,o,o,B.ad),o,7,o,F.no,o,o,o,7),B.ae,new A.aO(1,B.P,A.d(q,o,o,o,o,o,D.pH,o,o,o),o)],n),o),o),o),B.G,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,!1,B.aJ))}if(p.d)m.push(D.dft)
return A.x(m,B.n,o,B.d,B.e,0,B.i)},
ajc(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.Hd.prototype={
gaq(){return this.b}}
C.aCc.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.ai,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DC,G.d_(D.p4,D.f40,D.pO,new C.bCB(d),A.bP(B.ai,o,o,o,o,B.L,o,B.mI,B.dF,o,new A.bg(A.p(999),B.A),o,o,B.pG))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.aek[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.aA(!1,o,!0,A.r(o,new A.aU(B.E,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,D.e2n,o,o,o),B.h,o,o,new A.u(B.ai,o,o,new A.aB(p,p,p,p),o,o,B.k),o,o,o,o,A1.h4,o,o,o),B.U,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B.nX,o,o,o),B.aD,A.d("Explique simples, analogia, lacunas e ensine de volta",o,o,o,o,o,U.bh,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),A2.yH],n),o),B.h,o,o,new A.u(o,o,new A.br(q,q,q,q),new A.aB(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("feynman-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCC(d,u),o,o,o,o,o,o,o),B.R,!1,0,B.y,o,o,o,o,!0,B.a1,B.H,new A.aB(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.fbd,B.d,B.e,0,B.i)}}
C.Ob.prototype={
K(){return new C.aL8(A.au(x.S))}}
C.aL8.prototype={
A(d){var w,v,u,t,s=this,r=null,q=s.a.c,p=L.dZ(d)?64:r,o=L.dZ(d)?A.fc(r,new C.caU(d)):r,n=""+q.a,m="Art. "+n+"\xba",l=A.d("Feynman, C\xf3digo Penal "+m,r,r,r,r,r,B.dc,r,r,r),k=s.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=x.O,h=x.p
l=A.eX(A.a([A.b5(r,r,r,r,A.al(k?B.r5:B.v2,r,r,r,r,r),r,D.feb,new C.caV(s),r,r,r,j,r),new A.B(X.iF,G.d_(D.p4,new A.z("feynman-cp-exportar-pdf-"+n,i),D.pO,new C.caW(d,q),A.bP(B.y,r,r,r,r,B.bb,r,B.mI,B.dF,r,new A.bg(A.p(999),B.A),r,r,A0.mN)),r)],h),B.hl,r,r,r,B.f,r,o,p,r,l,r)
p=A.p(18)
m=A.r(r,A.x(A.a([A.d("C\xd3DIGO PENAL, "+m.toUpperCase(),r,r,r,r,r,D.e3w,r,r,r),B.ah,A.d(q.b,r,r,r,r,r,D.dWd,r,r,r),B.aa,D.e90],h),B.n,r,B.d,B.e,0,B.i),B.h,B.ai,r,r,r,r,r,r,B.ak,r,r,1/0)
o=A.a([s.a3c(B.hl,F.xo,B.bb,A.a([A.d(q.c,r,r,r,r,r,D.TG,r,r,r)],h),"Texto da lei"),B.bJ,s.ajd(0,"1. Explique simples",q.d),s.ajd(1,"2. Analogia do dia a dia",q.e),s.ajd(2,"3. Exemplo resolvido",q.f),s.bGb(3,"4. Lacunas, onde trava",q.r)],h)
if(s.d)o.push(D.dfr)
k=A.a([],h)
for(j=q.w,w=0;w<4;w=v){v=w+1
k.push(new A.B(B.bS,A.d(""+v+". "+j[w],r,r,r,r,r,D.dVU,r,r,r),r))}o.push(s.a3c(B.a0,I.kb,V.Ch,k,"5. Ensine de volta, sem olhar"))
o.push(B.a6)
k=A.a([],h)
for(j=q.x,u=0;u<3;++u){t=j[u]
k.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,r,B.i,r,0,A.a([A.r(r,r,B.h,r,r,new A.u(B.dL,r,r,r,r,r,B.ad),r,7,r,F.no,r,r,r,7),B.ae,new A.aO(1,B.P,A.d(t,r,r,r,r,r,D.pH,r,r,r),r)],h),r),r))}o.push(s.a3c(B.eh,D.KK,B.dL,k,"Pegadinhas de prova"))
o.push(B.a6)
o.push(s.a3c(B.hl,F.xo,B.bb,A.a([A.d(q.y,r,r,r,r,r,D.e6j,r,r,r)],h),"Frase para guardar"))
return A.by(l,B.L,A.dz(A.aR(new A.b2(B.j3,A.r(r,A.x(A.a([m,new A.B(B.ak,A.x(o,B.n,r,B.d,B.e,0,B.i),r)],h),B.n,r,B.d,B.e,0,B.i),B.a1,r,r,new A.u(B.y,r,r,p,D.Qa,r,B.k),r,r,new A.z("feynman-cp-folha-"+n,i),r,r,r,r,r),r),r,r,r),r,B.G,r,B.ac,r,r,!1,B.B),r,r,r)},
ajd(d,e,f){var w=null,v=this.d,u=v?new C.caS(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.awO,w,w,w)
return new A.B(B.ko,A.cK(w,A.x(A.a([t,B.M,A.d(f,w,w,w,w,w,A.af(w,w,B.a4.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.G,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,!1,B.aJ),w)},
bGb(d,e,f){var w,v,u,t,s=null,r=this.d,q=r?new C.caQ(this,d):s,p=A.d(e.toUpperCase(),s,s,s,s,s,D.awO,s,s,s)
r=r&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=0;u<4;++u){t=f[u]
v.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,s,B.i,s,0,A.a([A.r(s,s,B.h,s,s,new A.u(B.ai,s,s,s,s,s,B.ad),s,7,s,F.no,s,s,s,7),B.ae,new A.aO(1,B.P,A.d(t,s,s,s,s,s,D.pH,s,s,s),s)],w),s),s))}return new A.B(B.ko,A.cK(s,A.x(A.a([p,B.M,A.fC(A.x(v,B.j,s,B.d,B.e,0,B.i),s,r)],w),B.n,s,B.d,B.e,0,B.i),B.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,q,s,s,s,s,s,s,s,s,s,s,!1,B.aJ),s)},
a3c(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.qK.prototype={}
C.vo.prototype={
gaq(){return this.b}}
C.aCd.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.dM,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DC,G.d_(D.p4,D.f81,D.pO,new C.bCE(d),A.bP(B.dM,o,o,o,o,B.f,o,B.mI,B.dF,o,new A.bg(A.p(999),B.A),o,o,B.pG))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.OY[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.aA(!1,o,!0,A.r(o,new A.aU(B.E,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A6.fB,o,o,o),B.h,o,o,new A.u(B.dM,o,o,new A.aB(p,p,p,p),o,o,B.k),o,o,o,o,A1.h4,o,o,o),B.U,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B3.ef,o,o,o),B.aD,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",o,o,o,o,o,Ae.avG,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.buO],n),o),B.h,o,o,new A.u(o,o,new A.br(q,q,q,q),new A.aB(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("fluxograma-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCF(d,u),o,o,o,o,o,o,o),B.R,!1,0,B.y,o,o,o,o,!0,B.a1,B.H,new A.aB(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.f83,B.d,B.e,0,B.i)}}
C.I3.prototype={
K(){return new C.ahe(A.a([],x.bx))}}
C.ahe.prototype={
gajg(){var w=this.r
return w==null?this.r=A.i9(0,!0,null,null):w},
p(){var w=this.r
if(w!=null)w.p()
this.a5()},
a2l(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a2l=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.lV(null,null,!0,null,new C.cb2(),r,null,!0,x.V),$async$a2l)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.gajg().eK(0,B.aC,B.dv)
w=1
break}A.ad(r,!1).c8y(A.bk(new C.cb3(s),null,x.H))
case 1:return A.j(u,v)}})
return A.k($async$a2l,v)},
aIv(d){var w=this
w.l(new C.cb5(w,d,w.a.c.e[w.d]))},
bKI(){return this.l(new C.cb4(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a.c,j=L.dZ(a0)?64:l,i=L.dZ(a0)?A.fc(l,new C.cb6(a0)):l,h=""+k.a,g="Art. "+h+"\xba",f=A.d("Fluxograma, C\xf3digo Penal "+g,l,l,l,l,l,F.U4,l,l,l),e=x.O,d=x.p
f=A.eX(A.a([new A.B(X.iF,G.d_(D.p4,new A.z("fluxograma-cp-exportar-pdf-"+h,e),D.pO,new C.cb7(a0,k),A.bP(B.f,l,l,l,l,D.Z9,l,B.mI,B.dF,l,new A.bg(A.p(999),B.A),l,l,A0.mN)),l)],d),D.Z9,l,l,l,B.f,l,i,j,l,f,l)
j=m.gajg()
i=A.p(18)
w=A.ah(B.a0,1)
g=A.r(l,A.x(A.a([A.d("C\xd3DIGO PENAL, "+g.toUpperCase(),l,l,l,l,l,D.e_x,l,l,l),B.ah,A.d(k.b,l,l,l,l,l,Q.It,l,l,l),B.aa,D.e7K],d),B.n,l,B.d,B.e,0,B.i),B.h,B.dM,l,l,l,l,l,l,B.ak,l,l,1/0)
v=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),l,l,l,l,l,D.avZ,l,l,l),B.X],d)
for(u=m.f,t=k.e,s=0;s<u.length;++s){r=A.a([],d)
if(s>0)r.push(D.BP)
q=t[s]
p=u[s]?"SIM, "+q.b:"N\xc3O, "+q.c
r.push(m.bgj(q.a+"\nResposta: "+p,!0))
B.c.v(v,r)}r=m.e
if(r==null){r=A.a([],d)
if(u.length!==0)r.push(D.BP)
r.push(m.axm(t[m.d].a,!0))
r.push(B.a6)
u=A.bP(B.dM,l,l,l,l,B.f,l,D.atw,l,l,l,l,l,B.dc)
u=A.Z(A.cp(A.d("SIM, "+t[m.d].b,l,l,l,l,l,l,l,l,l),D.f8x,new C.cb8(m),u),1)
q=A.bP(B.cV,l,l,l,l,B.f,l,D.atw,l,l,l,l,l,B.dc)
r.push(A.M(A.a([u,B.U,A.Z(A.cp(A.d("N\xc3O, "+t[m.d].c,l,l,l,l,l,l,l,l,l),D.f9o,new C.cb9(m),q),1)],d),B.j,l,B.d,B.e,0,l,l))
B.c.v(v,r)}else{u=A.p(16)
B.c.v(v,A.a([D.BP,A.r(l,A.d(r,l,l,l,l,l,D.e1u,l,l,l),B.h,l,l,new A.u(B.XS,l,l,u,l,l,B.k),l,l,D.f71,l,B.ac,l,l,1/0),B.a6,A.fi(D.bs2,D.f7Y,D.enL,m.gbKH(),A.hu(l,l,l,l,l,l,l,l,l,D.n1,l,B.jy,l,l,l,l,l,l,l,l))],d))}v.push(B.bp)
v.push(A.d("Mapa completo do fluxo".toUpperCase(),l,l,l,l,l,D.avZ,l,l,l))
v.push(B.X)
for(u=t.length,s=0;s<u;++s){t=A.a([],d)
if(s>0)t.push(D.BP)
t.push(new C.cba(m,k,s).$0())
B.c.v(v,t)}v.push(B.aI)
v.push(m.aje(D.Y8,D.Zl,D.n1,A.a([A.d(k.f,l,l,l,l,l,D.awk,l,l,l)],d),"Exemplo percorrendo o fluxo"))
v.push(B.a6)
u=A.a([],d)
for(t=k.r,o=0;o<3;++o){n=t[o]
u.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,l,B.i,l,0,A.a([A.r(l,l,B.h,l,l,new A.u(B.dL,l,l,l,l,l,B.ad),l,7,l,F.no,l,l,l,7),B.ae,new A.aO(1,B.P,A.d(n,l,l,l,l,l,D.awk,l,l,l),l)],d),l),l))}v.push(m.aje(B.eh,D.aWy,B.m2,u,"Pegadinhas de prova"))
v.push(B.a6)
v.push(m.aje(D.Y8,D.Zl,D.n1,A.a([A.d(k.w,l,l,l,l,l,D.e4z,l,l,l)],d),"Frase para guardar"))
return A.by(f,B.L,new A.aN(B.V,l,B.a_,B.v,A.a([A.dz(A.aR(new A.b2(B.j3,A.r(l,A.x(A.a([g,new A.B(B.ak,A.x(v,B.n,l,B.d,B.e,0,B.i),l)],d),B.n,l,B.d,B.e,0,B.i),B.a1,l,l,new A.u(I.kb,l,w,i,l,l,B.k),l,l,new A.z("fluxograma-cp-folha-"+h,e),l,l,l,l,l),l),l,l,l),j,B.G,l,B.ac,l,l,!1,B.B),C.dZi("fluxograma-cp",B.dM,m.gbGT(),m.gajg())],d),l),l,l,l)},
axn(d,e,f){var w,v,u,t=null
if(e)w=D.aUU
else w=f?D.aRI:B.y
v=A.p(16)
u=f?B.ai:B.dM
u=A.ah(u,f||e?2:1)
return A.r(t,A.d(d,t,t,t,t,t,D.e74,t,t,t),B.h,t,t,new A.u(w,t,u,v,t,t,B.k),t,t,t,t,B.bd,t,t,1/0)},
bgj(d,e){return this.axn(d,e,!1)},
axm(d,e){return this.axn(d,!1,e)},
aIu(d,e,f,g){var w=null,v=g.j(0.08),u=A.p(14),t=A.ah(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.af(w,w,g.u(0,B.dM)?D.n1:B.m2,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.r(w,A.x(A.a([s,B.ah,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.dW0,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,B.bc,w,w,w)},
aje(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.Hf.prototype={
gaq(){return this.b}}
C.jL.prototype={}
C.Hb.prototype={
gaq(){return this.b}}
C.aCf.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.Pj[w]
u=v.a
t.push(new A.aG(u,"Art. "+u+"\xba",v.b))}return C.e7m("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fG,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bCI(d),new C.bCJ(d),"sq3r-cp-artigo",t)}}
C.aCa.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.Ps[w]
u=v.a
t.push(new A.aG(u,"Art. "+u+"\xba",v.b))}return C.e7m("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",B.oE,"Tabela lado a lado para n\xe3o confundir",new C.bCv(d),new C.bCw(d),"comparativas-cp-artigo",t)}}
C.aS4.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.M(A.a([A.r(j,j,B.h,j,j,new A.u(h,j,j,A.p(2),j,j,B.k),j,18,j,j,j,j,j,3),B.O,D.DC,G.d_(D.p4,new A.z(k.w,i),D.pO,k.r,A.bP(h,j,j,j,j,B.f,j,B.mI,B.dF,j,new A.bg(A.p(999),B.A),j,j,B.pG))],g),B.j,j,B.d,B.e,0,j,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ap(16,16)
n=new A.ap(16,16)
m=new A.as(B.a0,1,B.D,-1)
l=new A.ap(999,999)
B.c.v(f,A.a([new A.fZ(A.aA(!1,j,!0,A.r(j,new A.aU(B.E,B.d,B.e,B.j,j,B.i,j,0,A.a([A.r(j,A.d(q.b,j,j,j,j,j,A6.fB,j,j,j),B.h,j,j,new A.u(h,j,j,new A.aB(l,l,l,l),j,j,B.k),j,j,j,j,A1.h4,j,j,j),B.U,new A.aO(1,B.P,A.x(A.a([A.d(q.c,j,j,j,j,j,B.nX,j,j,j),B.aD,A.d(t,j,j,j,j,j,U.bh,j,j,j)],g),B.n,j,B.d,B.e,0,B.i),j),A2.yH],g),j),B.h,j,j,new A.u(j,j,new A.br(m,m,m,m),new A.aB(n,n,n,n),j,j,B.k),j,j,j,j,B.bd,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.czT(r,k),j,j,j,j,j,j,j),B.R,!1,0,B.y,j,j,j,j,!0,B.a1,B.H,new A.aB(o,o,o,o),j),B.X],g))}return A.x(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.i)}}
C.Wt.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t="Art. "+u+"\xba"
return C.e6s("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fG,D.aV6,B.oF,A.a([w.aif(1,"Explorar",A.a([v.d],x.s)),w.aig(2,"Perguntar",v.e,!0),w.aif(3,"Ler",v.f),w.aig(4,"Recitar sem olhar",v.r,!0),w.aif(5,"Revisar",v.w),C.e88(v.x),B.a6,C.e87(v.y,B.oF,I.kb,B.a0)],x.p),new C.bfa(w,d),t,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, C\xf3digo Penal "+t)},
aig(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,u,B.i,u,0,A.a([A.r(u,u,B.h,u,u,new A.u(B.fG,u,u,u,u,u,B.ad),u,7,u,F.no,u,u,u,7),B.ae,new A.aO(1,B.P,A.d(v,u,u,u,u,u,D.pH,u,u,u),u)],t),u),u))}return new A.B(B.fK,C.aY8(B.a0,I.kb,B.oF,s,""+d+". "+e),u)},
aif(d,e,f){return this.aig(d,e,f,!1)}}
C.Ws.prototype={
A(d){var w=null,v=this.c,u=""+v.a,t="Art. "+u+"\xba",s=x.p
return C.e6s("comparativas-cp-exportar-pdf-"+u,"comparativas-cp-folha-"+u,B.oE,B.xm,B.os,A.a([this.bKJ(),B.a6,C.aY8(B.a0,I.kb,B.os,A.a([A.d(v.r,w,w,w,w,w,D.pH,w,w,w)],s),"Conclus\xe3o da compara\xe7\xe3o"),B.a6,C.e88(v.w),B.a6,C.e87(v.x,B.os,I.kb,B.a0)],s),new C.bf5(this,d),t,"Tabela comparativa, lado a lado para n\xe3o confundir",v.c,v.b,"Comparativas, C\xf3digo Penal "+t)},
bKJ(){var w,v,u,t=null,s=new C.bf4(),r=this.c,q=A.ah(B.a0,1),p=A.p(14),o=x.p,n=A.a([A.M(A.a([A.Z(s.$4$cabecalho$corTexto$fundo(r.d,!0,B.f,B.oE),1),A.Z(s.$4$cabecalho$corTexto$fundo(r.e,!0,B.f,B.xm),1)],o),B.n,t,B.d,B.e,0,t,t)],o)
for(w=r.f,v=0;v<5;++v){u=w[v]
B.c.v(n,A.a([s.$3$cabecalho$fundo(u.a.toUpperCase(),!0,I.kb),new A.aU(B.E,B.d,B.e,B.n,t,B.i,t,0,A.a([new A.aO(1,B.P,s.$1(u.b),t),new A.aO(1,B.P,s.$2$fundo(u.c,F.xo),t)],o),t)],o))}return A.r(t,A.x(n,B.j,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(t,t,q,p,t,t,B.k),t,t,new A.z("comparativas-cp-tabela-"+r.a,x.O),t,t,t,t,t)}}
C.aL3.prototype={
A(d){var w=this,v=null,u=L.dZ(d)?64:v,t=L.dZ(d)?A.fc(v,new C.c9W(d)):v,s=A.d(w.r,v,v,v,v,v,F.U4,v,v,v),r=x.O,q=w.f,p=x.p
s=A.eX(A.a([new A.B(X.iF,G.d_(D.p4,new A.z(w.w,r),D.pO,w.x,A.bP(B.y,v,v,v,v,q,v,B.mI,B.dF,v,new A.bg(A.p(999),B.A),v,v,A0.mN)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.p(18)
t=A.r(v,A.x(A.a([A.d("C\xd3DIGO PENAL, "+w.y.toUpperCase(),v,v,v,v,v,B.TC,v,v,v),B.ah,A.d(w.z,v,v,v,v,v,Q.It,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.Aw,v,v,v)],p),B.n,v,B.d,B.e,0,B.i),B.h,w.d,v,v,v,v,v,v,B.ak,v,v,1/0)
q=A.a([C.aY8(B.a0,I.kb,q,A.a([A.d(w.as,v,v,v,v,v,D.TG,v,v,v)],p),"Texto da lei"),B.a6],p)
B.c.v(q,w.at)
return A.by(s,B.L,A.dz(A.aR(new A.b2(B.j3,A.r(v,A.x(A.a([t,new A.B(B.ak,A.x(q,B.n,v,B.d,B.e,0,B.i),v)],p),B.n,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(B.y,v,v,u,D.Qa,v,B.k),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.G,v,B.ac,v,v,!1,B.B),v,v,v)},
gaq(){return this.z}}
C.ahk.prototype={
Dk(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eH6(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,f,g,h,i,t?j:0]))}},
kx(d,e,f,g,h,i,j){return this.Dk(0,e,f,g,h,i,j,88)}}
C.asz.prototype={
A(d){var w=A.ab(d,B.bv,x.w).w,v=this.d.tF()>0.45?B.u8:B.f
return A.dm(this.c,new C.b4m(this,w.r.b+10+0,new C.b4l(),v),null,null)}}
var z=a.updateTypes(["C(hx)","a9<~>()","~()","C(aV<c,fs>)","Tr(D)","I3(D)","o(l7,l7)","C(fs)","C(yh)","hx?(aV<c,fs>)","c(hx)","ox(D)","L<lw>(@)","L<J1>(Q?,c,c)","m(L<J1>)","l7(aV<c,o>)","~(kQ)","V<c,@>(l7)","V<c,@>(kT)","SA(D)","a9<L<hx>>()","V<c,@>(hx)","a0B(D)","a0C(D)","~(c)","l7(V<c,@>)","o(o,l7)","C(kT)","o(o,kT)","o(o,oY)","C(Bu)","a9<lw?>()","Oa(D)","Ob(D)","o(o,lw)","hU(D,~(~()))","C(vo)","Wt(D)","Ws(D)","C(l7)"])
C.cJ3.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cJ4.prototype={
$1(d){var w=this.a
return w.l(new C.cJ2(w,d))},
$S:3}
C.cJ2.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cJ5.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cJ1())},
$S:0}
C.cJ1.prototype={
$0(){},
$S:0}
C.bXR.prototype={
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
t=A.eO(n,n,n,new C.aLk(t,n),B.b_)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.bf(q,A.al(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aR(new A.B(new A.O(0,0,0,q),A.al(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.co(new A.u(n,n,n,n,n,new A.aY(B.aO,B.b2,B.Q,r,B.G1,n),B.k),B.aG,new A.aN(B.V,n,B.c0,B.v,A.a([t,s,q,A.bf(6,A.d(u.c,n,1,B.x,n,n,A.af(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.Y,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.f4q)},
$S:1597}
C.c2h.prototype={
$0(){return A.ad(this.a,!1).aH(!1)},
$S:0}
C.c2i.prototype={
$0(){return A.ad(this.a,!1).aH(!0)},
$S:0}
C.cdw.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cdx.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cdy.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cdA.prototype={
$1(d){var w=A.eQ(J.bO(this.a.d,new C.cdz(d)))
if(w!=null)A.ad(this.b,!1).aH(w)},
$S:z+16}
C.cdz.prototype={
$1(d){return C.Cw(d)===this.a.b},
$S:z+0}
C.b84.prototype={
$1(d){return d.length!==0},
$S:1}
C.bdC.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.J)
if(x.j.b(d))for(w=J.aj(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,e)
r=s==null?null:B.b.q(J.a3(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.q(J.a3(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.J1(r,q))}}return p},
$S:z+13}
C.dDm.prototype={
$1(d){return new C.l7(d.a,d.b)},
$S:z+15}
C.dDn.prototype={
$2(d,e){return B.b.ab(d.a,e.a)},
$S:z+6}
C.dFm.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+39}
C.dFn.prototype={
$2(d,e){return B.b.ab(d.a,e.a)},
$S:z+6}
C.dF1.prototype={
$1(d){return d.a.length!==0},
$S:z+0}
C.ch7.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.B3)w=J.je(v.c,new C.ch6(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.ch6.prototype={
$1(d){return E.is(J.w(d,"id"))===this.a.a.c.a},
$S:14}
C.ch8.prototype={
$1(d){var w=J.P(d),v=this.a
return E.is(w.h(d,"id"))===v.a.c.a&&C.nw(E.is(w.h(d,"metodo")))===C.nw(v.d.b)},
$S:14}
C.cgW.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cgX.prototype={
$1(d){return E.is(J.w(d,"id"))===this.a.a.c.a},
$S:14}
C.cgV.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.chn.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cho.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.ch9.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.cha.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.chb.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.chf.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.chg.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.tg?C.dPm(w.c):v.as.a
v.as=new C.Xr(t,u===D.th?C.dPZ(w.c):v.as.b)
v.y=!1},
$S:0}
C.chh.prototype={
$0(){var w=this.b
w=w instanceof C.I7?w.a:y.X
return this.a.Q=w},
$S:0}
C.chi.prototype={
$0(){return this.a.z=null},
$S:0}
C.chd.prototype={
$0(){return this.a.w=!0},
$S:0}
C.che.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.chc(w))},
$S:12}
C.chc.prototype={
$0(){return this.a.w=!1},
$S:0}
C.ch5.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gf0()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.bP(B.aj,s,s,s,s,B.f,s,AB.wd,s,s,new A.bg(A.p(14),B.A),s,s,s)
t=A.al(u?B.nt:B.dO,s,s,s,s,s)
return new A.ac(1/0,s,G.d_(t,D.f65,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.ch4(v,r,w,this.c),q),s)},
$S:1598}
C.ch4.prototype={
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
return A.b(t.b.kk(A.a([Bv.op(null,null,null,B.aj,Bw.f1,null,null,!1,null,null,Bk.eB,t.c,!0,null,null,null,s.b+" \xb7 "+s.c,B.ep,s.gaq(),B.eF,null,A.lt(s.x))],x.I)),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:2}
C.chm.prototype={
$0(){return this.b.a4f(this.a.a)},
$S:0}
C.chk.prototype={
$0(){var w=this.b==="Cornell"?D.tg:D.th
return this.a.C6(w)},
$S:0}
C.chl.prototype={
$0(){var w=this.a
w.l(new C.chj(w))
w.v1()},
$S:0}
C.chj.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.chr.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:311}
C.chs.prototype={
$1(d){return d.a===this.a.e},
$S:311}
C.cht.prototype={
$1(d){return d.a===this.a},
$S:311}
C.chu.prototype={
$0(){var w=this.b
return w.l(new C.chq(this.a,w))},
$S:0}
C.chq.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.chv.prototype={
$3(d,e,f){var w=null,v=A.p(16),u=A.ah(B.d2,1),t=A.ah(B.aj,1),s=x.p
return A.r(w,A.x(A.a([A.M(A.a([A.r(w,A.aR(A.d(""+d,w,w,w,w,w,Ae.awj,w,w,w),w,w,w),B.h,w,w,new A.u(w,w,t,w,w,w,B.ad),w,28,w,w,w,w,w,28),B.O,A.d(e,w,w,w,w,w,D.dVw,w,w,w)],s),B.j,w,B.d,B.e,0,w,w),B.z,f],s),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(w,w,u,v,w,w,B.k),w,w,w,B.ce,B.ac,w,w,w)},
$S:1600}
C.chx.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.af(w,w,B.ey,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:120}
C.chw.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(12,12)
r=new A.as(B.d2,1,B.D,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.t(!0,W.e4,o,o,o,o,q,B.q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.r(o,A.x(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.t(!0,B.a2,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,new A.br(r,r,r,r),new A.aB(s,s,s,s),o,o,B.k),o,o,o,o,B.bc,o,o,1/0),B.z],n))}return A.x(m,B.j,o,B.d,B.e,0,B.i)},
$S:z+14}
C.ch2.prototype={
$1(d){var w,v=A.T("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a6(d,v,"")
w=A.T("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a6(v,w,"$1")
w=A.T("[*_`>]",!0,!1,!1,!1)
return B.b.q(A.a6(v,w,""))},
$S:7}
C.ch3.prototype={
$1(d){return this.a.push(new A.X(B.b.q(d),new A.es("")))},
$S:3}
C.chy.prototype={
$1(d){return d.a},
$S:1601}
C.chp.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?V.qn:B.ey
return new A.B(B.bc,A.d(d,w,w,w,w,w,A.af(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:309}
C.ch_.prototype={
$0(){var w=this.a
w.l(new C.cgZ(w))},
$S:0}
C.cgZ.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f-0.1,0.9,1.6)},
$S:0}
C.ch0.prototype={
$0(){var w=this.a
w.l(new C.cgY(w))},
$S:0}
C.cgY.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f+0.1,0.9,1.6)},
$S:0}
C.ch1.prototype={
$0(){var w=$.rp(),v=this.a,u=v.aLh()
return w.hq(0,T.t8(null,null,v.a.c.gaq(),u))},
$S:0}
C.csF.prototype={
$0(){var w=this.a
return w.l(new C.csE(w))},
$S:0}
C.csE.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.bRB.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bz(w,w,w,w,w,w,w,w,w,e,d))},
$S:1602}
C.bRD.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ab(d,B.T,x.w).w.a.a-40
return A.dE(A.p(16),A.hF(this.a,B.w,B.m.U(B.l.ac(v*A.ab(d,B.f4,x.w).w.b),320,1600),new C.bRC(),B.aV,!1,w,w,w,w,this.b.b[1],B.cj,v),B.a1,w)},
$S:1603}
C.bRC.prototype={
$3(d,e,f){return B.b5},
$S:58}
C.bRE.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.bRF.prototype={
$1(d){var w=A.T("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.bRG.prototype={
$2(d,e){var w=J.P(e)
return w.gD(e)>d?w.gD(e):d},
$S:533}
C.bRH.prototype={
$1(d){return J.A(d.a,D.ayL)},
$S:480}
C.bRI.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pq(B.aj,B.q),v,v,v)
if(e.b>=600)return A.M(A.a([new A.ac(170,v,t,v),B.U,A.Z(A.eG(A.bz(w.a.CP(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v,v)
return A.x(A.a([t,B.cB,A.eG(A.bz(w.a.CP(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.i)},
$S:121}
C.dpq.prototype={
$2(d,e){return d+e.b},
$S:z+26}
C.dpr.prototype={
$2(d,e){return d+e.c.length},
$S:z+34}
C.dp_.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.doF.prototype={
$1(d){return Al.Fs},
$S:z+12}
C.doG.prototype={
$1(d){return B.r},
$S:1604}
C.doH.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bF(u.d)){u.a.toString
w=J.cf(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.aj(t);t.t();){v=t.gC(t)
w.push(new C.l7(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.doI.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.dp9.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.doN.prototype={
$1(d){return d.b.b},
$S:z+3}
C.doO.prototype={
$1(d){return C.zu(d.a)},
$S:z+9}
C.doP.prototype={
$1(d){var w=d.a
return w.length===0?C.Cw(d):w},
$S:z+10}
C.doV.prototype={
$1(d){return d.b.c},
$S:z+3}
C.doW.prototype={
$1(d){return C.zu(d.a)},
$S:z+9}
C.doX.prototype={
$1(d){var w=d.a
return w.length===0?C.Cw(d):w},
$S:z+10}
C.doU.prototype={
$1(d){return E.dr(d.b)===this.a&&E.dr(d.c)===this.b},
$S:z+0}
C.doL.prototype={
$1(d){return E.dr(d.b)===this.a},
$S:z+0}
C.doM.prototype={
$1(d){return E.dr(d.b)===this.a&&E.dr(d.c)===this.b},
$S:z+0}
C.doz.prototype={
$1(d){return d!=null&&B.b.q(d).length!==0},
$S:154}
C.dpp.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.doB.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.doC.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.doD.prototype={
$1(d){return d.aE()},
$S:z+17}
C.doE.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bF(w.d)
J.cf(w.d)},
$S:0}
C.do5.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.abE
w.cx=""
w.fr="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.do6.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
r.push(new E.kT(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.do7.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.do8.prototype={
$1(d){return d.aE()},
$S:z+18}
C.do9.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bF(w.e)
J.cf(w.e)},
$S:0}
C.doY.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fr="todos"
w.x=D.Fw
w.Q=w.ch=!1},
$S:0}
C.dov.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dow.prototype={
$0(){var w=this.a
w.x=D.Fw
w.as=!1},
$S:0}
C.dox.prototype={
$0(){return this.a.as=!0},
$S:0}
C.doy.prototype={
$0(){this.a.Hp(this.b)},
$S:0}
C.doR.prototype={
$1(d){return d.b==null&&d.c==null&&E.dr(d.a)===E.dr(this.a.a)},
$S:z+8}
C.doS.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.doT.prototype={
$0(){var w=A.G(this.b,x.g),v=w
J.e9(v,this.c)
v=v
return this.a.x=A.c3(v,0,A.cx(100,"count",x.S),A.a0(v).c).bo(0)},
$S:0}
C.dou.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.SA(w,v,u.a.d,new C.dot(u,w,v),null)},
$S:z+19}
C.dot.prototype={
$0(){var w=0,v=A.l(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.aZD(k,j),$async$$0)
case 7:q=a1
if(J.bF(q)){l=A.aS("Subtemas vazios.")
throw A.y(l)}i=J.bB(q,new C.dos(),x.P)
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
return A.b(l.I3("resumos_subtemas_cache_v1:"+k+"::"+j,E.dWf(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.eSZ(l.f,k,j)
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
C.dos.prototype={
$1(d){return d.aE()},
$S:z+21}
C.doq.prototype={
$1(d){return new C.a0B(this.a,null)},
$S:z+22}
C.dor.prototype={
$1(d){return new C.a0C(this.a,null)},
$S:z+23}
C.doo.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.w:B.b4
return new A.bV(u,v,v,new C.a8N(w.c,v,new C.don(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:317}
C.don.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.dop.prototype={
$4(d,e,f,g){var w=x.cK
return A.hP(g,new A.b1(A.dn(At.LV,e,null),new A.aZ(B.hQ,B.N,w),w.i("b1<bu.T>")),null,!0)},
$S:105}
C.dp8.prototype={
$0(){return A.ny(this.b,this.a.a.c)},
$S:0}
C.dp5.prototype={
$0(){return this.a.acx("favoritos")},
$S:0}
C.dp6.prototype={
$0(){return this.a.acx("recentes")},
$S:0}
C.dp7.prototype={
$0(){return this.a.acx("concluidos")},
$S:0}
C.doc.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.dT1(v,!0,new C.dob(w,v),C.k9(w.a.d).a,s,u,t)},
$S:z+4}
C.dob.prototype={
$3(d,e,f){var w=this.a
return w.bAE(this.b,new C.doa(w,d,f),e)},
$C:"$3",
$R:3,
$S:131}
C.doa.prototype={
$1(d){return this.aXt(d)},
aXt(d){var w=0,v=A.l(x.H),u,t=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=E.is(J.w(d,"tema")).length===0?3:4
break
case 3:A.ad(t.b,!1).bX()
w=5
return A.b(t.a.Bf(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.Bf(d),$async$$1)
case 6:t.c.$0()
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:1605}
C.dom.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.CC(v)
return C.dT1("estatisticas",!1,new C.dol(w),C.k9(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.fg,"Estat\xedsticas")},
$S:z+4}
C.dol.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.M(A.a([v.ahU(B.aK,v.gaLD(),"Resumos"),B.ae,v.ahU(D.bo4,J.aq(v.d),"\xc1reas"),B.ae,v.ahU(Be.ji,v.gbQs(),"Temas")],u),B.j,w,B.d,B.e,0,w,w),s=C.CC(v.a.d),r=J.bO(J.hm(v.gyI()),new C.doj())
r=r.gD(r)
v=J.bO(J.hm(v.gyI()),new C.dok())
return A.x(A.a([t,B.a6,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.faC,w,w,w,w,B.hU,w,w,w),B.a6,A.r(w,D.e9m,B.h,w,w,new A.u(B.f.j(0.04),w,w,A.p(16),w,w,B.k),w,w,w,w,B.bd,w,w,w)],u),B.j,w,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:617}
C.doj.prototype={
$1(d){return d.b},
$S:z+7}
C.dok.prototype={
$1(d){return d.c},
$S:z+7}
C.doi.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.CC(v)
return C.dT1("em-alta",!0,new C.dog(w),C.k9(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dQ,"Em Alta")},
$S:z+4}
C.dog.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.dr(e),n=new C.doh(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.bZV[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.rN(new C.doe(u,n,o,f),u.fy,x.E),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.I)(m),++w){v=m[w]
B.c.v(s,A.a([new H.ox(v.a,v.b,B.ai,!0,!1,p,new C.dof(u,d,v),p,p,"Abrir",B.dQ,p,p,p,p),S.fj],t))}if(q===0&&o.length!==0)s.push(D.eaX)
return A.x(s,B.av,p,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:617}
C.doh.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.dr(d),w)},
$S:1}
C.doe.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=B.bk
w=A.a([],x.d8)
for(v=J.aj(i),u=l.b;v.t();){t=v.gC(v)
s=J.P(t)
r=s.h(t,j)
r=r==null?k:B.b.q(J.a3(r))
if(C.zu(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.q(J.a3(r))
r=C.zu(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.q(J.a3(q))
if(u.$1(r+" "+C.zu(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.q(J.a3(s))
s=C.zu(s==null?"":s)
s.toString
w.push(new A.X(t,s))}}}if(e.a!==B.nf)return D.b6F
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.CC(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.fep,k,k,k,k,R.f3,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.CC(v.a.d)+":",k,k,k,k,k,R.f3,k,k,k),B.z],u)
for(w=A.c3(w,0,A.cx(10,"count",x.S),x.bL),s=w.$ti,w=new A.bi(w,w.gD(0),s.i("bi<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new H.ox(o,m.b+" \xb7 "+A.n(J.w(n,"aberturas"))+" aberturas",B.ai,!0,!1,k,new C.dod(p,v,r),k,k,"Abrir",B.dQ,k,new A.z("resumos-em-alta-"+m.a,q),k,k),S.fj],u))}t.push(B.ah)
t.push(D.ehj)
return A.x(t,B.av,k,B.d,B.e,0,B.i)},
$S:1607}
C.dod.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.Yr(u.a.a),$async$$0)
case 2:u.c.$0()
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.dof.prototype={
$0(){A.ad(this.b,!1).bX()
this.a.p6(this.c.a)},
$S:0}
C.doZ.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.doQ.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.p6(this.c):v.Bf(w)},
$S:0}
C.dpi.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:255}
C.dpj.prototype={
$0(){var w=this.a
return B8.zv(w.gajh(),w.gafE())},
$S:0}
C.dpg.prototype={
$1(d){var w=J.w(this.a.gyI(),C.Cw(d))
return(w==null?null:w.b)===!0},
$S:z+0}
C.dph.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.w(v.gyI(),C.Cw(u)),s=A.n(u.e),r=u.gaq(),q=C.k9(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dHI:w
return H.oy(w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aK,w,new C.dpf(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+11}
C.dpf.prototype={
$0(){return this.a.Yr(this.b)},
$S:0}
C.dpe.prototype={
$2(d,e){return B.U},
$S:11}
C.dpd.prototype={
$2(d,e){var w=this.a
return w.bgQ(J.w(w.d,e))},
$S:23}
C.dp4.prototype={
$1(d){var w=this.a,v=E.vf(w.gaLD()),u=J.aq(w.d)
return w.bqr(d,C.k9(w.a.d).a,A.dh(new C.dp3(w)),AX.yD,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:22}
C.dp3.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.nQ(null,B.G,new A.kB(w,12,12,1,78),new C.dp2(v,d),J.aq(v.d),D.f5P,null,B.d5,!0)},
$S:127}
C.dp2.prototype={
$2(d,e){var w=this.a
return w.bhI(J.w(w.d,e),e,new C.dp1(w,this.b,e))},
$S:23}
C.dp1.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.p6(J.w(w.d,this.c).a)},
$S:0}
C.doA.prototype={
$0(){return this.a.p6(this.b.a)},
$S:0}
C.dp0.prototype={
$1(d){return E.is(J.w(d,"id"))},
$S:64}
C.doJ.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dpc.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dl(q.gyI()),o=this.b,n=p.aO(p,new C.dpa(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.CC(t)
return H.oy(r,r,n,C.k9(t).a,!0,r,B.aK,r,new C.dpb(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.M(A.a([A.dE(A.p(8),new A.ac(34,44,new C.FX(v,r),r),B.a1,r),B.O,D.AK,P.p6],x.p),B.j,r,B.d,B.F,0,r,r))},
$S:z+11}
C.dpa.prototype={
$1(d){var w,v
if(d.b.b){w=C.zu(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+3}
C.dpb.prototype={
$0(){return this.a.Bg(this.b)},
$S:0}
C.dpl.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.ed_(d.a),v))return!1
v=w.a
switch(v.ga0c()){case"concluidos":v=v.ayY(w.c,d.a)>0
break
case"favoritos":v=v.aAZ(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dpm.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dpn.prototype={
$1(d){var w=this.a
return w.l(new C.dpk(w,d))},
$S:3}
C.dpk.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.dpo.prototype={
$0(){return this.a.p6(this.b)},
$S:0}
C.doK.prototype={
$0(){return this.a.IV(this.b.a,this.c)},
$S:0}
C.dIT.prototype={
$2(d,e){var w=e.c
return d+new A.R(w,new C.dIS(),A.a0(w).i("R<1>")).gD(0)},
$S:z+29}
C.dIS.prototype={
$1(d){return d.gaVZ()},
$S:z+30}
C.dFG.prototype={
$0(){var w=0,v=A.l(x.G),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.aqT()
n=m==null?new A.zS(A.a([],x.aE)):m
w=7
return A.b(n.a3u("GET",A.d5("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.een(q.b)+".json",0,null),null).aF(0,B.lh),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.eNJ(B.S.bx(0,B.aU.ct(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a2X.m(0,q.c,o)
for(n=A.N($.a2X).i("bs<1>");$.a2X.a>2;){l=new A.bs($.a2X,n).gS(0)
if(!l.t())A.aF(A.eu())
$.a2X.H(0,l.gC(0))}u=o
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
$.dUg.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+31}
C.bCy.prototype={
$0(){return C.aZP(this.a,D.a4V,"Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCz.prototype={
$0(){return A.ad(this.a,!1).ai(A.bk(new C.bCx(this.b),null,x.H))},
$S:0}
C.bCx.prototype={
$1(d){return new C.Oa(this.a,null)},
$S:z+32}
C.caj.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cak.prototype={
$0(){var w=this.a
return w.l(new C.cai(w))},
$S:0}
C.cai.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.cal.prototype={
$0(){var w=this.b
return C.aZP(this.a,A.a([w],x.h),"Resumo Cornell - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cah.prototype={
$0(){var w=this.a
return w.l(new C.cag(w,this.b))},
$S:0}
C.cag.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dHX.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eH9(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:339}
C.dHY.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dHZ.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bCB.prototype={
$0(){return C.aZQ(this.a,D.aek,"Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCC.prototype={
$0(){return A.ad(this.a,!1).ai(A.bk(new C.bCA(this.b),null,x.H))},
$S:0}
C.bCA.prototype={
$1(d){return new C.Ob(this.a,null)},
$S:z+33}
C.caU.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.caV.prototype={
$0(){var w=this.a
return w.l(new C.caT(w))},
$S:0}
C.caT.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.caW.prototype={
$0(){var w=this.b
return C.aZQ(this.a,A.a([w],x.k),"Resumo Feynman - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.caS.prototype={
$0(){var w=this.a
return w.l(new C.caR(w,this.b))},
$S:0}
C.caR.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.caQ.prototype={
$0(){var w=this.a
return w.l(new C.caP(w,this.b))},
$S:0}
C.caP.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dI_.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eH8(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:339}
C.dI0.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dI1.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bCE.prototype={
$0(){return C.aZR(this.a,D.OY,"Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCF.prototype={
$0(){return A.ad(this.a,!1).ai(A.bk(new C.bCD(this.b),null,x.H))},
$S:0}
C.bCD.prototype={
$1(d){return new C.I3(this.a,null)},
$S:z+5}
C.cb2.prototype={
$1(d){var w={}
w.a=""
return new A.jQ(new C.cb1(w),null)},
$S:72}
C.cb1.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.a,m=x.ar,l=A.G(new A.R(D.OY,new C.caY(B.b.q(n.a).toLowerCase()),m),m.i("J.E"))
n=A.cT(o,B.t,!0,o,!0,B.v,o,A.cW(),o,o,o,o,o,o,2,D.byK,B.G,!0,o,o,!0,o,!1,o,B.aH,o,o,o,D.f8q,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.caZ(n,e),o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,B.bz,!0,B.ag,o,B.aQ,o,o,o,o)
m=x.p
w=A.a([],m)
for(v=l.length,u=x.O,t=0;s=l.length,t<s;l.length===v||(0,A.I)(l),++t){r=l[t]
s=""+r.a
q=A.d(s,o,o,o,o,o,Ag.bT,o,o,o)
p=A.d(r.b,o,o,o,o,o,B.bz,o,o,o)
w.push(A.hZ(!1,o,o,o,!0,o,o,o,!0,o,new A.z("fluxograma-cp-busca-artigo-"+s,u),new AS.tT(q,B.dM,o,o,o,o),o,o,o,o,new C.cb_(d,r),!1,o,o,o,o,o,A.d("Codigo Penal, "+("Art. "+s+"\xba"),o,o,o,o,o,A5.mJ,o,o,o),o,p,o,o))}if(s===0)w.push(D.dfs)
n=A.x(A.a([n,B.z,new A.bU(1,B.al,A.bn(!0,o,w,o,o,o,o,o,B.B,!0),o)],m),B.j,o,B.d,B.F,0,B.i)
return A7.nC(A.a([A.dq(D.ejy,o,o,o,new C.cb0(d),o,o)],m),B.y,new A.ac(420,o,n,o),o,o,D.elO)},
$S:z+35}
C.caY.prototype={
$1(d){var w=this.a,v=!0
if(w.length!==0)if(!B.b.k(d.b.toLowerCase(),w)){v=""+d.a
w=B.b.k(v,w)||B.b.k(("Art. "+v+"\xba").toLowerCase(),w)}else w=v
else w=v
return w},
$S:z+36}
C.caZ.prototype={
$1(d){return this.b.$1(new C.caX(this.a,d))},
$S:3}
C.caX.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cb_.prototype={
$0(){return A.ad(this.a,!1).aH(this.b)},
$S:0}
C.cb0.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.cb3.prototype={
$1(d){return new C.I3(this.a,null)},
$S:z+5}
C.cb5.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.cb4.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a6(w.f)},
$S:0}
C.cb6.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cb7.prototype={
$0(){var w=this.b
return C.aZR(this.a,A.a([w],x.F),"Resumo Fluxograma - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cb8.prototype={
$0(){return this.a.aIv(!0)},
$S:0}
C.cb9.prototype={
$0(){return this.a.aIv(!1)},
$S:0}
C.cba.prototype={
$0(){var w=null,v=this.b.e[this.c],u=this.a,t=x.p
return A.x(A.a([u.axm(v.a,!0),B.M,A.M(A.a([A.Z(u.aIu("SIM",v.b,v.d,B.dM),1),B.ae,A.Z(u.aIu("N\xc3O",v.c,v.e,B.cV),1)],t),B.n,w,B.d,B.e,0,w,w)],t),B.n,w,B.d,B.e,0,B.i)},
$S:1609}
C.dI2.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eH7(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:339}
C.dI3.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dI4.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bCJ.prototype={
$0(){return C.a2S(this.a,C.ecd(D.Pj),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bCI.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bk(new C.bCH(d),null,x.H))},
$S:28}
C.bCH.prototype={
$1(d){return new C.Wt(D.Pj[this.a-1],null)},
$S:z+37}
C.bCw.prototype={
$0(){return C.a2S(this.a,C.ecc(D.Ps),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bCv.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bk(new C.bCu(d),null,x.H))},
$S:28}
C.bCu.prototype={
$1(d){return new C.Ws(D.Ps[this.a-1],null)},
$S:z+38}
C.czT.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bfa.prototype={
$0(){var w=this.a.c
return C.a2S(this.b,C.ecd(A.a([w],x.B)),"Resumo SQ3R - Codigo Penal - Artigo "+w.a+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bf5.prototype={
$0(){var w=this.a.c
return C.a2S(this.b,C.ecc(A.a([w],x.u)),"Resumo Tabelas Comparativas - Codigo Penal - Artigo "+w.a+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bf4.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.r(w,A.d(d,w,w,w,w,w,A.af(w,w,f==null?B.a4:f,w,w,w,w,w,w,w,w,v,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bc,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1610}
C.c9W.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.dI7.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kx(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kx(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1611}
C.dBb.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dBc.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.b4l.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.bA(w,!0,w,A.aX(!1,B.H,!0,w,A.aA(!1,w,!0,new A.ac(48,48,A.al(h,f,w,w,w,21),w),B.b1,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hf(0,new A.as(v,1,B.D,-1)),w,w,B.R),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a7,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1612}
C.b4m.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd3(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.N:A9.amo
u=r.c
t=p.r
s=p.d
return A.bf(q,new A.e0(!w,A.tL(Bc.MS(A.x(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,A9.LA,A9.a2v,new C.b4k(d),"Voltar"),B.X,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cX,p.e,"Pesquisar")],x.p),B.j,q,B.d,B.e,0,B.i),B.aC,Aa.e5,v),B.aF,Aa.e5,o),q),q,q,16,q,r.b,q)},
$S:192}
C.b4k.prototype={
$0(){return A.ad(this.a,!1).d7()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"edE","elf",25)
v(C.ahn.prototype,"gbKE","RK",1)
var t
v(t=C.ai9.prototype,"gbKB","CN",1)
v(t,"gbbs","YM",1)
v(t,"gbKF","a3b",1)
u(t=C.amV.prototype,"gbKr","bKs",8)
v(t,"gbhs","Bw",1)
v(t,"gbph","bpi",2)
u(t,"gaIt","bKC",24)
v(t,"gb9_","b90",2)
v(t,"gb8Y","b8Z",2)
v(t,"gbC5","bC6",2)
v(t=C.ahe.prototype,"gbGT","a2l",1)
v(t,"gbKH","bKI",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Y,[C.Tr,C.SA,C.a8N,C.ajb,C.BQ,C.Oa,C.Ob,C.I3])
w(A.a7,[C.aTN,C.ahn,C.ai9,C.aOv,C.amV,C.aL5,C.aL8,C.ahe])
w(A.cm,[C.cJ3,C.cJ2,C.cJ5,C.cJ1,C.c2h,C.c2i,C.cdw,C.cdx,C.cdy,C.ch7,C.cgW,C.cgV,C.chn,C.cho,C.ch9,C.cha,C.chb,C.chf,C.chg,C.chh,C.chi,C.chd,C.che,C.chc,C.ch4,C.chm,C.chk,C.chl,C.chj,C.chu,C.chq,C.ch_,C.cgZ,C.ch0,C.cgY,C.ch1,C.csF,C.csE,C.doH,C.doI,C.dp9,C.dpp,C.doB,C.doC,C.doE,C.do5,C.do6,C.do7,C.do9,C.doY,C.dov,C.dow,C.dox,C.doy,C.doS,C.doT,C.dot,C.don,C.dp8,C.dp5,C.dp6,C.dp7,C.dod,C.dof,C.doZ,C.doQ,C.dpj,C.dpf,C.dp1,C.doA,C.doJ,C.dpb,C.dpk,C.dpo,C.doK,C.dFG,C.bCy,C.bCz,C.caj,C.cak,C.cai,C.cal,C.cah,C.cag,C.bCB,C.bCC,C.caU,C.caV,C.caT,C.caW,C.caS,C.caR,C.caQ,C.caP,C.bCE,C.bCF,C.caX,C.cb_,C.cb0,C.cb5,C.cb4,C.cb6,C.cb7,C.cb8,C.cb9,C.cba,C.bCJ,C.bCw,C.czT,C.bfa,C.bf5,C.c9W,C.b4k])
w(A.c0,[C.cJ4,C.cdA,C.cdz,C.b84,C.bdC,C.dDm,C.dFm,C.dF1,C.ch6,C.ch8,C.cgX,C.chr,C.chs,C.cht,C.chv,C.chx,C.chw,C.ch2,C.ch3,C.chy,C.chp,C.bRC,C.bRE,C.bRF,C.bRH,C.dp_,C.doF,C.doG,C.doN,C.doO,C.doP,C.doV,C.doW,C.doX,C.doU,C.doL,C.doM,C.doz,C.doD,C.do8,C.doR,C.dou,C.dos,C.doq,C.dor,C.doo,C.dop,C.doc,C.dob,C.doa,C.dom,C.dol,C.doj,C.dok,C.doi,C.dog,C.doh,C.dpi,C.dpg,C.dph,C.dp4,C.dp0,C.dpc,C.dpa,C.dpl,C.dpn,C.dIS,C.bCx,C.dHX,C.dHY,C.dHZ,C.bCA,C.dI_,C.dI0,C.dI1,C.bCD,C.cb2,C.caY,C.caZ,C.cb3,C.dI2,C.dI3,C.dI4,C.bCI,C.bCH,C.bCv,C.bCu,C.bf4,C.dI7,C.dBb,C.dBc,C.b4l])
w(A.a_,[C.FX,C.a0B,C.a0C,C.aEy,C.aCb,C.aCc,C.aCd,C.aCf,C.aCa,C.aS4,C.Wt,C.Ws,C.aL3,C.asz])
w(A.cM,[C.bXR,C.dDn,C.dFn,C.ch5,C.bRB,C.bRD,C.bRG,C.bRI,C.dpq,C.dpr,C.doe,C.dpe,C.dpd,C.dp3,C.dp2,C.dpm,C.dIT,C.cb1,C.b4m])
v(C.aLk,A.kp)
v(C.LK,A.fk)
w(A.Q,[C.l7,C.aaj,C.arL,C.b83,C.J1,C.bdB,C.Xr,C.I7,C.yh,C.Hc,C.Hd,C.qK,C.vo,C.Hf,C.jL,C.Hb,C.ahk])})()
A.bE(b.typeUniverse,JSON.parse('{"Tr":{"Y":[],"m":[]},"a0B":{"a_":[],"m":[]},"a0C":{"a_":[],"m":[]},"SA":{"Y":[],"m":[]},"a8N":{"Y":[],"m":[]},"ajb":{"Y":[],"m":[]},"aTN":{"a7":["Tr"]},"FX":{"a_":[],"m":[]},"aLk":{"b6":[]},"ahn":{"a7":["SA"]},"I7":{"bv":[]},"ai9":{"a7":["a8N"]},"aOv":{"a7":["ajb"]},"aEy":{"a_":[],"m":[]},"BQ":{"Y":[],"m":[]},"amV":{"a7":["BQ"]},"Oa":{"Y":[],"m":[]},"aCb":{"a_":[],"m":[]},"aL5":{"a7":["Oa"]},"Ob":{"Y":[],"m":[]},"aCc":{"a_":[],"m":[]},"aL8":{"a7":["Ob"]},"I3":{"Y":[],"m":[]},"aCd":{"a_":[],"m":[]},"ahe":{"a7":["I3"]},"Wt":{"a_":[],"m":[]},"Ws":{"a_":[],"m":[]},"aCf":{"a_":[],"m":[]},"aCa":{"a_":[],"m":[]},"aS4":{"a_":[],"m":[]},"aL3":{"a_":[],"m":[]},"asz":{"a_":[],"m":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",W:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",X:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar."}
var x=(function rtii(){var w=A.K
return{U:w("l7"),V:w("vo"),cb:w("q<arL>"),x:w("q<l7>"),u:w("q<Hb>"),h:w("q<Hc>"),k:w("q<Hd>"),F:w("q<vo>"),B:w("q<Hf>"),Y:w("q<F>"),I:w("q<j0>"),n:w("q<kQ>"),aE:w("q<aQ>"),W:w("q<jL>"),_:w("q<L<+(c,o,C,c,c?,U)>>"),a4:w("q<L<c>>"),o:w("q<V<c,c>>"),t:w("q<V<c,@>>"),l:w("q<qK>"),v:w("q<fj>"),cL:w("q<aaj>"),J:w("q<J1>"),d8:w("q<+(V<c,@>,hx)>"),L:w("q<+(c,c)>"),bJ:w("q<+(c,es)>"),bl:w("q<+(L<+(c,o,C,c,c?,U)>,c,c)>"),aR:w("q<+(c,c,c?)>"),i:w("q<+(o,c,c)>"),R:w("q<+(c,o,C,c,c?,U)>"),a:w("q<yh>"),Q:w("q<hx>"),s:w("q<c>"),T:w("q<k3>"),b:w("q<kT>"),c0:w("q<bm>"),p:w("q<m>"),r:w("q<pY>"),C:w("q<ahk>"),bx:w("q<C>"),X:w("q<o>"),m:w("q<c?>"),a5:w("L<l7>"),E:w("L<V<c,@>>"),Z:w("L<hx>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),e:w("aa<c,c>"),D:w("aa<o,c>"),M:w("aa<V<c,@>,c>"),w:w("d7"),cU:w("Xr"),K:w("Q"),bL:w("+(V<c,@>,hx)"),aY:w("+(c,c)"),c3:w("+(ag,c,~()?,C)"),a0:w("qV"),g:w("yh"),A:w("hx"),N:w("c"),bg:w("kT"),cK:w("aZ<v>"),O:w("z<c>"),ar:w("R<vo>"),as:w("R<+(c,c,c?)>"),bI:w("R<hx>"),bR:w("R<c?>"),c:w("e2<hx>"),y:w("e2<c>"),q:w("ff"),cB:w("C"),z:w("@"),S:w("o"),G:w("lw?"),d:w("hx?"),a8:w("Bu?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aGT=new A.as(K.Zr,1,B.D,-1)
D.aHh=new A.br(B.A,O.of,B.A,O.of)
D.aI9=new A.ay(96,260,0,1/0)
D.aIq=new A.u(B.aj,null,null,null,null,null,B.ad)
D.aJB=new A.u(B.y,null,O.tz,B.JY,null,null,B.k)
D.aJH=new A.u(B.y,null,O.tz,AH.JW,null,null,B.k)
D.aKf=new A.u(B.y,null,O.tz,null,null,null,B.k)
D.n1=new A.F(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.bvh=new A.a4(Ao.qU,22,D.n1,null,null,null)
D.dfM=new A.B(B.y2,D.bvh,null)
D.BP=new A.cU(B.w,null,null,D.dfM,null)
D.aRI=new A.F(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.KK=new A.F(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.p)
D.aSB=new A.F(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.Y8=new A.F(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aUU=new A.F(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.aV6=new A.F(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.p)
D.Z9=new A.F(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.Lq=new A.F(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aWy=new A.F(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.Zl=new A.F(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.cht=w([B.J,AP.Ce],x.Y)
D.bZ4=new A.aY(B.aT,B.b4,B.Q,D.cht,AF.a4F,null)
D.aJK=new A.u(null,null,null,null,null,D.bZ4,B.k)
D.b_N=new A.co(D.aJK,B.aG,null,null)
D.b10=new A.hV(36,null,null,null,B.a0,null)
D.xX=new A.hV(1,null,null,null,B.d2,null)
D.b6F=new H.qp(4,null)
D.dWZ=new A.t(!0,B.f,null,null,null,null,16,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecT=new A.E("C\xf3digo Penal, artigos 1 a 5",null,D.dWZ,null,null,null,null,null,null,null,null)
D.DC=new A.aO(1,B.P,D.ecT,null)
D.bm_=new C.I7("Entre na sua conta para gerar este m\xe9todo.")
D.uK=new C.I7(y.X)
D.bm0=new C.I7("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bm1=new C.I7("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.bo4=new A.ag(61792,"MaterialIcons",!1)
D.bpd=new A.ag(983712,"MaterialIcons",!1)
D.bqS=new A.a4(B.aK,40,B.oB,null,null,null)
D.bn9=new A.ag(58673,"MaterialIcons",!1)
D.bs2=new A.a4(D.bn9,18,null,null,null,null)
D.bo2=new A.ag(61752,"MaterialIcons",!1)
D.bt3=new A.a4(D.bo2,20,B.f,null,null,null)
D.a3u=new A.a4(B.df,19,D.Lq,null,null,null)
D.buO=new A.a4(B.bY,20,AQ.h_,null,null,null)
D.p4=new A.a4(B0.v_,16,null,null,null,null)
D.bpN=new A.a4(B.cX,null,D.n1,null,null,null)
D.byK=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,A5.mJ,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bpN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dwi=new A.X("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dvd=new A.X("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dvk=new A.X("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dtI=new A.X("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dw4=new A.X("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dvc=new A.X("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dA5=new A.X("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dtR=new A.X("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.bZV=w([D.dwi,D.dvd,D.dvk,D.dtI,D.dw4,D.dvc,D.dA5,D.dtR],x.L)
D.c3R=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.chx=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.c7H=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aDu=new C.Hc(1,"Anterioridade da lei penal (legalidade)",y.U,D.c3R,D.chx,D.c7H,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l)
D.c3T=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.c8j=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.ceB=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.W],x.s)
D.aDs=new C.Hc(2,"Lei penal no tempo",y.i,D.c3T,D.c8j,D.ceB,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q)
D.crb=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cp6=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.c5V=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aDw=new C.Hc(3,"Lei excepcional ou tempor\xe1ria",y.w,D.crb,D.cp6,D.c5V,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C)
D.c7N=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cxM=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.c6x=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aDv=new C.Hc(4,"Tempo do crime",y.I,D.c7N,D.cxM,D.c6x,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L)
D.c6A=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.c4p=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cvC=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aDt=new C.Hc(5,"Territorialidade",y.O,D.c6A,D.c4p,D.cvC,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j)
D.a4V=w([D.aDu,D.aDs,D.aDw,D.aDv,D.aDt],x.h)
D.dnE=new C.qK("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.dnF=new C.qK("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cQQ=w([D.dnE,D.dnF],x.l)
D.c4M=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aDC=new C.vo(1,"Anterioridade da lei penal (legalidade)",D.cQQ,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.c4M,y.l)
D.dnN=new C.qK("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.dnK=new C.qK("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.cd6=w([D.dnN,D.dnK],x.l)
D.cDt=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aDD=new C.vo(2,"Lei penal no tempo",D.cd6,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cDt,y.Q)
D.dnJ=new C.qK("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.dnM=new C.qK("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.crA=w([D.dnJ,D.dnM],x.l)
D.cgj=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aDG=new C.vo(3,"Lei excepcional ou tempor\xe1ria",D.crA,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cgj,y.C)
D.dnI=new C.qK("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dnL=new C.qK("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.czg=w([D.dnI,D.dnL],x.l)
D.cBU=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aDE=new C.vo(4,"Tempo do crime",D.czg,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cBU,y.L)
D.dnD=new C.qK("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.dnH=new C.qK("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dnG=new C.qK("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.dnO=new C.qK("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cvN=w([D.dnD,D.dnH,D.dnG,D.dnO],x.l)
D.cIy=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aDF=new C.vo(5,"Territorialidade",D.cvN,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cIy,y.j)
D.OY=w([D.aDC,D.aDD,D.aDG,D.aDE,D.aDF],x.F)
D.cjD=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.chy=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.chv=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cAZ=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.cgZ=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aDM=new C.Hf(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cjD,D.chy,D.chv,D.cAZ,D.cgZ,y.l)
D.c0V=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.cmN=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cET=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c0F=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cqQ=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.W,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aDP=new C.Hf(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c0V,D.cmN,D.cET,D.c0F,D.cqQ,y.Q)
D.cH5=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.cbH=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.c76=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.csU=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c0O=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aDQ=new C.Hf(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cH5,D.cbH,D.c76,D.csU,D.c0O,y.C)
D.caT=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cjS=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.csA=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cHu=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cOP=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aDO=new C.Hf(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.caT,D.cjS,D.csA,D.cHu,D.cOP,y.L)
D.cjd=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cvY=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.ccB=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cKz=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.c6k=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aDN=new C.Hf(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cjd,D.cvY,D.ccB,D.cKz,D.c6k,y.j)
D.Pj=w([D.aDM,D.aDP,D.aDQ,D.aDO,D.aDN],x.B)
D.bZB=new C.jL("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.bZE=new C.jL("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.bZu=new C.jL("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.bZH=new C.jL("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.bZs=new C.jL("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.c6R=w([D.bZB,D.bZE,D.bZu,D.bZH,D.bZs],x.W)
D.cNL=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aDo=new C.Hb(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.c6R,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cNL,y.l)
D.bZp=new C.jL("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.bZG=new C.jL("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.bZn=new C.jL("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.bZl=new C.jL("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.bZr=new C.jL("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cg4=w([D.bZp,D.bZG,D.bZn,D.bZl,D.bZr],x.W)
D.cQz=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aDn=new C.Hb(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cg4,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cQz,y.Q)
D.bZA=new C.jL("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.bZx=new C.jL("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.bZm=new C.jL("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.bZz=new C.jL("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.bZt=new C.jL("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.cl7=w([D.bZA,D.bZx,D.bZm,D.bZz,D.bZt],x.W)
D.cMm=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aDq=new C.Hb(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.cl7,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cMm,y.C)
D.bZC=new C.jL("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.bZo=new C.jL("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.bZq=new C.jL("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.bZy=new C.jL("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.bZw=new C.jL("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c1b=w([D.bZC,D.bZo,D.bZq,D.bZy,D.bZw],x.W)
D.c7Y=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aDr=new C.Hb(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c1b,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.c7Y,y.L)
D.bZv=new C.jL("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.bZk=new C.jL("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.bZD=new C.jL("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.bZj=new C.jL("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.bZF=new C.jL("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cOZ=w([D.bZv,D.bZk,D.bZD,D.bZj,D.bZF],x.W)
D.cNP=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aDp=new C.Hb(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cOZ,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cNP,y.j)
D.Ps=w([D.aDo,D.aDn,D.aDq,D.aDr,D.aDp],x.u)
D.ctu=w([],x.x)
D.Fw=w([],x.a)
D.abF=w([],x.Q)
D.abE=w([],x.b)
D.aLg=new A.bw(0,B.ap,B.YN,B.hR,18)
D.Qa=w([D.aLg],A.K("q<bw>"))
D.c_Y=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.chY=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.c4v=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aDx=new C.Hd(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c_Y,D.chY,D.c4v,y.l)
D.ckd=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.c40=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c2_=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aDy=new C.Hd(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.ckd,D.c40,D.c2_,y.Q)
D.cd4=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cjv=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.c9l=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aDA=new C.Hd(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.cd4,D.cjv,D.c9l,y.C)
D.clv=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cwd=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.c6l=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aDB=new C.Hd(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.clv,D.cwd,D.c6l,y.L)
D.cEy=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c08=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c_9=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aDz=new C.Hd(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cEy,D.c08,D.c_9,y.j)
D.aek=w([D.aDx,D.aDy,D.aDA,D.aDB,D.aDz],x.k)
D.b9z=new N.a7y(2)
D.cZf=new A.dy([0,Y.uH,1,D.b9z],A.K("dy<o,yu>"))
D.d5p=new C.Xr(null,null)
D.dei=new A.B(B.jJ,D.xX,null)
D.ej6=new A.E("Sem conte\xfado neste t\xf3pico.",null,B.eP,null,null,null,null,null,null,null,null)
D.deH=new A.B(Ay.kq,D.ej6,null)
D.e93=new A.E("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,U.bh,null,null,null,null,null,null,null,null)
D.dfr=new A.B(B.ce,D.e93,null)
D.egO=new A.E("Nenhum fluxograma encontrado.",null,A5.mJ,null,null,null,null,null,null,null,null)
D.dfs=new A.B(B.i9,D.egO,null)
D.e7N=new A.E("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,U.bh,null,null,null,null,null,null,null,null)
D.dft=new A.B(An.m7,D.e7N,null)
D.bvz=new A.a4(Ao.qU,26,B.aj,null,null,null)
D.dfV=new A.B(Am.kr,D.bvz,null)
D.B3=new C.LK(0,"conceitos")
D.dwP=new A.X(D.B3,"Conceitual")
D.tg=new C.LK(1,"cornell")
D.dwQ=new A.X(D.tg,"Cornell")
D.th=new C.LK(2,"feynman")
D.dwR=new A.X(D.th,"Feynman")
D.azE=new C.LK(3,"sq3r")
D.dwS=new A.X(D.azE,"SQ3R")
D.azF=new C.LK(4,"comparativas")
D.dwT=new A.X(D.azF,"Comparativas")
D.azG=new C.LK(5,"fluxograma")
D.dwU=new A.X(D.azG,"Fluxograma")
D.dAh=new A.aG(B.kg,Bz.r8,"CIV")
D.dAk=new A.aG(B.dM,Ap.yC,"DESP")
D.dAo=new A.aG(B.dE,AO.p0,"TRIB")
D.dAq=new A.aG(B.qv,B.E8,"PREV")
D.dAu=new A.aG("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dAy=new A.aG(Av.xr,Br.uU,"EMP")
D.bpk=new A.ag(984875,"MaterialIcons",!1)
D.dAF=new A.aG(B.xJ,D.bpk,"PT")
D.dAT=new A.aG(B.dM,B.Lh,"assets/images/fluxogramas-painel.webp")
D.dAZ=new A.aG(B.oE,AG.Ot,"DH")
D.dB_=new A.aG(B.xn,F.Oi,"FIN")
D.dB1=new A.aG(B.cV,B.c9,"LPE")
D.dB8=new A.aG(B.bj,B.hH,"assets/images/cornell-painel.webp")
D.dBa=new A.aG(B.ei,Bs.uW,"AMB")
D.dBb=new A.aG(B.bj,B.bW,"PC")
D.dBr=new A.aG("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dBv=new A.aG(B.aj,V.qn,"assets/images/praticar/resumos-hero.webp")
D.dBz=new A.aG(B.fG,B.ch,"FORM")
D.dBC=new A.aG(B.fG,B.oF,"assets/images/sq3r-painel.webp")
D.dBO=new A.aG(As.j7,Bx.ls,"PORT")
D.dC0=new A.aG(B.KF,B.uV,"POL")
D.dCf=new A.aG("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dCj=new A.aG(B.qk,B.e8,"CF")
D.bnL=new A.ag(61474,"MaterialIcons",!1)
D.dCo=new A.aG(B.kd,D.bnL,"TRAB")
D.dCr=new A.aG(B.iB,B.en,"PEN")
D.dCw=new A.aG(B.cD,B.e8,"PP")
D.dCI=new A.aG("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dCR=new A.aG("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dCX=new A.aG(B.j4,B.p_,"INT")
D.dCY=new A.aG(B.ai,B.k9,"assets/images/feynman-painel.webp")
D.dD_=new A.aG(B.ka,Ap.yx,"URB")
D.dD9=new A.aG("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dDb=new A.aG(B.oC,B.fu,"TEO")
D.dDc=new A.aG(B.jc,B4.nu,"ADM")
D.dDe=new A.aG(B.oE,B.os,"assets/images/comparativas-painel.webp")
D.dDq=new A.aG(B.aj,B.aK,"RES")
D.dDv=new A.aG(B.kg,B.Og,"CONC")
D.AK=new A.E("Abrir",null,B.he,null,null,null,null,null,null,null,null)
D.cPP=w([D.a3u,B.O,D.AK,P.p6],x.p)
D.dHI=new A.aU(B.E,B.d,B.F,B.j,null,B.i,null,0,D.cPP,null)
D.dJ5=new C.aCa(null)
D.dJ6=new C.aCb(null)
D.dJl=new C.aCc(null)
D.dJm=new C.aCd(null)
D.dJn=new C.aCf(null)
D.atw=new A.ao(48,52)
D.dO_=new A.ac(44,44,F.a2V,null)
D.dRf=new N.QB(B.A,B.A,B.A,B.A,O.of,O.of,B.cJ)
D.dVw=new A.t(!0,W.e4,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVy=new A.t(!0,B.f,null,null,null,null,17,B.ao,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVU=new A.t(!0,B.a4,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW0=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWd=new A.t(!0,B.L,null,null,null,null,26,B.e7,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.pH=new A.t(!0,B.a4,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYp=new A.t(!0,B.ey,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYL=new A.t(!0,B.bb,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.TG=new A.t(!0,B.a4,null,null,null,null,15,null,B.bx,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZu=new A.t(!0,B.f,null,null,null,null,24,B.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zn=new A.F(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e_x=new A.t(!0,D.Zn,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avL=new A.t(!0,B.m2,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0b=new A.t(!0,Bu.C2,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0c=new A.t(!0,B.a2,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avZ=new A.t(!0,D.n1,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1g=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,Aw.a9S,null,null,null)
D.e1u=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2n=new A.t(!0,B.L,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awk=new A.t(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3w=new A.t(!0,B.u1,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.AD=new A.t(!0,W.e4,null,null,null,null,12,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4z=new A.t(!0,D.n1,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awO=new A.t(!0,B.bb,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5H=new A.t(!0,B.a2,null,null,null,null,9.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6j=new A.t(!0,B.bb,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6F=new A.t(!0,B.hH,null,null,null,null,15,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e74=new A.t(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7b=new A.t(!0,B.a2,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXR=new A.t(!0,D.Zn,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7K=new A.E("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.dXR,null,null,null,null,null,null,null,null)
D.pO=new A.E("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e_G=new A.t(!0,B.m5,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e90=new A.E("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e_G,null,null,null,null,null,null,null,null)
D.e2_=new A.t(!0,B.a2,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9m=new A.E("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.e2_,null,null,null,null,null,null,null,null)
D.eaX=new A.E("Nenhuma disciplina fundamental com esse nome.",null,R.f3,null,null,null,null,null,null,null,null)
D.avj=new A.t(!0,B.bj,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edo=new A.E("Anota\xe7\xf5es",null,D.avj,null,null,null,null,null,null,null,null)
D.eeo=new A.E("Abrindo o resumo...",null,Ah.mL,null,null,null,null,null,null,null,null)
D.egF=new A.E("N\xe3o foi poss\xedvel abrir",null,Ag.bT,null,null,null,null,null,null,null,null)
D.ehj=new A.E("Disciplinas fundamentais para estudo di\xe1rio:",null,R.f3,null,null,null,null,null,null,null,null)
D.ehD=new A.E("Perguntas",null,D.avj,null,null,null,null,null,null,null,null)
D.e3L=new A.t(!0,D.n1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejy=new A.E("Fechar",null,D.e3L,null,null,null,null,null,null,null,null)
D.elO=new A.E("Pesquisar fluxograma",null,B.bz,null,null,null,null,null,null,null,null)
D.dVQ=new A.t(!0,B.XL,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elW=new A.E("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.dVQ,null,null,null,null,null,null,null,null)
D.enL=new A.E("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.f40=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.f43=new A.z("resumos-areas-carrossel",x.O)
D.f4q=new A.z("resumos-capa-materia-codigo",x.O)
D.f4C=new A.z("resumos-temas-progresso-barra",x.O)
D.f54=new A.z("resumos-busca",x.O)
D.f5P=new A.z("resumos-areas-todas",x.O)
D.f65=new A.z("resumos-ouvir",x.O)
D.f6k=new A.z("resumos-temas-progresso",x.O)
D.f71=new A.z("fluxograma-cp-resultado",x.O)
D.ayL=new A.z("resumos-alerta-prova",x.O)
D.f7D=new A.z("cornell-cp-modo-revisao",x.O)
D.f7P=new A.z("conceituais-cp-barra",x.O)
D.f7R=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.f7Y=new A.z("fluxograma-cp-recomecar",x.O)
D.f81=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.f83=new A.z("fluxograma-codigo-penal-secao",x.O)
D.f8q=new A.z("fluxograma-cp-busca-campo",x.O)
D.f8x=new A.z("fluxograma-cp-sim",x.O)
D.f8O=new A.z("resumos-continuar",x.O)
D.f9o=new A.z("fluxograma-cp-nao",x.O)
D.f9M=new A.z("cornell-codigo-penal-secao",x.O)
D.fac=new A.z("resumos-tentar-de-novo",x.O)
D.ayR=new A.z("resumos-atlas-vazio",x.O)
D.faC=new A.z("resumos-estatisticas-metodo",x.O)
D.faD=new A.z("conceituais-codigo-penal-secao",x.O)
D.faX=new A.z("resumos-erro-topico",x.O)
D.fbd=new A.z("feynman-codigo-penal-secao",x.O)
D.fbl=new A.z("resumo-concluir",x.O)
D.fbD=new A.z("resumos-folha-risquinho",x.O)
D.fd7=new A.z("resumos-carregando-topico",x.O)
D.fea=new A.z("conceituais-cp-progresso",x.O)
D.feb=new A.z("feynman-cp-modo-revisao",x.O)
D.fel=new A.z("resumos-areas-ver-todos",x.O)
D.fep=new A.z("resumos-em-alta-vazio",x.O)
D.feQ=new Ad.RH(1,B.d2,null)
D.feR=new Ad.RH(32,B.a0,null)})();(function staticFields(){$.a2X=A.H(x.N,A.K("lw"))
$.dUg=A.H(x.N,A.K("a9<lw?>"))})()};
(a=>{a["6b2JaglTIMJVab03HynnpPs3rpk="]=a.current})($__dart_deferred_initializers__);