((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,T,L,Aa,Ab,Ac,Ad,Ae,Af,U,H,Ag,Ah,M,Ai,Aj,Ak,Al,V,Am,W,An,Ao,X,Y,G,Z,Ap,C={
aqO(d){if(d.length===0)return d
return A.fX(d,A.S("[A-Za-z]+",!0,!1,!1,!1),new C.dM0(),null)},
epM(d){var w,v,u,t,s=null
if(typeof d=="string"&&B.b.q(d).length!==0)return new C.xE(B.b.q(d),s)
if(x.f.b(d)){w=J.P(d)
v=w.h(d,"rotulo")
if(v==null)v=w.h(d,"title")
if(v==null)v=w.h(d,"label")
if(v==null)v=w.h(d,"name")
u=B.b.q(A.n(v==null?"":v))
v=w.h(d,"url")
w=v==null?w.h(d,"link"):v
t=B.b.q(A.n(w==null?"":w))
w=u.length===0
if(w&&t.length===0)return s
w=w?t:u
return new C.xE(w,t.length===0?s:t)}return s},
aqx(d,e){return C.eLN(d,e)},
eLN(c3,c4){var w=0,v=A.l(x.m),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$aqx=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:c2=$.b_().b
c2===$&&A.f()
q=c2.gaM().e.a
if(q==null)throw A.y(D.aQs)
c2=c3.length
a6=c2>12?B.c.ff(c3,c2-12):c3
c2=x.N
a7=x.z
a8=x.t
a9=A.a([A.a5(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\nAn\xe1lise em tempo real sempre ligada: use informa\xe7\xf5es jur\xeddicas atualizadas e jurisprud\xeancia recente quando forem pertinentes, sem inventar julgado, s\xfamula ou fonte.\nREGRAS DE ESTILO E FORMATO:\n- Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, por exemplo subtra\xe7\xe3o, viol\xeancia, amea\xe7a, c\xf3digo, n\xfamero, dispon\xedvel e \xe9. Nunca responda sem acentos, mesmo se a pergunta ou o hist\xf3rico vierem sem acentos.\n- Nunca use negrito, nem com ** nem com __. Corpo e t\xedtulos em peso normal.\n- Organize em blocos curtos com estes t\xedtulos, nesta ordem, omitindo bloco que n\xe3o se aplicar: ## Resposta direta, ## Fundamento legal, ## Tabela, ## Exemplo pr\xe1tico, ## Pegadinha, ## Resumo para guardar, ## Base legal e fontes.\n- Resposta direta com no m\xe1ximo 3 frases. Fundamento legal cita artigo e lei com exatid\xe3o. Tabela s\xf3 quando comparar ou listar requisitos, em Markdown GFM, cada linha em sua pr\xf3pria linha, c\xe9lulas curtas. Exemplo pr\xe1tico concreto e curto. Pegadinha s\xf3 confus\xe3o real comum. Resumo para guardar em 1 frase.\n- Em Base legal e fontes liste s\xf3 artigos, leis e refer\xeancias oficiais realmente usados, com link oficial quando souber o endere\xe7o exato. N\xe3o invente fonte consultada."],c2,a7)],a8)
for(b0=a6.length,b1=0;b1<a6.length;a6.length===b0||(0,A.I)(a6),++b1){b2=a6[b1]
b3=b2.r
b4=b2.b
if(b3!=null){b5=b2.c
b6=b3.c
a9.push(A.a5(["role",b4,"content",A.a([A.a5(["type","text","text",b5.length===0?"[Arquivo Anexado: "+b6+"]":b5+"\n\n[Arquivo Anexado: "+b6+"]"],c2,c2),C.eda(b3)],a8)],c2,a7))}else a9.push(A.a5(["role",b4,"content",b2.c],c2,a7))}p=a9
b7=A.aqV()
o=b7==null?new A.zT(A.a([],x.X)):b7
t=3
b8=A.aBt("POST",A.d6("https://api-estudos.direitoprime.com.br/functions/v1/assistente-juridica",0,null))
b8.r.v(0,A.a5(["Content-Type","application/json","apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3NTUxMjk0LCJleHAiOjIxMTI5MTEyOTR9.b0n8MAeImj4L33wzi7E4eNGkjAhlVZg0PnIcRTIKcaI","Authorization","Bearer "+q.c],c2,c2))
n=A.c9(A0.dGz(p,"chat"),c2,a7)
J.bo(n,"stream",!0)
b8.svV(0,B.S.bi(n,null))
m=b8
w=6
return A.b(J.dYD(o,m).aF(0,Ab.D_),$async$aqx)
case 6:l=c7
if(l.b===403)throw A.y(D.aQv)
if(l.b===429)throw A.y(D.aQu)
if(l.b>=400)throw A.y(D.aQt)
k=""
j=""
n=l.w
n=new A.v3(A.cx(B.o4.pj(n),"stream",x.K))
t=7
c2=x.f,a7=x.j
case 10:w=12
return A.b(n.t(),$async$aqx)
case 12:if(!c7){w=11
break}i=n.gC(0)
j=J.b01(j,i)
a8=j
a9=J.P(a8)
b0=a9.gD(a8)
if(0>b0)A.aF(A.fy(0,0,a9.gD(a8),null,null))
if(!A.ds(a8,"data:",0)){w=10
break}h=J.MJ(j,"\n")
j=J.dYC(h)
for(a8=h,a9=a8.length,b1=0;b1<a8.length;a8.length===a9||(0,A.I)(a8),++b1){g=a8[b1]
f=J.xa(g)
if(!J.zF(f,"data:"))continue
e=B.b.q(J.a3X(f,5))
if(J.A(e,"[DONE]")||J.aq(e)===0)continue
try{d=B.S.bx(0,e,null)
if(c2.b(d)){a0=J.w(d,"choices")
if(a7.b(a0)&&J.cf(a0)&&c2.b(J.eK(a0))){b9=J.w(c2.a(J.eK(a0)),"delta")
a1=b9==null?J.w(c2.a(J.eK(a0)),"message"):b9
if(c2.b(a1)){b0=J.w(a1,"content")
a2=A.n(b0==null?"":b0)
if(J.aq(a2)!==0){k=J.b01(k,a2)
c4.$1(C.aqO(k))}}}}}catch(c5){}}w=10
break
case 11:r.push(9)
w=8
break
case 7:r=[3]
case 8:t=3
w=13
return A.b(n.T(0),$async$aqx)
case 13:w=r.pop()
break
case 9:if(J.xa(k).length===0&&J.xa(j).length!==0){try{a3=B.S.bx(0,j,null)
n=x.f
if(n.b(a3)){a4=J.w(a3,"choices")
if(x.j.b(a4)&&J.cf(a4)&&n.b(J.eK(a4))){a5=J.w(n.a(J.eK(a4)),"message")
if(n.b(a5)){n=J.w(a5,"content")
k=A.n(n==null?"":n)}}if(J.aq(k)===0){n=J.w(a3,"reply")
if(n==null)n=J.w(a3,"answer")
if(n==null)n=J.w(a3,"text")
k=A.n(n==null?"":n)}}}catch(c5){c1=j
k=c1}if(J.xa(k).length!==0)c4.$1(C.aqO(J.xa(k)))}if(J.xa(k).length===0)throw A.y(D.aQr)
n=C.aqO(J.xa(k))
u=new C.aBx(n,D.FC)
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
J.a3V(o)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aqx,v)},
ecN(d){var w,v=B.c.gal(d.toLowerCase().split("."))
A:{if("jpg"===v||"jpeg"===v){w="image/jpeg"
break A}if("png"===v){w="image/png"
break A}if("webp"===v){w="image/webp"
break A}if("gif"===v){w="image/gif"
break A}if("pdf"===v){w="application/pdf"
break A}if("mp3"===v){w="audio/mpeg"
break A}if("m4a"===v){w="audio/mp4"
break A}if("wav"===v){w="audio/wav"
break A}if("ogg"===v||"opus"===v){w="audio/ogg"
break A}if("aac"===v){w="audio/aac"
break A}if("flac"===v){w="audio/flac"
break A}w="application/octet-stream"
break A}return w},
eda(d){var w,v=d.a
if(B.b.O(v,"image/")){w=x.N
return A.a5(["type","image_url","image_url",A.a5(["url","data:"+v+";base64,"+d.b],w,w)],w,x.z)}if(B.b.O(v,"audio/")){v=B.c.gal(v.split("/"))
w=x.N
return A.a5(["type","input_audio","input_audio",A.a5(["data",d.b,"format",A.a6(v,"mpeg","mp3")],w,w)],w,x.z)}w=x.N
return A.a5(["type","file","file",A.a5(["filename",d.c,"file_data","data:"+v+";base64,"+d.b],w,w)],w,x.z)},
ePY(d,e){var w,v,u=A.S("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).br(d),t=A.S("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).br(d),s=u==null?null:u.b[1],r=B.b.q(s==null?B.c.gN(d.split("\n")):s)
if(t==null)w=D.Qb
else{s=new A.aa(A.a(t.b[1].split("|"),x.s),new C.dLM(),x.e).bE(0,new C.dLN())
s=A.kD(s,4,s.$ti.i("J.E"))
w=A.G(s,A.N(s).i("J.E"))}if(r.length===0)s=B.b.O(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else s=C.aqO(r)
if(w.length===0)v=D.Qb
else{v=A.a0(w).i("aa<1,c>")
v=A.G(new A.aa(w,C.eKq(),v),v.i("at.E"))}return new C.J6(!1,s,v)},
erk(d){var w,v,u,t,s,r,q,p,o,n=null,m="user"
if(!x.f.b(d))return n
w=J.P(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return n
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.aj(s);v.t();){r=C.epM(v.gC(v))
if(r!=null)t.push(r)}v=J.A(w.h(d,"role"),m)
q=w.h(d,"id")
q=A.n(q==null?"":q)
p=J.A(w.h(d,"role"),m)?m:"assistant"
v=!v?C.aqO(u):u
o=A.c7(w.h(d,"createdAt"))
o=o==null?n:B.l.a8(o)
if(o==null)o=0
w=w.h(d,"attachmentName")
return new C.uo(q,p,v,o,t,n,n,w==null?n:J.a3(w))},
en7(d){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=A.a([],x.T)
v=J.P(d)
u=v.h(d,"messages")
if(x.j.b(u))for(t=J.aj(u);t.t();){s=C.erk(t.gC(t))
if(s!=null)w.push(s)}if(w.length===0)return null
t=v.h(d,"id")
t=A.n(t==null?"":t)
r=v.h(d,"title")
r=A.n(r==null?"Conversa":r)
v=A.c7(v.h(d,"updatedAt"))
v=v==null?null:B.l.a8(v)
return new C.rA(t,r,w,v==null?0:v)},
dDz(d){return C.eIN(d)},
eIN(a2){var w=0,v=A.l(x.d),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dDz=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dDA(a2)
a0=$.b_().b
a0===$&&A.f()
r=a0
q=r.gaM().e.a
if(q==null){u=d.$0()
w=1
break}p=B.b.O(a2.a,"image/")?"Identifique em 1 frase curta o que aparece nesta foto/documento e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: a\xe7\xe3o 1 | a\xe7\xe3o 2 | a\xe7\xe3o 3 | a\xe7\xe3o 4":"Analise brevemente este documento ("+a2.c+") em 1 frase curta e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: Fazer resumo | An\xe1lise jur\xeddica | Pontos de aten\xe7\xe3o | Explicar em linguagem simples"
t=4
a0=r.ax
a0===$&&A.f()
h=x.N
g=A.a5(["Authorization","Bearer "+q.c],h,h)
f=x.t
w=7
return A.b(a0.kc("assistente-juridica",A0.dGz(A.a([A.a5(["role","user","content",A.a([A.a5(["type","text","text",p],h,h),C.eda(a2)],f)],h,x.z)],f),"chat_anexo"),g).aF(0,B.nm),$async$dDz)
case 7:o=a5
n=o.a
if(typeof n=="string")try{n=B.S.bx(0,n,null)}catch(a3){m=A.a1(a3)
l=A.ak(a3)}k=""
a0=x.f
if(a0.b(n)){j=J.w(n,"choices")
if(x.j.b(j)&&J.cf(j)&&a0.b(J.eK(j))){i=J.w(a0.a(J.eK(j)),"message")
if(a0.b(i)){a0=J.w(i,"content")
k=B.b.q(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=J.w(n,"reply")
if(a0==null)a0=J.w(n,"answer")
if(a0==null)a0=J.w(n,"text")
k=B.b.q(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=d.$0()
u=a0
w=1
break}a0=C.ePY(k,a2)
u=a0
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
a0=d.$0()
u=a0
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dDz,v)},
ME(){var w=0,v=A.l(x.G),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ME=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.b_().b
h===$&&A.f()
r=h
h=r.gaM().e.a
q=h==null?null:h.r
if(q==null){u=D.aAr
w=1
break}if(A.ve(q.z)){u=D.JH
w=1
break}t=4
h={}
p=null
t=8
w=11
return A.b(r.a0("profiles").aD(0,"is_premium, plano").a9("id",q.a).eD().aF(0,B.bf),$async$ME)
case 11:p=a0
t=4
w=10
break
case 8:t=7
g=s.pop()
k=r.a0("profiles").aD(0,"is_premium")
w=12
return A.b(k.a9("id",q.a).eD().aF(0,B.bf),$async$ME)
case 12:p=a0
w=10
break
case 7:w=4
break
case 10:k=q.z
j=p
j=Aw.dWQ(j==null?null:J.w(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.w(i,"plano")
i=i==null?null:J.a3(i)}if(A.ve(k)||j||Av.ede(i)){u=D.JH
w=1
break}o=new A.aL(Date.now(),0,!1).cS().c4()
k=h.a=!1
n=new C.dNG(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",A1.Pe),$async$ME)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",A1.PC),$async$ME)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cQK),$async$ME)
case 19:case 17:case 14:m=a0
if(m){u=D.JH
w=1
break}h=h.a?null:k
u=new C.MN(!0,h)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=D.aAs
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ME,v)},
eue(d,e,f){var w=null,v=e?B.a_:B.a_1,u=e?B.a_:D.b1Q,t=A.a([],x.a),s=$.b9,r=x.i,q=x.h,p=A.ni(B.hj),o=A.a([],x.J),n=$.aD(),m=$.b9
return new C.aBG(new C.bAS(d),new C.bAT(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.au(x.g),new A.c8(w,x.C),new A.c8(w,x.B),new A.qJ(),w,0,new A.bC(new A.aT(s,r),q),p,o,w,f,new A.eg(w,n),new A.bC(new A.aT(m,r),q),new A.bC(new A.aT(m,r),q))},
eIu(d,e,f){return A.ad(d,!0).ai(C.eue(new C.dCX(f,e),A.ab(d,B.aw,x.w).w.ax,D.dHv))},
e4e(d,e,f){return new C.BD(f,e,d,null)},
dM0:function dM0(){},
xE:function xE(d,e){this.a=d
this.b=e},
MR:function MR(d,e,f){this.a=d
this.b=e
this.c=f},
J6:function J6(d,e,f){this.a=d
this.b=e
this.c=f},
dLM:function dLM(){},
dLN:function dLN(){},
uo:function uo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
boq:function boq(){},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b85:function b85(){},
aBx:function aBx(d,e){this.a=d
this.b=e},
MN:function MN(d,e){this.a=d
this.b=e},
Dd:function Dd(d){this.a=d},
dDA:function dDA(d){this.a=d},
dNG:function dNG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a93:function a93(d,e){this.c=d
this.a=e},
aN9:function aN9(d){this.d=d
this.c=this.a=null},
cj9:function cj9(d,e){this.a=d
this.b=e},
cja:function cja(d,e){this.a=d
this.b=e},
cj8:function cj8(){},
cjb:function cjb(){},
cjc:function cjc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBG:function aBG(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.hl=d
_.lf=e
_.kE=f
_.mu=g
_.lT=h
_.eL=i
_.bG=j
_.bf=k
_.Y=l
_.k3=m
_.k4=n
_.ok=o
_.p1=null
_.p2=!1
_.p4=_.p3=null
_.R8=p
_.RG=q
_.rx=r
_.ry=s
_.to=t
_.x1=$
_.x2=null
_.xr=$
_.jq$=u
_.np$=v
_.at=w
_.ax=null
_.ay=!1
_.CW=_.ch=null
_.cx=a0
_.cy=!0
_.dy=_.dx=_.db=null
_.r=a1
_.a=a2
_.b=null
_.c=a3
_.d=a4
_.e=a5
_.f=a6},
bAS:function bAS(d){this.a=d},
bAT:function bAT(d){this.a=d},
dCX:function dCX(d,e){this.a=d
this.b=e},
BD:function BD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am4:function am4(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=$
_.Q=_.z=_.y=!1
_.ax=_.at=_.as=null
_.ay=$
_.ch=!1
_.CW=""
_.c=_.a=null},
cTN:function cTN(d,e){this.a=d
this.b=e},
cTL:function cTL(){},
cTM:function cTM(d,e){this.a=d
this.b=e},
cUk:function cUk(d){this.a=d},
cUl:function cUl(){},
cTP:function cTP(d){this.a=d},
cUf:function cUf(d){this.a=d},
cTi:function cTi(d,e){this.a=d
this.b=e},
cTV:function cTV(d,e){this.a=d
this.b=e},
cTU:function cTU(d){this.a=d},
cTW:function cTW(){},
cU_:function cU_(d,e,f){this.a=d
this.b=e
this.c=f},
cU0:function cU0(){},
cU4:function cU4(d,e){this.a=d
this.b=e},
cU6:function cU6(d,e,f){this.a=d
this.b=e
this.c=f},
cU5:function cU5(d){this.a=d},
cU1:function cU1(d,e,f){this.a=d
this.b=e
this.c=f},
cTZ:function cTZ(d){this.a=d},
cU2:function cU2(d,e,f){this.a=d
this.b=e
this.c=f},
cU3:function cU3(d){this.a=d},
cTs:function cTs(d){this.a=d},
cTr:function cTr(d,e,f){this.a=d
this.b=e
this.c=f},
cTQ:function cTQ(d,e){this.a=d
this.b=e},
cTR:function cTR(d,e){this.a=d
this.b=e},
cTY:function cTY(d){this.a=d},
cU8:function cU8(d){this.a=d},
cU9:function cU9(d,e,f){this.a=d
this.b=e
this.c=f},
cUc:function cUc(d){this.a=d},
cUb:function cUb(d){this.a=d},
cUa:function cUa(d){this.a=d},
cU7:function cU7(d){this.a=d},
cUd:function cUd(d){this.a=d},
cUe:function cUe(d){this.a=d},
cUi:function cUi(d,e){this.a=d
this.b=e},
cUj:function cUj(d,e){this.a=d
this.b=e},
cUh:function cUh(d,e){this.a=d
this.b=e},
cUg:function cUg(d,e,f){this.a=d
this.b=e
this.c=f},
cTo:function cTo(){},
cTn:function cTn(d){this.a=d},
cTm:function cTm(d){this.a=d},
cTO:function cTO(){},
cUm:function cUm(d){this.a=d},
cTy:function cTy(d,e){this.a=d
this.b=e},
cTT:function cTT(d,e){this.a=d
this.b=e},
cTS:function cTS(d,e){this.a=d
this.b=e},
cTu:function cTu(d,e){this.a=d
this.b=e},
cTv:function cTv(d,e){this.a=d
this.b=e},
cTw:function cTw(d){this.a=d},
cTt:function cTt(d){this.a=d},
cTx:function cTx(d,e){this.a=d
this.b=e},
cTX:function cTX(){},
cTp:function cTp(d){this.a=d},
cTq:function cTq(d,e,f){this.a=d
this.b=e
this.c=f},
cTl:function cTl(d,e){this.a=d
this.b=e},
cTj:function cTj(d){this.a=d},
cTk:function cTk(d){this.a=d},
cTE:function cTE(d){this.a=d},
cTD:function cTD(d){this.a=d},
cTF:function cTF(d,e){this.a=d
this.b=e},
cTC:function cTC(d,e){this.a=d
this.b=e},
cTG:function cTG(d){this.a=d},
cTB:function cTB(d){this.a=d},
cTH:function cTH(d){this.a=d},
cTA:function cTA(d){this.a=d},
cTI:function cTI(d){this.a=d},
cTz:function cTz(){},
cTJ:function cTJ(d){this.a=d},
cTK:function cTK(d){this.a=d},
Tt:function Tt(d,e){this.c=d
this.a=e},
am2:function am2(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
cS_:function cS_(){},
cS0:function cS0(d){this.a=d},
cS1:function cS1(d,e){this.a=d
this.b=e},
cS2:function cS2(d){this.a=d},
cS3:function cS3(d){this.a=d},
cS4:function cS4(d){this.a=d},
cS5:function cS5(d){this.a=d},
cS6:function cS6(d){this.a=d},
afb:function afb(d){this.a=d},
afc:function afc(d,e){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
bX3:function bX3(d,e){this.a=d
this.b=e},
bX1:function bX1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bX2:function bX2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ahQ:function ahQ(d){this.a=d},
aM3:function aM3(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.cl$=d
_.au$=e
_.c=_.a=null},
cgb:function cgb(d){this.a=d},
cga:function cga(d){this.a=d},
cg7:function cg7(d){this.a=d},
cg8:function cg8(d){this.a=d},
cg9:function cg9(d,e){this.a=d
this.b=e},
aG1:function aG1(d){this.a=d},
bUK:function bUK(){},
aJn:function aJn(d,e,f){this.b=d
this.c=e
this.a=f},
aoi:function aoi(){},
aoN:function aoN(){},
e1_(d){var w,v,u,t,s,r,q,p,o,n="flashcard"
if(!x.f.b(d))return null
w=J.P(d)
v=w.h(d,"pergunta")
u=B.b.q(A.n(v==null?"":v))
if(u.length===0)return null
v=w.h(d,"id")
v=A.n(v==null?"":v)
t=J.A(w.h(d,"tipo"),n)?n:"questao"
s=A.a([],x.s)
r=x.M.a(w.h(d,"alternativas"))
r=J.aj(r==null?B.da:r)
while(r.t()){q=r.gC(r)
if(B.b.q(A.n(q)).length!==0)s.push(B.b.q(A.n(q)))}r=A.c7(w.h(d,"gabarito"))
r=r==null?null:B.l.a8(r)
if(r==null)r=-1
p=w.h(d,"resposta")
p=A.n(p==null?"":p)
o=w.h(d,"explicacao")
o=A.n(o==null?"":o)
w=w.h(d,"tema")
return new C.pv(v,t,u,s,r,p,o,A.n(w==null?"":w))},
aYM(d){var w,v=A.S("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a6(d.toLowerCase(),v,"a")
w=A.S("[\xe9\xea]",!0,!1,!1,!1)
v=A.a6(v,w,"e")
v=A.a6(v,"\xed","i")
w=A.S("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a6(v,w,"o")
v=A.a6(v,"\xfa","u")
return A.a6(v,"\xe7","c")},
eT0(d){var w,v,u,t,s=A.a([],x.s)
for(w=B.b.dt(C.aYM(d),A.S("[^a-z0-9]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(t.length<3||D.dLI.k(0,t))continue
if(!B.c.k(s,t))s.push(t)}return A.c3(s,0,A.cx(5,"count",x.S),x.N).bo(0)},
dBs(d,e,f){var w,v,u,t,s=C.aYM(new A.aa(f,new C.dBt(d),A.a0(f).i("aa<1,c>")).a3(0," "))
for(w=e.length,v=0,u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=e[u]
if(A.ds(s,t,0))++v}return v},
aZY(d,e,f,g,h){return C.eMW(d,e,f,g,h)},
eMW(c1,c2,c3,c4,c5){var w=0,v=A.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$aZY=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:b8=C.eT0(c5)
if(b8.length===0){u=D.abT
w=1
break}g=$.b_().b
g===$&&A.f()
r=g
f=A.a([],x.r)
e=c4&&c2?B.l.fA(c3/2):c3
w=c4?3:4
break
case 3:g=x.N
q=A.H(g,x.P)
d=b8.length,a0=x.z,a1=0
case 5:if(!(a1<b8.length)){w=7
break}p=b8[a1]
a2=0
case 8:if(!(a2<4)){w=10
break}o=D.Qc[a2]
t=12
a3=r.a0("questoes").aD(0,"id,disciplina,assunto,tema_central,nivel,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,correct_comment,base_legal")
a4=A.a6(p,"\\","\\\\")
a4=A.a6(a4,"%","\\%")
a4=a3.eF(a3.eG(o,"ilike."+("%"+A.a6(a4,"_","\\_")+"%")))
w=15
return A.b(new A.kw(a4.a,a4.b,A.fV("supabase.postgrest"),a3.$ti).bB(60).aF(0,B.f_),$async$aZY)
case 15:n=c7
for(a3=J.aj(n);a3.t();){m=a3.gC(a3)
J.bo(q,A.n(J.w(m,"id")),A.bQ(m,g,a0))}t=2
w=14
break
case 12:t=11
b9=s.pop()
w=14
break
case 11:w=2
break
case 14:case 9:++a2
w=8
break
case 10:case 6:b8.length===d||(0,A.I)(b8),++a1
w=5
break
case 7:g=q
d=A.N(g).i("bp<2>")
a6=A.G(new A.bp(g,d),d.i("J.E"))
B.c.b9(a6,new C.dI8(c1,b8))
for(g=A.c3(a6,0,A.cx(e,"count",x.S),A.a0(a6).c),d=g.$ti,g=new A.bi(g,g.gD(0),d.i("bi<at.E>")),a0=x.U,a3=x.s,d=d.i("at.E");g.t();){a4=g.d
if(a4==null)a4=d.a(a4)
a7=A.a([],a3)
for(a8=J.P(a4),a1=0;a1<5;++a1){a9="alt_"+AS.P9[a1]
b0=a8.h(a4,a9)
if(B.b.q(A.n(b0==null?"":b0)).length!==0)a7.push(B.b.q(A.n(a8.h(a4,a9))))}a9=a8.h(a4,"gabarito_oficial")
b1=B.b.q(A.n(a9==null?"":a9)).toLowerCase()
b2=b1.length===0?-1:b1.charCodeAt(0)-97
a9=a7.length
if(a9<2||b2<0||b2>=a9)continue
a9=A.n(a8.h(a4,"id"))
b0=a8.h(a4,"enunciado")
b0=B.b.q(A.n(b0==null?"":b0))
b3=a8.h(a4,"correct_comment")
b3=A.a([B.b.q(A.n(b3==null?"":b3))],a3)
b4=a8.h(a4,"base_legal")
if(B.b.q(A.n(b4==null?"":b4)).length!==0)b3.push("Base legal: "+B.b.q(A.n(a8.h(a4,"base_legal"))))
b3=new A.R(b3,new C.dI9(),a0).a3(0,"\n")
b4=a8.h(a4,"tema_central")
a4=b4==null?a8.h(a4,"assunto"):b4
f.push(new C.pv(a9,"questao",b0,a7,b2,"",b3,A.n(a4==null?c5:a4)))}case 4:w=c2?16:17
break
case 16:g=x.N
l=A.H(g,x.P)
d=b8.length,a0=x.z,a1=0
case 18:if(!(a1<b8.length)){w=20
break}k=b8[a1]
a2=0
case 21:if(!(a2<4)){w=23
break}j=D.Qk[a2]
t=25
a3=r.a0("flashcards_cards").aD(0,"id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica")
a4=A.a6(k,"\\","\\\\")
a4=A.a6(a4,"%","\\%")
a4=a3.eF(a3.eG(j,"ilike."+("%"+A.a6(a4,"_","\\_")+"%")))
w=28
return A.b(new A.kw(a4.a,a4.b,A.fV("supabase.postgrest"),a3.$ti).bB(60).aF(0,B.f_),$async$aZY)
case 28:i=c7
for(a3=J.aj(i);a3.t();){h=a3.gC(a3)
J.bo(l,A.n(J.w(h,"id")),A.bQ(h,g,a0))}t=2
w=27
break
case 25:t=24
c0=s.pop()
w=27
break
case 24:w=2
break
case 27:case 22:++a2
w=21
break
case 23:case 19:b8.length===d||(0,A.I)(b8),++a1
w=18
break
case 20:g=l
d=A.N(g).i("bp<2>")
b5=A.G(new A.bp(g,d),d.i("J.E"))
B.c.b9(b5,new C.dIa(b8))
for(g=A.c3(b5,0,A.cx(e,"count",x.S),A.a0(b5).c),d=g.$ti,g=new A.bi(g,g.gD(0),d.i("bi<at.E>")),a0=x.s,d=d.i("at.E");g.t();){a3=g.d
if(a3==null)a3=d.a(a3)
a4=J.P(a3)
a7=a4.h(a3,"pergunta")
b6=B.b.q(A.n(a7==null?"":a7))
a7=a4.h(a3,"resposta")
b7=B.b.q(A.n(a7==null?"":a7))
if(b6.length===0||b7.length===0)continue
a7=A.n(a4.h(a3,"id"))
a8=A.a([],a0)
a9=a4.h(a3,"exemplo")
if(B.b.q(A.n(a9==null?"":a9)).length!==0)a8.push("Exemplo: "+B.b.q(A.n(a4.h(a3,"exemplo"))))
a9=a4.h(a3,"dica")
if(B.b.q(A.n(a9==null?"":a9)).length!==0)a8.push("Dica: "+B.b.q(A.n(a4.h(a3,"dica"))))
a9=a4.h(a3,"base_legal")
if(B.b.q(A.n(a9==null?"":a9)).length!==0)a8.push("Base legal: "+B.b.q(A.n(a4.h(a3,"base_legal"))))
a8=B.c.a3(a8,"\n")
a3=a4.h(a3,"tema")
f.push(new C.pv(a7,"flashcard",b6,B.t,-1,b7,a8,A.n(a3==null?c5:a3)))}case 17:u=A.c3(f,0,A.cx(c3,"count",x.S),x.c).bo(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZY,v)},
pv:function pv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dBt:function dBt(d){this.a=d},
dI8:function dI8(d,e){this.a=d
this.b=e},
dIb:function dIb(d){this.a=d},
dI9:function dI9(){},
dIa:function dIa(d){this.a=d},
a5c:function a5c(d,e){this.c=d
this.a=e},
aGT:function aGT(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
bWq:function bWq(d){this.a=d},
Oe:function Oe(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahm:function ahm(d,e,f,g,h){var _=this
_.d=$
_.f=_.e=!0
_.r=10
_.w="m\xe9dia"
_.z=_.y=_.x=!1
_.Q=null
_.as=d
_.at=e
_.ax=f
_.ay=g
_.ch=h
_.c=_.a=null},
cd6:function cd6(d){this.a=d},
cd7:function cd7(d){this.a=d},
cd8:function cd8(){},
cd9:function cd9(d,e){this.a=d
this.b=e},
cda:function cda(d){this.a=d},
cdb:function cdb(d){this.a=d},
cdg:function cdg(d){this.a=d},
cdh:function cdh(){},
cdi:function cdi(){},
cdj:function cdj(){},
cdk:function cdk(){},
cdl:function cdl(d){this.a=d},
cdm:function cdm(d){this.a=d},
cd5:function cd5(d){this.a=d},
cds:function cds(d){this.a=d},
cdt:function cdt(d){this.a=d},
cdr:function cdr(d){this.a=d},
cdu:function cdu(d){this.a=d},
cdq:function cdq(d){this.a=d},
cdv:function cdv(d){this.a=d},
cdp:function cdp(d){this.a=d},
cdw:function cdw(d,e){this.a=d
this.b=e},
cdo:function cdo(d,e){this.a=d
this.b=e},
cdx:function cdx(d,e){this.a=d
this.b=e},
cdn:function cdn(d,e){this.a=d
this.b=e},
cde:function cde(d,e,f){this.a=d
this.b=e
this.c=f},
cdd:function cdd(d,e,f){this.a=d
this.b=e
this.c=f},
cdf:function cdf(d,e){this.a=d
this.b=e},
cdc:function cdc(d,e){this.a=d
this.b=e},
aoc:function aoc(){},
avK:function avK(d){this.a=d},
ac5(d,e){var w=null
return new L.Z2(w,d,e,w,w,w)}},D,Aq,A_,Ar,N,O,A0,As,At,Au,Av,A1,Aw,Ax,P,A2,Ay,Az,AA,AB,AC,AD,F,AE,AF,AG,AH,AI,AJ,AK,AL,A3,Q,E,A4,A5,AM,A6,AN,AO,AP,AQ,AR,A7,A8,AS,AT,I,A9,AU,AV,AW,AX,AY,AZ,B_,B0,B1,K,R,S,B2
J=c[1]
A=c[0]
B=c[2]
T=c[242]
L=c[232]
Aa=c[567]
Ab=c[573]
Ac=c[531]
Ad=c[387]
Ae=c[539]
Af=c[541]
U=c[364]
H=c[359]
Ag=c[555]
Ah=c[280]
M=c[246]
Ai=c[568]
Aj=c[547]
Ak=c[489]
Al=c[470]
V=c[279]
Am=c[551]
W=c[452]
An=c[558]
Ao=c[243]
X=c[277]
Y=c[229]
G=c[186]
Z=c[438]
Ap=c[533]
C=a.updateHolder(c[28],C)
D=c[530]
Aq=c[560]
A_=c[170]
Ar=c[203]
N=c[88]
O=c[536]
A0=c[141]
As=c[430]
At=c[561]
Au=c[367]
Av=c[199]
A1=c[574]
Aw=c[205]
Ax=c[542]
P=c[556]
A2=c[156]
Ay=c[268]
Az=c[571]
AA=c[538]
AB=c[535]
AC=c[562]
AD=c[534]
F=c[506]
AE=c[565]
AF=c[537]
AG=c[569]
AH=c[221]
AI=c[469]
AJ=c[514]
AK=c[540]
AL=c[570]
A3=c[546]
Q=c[193]
E=c[525]
A4=c[278]
A5=c[445]
AM=c[304]
A6=c[319]
AN=c[306]
AO=c[532]
AP=c[512]
AQ=c[543]
AR=c[559]
A7=c[544]
A8=c[545]
AS=c[575]
AT=c[566]
I=c[553]
A9=c[549]
AU=c[552]
AV=c[554]
AW=c[519]
AX=c[557]
AY=c[550]
AZ=c[508]
B_=c[563]
B0=c[564]
B1=c[403]
K=c[214]
R=c[266]
S=c[548]
B2=c[572]
C.xE.prototype={
aE(){return A.a5(["rotulo",this.a,"url",this.b],x.N,x.z)}}
C.MR.prototype={}
C.J6.prototype={}
C.uo.prototype={
aE(){var w,v,u,t=this,s=A.H(x.N,x.z)
s.m(0,"id",t.a)
s.m(0,"role",t.b)
s.m(0,"content",t.c)
s.m(0,"createdAt",t.d)
w=t.e
if(w.length!==0){v=A.a0(w).i("aa<1,V<c,@>>")
w=A.G(new A.aa(w,new C.boq(),v),v.i("at.E"))
s.m(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.m(0,"attachmentName",v?t.r.c:w)
return s}}
C.rA.prototype={
aE(){var w=this,v=w.d,u=B.b.Z(new A.aL(A.iu(v,0),0,!1).c4(),0,10),t=w.c,s=A.a0(t).i("aa<1,V<c,@>>")
t=A.G(new A.aa(t,new C.b85(),s),s.i("at.E"))
return A.a5(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)},
gaq(){return this.b}}
C.aBx.prototype={}
C.MN.prototype={}
C.Dd.prototype={
n(d){return this.a},
$ibv:1}
C.a93.prototype={
K(){return new C.aN9(A.a([],x.k))}}
C.aN9.prototype={
p(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.db
if(s!=null){s.T(0)
t.db=null}t.nO()}this.a5()},
Oq(d){return this.b89(d)},
b89(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p
var $async$Oq=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jA(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iX(q,B.eb,null),$async$Oq)
case 7:t=2
w=6
break
case 4:t=3
p=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oq,v)},
HQ(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=this.d,v=e.r,u=d;u.length!==0;){t=$.ehu().br(u)
if(t==null){m.push(new A.bl(u,n,n,B.a3,n,n,n,n,n,n,e))
break}s=t.b
r=s.index
if(r>0){q=B.b.Z(u,0,r)
m.push(new A.bl(q,n,n,B.a3,n,n,n,n,n,n,e))}if(s[1]!=null){q=s[2]
q.toString
p=A.By(A.p8(),n,-1,-1,n)
p.ae=new C.cj9(this,q)
w.push(p)
q=s[1]
o=q
o.toString
q=B.b.q(o).length===0?"Abrir link":q
o=e.Tv(W.qu,B.kW)
m.push(new A.bl(q,n,p,B.iU,n,n,n,n,n,n,o))}else{q=s[3]
if(q!=null||s[4]!=null){q=q
if(q==null)q=s[4]
o=e.a5X(B.q)
m.push(new A.bl(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[5]
if(q!=null){o=e.aPl(B.t2)
m.push(new A.bl(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[6]
if(q!=null||s[7]!=null){q=q
if(q==null)q=s[7]
o=e.JZ(B.bx)
m.push(new A.bl(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[8]
if(q!=null){o=e.bZb(F.ev,B.bs,"monospace",(v==null?16:v)-2,B.q)
m.push(new A.bl(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[9]
if(q!=null){q=q
q.toString
p=A.By(A.p8(),n,-1,-1,n)
p.ae=new C.cja(this,q)
w.push(p)
o=e.Tv(W.qu,B.kW)
m.push(new A.bl(q,n,p,B.iU,n,n,n,n,n,n,o))}}}}}}u=B.b.az(u,r+s[0].length)}return m},
axL(d){var w=B.b.q(d),v=x.e
w=A.G(new A.aa(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cj8(),v),v.i("at.E"))
return w},
A(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="|"
b1.a.toString
w=D.e5X.ck(B.f)
v=w.r
if(v==null)v=16
u=A.cw(b4,B.bt)
u=u==null?b2:u.gbY()
t=(u==null?B.aR:u).aU(0,1)
s=B.l.U(24*t,24,40)
u=b1.a.c
r=A.fX(A.a6(u,"\r\n","\n"),A.S("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.cjb(),b2).split("\n")
u=x.p
q=A.a([],u)
for(p=v+1,o=v+3,n=v-2,m=x.s,l=x.E,k=0;j=r.length,k<j;){i=r[k]
h=B.b.q(i)
if(h.length===0){++k
continue}g=!1
if(B.b.O(h,b3))if(B.b.cK(h,b3)){g=i.length
if(1>g)A.aF(A.fy(1,0,g,b2,b2))
g=A.ds(i,b3,1)}f=!1
if(g){g=k+1
if(g<j){g=r[g]
f=A.S("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
g=B.b.q(g)
g=f.b.test(g)}else g=f}else g=f
if(g){e=b1.axL(i)
k+=2
d=A.a([],l)
for(;;){g=!1
if(k<j){f=r[k]
a0=B.b.q(f)
if(B.b.O(a0,b3))if(B.b.cK(a0,b3)){g=f.length
if(1>g)A.aF(A.fy(1,0,g,b2,b2))
g=A.ds(f,b3,1)}}if(!g)break
d.push(b1.axL(r[k]));++k}a1=new A.as(B.a0,1,B.D,-1)
j=new A.ap(12,12)
g=new A.ap(12,12)
q.push(A.r(b2,new A.tU(new A.ay(g,g,g,g),B.a1,new A.pw(new C.cjc(b1,e,t,w,v,d),b2),b2),B.h,b2,b2,new A.u(b2,b2,new A.bq(a1,a1,a1,a1),new A.ay(j,j,j,j),b2,b2,B.k),b2,b2,b2,A6.jL,b2,b2,b2,b2))
continue}if(B.b.O(h,"```")){a2=A.a([],m);++k
for(;;){if(!(k<j&&!B.b.O(B.b.q(r[k]),"```")))break
a2.push(r[k]);++k}++k
a1=new A.as(B.a0,1,B.D,-1)
j=new A.ap(12,12)
q.push(A.r(b2,L.jn(B.c.a3(a2,"\n"),b2,b2,w.bZ5(B.bs,"monospace",n,B.q),b2),B.h,b2,b2,new A.u(F.ev,b2,new A.bq(a1,a1,a1,a1),new A.ay(j,j,j,j),b2,b2,B.k),b2,b2,b2,A6.jL,B.bc,b2,b2,1/0))
continue}a3=A.S("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).br(h)
if(a3!=null){j=a3.b
a4=j[1].length
j=j[2]
j.toString
g=A.S("^[0-9]+[.)]\\s*",!0,!1,!1,!1)
a5=A.a6(j,g,"")
a6=a5.toLowerCase()
A:{j=!1
j=A.ds(a6,"resposta direta",0)
if(j){j=AN.uU
break A}j=!1
if(!A.ds(a6,"fundamento",0))j=A.ds(a6,"base legal",0)
else j=!0
if(j){j=B.aK
break A}j=!1
j=A.ds(a6,"tabela",0)
if(j){j=B.Om
break A}j=!1
j=A.ds(a6,"exemplo",0)
if(j){j=B.ky
break A}j=!1
j=A.ds(a6,"pegadinha",0)
if(j){j=Ac.nz
break A}j=!1
j=A.ds(a6,"resumo",0)
if(j){j=B.cW
break A}j=B.ft
break A}j=A.al(j,B.o,b2,b2,b2,19)
g=w.amE(a4===1?o:p,B.q)
f=b1.HQ(a5,g)
q.push(new A.B(AO.y_,new A.aU(B.F,B.d,B.e,B.j,b2,B.i,b2,0,A.a([j,B.O,new A.aO(1,B.P,C.ac5(new A.bl(b2,f,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),b2)],u),b2),b2));++k
continue}a7=A.S("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).br(h)
a8=A.S("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).br(h)
j=a7==null
if(!j||a8!=null){a9=!j?"\u2022":A.n(a8.b[1])+"."
b0=j?b2:a7.b[1]
if(b0==null){j=a8.b[2]
j.toString
b0=j}j=A.d(a9,b2,b2,b2,b2,b2,w.aPF(B.o,v,B.q),b2,b2,b2)
g=b1.HQ(b0,w)
q.push(new A.B(D.b64,new A.aU(B.F,B.d,B.e,B.n,b2,B.i,b2,0,A.a([new A.ac(s,b2,j,b2),new A.aO(1,B.P,C.ac5(new A.bl(b2,g,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2)],u),b2),b2));++k
continue}if(B.b.O(h,"> ")){j=B.b.az(h,2)
g=w.JZ(B.bx)
j=b1.HQ(j,g)
q.push(A.r(b2,C.ac5(new A.bl(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),B.h,b2,b2,D.aJS,b2,b2,b2,Ap.kr,B.oR,b2,b2,b2));++k
continue}if(h==="---"||h==="***"){q.push(D.b10);++k
continue}j=b1.HQ(h,w)
q.push(new A.B(AP.Ml,C.ac5(new A.bl(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2));++k}return new Y.jv(A.x(q,B.n,b2,B.d,B.e,0,B.i),b2)}}
C.aBG.prototype={}
C.BD.prototype={
K(){var w=$.aD(),v=A.i9(0,!0,null,null),u=Date.now()
return new C.am4(new A.ci(B.aS,w),v,""+1000*u+"-"+B.eV.ke(1073741824),A.a([],x.T),A.a([],x.A))}}
C.am4.prototype={
gaeZ(){var w,v,u=this.ay
if(u===$){this.a.toString
w=$.b_Q()
v=new A_.W1(w)
u=this.ay=v}return u},
a2(){var w,v=this
v.a7()
w=A.G(D.cnt,x.N)
B.c.b0k(w)
w=A.c3(w,0,A.cx(4,"count",x.S),A.a0(w).c).bo(0)
v.x!==$&&A.c_()
v.x=w
v.d.sd0(0,v.a.c)
v.ZM()
v.a_e()},
b2(d){var w,v
this.be(d)
w=this.a.c
if(w!==d.c&&w.length!==0){v=this.d
v.sd0(0,w)
v.suF(A.te(B.as,v.a.a.length))}},
p(){var w,v=this
v.gaeZ().hP()
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.a5()},
a_e(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$a_e=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.ME(),$async$a_e)
case 6:r=e
if(s.c!=null)s.l(new C.cTN(s,r))
u=1
w=5
break
case 3:u=2
p=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a_e,v)},
ZM(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$ZM=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bm(),$async$ZM)
case 7:q=e
p=A.bh(J.w(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.S.bx(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.aj(o);k.t();){m=k.gC(k)
l=C.en7(m)
if(l!=null)J.bf(n,l)}J.tJ(n,new C.cTL())
if(r.c!=null)r.l(new C.cTM(r,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZM,v)},
Iw(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Iw=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:l=r.r
if(l.length===0){w=1
break}p=B.c.gN(l).c
o=r.f
n=p.length>60?B.b.Z(p,0,60):p
l=A.G(l,x._)
l=A.a([new C.rA(o,n,l,Date.now())],x.A)
o=r.w
B.c.v(l,new A.R(o,new C.cUk(r),A.a0(o).i("R<1>")))
r.w=A.c3(l,0,A.cx(100,"count",x.S),x.I).bo(0)
t=4
w=7
return A.b(A.bm(),$async$Iw)
case 7:q=e
l=r.w
o=A.a0(l).i("aa<1,V<c,@>>")
l=A.G(new A.aa(l,new C.cUl(),o),o.i("at.E"))
w=8
return A.b(q.aQ("String","chat_juridico_hist_v2",B.S.bi(l,null)),$async$Iw)
case 8:t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Iw,v)},
a_x(){$.aJ.p1$.push(new C.cTP(this))},
xP(d){var w=null,v=this.c.a_(x.q).f
v.UK()
v.aJ(A.cI(w,w,w,B.x,B.wf,B.v,w,A.d(d,w,w,w,w,w,B.bz,w,w,w),w,B.a9,w,w,w,D.b3C,w,w,w,new A.bg(A.p(12),B.bq),w,w))},
akD(){var w=this.a.e
if(w!=null)w.$0()},
ahS(){this.l(new C.cUf(this))},
b8L(d){this.l(new C.cTi(this,d))
this.a_x()},
Pk(d){return this.boI(d)},
boI(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Pk=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.cTV(s,d))
if(d.a===s.f)s.ahS()
u=3
w=6
return A.b(A.bm(),$async$Pk)
case 6:r=f
o=s.w
n=A.a0(o).i("aa<1,V<c,@>>")
o=A.G(new A.aa(o,new C.cTW(),n),n.i("at.E"))
w=7
return A.b(r.aQ("String","chat_juridico_hist_v2",B.S.bi(o,null)),$async$Pk)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.a1(l)
p=A.ak(l)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Pk,v)},
Qx(d){return this.bB5(d)},
aF4(){return this.Qx(null)},
bB5(a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Qx=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:e=a1==null
d=B.b.q(e?q.d.a.a:a1)
if(J.aq(d)===0&&q.at==null||q.Q){w=1
break}k=q.as
j=k!=null
if(j&&!k.a){q.xP(y.f)
w=1
break}if(j&&k.b===!1){q.akD()
w=1
break}i=e?q.at:null
q.l(new C.cU_(q,d,i))
q.a_x()
q.Iw()
t=4
h={}
e=q.r
k=A.a0(e).i("R<1>")
e=A.G(new A.R(e,new C.cU0(),k),k.i("J.E"))
e.$flags=1
p=e
e=Date.now()
o=""+1000*e+"-"+B.eV.ke(1073741824)
n=new C.cU4(q,o)
h.a=null
q.a.toString
w=7
return A.b(C.aqx(p,n),$async$Qx)
case 7:g=a3
h.a=g
if(q.c==null){r=[1]
w=5
break}q.l(new C.cU1(h,q,o))
r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
m=A.a1(a0)
if(q.c==null){r=[1]
w=5
break}l=m instanceof C.Dd?m.a:y.g
q.l(new C.cU2(q,l,d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.cU3(q))
q.Iw()
q.a_x()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qx,v)},
bbW(){var w=this,v=null,u=w.as,t=u!=null
if(t&&u.b===!1){w.akD()
return}if(t&&!u.a){w.xP(y.f)
return}u=w.c
u.toString
A.dl(B.x,v,new C.cTs(w),v,u,!0,!0,!1,R.px,v,v,!1,!1,x.H)},
Hl(d){return this.boe(d)},
boe(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Hl=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
r.a.toString
w=d==="camera"?7:9
break
case 7:w=10
return A.b(r.HC(),$async$Hl)
case 10:w=8
break
case 9:w=11
return A.b(r.S0(d),$async$Hl)
case 11:case 8:q=f
p=m.a=q
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.xP("N\xe3o consegui abrir o arquivo agora.")
w=1
break
w=6
break
case 3:w=2
break
case 6:if(p==null||r.c==null){w=1
break}if(p.b.length>11184810){r.xP("Arquivo maior que 8MB")
w=1
break}r.l(new C.cTQ(m,r))
r.a.toString
w=12
return A.b(C.dDz(m.a),$async$Hl)
case 12:n=f
if(r.c!=null&&r.at===m.a)r.l(new C.cTR(r,n))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Hl,v)},
S0(d){return this.bMx(d)},
bMx(d){var w=0,v=A.l(x.D),u,t=this,s,r,q,p
var $async$S0=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.ND:B.b8T
w=3
return A.b(A2.bdM(r?B.adW:null,q),$async$S0)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.mF(),$async$S0)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.xP("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.MR(C.ecN(r),B.lU.gjL().bF(s),r)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$S0,v)},
HC(){return this.bqB()},
bqB(){var w=0,v=A.l(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$HC=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
k=m
w=7
return A.b(N.dEd(),$async$HC)
case 7:q=k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
q=m.a=D.ctW
w=6
break
case 3:w=2
break
case 6:w=J.bF(q)?8:9
break
case 8:w=10
return A.b(A2.bdM(null,B.a1g),$async$HC)
case 10:o=e
if(o==null){u=null
w=1
break}w=11
return A.b(o.mF(),$async$HC)
case 11:n=e
if(n.length>8388608){if(r.c!=null)r.xP("Arquivo maior que 8MB")
u=null
w=1
break}m=o.a
u=new C.MR(C.ecN(m),B.lU.gjL().bF(n),m)
w=1
break
case 9:q=r.c
if(q==null){u=null
w=1
break}m=A.bk(new C.cTY(m),null,x.l)
u=A.ad(q,!1).ai(m)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HC,v)},
a1X(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a1X=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch)r.CW=B.b.q(r.d.a.a)
q=new C.cU8(r)
t=4
w=7
return A.b(r.gaeZ().vM(new C.cUa(r),new C.cUb(q),new C.cUc(q)),$async$a1X)
case 7:if(r.c!=null)r.l(new C.cUd(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a1(m)
if(n instanceof A_.RK){p=n
if(r.c==null){w=1
break}r.l(new C.cUe(r))
p.toString
r.xP("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a1X,v)},
aGi(d){var w,v,u=null,t=x.p,s=A.a([D.b8l],t)
if(d!=null)s.push(A.b5(u,u,u,u,AD.OK,u,u,d,u,u,A.hM(u,F.ev,u,u,u,u,u,u,u,u,u,u,u,u,B.wb,u,u,u,u,u),"Fechar",u))
s=A.r(u,A.M(s,B.j,u,B.d,B.e,0,u,u),B.h,u,u,AB.Bu,u,u,u,u,B.ek,u,u,u)
w=M.d_(D.btW,D.fbX,O.axe,new C.cUi(this,d),A.bP(B.o,u,u,u,u,u,u,AF.jV,u,u,new A.bg(A.p(12),B.A),u,u,u))
v=this.w.length
return A.r(u,A.ch(!0,A.x(A.a([s,new A.B(D.b3P,w,u),D.aAB,A.Z(v===0?D.dfz:A.ju(!0,u,u,new C.cUj(this,d),v,u,u,u,B.fM,u,u,B.B),1)],t),B.j,u,B.d,B.e,0,B.i),B.W,!0),B.h,u,u,AA.Ww,u,1/0,D.fao,u,u,u,u,300)},
bFv(){return this.aGi(null)},
b9l(){var w=this.c
w.toString
AH.GP(B.C.j(0.5),!0,"Fechar conversas",w,new C.cTn(this),new C.cTo(),B.cM,x.H)},
blA(d){var w=new A.aL(A.iu(d,0),0,!1),v=new C.cTO()
return A.n(v.$1(A.d9(w)))+"/"+A.n(v.$1(A.cA(w)))+"/"+A.cH(w)},
A(d){var w,v,u=this,t=null,s=A.ab(d,B.T,x.w).w,r=x.p,q=A.a([u.bg6(d)],r),p=u.as
if(p!=null&&!p.a)q.push(u.bp0(Ae.a1O,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.as
if(p!=null&&p.b===!1)q.push(u.aAX(AK.v5,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbQA()))
p=u.r.length
if(p===0&&!u.Q)p=u.bom()
else{w=u.Q?1:0
w=A.ju(!0,t,u.e,new C.cUm(u),p+w,t,t,B.Ho,B.ac,t,t,B.B)
p=w}q.push(A.Z(p,1))
q.push(u.bgD(d))
v=A.x(q,B.j,t,B.d,B.e,0,B.i)
return A.by(t,B.L,s.a.a>=1024?A.M(A.a([u.bFv(),A.Z(v,1)],r),B.j,t,B.d,B.e,0,t,t):v,t,t,D.fbr)},
bg6(d){var w,v,u,t,s,r=this,q=null,p=x.w,o=A.ab(d,B.bv,p).w.r.b
p=A.ab(d,B.T,p).w
w=B.L.j(0.95)
v=B.a0.j(0.7)
u=B.o.j(0.15)
t=A.p(999)
s=x.p
t=A.a([new A.dL(new C.cTy(r,d),"Voltar",D.f42),B.O,A.Z(A.aR(A.r(q,D.dIC,B.h,q,q,new A.u(u,q,A.ah(B.o,1),t,q,q,B.k),q,q,D.fcD,q,Af.a_J,q,q,q),q,q,q),1)],s)
if(p.a.a<1024)B.c.v(t,A.a([B.O,r.awH("Conversas do Chat Jur\xeddico",B.yq,r.gb9k()),B.O,r.awH("Nova conversa",D.bpk,r.gbCG())],s))
return A.r(q,A.M(t,B.j,q,B.d,B.e,0,q,q),B.h,q,new A.az(0,1/0,64+o,1/0),new A.u(w,q,new A.bq(B.A,B.A,new A.as(v,1,B.D,-1),B.A),q,q,q,B.k),q,q,q,q,new A.O(16,o+9.6,16,8),q,q,q)},
awH(d,e,f){var w=null,v=B.aW.j(0.8)
return A.o3(A.aX(!1,B.G,!0,w,A.aA(!1,w,!0,new A.ac(44,44,A.al(e,B.f,w,w,w,20),w),B.b1,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,v,0,w,w,B.b1,w,w,B.R),d)},
aAX(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.al(d,B.o,w,w,w,18),B.O,A.Z(A.d(e,w,w,w,w,w,B.Ay,w,w,w),1)],x.p)
if(f!=null)u.push(A.dq(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.r(w,A.M(u,B.j,w,B.d,B.e,0,w,w),B.h,v,w,w,w,w,w,w,Ax.jM,w,w,1/0)},
bp0(d,e){return this.aAX(d,e,null,null)},
bom(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.af(q,q,B.a2,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.I,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.f()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.I)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ap(999,999)
n.push(Q.H4(q,F.ev.j(0.5),new A.z("chat-sugestao-"+t,v),s,B.Ay,new C.cTT(this,t),B.oR,new A.bg(new A.ay(r,r,r,r),B.A),new A.as(B.a0.j(0.7),1,B.D,-1)))}return A.dJ(A.x(A.a([D.fgV,B.aa,B.M,D.emZ,B.M,new A.b4(new A.az(0,340,0,1/0),p,q),B.jz,A.cs(B.o5,n,B.aM,q,8,8)],o),B.j,q,B.d,B.e,0,B.i),q,B.H,q,AM.hp,q,q,!1,B.B)},
bec(d){var w,v,u,t,s,r,q,p,o=this,n=null
if(d.b==="user"){w=o.c
w.toString
w=A.ab(w,B.T,x.w).w
v=B.o.j(0.15)
u=A.ah(B.o.j(0.4),1)
t=x.p
s=A.a([],t)
r=d.w
q=r==null
if(q){p=d.r
p=p==null?n:p.c}else p=r
if(p!=null){t=A.a([A.M(A.a([D.brQ,B.bA,new A.bU(1,B.am,A.d(q?d.r.c:r,n,1,B.y,n,n,B.by,n,n,n),n)],t),B.j,n,B.d,B.E,0,n,n)],t)
if(d.c.length!==0)t.push(B.ah)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(new Y.jv(L.jn(t,n,n,D.e_c,n),n))
return new A.bW(B.aB,n,n,A.r(n,A.x(s,B.n,n,B.d,B.e,0,B.i),B.h,n,new A.az(0,w.a.a*0.85,0,1/0),new A.u(v,n,u,D.aGD,n,n,B.k),n,n,n,AQ.a_t,B.ek,n,n,n),n)}w=A.ah(B.a0,1)
v=A.p(16)
u=x.p
t=A.a([new C.a93(d.c,n)],u)
s=d.f==null
if(s){r=d.a
q=A.hu(n,n,n,n,n,n,n,n,n,B.f,n,D.atk,n,n,new A.bg(A.p(999),B.A),B.bq,n,n,B.bi,n)
q=A.a([B.z,A7.lg,B.M,A.M(A.a([A.Z(A.fi(D.br7,new A.z("chat-fontes-"+r,x.O),A.d("Fontes usadas ("+o.aBw(d).length+")",n,1,B.y,n,n,n,n,n,n),new C.cTu(o,d),q),1),B.ae,A.Z(new C.a5c(new C.cTv(o,d),n),1)],u),B.j,n,B.d,B.e,0,n,n)],u)
if(o.y&&r===B.c.gal(o.r).a)q.push(new A.bW(B.a8,n,n,A.mH(D.bqe,n,A8.axa,new C.cTw(o),n),n))
B.c.v(t,q)}if(!s){s=o.Q?n:new C.cTx(o,d)
B.c.v(t,A.a([B.z,A7.lg,B.X,A.cp(B.cP,n,s,A.bP(B.cV,n,n,n,n,n,n,n,n,n,new A.bg(A.p(999),B.A),n,n,n))],u))}return A.r(n,A.x(t,B.n,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.x,n,w,v,n,n,B.k),n,n,n,D.a_g,B.ek,n,n,1/0)},
aBw(d){var w,v,u,t,s,r=A.G(d.e,x.u),q=new A.aa(r,new C.cTX(),A.a0(r).i("aa<1,c>")).dc(0)
for(w=A.S("art\\.\\s*[0-9]+[\xbao\xb0]?(?:-[A-Z])?(?:\\s*,?\\s*\xa7\\s*[0-9]+[\xbao\xb0]?)?\\s+d[aoe]\\s+[^,.;\\n)]+",!1,!1,!1,!1).i_(0,d.c),w=new A.o4(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s=B.b.q(t)
if(q.E(0,s.toLowerCase()))r.push(new C.xE(s,null))}return r},
bip(d){var w,v,u=null,t={},s=this.r,r=B.c.kJ(s,new C.cTp(d))
t.a=""
for(w=r-1;w>=0;--w){v=s[w]
if(v.b==="user"){t.a=v.c
break}}s=this.c
s.toString
A.dl(B.x,u,new C.cTq(t,this,d),u,s,!0,!0,!0,R.px,u,u,!1,!1,x.H)},
b9c(d){var w=null,v=this.aBw(d),u=this.c
u.toString
A.dl(B.x,w,new C.cTl(d,v),w,u,!0,!0,!0,R.px,w,w,!1,!1,x.H)},
bgD(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ab(d,B.bv,x.w).w,k=x.p,j=A.a([],k)
if(n.at!=null&&n.ax!=null){w=A.ah(B.f.j(0.1),1)
v=A.p(16)
u=n.ax
t=A.bz(m,m,m,m,m,m,m,m,m,A3.wt,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.M(A.a([A.Z(A.eF(A.bz(A.a([t,A.bz(m,m,m,m,m,m,m,m,m,A.af(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.b5(m,m,m,m,A8.a3e,m,m,new C.cTE(n),m,m,m,"Remover anexo",B.dH)],k),B.n,m,B.d,B.e,0,m,m)],k)
t=n.ax
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.ax.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.e6I,m,m,m)
t.push(Q.H4(m,B.o.j(0.15),m,o,m,new C.cTF(n,p),m,m,new A.as(B.o.j(0.35),1,B.D,-1)))}t.push(Q.H4(m,B.f.j(0.05),m,D.ekf,m,new C.cTG(n),m,m,new A.as(B.f.j(0.15),1,B.D,-1)))
B.c.v(u,A.a([B.M,A.cs(B.az,t,B.aM,m,6,6)],k))}w=A.r(m,A.x(u,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.x,m,w,v,m,m,B.k),m,m,m,B.bo,B.bc,m,m,1/0)
v=A.ah(B.a0,1)
u=A.p(12)
B.c.v(j,A.a([w,new A.bW(B.a8,m,m,A.r(m,A.M(A.a([D.bqp,B.aL,new A.b4(D.aHE,A.d(n.at.c,m,1,B.y,m,m,Aj.nW,m,m,m),m),B.bA,A.aA(!1,m,!0,D.bwC,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cTH(n),m,m,m,m,m,m,m)],k),B.j,m,B.d,B.E,0,m,m),B.h,m,m,new A.u(F.ev,m,v,u,m,m,B.k),m,m,m,B.bP,B.fb,m,m,m),m)],k))}if(n.ch)j.push(D.df2)
w=F.ev.j(0.85)
v=A.ah(B.a0,1)
u=A.p(28)
t=A.b5(m,m,m,m,D.bqw,m,m,n.gbbV(),m,m,m,"Anexar arquivo",m)
s=n.d
k=A.a([t,A.Z(A.cT(m,B.t,!1,m,!0,B.v,m,A.cW(),s,m,m,m,m,m,2,A.eb(m,B.lS,m,B.oT,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bM,n.ch?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.H,!0,m,m,!0,m,!1,m,B.aH,m,m,m,D.f94,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.cTI(n),m,new C.cTJ(n),m,!1,m,m,!1,m,!0,m,B.ak,m,m,m,m,m,m,m,m,m,m,m,D.e24,!0,B.ag,m,B.aQ,m,B.I8,m,m),1),B.bA],k)
t=n.ch
if(!t&&B.b.q(s.a.a).length===0&&n.at==null&&!n.Q)k.push(K.vO(m,D.a32,D.ayM,n.gaFq(),A.hM(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,S.wc,m,m,m,m,m),"Gravar \xe1udio para transcrever em texto"))
else if(t)k.push(K.vO(m,D.a32,D.ayM,n.gaFq(),A.hM(m,B.cu,m,m,m,m,m,m,m,m,m,m,m,m,S.wc,m,m,m,m,m),"Parar grava\xe7\xe3o"))
else{t=n.Q?m:new C.cTK(n)
k.push(K.vO(m,A9.a3i,D.fd7,t,A.hM(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,S.wc,m,m,m,m,m),"Enviar mensagem"))}j.push(A.r(m,A.M(k,B.d3,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(w,m,v,u,m,m,B.k),m,m,m,m,B.dN,m,m,m))
return A.r(m,A.x(j,B.j,m,B.d,B.E,0,B.i),B.h,m,m,AY.Ke,m,m,m,m,new A.O(12,8,12,12+l.r.d),m,m,m)}}
C.Tt.prototype={
K(){return new C.am2()}}
C.am2.prototype={
a2(){this.a7()
this.Op()},
Op(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Op=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=N.dZx(J.ark(r.a.c,new C.cS_(),new C.cS0(r)),B.dGm,!1)
t=4
q=o
w=7
return A.b(q.Ce(q.a.CW),$async$Op)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.p(),$async$Op)
case 10:w=1
break
case 9:r.l(new C.cS1(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.cS2(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Op,v)},
p(){var w=this.d
if(w!=null)w.p()
this.a5()},
Si(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Si=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.cS3(r))
t=4
w=7
return A.b(k.um(),$async$Si)
case 7:q=e
w=8
return A.b(q.mF(),$async$Si)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.aq(p)>8388608){o.a_(x.q).f.aJ(D.dQn)
r.l(new C.cS4(r))
w=1
break}n=B.lU.gjL().bF(p)
m=q.b.length===0?"foto.jpg":q.b
A.ad(o,!1).aH(new C.MR("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.cS5(r))
r.c.a_(x.q).f.aJ(D.dPI)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Si,v)},
A(d){var w,v,u,t=this,s=null,r=t.d,q=T.dZ(d)?64:s
q=A.eY(s,B.C,s,s,s,s,s,T.dZ(d)?A.fc(s,new C.cS6(d)):s,q,s,D.eio,s)
w=t.f
if(w!=null)w=A.aR(new A.B(B.cb,A.d(w,s,s,s,s,s,B.bz,B.I,s,s),s),s,s,s)
else if(r==null||!r.a.a)w=Ay.fE
else{w=A.cZ(0,new N.a5u(r,s),s,0,0,0)
v=t.e
u=v?s:t.gbPN()
v=v?D.dOQ:D.btT
u=new A.aN(B.V,s,B.Z,B.v,A.a([w,A.bd(32,A.aR(K.vO(s,v,D.f9T,u,A.hM(s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,D.dNT,s,s,s,s,s),"Tirar foto"),s,s,s),s,s,0,0,s,s)],x.p),s)
w=u}return A.by(q,B.C,w,s,s,s)}}
C.afb.prototype={
K(){return new C.afc(null,null)}}
C.afc.prototype={
gGS(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,B.nm,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
axT(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gGS()
w.aX(0)
v=w.x
v===$&&A.f()
if(v===0)w.sB(0,0.18)}else{w=u.gGS()
v=w.r
if(!(v!=null&&v.a!=null))w.ho(0)}},
axS(){return this.axT(null)},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
v.f=A.m9(w).a
w=v.c
w.toString
v.r=A.ab(w,B.aw,x.w).w.ax
v.axS()},
p(){this.gGS().p()
this.b5e()},
Or(d,e){var w,v=this.gGS().x
v===$&&A.f()
w=v*60
if(w<d)return 0
return B.l.a4(w-d,e)/e},
A(d){var w=A.ab(d,B.T,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.Bt(this.gbiq(),new A.dI(new A.ac(v,v*0.94,A.dm(this.gGS(),new C.bX3(this,v),null,null),D.f8F),null))}}
C.ahQ.prototype={
K(){return new C.aM3(null,null)}}
C.aM3.prototype={
gBA(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,AI.ZV,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ab(w,B.aw,x.w).w.ax){w=u.gBA()
w.aX(0)
w.sB(0,0)}else{w=u.gBA()
v=w.r
if(!(v!=null&&v.a!=null))w.ho(0)}},
a2(){this.a7()
this.e=A.ll(Am.ZY,new C.cgb(this))},
p(){var w=this.e
if(w!=null)w.T(0)
this.gBA().p()
this.b5K()},
A(d){var w,v,u,t,s=this,r=null,q=D.cHB[s.f],p=B.o.j(0.1),o=A.ah(B.o.j(0.25),1),n=A.p(12),m=s.gBA(),l=x.p
n=A.a([A.M(A.a([A.r(r,A.dm(m,new C.cg7(s),AJ.OE,r),B.h,r,r,new A.u(p,r,o,n,r,r,B.k),r,28,r,r,r,r,r,28),B.ae,A.Z(A.x(A.a([A.d(q.a,r,1,B.y,r,r,Ad.fB,r,r,r),B.aD,A.d(q.b,r,1,B.y,r,r,Ak.pM,r,r,r)],l),B.n,r,B.d,B.e,0,B.i),1),A.dm(m,new C.cg8(s),r,r)],l),B.j,r,B.d,B.e,0,r,r),B.z],l)
for(p=[D.dCG,D.dAm,D.dC_],o=p.length,w=0;w<o;++w){v={}
u=p[w]
v.a=v.b=null
v.b=u.b
v.a=u.c
t=new A.ap(999,999)
B.c.v(n,A.a([new A.xG(u.a,r,B.a8,A.r(r,new A.CS(new C.cg9(v,s),r,m,r),B.a1,r,r,new A.u(B.o.j(0.1),r,r,new A.ay(t,t,t,t),r,r,B.k),r,8,r,r,r,r,r,r),r),B.M],l))}return new A.bW(B.a8,r,r,A.r(r,A.x(n,B.n,r,B.d,B.e,0,B.i),B.h,r,D.aHP,r,r,r,r,D.a_g,D.b62,r,r,r),r)}}
C.aG1.prototype={
aL(d,e){var w=new A.ae(0,0,0+e.a,0+e.b),v=new C.bUK()
d.dW(w,-2.35,1.57,!1,v.$1(0.4))
d.dW(w,0.79,1.57,!1,v.$1(0.4))
d.dW(w,2.36,1.57,!1,v.$1(0.15))
d.dW(w,-0.79,1.57,!1,v.$1(0.15))},
cJ(d){return!1}}
C.aJn.prototype={
aL(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.v(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a4(v,4)*0.7
u=Math.cos(B.l.a4(w+B.m.a4(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a4(v,3)
$.aH()
s=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.b0(new A.v((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.eq(b8,b6*1.02,b4*1.12)
b4=$.aH()
b6=A.b3()
u=this.c
t=x.W
b6.sfT(new A.ky(B.w,0.5,B.Q,b3,0,A.a([E.iC.j(0.2+0.08*u),B.o.j(0.24),E.Zl.j(0.15),B.J],t),D.co2,b3).fX(0,r))
b9.ib(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bV(b4.r,B.an,b3,b3,n)
l=p+o*2*3.141592653589793/5
for(k=0;k<=42;++k){j=k/42
i=b5*(0.98-0.72*j)
h=l+2.5*j
b4=b5+Math.cos(h)*i
g=b7+Math.sin(h)*i*0.8
if(k===0){b4=new A.cQ(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cW(g)
m.dl()}else{b4=new A.bj(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cW(g)
m.dl()}}b4=$.aH()
n=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
n.b=B.b8
n.c=1.1
n.d=B.bK
n.r=((o&1)===0?E.iC:B.o).j(s).gB(0)
b9.bu(m,n)}for(b4=b5*0.98,v=0;v<42;++v){f=2.7+B.m.a4(v,6)*0.48
e=B.l.a4(w+B.l.a4(v*0.29,3.4),f)/f
d=B.h2.ar(0,e)
h=v*2.399963+2.9*d
i=b4*Math.pow(1-d,0.86)
q=Math.cos(h)
n=Math.sin(h)
if(e<0.16)a0=0.95*e/0.16
else a0=e>0.84?0.9*(1-e)/0.16:0.9
g=B.m.a4(v,3)
a1=Math.max(0.45,(1.5+g*0.65)*(1-0.82*d))
a2=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
g=g===0?E.iA:E.iC
a2.r=g.j(B.l.U(a0,0,1)).gB(0)
b9.b0(new A.v(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.wk(new A.v(g,b7),new A.v(n,b7+a4*b5*0.78))
a1=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
a2=a4<0
a6=a2?B.b4:B.aT
a2=a2?B.aT:B.b4
a1.sfT(new A.aY(a6,a2,B.Q,A.a([E.iA.j(b6),B.o.j(0.1),B.J],t),b3,b3).fX(0,a5))
a1.y=B.qO
b9.ib(a5,a1)}b4=b9.c
J.bH(b4.save())
b4.translate(b5,b7)
b9.fH(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.eq(B.N,b6,b6)
for(b6=[D.dDN,D.dDQ,D.dEo,D.dEw],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
q.b=B.b8
q.c=b0
q.d=B.bK
q.r=E.iA.j(a0).gB(0)
b9.dW(a7,a8,a9,!1,q)}b4.restore()
for(b6=b5*0.035,t=b5+0,w=w/6*2*3.141592653589793,q=-b5,n=-b7,g=0.12566370614359174+p*0.035,p=3.392920065876977-p*0.025,b1=0;b1<7;++b1){b2=b1/6
b0=b5*(1.96-0.78*b2)
a5=A.eq(new A.v(t,b7+b6*b2),b0*0.3,b0)
a1=A.aI(B.o,E.iA,b2)
a1.toString
J.bH(b4.save())
b4.translate(b5,b7)
b4.rotate((-0.055+0.018*Math.sin(w))*180/3.141592653589793,0,0)
b4.translate(q,n)
a2=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
a2.b=B.b8
a2.c=7.5-4.6*b2
a2.d=B.bK
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.dW(a5,g,2.8902652413026098,!1,a2)
a2=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
a2.b=B.b8
a2.c=5.8-3.4*b2
a2.d=B.bK
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.dW(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.b3()
b4.b=B.b8
b4.c=1.3
b4.r=E.iA.j(0.58+0.24*u).gB(0)
b9.b0(b8,b5*0.335,b4)
b4=A.b3()
b4.b=B.b8
b4.c=4
b4.r=E.iC.j(s).gB(0)
b4.y=B.a0F
b9.b0(b8,b5*0.365,b4)},
cJ(d){return d.b!==this.b||d.c!==this.c}}
C.aoi.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.aoN.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.pv.prototype={
aE(){var w=this
return A.a5(["id",w.a,"tipo",w.b,"pergunta",w.c,"alternativas",w.d,"gabarito",w.e,"resposta",w.f,"explicacao",w.r,"tema",w.w],x.N,x.z)}}
C.a5c.prototype={
K(){return new C.aGT(null,null)}}
C.aGT.prototype={
gOs(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,B.uj,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ab(w,B.aw,x.w).w.ax){w=u.gOs()
w.aX(0)
w.sB(0,0)}else{w=u.gOs()
v=w.r
if(!(v!=null&&v.a!=null))w.ho(0)}},
p(){this.gOs().p()
this.b58()},
A(d){var w=null,v=A.ab(d,B.aw,x.w).w,u=A.p(999),t=A.a([M.d_(D.bwh,D.fdI,D.efl,this.a.c,A.bP(B.o,w,w,w,w,B.f,w,D.atk,w,w,new A.bg(A.p(999),B.A),w,w,B.bi))],x.p)
if(!v.ax)t.push(A.cZ(0,new A.e0(!0,A.dm(this.gOs(),new C.bWq(this),w,w),w),w,0,0,0))
return A.dD(u,new A.aN(B.V,w,B.Z,B.v,t,w),B.a1,w)}}
C.Oe.prototype={
K(){var w=x.S
return new C.ahm(D.abT,A.H(w,w),A.au(w),A.i9(0,!0,null,null),new A.c8(null,x.B))}}
C.ahm.prototype={
gSf(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.ci(new A.el(w,B.dB,B.cs),$.aD())}return v},
p(){var w=this.gSf()
w.a1$=$.aD()
w.Y$=0
this.ay.p()
this.a5()},
gaxU(){var w=this
return C.aYM(B.b.q(w.gSf().a.a))+"|"+w.e+"|"+w.f+"|"+w.r+"|"+w.w},
HE(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$HE=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:e=B.b.q(r.gSf().a.a)
if(J.aq(e)!==0)k=!r.e&&!r.f
else k=!0
if(k){r.l(new C.cd6(r))
w=1
break}r.l(new C.cd7(r))
t=4
j={}
q=null
k=x.N
i=x.z
p=A.H(k,i)
t=8
w=11
return A.b(A.bm(),$async$HE)
case 11:q=a4
o=A.bh(J.w(q.a,"chat_pratica_cache_v1"))
if(o!=null)p=A.bQ(x.f.a(B.S.bx(0,o,null)),k,i)
t=4
w=10
break
case 8:t=7
d=s.pop()
q=null
p=A.H(k,i)
w=10
break
case 7:w=4
break
case 10:n=J.w(p,r.gaxU())
j.a=null
w=x.j.b(n)&&J.cf(n)?12:14
break
case 12:m=A.a([],x.r)
for(k=J.aj(n);k.t();){l=k.gC(k)
if(C.e1_(l)!=null){i=C.e1_(l)
i.toString
J.bf(m,i)}}g=m
j.a=g
r.z=J.cf(g)
w=13
break
case 14:m=r.a
k=r.e
i=r.f
f=r.r
f=B.m.U(f,1,m.d?20:5)
a2=j
w=15
return A.b(C.eKr().$5$dificuldade$flashcards$quantidade$questoes$tema(r.w,i,f,k,e),$async$HE)
case 15:g=a2.a=a4
w=J.cf(g)&&q!=null?16:17
break
case 16:m=p
k=r.gaxU()
i=J.bB(g,new C.cd8(),x.P)
i=A.G(i,i.$ti.i("at.E"))
J.bo(m,k,i)
t=19
w=22
return A.b(q.aQ("String","chat_pratica_cache_v1",B.S.bi(p,null)),$async$HE)
case 22:t=4
w=21
break
case 19:t=18
a0=s.pop()
w=21
break
case 18:w=4
break
case 21:case 17:case 13:if(r.c==null){w=1
break}r.l(new C.cd9(j,r))
if(J.cf(j.a))$.aJ.p1$.push(new C.cda(r))
t=2
w=6
break
case 4:t=3
a1=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdb(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HE,v)},
BB(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$BB=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:if(J.bF(r.as)||r.y){w=1
break}r.l(new C.cdg(r))
q=B.b.q(r.gSf().a.a)
p="Chat: "+A.n(q)
t=4
w=7
return A.b(A.bm(),$async$BB)
case 7:o=a7
g=J.bO(r.as,new C.cdh())
f=A.G(g,g.$ti.i("J.E"))
n=f
g=J.bO(r.as,new C.cdi())
e=A.G(g,g.$ti.i("J.E"))
m=e
w=J.aq(n)!==0?8:9
break
case 8:g=n
d=A.a0(g).i("aa<1,c>")
g=A.G(new A.aa(g,new C.cdj(),d),d.i("at.E"))
d=x.N
a0=x.K
l=A.a5(["origem","chat_juridico","tema",q,"questao_ids",g,"quantidade",J.aq(n)],d,a0)
a1=o.f4("questoes_cadernos_locais_v1")
k=a1==null?A.a([],x.s):a1
J.bf(k,B.S.bi(A.a5(["id","local-"+Date.now(),"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","filtros",l,"created_at",new A.aL(Date.now(),0,!1).cS().c4()],d,a0),null))
w=10
return A.b(o.aQ("StringList","questoes_cadernos_locais_v1",k),$async$BB)
case 10:t=12
g=$.b_().b
g===$&&A.f()
j=g
g=j.gaM().e.a
i=g==null?null:g.r
w=i!=null?15:16
break
case 15:w=17
return A.b(j.a0("questoes_cadernos").eu(0,A.a5(["user_id",i.a,"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","icone","notebook","filtros",l,"total_estimado",J.aq(n)],d,a0)),$async$BB)
case 17:case 16:t=4
w=14
break
case 12:t=11
a4=s.pop()
w=14
break
case 11:w=4
break
case 14:case 9:w=J.aq(m)!==0?18:19
break
case 18:a3=o.f4("flashcards_decks_locais_v1")
h=a3==null?A.a([],x.s):a3
g=Date.now()
d=m
a0=A.a0(d).i("aa<1,c>")
d=A.G(new A.aa(d,new C.cdk(),a0),a0.i("at.E"))
J.bf(h,B.S.bi(A.a5(["id","local-"+g,"nome",p,"tema",q,"card_ids",d,"created_at",new A.aL(Date.now(),0,!1).cS().c4()],x.N,x.K),null))
w=20
return A.b(o.aQ("StringList","flashcards_decks_locais_v1",h),$async$BB)
case 20:case 19:if(r.c==null){w=1
break}r.l(new C.cdl(r))
t=2
w=6
break
case 4:t=3
a5=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$BB,v)},
Pg(d,e,f){var w=null,v=A.d(d,w,w,w,w,w,w,w,w,w)
return Ao.iG(B.x,w,v,w,A.af(w,w,e?B.f:B.a2,w,w,w,w,w,w,w,w,w,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),new C.cd5(f),e,B.o,w,w,B.bq)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=x.w,g=A.ab(d,B.T,h).w
h=A.ab(d,B.fo,h).w
w=x.p
v=A.M(A.a([D.buv,B.ae,D.b87,A.b5(i,i,i,i,U.ea,i,i,new C.cds(d),i,i,i,"Fechar",i)],w),B.j,i,B.d,B.e,0,i,i)
u=A.cT(i,B.t,!1,i,!0,B.v,i,A.cW(),j.gSf(),i,i,i,i,i,2,D.byX,B.H,!0,i,i,!0,i,!1,i,B.aH,i,i,i,D.f8L,i,i,i,i,i,1,i,i,!1,"\u2022",i,i,i,i,i,!1,i,i,!1,i,!0,i,B.ak,i,i,i,i,i,i,i,i,i,i,i,H.bS,!0,B.ag,i,B.aQ,i,i,i,i)
t=j.e&&j.f
t=j.Pg("Quest\xf5es e flashcards",t,new C.cdt(j))
s=j.e&&!j.f
s=j.Pg("S\xf3 quest\xf5es",s,new C.cdu(j))
r=!j.e&&j.f
r=A.cs(B.az,A.a([t,s,j.Pg("S\xf3 flashcards",r,new C.cdv(j))],w),B.aM,i,8,8)
s=A.a([],w)
for(q=0;q<3;++q){p=D.c2G[q]
s.push(j.Pg(""+p+" itens",j.r===p,new C.cdw(j,p)))}for(q=0;q<3;++q){o=D.c2M[q]
s.push(j.Pg(o,j.w===o,new C.cdx(j,o)))}t=A.cs(B.az,s,B.aM,i,8,8)
s=A.d(j.a.d?"Pr\xe1tica com quest\xf5es e flashcards reais do banco, at\xe9 20 itens.":"Plano gratuito pratica at\xe9 5 itens. Premium libera at\xe9 20.",i,i,i,i,i,D.e4d,i,i,i)
n=j.x?i:j.gbqS()
m=A.bP(B.o,i,i,i,i,B.f,i,A9.atw,i,i,i,i,i,B.bi)
l=j.x
k=l?AU.zV:D.bvr
u=A.a([u,B.a6,r,B.a6,t,B.X,s,B.a6,M.d_(k,D.fdx,A.d(l?"Montando pr\xe1tica":"Gerar pr\xe1tica",i,i,i,i,i,i,i,i,i),n,m)],w)
t=j.Q
if(t!=null)B.c.v(u,A.a([B.z,A.d(t,i,i,i,i,i,As.awS,i,i,i)],w))
if(J.cf(j.as)){t=J.aq(j.as)
s=j.z?", do cache deste aparelho":""
s=A.Z(A.d(""+t+" itens"+s,i,i,i,i,i,I.AH,i,i,i),1)
t=A.a([B.K,A.M(A.a([s,A.mH(D.bu1,D.fcL,AV.IO,j.y?i:j.gbir(),i)],w),B.j,j.ch,B.d,B.e,0,i,i)],w)
for(s=A.qx(j.as,0,x.c),r=J.aj(s.a),s=s.b,n=new A.n7(r,s);n.t();){m=n.c
m=m>=0?new A.Y(s+m,r.gC(r)):A.aF(A.eu())
t.push(j.bz6(0,m.a,m.b))}B.c.v(u,t)}return A.ch(!0,new A.b4(new A.az(0,1/0,0,g.a.b*0.88),new A.B(new A.O(0,0,0,h.f.d),A.x(A.a([new A.B(D.b5_,v,i),new A.bU(1,B.am,A.bn(!0,1200,u,j.ay,i,Ag.MN,i,i,B.B,!0),i)],w),B.j,i,B.d,B.E,0,B.i),i),i),B.W,!0)},
bz6(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at.h(0,a0),j=m.ax.k(0,a0),i=A.ah(B.a0,1),h=A.p(14),g=a1.b==="questao",f=""+(a0+1),e=x.p
f=A.a([A.d(g?"Quest\xe3o "+f:"Flashcard "+f,l,l,l,l,l,B.pL,l,l,l),B.M,A.d(a1.c,l,l,l,l,l,D.avU,l,l,l)],e)
if(g){g=A.a([B.X],e)
for(w=A.qx(a1.d,0,x.N),v=J.aj(w.a),w=w.b,u=new A.n7(v,w),t=a1.e,s=k==null;u.t();){r={}
q=u.c
q=q>=0?new A.Y(w+q,v.gC(v)):A.aF(A.eu())
r.a=null
p=r.a=q.a
o=s?new C.cde(r,m,a0):l
if(s)n=B.a0
else if(p===t)n=D.aVs
else n=p===k?B.o:B.a0
n=A.hu(B.a8,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,new A.as(n,1,B.D,-1),l,l,B.bi,l)
g.push(new A.B(B.bP,A.fr(A.d(A.f4(65+r.a)+". "+q.b,l,l,l,l,l,l,l,l,l),l,o,n),l))}if(!s){w=A.a([A.d(k===t?"Voc\xea acertou.":"Gabarito: alternativa "+A.f4(65+t)+".",l,l,l,l,l,H.bS,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ah,A.d(v,l,l,l,l,l,D.Uk,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}else{g=A.a([B.X],e)
if(!j)g.push(A.fr(D.eb8,l,new C.cdf(m,a0),A.hu(l,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,B.bq,l,l,B.bi,l)))
else{w=A.a([A.d(a1.f,l,l,l,l,l,D.avU,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ah,A.d(v,l,l,l,l,l,D.Uk,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}return A.r(l,A.x(f,B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.L,l,i,h,l,l,B.k),l,l,l,AW.qG,B.bd,l,l,l)}}
C.aoc.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.avK.prototype={
a8D(d,e){return this.a},
a8y(d,e){return this.a},
n(d){return"FixedColumnWidth("+A.nu(this.a)+")"}}
var z=a.updateTypes(["~()","a9<~>()","C(uo)","C(rA)","V<c,@>(rA)","C(pv)","c(pv)","V<c,@>(xE)","V<c,@>(uo)","J6()","o(rA,rA)","Tt(D)","c(xE)","Oe(D)","~([C?])","V<c,@>(pv)","c(c)","a9<L<pv>>({dificuldade!c,flashcards!C,quantidade!o,questoes!C,tema!c})"])
C.dM0.prototype={
$1(d){var w,v=d.dr(0),u=D.cZh.h(0,v.toLowerCase())
if(u==null)return v
if(v===v.toUpperCase())return u.toUpperCase()
w=v[0]
if(w===w.toUpperCase())return u[0].toUpperCase()+B.b.az(u,1)
return u},
$S:14}
C.dLM.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dLN.prototype={
$1(d){return d.length!==0},
$S:1}
C.boq.prototype={
$1(d){return d.aE()},
$S:z+7}
C.b85.prototype={
$1(d){return d.aE()},
$S:z+8}
C.dDA.prototype={
$0(){var w=this.a
return new C.J6(!1,B.b.O(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.Qb)},
$S:z+9}
C.dNG.prototype={
aXE(d,e){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$$2=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.b.a0(d).aD(0,"status, expires_at").a9("user_id",r.c.a).j3("status",e).jO("expires_at.is.null,expires_at.gt."+r.d).bB(1).aF(0,B.bf),$async$$2)
case 7:q=g
p=J.cf(q)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
r.a.a=!0
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$2,v)},
$2(d,e){return this.aXE(d,e)},
$S:585}
C.cj9.prototype={
$0(){return this.a.Oq(this.b)},
$S:0}
C.cja.prototype={
$0(){return this.a.Oq(this.b)},
$S:0}
C.cj8.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.cjb.prototype={
$1(d){return"|\n|"},
$S:14}
C.cjc.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.length
if(e===0)e=1
w=Math.max(a0.b/e,B.l.U(112*h.c,112,180))
v=A.H(x.S,x.o)
for(u=0;u<e;++u)v.m(0,u,new C.avK(w))
t=x.p
s=A.a([],t)
for(r=f.length,q=h.a,p=h.d,o=h.e-2,n=0;n<f.length;f.length===r||(0,A.I)(f),++n){u=f[n]
m=p.amE(o,B.q)
l=q.HQ(u,m)
s.push(new A.B(B.dN,C.ac5(new A.bl(g,l,g,B.a3,g,g,g,g,g,g,g),m),g))}s=A.a([new G.k3(D.aIG,s)],x.Z)
for(r=h.f,m=r.length,n=0;n<r.length;r.length===m||(0,A.I)(r),++n){k=r[n]
l=A.a([],t)
for(u=0;u<f.length;++u){j=u<k.length?k[u]:""
i=p.amE(o,B.q)
j=q.HQ(j,i)
l.push(new A.B(B.dN,C.ac5(new A.bl(g,j,g,B.a3,g,g,g,g,g,g,g),i),g))}s.push(new G.k3(g,l))}return A.dJ(new A.ac(w*e,g,G.ZI(D.dRf,s,v,Z.uI,Z.rZ),g),g,B.H,g,g,g,g,!1,B.F)},
$S:231}
C.bAS.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:211}
C.bAT.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.ab(d,B.aw,x.w).w.ax)return g
w=A.dn(B.qA,e,D.b_c)
v=x.L
return A.hP(new A.dI(new A.co(D.aIC,B.aG,new A.pS(e.gbt(e)===B.co&&f.gbt(f)===B.bO,g,u),u),u),new A.b1(w,new A.aZ(B.kP,B.N,v),v.i("b1<bu.T>")),u,!0)},
$C:"$4",
$R:4,
$S:182}
C.dCX.prototype={
$1(d){return C.e4e(this.b,null,this.a)},
$S:1417}
C.cTN.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cTL.prototype={
$2(d,e){return B.m.ab(e.d,d.d)},
$S:z+10}
C.cTM.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cUk.prototype={
$1(d){return d.a!==this.a.f},
$S:z+3}
C.cUl.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cTP.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gd3(v).Q
v.toString
w.eK(v,B.d9,B.h3)}},
$S:5}
C.cUf.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.eV.ke(1073741824)
B.c.a6(w.r)
w.d.cd(0,B.bL)
w.ax=w.at=null},
$S:0}
C.cTi.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a6(w)
B.c.v(w,v.c)},
$S:0}
C.cTV.prototype={
$0(){var w=this.a,v=w.w,u=A.a0(v).i("R<1>")
v=A.G(new A.R(v,new C.cTU(this.b),u),u.i("J.E"))
return w.w=v},
$S:0}
C.cTU.prototype={
$1(d){return d.a!==this.a.a},
$S:z+3}
C.cTW.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cU_.prototype={
$0(){var w=this.a,v=Date.now(),u=B.eV.ke(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.uo(""+1000*v+"-"+u,"user",this.b,t,D.FC,null,s,r))
w.d.cd(0,B.bL)
w.ax=w.at=null
w.Q=!0},
$S:0}
C.cU0.prototype={
$1(d){return d.f==null},
$S:z+2}
C.cU4.prototype={
$1(d){var w,v,u=this.a
if(u.c==null||d.length===0)return
u.l(new C.cU6(u,this.b,d))
w=u.e.f
if(w.length!==0){v=B.c.gd3(w).at
v.toString
w=B.c.gd3(w).Q
w.toString
w=v>w-240}else w=!1
if(w)u.a_x()},
$S:3}
C.cU6.prototype={
$0(){var w,v,u,t=this.a
t.y=!0
t=t.r
u=this.b
w=B.c.kJ(t,new C.cU5(u))
v=new C.uo(u,"assistant",this.c,Date.now(),D.FC,null,null,null)
if(w<0)t.push(v)
else t[w]=v},
$S:0}
C.cU5.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cU1.prototype={
$0(){var w,v,u,t,s=this.b
s.z=s.y=!1
s=s.r
u=this.c
w=B.c.kJ(s,new C.cTZ(u))
t=this.a
v=new C.uo(u,"assistant",t.a.a,Date.now(),t.a.b,null,null,null)
if(w<0)s.push(v)
else s[w]=v},
$S:0}
C.cTZ.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cU2.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.uo(""+1000*w+"-"+B.eV.ke(1073741824),"assistant",this.b,Date.now(),D.FC,this.c,null,null))},
$S:0}
C.cU3.prototype={
$0(){var w=this.a
w.y=w.Q=!1},
$S:0}
C.cTs.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dE6,D.dDS],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
q=w[s]
r.a=null
q=q.a
p=q[0]
r.a=p
o=q[1]
n=q[2]
m=q[3]
q=B.o.j(0.2)
q=A.r(k,A.al(o,B.o,k,k,k,18),B.h,k,k,new A.u(q,k,k,k,k,k,B.ad),k,36,k,k,k,k,k,36)
l=A.d(n,k,k,k,k,k,B.he,k,k,k)
j.push(A.hZ(!1,k,k,k,!0,k,k,k,!0,k,new A.z("chat-anexo-"+p,u),q,k,k,k,k,new C.cTr(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dC,k,k,k),k,l,k,k))}return A.ch(!0,new A.B(P.a_B,A.x(j,B.j,k,B.d,B.E,0,B.i),k),B.W,!0)},
$S:47}
C.cTr.prototype={
$0(){A.ad(this.c,!1).aH(null)
this.b.Hl(this.a.a)},
$S:0}
C.cTQ.prototype={
$0(){var w=this.b,v=this.a.a
w.at=v
w.ax=new C.J6(!0,B.b.O(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.t)},
$S:0}
C.cTR.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cTY.prototype={
$1(d){return new C.Tt(this.a.a,null)},
$S:z+11}
C.cU8.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.CW
v.l(new C.cU9(v,e,w.length===0?d:w+" "+d))},
$S:586}
C.cU9.prototype={
$0(){var w,v=this.a
v.ch=!this.b
v=v.d
w=this.c
v.sd0(0,w)
v.suF(A.te(B.as,w.length))},
$S:0}
C.cUc.prototype={
$1(d){return this.a.$2(d,!1)},
$S:3}
C.cUb.prototype={
$1(d){return this.a.$2(d,!0)},
$S:3}
C.cUa.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.cU7(w))
w.xP(d)},
$S:3}
C.cU7.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cUd.prototype={
$0(){var w=this.a
return w.ch=w.gaeZ().b},
$S:0}
C.cUe.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cUi.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.ahS()},
$S:0}
C.cUj.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.p(12),r=t?B.o.j(0.15):B.J,q=t?B.f:B.b5
q=A.d(u.b,w,1,B.y,w,w,A.af(w,w,q,w,w,w,w,w,w,w,w,16,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.hZ(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new C.cUg(v,this.b,u),!1,w,w,new A.bg(s,B.A),w,w,A.d(v.blA(u.d),w,w,w,w,w,B.by,w,w,w),r,q,A.b5(w,w,w,w,D.bs6,w,w,new C.cUh(v,u),w,w,w,"Excluir conversa",w),w)},
$S:237}
C.cUh.prototype={
$0(){return this.a.Pk(this.b)},
$S:0}
C.cUg.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8L(this.c)},
$S:0}
C.cTo.prototype={
$4(d,e,f,g){var w=x.L
return A.hP(g,new A.b1(A.dn(B.aC,e,null),new A.aZ(B.GT,B.N,w),w.i("b1<bu.T>")),null,!0)},
$S:103}
C.cTn.prototype={
$3(d,e,f){var w=null
return new A.bW(B.a8,w,w,A.aX(!1,B.G,!0,w,this.a.aGi(new C.cTm(d)),B.h,B.J,0,w,w,w,w,w,B.R),w)},
$C:"$3",
$R:3,
$S:286}
C.cTm.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.cTO.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.cUm.prototype={
$2(d,e){var w=this.a,v=w.r
if(e===v.length)return D.fkt
return w.bec(v[e])},
$S:23}
C.cTy.prototype={
$0(){return A.ny(this.b,this.a.a.d)},
$S:0}
C.cTT.prototype={
$0(){var w=this.a
w.l(new C.cTS(w,this.b))},
$S:0}
C.cTS.prototype={
$0(){var w=this.a.d,v=this.b
w.sd0(0,v)
w.suF(A.te(B.as,v.length))},
$S:0}
C.cTu.prototype={
$0(){return this.a.b9c(this.b)},
$S:0}
C.cTv.prototype={
$0(){return this.a.bip(this.b)},
$S:0}
C.cTw.prototype={
$0(){var w=this.a
return w.l(new C.cTt(w))},
$S:0}
C.cTt.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cTx.prototype={
$0(){return this.a.Qx(this.b.f)},
$S:0}
C.cTX.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+12}
C.cTp.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
C.cTq.prototype={
$1(d){var w,v,u="Tema da resposta",t=B.b.q(this.a.a),s=A.S("\\s+",!0,!1,!1,!1),r=A.a6(t,s," ")
t=A.S("^(o que \xe9|o que e|explique|explica|como funciona|qual \xe9|qual e)\\s+",!1,!1,!1,!1)
r=A.a6(r,t,"")
t=A.S("[?.!]+$",!0,!1,!1,!1)
r=B.b.q(A.a6(r,t,""))
if(r.length===0){w=A.S("^#{1,3}\\s*(.+)$",!0,!1,!0,!1).br(this.c.c)
t=w==null?null:w.b[1]
r=B.b.q(t==null?u:t)}if(r.length>90)r=B.b.q(B.b.Z(r,0,90))
t=r.length===0?u:r
s=this.b
v=s.as
v=v!=null&&v.b===!1
s.a.toString
return new C.Oe(t,!v,null,null)},
$S:z+13}
C.cTl.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ab(d,B.T,x.w).w,m=x.p,l=A.M(A.a([D.bwe,B.ae,D.b7j,A.b5(o,o,o,o,U.ea,o,o,new C.cTj(d),o,o,o,"Fechar",o)],m),B.j,o,B.d,B.e,0,o,o),k=A.a([],m)
if(this.a.e.length===0)k.push(D.del)
w=this.b
if(w.length===0)k.push(D.ejK)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.d(t.a,o,o,o,o,o,H.bS,o,o,o)
r=t.b
q=r==null
r=q?o:A.d(r,o,o,o,o,o,I.AH,o,o,o)
p=q?o:D.bvy
k.push(A.hZ(!1,B.W,o,o,!0,o,o,o,!0,o,o,D.buc,o,o,o,o,q?o:new C.cTk(t),!1,o,o,o,o,o,r,o,s,p,o))}return A.ch(!0,new A.b4(new A.az(0,1/0,0,n.a.b*0.72),A.x(A.a([new A.B(AX.a0e,l,o),new A.bU(1,B.am,A.bn(!0,o,k,o,o,Au.a0l,o,o,B.B,!1),o)],m),B.j,o,B.d,B.E,0,B.i),o),B.W,!0)},
$S:47}
C.cTj.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cTk.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:p=s.a.b
p.toString
r=A.jA(p)
w=r!=null?2:3
break
case 2:u=5
w=8
return A.b(A.iX(r,B.eb,null),$async$$0)
case 8:u=1
w=7
break
case 5:u=4
o=t.pop()
w=7
break
case 4:w=1
break
case 7:case 3:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
C.cTE.prototype={
$0(){var w=this.a
return w.l(new C.cTD(w))},
$S:0}
C.cTD.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cTF.prototype={
$0(){var w=this.a
return w.l(new C.cTC(w,this.b))},
$S:0}
C.cTC.prototype={
$0(){var w=this.a.d,v=this.b
w.sd0(0,v)
w.suF(A.te(B.as,v.length))},
$S:0}
C.cTG.prototype={
$0(){var w=this.a
return w.l(new C.cTB(w))},
$S:0}
C.cTB.prototype={
$0(){this.a.d.cd(0,B.bL)
return null},
$S:0}
C.cTH.prototype={
$0(){var w=this.a
return w.l(new C.cTA(w))},
$S:0}
C.cTA.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cTI.prototype={
$1(d){return this.a.l(new C.cTz())},
$S:3}
C.cTz.prototype={
$0(){},
$S:0}
C.cTJ.prototype={
$1(d){return this.a.aF4()},
$S:3}
C.cTK.prototype={
$0(){return this.a.aF4()},
$S:0}
C.cS_.prototype={
$1(d){return d.b===B.tK},
$S:520}
C.cS0.prototype={
$0(){return J.eK(this.a.a.c)},
$S:521}
C.cS1.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cS2.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.cS3.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cS4.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cS5.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cS6.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.bX3.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=m/2,k=m*0.47,j=this.a,i=j.gGS(),h=i.x
h===$&&A.f()
w=0.5+0.5*Math.sin(h*60/3.2*2*3.141592653589793)
h=A.a([A.cZ(0,A.eO(n,n,n,new C.aJn(i.x*60,w,n),B.b_),n,0,0,0),A.bd(32,new A.co(new A.u(n,n,n,n,n,new A.ky(B.w,0.5,B.Q,n,0,A.a([B.o.j(0.22+0.1*w),B.J],x.W),n,n),B.ad),B.aG,n,n),n,n,32,32,32,n)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=j.Or(s,4.2)
q=B.f9.ar(0,j.Or(s,4.2))
p=B.l.U(Math.sin(j.Or(s,4.2)*3.141592653589793),0,1)
o=new A.as(B.o.j(0.35),1,B.D,-1)
q=A.hQ(B.w,new A.mB(0.45*p,A.r(n,n,B.h,n,n,new A.u(n,n,new A.bq(o,o,o,o),n,n,n,B.ad),n,176,n,n,n,n,n,176),n),n,1.5-1.2*q,n,n)
h.push(new A.cU(B.w,n,n,new A.tg(A.bSs(r*140*3.141592653589793/180),B.w,!0,n,q,n),n))}h.push(A.aR(A.lm(i.x*60/24*2*3.141592653589793,D.b_q),n,n,n))
for(t=0;t<8;++t)h.push(new A.e5(new C.bX1(j,D.c01[t],m,l,k),n))
for(t=0;t<8;++t)h.push(new A.e5(new C.bX2(j,D.cdp[t],m,l,k),n))
j=m*0.155
m*=0.31
h.push(A.bd(n,A.hQ(B.w,A.r(n,n,B.h,n,n,new A.u(n,n,A.ah(E.iA.j(0.72+0.2*w),1.6),n,A.a([new A.bw(2,B.ap,E.iC.j(0.38+0.22*w),B.N,26+16*w),new A.bw(5,B.ap,B.o.j(0.42),B.N,48)],x.V),D.dsO,B.ad),n,m,D.f4A,n,n,n,n,m),n,1+0.025*w,n,n),n,n,l-j,n,k-j,n))
return new A.aN(B.V,n,B.Z,B.h,h,n)},
$S:74}
C.bX1.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.Or(n[2],n[3]),l=B.h2.ar(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.l.U(w,0,1)
t=Math.sin(i)
s=A.ah(n[4].j(0.31),1)
r=A.p(999)
q=A.a([new A.bw(0,B.ap,n[4].j(0.21),B.N,14)],x.V)
return A.bd(o,A.bg_(A.fC(A.lm(0.38*l*t,A.hQ(B.w,A.r(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.af(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.Y,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.u(D.aVq,o,s,r,q,o,B.k),o,o,o,o,Al.up,o,o,o),o,0.98-0.9*l,o,o)),o,u),!0,P.Rn),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:190}
C.bX2.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.Or(o[2],o[3]),m=B.h2.ar(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.l.U(w,0,1)
t=(B.l.ah(o[1],45)&1)===0?2.1:-2.1
s=A.ah(o[4].j(0.42),1)
r=A.a([new A.bw(0,B.ap,o[4].j(0.28),B.N,16)],x.V)
return A.bd(p,A.bg_(A.fC(A.lm(t*m,A.hQ(B.w,A.r(p,A.al(o[0],o[4],p,p,p,18),B.h,p,p,new A.u(D.aRB,p,s,p,r,p,B.ad),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p)),p,u),!0,P.Rn),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:190}
C.cgb.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cga(w))},
$S:37}
C.cga.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cg7.prototype={
$2(d,e){var w=this.a.gBA().x
w===$&&A.f()
return A.lm(w*2*3.141592653589793,e)},
$S:97}
C.cg8.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bA)
t=w.gBA().x
t===$&&A.f()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.hQ(B.w,A.r(s,s,B.h,s,s,B.hG,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.M(q,B.j,s,B.d,B.e,0,s,s)},
$S:223}
C.cg9.prototype={
$2(d,e){var w,v=null,u=this.b.gBA().x
u===$&&A.f()
w=this.a
return A.ua(new A.f2(-1+3.5*B.l.a4(u+w.a,1),0),new A.co(new A.u(v,v,v,v,v,new A.aY(B.a8,B.aB,B.Q,A.a([B.J,B.o.j(w.b),B.J],x.W),v,v),B.k),B.aG,v,v),v,0.5)},
$S:1419}
C.bUK.prototype={
$1(d){var w
$.aH()
w=A.b3()
w.b=B.b8
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1420}
C.dBt.prototype={
$1(d){var w=J.w(this.a,d)
return A.n(w==null?"":w)},
$S:7}
C.dI8.prototype={
$2(d,e){var w=new C.dIb(this.a),v=this.b,u=C.dBs(d,v,D.Qc),t=w.$1(d)
return B.l.ab(C.dBs(e,v,D.Qc)+w.$1(e),u+t)},
$S:108}
C.dIb.prototype={
$1(d){var w=J.w(d,"nivel")
return B.b.k(C.aYM(A.n(w==null?"":w)),C.aYM(this.a))?2:0},
$S:587}
C.dI9.prototype={
$1(d){return d.length!==0},
$S:1}
C.dIa.prototype={
$2(d,e){var w=this.a
return B.m.ab(C.dBs(e,w,D.Qk),C.dBs(d,w,D.Qk))},
$S:108}
C.bWq.prototype={
$2(d,e){var w,v=null,u=this.a.gOs().x
u===$&&A.f()
w=-1.4+u*2.8
return new A.co(new A.u(v,v,v,v,v,new A.aY(new A.f2(w-0.35,0),new A.f2(w+0.35,0),B.Q,A.a([B.f.j(0),B.f.j(0.28),B.f.j(0)],x.W),v,v),B.k),B.aG,v,v)},
$S:325}
C.cd6.prototype={
$0(){return this.a.Q="Escreva o tema e escolha quest\xf5es, flashcards ou os dois."},
$S:0}
C.cd7.prototype={
$0(){var w=this.a
w.x=!0
w.Q=null
w.z=!1
w.at.a6(0)
w.ax.a6(0)},
$S:0}
C.cd8.prototype={
$1(d){return d.aE()},
$S:z+15}
C.cd9.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.x=!1
w.Q=J.bF(v)?"Ainda n\xe3o h\xe1 quest\xf5es ou flashcards guardados para esse tema. Tente um tema mais curto, como o nome do instituto ou do artigo.":null},
$S:0}
C.cda.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.ch)
if(w.c==null||v==null)return
A.qX(v,0.05,B.iP,B.d9,B.cM)},
$S:5}
C.cdb.prototype={
$0(){var w=this.a
w.x=!1
w.Q="N\xe3o consegui montar a pr\xe1tica agora. Confira a conex\xe3o e tente de novo."},
$S:0}
C.cdg.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cdh.prototype={
$1(d){return d.b==="questao"},
$S:z+5}
C.cdi.prototype={
$1(d){return d.b==="flashcard"},
$S:z+5}
C.cdj.prototype={
$1(d){return d.a},
$S:z+6}
C.cdk.prototype={
$1(d){return d.a},
$S:z+6}
C.cdl.prototype={
$0(){var w=this.a
w.y=!1
w.Q="Salvo. Quest\xf5es no caderno e flashcards no deck deste aparelho."},
$S:0}
C.cdm.prototype={
$0(){var w=this.a
w.y=!1
w.Q="N\xe3o consegui salvar agora. A pr\xe1tica continua aberta aqui."},
$S:0}
C.cd5.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cds.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cdt.prototype={
$0(){var w=this.a
return w.l(new C.cdr(w))},
$S:0}
C.cdr.prototype={
$0(){var w=this.a
w.f=w.e=!0},
$S:0}
C.cdu.prototype={
$0(){var w=this.a
return w.l(new C.cdq(w))},
$S:0}
C.cdq.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cdv.prototype={
$0(){var w=this.a
return w.l(new C.cdp(w))},
$S:0}
C.cdp.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cdw.prototype={
$0(){var w=this.a
return w.l(new C.cdo(w,this.b))},
$S:0}
C.cdo.prototype={
$0(){var w=this.a,v=w.a.d?20:5
return w.r=B.m.U(this.b,1,v)},
$S:0}
C.cdx.prototype={
$0(){var w=this.a
return w.l(new C.cdn(w,this.b))},
$S:0}
C.cdn.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cde.prototype={
$0(){var w=this.b
return w.l(new C.cdd(this.a,w,this.c))},
$S:0}
C.cdd.prototype={
$0(){var w=this.a
this.b.at.m(0,this.c,w.a)
return w.a},
$S:0}
C.cdf.prototype={
$0(){var w=this.a
return w.l(new C.cdc(w,this.b))},
$S:0}
C.cdc.prototype={
$0(){return this.a.ax.E(0,this.b)},
$S:0};(function aliases(){var w=C.aoi.prototype
w.b5e=w.p
w=C.aoN.prototype
w.b5K=w.p
w=C.aoc.prototype
w.b58=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a.installInstanceTearOff,t=a.installStaticTearOff
w(C,"eKq","aqO",16)
var s
v(s=C.am4.prototype,"gbQA","akD",0)
v(s,"gbCG","ahS",0)
v(s,"gbbV","bbW",0)
v(s,"gaFq","a1X",1)
v(s,"gb9k","b9l",0)
v(C.am2.prototype,"gbPN","Si",1)
u(C.afc.prototype,"gbiq",0,0,null,["$1","$0"],["axT","axS"],14,0,0)
t(C,"eKr",0,null,["$5$dificuldade$flashcards$quantidade$questoes$tema"],["aZY"],17,0)
v(s=C.ahm.prototype,"gbqS","HE",1)
v(s,"gbir","BB",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.c0,[C.dM0,C.dLM,C.dLN,C.boq,C.b85,C.cj8,C.cjb,C.bAS,C.bAT,C.dCX,C.cUk,C.cUl,C.cTP,C.cTU,C.cTW,C.cU0,C.cU4,C.cU5,C.cTZ,C.cTs,C.cTY,C.cUc,C.cUb,C.cUa,C.cTo,C.cTn,C.cTO,C.cTX,C.cTp,C.cTq,C.cTl,C.cTI,C.cTJ,C.cS_,C.bX1,C.bX2,C.cgb,C.bUK,C.dBt,C.dIb,C.dI9,C.cd8,C.cda,C.cdh,C.cdi,C.cdj,C.cdk,C.cd5])
v(A.Q,[C.xE,C.MR,C.J6,C.uo,C.rA,C.aBx,C.MN,C.Dd,C.pv])
v(A.ck,[C.dDA,C.cj9,C.cja,C.cTN,C.cTM,C.cUf,C.cTi,C.cTV,C.cU_,C.cU6,C.cU1,C.cU2,C.cU3,C.cTr,C.cTQ,C.cTR,C.cU9,C.cU7,C.cUd,C.cUe,C.cUi,C.cUh,C.cUg,C.cTm,C.cTy,C.cTT,C.cTS,C.cTu,C.cTv,C.cTw,C.cTt,C.cTx,C.cTj,C.cTk,C.cTE,C.cTD,C.cTF,C.cTC,C.cTG,C.cTB,C.cTH,C.cTA,C.cTz,C.cTK,C.cS0,C.cS1,C.cS2,C.cS3,C.cS4,C.cS5,C.cS6,C.cga,C.cd6,C.cd7,C.cd9,C.cdb,C.cdg,C.cdl,C.cdm,C.cds,C.cdt,C.cdr,C.cdu,C.cdq,C.cdv,C.cdp,C.cdw,C.cdo,C.cdx,C.cdn,C.cde,C.cdd,C.cdf,C.cdc])
v(A.cK,[C.dNG,C.cjc,C.cTL,C.cU8,C.cUj,C.cUm,C.bX3,C.cg7,C.cg8,C.cg9,C.dI8,C.dIa,C.bWq])
v(A.X,[C.a93,C.BD,C.Tt,C.afb,C.ahQ,C.a5c,C.Oe])
v(A.a7,[C.aN9,C.am4,C.am2,C.aoi,C.aoN,C.aoc,C.ahm])
u(C.aBG,A.E_)
u(C.afc,C.aoi)
u(C.aM3,C.aoN)
v(A.kq,[C.aG1,C.aJn])
u(C.aGT,C.aoc)
u(C.avK,G.yv)
w(C.aoi,A.er)
w(C.aoN,A.er)
w(C.aoc,A.er)})()
A.bE(b.typeUniverse,JSON.parse('{"a93":{"X":[],"m":[]},"Tt":{"X":[],"m":[]},"afb":{"X":[],"m":[]},"ahQ":{"X":[],"m":[]},"Dd":{"bv":[]},"aN9":{"a7":["a93"]},"aBG":{"E_":["~"],"oI":["~"],"h8":["~"],"k5":["~"],"eU":["~"],"eU.T":"~","h8.T":"~"},"BD":{"X":[],"m":[]},"am4":{"a7":["BD"]},"am2":{"a7":["Tt"]},"afc":{"a7":["afb"]},"aM3":{"a7":["ahQ"]},"aG1":{"b6":[]},"aJn":{"b6":[]},"a5c":{"X":[],"m":[]},"Oe":{"X":[],"m":[]},"aGT":{"a7":["a5c"]},"ahm":{"a7":["Oe"]},"avK":{"yv":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.K
return{G:w("MN"),l:w("MR"),I:w("rA"),u:w("xE"),c:w("pv"),V:w("q<bw>"),W:w("q<F>"),A:w("q<rA>"),Y:w("q<xE>"),R:w("q<fM>"),r:w("q<pv>"),X:w("q<aQ>"),E:w("q<L<c>>"),t:w("q<V<c,@>>"),T:w("q<uo>"),J:w("q<xX>"),v:w("q<fj>"),s:w("q<c>"),Z:w("q<k3>"),k:w("q<m8>"),p:w("q<m>"),n:w("q<U>"),a:w("q<a9<C>()>"),B:w("c8<a7<X>>"),C:w("c8<q3<~>>"),b:w("L<pv>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),e:w("aa<c,c>"),w:w("d5"),_:w("uo"),K:w("Q"),g:w("aaz<Q?>"),d:w("J6"),F:w("qV"),m:w("aBx"),N:w("c"),o:w("yv"),L:w("aZ<v>"),O:w("z<c>"),U:w("R<c>"),h:w("bC<~>"),i:w("aT<~>"),q:w("ff"),y:w("C"),z:w("@"),S:w("o"),D:w("MR?"),M:w("L<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aAr=new C.MN(!1,null)
D.aAs=new C.MN(!0,null)
D.JH=new C.MN(!0,!0)
D.b3I=new A.O(16,10,16,6)
D.eiF=new A.E("Conversas passadas",null,An.Ix,null,null,null,null,null,null,null,null)
D.df1=new A.B(D.b3I,D.eiF,null)
D.aAB=new A.bW(B.a8,null,null,D.df1,null)
D.aGD=new A.ay(B.eK,B.eK,B.eK,AR.RS)
D.aHE=new A.az(0,240,0,1/0)
D.aHP=new A.az(240,340,0,1/0)
D.ddz=new A.v(-14,0)
D.aKL=new A.bw(0,B.ap,B1.m3,D.ddz,36)
D.ddK=new A.v(-4,0)
D.aKY=new A.bw(0,B.ap,Aq.Lu,D.ddK,22)
D.cJJ=w([D.aKL,D.aKY],x.V)
D.aIC=new A.u(B.L,null,null,null,D.cJJ,null,B.k)
D.aIG=new A.u(F.ev,null,null,null,null,null,B.k)
D.aJS=new A.u(F.ev,null,At.W5,null,null,null,B.k)
D.aQr=new C.Dd("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aQs=new C.Dd(y.f)
D.aQt=new C.Dd(y.g)
D.aQu=new C.Dd("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aQv=new C.Dd("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aRB=new A.F(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aVq=new A.F(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aVs=new A.F(1,0.1803921568627451,0.6196078431372549,0.3568627450980392,B.p)
D.b_c=new A.ih(0.55,0,0.85,0.36)
D.fgc=new C.aG1(null)
D.dNy=new A.ao(224,224)
D.b_q=new A.Ad(D.fgc,null,D.dNy,null,null)
D.b10=new A.hV(20,null,null,null,B.a0,null)
D.b1Q=new A.b2(36e4)
D.a_g=new A.O(0,10,0,6)
D.b3C=new A.O(16,0,16,96)
D.b3P=new A.O(16,12,16,8)
D.b5_=new A.O(20,16,12,4)
D.b62=new A.O(4,10,4,10)
D.b64=new A.O(4,2,0,2)
D.awW=new A.t(!0,B.f,null,null,null,null,17,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emN=new A.E("Fontes usadas",null,D.awW,null,null,null,null,null,null,null,null)
D.b7j=new A.aO(1,B.P,D.emN,null)
D.emy=new A.E("Praticar este tema",null,D.awW,null,null,null,null,null,null,null,null)
D.b87=new A.aO(1,B.P,D.emy,null)
D.em0=new A.E("Chat Jur\xeddico",null,AC.Iz,null,null,null,null,null,null,null,null)
D.b8l=new A.aO(1,B.P,D.em0,null)
D.bpk=new A.ag(985182,"MaterialIcons",!1)
D.boB=new A.ag(62441,"MaterialIcons",!1)
D.bqe=new A.a4(D.boB,18,null,null,null,null)
D.bqp=new A.a4(O.DW,14,B.o,null,null,null)
D.bqw=new A.a4(B_.nr,26,B.a2,null,null,null)
D.br7=new A.a4(B.aK,18,null,null,null,null)
D.a32=new A.a4(B0.oW,null,null,null,null,null)
D.brQ=new A.a4(O.DW,14,B.a2,null,null,null)
D.bs6=new A.a4(B.cN,18,B.a2,null,null,null)
D.bmB=new A.ag(57648,"MaterialIcons",!1)
D.btT=new A.a4(D.bmB,28,null,null,null,null)
D.btW=new A.a4(AE.O5,16,null,null,null,null)
D.bu1=new A.a4(AT.a26,18,null,null,null,null)
D.buc=new A.a4(B.ft,null,B.o,null,null,null)
D.a2d=new A.ag(61562,"MaterialIcons",!1)
D.buv=new A.a4(D.a2d,null,B.o,null,null,null)
D.bor=new A.ag(62126,"MaterialIcons",!1)
D.bvr=new A.a4(D.bor,null,null,null,null,null)
D.bvy=new A.a4(Aa.hq,18,B.a2,null,null,null)
D.bwe=new A.a4(B.aK,null,B.o,null,null,null)
D.bwh=new A.a4(D.a2d,18,null,null,null,null)
D.bwC=new A.a4(B.cN,12,B.a2,null,null,null)
D.byX=new A.fN(null,null,null,"Tema",I.AH,null,null,null,null,null,null,"Ex.: boa-f\xe9 objetiva",null,I.AH,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,B.L,null,null,null,null,null,null,null,Ai.vN,!0,null,null,null,null,null)
D.dEH=new A.dS(["STF",0,0,4.6,X.cp])
D.dFa=new A.dS(["Jurisprud\xeancia",45,0.7,5.2,B.h0])
D.dFj=new A.dS(["STJ",90,1.4,4.8,B.bT])
D.dF0=new A.dS(["Leis",135,2.1,4.4,V.bC])
D.dF8=new A.dS(["S\xfamulas",180,2.8,5,A4.i4])
D.dF3=new A.dS(["Constitui\xe7\xe3o",225,3.5,5.4,B.dm])
D.dFn=new A.dS(["Doutrina",270,4.2,4.7,Ah.j9])
D.dF1=new A.dS(["Precedentes",315,4.9,5.1,A5.cT])
D.c01=w([D.dEH,D.dFa,D.dFj,D.dF0,D.dF8,D.dF3,D.dFn,D.dF1],A.K("q<+(c,U,U,U,F)>"))
D.c2G=w([5,10,20],A.K("q<o>"))
D.c2M=w(["f\xe1cil","m\xe9dia","dif\xedcil"],x.s)
D.dF7=new A.dS([B.dq,22,0.35,4.1,E.iA])
D.dF9=new A.dS([B.eA,67,1.05,4.7,E.iC])
D.dEM=new A.dS([B.fs,112,1.75,5,X.cp])
D.dFi=new A.dS([B.bW,157,2.45,4.4,B.bs])
D.dF6=new A.dS([B.aK,202,3.15,4.9,V.bC])
D.dEP=new A.dS([B.en,247,3.85,4.6,A4.i4])
D.dFk=new A.dS([B.nw,292,4.55,5.2,B.h0])
D.dEW=new A.dS([B.ft,337,5.25,4.8,A5.cT])
D.cdp=w([D.dF7,D.dF9,D.dEM,D.dFi,D.dF6,D.dEP,D.dFk,D.dEW],A.K("q<+(ag,U,U,U,F)>"))
D.cnt=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.co2=w([0,0.34,0.6,0.82],x.n)
D.ctW=w([],A.K("q<ph>"))
D.FC=w([],x.Y)
D.abT=w([],x.r)
D.Qb=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.Qc=w(["tema_central","assunto","disciplina","enunciado"],x.s)
D.dwv=new A.Y("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.dw8=new A.Y("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dy0=new A.Y("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.cHB=w([D.dwv,D.dw8,D.dy0],A.K("q<+(c,c)>"))
D.Qk=w(["tema","subtema","area","pergunta"],x.s)
D.cQK=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.d5W={acao:0,acoes:1,acordao:2,acusacao:3,administracao:4,aeronautico:5,agencia:6,agrario:7,alem:8,alimentacao:9,alvara:10,ameaca:11,analise:12,anulavel:13,apelacao:14,aplicacao:15,apos:16,associacao:17,ate:18,atencao:19,atraves:20,audiencia:21,autorizacao:22,basica:23,basico:24,beneficio:25,beneficios:26,brasil:27,camara:28,capitulo:29,caracteristica:30,certidao:31,cidadao:32,cidadaos:33,citacao:34,clausula:35,clausulas:36,codigo:37,codigos:38,competencia:39,conclusao:40,consorcio:41,constituicao:42,contemporaneo:43,conteudo:44,conteudos:45,contratacao:46,contribuicao:47,controversia:48,crianca:49,critica:50,culpavel:51,duvida:52,ha:53,decadencia:54,decisao:55,decisoes:56,definicao:57,denuncia:58,detencao:59,determinacao:60,devera:61,diferenca:62,disponiveis:63,disponivel:64,divorcio:65,educacao:66,eficacia:67,eleicao:68,eleicoes:69,eletronica:70,eletronico:71,escrivao:72,especie:73,especifica:74,especifico:75,estao:76,evidencia:77,evolucao:78,excecao:79,execucao:80,exercicio:81,exercicios:82,existencia:83,familia:84,federacao:85,ferias:86,fianca:87,fiscalizacao:88,funcao:89,funcionario:90,funcoes:91,fundacao:92,genero:93,heranca:94,heterogeneo:95,historia:96,homogeneo:97,ilicito:98,impossivel:99,imprescritivel:100,inafiancavel:101,indenizacao:102,independencia:103,inquerito:104,instancia:105,instrucao:106,interpretacao:107,intimacao:108,introducao:109,invalido:110,inventario:111,investigacao:112,ja:113,judiciario:114,juridica:115,juridicas:116,juridico:117,juridicos:118,jurisdicao:119,jurisprudencia:120,justica:121,legislacao:122,legitima:123,legitimo:124,lesao:125,lesoes:126,licenca:127,licitacao:128,licito:129,maritimo:130,materia:131,materias:132,maximo:133,mes:134,minerario:135,minimo:136,ministerio:137,municipio:138,municipios:139,nao:140,necessaria:141,necessario:142,notificacao:143,numero:144,numeros:145,obrigacao:146,obrigacoes:147,obrigatoria:148,obrigatorio:149,observacao:150,oficio:151,opiniao:152,orcamentario:153,orgao:154,orgaos:155,paragrafo:156,pericia:157,petrea:158,petreas:159,podera:160,polemica:161,politica:162,politico:163,portugues:164,possivel:165,pratica:166,pratico:167,precatoria:168,prescricao:169,previdencia:170,previdenciario:171,principio:172,principios:173,prisao:174,protecao:175,provisorio:176,proxima:177,proximo:178,publica:179,publico:180,punivel:181,questao:182,questoes:183,reclusao:184,regulamentacao:185,relacao:186,relatorio:187,republica:188,resolucao:189,reu:190,revogacao:191,rogatoria:192,salario:193,sao:194,saude:195,secao:196,seguranca:197,semelhanca:198,sentenca:199,sera:200,serao:201,servico:202,servicos:203,simultaneo:204,sintese:205,situacao:206,subtitulo:207,subtracao:208,sucessao:209,sumula:210,sumulas:211,tambem:212,temporario:213,tendencia:214,teorico:215,territorio:216,titulo:217,topico:218,topicos:219,transito:220,tres:221,tributaria:222,tributario:223,ultima:224,ultimo:225,uniao:226,unica:227,unico:228,urbanistico:229,urgencia:230,usucapiao:231,valida:232,valido:233,vigencia:234,violencia:235,vitima:236,vitimas:237}
D.cZh=new A.a2(D.d5W,["a\xe7\xe3o","a\xe7\xf5es","ac\xf3rd\xe3o","acusa\xe7\xe3o","administra\xe7\xe3o","aeron\xe1utico","ag\xeancia","agr\xe1rio","al\xe9m","alimenta\xe7\xe3o","alvar\xe1","amea\xe7a","an\xe1lise","anul\xe1vel","apela\xe7\xe3o","aplica\xe7\xe3o","ap\xf3s","associa\xe7\xe3o","at\xe9","aten\xe7\xe3o","atrav\xe9s","audi\xeancia","autoriza\xe7\xe3o","b\xe1sica","b\xe1sico","benef\xedcio","benef\xedcios","Brasil","c\xe2mara","cap\xedtulo","caracter\xedstica","certid\xe3o","cidad\xe3o","cidad\xe3os","cita\xe7\xe3o","cl\xe1usula","cl\xe1usulas","c\xf3digo","c\xf3digos","compet\xeancia","conclus\xe3o","cons\xf3rcio","Constitui\xe7\xe3o","contempor\xe2neo","conte\xfado","conte\xfados","contrata\xe7\xe3o","contribui\xe7\xe3o","controv\xe9rsia","crian\xe7a","cr\xedtica","culp\xe1vel","d\xfavida","h\xe1","decad\xeancia","decis\xe3o","decis\xf5es","defini\xe7\xe3o","den\xfancia","deten\xe7\xe3o","determina\xe7\xe3o","dever\xe1","diferen\xe7a","dispon\xedveis","dispon\xedvel","div\xf3rcio","educa\xe7\xe3o","efic\xe1cia","elei\xe7\xe3o","elei\xe7\xf5es","eletr\xf4nica","eletr\xf4nico","escriv\xe3o","esp\xe9cie","espec\xedfica","espec\xedfico","est\xe3o","evid\xeancia","evolu\xe7\xe3o","exce\xe7\xe3o","execu\xe7\xe3o","exerc\xedcio","exerc\xedcios","exist\xeancia","fam\xedlia","federa\xe7\xe3o","f\xe9rias","fian\xe7a","fiscaliza\xe7\xe3o","fun\xe7\xe3o","funcion\xe1rio","fun\xe7\xf5es","funda\xe7\xe3o","g\xeanero","heran\xe7a","heterog\xeaneo","hist\xf3ria","homog\xeaneo","il\xedcito","imposs\xedvel","imprescrit\xedvel","inafian\xe7\xe1vel","indeniza\xe7\xe3o","independ\xeancia","inqu\xe9rito","inst\xe2ncia","instru\xe7\xe3o","interpreta\xe7\xe3o","intima\xe7\xe3o","introdu\xe7\xe3o","inv\xe1lido","invent\xe1rio","investiga\xe7\xe3o","j\xe1","judici\xe1rio","jur\xeddica","jur\xeddicas","jur\xeddico","jur\xeddicos","jurisdi\xe7\xe3o","jurisprud\xeancia","justi\xe7a","legisla\xe7\xe3o","leg\xedtima","leg\xedtimo","les\xe3o","les\xf5es","licen\xe7a","licita\xe7\xe3o","l\xedcito","mar\xedtimo","mat\xe9ria","mat\xe9rias","m\xe1ximo","m\xeas","miner\xe1rio","m\xednimo","minist\xe9rio","munic\xedpio","munic\xedpios","n\xe3o","necess\xe1ria","necess\xe1rio","notifica\xe7\xe3o","n\xfamero","n\xfameros","obriga\xe7\xe3o","obriga\xe7\xf5es","obrigat\xf3ria","obrigat\xf3rio","observa\xe7\xe3o","of\xedcio","opini\xe3o","or\xe7ament\xe1rio","\xf3rg\xe3o","\xf3rg\xe3os","par\xe1grafo","per\xedcia","p\xe9trea","p\xe9treas","poder\xe1","pol\xeamica","pol\xedtica","pol\xedtico","portugu\xeas","poss\xedvel","pr\xe1tica","pr\xe1tico","precat\xf3ria","prescri\xe7\xe3o","previd\xeancia","previdenci\xe1rio","princ\xedpio","princ\xedpios","pris\xe3o","prote\xe7\xe3o","provis\xf3rio","pr\xf3xima","pr\xf3ximo","p\xfablica","p\xfablico","pun\xedvel","quest\xe3o","quest\xf5es","reclus\xe3o","regulamenta\xe7\xe3o","rela\xe7\xe3o","relat\xf3rio","rep\xfablica","resolu\xe7\xe3o","r\xe9u","revoga\xe7\xe3o","rogat\xf3ria","sal\xe1rio","s\xe3o","sa\xfade","se\xe7\xe3o","seguran\xe7a","semelhan\xe7a","senten\xe7a","ser\xe1","ser\xe3o","servi\xe7o","servi\xe7os","simult\xe2neo","s\xedntese","situa\xe7\xe3o","subt\xedtulo","subtra\xe7\xe3o","sucess\xe3o","s\xfamula","s\xfamulas","tamb\xe9m","tempor\xe1rio","tend\xeancia","te\xf3rico","territ\xf3rio","t\xedtulo","t\xf3pico","t\xf3picos","tr\xe2nsito","tr\xeas","tribut\xe1ria","tribut\xe1rio","\xfaltima","\xfaltimo","uni\xe3o","\xfanica","\xfanico","urban\xedstico","urg\xeancia","usucapi\xe3o","v\xe1lida","v\xe1lido","vig\xeancia","viol\xeancia","v\xedtima","v\xedtimas"],A.K("a2<c,c>"))
D.Uk=new A.t(!0,B.a2,null,null,null,null,null,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enC=new A.E("Esta resposta n\xe3o trouxe fonte externa consultada. Abaixo est\xe1 s\xf3 a base legal citada no texto.",null,D.Uk,null,null,null,null,null,null,null,null)
D.del=new A.B(B.ce,D.enC,null)
D.d54=new Ar.DP(B.cu,"Ouvindo no Chat Jur\xeddico",null)
D.df2=new A.B(AZ.kp,D.d54,null)
D.e9q=new A.E("Sem conversas ainda.",null,B.bM,null,null,null,null,null,null,null,null)
D.dfz=new A.B(AG.MC,D.e9q,null)
D.aXa=new A.F(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.p)
D.aUp=new A.F(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.p)
D.c5L=w([B.C,D.aXa,D.aUp],x.W)
D.cm7=w([0,0.72,1],x.n)
D.dsO=new A.ky(B.w,0.5,B.Q,null,0,D.c5L,D.cm7,null)
D.dAm=new A.aG(0.82,0.35,0.1)
D.dC_=new A.aG(0.55,0.25,0.2)
D.dCG=new A.aG(1,0.45,0)
D.dDN=new A.d0([-2.55,1.45,0.52,2.2])
D.dDQ=new A.d0([0.55,1.45,0.52,2.2])
D.dDS=new A.d0(["pdf",B.bW,"PDF","Anexar documento"])
D.bnt=new A.ag(61214,"MaterialIcons",!1)
D.dE6=new A.d0(["camera",D.bnt,"C\xe2mera","Tirar foto"])
D.dEo=new A.d0([-0.75,0.72,0.2,1.4])
D.dEw=new A.d0([2.35,0.72,0.2,1.4])
D.dHv=new A.fu("/chat-juridico",null)
D.bxr=new A.a4(AL.NZ,14,B.o,null,null,null)
D.ebr=new A.E("An\xe1lise em tempo real",null,A3.wt,null,null,null,B.y,null,1,null,null)
D.b9I=new A.bU(1,B.am,D.ebr,null)
D.ccJ=w([D.bxr,B.O,D.b9I],x.p)
D.dIC=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.ccJ,null)
D.d7g={o:0,a:1,os:2,as:3,de:4,da:5,do:6,das:7,dos:8,e:9,em:10,no:11,na:12,nos:13,nas:14,que:15,qual:16,quais:17,como:18,por:19,para:20,com:21,sem:22,sobre:23,explique:24,explica:25,diferenca:26,entre:27,funciona:28,sao:29,"\xe9":30,um:31,uma:32,ao:33,aos:34,se:35,me:36}
D.dLI=new A.c5(D.d7g,37,A.K("c5<c>"))
D.atk=new A.ao(0,46)
D.dNT=new A.ao(72,72)
D.dOQ=new A.ac(20,20,Az.Kx,null)
D.eeT=new A.E("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dPI=new A.ef(D.eeT,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.ecF=new A.E("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dQn=new A.ef(D.ecF,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dRf=new G.QB(B.A,B.A,B.A,B.A,B.bq,B.A,B.cJ)
D.e_c=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avU=new A.t(!0,B.f,null,null,null,null,null,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e24=new A.t(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4d=new A.t(!0,B.a2,null,null,null,null,null,B.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5X=new A.t(!0,null,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6I=new A.t(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb8=new A.E("Virar card",null,null,null,null,null,null,null,null,null,null)
D.efl=new A.E("Praticar",null,null,null,null,null,null,null,null,null,null)
D.eio=new A.E("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.ejK=new A.E("Nenhuma base legal foi citada nesta resposta.",null,H.bS,null,null,null,null,null,null,null,null)
D.ekf=new A.E("Personalizar...",null,B2.t8,null,null,null,null,null,null,null,null)
D.e2U=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,23,B.ao,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emZ=new A.E("Como posso ajudar hoje?",null,D.e2U,B.I,null,null,null,null,null,null,null)
D.f42=new A.z("chat-juridico-voltar",x.O)
D.f4A=new A.z("chat-juridico-horizonte-eventos",x.O)
D.f8F=new A.z("chat-juridico-buraco-negro",x.O)
D.f8L=new A.z("chat-praticar-tema",x.O)
D.ayM=new A.z("chat-juridico-microfone",x.O)
D.f94=new A.z("chat-juridico-campo",x.O)
D.f9T=new A.z("chat-anexo-disparar",x.O)
D.fao=new A.z("chat-menu-conversas",x.O)
D.fbr=new A.z("chat-juridico-tela-dedicada",x.O)
D.fbX=new A.z("chat-nova-conversa",x.O)
D.fcD=new A.z("chat-analise-tempo-real-selo",x.O)
D.fcL=new A.z("chat-praticar-salvar",x.O)
D.fd7=new A.z("chat-juridico-enviar",x.O)
D.fdx=new A.z("chat-praticar-gerar",x.O)
D.fdI=new A.z("chat-praticar",x.O)
D.fgV=new C.afb(null)
D.fkt=new C.ahQ(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eZk","ehu",()=>A.S("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["VO4sawDqig8Yp+ljOzmwHoibV/s="]=a.current})($__dart_deferred_initializers__);