((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,K,A5,A6,A7,A8,A9,T,Aa,Ab,Ac,L,Ad,Ae,Af,Ag,U,Ah,V,Ai,Aj,W,G,X,Ak,C={
eoz(d){var w,v,u,t,s=null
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
aqA(d,e){return C.eKs(d,e)},
eKs(c3,c4){var w=0,v=A.l(x.m),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$aqA=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:c2=$.b1().b
c2===$&&A.f()
q=c2.gaN().e.a
if(q==null)throw A.y(D.aRg)
c2=c3.length
a6=c2>12?B.c.fg(c3,c2-12):c3
c2=x.N
a7=x.z
a8=x.t
a9=A.a([A.a5(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\nAn\xe1lise em tempo real sempre ligada: use informa\xe7\xf5es jur\xeddicas atualizadas e jurisprud\xeancia recente quando forem pertinentes, sem inventar julgado, s\xfamula ou fonte.\nREGRAS DE ESTILO E FORMATO:\n- Nunca use negrito, nem com ** nem com __. Corpo e t\xedtulos em peso normal.\n- Organize em blocos curtos com estes t\xedtulos, nesta ordem, omitindo bloco que n\xe3o se aplicar: ## Resposta direta, ## Fundamento legal, ## Tabela, ## Exemplo pr\xe1tico, ## Pegadinha, ## Resumo para guardar, ## Base legal e fontes.\n- Resposta direta com no m\xe1ximo 3 frases. Fundamento legal cita artigo e lei com exatid\xe3o. Tabela s\xf3 quando comparar ou listar requisitos, em Markdown GFM, cada linha em sua pr\xf3pria linha, c\xe9lulas curtas. Exemplo pr\xe1tico concreto e curto. Pegadinha s\xf3 confus\xe3o real comum. Resumo para guardar em 1 frase.\n- Em Base legal e fontes liste s\xf3 artigos, leis e refer\xeancias oficiais realmente usados, com link oficial quando souber o endere\xe7o exato. N\xe3o invente fonte consultada."],c2,a7)],a8)
for(b0=a6.length,b1=0;b1<a6.length;a6.length===b0||(0,A.I)(a6),++b1){b2=a6[b1]
b3=b2.r
b4=b2.b
if(b3!=null){b5=b2.c
b6=b3.c
a9.push(A.a5(["role",b4,"content",A.a([A.a5(["type","text","text",b5.length===0?"[Arquivo Anexado: "+b6+"]":b5+"\n\n[Arquivo Anexado: "+b6+"]"],c2,c2),C.ebX(b3)],a8)],c2,a7))}else a9.push(A.a5(["role",b4,"content",b2.c],c2,a7))}p=a9
b7=A.aqY()
o=b7==null?new A.zT(A.a([],x.X)):b7
t=3
b8=A.aBw("POST",A.d3("https://api-estudos.direitoprime.com.br/functions/v1/assistente-juridica",0,null))
b8.r.v(0,A.a5(["Content-Type","application/json","apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3NTUxMjk0LCJleHAiOjIxMTI5MTEyOTR9.b0n8MAeImj4L33wzi7E4eNGkjAhlVZg0PnIcRTIKcaI","Authorization","Bearer "+q.c],c2,c2))
n=A.ca(Z.dFn(p,"chat"),c2,a7)
J.bm(n,"stream",!0)
b8.svY(0,B.U.bi(n,null))
m=b8
w=6
return A.b(J.dXh(o,m).aL(0,A7.CF),$async$aqA)
case 6:l=c7
if(l.b===403)throw A.y(D.aRj)
if(l.b===429)throw A.y(D.aRi)
if(l.b>=400)throw A.y(D.aRh)
k=""
j=""
n=l.w
n=new A.v4(A.cw(B.nX.po(n),"stream",x.K))
t=7
c2=x.f,a7=x.j
case 10:w=12
return A.b(n.t(),$async$aqA)
case 12:if(!c7){w=11
break}i=n.gC(0)
j=J.b_Y(j,i)
a8=j
a9=J.P(a8)
b0=a9.gD(a8)
if(0>b0)A.aF(A.fz(0,0,a9.gD(a8),null,null))
if(!A.dp(a8,"data:",0)){w=10
break}h=J.MC(j,"\n")
j=J.dXg(h)
for(a8=h,a9=a8.length,b1=0;b1<a8.length;a8.length===a9||(0,A.I)(a8),++b1){g=a8[b1]
f=J.x9(g)
if(!J.zG(f,"data:"))continue
e=B.b.q(J.a3Y(f,5))
if(J.A(e,"[DONE]")||J.aq(e)===0)continue
try{d=B.U.bA(0,e,null)
if(c2.b(d)){a0=J.w(d,"choices")
if(a7.b(a0)&&J.ch(a0)&&c2.b(J.eK(a0))){b9=J.w(c2.a(J.eK(a0)),"delta")
a1=b9==null?J.w(c2.a(J.eK(a0)),"message"):b9
if(c2.b(a1)){b0=J.w(a1,"content")
a2=A.n(b0==null?"":b0)
if(J.aq(a2)!==0){k=J.b_Y(k,a2)
c4.$1(k)}}}}}catch(c5){}}w=10
break
case 11:r.push(9)
w=8
break
case 7:r=[3]
case 8:t=3
w=13
return A.b(n.T(0),$async$aqA)
case 13:w=r.pop()
break
case 9:if(J.x9(k).length===0&&J.x9(j).length!==0){try{a3=B.U.bA(0,j,null)
n=x.f
if(n.b(a3)){a4=J.w(a3,"choices")
if(x.j.b(a4)&&J.ch(a4)&&n.b(J.eK(a4))){a5=J.w(n.a(J.eK(a4)),"message")
if(n.b(a5)){n=J.w(a5,"content")
k=A.n(n==null?"":n)}}if(J.aq(k)===0){n=J.w(a3,"reply")
if(n==null)n=J.w(a3,"answer")
if(n==null)n=J.w(a3,"text")
k=A.n(n==null?"":n)}}}catch(c5){c1=j
k=c1}if(J.x9(k).length!==0)c4.$1(J.x9(k))}if(J.x9(k).length===0)throw A.y(D.aRf)
n=J.x9(k)
u=new C.aBA(n,D.Fj)
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
J.a3W(o)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aqA,v)},
eby(d){var w,v=B.c.gal(d.toLowerCase().split("."))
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
ebX(d){var w,v=d.a
if(B.b.O(v,"image/")){w=x.N
return A.a5(["type","image_url","image_url",A.a5(["url","data:"+v+";base64,"+d.b],w,w)],w,x.z)}if(B.b.O(v,"audio/")){v=B.c.gal(v.split("/"))
w=x.N
return A.a5(["type","input_audio","input_audio",A.a5(["data",d.b,"format",A.a7(v,"mpeg","mp3")],w,w)],w,x.z)}w=x.N
return A.a5(["type","file","file",A.a5(["filename",d.c,"file_data","data:"+v+";base64,"+d.b],w,w)],w,x.z)},
eOD(d,e){var w,v=A.V("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).bp(d),u=A.V("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).bp(d),t=v==null?null:v.b[1],s=B.b.q(t==null?B.c.gN(d.split("\n")):t)
if(u==null)w=D.PW
else{t=new A.aa(A.a(u.b[1].split("|"),x.s),new C.dKC(),x.e).bE(0,new C.dKD())
t=A.kj(t,4,t.$ti.i("K.E"))
w=A.G(t,A.N(t).i("K.E"))}if(s.length===0)t=B.b.O(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else t=s
return new C.J2(!1,t,w.length===0?D.PW:w)},
eq6(d){var w,v,u,t,s,r,q,p,o=null
if(!x.f.b(d))return o
w=J.P(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return o
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.aj(s);v.t();){r=C.eoz(v.gC(v))
if(r!=null)t.push(r)}v=w.h(d,"id")
v=A.n(v==null?"":v)
q=J.A(w.h(d,"role"),"user")?"user":"assistant"
p=A.c8(w.h(d,"createdAt"))
p=p==null?o:B.l.a8(p)
if(p==null)p=0
w=w.h(d,"attachmentName")
return new C.up(v,q,u,p,t,o,o,w==null?o:J.a3(w))},
elV(d){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=A.a([],x.T)
v=J.P(d)
u=v.h(d,"messages")
if(x.j.b(u))for(t=J.aj(u);t.t();){s=C.eq6(t.gC(t))
if(s!=null)w.push(s)}if(w.length===0)return null
t=v.h(d,"id")
t=A.n(t==null?"":t)
r=v.h(d,"title")
r=A.n(r==null?"Conversa":r)
v=A.c8(v.h(d,"updatedAt"))
v=v==null?null:B.l.a8(v)
return new C.rA(t,r,w,v==null?0:v)},
dCn(d){return C.eHx(d)},
eHx(a2){var w=0,v=A.l(x.d),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dCn=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dCo(a2)
a0=$.b1().b
a0===$&&A.f()
r=a0
q=r.gaN().e.a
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
return A.b(a0.kf("assistente-juridica",Z.dFn(A.a([A.a5(["role","user","content",A.a([A.a5(["type","text","text",p],h,h),C.ebX(a2)],f)],h,x.z)],f),"chat_anexo"),g).aL(0,B.nd),$async$dCn)
case 7:o=a5
n=o.a
if(typeof n=="string")try{n=B.U.bA(0,n,null)}catch(a3){m=A.a2(a3)
l=A.am(a3)}k=""
a0=x.f
if(a0.b(n)){j=J.w(n,"choices")
if(x.j.b(j)&&J.ch(j)&&a0.b(J.eK(j))){i=J.w(a0.a(J.eK(j)),"message")
if(a0.b(i)){a0=J.w(i,"content")
k=B.b.q(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=J.w(n,"reply")
if(a0==null)a0=J.w(n,"answer")
if(a0==null)a0=J.w(n,"text")
k=B.b.q(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=d.$0()
u=a0
w=1
break}a0=C.eOD(k,a2)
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
return A.k($async$dCn,v)},
Mx(){var w=0,v=A.l(x.B),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Mx=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.b1().b
h===$&&A.f()
r=h
h=r.gaN().e.a
q=h==null?null:h.r
if(q==null){u=D.aB9
w=1
break}if(A.vf(q.z)){u=D.Jl
w=1
break}t=4
h={}
p=null
t=8
w=11
return A.b(r.a0("profiles").aD(0,"is_premium, plano").aa("id",q.a).f_().aL(0,B.bj),$async$Mx)
case 11:p=a0
t=4
w=10
break
case 8:t=7
g=s.pop()
k=r.a0("profiles").aD(0,"is_premium")
w=12
return A.b(k.aa("id",q.a).f_().aL(0,B.bj),$async$Mx)
case 12:p=a0
w=10
break
case 7:w=4
break
case 10:k=q.z
j=p
j=Ao.dVv(j==null?null:J.w(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.w(i,"plano")
i=i==null?null:J.a3(i)}if(A.vf(k)||j||An.ec0(i)){u=D.Jl
w=1
break}o=new A.aL(Date.now(),0,!1).cU().c4()
k=h.a=!1
n=new C.dMs(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",A_.OY),$async$Mx)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",A_.Pl),$async$Mx)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cRk),$async$Mx)
case 19:case 17:case 14:m=a0
if(m){u=D.Jl
w=1
break}h=h.a?null:k
u=new C.MG(!0,h)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=D.aBa
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mx,v)},
et2(d,e,f){var w=null,v=e?B.a1:B.a_j,u=e?B.a1:D.b2w,t=A.a([],x.a),s=$.ba,r=x.x,q=x.h,p=A.nf(B.h9),o=A.a([],x.I),n=$.ay(),m=$.ba
return new C.aBJ(new C.bAK(d),new C.bAL(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.au(x.g),new A.c7(w,x.C),new A.c7(w,x.J),new A.qH(),w,0,new A.bD(new A.aT(s,r),q),p,o,w,f,new A.eg(w,n),new A.bD(new A.aT(m,r),q),new A.bD(new A.aT(m,r),q))},
eHe(d,e,f){return A.ad(d,!0).ai(C.et2(new C.dBN(f,e),A.ac(d,B.aB,x.w).w.ax,D.dHL))},
e2W(d,e,f){return new C.By(f,e,d,null)},
xE:function xE(d,e){this.a=d
this.b=e},
MK:function MK(d,e,f){this.a=d
this.b=e
this.c=f},
J2:function J2(d,e,f){this.a=d
this.b=e
this.c=f},
dKC:function dKC(){},
dKD:function dKD(){},
up:function up(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
boj:function boj(){},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b7Z:function b7Z(){},
aBA:function aBA(d,e){this.a=d
this.b=e},
MG:function MG(d,e){this.a=d
this.b=e},
D2:function D2(d){this.a=d},
dCo:function dCo(d){this.a=d},
dMs:function dMs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a93:function a93(d,e){this.c=d
this.a=e},
aNb:function aNb(d){this.d=d
this.c=this.a=null},
ciT:function ciT(d,e){this.a=d
this.b=e},
ciU:function ciU(d,e){this.a=d
this.b=e},
ciS:function ciS(){},
ciV:function ciV(){},
ciW:function ciW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBJ:function aBJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.ho=d
_.lj=e
_.kH=f
_.mx=g
_.lY=h
_.eK=i
_.bG=j
_.be=k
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
_.js$=u
_.nt$=v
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
bAK:function bAK(d){this.a=d},
bAL:function bAL(d){this.a=d},
dBN:function dBN(d,e){this.a=d
this.b=e},
By:function By(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am8:function am8(d,e,f,g,h){var _=this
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
cTs:function cTs(d,e){this.a=d
this.b=e},
cTq:function cTq(){},
cTr:function cTr(d,e){this.a=d
this.b=e},
cU_:function cU_(d){this.a=d},
cU0:function cU0(){},
cTu:function cTu(d){this.a=d},
cTV:function cTV(d){this.a=d},
cSY:function cSY(d,e){this.a=d
this.b=e},
cTA:function cTA(d,e){this.a=d
this.b=e},
cTz:function cTz(d){this.a=d},
cTB:function cTB(){},
cTF:function cTF(d,e,f){this.a=d
this.b=e
this.c=f},
cTG:function cTG(){},
cTK:function cTK(d,e){this.a=d
this.b=e},
cTM:function cTM(d,e,f){this.a=d
this.b=e
this.c=f},
cTL:function cTL(d){this.a=d},
cTH:function cTH(d,e,f){this.a=d
this.b=e
this.c=f},
cTE:function cTE(d){this.a=d},
cTI:function cTI(d,e,f){this.a=d
this.b=e
this.c=f},
cTJ:function cTJ(d){this.a=d},
cT7:function cT7(d){this.a=d},
cT6:function cT6(d,e,f){this.a=d
this.b=e
this.c=f},
cTv:function cTv(d,e){this.a=d
this.b=e},
cTw:function cTw(d,e){this.a=d
this.b=e},
cTD:function cTD(d){this.a=d},
cTO:function cTO(d){this.a=d},
cTP:function cTP(d,e,f){this.a=d
this.b=e
this.c=f},
cTS:function cTS(d){this.a=d},
cTR:function cTR(d){this.a=d},
cTQ:function cTQ(d){this.a=d},
cTN:function cTN(d){this.a=d},
cTT:function cTT(d){this.a=d},
cTU:function cTU(d){this.a=d},
cTY:function cTY(d,e){this.a=d
this.b=e},
cTZ:function cTZ(d,e){this.a=d
this.b=e},
cTX:function cTX(d,e){this.a=d
this.b=e},
cTW:function cTW(d,e,f){this.a=d
this.b=e
this.c=f},
cT3:function cT3(){},
cT2:function cT2(d){this.a=d},
cT1:function cT1(d){this.a=d},
cTt:function cTt(){},
cU1:function cU1(d){this.a=d},
cTd:function cTd(d,e){this.a=d
this.b=e},
cTy:function cTy(d,e){this.a=d
this.b=e},
cTx:function cTx(d,e){this.a=d
this.b=e},
cT9:function cT9(d,e){this.a=d
this.b=e},
cTa:function cTa(d,e){this.a=d
this.b=e},
cTb:function cTb(d){this.a=d},
cT8:function cT8(d){this.a=d},
cTc:function cTc(d,e){this.a=d
this.b=e},
cTC:function cTC(){},
cT4:function cT4(d){this.a=d},
cT5:function cT5(d,e,f){this.a=d
this.b=e
this.c=f},
cT0:function cT0(d,e){this.a=d
this.b=e},
cSZ:function cSZ(d){this.a=d},
cT_:function cT_(d){this.a=d},
cTj:function cTj(d){this.a=d},
cTi:function cTi(d){this.a=d},
cTk:function cTk(d,e){this.a=d
this.b=e},
cTh:function cTh(d,e){this.a=d
this.b=e},
cTl:function cTl(d){this.a=d},
cTg:function cTg(d){this.a=d},
cTm:function cTm(d){this.a=d},
cTf:function cTf(d){this.a=d},
cTn:function cTn(d){this.a=d},
cTe:function cTe(){},
cTo:function cTo(d){this.a=d},
cTp:function cTp(d){this.a=d},
Tk:function Tk(d,e){this.c=d
this.a=e},
am6:function am6(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
cRF:function cRF(){},
cRG:function cRG(d){this.a=d},
cRH:function cRH(d,e){this.a=d
this.b=e},
cRI:function cRI(d){this.a=d},
cRJ:function cRJ(d){this.a=d},
cRK:function cRK(d){this.a=d},
cRL:function cRL(d){this.a=d},
cRM:function cRM(d){this.a=d},
afd:function afd(d){this.a=d},
afe:function afe(d,e){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=!1
_.cj$=d
_.au$=e
_.c=_.a=null},
bWS:function bWS(d,e){this.a=d
this.b=e},
bWQ:function bWQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bWR:function bWR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ahS:function ahS(d){this.a=d},
aM4:function aM4(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.cj$=d
_.au$=e
_.c=_.a=null},
cfV:function cfV(d){this.a=d},
cfU:function cfU(d){this.a=d},
cfR:function cfR(d){this.a=d},
cfS:function cfS(d){this.a=d},
cfT:function cfT(d,e){this.a=d
this.b=e},
aG3:function aG3(d){this.a=d},
bUy:function bUy(){},
aJp:function aJp(d,e,f){this.b=d
this.c=e
this.a=f},
aol:function aol(){},
aoQ:function aoQ(){},
e_H(d){var w,v,u,t,s,r,q,p,o,n="flashcard"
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
r=J.aj(r==null?B.d6:r)
while(r.t()){q=r.gC(r)
if(B.b.q(A.n(q)).length!==0)s.push(B.b.q(A.n(q)))}r=A.c8(w.h(d,"gabarito"))
r=r==null?null:B.l.a8(r)
if(r==null)r=-1
p=w.h(d,"resposta")
p=A.n(p==null?"":p)
o=w.h(d,"explicacao")
o=A.n(o==null?"":o)
w=w.h(d,"tema")
return new C.pt(v,t,u,s,r,p,o,A.n(w==null?"":w))},
aYN(d){var w,v=A.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a7(d.toLowerCase(),v,"a")
w=A.V("[\xe9\xea]",!0,!1,!1,!1)
v=A.a7(v,w,"e")
v=A.a7(v,"\xed","i")
w=A.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a7(v,w,"o")
v=A.a7(v,"\xfa","u")
return A.a7(v,"\xe7","c")},
eRH(d){var w,v,u,t,s=A.a([],x.s)
for(w=B.b.dB(C.aYN(d),A.V("[^a-z0-9]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(t.length<2||D.dLW.k(0,t))continue
if(!B.c.k(s,t))s.push(t)}return A.c3(s,0,A.cw(5,"count",x.S),x.N).bm(0)},
dAl(d,e,f){var w,v,u,t,s=C.aYN(new A.aa(f,new C.dAm(d),A.a_(f).i("aa<1,c>")).a3(0," "))
for(w=e.length,v=0,u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=e[u]
if(A.dp(s,t,0))++v}return v},
aZY(d,e,f,g,h){return C.eLB(d,e,f,g,h)},
eLB(c1,c2,c3,c4,c5){var w=0,v=A.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$aZY=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:b8=C.eRH(c5)
if(b8.length===0){u=D.acc
w=1
break}g=$.b1().b
g===$&&A.f()
r=g
f=A.a([],x.r)
e=c4&&c2?B.l.fD(c3/2):c3
w=c4?3:4
break
case 3:g=x.N
q=A.H(g,x.P)
d=b8.length,a0=x.z,a1=0
case 5:if(!(a1<b8.length)){w=7
break}p=b8[a1]
a2=0
case 8:if(!(a2<4)){w=10
break}o=D.PX[a2]
t=12
a3=r.a0("questoes").aD(0,"id,disciplina,assunto,tema_central,nivel,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,correct_comment,base_legal")
a4=A.a7(p,"\\","\\\\")
a4=A.a7(a4,"%","\\%")
a4=a3.eE(a3.eF(o,"ilike."+("%"+A.a7(a4,"_","\\_")+"%")))
w=15
return A.b(new A.ku(a4.a,a4.b,A.fW("supabase.postgrest"),a3.$ti).bD(60).aL(0,B.fA),$async$aZY)
case 15:n=c7
for(a3=J.aj(n);a3.t();){m=a3.gC(a3)
J.bm(q,A.n(J.w(m,"id")),A.bT(m,g,a0))}t=2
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
d=A.N(g).i("bn<2>")
a6=A.G(new A.bn(g,d),d.i("K.E"))
B.c.b9(a6,new C.dGX(c1,b8))
for(g=A.c3(a6,0,A.cw(e,"count",x.S),A.a_(a6).c),d=g.$ti,g=new A.b0(g,g.gD(0),d.i("b0<at.E>")),a0=x.U,a3=x.s,d=d.i("at.E");g.t();){a4=g.d
if(a4==null)a4=d.a(a4)
a7=A.a([],a3)
for(a8=J.P(a4),a1=0;a1<5;++a1){a9="alt_"+AL.OT[a1]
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
b3=new A.R(b3,new C.dGY(),a0).a3(0,"\n")
b4=a8.h(a4,"tema_central")
a4=b4==null?a8.h(a4,"assunto"):b4
f.push(new C.pt(a9,"questao",b0,a7,b2,"",b3,A.n(a4==null?c5:a4)))}case 4:w=c2?16:17
break
case 16:g=x.N
l=A.H(g,x.P)
d=b8.length,a0=x.z,a1=0
case 18:if(!(a1<b8.length)){w=20
break}k=b8[a1]
a2=0
case 21:if(!(a2<4)){w=23
break}j=D.Q2[a2]
t=25
a3=r.a0("flashcards_cards").aD(0,"id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica")
a4=A.a7(k,"\\","\\\\")
a4=A.a7(a4,"%","\\%")
a4=a3.eE(a3.eF(j,"ilike."+("%"+A.a7(a4,"_","\\_")+"%")))
w=28
return A.b(new A.ku(a4.a,a4.b,A.fW("supabase.postgrest"),a3.$ti).bD(60).aL(0,B.fA),$async$aZY)
case 28:i=c7
for(a3=J.aj(i);a3.t();){h=a3.gC(a3)
J.bm(l,A.n(J.w(h,"id")),A.bT(h,g,a0))}t=2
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
d=A.N(g).i("bn<2>")
b5=A.G(new A.bn(g,d),d.i("K.E"))
B.c.b9(b5,new C.dGZ(b8))
for(g=A.c3(b5,0,A.cw(e,"count",x.S),A.a_(b5).c),d=g.$ti,g=new A.b0(g,g.gD(0),d.i("b0<at.E>")),a0=x.s,d=d.i("at.E");g.t();){a3=g.d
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
f.push(new C.pt(a7,"flashcard",b6,B.r,-1,b7,a8,A.n(a3==null?c5:a3)))}case 17:u=A.c3(f,0,A.cw(c3,"count",x.S),x.c).bm(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZY,v)},
pt:function pt(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dAm:function dAm(d){this.a=d},
dGX:function dGX(d,e){this.a=d
this.b=e},
dH_:function dH_(d){this.a=d},
dGY:function dGY(){},
dGZ:function dGZ(d){this.a=d},
a5c:function a5c(d,e){this.c=d
this.a=e},
aGV:function aGV(d,e){var _=this
_.d=$
_.cj$=d
_.au$=e
_.c=_.a=null},
bWe:function bWe(d){this.a=d},
Ob:function Ob(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aho:function aho(d,e,f){var _=this
_.d=$
_.f=_.e=!0
_.r=10
_.w="m\xe9dia"
_.z=_.y=_.x=!1
_.Q=null
_.as=d
_.at=e
_.ax=f
_.c=_.a=null},
ccT:function ccT(d){this.a=d},
ccU:function ccU(d){this.a=d},
ccV:function ccV(){},
ccW:function ccW(d,e){this.a=d
this.b=e},
ccX:function ccX(d){this.a=d},
cd1:function cd1(d){this.a=d},
cd2:function cd2(){},
cd3:function cd3(){},
cd4:function cd4(){},
cd5:function cd5(){},
cd6:function cd6(d){this.a=d},
cd7:function cd7(d){this.a=d},
ccS:function ccS(d){this.a=d},
cdd:function cdd(d){this.a=d},
cde:function cde(d){this.a=d},
cdc:function cdc(d){this.a=d},
cdf:function cdf(d){this.a=d},
cdb:function cdb(d){this.a=d},
cdg:function cdg(d){this.a=d},
cda:function cda(d){this.a=d},
cdh:function cdh(d,e){this.a=d
this.b=e},
cd9:function cd9(d,e){this.a=d
this.b=e},
cdi:function cdi(d,e){this.a=d
this.b=e},
cd8:function cd8(d,e){this.a=d
this.b=e},
cd_:function cd_(d,e,f){this.a=d
this.b=e
this.c=f},
ccZ:function ccZ(d,e,f){this.a=d
this.b=e
this.c=f},
cd0:function cd0(d,e){this.a=d
this.b=e},
ccY:function ccY(d,e){this.a=d
this.b=e},
aof:function aof(){},
avM:function avM(d){this.a=d},
ac5(d,e){var w=null
return new K.Z_(w,d,e,w,w,w)}},D,Al,Y,Am,M,N,Z,An,A_,Ao,Ap,O,A0,Aq,Ar,As,At,Au,F,Av,Aw,Ax,Ay,Az,AA,AB,AC,P,E,A1,AD,AE,AF,AG,AH,AI,AJ,A2,AK,A3,AL,AM,H,A4,AN,AO,AP,AQ,AR,AS,AT,AU,AV,AW,I,Q,R,AX
J=c[1]
A=c[0]
B=c[2]
S=c[247]
K=c[237]
A5=c[261]
A6=c[568]
A7=c[574]
A8=c[531]
A9=c[539]
T=c[377]
Aa=c[541]
Ab=c[556]
Ac=c[291]
L=c[251]
Ad=c[569]
Ae=c[547]
Af=c[490]
Ag=c[559]
U=c[290]
Ah=c[552]
V=c[469]
Ai=c[560]
Aj=c[248]
W=c[233]
G=c[186]
X=c[455]
Ak=c[533]
C=a.updateHolder(c[28],C)
D=c[530]
Al=c[562]
Y=c[171]
Am=c[204]
M=c[89]
N=c[536]
Z=c[143]
An=c[202]
A_=c[575]
Ao=c[205]
Ap=c[381]
O=c[557]
A0=c[158]
Aq=c[277]
Ar=c[572]
As=c[538]
At=c[535]
Au=c[534]
F=c[505]
Av=c[566]
Aw=c[537]
Ax=c[570]
Ay=c[226]
Az=c[551]
AA=c[514]
AB=c[540]
AC=c[571]
P=c[195]
E=c[525]
A1=c[289]
AD=c[315]
AE=c[317]
AF=c[532]
AG=c[563]
AH=c[511]
AI=c[543]
AJ=c[561]
A2=c[544]
AK=c[542]
A3=c[545]
AL=c[576]
AM=c[567]
H=c[553]
A4=c[549]
AN=c[554]
AO=c[555]
AP=c[519]
AQ=c[558]
AR=c[550]
AS=c[546]
AT=c[507]
AU=c[564]
AV=c[565]
AW=c[418]
I=c[222]
Q=c[275]
R=c[548]
AX=c[573]
C.xE.prototype={
aE(){return A.a5(["rotulo",this.a,"url",this.b],x.N,x.z)}}
C.MK.prototype={}
C.J2.prototype={}
C.up.prototype={
aE(){var w,v,u,t=this,s=A.H(x.N,x.z)
s.m(0,"id",t.a)
s.m(0,"role",t.b)
s.m(0,"content",t.c)
s.m(0,"createdAt",t.d)
w=t.e
if(w.length!==0){v=A.a_(w).i("aa<1,U<c,@>>")
w=A.G(new A.aa(w,new C.boj(),v),v.i("at.E"))
s.m(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.m(0,"attachmentName",v?t.r.c:w)
return s}}
C.rA.prototype={
aE(){var w=this,v=w.d,u=B.b.Z(new A.aL(A.iv(v,0),0,!1).c4(),0,10),t=w.c,s=A.a_(t).i("aa<1,U<c,@>>")
t=A.G(new A.aa(t,new C.b7Z(),s),s.i("at.E"))
return A.a5(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)},
gaq(){return this.b}}
C.aBA.prototype={}
C.MG.prototype={}
C.D2.prototype={
n(d){return this.a},
$ibu:1}
C.a93.prototype={
K(){return new C.aNb(A.a([],x.k))}}
C.aNb.prototype={
p(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.db
if(s!=null){s.T(0)
t.db=null}t.nQ()}this.a5()},
Oz(d){return this.b8c(d)},
b8c(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p
var $async$Oz=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jQ(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iD(q,B.dZ,null),$async$Oz)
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
return A.k($async$Oz,v)},
HW(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=this.d,v=e.r,u=d;u.length!==0;){t=$.egh().bp(u)
if(t==null){m.push(new A.bq(u,n,n,B.a7,n,n,n,n,n,n,e))
break}s=t.b
r=s.index
if(r>0){q=B.b.Z(u,0,r)
m.push(new A.bq(q,n,n,B.a7,n,n,n,n,n,n,e))}if(s[1]!=null){q=s[2]
q.toString
p=A.Bv(A.p4(),n,-1,-1,n)
p.ad=new C.ciT(this,q)
w.push(p)
q=s[1]
o=q
o.toString
q=B.b.q(o).length===0?"Abrir link":q
o=e.Tw(V.ql,B.kJ)
m.push(new A.bq(q,n,p,B.iK,n,n,n,n,n,n,o))}else{q=s[3]
if(q!=null||s[4]!=null){q=q
if(q==null)q=s[4]
o=e.a5U(B.S)
m.push(new A.bq(q,n,n,B.a7,n,n,n,n,n,n,o))}else{q=s[5]
if(q!=null){o=e.aPs(B.rV)
m.push(new A.bq(q,n,n,B.a7,n,n,n,n,n,n,o))}else{q=s[6]
if(q!=null||s[7]!=null){q=q
if(q==null)q=s[7]
o=e.K7(B.bw)
m.push(new A.bq(q,n,n,B.a7,n,n,n,n,n,n,o))}else{q=s[8]
if(q!=null){o=e.bYX(F.et,B.bq,"monospace",(v==null?16:v)-2,B.S)
m.push(new A.bq(q,n,n,B.a7,n,n,n,n,n,n,o))}else{q=s[9]
if(q!=null){q=q
q.toString
p=A.Bv(A.p4(),n,-1,-1,n)
p.ad=new C.ciU(this,q)
w.push(p)
o=e.Tw(V.ql,B.kJ)
m.push(new A.bq(q,n,p,B.iK,n,n,n,n,n,n,o))}}}}}}u=B.b.aC(u,r+s[0].length)}return m},
axQ(d){var w=B.b.q(d),v=x.e
w=A.G(new A.aa(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.ciS(),v),v.i("at.E"))
return w},
A(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="|"
b1.a.toString
w=D.e7C.ci(B.f)
v=w.r
if(v==null)v=16
u=A.cy(b4,B.bx)
u=u==null?b2:u.gc_()
t=(u==null?B.aX:u).aW(0,1)
s=B.l.U(24*t,24,40)
u=b1.a.c
r=A.h5(A.a7(u,"\r\n","\n"),A.V("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.ciV(),b2).split("\n")
u=x.p
q=A.a([],u)
for(p=v+1,o=v+3,n=v-2,m=x.s,l=x.E,k=0;j=r.length,k<j;){i=r[k]
h=B.b.q(i)
if(h.length===0){++k
continue}g=!1
if(B.b.O(h,b3))if(B.b.cL(h,b3)){g=i.length
if(1>g)A.aF(A.fz(1,0,g,b2,b2))
g=A.dp(i,b3,1)}f=!1
if(g){g=k+1
if(g<j){g=r[g]
f=A.V("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
g=B.b.q(g)
g=f.b.test(g)}else g=f}else g=f
if(g){e=b1.axQ(i)
k+=2
d=A.a([],l)
for(;;){g=!1
if(k<j){f=r[k]
a0=B.b.q(f)
if(B.b.O(a0,b3))if(B.b.cL(a0,b3)){g=f.length
if(1>g)A.aF(A.fz(1,0,g,b2,b2))
g=A.dp(f,b3,1)}}if(!g)break
d.push(b1.axQ(r[k]));++k}a1=new A.as(B.a6,1,B.C,-1)
j=new A.ap(12,12)
g=new A.ap(12,12)
q.push(A.t(b2,new A.tW(new A.aC(g,g,g,g),B.a3,new A.pu(new C.ciW(b1,e,t,w,v,d),b2),b2),B.h,b2,b2,new A.u(b2,b2,new A.br(a1,a1,a1,a1),new A.aC(j,j,j,j),b2,b2,B.k),b2,b2,b2,B.j5,b2,b2,b2,b2))
continue}if(B.b.O(h,"```")){a2=A.a([],m);++k
for(;;){if(!(k<j&&!B.b.O(B.b.q(r[k]),"```")))break
a2.push(r[k]);++k}++k
a1=new A.as(B.a6,1,B.C,-1)
j=new A.ap(12,12)
q.push(A.t(b2,K.jO(B.c.a3(a2,"\n"),b2,b2,w.bYR(B.bq,"monospace",n,B.S),b2),B.h,b2,b2,new A.u(F.et,b2,new A.br(a1,a1,a1,a1),new A.aC(j,j,j,j),b2,b2,B.k),b2,b2,b2,B.j5,B.bg,b2,b2,1/0))
continue}a3=A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).bp(h)
if(a3!=null){j=a3.b
a4=j[1].length
j=j[2]
j.toString
g=A.V("^[0-9]+[.)]\\s*",!0,!1,!1,!1)
a5=A.a7(j,g,"")
a6=a5.toLowerCase()
A:{j=!1
j=A.dp(a6,"resposta direta",0)
if(j){j=AE.uK
break A}j=!1
if(!A.dp(a6,"fundamento",0))j=A.dp(a6,"base legal",0)
else j=!0
if(j){j=B.aO
break A}j=!1
j=A.dp(a6,"tabela",0)
if(j){j=B.O2
break A}j=!1
j=A.dp(a6,"exemplo",0)
if(j){j=B.km
break A}j=!1
j=A.dp(a6,"pegadinha",0)
if(j){j=A8.nr
break A}j=!1
j=A.dp(a6,"resumo",0)
if(j){j=B.cT
break A}j=B.fl
break A}j=A.ak(j,B.o,b2,b2,b2,19)
g=w.amD(a4===1?o:p,B.S)
f=b1.HW(a5,g)
q.push(new A.B(AF.xU,new A.aV(B.F,B.d,B.e,B.j,b2,B.i,b2,0,A.a([j,B.P,new A.aO(1,B.Q,C.ac5(new A.bq(b2,f,b2,B.a7,b2,b2,b2,b2,b2,b2,b2),g),b2)],u),b2),b2));++k
continue}a7=A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).bp(h)
a8=A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).bp(h)
j=a7==null
if(!j||a8!=null){a9=!j?"\u2022":A.n(a8.b[1])+"."
b0=j?b2:a7.b[1]
if(b0==null){j=a8.b[2]
j.toString
b0=j}j=A.d(a9,b2,b2,b2,b2,b2,w.aPM(B.o,v,B.S),b2,b2,b2)
g=b1.HW(b0,w)
q.push(new A.B(D.b6L,new A.aV(B.F,B.d,B.e,B.n,b2,B.i,b2,0,A.a([new A.ab(s,b2,j,b2),new A.aO(1,B.Q,C.ac5(new A.bq(b2,g,b2,B.a7,b2,b2,b2,b2,b2,b2,b2),w),b2)],u),b2),b2));++k
continue}if(B.b.O(h,"> ")){j=B.b.aC(h,2)
g=w.K7(B.bw)
j=b1.HW(j,g)
q.push(A.t(b2,C.ac5(new A.bq(b2,j,b2,B.a7,b2,b2,b2,b2,b2,b2,b2),g),B.h,b2,b2,D.aKH,b2,b2,b2,Ak.kf,B.oH,b2,b2,b2));++k
continue}if(h==="---"||h==="***"){q.push(D.b1H);++k
continue}j=b1.HW(h,w)
q.push(new A.B(AH.M4,C.ac5(new A.bq(b2,j,b2,B.a7,b2,b2,b2,b2,b2,b2,b2),w),b2));++k}return new W.kP(A.x(q,B.n,b2,B.d,B.e,0,B.i),b2)}}
C.aBJ.prototype={}
C.By.prototype={
K(){var w=$.ay(),v=A.a([],x.F),u=Date.now()
return new C.am8(new A.cj(B.aW,w),new A.e8(0,!0,null,null,null,v,w),""+1000*u+"-"+B.eP.kh(1073741824),A.a([],x.T),A.a([],x.A))}}
C.am8.prototype={
gaf_(){var w,v,u=this.ay
if(u===$){this.a.toString
w=$.b_M()
v=new Y.VV(w)
u=this.ay=v}return u},
a2(){var w,v=this
v.a7()
w=A.G(D.coc,x.N)
B.c.b0q(w)
w=A.c3(w,0,A.cw(4,"count",x.S),A.a_(w).c).bm(0)
v.x!==$&&A.c0()
v.x=w
v.d.sd2(0,v.a.c)
v.ZN()
v.a_d()},
b4(d){var w,v
this.bh(d)
w=this.a.c
if(w!==d.c&&w.length!==0){v=this.d
v.sd2(0,w)
v.suJ(A.tf(B.au,v.a.a.length))}},
p(){var w,v=this
v.gaf_().hS()
w=v.d
w.a1$=$.ay()
w.Y$=0
v.e.p()
v.a5()},
a_d(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$a_d=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.Mx(),$async$a_d)
case 6:r=e
if(s.c!=null)s.l(new C.cTs(s,r))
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
return A.k($async$a_d,v)},
ZN(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$ZN=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$ZN)
case 7:q=e
p=A.bg(J.w(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.U.bA(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.aj(o);k.t();){m=k.gC(k)
l=C.elV(m)
if(l!=null)J.bi(n,l)}J.tL(n,new C.cTq())
if(r.c!=null)r.l(new C.cTr(r,n))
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
return A.k($async$ZN,v)},
IC(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$IC=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:l=r.r
if(l.length===0){w=1
break}p=B.c.gN(l).c
o=r.f
n=p.length>60?B.b.Z(p,0,60):p
l=A.G(l,x._)
l=A.a([new C.rA(o,n,l,Date.now())],x.A)
o=r.w
B.c.v(l,new A.R(o,new C.cU_(r),A.a_(o).i("R<1>")))
r.w=A.c3(l,0,A.cw(100,"count",x.S),x.G).bm(0)
t=4
w=7
return A.b(A.bl(),$async$IC)
case 7:q=e
l=r.w
o=A.a_(l).i("aa<1,U<c,@>>")
l=A.G(new A.aa(l,new C.cU0(),o),o.i("at.E"))
w=8
return A.b(q.aQ("String","chat_juridico_hist_v2",B.U.bi(l,null)),$async$IC)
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
return A.k($async$IC,v)},
a_w(){$.aJ.p1$.push(new C.cTu(this))},
xQ(d){var w=null,v=this.c.a_(x.q).f
v.a7D()
v.aJ(A.cK(w,w,w,B.x,B.w5,B.t,w,A.d(d,w,w,w,w,w,B.bB,w,w,w),w,B.ac,w,w,w,D.b4h,w,w,w,new A.bf(A.r(12),B.bp),w,w))},
akD(){var w=this.a.e
if(w!=null)w.$0()},
ahS(){this.l(new C.cTV(this))},
b8P(d){this.l(new C.cSY(this,d))
this.a_w()},
Ps(d){return this.bow(d)},
bow(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Ps=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.cTA(s,d))
if(d.a===s.f)s.ahS()
u=3
w=6
return A.b(A.bl(),$async$Ps)
case 6:r=f
o=s.w
n=A.a_(o).i("aa<1,U<c,@>>")
o=A.G(new A.aa(o,new C.cTB(),n),n.i("at.E"))
w=7
return A.b(r.aQ("String","chat_juridico_hist_v2",B.U.bi(o,null)),$async$Ps)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.a2(l)
p=A.am(l)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Ps,v)},
QD(d){return this.bAT(d)},
aFc(){return this.QD(null)},
bAT(a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$QD=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:e=a1==null
d=B.b.q(e?q.d.a.a:a1)
if(J.aq(d)===0&&q.at==null||q.Q){w=1
break}k=q.as
j=k!=null
if(j&&!k.a){q.xQ(y.f)
w=1
break}if(j&&k.b===!1){q.akD()
w=1
break}i=e?q.at:null
q.l(new C.cTF(q,d,i))
q.a_w()
q.IC()
t=4
h={}
e=q.r
k=A.a_(e).i("R<1>")
e=A.G(new A.R(e,new C.cTG(),k),k.i("K.E"))
e.$flags=1
p=e
e=Date.now()
o=""+1000*e+"-"+B.eP.kh(1073741824)
n=new C.cTK(q,o)
h.a=null
q.a.toString
w=7
return A.b(C.aqA(p,n),$async$QD)
case 7:g=a3
h.a=g
if(q.c==null){r=[1]
w=5
break}q.l(new C.cTH(h,q,o))
r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
m=A.a2(a0)
if(q.c==null){r=[1]
w=5
break}l=m instanceof C.D2?m.a:y.g
q.l(new C.cTI(q,l,d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.cTJ(q))
q.IC()
q.a_w()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$QD,v)},
bbY(){var w=this,v=null,u=w.as,t=u!=null
if(t&&u.b===!1){w.akD()
return}if(t&&!u.a){w.xQ(y.f)
return}u=w.c
u.toString
A.dk(B.x,v,new C.cT7(w),v,u,!0,!0,!1,Q.po,v,v,!1,!1,x.H)},
Hr(d){return this.bo2(d)},
bo2(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Hr=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
r.a.toString
w=d==="camera"?7:9
break
case 7:w=10
return A.b(r.HI(),$async$Hr)
case 10:w=8
break
case 9:w=11
return A.b(r.S3(d),$async$Hr)
case 11:case 8:q=f
p=m.a=q
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.xQ("N\xe3o consegui abrir o arquivo agora.")
w=1
break
w=6
break
case 3:w=2
break
case 6:if(p==null||r.c==null){w=1
break}if(p.b.length>11184810){r.xQ("Arquivo maior que 8MB")
w=1
break}r.l(new C.cTv(m,r))
r.a.toString
w=12
return A.b(C.dCn(m.a),$async$Hr)
case 12:n=f
if(r.c!=null&&r.at===m.a)r.l(new C.cTw(r,n))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Hr,v)},
S3(d){return this.bMi(d)},
bMi(d){var w=0,v=A.l(x.D),u,t=this,s,r,q,p
var $async$S3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.Nj:B.b9x
w=3
return A.b(A0.bdE(r?B.aef:null,q),$async$S3)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.mI(),$async$S3)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.xQ("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.MK(C.eby(r),B.lL.gjO().bF(s),r)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$S3,v)},
HI(){return this.bqo()},
bqo(){var w=0,v=A.l(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$HI=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
k=m
w=7
return A.b(M.dD3(),$async$HI)
case 7:q=k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
q=m.a=D.cuG
w=6
break
case 3:w=2
break
case 6:w=J.bG(q)?8:9
break
case 8:w=10
return A.b(A0.bdE(null,B.a1B),$async$HI)
case 10:o=e
if(o==null){u=null
w=1
break}w=11
return A.b(o.mI(),$async$HI)
case 11:n=e
if(n.length>8388608){if(r.c!=null)r.xQ("Arquivo maior que 8MB")
u=null
w=1
break}m=o.a
u=new C.MK(C.eby(m),B.lL.gjO().bF(n),m)
w=1
break
case 9:q=r.c
if(q==null){u=null
w=1
break}m=A.bk(new C.cTD(m),null,x.l)
u=A.ad(q,!1).ai(m)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HI,v)},
a1R(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a1R=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch)r.CW=B.b.q(r.d.a.a)
q=new C.cTO(r)
t=4
w=7
return A.b(r.gaf_().vP(new C.cTQ(r),new C.cTR(q),new C.cTS(q)),$async$a1R)
case 7:if(r.c!=null)r.l(new C.cTT(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a2(m)
if(n instanceof Y.RC){p=n
if(r.c==null){w=1
break}r.l(new C.cTU(r))
p.toString
r.xQ("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a1R,v)},
aGo(d){var w,v,u=null,t=x.p,s=A.a([D.b8d],t)
if(d!=null)s.push(A.b6(u,u,u,u,Au.Os,u,u,d,u,u,A.hO(u,F.et,u,u,u,u,u,u,u,u,u,u,u,u,B.w1,u,u,u,u,u),"Fechar",u))
s=A.t(u,A.M(s,B.j,u,B.d,B.e,0,u,u),B.h,u,u,At.JR,u,u,u,u,B.eh,u,u,u)
w=L.d1(D.bux,D.fdo,N.axX,new C.cTY(this,d),A.bU(B.o,u,u,u,u,u,u,Aw.jL,u,u,new A.bf(A.r(12),B.z),u,u,u))
v=this.w.length
return A.t(u,A.cg(!0,A.x(A.a([s,new A.B(D.b4u,w,u),D.aBf,A.a0(v===0?D.dfW:A.jm(!0,u,u,new C.cTZ(this,d),v,u,u,u,B.fj,u,u,B.A),1)],t),B.j,u,B.d,B.e,0,B.i),B.X,!0),B.h,u,u,As.Wz,u,1/0,D.fbT,u,u,u,u,300)},
bFh(){return this.aGo(null)},
b9p(){var w=this.c
w.toString
Ay.GJ(B.B.j(0.5),!0,"Fechar conversas",w,new C.cT2(this),new C.cT3(),B.cP,x.H)},
blo(d){var w=new A.aL(A.iv(d,0),0,!1),v=new C.cTt()
return A.n(v.$1(A.d9(w)))+"/"+A.n(v.$1(A.cB(w)))+"/"+A.cH(w)},
A(d){var w,v,u=this,t=null,s=A.ac(d,B.Y,x.w).w,r=x.p,q=A.a([u.bg1(d)],r),p=u.as
if(p!=null&&!p.a)q.push(u.boP(A9.a28,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.as
if(p!=null&&p.b===!1)q.push(u.aB1(AB.uX,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbQm()))
p=u.r.length
if(p===0&&!u.Q)p=u.boa()
else{w=u.Q?1:0
w=A.jm(!0,t,u.e,new C.cU1(u),p+w,t,t,B.H5,B.af,t,t,B.A)
p=w}q.push(A.a0(p,1))
q.push(u.bgu(d))
v=A.x(q,B.j,t,B.d,B.e,0,B.i)
return A.by(t,B.M,s.a.a>=1024?A.M(A.a([u.bFh(),A.a0(v,1)],r),B.j,t,B.d,B.e,0,t,t):v,t,t,D.fcU)},
bg1(d){var w,v,u,t,s,r=this,q=null,p=x.w,o=A.ac(d,B.by,p).w.r.b
p=A.ac(d,B.Y,p).w
w=B.M.j(0.95)
v=B.a6.j(0.7)
u=B.o.j(0.15)
t=A.r(999)
s=x.p
t=A.a([new A.dK(new C.cTd(r,d),"Voltar",D.f5L),B.P,A.a0(A.aS(A.t(q,D.dIP,B.h,q,q,new A.u(u,q,A.ah(B.o,1),t,q,q,B.k),q,q,D.fe1,q,Aa.a0_,q,q,q),q,q,q),1)],s)
if(p.a.a<1024)B.c.v(t,A.a([B.P,r.awO("Conversas do Chat Jur\xeddico",B.yj,r.gb9o()),B.P,r.awO("Nova conversa",D.bpX,r.gbCu())],s))
return A.t(q,A.M(t,B.j,q,B.d,B.e,0,q,q),B.h,q,new A.aD(0,1/0,64+o,1/0),new A.u(w,q,new A.br(B.z,B.z,new A.as(v,1,B.C,-1),B.z),q,q,q,B.k),q,q,q,q,new A.O(16,o+9.6,16,8),q,q,q)},
awO(d,e,f){var w=null,v=B.aY.j(0.8)
return A.o_(A.aY(!1,B.G,!0,w,A.aB(!1,w,!0,new A.ab(44,44,A.ak(e,B.f,w,w,w,20),w),B.b4,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,v,0,w,w,B.b4,w,w,B.T),d)},
aB1(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.ak(d,B.o,w,w,w,18),B.P,A.a0(A.d(e,w,w,w,w,w,B.Ap,w,w,w),1)],x.p)
if(f!=null)u.push(A.dw(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.t(w,A.M(u,B.j,w,B.d,B.e,0,w,w),B.h,v,w,w,w,w,w,w,AK.jC,w,w,1/0)},
boP(d,e){return this.aB1(d,e,null,null)},
boa(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.af(q,q,B.a2,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.I,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.f()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.I)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ap(999,999)
n.push(P.GZ(q,F.et.j(0.5),new A.z("chat-sugestao-"+t,v),s,B.Ap,new C.cTy(this,t),B.oH,new A.bf(new A.aC(r,r,r,r),B.z),new A.as(B.a6.j(0.7),1,B.C,-1)))}return A.dE(A.x(A.a([D.fih,B.ad,B.N,D.eoC,B.N,new A.b7(new A.aD(0,340,0,1/0),p,q),B.jp,A.cv(B.pH,n,B.aM,q,8,8)],o),B.j,q,B.d,B.e,0,B.i),q,B.D,q,AD.hd,q,q,!1,B.A)},
be6(d){var w,v,u,t,s,r,q,p,o=this,n=null
if(d.b==="user"){w=o.c
w.toString
w=A.ac(w,B.Y,x.w).w
v=B.o.j(0.15)
u=A.ah(B.o.j(0.4),1)
t=x.p
s=A.a([],t)
r=d.w
q=r==null
if(q){p=d.r
p=p==null?n:p.c}else p=r
if(p!=null){t=A.a([A.M(A.a([D.bst,B.bD,new A.bP(1,B.ao,A.d(q?d.r.c:r,n,1,B.w,n,n,B.bA,n,n,n),n)],t),B.j,n,B.d,B.H,0,n,n)],t)
if(d.c.length!==0)t.push(B.ak)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(new W.kP(K.jO(t,n,n,D.e0p,n),n))
return new A.bZ(B.aG,n,n,A.t(n,A.x(s,B.n,n,B.d,B.e,0,B.i),B.h,n,new A.aD(0,w.a.a*0.85,0,1/0),new A.u(v,n,u,D.aHo,n,n,B.k),n,n,n,AI.a_K,B.eh,n,n,n),n)}w=A.ah(B.a6,1)
v=A.r(16)
u=x.p
t=A.a([new C.a93(d.c,n)],u)
s=d.f==null
if(s){r=d.a
q=A.hw(n,n,n,n,n,n,n,n,n,B.f,n,D.atz,n,n,new A.bf(A.r(999),B.z),B.bp,n,n,B.kL,n)
q=A.a([B.y,A2.na,B.N,A.M(A.a([A.a0(A.fk(D.brK,new A.z("chat-fontes-"+r,x.O),A.d("Fontes usadas ("+o.aBB(d).length+")",n,1,B.w,n,n,n,n,n,n),new C.cT9(o,d),q),1),B.ah,A.a0(new C.a5c(new C.cTa(o,d),n),1)],u),B.j,n,B.d,B.e,0,n,n)],u)
if(o.y&&r===B.c.gal(o.r).a)q.push(new A.bZ(B.ab,n,n,A.mG(D.bqR,n,A3.axS,new C.cTb(o),n),n))
B.c.v(t,q)}if(!s){s=o.Q?n:new C.cTc(o,d)
B.c.v(t,A.a([B.y,A2.na,B.Z,A.ct(B.cQ,n,s,A.bU(B.cK,n,n,n,n,n,n,n,n,n,new A.bf(A.r(999),B.z),n,n,n))],u))}return A.t(n,A.x(t,B.n,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.x,n,w,v,n,n,B.k),n,n,n,D.a_y,B.eh,n,n,1/0)},
aBB(d){var w,v,u,t,s,r=A.G(d.e,x.u),q=new A.aa(r,new C.cTC(),A.a_(r).i("aa<1,c>")).dd(0)
for(w=A.V("art\\.\\s*[0-9]+[\xbao\xb0]?(?:-[A-Z])?(?:\\s*,?\\s*\xa7\\s*[0-9]+[\xbao\xb0]?)?\\s+d[aoe]\\s+[^,.;\\n)]+",!1,!1,!1,!1).iu(0,d.c),w=new A.o0(w.a,w.b,w.c),v=x.i;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s=B.b.q(t)
if(q.E(0,s.toLowerCase()))r.push(new C.xE(s,null))}return r},
bic(d){var w,v,u=null,t={},s=this.r,r=B.c.kL(s,new C.cT4(d))
t.a=""
for(w=r-1;w>=0;--w){v=s[w]
if(v.b==="user"){t.a=v.c
break}}s=this.c
s.toString
A.dk(B.x,u,new C.cT5(t,this,d),u,s,!0,!0,!0,Q.po,u,u,!1,!1,x.H)},
b9g(d){var w=null,v=this.aBB(d),u=this.c
u.toString
A.dk(B.x,w,new C.cT0(d,v),w,u,!0,!0,!0,Q.po,w,w,!1,!1,x.H)},
bgu(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ac(d,B.by,x.w).w,k=x.p,j=A.a([],k)
if(n.at!=null&&n.ax!=null){w=A.ah(B.f.j(0.1),1)
v=A.r(16)
u=n.ax
t=A.bA(m,m,m,m,m,m,m,m,m,AS.TH,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.M(A.a([A.a0(A.eQ(A.bA(A.a([t,A.bA(m,m,m,m,m,m,m,m,m,A.af(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.b6(m,m,m,m,A3.a3w,m,m,new C.cTj(n),m,m,m,"Remover anexo",B.dG)],k),B.n,m,B.d,B.e,0,m,m)],k)
t=n.ax
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.ax.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.e8x,m,m,m)
t.push(P.GZ(m,B.o.j(0.15),m,o,m,new C.cTk(n,p),m,m,new A.as(B.o.j(0.35),1,B.C,-1)))}t.push(P.GZ(m,B.f.j(0.05),m,D.elV,m,new C.cTl(n),m,m,new A.as(B.f.j(0.15),1,B.C,-1)))
B.c.v(u,A.a([B.N,A.cv(B.aA,t,B.aM,m,6,6)],k))}w=A.t(m,A.x(u,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.x,m,w,v,m,m,B.k),m,m,m,A5.bt,B.bg,m,m,1/0)
v=A.ah(B.a6,1)
u=A.r(12)
B.c.v(j,A.a([w,new A.bZ(B.ab,m,m,A.t(m,A.M(A.a([D.br1,B.aS,new A.b7(D.aIs,A.d(n.at.c,m,1,B.w,m,m,Ae.nR,m,m,m),m),B.bD,A.aB(!1,m,!0,D.bxd,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cTm(n),m,m,m,m,m,m,m)],k),B.j,m,B.d,B.H,0,m,m),B.h,m,m,new A.u(F.et,m,v,u,m,m,B.k),m,m,m,B.bU,B.f4,m,m,m),m)],k))}if(n.ch)j.push(D.dfr)
w=F.et.j(0.85)
v=A.ah(B.a6,1)
u=A.r(28)
t=A.b6(m,m,m,m,D.br8,m,m,n.gbbX(),m,m,m,"Anexar arquivo",m)
s=n.d
k=A.a([t,A.a0(A.cT(m,B.r,!1,m,!0,B.t,m,A.cV(),s,m,m,m,m,m,2,A.ed(m,B.lK,m,B.oJ,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bN,n.ch?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.D,!0,m,m,!0,m,!1,m,B.aJ,m,m,m,D.faA,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.cTn(n),m,new C.cTo(n),m,!1,m,m,!1,m,!0,m,B.an,m,m,m,m,m,m,m,m,m,m,m,D.e3z,!0,B.ai,m,B.aR,m,B.HQ,m,m),1),B.bD],k)
t=n.ch
if(!t&&B.b.q(s.a.a).length===0&&n.at==null&&!n.Q)k.push(I.vQ(m,D.a3k,D.azt,n.gaFx(),A.hO(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,R.w2,m,m,m,m,m),"Gravar \xe1udio para transcrever em texto"))
else if(t)k.push(I.vQ(m,D.a3k,D.azt,n.gaFx(),A.hO(m,B.ct,m,m,m,m,m,m,m,m,m,m,m,m,R.w2,m,m,m,m,m),"Parar grava\xe7\xe3o"))
else{t=n.Q?m:new C.cTp(n)
k.push(I.vQ(m,A4.a3B,D.few,t,A.hO(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,R.w2,m,m,m,m,m),"Enviar mensagem"))}j.push(A.t(m,A.M(k,B.d5,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(w,m,v,u,m,m,B.k),m,m,m,m,B.dL,m,m,m))
return A.t(m,A.x(j,B.j,m,B.d,B.H,0,B.i),B.h,m,m,AR.JU,m,m,m,m,new A.O(12,8,12,12+l.r.d),m,m,m)}}
C.Tk.prototype={
K(){return new C.am6()}}
C.am6.prototype={
a2(){this.a7()
this.Oy()},
Oy(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Oy=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=M.dYd(J.arn(r.a.c,new C.cRF(),new C.cRG(r)),B.dGC,!1)
t=4
q=o
w=7
return A.b(q.Cd(q.a.CW),$async$Oy)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.p(),$async$Oy)
case 10:w=1
break
case 9:r.l(new C.cRH(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.cRI(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oy,v)},
p(){var w=this.d
if(w!=null)w.p()
this.a5()},
Sl(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Sl=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.cRJ(r))
t=4
w=7
return A.b(k.us(),$async$Sl)
case 7:q=e
w=8
return A.b(q.mI(),$async$Sl)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.aq(p)>8388608){o.a_(x.q).f.aJ(D.dQC)
r.l(new C.cRK(r))
w=1
break}n=B.lL.gjO().bF(p)
m=q.b.length===0?"foto.jpg":q.b
A.ad(o,!1).aG(new C.MK("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.cRL(r))
r.c.a_(x.q).f.aJ(D.dPW)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Sl,v)},
A(d){var w,v,u,t=this,s=null,r=t.d,q=S.e7(d)?64:s
q=A.f1(s,B.B,s,s,s,s,s,S.e7(d)?A.fg(s,new C.cRM(d)):s,q,s,D.ejZ,s)
w=t.f
if(w!=null)w=A.aS(new A.B(B.cd,A.d(w,s,s,s,s,s,B.bB,B.I,s,s),s),s,s,s)
else if(r==null||!r.a.a)w=Aq.fh
else{w=A.cW(0,new M.a5u(r,s),s,0,0,0)
v=t.e
u=v?s:t.gbPz()
v=v?D.dP5:D.buu
u=new A.aN(B.V,s,B.a0,B.t,A.a([w,A.bh(32,A.aS(I.vQ(s,v,D.fbn,u,A.hO(s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,D.dO6,s,s,s,s,s),"Tirar foto"),s,s,s),s,s,0,0,s,s)],x.p),s)
w=u}return A.by(q,B.B,w,s,s,s)}}
C.afd.prototype={
K(){return new C.afe(null,null)}}
C.afe.prototype={
gGY(){var w,v=this,u=v.d
if(u===$){w=A.cs(null,B.nd,null,1,null,v)
v.d!==$&&A.bb()
v.d=w
u=w}return u},
axY(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gGY()
w.b_(0)
v=w.x
v===$&&A.f()
if(v===0)w.sB(0,0.18)}else{w=u.gGY()
v=w.r
if(!(v!=null&&v.a!=null))w.hr(0)}},
axX(){return this.axY(null)},
bb(){var w,v=this
v.bR()
w=v.c
w.toString
v.f=A.ma(w).a
w=v.c
w.toString
v.r=A.ac(w,B.aB,x.w).w.ax
v.axX()},
p(){this.gGY().p()
this.b5h()},
OA(d,e){var w,v=this.gGY().x
v===$&&A.f()
w=v*60
if(w<d)return 0
return B.l.a4(w-d,e)/e},
A(d){var w=A.ac(d,B.Y,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.Bq(this.gbid(),new A.dW(new A.ab(v,v*0.94,A.dn(this.gGY(),new C.bWS(this,v),null,null),D.faa),null))}}
C.ahS.prototype={
K(){return new C.aM4(null,null)}}
C.aM4.prototype={
gOB(){var w,v=this,u=v.d
if(u===$){w=A.cs(null,Az.a_b,null,1,null,v)
w.hr(0)
v.d!==$&&A.bb()
v.d=w
u=w}return u},
a2(){this.a7()
this.e=A.li(Ah.a_e,new C.cfV(this))},
p(){var w=this.e
if(w!=null)w.T(0)
this.gOB().p()
this.b5N()},
A(d){var w,v,u,t,s=this,r=null,q=D.cIc[s.f],p=B.o.j(0.1),o=A.ah(B.o.j(0.25),1),n=A.r(12),m=s.gOB(),l=x.p
n=A.a([A.M(A.a([A.t(r,A.dn(m,new C.cfR(s),AA.Ol,r),B.h,r,r,new A.u(p,r,o,n,r,r,B.k),r,28,r,r,r,r,r,28),B.ah,A.a0(A.x(A.a([A.d(q.a,r,1,B.w,r,r,D.e3x,r,r,r),B.aD,A.d(q.b,r,1,B.w,r,r,Af.py,r,r,r)],l),B.n,r,B.d,B.e,0,B.i),1),A.dn(m,new C.cfS(s),r,r)],l),B.j,r,B.d,B.e,0,r,r),B.y],l)
for(p=[D.dD0,D.dAS,D.dCo],o=p.length,w=0;w<o;++w){v={}
u=p[w]
v.a=v.b=null
v.b=u.b
v.a=u.c
t=new A.ap(999,999)
B.c.v(n,A.a([new A.xG(u.a,r,B.ab,A.t(r,new A.CK(new C.cfT(v,s),r,m,r),B.a3,r,r,new A.u(B.o.j(0.1),r,r,new A.aC(t,t,t,t),r,r,B.k),r,8,r,r,r,r,r,r),r),B.N],l))}return new A.bZ(B.ab,r,r,A.t(r,A.x(n,B.n,r,B.d,B.e,0,B.i),B.h,r,D.aIC,r,r,r,r,D.a_y,D.b6J,r,r,r),r)}}
C.aG3.prototype={
aK(d,e){var w=new A.ae(0,0,0+e.a,0+e.b),v=new C.bUy()
d.dW(w,-2.35,1.57,!1,v.$1(0.4))
d.dW(w,0.79,1.57,!1,v.$1(0.4))
d.dW(w,2.36,1.57,!1,v.$1(0.15))
d.dW(w,-0.79,1.57,!1,v.$1(0.15))},
cK(d){return!1}}
C.aJp.prototype={
aK(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.v(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a4(v,4)*0.7
u=Math.cos(B.l.a4(w+B.m.a4(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a4(v,3)
$.aG()
s=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.b0(new A.v((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.er(b8,b6*1.02,b4*1.12)
b4=$.aG()
b6=A.b3()
u=this.c
t=x.W
b6.sfW(new A.kw(B.v,0.5,B.R,b3,0,A.a([E.ip.j(0.2+0.08*u),B.o.j(0.24),E.ZB.j(0.15),B.J],t),D.coN,b3).h_(0,r))
b9.ic(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bW(b4.r,B.aq,b3,b3,n)
l=p+o*2*3.141592653589793/5
for(k=0;k<=42;++k){j=k/42
i=b5*(0.98-0.72*j)
h=l+2.5*j
b4=b5+Math.cos(h)*i
g=b7+Math.sin(h)*i*0.8
if(k===0){b4=new A.cR(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cY(g)
m.dn()}else{b4=new A.bj(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cY(g)
m.dn()}}b4=$.aG()
n=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
n.b=B.bc
n.c=1.1
n.d=B.bM
n.r=((o&1)===0?E.ip:B.o).j(s).gB(0)
b9.bt(m,n)}for(b4=b5*0.98,v=0;v<42;++v){f=2.7+B.m.a4(v,6)*0.48
e=B.l.a4(w+B.l.a4(v*0.29,3.4),f)/f
d=B.fV.ar(0,e)
h=v*2.399963+2.9*d
i=b4*Math.pow(1-d,0.86)
q=Math.cos(h)
n=Math.sin(h)
if(e<0.16)a0=0.95*e/0.16
else a0=e>0.84?0.9*(1-e)/0.16:0.9
g=B.m.a4(v,3)
a1=Math.max(0.45,(1.5+g*0.65)*(1-0.82*d))
a2=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
g=g===0?E.im:E.ip
a2.r=g.j(B.l.U(a0,0,1)).gB(0)
b9.b0(new A.v(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.wm(new A.v(g,b7),new A.v(n,b7+a4*b5*0.78))
a1=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
a2=a4<0
a6=a2?B.b7:B.aT
a2=a2?B.aT:B.b7
a1.sfW(new A.aZ(a6,a2,B.R,A.a([E.im.j(b6),B.o.j(0.1),B.J],t),b3,b3).h_(0,a5))
a1.y=B.qH
b9.ic(a5,a1)}b4=b9.c
J.bI(b4.save())
b4.translate(b5,b7)
b9.fJ(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.er(B.O,b6,b6)
for(b6=[D.dE2,D.dE5,D.dEE,D.dEM],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
q.b=B.bc
q.c=b0
q.d=B.bM
q.r=E.im.j(a0).gB(0)
b9.dW(a7,a8,a9,!1,q)}b4.restore()
for(b6=b5*0.035,t=b5+0,w=w/6*2*3.141592653589793,q=-b5,n=-b7,g=0.12566370614359174+p*0.035,p=3.392920065876977-p*0.025,b1=0;b1<7;++b1){b2=b1/6
b0=b5*(1.96-0.78*b2)
a5=A.er(new A.v(t,b7+b6*b2),b0*0.3,b0)
a1=A.aI(B.o,E.im,b2)
a1.toString
J.bI(b4.save())
b4.translate(b5,b7)
b4.rotate((-0.055+0.018*Math.sin(w))*180/3.141592653589793,0,0)
b4.translate(q,n)
a2=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
a2.b=B.bc
a2.c=7.5-4.6*b2
a2.d=B.bM
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.dW(a5,g,2.8902652413026098,!1,a2)
a2=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
a2.b=B.bc
a2.c=5.8-3.4*b2
a2.d=B.bM
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.dW(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.b3()
b4.b=B.bc
b4.c=1.3
b4.r=E.im.j(0.58+0.24*u).gB(0)
b9.b0(b8,b5*0.335,b4)
b4=A.b3()
b4.b=B.bc
b4.c=4
b4.r=E.ip.j(s).gB(0)
b4.y=B.a1_
b9.b0(b8,b5*0.365,b4)},
cK(d){return d.b!==this.b||d.c!==this.c}}
C.aol.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.aoQ.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.pt.prototype={
aE(){var w=this
return A.a5(["id",w.a,"tipo",w.b,"pergunta",w.c,"alternativas",w.d,"gabarito",w.e,"resposta",w.f,"explicacao",w.r,"tema",w.w],x.N,x.z)}}
C.a5c.prototype={
K(){return new C.aGV(null,null)}}
C.aGV.prototype={
gae3(){var w,v=this,u=v.d
if(u===$){w=A.cs(null,B.u9,null,1,null,v)
w.hr(0)
v.d!==$&&A.bb()
v.d=w
u=w}return u},
p(){this.gae3().p()
this.b5b()},
A(d){var w=null,v=A.ac(d,B.aB,x.w).w,u=A.r(999),t=A.a([L.d1(D.bwT,D.ff5,D.eh1,this.a.c,A.bU(B.o,w,w,w,w,B.f,w,D.atz,w,w,new A.bf(A.r(999),B.z),w,w,B.kL))],x.p)
if(!v.ax)t.push(A.cW(0,new A.e6(!0,A.dn(this.gae3(),new C.bWe(this),w,w),w),w,0,0,0))
return A.dL(u,new A.aN(B.V,w,B.a0,B.t,t,w),B.a3,w)}}
C.Ob.prototype={
K(){var w=x.S
return new C.aho(D.acc,A.H(w,w),A.au(w))}}
C.aho.prototype={
gSi(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cj(new A.em(w,B.dA,B.cr),$.ay())}return v},
p(){var w=this.gSi()
w.a1$=$.ay()
w.Y$=0
this.a5()},
gaxZ(){var w=this
return C.aYN(B.b.q(w.gSi().a.a))+"|"+w.e+"|"+w.f+"|"+w.r+"|"+w.w},
HK(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$HK=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:e=B.b.q(r.gSi().a.a)
if(J.aq(e)!==0)k=!r.e&&!r.f
else k=!0
if(k){r.l(new C.ccT(r))
w=1
break}r.l(new C.ccU(r))
t=4
j={}
w=7
return A.b(A.bl(),$async$HK)
case 7:q=a2
p=A.bg(J.w(q.a,"chat_pratica_cache_v1"))
k=x.N
i=x.z
o=p==null?A.H(k,i):A.bT(x.f.a(B.U.bA(0,p,null)),k,i)
n=J.w(o,r.gaxZ())
j.a=null
w=x.j.b(n)&&J.ch(n)?8:10
break
case 8:m=A.a([],x.r)
for(k=J.aj(n);k.t();){l=k.gC(k)
if(C.e_H(l)!=null){i=C.e_H(l)
i.toString
J.bi(m,i)}}h=m
j.a=h
r.z=J.ch(h)
w=9
break
case 10:m=r.a
k=r.e
i=r.f
g=r.r
g=B.m.U(g,1,m.d?20:5)
a0=j
w=11
return A.b(C.eJ6().$5$dificuldade$flashcards$quantidade$questoes$tema(r.w,i,g,k,e),$async$HK)
case 11:h=a0.a=a2
w=J.ch(h)?12:13
break
case 12:m=r.gaxZ()
k=J.bC(h,new C.ccV(),x.P)
k=A.G(k,k.$ti.i("at.E"))
J.bm(o,m,k)
w=14
return A.b(q.aQ("String","chat_pratica_cache_v1",B.U.bi(o,null)),$async$HK)
case 14:case 13:case 9:if(r.c==null){w=1
break}r.l(new C.ccW(j,r))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new C.ccX(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HK,v)},
Bz(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Bz=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:if(J.bG(r.as)||r.y){w=1
break}r.l(new C.cd1(r))
q=B.b.q(r.gSi().a.a)
p="Chat: "+A.n(q)
t=4
w=7
return A.b(A.bl(),$async$Bz)
case 7:o=a7
g=J.bO(r.as,new C.cd2())
f=A.G(g,g.$ti.i("K.E"))
n=f
g=J.bO(r.as,new C.cd3())
e=A.G(g,g.$ti.i("K.E"))
m=e
w=J.aq(n)!==0?8:9
break
case 8:g=n
d=A.a_(g).i("aa<1,c>")
g=A.G(new A.aa(g,new C.cd4(),d),d.i("at.E"))
d=x.N
a0=x.K
l=A.a5(["origem","chat_juridico","tema",q,"questao_ids",g,"quantidade",J.aq(n)],d,a0)
a1=o.f5("questoes_cadernos_locais_v1")
k=a1==null?A.a([],x.s):a1
J.bi(k,B.U.bi(A.a5(["id","local-"+Date.now(),"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","filtros",l,"created_at",new A.aL(Date.now(),0,!1).cU().c4()],d,a0),null))
w=10
return A.b(o.aQ("StringList","questoes_cadernos_locais_v1",k),$async$Bz)
case 10:t=12
g=$.b1().b
g===$&&A.f()
j=g
g=j.gaN().e.a
i=g==null?null:g.r
w=i!=null?15:16
break
case 15:w=17
return A.b(j.a0("questoes_cadernos").eC(0,A.a5(["user_id",i.a,"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","icone","notebook","filtros",l,"total_estimado",J.aq(n)],d,a0)),$async$Bz)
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
a0=A.a_(d).i("aa<1,c>")
d=A.G(new A.aa(d,new C.cd5(),a0),a0.i("at.E"))
J.bi(h,B.U.bi(A.a5(["id","local-"+g,"nome",p,"tema",q,"card_ids",d,"created_at",new A.aL(Date.now(),0,!1).cU().c4()],x.N,x.K),null))
w=20
return A.b(o.aQ("StringList","flashcards_decks_locais_v1",h),$async$Bz)
case 20:case 19:if(r.c==null){w=1
break}r.l(new C.cd6(r))
t=2
w=6
break
case 4:t=3
a5=s.pop()
if(r.c==null){w=1
break}r.l(new C.cd7(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bz,v)},
Po(d,e,f){var w=null,v=A.d(d,w,w,w,w,w,w,w,w,w)
return Aj.iG(B.x,w,v,w,A.af(w,w,e?B.f:B.a2,w,w,w,w,w,w,w,w,w,w,w,B.S,w,w,!0,w,w,w,w,w,w,w,w),new C.ccS(f),e,B.o,w,w,B.bp)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=x.w,g=A.ac(d,B.Y,h).w
h=A.ac(d,B.ft,h).w
w=x.p
v=A.M(A.a([D.bv6,B.ah,D.b8J,A.b6(i,i,i,i,T.e8,i,i,new C.cdd(d),i,i,i,"Fechar",i)],w),B.j,i,B.d,B.e,0,i,i)
u=A.cT(i,B.r,!1,i,!0,B.t,i,A.cV(),j.gSi(),i,i,i,i,i,2,D.bzw,B.D,!0,i,i,!0,i,!1,i,B.aJ,i,i,i,D.fag,i,i,i,i,i,1,i,i,!1,"\u2022",i,i,i,i,i,!1,i,i,!1,i,!0,i,B.an,i,i,i,i,i,i,i,i,i,i,i,H.lE,!0,B.ai,i,B.aR,i,i,i,i)
t=j.e&&j.f
t=j.Po("Quest\xf5es e flashcards",t,new C.cde(j))
s=j.e&&!j.f
s=j.Po("S\xf3 quest\xf5es",s,new C.cdf(j))
r=!j.e&&j.f
r=A.cv(B.aA,A.a([t,s,j.Po("S\xf3 flashcards",r,new C.cdg(j))],w),B.aM,i,8,8)
s=A.a([],w)
for(q=0;q<3;++q){p=D.c38[q]
s.push(j.Po(""+p+" itens",j.r===p,new C.cdh(j,p)))}for(q=0;q<3;++q){o=D.c3e[q]
s.push(j.Po(o,j.w===o,new C.cdi(j,o)))}t=A.cv(B.aA,s,B.aM,i,8,8)
s=A.d(j.a.d?"Pr\xe1tica com quest\xf5es e flashcards reais do banco, at\xe9 20 itens.":"Plano gratuito pratica at\xe9 5 itens. Premium libera at\xe9 20.",i,i,i,i,i,D.e5N,i,i,i)
n=j.x?i:j.gbqG()
m=A.bU(B.o,i,i,i,i,B.f,i,A4.atL,i,i,i,i,i,B.kL)
l=j.x
k=l?AN.zN:D.bw2
u=A.a([u,B.aa,r,B.aa,t,B.Z,s,B.aa,L.d1(k,D.feV,A.d(l?"Montando pr\xe1tica":"Gerar pr\xe1tica",i,i,i,i,i,i,i,i,i),n,m)],w)
t=j.Q
if(t!=null)B.c.v(u,A.a([B.y,A.d(t,i,i,i,i,i,D.e84,i,i,i)],w))
if(J.ch(j.as)){t=J.aq(j.as)
s=j.z?", do cache deste aparelho":""
s=A.a0(A.d(""+t+" itens"+s,i,i,i,i,i,D.Ij,i,i,i),1)
t=A.a([B.L,A.M(A.a([s,A.mG(D.buD,D.fe9,AO.Is,j.y?i:j.gbie(),i)],w),B.j,i,B.d,B.e,0,i,i)],w)
for(s=A.qv(j.as,0,x.c),r=J.aj(s.a),s=s.b,n=new A.n4(r,s);n.t();){m=n.c
m=m>=0?new A.X(s+m,r.gC(r)):A.aF(A.ep())
t.push(j.byT(0,m.a,m.b))}B.c.v(u,t)}return A.cg(!0,new A.b7(new A.aD(0,1/0,0,g.a.b*0.88),new A.B(new A.O(0,0,0,h.f.d),A.x(A.a([new A.B(D.b5F,v,i),new A.bP(1,B.ao,A.bo(!0,i,u,i,i,Ab.Mw,i,i,B.A,!0),i)],w),B.j,i,B.d,B.H,0,B.i),i),i),B.X,!0)},
byT(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at.h(0,a0),j=m.ax.k(0,a0),i=A.ah(B.a6,1),h=A.r(14),g=a1.b==="questao",f=""+(a0+1),e=x.p
f=A.a([A.d(g?"Quest\xe3o "+f:"Flashcard "+f,l,l,l,l,l,D.e18,l,l,l),B.N,A.d(a1.c,l,l,l,l,l,D.awm,l,l,l)],e)
if(g){g=A.a([B.Z],e)
for(w=A.qv(a1.d,0,x.N),v=J.aj(w.a),w=w.b,u=new A.n4(v,w),t=a1.e,s=k==null;u.t();){r={}
q=u.c
q=q>=0?new A.X(w+q,v.gC(v)):A.aF(A.ep())
r.a=null
p=r.a=q.a
o=s?new C.cd_(r,m,a0):l
if(s)n=B.a6
else if(p===t)n=D.aWc
else n=p===k?B.o:B.a6
n=A.hw(B.ab,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,new A.as(n,1,B.C,-1),l,l,B.kL,l)
g.push(new A.B(B.bU,A.fy(A.d(A.f4(65+r.a)+". "+q.b,l,l,l,l,l,l,l,l,l),l,o,n),l))}if(!s){w=A.a([A.d(k===t?"Voc\xea acertou.":"Gabarito: alternativa "+A.f4(65+t)+".",l,l,l,l,l,H.lE,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ak,A.d(v,l,l,l,l,l,D.Uq,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}else{g=A.a([B.Z],e)
if(!j)g.push(A.fy(D.ed2,l,new C.cd0(m,a0),A.hw(l,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,B.bp,l,l,B.kL,l)))
else{w=A.a([A.d(a1.f,l,l,l,l,l,D.awm,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ak,A.d(v,l,l,l,l,l,D.Uq,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}return A.t(l,A.x(f,B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.M,l,i,h,l,l,B.k),l,l,l,AP.qA,B.bf,l,l,l)}}
C.aof.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.avM.prototype={
a8A(d,e){return this.a},
a8v(d,e){return this.a},
n(d){return"FixedColumnWidth("+A.nr(this.a)+")"}}
var z=a.updateTypes(["~()","a9<~>()","C(up)","C(rA)","U<c,@>(rA)","C(pt)","c(pt)","U<c,@>(xE)","U<c,@>(up)","J2()","p(rA,rA)","Tk(D)","c(xE)","Ob(D)","~([C?])","U<c,@>(pt)","a9<L<pt>>({dificuldade!c,flashcards!C,quantidade!p,questoes!C,tema!c})"])
C.dKC.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dKD.prototype={
$1(d){return d.length!==0},
$S:1}
C.boj.prototype={
$1(d){return d.aE()},
$S:z+7}
C.b7Z.prototype={
$1(d){return d.aE()},
$S:z+8}
C.dCo.prototype={
$0(){var w=this.a
return new C.J2(!1,B.b.O(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.PW)},
$S:z+9}
C.dMs.prototype={
aXM(d,e){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$$2=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.b.a0(d).aD(0,"status, expires_at").aa("user_id",r.c.a).jR("status",e).jT("expires_at.is.null,expires_at.gt."+r.d).bD(1).aL(0,B.bj),$async$$2)
case 7:q=g
p=J.ch(q)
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
$2(d,e){return this.aXM(d,e)},
$S:569}
C.ciT.prototype={
$0(){return this.a.Oz(this.b)},
$S:0}
C.ciU.prototype={
$0(){return this.a.Oz(this.b)},
$S:0}
C.ciS.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.ciV.prototype={
$1(d){return"|\n|"},
$S:15}
C.ciW.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.length
if(e===0)e=1
w=Math.max(a0.b/e,B.l.U(112*h.c,112,180))
v=A.H(x.S,x.o)
for(u=0;u<e;++u)v.m(0,u,new C.avM(w))
t=x.p
s=A.a([],t)
for(r=f.length,q=h.a,p=h.d,o=h.e-2,n=0;n<f.length;f.length===r||(0,A.I)(f),++n){u=f[n]
m=p.amD(o,B.S)
l=q.HW(u,m)
s.push(new A.B(B.dL,C.ac5(new A.bq(g,l,g,B.a7,g,g,g,g,g,g,g),m),g))}s=A.a([new G.k3(D.aJr,s)],x.Z)
for(r=h.f,m=r.length,n=0;n<r.length;r.length===m||(0,A.I)(r),++n){k=r[n]
l=A.a([],t)
for(u=0;u<f.length;++u){j=u<k.length?k[u]:""
i=p.amD(o,B.S)
j=q.HW(j,i)
l.push(new A.B(B.dL,C.ac5(new A.bq(g,j,g,B.a7,g,g,g,g,g,g,g),i),g))}s.push(new G.k3(g,l))}return A.dE(new A.ab(w*e,g,G.ZE(D.dRu,s,v,X.uy,X.rR),g),g,B.D,g,g,g,g,!1,B.F)},
$S:259}
C.bAK.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:235}
C.bAL.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.ac(d,B.aB,x.w).w.ax)return g
w=A.dm(B.qu,e,D.b_T)
v=x.L
return A.i0(new A.dW(new A.co(D.aJo,B.aI,new A.pP(e.gbs(e)===B.cn&&f.gbs(f)===B.bO,g,u),u),u),new A.b2(w,new A.b_(B.kD,B.O,v),v.i("b2<bv.T>")),u,!0)},
$C:"$4",
$R:4,
$S:175}
C.dBN.prototype={
$1(d){return C.e2W(this.b,null,this.a)},
$S:1421}
C.cTs.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cTq.prototype={
$2(d,e){return B.m.ab(e.d,d.d)},
$S:z+10}
C.cTr.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cU_.prototype={
$1(d){return d.a!==this.a.f},
$S:z+3}
C.cU0.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cTu.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gd_(v).Q
v.toString
w.ec(v,B.dd,B.hb)}},
$S:5}
C.cTV.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.eP.kh(1073741824)
B.c.a6(w.r)
w.d.co(0,B.c3)
w.ax=w.at=null},
$S:0}
C.cSY.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a6(w)
B.c.v(w,v.c)},
$S:0}
C.cTA.prototype={
$0(){var w=this.a,v=w.w,u=A.a_(v).i("R<1>")
v=A.G(new A.R(v,new C.cTz(this.b),u),u.i("K.E"))
return w.w=v},
$S:0}
C.cTz.prototype={
$1(d){return d.a!==this.a.a},
$S:z+3}
C.cTB.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cTF.prototype={
$0(){var w=this.a,v=Date.now(),u=B.eP.kh(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.up(""+1000*v+"-"+u,"user",this.b,t,D.Fj,null,s,r))
w.d.co(0,B.c3)
w.ax=w.at=null
w.Q=!0},
$S:0}
C.cTG.prototype={
$1(d){return d.f==null},
$S:z+2}
C.cTK.prototype={
$1(d){var w,v,u=this.a
if(u.c==null||d.length===0)return
u.l(new C.cTM(u,this.b,d))
w=u.e.f
if(w.length!==0){v=B.c.gd_(w).at
v.toString
w=B.c.gd_(w).Q
w.toString
w=v>w-240}else w=!1
if(w)u.a_w()},
$S:2}
C.cTM.prototype={
$0(){var w,v,u,t=this.a
t.y=!0
t=t.r
u=this.b
w=B.c.kL(t,new C.cTL(u))
v=new C.up(u,"assistant",this.c,Date.now(),D.Fj,null,null,null)
if(w<0)t.push(v)
else t[w]=v},
$S:0}
C.cTL.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cTH.prototype={
$0(){var w,v,u,t,s=this.b
s.z=s.y=!1
s=s.r
u=this.c
w=B.c.kL(s,new C.cTE(u))
t=this.a
v=new C.up(u,"assistant",t.a.a,Date.now(),t.a.b,null,null,null)
if(w<0)s.push(v)
else s[w]=v},
$S:0}
C.cTE.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cTI.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.up(""+1000*w+"-"+B.eP.kh(1073741824),"assistant",this.b,Date.now(),D.Fj,this.c,null,null))},
$S:0}
C.cTJ.prototype={
$0(){var w=this.a
w.y=w.Q=!1},
$S:0}
C.cT7.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dEm,D.dE7],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
q=w[s]
r.a=null
q=q.a
p=q[0]
r.a=p
o=q[1]
n=q[2]
m=q[3]
q=B.o.j(0.2)
q=A.t(k,A.ak(o,B.o,k,k,k,18),B.h,k,k,new A.u(q,k,k,k,k,k,B.ag),k,36,k,k,k,k,k,36)
l=A.d(n,k,k,k,k,k,B.An,k,k,k)
j.push(A.hZ(!1,k,k,k,!0,k,k,k,!0,k,new A.z("chat-anexo-"+p,u),q,k,k,k,k,new C.cT6(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dC,k,k,k),k,l,k,k))}return A.cg(!0,new A.B(O.a_S,A.x(j,B.j,k,B.d,B.H,0,B.i),k),B.X,!0)},
$S:45}
C.cT6.prototype={
$0(){A.ad(this.c,!1).aG(null)
this.b.Hr(this.a.a)},
$S:0}
C.cTv.prototype={
$0(){var w=this.b,v=this.a.a
w.at=v
w.ax=new C.J2(!0,B.b.O(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.r)},
$S:0}
C.cTw.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cTD.prototype={
$1(d){return new C.Tk(this.a.a,null)},
$S:z+11}
C.cTO.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.CW
v.l(new C.cTP(v,e,w.length===0?d:w+" "+d))},
$S:570}
C.cTP.prototype={
$0(){var w,v=this.a
v.ch=!this.b
v=v.d
w=this.c
v.sd2(0,w)
v.suJ(A.tf(B.au,w.length))},
$S:0}
C.cTS.prototype={
$1(d){return this.a.$2(d,!1)},
$S:2}
C.cTR.prototype={
$1(d){return this.a.$2(d,!0)},
$S:2}
C.cTQ.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.cTN(w))
w.xQ(d)},
$S:2}
C.cTN.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cTT.prototype={
$0(){var w=this.a
return w.ch=w.gaf_().b},
$S:0}
C.cTU.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cTY.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.ahS()},
$S:0}
C.cTZ.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.r(12),r=t?B.o.j(0.15):B.J,q=t?B.f:B.b8
q=A.d(u.b,w,1,B.w,w,w,A.af(w,w,q,w,w,w,w,w,w,w,w,16,w,w,t?B.E:B.S,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.hZ(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new C.cTW(v,this.b,u),!1,w,w,new A.bf(s,B.z),w,w,A.d(v.blo(u.d),w,w,w,w,w,B.bA,w,w,w),r,q,A.b6(w,w,w,w,D.bsK,w,w,new C.cTX(v,u),w,w,w,"Excluir conversa",w),w)},
$S:225}
C.cTX.prototype={
$0(){return this.a.Ps(this.b)},
$S:0}
C.cTW.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8P(this.c)},
$S:0}
C.cT3.prototype={
$4(d,e,f,g){var w=x.L
return A.i0(g,new A.b2(A.dm(B.aE,e,null),new A.b_(B.GA,B.O,w),w.i("b2<bv.T>")),null,!0)},
$S:103}
C.cT2.prototype={
$3(d,e,f){var w=null
return new A.bZ(B.ab,w,w,A.aY(!1,B.G,!0,w,this.a.aGo(new C.cT1(d)),B.h,B.J,0,w,w,w,w,w,B.T),w)},
$C:"$3",
$R:3,
$S:279}
C.cT1.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.cTt.prototype={
$1(d){return B.b.aM(B.m.n(d),2,"0")},
$S:32}
C.cU1.prototype={
$2(d,e){var w=this.a,v=w.r
if(e===v.length)return D.flQ
return w.be6(v[e])},
$S:23}
C.cTd.prototype={
$0(){return A.nu(this.b,this.a.a.d)},
$S:0}
C.cTy.prototype={
$0(){var w=this.a
w.l(new C.cTx(w,this.b))},
$S:0}
C.cTx.prototype={
$0(){var w=this.a.d,v=this.b
w.sd2(0,v)
w.suJ(A.tf(B.au,v.length))},
$S:0}
C.cT9.prototype={
$0(){return this.a.b9g(this.b)},
$S:0}
C.cTa.prototype={
$0(){return this.a.bic(this.b)},
$S:0}
C.cTb.prototype={
$0(){var w=this.a
return w.l(new C.cT8(w))},
$S:0}
C.cT8.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cTc.prototype={
$0(){return this.a.QD(this.b.f)},
$S:0}
C.cTC.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+12}
C.cT4.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
C.cT5.prototype={
$1(d){var w,v,u="Tema da resposta",t=B.b.q(this.a.a),s=A.V("\\s+",!0,!1,!1,!1),r=A.a7(t,s," ")
t=A.V("^(o que \xe9|o que e|explique|explica|como funciona|qual \xe9|qual e)\\s+",!1,!1,!1,!1)
r=A.a7(r,t,"")
t=A.V("[?.!]+$",!0,!1,!1,!1)
r=B.b.q(A.a7(r,t,""))
if(r.length===0){w=A.V("^#{1,3}\\s*(.+)$",!0,!1,!0,!1).bp(this.c.c)
t=w==null?null:w.b[1]
r=B.b.q(t==null?u:t)}if(r.length>90)r=B.b.q(B.b.Z(r,0,90))
t=r.length===0?u:r
s=this.b
v=s.as
v=v!=null&&v.b===!1
s.a.toString
return new C.Ob(t,!v,null,null)},
$S:z+13}
C.cT0.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ac(d,B.Y,x.w).w,m=x.p,l=A.M(A.a([D.bwQ,B.ah,D.b7S,A.b6(o,o,o,o,T.e8,o,o,new C.cSZ(d),o,o,o,"Fechar",o)],m),B.j,o,B.d,B.e,0,o,o),k=A.a([],m)
if(this.a.e.length===0)k.push(D.deS)
w=this.b
if(w.length===0)k.push(D.elq)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.d(t.a,o,o,o,o,o,H.lE,o,o,o)
r=t.b
q=r==null
r=q?o:A.d(r,o,o,o,o,o,D.Ij,o,o,o)
p=q?o:D.bw9
k.push(A.hZ(!1,B.X,o,o,!0,o,o,o,!0,o,o,D.buO,o,o,o,o,q?o:new C.cT_(t),!1,o,o,o,o,o,r,o,s,p,o))}return A.cg(!0,new A.b7(new A.aD(0,1/0,0,n.a.b*0.72),A.x(A.a([new A.B(AQ.a0v,l,o),new A.bP(1,B.ao,A.bo(!0,o,k,o,o,Ap.a0C,o,o,B.A,!0),o)],m),B.j,o,B.d,B.H,0,B.i),o),B.X,!0)},
$S:45}
C.cSZ.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.cT_.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:p=s.a.b
p.toString
r=A.jQ(p)
w=r!=null?2:3
break
case 2:u=5
w=8
return A.b(A.iD(r,B.dZ,null),$async$$0)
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
$S:3}
C.cTj.prototype={
$0(){var w=this.a
return w.l(new C.cTi(w))},
$S:0}
C.cTi.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cTk.prototype={
$0(){var w=this.a
return w.l(new C.cTh(w,this.b))},
$S:0}
C.cTh.prototype={
$0(){var w=this.a.d,v=this.b
w.sd2(0,v)
w.suJ(A.tf(B.au,v.length))},
$S:0}
C.cTl.prototype={
$0(){var w=this.a
return w.l(new C.cTg(w))},
$S:0}
C.cTg.prototype={
$0(){this.a.d.co(0,B.c3)
return null},
$S:0}
C.cTm.prototype={
$0(){var w=this.a
return w.l(new C.cTf(w))},
$S:0}
C.cTf.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cTn.prototype={
$1(d){return this.a.l(new C.cTe())},
$S:2}
C.cTe.prototype={
$0(){},
$S:0}
C.cTo.prototype={
$1(d){return this.a.aFc()},
$S:2}
C.cTp.prototype={
$0(){return this.a.aFc()},
$S:0}
C.cRF.prototype={
$1(d){return d.b===B.tD},
$S:455}
C.cRG.prototype={
$0(){return J.eK(this.a.a.c)},
$S:456}
C.cRH.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cRI.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.cRJ.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cRK.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cRL.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cRM.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.bWS.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.b,m=n/2,l=n*0.47,k=this.a,j=k.gGY(),i=j.x
i===$&&A.f()
w=0.5+0.5*Math.sin(i*60/3.2*2*3.141592653589793)
i=A.a([A.cW(0,A.eO(o,o,o,new C.aJp(j.x*60,w,o),B.aZ),o,0,0,0),A.bh(32,new A.co(new A.u(o,o,o,o,o,new A.kw(B.v,0.5,B.R,o,0,A.a([B.o.j(0.22+0.1*w),B.J],x.W),o,o),B.ag),B.aI,o,o),o,o,32,32,32,o)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=k.OA(s,4.2)
q=B.f3.ar(0,k.OA(s,4.2))
p=new A.as(B.o.j(0.1575*B.l.U(Math.sin(k.OA(s,4.2)*3.141592653589793),0,1)),1,B.C,-1)
q=A.hR(B.v,A.t(o,o,B.h,o,o,new A.u(o,o,new A.br(p,p,p,p),o,o,o,B.ag),o,176,o,o,o,o,o,176),o,1.5-1.2*q,o,o)
i.push(new A.cU(B.v,o,o,new A.th(A.bSg(r*140*3.141592653589793/180),B.v,!0,o,q,o),o))}i.push(A.aS(A.lj(j.x*60/24*2*3.141592653589793,D.b06),o,o,o))
for(t=0;t<8;++t)i.push(new A.e5(new C.bWQ(k,D.c0z[t],n,m,l),o))
for(t=0;t<8;++t)i.push(new A.e5(new C.bWR(k,D.ce6[t],n,m,l),o))
k=n*0.155
n*=0.31
i.push(A.bh(o,A.hR(B.v,A.t(o,o,B.h,o,o,new A.u(o,o,A.ah(E.im.j(0.72+0.2*w),1.6),o,A.a([new A.bt(2,B.ar,E.ip.j(0.38+0.22*w),B.O,26+16*w),new A.bt(5,B.ar,B.o.j(0.42),B.O,48)],x.V),D.dti,B.ag),o,n,D.f6f,o,o,o,o,n),o,1+0.025*w,o,o),o,o,m-k,o,l-k,o))
return new A.aN(B.V,o,B.a0,B.h,i,o)},
$S:70}
C.bWQ.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.OA(n[2],n[3]),l=B.fV.ar(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.l.U(w,0,1)
t=Math.sin(i)
s=A.ah(n[4].j(0.31),1)
r=A.r(999)
q=A.a([new A.bt(0,B.ar,n[4].j(0.21),B.O,14)],x.V)
return A.bh(o,A.bfS(A.h1(A.lj(0.38*l*t,A.hR(B.v,A.t(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.af(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.K,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.u(D.aWa,o,s,r,q,o,B.k),o,o,o,o,Ag.ug,o,o,o),o,0.98-0.9*l,o,o)),o,u),!0,O.R5),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:190}
C.bWR.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.OA(o[2],o[3]),m=B.fV.ar(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.l.U(w,0,1)
t=(B.l.ah(o[1],45)&1)===0?2.1:-2.1
s=A.ah(o[4].j(0.42),1)
r=A.a([new A.bt(0,B.ar,o[4].j(0.28),B.O,16)],x.V)
return A.bh(p,A.bfS(A.h1(A.lj(t*m,A.hR(B.v,A.t(p,A.ak(o[0],o[4],p,p,p,18),B.h,p,p,new A.u(D.aSp,p,s,p,r,p,B.ag),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p)),p,u),!0,O.R5),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:190}
C.cfV.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cfU(w))},
$S:37}
C.cfU.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cfR.prototype={
$2(d,e){var w=this.a.gOB().x
w===$&&A.f()
return A.lj(w*2*3.141592653589793,e)},
$S:95}
C.cfS.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bD)
t=w.gOB().x
t===$&&A.f()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.hR(B.v,A.t(s,s,B.h,s,s,B.hu,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.M(q,B.j,s,B.d,B.e,0,s,s)},
$S:222}
C.cfT.prototype={
$2(d,e){var w,v=null,u=this.b.gOB().x
u===$&&A.f()
w=this.a
return A.ub(new A.f0(-1+3.5*B.l.a4(u+w.a,1),0),new A.co(new A.u(v,v,v,v,v,new A.aZ(B.ab,B.aG,B.R,A.a([B.J,B.o.j(w.b),B.J],x.W),v,v),B.k),B.aI,v,v),v,0.5)},
$S:1423}
C.bUy.prototype={
$1(d){var w
$.aG()
w=A.b3()
w.b=B.bc
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1424}
C.dAm.prototype={
$1(d){var w=J.w(this.a,d)
return A.n(w==null?"":w)},
$S:7}
C.dGX.prototype={
$2(d,e){var w=new C.dH_(this.a),v=this.b,u=C.dAl(d,v,D.PX),t=w.$1(d)
return B.l.ab(C.dAl(e,v,D.PX)+w.$1(e),u+t)},
$S:112}
C.dH_.prototype={
$1(d){var w=J.w(d,"nivel")
return B.b.k(C.aYN(A.n(w==null?"":w)),C.aYN(this.a))?2:0},
$S:571}
C.dGY.prototype={
$1(d){return d.length!==0},
$S:1}
C.dGZ.prototype={
$2(d,e){var w=this.a
return B.m.ab(C.dAl(e,w,D.Q2),C.dAl(d,w,D.Q2))},
$S:112}
C.bWe.prototype={
$2(d,e){var w,v=null,u=this.a.gae3().x
u===$&&A.f()
w=-1.4+u*2.8
return new A.co(new A.u(v,v,v,v,v,new A.aZ(new A.f0(w-0.35,0),new A.f0(w+0.35,0),B.R,A.a([B.f.j(0),B.f.j(0.28),B.f.j(0)],x.W),v,v),B.k),B.aI,v,v)},
$S:336}
C.ccT.prototype={
$0(){return this.a.Q="Escreva o tema e escolha quest\xf5es, flashcards ou os dois."},
$S:0}
C.ccU.prototype={
$0(){var w=this.a
w.x=!0
w.Q=null
w.z=!1
w.at.a6(0)
w.ax.a6(0)},
$S:0}
C.ccV.prototype={
$1(d){return d.aE()},
$S:z+15}
C.ccW.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.x=!1
w.Q=J.bG(v)?"Ainda n\xe3o h\xe1 quest\xf5es ou flashcards guardados para esse tema. Tente um tema mais curto, como o nome do instituto ou do artigo.":null},
$S:0}
C.ccX.prototype={
$0(){var w=this.a
w.x=!1
w.Q="N\xe3o consegui montar a pr\xe1tica agora. Confira a conex\xe3o e tente de novo."},
$S:0}
C.cd1.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cd2.prototype={
$1(d){return d.b==="questao"},
$S:z+5}
C.cd3.prototype={
$1(d){return d.b==="flashcard"},
$S:z+5}
C.cd4.prototype={
$1(d){return d.a},
$S:z+6}
C.cd5.prototype={
$1(d){return d.a},
$S:z+6}
C.cd6.prototype={
$0(){var w=this.a
w.y=!1
w.Q="Salvo. Quest\xf5es no caderno e flashcards no deck deste aparelho."},
$S:0}
C.cd7.prototype={
$0(){var w=this.a
w.y=!1
w.Q="N\xe3o consegui salvar agora. A pr\xe1tica continua aberta aqui."},
$S:0}
C.ccS.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cdd.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.cde.prototype={
$0(){var w=this.a
return w.l(new C.cdc(w))},
$S:0}
C.cdc.prototype={
$0(){var w=this.a
w.f=w.e=!0},
$S:0}
C.cdf.prototype={
$0(){var w=this.a
return w.l(new C.cdb(w))},
$S:0}
C.cdb.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cdg.prototype={
$0(){var w=this.a
return w.l(new C.cda(w))},
$S:0}
C.cda.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cdh.prototype={
$0(){var w=this.a
return w.l(new C.cd9(w,this.b))},
$S:0}
C.cd9.prototype={
$0(){var w=this.a,v=w.a.d?20:5
return w.r=B.m.U(this.b,1,v)},
$S:0}
C.cdi.prototype={
$0(){var w=this.a
return w.l(new C.cd8(w,this.b))},
$S:0}
C.cd8.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cd_.prototype={
$0(){var w=this.b
return w.l(new C.ccZ(this.a,w,this.c))},
$S:0}
C.ccZ.prototype={
$0(){var w=this.a
this.b.at.m(0,this.c,w.a)
return w.a},
$S:0}
C.cd0.prototype={
$0(){var w=this.a
return w.l(new C.ccY(w,this.b))},
$S:0}
C.ccY.prototype={
$0(){return this.a.ax.E(0,this.b)},
$S:0};(function aliases(){var w=C.aol.prototype
w.b5h=w.p
w=C.aoQ.prototype
w.b5N=w.p
w=C.aof.prototype
w.b5b=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff,u=a.installStaticTearOff
var t
w(t=C.am8.prototype,"gbQm","akD",0)
w(t,"gbCu","ahS",0)
w(t,"gbbX","bbY",0)
w(t,"gaFx","a1R",1)
w(t,"gb9o","b9p",0)
w(C.am6.prototype,"gbPz","Sl",1)
v(C.afe.prototype,"gbid",0,0,null,["$1","$0"],["axY","axX"],14,0,0)
u(C,"eJ6",0,null,["$5$dificuldade$flashcards$quantidade$questoes$tema"],["aZY"],16,0)
w(t=C.aho.prototype,"gbqG","HK",1)
w(t,"gbie","Bz",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.Q,[C.xE,C.MK,C.J2,C.up,C.rA,C.aBA,C.MG,C.D2,C.pt])
v(A.bV,[C.dKC,C.dKD,C.boj,C.b7Z,C.ciS,C.ciV,C.bAK,C.bAL,C.dBN,C.cU_,C.cU0,C.cTu,C.cTz,C.cTB,C.cTG,C.cTK,C.cTL,C.cTE,C.cT7,C.cTD,C.cTS,C.cTR,C.cTQ,C.cT3,C.cT2,C.cTt,C.cTC,C.cT4,C.cT5,C.cT0,C.cTn,C.cTo,C.cRF,C.bWQ,C.bWR,C.cfV,C.bUy,C.dAm,C.dH_,C.dGY,C.ccV,C.cd2,C.cd3,C.cd4,C.cd5,C.ccS])
v(A.ci,[C.dCo,C.ciT,C.ciU,C.cTs,C.cTr,C.cTV,C.cSY,C.cTA,C.cTF,C.cTM,C.cTH,C.cTI,C.cTJ,C.cT6,C.cTv,C.cTw,C.cTP,C.cTN,C.cTT,C.cTU,C.cTY,C.cTX,C.cTW,C.cT1,C.cTd,C.cTy,C.cTx,C.cT9,C.cTa,C.cTb,C.cT8,C.cTc,C.cSZ,C.cT_,C.cTj,C.cTi,C.cTk,C.cTh,C.cTl,C.cTg,C.cTm,C.cTf,C.cTe,C.cTp,C.cRG,C.cRH,C.cRI,C.cRJ,C.cRK,C.cRL,C.cRM,C.cfU,C.ccT,C.ccU,C.ccW,C.ccX,C.cd1,C.cd6,C.cd7,C.cdd,C.cde,C.cdc,C.cdf,C.cdb,C.cdg,C.cda,C.cdh,C.cd9,C.cdi,C.cd8,C.cd_,C.ccZ,C.cd0,C.ccY])
v(A.cI,[C.dMs,C.ciW,C.cTq,C.cTO,C.cTZ,C.cU1,C.bWS,C.cfR,C.cfS,C.cfT,C.dGX,C.dGZ,C.bWe])
v(A.Y,[C.a93,C.By,C.Tk,C.afd,C.ahS,C.a5c,C.Ob])
v(A.a6,[C.aNb,C.am8,C.am6,C.aol,C.aoQ,C.aof,C.aho])
u(C.aBJ,A.DP)
u(C.afe,C.aol)
u(C.aM4,C.aoQ)
v(A.ke,[C.aG3,C.aJp])
u(C.aGV,C.aof)
u(C.avM,G.yu)
w(C.aol,A.es)
w(C.aoQ,A.es)
w(C.aof,A.es)})()
A.bE(b.typeUniverse,JSON.parse('{"a93":{"Y":[],"m":[]},"Tk":{"Y":[],"m":[]},"afd":{"Y":[],"m":[]},"ahS":{"Y":[],"m":[]},"D2":{"bu":[]},"aNb":{"a6":["a93"]},"aBJ":{"DP":["~"],"oD":["~"],"h9":["~"],"k4":["~"],"eT":["~"],"eT.T":"~","h9.T":"~"},"By":{"Y":[],"m":[]},"am8":{"a6":["By"]},"am6":{"a6":["Tk"]},"afe":{"a6":["afd"]},"aM4":{"a6":["ahS"]},"aG3":{"b5":[]},"aJp":{"b5":[]},"a5c":{"Y":[],"m":[]},"Ob":{"Y":[],"m":[]},"aGV":{"a6":["a5c"]},"aho":{"a6":["Ob"]},"avM":{"yu":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.J
return{B:w("MG"),l:w("MK"),G:w("rA"),u:w("xE"),c:w("pt"),V:w("q<bt>"),W:w("q<E>"),A:w("q<rA>"),Y:w("q<xE>"),R:w("q<fU>"),r:w("q<pt>"),X:w("q<aQ>"),E:w("q<L<c>>"),t:w("q<U<c,@>>"),T:w("q<up>"),I:w("q<xX>"),v:w("q<fe>"),F:w("q<fO>"),s:w("q<c>"),Z:w("q<k3>"),k:w("q<m9>"),p:w("q<m>"),n:w("q<T>"),a:w("q<a9<C>()>"),J:w("c7<a6<Y>>"),C:w("c7<q0<~>>"),b:w("L<pt>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("aa<c,c>"),w:w("d4"),_:w("up"),K:w("Q"),g:w("aaA<Q?>"),d:w("J2"),i:w("pG"),m:w("aBA"),N:w("c"),o:w("yu"),L:w("b_<v>"),O:w("z<c>"),U:w("R<c>"),h:w("bD<~>"),x:w("aT<~>"),q:w("fl"),y:w("C"),z:w("@"),S:w("p"),D:w("MK?"),M:w("L<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aB9=new C.MG(!1,null)
D.aBa=new C.MG(!0,null)
D.Jl=new C.MG(!0,!0)
D.b4n=new A.O(16,10,16,6)
D.edg=new A.F("Conversas passadas",null,Ai.TW,null,null,null,null,null,null,null,null)
D.dg4=new A.B(D.b4n,D.edg,null)
D.aBf=new A.bZ(B.ab,null,null,D.dg4,null)
D.aHo=new A.aC(B.eF,B.eF,B.eF,AJ.Rz)
D.aIs=new A.aD(0,240,0,1/0)
D.aIC=new A.aD(240,340,0,1/0)
D.de4=new A.v(-14,0)
D.aLz=new A.bt(0,B.ar,AW.lW,D.de4,36)
D.def=new A.v(-4,0)
D.aLM=new A.bt(0,B.ar,Al.Lb,D.def,22)
D.cKl=w([D.aLz,D.aLM],x.V)
D.aJo=new A.u(B.M,null,null,null,D.cKl,null,B.k)
D.aJr=new A.u(F.et,null,null,null,null,null,B.k)
D.aKH=new A.u(F.et,null,AG.W9,null,null,null,B.k)
D.aRf=new C.D2("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aRg=new C.D2(y.f)
D.aRh=new C.D2(y.g)
D.aRi=new C.D2("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aRj=new C.D2("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aSp=new A.E(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aWa=new A.E(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aWc=new A.E(1,0.1803921568627451,0.6196078431372549,0.3568627450980392,B.p)
D.b_T=new A.ii(0.55,0,0.85,0.36)
D.fhz=new C.aG3(null)
D.dNM=new A.ao(224,224)
D.b06=new A.Ad(D.fhz,null,D.dNM,null,null)
D.b1H=new A.hL(20,null,null,null,B.a6,null)
D.b2w=new A.b4(36e4)
D.a_y=new A.O(0,10,0,6)
D.b4h=new A.O(16,0,16,96)
D.b4u=new A.O(16,12,16,8)
D.b5F=new A.O(20,16,12,4)
D.b6J=new A.O(4,10,4,10)
D.b6L=new A.O(4,2,0,2)
D.axx=new A.o(!0,B.f,null,null,null,null,17,B.S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoq=new A.F("Fontes usadas",null,D.axx,null,null,null,null,null,null,null,null)
D.b7S=new A.aO(1,B.Q,D.eoq,null)
D.dXb=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,16,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebt=new A.F("Chat Jur\xeddico",null,D.dXb,null,null,null,null,null,null,null,null)
D.b8d=new A.aO(1,B.Q,D.ebt,null)
D.eog=new A.F("Praticar este tema",null,D.axx,null,null,null,null,null,null,null,null)
D.b8J=new A.aO(1,B.Q,D.eog,null)
D.bpX=new A.ag(985182,"MaterialIcons",!1)
D.bpc=new A.ag(62441,"MaterialIcons",!1)
D.bqR=new A.a4(D.bpc,18,null,null,null,null)
D.br1=new A.a4(N.DE,14,B.o,null,null,null)
D.br8=new A.a4(AU.nj,26,B.a2,null,null,null)
D.brK=new A.a4(B.aO,18,null,null,null,null)
D.a3k=new A.a4(AV.oN,null,null,null,null,null)
D.bst=new A.a4(N.DE,14,B.a2,null,null,null)
D.bsK=new A.a4(B.cL,18,B.a2,null,null,null)
D.bnd=new A.ag(57648,"MaterialIcons",!1)
D.buu=new A.a4(D.bnd,28,null,null,null,null)
D.bux=new A.a4(Av.NM,16,null,null,null,null)
D.buD=new A.a4(AM.a2r,18,null,null,null,null)
D.buO=new A.a4(B.fl,null,B.o,null,null,null)
D.a2y=new A.ag(61562,"MaterialIcons",!1)
D.bv6=new A.a4(D.a2y,null,B.o,null,null,null)
D.bp2=new A.ag(62126,"MaterialIcons",!1)
D.bw2=new A.a4(D.bp2,null,null,null,null,null)
D.bw9=new A.a4(A6.hf,18,B.a2,null,null,null)
D.bwQ=new A.a4(B.aO,null,B.o,null,null,null)
D.bwT=new A.a4(D.a2y,18,null,null,null,null)
D.bxd=new A.a4(B.cL,12,B.a2,null,null,null)
D.Ij=new A.o(!0,B.a2,null,null,null,null,null,B.S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bzw=new A.fM(null,null,null,"Tema",D.Ij,null,null,null,null,null,null,"Ex.: boa-f\xe9 objetiva",null,D.Ij,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,B.M,null,null,null,null,null,null,null,Ad.vE,!0,null,null,null,null,null)
D.dEZ=new A.dS(["STF",0,0,4.6,B.co])
D.dFq=new A.dS(["Jurisprud\xeancia",45,0.7,5.2,B.fT])
D.dFz=new A.dS(["STJ",90,1.4,4.8,B.bV])
D.dFh=new A.dS(["Leis",135,2.1,4.4,U.bE])
D.dFo=new A.dS(["S\xfamulas",180,2.8,5,A1.hU])
D.dFj=new A.dS(["Constitui\xe7\xe3o",225,3.5,5.4,B.db])
D.dFD=new A.dS(["Doutrina",270,4.2,4.7,Ac.j_])
D.dFi=new A.dS(["Precedentes",315,4.9,5.1,B.da])
D.c0z=w([D.dEZ,D.dFq,D.dFz,D.dFh,D.dFo,D.dFj,D.dFD,D.dFi],A.J("q<+(c,T,T,T,E)>"))
D.c38=w([5,10,20],A.J("q<p>"))
D.c3e=w(["f\xe1cil","m\xe9dia","dif\xedcil"],x.s)
D.dFn=new A.dS([B.df,22,0.35,4.1,E.im])
D.dFp=new A.dS([B.ex,67,1.05,4.7,E.ip])
D.dF3=new A.dS([B.fk,112,1.75,5,B.co])
D.dFy=new A.dS([B.bY,157,2.45,4.4,B.bq])
D.dFm=new A.dS([B.aO,202,3.15,4.9,U.bE])
D.dF6=new A.dS([B.ej,247,3.85,4.6,A1.hU])
D.dFA=new A.dS([B.no,292,4.55,5.2,B.fT])
D.dFc=new A.dS([B.fl,337,5.25,4.8,B.da])
D.ce6=w([D.dFn,D.dFp,D.dF3,D.dFy,D.dFm,D.dF6,D.dFA,D.dFc],A.J("q<+(ag,T,T,T,E)>"))
D.coc=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.coN=w([0,0.34,0.6,0.82],x.n)
D.cuG=w([],A.J("q<pe>"))
D.Fj=w([],x.Y)
D.acc=w([],x.r)
D.PW=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.PX=w(["tema_central","assunto","disciplina","enunciado"],x.s)
D.dx_=new A.X("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.dwD=new A.X("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dyv=new A.X("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.cIc=w([D.dx_,D.dwD,D.dyv],A.J("q<+(c,c)>"))
D.Q2=w(["tema","subtema","area","pergunta"],x.s)
D.cRk=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.Uq=new A.o(!0,B.a2,null,null,null,null,null,B.S,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epr=new A.F("Esta resposta n\xe3o trouxe fonte externa consultada. Abaixo est\xe1 s\xf3 a base legal citada no texto.",null,D.Uq,null,null,null,null,null,null,null,null)
D.deS=new A.B(B.cf,D.epr,null)
D.d5D=new Am.DF(B.ct,"Ouvindo no Chat Jur\xeddico",null)
D.dfr=new A.B(AT.kd,D.d5D,null)
D.ebw=new A.F("Sem conversas ainda.",null,B.bN,null,null,null,null,null,null,null,null)
D.dfW=new A.B(Ax.Ml,D.ebw,null)
D.aXS=new A.E(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.p)
D.aVb=new A.E(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.p)
D.c6i=w([B.B,D.aXS,D.aVb],x.W)
D.cmR=w([0,0.72,1],x.n)
D.dti=new A.kw(B.v,0.5,B.R,null,0,D.c6i,D.cmR,null)
D.dAS=new A.aH(0.82,0.35,0.1)
D.dCo=new A.aH(0.55,0.25,0.2)
D.dD0=new A.aH(1,0.45,0)
D.dE2=new A.d0([-2.55,1.45,0.52,2.2])
D.dE5=new A.d0([0.55,1.45,0.52,2.2])
D.dE7=new A.d0(["pdf",B.bY,"PDF","Anexar documento"])
D.bo5=new A.ag(61214,"MaterialIcons",!1)
D.dEm=new A.d0(["camera",D.bo5,"C\xe2mera","Tirar foto"])
D.dEE=new A.d0([-0.75,0.72,0.2,1.4])
D.dEM=new A.d0([2.35,0.72,0.2,1.4])
D.dHL=new A.ft("/chat-juridico",null)
D.by2=new A.a4(AC.NF,14,B.o,null,null,null)
D.e2c=new A.o(!0,B.o,null,null,null,null,12,B.S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edk=new A.F("An\xe1lise em tempo real",null,D.e2c,null,null,null,B.w,null,1,null,null)
D.bai=new A.bP(1,B.ao,D.edk,null)
D.cdn=w([D.by2,B.P,D.bai],x.p)
D.dIP=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,D.cdn,null)
D.d7O={o:0,a:1,os:2,as:3,de:4,da:5,do:6,das:7,dos:8,e:9,em:10,no:11,na:12,nos:13,nas:14,que:15,qual:16,quais:17,como:18,por:19,para:20,com:21,sem:22,sobre:23,explique:24,explica:25,diferenca:26,entre:27,funciona:28,sao:29,"\xe9":30,um:31,uma:32,ao:33,aos:34,se:35,me:36}
D.dLW=new A.c6(D.d7O,37,A.J("c6<c>"))
D.atz=new A.ao(0,46)
D.dO6=new A.ao(72,72)
D.dP5=new A.ab(20,20,Ar.Kb,null)
D.egC=new A.F("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dPW=new A.ef(D.egC,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.eeH=new A.F("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dQC=new A.ef(D.eeH,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.dRu=new G.Qx(B.z,B.z,B.z,B.z,B.bp,B.z,B.cH)
D.e0p=new A.o(!0,B.f,null,null,null,null,16,B.S,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e18=new A.o(!0,B.o,null,null,null,null,null,B.S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awm=new A.o(!0,B.f,null,null,null,null,null,B.S,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3x=new A.o(!0,B.f,null,null,null,null,12,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3z=new A.o(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5N=new A.o(!0,B.a2,null,null,null,null,null,B.S,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7C=new A.o(!0,null,null,null,null,null,16,B.S,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e84=new A.o(!0,B.f,null,null,null,null,null,B.S,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8x=new A.o(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed2=new A.F("Virar card",null,null,null,null,null,null,null,null,null,null)
D.eh1=new A.F("Praticar",null,null,null,null,null,null,null,null,null,null)
D.ejZ=new A.F("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.elq=new A.F("Nenhuma base legal foi citada nesta resposta.",null,H.lE,null,null,null,null,null,null,null,null)
D.elV=new A.F("Personalizar...",null,AX.t2,null,null,null,null,null,null,null,null)
D.e4p=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,23,B.E,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoC=new A.F("Como posso ajudar hoje?",null,D.e4p,B.I,null,null,null,null,null,null,null)
D.f5L=new A.z("chat-juridico-voltar",x.O)
D.f6f=new A.z("chat-juridico-horizonte-eventos",x.O)
D.faa=new A.z("chat-juridico-buraco-negro",x.O)
D.fag=new A.z("chat-praticar-tema",x.O)
D.azt=new A.z("chat-juridico-microfone",x.O)
D.faA=new A.z("chat-juridico-campo",x.O)
D.fbn=new A.z("chat-anexo-disparar",x.O)
D.fbT=new A.z("chat-menu-conversas",x.O)
D.fcU=new A.z("chat-juridico-tela-dedicada",x.O)
D.fdo=new A.z("chat-nova-conversa",x.O)
D.fe1=new A.z("chat-analise-tempo-real-selo",x.O)
D.fe9=new A.z("chat-praticar-salvar",x.O)
D.few=new A.z("chat-juridico-enviar",x.O)
D.feV=new A.z("chat-praticar-gerar",x.O)
D.ff5=new A.z("chat-praticar",x.O)
D.fih=new C.afd(null)
D.flQ=new C.ahS(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eY_","egh",()=>A.V("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["GwfV4JBYYGY8sjUZgd8un/Zuwnw="]=a.current})($__dart_deferred_initializers__);