((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,U,Ab,Ac,Ad,Ae,Af,L,Ag,H,Ah,Ai,Aj,Ak,Al,Am,V,An,Ao,I,Ap,Aq,M,N,Ar,As,At,W,Au,Av,Aw,X,Ax,Ay,Y,Az,AA,Z,AB,G,A_,O,AC,C={
aqZ(d){if(d.length===0)return d
return A.fW(d,A.S("[A-Za-z]+",!0,!1,!1,!1),new C.dMA(),null)},
eqt(d){var w,v,u,t,s=null
if(typeof d=="string"&&B.b.q(d).length!==0)return new C.xD(B.b.q(d),s)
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
return new C.xD(w,t.length===0?s:t)}return s},
aqI(d,e){return C.eMD(d,e)},
eMD(c3,c4){var w=0,v=A.l(x.m),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$aqI=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:c2=$.b_().b
c2===$&&A.f()
q=c2.gaL().e.a
if(q==null)throw A.y(D.aQd)
c2=c3.length
a6=c2>12?B.c.fg(c3,c2-12):c3
c2=x.N
a7=x.z
a8=x.t
a9=A.a([A.a5(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\nAn\xe1lise em tempo real sempre ligada: use informa\xe7\xf5es jur\xeddicas atualizadas e jurisprud\xeancia recente quando forem pertinentes, sem inventar julgado, s\xfamula ou fonte.\nREGRAS DE ESTILO E FORMATO:\n- Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, por exemplo subtra\xe7\xe3o, viol\xeancia, amea\xe7a, c\xf3digo, n\xfamero, dispon\xedvel e \xe9. Nunca responda sem acentos, mesmo se a pergunta ou o hist\xf3rico vierem sem acentos.\n- Nunca use negrito, nem com ** nem com __. Corpo e t\xedtulos em peso normal.\n- Organize em blocos curtos com estes t\xedtulos, nesta ordem, omitindo bloco que n\xe3o se aplicar: ## Resposta direta, ## Fundamento legal, ## Tabela, ## Exemplo pr\xe1tico, ## Pegadinha, ## Resumo para guardar, ## Base legal e fontes.\n- Resposta direta com no m\xe1ximo 3 frases. Fundamento legal cita artigo e lei com exatid\xe3o. Tabela s\xf3 quando comparar ou listar requisitos, em Markdown GFM, cada linha em sua pr\xf3pria linha, c\xe9lulas curtas. Exemplo pr\xe1tico concreto e curto. Pegadinha s\xf3 confus\xe3o real comum. Resumo para guardar em 1 frase.\n- Em Base legal e fontes liste s\xf3 artigos, leis e refer\xeancias oficiais realmente usados, com link oficial quando souber o endere\xe7o exato. N\xe3o invente fonte consultada."],c2,a7)],a8)
for(b0=a6.length,b1=0;b1<a6.length;a6.length===b0||(0,A.I)(a6),++b1){b2=a6[b1]
b3=b2.r
b4=b2.b
if(b3!=null){b5=b2.c
b6=b3.c
a9.push(A.a5(["role",b4,"content",A.a([A.a5(["type","text","text",b5.length===0?"[Arquivo Anexado: "+b6+"]":b5+"\n\n[Arquivo Anexado: "+b6+"]"],c2,c2),C.edU(b3)],a8)],c2,a7))}else a9.push(A.a5(["role",b4,"content",b2.c],c2,a7))}p=a9
b7=A.ar6()
o=b7==null?new A.zT(A.a([],x.X)):b7
t=3
b8=A.aBI("POST",A.d6("https://api-estudos.direitoprime.com.br/functions/v1/assistente-juridica",0,null))
b8.r.v(0,A.a5(["Content-Type","application/json","apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3NTUxMjk0LCJleHAiOjIxMTI5MTEyOTR9.b0n8MAeImj4L33wzi7E4eNGkjAhlVZg0PnIcRTIKcaI","Authorization","Bearer "+q.c],c2,c2))
n=A.c9(A1.dH6(p,"chat"),c2,a7)
J.bn(n,"stream",!0)
b8.svU(0,B.R.bh(n,null))
m=b8
w=6
return A.b(J.dZf(o,m).aF(0,Aj.D7),$async$aqI)
case 6:l=c7
if(l.b===403)throw A.y(D.aQg)
if(l.b===429)throw A.y(D.aQf)
if(l.b>=400)throw A.y(D.aQe)
k=""
j=""
n=l.w
n=new A.v5(A.cw(B.o8.pj(n),"stream",x.K))
t=7
c2=x.f,a7=x.j
case 10:w=12
return A.b(n.t(),$async$aqI)
case 12:if(!c7){w=11
break}i=n.gC(0)
j=J.b0j(j,i)
a8=j
a9=J.P(a8)
b0=a9.gD(a8)
if(0>b0)A.aF(A.fy(0,0,a9.gD(a8),null,null))
if(!A.dD(a8,"data:",0)){w=10
break}h=J.MK(j,"\n")
j=J.dZe(h)
for(a8=h,a9=a8.length,b1=0;b1<a8.length;a8.length===a9||(0,A.I)(a8),++b1){g=a8[b1]
f=J.x9(g)
if(!J.zF(f,"data:"))continue
e=B.b.q(J.a45(f,5))
if(J.B(e,"[DONE]")||J.aq(e)===0)continue
try{d=B.R.bu(0,e,null)
if(c2.b(d)){a0=J.w(d,"choices")
if(a7.b(a0)&&J.cf(a0)&&c2.b(J.eK(a0))){b9=J.w(c2.a(J.eK(a0)),"delta")
a1=b9==null?J.w(c2.a(J.eK(a0)),"message"):b9
if(c2.b(a1)){b0=J.w(a1,"content")
a2=A.n(b0==null?"":b0)
if(J.aq(a2)!==0){k=J.b0j(k,a2)
c4.$1(C.aqZ(k))}}}}}catch(c5){}}w=10
break
case 11:r.push(9)
w=8
break
case 7:r=[3]
case 8:t=3
w=13
return A.b(n.T(0),$async$aqI)
case 13:w=r.pop()
break
case 9:if(J.x9(k).length===0&&J.x9(j).length!==0){try{a3=B.R.bu(0,j,null)
n=x.f
if(n.b(a3)){a4=J.w(a3,"choices")
if(x.j.b(a4)&&J.cf(a4)&&n.b(J.eK(a4))){a5=J.w(n.a(J.eK(a4)),"message")
if(n.b(a5)){n=J.w(a5,"content")
k=A.n(n==null?"":n)}}if(J.aq(k)===0){n=J.w(a3,"reply")
if(n==null)n=J.w(a3,"answer")
if(n==null)n=J.w(a3,"text")
k=A.n(n==null?"":n)}}}catch(c5){c1=j
k=c1}if(J.x9(k).length!==0)c4.$1(C.aqZ(J.x9(k)))}if(J.x9(k).length===0)throw A.y(D.aQc)
n=C.aqZ(J.x9(k))
u=new C.aBM(n,D.FM)
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
J.a43(o)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aqI,v)},
edw(d){var w,v=B.c.gam(d.toLowerCase().split("."))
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
edU(d){var w,v=d.a
if(B.b.O(v,"image/")){w=x.N
return A.a5(["type","image_url","image_url",A.a5(["url","data:"+v+";base64,"+d.b],w,w)],w,x.z)}if(B.b.O(v,"audio/")){v=B.c.gam(v.split("/"))
w=x.N
return A.a5(["type","input_audio","input_audio",A.a5(["data",d.b,"format",A.a6(v,"mpeg","mp3")],w,w)],w,x.z)}w=x.N
return A.a5(["type","file","file",A.a5(["filename",d.c,"file_data","data:"+v+";base64,"+d.b],w,w)],w,x.z)},
eQR(d,e){var w,v,u=A.S("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).bo(d),t=A.S("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).bo(d),s=u==null?null:u.b[1],r=B.b.q(s==null?B.c.gN(d.split("\n")):s)
if(t==null)w=D.Qj
else{s=new A.ab(A.a(t.b[1].split("|"),x.s),new C.dMl(),x.e).bE(0,new C.dMm())
s=A.kB(s,4,s.$ti.i("J.E"))
w=A.G(s,A.N(s).i("J.E"))}if(r.length===0)s=B.b.O(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else s=C.aqZ(r)
if(w.length===0)v=D.Qj
else{v=A.a2(w).i("ab<1,c>")
v=A.G(new A.ab(w,C.eLf(),v),v.i("at.E"))}return new C.J7(!1,s,v)},
es2(d){var w,v,u,t,s,r,q,p,o,n=null,m="user"
if(!x.f.b(d))return n
w=J.P(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return n
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.aj(s);v.t();){r=C.eqt(v.gC(v))
if(r!=null)t.push(r)}v=J.B(w.h(d,"role"),m)
q=w.h(d,"id")
q=A.n(q==null?"":q)
p=J.B(w.h(d,"role"),m)?m:"assistant"
v=!v?C.aqZ(u):u
o=A.c7(w.h(d,"createdAt"))
o=o==null?n:B.l.a8(o)
if(o==null)o=0
w=w.h(d,"attachmentName")
return new C.uo(q,p,v,o,t,n,n,w==null?n:J.a1(w))},
enP(d){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=A.a([],x.T)
v=J.P(d)
u=v.h(d,"messages")
if(x.j.b(u))for(t=J.aj(u);t.t();){s=C.es2(t.gC(t))
if(s!=null)w.push(s)}if(w.length===0)return null
t=v.h(d,"id")
t=A.n(t==null?"":t)
r=v.h(d,"title")
r=A.n(r==null?"Conversa":r)
v=A.c7(v.h(d,"updatedAt"))
v=v==null?null:B.l.a8(v)
return new C.rz(t,r,w,v==null?0:v)},
dE_(d){return C.eJC(d)},
eJC(a2){var w=0,v=A.l(x.d),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dE_=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dE0(a2)
a0=$.b_().b
a0===$&&A.f()
r=a0
q=r.gaL().e.a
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
return A.b(a0.kd("assistente-juridica",A1.dH6(A.a([A.a5(["role","user","content",A.a([A.a5(["type","text","text",p],h,h),C.edU(a2)],f)],h,x.z)],f),"chat_anexo"),g).aF(0,B.nq),$async$dE_)
case 7:o=a5
n=o.a
if(typeof n=="string")try{n=B.R.bu(0,n,null)}catch(a3){m=A.a0(a3)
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
break}a0=C.eQR(k,a2)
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
return A.k($async$dE_,v)},
MF(){var w=0,v=A.l(x.G),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$MF=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.b_().b
h===$&&A.f()
r=h
h=r.gaL().e.a
q=h==null?null:h.r
if(q==null){u=D.aAi
w=1
break}if(A.tC(q.z)){u=D.JP
w=1
break}t=4
h={}
p=null
t=8
w=11
return A.b(r.a0("profiles").az(0,"is_premium, plano").a9("id",q.a).eq().aF(0,B.bf),$async$MF)
case 11:p=a0
t=4
w=10
break
case 8:t=7
g=s.pop()
k=r.a0("profiles").az(0,"is_premium")
w=12
return A.b(k.a9("id",q.a).eq().aF(0,B.bf),$async$MF)
case 12:p=a0
w=10
break
case 7:w=4
break
case 10:k=q.z
j=p
j=A.dOf(j==null?null:J.w(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.w(i,"plano")
i=i==null?null:J.a1(i)}if(A.tC(k)||j||A.dWJ(i)){u=D.JP
w=1
break}o=new A.aK(Date.now(),0,!1).cK().c4()
k=h.a=!1
n=new C.dOg(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",B.Fe),$async$MF)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",B.Fv),$async$MF)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cQ2),$async$MF)
case 19:case 17:case 14:m=a0
if(m){u=D.JP
w=1
break}h=h.a?null:k
u=new C.MO(!0,h)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=D.aAj
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$MF,v)},
euY(d,e,f){var w=null,v=e?B.a_:B.a_7,u=e?B.a_:D.b1i,t=A.a([],x.a),s=$.b9,r=x.i,q=x.h,p=A.nh(B.hi),o=A.a([],x.J),n=$.aD(),m=$.b9
return new C.aBV(new C.bBe(d),new C.bBf(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.au(x.g),new A.c8(w,x.C),new A.c8(w,x.B),new A.qJ(),w,0,new A.bC(new A.aT(s,r),q),p,o,w,f,new A.eh(w,n),new A.bC(new A.aT(m,r),q),new A.bC(new A.aT(m,r),q))},
eJj(d,e,f){return A.ad(d,!0).ai(C.euY(new C.dDn(f,e),A.ac(d,B.aw,x.w).w.ax,D.dGX))},
e4S(d,e,f){return new C.BD(f,e,d,null)},
dMA:function dMA(){},
xD:function xD(d,e){this.a=d
this.b=e},
MS:function MS(d,e,f){this.a=d
this.b=e
this.c=f},
J7:function J7(d,e,f){this.a=d
this.b=e
this.c=f},
dMl:function dMl(){},
dMm:function dMm(){},
uo:function uo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
boL:function boL(){},
rz:function rz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8q:function b8q(){},
aBM:function aBM(d,e){this.a=d
this.b=e},
MO:function MO(d,e){this.a=d
this.b=e},
Db:function Db(d){this.a=d},
dE0:function dE0(d){this.a=d},
dOg:function dOg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a9c:function a9c(d,e){this.c=d
this.a=e},
aNo:function aNo(d){this.d=d
this.c=this.a=null},
cjU:function cjU(d,e){this.a=d
this.b=e},
cjV:function cjV(d,e){this.a=d
this.b=e},
cjT:function cjT(){},
cjW:function cjW(){},
cjX:function cjX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBV:function aBV(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.hl=d
_.lf=e
_.kF=f
_.mv=g
_.lT=h
_.eJ=i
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
_.no$=v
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
bBe:function bBe(d){this.a=d},
bBf:function bBf(d){this.a=d},
dDn:function dDn(d,e){this.a=d
this.b=e},
BD:function BD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amg:function amg(d,e,f,g,h){var _=this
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
cUs:function cUs(d,e){this.a=d
this.b=e},
cUq:function cUq(){},
cUr:function cUr(d,e){this.a=d
this.b=e},
cV_:function cV_(d){this.a=d},
cV0:function cV0(){},
cUu:function cUu(d){this.a=d},
cUV:function cUV(d){this.a=d},
cTY:function cTY(d,e){this.a=d
this.b=e},
cUA:function cUA(d,e){this.a=d
this.b=e},
cUz:function cUz(d){this.a=d},
cUB:function cUB(){},
cUF:function cUF(d,e,f){this.a=d
this.b=e
this.c=f},
cUG:function cUG(){},
cUK:function cUK(d,e){this.a=d
this.b=e},
cUM:function cUM(d,e,f){this.a=d
this.b=e
this.c=f},
cUL:function cUL(d){this.a=d},
cUH:function cUH(d,e,f){this.a=d
this.b=e
this.c=f},
cUE:function cUE(d){this.a=d},
cUI:function cUI(d,e,f){this.a=d
this.b=e
this.c=f},
cUJ:function cUJ(d){this.a=d},
cU7:function cU7(d){this.a=d},
cU6:function cU6(d,e,f){this.a=d
this.b=e
this.c=f},
cUv:function cUv(d,e){this.a=d
this.b=e},
cUw:function cUw(d,e){this.a=d
this.b=e},
cUD:function cUD(d){this.a=d},
cUO:function cUO(d){this.a=d},
cUP:function cUP(d,e,f){this.a=d
this.b=e
this.c=f},
cUS:function cUS(d){this.a=d},
cUR:function cUR(d){this.a=d},
cUQ:function cUQ(d){this.a=d},
cUN:function cUN(d){this.a=d},
cUT:function cUT(d){this.a=d},
cUU:function cUU(d){this.a=d},
cUY:function cUY(d,e){this.a=d
this.b=e},
cUZ:function cUZ(d,e){this.a=d
this.b=e},
cUX:function cUX(d,e){this.a=d
this.b=e},
cUW:function cUW(d,e,f){this.a=d
this.b=e
this.c=f},
cU3:function cU3(){},
cU2:function cU2(d){this.a=d},
cU1:function cU1(d){this.a=d},
cUt:function cUt(){},
cV1:function cV1(d){this.a=d},
cUd:function cUd(d,e){this.a=d
this.b=e},
cUy:function cUy(d,e){this.a=d
this.b=e},
cUx:function cUx(d,e){this.a=d
this.b=e},
cU9:function cU9(d,e){this.a=d
this.b=e},
cUa:function cUa(d,e){this.a=d
this.b=e},
cUb:function cUb(d){this.a=d},
cU8:function cU8(d){this.a=d},
cUc:function cUc(d,e){this.a=d
this.b=e},
cUC:function cUC(){},
cU4:function cU4(d){this.a=d},
cU5:function cU5(d,e,f){this.a=d
this.b=e
this.c=f},
cU0:function cU0(d,e){this.a=d
this.b=e},
cTZ:function cTZ(d){this.a=d},
cU_:function cU_(d){this.a=d},
cUj:function cUj(d){this.a=d},
cUi:function cUi(d){this.a=d},
cUk:function cUk(d,e){this.a=d
this.b=e},
cUh:function cUh(d,e){this.a=d
this.b=e},
cUl:function cUl(d){this.a=d},
cUg:function cUg(d){this.a=d},
cUm:function cUm(d){this.a=d},
cUf:function cUf(d){this.a=d},
cUn:function cUn(d){this.a=d},
cUe:function cUe(){},
cUo:function cUo(d){this.a=d},
cUp:function cUp(d){this.a=d},
Tv:function Tv(d,e){this.c=d
this.a=e},
ame:function ame(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
cSB:function cSB(){},
cSC:function cSC(d){this.a=d},
cSD:function cSD(d,e){this.a=d
this.b=e},
cSE:function cSE(d){this.a=d},
cSF:function cSF(d){this.a=d},
cSG:function cSG(d){this.a=d},
cSH:function cSH(d){this.a=d},
cSI:function cSI(d){this.a=d},
afm:function afm(d){this.a=d},
afn:function afn(d,e){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
bXI:function bXI(d,e){this.a=d
this.b=e},
bXG:function bXG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bXH:function bXH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ai_:function ai_(d){this.a=d},
aMi:function aMi(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.cl$=d
_.au$=e
_.c=_.a=null},
cgW:function cgW(d){this.a=d},
cgV:function cgV(d){this.a=d},
cgS:function cgS(d){this.a=d},
cgT:function cgT(d){this.a=d},
cgU:function cgU(d,e){this.a=d
this.b=e},
aGg:function aGg(d){this.a=d},
bUR:function bUR(){},
aJB:function aJB(d,e,f){this.b=d
this.c=e
this.a=f},
aou:function aou(){},
aoZ:function aoZ(){},
e1C(d){var w,v,u,t,s,r,q,p,o,n="flashcard"
if(!x.f.b(d))return null
w=J.P(d)
v=w.h(d,"pergunta")
u=B.b.q(A.n(v==null?"":v))
if(u.length===0)return null
v=w.h(d,"id")
v=A.n(v==null?"":v)
t=J.B(w.h(d,"tipo"),n)?n:"questao"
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
aZ1(d){var w,v=A.S("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a6(d.toLowerCase(),v,"a")
w=A.S("[\xe9\xea]",!0,!1,!1,!1)
v=A.a6(v,w,"e")
v=A.a6(v,"\xed","i")
w=A.S("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a6(v,w,"o")
v=A.a6(v,"\xfa","u")
return A.a6(v,"\xe7","c")},
eTV(d){var w,v,u,t,s=A.a([],x.s)
for(w=B.b.dt(C.aZ1(d),A.S("[^a-z0-9]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(t.length<3||D.dL8.k(0,t))continue
if(!B.c.k(s,t))s.push(t)}return A.c3(s,0,A.cw(5,"count",x.S),x.N).bp(0)},
dBS(d,e,f){var w,v,u,t,s=C.aZ1(new A.ab(f,new C.dBT(d),A.a2(f).i("ab<1,c>")).a3(0," "))
for(w=e.length,v=0,u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=e[u]
if(A.dD(s,t,0))++v}return v},
b_f(d,e,f,g,h){return C.eNM(d,e,f,g,h)},
eNM(c1,c2,c3,c4,c5){var w=0,v=A.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$b_f=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:b8=C.eTV(c5)
if(b8.length===0){u=D.abW
w=1
break}g=$.b_().b
g===$&&A.f()
r=g
f=A.a([],x.r)
e=c4&&c2?B.l.f9(c3/2):c3
w=c4?3:4
break
case 3:g=x.N
q=A.H(g,x.P)
d=b8.length,a0=x.z,a1=0
case 5:if(!(a1<b8.length)){w=7
break}p=b8[a1]
a2=0
case 8:if(!(a2<4)){w=10
break}o=D.Qk[a2]
t=12
a3=r.a0("questoes").az(0,"id,disciplina,assunto,tema_central,nivel,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,correct_comment,base_legal")
a4=A.a6(p,"\\","\\\\")
a4=A.a6(a4,"%","\\%")
a4=a3.eR(a3.eU(o,"ilike."+("%"+A.a6(a4,"_","\\_")+"%")))
w=15
return A.b(new A.lc(a4.a,a4.b,A.h7("supabase.postgrest"),a3.$ti).bA(60).aF(0,B.eW),$async$b_f)
case 15:n=c7
for(a3=J.aj(n);a3.t();){m=a3.gC(a3)
J.bn(q,A.n(J.w(m,"id")),A.bR(m,g,a0))}t=2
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
B.c.b9(a6,new C.dIG(c1,b8))
for(g=A.c3(a6,0,A.cw(e,"count",x.S),A.a2(a6).c),d=g.$ti,g=new A.bk(g,g.gD(0),d.i("bk<at.E>")),a0=x.U,a3=x.s,d=d.i("at.E");g.t();){a4=g.d
if(a4==null)a4=d.a(a4)
a7=A.a([],a3)
for(a8=J.P(a4),a1=0;a1<5;++a1){a9="alt_"+AV.Pk[a1]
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
b3=new A.R(b3,new C.dIH(),a0).a3(0,"\n")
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
break}j=D.Qr[a2]
t=25
a3=r.a0("flashcards_cards").az(0,"id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica")
a4=A.a6(k,"\\","\\\\")
a4=A.a6(a4,"%","\\%")
a4=a3.eR(a3.eU(j,"ilike."+("%"+A.a6(a4,"_","\\_")+"%")))
w=28
return A.b(new A.lc(a4.a,a4.b,A.h7("supabase.postgrest"),a3.$ti).bA(60).aF(0,B.eW),$async$b_f)
case 28:i=c7
for(a3=J.aj(i);a3.t();){h=a3.gC(a3)
J.bn(l,A.n(J.w(h,"id")),A.bR(h,g,a0))}t=2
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
B.c.b9(b5,new C.dII(b8))
for(g=A.c3(b5,0,A.cw(e,"count",x.S),A.a2(b5).c),d=g.$ti,g=new A.bk(g,g.gD(0),d.i("bk<at.E>")),a0=x.s,d=d.i("at.E");g.t();){a3=g.d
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
f.push(new C.pv(a7,"flashcard",b6,B.t,-1,b7,a8,A.n(a3==null?c5:a3)))}case 17:u=A.c3(f,0,A.cw(c3,"count",x.S),x.c).bp(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$b_f,v)},
pv:function pv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dBT:function dBT(d){this.a=d},
dIG:function dIG(d,e){this.a=d
this.b=e},
dIJ:function dIJ(d){this.a=d},
dIH:function dIH(){},
dII:function dII(d){this.a=d},
a5m:function a5m(d,e){this.c=d
this.a=e},
aH8:function aH8(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
bX4:function bX4(d){this.a=d},
Of:function Of(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahx:function ahx(d,e,f,g,h){var _=this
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
cdS:function cdS(d){this.a=d},
cdT:function cdT(d){this.a=d},
cdU:function cdU(){},
cdV:function cdV(d,e){this.a=d
this.b=e},
cdW:function cdW(d){this.a=d},
cdX:function cdX(d){this.a=d},
ce1:function ce1(d){this.a=d},
ce2:function ce2(){},
ce3:function ce3(){},
ce4:function ce4(){},
ce5:function ce5(){},
ce6:function ce6(d){this.a=d},
ce7:function ce7(d){this.a=d},
cdR:function cdR(d){this.a=d},
ced:function ced(d){this.a=d},
cee:function cee(d){this.a=d},
cec:function cec(d){this.a=d},
cef:function cef(d){this.a=d},
ceb:function ceb(d){this.a=d},
ceg:function ceg(d){this.a=d},
cea:function cea(d){this.a=d},
ceh:function ceh(d,e){this.a=d
this.b=e},
ce9:function ce9(d,e){this.a=d
this.b=e},
cei:function cei(d,e){this.a=d
this.b=e},
ce8:function ce8(d,e){this.a=d
this.b=e},
ce_:function ce_(d,e,f){this.a=d
this.b=e
this.c=f},
cdZ:function cdZ(d,e,f){this.a=d
this.b=e
this.c=f},
ce0:function ce0(d,e){this.a=d
this.b=e},
cdY:function cdY(d,e){this.a=d
this.b=e},
aoo:function aoo(){},
avX:function avX(d){this.a=d},
acf(d,e){var w=null
return new T.Z6(w,d,e,w,w,w)}},D,AD,A0,AE,P,Q,A1,AF,AG,AH,A2,R,A3,AI,AJ,AK,AL,AM,F,AN,AO,AP,AQ,AR,A4,S,E,A5,A6,AS,AT,AU,A7,A8,AV,AW,K,AX,AY,AZ,B_,B0,B1,A9,B2,T,Aa
J=c[1]
A=c[0]
B=c[2]
U=c[241]
Ab=c[543]
Ac=c[561]
Ad=c[540]
Ae=c[510]
Af=c[537]
L=c[246]
Ag=c[534]
H=c[361]
Ah=c[550]
Ai=c[571]
Aj=c[577]
Ak=c[306]
Al=c[535]
Am=c[242]
V=c[552]
An=c[555]
Ao=c[243]
I=c[213]
Ap=c[553]
Aq=c[569]
M=c[266]
N=c[551]
Ar=c[576]
As=c[474]
At=c[554]
W=c[279]
Au=c[389]
Av=c[542]
Aw=c[544]
X=c[366]
Ax=c[558]
Ay=c[280]
Y=c[455]
Az=c[572]
AA=c[491]
Z=c[228]
AB=c[545]
G=c[186]
A_=c[440]
O=c[309]
AC=c[536]
C=a.updateHolder(c[28],C)
D=c[533]
AD=c[563]
A0=c[170]
AE=c[202]
P=c[87]
Q=c[539]
A1=c[139]
AF=c[433]
AG=c[564]
AH=c[369]
A2=c[565]
R=c[559]
A3=c[156]
AI=c[268]
AJ=c[575]
AK=c[541]
AL=c[538]
AM=c[566]
F=c[508]
AN=c[573]
AO=c[220]
AP=c[473]
AQ=c[516]
AR=c[574]
A4=c[549]
S=c[194]
E=c[527]
A5=c[278]
A6=c[448]
AS=c[514]
AT=c[546]
AU=c[562]
A7=c[547]
A8=c[548]
AV=c[578]
AW=c[570]
K=c[556]
AX=c[557]
AY=c[521]
AZ=c[560]
B_=c[567]
B0=c[568]
B1=c[405]
A9=c[320]
B2=c[304]
T=c[231]
Aa=c[277]
C.xD.prototype={
aE(){return A.a5(["rotulo",this.a,"url",this.b],x.N,x.z)}}
C.MS.prototype={}
C.J7.prototype={}
C.uo.prototype={
aE(){var w,v,u,t=this,s=A.H(x.N,x.z)
s.m(0,"id",t.a)
s.m(0,"role",t.b)
s.m(0,"content",t.c)
s.m(0,"createdAt",t.d)
w=t.e
if(w.length!==0){v=A.a2(w).i("ab<1,V<c,@>>")
w=A.G(new A.ab(w,new C.boL(),v),v.i("at.E"))
s.m(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.m(0,"attachmentName",v?t.r.c:w)
return s}}
C.rz.prototype={
aE(){var w=this,v=w.d,u=B.b.Z(new A.aK(A.iu(v,0),0,!1).c4(),0,10),t=w.c,s=A.a2(t).i("ab<1,V<c,@>>")
t=A.G(new A.ab(t,new C.b8q(),s),s.i("at.E"))
return A.a5(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)},
gaq(){return this.b}}
C.aBM.prototype={}
C.MO.prototype={}
C.Db.prototype={
n(d){return this.a},
$ibw:1}
C.a9c.prototype={
K(){return new C.aNo(A.a([],x.k))}}
C.aNo.prototype={
p(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.db
if(s!=null){s.T(0)
t.db=null}t.nM()}this.a5()},
Ok(d){return this.b81(d)},
b81(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p
var $async$Ok=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jA(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iW(q,B.ec,null),$async$Ok)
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
return A.k($async$Ok,v)},
HQ(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=this.d,v=e.r,u=d;u.length!==0;){t=$.eib().bo(u)
if(t==null){m.push(new A.bm(u,n,n,B.a3,n,n,n,n,n,n,e))
break}s=t.b
r=s.index
if(r>0){q=B.b.Z(u,0,r)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,e))}if(s[1]!=null){q=s[2]
q.toString
p=A.By(A.p8(),n,-1,-1,n)
p.ae=new C.cjU(this,q)
w.push(p)
q=s[1]
o=q
o.toString
q=B.b.q(o).length===0?"Abrir link":q
o=e.Tp(Y.qu,B.kV)
m.push(new A.bm(q,n,p,B.iV,n,n,n,n,n,n,o))}else{q=s[3]
if(q!=null||s[4]!=null){q=q
if(q==null)q=s[4]
o=e.a5O(B.p)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[5]
if(q!=null){o=e.aPf(B.t3)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[6]
if(q!=null||s[7]!=null){q=q
if(q==null)q=s[7]
o=e.JW(B.bA)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[8]
if(q!=null){o=e.bZ1(F.ev,B.bs,"monospace",(v==null?16:v)-2,B.p)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[9]
if(q!=null){q=q
q.toString
p=A.By(A.p8(),n,-1,-1,n)
p.ae=new C.cjV(this,q)
w.push(p)
o=e.Tp(Y.qu,B.kV)
m.push(new A.bm(q,n,p,B.iV,n,n,n,n,n,n,o))}}}}}}u=B.b.aA(u,r+s[0].length)}return m},
axI(d){var w=B.b.q(d),v=x.e
w=A.G(new A.ab(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cjT(),v),v.i("at.E"))
return w},
A(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="|"
b1.a.toString
w=D.e5u.ck(B.f)
v=w.r
if(v==null)v=16
u=A.cA(b4,B.bv)
u=u==null?b2:u.gc_()
t=(u==null?B.aT:u).aW(0,1)
s=B.l.U(24*t,24,40)
u=b1.a.c
r=A.fW(A.a6(u,"\r\n","\n"),A.S("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.cjW(),b2).split("\n")
u=x.p
q=A.a([],u)
for(p=v+1,o=v+3,n=v-2,m=x.s,l=x.E,k=0;j=r.length,k<j;){i=r[k]
h=B.b.q(i)
if(h.length===0){++k
continue}g=!1
if(B.b.O(h,b3))if(B.b.cJ(h,b3)){g=i.length
if(1>g)A.aF(A.fy(1,0,g,b2,b2))
g=A.dD(i,b3,1)}f=!1
if(g){g=k+1
if(g<j){g=r[g]
f=A.S("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
g=B.b.q(g)
g=f.b.test(g)}else g=f}else g=f
if(g){e=b1.axI(i)
k+=2
d=A.a([],l)
for(;;){g=!1
if(k<j){f=r[k]
a0=B.b.q(f)
if(B.b.O(a0,b3))if(B.b.cJ(a0,b3)){g=f.length
if(1>g)A.aF(A.fy(1,0,g,b2,b2))
g=A.dD(f,b3,1)}}if(!g)break
d.push(b1.axI(r[k]));++k}a1=new A.as(B.a0,1,B.D,-1)
j=new A.ap(12,12)
g=new A.ap(12,12)
q.push(A.r(b2,new A.tV(new A.ay(g,g,g,g),B.a1,new A.pw(new C.cjX(b1,e,t,w,v,d),b2),b2),B.h,b2,b2,new A.u(b2,b2,new A.bq(a1,a1,a1,a1),new A.ay(j,j,j,j),b2,b2,B.k),b2,b2,b2,A9.jO,b2,b2,b2,b2))
continue}if(B.b.O(h,"```")){a2=A.a([],m);++k
for(;;){if(!(k<j&&!B.b.O(B.b.q(r[k]),"```")))break
a2.push(r[k]);++k}++k
a1=new A.as(B.a0,1,B.D,-1)
j=new A.ap(12,12)
q.push(A.r(b2,T.jo(B.c.a3(a2,"\n"),b2,b2,w.bYW(B.bs,"monospace",n,B.p),b2),B.h,b2,b2,new A.u(F.ev,b2,new A.bq(a1,a1,a1,a1),new A.ay(j,j,j,j),b2,b2,B.k),b2,b2,b2,A9.jO,B.bb,b2,b2,1/0))
continue}a3=A.S("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).bo(h)
if(a3!=null){j=a3.b
a4=j[1].length
j=j[2]
j.toString
g=A.S("^[0-9]+[.)]\\s*",!0,!1,!1,!1)
a5=A.a6(j,g,"")
a6=a5.toLowerCase()
A:{j=!1
j=A.dD(a6,"resposta direta",0)
if(j){j=Ak.uV
break A}j=!1
if(!A.dD(a6,"fundamento",0))j=A.dD(a6,"base legal",0)
else j=!0
if(j){j=B.aK
break A}j=!1
j=A.dD(a6,"tabela",0)
if(j){j=B.Ow
break A}j=!1
j=A.dD(a6,"exemplo",0)
if(j){j=B.kA
break A}j=!1
j=A.dD(a6,"pegadinha",0)
if(j){j=Ag.nD
break A}j=!1
j=A.dD(a6,"resumo",0)
if(j){j=B.cW
break A}j=B.ft
break A}j=A.al(j,B.o,b2,b2,b2,19)
g=w.amy(a4===1?o:p,B.p)
f=b1.HQ(a5,g)
q.push(new A.C(Al.y4,new A.aV(B.F,B.d,B.e,B.j,b2,B.i,b2,0,A.a([j,B.O,new A.aO(1,B.P,C.acf(new A.bm(b2,f,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),b2)],u),b2),b2));++k
continue}a7=A.S("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).bo(h)
a8=A.S("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).bo(h)
j=a7==null
if(!j||a8!=null){a9=!j?"\u2022":A.n(a8.b[1])+"."
b0=j?b2:a7.b[1]
if(b0==null){j=a8.b[2]
j.toString
b0=j}j=A.d(a9,b2,b2,b2,b2,b2,w.aPz(B.o,v,B.p),b2,b2,b2)
g=b1.HQ(b0,w)
q.push(new A.C(D.b5w,new A.aV(B.F,B.d,B.e,B.n,b2,B.i,b2,0,A.a([new A.aa(s,b2,j,b2),new A.aO(1,B.P,C.acf(new A.bm(b2,g,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2)],u),b2),b2));++k
continue}if(B.b.O(h,"> ")){j=B.b.aA(h,2)
g=w.JW(B.bA)
j=b1.HQ(j,g)
q.push(A.r(b2,C.acf(new A.bm(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),B.h,b2,b2,D.aJC,b2,b2,b2,AC.ku,B.oU,b2,b2,b2));++k
continue}if(h==="---"||h==="***"){q.push(D.b0t);++k
continue}j=b1.HQ(h,w)
q.push(new A.C(AS.Mt,C.acf(new A.bm(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2));++k}return new Z.jv(A.x(q,B.n,b2,B.d,B.e,0,B.i),b2)}}
C.aBV.prototype={}
C.BD.prototype={
K(){var w=$.aD(),v=A.i9(0,!0,null,null),u=Date.now()
return new C.amg(new A.ci(B.aQ,w),v,""+1000*u+"-"+B.eS.kf(1073741824),A.a([],x.T),A.a([],x.A))}}
C.amg.prototype={
gaeX(){var w,v,u=this.ay
if(u===$){this.a.toString
w=$.b07()
v=new A0.W5(w)
u=this.ay=v}return u},
a2(){var w,v=this
v.a7()
w=A.G(D.cmO,x.N)
B.c.b0e(w)
w=A.c3(w,0,A.cw(4,"count",x.S),A.a2(w).c).bp(0)
v.x!==$&&A.c0()
v.x=w
v.d.sd1(0,v.a.c)
v.ZD()
v.a_4()},
b2(d){var w,v
this.be(d)
w=this.a.c
if(w!==d.c&&w.length!==0){v=this.d
v.sd1(0,w)
v.suE(A.te(B.as,v.a.a.length))}},
p(){var w,v=this
v.gaeX().hT()
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.a5()},
a_4(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$a_4=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.MF(),$async$a_4)
case 6:r=e
if(s.c!=null)s.l(new C.cUs(s,r))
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
return A.k($async$a_4,v)},
ZD(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$ZD=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$ZD)
case 7:q=e
p=A.bg(J.w(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.R.bu(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.aj(o);k.t();){m=k.gC(k)
l=C.enP(m)
if(l!=null)J.bh(n,l)}J.tJ(n,new C.cUq())
if(r.c!=null)r.l(new C.cUr(r,n))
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
return A.k($async$ZD,v)},
Iw(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Iw=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:l=r.r
if(l.length===0){w=1
break}p=B.c.gN(l).c
o=r.f
n=p.length>60?B.b.Z(p,0,60):p
l=A.G(l,x._)
l=A.a([new C.rz(o,n,l,Date.now())],x.A)
o=r.w
B.c.v(l,new A.R(o,new C.cV_(r),A.a2(o).i("R<1>")))
r.w=A.c3(l,0,A.cw(100,"count",x.S),x.I).bp(0)
t=4
w=7
return A.b(A.bj(),$async$Iw)
case 7:q=e
l=r.w
o=A.a2(l).i("ab<1,V<c,@>>")
l=A.G(new A.ab(l,new C.cV0(),o),o.i("at.E"))
w=8
return A.b(q.aP("String","chat_juridico_hist_v2",B.R.bh(l,null)),$async$Iw)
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
a_n(){$.aJ.p1$.push(new C.cUu(this))},
xP(d){var w=null,v=this.c.a_(x.q).f
v.a7A()
v.aK(A.cI(w,w,w,B.y,B.wi,B.v,w,A.d(d,w,w,w,w,w,B.bz,w,w,w),w,B.a9,w,w,w,D.b32,w,w,w,new A.bd(A.p(12),B.bn),w,w))},
akx(){var w=this.a.e
if(w!=null)w.$0()},
ahP(){this.l(new C.cUV(this))},
b8C(d){this.l(new C.cTY(this,d))
this.a_n()},
Pe(d){return this.bow(d)},
bow(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Pe=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.cUA(s,d))
if(d.a===s.f)s.ahP()
u=3
w=6
return A.b(A.bj(),$async$Pe)
case 6:r=f
o=s.w
n=A.a2(o).i("ab<1,V<c,@>>")
o=A.G(new A.ab(o,new C.cUB(),n),n.i("at.E"))
w=7
return A.b(r.aP("String","chat_juridico_hist_v2",B.R.bh(o,null)),$async$Pe)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.a0(l)
p=A.ak(l)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Pe,v)},
Qr(d){return this.bAT(d)},
aEZ(){return this.Qr(null)},
bAT(a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Qr=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:e=a1==null
d=B.b.q(e?q.d.a.a:a1)
if(J.aq(d)===0&&q.at==null||q.Q){w=1
break}k=q.as
j=k!=null
if(j&&!k.a){q.xP(y.f)
w=1
break}if(j&&k.b===!1){q.akx()
w=1
break}i=e?q.at:null
q.l(new C.cUF(q,d,i))
q.a_n()
q.Iw()
t=4
h={}
e=q.r
k=A.a2(e).i("R<1>")
e=A.G(new A.R(e,new C.cUG(),k),k.i("J.E"))
e.$flags=1
p=e
e=Date.now()
o=""+1000*e+"-"+B.eS.kf(1073741824)
n=new C.cUK(q,o)
h.a=null
q.a.toString
w=7
return A.b(C.aqI(p,n),$async$Qr)
case 7:g=a3
h.a=g
if(q.c==null){r=[1]
w=5
break}q.l(new C.cUH(h,q,o))
r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
m=A.a0(a0)
if(q.c==null){r=[1]
w=5
break}l=m instanceof C.Db?m.a:y.g
q.l(new C.cUI(q,l,d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.cUJ(q))
q.Iw()
q.a_n()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qr,v)},
bbJ(){var w=this,v=null,u=w.as,t=u!=null
if(t&&u.b===!1){w.akx()
return}if(t&&!u.a){w.xP(y.f)
return}u=w.c
u.toString
A.dp(B.y,v,new C.cU7(w),v,u,!0,!0,!1,M.pz,v,v,!1,!1,x.H)},
Hl(d){return this.bo2(d)},
bo2(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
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
return A.b(r.RW(d),$async$Hl)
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
break}r.l(new C.cUv(m,r))
r.a.toString
w=12
return A.b(C.dE_(m.a),$async$Hl)
case 12:n=f
if(r.c!=null&&r.at===m.a)r.l(new C.cUw(r,n))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Hl,v)},
RW(d){return this.bMn(d)},
bMn(d){var w=0,v=A.l(x.D),u,t=this,s,r,q,p
var $async$RW=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.NL:B.b8k
w=3
return A.b(A3.be6(r?B.adZ:null,q),$async$RW)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.mG(),$async$RW)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.xP("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.MS(C.edw(r),B.lW.gjN().bF(s),r)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$RW,v)},
HC(){return this.bqp()},
bqp(){var w=0,v=A.l(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$HC=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
k=m
w=7
return A.b(P.dEE(),$async$HC)
case 7:q=k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
q=m.a=D.cti
w=6
break
case 3:w=2
break
case 6:w=J.bD(q)?8:9
break
case 8:w=10
return A.b(A3.be6(null,B.a1m),$async$HC)
case 10:o=e
if(o==null){u=null
w=1
break}w=11
return A.b(o.mG(),$async$HC)
case 11:n=e
if(n.length>8388608){if(r.c!=null)r.xP("Arquivo maior que 8MB")
u=null
w=1
break}m=o.a
u=new C.MS(C.edw(m),B.lW.gjN().bF(n),m)
w=1
break
case 9:q=r.c
if(q==null){u=null
w=1
break}m=A.bi(new C.cUD(m),null,x.l)
u=A.ad(q,!1).ai(m)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HC,v)},
a1M(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a1M=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch)r.CW=B.b.q(r.d.a.a)
q=new C.cUO(r)
t=4
w=7
return A.b(r.gaeX().vL(new C.cUQ(r),new C.cUR(q),new C.cUS(q)),$async$a1M)
case 7:if(r.c!=null)r.l(new C.cUT(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a0(m)
if(n instanceof A0.RN){p=n
if(r.c==null){w=1
break}r.l(new C.cUU(r))
p.toString
r.xP("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a1M,v)},
aGd(d){var w,v,u=null,t=x.p,s=A.a([D.b7M],t)
if(d!=null)s.push(A.b5(u,u,u,u,Af.OU,u,u,d,u,u,A.hM(u,F.ev,u,u,u,u,u,u,u,u,u,u,u,u,B.we,u,u,u,u,u),"Fechar",u))
s=A.r(u,A.M(s,B.j,u,B.d,B.e,0,u,u),B.h,u,u,AL.BC,u,u,u,u,O.e5,u,u,u)
w=L.d_(D.bto,D.fbF,Q.ax8,new C.cUY(this,d),A.bN(B.o,u,u,u,u,u,u,Ad.jW,u,u,new A.bd(A.p(12),B.A),u,u,u))
v=this.w.length
return A.r(u,A.cg(!0,A.x(A.a([s,new A.C(D.b3f,w,u),D.aAs,A.Z(v===0?D.df_:A.j2(!0,u,u,new C.cUZ(this,d),v,u,u,u,B.fc,u,u,B.B),1)],t),B.j,u,B.d,B.e,0,B.i),B.W,!0),B.h,u,u,AK.WB,u,1/0,D.fa4,u,u,u,u,300)},
bFl(){return this.aGd(null)},
b99(){var w=this.c
w.toString
AO.GN(B.C.j(0.5),!0,"Fechar conversas",w,new C.cU2(this),new C.cU3(),B.cM,x.H)},
blo(d){var w=new A.aK(A.iu(d,0),0,!1),v=new C.cUt()
return A.n(v.$1(A.d8(w)))+"/"+A.n(v.$1(A.cB(w)))+"/"+A.cH(w)},
A(d){var w,v,u=this,t=null,s=A.ac(d,B.T,x.w).w,r=x.p,q=A.a([u.bfV(d)],r),p=u.as
if(p!=null&&!p.a)q.push(u.boO(Av.a1V,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.as
if(p!=null&&p.b===!1)q.push(u.aAS(Ab.v6,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbQo()))
p=u.r.length
if(p===0&&!u.Q)p=u.boa()
else{w=u.Q?1:0
w=A.j2(!0,t,u.e,new C.cV1(u),p+w,t,t,B.Hx,B.ac,t,t,B.B)
p=w}q.push(A.Z(p,1))
q.push(u.bgr(d))
v=A.x(q,B.j,t,B.d,B.e,0,B.i)
return A.bx(t,B.L,s.a.a>=1024?A.M(A.a([u.bFl(),A.Z(v,1)],r),B.j,t,B.d,B.e,0,t,t):v,t,t,D.fb9)},
bfV(d){var w,v,u,t,s,r=this,q=null,p=x.w,o=A.ac(d,B.bt,p).w.r.b
p=A.ac(d,B.T,p).w
w=B.L.j(0.95)
v=B.a0.j(0.7)
u=B.o.j(0.15)
t=A.p(999)
s=x.p
t=A.a([new A.dL(new C.cUd(r,d),"Voltar",D.f3I),B.O,A.Z(A.aR(A.r(q,D.dI2,B.h,q,q,new A.u(u,q,A.ah(B.o,1),t,q,q,B.k),q,q,D.fcl,q,Aw.a_R,q,q,q),q,q,q),1)],s)
if(p.a.a<1024)B.c.v(t,A.a([B.O,r.awD("Conversas do Chat Jur\xeddico",B.yw,r.gb98()),B.O,r.awD("Nova conversa",D.boO,r.gbCx())],s))
return A.r(q,A.M(t,B.j,q,B.d,B.e,0,q,q),B.h,q,new A.aC(0,1/0,64+o,1/0),new A.u(w,q,new A.bq(B.A,B.A,new A.as(v,1,B.D,-1),B.A),q,q,q,B.k),q,q,q,q,new A.O(16,o+9.6,16,8),q,q,q)},
awD(d,e,f){var w=null,v=B.aW.j(0.8)
return A.o3(A.aX(!1,B.H,!0,w,A.az(!1,w,!0,new A.aa(44,44,A.al(e,B.f,w,w,w,20),w),B.b1,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,v,0,w,w,B.b1,w,w,B.S),d)},
aAS(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.al(d,B.o,w,w,w,18),B.O,A.Z(A.d(e,w,w,w,w,w,B.AH,w,w,w),1)],x.p)
if(f!=null)u.push(A.dk(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.r(w,A.M(u,B.j,w,B.d,B.e,0,w,w),B.h,v,w,w,w,w,w,w,AB.jP,w,w,1/0)},
boO(d,e){return this.aAS(d,e,null,null)},
boa(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.ae(q,q,B.a2,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.I,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.f()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.I)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ap(999,999)
n.push(S.H2(q,F.ev.j(0.5),new A.z("chat-sugestao-"+t,v),s,B.AH,new C.cUy(this,t),B.oU,new A.bd(new A.ay(r,r,r,r),B.A),new A.as(B.a0.j(0.7),1,B.D,-1)))}return A.dF(A.x(A.a([D.fgE,B.aa,B.M,D.emF,B.M,new A.b4(new A.aC(0,340,0,1/0),p,q),B.jY,A.cv(B.o9,n,B.aM,q,8,8)],o),B.j,q,B.d,B.e,0,B.i),q,B.G,q,B2.hq,q,q,!1,B.B)},
be0(d){var w,v,u,t,s,r,q,p,o=this,n=null
if(d.b==="user"){w=o.c
w.toString
w=A.ac(w,B.T,x.w).w
v=B.o.j(0.15)
u=A.ah(B.o.j(0.4),1)
t=x.p
s=A.a([],t)
r=d.w
q=r==null
if(q){p=d.r
p=p==null?n:p.c}else p=r
if(p!=null){t=A.a([A.M(A.a([D.brh,B.bx,new A.bO(1,B.al,A.d(q?d.r.c:r,n,1,B.w,n,n,B.bD,n,n,n),n)],t),B.j,n,B.d,B.E,0,n,n)],t)
if(d.c.length!==0)t.push(B.ah)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(new Z.jv(T.jo(t,n,n,D.dZG,n),n))
return new A.bW(B.aD,n,n,A.r(n,A.x(s,B.n,n,B.d,B.e,0,B.i),B.h,n,new A.aC(0,w.a.a*0.85,0,1/0),new A.u(v,n,u,D.aGv,n,n,B.k),n,n,n,AT.a_z,O.e5,n,n,n),n)}w=A.ah(B.a0,1)
v=A.p(16)
u=x.p
t=A.a([new C.a9c(d.c,n)],u)
s=d.f==null
if(s){r=d.a
q=A.hj(n,n,n,n,n,n,n,n,n,B.f,n,D.ati,n,n,new A.bd(A.p(999),B.A),B.bn,n,n,B.bh,n)
q=A.a([B.z,A7.lf,B.M,A.M(A.a([A.Z(A.fj(D.bqz,new A.z("chat-fontes-"+r,x.O),A.d("Fontes usadas ("+o.aBq(d).length+")",n,1,B.w,n,n,n,n,n,n),new C.cU9(o,d),q),1),B.ad,A.Z(new C.a5m(new C.cUa(o,d),n),1)],u),B.j,n,B.d,B.e,0,n,n)],u)
if(o.y&&r===B.c.gam(o.r).a)q.push(new A.bW(B.a8,n,n,A.no(D.bpH,n,A8.ax4,new C.cUb(o),n),n))
B.c.v(t,q)}if(!s){s=o.Q?n:new C.cUc(o,d)
B.c.v(t,A.a([B.z,A7.lf,B.X,A.cp(B.cP,n,s,A.bN(B.cV,n,n,n,n,n,n,n,n,n,new A.bd(A.p(999),B.A),n,n,n))],u))}return A.r(n,A.x(t,B.n,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.y,n,w,v,n,n,B.k),n,n,n,D.a_m,O.e5,n,n,1/0)},
aBq(d){var w,v,u,t,s,r=A.G(d.e,x.u),q=new A.ab(r,new C.cUC(),A.a2(r).i("ab<1,c>")).dd(0)
for(w=A.S("art\\.\\s*[0-9]+[\xbao\xb0]?(?:-[A-Z])?(?:\\s*,?\\s*\xa7\\s*[0-9]+[\xbao\xb0]?)?\\s+d[aoe]\\s+[^,.;\\n)]+",!1,!1,!1,!1).hL(0,d.c),w=new A.o4(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s=B.b.q(t)
if(q.E(0,s.toLowerCase()))r.push(new C.xD(s,null))}return r},
bic(d){var w,v,u=null,t={},s=this.r,r=B.c.kK(s,new C.cU4(d))
t.a=""
for(w=r-1;w>=0;--w){v=s[w]
if(v.b==="user"){t.a=v.c
break}}s=this.c
s.toString
A.dp(B.y,u,new C.cU5(t,this,d),u,s,!0,!0,!0,M.pz,u,u,!1,!1,x.H)},
b91(d){var w=null,v=this.aBq(d),u=this.c
u.toString
A.dp(B.y,w,new C.cU0(d,v),w,u,!0,!0,!0,M.pz,w,w,!1,!1,x.H)},
bgr(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ac(d,B.bt,x.w).w,k=x.p,j=A.a([],k)
if(n.at!=null&&n.ax!=null){w=A.ah(B.f.j(0.1),1)
v=A.p(16)
u=n.ax
t=A.bA(m,m,m,m,m,m,m,m,m,A4.ww,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.M(A.a([A.Z(A.eF(A.bA(A.a([t,A.bA(m,m,m,m,m,m,m,m,m,A.ae(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.b5(m,m,m,m,A8.a3j,m,m,new C.cUj(n),m,m,m,"Remover anexo",B.dJ)],k),B.n,m,B.d,B.e,0,m,m)],k)
t=n.ax
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.ax.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.e6f,m,m,m)
t.push(S.H2(m,B.o.j(0.15),m,o,m,new C.cUk(n,p),m,m,new A.as(B.o.j(0.35),1,B.D,-1)))}t.push(S.H2(m,B.f.j(0.05),m,D.ejY,m,new C.cUl(n),m,m,new A.as(B.f.j(0.15),1,B.D,-1)))
B.c.v(u,A.a([B.M,A.cv(B.az,t,B.aM,m,6,6)],k))}w=A.r(m,A.x(u,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.y,m,w,v,m,m,B.k),m,m,m,B.bk,B.bb,m,m,1/0)
v=A.ah(B.a0,1)
u=A.p(12)
B.c.v(j,A.a([w,new A.bW(B.a8,m,m,A.r(m,A.M(A.a([D.bpR,B.aS,new A.b4(D.aHu,A.d(n.at.c,m,1,B.w,m,m,Ah.o0,m,m,m),m),B.bx,A.az(!1,m,!0,D.bw2,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cUm(n),m,m,m,m,m,m,m)],k),B.j,m,B.d,B.E,0,m,m),B.h,m,m,new A.u(F.ev,m,v,u,m,m,B.k),m,m,m,B.bO,B.fb,m,m,m),m)],k))}if(n.ch)j.push(D.des)
w=F.ev.j(0.85)
v=A.ah(B.a0,1)
u=A.p(28)
t=A.b5(m,m,m,m,D.bpY,m,m,n.gbbI(),m,m,m,"Anexar arquivo",m)
s=n.d
k=A.a([t,A.Z(A.cT(m,B.t,!1,m,!0,B.v,m,A.cX(),s,m,m,m,m,m,2,A.eb(m,B.lU,m,B.oW,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bM,n.ch?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.G,!0,m,m,!0,m,!1,m,B.aI,m,m,m,D.f8L,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.cUn(n),m,new C.cUo(n),m,!1,m,m,!1,m,!0,m,B.ak,m,m,m,m,m,m,m,m,m,m,m,D.e1x,!0,B.ag,m,B.aP,m,B.Ih,m,m),1),B.bx],k)
t=n.ch
if(!t&&B.b.q(s.a.a).length===0&&n.at==null&&!n.Q)k.push(I.vO(m,D.a37,D.ayF,n.gaFk(),A.hM(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,N.wf,m,m,m,m,m),"Gravar \xe1udio para transcrever em texto"))
else if(t)k.push(I.vO(m,D.a37,D.ayF,n.gaFk(),A.hM(m,B.cu,m,m,m,m,m,m,m,m,m,m,m,m,N.wf,m,m,m,m,m),"Parar grava\xe7\xe3o"))
else{t=n.Q?m:new C.cUp(n)
k.push(I.vO(m,V.a3n,D.fcR,t,A.hM(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,N.wf,m,m,m,m,m),"Enviar mensagem"))}j.push(A.r(m,A.M(k,B.d8,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(w,m,v,u,m,m,B.k),m,m,m,m,B.dQ,m,m,m))
return A.r(m,A.x(j,B.j,m,B.d,B.E,0,B.i),B.h,m,m,Ap.Kn,m,m,m,m,new A.O(12,8,12,12+l.r.d),m,m,m)}}
C.Tv.prototype={
K(){return new C.ame()}}
C.ame.prototype={
a2(){this.a7()
this.Oj()},
Oj(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Oj=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=P.e_9(J.arw(r.a.c,new C.cSB(),new C.cSC(r)),B.dFO,!1)
t=4
q=o
w=7
return A.b(q.Cc(q.a.CW),$async$Oj)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.p(),$async$Oj)
case 10:w=1
break
case 9:r.l(new C.cSD(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.cSE(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oj,v)},
p(){var w=this.d
if(w!=null)w.p()
this.a5()},
Se(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Se=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.cSF(r))
t=4
w=7
return A.b(k.ul(),$async$Se)
case 7:q=e
w=8
return A.b(q.mG(),$async$Se)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.aq(p)>8388608){o.a_(x.q).f.aK(D.dPO)
r.l(new C.cSG(r))
w=1
break}n=B.lW.gjN().bF(p)
m=q.b.length===0?"foto.jpg":q.b
A.ad(o,!1).aH(new C.MS("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.cSH(r))
r.c.a_(x.q).f.aK(D.dP7)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Se,v)},
A(d){var w,v,u,t=this,s=null,r=t.d,q=U.e_(d)?64:s
q=A.eU(s,B.C,s,s,s,s,s,U.e_(d)?A.fd(s,new C.cSI(d)):s,q,s,D.ei3,s)
w=t.f
if(w!=null)w=A.aR(new A.C(B.c9,A.d(w,s,s,s,s,s,B.bz,B.I,s,s),s),s,s,s)
else if(r==null||!r.a.a)w=AI.fD
else{w=A.cW(0,new P.a5E(r,s),s,0,0,0)
v=t.e
u=v?s:t.gbPB()
v=v?D.dOf:D.btl
u=new A.aN(B.U,s,B.Z,B.v,A.a([w,A.be(32,A.aR(I.vO(s,v,D.f9z,u,A.hM(s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,D.dNi,s,s,s,s,s),"Tirar foto"),s,s,s),s,s,0,0,s,s)],x.p),s)
w=u}return A.bx(q,B.C,w,s,s,s)}}
C.afm.prototype={
K(){return new C.afn(null,null)}}
C.afn.prototype={
gGR(){var w,v=this,u=v.d
if(u===$){w=A.ct(null,B.nq,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
axQ(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gGR()
w.aX(0)
v=w.x
v===$&&A.f()
if(v===0)w.sB(0,0.18)}else{w=u.gGR()
v=w.r
if(!(v!=null&&v.a!=null))w.hp(0)}},
axP(){return this.axQ(null)},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
v.f=A.m7(w).a
w=v.c
w.toString
v.r=A.ac(w,B.aw,x.w).w.ax
v.axP()},
p(){this.gGR().p()
this.b56()},
Ol(d,e){var w,v=this.gGR().x
v===$&&A.f()
w=v*60
if(w<d)return 0
return B.l.a4(w-d,e)/e},
A(d){var w=A.ac(d,B.T,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.Bt(this.gbid(),new A.dM(new A.aa(v,v*0.94,A.dl(this.gGR(),new C.bXI(this,v),null,null),D.f8l),null))}}
C.ai_.prototype={
K(){return new C.aMi(null,null)}}
C.aMi.prototype={
gBz(){var w,v=this,u=v.d
if(u===$){w=A.ct(null,AP.a_0,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ac(w,B.aw,x.w).w.ax){w=u.gBz()
w.aX(0)
w.sB(0,0)}else{w=u.gBz()
v=w.r
if(!(v!=null&&v.a!=null))w.hp(0)}},
a2(){this.a7()
this.e=A.mE(At.a_3,new C.cgW(this))},
p(){var w=this.e
if(w!=null)w.T(0)
this.gBz().p()
this.b5C()},
A(d){var w,v,u,t,s=this,r=null,q=D.cGX[s.f],p=B.o.j(0.1),o=A.ah(B.o.j(0.25),1),n=A.p(12),m=s.gBz(),l=x.p
n=A.a([A.M(A.a([A.r(r,A.dl(m,new C.cgS(s),AQ.OO,r),B.h,r,r,new A.u(p,r,o,n,r,r,B.k),r,28,r,r,r,r,r,28),B.ad,A.Z(A.x(A.a([A.d(q.a,r,1,B.w,r,r,Au.fA,r,r,r),B.aF,A.d(q.b,r,1,B.w,r,r,AA.pN,r,r,r)],l),B.n,r,B.d,B.e,0,B.i),1),A.dl(m,new C.cgT(s),r,r)],l),B.j,r,B.d,B.e,0,r,r),B.z],l)
for(p=[D.dC7,D.dzO,D.dBr],o=p.length,w=0;w<o;++w){v={}
u=p[w]
v.a=v.b=null
v.b=u.b
v.a=u.c
t=new A.ap(999,999)
B.c.v(n,A.a([new A.xF(u.a,r,B.a8,A.r(r,new A.CQ(new C.cgU(v,s),r,m,r),B.a1,r,r,new A.u(B.o.j(0.1),r,r,new A.ay(t,t,t,t),r,r,B.k),r,8,r,r,r,r,r,r),r),B.M],l))}return new A.bW(B.a8,r,r,A.r(r,A.x(n,B.n,r,B.d,B.e,0,B.i),B.h,r,D.aHD,r,r,r,r,D.a_m,D.b5u,r,r,r),r)}}
C.aGg.prototype={
aM(d,e){var w=new A.ag(0,0,0+e.a,0+e.b),v=new C.bUR()
d.dY(w,-2.35,1.57,!1,v.$1(0.4))
d.dY(w,0.79,1.57,!1,v.$1(0.4))
d.dY(w,2.36,1.57,!1,v.$1(0.15))
d.dY(w,-0.79,1.57,!1,v.$1(0.15))},
cL(d){return!1}}
C.aJB.prototype={
aM(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.v(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a4(v,4)*0.7
u=Math.cos(B.l.a4(w+B.m.a4(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a4(v,3)
$.aH()
s=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.b0(new A.v((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.eq(b8,b6*1.02,b4*1.12)
b4=$.aH()
b6=A.b3()
u=this.c
t=x.W
b6.sh2(new A.kS(B.x,0.5,B.Q,b3,0,A.a([E.iD.j(0.2+0.08*u),B.o.j(0.24),E.Zr.j(0.15),B.K],t),D.cnn,b3).h7(0,r))
b9.ic(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bV(b4.r,B.ao,b3,b3,n)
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
m.dl()}else{b4=new A.bl(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cW(g)
m.dl()}}b4=$.aH()
n=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
n.b=B.b8
n.c=1.1
n.d=B.bL
n.r=((o&1)===0?E.iD:B.o).j(s).gB(0)
b9.bv(m,n)}for(b4=b5*0.98,v=0;v<42;++v){f=2.7+B.m.a4(v,6)*0.48
e=B.l.a4(w+B.l.a4(v*0.29,3.4),f)/f
d=B.h1.ar(0,e)
h=v*2.399963+2.9*d
i=b4*Math.pow(1-d,0.86)
q=Math.cos(h)
n=Math.sin(h)
if(e<0.16)a0=0.95*e/0.16
else a0=e>0.84?0.9*(1-e)/0.16:0.9
g=B.m.a4(v,3)
a1=Math.max(0.45,(1.5+g*0.65)*(1-0.82*d))
a2=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
g=g===0?E.iB:E.iD
a2.r=g.j(B.l.U(a0,0,1)).gB(0)
b9.b0(new A.v(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.wj(new A.v(g,b7),new A.v(n,b7+a4*b5*0.78))
a1=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
a2=a4<0
a6=a2?B.b4:B.aR
a2=a2?B.aR:B.b4
a1.sh2(new A.aY(a6,a2,B.Q,A.a([E.iB.j(b6),B.o.j(0.1),B.K],t),b3,b3).h7(0,a5))
a1.y=B.qO
b9.ic(a5,a1)}b4=b9.c
J.bJ(b4.save())
b4.translate(b5,b7)
b9.fH(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.eq(B.N,b6,b6)
for(b6=[D.dDe,D.dDh,D.dDQ,D.dDY],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
q.b=B.b8
q.c=b0
q.d=B.bL
q.r=E.iB.j(a0).gB(0)
b9.dY(a7,a8,a9,!1,q)}b4.restore()
for(b6=b5*0.035,t=b5+0,w=w/6*2*3.141592653589793,q=-b5,n=-b7,g=0.12566370614359174+p*0.035,p=3.392920065876977-p*0.025,b1=0;b1<7;++b1){b2=b1/6
b0=b5*(1.96-0.78*b2)
a5=A.eq(new A.v(t,b7+b6*b2),b0*0.3,b0)
a1=A.aI(B.o,E.iB,b2)
a1.toString
J.bJ(b4.save())
b4.translate(b5,b7)
b4.rotate((-0.055+0.018*Math.sin(w))*180/3.141592653589793,0,0)
b4.translate(q,n)
a2=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
a2.b=B.b8
a2.c=7.5-4.6*b2
a2.d=B.bL
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.dY(a5,g,2.8902652413026098,!1,a2)
a2=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
a2.b=B.b8
a2.c=5.8-3.4*b2
a2.d=B.bL
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.dY(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.b3()
b4.b=B.b8
b4.c=1.3
b4.r=E.iB.j(0.58+0.24*u).gB(0)
b9.b0(b8,b5*0.335,b4)
b4=A.b3()
b4.b=B.b8
b4.c=4
b4.r=E.iD.j(s).gB(0)
b4.y=B.a0L
b9.b0(b8,b5*0.365,b4)},
cL(d){return d.b!==this.b||d.c!==this.c}}
C.aou.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.aoZ.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.pv.prototype={
aE(){var w=this
return A.a5(["id",w.a,"tipo",w.b,"pergunta",w.c,"alternativas",w.d,"gabarito",w.e,"resposta",w.f,"explicacao",w.r,"tema",w.w],x.N,x.z)}}
C.a5m.prototype={
K(){return new C.aH8(null,null)}}
C.aH8.prototype={
gOm(){var w,v=this,u=v.d
if(u===$){w=A.ct(null,B.um,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ac(w,B.aw,x.w).w.ax){w=u.gOm()
w.aX(0)
w.sB(0,0)}else{w=u.gOm()
v=w.r
if(!(v!=null&&v.a!=null))w.hp(0)}},
p(){this.gOm().p()
this.b50()},
A(d){var w=null,v=A.ac(d,B.aw,x.w).w,u=A.p(999),t=A.a([L.d_(D.bvJ,D.fdq,D.ef_,this.a.c,A.bN(B.o,w,w,w,w,B.f,w,D.ati,w,w,new A.bd(A.p(999),B.A),w,w,B.bh))],x.p)
if(!v.ax)t.push(A.cW(0,new A.dZ(!0,A.dl(this.gOm(),new C.bX4(this),w,w),w),w,0,0,0))
return A.dE(u,new A.aN(B.U,w,B.Z,B.v,t,w),B.a1,w)}}
C.Of.prototype={
K(){var w=x.S
return new C.ahx(D.abW,A.H(w,w),A.au(w),A.i9(0,!0,null,null),new A.c8(null,x.B))}}
C.ahx.prototype={
gSb(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.ci(new A.em(w,B.dB,B.cs),$.aD())}return v},
p(){var w=this.gSb()
w.a1$=$.aD()
w.Y$=0
this.ay.p()
this.a5()},
gaxR(){var w=this
return C.aZ1(B.b.q(w.gSb().a.a))+"|"+w.e+"|"+w.f+"|"+w.r+"|"+w.w},
HE(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$HE=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:e=B.b.q(r.gSb().a.a)
if(J.aq(e)!==0)k=!r.e&&!r.f
else k=!0
if(k){r.l(new C.cdS(r))
w=1
break}r.l(new C.cdT(r))
t=4
j={}
q=null
k=x.N
i=x.z
p=A.H(k,i)
t=8
w=11
return A.b(A.bj(),$async$HE)
case 11:q=a4
o=A.bg(J.w(q.a,"chat_pratica_cache_v1"))
if(o!=null)p=A.bR(x.f.a(B.R.bu(0,o,null)),k,i)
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
case 10:n=J.w(p,r.gaxR())
j.a=null
w=x.j.b(n)&&J.cf(n)?12:14
break
case 12:m=A.a([],x.r)
for(k=J.aj(n);k.t();){l=k.gC(k)
if(C.e1C(l)!=null){i=C.e1C(l)
i.toString
J.bh(m,i)}}g=m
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
return A.b(C.eLg().$5$dificuldade$flashcards$quantidade$questoes$tema(r.w,i,f,k,e),$async$HE)
case 15:g=a2.a=a4
w=J.cf(g)&&q!=null?16:17
break
case 16:m=p
k=r.gaxR()
i=J.bB(g,new C.cdU(),x.P)
i=A.G(i,i.$ti.i("at.E"))
J.bn(m,k,i)
t=19
w=22
return A.b(q.aP("String","chat_pratica_cache_v1",B.R.bh(p,null)),$async$HE)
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
break}r.l(new C.cdV(j,r))
if(J.cf(j.a))$.aJ.p1$.push(new C.cdW(r))
t=2
w=6
break
case 4:t=3
a1=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdX(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HE,v)},
BA(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$BA=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:if(J.bD(r.as)||r.y){w=1
break}r.l(new C.ce1(r))
q=B.b.q(r.gSb().a.a)
p="Chat: "+A.n(q)
t=4
w=7
return A.b(A.bj(),$async$BA)
case 7:o=a7
g=J.bG(r.as,new C.ce2())
f=A.G(g,g.$ti.i("J.E"))
n=f
g=J.bG(r.as,new C.ce3())
e=A.G(g,g.$ti.i("J.E"))
m=e
w=J.aq(n)!==0?8:9
break
case 8:g=n
d=A.a2(g).i("ab<1,c>")
g=A.G(new A.ab(g,new C.ce4(),d),d.i("at.E"))
d=x.N
a0=x.K
l=A.a5(["origem","chat_juridico","tema",q,"questao_ids",g,"quantidade",J.aq(n)],d,a0)
a1=o.f5("questoes_cadernos_locais_v1")
k=a1==null?A.a([],x.s):a1
J.bh(k,B.R.bh(A.a5(["id","local-"+Date.now(),"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","filtros",l,"created_at",new A.aK(Date.now(),0,!1).cK().c4()],d,a0),null))
w=10
return A.b(o.aP("StringList","questoes_cadernos_locais_v1",k),$async$BA)
case 10:t=12
g=$.b_().b
g===$&&A.f()
j=g
g=j.gaL().e.a
i=g==null?null:g.r
w=i!=null?15:16
break
case 15:w=17
return A.b(j.a0("questoes_cadernos").ex(0,A.a5(["user_id",i.a,"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","icone","notebook","filtros",l,"total_estimado",J.aq(n)],d,a0)),$async$BA)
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
case 18:a3=o.f5("flashcards_decks_locais_v1")
h=a3==null?A.a([],x.s):a3
g=Date.now()
d=m
a0=A.a2(d).i("ab<1,c>")
d=A.G(new A.ab(d,new C.ce5(),a0),a0.i("at.E"))
J.bh(h,B.R.bh(A.a5(["id","local-"+g,"nome",p,"tema",q,"card_ids",d,"created_at",new A.aK(Date.now(),0,!1).cK().c4()],x.N,x.K),null))
w=20
return A.b(o.aP("StringList","flashcards_decks_locais_v1",h),$async$BA)
case 20:case 19:if(r.c==null){w=1
break}r.l(new C.ce6(r))
t=2
w=6
break
case 4:t=3
a5=s.pop()
if(r.c==null){w=1
break}r.l(new C.ce7(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$BA,v)},
Pa(d,e,f){var w=null,v=A.d(d,w,w,w,w,w,w,w,w,w)
return Ao.jg(B.y,w,v,w,A.ae(w,w,e?B.f:B.a2,w,w,w,w,w,w,w,w,w,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),new C.cdR(f),w,e,B.o,w,w,B.bn)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=x.w,g=A.ac(d,B.T,h).w
h=A.ac(d,B.fo,h).w
w=x.p
v=A.M(A.a([D.btY,B.ad,D.b7y,A.b5(i,i,i,i,X.eb,i,i,new C.ced(d),i,i,i,"Fechar",i)],w),B.j,i,B.d,B.e,0,i,i)
u=A.cT(i,B.t,!1,i,!0,B.v,i,A.cX(),j.gSb(),i,i,i,i,i,2,D.byn,B.G,!0,i,i,!0,i,!1,i,B.aI,i,i,i,D.f8r,i,i,i,i,i,1,i,i,!1,"\u2022",i,i,i,i,i,!1,i,i,!1,i,!0,i,B.ak,i,i,i,i,i,i,i,i,i,i,i,H.c_,!0,B.ag,i,B.aP,i,i,i,i)
t=j.e&&j.f
t=j.Pa("Quest\xf5es e flashcards",t,new C.cee(j))
s=j.e&&!j.f
s=j.Pa("S\xf3 quest\xf5es",s,new C.cef(j))
r=!j.e&&j.f
r=A.cv(B.az,A.a([t,s,j.Pa("S\xf3 flashcards",r,new C.ceg(j))],w),B.aM,i,8,8)
s=A.a([],w)
for(q=0;q<3;++q){p=D.c23[q]
s.push(j.Pa(""+p+" itens",j.r===p,new C.ceh(j,p)))}for(q=0;q<3;++q){o=D.c29[q]
s.push(j.Pa(o,j.w===o,new C.cei(j,o)))}t=A.cv(B.az,s,B.aM,i,8,8)
s=A.d(j.a.d?"Pr\xe1tica com quest\xf5es e flashcards reais do banco, at\xe9 20 itens.":"Plano gratuito pratica at\xe9 5 itens. Premium libera at\xe9 20.",i,i,i,i,i,D.e3I,i,i,i)
n=j.x?i:j.gbqG()
m=A.bN(B.o,i,i,i,i,B.f,i,V.atu,i,i,i,i,i,B.bh)
l=j.x
k=l?An.A2:D.buT
u=A.a([u,B.a7,r,B.a7,t,B.X,s,B.a7,L.d_(k,D.fdf,A.d(l?"Montando pr\xe1tica":"Gerar pr\xe1tica",i,i,i,i,i,i,i,i,i),n,m)],w)
t=j.Q
if(t!=null)B.c.v(u,A.a([B.z,A.d(t,i,i,i,i,i,AF.awM,i,i,i)],w))
if(J.cf(j.as)){t=J.aq(j.as)
s=j.z?", do cache deste aparelho":""
s=A.Z(A.d(""+t+" itens"+s,i,i,i,i,i,K.AQ,i,i,i),1)
t=A.a([B.J,A.M(A.a([s,A.no(D.btu,D.fct,AX.IX,j.y?i:j.gbie(),i)],w),B.j,j.ch,B.d,B.e,0,i,i)],w)
for(s=A.qx(j.as,0,x.c),r=J.aj(s.a),s=s.b,n=new A.n5(r,s);n.t();){m=n.c
m=m>=0?new A.Y(s+m,r.gC(r)):A.aF(A.eu())
t.push(j.byV(0,m.a,m.b))}B.c.v(u,t)}return A.cg(!0,new A.b4(new A.aC(0,1/0,0,g.a.b*0.88),new A.C(new A.O(0,0,0,h.f.d),A.x(A.a([new A.C(D.b4r,v,i),new A.bO(1,B.al,A.bo(!0,1200,u,j.ay,i,Ax.MV,i,i,B.B,!0),i)],w),B.j,i,B.d,B.E,0,B.i),i),i),B.W,!0)},
byV(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at.h(0,a0),j=m.ax.k(0,a0),i=A.ah(B.a0,1),h=A.p(14),g=a1.b==="questao",f=""+(a0+1),e=x.p
f=A.a([A.d(g?"Quest\xe3o "+f:"Flashcard "+f,l,l,l,l,l,B.pM,l,l,l),B.M,A.d(a1.c,l,l,l,l,l,D.avQ,l,l,l)],e)
if(g){g=A.a([B.X],e)
for(w=A.qx(a1.d,0,x.N),v=J.aj(w.a),w=w.b,u=new A.n5(v,w),t=a1.e,s=k==null;u.t();){r={}
q=u.c
q=q>=0?new A.Y(w+q,v.gC(v)):A.aF(A.eu())
r.a=null
p=r.a=q.a
o=s?new C.ce_(r,m,a0):l
if(s)n=B.a0
else if(p===t)n=D.aV3
else n=p===k?B.o:B.a0
n=A.hj(B.a8,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,new A.as(n,1,B.D,-1),l,l,B.bh,l)
g.push(new A.C(B.bO,A.fo(A.d(A.fb(65+r.a)+". "+q.b,l,l,l,l,l,l,l,l,l),l,o,n),l))}if(!s){w=A.a([A.d(k===t?"Voc\xea acertou.":"Gabarito: alternativa "+A.fb(65+t)+".",l,l,l,l,l,H.c_,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ah,A.d(v,l,l,l,l,l,D.Up,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}else{g=A.a([B.X],e)
if(!j)g.push(A.fo(D.eaJ,l,new C.ce0(m,a0),A.hj(l,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,B.bn,l,l,B.bh,l)))
else{w=A.a([A.d(a1.f,l,l,l,l,l,D.avQ,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ah,A.d(v,l,l,l,l,l,D.Up,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}return A.r(l,A.x(f,B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.L,l,i,h,l,l,B.k),l,l,l,AY.qG,B.bd,l,l,l)}}
C.aoo.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.avX.prototype={
a8z(d,e){return this.a},
a8u(d,e){return this.a},
n(d){return"FixedColumnWidth("+A.nu(this.a)+")"}}
var z=a.updateTypes(["~()","a9<~>()","A(uo)","A(rz)","V<c,@>(rz)","A(pv)","c(pv)","V<c,@>(xD)","V<c,@>(uo)","J7()","o(rz,rz)","Tv(D)","c(xD)","Of(D)","~([A?])","V<c,@>(pv)","c(c)","a9<L<pv>>({dificuldade!c,flashcards!A,quantidade!o,questoes!A,tema!c})"])
C.dMA.prototype={
$1(d){var w,v=d.dr(0),u=D.cYB.h(0,v.toLowerCase())
if(u==null)return v
if(v===v.toUpperCase())return u.toUpperCase()
w=v[0]
if(w===w.toUpperCase())return u[0].toUpperCase()+B.b.aA(u,1)
return u},
$S:14}
C.dMl.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dMm.prototype={
$1(d){return d.length!==0},
$S:1}
C.boL.prototype={
$1(d){return d.aE()},
$S:z+7}
C.b8q.prototype={
$1(d){return d.aE()},
$S:z+8}
C.dE0.prototype={
$0(){var w=this.a
return new C.J7(!1,B.b.O(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.Qj)},
$S:z+9}
C.dOg.prototype={
aXy(d,e){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$$2=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.b.a0(d).az(0,"status, expires_at").a9("user_id",r.c.a).ih("status",e).jv("expires_at.is.null,expires_at.gt."+r.d).bA(1).aF(0,B.bf),$async$$2)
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
$2(d,e){return this.aXy(d,e)},
$S:453}
C.cjU.prototype={
$0(){return this.a.Ok(this.b)},
$S:0}
C.cjV.prototype={
$0(){return this.a.Ok(this.b)},
$S:0}
C.cjT.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.cjW.prototype={
$1(d){return"|\n|"},
$S:14}
C.cjX.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.length
if(e===0)e=1
w=Math.max(a0.b/e,B.l.U(112*h.c,112,180))
v=A.H(x.S,x.o)
for(u=0;u<e;++u)v.m(0,u,new C.avX(w))
t=x.p
s=A.a([],t)
for(r=f.length,q=h.a,p=h.d,o=h.e-2,n=0;n<f.length;f.length===r||(0,A.I)(f),++n){u=f[n]
m=p.amy(o,B.p)
l=q.HQ(u,m)
s.push(new A.C(B.dQ,C.acf(new A.bm(g,l,g,B.a3,g,g,g,g,g,g,g),m),g))}s=A.a([new G.k3(D.aIs,s)],x.Z)
for(r=h.f,m=r.length,n=0;n<r.length;r.length===m||(0,A.I)(r),++n){k=r[n]
l=A.a([],t)
for(u=0;u<f.length;++u){j=u<k.length?k[u]:""
i=p.amy(o,B.p)
j=q.HQ(j,i)
l.push(new A.C(B.dQ,C.acf(new A.bm(g,j,g,B.a3,g,g,g,g,g,g,g),i),g))}s.push(new G.k3(g,l))}return A.dF(new A.aa(w*e,g,G.ZM(D.dQG,s,v,A_.uJ,A_.t0),g),g,B.G,g,g,g,g,!1,B.F)},
$S:245}
C.bBe.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:241}
C.bBf.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.ac(d,B.aw,x.w).w.ax)return g
w=A.dm(B.qA,e,D.aZF)
v=x.L
return A.hP(new A.dM(new A.co(D.aIp,B.aH,new A.pS(e.gbt(e)===B.co&&f.gbt(f)===B.bN,g,u),u),u),new A.b1(w,new A.aZ(B.lE,B.N,v),v.i("b1<bu.T>")),u,!0)},
$C:"$4",
$R:4,
$S:176}
C.dDn.prototype={
$1(d){return C.e4S(this.b,null,this.a)},
$S:1424}
C.cUs.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cUq.prototype={
$2(d,e){return B.m.ac(e.d,d.d)},
$S:z+10}
C.cUr.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cV_.prototype={
$1(d){return d.a!==this.a.f},
$S:z+3}
C.cV0.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cUu.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gd3(v).Q
v.toString
w.eI(v,B.d9,B.h2)}},
$S:5}
C.cUV.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.eS.kf(1073741824)
B.c.a6(w.r)
w.d.cb(0,B.bG)
w.ax=w.at=null},
$S:0}
C.cTY.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a6(w)
B.c.v(w,v.c)},
$S:0}
C.cUA.prototype={
$0(){var w=this.a,v=w.w,u=A.a2(v).i("R<1>")
v=A.G(new A.R(v,new C.cUz(this.b),u),u.i("J.E"))
return w.w=v},
$S:0}
C.cUz.prototype={
$1(d){return d.a!==this.a.a},
$S:z+3}
C.cUB.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cUF.prototype={
$0(){var w=this.a,v=Date.now(),u=B.eS.kf(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.uo(""+1000*v+"-"+u,"user",this.b,t,D.FM,null,s,r))
w.d.cb(0,B.bG)
w.ax=w.at=null
w.Q=!0},
$S:0}
C.cUG.prototype={
$1(d){return d.f==null},
$S:z+2}
C.cUK.prototype={
$1(d){var w,v,u=this.a
if(u.c==null||d.length===0)return
u.l(new C.cUM(u,this.b,d))
w=u.e.f
if(w.length!==0){v=B.c.gd3(w).at
v.toString
w=B.c.gd3(w).Q
w.toString
w=v>w-240}else w=!1
if(w)u.a_n()},
$S:3}
C.cUM.prototype={
$0(){var w,v,u,t=this.a
t.y=!0
t=t.r
u=this.b
w=B.c.kK(t,new C.cUL(u))
v=new C.uo(u,"assistant",this.c,Date.now(),D.FM,null,null,null)
if(w<0)t.push(v)
else t[w]=v},
$S:0}
C.cUL.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cUH.prototype={
$0(){var w,v,u,t,s=this.b
s.z=s.y=!1
s=s.r
u=this.c
w=B.c.kK(s,new C.cUE(u))
t=this.a
v=new C.uo(u,"assistant",t.a.a,Date.now(),t.a.b,null,null,null)
if(w<0)s.push(v)
else s[w]=v},
$S:0}
C.cUE.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cUI.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.uo(""+1000*w+"-"+B.eS.kf(1073741824),"assistant",this.b,Date.now(),D.FM,this.c,null,null))},
$S:0}
C.cUJ.prototype={
$0(){var w=this.a
w.y=w.Q=!1},
$S:0}
C.cU7.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dDy,D.dDj],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
q=w[s]
r.a=null
q=q.a
p=q[0]
r.a=p
o=q[1]
n=q[2]
m=q[3]
q=B.o.j(0.2)
q=A.r(k,A.al(o,B.o,k,k,k,18),B.h,k,k,new A.u(q,k,k,k,k,k,B.af),k,36,k,k,k,k,k,36)
l=A.d(n,k,k,k,k,k,B.hd,k,k,k)
j.push(A.hZ(!1,k,k,k,!0,k,k,k,!0,k,new A.z("chat-anexo-"+p,u),q,k,k,k,k,new C.cU6(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dC,k,k,k),k,l,k,k))}return A.cg(!0,new A.C(R.a_I,A.x(j,B.j,k,B.d,B.E,0,B.i),k),B.W,!0)},
$S:46}
C.cU6.prototype={
$0(){A.ad(this.c,!1).aH(null)
this.b.Hl(this.a.a)},
$S:0}
C.cUv.prototype={
$0(){var w=this.b,v=this.a.a
w.at=v
w.ax=new C.J7(!0,B.b.O(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.t)},
$S:0}
C.cUw.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cUD.prototype={
$1(d){return new C.Tv(this.a.a,null)},
$S:z+11}
C.cUO.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.CW
v.l(new C.cUP(v,e,w.length===0?d:w+" "+d))},
$S:452}
C.cUP.prototype={
$0(){var w,v=this.a
v.ch=!this.b
v=v.d
w=this.c
v.sd1(0,w)
v.suE(A.te(B.as,w.length))},
$S:0}
C.cUS.prototype={
$1(d){return this.a.$2(d,!1)},
$S:3}
C.cUR.prototype={
$1(d){return this.a.$2(d,!0)},
$S:3}
C.cUQ.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.cUN(w))
w.xP(d)},
$S:3}
C.cUN.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cUT.prototype={
$0(){var w=this.a
return w.ch=w.gaeX().b},
$S:0}
C.cUU.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cUY.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.ahP()},
$S:0}
C.cUZ.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.p(12),r=t?B.o.j(0.15):B.K,q=t?B.f:B.b6
q=A.d(u.b,w,1,B.w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,16,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.hZ(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new C.cUW(v,this.b,u),!1,w,w,new A.bd(s,B.A),w,w,A.d(v.blo(u.d),w,w,w,w,w,B.bD,w,w,w),r,q,A.b5(w,w,w,w,D.brz,w,w,new C.cUX(v,u),w,w,w,"Excluir conversa",w),w)},
$S:244}
C.cUX.prototype={
$0(){return this.a.Pe(this.b)},
$S:0}
C.cUW.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8C(this.c)},
$S:0}
C.cU3.prototype={
$4(d,e,f,g){var w=x.L
return A.hP(g,new A.b1(A.dm(B.aA,e,null),new A.aZ(B.zv,B.N,w),w.i("b1<bu.T>")),null,!0)},
$S:102}
C.cU2.prototype={
$3(d,e,f){var w=null
return new A.bW(B.a8,w,w,A.aX(!1,B.H,!0,w,this.a.aGd(new C.cU1(d)),B.h,B.K,0,w,w,w,w,w,B.S),w)},
$C:"$3",
$R:3,
$S:295}
C.cU1.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.cUt.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.cV1.prototype={
$2(d,e){var w=this.a,v=w.r
if(e===v.length)return D.fka
return w.be0(v[e])},
$S:23}
C.cUd.prototype={
$0(){return Am.ob(this.b,this.a.a.d)},
$S:0}
C.cUy.prototype={
$0(){var w=this.a
w.l(new C.cUx(w,this.b))},
$S:0}
C.cUx.prototype={
$0(){var w=this.a.d,v=this.b
w.sd1(0,v)
w.suE(A.te(B.as,v.length))},
$S:0}
C.cU9.prototype={
$0(){return this.a.b91(this.b)},
$S:0}
C.cUa.prototype={
$0(){return this.a.bic(this.b)},
$S:0}
C.cUb.prototype={
$0(){var w=this.a
return w.l(new C.cU8(w))},
$S:0}
C.cU8.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cUc.prototype={
$0(){return this.a.Qr(this.b.f)},
$S:0}
C.cUC.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+12}
C.cU4.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
C.cU5.prototype={
$1(d){var w,v,u="Tema da resposta",t=B.b.q(this.a.a),s=A.S("\\s+",!0,!1,!1,!1),r=A.a6(t,s," ")
t=A.S("^(o que \xe9|o que e|explique|explica|como funciona|qual \xe9|qual e)\\s+",!1,!1,!1,!1)
r=A.a6(r,t,"")
t=A.S("[?.!]+$",!0,!1,!1,!1)
r=B.b.q(A.a6(r,t,""))
if(r.length===0){w=A.S("^#{1,3}\\s*(.+)$",!0,!1,!0,!1).bo(this.c.c)
t=w==null?null:w.b[1]
r=B.b.q(t==null?u:t)}if(r.length>90)r=B.b.q(B.b.Z(r,0,90))
t=r.length===0?u:r
s=this.b
v=s.as
v=v!=null&&v.b===!1
s.a.toString
return new C.Of(t,!v,null,null)},
$S:z+13}
C.cU0.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ac(d,B.T,x.w).w,m=x.p,l=A.M(A.a([D.bvG,B.ad,D.b6L,A.b5(o,o,o,o,X.eb,o,o,new C.cTZ(d),o,o,o,"Fechar",o)],m),B.j,o,B.d,B.e,0,o,o),k=A.a([],m)
if(this.a.e.length===0)k.push(D.ddL)
w=this.b
if(w.length===0)k.push(D.ejr)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.d(t.a,o,o,o,o,o,H.c_,o,o,o)
r=t.b
q=r==null
r=q?o:A.d(r,o,o,o,o,o,K.AQ,o,o,o)
p=q?o:D.bv_
k.push(A.hZ(!1,B.W,o,o,!0,o,o,o,!0,o,o,D.btF,o,o,o,o,q?o:new C.cU_(t),!1,o,o,o,o,o,r,o,s,p,o))}return A.cg(!0,new A.b4(new A.aC(0,1/0,0,n.a.b*0.72),A.x(A.a([new A.C(AZ.a0k,l,o),new A.bO(1,B.al,A.bo(!0,o,k,o,o,AH.a0r,o,o,B.B,!1),o)],m),B.j,o,B.d,B.E,0,B.i),o),B.W,!0)},
$S:46}
C.cTZ.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cU_.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:p=s.a.b
p.toString
r=A.jA(p)
w=r!=null?2:3
break
case 2:u=5
w=8
return A.b(A.iW(r,B.ec,null),$async$$0)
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
C.cUj.prototype={
$0(){var w=this.a
return w.l(new C.cUi(w))},
$S:0}
C.cUi.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cUk.prototype={
$0(){var w=this.a
return w.l(new C.cUh(w,this.b))},
$S:0}
C.cUh.prototype={
$0(){var w=this.a.d,v=this.b
w.sd1(0,v)
w.suE(A.te(B.as,v.length))},
$S:0}
C.cUl.prototype={
$0(){var w=this.a
return w.l(new C.cUg(w))},
$S:0}
C.cUg.prototype={
$0(){this.a.d.cb(0,B.bG)
return null},
$S:0}
C.cUm.prototype={
$0(){var w=this.a
return w.l(new C.cUf(w))},
$S:0}
C.cUf.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cUn.prototype={
$1(d){return this.a.l(new C.cUe())},
$S:3}
C.cUe.prototype={
$0(){},
$S:0}
C.cUo.prototype={
$1(d){return this.a.aEZ()},
$S:3}
C.cUp.prototype={
$0(){return this.a.aEZ()},
$S:0}
C.cSB.prototype={
$1(d){return d.b===B.tM},
$S:442}
C.cSC.prototype={
$0(){return J.eK(this.a.a.c)},
$S:441}
C.cSD.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cSE.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.cSF.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cSG.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cSH.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cSI.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.bXI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=m/2,k=m*0.47,j=this.a,i=j.gGR(),h=i.x
h===$&&A.f()
w=0.5+0.5*Math.sin(h*60/3.2*2*3.141592653589793)
h=A.a([A.cW(0,A.eW(n,n,n,new C.aJB(i.x*60,w,n),B.b_),n,0,0,0),A.be(32,new A.co(new A.u(n,n,n,n,n,new A.kS(B.x,0.5,B.Q,n,0,A.a([B.o.j(0.22+0.1*w),B.K],x.W),n,n),B.af),B.aH,n,n),n,n,32,32,32,n)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=j.Ol(s,4.2)
q=B.f9.ar(0,j.Ol(s,4.2))
p=B.l.U(Math.sin(j.Ol(s,4.2)*3.141592653589793),0,1)
o=new A.as(B.o.j(0.35),1,B.D,-1)
q=A.hQ(B.x,new A.my(0.45*p,A.r(n,n,B.h,n,n,new A.u(n,n,new A.bq(o,o,o,o),n,n,n,B.af),n,176,n,n,n,n,n,176),n),n,1.5-1.2*q,n,n)
h.push(new A.cV(B.x,n,n,new A.tg(A.bSz(r*140*3.141592653589793/180),B.x,!0,n,q,n),n))}h.push(A.aR(A.mF(i.x*60/24*2*3.141592653589793,D.aZT),n,n,n))
for(t=0;t<8;++t)h.push(new A.e5(new C.bXG(j,D.c_p[t],m,l,k),n))
for(t=0;t<8;++t)h.push(new A.e5(new C.bXH(j,D.ccM[t],m,l,k),n))
j=m*0.155
m*=0.31
h.push(A.be(n,A.hQ(B.x,A.r(n,n,B.h,n,n,new A.u(n,n,A.ah(E.iB.j(0.72+0.2*w),1.6),n,A.a([new A.bv(2,B.ap,E.iD.j(0.38+0.22*w),B.N,26+16*w),new A.bv(5,B.ap,B.o.j(0.42),B.N,48)],x.V),D.dsf,B.af),n,m,D.f4g,n,n,n,n,m),n,1+0.025*w,n,n),n,n,l-j,n,k-j,n))
return new A.aN(B.U,n,B.Z,B.h,h,n)},
$S:69}
C.bXG.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.Ol(n[2],n[3]),l=B.h1.ar(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.l.U(w,0,1)
t=Math.sin(i)
s=A.ah(n[4].j(0.31),1)
r=A.p(999)
q=A.a([new A.bv(0,B.ap,n[4].j(0.21),B.N,14)],x.V)
return A.be(o,A.bgk(A.fC(A.mF(0.38*l*t,A.hQ(B.x,A.r(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.ae(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.Y,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.u(D.aV1,o,s,r,q,o,B.k),o,o,o,o,As.ur,o,o,o),o,0.98-0.9*l,o,o)),o,u),!0,R.Rt),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:179}
C.bXH.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.Ol(o[2],o[3]),m=B.h1.ar(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.l.U(w,0,1)
t=(B.l.ah(o[1],45)&1)===0?2.1:-2.1
s=A.ah(o[4].j(0.42),1)
r=A.a([new A.bv(0,B.ap,o[4].j(0.28),B.N,16)],x.V)
return A.be(p,A.bgk(A.fC(A.mF(t*m,A.hQ(B.x,A.r(p,A.al(o[0],o[4],p,p,p,18),B.h,p,p,new A.u(D.aRl,p,s,p,r,p,B.af),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p)),p,u),!0,R.Rt),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:179}
C.cgW.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cgV(w))},
$S:42}
C.cgV.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cgS.prototype={
$2(d,e){var w=this.a.gBz().x
w===$&&A.f()
return A.mF(w*2*3.141592653589793,e)},
$S:93}
C.cgT.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bx)
t=w.gBz().x
t===$&&A.f()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.hQ(B.x,A.r(s,s,B.h,s,s,B.hI,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.M(q,B.j,s,B.d,B.e,0,s,s)},
$S:246}
C.cgU.prototype={
$2(d,e){var w,v=null,u=this.b.gBz().x
u===$&&A.f()
w=this.a
return A.rL(new A.f_(-1+3.5*B.l.a4(u+w.a,1),0),new A.co(new A.u(v,v,v,v,v,new A.aY(B.a8,B.aD,B.Q,A.a([B.K,B.o.j(w.b),B.K],x.W),v,v),B.k),B.aH,v,v),v,0.5)},
$S:1426}
C.bUR.prototype={
$1(d){var w
$.aH()
w=A.b3()
w.b=B.b8
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1427}
C.dBT.prototype={
$1(d){var w=J.w(this.a,d)
return A.n(w==null?"":w)},
$S:7}
C.dIG.prototype={
$2(d,e){var w=new C.dIJ(this.a),v=this.b,u=C.dBS(d,v,D.Qk),t=w.$1(d)
return B.l.ac(C.dBS(e,v,D.Qk)+w.$1(e),u+t)},
$S:111}
C.dIJ.prototype={
$1(d){var w=J.w(d,"nivel")
return B.b.k(C.aZ1(A.n(w==null?"":w)),C.aZ1(this.a))?2:0},
$S:446}
C.dIH.prototype={
$1(d){return d.length!==0},
$S:1}
C.dII.prototype={
$2(d,e){var w=this.a
return B.m.ac(C.dBS(e,w,D.Qr),C.dBS(d,w,D.Qr))},
$S:111}
C.bX4.prototype={
$2(d,e){var w,v=null,u=this.a.gOm().x
u===$&&A.f()
w=-1.4+u*2.8
return new A.co(new A.u(v,v,v,v,v,new A.aY(new A.f_(w-0.35,0),new A.f_(w+0.35,0),B.Q,A.a([B.f.j(0),B.f.j(0.28),B.f.j(0)],x.W),v,v),B.k),B.aH,v,v)},
$S:287}
C.cdS.prototype={
$0(){return this.a.Q="Escreva o tema e escolha quest\xf5es, flashcards ou os dois."},
$S:0}
C.cdT.prototype={
$0(){var w=this.a
w.x=!0
w.Q=null
w.z=!1
w.at.a6(0)
w.ax.a6(0)},
$S:0}
C.cdU.prototype={
$1(d){return d.aE()},
$S:z+15}
C.cdV.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.x=!1
w.Q=J.bD(v)?"Ainda n\xe3o h\xe1 quest\xf5es ou flashcards guardados para esse tema. Tente um tema mais curto, como o nome do instituto ou do artigo.":null},
$S:0}
C.cdW.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.ch)
if(w.c==null||v==null)return
A.qW(v,0.05,B.iR,B.d9,B.cM)},
$S:5}
C.cdX.prototype={
$0(){var w=this.a
w.x=!1
w.Q="N\xe3o consegui montar a pr\xe1tica agora. Confira a conex\xe3o e tente de novo."},
$S:0}
C.ce1.prototype={
$0(){return this.a.y=!0},
$S:0}
C.ce2.prototype={
$1(d){return d.b==="questao"},
$S:z+5}
C.ce3.prototype={
$1(d){return d.b==="flashcard"},
$S:z+5}
C.ce4.prototype={
$1(d){return d.a},
$S:z+6}
C.ce5.prototype={
$1(d){return d.a},
$S:z+6}
C.ce6.prototype={
$0(){var w=this.a
w.y=!1
w.Q="Salvo. Quest\xf5es no caderno e flashcards no deck deste aparelho."},
$S:0}
C.ce7.prototype={
$0(){var w=this.a
w.y=!1
w.Q="N\xe3o consegui salvar agora. A pr\xe1tica continua aberta aqui."},
$S:0}
C.cdR.prototype={
$1(d){return this.a.$0()},
$S:6}
C.ced.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cee.prototype={
$0(){var w=this.a
return w.l(new C.cec(w))},
$S:0}
C.cec.prototype={
$0(){var w=this.a
w.f=w.e=!0},
$S:0}
C.cef.prototype={
$0(){var w=this.a
return w.l(new C.ceb(w))},
$S:0}
C.ceb.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.ceg.prototype={
$0(){var w=this.a
return w.l(new C.cea(w))},
$S:0}
C.cea.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.ceh.prototype={
$0(){var w=this.a
return w.l(new C.ce9(w,this.b))},
$S:0}
C.ce9.prototype={
$0(){var w=this.a,v=w.a.d?20:5
return w.r=B.m.U(this.b,1,v)},
$S:0}
C.cei.prototype={
$0(){var w=this.a
return w.l(new C.ce8(w,this.b))},
$S:0}
C.ce8.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.ce_.prototype={
$0(){var w=this.b
return w.l(new C.cdZ(this.a,w,this.c))},
$S:0}
C.cdZ.prototype={
$0(){var w=this.a
this.b.at.m(0,this.c,w.a)
return w.a},
$S:0}
C.ce0.prototype={
$0(){var w=this.a
return w.l(new C.cdY(w,this.b))},
$S:0}
C.cdY.prototype={
$0(){return this.a.ax.E(0,this.b)},
$S:0};(function aliases(){var w=C.aou.prototype
w.b56=w.p
w=C.aoZ.prototype
w.b5C=w.p
w=C.aoo.prototype
w.b50=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a.installInstanceTearOff,t=a.installStaticTearOff
w(C,"eLf","aqZ",16)
var s
v(s=C.amg.prototype,"gbQo","akx",0)
v(s,"gbCx","ahP",0)
v(s,"gbbI","bbJ",0)
v(s,"gaFk","a1M",1)
v(s,"gb98","b99",0)
v(C.ame.prototype,"gbPB","Se",1)
u(C.afn.prototype,"gbid",0,0,null,["$1","$0"],["axQ","axP"],14,0,0)
t(C,"eLg",0,null,["$5$dificuldade$flashcards$quantidade$questoes$tema"],["b_f"],17,0)
v(s=C.ahx.prototype,"gbqG","HE",1)
v(s,"gbie","BA",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bY,[C.dMA,C.dMl,C.dMm,C.boL,C.b8q,C.cjT,C.cjW,C.bBe,C.bBf,C.dDn,C.cV_,C.cV0,C.cUu,C.cUz,C.cUB,C.cUG,C.cUK,C.cUL,C.cUE,C.cU7,C.cUD,C.cUS,C.cUR,C.cUQ,C.cU3,C.cU2,C.cUt,C.cUC,C.cU4,C.cU5,C.cU0,C.cUn,C.cUo,C.cSB,C.bXG,C.bXH,C.cgW,C.bUR,C.dBT,C.dIJ,C.dIH,C.cdU,C.cdW,C.ce2,C.ce3,C.ce4,C.ce5,C.cdR])
v(A.Q,[C.xD,C.MS,C.J7,C.uo,C.rz,C.aBM,C.MO,C.Db,C.pv])
v(A.ck,[C.dE0,C.cjU,C.cjV,C.cUs,C.cUr,C.cUV,C.cTY,C.cUA,C.cUF,C.cUM,C.cUH,C.cUI,C.cUJ,C.cU6,C.cUv,C.cUw,C.cUP,C.cUN,C.cUT,C.cUU,C.cUY,C.cUX,C.cUW,C.cU1,C.cUd,C.cUy,C.cUx,C.cU9,C.cUa,C.cUb,C.cU8,C.cUc,C.cTZ,C.cU_,C.cUj,C.cUi,C.cUk,C.cUh,C.cUl,C.cUg,C.cUm,C.cUf,C.cUe,C.cUp,C.cSC,C.cSD,C.cSE,C.cSF,C.cSG,C.cSH,C.cSI,C.cgV,C.cdS,C.cdT,C.cdV,C.cdX,C.ce1,C.ce6,C.ce7,C.ced,C.cee,C.cec,C.cef,C.ceb,C.ceg,C.cea,C.ceh,C.ce9,C.cei,C.ce8,C.ce_,C.cdZ,C.ce0,C.cdY])
v(A.cK,[C.dOg,C.cjX,C.cUq,C.cUO,C.cUZ,C.cV1,C.bXI,C.cgS,C.cgT,C.cgU,C.dIG,C.dII,C.bX4])
v(A.X,[C.a9c,C.BD,C.Tv,C.afm,C.ai_,C.a5m,C.Of])
v(A.a7,[C.aNo,C.amg,C.ame,C.aou,C.aoZ,C.aoo,C.ahx])
u(C.aBV,A.DY)
u(C.afn,C.aou)
u(C.aMi,C.aoZ)
v(A.kr,[C.aGg,C.aJB])
u(C.aH8,C.aoo)
u(C.avX,G.yu)
w(C.aou,A.er)
w(C.aoZ,A.er)
w(C.aoo,A.er)})()
A.bF(b.typeUniverse,JSON.parse('{"a9c":{"X":[],"m":[]},"Tv":{"X":[],"m":[]},"afm":{"X":[],"m":[]},"ai_":{"X":[],"m":[]},"Db":{"bw":[]},"aNo":{"a7":["a9c"]},"aBV":{"DY":["~"],"oI":["~"],"h8":["~"],"k5":["~"],"eX":["~"],"eX.T":"~","h8.T":"~"},"BD":{"X":[],"m":[]},"amg":{"a7":["BD"]},"ame":{"a7":["Tv"]},"afn":{"a7":["afm"]},"aMi":{"a7":["ai_"]},"aGg":{"b7":[]},"aJB":{"b7":[]},"a5m":{"X":[],"m":[]},"Of":{"X":[],"m":[]},"aH8":{"a7":["a5m"]},"ahx":{"a7":["Of"]},"avX":{"yu":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.K
return{G:w("MO"),l:w("MS"),I:w("rz"),u:w("xD"),c:w("pv"),V:w("q<bv>"),W:w("q<F>"),A:w("q<rz>"),Y:w("q<xD>"),R:w("q<fM>"),r:w("q<pv>"),X:w("q<aQ>"),E:w("q<L<c>>"),t:w("q<V<c,@>>"),T:w("q<uo>"),J:w("q<xX>"),v:w("q<fk>"),s:w("q<c>"),Z:w("q<k3>"),k:w("q<m6>"),p:w("q<m>"),n:w("q<U>"),a:w("q<a9<A>()>"),B:w("c8<a7<X>>"),C:w("c8<q3<~>>"),b:w("L<pv>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),e:w("ab<c,c>"),w:w("d5"),_:w("uo"),K:w("Q"),g:w("aaJ<Q?>"),d:w("J7"),F:w("oM"),m:w("aBM"),N:w("c"),o:w("yu"),L:w("aZ<v>"),O:w("z<c>"),U:w("R<c>"),h:w("bC<~>"),i:w("aT<~>"),q:w("fl"),y:w("A"),z:w("@"),S:w("o"),D:w("MS?"),M:w("L<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aAi=new C.MO(!1,null)
D.aAj=new C.MO(!0,null)
D.JP=new C.MO(!0,!0)
D.b38=new A.O(16,10,16,6)
D.eik=new A.E("Conversas passadas",null,Ac.IF,null,null,null,null,null,null,null,null)
D.der=new A.C(D.b38,D.eik,null)
D.aAs=new A.bW(B.a8,null,null,D.der,null)
D.aGv=new A.ay(B.eJ,B.eJ,B.eJ,AU.RY)
D.aHu=new A.aC(0,240,0,1/0)
D.aHD=new A.aC(240,340,0,1/0)
D.dcZ=new A.v(-14,0)
D.aKw=new A.bv(0,B.ap,B1.m3,D.dcZ,36)
D.dda=new A.v(-4,0)
D.aKJ=new A.bv(0,B.ap,AD.LD,D.dda,22)
D.cJ3=w([D.aKw,D.aKJ],x.V)
D.aIp=new A.u(B.L,null,null,null,D.cJ3,null,B.k)
D.aIs=new A.u(F.ev,null,null,null,null,null,B.k)
D.aJC=new A.u(F.ev,null,AG.Wa,null,null,null,B.k)
D.aQc=new C.Db("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aQd=new C.Db(y.f)
D.aQe=new C.Db(y.g)
D.aQf=new C.Db("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aQg=new C.Db("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aRl=new A.F(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.q)
D.aV1=new A.F(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.q)
D.aV3=new A.F(1,0.1803921568627451,0.6196078431372549,0.3568627450980392,B.q)
D.aZF=new A.ih(0.55,0,0.85,0.36)
D.ffX=new C.aGg(null)
D.dMY=new A.ao(224,224)
D.aZT=new A.Ad(D.ffX,null,D.dMY,null,null)
D.b0t=new A.hV(20,null,null,null,B.a0,null)
D.b1i=new A.b2(36e4)
D.a_m=new A.O(0,10,0,6)
D.b32=new A.O(16,0,16,96)
D.b3f=new A.O(16,12,16,8)
D.b4r=new A.O(20,16,12,4)
D.b5u=new A.O(4,10,4,10)
D.b5w=new A.O(4,2,0,2)
D.ems=new A.E("Fontes usadas",null,A2.Un,null,null,null,null,null,null,null,null)
D.b6L=new A.aO(1,B.P,D.ems,null)
D.emd=new A.E("Praticar este tema",null,A2.Un,null,null,null,null,null,null,null,null)
D.b7y=new A.aO(1,B.P,D.emd,null)
D.elG=new A.E("Chat Jur\xeddico",null,AM.IH,null,null,null,null,null,null,null,null)
D.b7M=new A.aO(1,B.P,D.elG,null)
D.boO=new A.af(985182,"MaterialIcons",!1)
D.bo4=new A.af(62441,"MaterialIcons",!1)
D.bpH=new A.a4(D.bo4,18,null,null,null,null)
D.bpR=new A.a4(Q.E3,14,B.o,null,null,null)
D.bpY=new A.a4(B_.nw,26,B.a2,null,null,null)
D.bqz=new A.a4(B.aK,18,null,null,null,null)
D.a37=new A.a4(B0.oZ,null,null,null,null,null)
D.brh=new A.a4(Q.E3,14,B.a2,null,null,null)
D.brz=new A.a4(B.cN,18,B.a2,null,null,null)
D.bm1=new A.af(57648,"MaterialIcons",!1)
D.btl=new A.a4(D.bm1,28,null,null,null,null)
D.bto=new A.a4(Aq.Oc,16,null,null,null,null)
D.btu=new A.a4(AW.a2d,18,null,null,null,null)
D.btF=new A.a4(B.ft,null,B.o,null,null,null)
D.a2j=new A.af(61562,"MaterialIcons",!1)
D.btY=new A.a4(D.a2j,null,B.o,null,null,null)
D.bnV=new A.af(62126,"MaterialIcons",!1)
D.buT=new A.a4(D.bnV,null,null,null,null,null)
D.bv_=new A.a4(Ai.hr,18,B.a2,null,null,null)
D.bvG=new A.a4(B.aK,null,B.o,null,null,null)
D.bvJ=new A.a4(D.a2j,18,null,null,null,null)
D.bw2=new A.a4(B.cN,12,B.a2,null,null,null)
D.byn=new A.fN(null,null,null,"Tema",K.AQ,null,null,null,null,null,null,"Ex.: boa-f\xe9 objetiva",null,K.AQ,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,B.L,null,null,null,null,null,null,null,Az.vQ,!0,null,null,null,null,null)
D.dE8=new A.dC(["STF",0,0,4.6,Aa.cp])
D.dEC=new A.dC(["Jurisprud\xeancia",45,0.7,5.2,B.h_])
D.dEL=new A.dC(["STJ",90,1.4,4.8,B.bW])
D.dEs=new A.dC(["Leis",135,2.1,4.4,W.bB])
D.dEA=new A.dC(["S\xfamulas",180,2.8,5,A5.i3])
D.dEv=new A.dC(["Constitui\xe7\xe3o",225,3.5,5.4,B.dm])
D.dEP=new A.dC(["Doutrina",270,4.2,4.7,Ay.ja])
D.dEt=new A.dC(["Precedentes",315,4.9,5.1,A6.cT])
D.c_p=w([D.dE8,D.dEC,D.dEL,D.dEs,D.dEA,D.dEv,D.dEP,D.dEt],A.K("q<+(c,U,U,U,F)>"))
D.c23=w([5,10,20],A.K("q<o>"))
D.c29=w(["f\xe1cil","m\xe9dia","dif\xedcil"],x.s)
D.dEz=new A.dC([B.dq,22,0.35,4.1,E.iB])
D.dEB=new A.dC([B.eA,67,1.05,4.7,E.iD])
D.dEd=new A.dC([B.fs,112,1.75,5,Aa.cp])
D.dEK=new A.dC([B.bU,157,2.45,4.4,B.bs])
D.dEy=new A.dC([B.aK,202,3.15,4.9,W.bB])
D.dEg=new A.dC([B.el,247,3.85,4.6,A5.i3])
D.dEM=new A.dC([B.nA,292,4.55,5.2,B.h_])
D.dEn=new A.dC([B.ft,337,5.25,4.8,A6.cT])
D.ccM=w([D.dEz,D.dEB,D.dEd,D.dEK,D.dEy,D.dEg,D.dEM,D.dEn],A.K("q<+(af,U,U,U,F)>"))
D.cmO=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.cnn=w([0,0.34,0.6,0.82],x.n)
D.cti=w([],A.K("q<ph>"))
D.FM=w([],x.Y)
D.abW=w([],x.r)
D.Qj=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.Qk=w(["tema_central","assunto","disciplina","enunciado"],x.s)
D.dvW=new A.Y("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.dvz=new A.Y("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dxr=new A.Y("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.cGX=w([D.dvW,D.dvz,D.dxr],A.K("q<+(c,c)>"))
D.Qr=w(["tema","subtema","area","pergunta"],x.s)
D.cQ2=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.d5g={acao:0,acoes:1,acordao:2,acusacao:3,administracao:4,aeronautico:5,agencia:6,agrario:7,alem:8,alimentacao:9,alvara:10,ameaca:11,analise:12,anulavel:13,apelacao:14,aplicacao:15,apos:16,associacao:17,ate:18,atencao:19,atraves:20,audiencia:21,autorizacao:22,basica:23,basico:24,beneficio:25,beneficios:26,brasil:27,camara:28,capitulo:29,caracteristica:30,certidao:31,cidadao:32,cidadaos:33,citacao:34,clausula:35,clausulas:36,codigo:37,codigos:38,competencia:39,conclusao:40,consorcio:41,constituicao:42,contemporaneo:43,conteudo:44,conteudos:45,contratacao:46,contribuicao:47,controversia:48,crianca:49,critica:50,culpavel:51,duvida:52,ha:53,decadencia:54,decisao:55,decisoes:56,definicao:57,denuncia:58,detencao:59,determinacao:60,devera:61,diferenca:62,disponiveis:63,disponivel:64,divorcio:65,educacao:66,eficacia:67,eleicao:68,eleicoes:69,eletronica:70,eletronico:71,escrivao:72,especie:73,especifica:74,especifico:75,estao:76,evidencia:77,evolucao:78,excecao:79,execucao:80,exercicio:81,exercicios:82,existencia:83,familia:84,federacao:85,ferias:86,fianca:87,fiscalizacao:88,funcao:89,funcionario:90,funcoes:91,fundacao:92,genero:93,heranca:94,heterogeneo:95,historia:96,homogeneo:97,ilicito:98,impossivel:99,imprescritivel:100,inafiancavel:101,indenizacao:102,independencia:103,inquerito:104,instancia:105,instrucao:106,interpretacao:107,intimacao:108,introducao:109,invalido:110,inventario:111,investigacao:112,ja:113,judiciario:114,juridica:115,juridicas:116,juridico:117,juridicos:118,jurisdicao:119,jurisprudencia:120,justica:121,legislacao:122,legitima:123,legitimo:124,lesao:125,lesoes:126,licenca:127,licitacao:128,licito:129,maritimo:130,materia:131,materias:132,maximo:133,mes:134,minerario:135,minimo:136,ministerio:137,municipio:138,municipios:139,nao:140,necessaria:141,necessario:142,notificacao:143,numero:144,numeros:145,obrigacao:146,obrigacoes:147,obrigatoria:148,obrigatorio:149,observacao:150,oficio:151,opiniao:152,orcamentario:153,orgao:154,orgaos:155,paragrafo:156,pericia:157,petrea:158,petreas:159,podera:160,polemica:161,politica:162,politico:163,portugues:164,possivel:165,pratica:166,pratico:167,precatoria:168,prescricao:169,previdencia:170,previdenciario:171,principio:172,principios:173,prisao:174,protecao:175,provisorio:176,proxima:177,proximo:178,publica:179,publico:180,punivel:181,questao:182,questoes:183,reclusao:184,regulamentacao:185,relacao:186,relatorio:187,republica:188,resolucao:189,reu:190,revogacao:191,rogatoria:192,salario:193,sao:194,saude:195,secao:196,seguranca:197,semelhanca:198,sentenca:199,sera:200,serao:201,servico:202,servicos:203,simultaneo:204,sintese:205,situacao:206,subtitulo:207,subtracao:208,sucessao:209,sumula:210,sumulas:211,tambem:212,temporario:213,tendencia:214,teorico:215,territorio:216,titulo:217,topico:218,topicos:219,transito:220,tres:221,tributaria:222,tributario:223,ultima:224,ultimo:225,uniao:226,unica:227,unico:228,urbanistico:229,urgencia:230,usucapiao:231,valida:232,valido:233,vigencia:234,violencia:235,vitima:236,vitimas:237}
D.cYB=new A.a3(D.d5g,["a\xe7\xe3o","a\xe7\xf5es","ac\xf3rd\xe3o","acusa\xe7\xe3o","administra\xe7\xe3o","aeron\xe1utico","ag\xeancia","agr\xe1rio","al\xe9m","alimenta\xe7\xe3o","alvar\xe1","amea\xe7a","an\xe1lise","anul\xe1vel","apela\xe7\xe3o","aplica\xe7\xe3o","ap\xf3s","associa\xe7\xe3o","at\xe9","aten\xe7\xe3o","atrav\xe9s","audi\xeancia","autoriza\xe7\xe3o","b\xe1sica","b\xe1sico","benef\xedcio","benef\xedcios","Brasil","c\xe2mara","cap\xedtulo","caracter\xedstica","certid\xe3o","cidad\xe3o","cidad\xe3os","cita\xe7\xe3o","cl\xe1usula","cl\xe1usulas","c\xf3digo","c\xf3digos","compet\xeancia","conclus\xe3o","cons\xf3rcio","Constitui\xe7\xe3o","contempor\xe2neo","conte\xfado","conte\xfados","contrata\xe7\xe3o","contribui\xe7\xe3o","controv\xe9rsia","crian\xe7a","cr\xedtica","culp\xe1vel","d\xfavida","h\xe1","decad\xeancia","decis\xe3o","decis\xf5es","defini\xe7\xe3o","den\xfancia","deten\xe7\xe3o","determina\xe7\xe3o","dever\xe1","diferen\xe7a","dispon\xedveis","dispon\xedvel","div\xf3rcio","educa\xe7\xe3o","efic\xe1cia","elei\xe7\xe3o","elei\xe7\xf5es","eletr\xf4nica","eletr\xf4nico","escriv\xe3o","esp\xe9cie","espec\xedfica","espec\xedfico","est\xe3o","evid\xeancia","evolu\xe7\xe3o","exce\xe7\xe3o","execu\xe7\xe3o","exerc\xedcio","exerc\xedcios","exist\xeancia","fam\xedlia","federa\xe7\xe3o","f\xe9rias","fian\xe7a","fiscaliza\xe7\xe3o","fun\xe7\xe3o","funcion\xe1rio","fun\xe7\xf5es","funda\xe7\xe3o","g\xeanero","heran\xe7a","heterog\xeaneo","hist\xf3ria","homog\xeaneo","il\xedcito","imposs\xedvel","imprescrit\xedvel","inafian\xe7\xe1vel","indeniza\xe7\xe3o","independ\xeancia","inqu\xe9rito","inst\xe2ncia","instru\xe7\xe3o","interpreta\xe7\xe3o","intima\xe7\xe3o","introdu\xe7\xe3o","inv\xe1lido","invent\xe1rio","investiga\xe7\xe3o","j\xe1","judici\xe1rio","jur\xeddica","jur\xeddicas","jur\xeddico","jur\xeddicos","jurisdi\xe7\xe3o","jurisprud\xeancia","justi\xe7a","legisla\xe7\xe3o","leg\xedtima","leg\xedtimo","les\xe3o","les\xf5es","licen\xe7a","licita\xe7\xe3o","l\xedcito","mar\xedtimo","mat\xe9ria","mat\xe9rias","m\xe1ximo","m\xeas","miner\xe1rio","m\xednimo","minist\xe9rio","munic\xedpio","munic\xedpios","n\xe3o","necess\xe1ria","necess\xe1rio","notifica\xe7\xe3o","n\xfamero","n\xfameros","obriga\xe7\xe3o","obriga\xe7\xf5es","obrigat\xf3ria","obrigat\xf3rio","observa\xe7\xe3o","of\xedcio","opini\xe3o","or\xe7ament\xe1rio","\xf3rg\xe3o","\xf3rg\xe3os","par\xe1grafo","per\xedcia","p\xe9trea","p\xe9treas","poder\xe1","pol\xeamica","pol\xedtica","pol\xedtico","portugu\xeas","poss\xedvel","pr\xe1tica","pr\xe1tico","precat\xf3ria","prescri\xe7\xe3o","previd\xeancia","previdenci\xe1rio","princ\xedpio","princ\xedpios","pris\xe3o","prote\xe7\xe3o","provis\xf3rio","pr\xf3xima","pr\xf3ximo","p\xfablica","p\xfablico","pun\xedvel","quest\xe3o","quest\xf5es","reclus\xe3o","regulamenta\xe7\xe3o","rela\xe7\xe3o","relat\xf3rio","rep\xfablica","resolu\xe7\xe3o","r\xe9u","revoga\xe7\xe3o","rogat\xf3ria","sal\xe1rio","s\xe3o","sa\xfade","se\xe7\xe3o","seguran\xe7a","semelhan\xe7a","senten\xe7a","ser\xe1","ser\xe3o","servi\xe7o","servi\xe7os","simult\xe2neo","s\xedntese","situa\xe7\xe3o","subt\xedtulo","subtra\xe7\xe3o","sucess\xe3o","s\xfamula","s\xfamulas","tamb\xe9m","tempor\xe1rio","tend\xeancia","te\xf3rico","territ\xf3rio","t\xedtulo","t\xf3pico","t\xf3picos","tr\xe2nsito","tr\xeas","tribut\xe1ria","tribut\xe1rio","\xfaltima","\xfaltimo","uni\xe3o","\xfanica","\xfanico","urban\xedstico","urg\xeancia","usucapi\xe3o","v\xe1lida","v\xe1lido","vig\xeancia","viol\xeancia","v\xedtima","v\xedtimas"],A.K("a3<c,c>"))
D.Up=new A.t(!0,B.a2,null,null,null,null,null,B.p,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eni=new A.E("Esta resposta n\xe3o trouxe fonte externa consultada. Abaixo est\xe1 s\xf3 a base legal citada no texto.",null,D.Up,null,null,null,null,null,null,null,null)
D.ddL=new A.C(B.cg,D.eni,null)
D.d4p=new AE.DO(B.cu,"Ouvindo no Chat Jur\xeddico",null)
D.des=new A.C(Ae.kr,D.d4p,null)
D.e9_=new A.E("Sem conversas ainda.",null,B.bM,null,null,null,null,null,null,null,null)
D.df_=new A.C(AN.ML,D.e9_,null)
D.aWF=new A.F(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.q)
D.aU2=new A.F(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.q)
D.c58=w([B.C,D.aWF,D.aU2],x.W)
D.clu=w([0,0.72,1],x.n)
D.dsf=new A.kS(B.x,0.5,B.Q,null,0,D.c58,D.clu,null)
D.dzO=new A.aG(0.82,0.35,0.1)
D.dBr=new A.aG(0.55,0.25,0.2)
D.dC7=new A.aG(1,0.45,0)
D.dDe=new A.d0([-2.55,1.45,0.52,2.2])
D.dDh=new A.d0([0.55,1.45,0.52,2.2])
D.dDj=new A.d0(["pdf",B.bU,"PDF","Anexar documento"])
D.bmW=new A.af(61214,"MaterialIcons",!1)
D.dDy=new A.d0(["camera",D.bmW,"C\xe2mera","Tirar foto"])
D.dDQ=new A.d0([-0.75,0.72,0.2,1.4])
D.dDY=new A.d0([2.35,0.72,0.2,1.4])
D.dGX=new A.fp("/chat-juridico",null)
D.bwS=new A.a4(AR.O5,14,B.o,null,null,null)
D.eb2=new A.E("An\xe1lise em tempo real",null,A4.ww,null,null,null,B.w,null,1,null,null)
D.b98=new A.bO(1,B.al,D.eb2,null)
D.cc5=w([D.bwS,B.O,D.b98],x.p)
D.dI2=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cc5,null)
D.d6B={o:0,a:1,os:2,as:3,de:4,da:5,do:6,das:7,dos:8,e:9,em:10,no:11,na:12,nos:13,nas:14,que:15,qual:16,quais:17,como:18,por:19,para:20,com:21,sem:22,sobre:23,explique:24,explica:25,diferenca:26,entre:27,funciona:28,sao:29,"\xe9":30,um:31,uma:32,ao:33,aos:34,se:35,me:36}
D.dL8=new A.c5(D.d6B,37,A.K("c5<c>"))
D.ati=new A.ao(0,46)
D.dNi=new A.ao(72,72)
D.dOf=new A.aa(20,20,AJ.KG,null)
D.eex=new A.E("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dP7=new A.eg(D.eex,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eci=new A.E("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dPO=new A.eg(D.eci,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dQG=new G.QE(B.A,B.A,B.A,B.A,B.bn,B.A,B.cJ)
D.dZG=new A.t(!0,B.f,null,null,null,null,16,B.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avQ=new A.t(!0,B.f,null,null,null,null,null,B.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1x=new A.t(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3I=new A.t(!0,B.a2,null,null,null,null,null,B.p,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5u=new A.t(!0,null,null,null,null,null,16,B.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6f=new A.t(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaJ=new A.E("Virar card",null,null,null,null,null,null,null,null,null,null)
D.ef_=new A.E("Praticar",null,null,null,null,null,null,null,null,null,null)
D.ei3=new A.E("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.ejr=new A.E("Nenhuma base legal foi citada nesta resposta.",null,H.c_,null,null,null,null,null,null,null,null)
D.ejY=new A.E("Personalizar...",null,Ar.t9,null,null,null,null,null,null,null,null)
D.e2p=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,23,B.an,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emF=new A.E("Como posso ajudar hoje?",null,D.e2p,B.I,null,null,null,null,null,null,null)
D.f3I=new A.z("chat-juridico-voltar",x.O)
D.f4g=new A.z("chat-juridico-horizonte-eventos",x.O)
D.f8l=new A.z("chat-juridico-buraco-negro",x.O)
D.f8r=new A.z("chat-praticar-tema",x.O)
D.ayF=new A.z("chat-juridico-microfone",x.O)
D.f8L=new A.z("chat-juridico-campo",x.O)
D.f9z=new A.z("chat-anexo-disparar",x.O)
D.fa4=new A.z("chat-menu-conversas",x.O)
D.fb9=new A.z("chat-juridico-tela-dedicada",x.O)
D.fbF=new A.z("chat-nova-conversa",x.O)
D.fcl=new A.z("chat-analise-tempo-real-selo",x.O)
D.fct=new A.z("chat-praticar-salvar",x.O)
D.fcR=new A.z("chat-juridico-enviar",x.O)
D.fdf=new A.z("chat-praticar-gerar",x.O)
D.fdq=new A.z("chat-praticar",x.O)
D.fgE=new C.afm(null)
D.fka=new C.ai_(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f_e","eib",()=>A.S("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["JJ58eN+98xuikO7mrM72ucy2qkE="]=a.current})($__dart_deferred_initializers__);