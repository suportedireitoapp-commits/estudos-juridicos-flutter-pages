((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A4,AD,AE,C={
iY(d){var w
switch(d){case"cornell":w=D.dwQ
break
case"feynman":w=D.dyt
break
case"sq3r":w=D.dxe
break
case"comparativas":w=D.dyK
break
case"fluxograma":w=D.dwA
break
default:w=D.dx8
break}return w},
n8(d){var w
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
aoR(d){var w
switch(C.n8(d)){case"cornell":w="Cornell"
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
default:w="Conceituais"
break}return w},
Fp(d){var w=d.d
if(w==null)w=""
return new A.a8(A.a([d.a,d.b,d.c,w],x.s),A.dWC(),x.e).a3(0,"|")},
L8(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.at(o)<4)return p
try{v=o
u=A.a0(v).i("a8<1,c>")
t=A.G(new A.a8(v,A.dWB(),u),u.i("as.E"))
w=t
if(J.x(w,1).length===0||J.x(w,2).length===0)return p
v=J.x(w,0)
u=J.x(w,1)
s=J.x(w,2)
r=J.x(w,3).length===0?p:J.x(w,3)
return new E.hl(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
dYN(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=AH.dY_("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.J)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hl("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a3(t,"\n\n"),m,m)},
dYb(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.aa(t,v,u)}return t},
e58(d){var w=J.R(d),v=E.ik(w.h(d,"area"))
w=E.aVC(w.h(d,"total"))
return new C.kL(v,w==null?0:w)},
dAf(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.cL),h=J.R(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.aj(g),v=x.f;w.q();){u=w.gC(w)
if(v.b(u)){t=J.R(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.u(J.a7(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.u(J.a7(t))
i.push(new C.a8z(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.u(J.a7(u))
if((s==null?"":s).length!==0){t=t?l:B.b.u(J.a7(u))
i.push(new C.a8z(t==null?"":t,""))}}}q=A.a([],x.cb)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.aj(p),v=x.f;w.q();){o=w.gC(w)
if(v.b(o)){t=J.x(o,k)
t=t==null?l:B.b.u(J.a7(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.R(o)
s=t.h(o,"topico")
s=s==null?l:B.b.u(J.a7(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.u(J.a7(t))
q.push(new C.apT(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bC(m,E.ezF(),x.N).bC(0,new C.b4E()))
return new C.b4D(n,i,q,E.ik(h.h(d,j)).length===0?l:E.ik(h.h(d,j)))},
dAV(d){var w="revisao_final",v=new C.ba0(),u=J.R(d),t=E.ik(u.h(d,"conceito")),s=E.ik(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.ba_(t,s,r,v,E.ik(u.h(d,w)).length===0?null:E.ik(u.h(d,w)))},
dNp(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.b_(d,d.gD(d),w.i("b_<aU.E>")),u=x.f,w=w.i("aU.E"),t=x.N,s=x.z,r=i,q=r;v.q();){p=v.d
if(p==null)p=w.a(p)
o=J.R(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cY(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cY(u.a(B.X.bz(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.u(J.a7(l))
if((l==null?"":l)==="cornell"){k=C.dAf(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.u(J.a7(p))
if((p==null?"":p)==="feynman"){j=C.dAV(m)
if(!j.gpP())r=j}}}return new C.VU(q,r)},
esg(d){var w,v,u,t,s=A.I(x.N,x.S)
for(w=J.aj(d);w.q();){v=J.x(w.gC(w),"area")
u=v==null?null:B.b.u(J.a7(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}w=s.$ti.i("bz<1,2>")
w=A.f4(new A.bz(s,w),new C.dpc(),w.i("M.E"),x.U)
t=A.G(w,A.N(w).i("M.E"))
B.c.by(t,new C.dpd())
return t},
aWp(){var w=0,v=A.l(x.a5),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aWp=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.bb().b
p===$&&A.f()
w=7
return A.b(p.KU("get_resumos_areas_counts",x.z).aJ(0,B.bk),$async$aWp)
case 7:r=e
p=J.dp(x.j.a(r),x.P)
p=new A.a8(p,C.dYO(),A.N(p).i("a8<aU.E,kL>")).bC(0,new C.dqX())
o=A.G(p,p.$ti.i("M.E"))
B.c.by(o,new C.dqY())
q=o
if(J.at(q)!==0){u=q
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
return A.b(E.aVW("area",B.yX),$async$aWp)
case 8:u=l.esg(e)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aWp,v)},
dqH(d){var w=0,v=A.l(x.Z),u,t,s,r
var $async$dqH=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=B.b.u(d)
s=A.aa(s,"%","")
t=A.aa(s,","," ")
if(t.length<2){u=D.aac
w=1
break}s=$.bb().b
s===$&&A.f()
r=J
w=3
return A.b(s.a1("resumos_juridicos").aI(0,"id, area, tema, subtema, ordem_subtema").jt("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").bR(80).aJ(0,B.bk),$async$dqH)
case 3:s=r.dp(f,x.P)
s=new A.a8(s,E.dGZ(),A.N(s).i("a8<aU.E,hl>")).bC(0,new C.dqI())
s=A.G(s,s.$ti.i("M.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dqH,v)},
dru(d,e,f,g){var w=0,v=A.l(x.I),u,t,s,r
var $async$dru=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=$.bb().b
r===$&&A.f()
t=r.a1("resumos_juridicos").aI(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.u(e)
if(r.length!==0)t=t.ac("id",r)
else{if(d.length!==0)t=t.ac("area",d)
if(g.length!==0)t=t.ac("tema",g)
if(f.length!==0)t=t.ac("subtema",f)}r=t.bR(1).f9().aJ(0,B.bk)
w=3
return A.b(r,$async$dru)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.dOE(J.cY(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dru,v)},
drg(d){return C.etD(d)},
etD(d){var w=0,v=A.l(x.cU),u,t,s,r
var $async$drg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=$.bb().b
t===$&&A.f()
s=C
r=J
w=3
return A.b(t.a1("resumo_metodologias").aI(0,"metodo, conteudo").ac("resumo_id",d).aJ(0,B.bk),$async$drg)
case 3:u=s.dNp(r.dp(f,x.P))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$drg,v)},
aoC(d,e){return C.ew_(d,e)},
ew_(b5,b6){var w=0,v=A.l(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aoC=A.h(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.bb().b
b1===$&&A.f()
r=b1
q=r.gaL().e.a
if(q==null)throw A.y(D.bjJ)
t=4
w=7
return A.b(r.a1("resumo_metodologias").aI(0,"conteudo").ac("resumo_id",b5.a).ac("metodo",b6).f9().aJ(0,B.bk),$async$aoC)
case 7:p=b9
b1=p
o=b1==null?null:J.x(b1,"conteudo")
if(x.f.b(o)&&J.ct(o)){b1=J.cY(o,x.N,x.z)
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
d=A.a4(["Authorization","Bearer "+q.c],e,e)
a0=x.z
a1=A.a4(["role","system","content","Voc\xea \xe9 um professor de direito muito did\xe1tico. Retorne apenas JSON puro sem blocos de markdown."],e,a0)
a2=b5.f
if(a2==null)a2=""
a3=a2.length>2e4?B.b.Y(a2,0,2e4):a2
a4="LEGISLA\xc7\xc3O: "+b5.b+" / "+b5.c+" / "+A.n(b5.d)+"\nRESUMO ORIGINAL: "+a3+"\n\n"
w=12
return A.b(b1.jK("assistente-juridica",Bj.ds6(A.a([a1,A.a4(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aJ(0,B.KS),$async$aoC)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a1(b3)
if(b1 instanceof A.tF){l=b1
if(l.a===403)throw A.y(D.bjL)
if(l.a===429)throw A.y(D.bjK)
throw A.y(D.ur)}else throw A.y(D.ur)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.X.bz(0,n,null)}catch(b7){k=A.a1(b7)
j=A.an(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.x(n,"error")!=null)throw A.y(D.ur)
a5=J.x(n,"choices")
if(x.j.b(a5)){e=J.R(a5)
e=e.gbt(a5)&&b1.b(e.gP(a5))}else e=!1
if(e){a6=J.x(b1.a(J.f6(a5)),"message")
if(b1.b(a6)){e=J.x(a6,"content")
a3=B.b.u(A.n(e==null?"":e))}}if(a3.length===0){e=J.x(n,"reply")
if(e==null)e=J.x(n,"text")
a3=B.b.u(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.ur)
e=A.aa(a3,"```json","")
a7=B.b.u(A.aa(e,"```",""))
a8=B.b.cD(a7,"{")
a9=B.b.nw(a7,"}")
b0=B.X.bz(0,a8>=0&&a9>=a8?B.b.Y(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.aE(D.ur)
b1=x.N
i=J.cY(b0,b1,x.z)
if(!(b6==="cornell"?!C.dAf(i).gpP():!C.dAV(i).gpP()))throw A.y(D.ur)
t=14
w=17
return A.b(r.a1("resumo_metodologias").hw(A.a4(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.K),"resumo_id,metodo").aJ(0,B.eo),$async$aoC)
case 17:t=2
w=16
break
case 14:t=13
b4=s.pop()
h=A.a1(b4)
g=A.an(b4)
w=16
break
case 13:w=2
break
case 16:u=i
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aoC,v)},
dQf(d,e,f,g,h){return new C.AJ(h,e,f,g,d,null)},
dVQ(d){var w=E.e0(d)
if(B.b.k(w,"lei penal especial"))return D.dwJ
if(B.b.k(w,"processual penal"))return D.dy3
if(B.b.k(w,"penal"))return D.dy0
if(B.b.k(w,"processual civil"))return D.dwS
if(B.b.k(w,"civil"))return D.dw1
if(B.b.k(w,"constitucional"))return D.dxT
if(B.b.k(w,"administrativo"))return D.dyI
if(B.b.k(w,"tributario"))return D.dw8
if(B.b.k(w,"processual do trabalho"))return D.dwn
if(B.b.k(w,"trabalho"))return D.dxZ
if(B.b.k(w,"empresarial"))return D.dwg
if(B.b.k(w,"financeiro"))return D.dwH
if(B.b.k(w,"previdenciario"))return D.dw9
if(B.b.k(w,"ambiental"))return D.dwR
if(B.b.k(w,"urbanistico"))return D.dyv
if(B.b.k(w,"humanos"))return D.dwG
if(B.b.k(w,"internacional"))return D.dys
if(B.b.k(w,"desportivo"))return D.dw4
if(B.b.k(w,"portugues"))return D.dxp
if(B.b.k(w,"politicas publicas"))return D.dxA
if(B.b.k(w,"formacao"))return D.dxb
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dyH
if(B.b.k(w,"concorrencial"))return D.dyY
return D.dyT},
kL:function kL(d,e){this.a=d
this.b=e},
a8z:function a8z(d,e){this.a=d
this.b=e},
apT:function apT(d,e){this.a=d
this.b=e},
b4D:function b4D(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b4E:function b4E(){},
HC:function HC(d,e){this.a=d
this.b=e},
ba_:function ba_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ba0:function ba0(){},
VU:function VU(d,e){this.a=d
this.b=e},
dpc:function dpc(){},
dpd:function dpd(){},
dqX:function dqX(){},
dqY:function dqY(){},
dqI:function dqI(){},
GH:function GH(d){this.a=d},
aCr:function aCr(d,e,f){this.c=d
this.d=e
this.a=f},
bMT:function bMT(d){this.a=d},
bMV:function bMV(d,e){this.a=d
this.b=e},
bMU:function bMU(){},
bMW:function bMW(){},
bMX:function bMX(){},
bMY:function bMY(){},
bMZ:function bMZ(){},
bN_:function bN_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
AJ:function AJ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.y=f
_.z=g
_.Q=h
_.a=i},
al0:function al0(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=null
_.Q="areas"
_.as=!0
_.ay=_.ax=_.at=!1
_.CW=""
_.cx=k
_.c=_.a=_.dy=_.dx=_.db=_.cy=null},
dcG:function dcG(){},
dcH:function dcH(){},
dca:function dca(){},
dbU:function dbU(){},
dbV:function dbV(){},
dbW:function dbW(d,e){this.a=d
this.b=e},
dbX:function dbX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dct:function dct(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dc1:function dc1(){},
dc2:function dc2(){},
dc3:function dc3(){},
dc_:function dc_(d){this.a=d},
dc0:function dc0(d,e){this.a=d
this.b=e},
dbQ:function dbQ(d,e){this.a=d
this.b=e},
dbR:function dbR(d,e){this.a=d
this.b=e},
dbS:function dbS(){},
dbT:function dbT(d){this.a=d},
dbr:function dbr(d,e){this.a=d
this.b=e},
dbs:function dbs(d,e,f){this.a=d
this.b=e
this.c=f},
dbt:function dbt(d,e){this.a=d
this.b=e},
dbu:function dbu(){},
dbv:function dbv(d){this.a=d},
dc8:function dc8(d){this.a=d},
dbK:function dbK(d,e){this.a=d
this.b=e},
dbL:function dbL(d){this.a=d},
dbM:function dbM(d){this.a=d},
dbN:function dbN(d,e){this.a=d
this.b=e},
dc5:function dc5(d){this.a=d},
dc6:function dc6(d,e){this.a=d
this.b=e},
dc7:function dc7(d,e,f){this.a=d
this.b=e
this.c=f},
dbD:function dbD(d,e,f){this.a=d
this.b=e
this.c=f},
dbC:function dbC(d,e,f){this.a=d
this.b=e
this.c=f},
dbB:function dbB(){},
dbz:function dbz(d){this.a=d},
dbA:function dbA(d){this.a=d},
dbx:function dbx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dbw:function dbw(d){this.a=d},
dby:function dby(){},
dcq:function dcq(d){this.a=d},
dcr:function dcr(d){this.a=d},
dcp:function dcp(d){this.a=d},
dcs:function dcs(d,e){this.a=d
this.b=e},
dbH:function dbH(d){this.a=d},
dbG:function dbG(d){this.a=d},
dbI:function dbI(d){this.a=d},
dbF:function dbF(d){this.a=d},
dbJ:function dbJ(d){this.a=d},
dbE:function dbE(d){this.a=d},
dck:function dck(d){this.a=d},
dci:function dci(){},
dcj:function dcj(){},
dch:function dch(d){this.a=d},
dcf:function dcf(d){this.a=d},
dce:function dce(d,e,f){this.a=d
this.b=e
this.c=f},
dcg:function dcg(d,e,f){this.a=d
this.b=e
this.c=f},
dc9:function dc9(d){this.a=d},
dbO:function dbO(d){this.a=d},
dc4:function dc4(d,e,f){this.a=d
this.b=e
this.c=f},
dcC:function dcC(d){this.a=d},
dcD:function dcD(d){this.a=d},
dcA:function dcA(d){this.a=d},
dcB:function dcB(d,e){this.a=d
this.b=e},
dcz:function dcz(d,e){this.a=d
this.b=e},
dcy:function dcy(){},
dcx:function dcx(d){this.a=d},
dco:function dco(d){this.a=d},
dcn:function dcn(d){this.a=d},
dcm:function dcm(d,e){this.a=d
this.b=e},
dcl:function dcl(d,e,f){this.a=d
this.b=e
this.c=f},
dbP:function dbP(d,e){this.a=d
this.b=e},
dcc:function dcc(){},
dcd:function dcd(d){this.a=d},
dcb:function dcb(d){this.a=d},
dbY:function dbY(d,e){this.a=d
this.b=e},
dcw:function dcw(d,e){this.a=d
this.b=e},
dcu:function dcu(){},
dcv:function dcv(d){this.a=d},
dcE:function dcE(d){this.a=d},
dcF:function dcF(d,e){this.a=d
this.b=e},
dbZ:function dbZ(d,e,f){this.a=d
this.b=e
this.c=f},
EK:function EK(d,e){this.c=d
this.a=e},
bSN:function bSN(d){this.a=d},
aIO:function aIO(d,e){this.b=d
this.a=e},
a_d:function a_d(d,e){this.c=d
this.a=e},
a_e:function a_e(d,e){this.c=d
this.a=e},
bYa:function bYa(d){this.a=d},
bYb:function bYb(d){this.a=d},
Rb:function Rb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
afs:function afs(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
c7I:function c7I(d){this.a=d},
c7J:function c7J(d,e){this.a=d
this.b=e},
c7K:function c7K(d){this.a=d},
c7M:function c7M(d,e){this.a=d
this.b=e},
c7L:function c7L(d){this.a=d},
Kf:function Kf(d,e){this.a=d
this.b=e},
a70:function a70(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
agf:function agf(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
cbg:function cbg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cbf:function cbf(d){this.a=d},
cbh:function cbh(d){this.a=d},
cb4:function cb4(d,e){this.a=d
this.b=e},
cb5:function cb5(d){this.a=d},
cb3:function cb3(d,e){this.a=d
this.b=e},
cbw:function cbw(d,e){this.a=d
this.b=e},
cbx:function cbx(d,e){this.a=d
this.b=e},
cbi:function cbi(d,e){this.a=d
this.b=e},
cbj:function cbj(d,e){this.a=d
this.b=e},
cbk:function cbk(d){this.a=d},
cbo:function cbo(d,e){this.a=d
this.b=e},
cbp:function cbp(d,e,f){this.a=d
this.b=e
this.c=f},
cbq:function cbq(d,e){this.a=d
this.b=e},
cbr:function cbr(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbn:function cbn(d){this.a=d},
cbl:function cbl(d){this.a=d},
cbe:function cbe(d,e,f){this.a=d
this.b=e
this.c=f},
cbd:function cbd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cbv:function cbv(d,e){this.a=d
this.b=e},
cbt:function cbt(d,e){this.a=d
this.b=e},
cbu:function cbu(d){this.a=d},
cbs:function cbs(d){this.a=d},
cbA:function cbA(){},
cbB:function cbB(d){this.a=d},
cbC:function cbC(d){this.a=d},
cbD:function cbD(d,e){this.a=d
this.b=e},
cbz:function cbz(d,e){this.a=d
this.b=e},
cbE:function cbE(){},
cbG:function cbG(d){this.a=d},
cbF:function cbF(d){this.a=d},
cbb:function cbb(){},
cbc:function cbc(d){this.a=d},
cbH:function cbH(){},
cby:function cby(d){this.a=d},
cb8:function cb8(d){this.a=d},
cb7:function cb7(d){this.a=d},
cb9:function cb9(d){this.a=d},
cb6:function cb6(d){this.a=d},
cba:function cba(d){this.a=d},
ahn:function ahn(d,e,f){this.c=d
this.d=e
this.a=f},
aLV:function aLV(){this.d=!1
this.c=this.a=null},
clL:function clL(d){this.a=d},
clK:function clK(d){this.a=d},
eBU(d,e,f){var w,v,u,t,s,r=E.dpG(d,e)
if(r==null)return null
w=E.e0(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
if(E.e0(s.a)===w)return s}return null},
dZn(d){var w,v,u="process",t=E.e0(d),s=A.aa(t," ","-")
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
ewP(d){var w
if(!x.f.b(d))return null
w=Aq.dJx(J.cY(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.cq(w.c,0,new C.du4())===0?null:w},
dWj(d,e){var w,v=C.dZn(d),u=$.a1z.H(0,v)
if(u!=null){$.a1z.m(0,v,u)
return A.dG(u,x.C)}w=$.dFa.h(0,v)
if(w==null){w=new C.drf(e,d,v).$0()
$.dFa.m(0,v,w)}return w},
ev_(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.u(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.u(p).length!==0}else p=!1
if(p)return q}o=E.e0(g)
n=E.e0(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.J)(l),++u){m=l[u]
if(E.e0(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.J)(v),++r){q=v[r]
if(E.e0(q.b)===n){s=q.d
s=s!=null&&B.b.u(s).length!==0}else s=!1
if(s)return q}}return null},
dr2(d,e,f,g){var w=0,v=A.l(x.a8),u,t
var $async$dr2=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.dWj(d,null),$async$dr2)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.ev_(t,e,f,g)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dr2,v)},
et9(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.e0(e)
if(i.length===0)return D.Eu
w=A.a([],x.a)
for(v=J.aj(d);v.q();){u=v.gC(v)
t=u.a
s=E.e0(t)
if(A.fu(s,i,0))w.push(new C.xF(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.J)(u),++r){q=u[r]
p=q.a
o=E.e0(p)
if(A.fu(o,i,0))w.push(new C.xF(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){l=o[m]
k=l.b
j=E.e0(k)
if(A.fu(j,i,0))w.push(new C.xF(t,p,k,l.a))
if(w.length>=80)return w}}}return A.ce(w,0,A.cS(80,"count",x.S),x.g).bu(0)},
du4:function du4(){},
du3:function du3(){},
drf:function drf(d,e,f){this.a=d
this.b=e
this.c=f},
xF:function xF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aWK(d,e,f){return C.ev9(d,e,f)},
ev9(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aWK=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.ew0(e)
p=$.qS()
o=A.a([A_.Qp(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Y(f,0,f.length-4)
w=6
return A.b(p.hk(0,U.rG(n,o,m,m)),$async$aWK)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.an(k)
if(d.e!=null)d.X(x.q).f.ap(G.zE)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aWK,v)},
dUH(d){var w,v=A.aa(d,"\u2014",",")
v=A.aa(v,"\u2013","-")
v=A.aa(v,"\u201c",'"')
v=A.aa(v,"\u201d",'"')
v=A.aa(v,"\u2018","'")
v=A.aa(v,"\u2019","'")
w=A.W("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.aa(v,w,"")},
eqQ(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dUH(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.e_(B.b.u(w[u]),A.W("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ew0(b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.15 0.39 0.92",a9=null,b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.J)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dtl(s)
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
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.J)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b6.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.kC([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.Y
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.a8(v,new C.dtm(),x.D).a3(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.er("")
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
if(a1!=null){j=a1+" rg 40 "+B.l.aO(a2-4,1)+" 515 "+B.l.aO(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.l.aO(a2,1)
a3=C.dUH(f)
a3=A.aa(a3,"\\","\\\\")
a3=A.aa(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.aa(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fd.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.B4($.wr())
a5=new C.dtn(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aR(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.pO()},
FU:function FU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aA2:function aA2(d){this.a=d},
byy:function byy(d){this.a=d},
byz:function byz(d,e){this.a=d
this.b=e},
byx:function byx(d){this.a=d},
MM:function MM(d,e){this.c=d
this.a=e},
aIz:function aIz(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
c4Z:function c4Z(d){this.a=d},
c4Y:function c4Y(d){this.a=d},
c5_:function c5_(d,e){this.a=d
this.b=e},
c4X:function c4X(d,e){this.a=d
this.b=e},
c4W:function c4W(d,e){this.a=d
this.b=e},
dtl:function dtl(d){this.a=d},
dtm:function dtm(){},
dtn:function dtn(d){this.a=d},
aWL(d,e,f){return C.eva(d,e,f)},
eva(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aWL=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.ew1(e)
p=$.qS()
o=A.a([A_.Qp(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Y(f,0,f.length-4)
w=6
return A.b(p.hk(0,U.rG(n,o,m,m)),$async$aWL)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.an(k)
if(d.e!=null)d.X(x.q).f.ap(G.zE)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aWL,v)},
dUG(d){var w,v=A.aa(d,"\u2014",",")
v=A.aa(v,"\u2013","-")
v=A.aa(v,"\u201c",'"')
v=A.aa(v,"\u201d",'"')
v=A.aa(v,"\u2018","'")
v=A.aa(v,"\u2019","'")
w=A.W("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.aa(v,w,"")},
eqP(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dUG(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.e_(B.b.u(w[u]),A.W("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ew1(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.57 0.25 0.05",a9=null,b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.J)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dto(s)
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
for(q=s.length,l=744,p=0;p<s.length;s.length===q||(0,A.J)(s),++p){k=s[p].a
if(l-(k[1]*1.45+k[5])<52&&m.length!==0){b4.push(m)
m=A.a([],v)
l=744}j=k[5]
i=k[1]
l-=j+i
m.push(new A.kC([k[0],i,k[2],k[3],k[4],l]))
l-=k[1]*0.45}if(m.length!==0)b4.push(m)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.Y
v=A.a([],w)
for(o=0;o<b4.length;++o)v.push(5+o*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.a8(v,new C.dtp(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(o=0;o<b4.length;){h.push(y.s+(v[o]+1)+" 0 R >>")
g=new A.er("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n0.57 0.25 0.05 rg 0 796 595 4 re f\n"
for(q=b4[o],k=q.length,u=0;u<q.length;q.length===k||(0,A.J)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.l.aO(a2-4,1)+" 515 "+B.l.aO(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.l.aO(a2,1)
a3=C.dUG(f)
a3=A.aa(a3,"\\","\\\\")
a3=A.aa(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.aa(a3,")","\\)")+") Tj ET\n"
g.a+=j}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fd.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.B4($.wr())
a5=new C.dtq(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(o=0;o<h.length;o=n){a6.push(a4.gD(0))
n=o+1
a5.$1(""+n+" 0 obj\n"+h[o]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aR(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.pO()},
FV:function FV(d,e,f,g,h,i,j,k,l,m){var _=this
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
aA3:function aA3(d){this.a=d},
byB:function byB(d){this.a=d},
byC:function byC(d,e){this.a=d
this.b=e},
byA:function byA(d){this.a=d},
MN:function MN(d,e){this.c=d
this.a=e},
aIC:function aIC(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
c5y:function c5y(d){this.a=d},
c5x:function c5x(d){this.a=d},
c5z:function c5z(d,e){this.a=d
this.b=e},
c5w:function c5w(d,e){this.a=d
this.b=e},
c5v:function c5v(d,e){this.a=d
this.b=e},
c5u:function c5u(d,e){this.a=d
this.b=e},
c5t:function c5t(d,e){this.a=d
this.b=e},
dto:function dto(d){this.a=d},
dtp:function dtp(){},
dtq:function dtq(d){this.a=d},
aWM(d,e,f){return C.evb(d,e,f)},
evb(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aWM=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.ew2(e)
p=$.qS()
o=A.a([A_.Qp(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Y(f,0,f.length-4)
w=6
return A.b(p.hk(0,U.rG(n,o,m,m)),$async$aWM)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.an(k)
if(d.e!=null)d.X(x.q).f.ap(G.zE)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aWM,v)},
dUF(d){var w,v=A.aa(d,"\u2014",",")
v=A.aa(v,"\u2013","-")
v=A.aa(v,"\u201c",'"')
v=A.aa(v,"\u201d",'"')
v=A.aa(v,"\u2018","'")
v=A.aa(v,"\u2019","'")
w=A.W("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.aa(v,w,"")},
eqO(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dUF(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.e_(B.b.u(w[u]),A.W("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ew2(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9="0.25 0.38 0.07",b0=null,b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.J)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dtr(s)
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
for(q=s.length,j=744,l=0;l<s.length;s.length===q||(0,A.J)(s),++l){p=s[l].a
if(j-(p[1]*1.45+p[5])<52&&k.length!==0){b4.push(k)
k=A.a([],v)
j=744}m=p[5]
i=p[1]
j-=m+i
k.push(new A.kC([p[0],i,p[2],p[3],p[4],j]))
j-=p[1]*0.45}if(k.length!==0)b4.push(k)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.Y
v=A.a([],w)
for(o=0;o<b4.length;++o)v.push(5+o*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.a8(v,new C.dts(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(o=0;o<b4.length;){h.push(y.s+(v[o]+1)+" 0 R >>")
g=new A.er("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n0.25 0.38 0.07 rg 0 796 595 4 re f\n"
for(q=b4[o],p=q.length,u=0;u<q.length;q.length===p||(0,A.J)(q),++u){m=q[u].a
f=m[0]
e=m[1]
d=m[2]
a0=m[3]
a1=m[4]
a2=m[5]
if(f.length===0)continue
if(a1!=null){m=a1+" rg 40 "+B.l.aO(a2-4,1)+" 515 "+B.l.aO(e*1.45,1)+" re f\n"
g.a+=m}m=d?"F2":"F1"
i=B.l.aO(a2,1)
a3=C.dUF(f)
a3=A.aa(a3,"\\","\\\\")
a3=A.aa(a3,"(","\\(")
m="BT /"+m+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.aa(a3,")","\\)")+") Tj ET\n"
g.a+=m}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fd.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.B4($.wr())
a5=new C.dtt(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(o=0;o<h.length;o=a7){a6.push(a4.gD(0))
a7=o+1
a5.$1(""+a7+" 0 obj\n"+h[o]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aR(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.pO()},
q8:function q8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
uM:function uM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i},
aA4:function aA4(d){this.a=d},
byE:function byE(d){this.a=d},
byF:function byF(d,e){this.a=d
this.b=e},
byD:function byD(d){this.a=d},
GD:function GD(d,e){this.c=d
this.a=e},
afk:function afk(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
c5G:function c5G(){},
c5F:function c5F(d){this.a=d},
c5B:function c5B(d){this.a=d},
c5C:function c5C(d,e){this.a=d
this.b=e},
c5A:function c5A(d,e){this.a=d
this.b=e},
c5D:function c5D(d,e){this.a=d
this.b=e},
c5E:function c5E(d){this.a=d},
c5H:function c5H(d){this.a=d},
c5J:function c5J(d,e,f){this.a=d
this.b=e
this.c=f},
c5I:function c5I(d){this.a=d},
c5K:function c5K(d,e){this.a=d
this.b=e},
c5L:function c5L(d){this.a=d},
c5M:function c5M(d){this.a=d},
c5N:function c5N(d,e,f){this.a=d
this.b=e
this.c=f},
dtr:function dtr(d){this.a=d},
dts:function dts(){},
dtt:function dtt(d){this.a=d},
dSG(d,e,f,g,h,i,j,k){return new C.aPu(d,f,g,k,i,e,j,h,null)},
dRL(d,e,f,g,h,i,j,k,l,m,n){return new C.aIx(e,f,g,n,d,i,j,m,k,l,h,null)},
aVk(d,e,f,g,h){var w=null,v=A.p(14),u=A.ab(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a4,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.q(w,A.w(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,1/0)},
dTs(d){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<3;++w){v=d[w]
s.push(new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,u,B.i,u,0,A.a([A.q(u,u,B.h,u,u,new A.u(B.cH,u,u,u,u,u,B.ad),u,7,u,H.nd,u,u,u,7),B.ai,new A.aN(1,B.P,A.d(v,u,u,u,u,u,D.nK,u,u,u),u)],t),u),u))}return C.aVk(N.BJ,D.Km,B.he,s,"Pegadinhas de prova")},
dTr(d,e,f,g){var w=null
return C.aVk(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ad(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.I,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a1u(d,e,f,g){return C.eof(d,e,f,g)},
eof(d,e,f,g){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a1u=A.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.qS()
p=A.a([A_.Qp(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Y(f,0,f.length-4)
w=6
return A.b(q.hk(0,U.rG(o,p,n,n)),$async$a1u)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a1(l)
r=A.an(l)
if(d.e!=null)d.X(x.q).f.ap(G.zE)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a1u,v)},
dUE(d){var w,v=A.aa(d,"\u2014",",")
v=A.aa(v,"\u2013","-")
v=A.aa(v,"\u201c",'"')
v=A.aa(v,"\u201d",'"')
v=A.aa(v,"\u2018","'")
v=A.aa(v,"\u2019","'")
w=A.W("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.aa(v,w,"")},
eqN(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dUE(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.e_(B.b.u(w[u]),A.W("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
dXn(d){var w,v,u,t,s,r,q,p,o,n="0.08 0.37 0.45",m="0.98 0.98 0.98",l="0.12 0.16 0.22",k="1.00 0.95 0.95",j=A.a([],x.B)
for(w=d.length,v=x.R,u=x.s,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=new C.afq("0.03 0.57 0.70",n,A.a([],v))
r.Cz(0,"SQ3R, CODIGO PENAL, ART. "+s.a,10,!0,n,null,0,92)
r.Cz(0,s.b,20,!0,n,null,6,46)
r.kv(0,"Texto da lei",11,!0,n,m,14)
r.kv(0,s.c,11,!1,l,m,4)
q=new C.dtw(r)
q.$3(1,"Explorar",A.a([s.d],u))
q.$4$numerado(2,"Perguntar",s.e,!0)
q.$3(3,"Ler",s.f)
q.$4$numerado(4,"Recitar sem olhar",s.r,!0)
q.$3(5,"Revisar",s.w)
r.kv(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",k,16)
for(p=s.x,o=0;o<3;++o)r.kv(0,"- "+p[o],11,!1,l,k,4)
r.kv(0,"Frase para guardar: "+s.y,11,!0,n,"0.93 0.99 1.00",14)
r.Cz(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
j.push(r)}return C.dUU(j)},
dXm(d){var w,v,u,t,s,r,q,p,o,n,m="0.62 0.09 0.30",l=null,k="0.98 0.98 0.98",j="0.12 0.16 0.22",i="0.99 0.95 0.97",h="1.00 0.95 0.95",g=A.a([],x.B)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
s=new C.afq("0.86 0.15 0.47",m,A.a([],v))
s.Cz(0,"TABELAS COMPARATIVAS, CODIGO PENAL, ART. "+t.a,10,!0,m,l,0,92)
s.Cz(0,t.b,20,!0,m,l,6,46)
s.kv(0,"Texto da lei",11,!0,m,k,14)
s.kv(0,t.c,11,!1,j,k,4)
r=t.d
q=t.e
s.kv(0,r+"  x  "+q,12,!0,m,i,16)
for(p=t.f,r+=": ",q+=": ",o=0;o<5;++o){n=p[o]
s.kv(0,n.a.toUpperCase(),11,!0,m,i,12)
s.kv(0,r+n.b,11,!1,j,l,4)
s.kv(0,q+n.c,11,!1,j,"1.00 0.98 0.92",4)}s.kv(0,"Conclusao da comparacao",12,!0,m,i,16)
s.kv(0,t.r,11,!1,j,i,4)
s.kv(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",h,16)
for(r=t.w,o=0;o<3;++o)s.kv(0,"- "+r[o],11,!1,j,h,4)
s.kv(0,"Frase para guardar: "+t.x,11,!0,m,i,14)
s.Cz(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",l,18,100)
g.push(s)}return C.dUU(g)},
dUU(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.bl)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.J)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.J)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aH(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.kC([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aH(s,p,o))}if(b2.length===0)b2.push(new A.aH(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.Y
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.a8(v,new C.dn5(),x.D).a3(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.er("")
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
if(a4!=null){q=a4+" rg 40 "+B.l.aO(a5-4,1)+" 515 "+B.l.aO(a1*1.45,1)+" re f\n"
d.a+=q}q=a2?"F2":"F1"
p=B.l.aO(a5,1)
o=C.dUE(a0)
o=A.aa(o,"\\","\\\\")
o=A.aa(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.aa(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fd.bL(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.n(0)+"endstream")}a6=new A.B4($.wr())
a7=new C.dn6(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.J)(a8),++u)a7.$1(B.b.aR(B.m.n(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.pO()},
FX:function FX(d,e,f,g,h,i,j,k,l,m){var _=this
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
jz:function jz(d,e,f){this.a=d
this.b=e
this.c=f},
FT:function FT(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aA6:function aA6(d){this.a=d},
byL:function byL(d){this.a=d},
byK:function byK(d){this.a=d},
byJ:function byJ(d){this.a=d},
aA1:function aA1(d){this.a=d},
byw:function byw(d){this.a=d},
byv:function byv(d){this.a=d},
byu:function byu(d){this.a=d},
aPu:function aPu(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
csT:function csT(d,e){this.a=d
this.b=e},
UY:function UY(d,e){this.c=d
this.a=e},
bbw:function bbw(d,e){this.a=d
this.b=e},
UX:function UX(d,e){this.c=d
this.a=e},
bbr:function bbr(d,e){this.a=d
this.b=e},
bbq:function bbq(){},
aIx:function aIx(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
afq:function afq(d,e,f){this.a=d
this.b=e
this.c=f},
dtw:function dtw(d){this.a=d},
dn5:function dn5(){},
dn6:function dn6(d){this.a=d},
dJW(d,e,f,g){return new C.aqI(g,e,f,d,null)},
aqI:function aqI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b14:function b14(){},
b15:function b15(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b13:function b13(d){this.a=d}},D,A5,AF,AG,AH,H,A6,AI,AJ,I,AK,AL,W,N,AM,AN,A7,AO,AP,AQ,AR,AS,Ah,Q,Ai,AT,L,AU,Aj,Ak,R,AV,AW,AX,A8,AY,AZ,O,B_,B0,Al,A9,X,P,Am,B1,An,B2,B3,B4,B5,B6,B7,B8,Ao,Aa,B9,Ba,Ab,Y,Bb,Bc,Ac,F,Ad,S,Bd,Be,Ap,M,Z,Bf,E,G,Bg,Aq,Ar,T,K,Ae,Bh,A_,Bi,A0,Af,As,At,Au,Bj,Av,Bk,Bl,Bm,Bn,Bo,Aw,Bp,Bq,Ax,Br,Bs,U,Bt,Bu,Ay,Bv,Bw,Bx,By,Bz,BA,BB,Az,A1,Ag,BC,BD,A2,BE,V,BF,AA,A3,AB,BG,BH,AC
J=c[1]
A=c[0]
B=c[2]
A4=c[162]
AD=c[431]
AE=c[299]
C=a.updateHolder(c[26],C)
D=c[620]
A5=c[198]
AF=c[207]
AG=c[885]
AH=c[120]
H=c[619]
A6=c[805]
AI=c[220]
AJ=c[206]
I=c[407]
AK=c[607]
AL=c[916]
W=c[240]
N=c[650]
AM=c[409]
AN=c[654]
A7=c[660]
AO=c[651]
AP=c[929]
AQ=c[653]
AR=c[570]
AS=c[791]
Ah=c[893]
Q=c[633]
Ai=c[955]
AT=c[499]
L=c[254]
AU=c[762]
Aj=c[506]
Ak=c[550]
R=c[566]
AV=c[577]
AW=c[470]
AX=c[280]
A8=c[272]
AY=c[182]
AZ=c[467]
O=c[71]
B_=c[603]
B0=c[415]
Al=c[405]
A9=c[710]
X=c[479]
P=c[718]
Am=c[571]
B1=c[326]
An=c[705]
B2=c[442]
B3=c[548]
B4=c[323]
B5=c[411]
B6=c[370]
B7=c[568]
B8=c[191]
Ao=c[956]
Aa=c[395]
B9=c[957]
Ba=c[696]
Ab=c[342]
Y=c[364]
Bb=c[446]
Bc=c[219]
Ac=c[702]
F=c[242]
Ad=c[406]
S=c[433]
Bd=c[284]
Be=c[337]
Ap=c[818]
M=c[179]
Z=c[439]
Bf=c[157]
E=c[127]
G=c[788]
Bg=c[549]
Aq=c[150]
Ar=c[784]
T=c[243]
K=c[174]
Ae=c[785]
Bh=c[612]
A_=c[173]
Bi=c[666]
A0=c[752]
Af=c[412]
As=c[512]
At=c[321]
Au=c[490]
Bj=c[141]
Av=c[503]
Bk=c[218]
Bl=c[500]
Bm=c[498]
Bn=c[711]
Bo=c[408]
Aw=c[358]
Bp=c[524]
Bq=c[343]
Ax=c[936]
Br=c[230]
Bs=c[925]
U=c[229]
Bt=c[420]
Bu=c[239]
Ay=c[592]
Bv=c[443]
Bw=c[444]
Bx=c[445]
By=c[428]
Bz=c[448]
BA=c[449]
BB=c[452]
Az=c[453]
A1=c[454]
Ag=c[589]
BC=c[222]
BD=c[378]
A2=c[391]
BE=c[753]
V=c[483]
BF=c[652]
AA=c[873]
A3=c[874]
AB=c[146]
BG=c[636]
BH=c[869]
AC=c[383]
C.kL.prototype={
aC(){return A.a4(["area",this.a,"total",this.b],x.N,x.z)}}
C.a8z.prototype={}
C.apT.prototype={}
C.b4D.prototype={
gpP(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.HC.prototype={}
C.ba_.prototype={
gpP(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.VU.prototype={}
C.GH.prototype={
n(d){return this.a},
$ibr:1}
C.aCr.prototype={
C8(d,e){var w,v,u,t,s,r,q,p=A.a([],x.c0),o=new C.bMT(p)
for(w=A.W("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).iT(0,d),w=new A.ot(w.a,w.b,w.c),v=x.a0,u=0;w.q();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Y(d,u,r),e)
q=s[0]
q.toString
if(B.b.S(q,"**")||B.b.S(q,"__"))o.$2(B.b.Y(q,2,q.length-2),e.qM(B.f,B.I))
else if(B.b.S(q,"`"))o.$2(B.b.Y(q,1,q.length-1),e.bTq(Ab.ft,"monospace"))
else if(B.b.S(q,"["))o.$2(B.b.Y(q,1,B.b.cD(q,"]")),e.Sk(Ab.ft,B.ko))
else o.$2(B.b.Y(q,1,q.length-1),e.bTr(B.be,B.bw))
u=r+s[0].length}o.$2(B.b.aK(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ad(b6,b6,B.dE,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.W("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.aa(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("as.E"),t=x.a6,s=x.T,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.u(p)
if(o.length===0){c2.push(B.N)
continue}n=A.W("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).bD(o)
if(n!=null){c2.push(new A.B(B.oy,new A.tN(new C.bMV(A.mz(n.b[2]),n),b6),b6))
continue}if(B.b.S(o,"|")&&B.b.cR(o,"|")){m=A.a([],t)
while(r<q){l=B.b.u(c4[r])
if(!B.b.S(l,"|")||!B.b.cR(l,"|"))break
k=A.G(new A.a8(A.a(B.b.Y(l,1,l.length-1).split("|"),w),new C.bMW(),v),u)
if(!B.c.cF(k,new C.bMX()))m.push(k);++r}--r
if(m.length!==0){j=B.c.cq(m,0,new C.bMY())
q=Bf.bFF(B.ci)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.ap.j(0.16):B.H
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.C8(a0,g?c0.qM(B.f,B.I):c0)
e.push(new A.bd(D.aGl,new A.B(B.eU,A.eK(new A.bl(b6,a0,b6,B.a6,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new M.jW(new A.u(f,b6,b6,b6,b6,b6,B.k),e))}c2.push(new A.B(B.kM,new A.Dt(B.G,!1,b6,b6,b6,M.Yc(q,i,b6,Bl.J5,Z.rF),B.E,b6,b6),b6))}continue}i=A.W("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.dae)
continue}if(B.b.S(o,"#")){a1=A.W("^#{1,6}",!0,!1,!1,!1).bD(o).b[0].length
q=A.W("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.u(A.aa(o,q,""))
if(c2.length!==0)if(J.z(B.c.gal(c2).a,new A.F(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.C8(a2,new A.o(!0,B.f,b6,b6,b6,b6,q*b9,B.I,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.O(0,i,0,7),A.eK(new A.bl(b6,q,b6,B.a6,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.F(b7+a2,c3)))}else{i=A.W(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.W("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.W("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bD(o)
a4=B.m.Z(p.length-B.b.aTO(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(AD.ua,A.q(b6,b6,B.h,b6,b6,D.aGF,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.qM(B.ap,B.I),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.W(b8,!0,!1,!1,!1)
q=A.h9(o,q,"",0)}q=b5.C8(q,c0)
c2.push(new A.B(new A.O(8+a4*2,0,0,5),new A.aV(B.G,B.d,B.e,B.n,b6,B.i,b6,0,A.a([new A.ac(i,b6,g,b6),new A.aN(1,B.P,A.eK(new A.bl(b6,q,b6,B.a6,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),b6),b6))}else if(B.b.S(o,">")){i=A.W("^>\\s?",!0,!1,!1,!1)
a5=B.b.u(A.h9(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.S(B.b.u(c4[a6]),">")))break
i=B.b.u(c4[a6])
g=A.W("^>\\s?",!0,!1,!1,!1)
a7=B.b.u(A.h9(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.W("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).bD(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.u(B.b.aK(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.an:B.ap
b1=B.c.aT(c2,new C.bMZ())
if(a9)q=b1?new A.F("resumos-alerta-prova-"+c2.length,c3):D.ax3
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ao(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.al(D.bmR,b0,b6,b6,b6,20),Ad.j8],c1))
e=b5.C8(a5,c0)
f.push(new A.aN(1,B.P,A.eK(new A.bl(b6,e,b6,B.a6,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.q(b6,new A.aV(B.G,B.d,B.e,B.n,b6,B.i,b6,0,f,b6),B.h,b6,b6,new A.u(i,b6,new A.bi(B.z,B.z,B.z,new A.ar(b0,4,B.A,-1)),new A.az(g,g,g,g),b6,b6,B.k),b6,b6,q,As.k6,B.hF,b6,b6,1/0))}else{b2=A.W("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).bD(o)
if(b2!=null&&!B.b.S(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.u(i)
q=q[2]
q.toString
i=new A.ao(10,10)
b4=new A.ar(B.ci,1,B.A,-1)
c2.push(A.q(b6,new A.tN(new C.bN_(b5,b3,c0,B.b.u(q)),b6),B.h,b6,b6,new A.u(B.f.j(0.035),b6,new A.bi(b4,b4,b4,b4),new A.az(i,i,i,i),b6,b6,B.k),b6,b6,b6,B.bY,BH.Cq,b6,b6,1/0))}else{q=b5.C8(o,c0)
c2.push(new A.B(B.bY,A.eK(new A.bl(b6,q,b6,B.a6,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.bd(Bi.tp,AY.dCx(A.w(c2,B.n,b6,B.d,B.e,0,B.i)),b6)}}
C.AJ.prototype={
M(){return new C.al0(D.cqq,D.aab,Ar.Es,T.bx,T.bx,D.Eu,B.q,new A.cR(B.bj,$.aF()))}}
C.al0.prototype={
gahh(){var w=this.db
return w==null?this.db=new A.eF(0,!0,null,null,null,A.a([],x.F),$.aF()):w},
gazk(){var w=this.dx
return w==null?this.dx=A.kf(!0,null,!0,!0,null,null,!1):w},
gHN(){var w=this.dy
return w==null?this.dy=Ae.yW:w},
gaFa(){var w,v,u,t,s=A.a([],x.t)
for(w=J.aj(this.w);w.q();){v=w.gC(w)
u=J.R(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.u(J.a7(t))
if((t==null?"":t).length===0)u=C.n8(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.u(J.a7(u))
u=C.n8(u==null?"":u)===C.n8(this.a.d)}if(u)s.push(v)}return s},
gaJd(){return J.nN(this.d,0,new C.dcG())},
gbLH(){return J.nN(this.f,0,new C.dcH())},
a0(){this.a6()
this.B_()
this.xp()},
p(){var w=this,v=w.cy
if(v!=null)v.T(0)
v=w.cx
v.a5$=$.aF()
v.a_$=0
v=w.db
if(v!=null)v.p()
v=w.dx
if(v!=null)v.p()
w.a7()},
BH(d){return this.bvT(d)},
bvT(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$BH=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$BH)
case 7:r=f
q=A.bm(J.x(r.a,d))
if(q==null||q.length===0){u=T.bx
w=1
break}p=J.fO(x.j.a(B.X.bz(0,q,null)),x.f)
p=A.f4(p,new C.dca(),p.$ti.i("M.E"),x.P)
p=A.G(p,A.N(p).i("M.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=T.bx
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$BH,v)},
xp(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$xp=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=Aq.dFO().bZ(new C.dbU())
m=t.BH("resumos:favoritos")
l=t.BH("resumos:recentes")
k=A5.Ft("resumos").bZ(new C.dbV())
w=3
return A.b(n,$async$xp)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dbW(t,j))
w=4
return A.b(m,$async$xp)
case 4:s=e
w=5
return A.b(l,$async$xp)
case 5:r=e
w=6
return A.b(k,$async$xp)
case 6:q=e
w=7
return A.b(K.qo("resumo_"+C.n8(t.a.d)),$async$xp)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dbX(t,s,r,q,p))
o=t.CW
if(B.b.u(o).length!==0)t.Ow(o)
case 1:return A.j(u,v)}})
return A.k($async$xp,v)},
C_(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$C_=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.BH("resumos:favoritos"),$async$C_)
case 3:s=e
w=4
return A.b(t.BH("resumos:recentes"),$async$C_)
case 4:r=e
w=5
return A.b(A5.Ft("resumos"),$async$C_)
case 5:q=e
w=6
return A.b(K.qo("resumo_"+C.n8(t.a.d)),$async$C_)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dct(t,s,r,q,p))
case 1:return A.j(u,v)}})
return A.k($async$C_,v)},
ax4(d){var w=J.dj(this.gHN()),v=x.cM,u=v.i("f_<M.E,c>")
return A.cz(new A.f_(new A.Y(new A.e_(w.er(w,new C.dc1()).dM(0,new C.dc2(),x.I),v),d,v.i("Y<M.E>")),new C.dc3(),u),u.i("M.E")).a},
bgr(d){return this.ax4(new C.dc_(E.e0(d)))},
bgs(d,e){return this.ax4(new C.dc0(E.e0(d),E.e0(e)))},
H6(d,e,f){return this.bvL(d,e,f,f.i("L<0>?"))},
bvL(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$H6=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$H6)
case 7:r=i
q=A.bm(J.x(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dp(x.j.a(B.X.bz(0,q,null)),x.P)
n=A.N(o).i("@<aU.E>").ci(f).i("a8<1,2>")
m=A.G(new A.a8(o,e,n),n.i("as.E"))
p=m
o=J.at(p)===0?null:p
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
return A.k($async$H6,v)},
C7(d,e){return this.bok(d,e)},
bok(d,e){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o
var $async$C7=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bk(),$async$C7)
case 6:s=g
w=7
return A.b(s.aQ("String",d,B.X.bp(e,null)),$async$C7)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a1(o)
q=A.an(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$C7,v)},
B_(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$B_=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.H6("resumos_areas_cache_v1",C.dYO(),x.U),$async$B_)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dbQ(r,n))
t=5
r.a.toString
w=8
return A.b(C.aWp(),$async$B_)
case 8:q=e
if(r.c==null){w=1
break}if(J.bD(q)){p=A.aT("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dbR(r,q))
p=J.bC(q,new C.dbS(),x.P)
p=A.G(p,p.$ti.i("as.E"))
w=9
return A.b(r.C7("resumos_areas_cache_v1",p),$async$B_)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dbT(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$B_,v)},
p6(d){return this.b5H(d)},
b5H(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$p6=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.dWj(d,null)
r.l(new C.dbr(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.H6(p,E.dYP(),x.bg),$async$p6)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.dpG(r.f,d)
if(o!=null||n!=null)r.l(new C.dbs(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.aop(d),$async$p6)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bD(q)){p=A.aT("Temas vazios.")
throw A.y(p)}r.l(new C.dbt(r,q))
m=J.bC(q,new C.dbu(),x.P)
m=A.G(m,m.$ti.i("as.E"))
w=9
return A.b(r.C7(p,m),$async$p6)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.dbv(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$p6,v)},
blq(){this.cx.cA(0,B.ch)
this.l(new C.dc8(this))},
aG4(d){var w,v=this
v.l(new C.dbK(v,d))
w=v.cy
if(w!=null)w.T(0)
if(v.z!=null)return
if(B.b.u(d).length===0){v.l(new C.dbL(v))
return}v.l(new C.dbM(v))
v.cy=A.cw(Ap.lW,new C.dbN(v,d))},
Ow(d){return this.bkW(d)},
bkW(a5){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Ow=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.et9(r.f,a5)
a1=E.e0(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.aj(r.d);i.q();){h=i.gC(i)
g=h.a
f=E.e0(g)
if(A.fu(f,a1,0)&&!B.c.aT(a0,new C.dc5(h)))a3.push(new C.xF(g,null,null,""))}a3=A.G(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.CW===a5)r.l(new C.dc6(r,q))
t=4
w=7
return A.b(C.dqH(a5),$async$Ow)
case 7:p=a7
if(r.c==null||r.CW!==a5||J.bD(p)){w=1
break}o=A.ay(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.J)(a3),++e){n=a3[e]
h=E.e0(n.a)
g=n.b
g=E.e0(g==null?"":g)
f=n.c
J.bc(o,h+"|"+g+"|"+E.e0(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.aj(p);o.q();){k=o.gC(o)
a2=E.e0(k.b)
a3=E.e0(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.e0(i==null?"":i)
if(J.bc(m,j))J.bc(l,new C.xF(k.b,k.c,k.d,k.a))}r.l(new C.dc7(r,q,l))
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
return A.k($async$Ow,v)},
I_(d,e){return this.b73(d,e)},
b73(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$I_=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.d6(B.H,null,new C.dbD(t,e,d),null,r,!0,!0,!0,null,null,!1,!1,x.A),$async$I_)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.rt(s,!1),$async$I_)
case 4:case 1:return A.j(u,v)}})
return A.k($async$I_,v)},
Gc(d){return this.bg0(d)},
bg0(a7){var w=0,v=A.l(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$Gc=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=a7.f
if(a4!=null&&B.b.u(a4).length!==0){u=a7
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
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$Gc)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dr2(a4,i,h,j),$async$Gc)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaTx()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.bg(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hl(i,a4,j,h,f,e,d,a0,a1,a2)
w=1
break}t=2
w=6
break
case 4:t=3
a5=s.pop()
o=A.a1(a5)
n=A.an(a5)
w=6
break
case 3:w=2
break
case 6:r.a.toString
t=13
a4=a7.d
if(a4==null)a4=""
w=16
return A.b(C.dru(a7.b,a7.a,a4,a7.c),$async$Gc)
case 16:m=a9
a4=!1
if(m!=null)if(m.f!=null){a4=m.f
a4.toString
a4=B.b.u(a4).length!==0}if(a4){u=m
w=1
break}t=2
w=15
break
case 13:t=12
a6=s.pop()
l=A.a1(a6)
k=A.an(a6)
w=15
break
case 12:w=2
break
case 15:u=a7
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gc,v)},
rt(d,e){return this.b6Y(d,e)},
Xb(d){return this.rt(d,!0)},
b6Y(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$rt=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.ax){w=1
break}q.ax=!0
p=!1
t=3
o=d
m=d.f
w=m==null||B.b.u(m).length===0?6:7
break
case 6:p=!0
m=q.c
m.toString
O.lW(null,null,!1,null,new C.dbz(d),m,null,!0,x.H)
w=8
return A.b(q.Gc(d),$async$rt)
case 8:o=g
m=q.c
if(m!=null&&p){A.ai(m,!0).c5()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.u(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(O.lW(null,null,!0,null,new C.dbA(d),m,null,!0,x.cB),$async$rt)
case 11:n=g
w=J.z(n,!0)&&q.c!=null?12:13
break
case 12:q.ax=!1
w=14
return A.b(q.rt(d,e),$async$rt)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.X7(o,e),$async$rt)
case 15:w=16
return A.b(q.C_(),$async$rt)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.ai(m,!0).c5()}q.ax=!1
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rt,v)},
Fr(d){return this.b6W(d)},
b6W(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$Fr=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=J.R(d)
r=E.ik(s.h(d,"id"))
q=E.ik(s.h(d,"area"))
p=E.ik(s.h(d,"tema"))
s=E.ik(s.h(d,"subtema")).length===0?null:E.ik(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.p6(q),$async$Fr)
case 5:w=1
break
case 4:w=6
return A.b(t.Xb(new E.hl(r,q,p,s,null,null,null,null,null,null)),$async$Fr)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Fr,v)},
Fs(d){return this.b6X(d)},
b6X(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Fs=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.Xb(new E.hl(d.d,d.a,t,s,null,null,null,null,null,null)),$async$Fs)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.I_(s,t),$async$Fs)
case 9:w=7
break
case 8:w=10
return A.b(u.p6(t),$async$Fs)
case 10:case 7:case 3:return A.j(null,v)}})
return A.k($async$Fs,v)},
X7(d,e){return this.b6x(d,e)},
b6x(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$X7=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.af(s,B.Z,x.w).w
t=u.c
t.toString
w=2
return A.b(Bk.Fx(B.B.j(0.8),!0,"Fechar resumo",t,new C.dbx(u,s.a.a>=1024,d,e),new C.dby(),Ap.lW,x.H),$async$X7)
case 2:return A.j(null,v)}})
return A.k($async$X7,v)},
A(d){var w=null,v=this.z
return A.q(w,v==null?this.bKl(d):this.bKx(d,v),B.h,B.R,w,w,w,w,w,w,w,w,w,w)},
ais(){switch(this.a.d){case"cornell":var w=D.dxP
break
case"feynman":w=D.dyf
break
case"sq3r":w=D.dyF
break
case"comparativas":w=D.dx5
break
case"fluxograma":w=D.dyW
break
default:w=D.dy4
break}return w},
bBe(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="PlayfairDisplay",i=C.iY(l.a.d),h=x.w,g=A.af(d,B.Z,h).w.a.a>=1024,f=g?0:A.af(d,B.bz,h).w.r.b
h=g?225:250+f
w=l.a.d
if(w==null)w="conceitos"
w=A.cW(0,new A.nE(A.dS(i.c,D.U8,k,k,k,k,new C.dcq(i),!1,B.b_,B.b0,!0,k,new A.F("resumos-capa-metodo-"+w,x.O),k,k,k),D.U8,k),k)
v=i.a
u=A.cW(0,new A.dV(A.LJ(90,v,k,!1),k),k)
t=g?32:16
s=g?32:16
r=B.B.j(0.42)
q=B.f.j(0.14)
r=A.bB(k,!0,k,A.aR(!1,B.D,!0,k,A.au(!1,k,!0,Bn.Rm,B.au,!0,k,k,k,k,D.f6z,k,k,k,k,k,k,l.Q!=="areas"?new C.dcr(l):new C.dcs(l,d),k,k,k,k,k,k,k),B.h,r,0,k,k,new A.fE(0,new A.ar(q,1,B.A,-1)),k,k,B.O),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,k,"Voltar",k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,B.aa,k)
q=l.ais()
q=A.d(q.a,k,k,k,k,k,A.ad(k,k,B.f,k,k,k,k,k,j,k,k,g?32:28,k,k,B.aI,k,1.02,!0,k,k,k,k,k,N.O7,k,k),k,k,k)
p=l.ais()
o=g?34:30
n=x.bV
m=x.p
return A.q(k,new A.aO(B.U,k,B.a1,B.r,A.a([w,D.dnT,u,A.cW(0,new A.B(new A.O(t,12+f,s,20),A.w(A.a([r,B.bB,q,A.d(p.b,k,k,k,k,k,A.ad(k,k,i.b,k,k,k,k,k,j,k,k,o,B.bw,k,B.F,k,1.02,!0,k,k,k,k,k,A.a([new A.el(v,B.M,14)],n),k,k),k,k,k),B.N,A.d(l.ais().c,k,1,B.v,k,k,A.ad(k,k,A.d9(3875536895),k,k,k,k,k,j,k,k,12.5,B.bw,k,k,k,k,!0,k,k,k,k,k,A.a([new A.el(B.B,B.M,6)],n),k,k),k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k),k)],m),k),B.V,k,k,N.V2,k,h,D.f4R,k,k,k,k,k)},
b7h(){var w=this
return A.K(A.a([w.XJ(B.cy,"Favoritos",new C.dbH(w),w.Q==="favoritos"),w.XJ(B.da,"Conclu\xeddos",new C.dbI(w),w.Q==="concluidos"),w.XJ(B.d0,"Recentes",new C.dbJ(w),w.Q==="recentes"),w.aue(B.es,"Estat\xedsticas",w.gbxS()),w.aue(B.d1,"Em Alta",w.gbxP())],x.p),B.j,null,B.d,B.e,0,null,null)},
XJ(d,e,f,g){var w,v,u=null,t=A.p(16),s=A.p(16),r=this.a
r=A.al(d,g?C.iY(r.d).b:C.iY(r.d).a,u,u,u,28)
w=A.dF(B.x,A.d(e,u,1,u,u,u,A.ad(u,u,g?B.f:B.dE,u,u,u,u,u,u,u,u,12,u,u,B.a4,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,B.b4)
v=g?C.iY(this.a.d).a:B.H
return A.Z(A.aR(!1,B.D,!0,t,A.au(!1,s,!0,new A.B(B.kQ,A.w(A.a([r,B.N,w,Bd.eO,A.q(u,u,B.h,u,u,new A.u(v,u,u,A.p(999),u,u,B.k),u,3,u,u,u,u,u,22)],x.p),B.j,u,B.d,B.J,0,B.i),u),u,!0,u,u,u,u,new A.F("resumos-atalho-"+e.toLowerCase(),x.O),u,u,u,u,u,u,f,u,u,u,u,u,u,u),B.h,B.H,0,u,u,u,u,u,B.O),1)},
aue(d,e,f){return this.XJ(d,e,f,!1)},
bxT(){var w=null,v=this.c
v.toString
A.d6(B.H,w,new C.dck(this),w,v,!0,!0,!1,w,w,!1,!1,x.H)},
ag0(d,e,f){var w=null,v=A.p(16),u=A.ab(B.ci,1)
return A.Z(A.q(w,A.w(A.a([A.al(d,Bb.bE,w,w,w,21),B.al,A.d(E.yC(e),w,w,w,w,w,AC.Ab,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.e1z,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.w,w,u,v,w,w,B.k),w,w,w,w,I.a_s,w,w,w),1)},
bxQ(){var w=null,v=this.c
v.toString
A.d6(B.H,w,new C.dch(this),w,v,!0,!0,!0,w,w,!1,!1,x.H)},
azp(d,e,f,g,h,i){var w,v,u,t=null,s=A.af(d,B.Z,x.w).w,r=A.aZ(A.q(t,t,B.h,t,t,new A.u(B.f.j(0.22),t,t,A.p(999),t,t,B.k),t,6,t,t,t,t,t,48),t,t,t),q=e==null,p=q?C.iY(this.a.d).a:e
p=A.q(t,t,B.h,t,t,new A.u(p,t,t,A.p(999),t,t,B.k),t,22,D.f5A,t,t,t,t,4)
w=A.al(g,q?C.iY(this.a.d).a:e,t,t,t,21)
v=x.p
u=A.a([A.d(i,t,t,t,t,t,Bo.rX,t,t,t)],v)
if(h!=null)B.c.v(u,A.a([B.aK,A.d(h,t,t,t,t,t,B.bt,t,t,t)],v))
return A.cj(!0,A.q(t,A.dE(A.w(A.a([r,B.L,A.K(A.a([p,B.ai,w,Ad.j8,A.Z(A.w(u,B.n,t,B.d,B.e,0,B.i),1),A.aW(t,t,t,t,Ba.Dw,t,t,new C.dc9(d),t,t,t,t,t)],v),B.j,t,B.d,B.e,0,t,t),B.Y,f],v),B.aC,t,B.d,B.e,0,B.i),t,B.E,t,t,t,t,!1,B.C),B.h,t,new A.aB(0,1/0,0,s.a.b*0.88),D.aHR,t,t,t,B.eK,AM.xV,t,t,t),B.W,!1)},
azo(d,e,f,g){return this.azp(d,null,e,f,null,g)},
aG5(d){var w=this,v=null,u=w.gazk(),t=A.ad(v,v,B.f.j(0.72),v,v,v,v,v,v,v,v,14,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),s=A.q(v,AO.qU,B.h,v,v,B.fp,v,40,v,B.xS,v,v,v,40),r=w.CW.length===0?v:A.aW(v,v,v,v,AP.a2u,v,v,new C.dbO(w),v,v,v,"Limpar busca",v)
return new A.ac(v,60,A.aR(!1,B.D,!0,v,A.cU(v,B.u,!1,v,!0,B.r,v,A.cX(),w.cx,v,v,v,v,v,2,A.ef(v,new A.cd(4,A.p(999),new A.ar(B.f.j(0.15),1,B.A,-1)),v,B.ih,v,v,v,v,!0,new A.cd(4,A.p(999),new A.ar(B.f.j(0.15),1,B.A,-1)),v,v,v,v,v,BF.oe,!0,v,v,v,v,new A.cd(4,A.p(999),AQ.IM),v,v,v,v,v,v,v,v,t,d,v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,s,v,v,v,v,v,v,r,v,v,v,v,v,v),B.E,!0,v,v,!0,v,!1,u,B.aL,v,v,v,D.f0h,v,v,v,v,v,1,v,v,!1,"\u2022",v,w.gbG4(),v,v,v,!1,v,v,!1,v,!0,v,B.aq,v,v,v,v,v,v,v,v,v,v,v,B.ks,!0,B.ah,v,B.aU,v,v,v,v),B.h,v,0,v,v,v,v,v,B.h5),v)},
ahb(d,e){var w=null,v=x.p,u=A.a([D.boB,B.Y,A.d(d,w,w,w,w,w,B.eP,B.K,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.L,A.hz(B.cV,w,e,A.hJ(w,w,w,w,w,w,w,w,w,Ab.ft,w,w,w,w,w,D.aF4,w,w,w,w))],v))
return new A.B(G.Lx,A.w(u,B.j,w,B.d,B.e,0,B.i),w)},
a1D(d){return this.ahb(d,null)},
bgY(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.h7(m.gaFa()),j=k==null,i=j?"Direito Constitucional":E.ik(J.x(k,"area"))
if(j)w="Direitos e Garantias Fundamentais"
else{j=J.R(k)
w=E.ik(j.h(k,"subtema")).length===0?E.ik(j.h(k,"tema")):E.ik(j.h(k,"subtema"))}j=A.p(16)
v=A.p(16)
u=A.a([C.iY(m.a.d).a.j(0.2),C.iY(m.a.d).a.j(0.05)],x.X)
t=A.p(16)
s=A.ab(C.iY(m.a.d).a.j(0.35),1)
r=A.cF(B5.tj,new A.ac(76,88,new C.EK(i,l),l),B.V,l)
q=m.a.d
p=x.p
q=A.K(A.a([A.al(B.kV,C.iY(q).b,l,l,l,12),Be.kj,A.Z(A.dF(B.ac,A.d("CONTINUAR ESTUDANDO",l,1,l,l,l,A.ad(l,l,C.iY(q).b,l,l,l,l,l,l,l,l,10,l,l,B.I,l,l,!0,l,0.7,l,l,l,l,l,l),l,l,l),B.h,B.b4),1)],p),B.j,l,B.d,B.e,0,l,l)
o=A.d(w,l,1,B.v,l,l,I.atA,l,l,l)
n=m.a.d
return A.aR(!1,B.D,!0,j,A.au(!1,v,!0,A.vb(A.K(A.a([r,Af.rA,A.Z(A.w(A.a([q,B.cd,o,B.cd,A.K(A.a([A.q(l,l,B.h,l,l,new A.u(C.iY(n).b,l,l,l,l,l,B.ad),l,6,l,l,l,l,l,6),B.aQ,A.Z(A.d(i,l,1,B.v,l,l,A.ad(l,l,C.iY(n).b.j(0.9),l,l,l,l,l,l,l,l,11.5,l,l,B.a_,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),1)],p),B.j,l,B.d,B.e,0,l,l)],p),B.n,l,B.ak,B.e,0,B.i),1),new A.B(I.Z1,A.al(B.kR,C.iY(m.a.d).b,l,l,l,28),l)],p),B.j,l,B.d,B.e,0,l,l),l,new A.u(l,l,s,t,l,new A.b1(B.ac,B.aP,B.T,u,l,l),B.k),88,l,l),l,!0,l,l,l,l,D.f3h,l,l,l,l,l,l,new C.dc4(m,k,i),l,l,l,l,l,l,l),B.h,B.H,0,l,l,l,l,l,B.O)},
bKl(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.af(d,B.Z,n).w.a.a>=1024,l=m?32:16,k=B.b.u(p.CW).length===0,j=m?0:A.af(d,B.bz,n).w.r.b,i=m?225:250+j,h=p.gahh(),g=m?i:i-32,f=p.c
f.toString
m=A.af(f,B.Z,n).w.a.a>=1024
w=p.aG5("Buscar mat\xe9ria, tema ou t\xf3pico")
n=m?B.cA:B.e4
f=m?B.qv:B.uf
v=x.p
n=A.a([new A.B(new A.O(0,g,0,0),A.q(o,new A.aO(B.U,o,B.a1,B.r,A.a([AN.Qd,new A.B(f,m?A.K(A.a([D.b4V,B.eg,new A.ac(520,o,w,o)],v),B.j,o,B.d,B.e,0,o,o):A.w(A.a([D.egz,B.Y,w],v),B.j,o,B.d,B.e,0,B.i),o)],v),o),B.V,o,o,new A.u(o,o,o,n,o,B.uP,B.k),o,o,D.f1v,o,o,o,o,o),o),p.bBe(d)],v)
g=A.a([p.b7h(),B.ag],v)
f=p.Q
if(f!=="areas")B.c.v(g,A.a([p.bwr(f)],v))
else{f=A.a([],v)
if(k)B.c.v(f,A.a([p.bgY(),AX.cT],v))
if(!k)f.push(p.bFY())
else if(p.as&&J.bD(p.d))f.push(new A.B(Ak.m1,A.aZ(A.M4(o,C.iY(p.a.d).a,o,o,o,o,o,o,o,o),o,o,o),o))
else if(p.ay)f.push(p.ahb("N\xe3o foi poss\xedvel carregar os resumos agora.",p.gbdX()))
else if(J.bD(p.d))f.push(p.a1D("Nenhum resumo importado ainda."))
else{k=A.a([],v)
u=p.bHC()
t=p.a
s=t.Q
r=C.iY(t.d)
q=t.z
t=t.y==null?o:new C.dcC(p)
s=A.a([u,B.bm,new A.Gx(t,q,r.a,s,B.O6,o)],v)
if(C.n8(p.a.d)==="conceituais")B.c.v(s,A.a([B.bm,p.bHE()],v))
if(p.a.d==="cornell")B.c.v(s,A.a([B.bm,D.dEh],v))
if(p.a.d==="feynman")B.c.v(s,A.a([B.bm,D.dEi],v))
if(p.a.d==="fluxograma")B.c.v(s,A.a([B.bm,D.dEj],v))
if(p.a.d==="sq3r")B.c.v(s,A.a([B.bm,D.dEk],v))
if(p.a.d==="comparativas")B.c.v(s,A.a([B.bm,D.dEg],v))
B.c.v(k,s)
B.c.v(f,k)}B.c.v(g,f)}n=A.bv(!0,o,A.a([new A.aO(B.U,o,B.a1,B.h,n,o),new A.B(new A.O(l,14,l,48),A.aZ(new A.bd(A9.pQ,A.w(g,B.aC,o,B.d,B.e,0,B.i),o),o,o,o),o)],v),h,o,B.W,o,o,B.C,!1)
k=p.gahh()
return new A.aO(B.U,o,B.a1,B.r,A.a([n,C.dJW("resumos",C.iY(p.a.d).a,new C.dcD(p),k)],v),o)},
bHE(){var w,v,u,t,s,r,q,p=this,o=null,n=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.dYN(w)!=null){v=C.dYN(w)
v.toString
n.push(v)}u=new A.Y(n,new C.dcA(p),x.bI).gD(0)
v=x.p
t=A.K(A.a([A.q(o,o,B.h,o,o,new A.u(C.iY(p.a.d).a,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.Q,D.xZ,A.d(""+u+" de "+n.length+" conclu\xeddos",D.f7s,o,o,o,o,B.bt,o,o,o)],v),B.j,o,B.d,B.e,0,o,o)
s=A.p(999)
r=n.length
r=r===0?0:u/r
r=A.a([t,B.N,A.cF(s,A.eI(B.f.j(0.08),o,o,D.f2r,6,o,o,r,new A.fx(C.iY(p.a.d).a,x.c)),B.V,o),B.y],v)
for(t=n.length,q=0;q<n.length;n.length===t||(0,A.J)(n),++q)B.c.v(r,A.a([new A.e7(new C.dcB(p,n[q]),o),B.Y],v))
return A.w(r,B.n,D.f4J,B.d,B.e,0,B.i)},
bHC(){var w,v,u=this,t=null,s=u.c
s.toString
A.af(s,B.Z,x.w).toString
s=u.a.d
w=C.iY(s)
v=C.iY(s)
s=C.iY(s).a.ts()>0.45?B.R:B.f
return A.w(A.a([new A.vT("\xc1reas do Direito",A.cr(B.Ht,D.f7z,u.gbxX(),A.bW(v.a,t,t,t,t,s,t,B.mz,B.e9,t,new A.bh(A.p(999),B.z),t,B.iZ,B.SI)),w.a,t),B.y,new A.ac(t,164,Bu.hh(!0,180,t,new C.dcx(u),J.at(u.d),D.f_A,t,B.e5,t,B.G,new C.dcy(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.i)},
bxY(){var w=null,v=this.c
v.toString
A.d6(B.H,w,new C.dco(this),w,v,!0,!0,!0,w,w,!1,!1,x.H)},
bdr(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.c
l.toString
l=A.af(l,B.Z,x.w).w
w=d.a
v=C.dVQ(w)
u=E.e0(w)
u=A.aa(u," ","-")
t=A.p(18)
l=l.a.a>=1024?176:148
s=A.p(18)
r=A.ab(v.a.j(0.42),1)
q=A.d(w,m,2,B.v,m,m,D.e_C,m,m,m)
p=d.b
o=E.yC(p)
p=p===1?"t\xf3pico":"t\xf3picos"
n=x.p
return A.aR(!1,B.D,!0,m,A.au(!1,t,!0,A.q(m,new A.aO(B.U,m,B.c6,B.r,A.a([new C.EK(w,m),D.aYX,new A.B(B.bc,A.w(A.a([B.bB,q,B.af,A.d(o+" "+p,m,1,m,m,m,D.dTX,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),m)],n),m),B.V,m,m,new A.u(m,m,r,s,G.a6I,m,B.k),m,m,m,m,m,m,m,l),m,!0,m,m,m,m,new A.F("resumos-area-carrossel-"+u,x.O),m,m,m,m,m,m,new C.dbP(this,d),m,m,m,m,m,m,m),B.h,B.H,0,m,m,m,m,m,B.O)},
bwr(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=d==="favoritos",j=d==="concluidos",i=A.a([],x.t)
for(w=J.dj(m.gHN()),w=w.gR(w),v=x.N,u=x.z;w.q();){t=w.gC(w)
if(!(k&&t.b.c))s=j&&t.b.b
else s=!0
if(s){t=t.a
if(C.L8(t)!=null)i.push(A.a4(["id",C.L8(t).a,"area",C.L8(t).b,"tema",C.L8(t).c,"subtema",C.L8(t).d],v,u))}}r=new A.a8(i,new C.dcc(),x.M).dc(0)
if(j)q=i
else if(k){i=A.G(i,x.P)
if(C.n8(m.a.d)==="conceituais")for(w=J.aj(m.r);w.q();){v=w.gC(w)
u=J.x(v,"id")
u=u==null?l:B.b.u(J.a7(u))
if(!r.k(0,u==null?"":u))i.push(v)}q=i}else{i=m.gaFa()
q=i}i=m.a.d
p=C.n8(i)==="conceituais"?m.y:B.q
if(j)o="Conclu\xeddos"
else o=k?"Favoritos":"Recentes"
if(j)w=B.da
else w=k?Al.hH:B.d0
v=x.p
i=A.a([A.K(A.a([A.al(w,C.iY(i).a,l,l,l,22),Ad.j8,A.Z(A.d(o+" \xb7 "+C.aoR(i),l,1,B.v,l,l,AC.Ab,l,l,l),1),A.dx(D.efd,l,l,l,new C.dcd(m),l,l)],v),B.j,l,B.d,B.e,0,l,l),B.y],v)
if(q.length===0)w=!(k&&p.gbt(p))
else w=!1
if(w){if(j)w="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else w=k?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
i.push(m.a1D(w))}else for(w=q.length,n=0;n<q.length;q.length===w||(0,A.J)(q),++n)B.c.v(i,A.a([m.bes(q[n],j,k),S.fB],v))
if(k&&p.gbt(p)){w=p.gD(p)
v=p.gD(p)===1?"":"s"
u=p.gD(p)===1?"":"s"
i.push(new A.B(At.kN,A.d(""+w+" favorito"+v+" sincronizado"+u+" na conta.",l,l,l,l,l,B.bt,l,l,l),l))}return A.w(i,B.aC,l,B.d,B.e,0,B.i)},
bes(d,e,f){var w,v=null,u=J.R(d),t=E.ik(u.h(d,"area")),s=E.ik(u.h(d,"subtema")).length===0?E.ik(u.h(d,"tema")):E.ik(u.h(d,"subtema")),r=A.p(16),q=A.p(16),p=A.p(16),o=A.ab(B.ci,1),n=A.cF(A.p(10),new A.ac(44,58,new C.EK(t,v),v),B.V,v),m=x.p
u=A.Z(A.w(A.a([A.d(s,v,2,B.v,v,v,B.ix,v,v,v),B.cd,A.d(t+" \xb7 "+E.ik(u.h(d,"tema")),v,1,B.v,v,v,P.hZ,v,v,v)],m),B.n,v,B.d,B.e,0,B.i),1)
if(e)w=B.e0
else w=f?Al.hH:B.d0
return A.aR(!1,B.D,!0,r,A.au(!1,q,!0,A.q(v,A.K(A.a([n,B.S,u,A.al(w,C.iY(this.a.d).a,v,v,v,19)],m),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(v,v,o,p,v,v,B.k),v,v,v,v,B.m2,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dbY(this,d),v,v,v,v,v,v,v),B.h,B.w,0,v,v,v,v,v,B.O)},
bFY(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
if(h.at&&h.x.length===0)return D.daH
w=h.x.length
if(w===0)return h.a1D("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome.")
v=w===1?"":"s"
u=x.p
v=A.a([A.d(""+w+" resultado"+v,g,g,g,g,g,X.f3,g,g,g),B.Y],u)
for(w=h.x,t=w.length,s=0;s<w.length;w.length===t||(0,A.J)(w),++s){r=w[s]
q=new A.ao(16,16)
p=new A.ao(16,16)
o=new A.ao(16,16)
n=new A.ar(B.ci,1,B.A,-1)
m=new A.ao(10,10)
l=r.a
k=r.c
j=k==null
if(j)k=r.b
k=A.d(k==null?l:k,g,2,B.v,g,g,B.ix,g,g,g)
if(!j)j="T\xf3pico"
else j=r.b!=null?"Tema":"Mat\xe9ria"
i=r.b
i=i==null?"":" \xb7 "+i
i=A.a([new A.pL(new A.az(m,m,m,m),B.V,new A.ac(44,58,new C.EK(l,g),g),g),B.S,new A.aN(1,B.P,A.w(A.a([k,B.cd,A.d(j+" \xb7 "+l+i+" \xb7 "+C.aoR(h.a.d),g,1,B.v,g,g,P.hZ,g,g,g)],u),B.n,g,B.d,B.e,0,B.i),g)],u)
m=h.dy
if(J.iI(J.im(m==null?h.dy=Ae.yW:m),new C.dcu())){m=h.dy
m=J.dj(m==null?h.dy=Ae.yW:m)
m=m.aT(m,new C.dcv(r))}else m=!1
if(m)i.push(A.al(B.e0,C.iY(h.a.d).a,g,g,g,19))
else i.push(B7.iQ)
B.c.v(v,A.a([new A.fn(A.au(!1,new A.az(p,p,p,p),!0,A.q(g,new A.aV(B.G,B.d,B.e,B.j,g,B.i,g,0,i,g),B.h,g,g,new A.u(g,g,new A.bi(n,n,n,n),new A.az(o,o,o,o),g,g,B.k),g,g,g,g,B.m2,g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.dcw(h,r),g,g,g,g,g,g,g),B.O,!1,0,B.w,g,g,g,g,!0,B.h,B.D,new A.az(q,q,q,q),g),S.fB],u))}return A.w(v,B.aC,g,B.d,B.e,0,B.i)},
beb(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=d.a,l=this.bgr(m),k=d.b,j=k===0?0:B.l.Z(l/k,0,1),i=A.p(16),h=E.e0(m)
h=A.aa(h," ","-")
w=A.p(16)
v=A.p(16)
u=A.ab(B.ci,1)
t=A.cF(A.p(11),new A.ac(64,92,new C.EK(m,n),n),B.V,n)
s=B.B.j(0.86)
r=A.p(4)
q=x.p
r=A.a([t,A.bj(3,A.q(n,A.d(B.b.aR(B.m.n(e+1),2,"0"),n,n,n,n,n,A.ad(n,n,C.iY(this.a.d).b,n,n,n,n,n,n,n,n,8.5,n,n,B.a4,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(s,n,n,r,n,n,B.k),n,n,n,n,I.Lz,n,n,n),n,n,n,3,n,n)],q)
m=A.d(m,n,1,B.v,n,n,B6.mE,n,n,n)
s=E.yC(k)
t=k===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
t=A.d(s+" "+t,n,1,B.v,n,n,P.hZ,n,n,n)
s=A.p(999)
p=B.f.j(0.08)
o=this.a.d
p=A.cF(s,A.eI(p,n,n,n,4,n,n,j,new A.fx(C.iY(o).a,x.c)),B.V,n)
k=l===0?"Nenhum conclu\xeddo neste m\xe9todo ainda":""+l+" de "+k+" conclu\xeddos neste m\xe9todo \xb7 "+B.l.ab(j*100)+"%"
return A.aR(!1,B.D,!0,i,A.au(!1,w,!0,A.q(n,A.K(A.a([new A.aO(B.U,n,B.a1,B.r,r,n),Af.rA,A.Z(A.w(A.a([m,B.cd,t,B.N,p,B.af,A.d(k,n,1,B.v,n,n,A.ad(n,n,C.iY(o).b,n,n,n,n,n,n,n,n,10.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.n,n,B.ak,B.e,0,B.i),1),R.jz],q),B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(n,n,u,v,n,n,B.k),n,n,n,n,B.m2,n,n,n),n,!0,n,n,n,n,new A.F("resumos-area-"+h,x.O),n,n,n,n,n,n,f,n,n,n,n,n,n,n),B.h,B.w,0,n,n,n,n,n,B.O)},
bKx(d,e){var w,v,u,t=this,s=null,r=A.af(d,B.Z,x.w).w.a.a>=1024?56:24,q=C.dYb(B.b.u(t.CW)),p=J.cm(t.e,new C.dcE(q)),o=A.G(p,p.$ti.i("M.E"))
p=x.p
w=A.q(s,A.aZ(new A.bd(A9.pQ,A.w(A.a([A.K(A.a([A.aR(!1,B.D,!0,s,A.au(!1,s,!0,D.dJk,B.au,!0,s,s,s,s,s,s,s,s,s,s,s,t.gblp(),s,s,s,s,s,s,s),B.h,B.w,0,s,s,B.au,s,s,B.O),A.Z(A.w(A.a([A.d(e,s,1,B.v,s,s,D.auL,B.K,s,s),D.edh],p),B.j,s,B.d,B.e,0,B.i),1),B4.mB],p),B.j,s,B.d,B.e,0,s,s),B.y,t.aG5("Buscar tema ou t\xf3pico")],p),B.j,s,B.d,B.e,0,B.i),s),s,s,s),B.h,s,s,D.aHk,s,s,s,s,new A.O(r,12,r,12),s,s,s)
v=A.a([],p)
if(t.as&&J.bD(t.e))v.push(D.dbl)
else if(t.ay)v.push(t.ahb("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dcF(t,e)))
else if(o.length===0)v.push(t.a1D(q.length===0?"Nenhum tema nesta \xe1rea.":"Nenhum tema com esse nome."))
else for(u=0;u<o.length;++u)B.c.v(v,A.a([t.beu(o[u],e,u),S.fB],p))
return A.w(A.a([w,A.Z(A.bv(!0,s,A.a([A.aZ(new A.bd(A9.pQ,A.w(v,B.aC,s,B.d,B.e,0,B.i),s),s,s,s)],p),s,s,new A.O(r,16,r,48),s,s,B.C,!1),1)],p),B.j,s,B.d,B.e,0,B.i)},
beu(d,e,f){var w,v,u,t,s,r,q,p=null,o=d.a,n=this.bgs(e,o),m=d.c,l=m===0?0:B.l.Z(n/m,0,1),k=A.p(16),j=E.e0(o)
j=A.aa(j," ","-")
w=A.p(16)
v=A.p(16)
u=A.ab(B.ci,1)
t=A.cF(A.p(11),new A.ac(48,64,new C.EK(e,p),p),B.V,p)
s=B.B.j(0.86)
r=A.p(4)
q=x.p
r=A.a([t,A.bj(3,A.q(p,A.d(B.b.aR(B.m.n(f+1),2,"0"),p,p,p,p,p,G.atQ,p,p,p),B.h,p,p,new A.u(s,p,p,r,p,p,B.k),p,p,p,p,I.Lz,p,p,p),p,p,p,3,p,p)],q)
o=A.d(o,p,2,B.v,p,p,H.at8,p,p,p)
t=m===1?"subtema":"subtemas"
s=n===0?"":" \xb7 "+n+" conclu\xeddos neste m\xe9todo"
return A.aR(!1,B.D,!0,k,A.au(!1,w,!0,A.q(p,A.K(A.a([new A.aO(B.U,p,B.a1,B.r,r,p),Af.rA,A.Z(A.w(A.a([o,B.cd,A.d(""+m+" "+t+s,p,p,p,p,p,P.hZ,p,p,p),B.dW,A.cF(A.p(999),A.eI(B.f.j(0.08),p,p,p,4,p,p,l,new A.fx(C.iY(this.a.d).a,x.c)),B.V,p)],q),B.n,p,B.d,B.e,0,B.i),1),R.jz],q),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.u(p,p,u,v,p,p,B.k),p,p,p,p,B.m2,p,p,p),p,!0,p,p,p,p,new A.F("resumos-tema-"+j,x.O),p,p,p,p,p,p,new C.dbZ(this,d,e),p,p,p,p,p,p,p),B.h,B.w,0,p,p,p,p,p,B.O)}}
C.EK.prototype={
A(d){var w=null,v=this.c
return A.bB(w,w,w,new A.fb(!0,A.dO(new C.bSN(C.dVQ(v))),w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.aa,w)}}
C.aIO.prototype={
aH(d,e){var w,v,u,t,s,r,q,p,o
$.aG()
w=A.b0()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bI(new A.v(q,t),new A.v(q,s),w)}t=v*0.82
s=$.aG()
p=A.b0()
p.r=B.f.j(0.1).gB(0)
d.aZ(new A.v(t,u*0.16),v*0.34,p)
o=new A.bR(s.r,B.ao,null,null,A.a([],x.v))
o.K(new A.cN(-v*0.2,u))
o.K(new A.bf(v*0.55,0))
o.K(new A.bf(t,0))
o.K(new A.bf(v*0.08,u))
o.K(new A.dJ())
t=A.b0()
t.r=B.f.j(0.07).gB(0)
d.br(o,t)
u-=3
t=A.b0()
t.r=A.aJ(this.b,B.f,0.35).gB(0)
d.dg(new A.ae(0,u,0+v,u+3),t)},
cT(d){return!d.b.t(0,this.b)}}
C.a_d.prototype={
A(d){var w=null,v=A.af(d,B.Z,x.w).w.a.a,u=A.p(20),t=v<420?v-96:340
return O.ne(w,B.w,new A.ac(t,w,A.w(A.a([Ac.B8,B.L,A.d(this.c.gj5(),w,3,B.v,w,w,Bs.H2,B.K,w,w),B.al,D.ead],x.p),B.j,w,B.d,B.J,0,B.i),w),D.f6H,new A.bh(u,B.z),w)}}
C.a_e.prototype={
A(d){var w=null,v=A.p(20),u=A.d('O texto de "'+this.c.gj5()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,D.dZZ,w,w,w)
return O.ne(A.a([A.dx(AV.Ah,w,w,w,new C.bYa(d),w,w),A.cr(B.cV,D.f4m,new C.bYb(d),A.bW(B.ap,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.w,u,D.f5_,new A.bh(v,B.z),D.ehS)}}
C.Rb.prototype={
M(){return new C.afs(D.aac)},
il(){return this.f.$0()}}
C.afs.prototype={
a0(){this.a6()
this.QI()},
QI(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$QI=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.c7I(r))
t=4
w=7
return A.b(r.a.il(),$async$QI)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.c7J(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.c7K(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$QI,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bD(l.d)){w=A.af(d,B.Z,x.w).w
if(l.e)v=D.B2
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.eP,B.K,k,k)],v)
if(l.f)B.c.v(u,A.a([B.ag,A.hz(B.cV,k,l.gbG6(),k)],v))
v=A.w(u,B.j,k,B.d,B.J,0,B.i)}return A.q(k,new A.B(G.Lx,v,k),B.h,k,new A.aB(0,1/0,0,w.a.b*0.88),D.aHX,k,k,k,k,k,k,k,k)}w=l.a
v=C.n8(w.e)
w=w.d
u=A.a([],x.n)
for(t=J.aj(l.d),s=x.s,r=x.e;t.q();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.a8(A.a([p,o,n,m?"":q],s),A.dWC(),r).a3(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new A4.kv(p,q,o.c+" \xb7 "+C.aoR(o.e),!0))}return new A4.v4(w,"resumo_"+v,u,new C.c7M(l,d),k)}}
C.Kf.prototype={
N(){return"_MetodoResumo."+this.b}}
C.a70.prototype={
M(){return new C.agf(D.Az,D.d1P)}}
C.agf.prototype={
ga1B(){var w=this.at
return w==null?this.at=!1:w},
a0(){var w,v=this
v.a6()
switch(v.a.w){case"cornell":w=D.t4
break
case"feynman":w=D.t5
break
case"sq3r":w=D.axT
break
case"comparativas":w=D.axU
break
case"fluxograma":w=D.axV
break
default:w=D.Az
break}v.d=w
v.uH()
v.uI()},
H7(d){return this.bvP(d)},
bvP(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$H7=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$H7)
case 7:r=f
q=A.bm(J.x(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dp(x.j.a(B.X.bz(0,q,null)),x.P)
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
return A.k($async$H7,v)},
uH(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$uH=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.H7("resumos:favoritos"),$async$uH)
case 3:j=e
w=4
return A.b(A5.Ft("resumos"),$async$uH)
case 4:i=e
f=J
w=5
return A.b(K.qo("resumo_"+C.n8(r.d.b)),$async$uH)
case 5:h=f.x(e,C.Fp(r.a.c))
if(r.c==null){w=1
break}r.l(new C.cbg(r,h,j,i))
m=r.a
if(m.x)K.ja("resumo_"+C.n8(r.d.b),C.Fp(m.c),!0,null,null,null)
w=6
return A.b(r.H7("resumos:recentes"),$async$uH)
case 6:l=e
J.a2q(l,new C.cbh(r))
q=l
m=r.a.c
J.SN(q,0,A.a4(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.n8(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bk(),$async$uH)
case 11:p=e
w=12
return A.b(p.aQ("String","resumos:recentes",B.X.bp(J.nc(q,500).bu(0),null)),$async$uH)
case 12:t=2
w=10
break
case 8:t=7
g=s.pop()
o=A.a1(g)
n=A.an(g)
w=10
break
case 7:w=2
break
case 10:AI.yG("resumos",r.a.c.a,0)
m=r.a.c
AJ.SF(m.gj5(),1,"resumos",m.b,1)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$uH,v)},
C6(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$C6=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.cb4(r,j))
w=3
return A.b(K.ja("resumo_"+C.n8(r.d.b),C.Fp(r.a.c),!1,null,j,null),$async$C6)
case 3:if(r.d!==D.Az){w=1
break}w=4
return A.b(r.H7("resumos:favoritos"),$async$C6)
case 4:m=e
J.a2q(m,new C.cb5(r))
q=m
if(j){l=r.a.c
J.SN(q,0,A.a4(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bk(),$async$C6)
case 9:p=e
w=10
return A.b(p.aQ("String","resumos:favoritos",B.X.bp(q,null)),$async$C6)
case 10:t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a1(i)
n=A.an(i)
w=8
break
case 5:w=2
break
case 8:AF.L3("resumos",r.a.c.a,j)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C6,v)},
Xv(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Xv=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=!u.ga1B()
if(u.c!=null)u.l(new C.cb3(u,q))
t=C.n8(u.d.b)
s=C.Fp(u.a.c)
r=q?100:0
w=2
return A.b(K.ja("resumo_"+t,s,!1,q,null,r),$async$Xv)
case 2:return A.j(null,v)}})
return A.k($async$Xv,v)},
a2E(d){return this.bLX(d)},
bLX(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a2E=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.cbw(t,d))
r=J
w=3
return A.b(K.qo("resumo_"+C.n8(t.d.b)),$async$a2E)
case 3:s=r.x(f,C.Fp(t.a.c))
K.ja("resumo_"+C.n8(t.d.b),C.Fp(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.cbx(t,s))
case 1:return A.j(u,v)}})
return A.k($async$a2E,v)},
uI(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$uI=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$uI)
case 7:q=a5
d=r.a.c
p=A.bm(J.x(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dp(x.j.a(B.X.bz(0,p,null)),x.P)
n=C.dNp(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.cbi(r,n))}t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a1(a1)
l=A.an(a1)
w=6
break
case 3:w=2
break
case 6:t=9
d=r.a
w=12
return A.b(C.drg(d.c.a),$async$uI)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.cbj(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.bc(j,A.a4(["metodo","cornell","conteudo",r.axi(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.bc(j,A.a4(["metodo","feynman","conteudo",r.ayX(d)],x.N,x.z))}i=j
w=J.at(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bk(),$async$uI)
case 19:h=a5
w=20
return A.b(h.aQ("String","metodologias_"+r.a.c.a,B.X.bp(i,null)),$async$uI)
case 20:t=9
w=18
break
case 16:t=15
a2=s.pop()
g=A.a1(a2)
f=A.an(a2)
w=18
break
case 15:w=9
break
case 18:case 14:e=r.a.w
if(!(J.z(e,"cornell")&&k.a==null))j=J.z(e,"feynman")&&k.b==null
else j=!0
w=j?21:22
break
case 21:w=23
return A.b(r.Bu(J.z(e,"cornell")?D.t4:D.t5),$async$uI)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.cbk(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$uI,v)},
Bu(d){return this.bn3(d)},
bn3(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Bu=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.t4
if(!g&&d!==D.t5||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.cbo(q,d))
t=4
g=q.a
w=7
return A.b(C.aoC(g.c,p),$async$Bu)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.cbp(q,d,o))
t=9
w=12
return A.b(A.bk(),$async$Bu)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.bc(m,A.a4(["metodo","cornell","conteudo",q.axi(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.bc(m,A.a4(["metodo","feynman","conteudo",q.ayX(g)],x.N,x.z))
l=m
w=13
return A.b(n.aQ("String","metodologias_"+q.a.c.a,B.X.bp(l,null)),$async$Bu)
case 13:t=4
w=11
break
case 9:t=8
f=s.pop()
k=A.a1(f)
j=A.an(f)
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
break}q.l(new C.cbq(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.cbr(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bu,v)},
axi(d){var w,v,u,t,s,r,q=x.m,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
p.push(A.a4(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){r=w[t]
q.push(A.a4(["topico",r.a,"conteudo",r.b],u,u))}return A.a4(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
ayX(d){var w,v,u,t,s,r,q=x.m,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
p.push(A.a4(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){r=w[t]
q.push(A.a4(["analogia",r.a,"relacao",r.b],u,u))}return A.a4(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aIU(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gj5()+"\n\n",j=m.d
if(j===D.t4&&m.as.a!=null){j=m.as.a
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
return k+B.c.a3(v,"\n")}if(j===D.t5&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a3(w,"\n")}j=new A.e_(A.a([l.f,l.r,l.w],x.o),x.y).a3(0,"\n\n")
w=A.W("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.aa(j,w,"")
w=A.W("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.aa(j,w,"")
w=A.W(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.aa(j,w,"")
w=A.W("[#*`>]",!0,!1,!1,!1)
return k+A.aa(j,w,"")},
a1C(){var w=0,v=A.l(x.H),u,t=this
var $async$a1C=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.no(new A.m7(t.aIU())),$async$a1C)
case 3:if(t.c==null){w=1
break}t.l(new C.cbm(t))
A.fS(B.u6,new C.cbn(t),x.H)
case 1:return A.j(u,v)}})
return A.k($async$a1C,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.af(d,B.Z,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aFw:o
v=l?o:B1.i3
u=p.bG5(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.dWY,o,o,o),B.af,A.d(k.gj5(),o,o,o,o,o,D.dV7,o,o,o),B.L,D.xH,B.L,p.bIe()],s)
q=k.x
if(q!=null&&B.b.u(q).length!==0)B.c.v(r,A.a([B.ag,p.bbw(k)],s))
r.push(B.L)
r.push(p.bG8(k))
return A.aR(!1,B.D,!0,o,A.q(o,A.w(A.a([u,A.Z(A.bv(!0,o,r,o,o,new A.O(t,20,m,96),o,o,B.C,!1),1),p.bb1()],s),B.j,o,B.d,B.e,0,B.i),B.V,o,o,new A.u(B.w,o,w,v,o,o,B.k),o,i,o,o,o,o,o,j),B.h,B.w,0,o,o,o,o,o,B.O)},
bG5(d){var w,v,u,t,s=null,r=this.a.r
r=A.aR(!1,B.D,!0,s,A.au(!1,s,!0,D.dIR,B.au,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.w,0,s,s,B.au,s,s,B.O)
w=x.p
v=A.Z(A.w(A.a([A.d(d.c,s,1,B.v,s,s,D.auL,B.K,s,s),B.aK,A.d(d.b,s,1,B.v,s,s,B.dg,B.K,s,s)],w),B.j,s,B.d,B.e,0,B.i),1)
u=this.r
t=u?B.cW:B.ca
return A.q(s,A.K(A.a([r,v,A.aR(!1,B.D,!0,s,A.au(!1,s,!0,new A.ac(44,44,A.al(t,u?D.Ke:B.f,s,s,s,22),s),B.au,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbG3(),s,s,s,s,s,s,s),B.h,B.w,0,s,s,B.au,s,s,B.O)],w),B.j,s,B.d,B.e,0,s,s),B.h,s,s,G.J_,s,s,s,s,B.ih,s,s,s)},
bbw(d){var w=$.cB()
return A.dq(w,new C.cbe(w,"resumo:"+d.a,d),null,null)},
bIe(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dsH,D.dsI,D.dsJ,D.dsK,D.dsL,D.dsM],l=A.p(999),k=A.ab(B.ci,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.ap:B.H
p=new A.ao(999,999)
o=new A.ao(999,999)
r=r?B.f:B.a0
j.push(new A.fn(A.au(!1,new A.az(o,o,o,o),!0,new A.B(B.ue,A.d(t.b,n,1,n,n,n,new A.o(!0,r,n,n,n,n,13,B.F,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.F("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.cbv(u,this),n,n,n,n,n,n,n),B.O,!1,0,q,n,n,n,n,!0,B.h,B.D,new A.az(p,p,p,p),n))}return A.dE(A.q(n,A.K(j,B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.w,n,k,l,n,n,B.k),n,n,n,n,B.eX,n,n,n),n,B.E,n,n,n,n,!1,B.G)},
bG8(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.avL("Cornell")
w=u.as.a
if(w==null)return u.aDa("Cornell")
return u.bNW(w)
case 2:if(u.x&&u.as.b==null)return u.avL("Feynman")
v=u.as.b
if(v==null)return u.aDa("Feynman")
return u.bNX(v)
case 0:return u.bNV(d)
case 3:return u.bO2(d)
case 4:return u.bNU(d)
case 5:return u.bNY(d)}},
avL(d){var w=null
return new A.B(Aj.qn,A.w(A.a([Ac.B8,B.ag,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Am.lt,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),w)},
aDa(d){var w,v,u,t=this,s=null,r=A.p(16),q=A.ab(D.aQU,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.e3i,B.K,s,s),B.y],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.af,A.d(n,s,s,s,s,s,D.au2,B.K,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.au2,B.K,s,s))
o.push(B.ag)
n=t.z!=null?s:new C.cbt(t,d)
w=A.bW(D.Ke,s,s,s,s,s,s,s,Bp.iM,s,new A.bh(A.p(999),B.z),s,s,s)
v=t.z!=null
u=v?B.kk:AG.a2n
o.push(F.d3(u,new A.F("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.dr,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.ag,A.hz(B.cV,s,new C.cbu(t),s)],p))
return A.q(s,A.w(o,B.j,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(s,s,q,r,s,s,B.k),s,s,s,s,B.cj,s,s,s)},
bNV(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.as,i=A.G(new A.Y(A.a([new A.aH("resumo","Resumo",d.f),new A.aH("exemplos","Exemplos",l),new A.aH("termos","Termos",k)],x.aR),new C.cbA(),j),j.i("M.E"))
if(i.length===0)return D.daB
w=B.c.aT(i,new C.cbB(n))?n.e:B.c.gP(i).a
j=B.c.h1(i,new C.cbC(w)).c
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
o=p?B.ap:B.H
p=p?B.f:B.a0
l.push(A.au(!1,m,!0,A.q(m,A.d(r.b,m,m,m,m,m,new A.o(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.u(m,m,new A.bi(B.z,B.z,new A.ar(o,2,B.A,-1),B.z),m,m,m,B.k),m,m,m,m,AW.ng,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cbD(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.K(l,B.j,m,B.d,B.e,0,m,m),D.xH,B.L],v))}u.push(new C.aCr(j,n.f,m))
return A.w(u,B.n,m,B.d,B.e,0,B.i)},
bNW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.af(h,B.Z,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.zZ,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
p=B.ap.j(0.12)
o=new A.ao(999,999)
n=j.f
u.push(A.q(i,A.d(q,i,i,i,i,i,new A.o(!0,V.qe,i,i,i,i,13*n,B.aI,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.u(p,i,i,new A.az(o,o,o,o),i,i,B.k),i,i,i,i,B.eV,i,i,i))}w=A.a([new A.B(B.cI,w,i),A.cs(B.aA,u,B.aM,i,8,8),B.bm,new A.B(B.cI,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.zZ,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.J)(u),++r)B.c.v(w,A.a([new C.ahn(u[r],j.f,i),B.N],v))
m=A.w(w,B.n,i,B.d,B.e,0,B.i)
w=A.a([new A.B(B.cI,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.zZ,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.J)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.o(!0,B.f,i,i,i,i,s,B.F,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.af,A.d(l.b,i,i,i,i,i,new A.o(!0,B.mY,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.L],v))}k=A.w(w,B.n,i,B.d,B.e,0,B.i)
w=A.p(16)
u=A.ab(B.ci,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.pY(A.K(A.a([A.Z(new A.B(B.ae,m,i),36),D.f80,A.Z(new A.B(B.ae,k,i),64)],v),B.aC,i,B.d,B.e,0,i,i),i))
else B.c.v(t,A.a([new A.B(B.ae,m,i),D.xH,new A.B(B.ae,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.xH,new A.B(B.ae,A.w(A.a([new A.B(B.cI,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.zZ,i,i,i),i),A.d(h,i,i,i,i,i,A.ad(i,i,B.dE,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.i),i)],v))
return A.q(i,A.w(t,B.j,i,B.d,B.e,0,B.i),B.V,i,i,new A.u(i,i,u,w,i,i,B.k),i,i,i,i,i,i,i,i)},
bNX(d){var w,v,u=null,t=new C.cbE(),s=new C.cbG(this),r=new C.cbF(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.p(16)
v=A.ab(B.ci,1)
r.push(A.q(u,A.w(A.a([new A.B(B.cI,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.zZ,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,v,w,u,u,B.k),u,u,u,u,B.ae,u,u,1/0))}return A.w(r,B.j,u,B.d,B.e,0,B.i)},
abH(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.cbb(),j=A.a([],x.bJ),i=new C.cbc(j),h=new A.e_(A.a([d.f,d.r,d.w],x.o),x.y).a3(0,"\n\n"),g=A.W("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.aa(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.u(h[t])
if(s.length===0||B.b.S(s,"|"))continue
r=A.W("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).bD(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.W("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bD(s)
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
for(q=j.length,t=0;t<j.length;j.length===q||(0,A.J)(j),++t){o=j[t]
r=o.a
o=o.b.a
o=B.b.u(o.charCodeAt(0)==0?o:o)
if(o.length!==0){if(r.length===0)l=!v||w.length===0?u:w
else l=r
g.push(new A.V(l,o))}}if(g.length!==0)return A.ce(g,0,A.cS(14,"count",x.S),x.aY).bu(0)
return A.a([new A.V(d.gj5(),"Sem conte\xfado neste t\xf3pico.")],h)},
Nu(d,e){var w=null,v=A.p(16),u=A.ab(B.ci,1),t=this.f
return A.q(w,A.w(A.a([A.d(d,w,w,w,w,w,A.ad(w,w,A1.q7,w,w,w,w,w,w,w,w,15*t,w,w,B.I,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.N,e],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.w,w,u,v,w,w,B.k),w,w,w,B.cI,B.ae,w,w,1/0)},
aim(d){var w=null
return A.d(d,w,w,w,w,w,A.ad(w,w,B.dE,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bO2(d){var w,v,u,t,s,r,q=this,p=null,o=q.abH(d),n=q.Nu("1 \xb7 Explore",q.aim("Passe os olhos pelos pontos do tema: "+new A.a8(o,new C.cbH(),A.a0(o).i("a8<1,c>")).a3(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.J)(o),++v){u=o[v]
t=q.f
l.push(new A.B(Bm.k4,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.o(!0,B.dE,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Nu("2 \xb7 Pergunte",A.w(l,B.n,p,B.d,B.e,0,B.i))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.J)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.o(!0,B.f,p,p,p,p,s,B.I,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.af,A.d(u.b,p,p,p,p,p,new A.o(!0,B.dE,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.ag],m))}return A.w(A.a([n,l,q.Nu("3 \xb7 Leia",A.w(w,B.n,p,B.d,B.e,0,B.i)),q.Nu("4 \xb7 Recite",q.aim("Feche o texto e explique "+d.gj5()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Nu("5 \xb7 Revise",q.aim("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.j,p,B.d,B.e,0,B.i)},
bNU(d){var w,v,u,t=null,s=this.abH(d),r=new C.cby(this),q=A.p(16),p=A.ab(B.ci,1),o=x.p,n=A.a([new M.jW(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.T)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.J)(s),++v){u=s[v]
n.push(new M.jW(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.q(t,M.Yc(D.dM_,n,D.cVN,Z.y1,Z.rF),B.V,t,t,new A.u(B.w,t,p,q,t,t,B.k),t,t,t,t,t,t,t,t)},
bNY(d){var w,v,u,t,s,r,q=null,p=this.abH(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ao(16,16)
u=new A.ar(B.ap,1.4,B.A,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.o(!0,A1.q7,q,q,q,q,15*s,B.I,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.q(q,A.w(A.a([r,B.N,A.d(t.b,q,q,q,q,q,new A.o(!0,B.dE,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.w,q,new A.bi(u,u,u,u),new A.az(v,v,v,v),q,q,B.k),q,q,q,q,B.ae,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dbQ)
B.c.v(n,v)}return A.w(n,B.j,q,B.d,B.e,0,B.i)},
bb1(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.af(i,B.Z,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.auR("A",13,new C.cb8(k),v)
s=w?40:52
r=A.d(""+B.l.ab(k.f*100)+"%",j,j,j,j,j,BG.Hl,B.K,j,j)
q=k.auR("A",18,new C.cb9(k),v)
p=k.ga1B()?B.ap:B.w
o=w?10:12
o=A.bW(p,j,j,j,j,B.f,j,Bt.pm,new A.O(o,0,o,0),j,new A.bh(A.p(999),B.z),j,j,D.e2y)
p=A.al(k.ga1B()?B.e0:B.da,j,j,j,j,17)
p=F.d3(p,D.f5m,A.d(k.ga1B()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gb8w(),o)
o=A.jf(v,v)
n=k.w
m=n?Bg.du:B3.kZ
l=x.p
return A.q(j,A.K(A.a([t,new A.ac(s,j,r,j),q,B.Q,new A.bQ(1,B.am,new A.c_(B.aP,j,j,A.dF(B.aP,A.K(A.a([p,A.aW(j,o,j,j,A.al(m,n?By.kH:B.f,j,j,j,20),j,j,k.gbG7(),B.W,j,j,"Copiar",j),A.aW(j,A.jf(v,v),j,j,D.bqF,j,j,new C.cba(k),B.W,j,j,"Enviar",j)],l),B.j,j,B.d,B.J,0,j,j),B.h,B.b4),j),j)],l),B.j,j,B.d,B.e,0,j,j),B.h,j,j,D.aIv,j,j,j,j,new A.O(i,10,u,14),j,j,j)},
auR(d,e,f,g){var w=null
return A.aR(!1,B.D,!0,A.p(8),A.au(!1,A.p(8),!0,new A.ac(g,40,A.aZ(A.d(d,w,w,w,w,w,A.ad(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.w,0,w,w,w,w,w,B.O)}}
C.ahn.prototype={
M(){return new C.aLV()}}
C.aLV.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.w.j(0.5),s=A.p(12),r=A.ab(B.ci,1),q=A.p(12),p=A.Z(A.d(u.a,v,v,v,v,v,A.ad(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.a_,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.au(!1,q,!0,new A.B(B.b5,A.K(A.a([p,B.Q,A.al(w.d?B_.uw:Av.kT,B.a0,v,v,v,16)],o),B.n,v,B.d,B.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.clL(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(AK.Zm,new A.c_(B.ac,v,v,A.d(u.b,v,v,v,v,v,A.ad(v,v,B.a0,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.q(v,A.yV(B.aW,A.w(o,B.j,v,B.d,B.e,0,B.i),B.r,B.aN,Aa.e8,v),B.h,v,v,new A.u(t,v,r,s,v,v,B.k),v,v,v,v,v,v,v,v)}}
C.xF.prototype={}
C.FU.prototype={}
C.aA2.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.K(A.a([A.q(o,o,B.h,o,o,new A.u(B.aE,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.Q,D.xZ,F.d3(D.oR,D.f2t,D.px,new C.byy(d),A.bW(B.aE,o,o,o,o,B.f,o,B.mz,B.e9,o,new A.bh(A.p(999),B.z),o,o,A3.Ad))],n),B.j,o,B.d,B.e,0,o,o),B.y],n)
for(w=x.O,v=0;v<5;++v){u=D.a3C[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.ar(D.u0,1,B.A,-1)
p=new A.ao(999,999)
B.c.v(m,A.a([new A.fn(A.au(!1,o,!0,A.q(o,new A.aV(B.G,B.d,B.e,B.j,o,B.i,o,0,A.a([A.q(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A2.kr,o,o,o),B.h,o,o,new A.u(B.aE,o,o,new A.az(p,p,p,p),o,o,B.k),o,o,o,o,Q.fM,o,o,o),B.S,new A.aN(1,B.P,A.w(A.a([A.d(u.b,o,o,o,o,o,D.RW,o,o,o),B.aK,A.d("5 perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",o,o,o,o,o,D.Ac,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.Nk],n),o),B.h,o,o,new A.u(o,o,new A.bi(q,q,q,q),new A.az(r,r,r,r),o,o,B.k),o,o,o,o,B.bc,o,o,o),o,!0,o,o,o,o,new A.F("cornell-cp-artigo-"+s,w),o,o,o,o,o,o,new C.byz(d,u),o,o,o,o,o,o,o),B.O,!1,0,B.f,o,o,o,o,!0,B.V,B.D,new A.az(t,t,t,t),o),B.Y],n))}return A.w(m,B.n,D.f43,B.d,B.e,0,B.i)}}
C.MM.prototype={
M(){return new C.aIz(A.ay(x.S))}}
C.aIz.prototype={
A(d){var w,v,u,t=this,s=null,r=t.a.c,q=A.af(d,B.Z,x.w).w,p=""+r.a,o="Art. "+p+"\xba",n=A.d("Cornell, C\xf3digo Penal "+o,s,s,s,s,s,D.A7,s,s,s),m=t.d,l=m?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",k=x.O,j=x.p
n=W.fJ(A.a([A.aW(s,s,s,s,A.al(m?B.yk:B.yj,s,s,s,s,s),s,D.f2i,new C.c4Z(t),s,s,s,l,s),new A.B(Y.ic,F.d3(D.oR,new A.F("cornell-cp-exportar-pdf-"+p,k),D.px,new C.c5_(d,r),A.bW(B.f,s,s,s,s,B.i5,s,B.mz,B.e9,s,new A.bh(A.p(999),B.z),s,s,D.GZ)),s)],j),B.i5,s,s,s,B.f,s,s,s,s,n,s)
l=A.p(18)
o=A.q(s,A.w(A.a([A.d("C\xd3DIGO PENAL, "+o.toUpperCase(),s,s,s,s,s,D.dY_,s,s,s),B.al,A.d(r.b,s,s,s,s,s,I.Hf,s,s,s),B.af,D.ehF],j),B.n,s,B.d,B.e,0,B.i),B.h,B.aE,s,s,s,s,s,s,B.aq,s,s,1/0)
w=A.a([t.ahc(Ah.mZ,B.Kl,B.i5,A.a([A.d(r.c,s,s,s,s,s,D.Sg,s,s,s)],j),"Texto da lei"),A8.bH],j)
if(q.a.a>=768)w.push(new A.pY(A.K(A.a([A.Z(t.aEv(r),36),D.f82,A.Z(t.atC(r),64)],j),B.aC,s,B.d,B.e,0,s,s),s))
else B.c.v(w,A.a([t.aEv(r),D.b_b,t.atC(r)],j))
w.push(A8.bH)
q=A.a([],j)
for(m=r.f,v=0;v<3;++v){u=m[v]
q.push(new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,s,B.i,s,0,A.a([A.q(s,s,B.h,s,s,new A.u(B.cH,s,s,s,s,s,B.ad),s,7,s,H.nd,s,s,s,7),B.ai,new A.aN(1,B.P,A.d(u,s,s,s,s,s,D.nK,s,s,s),s)],j),s),s))}w.push(t.ahc(N.BJ,D.Km,B.he,q,"Pegadinhas de prova"))
w.push(B.ag)
w.push(t.ahc(B.bo,B.lM,B.f9,A.a([A.d(r.r,s,s,s,s,s,D.nK,s,s,s),B.Y,A.d("Frase para guardar: "+r.w,s,s,s,s,s,D.dSZ,s,s,s)],j),"S\xedntese Cornell"))
return A.bP(n,D.JL,A.dE(A.aZ(new A.bd(B.o1,A.q(s,A.w(A.a([o,new A.B(B.aq,A.w(w,B.n,s,B.d,B.e,0,B.i),s)],j),B.n,s,B.d,B.e,0,B.i),B.V,s,s,new A.u(B.f,s,s,l,D.OO,s,B.k),s,s,new A.F("cornell-cp-folha-"+p,k),s,s,s,s,s),s),s,s,s),s,B.E,s,B.ae,s,s,!1,B.C),s,s,s)},
aEv(d){var w,v,u,t=null,s=x.p,r=A.a([D.ebE,B.Y],s)
for(w=d.d,v=0;v<5;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.dPd,t,t,t),B.y],s))}return A.w(r,B.n,t,B.d,B.e,0,B.i)},
atC(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.p,m=A.a([D.eaT,B.Y],n)
for(w=d.e,v=w.length,u=p.e,t=0;t<v;++t){s=p.d
r=s?new C.c4X(p,t):o
s=s&&!u.k(0,t)?0.12:1
q=w[t]
m.push(A.cx(o,new A.me(s,new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,o,B.i,o,0,A.a([A.q(o,o,B.h,o,o,new A.u(B.aE,o,o,o,o,o,B.ad),o,7,o,H.nd,o,o,o,7),B.ai,new A.aN(1,B.P,A.d(q,o,o,o,o,o,D.nK,o,o,o),o)],n),o),o),o),B.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,!1,B.aF))}if(p.d)m.push(D.dbB)
return A.w(m,B.n,o,B.d,B.e,0,B.i)},
ahc(d,e,f,g,h){var w=null,v=A.p(14),u=A.ab(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a4,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.q(w,A.w(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,1/0)}}
C.FV.prototype={}
C.aA3.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.K(A.a([A.q(o,o,B.h,o,o,new A.u(B.an,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.Q,D.xZ,F.d3(D.oR,D.f_x,D.px,new C.byB(d),A.bW(B.an,o,o,o,o,B.R,o,B.mz,B.e9,o,new A.bh(A.p(999),B.z),o,o,A3.Ad))],n),B.j,o,B.d,B.e,0,o,o),B.y],n)
for(w=x.O,v=0;v<5;++v){u=D.acP[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.ar(D.u0,1,B.A,-1)
p=new A.ao(999,999)
B.c.v(m,A.a([new A.fn(A.au(!1,o,!0,A.q(o,new A.aV(B.G,B.d,B.e,B.j,o,B.i,o,0,A.a([A.q(o,A.d("Art. "+s+"\xba",o,o,o,o,o,D.dV5,o,o,o),B.h,o,o,new A.u(B.an,o,o,new A.az(p,p,p,p),o,o,B.k),o,o,o,o,Q.fM,o,o,o),B.S,new A.aN(1,B.P,A.w(A.a([A.d(u.b,o,o,o,o,o,D.RW,o,o,o),B.aK,A.d("Explique simples, analogia, lacunas e ensine de volta",o,o,o,o,o,D.Ac,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.Nk],n),o),B.h,o,o,new A.u(o,o,new A.bi(q,q,q,q),new A.az(r,r,r,r),o,o,B.k),o,o,o,o,B.bc,o,o,o),o,!0,o,o,o,o,new A.F("feynman-cp-artigo-"+s,w),o,o,o,o,o,o,new C.byC(d,u),o,o,o,o,o,o,o),B.O,!1,0,B.f,o,o,o,o,!0,B.V,B.D,new A.az(t,t,t,t),o),B.Y],n))}return A.w(m,B.n,D.f5e,B.d,B.e,0,B.i)}}
C.MN.prototype={
M(){return new C.aIC(A.ay(x.S))}}
C.aIC.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.a.c,n=""+o.a,m="Art. "+n+"\xba",l=A.d("Feynman, C\xf3digo Penal "+m,p,p,p,p,p,D.A7,p,p,p),k=q.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=x.O,h=x.p
l=W.fJ(A.a([A.aW(p,p,p,p,A.al(k?B.yk:B.yj,p,p,p,p,p),p,D.f7t,new C.c5y(q),p,p,p,j,p),new A.B(Y.ic,F.d3(D.oR,new A.F("feynman-cp-exportar-pdf-"+n,i),D.px,new C.c5z(d,o),A.bW(B.f,p,p,p,p,B.f9,p,B.mz,B.e9,p,new A.bh(A.p(999),B.z),p,p,D.GZ)),p)],h),B.f9,p,p,p,B.f,p,p,p,p,l,p)
j=A.p(18)
m=A.q(p,A.w(A.a([A.d("C\xd3DIGO PENAL, "+m.toUpperCase(),p,p,p,p,p,D.dVy,p,p,p),B.al,A.d(o.b,p,p,p,p,p,D.dRj,p,p,p),B.af,D.e5e],h),B.n,p,B.d,B.e,0,B.i),B.h,B.an,p,p,p,p,p,p,B.aq,p,p,1/0)
w=A.a([q.a1E(B.bo,B.lM,B.f9,A.a([A.d(o.c,p,p,p,p,p,D.Sg,p,p,p)],h),"Texto da lei"),A8.bH,q.ahd(0,"1. Explique simples",o.d),q.ahd(1,"2. Analogia do dia a dia",o.e),q.ahd(2,"3. Exemplo resolvido",o.f),q.bBY(3,"4. Lacunas, onde trava",o.r)],h)
if(q.d)w.push(D.dbG)
k=A.a([],h)
for(v=o.w,u=0;u<4;u=t){t=u+1
k.push(new A.B(B.bY,A.d(""+t+". "+v[u],p,p,p,p,p,D.dYz,p,p,p),p))}w.push(q.a1E(H.Jz,D.aRV,B.xt,k,"5. Ensine de volta, sem olhar"))
w.push(B.ag)
k=A.a([],h)
for(v=o.x,s=0;s<3;++s){r=v[s]
k.push(new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,p,B.i,p,0,A.a([A.q(p,p,B.h,p,p,new A.u(B.cH,p,p,p,p,p,B.ad),p,7,p,H.nd,p,p,p,7),B.ai,new A.aN(1,B.P,A.d(r,p,p,p,p,p,D.nK,p,p,p),p)],h),p),p))}w.push(q.a1E(N.BJ,D.Km,B.he,k,"Pegadinhas de prova"))
w.push(B.ag)
w.push(q.a1E(B.bo,B.lM,B.f9,A.a([A.d(o.y,p,p,p,p,p,D.e2v,p,p,p)],h),"Frase para guardar"))
return A.bP(l,D.JL,A.dE(A.aZ(new A.bd(B.o1,A.q(p,A.w(A.a([m,new A.B(B.aq,A.w(w,B.n,p,B.d,B.e,0,B.i),p)],h),B.n,p,B.d,B.e,0,B.i),B.V,p,p,new A.u(B.f,p,p,j,D.OO,p,B.k),p,p,new A.F("feynman-cp-folha-"+n,i),p,p,p,p,p),p),p,p,p),p,B.E,p,B.ae,p,p,!1,B.C),p,p,p)},
ahd(d,e,f){var w=null,v=this.d,u=v?new C.c5w(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.atc,w,w,w)
v=v&&!this.e.k(0,d)?0.12:1
return new A.B(B.k3,A.cx(w,A.w(A.a([t,B.N,A.fp(A.d(f,w,w,w,w,w,D.nK,w,w,w),w,v)],x.p),B.n,w,B.d,B.e,0,B.i),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,!1,B.aF),w)},
bBY(d,e,f){var w,v,u,t,s=null,r=this.d,q=r?new C.c5u(this,d):s,p=A.d(e.toUpperCase(),s,s,s,s,s,D.atc,s,s,s)
r=r&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=0;u<4;++u){t=f[u]
v.push(new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,s,B.i,s,0,A.a([A.q(s,s,B.h,s,s,new A.u(B.an,s,s,s,s,s,B.ad),s,7,s,H.nd,s,s,s,7),B.ai,new A.aN(1,B.P,A.d(t,s,s,s,s,s,D.nK,s,s,s),s)],w),s),s))}return new A.B(B.k3,A.cx(s,A.w(A.a([p,B.N,A.fp(A.w(v,B.j,s,B.d,B.e,0,B.i),s,r)],w),B.n,s,B.d,B.e,0,B.i),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,q,s,s,s,s,s,s,s,s,s,s,!1,B.aF),s)},
a1E(d,e,f,g,h){var w=null,v=A.p(14),u=A.ab(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a4,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.q(w,A.w(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,1/0)}}
C.q8.prototype={}
C.uM.prototype={}
C.aA4.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.K(A.a([A.q(o,o,B.h,o,o,new A.u(B.dO,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.Q,D.xZ,F.d3(D.oR,D.f2C,D.px,new C.byE(d),A.bW(B.dO,o,o,o,o,B.f,o,B.mz,B.e9,o,new A.bh(A.p(999),B.z),o,o,A3.Ad))],n),B.j,o,B.d,B.e,0,o,o),B.y],n)
for(w=x.O,v=0;v<5;++v){u=D.NI[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.ar(B.a2,1,B.A,-1)
p=new A.ao(999,999)
B.c.v(m,A.a([new A.fn(A.au(!1,o,!0,A.q(o,new A.aV(B.G,B.d,B.e,B.j,o,B.i,o,0,A.a([A.q(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A2.kr,o,o,o),B.h,o,o,new A.u(B.dO,o,o,new A.az(p,p,p,p),o,o,B.k),o,o,o,o,Q.fM,o,o,o),B.S,new A.aN(1,B.P,A.w(A.a([A.d(u.b,o,o,o,o,o,An.nM,o,o,o),B.aK,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",o,o,o,o,o,D.dVB,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.bsq],n),o),B.h,o,o,new A.u(o,o,new A.bi(q,q,q,q),new A.az(r,r,r,r),o,o,B.k),o,o,o,o,B.bc,o,o,o),o,!0,o,o,o,o,new A.F("fluxograma-cp-artigo-"+s,w),o,o,o,o,o,o,new C.byF(d,u),o,o,o,o,o,o,o),B.O,!1,0,B.w,o,o,o,o,!0,B.V,B.D,new A.az(t,t,t,t),o),B.Y],n))}return A.w(m,B.n,D.f2E,B.d,B.e,0,B.i)}}
C.GD.prototype={
M(){return new C.afk(A.a([],x.bx))}}
C.afk.prototype={
gahg(){var w=this.r
return w==null?this.r=new A.eF(0,!0,null,null,null,A.a([],x.F),$.aF()):w},
p(){var w=this.r
if(w!=null)w.p()
this.a7()},
a0O(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a0O=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(O.lW(null,null,!0,null,new C.c5G(),r,null,!0,x.V),$async$a0O)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.gahg().f8(0,B.aN,B.dS)
w=1
break}A.ai(r,!1).c3r(A.bs(new C.c5H(s),null,x.H))
case 1:return A.j(u,v)}})
return A.k($async$a0O,v)},
aG7(d){var w=this
w.l(new C.c5J(w,d,w.a.c.e[w.d]))},
bGa(){return this.l(new C.c5I(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.a.c,h=""+i.a,g="Art. "+h+"\xba",f=A.d("Fluxograma, C\xf3digo Penal "+g,j,j,j,j,j,D.A7,j,j,j),e=x.O,d=x.p
f=W.fJ(A.a([new A.B(Y.ic,F.d3(D.oR,new A.F("fluxograma-cp-exportar-pdf-"+h,e),D.px,new C.c5K(a0,i),A.bW(B.f,j,j,j,j,D.XX,j,B.mz,B.e9,j,new A.bh(A.p(999),B.z),j,j,D.GZ)),j)],d),D.XX,j,j,j,B.f,j,j,j,j,f,j)
w=k.gahg()
v=A.p(18)
u=A.ab(B.a2,1)
g=A.q(j,A.w(A.a([A.d("C\xd3DIGO PENAL, "+g.toUpperCase(),j,j,j,j,j,D.dZN,j,j,j),B.al,A.d(i.b,j,j,j,j,j,I.Hf,j,j,j),B.af,D.e3U],d),B.n,j,B.d,B.e,0,B.i),B.h,B.dO,j,j,j,j,j,j,B.aq,j,j,1/0)
t=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),j,j,j,j,j,D.auH,j,j,j),B.Y],d)
for(s=k.f,r=i.e,q=0;q<s.length;++q){p=A.a([],d)
if(q>0)p.push(D.B1)
o=r[q]
n=s[q]?"SIM, "+o.b:"N\xc3O, "+o.c
p.push(k.bcY(o.a+"\nResposta: "+n,!0))
B.c.v(t,p)}p=k.e
if(p==null){p=A.a([],d)
if(s.length!==0)p.push(D.B1)
p.push(k.avu(r[k.d].a,!0))
p.push(B.ag)
s=A.bW(B.dO,j,j,j,j,B.f,j,D.arz,j,j,j,j,j,Ai.ls)
s=A.Z(A.cr(A.d("SIM, "+r[k.d].b,j,j,j,j,j,j,j,j,j),D.f34,new C.c5L(k),s),1)
o=A.bW(B.cH,j,j,j,j,B.f,j,D.arz,j,j,j,j,j,Ai.ls)
p.push(A.K(A.a([s,B.S,A.Z(A.cr(A.d("N\xc3O, "+r[k.d].c,j,j,j,j,j,j,j,j,j),D.f3J,new C.c5M(k),o),1)],d),B.j,j,B.d,B.e,0,j,j))
B.c.v(t,p)}else{s=A.p(16)
B.c.v(t,A.a([D.B1,A.q(j,A.d(p,j,j,j,j,j,D.e1B,j,j,j),B.h,j,j,new A.u(B.Wz,j,j,s,j,j,B.k),j,j,D.f1M,j,B.ae,j,j,1/0),B.ag,A.f7(D.bpA,D.f2z,D.ejA,k.gbG9(),A.hJ(j,j,j,j,j,j,j,j,j,D.mX,j,B.mA,j,j,j,j,j,j,j,j))],d))}t.push(B.bm)
t.push(A.d("Mapa completo do fluxo".toUpperCase(),j,j,j,j,j,D.auH,j,j,j))
t.push(B.Y)
for(s=r.length,q=0;q<s;++q){r=A.a([],d)
if(q>0)r.push(D.B1)
r.push(new C.c5N(k,i,q).$0())
B.c.v(t,r)}t.push(B.aG)
t.push(k.ahe(D.WW,D.Y6,D.mX,A.a([A.d(i.f,j,j,j,j,j,D.auC,j,j,j)],d),"Exemplo percorrendo o fluxo"))
t.push(B.ag)
s=A.a([],d)
for(r=i.r,m=0;m<3;++m){l=r[m]
s.push(new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,j,B.i,j,0,A.a([A.q(j,j,B.h,j,j,new A.u(B.eG,j,j,j,j,j,B.ad),j,7,j,H.nd,j,j,j,7),B.ai,new A.aN(1,B.P,A.d(l,j,j,j,j,j,D.auC,j,j,j),j)],d),j),j))}t.push(k.ahe(B.f8,D.aUQ,B.lN,s,"Pegadinhas de prova"))
t.push(B.ag)
t.push(k.ahe(D.WW,D.Y6,D.mX,A.a([A.d(i.w,j,j,j,j,j,D.dSA,j,j,j)],d),"Frase para guardar"))
return A.bP(f,B.R,new A.aO(B.U,j,B.a1,B.r,A.a([A.dE(A.aZ(new A.bd(B.o1,A.q(j,A.w(A.a([g,new A.B(B.aq,A.w(t,B.n,j,B.d,B.e,0,B.i),j)],d),B.n,j,B.d,B.e,0,B.i),B.V,j,j,new A.u(D.aRO,j,u,v,j,j,B.k),j,j,new A.F("fluxograma-cp-folha-"+h,e),j,j,j,j,j),j),j,j,j),w,B.E,j,B.ae,j,j,!1,B.C),C.dJW("fluxograma-cp",B.dO,k.gbCE(),k.gahg())],d),j),j,j,j)},
avv(d,e,f){var w,v,u,t=null
if(e)w=D.aTd
else w=f?D.aPW:B.w
v=A.p(16)
u=f?B.an:B.dO
u=A.ab(u,f||e?2:1)
return A.q(t,A.d(d,t,t,t,t,t,D.dTQ,t,t,t),B.h,t,t,new A.u(w,t,u,v,t,t,B.k),t,t,t,t,B.bc,t,t,1/0)},
bcY(d,e){return this.avv(d,e,!1)},
avu(d,e){return this.avv(d,!1,e)},
aG6(d,e,f,g){var w=null,v=g.j(0.08),u=A.p(14),t=A.ab(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ad(w,w,g.t(0,B.dO)?D.mX:B.lN,w,w,w,w,w,w,w,w,13,w,w,B.a4,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.q(w,A.w(A.a([s,B.al,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.dR8,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,B.b5,w,w,w)},
ahe(d,e,f,g,h){var w=null,v=A.p(14),u=A.ab(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.a4,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.N],x.p)
B.c.v(t,g)
return A.q(w,A.w(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,1/0)}}
C.FX.prototype={}
C.jz.prototype={}
C.FT.prototype={}
C.aA6.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.O2[w]
u=v.a
t.push(new A.aH(u,"Art. "+u+"\xba",v.b))}return C.dSG("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.f7,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.byK(d),new C.byL(d),"sq3r-cp-artigo",t)}}
C.aA1.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.Oc[w]
u=v.a
t.push(new A.aH(u,"Art. "+u+"\xba",v.b))}return C.dSG("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",B.oo,"Tabela lado a lado para n\xe3o confundir",new C.byv(d),new C.byw(d),"comparativas-cp-artigo",t)}}
C.aPu.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.K(A.a([A.q(j,j,B.h,j,j,new A.u(h,j,j,A.p(2),j,j,B.k),j,18,j,j,j,j,j,3),B.Q,D.xZ,F.d3(D.oR,new A.F(k.w,i),D.px,k.r,A.bW(h,j,j,j,j,B.f,j,B.mz,B.e9,j,new A.bh(A.p(999),B.z),j,j,A3.Ad))],g),B.j,j,B.d,B.e,0,j,j),B.y],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ao(16,16)
n=new A.ao(16,16)
m=new A.ar(D.u0,1,B.A,-1)
l=new A.ao(999,999)
B.c.v(f,A.a([new A.fn(A.au(!1,j,!0,A.q(j,new A.aV(B.G,B.d,B.e,B.j,j,B.i,j,0,A.a([A.q(j,A.d(q.b,j,j,j,j,j,A2.kr,j,j,j),B.h,j,j,new A.u(h,j,j,new A.az(l,l,l,l),j,j,B.k),j,j,j,j,Q.fM,j,j,j),B.S,new A.aN(1,B.P,A.w(A.a([A.d(q.c,j,j,j,j,j,D.RW,j,j,j),B.aK,A.d(t,j,j,j,j,j,D.Ac,j,j,j)],g),B.n,j,B.d,B.e,0,B.i),j),D.Nk],g),j),B.h,j,j,new A.u(j,j,new A.bi(m,m,m,m),new A.az(n,n,n,n),j,j,B.k),j,j,j,j,B.bc,j,j,j),j,!0,j,j,j,j,new A.F(u+p,i),j,j,j,j,j,j,new C.csT(r,k),j,j,j,j,j,j,j),B.O,!1,0,B.f,j,j,j,j,!0,B.V,B.D,new A.az(o,o,o,o),j),B.Y],g))}return A.w(f,B.n,new A.F(k.c,i),B.d,B.e,0,B.i)}}
C.UY.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t="Art. "+u+"\xba"
return C.dRL("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.f7,B.xl,A.a([w.agl(1,"Explorar",A.a([v.d],x.s)),w.agm(2,"Perguntar",v.e,!0),w.agl(3,"Ler",v.f),w.agm(4,"Recitar sem olhar",v.r,!0),w.agl(5,"Revisar",v.w),C.dTs(v.x),B.ag,C.dTr(v.y,B.xl,D.WL,B.Kd)],x.p),new C.bbw(w,d),t,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, C\xf3digo Penal "+t)},
agm(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(L.bp,new A.aV(B.G,B.d,B.e,B.n,u,B.i,u,0,A.a([A.q(u,u,B.h,u,u,new A.u(B.f7,u,u,u,u,u,B.ad),u,7,u,H.nd,u,u,u,7),B.ai,new A.aN(1,B.P,A.d(v,u,u,u,u,u,D.nK,u,u,u),u)],t),u),u))}return new A.B(B.eT,C.aVk(B.Kd,D.WL,B.xl,s,""+d+". "+e),u)},
agl(d,e,f){return this.agm(d,e,f,!1)}}
C.UX.prototype={
A(d){var w=null,v=this.c,u=""+v.a,t="Art. "+u+"\xba",s=x.p
return C.dRL("comparativas-cp-exportar-pdf-"+u,"comparativas-cp-folha-"+u,B.oo,D.Bc,A.a([this.bGb(),B.ag,C.aVk(D.WH,D.JW,D.Bc,A.a([A.d(v.r,w,w,w,w,w,D.nK,w,w,w)],s),"Conclus\xe3o da compara\xe7\xe3o"),B.ag,C.dTs(v.w),B.ag,C.dTr(v.x,D.Bc,D.JW,D.WH)],s),new C.bbr(this,d),t,"Tabela comparativa, lado a lado para n\xe3o confundir",v.c,v.b,"Comparativas, C\xf3digo Penal "+t)},
bGb(){var w,v,u,t=null,s=new C.bbq(),r=this.c,q=A.ab(B.tF,1),p=A.p(14),o=x.p,n=A.a([A.K(A.a([A.Z(s.$4$cabecalho$corTexto$fundo(r.d,!0,B.f,B.oo),1),A.Z(s.$4$cabecalho$corTexto$fundo(r.e,!0,B.f,D.Bc),1)],o),B.n,t,B.d,B.e,0,t,t)],o)
for(w=r.f,v=0;v<5;++v){u=w[v]
B.c.v(n,A.a([s.$3$cabecalho$fundo(u.a.toUpperCase(),!0,D.JW),new A.aV(B.G,B.d,B.e,B.n,t,B.i,t,0,A.a([new A.aN(1,B.P,s.$1(u.b),t),new A.aN(1,B.P,s.$2$fundo(u.c,B.lM),t)],o),t)],o))}return A.q(t,A.w(n,B.j,t,B.d,B.e,0,B.i),B.V,t,t,new A.u(t,t,q,p,t,t,B.k),t,t,new A.F("comparativas-cp-tabela-"+r.a,x.O),t,t,t,t,t)}}
C.aIx.prototype={
A(d){var w,v,u=this,t=null,s=u.e,r=A.d(u.f,t,t,t,t,t,D.A7,t,t,t),q=x.O,p=x.p
r=W.fJ(A.a([new A.B(Y.ic,F.d3(D.oR,new A.F(u.r,q),D.px,u.w,A.bW(B.f,t,t,t,t,s,t,B.mz,B.e9,t,new A.bh(A.p(999),B.z),t,t,D.GZ)),t)],p),s,t,t,t,B.f,t,t,t,t,r,t)
w=A.p(18)
v=A.q(t,A.w(A.a([A.d("C\xd3DIGO PENAL, "+u.x.toUpperCase(),t,t,t,t,t,B.S7,t,t,t),B.al,A.d(u.y,t,t,t,t,t,I.Hf,t,t,t),B.af,A.d(u.z,t,t,t,t,t,B.A6,t,t,t)],p),B.n,t,B.d,B.e,0,B.i),B.h,u.d,t,t,t,t,t,t,B.aq,t,t,1/0)
s=A.a([C.aVk(D.u0,D.aTY,s,A.a([A.d(u.Q,t,t,t,t,t,D.Sg,t,t,t)],p),"Texto da lei"),B.ag],p)
B.c.v(s,u.as)
return A.bP(r,D.JL,A.dE(A.aZ(new A.bd(B.o1,A.q(t,A.w(A.a([v,new A.B(B.aq,A.w(s,B.n,t,B.d,B.e,0,B.i),t)],p),B.n,t,B.d,B.e,0,B.i),B.V,t,t,new A.u(B.f,t,t,w,D.OO,t,B.k),t,t,new A.F(u.c,q),t,t,t,t,t),t),t,t,t),t,B.E,t,B.ae,t,t,!1,B.C),t,t,t)}}
C.afq.prototype={
Cz(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eqN(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.kC([r,f,g,h,i,t?j:0]))}},
kv(d,e,f,g,h,i,j){return this.Cz(0,e,f,g,h,i,j,88)}}
C.aqI.prototype={
A(d){var w=A.af(d,B.bz,x.w).w,v=this.d.ts()>0.45?B.tU:B.f
return A.dq(this.c,new C.b15(this,w.r.b+10+0,new C.b14(),v),null,null)}}
var z=a.updateTypes(["a9<~>()","A(hl)","~()","A(fi)","GD(E)","t(kL,kL)","A(aX<c,fi>)","hl?(aX<c,fi>)","t(t,kL)","t(t,l8)","L<l8>(@)","A(kL)","L<HC>(P?,c,c)","c(hl)","U<c,@>(kL)","U<c,@>(lm)","A(xF)","Rb(E)","a9<L<hl>>()","U<c,@>(hl)","a_d(E)","a_e(E)","kL(aX<c,t>)","A(lm)","kL(U<c,@>)","m(L<HC>)","t(t,oq)","A(At)","a9<l8?>()","MM(E)","MN(E)","~(c)","hE(E,~(~()))","A(uM)","UY(E)","UX(E)","~(kv)"])
C.b4E.prototype={
$1(d){return d.length!==0},
$S:1}
C.ba0.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.J)
if(x.j.b(d))for(w=J.aj(d),v=x.f;w.q();){u=w.gC(w)
if(v.b(u)){t=J.R(u)
s=t.h(u,e)
r=s==null?null:B.b.u(J.a7(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.u(J.a7(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.HC(r,q))}}return p},
$S:z+12}
C.dpc.prototype={
$1(d){return new C.kL(d.a,d.b)},
$S:z+22}
C.dpd.prototype={
$2(d,e){return B.b.ag(d.a,e.a)},
$S:z+5}
C.dqX.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+11}
C.dqY.prototype={
$2(d,e){return B.b.ag(d.a,e.a)},
$S:z+5}
C.dqI.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bMT.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bu(w,w,w,w,w,w,w,w,w,e,d))},
$S:1535}
C.bMV.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.af(d,B.Z,x.w).w.a.a-40
return A.cF(A.p(16),A.hv(this.a,B.x,B.m.Z(B.l.ab(v*A.af(d,B.fG,x.w).w.b),320,1600),new C.bMU(),B.b0,!1,w,w,w,w,this.b.b[1],B.cc,v),B.V,w)},
$S:1536}
C.bMU.prototype={
$3(d,e,f){return B.bg},
$S:69}
C.bMW.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.bMX.prototype={
$1(d){var w=A.W("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.bMY.prototype={
$2(d,e){var w=J.R(e)
return w.gD(e)>d?w.gD(e):d},
$S:533}
C.bMZ.prototype={
$1(d){return J.z(d.a,D.ax3)},
$S:405}
C.bN_.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.qM(B.ap,B.F),v,v,v)
if(e.b>=600)return A.K(A.a([new A.ac(170,v,t,v),B.S,A.Z(A.eK(A.bu(w.a.C8(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v,v)
return A.w(A.a([t,B.cd,A.eK(A.bu(w.a.C8(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.i)},
$S:124}
C.dcG.prototype={
$2(d,e){return d+e.b},
$S:z+8}
C.dcH.prototype={
$2(d,e){return d+e.c.length},
$S:z+9}
C.dca.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:49}
C.dbU.prototype={
$1(d){return Ar.Es},
$S:z+10}
C.dbV.prototype={
$1(d){return B.q},
$S:1537}
C.dbW.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bD(u.d)){u.a.toString
w=J.ct(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.aj(t);t.q();){v=t.gC(t)
w.push(new C.kL(v.a,v.b))}u.d=w
u.ay=u.as=!1}},
$S:0}
C.dbX.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.dy=w.e},
$S:0}
C.dct.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.dy=w.e},
$S:0}
C.dc1.prototype={
$1(d){return d.b.b},
$S:z+6}
C.dc2.prototype={
$1(d){return C.L8(d.a)},
$S:z+7}
C.dc3.prototype={
$1(d){var w=d.a
return w.length===0?C.Fp(d):w},
$S:z+13}
C.dc_.prototype={
$1(d){return E.e0(d.b)===this.a},
$S:z+1}
C.dc0.prototype={
$1(d){return E.e0(d.b)===this.a&&E.e0(d.c)===this.b},
$S:z+1}
C.dbQ.prototype={
$0(){var w=this.a
w.d=this.b
w.as=!1},
$S:0}
C.dbR.prototype={
$0(){var w=this.a
w.d=this.b
w.ay=w.as=!1},
$S:0}
C.dbS.prototype={
$1(d){return d.aC()},
$S:z+14}
C.dbT.prototype={
$0(){var w=this.a
w.as=!1
w.ay=J.bD(w.d)
J.ct(w.d)},
$S:0}
C.dbr.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.aab
w.CW=""
w.as=!0
w.ay=!1},
$S:0}
C.dbs.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
r.push(new E.lm(t.a,null,t.b))}}s.e=r
s.as=!1},
$S:0}
C.dbt.prototype={
$0(){var w=this.a
w.e=this.b
w.ay=w.as=!1},
$S:0}
C.dbu.prototype={
$1(d){return d.aC()},
$S:z+15}
C.dbv.prototype={
$0(){var w=this.a
w.as=!1
w.ay=J.bD(w.e)
J.ct(w.e)},
$S:0}
C.dc8.prototype={
$0(){var w=this.a
w.z=null
w.CW=""
w.x=D.Eu
w.as=w.ay=!1},
$S:0}
C.dbK.prototype={
$0(){var w=this.a,v=this.b
w.CW=v
if(B.b.u(v).length!==0)w.Q="areas"},
$S:0}
C.dbL.prototype={
$0(){var w=this.a
w.x=D.Eu
w.at=!1},
$S:0}
C.dbM.prototype={
$0(){return this.a.at=!0},
$S:0}
C.dbN.prototype={
$0(){this.a.Ow(this.b)},
$S:0}
C.dc5.prototype={
$1(d){return d.b==null&&d.c==null&&E.e0(d.a)===E.e0(this.a.a)},
$S:z+16}
C.dc6.prototype={
$0(){var w=this.a
w.x=this.b
w.at=!1},
$S:0}
C.dc7.prototype={
$0(){var w=A.G(this.b,x.g),v=w
J.ev(v,this.c)
v=v
return this.a.x=A.ce(v,0,A.cS(100,"count",x.S),A.a0(v).c).bu(0)},
$S:0}
C.dbD.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.Rb(w,v,u.a.d,new C.dbC(u,w,v),null)},
$S:z+17}
C.dbC.prototype={
$0(){var w=0,v=A.l(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.aWA(k,j),$async$$0)
case 7:q=a1
if(J.bD(q)){l=A.aT("Subtemas vazios.")
throw A.y(l)}i=J.bC(q,new C.dbB(),x.P)
i=A.G(i,i.$ti.i("as.E"))
w=8
return A.b(l.C7("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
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
return A.b(l.H6("resumos_subtemas_cache_v1:"+k+"::"+j,E.dGZ(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.eBU(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.bg(o.c[m].c,null)
if(e==null)e=m+1
J.bc(n,new E.hl(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
w=1
break}throw d
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+18}
C.dbB.prototype={
$1(d){return d.aC()},
$S:z+19}
C.dbz.prototype={
$1(d){return new C.a_d(this.a,null)},
$S:z+20}
C.dbA.prototype={
$1(d){return new C.a_e(this.a,null)},
$S:z+21}
C.dbx.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.x:B.b8
return new A.c_(u,v,v,new C.a70(w.c,v,new C.dbw(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:271}
C.dbw.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.dby.prototype={
$4(d,e,f,g){var w=x.cK
return A.ix(g,new A.b7(A.dr(AL.KK,e,null),new A.b2(B.hn,B.M,w),w.i("b7<bw.T>")),null,!0)},
$S:97}
C.dcq.prototype={
$3(d,e,f){var w=A.aJ(this.a.a,B.B,0.72)
w.toString
return new A.h3(w,!0,null,null)},
$S:62}
C.dcr.prototype={
$0(){var w=this.a
return w.l(new C.dcp(w))},
$S:0}
C.dcp.prototype={
$0(){return this.a.Q="areas"},
$S:0}
C.dcs.prototype={
$0(){return A.n9(this.b,this.a.a.c)},
$S:0}
C.dbH.prototype={
$0(){var w=this.a
return w.l(new C.dbG(w))},
$S:0}
C.dbG.prototype={
$0(){return this.a.Q="favoritos"},
$S:0}
C.dbI.prototype={
$0(){var w=this.a
return w.l(new C.dbF(w))},
$S:0}
C.dbF.prototype={
$0(){return this.a.Q="concluidos"},
$S:0}
C.dbJ.prototype={
$0(){var w=this.a
return w.l(new C.dbE(w))},
$S:0}
C.dbE.prototype={
$0(){return this.a.Q="recentes"},
$S:0}
C.dck.prototype={
$1(d){var w,v=null,u=this.a,t=x.p,s=A.K(A.a([u.ag0(B.b6,u.gaJd(),"Resumos"),B.ai,u.ag0(D.blJ,J.at(u.d),"\xc1reas"),B.ai,u.ag0(Bh.hL,u.gbLH(),"Temas")],t),B.j,v,B.d,B.e,0,v,v),r=C.aoR(u.a.d),q=J.cm(J.im(u.gHN()),new C.dci())
q=q.gD(q)
w=J.cm(J.im(u.gHN()),new C.dcj())
w=A.d("Neste m\xe9todo ("+r+"): "+q+" conclu\xeddos, "+w.gD(w)+" favoritos.",D.f4I,v,v,v,v,B.w5,v,v,v)
q=B.f.j(0.04)
r=A.p(16)
return u.azo(d,A.w(A.a([s,B.ag,w,B.ag,A.q(v,D.e5F,B.h,v,v,new A.u(q,v,A.ab(B.ci,1),r,v,v,B.k),v,v,v,v,B.bc,v,v,v)],t),B.j,v,B.d,B.e,0,B.i),B.es,"Estat\xedsticas do Acervo")},
$S:20}
C.dci.prototype={
$1(d){return d.b},
$S:z+3}
C.dcj.prototype={
$1(d){return d.c},
$S:z+3}
C.dch.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=this.a,m=x.p,l=A.a([A.v5(new C.dcf(n),A4.OU("resumo_"+C.n8(n.a.d)),x.E),B.y],m)
for(w=0;w<8;++w){v=D.bX9[w]
u=new A.ao(16,16)
t=new A.ao(16,16)
s=new A.ao(16,16)
r=new A.ar(B.ci,1,B.A,-1)
q=new A.ao(12,12)
p=new A.ar(D.aQN,1,B.A,-1)
B.c.v(l,A.a([new A.fn(A.au(!1,new A.az(t,t,t,t),!0,A.q(o,new A.aV(B.G,B.d,B.e,B.j,o,B.i,o,0,A.a([A.q(o,D.a1M,B.h,o,o,new A.u(D.aQd,o,new A.bi(p,p,p,p),new A.az(q,q,q,q),o,o,B.k),o,40,o,o,o,o,o,40),B.S,new A.aN(1,B.P,A.w(A.a([A.d(v.a,o,o,o,o,o,B.ix,o,o,o),A.d(v.b,o,1,B.v,o,o,P.hZ,o,o,o)],m),B.n,o,B.d,B.e,0,B.i),o),R.jz],m),o),B.h,o,o,new A.u(o,o,new A.bi(r,r,r,r),new A.az(s,s,s,s),o,o,B.k),o,o,o,o,B.b5,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.dcg(n,d,v),o,o,o,o,o,o,o),B.O,!1,0,B.w,o,o,o,o,!0,B.h,B.D,new A.az(u,u,u,u),o),S.fB],m))}return n.azo(d,A.w(l,B.aC,o,B.d,B.e,0,B.i),B.d1,"Resumos em Alta")},
$S:20}
C.dcf.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=e.b
if(h==null)h=T.bx
w=A.a([],x.d8)
for(v=J.aj(h);v.q();){u=v.gC(v)
t=J.R(u)
s=t.h(u,"chave")
s=s==null?i:B.b.u(J.a7(s))
if(C.L8(s==null?"":s)!=null){t=t.h(u,"chave")
t=t==null?i:B.b.u(J.a7(t))
t=C.L8(t==null?"":t)
t.toString
w.push(new A.V(u,t))}}if(e.a!==B.n6)return D.daf
if(w.length===0)return A.d("Ainda sem aberturas registradas em "+C.aoR(this.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.f7B,i,i,i,i,X.f3,i,i,i)
v=this.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.aoR(v.a.d)+":",i,i,i,i,i,X.f3,i,i,i),B.y],u)
for(w=A.ce(w,0,A.cS(10,"count",x.S),x.bL),s=w.$ti,w=new A.b_(w,w.gD(0),s.i("b_<as.E>")),r=x.O,s=s.i("as.E");w.q();){q={}
p=w.d
if(p==null)p=s.a(p)
q.a=null
o=p.a
n=q.a=p.b
p=new A.ao(16,16)
m=new A.ao(16,16)
l=new A.ao(16,16)
k=new A.ar(B.ci,1,B.A,-1)
j=n.d
B.c.v(t,A.a([new A.fn(A.au(!1,new A.az(m,m,m,m),!0,A.q(i,new A.aV(B.G,B.d,B.e,B.j,i,B.i,i,0,A.a([D.a1M,B.S,new A.aN(1,B.P,A.w(A.a([A.d(j==null||j.length===0?n.c:j,i,i,i,i,i,B.ix,i,i,i),A.d(n.b+" \xb7 "+A.n(J.x(o,"aberturas"))+" aberturas",i,i,i,i,i,P.hZ,i,i,i)],u),B.n,i,B.d,B.e,0,B.i),i),R.jz],u),i),B.h,i,i,new A.u(i,i,new A.bi(k,k,k,k),new A.az(l,l,l,l),i,i,B.k),i,i,i,i,B.b5,i,i,i),i,!0,i,i,i,i,new A.F("resumos-em-alta-"+n.a,r),i,i,i,i,i,i,new C.dce(q,v,d),i,i,i,i,i,i,i),B.O,!1,0,B.w,i,i,i,i,!0,B.h,B.D,new A.az(p,p,p,p),i),S.fB],u))}t.push(B.al)
t.push(D.ed2)
return A.w(t,B.aC,i,B.d,B.e,0,B.i)},
$S:1538}
C.dce.prototype={
$0(){A.ai(this.c,!1).aG(null)
this.b.Xb(this.a.a)},
$S:0}
C.dcg.prototype={
$0(){A.ai(this.b,!1).aG(null)
this.a.p6(this.c.a)},
$S:0}
C.dc9.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.dbO.prototype={
$0(){var w=this.a
w.cx.cA(0,B.ch)
w.aG4("")},
$S:0}
C.dc4.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.p6(this.c):v.Fr(w)},
$S:0}
C.dcC.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:204}
C.dcD.prototype={
$0(){var w=this.a
return B8.yH(w.gahh(),w.gazk())},
$S:0}
C.dcA.prototype={
$1(d){var w=J.x(this.a.gHN(),C.Fp(d))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dcB.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.x(v.gHN(),C.Fp(u)),s=A.p(16),r=A.n(u.e),q=A.p(16),p=A.p(16),o=A.ab(B.ci,1),n=C.iY(v.a.d),m=A.p(999),l=x.p
m=A.a([A.q(w,A.d("Art. "+r+"\xba",w,w,w,w,w,A2.kr,w,w,w),B.h,w,w,new A.u(n.a,w,w,m,w,w,B.k),w,w,w,w,Q.fM,w,w,w),B.S,A.Z(A.d(u.gj5(),w,w,w,w,w,An.nM,w,w,w),1)],l)
n=t==null
if((n?w:t.c)===!0)m.push(D.bs1)
if((n?w:t.b)===!0)B.c.v(m,A.a([B.aQ,A.al(B.e0,C.iY(v.a.d).a,w,w,w,20)],l))
m.push(B.bG)
m.push(R.jz)
return A.aR(!1,B.D,!0,s,A.au(!1,q,!0,A.q(w,A.K(m,B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(w,w,o,p,w,w,B.k),w,w,w,w,B.bc,w,w,w),w,!0,w,w,w,w,new A.F("conceituais-cp-artigo-"+r,x.O),w,w,w,w,w,w,new C.dcz(v,u),w,w,w,w,w,w,w),B.h,B.w,0,w,w,w,w,w,B.O)},
$S:302}
C.dcz.prototype={
$0(){return this.a.Xb(this.b)},
$S:0}
C.dcy.prototype={
$2(d,e){return B.S},
$S:12}
C.dcx.prototype={
$2(d,e){var w=this.a
return w.bdr(J.x(w.d,e))},
$S:24}
C.dco.prototype={
$1(d){var w=this.a,v=E.yC(w.gaJd()),u=J.at(w.d)
return w.azp(d,C.iY(w.a.d).a,A.dO(new C.dcn(w)),AT.Dm,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:20}
C.dcn.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.oW(null,B.E,new A.kW(w,12,12,1,132),new C.dcm(v,d),J.at(v.d),D.f0S,null,B.cX,!0)},
$S:125}
C.dcm.prototype={
$2(d,e){var w=this.a
return w.beb(J.x(w.d,e),e,new C.dcl(w,this.b,e))},
$S:24}
C.dcl.prototype={
$0(){A.ai(this.b,!1).aG(null)
var w=this.a
w.p6(J.x(w.d,this.c).a)},
$S:0}
C.dbP.prototype={
$0(){return this.a.p6(this.b.a)},
$S:0}
C.dcc.prototype={
$1(d){return E.ik(J.x(d,"id"))},
$S:61}
C.dcd.prototype={
$0(){var w=this.a
return w.l(new C.dcb(w))},
$S:0}
C.dcb.prototype={
$0(){return this.a.Q="areas"},
$S:0}
C.dbY.prototype={
$0(){return this.a.Fr(this.b)},
$S:0}
C.dcw.prototype={
$0(){return this.a.Fs(this.b)},
$S:0}
C.dcu.prototype={
$1(d){return d.b},
$S:z+3}
C.dcv.prototype={
$1(d){var w,v
if(d.b.b){w=C.L8(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+6}
C.dcE.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(C.dYb(d.a),w)},
$S:z+23}
C.dcF.prototype={
$0(){return this.a.p6(this.b)},
$S:0}
C.dbZ.prototype={
$0(){return this.a.I_(this.b.a,this.c)},
$S:0}
C.bSN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.b
m=isFinite(m)?m:64
w=e.d
w=isFinite(w)?w:92
v=m<52||w<66
u=this.a
t=u.a
s=A.aJ(t,B.f,0.18)
s.toString
r=A.aJ(t,B.B,0.62)
r.toString
r=A.a([s,t,r],x.X)
t=A.eO(n,n,n,new C.aIO(t,n),B.aZ)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.bj(q,A.al(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aZ(new A.B(new A.O(0,0,0,q),A.al(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.cM(new A.u(n,n,n,n,n,new A.b1(B.aX,B.ba,B.T,r,B.EW,n),B.k),B.aS,new A.aO(B.U,n,B.c6,B.r,A.a([t,s,q,A.bj(6,A.d(u.c,n,1,B.v,n,n,A.ad(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.a4,n,n,!0,n,1.1,n,n,n,n,n,n),B.K,n,n),n,n,6,6,n,n)],x.p),n),D.f_P)},
$S:1539}
C.bYa.prototype={
$0(){return A.ai(this.a,!1).aG(!1)},
$S:0}
C.bYb.prototype={
$0(){return A.ai(this.a,!1).aG(!0)},
$S:0}
C.c7I.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.c7J.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.c7K.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.c7M.prototype={
$1(d){var w=A.h7(J.cm(this.a.d,new C.c7L(d)))
if(w!=null)A.ai(this.b,!1).aG(w)},
$S:z+36}
C.c7L.prototype={
$1(d){return C.Fp(d)===this.a.b},
$S:z+1}
C.cbg.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.Az)w=J.iI(v.c,new C.cbf(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.cbf.prototype={
$1(d){return E.ik(J.x(d,"id"))===this.a.a.c.a},
$S:21}
C.cbh.prototype={
$1(d){var w=J.R(d),v=this.a
return E.ik(w.h(d,"id"))===v.a.c.a&&C.n8(E.ik(w.h(d,"metodo")))===C.n8(v.d.b)},
$S:21}
C.cb4.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cb5.prototype={
$1(d){return E.ik(J.x(d,"id"))===this.a.a.c.a},
$S:21}
C.cb3.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cbw.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbx.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.cbi.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.cbj.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.cbk.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.cbo.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.cbp.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.t4?C.dAf(w.c):v.as.a
v.as=new C.VU(t,u===D.t5?C.dAV(w.c):v.as.b)
v.y=!1},
$S:0}
C.cbq.prototype={
$0(){var w=this.b
w=w instanceof C.GH?w.a:y.X
return this.a.Q=w},
$S:0}
C.cbr.prototype={
$0(){return this.a.z=null},
$S:0}
C.cbm.prototype={
$0(){return this.a.w=!0},
$S:0}
C.cbn.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cbl(w))},
$S:11}
C.cbl.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cbe.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gf_()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.bW(B.ap,s,s,s,s,B.f,s,BE.vT,s,s,new A.bh(A.p(14),B.z),s,s,s)
t=A.al(u?B.nj:B.dT,s,s,s,s,s)
return new A.ac(1/0,s,F.d3(t,D.f16,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.cbd(v,r,w,this.c),q),s)},
$S:1540}
C.cbd.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.l8(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.m1(A.a([BC.rb(null,null,null,B.ap,BD.fh,null,null,!1,null,null,Bq.eZ,t.c,null,null,null,s.b+" \xb7 "+s.c,B.eN,s.gj5(),B.f0,null,A.mz(s.x))],x.aE)),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:4}
C.cbv.prototype={
$0(){return this.b.a2E(this.a.a)},
$S:0}
C.cbt.prototype={
$0(){var w=this.b==="Cornell"?D.t4:D.t5
return this.a.Bu(w)},
$S:0}
C.cbu.prototype={
$0(){var w=this.a
w.l(new C.cbs(w))
w.uI()},
$S:0}
C.cbs.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.cbA.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:338}
C.cbB.prototype={
$1(d){return d.a===this.a.e},
$S:338}
C.cbC.prototype={
$1(d){return d.a===this.a},
$S:338}
C.cbD.prototype={
$0(){var w=this.b
return w.l(new C.cbz(this.a,w))},
$S:0}
C.cbz.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.cbE.prototype={
$3(d,e,f){var w=null,v=A.p(16),u=A.ab(B.ci,1),t=A.ab(B.ap,1),s=x.p
return A.q(w,A.w(A.a([A.K(A.a([A.q(w,A.aZ(A.d(""+d,w,w,w,w,w,D.dRC,w,w,w),w,w,w),B.h,w,w,new A.u(w,w,t,w,w,w,B.ad),w,28,w,w,w,w,w,28),B.Q,A.d(e,w,w,w,w,w,D.dVe,w,w,w)],s),B.j,w,B.d,B.e,0,w,w),B.y,f],s),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(w,w,u,v,w,w,B.k),w,w,w,B.cI,B.ae,w,w,w)},
$S:1542}
C.cbG.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ad(w,w,B.dE,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:98}
C.cbF.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
s=new A.ao(12,12)
r=new A.ar(B.ci,1,B.A,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.o(!0,V.qe,o,o,o,o,q,B.a_,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.q(o,A.w(A.a([p,B.af,A.d(t.b,o,o,o,o,o,new A.o(!0,B.a0,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,new A.bi(r,r,r,r),new A.az(s,s,s,s),o,o,B.k),o,o,o,o,B.b5,o,o,1/0),B.y],n))}return A.w(m,B.j,o,B.d,B.e,0,B.i)},
$S:z+25}
C.cbb.prototype={
$1(d){var w,v=A.W("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.aa(d,v,"")
w=A.W("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.aa(v,w,"$1")
w=A.W("[*_`>]",!0,!1,!1,!1)
return B.b.u(A.aa(v,w,""))},
$S:7}
C.cbc.prototype={
$1(d){return this.a.push(new A.V(B.b.u(d),new A.er("")))},
$S:2}
C.cbH.prototype={
$1(d){return d.a},
$S:1543}
C.cby.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?B.a4:B.aI,s=e?A1.q7:B.dE
return new A.B(B.b5,A.d(d,w,w,w,w,w,A.ad(w,w,s,w,w,w,w,w,w,w,w,v*u,w,w,t,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:290}
C.cb8.prototype={
$0(){var w=this.a
w.l(new C.cb7(w))},
$S:0}
C.cb7.prototype={
$0(){var w=this.a
return w.f=B.l.Z(w.f-0.1,0.9,1.6)},
$S:0}
C.cb9.prototype={
$0(){var w=this.a
w.l(new C.cb6(w))},
$S:0}
C.cb6.prototype={
$0(){var w=this.a
return w.f=B.l.Z(w.f+0.1,0.9,1.6)},
$S:0}
C.cba.prototype={
$0(){var w=$.qS(),v=this.a,u=v.aIU()
return w.hk(0,U.rG(null,null,v.a.c.gj5(),u))},
$S:0}
C.clL.prototype={
$0(){var w=this.a
return w.l(new C.clK(w))},
$S:0}
C.clK.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.du4.prototype={
$2(d,e){var w=e.c
return d+new A.Y(w,new C.du3(),A.a0(w).i("Y<1>")).gD(0)},
$S:z+26}
C.du3.prototype={
$1(d){return d.gaTx()},
$S:z+27}
C.drf.prototype={
$0(){var w=0,v=A.l(x.C),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.aXk()
n=m==null?new A.BX(A.a([],x.a4)):m
w=7
return A.b(n.a1V("GET",A.d4("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.dZn(q.b)+".json",0,null),null).aJ(0,B.lX),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.ewP(B.X.bz(0,B.aR.cI(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a1z.m(0,q.c,o)
for(n=A.N($.a1z).i("bp<1>");$.a1z.a>2;){l=new A.bp($.a1z,n).gR(0)
if(!l.q())A.aE(A.eo())
$.a1z.H(0,l.gC(0))}u=o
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
$.dFa.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+28}
C.byy.prototype={
$0(){return C.aWK(this.a,D.a3C,"Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.byz.prototype={
$0(){return A.ai(this.a,!1).aq(A.bs(new C.byx(this.b),null,x.H))},
$S:0}
C.byx.prototype={
$1(d){return new C.MM(this.a,null)},
$S:z+29}
C.c4Z.prototype={
$0(){var w=this.a
return w.l(new C.c4Y(w))},
$S:0}
C.c4Y.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a4(0)},
$S:0}
C.c5_.prototype={
$0(){var w=this.b
return C.aWK(this.a,A.a([w],x.h),"Resumo Cornell - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.c4X.prototype={
$0(){var w=this.a
return w.l(new C.c4W(w,this.b))},
$S:0}
C.c4W.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dtl.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eqQ(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.kC([r,e,f,g,h,t?i:0]))}},
$S:339}
C.dtm.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dtn.prototype={
$1(d){return this.a.E(0,B.fd.bL(d))},
$S:2}
C.byB.prototype={
$0(){return C.aWL(this.a,D.acP,"Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.byC.prototype={
$0(){return A.ai(this.a,!1).aq(A.bs(new C.byA(this.b),null,x.H))},
$S:0}
C.byA.prototype={
$1(d){return new C.MN(this.a,null)},
$S:z+30}
C.c5y.prototype={
$0(){var w=this.a
return w.l(new C.c5x(w))},
$S:0}
C.c5x.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a4(0)},
$S:0}
C.c5z.prototype={
$0(){var w=this.b
return C.aWL(this.a,A.a([w],x.k),"Resumo Feynman - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.c5w.prototype={
$0(){var w=this.a
return w.l(new C.c5v(w,this.b))},
$S:0}
C.c5v.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.c5u.prototype={
$0(){var w=this.a
return w.l(new C.c5t(w,this.b))},
$S:0}
C.c5t.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dto.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eqP(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.kC([r,e,f,g,h,t?i:0]))}},
$S:339}
C.dtp.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dtq.prototype={
$1(d){return this.a.E(0,B.fd.bL(d))},
$S:2}
C.byE.prototype={
$0(){return C.aWM(this.a,D.NI,"Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.byF.prototype={
$0(){return A.ai(this.a,!1).aq(A.bs(new C.byD(this.b),null,x.H))},
$S:0}
C.byD.prototype={
$1(d){return new C.GD(this.a,null)},
$S:z+4}
C.c5G.prototype={
$1(d){var w={}
w.a=""
return new A.jV(new C.c5F(w),null)},
$S:84}
C.c5F.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.a,m=x.ar,l=A.G(new A.Y(D.NI,new C.c5B(B.b.u(n.a).toLowerCase()),m),m.i("M.E"))
n=A.cU(o,B.u,!0,o,!0,B.r,o,A.cX(),o,o,o,o,o,o,2,D.bw8,B.E,!0,o,o,!0,o,!1,o,B.aL,o,o,o,D.f2Y,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.c5C(n,e),o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,B.bD,!0,B.ah,o,B.aU,o,o,o,o)
m=x.p
w=A.a([],m)
for(v=l.length,u=x.O,t=0;s=l.length,t<s;l.length===v||(0,A.J)(l),++t){r=l[t]
s=""+r.a
q=A.d(s,o,o,o,o,o,Aw.dY,o,o,o)
p=A.d(r.b,o,o,o,o,o,B.bD,o,o,o)
w.push(A.hw(!1,o,o,o,!0,o,o,o,!0,o,new A.F("fluxograma-cp-busca-artigo-"+s,u),new Br.wL(q,B.dO,o,o,o,o),o,o,o,o,o,new C.c5D(d,r),!1,o,o,o,o,o,A.d("Codigo Penal, "+("Art. "+s+"\xba"),o,o,o,o,o,Ag.w3,o,o,o),o,p,o,o))}if(s===0)w.push(D.dbd)
n=A.w(A.a([n,B.y,new A.bQ(1,B.am,A.bv(!0,o,w,o,o,o,o,o,B.C,!0),o)],m),B.j,o,B.d,B.J,0,B.i)
return O.ne(A.a([A.dx(D.eff,o,o,o,new C.c5E(d),o,o)],m),B.w,new A.ac(420,o,n,o),o,o,D.ehy)},
$S:z+32}
C.c5B.prototype={
$1(d){var w=this.a,v=!0
if(w.length!==0)if(!B.b.k(d.b.toLowerCase(),w)){v=""+d.a
w=B.b.k(v,w)||B.b.k(("Art. "+v+"\xba").toLowerCase(),w)}else w=v
else w=v
return w},
$S:z+33}
C.c5C.prototype={
$1(d){return this.b.$1(new C.c5A(this.a,d))},
$S:2}
C.c5A.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.c5D.prototype={
$0(){return A.ai(this.a,!1).aG(this.b)},
$S:0}
C.c5E.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.c5H.prototype={
$1(d){return new C.GD(this.a,null)},
$S:z+4}
C.c5J.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.c5I.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a4(w.f)},
$S:0}
C.c5K.prototype={
$0(){var w=this.b
return C.aWM(this.a,A.a([w],x.G),"Resumo Fluxograma - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.c5L.prototype={
$0(){return this.a.aG7(!0)},
$S:0}
C.c5M.prototype={
$0(){return this.a.aG7(!1)},
$S:0}
C.c5N.prototype={
$0(){var w=null,v=this.b.e[this.c],u=this.a,t=x.p
return A.w(A.a([u.avu(v.a,!0),B.N,A.K(A.a([A.Z(u.aG6("SIM",v.b,v.d,B.dO),1),B.ai,A.Z(u.aG6("N\xc3O",v.c,v.e,B.cH),1)],t),B.n,w,B.d,B.e,0,w,w)],t),B.n,w,B.d,B.e,0,B.i)},
$S:1545}
C.dtr.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eqO(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.kC([r,e,f,g,h,t?i:0]))}},
$S:339}
C.dts.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dtt.prototype={
$1(d){return this.a.E(0,B.fd.bL(d))},
$S:2}
C.byL.prototype={
$0(){return C.a1u(this.a,C.dXn(D.O2),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.byK.prototype={
$1(d){return A.ai(this.a,!1).aq(A.bs(new C.byJ(d),null,x.H))},
$S:28}
C.byJ.prototype={
$1(d){return new C.UY(D.O2[this.a-1],null)},
$S:z+34}
C.byw.prototype={
$0(){return C.a1u(this.a,C.dXm(D.Oc),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.byv.prototype={
$1(d){return A.ai(this.a,!1).aq(A.bs(new C.byu(d),null,x.H))},
$S:28}
C.byu.prototype={
$1(d){return new C.UX(D.Oc[this.a-1],null)},
$S:z+35}
C.csT.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bbw.prototype={
$0(){var w=this.a.c
return C.a1u(this.b,C.dXn(A.a([w],x.d)),"Resumo SQ3R - Codigo Penal - Artigo "+w.a+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bbr.prototype={
$0(){var w=this.a.c
return C.a1u(this.b,C.dXm(A.a([w],x.u)),"Resumo Tabelas Comparativas - Codigo Penal - Artigo "+w.a+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bbq.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5,u=e?B.a4:B.aI
return A.q(w,A.d(d,w,w,w,w,w,A.ad(w,w,f==null?B.n4:f,w,w,w,w,w,w,w,w,v,w,w,u,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.b5,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1546}
C.dtw.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kv(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kv(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1547}
C.dn5.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dn6.prototype={
$1(d){return this.a.E(0,B.fd.bL(d))},
$S:2}
C.b14.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.bB(w,!0,w,A.aR(!1,B.D,!0,w,A.au(!1,w,!0,new A.ac(48,48,A.al(h,f,w,w,w,21),w),B.au,!0,w,w,w,w,new A.F(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.fE(0,new A.ar(v,1,B.A,-1)),w,w,B.O),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.aa,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1548}
C.b15.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd2(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.M:Ao.akB
u=r.c
t=p.r
s=p.d
return A.bj(q,new A.ej(!w,A.wx(Bc.T4(A.w(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,Ao.Kq,B9.Dk,new C.b13(d),"Voltar"),B.Y,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.dl,p.e,"Pesquisar")],x.p),B.j,q,B.d,B.e,0,B.i),B.aN,Aa.e8,v),B.aJ,Aa.e8,o),q),q,q,16,q,r.b,q)},
$S:210}
C.b13.prototype={
$0(){return A.ai(this.a,!1).e1()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"dYO","e58",24)
var t
v(t=C.al0.prototype,"gbdX","B_",0)
v(t,"gblp","blq",2)
u(t,"gbG4","aG4",31)
v(t,"gbxS","bxT",2)
v(t,"gbxP","bxQ",2)
v(t,"gbxX","bxY",2)
v(C.afs.prototype,"gbG6","QI",0)
v(t=C.agf.prototype,"gbG3","C6",0)
v(t,"gb8w","Xv",0)
v(t,"gbG7","a1C",0)
v(t=C.afk.prototype,"gbCE","a0O",0)
v(t,"gbG9","bGa",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.P,[C.kL,C.a8z,C.apT,C.b4D,C.HC,C.ba_,C.VU,C.GH,C.xF,C.FU,C.FV,C.q8,C.uM,C.FX,C.jz,C.FT,C.afq])
w(A.bV,[C.b4E,C.ba0,C.dpc,C.dqX,C.dqI,C.bMU,C.bMW,C.bMX,C.bMZ,C.dca,C.dbU,C.dbV,C.dc1,C.dc2,C.dc3,C.dc_,C.dc0,C.dbS,C.dbu,C.dc5,C.dbD,C.dbB,C.dbz,C.dbA,C.dbx,C.dby,C.dcq,C.dck,C.dci,C.dcj,C.dch,C.dcC,C.dcA,C.dcB,C.dco,C.dcc,C.dcu,C.dcv,C.dcE,C.c7M,C.c7L,C.cbf,C.cbh,C.cb5,C.cbA,C.cbB,C.cbC,C.cbE,C.cbG,C.cbF,C.cbb,C.cbc,C.cbH,C.cby,C.du3,C.byx,C.dtl,C.dtm,C.dtn,C.byA,C.dto,C.dtp,C.dtq,C.byD,C.c5G,C.c5B,C.c5C,C.c5H,C.dtr,C.dts,C.dtt,C.byK,C.byJ,C.byv,C.byu,C.bbq,C.dtw,C.dn5,C.dn6,C.b14])
w(A.cG,[C.dpd,C.dqY,C.bMT,C.bMV,C.bMY,C.bN_,C.dcG,C.dcH,C.dcf,C.dcy,C.dcx,C.dcn,C.dcm,C.bSN,C.cbe,C.du4,C.c5F,C.b15])
w(A.a2,[C.aCr,C.EK,C.a_d,C.a_e,C.aA2,C.aA3,C.aA4,C.aA6,C.aA1,C.aPu,C.UY,C.UX,C.aIx,C.aqI])
w(A.X,[C.AJ,C.Rb,C.a70,C.ahn,C.MM,C.MN,C.GD])
w(A.a6,[C.al0,C.afs,C.agf,C.aLV,C.aIz,C.aIC,C.afk])
w(A.cg,[C.dbW,C.dbX,C.dct,C.dbQ,C.dbR,C.dbT,C.dbr,C.dbs,C.dbt,C.dbv,C.dc8,C.dbK,C.dbL,C.dbM,C.dbN,C.dc6,C.dc7,C.dbC,C.dbw,C.dcr,C.dcp,C.dcs,C.dbH,C.dbG,C.dbI,C.dbF,C.dbJ,C.dbE,C.dce,C.dcg,C.dc9,C.dbO,C.dc4,C.dcD,C.dcz,C.dcl,C.dbP,C.dcd,C.dcb,C.dbY,C.dcw,C.dcF,C.dbZ,C.bYa,C.bYb,C.c7I,C.c7J,C.c7K,C.cbg,C.cb4,C.cb3,C.cbw,C.cbx,C.cbi,C.cbj,C.cbk,C.cbo,C.cbp,C.cbq,C.cbr,C.cbm,C.cbn,C.cbl,C.cbd,C.cbv,C.cbt,C.cbu,C.cbs,C.cbD,C.cbz,C.cb8,C.cb7,C.cb9,C.cb6,C.cba,C.clL,C.clK,C.drf,C.byy,C.byz,C.c4Z,C.c4Y,C.c5_,C.c4X,C.c4W,C.byB,C.byC,C.c5y,C.c5x,C.c5z,C.c5w,C.c5v,C.c5u,C.c5t,C.byE,C.byF,C.c5A,C.c5D,C.c5E,C.c5J,C.c5I,C.c5K,C.c5L,C.c5M,C.c5N,C.byL,C.byw,C.csT,C.bbw,C.bbr,C.b13])
v(C.aIO,A.kr)
v(C.Kf,A.eQ)})()
A.bH(b.typeUniverse,JSON.parse('{"a_d":{"a2":[],"m":[]},"a_e":{"a2":[],"m":[]},"Rb":{"X":[],"m":[]},"a70":{"X":[],"m":[]},"ahn":{"X":[],"m":[]},"GH":{"br":[]},"aCr":{"a2":[],"m":[]},"AJ":{"X":[],"m":[]},"al0":{"a6":["AJ"]},"EK":{"a2":[],"m":[]},"aIO":{"b3":[]},"afs":{"a6":["Rb"]},"agf":{"a6":["a70"]},"aLV":{"a6":["ahn"]},"MM":{"X":[],"m":[]},"aA2":{"a2":[],"m":[]},"aIz":{"a6":["MM"]},"MN":{"X":[],"m":[]},"aA3":{"a2":[],"m":[]},"aIC":{"a6":["MN"]},"GD":{"X":[],"m":[]},"aA4":{"a2":[],"m":[]},"afk":{"a6":["GD"]},"UY":{"a2":[],"m":[]},"UX":{"a2":[],"m":[]},"aA6":{"a2":[],"m":[]},"aA1":{"a2":[],"m":[]},"aPu":{"a2":[],"m":[]},"aIx":{"a2":[],"m":[]},"aqI":{"a2":[],"m":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",W:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",X:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar."}
var x=(function rtii(){var w=A.H
return{c:w("fx<C?>"),U:w("kL"),V:w("uM"),cb:w("r<apT>"),x:w("r<kL>"),u:w("r<FT>"),h:w("r<FU>"),k:w("r<FV>"),G:w("r<uM>"),d:w("r<FX>"),X:w("r<C>"),aE:w("r<iM>"),n:w("r<kv>"),a4:w("r<aP>"),W:w("r<jz>"),_:w("r<L<+(c,t,A,c,c?,S)>>"),a6:w("r<L<c>>"),m:w("r<U<c,c>>"),t:w("r<U<c,@>>"),l:w("r<q8>"),v:w("r<f0>"),cL:w("r<a8z>"),J:w("r<HC>"),d8:w("r<+(U<c,@>,hl)>"),L:w("r<+(c,c)>"),bJ:w("r<+(c,er)>"),bl:w("r<+(L<+(c,t,A,c,c?,S)>,c,c)>"),aR:w("r<+(c,c,c?)>"),i:w("r<+(t,c,c)>"),R:w("r<+(c,t,A,c,c?,S)>"),a:w("r<xF>"),Q:w("r<hl>"),F:w("r<fY>"),bV:w("r<el>"),s:w("r<c>"),T:w("r<jW>"),b:w("r<lm>"),c0:w("r<bl>"),p:w("r<m>"),r:w("r<po>"),B:w("r<afq>"),bx:w("r<A>"),Y:w("r<t>"),o:w("r<c?>"),a5:w("L<kL>"),E:w("L<U<c,@>>"),Z:w("L<hl>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("a8<c,c>"),D:w("a8<t,c>"),M:w("a8<U<c,@>,c>"),w:w("d7"),cU:w("VU"),K:w("P"),bL:w("+(U<c,@>,hl)"),aY:w("+(c,c)"),a0:w("qi"),g:w("xF"),A:w("hl"),N:w("c"),bg:w("lm"),cK:w("b2<v>"),O:w("F<c>"),ar:w("Y<uM>"),as:w("Y<+(c,c,c?)>"),bI:w("Y<hl>"),cM:w("e_<hl>"),y:w("e_<c>"),q:w("f5"),cB:w("A"),z:w("@"),S:w("t"),C:w("l8?"),I:w("hl?"),a8:w("At?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.U8=new A.fw(0,-0.3)
D.aF4=new A.ar(G.Yd,1,B.A,-1)
D.aFw=new A.bi(B.z,A0.mR,B.z,A0.mR)
D.aGl=new A.aB(96,260,0,1/0)
D.aGF=new A.u(B.ap,null,null,null,null,null,B.ad)
D.aHk=new A.u(B.R,null,G.IO,null,null,null,B.k)
D.aHR=new A.u(B.w,null,A6.pN,B.tk,null,null,B.k)
D.aHX=new A.u(B.w,null,A6.pN,AE.IG,null,null,B.k)
D.aIv=new A.u(B.w,null,A6.pN,null,null,null,B.k)
D.mX=new A.C(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.bsP=new A.a3(Au.qD,22,D.mX,null,null,null)
D.dbE=new A.B(B.Co,D.bsP,null)
D.B1=new A.cP(B.x,null,null,D.dbE,null)
D.B2=new A.cP(B.x,null,null,Ac.B8,null)
D.aPW=new A.C(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.Bc=new A.C(1,0.615686274509804,0.09019607843137255,0.30196078431372547,B.p)
D.aQd=new A.C(0.10196078431372549,0.9607843137254902,0.6196078431372549,0.043137254901960784,B.p)
D.aQN=new A.C(0.2,0.9607843137254902,0.6196078431372549,0.043137254901960784,B.p)
D.aQU=new A.C(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.WH=new A.C(1,0.984313725490196,0.8117647058823529,0.9098039215686274,B.p)
D.WL=new A.C(1,0.9254901960784314,0.996078431372549,1,B.p)
D.WW=new A.C(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aRO=new A.C(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,B.p)
D.aRV=new A.C(1,1,0.9686274509803922,0.9294117647058824,B.p)
D.JL=new A.C(1,0.9529411764705882,0.9568627450980393,0.9647058823529412,B.p)
D.aTd=new A.C(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.JW=new A.C(1,0.9921568627450981,0.9490196078431372,0.9725490196078431,B.p)
D.aTY=new A.C(1,0.9764705882352941,0.9803921568627451,0.984313725490196,B.p)
D.XX=new A.C(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.Ke=new A.C(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aUQ=new A.C(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.Km=new A.C(1,0.996078431372549,0.9490196078431372,0.9490196078431372,B.p)
D.Y6=new A.C(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.u0=new A.C(1,0.8980392156862745,0.9058823529411765,0.9215686274509803,B.p)
D.cey=w([B.H,AA.xd],x.X)
D.bXr=w([0.42,1],A.H("r<S>"))
D.bWh=new A.b1(B.aW,B.b8,B.T,D.cey,D.bXr,null)
D.aI_=new A.u(null,null,null,null,null,D.bWh,B.k)
D.aYX=new A.cM(D.aI_,B.aS,null,null)
D.b_b=new A.hu(36,null,null,null,D.u0,null)
D.xH=new A.hu(1,null,null,null,B.ci,null)
D.ebO=new A.D("Resumos, em segundos",null,A7.Hh,null,null,null,B.v,null,2,null,null)
D.eiI=new A.D("Busque por mat\xe9ria, tema ou t\xf3pico",null,A7.Ho,null,null,null,B.v,null,2,null,null)
D.c0o=w([D.ebO,B.aK,D.eiI],x.p)
D.aVZ=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.c0o,null)
D.b4V=new A.aN(1,B.P,D.aVZ,null)
D.e8Z=new A.D("C\xf3digo Penal, artigos 1 a 5",null,B0.jJ,null,null,null,null,null,null,null,null)
D.xZ=new A.aN(1,B.P,D.e8Z,null)
D.bjJ=new C.GH("Entre na sua conta para gerar este m\xe9todo.")
D.ur=new C.GH(y.X)
D.bjK=new C.GH("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bjL=new C.GH("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.blJ=new A.ag(61792,"MaterialIcons",!1)
D.bmR=new A.ag(983712,"MaterialIcons",!1)
D.a1M=new A.a3(B.d1,20,B.bs,null,null,null)
D.boB=new A.a3(B.b6,40,B.ok,null,null,null)
D.bkT=new A.ag(58673,"MaterialIcons",!1)
D.bpA=new A.a3(D.bkT,18,null,null,null,null)
D.Yc=new A.C(1,0.4196078431372549,0.4470588235294118,0.5019607843137255,B.p)
D.Nk=new A.a3(B.c0,20,D.Yc,null,null,null)
D.blH=new A.ag(61752,"MaterialIcons",!1)
D.bqF=new A.a3(D.blH,20,B.f,null,null,null)
D.bs1=new A.a3(B.cW,19,D.Ke,null,null,null)
D.bsq=new A.a3(B.c0,20,Ay.lH,null,null,null)
D.oR=new A.a3(AZ.uG,16,null,null,null,null)
D.bnu=new A.a3(B.dl,null,D.mX,null,null,null)
D.bw8=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,Ag.w3,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bnu,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dsb=new A.V("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dra=new A.V("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.drg=new A.V("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dpI=new A.V("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.drZ=new A.V("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dr9=new A.V("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dvR=new A.V("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dpR=new A.V("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.bX9=w([D.dsb,D.dra,D.drg,D.dpI,D.drZ,D.dr9,D.dvR,D.dpR],x.L)
D.c13=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.ceC=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.c4W=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aBE=new C.FU(1,"Anterioridade da lei penal (legalidade)",y.U,D.c13,D.ceC,D.c4W,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l)
D.c15=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.c5u=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.cbG=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.W],x.s)
D.aBC=new C.FU(2,"Lei penal no tempo",y.i,D.c15,D.c5u,D.cbG,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q)
D.co9=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cm5=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.c37=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aBG=new C.FU(3,"Lei excepcional ou tempor\xe1ria",y.w,D.co9,D.cm5,D.c37,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C)
D.c50=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cuH=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.c3K=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aBF=new C.FU(4,"Tempo do crime",y.I,D.c50,D.cuH,D.c3K,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L)
D.c3N=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.c1C=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.csw=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aBD=new C.FU(5,"Territorialidade",y.O,D.c3N,D.c1C,D.csw,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j)
D.a3C=w([D.aBE,D.aBC,D.aBG,D.aBF,D.aBD],x.h)
D.djx=new C.q8("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.djy=new C.q8("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cNr=w([D.djx,D.djy],x.l)
D.c1Z=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aBM=new C.uM(1,"Anterioridade da lei penal (legalidade)",D.cNr,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.c1Z,y.l)
D.djG=new C.q8("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.djD=new C.q8("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.cac=w([D.djG,D.djD],x.l)
D.cAa=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aBN=new C.uM(2,"Lei penal no tempo",D.cac,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cAa,y.Q)
D.djC=new C.q8("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.djF=new C.q8("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cou=w([D.djC,D.djF],x.l)
D.cdp=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aBQ=new C.uM(3,"Lei excepcional ou tempor\xe1ria",D.cou,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cdp,y.C)
D.djB=new C.q8("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.djE=new C.q8("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.cw2=w([D.djB,D.djE],x.l)
D.cyC=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aBO=new C.uM(4,"Tempo do crime",D.cw2,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cyC,y.L)
D.djw=new C.q8("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.djA=new C.q8("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.djz=new C.q8("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.djH=new C.q8("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.csG=w([D.djw,D.djA,D.djz,D.djH],x.l)
D.cFa=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aBP=new C.uM(5,"Territorialidade",D.csG,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cFa,y.j)
D.NI=w([D.aBM,D.aBN,D.aBQ,D.aBO,D.aBP],x.G)
D.cgK=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.ceD=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.ceA=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cxI=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.ce4=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aBW=new C.FX(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cgK,D.ceD,D.ceA,D.cxI,D.ce4,y.l)
D.bZ7=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.cjM=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cBB=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.bYT=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cnN=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.W,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aBZ=new C.FX(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.bZ7,D.cjM,D.cBB,D.bYT,D.cnN,y.Q)
D.cDL=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.c8T=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.c4m=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.cpP=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.bZ1=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aC_=new C.FX(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cDL,D.c8T,D.c4m,D.cpP,D.bZ1,y.C)
D.c85=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cgZ=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.cpu=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cEa=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cLt=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aBY=new C.FX(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.c85,D.cgZ,D.cpu,D.cEa,D.cLt,y.L)
D.cgi=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.csT=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.c9J=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cHa=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.c3x=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aBX=new C.FX(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cgi,D.csT,D.c9J,D.cHa,D.c3x,y.j)
D.O2=w([D.aBW,D.aBZ,D.aC_,D.aBY,D.aBX],x.d)
D.bWQ=new C.jz("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.bWT=new C.jz("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.bWJ=new C.jz("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.bWW=new C.jz("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.bWH=new C.jz("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.c45=w([D.bWQ,D.bWT,D.bWJ,D.bWW,D.bWH],x.W)
D.cKp=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aBy=new C.FT(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.c45,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cKp,y.l)
D.bWE=new C.jz("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.bWV=new C.jz("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.bWC=new C.jz("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.bWA=new C.jz("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.bWG=new C.jz("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cdb=w([D.bWE,D.bWV,D.bWC,D.bWA,D.bWG],x.W)
D.cNb=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aBx=new C.FT(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cdb,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cNb,y.Q)
D.bWP=new C.jz("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.bWM=new C.jz("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.bWB=new C.jz("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.bWO=new C.jz("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.bWI=new C.jz("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.cib=w([D.bWP,D.bWM,D.bWB,D.bWO,D.bWI],x.W)
D.cIX=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aBA=new C.FT(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.cib,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cIX,y.C)
D.bWR=new C.jz("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.bWD=new C.jz("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.bWF=new C.jz("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.bWN=new C.jz("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.bWL=new C.jz("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.bZm=w([D.bWR,D.bWD,D.bWF,D.bWN,D.bWL],x.W)
D.c5b=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aBB=new C.FT(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.bZm,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.c5b,y.L)
D.bWK=new C.jz("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.bWz=new C.jz("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.bWS=new C.jz("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.bWy=new C.jz("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.bWU=new C.jz("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cLE=w([D.bWK,D.bWz,D.bWS,D.bWy,D.bWU],x.W)
D.cKt=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aBz=new C.FT(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cLE,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cKt,y.j)
D.Oc=w([D.aBy,D.aBx,D.aBA,D.aBB,D.aBz],x.u)
D.cqq=w([],x.x)
D.Eu=w([],x.a)
D.aac=w([],x.Q)
D.aab=w([],x.b)
D.aJw=new A.bx(0,B.at,B.XB,B.hT,18)
D.OO=w([D.aJw],A.H("r<bx>"))
D.bYa=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.cf2=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.c1I=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aBH=new C.FV(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.bYa,D.cf2,D.c1I,y.l)
D.chl=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.c1c=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c_9=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aBI=new C.FV(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.chl,D.c1c,D.c_9,y.Q)
D.caa=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cgA=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.c6v=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aBK=new C.FV(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.caa,D.cgA,D.c6v,y.C)
D.ciz=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.ct9=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.c3y=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aBL=new C.FV(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.ciz,D.ct9,D.c3y,y.L)
D.cBg=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.bYk=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.bXn=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aBJ=new C.FV(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cBg,D.bYk,D.bXn,y.j)
D.acP=w([D.aBH,D.aBI,D.aBK,D.aBL,D.aBJ],x.k)
D.b7h=new M.a5P(2)
D.cVN=new A.dv([0,Z.y1,1,D.b7h],A.H("dv<t,Is>"))
D.d1P=new C.VU(null,null)
D.dae=new A.B(B.id,D.xH,null)
D.daf=new A.B(B.oz,D.B2,null)
D.eeR=new A.D("Sem conte\xfado neste t\xf3pico.",null,B.eP,null,null,null,null,null,null,null,null)
D.daB=new A.B(AU.k5,D.eeR,null)
D.daH=new A.B(Aj.qn,D.B2,null)
D.ect=new A.D("Nenhum fluxograma encontrado.",null,Ag.w3,null,null,null,null,null,null,null,null)
D.dbd=new A.B(B.ie,D.ect,null)
D.dbl=new A.B(Ak.m1,D.B2,null)
D.Ac=new A.o(!0,D.Yc,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5q=new A.D("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,D.Ac,null,null,null,null,null,null,null,null)
D.dbB=new A.B(At.kN,D.e5q,null)
D.edY=new A.D("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,D.Ac,null,null,null,null,null,null,null,null)
D.dbG=new A.B(B.cI,D.edY,null)
D.bt4=new A.a3(Au.qD,26,B.ap,null,null,null)
D.dbQ=new A.B(As.k6,D.bt4,null)
D.cFs=w([AA.xd,B.jQ,B.H],x.X)
D.bVS=new A.b1(B.ac,B.aP,B.T,D.cFs,B.yE,null)
D.aHA=new A.u(null,null,null,null,null,D.bVS,B.k)
D.aZ1=new A.cM(D.aHA,B.aS,null,null)
D.dnT=new A.dw(0,0,0,0,null,null,D.aZ1,null)
D.Az=new C.Kf(0,"conceitos")
D.dsH=new A.V(D.Az,"Conceituais")
D.t4=new C.Kf(1,"cornell")
D.dsI=new A.V(D.t4,"Cornell")
D.t5=new C.Kf(2,"feynman")
D.dsJ=new A.V(D.t5,"Feynman")
D.axT=new C.Kf(3,"sq3r")
D.dsK=new A.V(D.axT,"SQ3R")
D.axU=new C.Kf(4,"comparativas")
D.dsL=new A.V(D.axU,"Comparativas")
D.axV=new C.Kf(5,"fluxograma")
D.dsM=new A.V(D.axV,"Fluxograma")
D.dw1=new A.aH(B.k_,Bv.qS,"CIV")
D.dw4=new A.aH(B.dO,Az.yi,"DESP")
D.dw8=new A.aH(B.dk,Bw.oL,"TRIB")
D.dw9=new A.aH(B.qf,B.D9,"PREV")
D.dwg=new A.aH(AR.x6,Bx.uC,"EMP")
D.bmZ=new A.ag(984875,"MaterialIcons",!1)
D.dwn=new A.aH(Ax.xu,D.bmZ,"PT")
D.dwA=new A.aH(B.dO,B.K4,"assets/images/fluxogramas-painel.webp")
D.dwG=new A.aH(B.oo,BA.Nc,"DH")
D.dwH=new A.aH(B.x1,H.N5,"FIN")
D.dwJ=new A.aH(B.cH,B.ct,"LPE")
D.dwQ=new A.aH(B.aE,B.jm,"assets/images/cornell-painel.webp")
D.dwR=new A.aH(B.e6,Bz.uD,"AMB")
D.dwS=new A.aH(B.aE,B.bX,"PC")
D.dx5=new A.aH("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dx8=new A.aH(B.ap,A1.q7,"assets/images/praticar/resumos-hero.webp")
D.dxb=new A.aH(B.f7,B.cK,"FORM")
D.dxe=new A.aH(B.f7,B.tY,"assets/images/sq3r-painel.webp")
D.dxp=new A.aH(AS.iF,BB.l0,"PORT")
D.dxA=new A.aH(B.Ju,B.kX,"POL")
D.dxP=new A.aH("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dxT=new A.aH(B.q5,B.er,"CF")
D.blt=new A.ag(61474,"MaterialIcons",!1)
D.dxZ=new A.aH(B.iG,D.blt,"TRAB")
D.dy0=new A.aH(B.he,B.eb,"PEN")
D.dy3=new A.aH(B.cm,B.er,"PP")
D.dy4=new A.aH("Resumos","Conceituais","Domine os conceitos. Fixe o essencial.")
D.dyf=new A.aH("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dys=new A.aH(B.jT,B.qN,"INT")
D.dyt=new A.aH(B.an,B.jS,"assets/images/feynman-painel.webp")
D.dyv=new A.aH(B.jV,Az.yg,"URB")
D.dyF=new A.aH("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dyH=new A.aH(B.om,B.fN,"TEO")
D.dyI=new A.aH(B.lT,B2.nk,"ADM")
D.dyK=new A.aH(B.oo,B.tF,"assets/images/comparativas-painel.webp")
D.dyT=new A.aH(B.ap,B.b6,"RES")
D.dyW=new A.aH("Resumos em","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dyY=new A.aH(B.k_,B.N4,"CONC")
D.dEg=new C.aA1(null)
D.dEh=new C.aA2(null)
D.dEi=new C.aA3(null)
D.dEj=new C.aA4(null)
D.dEk=new C.aA6(null)
D.arz=new A.ap(48,52)
D.bno=new A.a3(Av.kT,22,B.f,null,null,null)
D.dIR=new A.ac(44,44,D.bno,null)
D.dJk=new A.ac(48,48,Ax.a1I,null)
D.dM_=new M.Pb(B.z,B.z,B.z,B.z,A0.mR,A0.mR,B.cA)
D.zZ=new A.o(!0,V.qe,null,null,null,null,12,B.F,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.RW=new A.o(!0,B.n4,null,null,null,null,15,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.GZ=new A.o(!0,null,null,null,null,null,12,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dPd=new A.o(!0,B.i5,null,null,null,null,15,B.F,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atc=new A.o(!0,B.f9,null,null,null,null,13,B.a4,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dR8=new A.o(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRj=new A.o(!0,B.R,null,null,null,null,26,B.a4,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRC=new A.o(!0,V.qe,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSA=new A.o(!0,D.mX,null,null,null,null,16,B.I,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Sg=new A.o(!0,B.n4,null,null,null,null,15,null,B.bw,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSZ=new A.o(!0,B.f9,null,null,null,null,15,B.I,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTQ=new A.o(!0,B.f,null,null,null,null,15,B.I,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTX=new A.o(!0,B.dE,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV5=new A.o(!0,B.R,null,null,null,null,12,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV7=new A.o(!0,B.f,null,null,null,null,24,B.F,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVe=new A.o(!0,V.qe,null,null,null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVy=new A.o(!0,B.xe,null,null,null,null,12,B.I,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVB=new A.o(!0,Ay.lH,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.au2=new A.o(!0,B.lN,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWY=new A.o(!0,B.a0,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dY_=new A.o(!0,Ah.mZ,null,null,null,null,12,B.I,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.A7=new A.o(!0,null,null,null,null,null,16,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYz=new A.o(!0,B.n4,null,null,null,null,15,B.F,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.nK=new A.o(!0,B.n4,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.auC=new A.o(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Y8=new A.C(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.dZN=new A.o(!0,D.Y8,null,null,null,null,12,B.I,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.auH=new A.o(!0,D.mX,null,null,null,null,13,B.a4,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZZ=new A.o(!0,B.a0,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.auL=new A.o(!0,B.f,null,null,null,null,17,B.a_,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_C=new A.o(!0,B.f,null,null,null,null,16,B.a4,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,N.O7,null,null,null)
D.e1z=new A.o(!0,B.a0,null,null,null,null,9.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1B=new A.o(!0,B.f,null,null,null,null,16,B.I,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2v=new A.o(!0,B.f9,null,null,null,null,16,B.I,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2y=new A.o(!0,null,null,null,null,null,12.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3i=new A.o(!0,B.a0,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dT4=new A.o(!0,D.Y8,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3U=new A.D("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.dT4,null,null,null,null,null,null,null,null)
D.px=new A.D("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.dWt=new A.o(!0,B.lS,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5e=new A.D("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.dWt,null,null,null,null,null,null,null,null)
D.dYU=new A.o(!0,B.a0,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5F=new A.D("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.dYU,null,null,null,null,null,null,null,null)
D.ead=new A.D("Abrindo o resumo...",null,Am.lt,null,null,null,null,null,null,null,null)
D.auK=new A.o(!0,B.aE,null,null,null,null,13,B.a4,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaT=new A.D("Anota\xe7\xf5es",null,D.auK,null,null,null,null,null,null,null,null)
D.ebE=new A.D("Perguntas",null,D.auK,null,null,null,null,null,null,null,null)
D.ed2=new A.D("Disciplinas fundamentais para estudo di\xe1rio:",null,X.f3,null,null,null,null,null,null,null,null)
D.edh=new A.D("\xc1rea",null,B.bt,null,null,null,null,null,null,null,null)
D.efd=new A.D("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
D.e_y=new A.o(!0,D.mX,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eff=new A.D("Fechar",null,D.e_y,null,null,null,null,null,null,null,null)
D.egz=new A.D("Resumos, em segundos",null,A7.Hk,B.K,null,null,B.v,null,2,null,null)
D.ehy=new A.D("Pesquisar fluxograma",null,B.bD,null,null,null,null,null,null,null,null)
D.dR_=new A.o(!0,B.Jy,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehF=new A.D("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.dR_,null,null,null,null,null,null,null,null)
D.ehS=new A.D("N\xe3o foi poss\xedvel abrir",null,Aw.dY,null,null,null,null,null,null,null,null)
D.ejA=new A.D("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.f_x=new A.F("feynman-cp-exportar-pdf-todos",x.O)
D.f_A=new A.F("resumos-areas-carrossel",x.O)
D.f_P=new A.F("resumos-capa-materia-codigo",x.O)
D.f0h=new A.F("resumos-busca",x.O)
D.f0S=new A.F("resumos-areas-todas",x.O)
D.f16=new A.F("resumos-ouvir",x.O)
D.f1v=new A.F("resumos-busca-padrao-inicio",x.O)
D.f1M=new A.F("fluxograma-cp-resultado",x.O)
D.ax3=new A.F("resumos-alerta-prova",x.O)
D.f2i=new A.F("cornell-cp-modo-revisao",x.O)
D.f2r=new A.F("conceituais-cp-barra",x.O)
D.f2t=new A.F("cornell-cp-exportar-pdf-todos",x.O)
D.f2z=new A.F("fluxograma-cp-recomecar",x.O)
D.f2C=new A.F("fluxograma-cp-exportar-pdf-todos",x.O)
D.f2E=new A.F("fluxograma-codigo-penal-secao",x.O)
D.f2Y=new A.F("fluxograma-cp-busca-campo",x.O)
D.f34=new A.F("fluxograma-cp-sim",x.O)
D.f3h=new A.F("resumos-continuar",x.O)
D.f3J=new A.F("fluxograma-cp-nao",x.O)
D.f43=new A.F("cornell-codigo-penal-secao",x.O)
D.f4m=new A.F("resumos-tentar-de-novo",x.O)
D.f4I=new A.F("resumos-estatisticas-metodo",x.O)
D.f4J=new A.F("conceituais-codigo-penal-secao",x.O)
D.f4R=new A.F("resumos-painel-padrao-inicio",x.O)
D.f5_=new A.F("resumos-erro-topico",x.O)
D.f5e=new A.F("feynman-codigo-penal-secao",x.O)
D.f5m=new A.F("resumo-concluir",x.O)
D.f5A=new A.F("resumos-folha-risquinho",x.O)
D.f6z=new A.F("resumos-voltar",x.O)
D.f6H=new A.F("resumos-carregando-topico",x.O)
D.f7s=new A.F("conceituais-cp-progresso",x.O)
D.f7t=new A.F("feynman-cp-modo-revisao",x.O)
D.f7z=new A.F("resumos-areas-ver-todos",x.O)
D.f7B=new A.F("resumos-em-alta-vazio",x.O)
D.f80=new AB.Qk(1,B.ci,null)
D.f82=new AB.Qk(32,D.u0,null)})();(function staticFields(){$.a1z=A.I(x.N,A.H("l8"))
$.dFa=A.I(x.N,A.H("a9<l8?>"))})()};
(a=>{a["MYSlb/N9STlw4Fvy6Ldgq/SYm5I="]=a.current})($__dart_deferred_initializers__);