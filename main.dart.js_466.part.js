((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,T,L,Aa,Ab,Ac,Ad,Ae,U,H,Af,Ag,Ah,M,Ai,Aj,Ak,Al,V,Am,An,W,Ao,X,Y,G,Z,Ap,C={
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
aqw(d,e){return C.eLM(d,e)},
eLM(c3,c4){var w=0,v=A.l(x.m),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$aqw=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:c2=$.b_().b
c2===$&&A.f()
q=c2.gaM().e.a
if(q==null)throw A.y(D.aQv)
c2=c3.length
a6=c2>12?B.c.ff(c3,c2-12):c3
c2=x.N
a7=x.z
a8=x.t
a9=A.a([A.a5(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\nAn\xe1lise em tempo real sempre ligada: use informa\xe7\xf5es jur\xeddicas atualizadas e jurisprud\xeancia recente quando forem pertinentes, sem inventar julgado, s\xfamula ou fonte.\nREGRAS DE ESTILO E FORMATO:\n- Nunca use negrito, nem com ** nem com __. Corpo e t\xedtulos em peso normal.\n- Organize em blocos curtos com estes t\xedtulos, nesta ordem, omitindo bloco que n\xe3o se aplicar: ## Resposta direta, ## Fundamento legal, ## Tabela, ## Exemplo pr\xe1tico, ## Pegadinha, ## Resumo para guardar, ## Base legal e fontes.\n- Resposta direta com no m\xe1ximo 3 frases. Fundamento legal cita artigo e lei com exatid\xe3o. Tabela s\xf3 quando comparar ou listar requisitos, em Markdown GFM, cada linha em sua pr\xf3pria linha, c\xe9lulas curtas. Exemplo pr\xe1tico concreto e curto. Pegadinha s\xf3 confus\xe3o real comum. Resumo para guardar em 1 frase.\n- Em Base legal e fontes liste s\xf3 artigos, leis e refer\xeancias oficiais realmente usados, com link oficial quando souber o endere\xe7o exato. N\xe3o invente fonte consultada."],c2,a7)],a8)
for(b0=a6.length,b1=0;b1<a6.length;a6.length===b0||(0,A.I)(a6),++b1){b2=a6[b1]
b3=b2.r
b4=b2.b
if(b3!=null){b5=b2.c
b6=b3.c
a9.push(A.a5(["role",b4,"content",A.a([A.a5(["type","text","text",b5.length===0?"[Arquivo Anexado: "+b6+"]":b5+"\n\n[Arquivo Anexado: "+b6+"]"],c2,c2),C.eda(b3)],a8)],c2,a7))}else a9.push(A.a5(["role",b4,"content",b2.c],c2,a7))}p=a9
b7=A.aqT()
o=b7==null?new A.zS(A.a([],x.X)):b7
t=3
b8=A.aBr("POST",A.d5("https://api-estudos.direitoprime.com.br/functions/v1/assistente-juridica",0,null))
b8.r.v(0,A.a5(["Content-Type","application/json","apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3NTUxMjk0LCJleHAiOjIxMTI5MTEyOTR9.b0n8MAeImj4L33wzi7E4eNGkjAhlVZg0PnIcRTIKcaI","Authorization","Bearer "+q.c],c2,c2))
n=A.c9(A0.dGz(p,"chat"),c2,a7)
J.bo(n,"stream",!0)
b8.svV(0,B.S.bi(n,null))
m=b8
w=6
return A.b(J.dYD(o,m).aF(0,Ab.CY),$async$aqw)
case 6:l=c7
if(l.b===403)throw A.y(D.aQy)
if(l.b===429)throw A.y(D.aQx)
if(l.b>=400)throw A.y(D.aQw)
k=""
j=""
n=l.w
n=new A.v3(A.cx(B.o4.pj(n),"stream",x.K))
t=7
c2=x.f,a7=x.j
case 10:w=12
return A.b(n.t(),$async$aqw)
case 12:if(!c7){w=11
break}i=n.gC(0)
j=J.b_Y(j,i)
a8=j
a9=J.P(a8)
b0=a9.gD(a8)
if(0>b0)A.aF(A.fy(0,0,a9.gD(a8),null,null))
if(!A.ds(a8,"data:",0)){w=10
break}h=J.MJ(j,"\n")
j=J.dYC(h)
for(a8=h,a9=a8.length,b1=0;b1<a8.length;a8.length===a9||(0,A.I)(a8),++b1){g=a8[b1]
f=J.xa(g)
if(!J.zE(f,"data:"))continue
e=B.b.q(J.a3X(f,5))
if(J.A(e,"[DONE]")||J.aq(e)===0)continue
try{d=B.S.bx(0,e,null)
if(c2.b(d)){a0=J.w(d,"choices")
if(a7.b(a0)&&J.cf(a0)&&c2.b(J.eK(a0))){b9=J.w(c2.a(J.eK(a0)),"delta")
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
return A.b(n.T(0),$async$aqw)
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
k=c1}if(J.xa(k).length!==0)c4.$1(J.xa(k))}if(J.xa(k).length===0)throw A.y(D.aQu)
n=J.xa(k)
u=new C.aBv(n,D.FB)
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
return A.k($async$aqw,v)},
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
ePX(d,e){var w,v=A.T("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).br(d),u=A.T("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).br(d),t=v==null?null:v.b[1],s=B.b.q(t==null?B.c.gN(d.split("\n")):t)
if(u==null)w=D.Q5
else{t=new A.aa(A.a(u.b[1].split("|"),x.s),new C.dLN(),x.e).bE(0,new C.dLO())
t=A.kC(t,4,t.$ti.i("J.E"))
w=A.G(t,A.N(t).i("J.E"))}if(s.length===0)t=B.b.O(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else t=s
return new C.J6(!1,t,w.length===0?D.Q5:w)},
erk(d){var w,v,u,t,s,r,q,p,o=null
if(!x.f.b(d))return o
w=J.P(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return o
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.aj(s);v.t();){r=C.epM(v.gC(v))
if(r!=null)t.push(r)}v=w.h(d,"id")
v=A.n(v==null?"":v)
q=J.A(w.h(d,"role"),"user")?"user":"assistant"
p=A.c7(w.h(d,"createdAt"))
p=p==null?o:B.l.a8(p)
if(p==null)p=0
w=w.h(d,"attachmentName")
return new C.uo(v,q,u,p,t,o,o,w==null?o:J.a3(w))},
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
dDy(d){return C.eIN(d)},
eIN(a2){var w=0,v=A.l(x.d),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dDy=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dDz(a2)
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
return A.b(a0.kc("assistente-juridica",A0.dGz(A.a([A.a5(["role","user","content",A.a([A.a5(["type","text","text",p],h,h),C.eda(a2)],f)],h,x.z)],f),"chat_anexo"),g).aF(0,B.nm),$async$dDy)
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
break}a0=C.ePX(k,a2)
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
return A.k($async$dDy,v)},
ME(){var w=0,v=A.l(x.G),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ME=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.b_().b
h===$&&A.f()
r=h
h=r.gaM().e.a
q=h==null?null:h.r
if(q==null){u=D.aAt
w=1
break}if(A.ve(q.z)){u=D.JG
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
j=At.dWQ(j==null?null:J.w(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.w(i,"plano")
i=i==null?null:J.a3(i)}if(A.ve(k)||j||As.ede(i)){u=D.JG
w=1
break}o=new A.aL(Date.now(),0,!1).cS().c4()
k=h.a=!1
n=new C.dNH(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",A1.P8),$async$ME)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",A1.Pw),$async$ME)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cQL),$async$ME)
case 19:case 17:case 14:m=a0
if(m){u=D.JG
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
u=D.aAu
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ME,v)},
eue(d,e,f){var w=null,v=e?B.Z:B.a_0,u=e?B.Z:D.b1T,t=A.a([],x.a),s=$.b9,r=x.i,q=x.h,p=A.ni(B.hj),o=A.a([],x.J),n=$.aD(),m=$.b9
return new C.aBE(new C.bAO(d),new C.bAP(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.au(x.g),new A.c8(w,x.C),new A.c8(w,x.B),new A.qJ(),w,0,new A.bC(new A.aT(s,r),q),p,o,w,f,new A.eg(w,n),new A.bC(new A.aT(m,r),q),new A.bC(new A.aT(m,r),q))},
eIu(d,e,f){return A.ad(d,!0).ai(C.eue(new C.dCW(f,e),A.ab(d,B.aw,x.w).w.ax,D.dHu))},
e4e(d,e,f){return new C.BC(f,e,d,null)},
xE:function xE(d,e){this.a=d
this.b=e},
MR:function MR(d,e,f){this.a=d
this.b=e
this.c=f},
J6:function J6(d,e,f){this.a=d
this.b=e
this.c=f},
dLN:function dLN(){},
dLO:function dLO(){},
uo:function uo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bom:function bom(){},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b81:function b81(){},
aBv:function aBv(d,e){this.a=d
this.b=e},
MN:function MN(d,e){this.a=d
this.b=e},
Db:function Db(d){this.a=d},
dDz:function dDz(d){this.a=d},
dNH:function dNH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a93:function a93(d,e){this.c=d
this.a=e},
aN7:function aN7(d){this.d=d
this.c=this.a=null},
cj6:function cj6(d,e){this.a=d
this.b=e},
cj7:function cj7(d,e){this.a=d
this.b=e},
cj5:function cj5(){},
cj8:function cj8(){},
cj9:function cj9(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBE:function aBE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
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
bAO:function bAO(d){this.a=d},
bAP:function bAP(d){this.a=d},
dCW:function dCW(d,e){this.a=d
this.b=e},
BC:function BC(d,e,f,g){var _=this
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
cTK:function cTK(d,e){this.a=d
this.b=e},
cTI:function cTI(){},
cTJ:function cTJ(d,e){this.a=d
this.b=e},
cUh:function cUh(d){this.a=d},
cUi:function cUi(){},
cTM:function cTM(d){this.a=d},
cUc:function cUc(d){this.a=d},
cTf:function cTf(d,e){this.a=d
this.b=e},
cTS:function cTS(d,e){this.a=d
this.b=e},
cTR:function cTR(d){this.a=d},
cTT:function cTT(){},
cTX:function cTX(d,e,f){this.a=d
this.b=e
this.c=f},
cTY:function cTY(){},
cU1:function cU1(d,e){this.a=d
this.b=e},
cU3:function cU3(d,e,f){this.a=d
this.b=e
this.c=f},
cU2:function cU2(d){this.a=d},
cTZ:function cTZ(d,e,f){this.a=d
this.b=e
this.c=f},
cTW:function cTW(d){this.a=d},
cU_:function cU_(d,e,f){this.a=d
this.b=e
this.c=f},
cU0:function cU0(d){this.a=d},
cTp:function cTp(d){this.a=d},
cTo:function cTo(d,e,f){this.a=d
this.b=e
this.c=f},
cTN:function cTN(d,e){this.a=d
this.b=e},
cTO:function cTO(d,e){this.a=d
this.b=e},
cTV:function cTV(d){this.a=d},
cU5:function cU5(d){this.a=d},
cU6:function cU6(d,e,f){this.a=d
this.b=e
this.c=f},
cU9:function cU9(d){this.a=d},
cU8:function cU8(d){this.a=d},
cU7:function cU7(d){this.a=d},
cU4:function cU4(d){this.a=d},
cUa:function cUa(d){this.a=d},
cUb:function cUb(d){this.a=d},
cUf:function cUf(d,e){this.a=d
this.b=e},
cUg:function cUg(d,e){this.a=d
this.b=e},
cUe:function cUe(d,e){this.a=d
this.b=e},
cUd:function cUd(d,e,f){this.a=d
this.b=e
this.c=f},
cTl:function cTl(){},
cTk:function cTk(d){this.a=d},
cTj:function cTj(d){this.a=d},
cTL:function cTL(){},
cUj:function cUj(d){this.a=d},
cTv:function cTv(d,e){this.a=d
this.b=e},
cTQ:function cTQ(d,e){this.a=d
this.b=e},
cTP:function cTP(d,e){this.a=d
this.b=e},
cTr:function cTr(d,e){this.a=d
this.b=e},
cTs:function cTs(d,e){this.a=d
this.b=e},
cTt:function cTt(d){this.a=d},
cTq:function cTq(d){this.a=d},
cTu:function cTu(d,e){this.a=d
this.b=e},
cTU:function cTU(){},
cTm:function cTm(d){this.a=d},
cTn:function cTn(d,e,f){this.a=d
this.b=e
this.c=f},
cTi:function cTi(d,e){this.a=d
this.b=e},
cTg:function cTg(d){this.a=d},
cTh:function cTh(d){this.a=d},
cTB:function cTB(d){this.a=d},
cTA:function cTA(d){this.a=d},
cTC:function cTC(d,e){this.a=d
this.b=e},
cTz:function cTz(d,e){this.a=d
this.b=e},
cTD:function cTD(d){this.a=d},
cTy:function cTy(d){this.a=d},
cTE:function cTE(d){this.a=d},
cTx:function cTx(d){this.a=d},
cTF:function cTF(d){this.a=d},
cTw:function cTw(){},
cTG:function cTG(d){this.a=d},
cTH:function cTH(d){this.a=d},
Tt:function Tt(d,e){this.c=d
this.a=e},
am2:function am2(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
cRX:function cRX(){},
cRY:function cRY(d){this.a=d},
cRZ:function cRZ(d,e){this.a=d
this.b=e},
cS_:function cS_(d){this.a=d},
cS0:function cS0(d){this.a=d},
cS1:function cS1(d){this.a=d},
cS2:function cS2(d){this.a=d},
cS3:function cS3(d){this.a=d},
afb:function afb(d){this.a=d},
afc:function afc(d,e){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=!1
_.ck$=d
_.au$=e
_.c=_.a=null},
bX_:function bX_(d,e){this.a=d
this.b=e},
bWY:function bWY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bWZ:function bWZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ahQ:function ahQ(d){this.a=d},
aM1:function aM1(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.ck$=d
_.au$=e
_.c=_.a=null},
cg8:function cg8(d){this.a=d},
cg7:function cg7(d){this.a=d},
cg4:function cg4(d){this.a=d},
cg5:function cg5(d){this.a=d},
cg6:function cg6(d,e){this.a=d
this.b=e},
aG_:function aG_(d){this.a=d},
bUG:function bUG(){},
aJl:function aJl(d,e,f){this.b=d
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
return new C.pw(v,t,u,s,r,p,o,A.n(w==null?"":w))},
aYK(d){var w,v=A.T("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a6(d.toLowerCase(),v,"a")
w=A.T("[\xe9\xea]",!0,!1,!1,!1)
v=A.a6(v,w,"e")
v=A.a6(v,"\xed","i")
w=A.T("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a6(v,w,"o")
v=A.a6(v,"\xfa","u")
return A.a6(v,"\xe7","c")},
eT_(d){var w,v,u,t,s=A.a([],x.s)
for(w=B.b.dl(C.aYK(d),A.T("[^a-z0-9]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(t.length<3||D.dLH.k(0,t))continue
if(!B.c.k(s,t))s.push(t)}return A.c3(s,0,A.cx(5,"count",x.S),x.N).bo(0)},
dBr(d,e,f){var w,v,u,t,s=C.aYK(new A.aa(f,new C.dBs(d),A.a0(f).i("aa<1,c>")).a3(0," "))
for(w=e.length,v=0,u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=e[u]
if(A.ds(s,t,0))++v}return v},
aZW(d,e,f,g,h){return C.eMV(d,e,f,g,h)},
eMV(c1,c2,c3,c4,c5){var w=0,v=A.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$aZW=A.h(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:b8=C.eT_(c5)
if(b8.length===0){u=D.abV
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
break}o=D.Q6[a2]
t=12
a3=r.a0("questoes").aD(0,"id,disciplina,assunto,tema_central,nivel,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,correct_comment,base_legal")
a4=A.a6(p,"\\","\\\\")
a4=A.a6(a4,"%","\\%")
a4=a3.eF(a3.eG(o,"ilike."+("%"+A.a6(a4,"_","\\_")+"%")))
w=15
return A.b(new A.kv(a4.a,a4.b,A.fV("supabase.postgrest"),a3.$ti).bB(60).aF(0,B.f_),$async$aZW)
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
for(a8=J.P(a4),a1=0;a1<5;++a1){a9="alt_"+AR.P3[a1]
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
f.push(new C.pw(a9,"questao",b0,a7,b2,"",b3,A.n(a4==null?c5:a4)))}case 4:w=c2?16:17
break
case 16:g=x.N
l=A.H(g,x.P)
d=b8.length,a0=x.z,a1=0
case 18:if(!(a1<b8.length)){w=20
break}k=b8[a1]
a2=0
case 21:if(!(a2<4)){w=23
break}j=D.Qe[a2]
t=25
a3=r.a0("flashcards_cards").aD(0,"id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica")
a4=A.a6(k,"\\","\\\\")
a4=A.a6(a4,"%","\\%")
a4=a3.eF(a3.eG(j,"ilike."+("%"+A.a6(a4,"_","\\_")+"%")))
w=28
return A.b(new A.kv(a4.a,a4.b,A.fV("supabase.postgrest"),a3.$ti).bB(60).aF(0,B.f_),$async$aZW)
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
f.push(new C.pw(a7,"flashcard",b6,B.t,-1,b7,a8,A.n(a3==null?c5:a3)))}case 17:u=A.c3(f,0,A.cx(c3,"count",x.S),x.c).bo(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZW,v)},
pw:function pw(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dBs:function dBs(d){this.a=d},
dI8:function dI8(d,e){this.a=d
this.b=e},
dIb:function dIb(d){this.a=d},
dI9:function dI9(){},
dIa:function dIa(d){this.a=d},
a5c:function a5c(d,e){this.c=d
this.a=e},
aGR:function aGR(d,e){var _=this
_.d=$
_.ck$=d
_.au$=e
_.c=_.a=null},
bWm:function bWm(d){this.a=d},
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
cd3:function cd3(d){this.a=d},
cd4:function cd4(d){this.a=d},
cd5:function cd5(){},
cd6:function cd6(d,e){this.a=d
this.b=e},
cd7:function cd7(d){this.a=d},
cd8:function cd8(d){this.a=d},
cdd:function cdd(d){this.a=d},
cde:function cde(){},
cdf:function cdf(){},
cdg:function cdg(){},
cdh:function cdh(){},
cdi:function cdi(d){this.a=d},
cdj:function cdj(d){this.a=d},
cd2:function cd2(d){this.a=d},
cdp:function cdp(d){this.a=d},
cdq:function cdq(d){this.a=d},
cdo:function cdo(d){this.a=d},
cdr:function cdr(d){this.a=d},
cdn:function cdn(d){this.a=d},
cds:function cds(d){this.a=d},
cdm:function cdm(d){this.a=d},
cdt:function cdt(d,e){this.a=d
this.b=e},
cdl:function cdl(d,e){this.a=d
this.b=e},
cdu:function cdu(d,e){this.a=d
this.b=e},
cdk:function cdk(d,e){this.a=d
this.b=e},
cdb:function cdb(d,e,f){this.a=d
this.b=e
this.c=f},
cda:function cda(d,e,f){this.a=d
this.b=e
this.c=f},
cdc:function cdc(d,e){this.a=d
this.b=e},
cd9:function cd9(d,e){this.a=d
this.b=e},
aoc:function aoc(){},
avI:function avI(d){this.a=d},
ac5(d,e){var w=null
return new L.Z1(w,d,e,w,w,w)}},D,Aq,A_,Ar,N,O,A0,As,A1,At,Au,P,A2,Av,Aw,Ax,Ay,Az,AA,F,AB,AC,AD,AE,AF,AG,AH,AI,A3,Q,E,A4,AJ,A5,AK,A6,AL,AM,AN,AO,AP,AQ,A7,A8,AR,AS,I,A9,AT,AU,AV,AW,AX,AY,AZ,B_,B0,B1,K,R,S,B2
J=c[1]
A=c[0]
B=c[2]
T=c[241]
L=c[231]
Aa=c[567]
Ab=c[573]
Ac=c[531]
Ad=c[387]
Ae=c[539]
U=c[364]
H=c[359]
Af=c[541]
Ag=c[555]
Ah=c[279]
M=c[245]
Ai=c[568]
Aj=c[547]
Ak=c[489]
Al=c[470]
V=c[278]
Am=c[551]
An=c[558]
W=c[452]
Ao=c[242]
X=c[276]
Y=c[228]
G=c[185]
Z=c[438]
Ap=c[533]
C=a.updateHolder(c[28],C)
D=c[530]
Aq=c[560]
A_=c[169]
Ar=c[202]
N=c[88]
O=c[536]
A0=c[140]
As=c[199]
A1=c[574]
At=c[204]
Au=c[367]
P=c[556]
A2=c[156]
Av=c[267]
Aw=c[571]
Ax=c[538]
Ay=c[535]
Az=c[562]
AA=c[534]
F=c[506]
AB=c[565]
AC=c[537]
AD=c[569]
AE=c[220]
AF=c[469]
AG=c[514]
AH=c[540]
AI=c[570]
A3=c[546]
Q=c[193]
E=c[525]
A4=c[277]
AJ=c[542]
A5=c[445]
AK=c[304]
A6=c[319]
AL=c[306]
AM=c[532]
AN=c[561]
AO=c[512]
AP=c[543]
AQ=c[559]
A7=c[544]
A8=c[545]
AR=c[575]
AS=c[566]
I=c[553]
A9=c[549]
AT=c[552]
AU=c[430]
AV=c[554]
AW=c[519]
AX=c[557]
AY=c[550]
AZ=c[508]
B_=c[563]
B0=c[564]
B1=c[403]
K=c[213]
R=c[265]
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
w=A.G(new A.aa(w,new C.bom(),v),v.i("at.E"))
s.m(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.m(0,"attachmentName",v?t.r.c:w)
return s}}
C.rA.prototype={
aE(){var w=this,v=w.d,u=B.b.Z(new A.aL(A.iu(v,0),0,!1).c4(),0,10),t=w.c,s=A.a0(t).i("aa<1,V<c,@>>")
t=A.G(new A.aa(t,new C.b81(),s),s.i("at.E"))
return A.a5(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)},
gaq(){return this.b}}
C.aBv.prototype={}
C.MN.prototype={}
C.Db.prototype={
n(d){return this.a},
$ibv:1}
C.a93.prototype={
K(){return new C.aN7(A.a([],x.k))}}
C.aN7.prototype={
p(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.db
if(s!=null){s.T(0)
t.db=null}t.nO()}this.a5()},
Op(d){return this.b89(d)},
b89(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p
var $async$Op=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jA(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iX(q,B.eb,null),$async$Op)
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
return A.k($async$Op,v)},
HQ(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=this.d,v=e.r,u=d;u.length!==0;){t=$.ehu().br(u)
if(t==null){m.push(new A.bm(u,n,n,B.a3,n,n,n,n,n,n,e))
break}s=t.b
r=s.index
if(r>0){q=B.b.Z(u,0,r)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,e))}if(s[1]!=null){q=s[2]
q.toString
p=A.Bx(A.p8(),n,-1,-1,n)
p.ae=new C.cj6(this,q)
w.push(p)
q=s[1]
o=q
o.toString
q=B.b.q(o).length===0?"Abrir link":q
o=e.Tu(W.qu,B.kW)
m.push(new A.bm(q,n,p,B.iU,n,n,n,n,n,n,o))}else{q=s[3]
if(q!=null||s[4]!=null){q=q
if(q==null)q=s[4]
o=e.a5X(B.q)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[5]
if(q!=null){o=e.aPl(B.t2)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[6]
if(q!=null||s[7]!=null){q=q
if(q==null)q=s[7]
o=e.JY(B.bx)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[8]
if(q!=null){o=e.bZc(F.ev,B.bs,"monospace",(v==null?16:v)-2,B.q)
m.push(new A.bm(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[9]
if(q!=null){q=q
q.toString
p=A.Bx(A.p8(),n,-1,-1,n)
p.ae=new C.cj7(this,q)
w.push(p)
o=e.Tu(W.qu,B.kW)
m.push(new A.bm(q,n,p,B.iU,n,n,n,n,n,n,o))}}}}}}u=B.b.aA(u,r+s[0].length)}return m},
axK(d){var w=B.b.q(d),v=x.e
w=A.G(new A.aa(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cj5(),v),v.i("at.E"))
return w},
A(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="|"
b1.a.toString
w=D.e5W.cj(B.f)
v=w.r
if(v==null)v=16
u=A.cw(b4,B.bt)
u=u==null?b2:u.gbY()
t=(u==null?B.aR:u).aU(0,1)
s=B.l.U(24*t,24,40)
u=b1.a.c
r=A.h2(A.a6(u,"\r\n","\n"),A.T("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.cj8(),b2).split("\n")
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
f=A.T("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
g=B.b.q(g)
g=f.b.test(g)}else g=f}else g=f
if(g){e=b1.axK(i)
k+=2
d=A.a([],l)
for(;;){g=!1
if(k<j){f=r[k]
a0=B.b.q(f)
if(B.b.O(a0,b3))if(B.b.cK(a0,b3)){g=f.length
if(1>g)A.aF(A.fy(1,0,g,b2,b2))
g=A.ds(f,b3,1)}}if(!g)break
d.push(b1.axK(r[k]));++k}a1=new A.as(B.a0,1,B.D,-1)
j=new A.ap(12,12)
g=new A.ap(12,12)
q.push(A.r(b2,new A.tU(new A.aB(g,g,g,g),B.a1,new A.px(new C.cj9(b1,e,t,w,v,d),b2),b2),B.h,b2,b2,new A.u(b2,b2,new A.br(a1,a1,a1,a1),new A.aB(j,j,j,j),b2,b2,B.k),b2,b2,b2,A6.jL,b2,b2,b2,b2))
continue}if(B.b.O(h,"```")){a2=A.a([],m);++k
for(;;){if(!(k<j&&!B.b.O(B.b.q(r[k]),"```")))break
a2.push(r[k]);++k}++k
a1=new A.as(B.a0,1,B.D,-1)
j=new A.ap(12,12)
q.push(A.r(b2,L.jo(B.c.a3(a2,"\n"),b2,b2,w.bZ6(B.bs,"monospace",n,B.q),b2),B.h,b2,b2,new A.u(F.ev,b2,new A.br(a1,a1,a1,a1),new A.aB(j,j,j,j),b2,b2,B.k),b2,b2,b2,A6.jL,B.bc,b2,b2,1/0))
continue}a3=A.T("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).br(h)
if(a3!=null){j=a3.b
a4=j[1].length
j=j[2]
j.toString
g=A.T("^[0-9]+[.)]\\s*",!0,!1,!1,!1)
a5=A.a6(j,g,"")
a6=a5.toLowerCase()
A:{j=!1
j=A.ds(a6,"resposta direta",0)
if(j){j=AL.uT
break A}j=!1
if(!A.ds(a6,"fundamento",0))j=A.ds(a6,"base legal",0)
else j=!0
if(j){j=B.aK
break A}j=!1
j=A.ds(a6,"tabela",0)
if(j){j=B.Oh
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
g=w.amD(a4===1?o:p,B.q)
f=b1.HQ(a5,g)
q.push(new A.B(AM.y0,new A.aU(B.E,B.d,B.e,B.j,b2,B.i,b2,0,A.a([j,B.O,new A.aO(1,B.P,C.ac5(new A.bm(b2,f,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),b2)],u),b2),b2));++k
continue}a7=A.T("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).br(h)
a8=A.T("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).br(h)
j=a7==null
if(!j||a8!=null){a9=!j?"\u2022":A.n(a8.b[1])+"."
b0=j?b2:a7.b[1]
if(b0==null){j=a8.b[2]
j.toString
b0=j}j=A.d(a9,b2,b2,b2,b2,b2,w.aPF(B.o,v,B.q),b2,b2,b2)
g=b1.HQ(b0,w)
q.push(new A.B(D.b66,new A.aU(B.E,B.d,B.e,B.n,b2,B.i,b2,0,A.a([new A.ac(s,b2,j,b2),new A.aO(1,B.P,C.ac5(new A.bm(b2,g,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2)],u),b2),b2));++k
continue}if(B.b.O(h,"> ")){j=B.b.aA(h,2)
g=w.JY(B.bx)
j=b1.HQ(j,g)
q.push(A.r(b2,C.ac5(new A.bm(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),B.h,b2,b2,D.aJV,b2,b2,b2,Ap.kr,B.oR,b2,b2,b2));++k
continue}if(h==="---"||h==="***"){q.push(D.b13);++k
continue}j=b1.HQ(h,w)
q.push(new A.B(AO.Mg,C.ac5(new A.bm(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2));++k}return new Y.jv(A.x(q,B.n,b2,B.d,B.e,0,B.i),b2)}}
C.aBE.prototype={}
C.BC.prototype={
K(){var w=$.aD(),v=A.i9(0,!0,null,null),u=Date.now()
return new C.am4(new A.ci(B.aS,w),v,""+1000*u+"-"+B.eV.ke(1073741824),A.a([],x.T),A.a([],x.A))}}
C.am4.prototype={
gaeZ(){var w,v,u=this.ay
if(u===$){this.a.toString
w=$.b_M()
v=new A_.W0(w)
u=this.ay=v}return u},
a2(){var w,v=this
v.a7()
w=A.G(D.cnu,x.N)
B.c.b0k(w)
w=A.c3(w,0,A.cx(4,"count",x.S),A.a0(w).c).bo(0)
v.x!==$&&A.c_()
v.x=w
v.d.sd0(0,v.a.c)
v.ZL()
v.a_d()},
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
a_d(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$a_d=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.ME(),$async$a_d)
case 6:r=e
if(s.c!=null)s.l(new C.cTK(s,r))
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
ZL(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$ZL=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$ZL)
case 7:q=e
p=A.bh(J.w(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.S.bx(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.aj(o);k.t();){m=k.gC(k)
l=C.en7(m)
if(l!=null)J.be(n,l)}J.tJ(n,new C.cTI())
if(r.c!=null)r.l(new C.cTJ(r,n))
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
return A.k($async$ZL,v)},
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
B.c.v(l,new A.R(o,new C.cUh(r),A.a0(o).i("R<1>")))
r.w=A.c3(l,0,A.cx(100,"count",x.S),x.I).bo(0)
t=4
w=7
return A.b(A.bl(),$async$Iw)
case 7:q=e
l=r.w
o=A.a0(l).i("aa<1,V<c,@>>")
l=A.G(new A.aa(l,new C.cUi(),o),o.i("at.E"))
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
a_w(){$.aJ.p1$.push(new C.cTM(this))},
xP(d){var w=null,v=this.c.a_(x.q).f
v.UJ()
v.aJ(A.cI(w,w,w,B.y,B.we,B.v,w,A.d(d,w,w,w,w,w,B.bz,w,w,w),w,B.a9,w,w,w,D.b3F,w,w,w,new A.bg(A.p(12),B.bq),w,w))},
akD(){var w=this.a.e
if(w!=null)w.$0()},
ahS(){this.l(new C.cUc(this))},
b8M(d){this.l(new C.cTf(this,d))
this.a_w()},
Pj(d){return this.boJ(d)},
boJ(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Pj=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.cTS(s,d))
if(d.a===s.f)s.ahS()
u=3
w=6
return A.b(A.bl(),$async$Pj)
case 6:r=f
o=s.w
n=A.a0(o).i("aa<1,V<c,@>>")
o=A.G(new A.aa(o,new C.cTT(),n),n.i("at.E"))
w=7
return A.b(r.aQ("String","chat_juridico_hist_v2",B.S.bi(o,null)),$async$Pj)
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
return A.k($async$Pj,v)},
Qw(d){return this.bB6(d)},
aF3(){return this.Qw(null)},
bB6(a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Qw=A.h(function(a2,a3){if(a2===1){s.push(a3)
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
q.l(new C.cTX(q,d,i))
q.a_w()
q.Iw()
t=4
h={}
e=q.r
k=A.a0(e).i("R<1>")
e=A.G(new A.R(e,new C.cTY(),k),k.i("J.E"))
e.$flags=1
p=e
e=Date.now()
o=""+1000*e+"-"+B.eV.ke(1073741824)
n=new C.cU1(q,o)
h.a=null
q.a.toString
w=7
return A.b(C.aqw(p,n),$async$Qw)
case 7:g=a3
h.a=g
if(q.c==null){r=[1]
w=5
break}q.l(new C.cTZ(h,q,o))
r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
m=A.a1(a0)
if(q.c==null){r=[1]
w=5
break}l=m instanceof C.Db?m.a:y.g
q.l(new C.cU_(q,l,d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.cU0(q))
q.Iw()
q.a_w()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qw,v)},
bbX(){var w=this,v=null,u=w.as,t=u!=null
if(t&&u.b===!1){w.akD()
return}if(t&&!u.a){w.xP(y.f)
return}u=w.c
u.toString
A.dk(B.y,v,new C.cTp(w),v,u,!0,!0,!1,R.px,v,v,!1,!1,x.H)},
Hl(d){return this.bof(d)},
bof(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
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
return A.b(r.S_(d),$async$Hl)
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
break}r.l(new C.cTN(m,r))
r.a.toString
w=12
return A.b(C.dDy(m.a),$async$Hl)
case 12:n=f
if(r.c!=null&&r.at===m.a)r.l(new C.cTO(r,n))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Hl,v)},
S_(d){return this.bMy(d)},
bMy(d){var w=0,v=A.l(x.D),u,t=this,s,r,q,p
var $async$S_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.Ny:B.b8V
w=3
return A.b(A2.bdI(r?B.adY:null,q),$async$S_)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.mF(),$async$S_)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.xP("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.MR(C.ecN(r),B.lU.gjL().bF(s),r)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$S_,v)},
HC(){return this.bqC()},
bqC(){var w=0,v=A.l(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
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
q=m.a=D.ctX
w=6
break
case 3:w=2
break
case 6:w=J.bF(q)?8:9
break
case 8:w=10
return A.b(A2.bdI(null,B.a1g),$async$HC)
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
break}m=A.bk(new C.cTV(m),null,x.l)
u=A.ad(q,!1).ai(m)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HC,v)},
a1W(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a1W=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch)r.CW=B.b.q(r.d.a.a)
q=new C.cU5(r)
t=4
w=7
return A.b(r.gaeZ().vM(new C.cU7(r),new C.cU8(q),new C.cU9(q)),$async$a1W)
case 7:if(r.c!=null)r.l(new C.cUa(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a1(m)
if(n instanceof A_.RK){p=n
if(r.c==null){w=1
break}r.l(new C.cUb(r))
p.toString
r.xP("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a1W,v)},
aGh(d){var w,v,u=null,t=x.p,s=A.a([D.b8n],t)
if(d!=null)s.push(A.b5(u,u,u,u,AA.OF,u,u,d,u,u,A.hM(u,F.ev,u,u,u,u,u,u,u,u,u,u,u,u,B.wa,u,u,u,u,u),"Fechar",u))
s=A.r(u,A.M(s,B.j,u,B.d,B.e,0,u,u),B.h,u,u,Ay.Bs,u,u,u,u,B.ek,u,u,u)
w=M.d_(D.btY,D.fbU,O.axg,new C.cUf(this,d),A.bP(B.o,u,u,u,u,u,u,AC.jV,u,u,new A.bg(A.p(12),B.A),u,u,u))
v=this.w.length
return A.r(u,A.ch(!0,A.x(A.a([s,new A.B(D.b3S,w,u),D.aAD,A.Z(v===0?D.dfy:A.jl(!0,u,u,new C.cUg(this,d),v,u,u,u,B.fM,u,u,B.B),1)],t),B.j,u,B.d,B.e,0,B.i),B.W,!0),B.h,u,u,Ax.Wr,u,1/0,D.fal,u,u,u,u,300)},
bFw(){return this.aGh(null)},
b9m(){var w=this.c
w.toString
AE.GO(B.C.j(0.5),!0,"Fechar conversas",w,new C.cTk(this),new C.cTl(),B.cM,x.H)},
blB(d){var w=new A.aL(A.iu(d,0),0,!1),v=new C.cTL()
return A.n(v.$1(A.d9(w)))+"/"+A.n(v.$1(A.cA(w)))+"/"+A.cH(w)},
A(d){var w,v,u=this,t=null,s=A.ab(d,B.T,x.w).w,r=x.p,q=A.a([u.bg7(d)],r),p=u.as
if(p!=null&&!p.a)q.push(u.bp1(Ae.a1O,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.as
if(p!=null&&p.b===!1)q.push(u.aAW(AH.v4,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbQC()))
p=u.r.length
if(p===0&&!u.Q)p=u.bon()
else{w=u.Q?1:0
w=A.jl(!0,t,u.e,new C.cUj(u),p+w,t,t,B.Hn,B.ac,t,t,B.B)
p=w}q.push(A.Z(p,1))
q.push(u.bgE(d))
v=A.x(q,B.j,t,B.d,B.e,0,B.i)
return A.by(t,B.L,s.a.a>=1024?A.M(A.a([u.bFw(),A.Z(v,1)],r),B.j,t,B.d,B.e,0,t,t):v,t,t,D.fbo)},
bg7(d){var w,v,u,t,s,r=this,q=null,p=x.w,o=A.ab(d,B.bv,p).w.r.b
p=A.ab(d,B.T,p).w
w=B.L.j(0.95)
v=B.a0.j(0.7)
u=B.o.j(0.15)
t=A.p(999)
s=x.p
t=A.a([new A.dL(new C.cTv(r,d),"Voltar",D.f4_),B.O,A.Z(A.aR(A.r(q,D.dIB,B.h,q,q,new A.u(u,q,A.ah(B.o,1),t,q,q,B.k),q,q,D.fcA,q,Af.a_I,q,q,q),q,q,q),1)],s)
if(p.a.a<1024)B.c.v(t,A.a([B.O,r.awG("Conversas do Chat Jur\xeddico",B.yq,r.gb9l()),B.O,r.awG("Nova conversa",D.bpm,r.gbCH())],s))
return A.r(q,A.M(t,B.j,q,B.d,B.e,0,q,q),B.h,q,new A.ay(0,1/0,64+o,1/0),new A.u(w,q,new A.br(B.A,B.A,new A.as(v,1,B.D,-1),B.A),q,q,q,B.k),q,q,q,q,new A.O(16,o+9.6,16,8),q,q,q)},
awG(d,e,f){var w=null,v=B.aW.j(0.8)
return A.o3(A.aX(!1,B.H,!0,w,A.aA(!1,w,!0,new A.ac(44,44,A.al(e,B.f,w,w,w,20),w),B.b1,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,v,0,w,w,B.b1,w,w,B.R),d)},
aAW(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.al(d,B.o,w,w,w,18),B.O,A.Z(A.d(e,w,w,w,w,w,B.Aw,w,w,w),1)],x.p)
if(f!=null)u.push(A.dq(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.r(w,A.M(u,B.j,w,B.d,B.e,0,w,w),B.h,v,w,w,w,w,w,w,AJ.jM,w,w,1/0)},
bp1(d,e){return this.aAW(d,e,null,null)},
bon(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.af(q,q,B.a2,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.I,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.f()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.I)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ap(999,999)
n.push(Q.H3(q,F.ev.j(0.5),new A.z("chat-sugestao-"+t,v),s,B.Aw,new C.cTQ(this,t),B.oR,new A.bg(new A.aB(r,r,r,r),B.A),new A.as(B.a0.j(0.7),1,B.D,-1)))}return A.dz(A.x(A.a([D.fgS,B.aa,B.M,D.emW,B.M,new A.b2(new A.ay(0,340,0,1/0),p,q),B.jz,A.cs(B.o5,n,B.aM,q,8,8)],o),B.j,q,B.d,B.e,0,B.i),q,B.G,q,AK.ho,q,q,!1,B.B)},
bed(d){var w,v,u,t,s,r,q,p,o=this,n=null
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
if(p!=null){t=A.a([A.M(A.a([D.brT,B.bA,new A.bU(1,B.al,A.d(q?d.r.c:r,n,1,B.x,n,n,B.by,n,n,n),n)],t),B.j,n,B.d,B.F,0,n,n)],t)
if(d.c.length!==0)t.push(B.ah)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(new Y.jv(L.jo(t,n,n,D.e_a,n),n))
return new A.bV(B.aB,n,n,A.r(n,A.x(s,B.n,n,B.d,B.e,0,B.i),B.h,n,new A.ay(0,w.a.a*0.85,0,1/0),new A.u(v,n,u,D.aGF,n,n,B.k),n,n,n,AP.a_s,B.ek,n,n,n),n)}w=A.ah(B.a0,1)
v=A.p(16)
u=x.p
t=A.a([new C.a93(d.c,n)],u)
s=d.f==null
if(s){r=d.a
q=A.hu(n,n,n,n,n,n,n,n,n,B.f,n,D.atm,n,n,new A.bg(A.p(999),B.A),B.bq,n,n,B.bi,n)
q=A.a([B.z,A7.lg,B.M,A.M(A.a([A.Z(A.fi(D.br9,new A.z("chat-fontes-"+r,x.O),A.d("Fontes usadas ("+o.aBv(d).length+")",n,1,B.x,n,n,n,n,n,n),new C.cTr(o,d),q),1),B.ae,A.Z(new C.a5c(new C.cTs(o,d),n),1)],u),B.j,n,B.d,B.e,0,n,n)],u)
if(o.y&&r===B.c.gal(o.r).a)q.push(new A.bV(B.a8,n,n,A.mI(D.bqg,n,A8.axc,new C.cTt(o),n),n))
B.c.v(t,q)}if(!s){s=o.Q?n:new C.cTu(o,d)
B.c.v(t,A.a([B.z,A7.lg,B.X,A.cp(B.cP,n,s,A.bP(B.cV,n,n,n,n,n,n,n,n,n,new A.bg(A.p(999),B.A),n,n,n))],u))}return A.r(n,A.x(t,B.n,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.y,n,w,v,n,n,B.k),n,n,n,D.a_f,B.ek,n,n,1/0)},
aBv(d){var w,v,u,t,s,r=A.G(d.e,x.u),q=new A.aa(r,new C.cTU(),A.a0(r).i("aa<1,c>")).dc(0)
for(w=A.T("art\\.\\s*[0-9]+[\xbao\xb0]?(?:-[A-Z])?(?:\\s*,?\\s*\xa7\\s*[0-9]+[\xbao\xb0]?)?\\s+d[aoe]\\s+[^,.;\\n)]+",!1,!1,!1,!1).iu(0,d.c),w=new A.o4(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s=B.b.q(t)
if(q.E(0,s.toLowerCase()))r.push(new C.xE(s,null))}return r},
biq(d){var w,v,u=null,t={},s=this.r,r=B.c.kJ(s,new C.cTm(d))
t.a=""
for(w=r-1;w>=0;--w){v=s[w]
if(v.b==="user"){t.a=v.c
break}}s=this.c
s.toString
A.dk(B.y,u,new C.cTn(t,this,d),u,s,!0,!0,!0,R.px,u,u,!1,!1,x.H)},
b9d(d){var w=null,v=this.aBv(d),u=this.c
u.toString
A.dk(B.y,w,new C.cTi(d,v),w,u,!0,!0,!0,R.px,w,w,!1,!1,x.H)},
bgE(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ab(d,B.bv,x.w).w,k=x.p,j=A.a([],k)
if(n.at!=null&&n.ax!=null){w=A.ah(B.f.j(0.1),1)
v=A.p(16)
u=n.ax
t=A.bz(m,m,m,m,m,m,m,m,m,A3.wt,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.M(A.a([A.Z(A.eG(A.bz(A.a([t,A.bz(m,m,m,m,m,m,m,m,m,A.af(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.b5(m,m,m,m,A8.a3e,m,m,new C.cTB(n),m,m,m,"Remover anexo",B.dH)],k),B.n,m,B.d,B.e,0,m,m)],k)
t=n.ax
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.ax.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.e6H,m,m,m)
t.push(Q.H3(m,B.o.j(0.15),m,o,m,new C.cTC(n,p),m,m,new A.as(B.o.j(0.35),1,B.D,-1)))}t.push(Q.H3(m,B.f.j(0.05),m,D.ekc,m,new C.cTD(n),m,m,new A.as(B.f.j(0.15),1,B.D,-1)))
B.c.v(u,A.a([B.M,A.cs(B.az,t,B.aM,m,6,6)],k))}w=A.r(m,A.x(u,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.y,m,w,v,m,m,B.k),m,m,m,B.bo,B.bc,m,m,1/0)
v=A.ah(B.a0,1)
u=A.p(12)
B.c.v(j,A.a([w,new A.bV(B.a8,m,m,A.r(m,A.M(A.a([D.bqr,B.aL,new A.b2(D.aHG,A.d(n.at.c,m,1,B.x,m,m,Aj.nW,m,m,m),m),B.bA,A.aA(!1,m,!0,D.bwE,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cTE(n),m,m,m,m,m,m,m)],k),B.j,m,B.d,B.F,0,m,m),B.h,m,m,new A.u(F.ev,m,v,u,m,m,B.k),m,m,m,B.bS,B.fb,m,m,m),m)],k))}if(n.ch)j.push(D.df1)
w=F.ev.j(0.85)
v=A.ah(B.a0,1)
u=A.p(28)
t=A.b5(m,m,m,m,D.bqy,m,m,n.gbbW(),m,m,m,"Anexar arquivo",m)
s=n.d
k=A.a([t,A.Z(A.cT(m,B.t,!1,m,!0,B.v,m,A.cW(),s,m,m,m,m,m,2,A.eb(m,B.lS,m,B.oT,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bM,n.ch?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.G,!0,m,m,!0,m,!1,m,B.aH,m,m,m,D.f91,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.cTF(n),m,new C.cTG(n),m,!1,m,m,!1,m,!0,m,B.ak,m,m,m,m,m,m,m,m,m,m,m,D.e22,!0,B.ag,m,B.aQ,m,B.I7,m,m),1),B.bA],k)
t=n.ch
if(!t&&B.b.q(s.a.a).length===0&&n.at==null&&!n.Q)k.push(K.vO(m,D.a32,D.ayO,n.gaFp(),A.hM(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,S.wb,m,m,m,m,m),"Gravar \xe1udio para transcrever em texto"))
else if(t)k.push(K.vO(m,D.a32,D.ayO,n.gaFp(),A.hM(m,B.cu,m,m,m,m,m,m,m,m,m,m,m,m,S.wb,m,m,m,m,m),"Parar grava\xe7\xe3o"))
else{t=n.Q?m:new C.cTH(n)
k.push(K.vO(m,A9.a3j,D.fd4,t,A.hM(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,S.wb,m,m,m,m,m),"Enviar mensagem"))}j.push(A.r(m,A.M(k,B.d3,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(w,m,v,u,m,m,B.k),m,m,m,m,B.dN,m,m,m))
return A.r(m,A.x(j,B.j,m,B.d,B.F,0,B.i),B.h,m,m,AY.Kd,m,m,m,m,new A.O(12,8,12,12+l.r.d),m,m,m)}}
C.Tt.prototype={
K(){return new C.am2()}}
C.am2.prototype={
a2(){this.a7()
this.Oo()},
Oo(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Oo=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=N.dZx(J.ari(r.a.c,new C.cRX(),new C.cRY(r)),B.dGl,!1)
t=4
q=o
w=7
return A.b(q.Ce(q.a.CW),$async$Oo)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.p(),$async$Oo)
case 10:w=1
break
case 9:r.l(new C.cRZ(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.cS_(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oo,v)},
p(){var w=this.d
if(w!=null)w.p()
this.a5()},
Sh(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Sh=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.cS0(r))
t=4
w=7
return A.b(k.um(),$async$Sh)
case 7:q=e
w=8
return A.b(q.mF(),$async$Sh)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.aq(p)>8388608){o.a_(x.q).f.aJ(D.dQm)
r.l(new C.cS1(r))
w=1
break}n=B.lU.gjL().bF(p)
m=q.b.length===0?"foto.jpg":q.b
A.ad(o,!1).aH(new C.MR("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.cS2(r))
r.c.a_(x.q).f.aJ(D.dPH)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Sh,v)},
A(d){var w,v,u,t=this,s=null,r=t.d,q=T.dZ(d)?64:s
q=A.eX(s,B.C,s,s,s,s,s,T.dZ(d)?A.fc(s,new C.cS3(d)):s,q,s,D.eil,s)
w=t.f
if(w!=null)w=A.aR(new A.B(B.cb,A.d(w,s,s,s,s,s,B.bz,B.I,s,s),s),s,s,s)
else if(r==null||!r.a.a)w=Av.fE
else{w=A.cZ(0,new N.a5u(r,s),s,0,0,0)
v=t.e
u=v?s:t.gbPP()
v=v?D.dOP:D.btV
u=new A.aN(B.V,s,B.a_,B.v,A.a([w,A.bf(32,A.aR(K.vO(s,v,D.f9Q,u,A.hM(s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,D.dNS,s,s,s,s,s),"Tirar foto"),s,s,s),s,s,0,0,s,s)],x.p),s)
w=u}return A.by(q,B.C,w,s,s,s)}}
C.afb.prototype={
K(){return new C.afc(null,null)}}
C.afc.prototype={
gGS(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,B.nm,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
axS(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gGS()
w.aX(0)
v=w.x
v===$&&A.f()
if(v===0)w.sB(0,0.18)}else{w=u.gGS()
v=w.r
if(!(v!=null&&v.a!=null))w.ho(0)}},
axR(){return this.axS(null)},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
v.f=A.m9(w).a
w=v.c
w.toString
v.r=A.ab(w,B.aw,x.w).w.ax
v.axR()},
p(){this.gGS().p()
this.b5e()},
Oq(d,e){var w,v=this.gGS().x
v===$&&A.f()
w=v*60
if(w<d)return 0
return B.l.a4(w-d,e)/e},
A(d){var w=A.ab(d,B.T,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.Bs(this.gbir(),new A.dJ(new A.ac(v,v*0.94,A.dm(this.gGS(),new C.bX_(this,v),null,null),D.f8C),null))}}
C.ahQ.prototype={
K(){return new C.aM1(null,null)}}
C.aM1.prototype={
gBA(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,AF.ZU,null,1,null,v)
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
this.e=A.ll(Am.ZX,new C.cg8(this))},
p(){var w=this.e
if(w!=null)w.T(0)
this.gBA().p()
this.b5K()},
A(d){var w,v,u,t,s=this,r=null,q=D.cHC[s.f],p=B.o.j(0.1),o=A.ah(B.o.j(0.25),1),n=A.p(12),m=s.gBA(),l=x.p
n=A.a([A.M(A.a([A.r(r,A.dm(m,new C.cg4(s),AG.Oz,r),B.h,r,r,new A.u(p,r,o,n,r,r,B.k),r,28,r,r,r,r,r,28),B.ae,A.Z(A.x(A.a([A.d(q.a,r,1,B.x,r,r,Ad.fB,r,r,r),B.aD,A.d(q.b,r,1,B.x,r,r,Ak.pM,r,r,r)],l),B.n,r,B.d,B.e,0,B.i),1),A.dm(m,new C.cg5(s),r,r)],l),B.j,r,B.d,B.e,0,r,r),B.z],l)
for(p=[D.dCF,D.dAl,D.dBZ],o=p.length,w=0;w<o;++w){v={}
u=p[w]
v.a=v.b=null
v.b=u.b
v.a=u.c
t=new A.ap(999,999)
B.c.v(n,A.a([new A.xG(u.a,r,B.a8,A.r(r,new A.CR(new C.cg6(v,s),r,m,r),B.a1,r,r,new A.u(B.o.j(0.1),r,r,new A.aB(t,t,t,t),r,r,B.k),r,8,r,r,r,r,r,r),r),B.M],l))}return new A.bV(B.a8,r,r,A.r(r,A.x(n,B.n,r,B.d,B.e,0,B.i),B.h,r,D.aHR,r,r,r,r,D.a_f,D.b64,r,r,r),r)}}
C.aG_.prototype={
aL(d,e){var w=new A.ae(0,0,0+e.a,0+e.b),v=new C.bUG()
d.dW(w,-2.35,1.57,!1,v.$1(0.4))
d.dW(w,0.79,1.57,!1,v.$1(0.4))
d.dW(w,2.36,1.57,!1,v.$1(0.15))
d.dW(w,-0.79,1.57,!1,v.$1(0.15))},
cJ(d){return!1}}
C.aJl.prototype={
aL(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.v(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a4(v,4)*0.7
u=Math.cos(B.l.a4(w+B.m.a4(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a4(v,3)
$.aH()
s=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.b0(new A.v((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.eq(b8,b6*1.02,b4*1.12)
b4=$.aH()
b6=A.b4()
u=this.c
t=x.W
b6.sfT(new A.kx(B.w,0.5,B.Q,b3,0,A.a([E.iC.j(0.2+0.08*u),B.o.j(0.24),E.Zk.j(0.15),B.J],t),D.co3,b3).fX(0,r))
b9.ia(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bW(b4.r,B.an,b3,b3,n)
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
m.dm()}else{b4=new A.bj(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cW(g)
m.dm()}}b4=$.aH()
n=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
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
a2=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
g=g===0?E.iA:E.iC
a2.r=g.j(B.l.U(a0,0,1)).gB(0)
b9.b0(new A.v(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.wk(new A.v(g,b7),new A.v(n,b7+a4*b5*0.78))
a1=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
a2=a4<0
a6=a2?B.b4:B.aT
a2=a2?B.aT:B.b4
a1.sfT(new A.aY(a6,a2,B.Q,A.a([E.iA.j(b6),B.o.j(0.1),B.J],t),b3,b3).fX(0,a5))
a1.y=B.qO
b9.ia(a5,a1)}b4=b9.c
J.bH(b4.save())
b4.translate(b5,b7)
b9.fH(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.eq(B.N,b6,b6)
for(b6=[D.dDM,D.dDP,D.dEn,D.dEv],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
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
a2=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
a2.b=B.b8
a2.c=7.5-4.6*b2
a2.d=B.bK
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.dW(a5,g,2.8902652413026098,!1,a2)
a2=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
a2.b=B.b8
a2.c=5.8-3.4*b2
a2.d=B.bK
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.dW(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.b4()
b4.b=B.b8
b4.c=1.3
b4.r=E.iA.j(0.58+0.24*u).gB(0)
b9.b0(b8,b5*0.335,b4)
b4=A.b4()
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
C.pw.prototype={
aE(){var w=this
return A.a5(["id",w.a,"tipo",w.b,"pergunta",w.c,"alternativas",w.d,"gabarito",w.e,"resposta",w.f,"explicacao",w.r,"tema",w.w],x.N,x.z)}}
C.a5c.prototype={
K(){return new C.aGR(null,null)}}
C.aGR.prototype={
gOr(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,B.ui,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ab(w,B.aw,x.w).w.ax){w=u.gOr()
w.aX(0)
w.sB(0,0)}else{w=u.gOr()
v=w.r
if(!(v!=null&&v.a!=null))w.ho(0)}},
p(){this.gOr().p()
this.b58()},
A(d){var w=null,v=A.ab(d,B.aw,x.w).w,u=A.p(999),t=A.a([M.d_(D.bwj,D.fdF,D.efi,this.a.c,A.bP(B.o,w,w,w,w,B.f,w,D.atm,w,w,new A.bg(A.p(999),B.A),w,w,B.bi))],x.p)
if(!v.ax)t.push(A.cZ(0,new A.e0(!0,A.dm(this.gOr(),new C.bWm(this),w,w),w),w,0,0,0))
return A.dE(u,new A.aN(B.V,w,B.a_,B.v,t,w),B.a1,w)}}
C.Oe.prototype={
K(){var w=x.S
return new C.ahm(D.abV,A.H(w,w),A.au(w),A.i9(0,!0,null,null),new A.c8(null,x.B))}}
C.ahm.prototype={
gSe(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.ci(new A.el(w,B.dC,B.cs),$.aD())}return v},
p(){var w=this.gSe()
w.a1$=$.aD()
w.Y$=0
this.ay.p()
this.a5()},
gaxT(){var w=this
return C.aYK(B.b.q(w.gSe().a.a))+"|"+w.e+"|"+w.f+"|"+w.r+"|"+w.w},
HE(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$HE=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:e=B.b.q(r.gSe().a.a)
if(J.aq(e)!==0)k=!r.e&&!r.f
else k=!0
if(k){r.l(new C.cd3(r))
w=1
break}r.l(new C.cd4(r))
t=4
j={}
q=null
k=x.N
i=x.z
p=A.H(k,i)
t=8
w=11
return A.b(A.bl(),$async$HE)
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
case 10:n=J.w(p,r.gaxT())
j.a=null
w=x.j.b(n)&&J.cf(n)?12:14
break
case 12:m=A.a([],x.r)
for(k=J.aj(n);k.t();){l=k.gC(k)
if(C.e1_(l)!=null){i=C.e1_(l)
i.toString
J.be(m,i)}}g=m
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
return A.b(C.eKq().$5$dificuldade$flashcards$quantidade$questoes$tema(r.w,i,f,k,e),$async$HE)
case 15:g=a2.a=a4
w=J.cf(g)&&q!=null?16:17
break
case 16:m=p
k=r.gaxT()
i=J.bB(g,new C.cd5(),x.P)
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
break}r.l(new C.cd6(j,r))
if(J.cf(j.a))$.aJ.p1$.push(new C.cd7(r))
t=2
w=6
break
case 4:t=3
a1=s.pop()
if(r.c==null){w=1
break}r.l(new C.cd8(r))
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
break}r.l(new C.cdd(r))
q=B.b.q(r.gSe().a.a)
p="Chat: "+A.n(q)
t=4
w=7
return A.b(A.bl(),$async$BB)
case 7:o=a7
g=J.bO(r.as,new C.cde())
f=A.G(g,g.$ti.i("J.E"))
n=f
g=J.bO(r.as,new C.cdf())
e=A.G(g,g.$ti.i("J.E"))
m=e
w=J.aq(n)!==0?8:9
break
case 8:g=n
d=A.a0(g).i("aa<1,c>")
g=A.G(new A.aa(g,new C.cdg(),d),d.i("at.E"))
d=x.N
a0=x.K
l=A.a5(["origem","chat_juridico","tema",q,"questao_ids",g,"quantidade",J.aq(n)],d,a0)
a1=o.f4("questoes_cadernos_locais_v1")
k=a1==null?A.a([],x.s):a1
J.be(k,B.S.bi(A.a5(["id","local-"+Date.now(),"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","filtros",l,"created_at",new A.aL(Date.now(),0,!1).cS().c4()],d,a0),null))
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
d=A.G(new A.aa(d,new C.cdh(),a0),a0.i("at.E"))
J.be(h,B.S.bi(A.a5(["id","local-"+g,"nome",p,"tema",q,"card_ids",d,"created_at",new A.aL(Date.now(),0,!1).cS().c4()],x.N,x.K),null))
w=20
return A.b(o.aQ("StringList","flashcards_decks_locais_v1",h),$async$BB)
case 20:case 19:if(r.c==null){w=1
break}r.l(new C.cdi(r))
t=2
w=6
break
case 4:t=3
a5=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdj(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$BB,v)},
Pf(d,e,f){var w=null,v=A.d(d,w,w,w,w,w,w,w,w,w)
return Ao.iG(B.y,w,v,w,A.af(w,w,e?B.f:B.a2,w,w,w,w,w,w,w,w,w,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),new C.cd2(f),e,B.o,w,w,B.bq)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=x.w,g=A.ab(d,B.T,h).w
h=A.ab(d,B.fo,h).w
w=x.p
v=A.M(A.a([D.bux,B.ae,D.b89,A.b5(i,i,i,i,U.ea,i,i,new C.cdp(d),i,i,i,"Fechar",i)],w),B.j,i,B.d,B.e,0,i,i)
u=A.cT(i,B.t,!1,i,!0,B.v,i,A.cW(),j.gSe(),i,i,i,i,i,2,D.byZ,B.G,!0,i,i,!0,i,!1,i,B.aH,i,i,i,D.f8I,i,i,i,i,i,1,i,i,!1,"\u2022",i,i,i,i,i,!1,i,i,!1,i,!0,i,B.ak,i,i,i,i,i,i,i,i,i,i,i,H.bT,!0,B.ag,i,B.aQ,i,i,i,i)
t=j.e&&j.f
t=j.Pf("Quest\xf5es e flashcards",t,new C.cdq(j))
s=j.e&&!j.f
s=j.Pf("S\xf3 quest\xf5es",s,new C.cdr(j))
r=!j.e&&j.f
r=A.cs(B.az,A.a([t,s,j.Pf("S\xf3 flashcards",r,new C.cds(j))],w),B.aM,i,8,8)
s=A.a([],w)
for(q=0;q<3;++q){p=D.c2H[q]
s.push(j.Pf(""+p+" itens",j.r===p,new C.cdt(j,p)))}for(q=0;q<3;++q){o=D.c2N[q]
s.push(j.Pf(o,j.w===o,new C.cdu(j,o)))}t=A.cs(B.az,s,B.aM,i,8,8)
s=A.d(j.a.d?"Pr\xe1tica com quest\xf5es e flashcards reais do banco, at\xe9 20 itens.":"Plano gratuito pratica at\xe9 5 itens. Premium libera at\xe9 20.",i,i,i,i,i,D.e4b,i,i,i)
n=j.x?i:j.gbqT()
m=A.bP(B.o,i,i,i,i,B.f,i,A9.aty,i,i,i,i,i,B.bi)
l=j.x
k=l?AT.zV:D.bvt
u=A.a([u,B.a6,r,B.a6,t,B.X,s,B.a6,M.d_(k,D.fdu,A.d(l?"Montando pr\xe1tica":"Gerar pr\xe1tica",i,i,i,i,i,i,i,i,i),n,m)],w)
t=j.Q
if(t!=null)B.c.v(u,A.a([B.z,A.d(t,i,i,i,i,i,AU.awT,i,i,i)],w))
if(J.cf(j.as)){t=J.aq(j.as)
s=j.z?", do cache deste aparelho":""
s=A.Z(A.d(""+t+" itens"+s,i,i,i,i,i,I.AF,i,i,i),1)
t=A.a([B.K,A.M(A.a([s,A.mI(D.bu3,D.fcI,AV.IN,j.y?i:j.gbis(),i)],w),B.j,j.ch,B.d,B.e,0,i,i)],w)
for(s=A.qy(j.as,0,x.c),r=J.aj(s.a),s=s.b,n=new A.n7(r,s);n.t();){m=n.c
m=m>=0?new A.X(s+m,r.gC(r)):A.aF(A.eu())
t.push(j.bz7(0,m.a,m.b))}B.c.v(u,t)}return A.ch(!0,new A.b2(new A.ay(0,1/0,0,g.a.b*0.88),new A.B(new A.O(0,0,0,h.f.d),A.x(A.a([new A.B(D.b52,v,i),new A.bU(1,B.al,A.bn(!0,1200,u,j.ay,i,Ag.MI,i,i,B.B,!0),i)],w),B.j,i,B.d,B.F,0,B.i),i),i),B.W,!0)},
bz7(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at.h(0,a0),j=m.ax.k(0,a0),i=A.ah(B.a0,1),h=A.p(14),g=a1.b==="questao",f=""+(a0+1),e=x.p
f=A.a([A.d(g?"Quest\xe3o "+f:"Flashcard "+f,l,l,l,l,l,B.pL,l,l,l),B.M,A.d(a1.c,l,l,l,l,l,D.avW,l,l,l)],e)
if(g){g=A.a([B.X],e)
for(w=A.qy(a1.d,0,x.N),v=J.aj(w.a),w=w.b,u=new A.n7(v,w),t=a1.e,s=k==null;u.t();){r={}
q=u.c
q=q>=0?new A.X(w+q,v.gC(v)):A.aF(A.eu())
r.a=null
p=r.a=q.a
o=s?new C.cdb(r,m,a0):l
if(s)n=B.a0
else if(p===t)n=D.aVv
else n=p===k?B.o:B.a0
n=A.hu(B.a8,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,new A.as(n,1,B.D,-1),l,l,B.bi,l)
g.push(new A.B(B.bS,A.fr(A.d(A.f4(65+r.a)+". "+q.b,l,l,l,l,l,l,l,l,l),l,o,n),l))}if(!s){w=A.a([A.d(k===t?"Voc\xea acertou.":"Gabarito: alternativa "+A.f4(65+t)+".",l,l,l,l,l,H.bT,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ah,A.d(v,l,l,l,l,l,D.Uf,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}else{g=A.a([B.X],e)
if(!j)g.push(A.fr(D.eb6,l,new C.cdc(m,a0),A.hu(l,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,B.bq,l,l,B.bi,l)))
else{w=A.a([A.d(a1.f,l,l,l,l,l,D.avW,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ah,A.d(v,l,l,l,l,l,D.Uf,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}return A.r(l,A.x(f,B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.L,l,i,h,l,l,B.k),l,l,l,AW.qG,B.bd,l,l,l)}}
C.aoc.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.avI.prototype={
a8D(d,e){return this.a},
a8y(d,e){return this.a},
n(d){return"FixedColumnWidth("+A.nu(this.a)+")"}}
var z=a.updateTypes(["~()","a9<~>()","C(uo)","C(rA)","V<c,@>(rA)","C(pw)","c(pw)","V<c,@>(xE)","V<c,@>(uo)","J6()","o(rA,rA)","Tt(D)","c(xE)","Oe(D)","~([C?])","V<c,@>(pw)","a9<L<pw>>({dificuldade!c,flashcards!C,quantidade!o,questoes!C,tema!c})"])
C.dLN.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dLO.prototype={
$1(d){return d.length!==0},
$S:1}
C.bom.prototype={
$1(d){return d.aE()},
$S:z+7}
C.b81.prototype={
$1(d){return d.aE()},
$S:z+8}
C.dDz.prototype={
$0(){var w=this.a
return new C.J6(!1,B.b.O(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.Q5)},
$S:z+9}
C.dNH.prototype={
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
$S:571}
C.cj6.prototype={
$0(){return this.a.Op(this.b)},
$S:0}
C.cj7.prototype={
$0(){return this.a.Op(this.b)},
$S:0}
C.cj5.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.cj8.prototype={
$1(d){return"|\n|"},
$S:15}
C.cj9.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.length
if(e===0)e=1
w=Math.max(a0.b/e,B.l.U(112*h.c,112,180))
v=A.H(x.S,x.o)
for(u=0;u<e;++u)v.m(0,u,new C.avI(w))
t=x.p
s=A.a([],t)
for(r=f.length,q=h.a,p=h.d,o=h.e-2,n=0;n<f.length;f.length===r||(0,A.I)(f),++n){u=f[n]
m=p.amD(o,B.q)
l=q.HQ(u,m)
s.push(new A.B(B.dN,C.ac5(new A.bm(g,l,g,B.a3,g,g,g,g,g,g,g),m),g))}s=A.a([new G.k3(D.aII,s)],x.Z)
for(r=h.f,m=r.length,n=0;n<r.length;r.length===m||(0,A.I)(r),++n){k=r[n]
l=A.a([],t)
for(u=0;u<f.length;++u){j=u<k.length?k[u]:""
i=p.amD(o,B.q)
j=q.HQ(j,i)
l.push(new A.B(B.dN,C.ac5(new A.bm(g,j,g,B.a3,g,g,g,g,g,g,g),i),g))}s.push(new G.k3(g,l))}return A.dz(new A.ac(w*e,g,G.ZH(D.dRe,s,v,Z.uH,Z.rZ),g),g,B.G,g,g,g,g,!1,B.E)},
$S:221}
C.bAO.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:200}
C.bAP.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.ab(d,B.aw,x.w).w.ax)return g
w=A.dn(B.qA,e,D.b_f)
v=x.L
return A.hP(new A.dJ(new A.co(D.aIE,B.aG,new A.pT(e.gbt(e)===B.co&&f.gbt(f)===B.bO,g,u),u),u),new A.b1(w,new A.aZ(B.kP,B.N,v),v.i("b1<bu.T>")),u,!0)},
$C:"$4",
$R:4,
$S:178}
C.dCW.prototype={
$1(d){return C.e4e(this.b,null,this.a)},
$S:1426}
C.cTK.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cTI.prototype={
$2(d,e){return B.m.ab(e.d,d.d)},
$S:z+10}
C.cTJ.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cUh.prototype={
$1(d){return d.a!==this.a.f},
$S:z+3}
C.cUi.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cTM.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gd3(v).Q
v.toString
w.eK(v,B.d9,B.h3)}},
$S:5}
C.cUc.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.eV.ke(1073741824)
B.c.a6(w.r)
w.d.cc(0,B.bL)
w.ax=w.at=null},
$S:0}
C.cTf.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a6(w)
B.c.v(w,v.c)},
$S:0}
C.cTS.prototype={
$0(){var w=this.a,v=w.w,u=A.a0(v).i("R<1>")
v=A.G(new A.R(v,new C.cTR(this.b),u),u.i("J.E"))
return w.w=v},
$S:0}
C.cTR.prototype={
$1(d){return d.a!==this.a.a},
$S:z+3}
C.cTT.prototype={
$1(d){return d.aE()},
$S:z+4}
C.cTX.prototype={
$0(){var w=this.a,v=Date.now(),u=B.eV.ke(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.uo(""+1000*v+"-"+u,"user",this.b,t,D.FB,null,s,r))
w.d.cc(0,B.bL)
w.ax=w.at=null
w.Q=!0},
$S:0}
C.cTY.prototype={
$1(d){return d.f==null},
$S:z+2}
C.cU1.prototype={
$1(d){var w,v,u=this.a
if(u.c==null||d.length===0)return
u.l(new C.cU3(u,this.b,d))
w=u.e.f
if(w.length!==0){v=B.c.gd3(w).at
v.toString
w=B.c.gd3(w).Q
w.toString
w=v>w-240}else w=!1
if(w)u.a_w()},
$S:3}
C.cU3.prototype={
$0(){var w,v,u,t=this.a
t.y=!0
t=t.r
u=this.b
w=B.c.kJ(t,new C.cU2(u))
v=new C.uo(u,"assistant",this.c,Date.now(),D.FB,null,null,null)
if(w<0)t.push(v)
else t[w]=v},
$S:0}
C.cU2.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cTZ.prototype={
$0(){var w,v,u,t,s=this.b
s.z=s.y=!1
s=s.r
u=this.c
w=B.c.kJ(s,new C.cTW(u))
t=this.a
v=new C.uo(u,"assistant",t.a.a,Date.now(),t.a.b,null,null,null)
if(w<0)s.push(v)
else s[w]=v},
$S:0}
C.cTW.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.cU_.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.uo(""+1000*w+"-"+B.eV.ke(1073741824),"assistant",this.b,Date.now(),D.FB,this.c,null,null))},
$S:0}
C.cU0.prototype={
$0(){var w=this.a
w.y=w.Q=!1},
$S:0}
C.cTp.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dE5,D.dDR],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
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
j.push(A.hZ(!1,k,k,k,!0,k,k,k,!0,k,new A.z("chat-anexo-"+p,u),q,k,k,k,k,new C.cTo(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dD,k,k,k),k,l,k,k))}return A.ch(!0,new A.B(P.a_A,A.x(j,B.j,k,B.d,B.F,0,B.i),k),B.W,!0)},
$S:46}
C.cTo.prototype={
$0(){A.ad(this.c,!1).aH(null)
this.b.Hl(this.a.a)},
$S:0}
C.cTN.prototype={
$0(){var w=this.b,v=this.a.a
w.at=v
w.ax=new C.J6(!0,B.b.O(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.t)},
$S:0}
C.cTO.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cTV.prototype={
$1(d){return new C.Tt(this.a.a,null)},
$S:z+11}
C.cU5.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.CW
v.l(new C.cU6(v,e,w.length===0?d:w+" "+d))},
$S:572}
C.cU6.prototype={
$0(){var w,v=this.a
v.ch=!this.b
v=v.d
w=this.c
v.sd0(0,w)
v.suF(A.te(B.as,w.length))},
$S:0}
C.cU9.prototype={
$1(d){return this.a.$2(d,!1)},
$S:3}
C.cU8.prototype={
$1(d){return this.a.$2(d,!0)},
$S:3}
C.cU7.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.cU4(w))
w.xP(d)},
$S:3}
C.cU4.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cUa.prototype={
$0(){var w=this.a
return w.ch=w.gaeZ().b},
$S:0}
C.cUb.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.cUf.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.ahS()},
$S:0}
C.cUg.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.p(12),r=t?B.o.j(0.15):B.J,q=t?B.f:B.b6
q=A.d(u.b,w,1,B.x,w,w,A.af(w,w,q,w,w,w,w,w,w,w,w,16,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.hZ(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new C.cUd(v,this.b,u),!1,w,w,new A.bg(s,B.A),w,w,A.d(v.blB(u.d),w,w,w,w,w,B.by,w,w,w),r,q,A.b5(w,w,w,w,D.bs9,w,w,new C.cUe(v,u),w,w,w,"Excluir conversa",w),w)},
$S:218}
C.cUe.prototype={
$0(){return this.a.Pj(this.b)},
$S:0}
C.cUd.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8M(this.c)},
$S:0}
C.cTl.prototype={
$4(d,e,f,g){var w=x.L
return A.hP(g,new A.b1(A.dn(B.aC,e,null),new A.aZ(B.GS,B.N,w),w.i("b1<bu.T>")),null,!0)},
$S:105}
C.cTk.prototype={
$3(d,e,f){var w=null
return new A.bV(B.a8,w,w,A.aX(!1,B.H,!0,w,this.a.aGh(new C.cTj(d)),B.h,B.J,0,w,w,w,w,w,B.R),w)},
$C:"$3",
$R:3,
$S:317}
C.cTj.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.cTL.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.cUj.prototype={
$2(d,e){var w=this.a,v=w.r
if(e===v.length)return D.fkq
return w.bed(v[e])},
$S:23}
C.cTv.prototype={
$0(){return A.ny(this.b,this.a.a.d)},
$S:0}
C.cTQ.prototype={
$0(){var w=this.a
w.l(new C.cTP(w,this.b))},
$S:0}
C.cTP.prototype={
$0(){var w=this.a.d,v=this.b
w.sd0(0,v)
w.suF(A.te(B.as,v.length))},
$S:0}
C.cTr.prototype={
$0(){return this.a.b9d(this.b)},
$S:0}
C.cTs.prototype={
$0(){return this.a.biq(this.b)},
$S:0}
C.cTt.prototype={
$0(){var w=this.a
return w.l(new C.cTq(w))},
$S:0}
C.cTq.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cTu.prototype={
$0(){return this.a.Qw(this.b.f)},
$S:0}
C.cTU.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+12}
C.cTm.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
C.cTn.prototype={
$1(d){var w,v,u="Tema da resposta",t=B.b.q(this.a.a),s=A.T("\\s+",!0,!1,!1,!1),r=A.a6(t,s," ")
t=A.T("^(o que \xe9|o que e|explique|explica|como funciona|qual \xe9|qual e)\\s+",!1,!1,!1,!1)
r=A.a6(r,t,"")
t=A.T("[?.!]+$",!0,!1,!1,!1)
r=B.b.q(A.a6(r,t,""))
if(r.length===0){w=A.T("^#{1,3}\\s*(.+)$",!0,!1,!0,!1).br(this.c.c)
t=w==null?null:w.b[1]
r=B.b.q(t==null?u:t)}if(r.length>90)r=B.b.q(B.b.Z(r,0,90))
t=r.length===0?u:r
s=this.b
v=s.as
v=v!=null&&v.b===!1
s.a.toString
return new C.Oe(t,!v,null,null)},
$S:z+13}
C.cTi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ab(d,B.T,x.w).w,m=x.p,l=A.M(A.a([D.bwg,B.ae,D.b7l,A.b5(o,o,o,o,U.ea,o,o,new C.cTg(d),o,o,o,"Fechar",o)],m),B.j,o,B.d,B.e,0,o,o),k=A.a([],m)
if(this.a.e.length===0)k.push(D.dek)
w=this.b
if(w.length===0)k.push(D.ejH)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.d(t.a,o,o,o,o,o,H.bT,o,o,o)
r=t.b
q=r==null
r=q?o:A.d(r,o,o,o,o,o,I.AF,o,o,o)
p=q?o:D.bvA
k.push(A.hZ(!1,B.W,o,o,!0,o,o,o,!0,o,o,D.bue,o,o,o,o,q?o:new C.cTh(t),!1,o,o,o,o,o,r,o,s,p,o))}return A.ch(!0,new A.b2(new A.ay(0,1/0,0,n.a.b*0.72),A.x(A.a([new A.B(AX.a0d,l,o),new A.bU(1,B.al,A.bn(!0,o,k,o,o,Au.a0k,o,o,B.B,!1),o)],m),B.j,o,B.d,B.F,0,B.i),o),B.W,!0)},
$S:46}
C.cTg.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cTh.prototype={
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
C.cTB.prototype={
$0(){var w=this.a
return w.l(new C.cTA(w))},
$S:0}
C.cTA.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cTC.prototype={
$0(){var w=this.a
return w.l(new C.cTz(w,this.b))},
$S:0}
C.cTz.prototype={
$0(){var w=this.a.d,v=this.b
w.sd0(0,v)
w.suF(A.te(B.as,v.length))},
$S:0}
C.cTD.prototype={
$0(){var w=this.a
return w.l(new C.cTy(w))},
$S:0}
C.cTy.prototype={
$0(){this.a.d.cc(0,B.bL)
return null},
$S:0}
C.cTE.prototype={
$0(){var w=this.a
return w.l(new C.cTx(w))},
$S:0}
C.cTx.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.cTF.prototype={
$1(d){return this.a.l(new C.cTw())},
$S:3}
C.cTw.prototype={
$0(){},
$S:0}
C.cTG.prototype={
$1(d){return this.a.aF3()},
$S:3}
C.cTH.prototype={
$0(){return this.a.aF3()},
$S:0}
C.cRX.prototype={
$1(d){return d.b===B.tK},
$S:460}
C.cRY.prototype={
$0(){return J.eK(this.a.a.c)},
$S:461}
C.cRZ.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cS_.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.cS0.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cS1.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cS2.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cS3.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.bX_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=m/2,k=m*0.47,j=this.a,i=j.gGS(),h=i.x
h===$&&A.f()
w=0.5+0.5*Math.sin(h*60/3.2*2*3.141592653589793)
h=A.a([A.cZ(0,A.eO(n,n,n,new C.aJl(i.x*60,w,n),B.b_),n,0,0,0),A.bf(32,new A.co(new A.u(n,n,n,n,n,new A.kx(B.w,0.5,B.Q,n,0,A.a([B.o.j(0.22+0.1*w),B.J],x.W),n,n),B.ad),B.aG,n,n),n,n,32,32,32,n)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=j.Oq(s,4.2)
q=B.f9.ar(0,j.Oq(s,4.2))
p=B.l.U(Math.sin(j.Oq(s,4.2)*3.141592653589793),0,1)
o=new A.as(B.o.j(0.35),1,B.D,-1)
q=A.hQ(B.w,new A.mC(0.45*p,A.r(n,n,B.h,n,n,new A.u(n,n,new A.br(o,o,o,o),n,n,n,B.ad),n,176,n,n,n,n,n,176),n),n,1.5-1.2*q,n,n)
h.push(new A.cU(B.w,n,n,new A.tg(A.bSo(r*140*3.141592653589793/180),B.w,!0,n,q,n),n))}h.push(A.aR(A.lm(i.x*60/24*2*3.141592653589793,D.b_t),n,n,n))
for(t=0;t<8;++t)h.push(new A.e5(new C.bWY(j,D.c02[t],m,l,k),n))
for(t=0;t<8;++t)h.push(new A.e5(new C.bWZ(j,D.cdq[t],m,l,k),n))
j=m*0.155
m*=0.31
h.push(A.bf(n,A.hQ(B.w,A.r(n,n,B.h,n,n,new A.u(n,n,A.ah(E.iA.j(0.72+0.2*w),1.6),n,A.a([new A.bw(2,B.ap,E.iC.j(0.38+0.22*w),B.N,26+16*w),new A.bw(5,B.ap,B.o.j(0.42),B.N,48)],x.V),D.dsN,B.ad),n,m,D.f4x,n,n,n,n,m),n,1+0.025*w,n,n),n,n,l-j,n,k-j,n))
return new A.aN(B.V,n,B.a_,B.h,h,n)},
$S:71}
C.bWY.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.Oq(n[2],n[3]),l=B.h2.ar(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.l.U(w,0,1)
t=Math.sin(i)
s=A.ah(n[4].j(0.31),1)
r=A.p(999)
q=A.a([new A.bw(0,B.ap,n[4].j(0.21),B.N,14)],x.V)
return A.bf(o,A.bfW(A.fC(A.lm(0.38*l*t,A.hQ(B.w,A.r(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.af(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.Y,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.u(D.aVt,o,s,r,q,o,B.k),o,o,o,o,Al.uo,o,o,o),o,0.98-0.9*l,o,o)),o,u),!0,P.Rh),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:175}
C.bWZ.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.Oq(o[2],o[3]),m=B.h2.ar(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.l.U(w,0,1)
t=(B.l.ah(o[1],45)&1)===0?2.1:-2.1
s=A.ah(o[4].j(0.42),1)
r=A.a([new A.bw(0,B.ap,o[4].j(0.28),B.N,16)],x.V)
return A.bf(p,A.bfW(A.fC(A.lm(t*m,A.hQ(B.w,A.r(p,A.al(o[0],o[4],p,p,p,18),B.h,p,p,new A.u(D.aRE,p,s,p,r,p,B.ad),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p)),p,u),!0,P.Rh),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:175}
C.cg8.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cg7(w))},
$S:37}
C.cg7.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cg4.prototype={
$2(d,e){var w=this.a.gBA().x
w===$&&A.f()
return A.lm(w*2*3.141592653589793,e)},
$S:95}
C.cg5.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bA)
t=w.gBA().x
t===$&&A.f()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.hQ(B.w,A.r(s,s,B.h,s,s,B.hF,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.M(q,B.j,s,B.d,B.e,0,s,s)},
$S:223}
C.cg6.prototype={
$2(d,e){var w,v=null,u=this.b.gBA().x
u===$&&A.f()
w=this.a
return A.ua(new A.f1(-1+3.5*B.l.a4(u+w.a,1),0),new A.co(new A.u(v,v,v,v,v,new A.aY(B.a8,B.aB,B.Q,A.a([B.J,B.o.j(w.b),B.J],x.W),v,v),B.k),B.aG,v,v),v,0.5)},
$S:1428}
C.bUG.prototype={
$1(d){var w
$.aH()
w=A.b4()
w.b=B.b8
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1429}
C.dBs.prototype={
$1(d){var w=J.w(this.a,d)
return A.n(w==null?"":w)},
$S:7}
C.dI8.prototype={
$2(d,e){var w=new C.dIb(this.a),v=this.b,u=C.dBr(d,v,D.Q6),t=w.$1(d)
return B.l.ab(C.dBr(e,v,D.Q6)+w.$1(e),u+t)},
$S:107}
C.dIb.prototype={
$1(d){var w=J.w(d,"nivel")
return B.b.k(C.aYK(A.n(w==null?"":w)),C.aYK(this.a))?2:0},
$S:573}
C.dI9.prototype={
$1(d){return d.length!==0},
$S:1}
C.dIa.prototype={
$2(d,e){var w=this.a
return B.m.ab(C.dBr(e,w,D.Qe),C.dBr(d,w,D.Qe))},
$S:107}
C.bWm.prototype={
$2(d,e){var w,v=null,u=this.a.gOr().x
u===$&&A.f()
w=-1.4+u*2.8
return new A.co(new A.u(v,v,v,v,v,new A.aY(new A.f1(w-0.35,0),new A.f1(w+0.35,0),B.Q,A.a([B.f.j(0),B.f.j(0.28),B.f.j(0)],x.W),v,v),B.k),B.aG,v,v)},
$S:346}
C.cd3.prototype={
$0(){return this.a.Q="Escreva o tema e escolha quest\xf5es, flashcards ou os dois."},
$S:0}
C.cd4.prototype={
$0(){var w=this.a
w.x=!0
w.Q=null
w.z=!1
w.at.a6(0)
w.ax.a6(0)},
$S:0}
C.cd5.prototype={
$1(d){return d.aE()},
$S:z+15}
C.cd6.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.x=!1
w.Q=J.bF(v)?"Ainda n\xe3o h\xe1 quest\xf5es ou flashcards guardados para esse tema. Tente um tema mais curto, como o nome do instituto ou do artigo.":null},
$S:0}
C.cd7.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.ch)
if(w.c==null||v==null)return
A.qX(v,0.05,B.iP,B.d9,B.cM)},
$S:5}
C.cd8.prototype={
$0(){var w=this.a
w.x=!1
w.Q="N\xe3o consegui montar a pr\xe1tica agora. Confira a conex\xe3o e tente de novo."},
$S:0}
C.cdd.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cde.prototype={
$1(d){return d.b==="questao"},
$S:z+5}
C.cdf.prototype={
$1(d){return d.b==="flashcard"},
$S:z+5}
C.cdg.prototype={
$1(d){return d.a},
$S:z+6}
C.cdh.prototype={
$1(d){return d.a},
$S:z+6}
C.cdi.prototype={
$0(){var w=this.a
w.y=!1
w.Q="Salvo. Quest\xf5es no caderno e flashcards no deck deste aparelho."},
$S:0}
C.cdj.prototype={
$0(){var w=this.a
w.y=!1
w.Q="N\xe3o consegui salvar agora. A pr\xe1tica continua aberta aqui."},
$S:0}
C.cd2.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cdp.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cdq.prototype={
$0(){var w=this.a
return w.l(new C.cdo(w))},
$S:0}
C.cdo.prototype={
$0(){var w=this.a
w.f=w.e=!0},
$S:0}
C.cdr.prototype={
$0(){var w=this.a
return w.l(new C.cdn(w))},
$S:0}
C.cdn.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cds.prototype={
$0(){var w=this.a
return w.l(new C.cdm(w))},
$S:0}
C.cdm.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cdt.prototype={
$0(){var w=this.a
return w.l(new C.cdl(w,this.b))},
$S:0}
C.cdl.prototype={
$0(){var w=this.a,v=w.a.d?20:5
return w.r=B.m.U(this.b,1,v)},
$S:0}
C.cdu.prototype={
$0(){var w=this.a
return w.l(new C.cdk(w,this.b))},
$S:0}
C.cdk.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cdb.prototype={
$0(){var w=this.b
return w.l(new C.cda(this.a,w,this.c))},
$S:0}
C.cda.prototype={
$0(){var w=this.a
this.b.at.m(0,this.c,w.a)
return w.a},
$S:0}
C.cdc.prototype={
$0(){var w=this.a
return w.l(new C.cd9(w,this.b))},
$S:0}
C.cd9.prototype={
$0(){return this.a.ax.E(0,this.b)},
$S:0};(function aliases(){var w=C.aoi.prototype
w.b5e=w.p
w=C.aoN.prototype
w.b5K=w.p
w=C.aoc.prototype
w.b58=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff,u=a.installStaticTearOff
var t
w(t=C.am4.prototype,"gbQC","akD",0)
w(t,"gbCH","ahS",0)
w(t,"gbbW","bbX",0)
w(t,"gaFp","a1W",1)
w(t,"gb9l","b9m",0)
w(C.am2.prototype,"gbPP","Sh",1)
v(C.afc.prototype,"gbir",0,0,null,["$1","$0"],["axS","axR"],14,0,0)
u(C,"eKq",0,null,["$5$dificuldade$flashcards$quantidade$questoes$tema"],["aZW"],16,0)
w(t=C.ahm.prototype,"gbqT","HE",1)
w(t,"gbis","BB",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.Q,[C.xE,C.MR,C.J6,C.uo,C.rA,C.aBv,C.MN,C.Db,C.pw])
v(A.c0,[C.dLN,C.dLO,C.bom,C.b81,C.cj5,C.cj8,C.bAO,C.bAP,C.dCW,C.cUh,C.cUi,C.cTM,C.cTR,C.cTT,C.cTY,C.cU1,C.cU2,C.cTW,C.cTp,C.cTV,C.cU9,C.cU8,C.cU7,C.cTl,C.cTk,C.cTL,C.cTU,C.cTm,C.cTn,C.cTi,C.cTF,C.cTG,C.cRX,C.bWY,C.bWZ,C.cg8,C.bUG,C.dBs,C.dIb,C.dI9,C.cd5,C.cd7,C.cde,C.cdf,C.cdg,C.cdh,C.cd2])
v(A.cm,[C.dDz,C.cj6,C.cj7,C.cTK,C.cTJ,C.cUc,C.cTf,C.cTS,C.cTX,C.cU3,C.cTZ,C.cU_,C.cU0,C.cTo,C.cTN,C.cTO,C.cU6,C.cU4,C.cUa,C.cUb,C.cUf,C.cUe,C.cUd,C.cTj,C.cTv,C.cTQ,C.cTP,C.cTr,C.cTs,C.cTt,C.cTq,C.cTu,C.cTg,C.cTh,C.cTB,C.cTA,C.cTC,C.cTz,C.cTD,C.cTy,C.cTE,C.cTx,C.cTw,C.cTH,C.cRY,C.cRZ,C.cS_,C.cS0,C.cS1,C.cS2,C.cS3,C.cg7,C.cd3,C.cd4,C.cd6,C.cd8,C.cdd,C.cdi,C.cdj,C.cdp,C.cdq,C.cdo,C.cdr,C.cdn,C.cds,C.cdm,C.cdt,C.cdl,C.cdu,C.cdk,C.cdb,C.cda,C.cdc,C.cd9])
v(A.cM,[C.dNH,C.cj9,C.cTI,C.cU5,C.cUg,C.cUj,C.bX_,C.cg4,C.cg5,C.cg6,C.dI8,C.dIa,C.bWm])
v(A.Y,[C.a93,C.BC,C.Tt,C.afb,C.ahQ,C.a5c,C.Oe])
v(A.a7,[C.aN7,C.am4,C.am2,C.aoi,C.aoN,C.aoc,C.ahm])
u(C.aBE,A.DY)
u(C.afc,C.aoi)
u(C.aM1,C.aoN)
v(A.kp,[C.aG_,C.aJl])
u(C.aGR,C.aoc)
u(C.avI,G.yu)
w(C.aoi,A.er)
w(C.aoN,A.er)
w(C.aoc,A.er)})()
A.bE(b.typeUniverse,JSON.parse('{"a93":{"Y":[],"m":[]},"Tt":{"Y":[],"m":[]},"afb":{"Y":[],"m":[]},"ahQ":{"Y":[],"m":[]},"Db":{"bv":[]},"aN7":{"a7":["a93"]},"aBE":{"DY":["~"],"oI":["~"],"h8":["~"],"k5":["~"],"eT":["~"],"eT.T":"~","h8.T":"~"},"BC":{"Y":[],"m":[]},"am4":{"a7":["BC"]},"am2":{"a7":["Tt"]},"afc":{"a7":["afb"]},"aM1":{"a7":["ahQ"]},"aG_":{"b6":[]},"aJl":{"b6":[]},"a5c":{"Y":[],"m":[]},"Oe":{"Y":[],"m":[]},"aGR":{"a7":["a5c"]},"ahm":{"a7":["Oe"]},"avI":{"yu":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.K
return{G:w("MN"),l:w("MR"),I:w("rA"),u:w("xE"),c:w("pw"),V:w("q<bw>"),W:w("q<F>"),A:w("q<rA>"),Y:w("q<xE>"),R:w("q<fT>"),r:w("q<pw>"),X:w("q<aQ>"),E:w("q<L<c>>"),t:w("q<V<c,@>>"),T:w("q<uo>"),J:w("q<xX>"),v:w("q<fj>"),s:w("q<c>"),Z:w("q<k3>"),k:w("q<m8>"),p:w("q<m>"),n:w("q<U>"),a:w("q<a9<C>()>"),B:w("c8<a7<Y>>"),C:w("c8<q4<~>>"),b:w("L<pw>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),e:w("aa<c,c>"),w:w("d7"),_:w("uo"),K:w("Q"),g:w("aaz<Q?>"),d:w("J6"),F:w("qV"),m:w("aBv"),N:w("c"),o:w("yu"),L:w("aZ<v>"),O:w("z<c>"),U:w("R<c>"),h:w("bC<~>"),i:w("aT<~>"),q:w("ff"),y:w("C"),z:w("@"),S:w("o"),D:w("MR?"),M:w("L<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aAt=new C.MN(!1,null)
D.aAu=new C.MN(!0,null)
D.JG=new C.MN(!0,!0)
D.b3L=new A.O(16,10,16,6)
D.eiC=new A.E("Conversas passadas",null,An.Iw,null,null,null,null,null,null,null,null)
D.df0=new A.B(D.b3L,D.eiC,null)
D.aAD=new A.bV(B.a8,null,null,D.df0,null)
D.aGF=new A.aB(B.eK,B.eK,B.eK,AQ.RM)
D.aHG=new A.ay(0,240,0,1/0)
D.aHR=new A.ay(240,340,0,1/0)
D.ddy=new A.v(-14,0)
D.aKO=new A.bw(0,B.ap,B1.m3,D.ddy,36)
D.ddJ=new A.v(-4,0)
D.aL0=new A.bw(0,B.ap,Aq.Lp,D.ddJ,22)
D.cJK=w([D.aKO,D.aL0],x.V)
D.aIE=new A.u(B.L,null,null,null,D.cJK,null,B.k)
D.aII=new A.u(F.ev,null,null,null,null,null,B.k)
D.aJV=new A.u(F.ev,null,AN.W0,null,null,null,B.k)
D.aQu=new C.Db("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aQv=new C.Db(y.f)
D.aQw=new C.Db(y.g)
D.aQx=new C.Db("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aQy=new C.Db("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aRE=new A.F(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aVt=new A.F(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aVv=new A.F(1,0.1803921568627451,0.6196078431372549,0.3568627450980392,B.p)
D.b_f=new A.ih(0.55,0,0.85,0.36)
D.fg9=new C.aG_(null)
D.dNx=new A.ao(224,224)
D.b_t=new A.Ac(D.fg9,null,D.dNx,null,null)
D.b13=new A.hV(20,null,null,null,B.a0,null)
D.b1T=new A.b3(36e4)
D.a_f=new A.O(0,10,0,6)
D.b3F=new A.O(16,0,16,96)
D.b3S=new A.O(16,12,16,8)
D.b52=new A.O(20,16,12,4)
D.b64=new A.O(4,10,4,10)
D.b66=new A.O(4,2,0,2)
D.awY=new A.t(!0,B.f,null,null,null,null,17,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emK=new A.E("Fontes usadas",null,D.awY,null,null,null,null,null,null,null,null)
D.b7l=new A.aO(1,B.P,D.emK,null)
D.emv=new A.E("Praticar este tema",null,D.awY,null,null,null,null,null,null,null,null)
D.b89=new A.aO(1,B.P,D.emv,null)
D.elY=new A.E("Chat Jur\xeddico",null,Az.Iy,null,null,null,null,null,null,null,null)
D.b8n=new A.aO(1,B.P,D.elY,null)
D.bpm=new A.ag(985182,"MaterialIcons",!1)
D.boD=new A.ag(62441,"MaterialIcons",!1)
D.bqg=new A.a4(D.boD,18,null,null,null,null)
D.bqr=new A.a4(O.DV,14,B.o,null,null,null)
D.bqy=new A.a4(B_.nr,26,B.a2,null,null,null)
D.br9=new A.a4(B.aK,18,null,null,null,null)
D.a32=new A.a4(B0.oW,null,null,null,null,null)
D.brT=new A.a4(O.DV,14,B.a2,null,null,null)
D.bs9=new A.a4(B.cN,18,B.a2,null,null,null)
D.bmD=new A.ag(57648,"MaterialIcons",!1)
D.btV=new A.a4(D.bmD,28,null,null,null,null)
D.btY=new A.a4(AB.O0,16,null,null,null,null)
D.bu3=new A.a4(AS.a26,18,null,null,null,null)
D.bue=new A.a4(B.ft,null,B.o,null,null,null)
D.a2d=new A.ag(61562,"MaterialIcons",!1)
D.bux=new A.a4(D.a2d,null,B.o,null,null,null)
D.bot=new A.ag(62126,"MaterialIcons",!1)
D.bvt=new A.a4(D.bot,null,null,null,null,null)
D.bvA=new A.a4(Aa.hp,18,B.a2,null,null,null)
D.bwg=new A.a4(B.aK,null,B.o,null,null,null)
D.bwj=new A.a4(D.a2d,18,null,null,null,null)
D.bwE=new A.a4(B.cN,12,B.a2,null,null,null)
D.byZ=new A.fM(null,null,null,"Tema",I.AF,null,null,null,null,null,null,"Ex.: boa-f\xe9 objetiva",null,I.AF,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,B.L,null,null,null,null,null,null,null,Ai.vM,!0,null,null,null,null,null)
D.dEG=new A.dS(["STF",0,0,4.6,X.cp])
D.dF9=new A.dS(["Jurisprud\xeancia",45,0.7,5.2,B.h0])
D.dFi=new A.dS(["STJ",90,1.4,4.8,B.bU])
D.dF_=new A.dS(["Leis",135,2.1,4.4,V.bC])
D.dF7=new A.dS(["S\xfamulas",180,2.8,5,A4.i4])
D.dF2=new A.dS(["Constitui\xe7\xe3o",225,3.5,5.4,B.dn])
D.dFm=new A.dS(["Doutrina",270,4.2,4.7,Ah.j9])
D.dF0=new A.dS(["Precedentes",315,4.9,5.1,A5.cT])
D.c02=w([D.dEG,D.dF9,D.dFi,D.dF_,D.dF7,D.dF2,D.dFm,D.dF0],A.K("q<+(c,U,U,U,F)>"))
D.c2H=w([5,10,20],A.K("q<o>"))
D.c2N=w(["f\xe1cil","m\xe9dia","dif\xedcil"],x.s)
D.dF6=new A.dS([B.dg,22,0.35,4.1,E.iA])
D.dF8=new A.dS([B.eA,67,1.05,4.7,E.iC])
D.dEL=new A.dS([B.fs,112,1.75,5,X.cp])
D.dFh=new A.dS([B.bW,157,2.45,4.4,B.bs])
D.dF5=new A.dS([B.aK,202,3.15,4.9,V.bC])
D.dEO=new A.dS([B.en,247,3.85,4.6,A4.i4])
D.dFj=new A.dS([B.nw,292,4.55,5.2,B.h0])
D.dEV=new A.dS([B.ft,337,5.25,4.8,A5.cT])
D.cdq=w([D.dF6,D.dF8,D.dEL,D.dFh,D.dF5,D.dEO,D.dFj,D.dEV],A.K("q<+(ag,U,U,U,F)>"))
D.cnu=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.co3=w([0,0.34,0.6,0.82],x.n)
D.ctX=w([],A.K("q<ph>"))
D.FB=w([],x.Y)
D.abV=w([],x.r)
D.Q5=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.Q6=w(["tema_central","assunto","disciplina","enunciado"],x.s)
D.dwu=new A.X("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.dw7=new A.X("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dy_=new A.X("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.cHC=w([D.dwu,D.dw7,D.dy_],A.K("q<+(c,c)>"))
D.Qe=w(["tema","subtema","area","pergunta"],x.s)
D.cQL=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.Uf=new A.t(!0,B.a2,null,null,null,null,null,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enz=new A.E("Esta resposta n\xe3o trouxe fonte externa consultada. Abaixo est\xe1 s\xf3 a base legal citada no texto.",null,D.Uf,null,null,null,null,null,null,null,null)
D.dek=new A.B(B.ce,D.enz,null)
D.d54=new Ar.DN(B.cu,"Ouvindo no Chat Jur\xeddico",null)
D.df1=new A.B(AZ.kp,D.d54,null)
D.e9o=new A.E("Sem conversas ainda.",null,B.bM,null,null,null,null,null,null,null,null)
D.dfy=new A.B(AD.Mx,D.e9o,null)
D.aXd=new A.F(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.p)
D.aUs=new A.F(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.p)
D.c5M=w([B.C,D.aXd,D.aUs],x.W)
D.cm8=w([0,0.72,1],x.n)
D.dsN=new A.kx(B.w,0.5,B.Q,null,0,D.c5M,D.cm8,null)
D.dAl=new A.aG(0.82,0.35,0.1)
D.dBZ=new A.aG(0.55,0.25,0.2)
D.dCF=new A.aG(1,0.45,0)
D.dDM=new A.d0([-2.55,1.45,0.52,2.2])
D.dDP=new A.d0([0.55,1.45,0.52,2.2])
D.dDR=new A.d0(["pdf",B.bW,"PDF","Anexar documento"])
D.bnv=new A.ag(61214,"MaterialIcons",!1)
D.dE5=new A.d0(["camera",D.bnv,"C\xe2mera","Tirar foto"])
D.dEn=new A.d0([-0.75,0.72,0.2,1.4])
D.dEv=new A.d0([2.35,0.72,0.2,1.4])
D.dHu=new A.fu("/chat-juridico",null)
D.bxt=new A.a4(AI.NU,14,B.o,null,null,null)
D.ebp=new A.E("An\xe1lise em tempo real",null,A3.wt,null,null,null,B.x,null,1,null,null)
D.b9K=new A.bU(1,B.al,D.ebp,null)
D.ccK=w([D.bxt,B.O,D.b9K],x.p)
D.dIB=new A.aU(B.E,B.d,B.F,B.j,null,B.i,null,0,D.ccK,null)
D.d7f={o:0,a:1,os:2,as:3,de:4,da:5,do:6,das:7,dos:8,e:9,em:10,no:11,na:12,nos:13,nas:14,que:15,qual:16,quais:17,como:18,por:19,para:20,com:21,sem:22,sobre:23,explique:24,explica:25,diferenca:26,entre:27,funciona:28,sao:29,"\xe9":30,um:31,uma:32,ao:33,aos:34,se:35,me:36}
D.dLH=new A.c5(D.d7f,37,A.K("c5<c>"))
D.atm=new A.ao(0,46)
D.dNS=new A.ao(72,72)
D.dOP=new A.ac(20,20,Aw.Kw,null)
D.eeQ=new A.E("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dPH=new A.ef(D.eeQ,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.ecC=new A.E("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dQm=new A.ef(D.ecC,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dRe=new G.QB(B.A,B.A,B.A,B.A,B.bq,B.A,B.cJ)
D.e_a=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avW=new A.t(!0,B.f,null,null,null,null,null,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e22=new A.t(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4b=new A.t(!0,B.a2,null,null,null,null,null,B.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5W=new A.t(!0,null,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6H=new A.t(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb6=new A.E("Virar card",null,null,null,null,null,null,null,null,null,null)
D.efi=new A.E("Praticar",null,null,null,null,null,null,null,null,null,null)
D.eil=new A.E("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.ejH=new A.E("Nenhuma base legal foi citada nesta resposta.",null,H.bT,null,null,null,null,null,null,null,null)
D.ekc=new A.E("Personalizar...",null,B2.t8,null,null,null,null,null,null,null,null)
D.e2S=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,23,B.ao,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emW=new A.E("Como posso ajudar hoje?",null,D.e2S,B.I,null,null,null,null,null,null,null)
D.f4_=new A.z("chat-juridico-voltar",x.O)
D.f4x=new A.z("chat-juridico-horizonte-eventos",x.O)
D.f8C=new A.z("chat-juridico-buraco-negro",x.O)
D.f8I=new A.z("chat-praticar-tema",x.O)
D.ayO=new A.z("chat-juridico-microfone",x.O)
D.f91=new A.z("chat-juridico-campo",x.O)
D.f9Q=new A.z("chat-anexo-disparar",x.O)
D.fal=new A.z("chat-menu-conversas",x.O)
D.fbo=new A.z("chat-juridico-tela-dedicada",x.O)
D.fbU=new A.z("chat-nova-conversa",x.O)
D.fcA=new A.z("chat-analise-tempo-real-selo",x.O)
D.fcI=new A.z("chat-praticar-salvar",x.O)
D.fd4=new A.z("chat-juridico-enviar",x.O)
D.fdu=new A.z("chat-praticar-gerar",x.O)
D.fdF=new A.z("chat-praticar",x.O)
D.fgS=new C.afb(null)
D.fkq=new C.ahQ(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eZj","ehu",()=>A.T("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["kUUNNnAFOE7waU2zdAWhgT6dhic="]=a.current})($__dart_deferred_initializers__);