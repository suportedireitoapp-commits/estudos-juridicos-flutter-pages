((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Av,Aw,Ax,Ay,Az,AA,Ae,AB,AC,W,Af,X,Y,A4,Ag,A5,Ah,AD,Ai,AE,K,M,AF,AG,AH,AI,AJ,AK,AL,AM,AN,AO,AP,AQ,F,A6,AR,AS,A7,AT,AU,A8,Q,Aj,AV,AW,AX,AY,AZ,B_,A9,Aa,B0,Ab,Z,Ak,Al,B1,R,B2,N,A_,B3,E,I,Am,An,S,L,B4,B5,A0,O,B6,B7,Ao,Ap,Aq,B8,B9,Ba,Bb,Bc,Bd,Ar,T,Be,Bf,A1,Bg,Bh,Bi,Bj,U,As,Bk,Bl,Ac,Bm,C={
k8(d){var w
switch(d){case"cornell":w=D.dBD
break
case"feynman":w=D.dDi
break
case"sq3r":w=D.dC3
break
case"comparativas":w=D.dDy
break
case"fluxograma":w=D.dBn
break
default:w=D.dBY
break}return w},
nt(d){var w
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
Cw(d){var w
switch(C.nt(d)){case"cornell":w="Cornell"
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
Cr(d){var w=d.d
if(w==null)w=""
return new A.aa(A.a([d.a,d.b,d.c,w],x.s),A.ead(),x.e).a3(0,"|")},
zw(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.aq(o)<4)return p
try{v=o
u=A.a_(v).i("aa<1,c>")
t=A.G(new A.aa(v,A.eac(),u),u.i("at.E"))
w=t
if(J.w(w,1).length===0||J.w(w,2).length===0)return p
v=J.w(w,0)
u=J.w(w,1)
s=J.w(w,2)
r=J.w(w,3).length===0?p:J.w(w,3)
return new E.hz(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
ecp(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=Bn.ebA("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.I)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hz("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a3(t,"\n\n"),m,m)},
ebM(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a7(t,v,u)}return t},
ek2(d){var w=J.P(d),v=E.it(w.h(d,"area"))
w=E.aYt(w.h(d,"total"))
return new C.l4(v,w==null?0:w)},
dO6(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.cL),h=J.P(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.aj(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.q(J.a3(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.q(J.a3(t))
i.push(new C.aak(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.q(J.a3(u))
if((s==null?"":s).length!==0){t=t?l:B.b.q(J.a3(u))
i.push(new C.aak(t==null?"":t,""))}}}q=A.a([],x.cb)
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
q.push(new C.arR(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bC(m,E.ePl(),x.N).bE(0,new C.b81()))
return new C.b80(n,i,q,E.it(h.h(d,j)).length===0?l:E.it(h.h(d,j)))},
dOJ(d){var w="revisao_final",v=new C.bdy(),u=J.P(d),t=E.it(u.h(d,"conceito")),s=E.it(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.bdx(t,s,r,v,E.it(u.h(d,w)).length===0?null:E.it(u.h(d,w)))},
e0y(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.b0(d,d.gD(d),w.i("b0<aU.E>")),u=x.f,w=w.i("aU.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.P(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cZ(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cZ(u.a(B.U.bA(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.q(J.a3(l))
if((l==null?"":l)==="cornell"){k=C.dO6(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.q(J.a3(p))
if((p==null?"":p)==="feynman"){j=C.dOJ(m)
if(!j.gpX())r=j}}}return new C.Xm(q,r)},
eHp(d){var w,v,u,t,s=A.H(x.N,x.S)
for(w=J.aj(d);w.t();){v=J.w(w.gC(w),"area")
u=v==null?null:B.b.q(J.a3(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}w=s.$ti.i("bw<1,2>")
w=A.f3(new A.bw(s,w),new C.dCb(),w.i("K.E"),x.U)
t=A.G(w,A.N(w).i("K.E"))
B.c.b9(t,new C.dCc())
return t},
aZu(){var w=0,v=A.l(x.a5),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aZu=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b1().b
p===$&&A.f()
w=7
return A.b(p.Ai("get_resumos_areas_counts",x.z).aL(0,B.bj),$async$aZu)
case 7:r=e
p=J.dt(x.j.a(r),x.P)
p=new A.aa(p,C.ecq(),A.N(p).i("aa<aU.E,l4>")).bE(0,new C.dEb())
o=A.G(p,p.$ti.i("K.E"))
B.c.b9(o,new C.dEc())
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
return A.b(E.aYU("area",B.Gd),$async$aZu)
case 8:u=l.eHp(e)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZu,v)},
dDQ(d){var w=0,v=A.l(x.Z),u,t,s,r
var $async$dDQ=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=B.b.q(d)
s=A.a7(s,"%","")
t=A.a7(s,","," ")
if(t.length<2){u=D.abX
w=1
break}s=$.b1().b
s===$&&A.f()
r=J
w=3
return A.b(s.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema").jT("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").bD(80).aL(0,B.bj),$async$dDQ)
case 3:s=r.dt(f,x.P)
s=new A.aa(s,E.dUW(),A.N(s).i("aa<aU.E,hz>")).bE(0,new C.dDR())
s=A.G(s,s.$ti.i("K.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dDQ,v)},
dEJ(d,e,f,g){var w=0,v=A.l(x.d),u,t,s,r
var $async$dEJ=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=$.b1().b
r===$&&A.f()
t=r.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.q(e)
if(r.length!==0)t=t.aa("id",r)
else{if(d.length!==0)t=t.aa("area",d)
if(g.length!==0)t=t.aa("tema",g)
if(f.length!==0)t=t.aa("subtema",f)}r=t.bD(1).f_().aL(0,B.bj)
w=3
return A.b(r,$async$dEJ)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.e1Q(J.cZ(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dEJ,v)},
dEv(d){return C.eIV(d)},
eIV(d){var w=0,v=A.l(x.cU),u,t,s,r
var $async$dEv=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=$.b1().b
t===$&&A.f()
s=C
r=J
w=3
return A.b(t.a0("resumo_metodologias").aD(0,"metodo, conteudo").aa("resumo_id",d).aL(0,B.bj),$async$dEv)
case 3:u=s.e0y(r.dt(f,x.P))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dEv,v)},
aqE(d,e){return C.eLw(d,e)},
eLw(b5,b6){var w=0,v=A.l(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aqE=A.h(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b1().b
b1===$&&A.f()
r=b1
q=r.gaN().e.a
if(q==null)throw A.y(D.bmA)
t=4
w=7
return A.b(r.a0("resumo_metodologias").aD(0,"conteudo").aa("resumo_id",b5.a).aa("metodo",b6).f_().aL(0,B.bj),$async$aqE)
case 7:p=b9
b1=p
o=b1==null?null:J.w(b1,"conteudo")
if(x.f.b(o)&&J.ch(o)){b1=J.cZ(o,x.N,x.z)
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
return A.b(b1.kf("assistente-juridica",B8.dFn(A.a([a1,A.a5(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aL(0,B.LR),$async$aqE)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a2(b3)
if(b1 instanceof A.vO){l=b1
if(l.a===403)throw A.y(D.bmC)
if(l.a===429)throw A.y(D.bmB)
throw A.y(D.uB)}else throw A.y(D.uB)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.U.bA(0,n,null)}catch(b7){k=A.a2(b7)
j=A.am(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.w(n,"error")!=null)throw A.y(D.uB)
a5=J.w(n,"choices")
if(x.j.b(a5)){e=J.P(a5)
e=e.gby(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.w(b1.a(J.eK(a5)),"message")
if(b1.b(a6)){e=J.w(a6,"content")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0){e=J.w(n,"reply")
if(e==null)e=J.w(n,"text")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uB)
e=A.a7(a3,"```json","")
a7=B.b.q(A.a7(e,"```",""))
a8=B.b.ck(a7,"{")
a9=B.b.nC(a7,"}")
b0=B.U.bA(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.aF(D.uB)
b1=x.N
i=J.cZ(b0,b1,x.z)
if(!(b6==="cornell"?!C.dO6(i).gpX():!C.dOJ(i).gpX()))throw A.y(D.uB)
t=14
w=17
return A.b(r.a0("resumo_metodologias").hf(A.a5(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.K),"resumo_id,metodo").aL(0,B.dW),$async$aqE)
case 17:t=2
w=16
break
case 14:t=13
b4=s.pop()
h=A.a2(b4)
g=A.am(b4)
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
e3D(d,e,f,g,h,i,j,k,l,m){return new C.BL(l,i,j,k,e,g,d,f,h,m,null)},
aYV(d){var w=E.ds(d)
if(B.b.k(w,"lei penal especial"))return D.dBw
if(B.b.k(w,"processual penal"))return D.dCU
if(B.b.k(w,"penal"))return D.dCR
if(B.b.k(w,"processual civil"))return D.dBF
if(B.b.k(w,"civil"))return D.dAO
if(B.b.k(w,"constitucional"))return D.dCJ
if(B.b.k(w,"administrativo"))return D.dDw
if(B.b.k(w,"tributario"))return D.dAV
if(B.b.k(w,"processual do trabalho"))return D.dBa
if(B.b.k(w,"trabalho"))return D.dCO
if(B.b.k(w,"empresarial"))return D.dB3
if(B.b.k(w,"financeiro"))return D.dBu
if(B.b.k(w,"previdenciario"))return D.dAW
if(B.b.k(w,"ambiental"))return D.dBE
if(B.b.k(w,"urbanistico"))return D.dDk
if(B.b.k(w,"humanos"))return D.dBt
if(B.b.k(w,"internacional"))return D.dDh
if(B.b.k(w,"desportivo"))return D.dAR
if(B.b.k(w,"portugues"))return D.dCe
if(B.b.k(w,"politicas publicas"))return D.dCq
if(B.b.k(w,"formacao"))return D.dC0
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dDv
if(B.b.k(w,"concorrencial"))return D.dDM
return D.dDH},
dRL(d,e,f,g,h,i,j){return new C.Ti(d,j,h,i,g,e,f,null)},
l4:function l4(d,e){this.a=d
this.b=e},
aak:function aak(d,e){this.a=d
this.b=e},
arR:function arR(d,e){this.a=d
this.b=e},
b80:function b80(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b81:function b81(){},
IY:function IY(d,e){this.a=d
this.b=e},
bdx:function bdx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdy:function bdy(){},
Xm:function Xm(d,e){this.a=d
this.b=e},
dCb:function dCb(){},
dCc:function dCc(){},
dEb:function dEb(){},
dEc:function dEc(){},
dDR:function dDR(){},
I1:function I1(d){this.a=d},
aEE:function aEE(d,e,f){this.c=d
this.d=e
this.a=f},
bRt:function bRt(d){this.a=d},
bRv:function bRv(d,e){this.a=d
this.b=e},
bRu:function bRu(){},
bRw:function bRw(){},
bRx:function bRx(){},
bRy:function bRy(){},
bRz:function bRz(){},
bRA:function bRA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
BL:function BL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
amZ:function amZ(d,e,f,g,h,i,j,k){var _=this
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
doo:function doo(){},
dop:function dop(){},
dnY:function dnY(){},
dnD:function dnD(){},
dnE:function dnE(){},
dnF:function dnF(d,e){this.a=d
this.b=e},
dnG:function dnG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
do7:function do7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dnL:function dnL(){},
dnM:function dnM(){},
dnN:function dnN(){},
dnT:function dnT(){},
dnU:function dnU(){},
dnV:function dnV(){},
dnS:function dnS(d,e){this.a=d
this.b=e},
dnJ:function dnJ(d){this.a=d},
dnK:function dnK(d,e){this.a=d
this.b=e},
dnx:function dnx(){},
don:function don(d){this.a=d},
dnz:function dnz(d,e){this.a=d
this.b=e},
dnA:function dnA(d,e){this.a=d
this.b=e},
dnB:function dnB(){},
dnC:function dnC(d){this.a=d},
dn3:function dn3(d,e){this.a=d
this.b=e},
dn4:function dn4(d,e,f){this.a=d
this.b=e
this.c=f},
dn5:function dn5(d,e){this.a=d
this.b=e},
dn6:function dn6(){},
dn7:function dn7(d){this.a=d},
dnW:function dnW(d){this.a=d},
dnt:function dnt(d,e){this.a=d
this.b=e},
dnu:function dnu(d){this.a=d},
dnv:function dnv(d){this.a=d},
dnw:function dnw(d,e){this.a=d
this.b=e},
dnP:function dnP(d){this.a=d},
dnQ:function dnQ(d,e){this.a=d
this.b=e},
dnR:function dnR(d,e,f){this.a=d
this.b=e
this.c=f},
dns:function dns(d,e,f){this.a=d
this.b=e
this.c=f},
dnr:function dnr(d,e,f){this.a=d
this.b=e
this.c=f},
dnq:function dnq(){},
dno:function dno(d){this.a=d},
dnp:function dnp(d){this.a=d},
dnm:function dnm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnl:function dnl(d){this.a=d},
dnn:function dnn(){},
do6:function do6(d,e){this.a=d
this.b=e},
do3:function do3(d){this.a=d},
do4:function do4(d){this.a=d},
do5:function do5(d){this.a=d},
dna:function dna(d,e,f){this.a=d
this.b=e
this.c=f},
dn9:function dn9(d,e){this.a=d
this.b=e},
dn8:function dn8(d,e,f){this.a=d
this.b=e
this.c=f},
dnk:function dnk(d){this.a=d},
dnj:function dnj(d){this.a=d},
dnh:function dnh(){},
dni:function dni(){},
dng:function dng(d){this.a=d},
dne:function dne(d){this.a=d},
dnf:function dnf(d){this.a=d},
dnc:function dnc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnb:function dnb(d,e,f){this.a=d
this.b=e
this.c=f},
dnd:function dnd(d,e,f){this.a=d
this.b=e
this.c=f},
dnX:function dnX(d){this.a=d},
dnO:function dnO(d,e,f){this.a=d
this.b=e
this.c=f},
dog:function dog(d){this.a=d},
doh:function doh(d){this.a=d},
doe:function doe(d){this.a=d},
dof:function dof(d,e){this.a=d
this.b=e},
dod:function dod(d,e){this.a=d
this.b=e},
doc:function doc(){},
dob:function dob(d){this.a=d},
do2:function do2(d){this.a=d},
do1:function do1(d){this.a=d},
do0:function do0(d,e){this.a=d
this.b=e},
do_:function do_(d,e,f){this.a=d
this.b=e
this.c=f},
dny:function dny(d,e){this.a=d
this.b=e},
dnZ:function dnZ(){},
dnH:function dnH(d,e,f){this.a=d
this.b=e
this.c=f},
doa:function doa(d,e){this.a=d
this.b=e},
do8:function do8(d){this.a=d},
do9:function do9(d,e){this.a=d
this.b=e},
doj:function doj(d,e,f){this.a=d
this.b=e
this.c=f},
dok:function dok(){},
dol:function dol(d){this.a=d},
doi:function doi(d,e){this.a=d
this.b=e},
dom:function dom(d,e){this.a=d
this.b=e},
dnI:function dnI(d,e,f){this.a=d
this.b=e
this.c=f},
Ti:function Ti(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTS:function aTS(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIV:function cIV(d){this.a=d},
cIW:function cIW(d){this.a=d},
cIU:function cIU(d,e){this.a=d
this.b=e},
cIX:function cIX(d){this.a=d},
cIT:function cIT(){},
FR:function FR(d,e){this.c=d
this.a=e},
bXJ:function bXJ(d){this.a=d},
aLo:function aLo(d,e){this.b=d
this.a=e},
a0C:function a0C(d,e){this.c=d
this.a=e},
a0D:function a0D(d,e){this.c=d
this.a=e},
c29:function c29(d){this.a=d},
c2a:function c2a(d){this.a=d},
Ss:function Ss(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahp:function ahp(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
cdk:function cdk(d){this.a=d},
cdl:function cdl(d,e){this.a=d
this.b=e},
cdm:function cdm(d){this.a=d},
cdo:function cdo(d,e){this.a=d
this.b=e},
cdn:function cdn(d){this.a=d},
LF:function LF(d,e){this.a=d
this.b=e},
a8M:function a8M(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
aib:function aib(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
cgU:function cgU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cgT:function cgT(d){this.a=d},
cgV:function cgV(d){this.a=d},
cgI:function cgI(d,e){this.a=d
this.b=e},
cgJ:function cgJ(d){this.a=d},
cgH:function cgH(d,e){this.a=d
this.b=e},
ch9:function ch9(d,e){this.a=d
this.b=e},
cha:function cha(d,e){this.a=d
this.b=e},
cgW:function cgW(d,e){this.a=d
this.b=e},
cgX:function cgX(d,e){this.a=d
this.b=e},
cgY:function cgY(d){this.a=d},
ch1:function ch1(d,e){this.a=d
this.b=e},
ch2:function ch2(d,e,f){this.a=d
this.b=e
this.c=f},
ch3:function ch3(d,e){this.a=d
this.b=e},
ch4:function ch4(d){this.a=d},
ch_:function ch_(d){this.a=d},
ch0:function ch0(d){this.a=d},
cgZ:function cgZ(d){this.a=d},
cgS:function cgS(d,e,f){this.a=d
this.b=e
this.c=f},
cgR:function cgR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ch8:function ch8(d,e){this.a=d
this.b=e},
ch6:function ch6(d,e){this.a=d
this.b=e},
ch7:function ch7(d){this.a=d},
ch5:function ch5(d){this.a=d},
chd:function chd(){},
che:function che(d){this.a=d},
chf:function chf(d){this.a=d},
chg:function chg(d,e){this.a=d
this.b=e},
chc:function chc(d,e){this.a=d
this.b=e},
chh:function chh(){},
chj:function chj(d){this.a=d},
chi:function chi(d){this.a=d},
cgP:function cgP(){},
cgQ:function cgQ(d){this.a=d},
chk:function chk(){},
chb:function chb(d){this.a=d},
cgM:function cgM(d){this.a=d},
cgL:function cgL(d){this.a=d},
cgN:function cgN(d){this.a=d},
cgK:function cgK(d){this.a=d},
cgO:function cgO(d){this.a=d},
ajf:function ajf(d,e,f){this.c=d
this.d=e
this.a=f},
aOz:function aOz(){this.d=!1
this.c=this.a=null},
csz:function csz(d){this.a=d},
csy:function csy(d){this.a=d},
eRG(d,e,f){var w,v,u,t,s,r=E.dCH(d,e)
if(r==null)return null
w=E.ds(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
if(E.ds(s.a)===w)return s}return null},
ed8(d){var w,v,u="process",t=E.ds(d),s=A.a7(t," ","-")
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
eMp(d){var w
if(!x.f.b(d))return null
w=Am.dXz(J.cZ(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.cf(w.c,0,new C.dHH())===0?null:w},
e9W(d,e){var w,v=C.ed8(d),u=$.a2Z.H(0,v)
if(u!=null){$.a2Z.m(0,v,u)
return A.dC(u,x.I)}w=$.dSZ.h(0,v)
if(w==null){w=new C.dEu(e,d,v).$0()
$.dSZ.m(0,v,w)}return w},
eKr(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.q(e)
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
dEh(d,e,f,g){var w=0,v=A.l(x.a8),u,t
var $async$dEh=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.e9W(d,null),$async$dEh)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.eKr(t,e,f,g)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dEh,v)},
eIn(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.ds(e)
if(i.length===0)return D.Fd
w=A.a([],x.a)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.a
s=E.ds(t)
if(A.dp(s,i,0))w.push(new C.yg(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){q=u[r]
p=q.a
o=E.ds(p)
if(A.dp(o,i,0))w.push(new C.yg(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){l=o[m]
k=l.b
j=E.ds(k)
if(A.dp(j,i,0))w.push(new C.yg(t,p,k,l.a))
if(w.length>=80)return w}}}return A.c3(w,0,A.cw(80,"count",x.S),x.g).bm(0)},
dHH:function dHH(){},
dHG:function dHG(){},
dEu:function dEu(d,e,f){this.a=d
this.b=e
this.c=f},
yg:function yg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aZR(d,e,f){return C.eKD(d,e,f)},
eKD(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZR=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eLx(e)
p=$.ro()
o=A.a([A0.RF(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.ht(0,T.ta(n,o,m,m)),$async$aZR)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.am(k)
if(d.e!=null)d.a_(x.q).f.aJ(I.zP)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZR,v)},
e8a(d){var w,v=A.a7(d,"\u2014",",")
v=A.a7(v,"\u2013","-")
v=A.a7(v,"\u201c",'"')
v=A.a7(v,"\u201d",'"')
v=A.a7(v,"\u2018","'")
v=A.a7(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a7(v,w,"")},
eFW(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e8a(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dB(B.b.q(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eLx(b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.15 0.39 0.92",a9=null,b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.I)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dGL(s)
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
l.push(new A.oY([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dGM(),x.D).a3(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.et("")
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
a3=C.e8a(f)
a3=A.a7(a3,"\\","\\\\")
a3=A.a7(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a7(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fm.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.C6($.x7())
a5=new C.dGN(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.I)(a6),++u)a5.$1(B.b.aM(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.pW()},
H7:function H7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCf:function aCf(d){this.a=d},
bCs:function bCs(d){this.a=d},
bCt:function bCt(d,e){this.a=d
this.b=e},
bCr:function bCr(d){this.a=d},
O7:function O7(d,e){this.c=d
this.a=e},
aL9:function aL9(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
ca6:function ca6(d){this.a=d},
ca7:function ca7(d){this.a=d},
ca5:function ca5(d){this.a=d},
ca8:function ca8(d,e){this.a=d
this.b=e},
ca4:function ca4(d,e){this.a=d
this.b=e},
ca3:function ca3(d,e){this.a=d
this.b=e},
dGL:function dGL(d){this.a=d},
dGM:function dGM(){},
dGN:function dGN(d){this.a=d},
aZS(d,e,f){return C.eKE(d,e,f)},
eKE(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZS=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eLy(e)
p=$.ro()
o=A.a([A0.RF(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.ht(0,T.ta(n,o,m,m)),$async$aZS)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.am(k)
if(d.e!=null)d.a_(x.q).f.aJ(I.zP)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZS,v)},
e89(d){var w,v=A.a7(d,"\u2014",",")
v=A.a7(v,"\u2013","-")
v=A.a7(v,"\u201c",'"')
v=A.a7(v,"\u201d",'"')
v=A.a7(v,"\u2018","'")
v=A.a7(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a7(v,w,"")},
eFV(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e89(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dB(B.b.q(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eLy(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.57 0.25 0.05",a9=null,b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dGO(s)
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
m.push(new A.oY([k[0],i,k[2],k[3],k[4],l]))
l-=k[1]*0.45}if(m.length!==0)b4.push(m)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(o=0;o<b4.length;++o)v.push(5+o*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dGP(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(o=0;o<b4.length;){h.push(y.s+(v[o]+1)+" 0 R >>")
g=new A.et("")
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
a3=C.e89(f)
a3=A.a7(a3,"\\","\\\\")
a3=A.a7(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a7(a3,")","\\)")+") Tj ET\n"
g.a+=j}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fm.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.C6($.x7())
a5=new C.dGQ(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(o=0;o<h.length;o=n){a6.push(a4.gD(0))
n=o+1
a5.$1(""+n+" 0 obj\n"+h[o]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.I)(a6),++u)a5.$1(B.b.aM(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.pW()},
H8:function H8(d,e,f,g,h,i,j,k,l,m){var _=this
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
aCg:function aCg(d){this.a=d},
bCv:function bCv(d){this.a=d},
bCw:function bCw(d,e){this.a=d
this.b=e},
bCu:function bCu(d){this.a=d},
O8:function O8(d,e){this.c=d
this.a=e},
aLc:function aLc(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
caH:function caH(d){this.a=d},
caI:function caI(d){this.a=d},
caG:function caG(d){this.a=d},
caJ:function caJ(d,e){this.a=d
this.b=e},
caF:function caF(d,e){this.a=d
this.b=e},
caE:function caE(d,e){this.a=d
this.b=e},
caD:function caD(d,e){this.a=d
this.b=e},
caC:function caC(d,e){this.a=d
this.b=e},
dGO:function dGO(d){this.a=d},
dGP:function dGP(){},
dGQ:function dGQ(d){this.a=d},
aZT(d,e,f){return C.eKF(d,e,f)},
eKF(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZT=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eLz(e)
p=$.ro()
o=A.a([A0.RF(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.ht(0,T.ta(n,o,m,m)),$async$aZT)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.am(k)
if(d.e!=null)d.a_(x.q).f.aJ(I.zP)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZT,v)},
e88(d){var w,v=A.a7(d,"\u2014",",")
v=A.a7(v,"\u2013","-")
v=A.a7(v,"\u201c",'"')
v=A.a7(v,"\u201d",'"')
v=A.a7(v,"\u2018","'")
v=A.a7(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a7(v,w,"")},
eFU(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e88(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dB(B.b.q(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eLz(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9="0.25 0.38 0.07",b0=null,b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dGR(s)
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
k.push(new A.oY([p[0],i,p[2],p[3],p[4],j]))
j-=p[1]*0.45}if(k.length!==0)b4.push(k)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(o=0;o<b4.length;++o)v.push(5+o*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dGS(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(o=0;o<b4.length;){h.push(y.s+(v[o]+1)+" 0 R >>")
g=new A.et("")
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
a3=C.e88(f)
a3=A.a7(a3,"\\","\\\\")
a3=A.a7(a3,"(","\\(")
m="BT /"+m+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a7(a3,")","\\)")+") Tj ET\n"
g.a+=m}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fm.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.C6($.x7())
a5=new C.dGT(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(o=0;o<h.length;o=a7){a6.push(a4.gD(0))
a7=o+1
a5.$1(""+a7+" 0 obj\n"+h[o]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.I)(a6),++u)a5.$1(B.b.aM(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.pW()},
qI:function qI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vp:function vp(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i},
aCh:function aCh(d){this.a=d},
bCy:function bCy(d){this.a=d},
bCz:function bCz(d,e){this.a=d
this.b=e},
bCx:function bCx(d){this.a=d},
HY:function HY(d,e){this.c=d
this.a=e},
ahg:function ahg(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
caQ:function caQ(){},
caP:function caP(d){this.a=d},
caL:function caL(d){this.a=d},
caM:function caM(d,e){this.a=d
this.b=e},
caK:function caK(d,e){this.a=d
this.b=e},
caN:function caN(d,e){this.a=d
this.b=e},
caO:function caO(d){this.a=d},
caR:function caR(d){this.a=d},
caT:function caT(d,e,f){this.a=d
this.b=e
this.c=f},
caS:function caS(d){this.a=d},
caU:function caU(d){this.a=d},
caV:function caV(d,e){this.a=d
this.b=e},
caW:function caW(d){this.a=d},
caX:function caX(d){this.a=d},
caY:function caY(d,e,f){this.a=d
this.b=e
this.c=f},
dGR:function dGR(d){this.a=d},
dGS:function dGS(){},
dGT:function dGT(d){this.a=d},
e64(d,e,f,g,h,i,j,k){return new C.aS8(d,f,g,k,i,e,j,h,null)},
e59(d,e,f,g,h,i,j,k,l,m,n){return new C.aL7(e,f,g,n,d,i,j,m,k,l,h,null)},
aYc(d,e,f,g,h){var w=null,v=A.r(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a9,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.t(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.af,w,w,1/0)},
e6T(d){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<3;++w){v=d[w]
s.push(new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,u,B.i,u,0,A.a([A.t(u,u,B.h,u,u,new A.u(B.cK,u,u,u,u,u,B.ag),u,7,u,G.nf,u,u,u,7),B.ah,new A.aO(1,B.Q,A.d(v,u,u,u,u,u,D.pA,u,u,u),u)],t),u),u))}return C.aYc(X.Cf,D.Ll,B.hw,s,"Pegadinhas de prova")},
e6S(d,e,f,g){var w=null
return C.aYc(g,f,e,A.a([A.d(d,w,w,w,w,w,A.af(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.K,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a2U(d,e,f,g){return C.eDk(d,e,f,g)},
eDk(d,e,f,g){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a2U=A.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.ro()
p=A.a([A0.RF(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.ht(0,T.ta(o,p,n,n)),$async$a2U)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a2(l)
r=A.am(l)
if(d.e!=null)d.a_(x.q).f.aJ(I.zP)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a2U,v)},
e87(d){var w,v=A.a7(d,"\u2014",",")
v=A.a7(v,"\u2013","-")
v=A.a7(v,"\u201c",'"')
v=A.a7(v,"\u201d",'"')
v=A.a7(v,"\u2018","'")
v=A.a7(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a7(v,w,"")},
eFT(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e87(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dB(B.b.q(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eaZ(d){var w,v,u,t,s,r,q,p,o,n="0.08 0.37 0.45",m="0.98 0.98 0.98",l="0.12 0.16 0.22",k="1.00 0.95 0.95",j=A.a([],x.C)
for(w=d.length,v=x.R,u=x.s,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=new C.ahm("0.03 0.57 0.70",n,A.a([],v))
r.Dh(0,"SQ3R, CODIGO PENAL, ART. "+s.a,10,!0,n,null,0,92)
r.Dh(0,s.b,20,!0,n,null,6,46)
r.kz(0,"Texto da lei",11,!0,n,m,14)
r.kz(0,s.c,11,!1,l,m,4)
q=new C.dGW(r)
q.$3(1,"Explorar",A.a([s.d],u))
q.$4$numerado(2,"Perguntar",s.e,!0)
q.$3(3,"Ler",s.f)
q.$4$numerado(4,"Recitar sem olhar",s.r,!0)
q.$3(5,"Revisar",s.w)
r.kz(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",k,16)
for(p=s.x,o=0;o<3;++o)r.kz(0,"- "+p[o],11,!1,l,k,4)
r.kz(0,"Frase para guardar: "+s.y,11,!0,n,"0.93 0.99 1.00",14)
r.Dh(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
j.push(r)}return C.e8m(j)},
eaY(d){var w,v,u,t,s,r,q,p,o,n,m="0.62 0.09 0.30",l=null,k="0.98 0.98 0.98",j="0.12 0.16 0.22",i="0.99 0.95 0.97",h="1.00 0.95 0.95",g=A.a([],x.C)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new C.ahm("0.86 0.15 0.47",m,A.a([],v))
s.Dh(0,"TABELAS COMPARATIVAS, CODIGO PENAL, ART. "+t.a,10,!0,m,l,0,92)
s.Dh(0,t.b,20,!0,m,l,6,46)
s.kz(0,"Texto da lei",11,!0,m,k,14)
s.kz(0,t.c,11,!1,j,k,4)
r=t.d
q=t.e
s.kz(0,r+"  x  "+q,12,!0,m,i,16)
for(p=t.f,r+=": ",q+=": ",o=0;o<5;++o){n=p[o]
s.kz(0,n.a.toUpperCase(),11,!0,m,i,12)
s.kz(0,r+n.b,11,!1,j,l,4)
s.kz(0,q+n.c,11,!1,j,"1.00 0.98 0.92",4)}s.kz(0,"Conclusao da comparacao",12,!0,m,i,16)
s.kz(0,t.r,11,!1,j,i,4)
s.kz(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",h,16)
for(r=t.w,o=0;o<3;++o)s.kz(0,"- "+r[o],11,!1,j,h,4)
s.kz(0,"Frase para guardar: "+t.x,11,!0,m,i,14)
s.Dh(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",l,18,100)
g.push(s)}return C.e8m(g)},
e8m(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.bl)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.I)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.I)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aH(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.oY([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aH(s,p,o))}if(b2.length===0)b2.push(new A.aH(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.X
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dA5(),x.D).a3(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.et("")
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
o=C.e87(a0)
o=A.a7(o,"\\","\\\\")
o=A.a7(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a7(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fm.bF(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.n(0)+"endstream")}a6=new A.C6($.x7())
a7=new C.dA6(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.I)(a8),++u)a7.$1(B.b.aM(B.m.n(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.pW()},
Ha:function Ha(d,e,f,g,h,i,j,k,l,m){var _=this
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
jK:function jK(d,e,f){this.a=d
this.b=e
this.c=f},
H6:function H6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aCj:function aCj(d){this.a=d},
bCD:function bCD(d){this.a=d},
bCC:function bCC(d){this.a=d},
bCB:function bCB(d){this.a=d},
aCe:function aCe(d){this.a=d},
bCq:function bCq(d){this.a=d},
bCp:function bCp(d){this.a=d},
bCo:function bCo(d){this.a=d},
aS8:function aS8(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
czM:function czM(d,e){this.a=d
this.b=e},
Wo:function Wo(d,e){this.c=d
this.a=e},
bf6:function bf6(d,e){this.a=d
this.b=e},
Wn:function Wn(d,e){this.c=d
this.a=e},
bf1:function bf1(d,e){this.a=d
this.b=e},
bf0:function bf0(){},
aL7:function aL7(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.a=o},
c9J:function c9J(d){this.a=d},
ahm:function ahm(d,e,f){this.a=d
this.b=e
this.c=f},
dGW:function dGW(d){this.a=d},
dA5:function dA5(){},
dA6:function dA6(d){this.a=d},
dXZ(d,e,f,g){return new C.asE(g,e,f,d,null)},
asE:function asE(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b4k:function b4k(){},
b4l:function b4l(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b4j:function b4j(d){this.a=d}},D,Bn,G,Bo,Bp,A2,Bq,Ad,Br,H,V,Bs,Bt,Bu,Bv,Bw,Bx,By,P,Bz,At,A3,BA,BB,BC,Au,BD,BE
J=c[1]
A=c[0]
B=c[2]
Av=c[423]
Aw=c[459]
Ax=c[460]
Ay=c[600]
Az=c[461]
AA=c[463]
Ae=c[467]
AB=c[822]
AC=c[466]
W=c[603]
Af=c[918]
X=c[683]
Y=c[668]
A4=c[404]
Ag=c[992]
A5=c[387]
Ah=c[190]
AD=c[900]
Ai=c[991]
AE=c[180]
K=c[247]
M=c[261]
AF=c[791]
AG=c[515]
AH=c[628]
AI=c[630]
AJ=c[286]
AK=c[607]
AL=c[243]
AM=c[950]
AN=c[335]
AO=c[346]
AP=c[508]
AQ=c[443]
F=c[251]
A6=c[279]
AR=c[188]
AS=c[479]
A7=c[244]
AT=c[639]
AU=c[430]
A8=c[741]
Q=c[489]
Aj=c[601]
AV=c[737]
AW=c[458]
AX=c[579]
AY=c[425]
AZ=c[290]
B_=c[198]
A9=c[993]
Aa=c[408]
B0=c[728]
Ab=c[351]
Z=c[371]
Ak=c[734]
Al=c[815]
B1=c[580]
R=c[448]
B2=c[238]
N=c[186]
A_=c[455]
B3=c[157]
E=c[132]
I=c[817]
Am=c[151]
An=c[812]
S=c[252]
L=c[181]
B4=c[813]
B5=c[649]
A0=c[179]
O=c[820]
B6=c[426]
B7=c[512]
Ao=c[533]
Ap=c[331]
Aq=c[499]
B8=c[143]
B9=c[226]
Ba=c[542]
Bb=c[357]
Bc=c[507]
Bd=c[529]
Ar=c[368]
T=c[236]
Be=c[249]
Bf=c[435]
A1=c[212]
Bg=c[218]
Bh=c[227]
Bi=c[895]
Bj=c[834]
U=c[492]
As=c[981]
Bk=c[986]
Bl=c[780]
Ac=c[619]
Bm=c[216]
C=a.updateHolder(c[30],C)
D=c[990]
Bn=c[126]
G=c[656]
Bo=c[910]
Bp=c[464]
A2=c[901]
Bq=c[520]
Ad=c[163]
Br=c[446]
H=c[206]
V=c[480]
Bs=c[311]
Bt=c[487]
Bu=c[782]
Bv=c[229]
Bw=c[390]
Bx=c[783]
By=c[509]
P=c[422]
Bz=c[643]
At=c[147]
A3=c[468]
BA=c[398]
BB=c[941]
BC=c[200]
Au=c[199]
BD=c[396]
BE=c[410]
C.l4.prototype={
aE(){return A.a5(["area",this.a,"total",this.b],x.N,x.z)}}
C.aak.prototype={}
C.arR.prototype={}
C.b80.prototype={
gpX(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.IY.prototype={
gaq(){return this.a}}
C.bdx.prototype={
gpX(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.Xm.prototype={}
C.I1.prototype={
n(d){return this.a},
$ibu:1}
C.aEE.prototype={
CN(d,e){var w,v,u,t,s,r,q,p=A.a([],x.c0),o=new C.bRt(p)
for(w=A.V("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).iu(0,d),w=new A.o0(w.a,w.b,w.c),v=x.a0,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.O(q,"**")||B.b.O(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.tM(B.f,B.K))
else if(B.b.O(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.bYc(Ab.fx,"monospace"))
else if(B.b.O(q,"["))o.$2(B.b.Z(q,1,B.b.ck(q,"]")),e.Tw(Ab.fx,B.kJ))
else o.$2(B.b.Z(q,1,q.length-1),e.bYd(B.b8,B.bw))
u=r+s[0].length}o.$2(B.b.aC(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.af(b6,b6,B.eg,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a7(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.a6,s=x.T,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.q(p)
if(o.length===0){c2.push(B.N)
continue}n=A.V("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).bp(o)
if(n!=null){c2.push(new A.B(B.oD,new A.pu(new C.bRv(A.lq(n.b[2]),n),b6),b6))
continue}if(B.b.O(o,"|")&&B.b.cL(o,"|")){m=A.a([],t)
while(r<q){l=B.b.q(c4[r])
if(!B.b.O(l,"|")||!B.b.cL(l,"|"))break
k=A.G(new A.aa(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.bRw(),v),u)
if(!B.c.cH(k,new C.bRx()))m.push(k);++r}--r
if(m.length!==0){j=B.c.cf(m,0,new C.bRy())
q=B3.bK3(B.d0)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.am.j(0.16):B.J
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.CN(a0,g?c0.tM(B.f,B.K):c0)
e.push(new A.b7(D.aIU,new A.B(B.hc,A.eQ(new A.bq(b6,a0,b6,B.a7,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new N.k3(new A.u(f,b6,b6,b6,b6,b6,B.k),e))}c2.push(new A.B(B.m0,new A.JD(B.F,!1,b6,b6,b6,N.ZE(q,i,b6,By.WS,A_.rR),B.D,b6,b6),b6))}continue}i=A.V("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.deQ)
continue}if(B.b.O(o,"#")){a1=A.V("^#{1,6}",!0,!1,!1,!1).bp(o).b[0].length
q=A.V("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.q(A.a7(o,q,""))
if(c2.length!==0)if(J.A(B.c.gal(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.CN(a2,new A.o(!0,B.f,b6,b6,b6,b6,q*b9,B.K,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.O(0,i,0,7),A.eQ(new A.bq(b6,q,b6,B.a7,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.V(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.V("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bp(o)
a4=B.m.U(p.length-B.b.aWm(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(Br.ue,A.t(b6,b6,B.h,b6,b6,D.aJa,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.tM(B.am,B.K),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.V(b8,!0,!1,!1,!1)
q=A.h6(o,q,"",0)}q=b5.CN(q,c0)
c2.push(new A.B(new A.O(8+a4*2,0,0,5),new A.aV(B.F,B.d,B.e,B.n,b6,B.i,b6,0,A.a([new A.ab(i,b6,g,b6),new A.aO(1,B.Q,A.eQ(new A.bq(b6,q,b6,B.a7,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),b6),b6))}else if(B.b.O(o,">")){i=A.V("^>\\s?",!0,!1,!1,!1)
a5=B.b.q(A.h6(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.O(B.b.q(c4[a6]),">")))break
i=B.b.q(c4[a6])
g=A.V("^>\\s?",!0,!1,!1,!1)
a7=B.b.q(A.h6(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.V("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).bp(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.q(B.b.aC(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.al:B.am
b1=B.c.aP(c2,new C.bRz())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.azq
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ap(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.ak(D.bpN,b0,b6,b6,b6,20),Al.jN],c1))
e=b5.CN(a5,c0)
f.push(new A.aO(1,B.Q,A.eQ(new A.bq(b6,e,b6,B.a7,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.t(b6,new A.aV(B.F,B.d,B.e,B.n,b6,B.i,b6,0,f,b6),B.h,b6,b6,new A.u(i,b6,new A.br(B.z,B.z,B.z,new A.as(b0,4,B.C,-1)),new A.aC(g,g,g,g),b6,b6,B.k),b6,b6,q,Ao.kf,B.hy,b6,b6,1/0))}else{b2=A.V("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).bp(o)
if(b2!=null&&!B.b.O(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.q(i)
q=q[2]
q.toString
i=new A.ap(10,10)
b4=new A.as(B.d0,1,B.C,-1)
c2.push(A.t(b6,new A.pu(new C.bRA(b5,b3,c0,B.b.q(q)),b6),B.h,b6,b6,new A.u(B.f.j(0.035),b6,new A.br(b4,b4,b4,b4),new A.aC(i,i,i,i),b6,b6,B.k),b6,b6,b6,B.bU,Bi.D0,b6,b6,1/0))}else{q=b5.CN(o,c0)
c2.push(new A.B(B.bU,A.eQ(new A.bq(b6,q,b6,B.a7,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b7(AH.pV,AR.dQf(A.x(c2,B.n,b6,B.d,B.e,0,B.i)),b6)}}
C.BL.prototype={
K(){return new C.amZ(D.cue,D.abW,An.Fa,S.bk,S.bk,D.Fd,B.q,new A.cj(B.aW,$.ay()))}}
C.amZ.prototype={
gajh(){var w=this.dx
return w==null?this.dx=new A.e8(0,!0,null,null,null,A.a([],x.F),$.ay()):w},
gafG(){var w=this.dy
return w==null?this.dy=A.kg(!0,null,!0,!0,null,null,!1):w},
ga08(){var w=this.fr
return w==null?this.fr="todos":w},
gyH(){var w=this.fx
return w==null?this.fx=B4.Qs:w},
gaHB(){var w,v,u,t,s=A.a([],x.t)
for(w=J.aj(this.w);w.t();){v=w.gC(w)
u=J.P(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.q(J.a3(t))
if((t==null?"":t).length===0)u=C.nt(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.q(J.a3(u))
u=C.nt(u==null?"":u)===C.nt(this.a.d)}if(u)s.push(v)}return s},
gaLJ(){return J.kE(this.d,0,new C.doo())},
gbQc(){return J.kE(this.f,0,new C.dop())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gaxm()
v.cx=w
v.cy.sd2(0,w)}v.Bv()
v.v2()},
p(){var w=this,v=w.db
if(v!=null)v.T(0)
v=w.cy
v.a1$=$.ay()
v.Y$=0
v=w.dx
if(v!=null)v.p()
v=w.dy
if(v!=null)v.p()
w.a5()},
Ch(d){return this.bzO(d)},
bzO(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$Ch=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$Ch)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=S.bk
w=1
break}p=J.fv(x.j.a(B.U.bA(0,q,null)),x.f)
p=A.f3(p,new C.dnY(),p.$ti.i("K.E"),x.P)
p=A.G(p,A.N(p).i("K.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=S.bk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ch,v)},
v2(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$v2=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=Am.dTK().bZ(new C.dnD())
m=t.Ch("resumos:favoritos")
l=t.Ch("resumos:recentes")
k=A1.GC("resumos").bZ(new C.dnE())
w=3
return A.b(n,$async$v2)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dnF(t,j))
w=4
return A.b(m,$async$v2)
case 4:s=e
w=5
return A.b(l,$async$v2)
case 5:r=e
w=6
return A.b(k,$async$v2)
case 6:q=e
w=7
return A.b(L.qX("resumo_"+C.nt(t.a.d)),$async$v2)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dnG(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Sj(),$async$v2)
case 11:w=9
break
case 10:o=t.cx
if(B.b.q(o).length!==0)t.Hv(o)
case 9:case 1:return A.j(u,v)}})
return A.k($async$v2,v)},
CE(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$CE=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Ch("resumos:favoritos"),$async$CE)
case 3:s=e
w=4
return A.b(t.Ch("resumos:recentes"),$async$CE)
case 4:r=e
w=5
return A.b(A1.GC("resumos"),$async$CE)
case 5:q=e
w=6
return A.b(L.qX("resumo_"+C.nt(t.a.d)),$async$CE)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.do7(t,s,r,q,p))
case 1:return A.j(u,v)}})
return A.k($async$CE,v)},
az4(d){var w=J.dl(this.gyH()),v=x.c,u=v.i("eL<K.E,c>")
return A.cm(new A.eL(new A.R(new A.e_(w.ee(w,new C.dnL()).dL(0,new C.dnM(),x.d),v),d,v.i("R<K.E>")),new C.dnN(),u),u.i("K.E")).a},
bp_(d){var w=J.dl(this.gyH()),v=x.c,u=v.i("eL<K.E,c>")
return A.cm(new A.eL(new A.R(new A.e_(w.ee(w,new C.dnT()).dL(0,new C.dnU(),x.d),v),d,v.i("R<K.E>")),new C.dnV(),u),u.i("K.E")).a},
aB4(d,e){return this.bp_(new C.dnS(E.ds(d),E.ds(e)))},
az2(d){return this.az4(new C.dnJ(E.ds(d)))},
az3(d,e){return this.az4(new C.dnK(E.ds(d),E.ds(e)))},
I9(d,e,f){return this.bzG(d,e,f,f.i("L<0>?"))},
bzG(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$I9=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$I9)
case 7:r=i
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dt(x.j.a(B.U.bA(0,q,null)),x.P)
n=A.N(o).i("@<aU.E>").cp(f).i("aa<1,2>")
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
return A.k($async$I9,v)},
CM(d,e){return this.bs1(d,e)},
bs1(d,e){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o
var $async$CM=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bl(),$async$CM)
case 6:s=g
w=7
return A.b(s.aQ("String",d,B.U.bi(e,null)),$async$CM)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.am(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$CM,v)},
gaxm(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.R(v,new C.dnx(),x.bR).a3(0," ")},
bKd(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.ds(d.a+" "+w+" "+v+" "+d.gaq())
v=A.V("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.ds(w==null?"":w)
w=r.a.ay
s=E.ds(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.ds(w==null?"":w))}return w},
Sj(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Sj=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.Hv(t.gaxm()),$async$Sj)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a_(s).i("R<1>")
q=A.G(new A.R(s,t.gbKc(),r),r.i("K.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.Bg(B.c.gN(q)),$async$Sj)
case 6:w=1
break
case 5:t.l(new C.don(t))
case 1:return A.j(u,v)}})
return A.k($async$Sj,v)},
Bv(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Bv=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.I9("resumos_areas_cache_v1",C.ecq(),x.U),$async$Bv)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dnz(r,n))
t=5
r.a.toString
w=8
return A.b(C.aZu(),$async$Bv)
case 8:q=e
if(r.c==null){w=1
break}if(J.bG(q)){p=A.aR("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dnA(r,q))
p=J.bC(q,new C.dnB(),x.P)
p=A.G(p,p.$ti.i("at.E"))
w=9
return A.b(r.CM("resumos_areas_cache_v1",p),$async$Bv)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dnC(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bv,v)},
pb(d){return this.b8k(d)},
b8k(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$pb=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.e9W(d,null)
r.cy.co(0,B.c3)
r.l(new C.dn3(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.I9(p,E.ecr(),x.bg),$async$pb)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.dCH(r.f,d)
if(o!=null||n!=null)r.l(new C.dn4(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.aqr(d),$async$pb)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bG(q)){p=A.aR("Temas vazios.")
throw A.y(p)}r.l(new C.dn5(r,q))
m=J.bC(q,new C.dn6(),x.P)
m=A.G(m,m.$ti.i("at.E"))
w=9
return A.b(r.CM(p,m),$async$pb)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.dn7(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$pb,v)},
bp5(){this.cy.co(0,B.c3)
this.l(new C.dnW(this))},
bKn(d){var w,v=this
v.l(new C.dnt(v,d))
w=v.db
if(w!=null)w.T(0)
if(v.z!=null)return
if(B.b.q(d).length===0){v.l(new C.dnu(v))
return}v.l(new C.dnv(v))
v.db=A.cz(B.kb,new C.dnw(v,d))},
Hv(d){return this.boy(d)},
boy(a5){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Hv=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.eIn(r.f,a5)
a1=E.ds(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.aj(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.ds(g)
if(A.dp(f,a1,0)&&!B.c.aP(a0,new C.dnP(h)))a3.push(new C.yg(g,null,null,""))}a3=A.G(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dnQ(r,q))
t=4
w=7
return A.b(C.dDQ(a5),$async$Hv)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bG(p)){w=1
break}o=A.au(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.I)(a3),++e){n=a3[e]
h=E.ds(n.a)
g=n.b
g=E.ds(g==null?"":g)
f=n.c
J.bi(o,h+"|"+g+"|"+E.ds(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.aj(p);o.t();){k=o.gC(o)
a2=E.ds(k.b)
a3=E.ds(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.ds(i==null?"":i)
if(J.bi(m,j))J.bi(l,new C.yg(k.b,k.c,k.d,k.a))}r.l(new C.dnR(r,q,l))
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
return A.k($async$Hv,v)},
J1(d,e){return this.ba7(d,e)},
ba7(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$J1=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dk(B.J,null,new C.dns(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$J1)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.rD(s,!1),$async$J1)
case 4:case 1:return A.j(u,v)}})
return A.k($async$J1,v)},
H3(d){return this.bjr(d)},
bjr(a7){var w=0,v=A.l(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$H3=A.h(function(a8,a9){if(a8===1){s.push(a9)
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
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$H3)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dEh(a4,i,h,j),$async$H3)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaW4()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.b9(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hz(i,a4,j,h,f,e,d,a0,a1,a2)
w=1
break}t=2
w=6
break
case 4:t=3
a5=s.pop()
o=A.a2(a5)
n=A.am(a5)
w=6
break
case 3:w=2
break
case 6:r.a.toString
t=13
a4=a7.d
if(a4==null)a4=""
w=16
return A.b(C.dEJ(a7.b,a7.a,a4,a7.c),$async$H3)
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
l=A.a2(a6)
k=A.am(a6)
w=15
break
case 12:w=2
break
case 15:u=a7
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$H3,v)},
rD(d,e){return this.b9W(d,e)},
Yu(d){return this.rD(d,!0)},
b9W(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$rD=A.h(function(f,g){if(f===1){s.push(g)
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
A.lU(null,null,!1,null,new C.dno(d),m,null,!0,x.H)
w=8
return A.b(q.H3(d),$async$rD)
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
return A.b(A.lU(null,null,!0,null,new C.dnp(d),m,null,!0,x.cB),$async$rD)
case 11:n=g
w=J.A(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.rD(d,e),$async$rD)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.Yq(o,e),$async$rD)
case 15:w=16
return A.b(q.CE(),$async$rD)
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
return A.k($async$rD,v)},
Bf(d){return this.b9U(d)},
b9U(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$Bf=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=J.P(d)
r=E.it(s.h(d,"id"))
q=E.it(s.h(d,"area"))
p=E.it(s.h(d,"tema"))
s=E.it(s.h(d,"subtema")).length===0?null:E.it(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.pb(q),$async$Bf)
case 5:w=1
break
case 4:w=6
return A.b(t.Yu(new E.hz(r,q,p,s,null,null,null,null,null,null)),$async$Bf)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Bf,v)},
Bg(d){return this.b9V(d)},
b9V(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.Yu(new E.hz(d.d,d.a,t,s,null,null,null,null,null,null)),$async$Bg)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.J1(s,t),$async$Bg)
case 9:w=7
break
case 8:w=10
return A.b(u.pb(t),$async$Bg)
case 10:case 7:case 3:return A.j(null,v)}})
return A.k($async$Bg,v)},
Yq(d,e){return this.b9u(d,e)},
b9u(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$Yq=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ac(s,B.Y,x.w).w
t=u.c
t.toString
w=2
return A.b(B9.GJ(B.B.j(0.8),!0,"Fechar resumo",t,new C.dnm(u,s.a.a>=1024,d,e),new C.dnn(),B.kb,x.H),$async$Yq)
case 2:return A.j(null,v)}})
return A.k($async$Yq,v)},
A(d){var w=null,v=this.z
return A.t(w,v==null?this.bOO(d):this.bP_(d,v),B.h,B.M,w,w,w,w,w,w,w,w,w,w)},
bPB(){switch(this.a.d){case"cornell":var w=D.dCF
break
case"feynman":w=D.dD3
break
case"sq3r":w=D.dDt
break
case"comparativas":w=D.dBU
break
case"fluxograma":w=D.dDb
break
default:w=D.dB_
break}return w},
bFf(d){var w=this,v=C.k8(w.a.d),u=w.bPB(),t=w.gafG(),s=BC.a3d(null,w.gb90(),new C.do3(w),new C.do4(w))
s=A.G(A.c3(s,0,A.cw(3,"count",x.S),A.a_(s).c),x.c3)
s.push(new A.d0([B.d1,"Conclu\xeddos",new C.do5(w),!1]))
s.push(new A.d0([B.f8,"Estat\xedsticas",w.gb92(),!1]))
return Bm.IM(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaIx(),new C.do6(w,d),u.a,u.b)},
acw(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aH("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.Cw(w.d)+").",B.d1)
break
case"recentes":w=new A.aH("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.Cw(w.d)+").",B.dY)
break
default:w=new A.aH("Favoritos","Resumos guardados neste m\xe9todo ("+C.Cw(w.d)+").",B.cT)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.ad(w,!1).ai(A.ng(new C.dna(v,this,d),x.H))},
b93(){var w=this.c
w.toString
A.ad(w,!1).ai(A.ng(new C.dnk(this),x.H))},
ahU(d,e,f){var w=null,v=A.r(16)
return A.a0(A.t(w,A.x(A.a([A.ak(d,AZ.bE,w,w,w,21),B.ak,A.d(E.vg(e),w,w,w,w,w,P.awG,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.e7l,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.x,w,w,v,w,w,B.k),w,w,w,w,Av.MA,w,w,w),1)},
b91(){var w,v=this
v.fy=Ad.Qf("resumo_"+C.nt(v.a.d))
w=v.c
w.toString
A.ad(w,!1).ai(A.ng(new C.dng(v),x.H))},
bqd(d,e,f,g,h,i){var w=null,v=A.ac(d,B.Y,x.w).w,u=A.aS(A.t(w,w,B.h,w,w,new A.u(B.f.j(0.22),w,w,A.r(999),w,w,B.k),w,6,w,w,w,w,w,48),w,w,w),t=A.t(w,w,B.h,w,w,new A.u(e,w,w,A.r(999),w,w,B.k),w,22,D.fd7,w,w,w,w,4),s=A.ak(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,Bd.wp,w,w,w)],r)
B.c.v(q,A.a([B.aD,A.d(h,w,w,w,w,w,B.bA,w,w,w)],r))
return A.cg(!0,A.t(w,A.dE(A.x(A.a([u,B.L,A.M(A.a([t,B.ah,s,Al.jN,A.a0(A.x(q,B.n,w,B.d,B.e,0,B.i),1),A.b6(w,w,w,w,B0.Ef,w,w,new C.dnX(d),w,w,w,w,w)],r),B.j,w,B.d,B.e,0,w,w),B.Z,f],r),B.ax,w,B.d,B.e,0,B.i),w,B.D,w,w,w,w,!1,B.A),B.h,w,new A.aD(0,1/0,0,v.a.b*0.88),D.aKm,w,w,w,B.fj,Bj.Da,w,w,w),B.X,!1)},
ajb(d,e){var w=null,v=x.p,u=A.a([D.brs,B.Z,A.d(d,w,w,w,w,w,B.eJ,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.L,A.fy(B.cQ,w,e,A.hw(w,w,w,w,w,w,w,w,w,Ab.fx,w,w,w,w,w,D.aHD,w,w,w,w))],v))
return new A.B(I.Mx,A.x(u,B.j,w,B.d,B.e,0,B.i),w)},
RQ(d){return this.ajb(d,null)},
bks(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.fn(n.gaHB()),k=l==null,j=k?"Direito Constitucional":E.it(J.w(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.P(l)
w=E.it(k.h(l,"subtema")).length===0?E.it(k.h(l,"tema")):E.it(k.h(l,"subtema"))}k=A.r(16)
v=A.r(16)
u=A.a([C.k8(n.a.d).a.j(0.2),C.k8(n.a.d).a.j(0.05)],x.Y)
t=A.r(16)
s=A.dL(AY.tp,new A.ab(76,88,new C.FR(j,m),m),B.a3,m)
r=n.a.d
q=x.p
r=A.M(A.a([A.ak(B.kn,C.k8(r).b,m,m,m,12),AO.iH,A.a0(A.df(B.ab,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.af(m,m,C.k8(r).b,m,m,m,m,m,m,m,m,10,m,m,B.K,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),B.h,B.aU),1)],q),B.j,m,B.d,B.e,0,m,m)
p=A.d(w,m,1,B.w,m,m,P.avJ,m,m,m)
o=n.a.d
return A.aY(!1,B.G,!0,k,A.aB(!1,v,!0,A.vT(A.M(A.a([s,B6.zM,A.a0(A.x(A.a([r,B.cD,p,B.cD,A.M(A.a([A.t(m,m,B.h,m,m,new A.u(C.k8(o).b,m,m,m,m,m,B.ag),m,6,m,m,m,m,m,6),B.aS,A.a0(A.d(j,m,1,B.w,m,m,A.af(m,m,C.k8(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.a_,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.j,m,B.d,B.e,0,m,m)],q),B.n,m,B.ap,B.e,0,B.i),1),new A.B(P.a_t,A.ak(B.kk,C.k8(n.a.d).b,m,m,m,28),m)],q),B.j,m,B.d,B.e,0,m,m),m,new A.u(m,m,m,t,m,new A.aZ(B.ab,B.aG,B.R,u,m,m),B.k),88,m,m),m,!0,m,m,m,m,D.fam,m,m,m,m,m,m,new C.dnO(n,l,j),m,m,m,m,m,m,m),B.h,B.J,0,m,m,m,m,m,B.T)},
bOO(d){var w,v,u,t,s,r=this,q=null,p=A.ac(d,B.Y,x.w).w.a.a>=1024?32:16,o=B.b.q(r.cx).length===0,n=r.gajh(),m=r.bFf(d),l=x.p,k=A.a([],l)
if(o)B.c.v(k,A.a([r.bks(),AJ.d7],l))
if(!o)k.push(r.bKg())
else if(r.Q&&J.bG(r.d))k.push(A5.uq)
else if(r.ch)k.push(r.ajb("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbhh()))
else if(J.bG(r.d))k.push(r.RQ("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=r.bM2()
v=r.a
u=v.Q
t=C.k8(v.d)
s=v.z
v=v.y==null?q:new C.dog(r)
u=A.a([w,B.bn,new A.HP(v,s,t.a,u,B.Pc,q)],l)
if(C.nt(r.a.d)==="conceituais")B.c.v(u,A.a([B.bn,r.bM4()],l))
if(r.a.d==="cornell")B.c.v(u,A.a([B.bn,D.dJn],l))
if(r.a.d==="feynman")B.c.v(u,A.a([B.bn,D.dJC],l))
if(r.a.d==="fluxograma")B.c.v(u,A.a([B.bn,D.dJD],l))
if(r.a.d==="sq3r")B.c.v(u,A.a([B.bn,D.dJE],l))
if(r.a.d==="comparativas")B.c.v(u,A.a([B.bn,D.dJm],l))
B.c.v(o,u)
B.c.v(k,o)}o=A.bo(!0,q,A.a([m,new A.B(new A.O(p,14,p,48),A.aS(new A.b7(A8.o9,A.x(k,B.ax,q,B.d,B.e,0,B.i),q),q,q,q),q)],l),n,q,B.X,q,q,B.A,!1)
n=r.gajh()
return new A.aN(B.V,q,B.a0,B.t,A.a([o,C.dXZ("resumos",C.k8(r.a.d).a,new C.doh(r),n)],l),q)},
bM4(){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.ecp(w)!=null){v=C.ecp(w)
v.toString
m.push(v)}u=new A.R(m,new C.doe(this),x.bI).gD(0)
v=m.length
t=v===0?0:u/v
s=this.a.d
r=C.k8(s)
q=B.l.ac(t*100)
p=x.p
q=A.a([new H.oW("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aO,r.a,n),B.y,new Ah.ya(""+u+" de "+v+" conclu\xeddos",t,C.k8(s).a,q,n,n,n,D.f9o,D.ffA),B.y],p)
for(v=m.length,o=0;o<m.length;m.length===v||(0,A.I)(m),++o)B.c.v(q,A.a([new A.e5(new C.dof(this,m[o]),n),B.Z],p))
return A.x(q,B.n,D.fca,B.d,B.e,0,B.i)},
bM2(){var w,v,u=this,t=null,s=u.c
s.toString
A.ac(s,B.Y,x.w).toString
s=u.a.d
w=C.k8(s)
v=C.k8(s)
s=C.k8(s).a.tJ()>0.45?B.M:B.f
return A.x(A.a([new A.wz("\xc1reas do Direito",A.ct(B.Ir,D.ffM,u.gbBT(),A.bU(v.a,t,t,t,t,s,t,B.mB,B.dX,t,new A.bf(A.r(999),B.z),t,B.iE,B.U0)),w.a,t),B.y,new A.ab(t,164,Be.fV(!0,180,t,new C.dob(u),J.aq(u.d),D.f5P,t,B.ef,t,B.F,new C.doc(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.i)},
bBU(){var w=null,v=this.c
v.toString
A.dk(B.J,w,new C.do2(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
bgG(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ac(n,B.Y,x.w).w
w=d.a
C.aYV(w)
v=E.ds(w)
v=A.a7(v," ","-")
u=A.r(18)
n=n.a.a>=1024?176:148
t=A.r(18)
s=A.d(w,o,2,B.w,o,o,D.e5p,o,o,o)
r=d.b
q=E.vg(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.aY(!1,B.G,!0,o,A.aB(!1,u,!0,A.t(o,new A.aN(B.V,o,B.c1,B.t,A.a([new C.FR(w,o),D.b0q,new A.B(B.bf,A.x(A.a([B.bH,s,B.ad,A.d(q+" "+r,o,1,o,o,o,D.dZl,o,o,o)],p),B.n,o,B.d,B.e,0,B.i),o)],p),o),B.a3,o,o,new A.u(o,o,o,t,I.a8j,o,B.k),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.dny(this,d),o,o,o,o,o,o,o),B.h,B.J,0,o,o,o,o,o,B.T)},
bAq(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dl(k.gyH()),w=w.gS(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.zw(t)!=null)f.push(A.a5(["id",C.zw(t).a,"area",C.zw(t).b,"tema",C.zw(t).c,"subtema",C.zw(t).d],v,u))}}r=new A.aa(f,new C.dnZ(),x.M).dd(0)
if(h)q=f
else if(i){f=A.G(f,x.P)
if(C.nt(k.a.d)==="conceituais")for(w=J.aj(k.r);w.t();){v=w.gC(w)
u=J.w(v,"id")
u=u==null?j:B.b.q(J.a3(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaHB()
q=f}p=C.nt(k.a.d)==="conceituais"?k.y:B.q
o=E.ds(a0)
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
w=E.ds(v+" "+u+" "+w)
if(A.dp(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gby(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.RQ(g))}else{w=n.length
if(w===0)f.push(k.RQ("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.I)(n),++m)B.c.v(f,A.a([k.bhP(n[m],e,h,i),R.fc],g))}if(i&&p.gby(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(Ap.m1,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.bA,j,j,j),j))}return A.x(f,B.ax,j,B.d,B.e,0,B.i)},
bhP(d,e,f,g){var w,v,u=null,t=J.P(d),s=E.it(t.h(d,"area")),r=E.it(t.h(d,"subtema")).length===0?E.it(t.h(d,"tema")):E.it(t.h(d,"subtema"))
t=E.it(t.h(d,"tema"))
w=C.k8(this.a.d)
if(f)v=B.d1
else v=g?B.c8:B.dY
return H.ot(u,u,f,w.a,!0,u,v,u,new C.dnH(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.M(A.a([A.dL(A.r(8),new A.ab(34,44,new C.FR(s,u),u),B.a3,u),B.P,D.AD,V.oY],x.p),B.j,u,B.d,B.H,0,u,u))},
bKg(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return A5.uq
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.azw,q,q,q,q,Ai.Uf,q,q,q),B.y],w))
v.push(r.RQ("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.x(v,B.ax,q,B.d,B.e,0,B.i)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.azw,q,q,q,q,Ai.Uf,q,q,q),B.Z],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,Q.eY,q,q,q))
v.push(B.Z)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([new A.e5(new C.doa(r,u[s]),q),R.fc],w))
return A.x(v,B.ax,q,B.d,B.e,0,B.i)},
bhw(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.az2(p),n=d.b,m=n===0?0:B.l.U(o/n,0,1),l=E.ds(p)
l=A.a7(l," ","-")
w=B.b.aM(B.m.n(e+1),2,"0")
v=E.vg(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.l.ac(m*100)+"%"
t=C.k8(this.a.d)
s=C.aYV(p)
r=A.M(A.a([A.dL(A.r(8),new A.ab(34,44,new C.FR(p,q),q),B.a3,q),B.P,D.AD,V.oY],x.p),B.j,q,B.d,B.H,0,q,q)
return H.ot(q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bP_(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ac(d,B.Y,x.w).w.a.a>=1024?32:16,n=C.ebM(B.b.q(q.cx)),m=J.bO(q.e,new C.doj(q,n,e)),l=A.G(m,m.$ti.i("K.E")),k=J.kE(q.e,0,new C.dok()),j=q.az2(e),i=k===0?0:B.l.U(j/k,0,1)
m=C.Cw(q.a.d)
w=J.aq(q.e)
v=J.aq(q.e)===1?"tema":"temas"
u=E.vg(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.M(A.a([new A.dK(q.gbp4(),"Voltar",p),B.W,A.a0(new H.oW(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.aYV(e).b,C.k8(q.a.d).a,p),1)],s),B.j,p,B.d,B.e,0,p,p)
u=E.vg(k)
v=B.l.ac(i*100)
w=q.a.d
w=A.t(p,A.aS(new A.b7(A8.o9,A.x(A.a([t,B.aa,new Ah.ya(""+j+" de "+u+" conclu\xeddos neste m\xe9todo",i,C.k8(w).a,v,p,p,p,D.f6j,D.f7X),B.y,Au.vw(D.f6K,p,q.cy,C.k8(w).a,"Buscar tema ou t\xf3pico",q.gafG(),q.gaIx(),p),B.y,new AE.HT(q.ga08(),C.k8(q.a.d).a,new C.dol(q),Bl.FB,"resumos-temas-filtro",p)],s),B.ax,p,B.d,B.e,0,B.i),p),p,p,p),B.h,B.M,p,p,p,p,p,p,new A.O(o,12,o,12),p,p,p)
v=A.a([],s)
if(q.Q&&J.bG(q.e))v.push(A5.uq)
else if(q.ch)v.push(q.ajb("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dom(q,e)))
else if(l.length===0){if(n.length!==0)m="Nenhum tema com esse nome."
else if(q.ga08()==="concluidos")m="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else m=q.ga08()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
v.push(q.RQ(m))}else for(r=0;r<l.length;++r)B.c.v(v,A.a([q.bhR(l[r],e,r),R.fc],s))
return A.x(A.a([w,A.a0(A.bo(!0,p,A.a([A.aS(new A.b7(A8.o9,A.x(v,B.ax,p,B.d,B.e,0,B.i),p),p,p,p)],s),p,p,new A.O(o,16,o,48),p,p,B.A,!1),1)],s),B.j,p,B.d,B.e,0,B.i)},
bhR(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.az3(e,l),j=n.aB4(e,l),i=d.c,h=i===0?0:B.l.U(k/i,0,1),g=E.ds(l)
g=A.a7(g," ","-")
w=B.b.aM(B.m.n(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.k8(n.a.d)
r=C.aYV(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a3M,B.P],p))
o.push(A.dL(A.r(8),new A.ab(34,44,new C.FR(e,m),m),B.a3,m))
o.push(B.P)
o.push(D.AD)
o.push(V.oY)
return H.ot(m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.dnI(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.M(o,B.j,m,B.d,B.H,0,m,m))}}
C.Ti.prototype={
K(){return new C.aTS(new A.cj(B.aW,$.ay()))},
bWx(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.aTS.prototype={
p(){var w=this.d
w.a1$=$.ay()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s=this,r=null,q=A.ac(d,B.Y,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.f1(r,B.M,r,r,r,r,B.ns,A.fg(new A.z("resumos-atalho-voltar-"+o,n),new C.cIV(d)),64,r,A.M(A.a([A.ak(p.f,p.r,r,r,r,24),B.ah,A.a0(A.d(p.d,r,1,B.w,r,r,BD.Ic,r,r,r),1)],m),B.j,r,B.d,B.e,0,r,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,BE.Ig,r,r,r),B.L],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([Au.vw(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cIW(s),r),B.L],m))}w.push(s.a.bWx(d,s.e,new C.cIX(s)))
return A.by(p,B.M,A.bo(!0,r,w,r,r,new A.O(q,12,q,110),r,r,B.A,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.FR.prototype={
A(d){var w=null,v=this.c
return A.bz(w,w,w,new A.fm(!0,A.dq(new C.bXJ(C.aYV(v))),w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a8,w)}}
C.aLo.prototype={
aK(d,e){var w,v,u,t,s,r,q,p,o
$.aG()
w=A.b3()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bL(new A.v(q,t),new A.v(q,s),w)}t=v*0.82
s=$.aG()
p=A.b3()
p.r=B.f.j(0.1).gB(0)
d.b0(new A.v(t,u*0.16),v*0.34,p)
o=new A.bW(s.r,B.aq,null,null,A.a([],x.v))
o.L(new A.cR(-v*0.2,u))
o.L(new A.bj(v*0.55,0))
o.L(new A.bj(t,0))
o.L(new A.bj(v*0.08,u))
o.L(new A.dP())
t=A.b3()
t.r=B.f.j(0.07).gB(0)
d.bt(o,t)
u-=3
t=A.b3()
t.r=A.aI(this.b,B.f,0.35).gB(0)
d.dj(new A.ae(0,u,0+v,u+3),t)},
cK(d){return!d.b.u(0,this.b)}}
C.a0C.prototype={
A(d){var w=null,v=A.ac(d,B.Y,x.w).w.a.a,u=A.r(20),t=v<420?v-96:340
return A7.ny(w,B.x,new A.ab(t,w,A.x(A.a([Ak.Ka,B.L,A.d(this.c.gaq(),w,3,B.w,w,w,AM.I0,B.I,w,w),B.ak,D.eg9],x.p),B.j,w,B.d,B.H,0,B.i),w),D.fez,new A.bf(u,B.z),w)}}
C.a0D.prototype={
A(d){var w=null,v=A.r(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,Bu.Ii,w,w,w)
return A7.ny(A.a([A.dw(AK.AB,w,w,w,new C.c29(d),w,w),A.ct(B.cQ,D.fbK,new C.c2a(d),A.bU(B.am,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.x,u,D.fcu,new A.bf(v,B.z),D.enI)}}
C.Ss.prototype={
K(){return new C.ahp(D.abX)},
hb(){return this.f.$0()}}
C.ahp.prototype={
a2(){this.a7()
this.RP()},
RP(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$RP=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cdk(r))
t=4
w=7
return A.b(r.a.hb(),$async$RP)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.cdl(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$RP,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bG(l.d)){w=A.ac(d,B.Y,x.w).w
if(l.e)v=Bt.a16
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.eJ,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.aa,A.fy(B.cQ,k,l.gbKp(),k)],v))
v=A.x(u,B.j,k,B.d,B.H,0,B.i)}return A.t(k,new A.B(I.Mx,v,k),B.h,k,new A.aD(0,1/0,0,w.a.b*0.88),D.aKs,k,k,k,k,k,k,k,k)}w=l.a
v=C.nt(w.e)
w=w.d
u=A.a([],x.n)
for(t=J.aj(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.aa(A.a([p,o,n,m?"":q],s),A.ead(),r).a3(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new Ad.kN(p,q,o.c+" \xb7 "+C.Cw(o.e),!0))}return new Ad.vN(w,"resumo_"+v,u,new C.cdo(l,d),k)}}
C.LF.prototype={
R(){return"_MetodoResumo."+this.b}}
C.a8M.prototype={
K(){return new C.aib(D.AW,D.d5Y)}}
C.aib.prototype={
ga39(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.ta
break
case"feynman":w=D.tb
break
case"sq3r":w=D.aAk
break
case"comparativas":w=D.aAl
break
case"fluxograma":w=D.aAm
break
default:w=D.AW
break}v.d=w
v.v3()
v.v4()},
Ia(d){return this.bzK(d)},
bzK(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$Ia=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$Ia)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dt(x.j.a(B.U.bA(0,q,null)),x.P)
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
return A.k($async$Ia,v)},
v3(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$v3=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.Ia("resumos:favoritos"),$async$v3)
case 3:j=e
w=4
return A.b(A1.GC("resumos"),$async$v3)
case 4:i=e
f=J
w=5
return A.b(L.qX("resumo_"+C.nt(r.d.b)),$async$v3)
case 5:h=f.w(e,C.Cr(r.a.c))
if(r.c==null){w=1
break}r.l(new C.cgU(r,h,j,i))
m=r.a
if(m.x)L.j8("resumo_"+C.nt(r.d.b),C.Cr(m.c),!0,null,null,null)
w=6
return A.b(r.Ia("resumos:recentes"),$async$v3)
case 6:l=e
J.a3X(l,new C.cgV(r))
q=l
m=r.a.c
J.Ue(q,0,A.a5(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.nt(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bl(),$async$v3)
case 11:p=e
w=12
return A.b(p.aQ("String","resumos:recentes",B.U.bi(J.o9(q,500).bm(0),null)),$async$v3)
case 12:t=2
w=10
break
case 8:t=7
g=s.pop()
o=A.a2(g)
n=A.am(g)
w=10
break
case 7:w=2
break
case 10:Bh.zv("resumos",r.a.c.a,0)
m=r.a.c
A1.U6(m.gaq(),1,"resumos",m.b,1)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v3,v)},
CL(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$CL=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.cgI(r,j))
w=3
return A.b(L.j8("resumo_"+C.nt(r.d.b),C.Cr(r.a.c),!1,null,j,null),$async$CL)
case 3:if(r.d!==D.AW){w=1
break}w=4
return A.b(r.Ia("resumos:favoritos"),$async$CL)
case 4:m=e
J.a3X(m,new C.cgJ(r))
q=m
if(j){l=r.a.c
J.Ue(q,0,A.a5(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bl(),$async$CL)
case 9:p=e
w=10
return A.b(p.aQ("String","resumos:favoritos",B.U.bi(q,null)),$async$CL)
case 10:t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a2(i)
n=A.am(i)
w=8
break
case 5:w=2
break
case 8:Bg.Mr("resumos",r.a.c.a,j)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CL,v)},
YP(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$YP=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=!u.ga39()
if(u.c!=null)u.l(new C.cgH(u,q))
t=C.nt(u.d.b)
s=C.Cr(u.a.c)
r=q?100:0
w=2
return A.b(L.j8("resumo_"+t,s,!1,q,null,r),$async$YP)
case 2:return A.j(null,v)}})
return A.k($async$YP,v)},
a4a(d){return this.bQw(d)},
bQw(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a4a=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.ch9(t,d))
r=J
w=3
return A.b(L.qX("resumo_"+C.nt(t.d.b)),$async$a4a)
case 3:s=r.w(f,C.Cr(t.a.c))
L.j8("resumo_"+C.nt(t.d.b),C.Cr(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.cha(t,s))
case 1:return A.j(u,v)}})
return A.k($async$a4a,v)},
v4(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$v4=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$v4)
case 7:q=a5
d=r.a.c
p=A.bg(J.w(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dt(x.j.a(B.U.bA(0,p,null)),x.P)
n=C.e0y(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.cgW(r,n))}t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a2(a1)
l=A.am(a1)
w=6
break
case 3:w=2
break
case 6:t=9
d=r.a
w=12
return A.b(C.dEv(d.c.a),$async$v4)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.cgX(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.bi(j,A.a5(["metodo","cornell","conteudo",r.azn(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.bi(j,A.a5(["metodo","feynman","conteudo",r.aBd(d)],x.N,x.z))}i=j
w=J.aq(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bl(),$async$v4)
case 19:h=a5
w=20
return A.b(h.aQ("String","metodologias_"+r.a.c.a,B.U.bi(i,null)),$async$v4)
case 20:t=9
w=18
break
case 16:t=15
a2=s.pop()
g=A.a2(a2)
f=A.am(a2)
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
return A.b(r.C5(J.A(e,"cornell")?D.ta:D.tb),$async$v4)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.cgY(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v4,v)},
C5(d){return this.bqI(d)},
bqI(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$C5=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.ta
if(!g&&d!==D.tb||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.ch1(q,d))
t=4
g=q.a
w=7
return A.b(C.aqE(g.c,p),$async$C5)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.ch2(q,d,o))
t=9
w=12
return A.b(A.bl(),$async$C5)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.bi(m,A.a5(["metodo","cornell","conteudo",q.azn(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.bi(m,A.a5(["metodo","feynman","conteudo",q.aBd(g)],x.N,x.z))
l=m
w=13
return A.b(n.aQ("String","metodologias_"+q.a.c.a,B.U.bi(l,null)),$async$C5)
case 13:t=4
w=11
break
case 9:t=8
f=s.pop()
k=A.a2(f)
j=A.am(f)
w=11
break
case 8:w=4
break
case 11:r.push(6)
w=5
break
case 4:t=3
e=s.pop()
i=A.a2(e)
if(q.c==null){r=[1]
w=5
break}q.l(new C.ch3(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.ch4(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C5,v)},
azn(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["topico",r.a,"conteudo",r.b],u,u))}return A.a5(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aBd(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["analogia",r.a,"relacao",r.b],u,u))}return A.a5(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aLm(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.ta&&m.as.a!=null){j=m.as.a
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
return k+B.c.a3(v,"\n")}if(j===D.tb&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a3(w,"\n")}j=new A.e_(A.a([l.f,l.r,l.w],x.m),x.y).a3(0,"\n\n")
w=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a7(j,w,"")
w=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a7(j,w,"")
w=A.V(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a7(j,w,"")
w=A.V("[#*`>]",!0,!1,!1,!1)
return k+A.a7(j,w,"")},
a3a(){var w=0,v=A.l(x.H),u,t=this
var $async$a3a=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.nH(new A.mv(t.aLm())),$async$a3a)
case 3:if(t.c==null){w=1
break}t.l(new C.ch_(t))
A.fT(B.u7,new C.ch0(t),x.H)
case 1:return A.j(u,v)}})
return A.k($async$a3a,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ac(d,B.Y,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aI3:o
v=l?o:AN.hQ
u=p.bKo(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e1x,o,o,o),B.ad,A.d(k.gaq(),o,o,o,o,o,D.e_F,o,o,o),B.L,D.xR,B.L,p.bME()],s)
q=k.x
if(q!=null&&B.b.q(q).length!==0)B.c.v(r,A.a([B.aa,p.beG(k)],s))
r.push(B.L)
r.push(p.bKr(k))
return A.aY(!1,B.G,!0,o,A.t(o,A.x(A.a([u,A.a0(A.bo(!0,o,r,o,o,new A.O(t,20,m,96),o,o,B.A,!1),1),p.be8()],s),B.j,o,B.d,B.e,0,B.i),B.a3,o,o,new A.u(B.x,o,w,v,o,o,B.k),o,i,o,o,o,o,o,j),B.h,B.x,0,o,o,o,o,o,B.T)},
bKo(d){var w,v,u,t,s=null,r=this.a.r
r=A.aY(!1,B.G,!0,s,A.aB(!1,s,!0,D.dOe,B.b4,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.x,0,s,s,B.b4,s,s,B.T)
w=x.p
v=A.a0(A.x(A.a([A.d(d.c,s,1,B.w,s,s,D.e4N,B.I,s,s),B.aD,A.d(d.b,s,1,B.w,s,s,B.dC,B.I,s,s)],w),B.j,s,B.d,B.e,0,B.i),1)
u=this.r
t=u?B.de:B.c8
return A.t(s,A.M(A.a([r,v,A.aY(!1,B.G,!0,s,A.aB(!1,s,!0,new A.ab(44,44,A.ak(t,u?D.Ld:B.f,s,s,s,22),s),B.b4,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbKm(),s,s,s,s,s,s,s),B.h,B.x,0,s,s,B.b4,s,s,B.T)],w),B.j,s,B.d,B.e,0,s,s),B.h,s,s,I.JS,s,s,s,s,B.fX,s,s,s)},
beG(d){var w=$.cF()
return A.dn(w,new C.cgS(w,"resumo:"+d.a,d),null,null)},
bME(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dxk,D.dxl,D.dxm,D.dxo,D.dxp,D.dxn],l=A.r(999),k=A.ah(B.d0,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.am:B.J
p=new A.ap(999,999)
o=new A.ap(999,999)
r=r?B.f:B.a2
j.push(new A.h0(A.aB(!1,new A.aC(o,o,o,o),!0,new A.B(B.uk,A.d(t.b,n,1,n,n,n,new A.o(!0,r,n,n,n,n,13,B.E,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.ch8(u,this),n,n,n,n,n,n,n),B.T,!1,0,q,n,n,n,n,!0,B.h,B.G,new A.aC(p,p,p,p),n))}return A.dE(A.t(n,A.M(j,B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.x,n,k,l,n,n,B.k),n,n,n,n,B.f5,n,n,n),n,B.D,n,n,n,n,!1,B.F)},
bKr(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.axI("Cornell")
w=u.as.a
if(w==null)return u.aFv("Cornell")
return u.bSw(w)
case 2:if(u.x&&u.as.b==null)return u.axI("Feynman")
v=u.as.b
if(v==null)return u.aFv("Feynman")
return u.bSx(v)
case 0:return u.bSv(d)
case 3:return u.bSD(d)
case 4:return u.bSu(d)
case 5:return u.bSy(d)}},
axI(d){var w=null
return new A.B(AG.uf,A.x(A.a([Ak.Ka,B.aa,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Aj.mG,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),w)},
aFv(d){var w,v,u,t=this,s=null,r=A.r(16),q=A.ah(D.aTq,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.e97,B.I,s,s),B.y],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.ad,A.d(n,s,s,s,s,s,D.aw9,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.aw9,B.I,s,s))
o.push(B.aa)
n=t.z!=null?s:new C.ch6(t,d)
w=A.bU(D.Ld,s,s,s,s,s,s,s,Ba.jC,s,new A.bf(A.r(999),B.z),s,s,s)
v=t.z!=null
u=v?B.lv:Bo.a3S
o.push(F.d1(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.dB,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.aa,A.fy(B.cQ,s,new C.ch7(t),s)],p))
return A.t(s,A.x(o,B.j,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(s,s,q,r,s,s,B.k),s,s,s,s,B.cd,s,s,s)},
bSv(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.as,i=A.G(new A.R(A.a([new A.aH("resumo","Resumo",d.f),new A.aH("exemplos","Exemplos",l),new A.aH("termos","Termos",k)],x.aR),new C.chd(),j),j.i("K.E"))
if(i.length===0)return D.df9
w=B.c.aP(i,new C.che(n))?n.e:B.c.gN(i).a
j=B.c.hc(i,new C.chf(w)).c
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
o=p?B.am:B.J
p=p?B.f:B.a2
l.push(A.aB(!1,m,!0,A.t(m,A.d(r.b,m,m,m,m,m,new A.o(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.u(m,m,new A.br(B.z,B.z,new A.as(o,2,B.C,-1),B.z),m,m,m,B.k),m,m,m,m,B.l7,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.chg(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.M(l,B.j,m,B.d,B.e,0,m,m),D.xR,B.L],v))}u.push(new C.aEE(j,n.f,m))
return A.x(u,B.n,m,B.d,B.e,0,B.i)},
bSw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ac(h,B.Y,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.Aa,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
p=B.am.j(0.12)
o=new A.ap(999,999)
n=j.f
u.push(A.t(i,A.d(q,i,i,i,i,i,new A.o(!0,U.dU,i,i,i,i,13*n,B.aN,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.u(p,i,i,new A.aC(o,o,o,o),i,i,B.k),i,i,i,i,B.fD,i,i,i))}w=A.a([new A.B(B.cf,w,i),A.cv(B.aA,u,B.aM,i,8,8),B.bn,new A.B(B.cf,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.Aa,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r)B.c.v(w,A.a([new C.ajf(u[r],j.f,i),B.N],v))
m=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.a([new A.B(B.cf,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.Aa,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.o(!0,B.f,i,i,i,i,s,B.E,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.ad,A.d(l.b,i,i,i,i,i,new A.o(!0,B.mW,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.L],v))}k=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.r(16)
u=A.ah(B.d0,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.qy(A.M(A.a([A.a0(new A.B(B.af,m,i),36),D.fgf,A.a0(new A.B(B.af,k,i),64)],v),B.ax,i,B.d,B.e,0,i,i),i))
else B.c.v(t,A.a([new A.B(B.af,m,i),D.xR,new A.B(B.af,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.xR,new A.B(B.af,A.x(A.a([new A.B(B.cf,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.Aa,i,i,i),i),A.d(h,i,i,i,i,i,A.af(i,i,B.eg,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.i),i)],v))
return A.t(i,A.x(t,B.j,i,B.d,B.e,0,B.i),B.a3,i,i,new A.u(i,i,u,w,i,i,B.k),i,i,i,i,i,i,i,i)},
bSx(d){var w,v,u=null,t=new C.chh(),s=new C.chj(this),r=new C.chi(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.r(16)
v=A.ah(B.d0,1)
r.push(A.t(u,A.x(A.a([new A.B(B.cf,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.Aa,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,v,w,u,u,B.k),u,u,u,u,B.af,u,u,1/0))}return A.x(r,B.j,u,B.d,B.e,0,B.i)},
adu(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.cgP(),j=A.a([],x.bJ),i=new C.cgQ(j),h=new A.e_(A.a([d.f,d.r,d.w],x.m),x.y).a3(0,"\n\n"),g=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a7(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.q(h[t])
if(s.length===0||B.b.O(s,"|"))continue
r=A.V("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).bp(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.V("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bp(s)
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
g.push(new A.X(l,o))}}if(g.length!==0)return A.c3(g,0,A.cw(14,"count",x.S),x.aY).bm(0)
return A.a([new A.X(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
Ou(d,e){var w=null,v=A.r(16),u=A.ah(B.d0,1),t=this.f
return A.t(w,A.x(A.a([A.d(d,w,w,w,w,w,A.af(w,w,A3.qe,w,w,w,w,w,w,w,w,15*t,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.N,e],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.x,w,u,v,w,w,B.k),w,w,w,B.cf,B.af,w,w,1/0)},
akl(d){var w=null
return A.d(d,w,w,w,w,w,A.af(w,w,B.eg,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bSD(d){var w,v,u,t,s,r,q=this,p=null,o=q.adu(d),n=q.Ou("1 \xb7 Explore",q.akl("Passe os olhos pelos pontos do tema: "+new A.aa(o,new C.chk(),A.a_(o).i("aa<1,c>")).a3(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.I)(o),++v){u=o[v]
t=q.f
l.push(new A.B(Bc.kd,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.o(!0,B.eg,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Ou("2 \xb7 Pergunte",A.x(l,B.n,p,B.d,B.e,0,B.i))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.I)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.o(!0,B.f,p,p,p,p,s,B.K,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.ad,A.d(u.b,p,p,p,p,p,new A.o(!0,B.eg,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa],m))}return A.x(A.a([n,l,q.Ou("3 \xb7 Leia",A.x(w,B.n,p,B.d,B.e,0,B.i)),q.Ou("4 \xb7 Recite",q.akl("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Ou("5 \xb7 Revise",q.akl("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.j,p,B.d,B.e,0,B.i)},
bSu(d){var w,v,u,t=null,s=this.adu(d),r=new C.chb(this),q=A.r(16),p=A.ah(B.d0,1),o=x.p,n=A.a([new N.k3(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.T)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.I)(s),++v){u=s[v]
n.push(new N.k3(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.t(t,N.ZE(D.dRv,n,D.cZO,A_.uy,A_.rR),B.a3,t,t,new A.u(B.x,t,p,q,t,t,B.k),t,t,t,t,t,t,t,t)},
bSy(d){var w,v,u,t,s,r,q=null,p=this.adu(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ap(16,16)
u=new A.as(B.am,1.4,B.C,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.o(!0,A3.qe,q,q,q,q,15*s,B.K,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.t(q,A.x(A.a([r,B.N,A.d(t.b,q,q,q,q,q,new A.o(!0,B.eg,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.x,q,new A.br(u,u,u,u),new A.aC(v,v,v,v),q,q,B.k),q,q,q,q,B.af,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dgq)
B.c.v(n,v)}return A.x(n,B.j,q,B.d,B.e,0,B.i)},
be8(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ac(i,B.Y,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.awQ("A",13,new C.cgM(k),v)
s=w?40:52
r=A.d(""+B.l.ac(k.f*100)+"%",j,j,j,j,j,BA.Ay,B.I,j,j)
q=k.awQ("A",18,new C.cgN(k),v)
p=k.ga39()?B.am:B.x
o=w?10:12
o=A.bU(p,j,j,j,j,B.f,j,Bf.mz,new A.O(o,0,o,0),j,new A.bf(A.r(999),B.z),j,j,D.e8p)
p=A.ak(k.ga39()?B.e5:B.d1,j,j,j,j,17)
p=F.d1(p,D.fcR,A.d(k.ga39()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbbt(),o)
o=A.js(v,v)
n=k.w
m=n?B1.dn:AX.lb
l=x.p
return A.t(j,A.M(A.a([t,new A.ab(s,j,r,j),q,B.P,new A.bP(1,B.ao,new A.bZ(B.aG,j,j,A.df(B.aG,A.M(A.a([p,A.b6(j,o,j,j,A.ak(m,n?AQ.j3:B.f,j,j,j,20),j,j,k.gbKq(),B.X,j,j,"Copiar",j),A.b6(j,A.js(v,v),j,j,D.btE,j,j,new C.cgO(k),B.X,j,j,"Enviar",j)],l),B.j,j,B.d,B.H,0,j,j),B.h,B.aU),j),j)],l),B.j,j,B.d,B.e,0,j,j),B.h,j,j,D.aL0,j,j,j,j,new A.O(i,10,u,14),j,j,j)},
awQ(d,e,f,g){var w=null
return A.aY(!1,B.G,!0,A.r(8),A.aB(!1,A.r(8),!0,new A.ab(g,40,A.aS(A.d(d,w,w,w,w,w,A.af(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.E,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.x,0,w,w,w,w,w,B.T)}}
C.ajf.prototype={
K(){return new C.aOz()}}
C.aOz.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.x.j(0.5),s=A.r(12),r=A.ah(B.d0,1),q=A.r(12),p=A.a0(A.d(u.a,v,v,v,v,v,A.af(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.a_,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aB(!1,q,!0,new A.B(B.bg,A.M(A.a([p,B.P,A.ak(w.d?AT.qP:B7.l9,B.a2,v,v,v,16)],o),B.n,v,B.d,B.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.csz(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(Bz.a_R,new A.bZ(B.ab,v,v,A.d(u.b,v,v,v,v,v,A.af(v,v,B.a2,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.t(v,A.xd(B.aT,A.x(o,B.j,v,B.d,B.e,0,B.i),B.t,B.aE,Aa.e4,v),B.h,v,v,new A.u(t,v,r,s,v,v,B.k),v,v,v,v,v,v,v,v)}}
C.yg.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.H7.prototype={
gaq(){return this.b}}
C.aCf.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.t(o,o,B.h,o,o,new A.u(B.bb,o,o,A.r(2),o,o,B.k),o,18,o,o,o,o,o,3),B.P,D.Dl,F.d1(D.oW,D.f9q,D.pF,new C.bCs(d),A.bU(B.bb,o,o,o,o,B.f,o,B.mB,B.dX,o,new A.bf(A.r(999),B.z),o,o,A2.Aw))],n),B.j,o,B.d,B.e,0,o,o),B.y],n)
for(w=x.O,v=0;v<5;++v){u=D.a5c[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(D.u2,1,B.C,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.h0(A.aB(!1,o,!0,A.t(o,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.t(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A4.lC,o,o,o),B.h,o,o,new A.u(B.bb,o,o,new A.aC(p,p,p,p),o,o,B.k),o,o,o,o,Y.fW,o,o,o),B.W,new A.aO(1,B.Q,A.x(A.a([A.d(u.b,o,o,o,o,o,D.T9,o,o,o),B.aD,A.d("5 perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",o,o,o,o,o,D.Av,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.Oo],n),o),B.h,o,o,new A.u(o,o,new A.br(q,q,q,q),new A.aC(r,r,r,r),o,o,B.k),o,o,o,o,B.bf,o,o,o),o,!0,o,o,o,o,new A.z("cornell-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCt(d,u),o,o,o,o,o,o,o),B.T,!1,0,B.f,o,o,o,o,!0,B.a3,B.G,new A.aC(t,t,t,t),o),B.Z],n))}return A.x(m,B.n,D.fbj,B.d,B.e,0,B.i)}}
C.O7.prototype={
K(){return new C.aL9(A.au(x.S))}}
C.aL9.prototype={
A(d){var w,v,u=this,t=null,s=u.a.c,r=A.ac(d,B.Y,x.w).w,q=K.e7(d)?64:t,p=K.e7(d)?A.fg(t,new C.ca6(d)):t,o=""+s.a,n="Art. "+o+"\xba",m=A.d("Cornell, C\xf3digo Penal "+n,t,t,t,t,t,W.rZ,t,t,t),l=u.d,k=l?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",j=x.O,i=x.p
m=A.f1(A.a([A.b6(t,t,t,t,A.ak(l?B.uU:B.yv,t,t,t,t,t),t,D.f9d,new C.ca7(u),t,t,t,k,t),new A.B(Z.iu,F.d1(D.oW,new A.z("cornell-cp-exportar-pdf-"+o,j),D.pF,new C.ca8(d,s),A.bU(B.f,t,t,t,t,B.jw,t,B.mB,B.dX,t,new A.bf(A.r(999),B.z),t,t,D.HU)),t)],i),B.jw,t,t,t,B.f,t,p,q,t,m,t)
q=A.r(18)
n=A.t(t,A.x(A.a([A.d("C\xd3DIGO PENAL, "+n.toUpperCase(),t,t,t,t,t,D.e2y,t,t,t),B.ak,A.d(s.b,t,t,t,t,t,P.Ib,t,t,t),B.ad,D.enw],i),B.n,t,B.d,B.e,0,B.i),B.h,B.bb,t,t,t,t,t,t,B.an,t,t,1/0)
p=A.a([u.ajc(Af.q9,B.Lk,B.jw,A.a([A.d(s.c,t,t,t,t,t,D.Tu,t,t,t)],i),"Texto da lei"),A6.bQ],i)
if(r.a.a>=768)p.push(new A.qy(A.M(A.a([A.a0(u.aGU(s),36),D.fgh,A.a0(u.avE(s),64)],i),B.ax,t,B.d,B.e,0,t,t),t))
else B.c.v(p,A.a([u.aGU(s),D.b1D,u.avE(s)],i))
p.push(A6.bQ)
r=A.a([],i)
for(l=s.f,w=0;w<3;++w){v=l[w]
r.push(new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,t,B.i,t,0,A.a([A.t(t,t,B.h,t,t,new A.u(B.cK,t,t,t,t,t,B.ag),t,7,t,G.nf,t,t,t,7),B.ah,new A.aO(1,B.Q,A.d(v,t,t,t,t,t,D.pA,t,t,t),t)],i),t),t))}p.push(u.ajc(X.Cf,D.Ll,B.hw,r,"Pegadinhas de prova"))
p.push(B.aa)
p.push(u.ajc(B.bq,B.lU,B.f1,A.a([A.d(s.r,t,t,t,t,t,D.pA,t,t,t),B.Z,A.d("Frase para guardar: "+s.w,t,t,t,t,t,D.dYm,t,t,t)],i),"S\xedntese Cornell"))
return A.by(m,D.KF,A.dE(A.aS(new A.b7(B.iV,A.t(t,A.x(A.a([n,new A.B(B.an,A.x(p,B.n,t,B.d,B.e,0,B.i),t)],i),B.n,t,B.d,B.e,0,B.i),B.a3,t,t,new A.u(B.f,t,t,q,D.PZ,t,B.k),t,t,new A.z("cornell-cp-folha-"+o,j),t,t,t,t,t),t),t,t,t),t,B.D,t,B.af,t,t,!1,B.A),t,t,t)},
aGU(d){var w,v,u,t=null,s=x.p,r=A.a([D.ehw,B.Z],s)
for(w=d.d,v=0;v<5;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.dUI,t,t,t),B.y],s))}return A.x(r,B.n,t,B.d,B.e,0,B.i)},
avE(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.p,m=A.a([D.egO,B.Z],n)
for(w=d.e,v=w.length,u=p.e,t=0;t<v;++t){s=p.d
r=s?new C.ca4(p,t):o
s=s&&!u.k(0,t)?0.12:1
q=w[t]
m.push(A.cN(o,new A.oC(s,new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,o,B.i,o,0,A.a([A.t(o,o,B.h,o,o,new A.u(B.bb,o,o,o,o,o,B.ag),o,7,o,G.nf,o,o,o,7),B.ah,new A.aO(1,B.Q,A.d(q,o,o,o,o,o,D.pA,o,o,o),o)],n),o),o),o),B.D,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,!1,B.aL))}if(p.d)m.push(D.dgb)
return A.x(m,B.n,o,B.d,B.e,0,B.i)},
ajc(d,e,f,g,h){var w=null,v=A.r(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a9,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.t(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.af,w,w,1/0)}}
C.H8.prototype={
gaq(){return this.b}}
C.aCg.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.t(o,o,B.h,o,o,new A.u(B.al,o,o,A.r(2),o,o,B.k),o,18,o,o,o,o,o,3),B.P,D.Dl,F.d1(D.oW,D.f5M,D.pF,new C.bCv(d),A.bU(B.al,o,o,o,o,B.M,o,B.mB,B.dX,o,new A.bf(A.r(999),B.z),o,o,A2.Aw))],n),B.j,o,B.d,B.e,0,o,o),B.y],n)
for(w=x.O,v=0;v<5;++v){u=D.aeC[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(D.u2,1,B.C,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.h0(A.aB(!1,o,!0,A.t(o,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.t(o,A.d("Art. "+s+"\xba",o,o,o,o,o,D.e_D,o,o,o),B.h,o,o,new A.u(B.al,o,o,new A.aC(p,p,p,p),o,o,B.k),o,o,o,o,Y.fW,o,o,o),B.W,new A.aO(1,B.Q,A.x(A.a([A.d(u.b,o,o,o,o,o,D.T9,o,o,o),B.aD,A.d("Explique simples, analogia, lacunas e ensine de volta",o,o,o,o,o,D.Av,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.Oo],n),o),B.h,o,o,new A.u(o,o,new A.br(q,q,q,q),new A.aC(r,r,r,r),o,o,B.k),o,o,o,o,B.bf,o,o,o),o,!0,o,o,o,o,new A.z("feynman-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCw(d,u),o,o,o,o,o,o,o),B.T,!1,0,B.f,o,o,o,o,!0,B.a3,B.G,new A.aC(t,t,t,t),o),B.Z],n))}return A.x(m,B.n,D.fcK,B.d,B.e,0,B.i)}}
C.O8.prototype={
K(){return new C.aLc(A.au(x.S))}}
C.aLc.prototype={
A(d){var w,v,u,t,s=this,r=null,q=s.a.c,p=K.e7(d)?64:r,o=K.e7(d)?A.fg(r,new C.caH(d)):r,n=""+q.a,m="Art. "+n+"\xba",l=A.d("Feynman, C\xf3digo Penal "+m,r,r,r,r,r,W.rZ,r,r,r),k=s.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=x.O,h=x.p
l=A.f1(A.a([A.b6(r,r,r,r,A.ak(k?B.uU:B.yv,r,r,r,r,r),r,D.ffB,new C.caI(s),r,r,r,j,r),new A.B(Z.iu,F.d1(D.oW,new A.z("feynman-cp-exportar-pdf-"+n,i),D.pF,new C.caJ(d,q),A.bU(B.f,r,r,r,r,B.f1,r,B.mB,B.dX,r,new A.bf(A.r(999),B.z),r,r,D.HU)),r)],h),B.f1,r,r,r,B.f,r,o,p,r,l,r)
p=A.r(18)
m=A.t(r,A.x(A.a([A.d("C\xd3DIGO PENAL, "+m.toUpperCase(),r,r,r,r,r,D.e07,r,r,r),B.ak,A.d(q.b,r,r,r,r,r,D.dWO,r,r,r),B.ad,D.eb_],h),B.n,r,B.d,B.e,0,B.i),B.h,B.al,r,r,r,r,r,r,B.an,r,r,1/0)
o=A.a([s.a3b(B.bq,B.lU,B.f1,A.a([A.d(q.c,r,r,r,r,r,D.Tu,r,r,r)],h),"Texto da lei"),A6.bQ,s.ajd(0,"1. Explique simples",q.d),s.ajd(1,"2. Analogia do dia a dia",q.e),s.ajd(2,"3. Exemplo resolvido",q.f),s.bFX(3,"4. Lacunas, onde trava",q.r)],h)
if(s.d)o.push(D.dgg)
k=A.a([],h)
for(j=q.w,w=0;w<4;w=v){v=w+1
k.push(new A.B(B.bU,A.d(""+v+". "+j[w],r,r,r,r,r,D.e36,r,r,r),r))}o.push(s.a3b(G.Kq,D.aUr,B.xy,k,"5. Ensine de volta, sem olhar"))
o.push(B.aa)
k=A.a([],h)
for(j=q.x,u=0;u<3;++u){t=j[u]
k.push(new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,r,B.i,r,0,A.a([A.t(r,r,B.h,r,r,new A.u(B.cK,r,r,r,r,r,B.ag),r,7,r,G.nf,r,r,r,7),B.ah,new A.aO(1,B.Q,A.d(t,r,r,r,r,r,D.pA,r,r,r),r)],h),r),r))}o.push(s.a3b(X.Cf,D.Ll,B.hw,k,"Pegadinhas de prova"))
o.push(B.aa)
o.push(s.a3b(B.bq,B.lU,B.f1,A.a([A.d(q.y,r,r,r,r,r,D.e8m,r,r,r)],h),"Frase para guardar"))
return A.by(l,D.KF,A.dE(A.aS(new A.b7(B.iV,A.t(r,A.x(A.a([m,new A.B(B.an,A.x(o,B.n,r,B.d,B.e,0,B.i),r)],h),B.n,r,B.d,B.e,0,B.i),B.a3,r,r,new A.u(B.f,r,r,p,D.PZ,r,B.k),r,r,new A.z("feynman-cp-folha-"+n,i),r,r,r,r,r),r),r,r,r),r,B.D,r,B.af,r,r,!1,B.A),r,r,r)},
ajd(d,e,f){var w=null,v=this.d,u=v?new C.caF(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.avi,w,w,w)
return new A.B(B.kc,A.cN(w,A.x(A.a([t,B.N,A.d(f,w,w,w,w,w,A.af(w,w,B.m_.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,!1,B.aL),w)},
bFX(d,e,f){var w,v,u,t,s=null,r=this.d,q=r?new C.caD(this,d):s,p=A.d(e.toUpperCase(),s,s,s,s,s,D.avi,s,s,s)
r=r&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=0;u<4;++u){t=f[u]
v.push(new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([A.t(s,s,B.h,s,s,new A.u(B.al,s,s,s,s,s,B.ag),s,7,s,G.nf,s,s,s,7),B.ah,new A.aO(1,B.Q,A.d(t,s,s,s,s,s,D.pA,s,s,s),s)],w),s),s))}return new A.B(B.kc,A.cN(s,A.x(A.a([p,B.N,A.h1(A.x(v,B.j,s,B.d,B.e,0,B.i),s,r)],w),B.n,s,B.d,B.e,0,B.i),B.D,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,q,s,s,s,s,s,s,s,s,s,s,!1,B.aL),s)},
a3b(d,e,f,g,h){var w=null,v=A.r(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a9,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.t(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.af,w,w,1/0)}}
C.qI.prototype={}
C.vp.prototype={
gaq(){return this.b}}
C.aCh.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.t(o,o,B.h,o,o,new A.u(B.dK,o,o,A.r(2),o,o,B.k),o,18,o,o,o,o,o,3),B.P,D.Dl,F.d1(D.oW,D.f9B,D.pF,new C.bCy(d),A.bU(B.dK,o,o,o,o,B.f,o,B.mB,B.dX,o,new A.bf(A.r(999),B.z),o,o,A2.Aw))],n),B.j,o,B.d,B.e,0,o,o),B.y],n)
for(w=x.O,v=0;v<5;++v){u=D.ON[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a6,1,B.C,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.h0(A.aB(!1,o,!0,A.t(o,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.t(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A4.lC,o,o,o),B.h,o,o,new A.u(B.dK,o,o,new A.aC(p,p,p,p),o,o,B.k),o,o,o,o,Y.fW,o,o,o),B.W,new A.aO(1,B.Q,A.x(A.a([A.d(u.b,o,o,o,o,o,AV.pD,o,o,o),B.aD,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",o,o,o,o,o,Bk.aw4,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.bvn],n),o),B.h,o,o,new A.u(o,o,new A.br(q,q,q,q),new A.aC(r,r,r,r),o,o,B.k),o,o,o,o,B.bf,o,o,o),o,!0,o,o,o,o,new A.z("fluxograma-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCz(d,u),o,o,o,o,o,o,o),B.T,!1,0,B.x,o,o,o,o,!0,B.a3,B.G,new A.aC(t,t,t,t),o),B.Z],n))}return A.x(m,B.n,D.f9D,B.d,B.e,0,B.i)}}
C.HY.prototype={
K(){return new C.ahg(A.a([],x.bx))}}
C.ahg.prototype={
gajg(){var w=this.r
return w==null?this.r=new A.e8(0,!0,null,null,null,A.a([],x.F),$.ay()):w},
p(){var w=this.r
if(w!=null)w.p()
this.a5()},
a2j(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a2j=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.lU(null,null,!0,null,new C.caQ(),r,null,!0,x.V),$async$a2j)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.gajg().ec(0,B.aE,B.dt)
w=1
break}A.ad(r,!1).c8k(A.bk(new C.caR(s),null,x.H))
case 1:return A.j(u,v)}})
return A.k($async$a2j,v)},
aIz(d){var w=this
w.l(new C.caT(w,d,w.a.c.e[w.d]))},
bKt(){return this.l(new C.caS(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a.c,j=K.e7(a0)?64:l,i=K.e7(a0)?A.fg(l,new C.caU(a0)):l,h=""+k.a,g="Art. "+h+"\xba",f=A.d("Fluxograma, C\xf3digo Penal "+g,l,l,l,l,l,W.rZ,l,l,l),e=x.O,d=x.p
f=A.f1(A.a([new A.B(Z.iu,F.d1(D.oW,new A.z("fluxograma-cp-exportar-pdf-"+h,e),D.pF,new C.caV(a0,k),A.bU(B.f,l,l,l,l,D.Zq,l,B.mB,B.dX,l,new A.bf(A.r(999),B.z),l,l,D.HU)),l)],d),D.Zq,l,l,l,B.f,l,i,j,l,f,l)
j=m.gajg()
i=A.r(18)
w=A.ah(B.a6,1)
g=A.t(l,A.x(A.a([A.d("C\xd3DIGO PENAL, "+g.toUpperCase(),l,l,l,l,l,D.e4w,l,l,l),B.ak,A.d(k.b,l,l,l,l,l,P.Ib,l,l,l),B.ad,D.e9H],d),B.n,l,B.d,B.e,0,B.i),B.h,B.dK,l,l,l,l,l,l,B.an,l,l,1/0)
v=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),l,l,l,l,l,D.awU,l,l,l),B.Z],d)
for(u=m.f,t=k.e,s=0;s<u.length;++s){r=A.a([],d)
if(s>0)r.push(D.BA)
q=t[s]
p=u[s]?"SIM, "+q.b:"N\xc3O, "+q.c
r.push(m.bgc(q.a+"\nResposta: "+p,!0))
B.c.v(v,r)}r=m.e
if(r==null){r=A.a([],d)
if(u.length!==0)r.push(D.BA)
r.push(m.axs(t[m.d].a,!0))
r.push(B.aa)
u=A.bU(B.dK,l,l,l,l,B.f,l,D.atJ,l,l,l,l,l,Ag.lF)
u=A.a0(A.ct(A.d("SIM, "+t[m.d].b,l,l,l,l,l,l,l,l,l),D.fa5,new C.caW(m),u),1)
q=A.bU(B.cK,l,l,l,l,B.f,l,D.atJ,l,l,l,l,l,Ag.lF)
r.push(A.M(A.a([u,B.W,A.a0(A.ct(A.d("N\xc3O, "+t[m.d].c,l,l,l,l,l,l,l,l,l),D.faX,new C.caX(m),q),1)],d),B.j,l,B.d,B.e,0,l,l))
B.c.v(v,r)}else{u=A.r(16)
B.c.v(v,A.a([D.BA,A.t(l,A.d(r,l,l,l,l,l,D.e7n,l,l,l),B.h,l,l,new A.u(B.Y_,l,l,u,l,l,B.k),l,l,D.f8C,l,B.af,l,l,1/0),B.aa,A.fk(D.bsD,D.f9x,D.epy,m.gbKs(),A.hw(l,l,l,l,l,l,l,l,l,D.mV,l,B.nK,l,l,l,l,l,l,l,l))],d))}v.push(B.bn)
v.push(A.d("Mapa completo do fluxo".toUpperCase(),l,l,l,l,l,D.awU,l,l,l))
v.push(B.Z)
for(u=t.length,s=0;s<u;++s){t=A.a([],d)
if(s>0)t.push(D.BA)
t.push(new C.caY(m,k,s).$0())
B.c.v(v,t)}v.push(B.aK)
v.push(m.aje(D.Yl,D.ZC,D.mV,A.a([A.d(k.f,l,l,l,l,l,D.awN,l,l,l)],d),"Exemplo percorrendo o fluxo"))
v.push(B.aa)
u=A.a([],d)
for(t=k.r,o=0;o<3;++o){n=t[o]
u.push(new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,l,B.i,l,0,A.a([A.t(l,l,B.h,l,l,new A.u(B.f_,l,l,l,l,l,B.ag),l,7,l,G.nf,l,l,l,7),B.ah,new A.aO(1,B.Q,A.d(n,l,l,l,l,l,D.awN,l,l,l),l)],d),l),l))}v.push(m.aje(B.f0,D.aXg,B.lV,u,"Pegadinhas de prova"))
v.push(B.aa)
v.push(m.aje(D.Yl,D.ZC,D.mV,A.a([A.d(k.w,l,l,l,l,l,D.dXY,l,l,l)],d),"Frase para guardar"))
return A.by(f,B.M,new A.aN(B.V,l,B.a0,B.t,A.a([A.dE(A.aS(new A.b7(B.iV,A.t(l,A.x(A.a([g,new A.B(B.an,A.x(v,B.n,l,B.d,B.e,0,B.i),l)],d),B.n,l,B.d,B.e,0,B.i),B.a3,l,l,new A.u(D.aUk,l,w,i,l,l,B.k),l,l,new A.z("fluxograma-cp-folha-"+h,e),l,l,l,l,l),l),l,l,l),j,B.D,l,B.af,l,l,!1,B.A),C.dXZ("fluxograma-cp",B.dK,m.gbGE(),m.gajg())],d),l),l,l,l)},
axt(d,e,f){var w,v,u,t=null
if(e)w=D.aVC
else w=f?D.aSu:B.x
v=A.r(16)
u=f?B.al:B.dK
u=A.ah(u,f||e?2:1)
return A.t(t,A.d(d,t,t,t,t,t,D.dZd,t,t,t),B.h,t,t,new A.u(w,t,u,v,t,t,B.k),t,t,t,t,B.bf,t,t,1/0)},
bgc(d,e){return this.axt(d,e,!1)},
axs(d,e){return this.axt(d,!1,e)},
aIy(d,e,f,g){var w=null,v=g.j(0.08),u=A.r(14),t=A.ah(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.af(w,w,g.u(0,B.dK)?D.mV:B.lV,w,w,w,w,w,w,w,w,13,w,w,B.a9,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.t(w,A.x(A.a([s,B.ak,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.dWC,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,B.bg,w,w,w)},
aje(d,e,f,g,h){var w=null,v=A.r(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.af(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a9,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.t(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.af,w,w,1/0)}}
C.Ha.prototype={
gaq(){return this.b}}
C.jK.prototype={}
C.H6.prototype={
gaq(){return this.b}}
C.aCj.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.P8[w]
u=v.a
t.push(new A.aH(u,"Art. "+u+"\xba",v.b))}return C.e64("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fi,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bCC(d),new C.bCD(d),"sq3r-cp-artigo",t)}}
C.aCe.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.Ph[w]
u=v.a
t.push(new A.aH(u,"Art. "+u+"\xba",v.b))}return C.e64("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",B.ou,"Tabela lado a lado para n\xe3o confundir",new C.bCp(d),new C.bCq(d),"comparativas-cp-artigo",t)}}
C.aS8.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.M(A.a([A.t(j,j,B.h,j,j,new A.u(h,j,j,A.r(2),j,j,B.k),j,18,j,j,j,j,j,3),B.P,D.Dl,F.d1(D.oW,new A.z(k.w,i),D.pF,k.r,A.bU(h,j,j,j,j,B.f,j,B.mB,B.dX,j,new A.bf(A.r(999),B.z),j,j,A2.Aw))],g),B.j,j,B.d,B.e,0,j,j),B.y],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ap(16,16)
n=new A.ap(16,16)
m=new A.as(D.u2,1,B.C,-1)
l=new A.ap(999,999)
B.c.v(f,A.a([new A.h0(A.aB(!1,j,!0,A.t(j,new A.aV(B.F,B.d,B.e,B.j,j,B.i,j,0,A.a([A.t(j,A.d(q.b,j,j,j,j,j,A4.lC,j,j,j),B.h,j,j,new A.u(h,j,j,new A.aC(l,l,l,l),j,j,B.k),j,j,j,j,Y.fW,j,j,j),B.W,new A.aO(1,B.Q,A.x(A.a([A.d(q.c,j,j,j,j,j,D.T9,j,j,j),B.aD,A.d(t,j,j,j,j,j,D.Av,j,j,j)],g),B.n,j,B.d,B.e,0,B.i),j),D.Oo],g),j),B.h,j,j,new A.u(j,j,new A.br(m,m,m,m),new A.aC(n,n,n,n),j,j,B.k),j,j,j,j,B.bf,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.czM(r,k),j,j,j,j,j,j,j),B.T,!1,0,B.f,j,j,j,j,!0,B.a3,B.G,new A.aC(o,o,o,o),j),B.Z],g))}return A.x(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.i)}}
C.Wo.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t="Art. "+u+"\xba"
return C.e59("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fi,B.C0,A.a([w.aif(1,"Explorar",A.a([v.d],x.s)),w.aig(2,"Perguntar",v.e,!0),w.aif(3,"Ler",v.f),w.aig(4,"Recitar sem olhar",v.r,!0),w.aif(5,"Revisar",v.w),C.e6T(v.x),B.aa,C.e6S(v.y,B.C0,D.Yb,B.Lc)],x.p),new C.bf6(w,d),t,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, C\xf3digo Penal "+t)},
aig(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(M.bt,new A.aV(B.F,B.d,B.e,B.n,u,B.i,u,0,A.a([A.t(u,u,B.h,u,u,new A.u(B.fi,u,u,u,u,u,B.ag),u,7,u,G.nf,u,u,u,7),B.ah,new A.aO(1,B.Q,A.d(v,u,u,u,u,u,D.pA,u,u,u),u)],t),u),u))}return new A.B(B.fC,C.aYc(B.Lc,D.Yb,B.C0,s,""+d+". "+e),u)},
aif(d,e,f){return this.aig(d,e,f,!1)}}
C.Wn.prototype={
A(d){var w=null,v=this.c,u=""+v.a,t="Art. "+u+"\xba",s=x.p
return C.e59("comparativas-cp-exportar-pdf-"+u,"comparativas-cp-folha-"+u,B.ou,D.BK,A.a([this.bKu(),B.aa,C.aYc(D.Y6,D.KS,D.BK,A.a([A.d(v.r,w,w,w,w,w,D.pA,w,w,w)],s),"Conclus\xe3o da compara\xe7\xe3o"),B.aa,C.e6T(v.w),B.aa,C.e6S(v.x,D.BK,D.KS,D.Y6)],s),new C.bf1(this,d),t,"Tabela comparativa, lado a lado para n\xe3o confundir",v.c,v.b,"Comparativas, C\xf3digo Penal "+t)},
bKu(){var w,v,u,t=null,s=new C.bf0(),r=this.c,q=A.ah(B.tK,1),p=A.r(14),o=x.p,n=A.a([A.M(A.a([A.a0(s.$4$cabecalho$corTexto$fundo(r.d,!0,B.f,B.ou),1),A.a0(s.$4$cabecalho$corTexto$fundo(r.e,!0,B.f,D.BK),1)],o),B.n,t,B.d,B.e,0,t,t)],o)
for(w=r.f,v=0;v<5;++v){u=w[v]
B.c.v(n,A.a([s.$3$cabecalho$fundo(u.a.toUpperCase(),!0,D.KS),new A.aV(B.F,B.d,B.e,B.n,t,B.i,t,0,A.a([new A.aO(1,B.Q,s.$1(u.b),t),new A.aO(1,B.Q,s.$2$fundo(u.c,B.lU),t)],o),t)],o))}return A.t(t,A.x(n,B.j,t,B.d,B.e,0,B.i),B.a3,t,t,new A.u(t,t,q,p,t,t,B.k),t,t,new A.z("comparativas-cp-tabela-"+r.a,x.O),t,t,t,t,t)}}
C.aL7.prototype={
A(d){var w=this,v=null,u=K.e7(d)?64:v,t=K.e7(d)?A.fg(v,new C.c9J(d)):v,s=w.e,r=A.d(w.f,v,v,v,v,v,W.rZ,v,v,v),q=x.O,p=x.p
r=A.f1(A.a([new A.B(Z.iu,F.d1(D.oW,new A.z(w.r,q),D.pF,w.w,A.bU(B.f,v,v,v,v,s,v,B.mB,B.dX,v,new A.bf(A.r(999),B.z),v,v,D.HU)),v)],p),s,v,v,v,B.f,v,t,u,v,r,v)
u=A.r(18)
t=A.t(v,A.x(A.a([A.d("C\xd3DIGO PENAL, "+w.x.toUpperCase(),v,v,v,v,v,B.Tl,v,v,v),B.ak,A.d(w.y,v,v,v,v,v,P.Ib,v,v,v),B.ad,A.d(w.z,v,v,v,v,v,B.Ap,v,v,v)],p),B.n,v,B.d,B.e,0,B.i),B.h,w.d,v,v,v,v,v,v,B.an,v,v,1/0)
s=A.a([C.aYc(D.u2,D.aWm,s,A.a([A.d(w.Q,v,v,v,v,v,D.Tu,v,v,v)],p),"Texto da lei"),B.aa],p)
B.c.v(s,w.as)
return A.by(r,D.KF,A.dE(A.aS(new A.b7(B.iV,A.t(v,A.x(A.a([t,new A.B(B.an,A.x(s,B.n,v,B.d,B.e,0,B.i),v)],p),B.n,v,B.d,B.e,0,B.i),B.a3,v,v,new A.u(B.f,v,v,u,D.PZ,v,B.k),v,v,new A.z(w.c,q),v,v,v,v,v),v),v,v,v),v,B.D,v,B.af,v,v,!1,B.A),v,v,v)},
gaq(){return this.y}}
C.ahm.prototype={
Dh(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eFT(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.oY([r,f,g,h,i,t?j:0]))}},
kz(d,e,f,g,h,i,j){return this.Dh(0,e,f,g,h,i,j,88)}}
C.asE.prototype={
A(d){var w=A.ac(d,B.by,x.w).w,v=this.d.tJ()>0.45?B.u_:B.f
return A.dn(this.c,new C.b4l(this,w.r.b+10+0,new C.b4k(),v),null,null)}}
var z=a.updateTypes(["C(hz)","a9<~>()","~()","Ti(D)","C(aW<c,fr>)","hz?(aW<c,fr>)","p(l4,l4)","c(hz)","C(yg)","C(fr)","os(D)","HY(D)","C(l4)","~(c)","p(p,l4)","p(p,ls)","L<ls>(@)","l4(aW<c,p>)","L<IY>(Q?,c,c)","U<c,@>(l4)","U<c,@>(kR)","Ss(D)","a9<L<hz>>()","U<c,@>(hz)","a0C(D)","a0D(D)","l4(U<c,@>)","p(p,kR)","~(kN)","m(L<IY>)","p(p,oU)","C(Bs)","a9<ls?>()","O7(D)","O8(D)","hV(D,~(~()))","C(vp)","Wo(D)","Wn(D)","C(kR)"])
C.b81.prototype={
$1(d){return d.length!==0},
$S:1}
C.bdy.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.J)
if(x.j.b(d))for(w=J.aj(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,e)
r=s==null?null:B.b.q(J.a3(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.q(J.a3(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.IY(r,q))}}return p},
$S:z+18}
C.dCb.prototype={
$1(d){return new C.l4(d.a,d.b)},
$S:z+17}
C.dCc.prototype={
$2(d,e){return B.b.ab(d.a,e.a)},
$S:z+6}
C.dEb.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+12}
C.dEc.prototype={
$2(d,e){return B.b.ab(d.a,e.a)},
$S:z+6}
C.dDR.prototype={
$1(d){return d.a.length!==0},
$S:z+0}
C.bRt.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bA(w,w,w,w,w,w,w,w,w,e,d))},
$S:1592}
C.bRv.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ac(d,B.Y,x.w).w.a.a-40
return A.dL(A.r(16),A.hH(this.a,B.v,B.m.U(B.l.ac(v*A.ac(d,B.h5,x.w).w.b),320,1600),new C.bRu(),B.b_,!1,w,w,w,w,this.b.b[1],B.ck,v),B.a3,w)},
$S:1593}
C.bRu.prototype={
$3(d,e,f){return B.b9},
$S:59}
C.bRw.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.bRx.prototype={
$1(d){var w=A.V("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.bRy.prototype={
$2(d,e){var w=J.P(e)
return w.gD(e)>d?w.gD(e):d},
$S:531}
C.bRz.prototype={
$1(d){return J.A(d.a,D.azq)},
$S:418}
C.bRA.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.tM(B.am,B.E),v,v,v)
if(e.b>=600)return A.M(A.a([new A.ab(170,v,t,v),B.W,A.a0(A.eQ(A.bA(w.a.CN(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v,v)
return A.x(A.a([t,B.cD,A.eQ(A.bA(w.a.CN(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.i)},
$S:118}
C.doo.prototype={
$2(d,e){return d+e.b},
$S:z+14}
C.dop.prototype={
$2(d,e){return d+e.c.length},
$S:z+15}
C.dnY.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:46}
C.dnD.prototype={
$1(d){return An.Fa},
$S:z+16}
C.dnE.prototype={
$1(d){return B.q},
$S:1594}
C.dnF.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bG(u.d)){u.a.toString
w=J.ch(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.aj(t);t.t();){v=t.gC(t)
w.push(new C.l4(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.dnG.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.do7.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.dnL.prototype={
$1(d){return d.b.b},
$S:z+4}
C.dnM.prototype={
$1(d){return C.zw(d.a)},
$S:z+5}
C.dnN.prototype={
$1(d){var w=d.a
return w.length===0?C.Cr(d):w},
$S:z+7}
C.dnT.prototype={
$1(d){return d.b.c},
$S:z+4}
C.dnU.prototype={
$1(d){return C.zw(d.a)},
$S:z+5}
C.dnV.prototype={
$1(d){var w=d.a
return w.length===0?C.Cr(d):w},
$S:z+7}
C.dnS.prototype={
$1(d){return E.ds(d.b)===this.a&&E.ds(d.c)===this.b},
$S:z+0}
C.dnJ.prototype={
$1(d){return E.ds(d.b)===this.a},
$S:z+0}
C.dnK.prototype={
$1(d){return E.ds(d.b)===this.a&&E.ds(d.c)===this.b},
$S:z+0}
C.dnx.prototype={
$1(d){return d!=null&&B.b.q(d).length!==0},
$S:161}
C.don.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.dnz.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.dnA.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.dnB.prototype={
$1(d){return d.aE()},
$S:z+19}
C.dnC.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bG(w.d)
J.ch(w.d)},
$S:0}
C.dn3.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.abW
w.cx=""
w.fr="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dn4.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
r.push(new E.kR(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dn5.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.dn6.prototype={
$1(d){return d.aE()},
$S:z+20}
C.dn7.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bG(w.e)
J.ch(w.e)},
$S:0}
C.dnW.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fr="todos"
w.x=D.Fd
w.Q=w.ch=!1},
$S:0}
C.dnt.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dnu.prototype={
$0(){var w=this.a
w.x=D.Fd
w.as=!1},
$S:0}
C.dnv.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dnw.prototype={
$0(){this.a.Hv(this.b)},
$S:0}
C.dnP.prototype={
$1(d){return d.b==null&&d.c==null&&E.ds(d.a)===E.ds(this.a.a)},
$S:z+8}
C.dnQ.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dnR.prototype={
$0(){var w=A.G(this.b,x.g),v=w
J.e4(v,this.c)
v=v
return this.a.x=A.c3(v,0,A.cw(100,"count",x.S),A.a_(v).c).bm(0)},
$S:0}
C.dns.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.Ss(w,v,u.a.d,new C.dnr(u,w,v),null)},
$S:z+21}
C.dnr.prototype={
$0(){var w=0,v=A.l(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.aZF(k,j),$async$$0)
case 7:q=a1
if(J.bG(q)){l=A.aR("Subtemas vazios.")
throw A.y(l)}i=J.bC(q,new C.dnq(),x.P)
i=A.G(i,i.$ti.i("at.E"))
w=8
return A.b(l.CM("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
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
return A.b(l.I9("resumos_subtemas_cache_v1:"+k+"::"+j,E.dUW(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.eRG(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.b9(o.c[m].c,null)
if(e==null)e=m+1
J.bi(n,new E.hz(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
w=1
break}throw d
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+22}
C.dnq.prototype={
$1(d){return d.aE()},
$S:z+23}
C.dno.prototype={
$1(d){return new C.a0C(this.a,null)},
$S:z+24}
C.dnp.prototype={
$1(d){return new C.a0D(this.a,null)},
$S:z+25}
C.dnm.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.v:B.b7
return new A.bZ(u,v,v,new C.a8M(w.c,v,new C.dnl(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:279}
C.dnl.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.dnn.prototype={
$4(d,e,f,g){var w=x.cK
return A.i0(g,new A.b2(A.dm(BB.LJ,e,null),new A.b_(B.hF,B.O,w),w.i("b2<bv.T>")),null,!0)},
$S:103}
C.do6.prototype={
$0(){return A.nu(this.b,this.a.a.c)},
$S:0}
C.do3.prototype={
$0(){return this.a.acw("favoritos")},
$S:0}
C.do4.prototype={
$0(){return this.a.acw("recentes")},
$S:0}
C.do5.prototype={
$0(){return this.a.acw("concluidos")},
$S:0}
C.dna.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.dRL(v,!0,new C.dn9(w,v),C.k8(w.a.d).a,s,u,t)},
$S:z+3}
C.dn9.prototype={
$3(d,e,f){var w=this.a
return w.bAq(this.b,new C.dn8(w,d,f),e)},
$C:"$3",
$R:3,
$S:130}
C.dn8.prototype={
$1(d){return this.aXC(d)},
aXC(d){var w=0,v=A.l(x.H),u,t=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=E.it(J.w(d,"tema")).length===0?3:4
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
$S:1595}
C.dnk.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Cw(v)
return C.dRL("estatisticas",!1,new C.dnj(w),C.k8(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.f8,"Estat\xedsticas")},
$S:z+3}
C.dnj.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.M(A.a([v.ahU(B.aO,v.gaLJ(),"Resumos"),B.ah,v.ahU(D.boE,J.aq(v.d),"\xc1reas"),B.ah,v.ahU(B5.iy,v.gbQc(),"Temas")],u),B.j,w,B.d,B.e,0,w,w),s=C.Cw(v.a.d),r=J.bO(J.hp(v.gyH()),new C.dnh())
r=r.gD(r)
v=J.bO(J.hp(v.gyH()),new C.dni())
return A.x(A.a([t,B.aa,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.fc9,w,w,w,w,B.wg,w,w,w),B.aa,A.t(w,D.ebs,B.h,w,w,new A.u(B.f.j(0.04),w,w,A.r(16),w,w,B.k),w,w,w,w,B.bf,w,w,w)],u),B.j,w,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:613}
C.dnh.prototype={
$1(d){return d.b},
$S:z+9}
C.dni.prototype={
$1(d){return d.c},
$S:z+9}
C.dng.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Cw(v)
return C.dRL("em-alta",!0,new C.dne(w),C.k8(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dO,"Em Alta")},
$S:z+3}
C.dne.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.ds(e),n=new C.dnf(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.c_s[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.rN(new C.dnc(u,n,o,f),u.fy,x.E),B.y],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.I)(m),++w){v=m[w]
B.c.v(s,A.a([new H.os(v.a,v.b,B.al,!0,!1,p,new C.dnd(u,d,v),p,p,"Abrir",B.dO,p,p,p,p),R.fc],t))}if(q===0&&o.length!==0)s.push(D.ecV)
return A.x(s,B.ax,p,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:613}
C.dnf.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.ds(d),w)},
$S:1}
C.dnc.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=S.bk
w=A.a([],x.d8)
for(v=J.aj(i),u=l.b;v.t();){t=v.gC(v)
s=J.P(t)
r=s.h(t,j)
r=r==null?k:B.b.q(J.a3(r))
if(C.zw(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.q(J.a3(r))
r=C.zw(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.q(J.a3(q))
if(u.$1(r+" "+C.zw(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.q(J.a3(s))
s=C.zw(s==null?"":s)
s.toString
w.push(new A.X(t,s))}}}if(e.a!==B.n6)return D.b7i
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.Cw(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.ffP,k,k,k,k,Q.eY,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.Cw(v.a.d)+":",k,k,k,k,k,Q.eY,k,k,k),B.y],u)
for(w=A.c3(w,0,A.cw(10,"count",x.S),x.bL),s=w.$ti,w=new A.b0(w,w.gD(0),s.i("b0<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new H.os(o,m.b+" \xb7 "+A.n(J.w(n,"aberturas"))+" aberturas",B.al,!0,!1,k,new C.dnb(p,v,r),k,k,"Abrir",B.dO,k,new A.z("resumos-em-alta-"+m.a,q),k,k),R.fc],u))}t.push(B.ak)
t.push(D.eiX)
return A.x(t,B.ax,k,B.d,B.e,0,B.i)},
$S:1597}
C.dnb.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.Yu(u.a.a),$async$$0)
case 2:u.c.$0()
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
C.dnd.prototype={
$0(){A.ad(this.b,!1).bY()
this.a.pb(this.c.a)},
$S:0}
C.dnX.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.dnO.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.pb(this.c):v.Bf(w)},
$S:0}
C.dog.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:241}
C.doh.prototype={
$0(){var w=this.a
return B_.zx(w.gajh(),w.gafG())},
$S:0}
C.doe.prototype={
$1(d){var w=J.w(this.a.gyH(),C.Cr(d))
return(w==null?null:w.b)===!0},
$S:z+0}
C.dof.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.w(v.gyH(),C.Cr(u)),s=A.n(u.e),r=u.gaq(),q=C.k8(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dHW:w
return H.ot(w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aO,w,new C.dod(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+10}
C.dod.prototype={
$0(){return this.a.Yu(this.b)},
$S:0}
C.doc.prototype={
$2(d,e){return B.W},
$S:11}
C.dob.prototype={
$2(d,e){var w=this.a
return w.bgG(J.w(w.d,e))},
$S:23}
C.do2.prototype={
$1(d){var w=this.a,v=E.vg(w.gaLJ()),u=J.aq(w.d)
return w.bqd(d,C.k8(w.a.d).a,A.dq(new C.do1(w)),AP.yw,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:22}
C.do1.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.nM(null,B.D,new A.kA(w,12,12,1,78),new C.do0(v,d),J.aq(v.d),D.f7t,null,B.d2,!0)},
$S:128}
C.do0.prototype={
$2(d,e){var w=this.a
return w.bhw(J.w(w.d,e),e,new C.do_(w,this.b,e))},
$S:23}
C.do_.prototype={
$0(){A.ad(this.b,!1).aG(null)
var w=this.a
w.pb(J.w(w.d,this.c).a)},
$S:0}
C.dny.prototype={
$0(){return this.a.pb(this.b.a)},
$S:0}
C.dnZ.prototype={
$1(d){return E.it(J.w(d,"id"))},
$S:63}
C.dnH.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.doa.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dl(q.gyH()),o=this.b,n=p.aP(p,new C.do8(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.Cw(t)
return H.ot(r,r,n,C.k8(t).a,!0,r,B.aO,r,new C.do9(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.M(A.a([A.dL(A.r(8),new A.ab(34,44,new C.FR(v,r),r),B.a3,r),B.P,D.AD,V.oY],x.p),B.j,r,B.d,B.H,0,r,r))},
$S:z+10}
C.do8.prototype={
$1(d){var w,v
if(d.b.b){w=C.zw(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+4}
C.do9.prototype={
$0(){return this.a.Bg(this.b)},
$S:0}
C.doj.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.ebM(d.a),v))return!1
v=w.a
switch(v.ga08()){case"concluidos":v=v.az3(w.c,d.a)>0
break
case"favoritos":v=v.aB4(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+39}
C.dok.prototype={
$2(d,e){return d+e.c},
$S:z+27}
C.dol.prototype={
$1(d){var w=this.a
return w.l(new C.doi(w,d))},
$S:2}
C.doi.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.dom.prototype={
$0(){return this.a.pb(this.b)},
$S:0}
C.dnI.prototype={
$0(){return this.a.J1(this.b.a,this.c)},
$S:0}
C.cIV.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.cIW.prototype={
$1(d){var w=this.a
return w.l(new C.cIU(w,d))},
$S:2}
C.cIU.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cIX.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cIT())},
$S:0}
C.cIT.prototype={
$0(){},
$S:0}
C.bXJ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.b
m=isFinite(m)?m:64
w=e.d
w=isFinite(w)?w:92
v=m<52||w<66
u=this.a
t=u.a
s=A.aI(t,B.f,0.18)
s.toString
r=A.aI(t,B.B,0.62)
r.toString
r=A.a([s,t,r],x.Y)
t=A.eO(n,n,n,new C.aLo(t,n),B.aZ)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.bh(q,A.ak(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aS(new A.B(new A.O(0,0,0,q),A.ak(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.co(new A.u(n,n,n,n,n,new A.aZ(B.aP,B.b5,B.R,r,B.FK,n),B.k),B.aI,new A.aN(B.V,n,B.c1,B.t,A.a([t,s,q,A.bh(6,A.d(u.c,n,1,B.w,n,n,A.af(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.a9,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.f68)},
$S:1598}
C.c29.prototype={
$0(){return A.ad(this.a,!1).aG(!1)},
$S:0}
C.c2a.prototype={
$0(){return A.ad(this.a,!1).aG(!0)},
$S:0}
C.cdk.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cdl.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cdm.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cdo.prototype={
$1(d){var w=A.fn(J.bO(this.a.d,new C.cdn(d)))
if(w!=null)A.ad(this.b,!1).aG(w)},
$S:z+28}
C.cdn.prototype={
$1(d){return C.Cr(d)===this.a.b},
$S:z+0}
C.cgU.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.AW)w=J.jq(v.c,new C.cgT(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.cgT.prototype={
$1(d){return E.it(J.w(d,"id"))===this.a.a.c.a},
$S:14}
C.cgV.prototype={
$1(d){var w=J.P(d),v=this.a
return E.it(w.h(d,"id"))===v.a.c.a&&C.nt(E.it(w.h(d,"metodo")))===C.nt(v.d.b)},
$S:14}
C.cgI.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cgJ.prototype={
$1(d){return E.it(J.w(d,"id"))===this.a.a.c.a},
$S:14}
C.cgH.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.ch9.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cha.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.cgW.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.cgX.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.cgY.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.ch1.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.ch2.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.ta?C.dO6(w.c):v.as.a
v.as=new C.Xm(t,u===D.tb?C.dOJ(w.c):v.as.b)
v.y=!1},
$S:0}
C.ch3.prototype={
$0(){var w=this.b
w=w instanceof C.I1?w.a:y.X
return this.a.Q=w},
$S:0}
C.ch4.prototype={
$0(){return this.a.z=null},
$S:0}
C.ch_.prototype={
$0(){return this.a.w=!0},
$S:0}
C.ch0.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cgZ(w))},
$S:12}
C.cgZ.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cgS.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gfa()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.bU(B.am,s,s,s,s,B.f,s,Bx.w4,s,s,new A.bf(A.r(14),B.z),s,s,s)
t=A.ak(u?B.nl:B.dM,s,s,s,s,s)
return new A.ab(1/0,s,F.d1(t,D.f7J,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.cgR(v,r,w,this.c),q),s)},
$S:1599}
C.cgR.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.kA(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.ly(A.a([Bv.qn(null,null,null,B.am,Bw.fp,null,null,!1,null,null,Bb.ey,t.c,!0,null,null,null,s.b+" \xb7 "+s.c,B.eW,s.gaq(),B.f9,null,A.lq(s.x))],x.aE)),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:3}
C.ch8.prototype={
$0(){return this.b.a4a(this.a.a)},
$S:0}
C.ch6.prototype={
$0(){var w=this.b==="Cornell"?D.ta:D.tb
return this.a.C5(w)},
$S:0}
C.ch7.prototype={
$0(){var w=this.a
w.l(new C.ch5(w))
w.v4()},
$S:0}
C.ch5.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.chd.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:267}
C.che.prototype={
$1(d){return d.a===this.a.e},
$S:267}
C.chf.prototype={
$1(d){return d.a===this.a},
$S:267}
C.chg.prototype={
$0(){var w=this.b
return w.l(new C.chc(this.a,w))},
$S:0}
C.chc.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.chh.prototype={
$3(d,e,f){var w=null,v=A.r(16),u=A.ah(B.d0,1),t=A.ah(B.am,1),s=x.p
return A.t(w,A.x(A.a([A.M(A.a([A.t(w,A.aS(A.d(""+d,w,w,w,w,w,D.dX3,w,w,w),w,w,w),B.h,w,w,new A.u(w,w,t,w,w,w,B.ag),w,28,w,w,w,w,w,28),B.P,A.d(e,w,w,w,w,w,D.e_N,w,w,w)],s),B.j,w,B.d,B.e,0,w,w),B.y,f],s),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(w,w,u,v,w,w,B.k),w,w,w,B.cf,B.af,w,w,w)},
$S:1601}
C.chj.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.af(w,w,B.eg,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:120}
C.chi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(12,12)
r=new A.as(B.d0,1,B.C,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.o(!0,U.dU,o,o,o,o,q,B.a_,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.t(o,A.x(A.a([p,B.ad,A.d(t.b,o,o,o,o,o,new A.o(!0,B.a2,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,new A.br(r,r,r,r),new A.aC(s,s,s,s),o,o,B.k),o,o,o,o,B.bg,o,o,1/0),B.y],n))}return A.x(m,B.j,o,B.d,B.e,0,B.i)},
$S:z+29}
C.cgP.prototype={
$1(d){var w,v=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a7(d,v,"")
w=A.V("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a7(v,w,"$1")
w=A.V("[*_`>]",!0,!1,!1,!1)
return B.b.q(A.a7(v,w,""))},
$S:7}
C.cgQ.prototype={
$1(d){return this.a.push(new A.X(B.b.q(d),new A.et("")))},
$S:2}
C.chk.prototype={
$1(d){return d.a},
$S:1602}
C.chb.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?B.a9:B.aN,s=e?A3.qe:B.eg
return new A.B(B.bg,A.d(d,w,w,w,w,w,A.af(w,w,s,w,w,w,w,w,w,w,w,v*u,w,w,t,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:341}
C.cgM.prototype={
$0(){var w=this.a
w.l(new C.cgL(w))},
$S:0}
C.cgL.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f-0.1,0.9,1.6)},
$S:0}
C.cgN.prototype={
$0(){var w=this.a
w.l(new C.cgK(w))},
$S:0}
C.cgK.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f+0.1,0.9,1.6)},
$S:0}
C.cgO.prototype={
$0(){var w=$.ro(),v=this.a,u=v.aLm()
return w.ht(0,T.ta(null,null,v.a.c.gaq(),u))},
$S:0}
C.csz.prototype={
$0(){var w=this.a
return w.l(new C.csy(w))},
$S:0}
C.csy.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.dHH.prototype={
$2(d,e){var w=e.c
return d+new A.R(w,new C.dHG(),A.a_(w).i("R<1>")).gD(0)},
$S:z+30}
C.dHG.prototype={
$1(d){return d.gaW4()},
$S:z+31}
C.dEu.prototype={
$0(){var w=0,v=A.l(x.I),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.aqY()
n=m==null?new A.zT(A.a([],x.a4)):m
w=7
return A.b(n.a3s("GET",A.d3("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.ed8(q.b)+".json",0,null),null).aL(0,B.l2),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.eMp(B.U.bA(0,B.aV.cs(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a2Z.m(0,q.c,o)
for(n=A.N($.a2Z).i("bs<1>");$.a2Z.a>2;){l=new A.bs($.a2Z,n).gS(0)
if(!l.t())A.aF(A.ep())
$.a2Z.H(0,l.gC(0))}u=o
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
$.dSZ.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+32}
C.bCs.prototype={
$0(){return C.aZR(this.a,D.a5c,"Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCt.prototype={
$0(){return A.ad(this.a,!1).ai(A.bk(new C.bCr(this.b),null,x.H))},
$S:0}
C.bCr.prototype={
$1(d){return new C.O7(this.a,null)},
$S:z+33}
C.ca6.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.ca7.prototype={
$0(){var w=this.a
return w.l(new C.ca5(w))},
$S:0}
C.ca5.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.ca8.prototype={
$0(){var w=this.b
return C.aZR(this.a,A.a([w],x.h),"Resumo Cornell - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.ca4.prototype={
$0(){var w=this.a
return w.l(new C.ca3(w,this.b))},
$S:0}
C.ca3.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dGL.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eFW(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.oY([r,e,f,g,h,t?i:0]))}},
$S:348}
C.dGM.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dGN.prototype={
$1(d){return this.a.E(0,B.fm.bF(d))},
$S:2}
C.bCv.prototype={
$0(){return C.aZS(this.a,D.aeC,"Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCw.prototype={
$0(){return A.ad(this.a,!1).ai(A.bk(new C.bCu(this.b),null,x.H))},
$S:0}
C.bCu.prototype={
$1(d){return new C.O8(this.a,null)},
$S:z+34}
C.caH.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.caI.prototype={
$0(){var w=this.a
return w.l(new C.caG(w))},
$S:0}
C.caG.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.caJ.prototype={
$0(){var w=this.b
return C.aZS(this.a,A.a([w],x.k),"Resumo Feynman - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.caF.prototype={
$0(){var w=this.a
return w.l(new C.caE(w,this.b))},
$S:0}
C.caE.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.caD.prototype={
$0(){var w=this.a
return w.l(new C.caC(w,this.b))},
$S:0}
C.caC.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dGO.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eFV(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.oY([r,e,f,g,h,t?i:0]))}},
$S:348}
C.dGP.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dGQ.prototype={
$1(d){return this.a.E(0,B.fm.bF(d))},
$S:2}
C.bCy.prototype={
$0(){return C.aZT(this.a,D.ON,"Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCz.prototype={
$0(){return A.ad(this.a,!1).ai(A.bk(new C.bCx(this.b),null,x.H))},
$S:0}
C.bCx.prototype={
$1(d){return new C.HY(this.a,null)},
$S:z+11}
C.caQ.prototype={
$1(d){var w={}
w.a=""
return new A.jP(new C.caP(w),null)},
$S:69}
C.caP.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.a,m=x.ar,l=A.G(new A.R(D.ON,new C.caL(B.b.q(n.a).toLowerCase()),m),m.i("K.E"))
n=A.cT(o,B.r,!0,o,!0,B.t,o,A.cV(),o,o,o,o,o,o,2,D.bzh,B.D,!0,o,o,!0,o,!1,o,B.aJ,o,o,o,D.f9Z,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.caM(n,e),o,o,o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,B.bB,!0,B.ai,o,B.aR,o,o,o,o)
m=x.p
w=A.a([],m)
for(v=l.length,u=x.O,t=0;s=l.length,t<s;l.length===v||(0,A.I)(l),++t){r=l[t]
s=""+r.a
q=A.d(s,o,o,o,o,o,Ar.ed,o,o,o)
p=A.d(r.b,o,o,o,o,o,B.bB,o,o,o)
w.push(A.hZ(!1,o,o,o,!0,o,o,o,!0,o,new A.z("fluxograma-cp-busca-artigo-"+s,u),new AL.tV(q,B.dK,o,o,o,o),o,o,o,o,new C.caN(d,r),!1,o,o,o,o,o,A.d("Codigo Penal, "+("Art. "+s+"\xba"),o,o,o,o,o,Ac.mD,o,o,o),o,p,o,o))}if(s===0)w.push(D.dfP)
n=A.x(A.a([n,B.y,new A.bP(1,B.ao,A.bo(!0,o,w,o,o,o,o,o,B.A,!0),o)],m),B.j,o,B.d,B.H,0,B.i)
return A7.ny(A.a([A.dw(D.elf,o,o,o,new C.caO(d),o,o)],m),B.x,new A.ab(420,o,n,o),o,o,D.enp)},
$S:z+35}
C.caL.prototype={
$1(d){var w=this.a,v=!0
if(w.length!==0)if(!B.b.k(d.b.toLowerCase(),w)){v=""+d.a
w=B.b.k(v,w)||B.b.k(("Art. "+v+"\xba").toLowerCase(),w)}else w=v
else w=v
return w},
$S:z+36}
C.caM.prototype={
$1(d){return this.b.$1(new C.caK(this.a,d))},
$S:2}
C.caK.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.caN.prototype={
$0(){return A.ad(this.a,!1).aG(this.b)},
$S:0}
C.caO.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.caR.prototype={
$1(d){return new C.HY(this.a,null)},
$S:z+11}
C.caT.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.caS.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a6(w.f)},
$S:0}
C.caU.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.caV.prototype={
$0(){var w=this.b
return C.aZT(this.a,A.a([w],x.G),"Resumo Fluxograma - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.caW.prototype={
$0(){return this.a.aIz(!0)},
$S:0}
C.caX.prototype={
$0(){return this.a.aIz(!1)},
$S:0}
C.caY.prototype={
$0(){var w=null,v=this.b.e[this.c],u=this.a,t=x.p
return A.x(A.a([u.axs(v.a,!0),B.N,A.M(A.a([A.a0(u.aIy("SIM",v.b,v.d,B.dK),1),B.ah,A.a0(u.aIy("N\xc3O",v.c,v.e,B.cK),1)],t),B.n,w,B.d,B.e,0,w,w)],t),B.n,w,B.d,B.e,0,B.i)},
$S:1604}
C.dGR.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eFU(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.oY([r,e,f,g,h,t?i:0]))}},
$S:348}
C.dGS.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dGT.prototype={
$1(d){return this.a.E(0,B.fm.bF(d))},
$S:2}
C.bCD.prototype={
$0(){return C.a2U(this.a,C.eaZ(D.P8),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bCC.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bk(new C.bCB(d),null,x.H))},
$S:29}
C.bCB.prototype={
$1(d){return new C.Wo(D.P8[this.a-1],null)},
$S:z+37}
C.bCq.prototype={
$0(){return C.a2U(this.a,C.eaY(D.Ph),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bCp.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bk(new C.bCo(d),null,x.H))},
$S:29}
C.bCo.prototype={
$1(d){return new C.Wn(D.Ph[this.a-1],null)},
$S:z+38}
C.czM.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bf6.prototype={
$0(){var w=this.a.c
return C.a2U(this.b,C.eaZ(A.a([w],x.B)),"Resumo SQ3R - Codigo Penal - Artigo "+w.a+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bf1.prototype={
$0(){var w=this.a.c
return C.a2U(this.b,C.eaY(A.a([w],x.u)),"Resumo Tabelas Comparativas - Codigo Penal - Artigo "+w.a+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bf0.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5,u=e?B.a9:B.aN
return A.t(w,A.d(d,w,w,w,w,w,A.af(w,w,f==null?B.m_:f,w,w,w,w,w,w,w,w,v,w,w,u,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bg,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1605}
C.c9J.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.dGW.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kz(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kz(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1606}
C.dA5.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dA6.prototype={
$1(d){return this.a.E(0,B.fm.bF(d))},
$S:2}
C.b4k.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.bz(w,!0,w,A.aY(!1,B.G,!0,w,A.aB(!1,w,!0,new A.ab(48,48,A.ak(h,f,w,w,w,21),w),B.b4,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hg(0,new A.as(v,1,B.C,-1)),w,w,B.T),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a8,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1607}
C.b4l.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd_(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.O:A9.amE
u=r.c
t=p.r
s=p.d
return A.bh(q,new A.e6(!w,A.tN(B2.ML(A.x(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,A9.Lo,A9.a2P,new C.b4j(d),"Voltar"),B.Z,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cU,p.e,"Pesquisar")],x.p),B.j,q,B.d,B.e,0,B.i),B.aE,Aa.e4,v),B.aH,Aa.e4,o),q),q,q,16,q,r.b,q)},
$S:242}
C.b4j.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"ecq","ek2",26)
var t
v(t=C.amZ.prototype,"gbKc","bKd",8)
u(t,"gbhh","Bv",1)
u(t,"gbp4","bp5",2)
v(t,"gaIx","bKn",13)
u(t,"gb92","b93",2)
u(t,"gb90","b91",2)
u(t,"gbBT","bBU",2)
u(C.ahp.prototype,"gbKp","RP",1)
u(t=C.aib.prototype,"gbKm","CL",1)
u(t,"gbbt","YP",1)
u(t,"gbKq","a3a",1)
u(t=C.ahg.prototype,"gbGE","a2j",1)
u(t,"gbKs","bKt",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[C.l4,C.aak,C.arR,C.b80,C.IY,C.bdx,C.Xm,C.I1,C.yg,C.H7,C.H8,C.qI,C.vp,C.Ha,C.jK,C.H6,C.ahm])
w(A.bV,[C.b81,C.bdy,C.dCb,C.dEb,C.dDR,C.bRu,C.bRw,C.bRx,C.bRz,C.dnY,C.dnD,C.dnE,C.dnL,C.dnM,C.dnN,C.dnT,C.dnU,C.dnV,C.dnS,C.dnJ,C.dnK,C.dnx,C.dnB,C.dn6,C.dnP,C.dns,C.dnq,C.dno,C.dnp,C.dnm,C.dnn,C.dna,C.dn9,C.dn8,C.dnk,C.dnj,C.dnh,C.dni,C.dng,C.dne,C.dnf,C.dog,C.doe,C.dof,C.do2,C.dnZ,C.doa,C.do8,C.doj,C.dol,C.cIW,C.cdo,C.cdn,C.cgT,C.cgV,C.cgJ,C.chd,C.che,C.chf,C.chh,C.chj,C.chi,C.cgP,C.cgQ,C.chk,C.chb,C.dHG,C.bCr,C.dGL,C.dGM,C.dGN,C.bCu,C.dGO,C.dGP,C.dGQ,C.bCx,C.caQ,C.caL,C.caM,C.caR,C.dGR,C.dGS,C.dGT,C.bCC,C.bCB,C.bCp,C.bCo,C.bf0,C.dGW,C.dA5,C.dA6,C.b4k])
w(A.cI,[C.dCc,C.dEc,C.bRt,C.bRv,C.bRy,C.bRA,C.doo,C.dop,C.dnc,C.doc,C.dob,C.do1,C.do0,C.dok,C.bXJ,C.cgS,C.dHH,C.caP,C.b4l])
w(A.Z,[C.aEE,C.FR,C.a0C,C.a0D,C.aCf,C.aCg,C.aCh,C.aCj,C.aCe,C.aS8,C.Wo,C.Wn,C.aL7,C.asE])
w(A.Y,[C.BL,C.Ti,C.Ss,C.a8M,C.ajf,C.O7,C.O8,C.HY])
w(A.a6,[C.amZ,C.aTS,C.ahp,C.aib,C.aOz,C.aL9,C.aLc,C.ahg])
w(A.ci,[C.dnF,C.dnG,C.do7,C.don,C.dnz,C.dnA,C.dnC,C.dn3,C.dn4,C.dn5,C.dn7,C.dnW,C.dnt,C.dnu,C.dnv,C.dnw,C.dnQ,C.dnR,C.dnr,C.dnl,C.do6,C.do3,C.do4,C.do5,C.dnb,C.dnd,C.dnX,C.dnO,C.doh,C.dod,C.do_,C.dny,C.dnH,C.do9,C.doi,C.dom,C.dnI,C.cIV,C.cIU,C.cIX,C.cIT,C.c29,C.c2a,C.cdk,C.cdl,C.cdm,C.cgU,C.cgI,C.cgH,C.ch9,C.cha,C.cgW,C.cgX,C.cgY,C.ch1,C.ch2,C.ch3,C.ch4,C.ch_,C.ch0,C.cgZ,C.cgR,C.ch8,C.ch6,C.ch7,C.ch5,C.chg,C.chc,C.cgM,C.cgL,C.cgN,C.cgK,C.cgO,C.csz,C.csy,C.dEu,C.bCs,C.bCt,C.ca6,C.ca7,C.ca5,C.ca8,C.ca4,C.ca3,C.bCv,C.bCw,C.caH,C.caI,C.caG,C.caJ,C.caF,C.caE,C.caD,C.caC,C.bCy,C.bCz,C.caK,C.caN,C.caO,C.caT,C.caS,C.caU,C.caV,C.caW,C.caX,C.caY,C.bCD,C.bCq,C.czM,C.bf6,C.bf1,C.c9J,C.b4j])
v(C.aLo,A.ke)
v(C.LF,A.f6)})()
A.bE(b.typeUniverse,JSON.parse('{"Ti":{"Y":[],"m":[]},"a0C":{"Z":[],"m":[]},"a0D":{"Z":[],"m":[]},"Ss":{"Y":[],"m":[]},"a8M":{"Y":[],"m":[]},"ajf":{"Y":[],"m":[]},"I1":{"bu":[]},"aEE":{"Z":[],"m":[]},"BL":{"Y":[],"m":[]},"amZ":{"a6":["BL"]},"aTS":{"a6":["Ti"]},"FR":{"Z":[],"m":[]},"aLo":{"b5":[]},"ahp":{"a6":["Ss"]},"aib":{"a6":["a8M"]},"aOz":{"a6":["ajf"]},"O7":{"Y":[],"m":[]},"aCf":{"Z":[],"m":[]},"aL9":{"a6":["O7"]},"O8":{"Y":[],"m":[]},"aCg":{"Z":[],"m":[]},"aLc":{"a6":["O8"]},"HY":{"Y":[],"m":[]},"aCh":{"Z":[],"m":[]},"ahg":{"a6":["HY"]},"Wo":{"Z":[],"m":[]},"Wn":{"Z":[],"m":[]},"aCj":{"Z":[],"m":[]},"aCe":{"Z":[],"m":[]},"aS8":{"Z":[],"m":[]},"aL7":{"Z":[],"m":[]},"asE":{"Z":[],"m":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",W:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",X:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar."}
var x=(function rtii(){var w=A.J
return{U:w("l4"),V:w("vp"),cb:w("q<arR>"),x:w("q<l4>"),u:w("q<H6>"),h:w("q<H7>"),k:w("q<H8>"),G:w("q<vp>"),B:w("q<Ha>"),Y:w("q<E>"),aE:w("q<iL>"),n:w("q<kN>"),a4:w("q<aQ>"),W:w("q<jK>"),_:w("q<L<+(c,p,C,c,c?,T)>>"),a6:w("q<L<c>>"),o:w("q<U<c,c>>"),t:w("q<U<c,@>>"),l:w("q<qI>"),v:w("q<fe>"),cL:w("q<aak>"),J:w("q<IY>"),d8:w("q<+(U<c,@>,hz)>"),L:w("q<+(c,c)>"),bJ:w("q<+(c,et)>"),bl:w("q<+(L<+(c,p,C,c,c?,T)>,c,c)>"),aR:w("q<+(c,c,c?)>"),i:w("q<+(p,c,c)>"),R:w("q<+(c,p,C,c,c?,T)>"),a:w("q<yg>"),Q:w("q<hz>"),F:w("q<fO>"),s:w("q<c>"),T:w("q<k3>"),b:w("q<kR>"),c0:w("q<bq>"),p:w("q<m>"),r:w("q<pU>"),C:w("q<ahm>"),bx:w("q<C>"),X:w("q<p>"),m:w("q<c?>"),a5:w("L<l4>"),E:w("L<U<c,@>>"),Z:w("L<hz>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("aa<c,c>"),D:w("aa<p,c>"),M:w("aa<U<c,@>,c>"),w:w("d4"),cU:w("Xm"),K:w("Q"),bL:w("+(U<c,@>,hz)"),aY:w("+(c,c)"),c3:w("+(ag,c,~()?,C)"),a0:w("pG"),g:w("yg"),A:w("hz"),N:w("c"),bg:w("kR"),cK:w("b_<v>"),O:w("z<c>"),ar:w("R<vp>"),as:w("R<+(c,c,c?)>"),bI:w("R<hz>"),bR:w("R<c?>"),c:w("e_<hz>"),y:w("e_<c>"),q:w("fl"),cB:w("C"),z:w("@"),S:w("p"),I:w("ls?"),d:w("hz?"),a8:w("Bs?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aHD=new A.as(I.ZI,1,B.C,-1)
D.aI3=new A.br(B.z,O.o7,B.z,O.o7)
D.aIU=new A.aD(96,260,0,1/0)
D.aJa=new A.u(B.am,null,null,null,null,null,B.ag)
D.aKm=new A.u(B.x,null,O.ts,B.JC,null,null,B.k)
D.aKs=new A.u(B.x,null,O.ts,Bs.JA,null,null,B.k)
D.aL0=new A.u(B.x,null,O.ts,null,null,null,B.k)
D.mV=new A.E(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.bvR=new A.a4(Aq.qN,22,D.mV,null,null,null)
D.dge=new A.B(B.CY,D.bvR,null)
D.BA=new A.cU(B.v,null,null,D.dge,null)
D.aSu=new A.E(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.BK=new A.E(1,0.615686274509804,0.09019607843137255,0.30196078431372547,B.p)
D.aTq=new A.E(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.Y6=new A.E(1,0.984313725490196,0.8117647058823529,0.9098039215686274,B.p)
D.Yb=new A.E(1,0.9254901960784314,0.996078431372549,1,B.p)
D.Yl=new A.E(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aUk=new A.E(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,B.p)
D.aUr=new A.E(1,1,0.9686274509803922,0.9294117647058824,B.p)
D.KF=new A.E(1,0.9529411764705882,0.9568627450980393,0.9647058823529412,B.p)
D.aVC=new A.E(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.KS=new A.E(1,0.9921568627450981,0.9490196078431372,0.9725490196078431,B.p)
D.aWm=new A.E(1,0.9764705882352941,0.9803921568627451,0.984313725490196,B.p)
D.Zq=new A.E(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.Ld=new A.E(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aXg=new A.E(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.Ll=new A.E(1,0.996078431372549,0.9490196078431372,0.9490196078431372,B.p)
D.ZC=new A.E(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.u2=new A.E(1,0.8980392156862745,0.9058823529411765,0.9215686274509803,B.p)
D.cic=w([B.J,AD.BZ],x.Y)
D.bZC=new A.aZ(B.aT,B.b7,B.R,D.cic,Bq.a4X,null)
D.aKv=new A.u(null,null,null,null,null,D.bZC,B.k)
D.b0q=new A.co(D.aKv,B.aI,null,null)
D.b1D=new A.hL(36,null,null,null,D.u2,null)
D.xR=new A.hL(1,null,null,null,B.d0,null)
D.b7i=new H.ql(4,null)
D.eeT=new A.F("C\xf3digo Penal, artigos 1 a 5",null,AU.jq,null,null,null,null,null,null,null,null)
D.Dl=new A.aO(1,B.Q,D.eeT,null)
D.bmA=new C.I1("Entre na sua conta para gerar este m\xe9todo.")
D.uB=new C.I1(y.X)
D.bmB=new C.I1("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bmC=new C.I1("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.boE=new A.ag(61792,"MaterialIcons",!1)
D.bpN=new A.ag(983712,"MaterialIcons",!1)
D.brs=new A.a4(B.aO,40,B.qm,null,null,null)
D.bnK=new A.ag(58673,"MaterialIcons",!1)
D.bsD=new A.a4(D.bnK,18,null,null,null,null)
D.Oo=new A.a4(B.bX,20,As.xG,null,null,null)
D.boC=new A.ag(61752,"MaterialIcons",!1)
D.btE=new A.a4(D.boC,20,B.f,null,null,null)
D.a3M=new A.a4(B.de,19,D.Ld,null,null,null)
D.bvn=new A.a4(B.bX,20,AI.fw,null,null,null)
D.oW=new A.a4(AS.uR,16,null,null,null,null)
D.bqn=new A.a4(B.cU,null,D.mV,null,null,null)
D.bzh=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,Ac.mD,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bqn,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dwO=new A.X("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dvJ=new A.X("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dvQ=new A.X("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dud=new A.X("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dwA=new A.X("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dvI=new A.X("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dAC=new A.X("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dum=new A.X("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.c_s=w([D.dwO,D.dvJ,D.dvQ,D.dud,D.dwA,D.dvI,D.dAC,D.dum],x.L)
D.c4m=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.cig=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.c8h=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aEc=new C.H7(1,"Anterioridade da lei penal (legalidade)",y.U,D.c4m,D.cig,D.c8h,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l)
D.c4o=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.c8T=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.cfi=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.W],x.s)
D.aEa=new C.H7(2,"Lei penal no tempo",y.i,D.c4o,D.c8T,D.cfi,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q)
D.crY=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cpS=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.c6r=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aEe=new C.H7(3,"Lei excepcional ou tempor\xe1ria",y.w,D.crY,D.cpS,D.c6r,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C)
D.c8n=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cyz=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.c74=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aEd=new C.H7(4,"Tempo do crime",y.I,D.c8n,D.cyz,D.c74,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L)
D.c77=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.c4W=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cwl=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aEb=new C.H7(5,"Territorialidade",y.O,D.c77,D.c4W,D.cwl,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j)
D.a5c=w([D.aEc,D.aEa,D.aEe,D.aEd,D.aEb],x.h)
D.do9=new C.qI("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.doa=new C.qI("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cRp=w([D.do9,D.doa],x.l)
D.c5j=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aEk=new C.vp(1,"Anterioridade da lei penal (legalidade)",D.cRp,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.c5j,y.l)
D.doi=new C.qI("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.dof=new C.qI("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.cdM=w([D.doi,D.dof],x.l)
D.cE3=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aEl=new C.vp(2,"Lei penal no tempo",D.cdM,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cE3,y.Q)
D.doe=new C.qI("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.doh=new C.qI("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.csk=w([D.doe,D.doh],x.l)
D.ch2=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aEo=new C.vp(3,"Lei excepcional ou tempor\xe1ria",D.csk,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.ch2,y.C)
D.dod=new C.qI("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dog=new C.qI("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.czY=w([D.dod,D.dog],x.l)
D.cCv=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aEm=new C.vp(4,"Tempo do crime",D.czY,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cCv,y.L)
D.do8=new C.qI("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.doc=new C.qI("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dob=new C.qI("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.doj=new C.qI("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cwv=w([D.do8,D.doc,D.dob,D.doj],x.l)
D.cJ8=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aEn=new C.vp(5,"Territorialidade",D.cwv,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cJ8,y.j)
D.ON=w([D.aEk,D.aEl,D.aEo,D.aEm,D.aEn],x.G)
D.ckm=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.cih=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.cie=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cBC=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.chI=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aEu=new C.Ha(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.ckm,D.cih,D.cie,D.cBC,D.chI,y.l)
D.c1q=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.cnu=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cFv=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c1b=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.crB=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.W,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aEx=new C.Ha(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c1q,D.cnu,D.cFv,D.c1b,D.crB,y.Q)
D.cHG=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.cci=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.c7I=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.ctF=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c1k=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aEy=new C.Ha(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cHG,D.cci,D.c7I,D.ctF,D.c1k,y.C)
D.cbu=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.ckB=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.ctk=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cI4=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cPt=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aEw=new C.Ha(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.cbu,D.ckB,D.ctk,D.cI4,D.cPt,y.L)
D.cjW=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cwI=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.cde=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cL9=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.c6S=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aEv=new C.Ha(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cjW,D.cwI,D.cde,D.cL9,D.c6S,y.j)
D.P8=w([D.aEu,D.aEx,D.aEy,D.aEw,D.aEv],x.B)
D.c_8=new C.jK("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.c_b=new C.jK("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.c_1=new C.jK("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.c_e=new C.jK("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.c__=new C.jK("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.c7q=w([D.c_8,D.c_b,D.c_1,D.c_e,D.c__],x.W)
D.cOp=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aE6=new C.H6(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.c7q,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cOp,y.l)
D.bZX=new C.jK("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.c_d=new C.jK("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.bZV=new C.jK("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.bZT=new C.jK("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.bZZ=new C.jK("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cgO=w([D.bZX,D.c_d,D.bZV,D.bZT,D.bZZ],x.W)
D.cRa=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aE5=new C.H6(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cgO,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cRa,y.Q)
D.c_7=new C.jK("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.c_4=new C.jK("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.bZU=new C.jK("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.c_6=new C.jK("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.c_0=new C.jK("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.clQ=w([D.c_7,D.c_4,D.bZU,D.c_6,D.c_0],x.W)
D.cMW=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aE8=new C.H6(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.clQ,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cMW,y.C)
D.c_9=new C.jK("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.bZW=new C.jK("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.bZY=new C.jK("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.c_5=new C.jK("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.c_3=new C.jK("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c1F=w([D.c_9,D.bZW,D.bZY,D.c_5,D.c_3],x.W)
D.c8y=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aE9=new C.H6(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c1F,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.c8y,y.L)
D.c_2=new C.jK("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.bZS=new C.jK("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.c_a=new C.jK("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.bZR=new C.jK("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.c_c=new C.jK("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cPC=w([D.c_2,D.bZS,D.c_a,D.bZR,D.c_c],x.W)
D.cOt=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aE7=new C.H6(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cPC,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cOt,y.j)
D.Ph=w([D.aE6,D.aE5,D.aE8,D.aE9,D.aE7],x.u)
D.cue=w([],x.x)
D.Fd=w([],x.a)
D.abX=w([],x.Q)
D.abW=w([],x.b)
D.aM1=new A.bt(0,B.ar,B.Z1,B.hG,18)
D.PZ=w([D.aM1],A.J("q<bt>"))
D.c0u=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.ciG=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.c52=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aEf=new C.H8(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c0u,D.ciG,D.c52,y.l)
D.ckZ=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.c4w=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c2s=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aEg=new C.H8(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.ckZ,D.c4w,D.c2s,y.Q)
D.cdK=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.ckd=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.c9V=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aEi=new C.H8(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.cdK,D.ckd,D.c9V,y.C)
D.cmd=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cx_=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.c6T=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aEj=new C.H8(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.cmd,D.cx_,D.c6T,y.L)
D.cF9=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c0E=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c_G=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aEh=new C.H8(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cF9,D.c0E,D.c_G,y.j)
D.aeC=w([D.aEf,D.aEg,D.aEi,D.aEj,D.aEh],x.k)
D.ba9=new N.a7z(2)
D.cZO=new A.dD([0,A_.uy,1,D.ba9],A.J("dD<p,yu>"))
D.d5Y=new C.Xm(null,null)
D.deQ=new A.B(B.j4,D.xR,null)
D.ekM=new A.F("Sem conte\xfado neste t\xf3pico.",null,B.eJ,null,null,null,null,null,null,null,null)
D.df9=new A.B(AF.ke,D.ekM,null)
D.ein=new A.F("Nenhum fluxograma encontrado.",null,Ac.mD,null,null,null,null,null,null,null,null)
D.dfP=new A.B(B.hZ,D.ein,null)
D.Av=new A.o(!0,As.xG,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebc=new A.F("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,D.Av,null,null,null,null,null,null,null,null)
D.dgb=new A.B(Ap.m1,D.ebc,null)
D.ejS=new A.F("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,D.Av,null,null,null,null,null,null,null,null)
D.dgg=new A.B(B.cf,D.ejS,null)
D.bw8=new A.a4(Aq.qN,26,B.am,null,null,null)
D.dgq=new A.B(Ao.kf,D.bw8,null)
D.AW=new C.LF(0,"conceitos")
D.dxk=new A.X(D.AW,"Conceitual")
D.ta=new C.LF(1,"cornell")
D.dxl=new A.X(D.ta,"Cornell")
D.tb=new C.LF(2,"feynman")
D.dxm=new A.X(D.tb,"Feynman")
D.aAk=new C.LF(3,"sq3r")
D.dxn=new A.X(D.aAk,"SQ3R")
D.aAl=new C.LF(4,"comparativas")
D.dxo=new A.X(D.aAl,"Comparativas")
D.aAm=new C.LF(5,"fluxograma")
D.dxp=new A.X(D.aAm,"Fluxograma")
D.dAO=new A.aH(B.k5,Aw.r0,"CIV")
D.dAR=new A.aH(B.dK,Ae.yu,"DESP")
D.dAV=new A.aH(B.dD,Ax.oS,"TRIB")
D.dAW=new A.aH(B.qp,B.DT,"PREV")
D.dB_=new A.aH("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dB3=new A.aH(Ay.xh,Az.uL,"EMP")
D.bpV=new A.ag(984875,"MaterialIcons",!1)
D.dBa=new A.aH(B.xz,D.bpV,"PT")
D.dBn=new A.aH(B.dK,B.L2,"assets/images/fluxogramas-painel.webp")
D.dBt=new A.aH(B.ou,Bp.Of,"DH")
D.dBu=new A.aH(B.xc,G.O3,"FIN")
D.dBw=new A.aH(B.cK,B.cb,"LPE")
D.dBD=new A.aH(B.bb,B.jz,"assets/images/cornell-painel.webp")
D.dBE=new A.aH(B.er,AA.uN,"AMB")
D.dBF=new A.aH(B.bb,B.bY,"PC")
D.dBU=new A.aH("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dBY=new A.aH(B.am,A3.qe,"assets/images/praticar/resumos-hero.webp")
D.dC0=new A.aH(B.fi,B.cw,"FORM")
D.dC3=new A.aH(B.fi,B.xC,"assets/images/sq3r-painel.webp")
D.dCe=new A.aH(AB.iY,AC.le,"PORT")
D.dCq=new A.aH(B.Kk,B.uM,"POL")
D.dCF=new A.aH("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dCJ=new A.aH(B.qa,B.e6,"CF")
D.bol=new A.ag(61474,"MaterialIcons",!1)
D.dCO=new A.aH(B.j0,D.bol,"TRAB")
D.dCR=new A.aH(B.hw,B.ej,"PEN")
D.dCU=new A.aH(B.cx,B.e6,"PP")
D.dD3=new A.aH("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dDb=new A.aH("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dDh=new A.aH(B.lP,B.oR,"INT")
D.dDi=new A.aH(B.al,B.jY,"assets/images/feynman-painel.webp")
D.dDk=new A.aH(B.jZ,Ae.yp,"URB")
D.dDt=new A.aH("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dDv=new A.aH(B.os,B.fG,"TEO")
D.dDw=new A.aH(B.j2,AW.nm,"ADM")
D.dDy=new A.aH(B.ou,B.tK,"assets/images/comparativas-painel.webp")
D.dDH=new A.aH(B.am,B.aO,"RES")
D.dDM=new A.aH(B.k5,B.O1,"CONC")
D.AD=new A.F("Abrir",null,B.mF,null,null,null,null,null,null,null,null)
D.coj=w([D.a3M,B.P,D.AD,V.oY],x.p)
D.dHW=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,D.coj,null)
D.dJm=new C.aCe(null)
D.dJn=new C.aCf(null)
D.dJC=new C.aCg(null)
D.dJD=new C.aCh(null)
D.dJE=new C.aCj(null)
D.atJ=new A.ao(48,52)
D.dOe=new A.ab(44,44,G.a3c,null)
D.dRv=new N.Qx(B.z,B.z,B.z,B.z,O.o7,O.o7,B.cH)
D.Aa=new A.o(!0,U.dU,null,null,null,null,12,B.E,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.T9=new A.o(!0,B.m_,null,null,null,null,15,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.HU=new A.o(!0,null,null,null,null,null,12,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUI=new A.o(!0,B.jw,null,null,null,null,15,B.E,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avi=new A.o(!0,B.f1,null,null,null,null,13,B.a9,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWC=new A.o(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWO=new A.o(!0,B.M,null,null,null,null,26,B.a9,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dX3=new A.o(!0,U.dU,null,null,null,null,12,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXY=new A.o(!0,D.mV,null,null,null,null,16,B.K,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Tu=new A.o(!0,B.m_,null,null,null,null,15,null,B.bw,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYm=new A.o(!0,B.f1,null,null,null,null,15,B.K,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZd=new A.o(!0,B.f,null,null,null,null,15,B.K,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZl=new A.o(!0,B.eg,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_D=new A.o(!0,B.M,null,null,null,null,12,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_F=new A.o(!0,B.f,null,null,null,null,24,B.E,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_N=new A.o(!0,U.dU,null,null,null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e07=new A.o(!0,B.tV,null,null,null,null,12,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw9=new A.o(!0,B.lV,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1x=new A.o(!0,B.a2,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2y=new A.o(!0,Af.q9,null,null,null,null,12,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e36=new A.o(!0,B.m_,null,null,null,null,15,B.E,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.pA=new A.o(!0,B.m_,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awN=new A.o(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ZE=new A.E(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e4w=new A.o(!0,D.ZE,null,null,null,null,12,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awU=new A.o(!0,D.mV,null,null,null,null,13,B.a9,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4N=new A.o(!0,B.f,null,null,null,null,17,B.a_,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5p=new A.o(!0,B.f,null,null,null,null,16,B.a9,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,X.aa6,null,null,null)
D.e7l=new A.o(!0,B.a2,null,null,null,null,9.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7n=new A.o(!0,B.f,null,null,null,null,16,B.K,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8m=new A.o(!0,B.f1,null,null,null,null,16,B.K,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8p=new A.o(!0,null,null,null,null,null,12.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e97=new A.o(!0,B.a2,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYs=new A.o(!0,D.ZE,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9H=new A.F("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.dYs,null,null,null,null,null,null,null,null)
D.pF=new A.F("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e14=new A.o(!0,B.lZ,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb_=new A.F("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e14,null,null,null,null,null,null,null,null)
D.e3v=new A.o(!0,B.a2,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebs=new A.F("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.e3v,null,null,null,null,null,null,null,null)
D.ecV=new A.F("Nenhuma disciplina fundamental com esse nome.",null,Q.eY,null,null,null,null,null,null,null,null)
D.eg9=new A.F("Abrindo o resumo...",null,Aj.mG,null,null,null,null,null,null,null,null)
D.awX=new A.o(!0,B.bb,null,null,null,null,13,B.a9,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egO=new A.F("Anota\xe7\xf5es",null,D.awX,null,null,null,null,null,null,null,null)
D.ehw=new A.F("Perguntas",null,D.awX,null,null,null,null,null,null,null,null)
D.eiX=new A.F("Disciplinas fundamentais para estudo di\xe1rio:",null,Q.eY,null,null,null,null,null,null,null,null)
D.e5k=new A.o(!0,D.mV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elf=new A.F("Fechar",null,D.e5k,null,null,null,null,null,null,null,null)
D.enp=new A.F("Pesquisar fluxograma",null,B.bB,null,null,null,null,null,null,null,null)
D.dWt=new A.o(!0,B.Kp,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enw=new A.F("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.dWt,null,null,null,null,null,null,null,null)
D.enI=new A.F("N\xe3o foi poss\xedvel abrir",null,Ar.ed,null,null,null,null,null,null,null,null)
D.epy=new A.F("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.f5M=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.f5P=new A.z("resumos-areas-carrossel",x.O)
D.f68=new A.z("resumos-capa-materia-codigo",x.O)
D.f6j=new A.z("resumos-temas-progresso-barra",x.O)
D.f6K=new A.z("resumos-busca",x.O)
D.f7t=new A.z("resumos-areas-todas",x.O)
D.f7J=new A.z("resumos-ouvir",x.O)
D.f7X=new A.z("resumos-temas-progresso",x.O)
D.f8C=new A.z("fluxograma-cp-resultado",x.O)
D.azq=new A.z("resumos-alerta-prova",x.O)
D.f9d=new A.z("cornell-cp-modo-revisao",x.O)
D.f9o=new A.z("conceituais-cp-barra",x.O)
D.f9q=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.f9x=new A.z("fluxograma-cp-recomecar",x.O)
D.f9B=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.f9D=new A.z("fluxograma-codigo-penal-secao",x.O)
D.f9Z=new A.z("fluxograma-cp-busca-campo",x.O)
D.fa5=new A.z("fluxograma-cp-sim",x.O)
D.fam=new A.z("resumos-continuar",x.O)
D.faX=new A.z("fluxograma-cp-nao",x.O)
D.fbj=new A.z("cornell-codigo-penal-secao",x.O)
D.fbK=new A.z("resumos-tentar-de-novo",x.O)
D.azw=new A.z("resumos-atlas-vazio",x.O)
D.fc9=new A.z("resumos-estatisticas-metodo",x.O)
D.fca=new A.z("conceituais-codigo-penal-secao",x.O)
D.fcu=new A.z("resumos-erro-topico",x.O)
D.fcK=new A.z("feynman-codigo-penal-secao",x.O)
D.fcR=new A.z("resumo-concluir",x.O)
D.fd7=new A.z("resumos-folha-risquinho",x.O)
D.fez=new A.z("resumos-carregando-topico",x.O)
D.ffA=new A.z("conceituais-cp-progresso",x.O)
D.ffB=new A.z("feynman-cp-modo-revisao",x.O)
D.ffM=new A.z("resumos-areas-ver-todos",x.O)
D.ffP=new A.z("resumos-em-alta-vazio",x.O)
D.fgf=new At.RA(1,B.d0,null)
D.fgh=new At.RA(32,D.u2,null)})();(function staticFields(){$.a2Z=A.H(x.N,A.J("ls"))
$.dSZ=A.H(x.N,A.J("a9<ls?>"))})()};
(a=>{a["S+YK4XtDa5AQqdm5vaGGgLMtLKA="]=a.current})($__dart_deferred_initializers__);