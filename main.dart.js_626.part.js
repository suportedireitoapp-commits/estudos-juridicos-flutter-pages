((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,A0,A1,N,Ai,Aj,Ak,O,Al,A2,A3,Am,An,Ao,Ap,Aq,Ar,P,As,H,At,Au,Av,Aw,Ax,I,Q,Ay,R,K,Az,AA,AB,AC,AD,A4,AE,A5,AF,AG,AH,A6,AI,S,T,U,AJ,AK,AL,A7,AM,G,A8,AN,AO,C={
av9(d){if(d.length===0)return d
return A.h5(d,A.U("[A-Za-z]+",!0,!1,!1,!1),new C.e0y(),null)},
eG8(d){var w,v,u,t,s=null
if(typeof d=="string"&&B.b.q(d).length!==0)return new C.yh(B.b.q(d),s)
if(x.f.b(d)){w=J.S(d)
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
return new C.yh(w,t.length===0?s:t)}return s},
auS(d,e){return C.f1H(d,e)},
f1H(c3,c4){var w=0,v=A.m(x.bX),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$auS=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:c2=$.b5().b
c2===$&&A.e()
q=c2.gaO().e.a
if(q==null)throw A.y(D.aSe)
c2=c3.length
a6=c2>12?B.c.ft(c3,c2-12):c3
c2=x.N
a7=x.z
a8=x.X
a9=A.a([A.a6(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\nAn\xe1lise em tempo real sempre ligada: use informa\xe7\xf5es jur\xeddicas atualizadas e jurisprud\xeancia recente quando forem pertinentes, sem inventar julgado, s\xfamula ou fonte.\nREGRAS DE ESTILO E FORMATO:\n- Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, por exemplo subtra\xe7\xe3o, viol\xeancia, amea\xe7a, c\xf3digo, n\xfamero, dispon\xedvel e \xe9. Nunca responda sem acentos, mesmo se a pergunta ou o hist\xf3rico vierem sem acentos.\n- Nunca use negrito, nem com ** nem com __. Corpo e t\xedtulos em peso normal.\n- Organize em blocos curtos com estes t\xedtulos, nesta ordem, omitindo bloco que n\xe3o se aplicar: ## Resposta direta, ## Fundamento legal, ## Tabela, ## Exemplo pr\xe1tico, ## Pegadinha, ## Resumo para guardar, ## Base legal e fontes.\n- Resposta direta com no m\xe1ximo 3 frases. Fundamento legal cita artigo e lei com exatid\xe3o. Tabela s\xf3 quando comparar ou listar requisitos, em Markdown GFM, cada linha em sua pr\xf3pria linha, c\xe9lulas curtas. Exemplo pr\xe1tico concreto e curto. Pegadinha s\xf3 confus\xe3o real comum. Resumo para guardar em 1 frase.\n- Em Base legal e fontes liste s\xf3 artigos, leis e refer\xeancias oficiais realmente usados, com link oficial quando souber o endere\xe7o exato. N\xe3o invente fonte consultada."],c2,a7)],a8)
for(b0=a6.length,b1=0;b1<a6.length;a6.length===b0||(0,A.J)(a6),++b1){b2=a6[b1]
b3=b2.r
b4=b2.b
if(b3!=null){b5=b2.c
b6=b3.c
a9.push(A.a6(["role",b4,"content",A.a([A.a6(["type","text","text",b5.length===0?"[Arquivo Anexado: "+b6+"]":b5+"\n\n[Arquivo Anexado: "+b6+"]"],c2,c2),C.etw(b3)],a8)],c2,a7))}else a9.push(A.a6(["role",b4,"content",b2.c],c2,a7))}p=a9
b7=A.avi()
o=b7==null?new A.AB(A.a([],x.b)):b7
t=3
b8=A.aH0("POST",A.dh("https://api-estudos.direitoprime.com.br/functions/v1/assistente-juridica",0,null))
b8.r.v(0,A.a6(["Content-Type","application/json","apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3NTUxMjk0LCJleHAiOjIxMTI5MTEyOTR9.b0n8MAeImj4L33wzi7E4eNGkjAhlVZg0PnIcRTIKcaI","Authorization","Bearer "+q.c],c2,c2))
n=A.ci(Aa.dVZ(p,"chat"),c2,a7)
J.bv(n,"stream",!0)
b8.swm(0,B.R.bn(n,null))
m=b8
w=6
return A.b(J.edw(o,m).aH(0,Ao.Do),$async$auS)
case 6:l=c7
if(l.b===403)throw A.y(D.aSh)
if(l.b===429)throw A.y(D.aSg)
if(l.b>=400)throw A.y(D.aSf)
k=""
j=""
n=l.w
n=new A.vC(A.cu(B.oo.pE(n),"stream",x.K))
t=7
c2=x.f,a7=x.j
case 10:w=12
return A.b(n.t(),$async$auS)
case 12:if(!c7){w=11
break}i=n.gC(0)
j=J.b7J(j,i)
a8=j
a9=J.S(a8)
b0=a9.gD(a8)
if(0>b0)A.az(A.fL(0,0,a9.gD(a8),null,null))
if(!A.dn(a8,"data:",0)){w=10
break}h=J.NJ(j,"\n")
j=J.edv(h)
for(a8=h,a9=a8.length,b1=0;b1<a8.length;a8.length===a9||(0,A.J)(a8),++b1){g=a8[b1]
f=J.xM(g)
if(!J.xL(f,"data:"))continue
e=B.b.q(J.a5B(f,5))
if(J.D(e,"[DONE]")||J.aq(e)===0)continue
try{d=B.R.bx(0,e,null)
if(c2.b(d)){a0=J.w(d,"choices")
if(a7.b(a0)&&J.ch(a0)&&c2.b(J.eL(a0))){b9=J.w(c2.a(J.eL(a0)),"delta")
a1=b9==null?J.w(c2.a(J.eL(a0)),"message"):b9
if(c2.b(a1)){b0=J.w(a1,"content")
a2=A.n(b0==null?"":b0)
if(J.aq(a2)!==0){k=J.b7J(k,a2)
c4.$1(C.av9(k))}}}}}catch(c5){}}w=10
break
case 11:r.push(9)
w=8
break
case 7:r=[3]
case 8:t=3
w=13
return A.b(n.V(0),$async$auS)
case 13:w=r.pop()
break
case 9:if(J.xM(k).length===0&&J.xM(j).length!==0){try{a3=B.R.bx(0,j,null)
n=x.f
if(n.b(a3)){a4=J.w(a3,"choices")
if(x.j.b(a4)&&J.ch(a4)&&n.b(J.eL(a4))){a5=J.w(n.a(J.eL(a4)),"message")
if(n.b(a5)){n=J.w(a5,"content")
k=A.n(n==null?"":n)}}if(J.aq(k)===0){n=J.w(a3,"reply")
if(n==null)n=J.w(a3,"answer")
if(n==null)n=J.w(a3,"text")
k=A.n(n==null?"":n)}}}catch(c5){c1=j
k=c1}if(J.xM(k).length!==0)c4.$1(C.av9(J.xM(k)))}if(J.xM(k).length===0)throw A.y(D.aSd)
n=C.av9(J.xM(k))
u=new C.aH4(n,D.G5)
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
J.a5z(o)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$auS,v)},
et6(d){var w,v=B.c.gam(d.toLowerCase().split("."))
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
etw(d){var w,v=d.a
if(B.b.S(v,"image/")){w=x.N
return A.a6(["type","image_url","image_url",A.a6(["url","data:"+v+";base64,"+d.b],w,w)],w,x.z)}if(B.b.S(v,"audio/")){v=B.c.gam(v.split("/"))
w=x.N
return A.a6(["type","input_audio","input_audio",A.a6(["data",d.b,"format",A.a5(v,"mpeg","mp3")],w,w)],w,x.z)}w=x.N
return A.a6(["type","file","file",A.a6(["filename",d.c,"file_data","data:"+v+";base64,"+d.b],w,w)],w,x.z)},
f5W(d,e){var w,v,u=A.U("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).br(d),t=A.U("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).br(d),s=u==null?null:u.b[1],r=B.b.q(s==null?B.c.gN(d.split("\n")):s)
if(t==null)w=D.QX
else{s=new A.ab(A.a(t.b[1].split("|"),x.s),new C.e0i(),x.e).bK(0,new C.e0j())
s=A.k8(s,4,s.$ti.i("L.E"))
w=A.I(s,A.N(s).i("L.E"))}if(r.length===0)s=B.b.S(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else s=C.av9(r)
if(w.length===0)v=D.QX
else{v=A.a2(w).i("ab<1,c>")
v=A.I(new A.ab(w,C.f0i(),v),v.i("at.E"))}return new C.K8(!1,s,v)},
eHI(d){var w,v,u,t,s,r,q,p,o,n=null,m="user"
if(!x.f.b(d))return n
w=J.S(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return n
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.ag(s);v.t();){r=C.eG8(v.gC(v))
if(r!=null)t.push(r)}v=J.D(w.h(d,"role"),m)
q=w.h(d,"id")
q=A.n(q==null?"":q)
p=J.D(w.h(d,"role"),m)?m:"assistant"
v=!v?C.av9(u):u
o=A.c9(w.h(d,"createdAt"))
o=o==null?n:B.k.aa(o)
if(o==null)o=0
w=w.h(d,"attachmentName")
return new C.uX(q,p,v,o,t,n,n,w==null?n:J.a0(w))},
eDt(d){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=A.a([],x.T)
v=J.S(d)
u=v.h(d,"messages")
if(x.j.b(u))for(t=J.ag(u);t.t();){s=C.eHI(t.gC(t))
if(s!=null)w.push(s)}if(w.length===0)return null
t=v.h(d,"id")
t=A.n(t==null?"":t)
r=v.h(d,"title")
r=A.n(r==null?"Conversa":r)
v=A.c9(v.h(d,"updatedAt"))
v=v==null?null:B.k.aa(v)
return new C.ta(t,r,w,v==null?0:v)},
dST(d){return C.eZF(d)},
eZF(a2){var w=0,v=A.m(x.bj),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dST=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dSU(a2)
a0=$.b5().b
a0===$&&A.e()
r=a0
q=r.gaO().e.a
if(q==null){u=d.$0()
w=1
break}p=B.b.S(a2.a,"image/")?"Identifique em 1 frase curta o que aparece nesta foto/documento e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: a\xe7\xe3o 1 | a\xe7\xe3o 2 | a\xe7\xe3o 3 | a\xe7\xe3o 4":"Analise brevemente este documento ("+a2.c+") em 1 frase curta e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: Fazer resumo | An\xe1lise jur\xeddica | Pontos de aten\xe7\xe3o | Explicar em linguagem simples"
t=4
a0=r.ax
a0===$&&A.e()
h=x.N
g=A.a6(["Authorization","Bearer "+q.c],h,h)
f=x.X
w=7
return A.b(a0.kw("assistente-juridica",Aa.dVZ(A.a([A.a6(["role","user","content",A.a([A.a6(["type","text","text",p],h,h),C.etw(a2)],f)],h,x.z)],f),"chat_anexo"),g).aH(0,B.nE),$async$dST)
case 7:o=a5
n=o.a
if(typeof n=="string")try{n=B.R.bx(0,n,null)}catch(a3){m=A.a3(a3)
l=A.al(a3)}k=""
a0=x.f
if(a0.b(n)){j=J.w(n,"choices")
if(x.j.b(j)&&J.ch(j)&&a0.b(J.eL(j))){i=J.w(a0.a(J.eL(j)),"message")
if(a0.b(i)){a0=J.w(i,"content")
k=B.b.q(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=J.w(n,"reply")
if(a0==null)a0=J.w(n,"answer")
if(a0==null)a0=J.w(n,"text")
k=B.b.q(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=d.$0()
u=a0
w=1
break}a0=C.f5W(k,a2)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dST,v)},
NE(){var w=0,v=A.m(x.B),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$NE=A.i(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.b5().b
h===$&&A.e()
r=h
h=r.gaO().e.a
q=h==null?null:h.r
if(q==null){u=D.aBR
w=1
break}if(A.ua(q.z)){u=D.Kg
w=1
break}t=4
h={}
p=null
t=8
w=11
return A.b(r.a3("profiles").aB(0,"is_premium, plano").ab("id",q.a).ev().aH(0,B.bf),$async$NE)
case 11:p=a0
t=4
w=10
break
case 8:t=7
g=s.pop()
k=r.a3("profiles").aB(0,"is_premium")
w=12
return A.b(k.ab("id",q.a).ev().aH(0,B.bf),$async$NE)
case 12:p=a0
w=10
break
case 7:w=4
break
case 10:k=q.z
j=p
j=A.e2f(j==null?null:J.w(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.w(i,"plano")
i=i==null?null:J.a0(i)}if(A.ua(k)||j||A.eaY(i)){u=D.Kg
w=1
break}o=new A.aN(Date.now(),0,!1).d4().cd()
k=h.a=!1
n=new C.e2g(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",B.Fv),$async$NE)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",B.FN),$async$NE)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cYA),$async$NE)
case 19:case 17:case 14:m=a0
if(m){u=D.Kg
w=1
break}h=h.a?null:k
u=new C.NN(!0,h)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=D.aBS
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$NE,v)},
eKH(d,e,f){var w=null,v=e?B.Z:B.nD,u=e?B.Z:D.b4R,t=A.a([],x.m),s=$.bc,r=x.d4,q=x.h,p=A.nI(B.hq),o=A.a([],x.J),n=$.aA(),m=$.bc
return new C.aHf(new C.bJh(d),new C.bJi(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.as(x.g),new A.cg(w,x.C),new A.cg(w,x.Q),new A.rj(),w,0,new A.bJ(new A.b1(s,r),q),p,o,w,f,new A.dR(w,n),new A.bJ(new A.b1(m,r),q),new A.bJ(new A.b1(m,r),q))},
eZm(d,e,f){return A.af(d,!0).al(C.eKH(new C.dSf(f,e),A.ad(d,B.ak,x.w).w.ax,D.dPN))},
ekk(d,e,f){return new C.Co(f,e,d,null)},
e0y:function e0y(){},
yh:function yh(d,e){this.a=d
this.b=e},
NS:function NS(d,e,f){this.a=d
this.b=e
this.c=f},
K8:function K8(d,e,f){this.a=d
this.b=e
this.c=f},
e0i:function e0i(){},
e0j:function e0j(){},
uX:function uX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bwy:function bwy(){},
ta:function ta(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfU:function bfU(){},
aH4:function aH4(d,e){this.a=d
this.b=e},
NN:function NN(d,e){this.a=d
this.b=e},
E1:function E1(d){this.a=d},
dSU:function dSU(d){this.a=d},
e2g:function e2g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
abl:function abl(d,e){this.c=d
this.a=e},
aTO:function aTO(d){this.d=d
this.c=this.a=null},
cuu:function cuu(d,e){this.a=d
this.b=e},
cuv:function cuv(d,e){this.a=d
this.b=e},
cut:function cut(){},
cuw:function cuw(){},
cux:function cux(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aHf:function aHf(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.hx=d
_.lA=e
_.l_=f
_.mM=g
_.m9=h
_.eZ=i
_.bO=j
_.bo=k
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
_.jK$=u
_.nF$=v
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
bJh:function bJh(d){this.a=d},
bJi:function bJi(d){this.a=d},
dSf:function dSf(d,e){this.a=d
this.b=e},
Co:function Co(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apt:function apt(d,e,f,g,h){var _=this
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
d6j:function d6j(d,e){this.a=d
this.b=e},
d6h:function d6h(){},
d6i:function d6i(d,e){this.a=d
this.b=e},
d6U:function d6U(d){this.a=d},
d6V:function d6V(){},
d6l:function d6l(d){this.a=d},
d6P:function d6P(d){this.a=d},
d5P:function d5P(d,e){this.a=d
this.b=e},
d6r:function d6r(d,e){this.a=d
this.b=e},
d6q:function d6q(d){this.a=d},
d6s:function d6s(){},
d6z:function d6z(d,e,f){this.a=d
this.b=e
this.c=f},
d6A:function d6A(){},
d6E:function d6E(d,e){this.a=d
this.b=e},
d6G:function d6G(d,e,f){this.a=d
this.b=e
this.c=f},
d6F:function d6F(d){this.a=d},
d6B:function d6B(d,e,f){this.a=d
this.b=e
this.c=f},
d6y:function d6y(d){this.a=d},
d6C:function d6C(d,e,f){this.a=d
this.b=e
this.c=f},
d6D:function d6D(d){this.a=d},
d5Z:function d5Z(d){this.a=d},
d5Y:function d5Y(d,e,f){this.a=d
this.b=e
this.c=f},
d6m:function d6m(d,e){this.a=d
this.b=e},
d6n:function d6n(d,e){this.a=d
this.b=e},
d6x:function d6x(d){this.a=d},
d6I:function d6I(d){this.a=d},
d6J:function d6J(d,e,f){this.a=d
this.b=e
this.c=f},
d6M:function d6M(d){this.a=d},
d6L:function d6L(d){this.a=d},
d6K:function d6K(d){this.a=d},
d6H:function d6H(d){this.a=d},
d6N:function d6N(d){this.a=d},
d6O:function d6O(d){this.a=d},
d6S:function d6S(d,e){this.a=d
this.b=e},
d6T:function d6T(d,e){this.a=d
this.b=e},
d6R:function d6R(d,e){this.a=d
this.b=e},
d6Q:function d6Q(d,e,f){this.a=d
this.b=e
this.c=f},
d5V:function d5V(){},
d5U:function d5U(d){this.a=d},
d5T:function d5T(d){this.a=d},
d6k:function d6k(){},
d6W:function d6W(d){this.a=d},
d64:function d64(d,e){this.a=d
this.b=e},
d6p:function d6p(d,e){this.a=d
this.b=e},
d6o:function d6o(d,e){this.a=d
this.b=e},
d60:function d60(d,e){this.a=d
this.b=e},
d61:function d61(d,e){this.a=d
this.b=e},
d62:function d62(d){this.a=d},
d6_:function d6_(d){this.a=d},
d63:function d63(d,e){this.a=d
this.b=e},
d6t:function d6t(){},
d6u:function d6u(){},
d6v:function d6v(){},
d6w:function d6w(d){this.a=d},
d5W:function d5W(d){this.a=d},
d5X:function d5X(d,e,f){this.a=d
this.b=e
this.c=f},
d5S:function d5S(d,e){this.a=d
this.b=e},
d5Q:function d5Q(d){this.a=d},
d5R:function d5R(d){this.a=d},
d6a:function d6a(d){this.a=d},
d69:function d69(d){this.a=d},
d6b:function d6b(d,e){this.a=d
this.b=e},
d68:function d68(d,e){this.a=d
this.b=e},
d6c:function d6c(d){this.a=d},
d67:function d67(d){this.a=d},
d6d:function d6d(d){this.a=d},
d66:function d66(d){this.a=d},
d6e:function d6e(d){this.a=d},
d65:function d65(){},
d6f:function d6f(d){this.a=d},
d6g:function d6g(d){this.a=d},
UL:function UL(d,e){this.c=d
this.a=e},
apr:function apr(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
d4s:function d4s(){},
d4t:function d4t(d){this.a=d},
d4u:function d4u(d,e){this.a=d
this.b=e},
d4v:function d4v(d){this.a=d},
d4w:function d4w(d){this.a=d},
d4x:function d4x(d){this.a=d},
d4y:function d4y(d){this.a=d},
d4z:function d4z(d){this.a=d},
aif:function aif(d){this.a=d},
aig:function aig(d,e){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=!1
_.cr$=d
_.az$=e
_.c=_.a=null},
c53:function c53(d,e){this.a=d
this.b=e},
c51:function c51(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c52:function c52(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
al2:function al2(d){this.a=d},
aSx:function aSx(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.cr$=d
_.az$=e
_.c=_.a=null},
cqS:function cqS(d){this.a=d},
cqR:function cqR(d){this.a=d},
cqO:function cqO(d){this.a=d},
cqP:function cqP(d){this.a=d},
cqQ:function cqQ(d,e){this.a=d
this.b=e},
aLM:function aLM(d){this.a=d},
c29:function c29(){},
aPt:function aPt(d,e,f){this.b=d
this.c=e
this.a=f},
arY:function arY(){},
asD:function asD(){},
eh_(d){var w,v,u,t,s,r,q,p,o,n="flashcard"
if(!x.f.b(d))return null
w=J.S(d)
v=w.h(d,"pergunta")
u=B.b.q(A.n(v==null?"":v))
if(u.length===0)return null
v=w.h(d,"id")
v=A.n(v==null?"":v)
t=J.D(w.h(d,"tipo"),n)?n:"questao"
s=A.a([],x.s)
r=x.aL.a(w.h(d,"alternativas"))
r=J.ag(r==null?B.d5:r)
while(r.t()){q=r.gC(r)
if(B.b.q(A.n(q)).length!==0)s.push(B.b.q(A.n(q)))}r=A.c9(w.h(d,"gabarito"))
r=r==null?null:B.k.aa(r)
if(r==null)r=-1
p=w.h(d,"resposta")
p=A.n(p==null?"":p)
o=w.h(d,"explicacao")
o=A.n(o==null?"":o)
w=w.h(d,"tema")
return new C.q1(v,t,u,s,r,p,o,A.n(w==null?"":w))},
b5u(d){var w,v=A.U("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a5(d.toLowerCase(),v,"a")
w=A.U("[\xe9\xea]",!0,!1,!1,!1)
v=A.a5(v,w,"e")
v=A.a5(v,"\xed","i")
w=A.U("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a5(v,w,"o")
v=A.a5(v,"\xfa","u")
return A.a5(v,"\xe7","c")},
f91(d){var w,v,u,t,s=A.a([],x.s)
for(w=B.b.dv(C.b5u(d),A.U("[^a-z0-9]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
if(t.length<2||D.dU2.k(0,t))continue
if(!B.c.k(s,t))s.push(t)}return A.bV(s,0,A.cu(5,"count",x.S),x.N).bv(0)},
dQJ(d,e,f){var w,v,u,t,s=C.b5u(new A.ab(f,new C.dQK(d),A.a2(f).i("ab<1,c>")).a5(0," "))
for(w=e.length,v=0,u=0;u<e.length;e.length===w||(0,A.J)(e),++u){t=e[u]
if(A.dn(s,t,0))++v}return v},
b6G(d,e,f,g,h){return C.f2R(d,e,f,g,h)},
f2R(c1,c2,c3,c4,c5){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$b6G=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:b8=C.f91(c5)
if(b8.length===0){u=D.adq
w=1
break}g=$.b5().b
g===$&&A.e()
r=g
f=A.a([],x.r)
e=c4&&c2?B.k.es(c3/2):c3
w=c4?3:4
break
case 3:g=x.N
q=A.K(g,x.P)
d=b8.length,a0=x.z,a1=0
case 5:if(!(a1<b8.length)){w=7
break}p=b8[a1]
a2=0
case 8:if(!(a2<4)){w=10
break}o=D.QY[a2]
t=12
a3=r.a3("questoes").aB(0,"id,disciplina,assunto,tema_central,nivel,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,correct_comment,base_legal")
a4=A.a5(p,"\\","\\\\")
a4=A.a5(a4,"%","\\%")
a4=a3.f6(a3.f9(o,"ilike."+("%"+A.a5(a4,"_","\\_")+"%")))
w=15
return A.b(new A.lu(a4.a,a4.b,A.hp("supabase.postgrest"),a3.$ti).bH(60).aH(0,B.f1),$async$b6G)
case 15:n=c7
for(a3=J.ag(n);a3.t();){m=a3.gC(a3)
J.bv(q,A.n(J.w(m,"id")),A.bX(m,g,a0))}t=2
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
case 10:case 6:b8.length===d||(0,A.J)(b8),++a1
w=5
break
case 7:g=q
d=A.N(g).i("bs<2>")
a6=A.I(new A.bs(g,d),d.i("L.E"))
B.c.bh(a6,new C.dXz(c1,b8))
for(g=A.bV(a6,0,A.cu(e,"count",x.S),A.a2(a6).c),d=g.$ti,g=new A.b9(g,g.gD(0),d.i("b9<at.E>")),a0=x.U,a3=x.s,d=d.i("at.E");g.t();){a4=g.d
if(a4==null)a4=d.a(a4)
a7=A.a([],a3)
for(a8=J.S(a4),a1=0;a1<5;++a1){a9="alt_"+Ba.Q1[a1]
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
b3=new A.V(b3,new C.dXA(),a0).a5(0,"\n")
b4=a8.h(a4,"tema_central")
a4=b4==null?a8.h(a4,"assunto"):b4
f.push(new C.q1(a9,"questao",b0,a7,b2,"",b3,A.n(a4==null?c5:a4)))}case 4:w=c2?16:17
break
case 16:g=x.N
l=A.K(g,x.P)
d=b8.length,a0=x.z,a1=0
case 18:if(!(a1<b8.length)){w=20
break}k=b8[a1]
a2=0
case 21:if(!(a2<4)){w=23
break}j=D.R5[a2]
t=25
a3=r.a3("flashcards_cards").aB(0,"id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica")
a4=A.a5(k,"\\","\\\\")
a4=A.a5(a4,"%","\\%")
a4=a3.f6(a3.f9(j,"ilike."+("%"+A.a5(a4,"_","\\_")+"%")))
w=28
return A.b(new A.lu(a4.a,a4.b,A.hp("supabase.postgrest"),a3.$ti).bH(60).aH(0,B.f1),$async$b6G)
case 28:i=c7
for(a3=J.ag(i);a3.t();){h=a3.gC(a3)
J.bv(l,A.n(J.w(h,"id")),A.bX(h,g,a0))}t=2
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
case 23:case 19:b8.length===d||(0,A.J)(b8),++a1
w=18
break
case 20:g=l
d=A.N(g).i("bs<2>")
b5=A.I(new A.bs(g,d),d.i("L.E"))
B.c.bh(b5,new C.dXB(b8))
for(g=A.bV(b5,0,A.cu(e,"count",x.S),A.a2(b5).c),d=g.$ti,g=new A.b9(g,g.gD(0),d.i("b9<at.E>")),a0=x.s,d=d.i("at.E");g.t();){a3=g.d
if(a3==null)a3=d.a(a3)
a4=J.S(a3)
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
a8=B.c.a5(a8,"\n")
a3=a4.h(a3,"tema")
f.push(new C.q1(a7,"flashcard",b6,B.u,-1,b7,a8,A.n(a3==null?c5:a3)))}case 17:u=A.bV(f,0,A.cu(c3,"count",x.S),x.c).bv(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6G,v)},
q1:function q1(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dQK:function dQK(d){this.a=d},
dXz:function dXz(d,e){this.a=d
this.b=e},
dXC:function dXC(d){this.a=d},
dXA:function dXA(){},
dXB:function dXB(d){this.a=d},
a71:function a71(d,e){this.c=d
this.a=e},
aMR:function aMR(d,e){var _=this
_.d=$
_.cr$=d
_.az$=e
_.c=_.a=null},
c4o:function c4o(d){this.a=d},
Pg:function Pg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akx:function akx(d,e,f){var _=this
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
cmT:function cmT(d){this.a=d},
cmU:function cmU(d){this.a=d},
cmV:function cmV(){},
cmW:function cmW(d,e){this.a=d
this.b=e},
cmX:function cmX(d){this.a=d},
cn1:function cn1(d){this.a=d},
cn2:function cn2(){},
cn3:function cn3(){},
cn4:function cn4(){},
cn5:function cn5(){},
cn6:function cn6(d){this.a=d},
cn7:function cn7(d){this.a=d},
cmS:function cmS(d){this.a=d},
cnd:function cnd(d){this.a=d},
cne:function cne(d){this.a=d},
cnc:function cnc(d){this.a=d},
cnf:function cnf(d){this.a=d},
cnb:function cnb(d){this.a=d},
cng:function cng(d){this.a=d},
cna:function cna(d){this.a=d},
cnh:function cnh(d,e){this.a=d
this.b=e},
cn9:function cn9(d,e){this.a=d
this.b=e},
cni:function cni(d,e){this.a=d
this.b=e},
cn8:function cn8(d,e){this.a=d
this.b=e},
cn_:function cn_(d,e,f){this.a=d
this.b=e
this.c=f},
cmZ:function cmZ(d,e,f){this.a=d
this.b=e
this.c=f},
cn0:function cn0(d,e){this.a=d
this.b=e},
cmY:function cmY(d,e){this.a=d
this.b=e},
arS:function arS(){},
a96:function a96(d,e){this.a=d
this.b=e},
aA3:function aA3(d,e,f){this.a=d
this.b=e
this.c=f},
bkL:function bkL(d,e){this.a=d
this.b=e},
aA5:function aA5(d,e,f){this.c=d
this.d=e
this.a=f},
aKm:function aKm(d){this.a=d},
awM:function awM(d){this.a=d},
aAK:function aAK(d){this.a=d},
a00:function a00(d,e){this.a=d
this.b=e},
NQ:function NQ(d,e,f){this.a=d
this.b=e
this.c=f},
a5Q:function a5Q(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aLE:function aLE(d,e,f,g){var _=this
_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
c20:function c20(){},
c1Z:function c1Z(d,e,f){this.a=d
this.b=e
this.c=f},
c1Y:function c1Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c1X:function c1X(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2_:function c2_(){},
aTd:function aTd(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aTK:function aTK(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
arF:function arF(){},
a8o:function a8o(d,e){this.a=d
this.b=e},
a8p:function a8p(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aP8:function aP8(d,e,f,g){var _=this
_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
c9v:function c9v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c9u:function c9u(d,e,f){this.a=d
this.b=e
this.c=f},
b1F:function b1F(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.a=l},
dIo:function dIo(d){this.a=d},
dIp:function dIp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
asf:function asf(){},
agX:function agX(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b2l:function b2l(d,e,f,g){var _=this
_.e=_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
dJE:function dJE(d,e){this.a=d
this.b=e},
dJF:function dJF(d){this.a=d},
aPH:function aPH(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aN4:function aN4(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
atT:function atT(){},
aeG(d,e){var w=null
return new O.a_u(w,d,e,w,w,w)}},D,V,A9,AP,W,X,Aa,AQ,AR,AS,AT,AU,Y,Ab,Z,Ac,AV,AW,AX,AY,AZ,F,B_,B0,B1,B2,B3,Ad,A_,E,Ae,Af,B4,B5,B6,B7,B8,B9,Ag,Ah,Ba,Bb,L,Bc,Bd,Be,Bf,Bg,Bh,Bi
J=c[1]
A=c[0]
B=c[2]
M=c[303]
A0=c[391]
A1=c[560]
N=c[289]
Ai=c[295]
Aj=c[650]
Ak=c[368]
O=c[286]
Al=c[279]
A2=c[297]
A3=c[300]
Am=c[634]
An=c[655]
Ao=c[670]
Ap=c[631]
Aq=c[597]
Ar=c[628]
P=c[310]
As=c[625]
H=c[431]
At=c[640]
Au=c[664]
Av=c[649]
Aw=c[370]
Ax=c[626]
I=c[247]
Q=c[331]
Ay=c[604]
R=c[641]
K=c[590]
Az=c[669]
AA=c[301]
AB=c[462]
AC=c[633]
AD=c[561]
A4=c[343]
AE=c[643]
A5=c[436]
AF=c[635]
AG=c[647]
AH=c[344]
A6=c[542]
AI=c[665]
S=c[309]
T=c[308]
U=c[307]
AJ=c[580]
AK=c[302]
AL=c[612]
A7=c[282]
AM=c[654]
G=c[227]
A8=c[524]
AN=c[627]
AO=c[387]
C=a.updateHolder(c[28],C)
D=c[624]
V=c[651]
A9=c[207]
AP=c[251]
W=c[90]
X=c[630]
Aa=c[162]
AQ=c[636]
AR=c[511]
AS=c[657]
AT=c[440]
AU=c[648]
Y=c[374]
Ab=c[658]
Z=c[652]
Ac=c[185]
AV=c[333]
AW=c[668]
AX=c[632]
AY=c[629]
AZ=c[659]
F=c[595]
B_=c[662]
B0=c[666]
B1=c[270]
B2=c[607]
B3=c[667]
Ad=c[639]
A_=c[240]
E=c[618]
Ae=c[342]
Af=c[385]
B4=c[522]
B5=c[503]
B6=c[603]
B7=c[393]
B8=c[637]
B9=c[656]
Ag=c[499]
Ah=c[638]
Ba=c[671]
Bb=c[663]
L=c[645]
Bc=c[644]
Bd=c[646]
Be=c[653]
Bf=c[642]
Bg=c[660]
Bh=c[661]
Bi=c[478]
C.yh.prototype={
aJ(){return A.a6(["rotulo",this.a,"url",this.b],x.N,x.z)}}
C.NS.prototype={}
C.K8.prototype={}
C.uX.prototype={
aJ(){var w,v,u,t=this,s=A.K(x.N,x.z)
s.n(0,"id",t.a)
s.n(0,"role",t.b)
s.n(0,"content",t.c)
s.n(0,"createdAt",t.d)
w=t.e
if(w.length!==0){v=A.a2(w).i("ab<1,X<c,@>>")
w=A.I(new A.ab(w,new C.bwy(),v),v.i("at.E"))
s.n(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.n(0,"attachmentName",v?t.r.c:w)
return s}}
C.ta.prototype={
aJ(){var w=this,v=w.d,u=B.b.a_(new A.aN(A.iQ(v,0),0,!1).cd(),0,10),t=w.c,s=A.a2(t).i("ab<1,X<c,@>>")
t=A.I(new A.ab(t,new C.bfU(),s),s.i("at.E"))
return A.a6(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)},
gaq(){return this.b}}
C.aH4.prototype={}
C.NN.prototype={}
C.E1.prototype={
p(d){return this.a},
$ibE:1}
C.abl.prototype={
J(){return new C.aTO(A.a([],x.k))}}
C.aTO.prototype={
m(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=t.db
if(s!=null){s.V(0)
t.db=null}t.o4()}this.Z()},
Pi(d){return this.bcD(d)},
bcD(d){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p
var $async$Pi=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jT(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.je(q,B.ei,null),$async$Pi)
case 7:t=2
w=6
break
case 4:t=3
p=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Pi,v)},
Iw(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=this.d,v=e.r,u=d;u.length!==0;){t=$.exR().br(u)
if(t==null){m.push(new A.bo(u,n,n,B.a3,n,n,n,n,n,n,e))
break}s=t.b
r=s.index
if(r>0){q=B.b.a_(u,0,r)
m.push(new A.bo(q,n,n,B.a3,n,n,n,n,n,n,e))}if(s[1]!=null){q=s[2]
q.toString
p=A.Cj(A.pH(),n,-1,-1,n)
p.af=new C.cuu(this,q)
w.push(p)
q=s[1]
o=q
o.toString
q=B.b.q(o).length===0?"Abrir link":q
o=e.UK(A6.qK,B.l3)
m.push(new A.bo(q,n,p,B.j5,n,n,n,n,n,n,o))}else{q=s[3]
if(q!=null||s[4]!=null){q=q
if(q==null)q=s[4]
o=e.UG(B.q)
m.push(new A.bo(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[5]
if(q!=null){o=e.aSr(B.to)
m.push(new A.bo(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[6]
if(q!=null||s[7]!=null){q=q
if(q==null)q=s[7]
o=e.KJ(B.bG)
m.push(new A.bo(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[8]
if(q!=null){o=e.c4c(F.eD,B.c_,"monospace",(v==null?16:v)-2,B.q)
m.push(new A.bo(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[9]
if(q!=null){q=q
q.toString
p=A.Cj(A.pH(),n,-1,-1,n)
p.af=new C.cuv(this,q)
w.push(p)
o=e.UK(A6.qK,B.l3)
m.push(new A.bo(q,n,p,B.j5,n,n,n,n,n,n,o))}}}}}}u=B.b.aC(u,r+s[0].length)}return m},
aA8(d){var w=B.b.q(d),v=x.e
w=A.I(new A.ab(A.a(B.b.a_(w,1,w.length-1).split("|"),x.s),new C.cut(),v),v.i("at.E"))
return w},
A(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="|"
b1.a.toString
w=D.eeP.ca(B.f)
v=w.r
if(v==null)v=16
u=A.bO(b4,B.bq)
u=u==null?b2:u.gbU()
t=(u==null?B.aM:u).b1(0,1)
s=B.k.K(24*t,24,40)
u=b1.a.c
r=A.h5(A.a5(u,"\r\n","\n"),A.U("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.cuw(),b2).split("\n")
u=x.p
q=A.a([],u)
for(p=v+1,o=v+3,n=v-2,m=x.s,l=x.E,k=0;j=r.length,k<j;){i=r[k]
h=B.b.q(i)
if(h.length===0){++k
continue}g=!1
if(B.b.S(h,b3))if(B.b.cS(h,b3)){g=i.length
if(1>g)A.az(A.fL(1,0,g,b2,b2))
g=A.dn(i,b3,1)}f=!1
if(g){g=k+1
if(g<j){g=r[g]
f=A.U("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
g=B.b.q(g)
g=f.b.test(g)}else g=f}else g=f
if(g){e=b1.aA8(i)
k+=2
d=A.a([],l)
for(;;){g=!1
if(k<j){f=r[k]
a0=B.b.q(f)
if(B.b.S(a0,b3))if(B.b.cS(a0,b3)){g=f.length
if(1>g)A.az(A.fL(1,0,g,b2,b2))
g=A.dn(f,b3,1)}}if(!g)break
d.push(b1.aA8(r[k]));++k}a1=new A.av(B.a1,1,B.D,-1)
j=new A.ao(12,12)
g=new A.ao(12,12)
q.push(A.v(b2,new A.ut(new A.aD(g,g,g,g),B.a0,new A.q2(new C.cux(b1,e,t,w,v,d),b2),b2),B.h,b2,b2,new A.t(b2,b2,new A.br(a1,a1,a1,a1),new A.aD(j,j,j,j),b2,b2,B.l),b2,b2,b2,Af.k5,b2,b2,b2,b2))
continue}if(B.b.S(h,"```")){a2=A.a([],m);++k
for(;;){if(!(k<j&&!B.b.S(B.b.q(r[k]),"```")))break
a2.push(r[k]);++k}++k
a1=new A.av(B.a1,1,B.D,-1)
j=new A.ao(12,12)
q.push(A.v(b2,O.ju(B.c.a5(a2,"\n"),b2,b2,w.c45(B.c_,"monospace",n,B.q),b2),B.h,b2,b2,new A.t(F.eD,b2,new A.br(a1,a1,a1,a1),new A.aD(j,j,j,j),b2,b2,B.l),b2,b2,b2,Af.k5,B.bc,b2,b2,1/0))
continue}a3=A.U("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).br(h)
if(a3!=null){j=a3.b
a4=j[1].length
j=j[2]
j.toString
g=A.U("^[0-9]+[.)]\\s*",!0,!1,!1,!1)
a5=A.a5(j,g,"")
a6=a5.toLowerCase()
A:{j=!1
j=A.dn(a6,"resposta direta",0)
if(j){j=Aw.v2
break A}j=!1
if(!A.dn(a6,"fundamento",0))j=A.dn(a6,"base legal",0)
else j=!0
if(j){j=B.aU
break A}j=!1
j=A.dn(a6,"tabela",0)
if(j){j=B4.EK
break A}j=!1
j=A.dn(a6,"exemplo",0)
if(j){j=B5.lt
break A}j=!1
j=A.dn(a6,"pegadinha",0)
if(j){j=As.nU
break A}j=!1
j=A.dn(a6,"resumo",0)
if(j){j=B.d8
break A}j=B.fy
break A}j=A.am(j,B.o,b2,b2,b2,19)
g=w.UM(a4===1?o:p,B.d3)
f=b1.Iw(a5,g)
q.push(new A.B(Ax.yh,A.F(A.a([j,B.N,new A.aQ(1,B.P,C.aeG(new A.bo(b2,f,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),b2)],u),B.i,b2,B.d,B.e,0,b2),b2));++k
continue}a7=A.U("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).br(h)
a8=A.U("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).br(h)
j=a7==null
if(!j||a8!=null){a9=!j?"\u2022":A.n(a8.b[1])+"."
b0=j?b2:a7.b[1]
if(b0==null){j=a8.b[2]
j.toString
b0=j}j=A.d(a9,b2,b2,b2,b2,b2,w.a7O(B.o,v,B.q),b2,b2,b2)
g=b1.Iw(b0,w)
q.push(new A.B(D.b9b,A.F(A.a([new A.a9(s,b2,j,b2),new A.aQ(1,B.P,C.aeG(new A.bo(b2,g,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2)],u),B.n,b2,B.d,B.e,0,b2),b2));++k
continue}if(B.b.S(h,"> ")){j=B.b.aC(h,2)
g=w.KJ(B.bG)
j=b1.Iw(j,g)
q.push(A.v(b2,C.aeG(new A.bo(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),B.h,b2,b2,D.aLo,b2,b2,b2,AN.kI,B.pb,b2,b2,b2));++k
continue}if(h==="---"||h==="***"){q.push(D.b4_);++k
continue}j=b1.Iw(h,w)
q.push(new A.B(B6.N2,C.aeG(new A.bo(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2));++k}return new A7.jH(A.x(q,B.n,b2,B.d,B.e,0,B.j),b2)}}
C.aHf.prototype={}
C.Co.prototype={
J(){var w=$.aA(),v=A.ix(0,!0,null,null),u=Date.now()
return new C.apt(new A.cq(B.aX,w),v,""+1000*u+"-"+B.eY.ky(1073741824),A.a([],x.T),A.a([],x.A))}}
C.apt.prototype={
gagY(){var w,v,u=this.ay
if(u===$){this.a.toString
w=$.b7x()
v=new A9.Xp(w)
u=this.ay=v}return u},
a1(){var w,v=this
v.a7()
w=A.I(D.cut,x.N)
B.c.b3z(w)
w=A.bV(w,0,A.cu(4,"count",x.S),A.a2(w).c).bv(0)
v.x!==$&&A.bQ()
v.x=w
v.d.sd8(0,v.a.c)
v.a00()
v.a0x()},
aI(d){var w,v
this.aS(d)
w=this.a.c
if(w!==d.c&&w.length!==0){v=this.d
v.sd8(0,w)
v.sv7(A.tP(B.au,v.a.a.length))}},
m(){var w,v=this
v.gagY().i1()
w=v.d
w.a4$=$.aA()
w.Y$=0
v.e.m()
v.Z()},
a0x(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$a0x=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.NE(),$async$a0x)
case 6:r=e
if(s.c!=null)s.l(new C.d6j(s,r))
u=1
w=5
break
case 3:u=2
p=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a0x,v)},
a00(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$a00=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a00)
case 7:q=e
p=A.bh(J.w(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.R.bx(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.ag(o);k.t();){m=k.gC(k)
l=C.eDt(m)
if(l!=null)J.bf(n,l)}J.ug(n,new C.d6h())
if(r.c!=null)r.l(new C.d6i(r,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a00,v)},
J9(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$J9=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:l=r.r
if(l.length===0){w=1
break}p=B.c.gN(l).c
o=r.f
n=p.length>60?B.b.a_(p,0,60):p
l=A.I(l,x._)
l=A.a([new C.ta(o,n,l,Date.now())],x.A)
o=r.w
B.c.v(l,new A.V(o,new C.d6U(r),A.a2(o).i("V<1>")))
r.w=A.bV(l,0,A.cu(100,"count",x.S),x.G).bv(0)
t=4
w=7
return A.b(A.bj(),$async$J9)
case 7:q=e
l=r.w
o=A.a2(l).i("ab<1,X<c,@>>")
l=A.I(new A.ab(l,new C.d6V(),o),o.i("at.E"))
w=8
return A.b(q.aW("String","chat_juridico_hist_v2",B.R.bn(l,null)),$async$J9)
case 8:t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$J9,v)},
a0Q(){$.aM.p1$.push(new C.d6l(this))},
yh(d){var w=null,v=this.c.a0(x.q).f
v.a9s()
v.aQ(A.cZ(w,w,w,B.y,B.wn,B.t,w,A.d(d,w,w,w,w,w,B.bu,w,w,w),w,B.ab,w,w,w,D.b6E,w,w,w,new A.bl(A.r(12),B.bk),w,w))},
amY(){var w=this.a.e
if(w!=null)w.$0()},
ak1(){this.l(new C.d6P(this))},
bde(d){this.l(new C.d5P(this,d))
this.a0Q()},
Qe(d){return this.btk(d)},
btk(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Qe=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.d6r(s,d))
if(d.a===s.f)s.ak1()
u=3
w=6
return A.b(A.bj(),$async$Qe)
case 6:r=f
o=s.w
n=A.a2(o).i("ab<1,X<c,@>>")
o=A.I(new A.ab(o,new C.d6s(),n),n.i("at.E"))
w=7
return A.b(r.aW("String","chat_juridico_hist_v2",B.R.bn(o,null)),$async$Qe)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.a3(l)
p=A.al(l)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Qe,v)},
RA(d){return this.bG5(d)},
aHC(){return this.RA(null)},
bG5(a1){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$RA=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:e=a1==null
d=B.b.q(e?q.d.a.a:a1)
if(J.aq(d)===0&&q.at==null||q.Q){w=1
break}k=q.as
j=k!=null
if(j&&!k.a){q.yh(y.f)
w=1
break}if(j&&k.b===!1){q.amY()
w=1
break}i=e?q.at:null
q.l(new C.d6z(q,d,i))
q.a0Q()
q.J9()
t=4
h={}
e=q.r
k=A.a2(e).i("V<1>")
e=A.I(new A.V(e,new C.d6A(),k),k.i("L.E"))
e.$flags=1
p=e
e=Date.now()
o=""+1000*e+"-"+B.eY.ky(1073741824)
n=new C.d6E(q,o)
h.a=null
q.a.toString
w=7
return A.b(C.auS(p,n),$async$RA)
case 7:g=a3
h.a=g
if(q.c==null){r=[1]
w=5
break}q.l(new C.d6B(h,q,o))
r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
m=A.a3(a0)
if(q.c==null){r=[1]
w=5
break}l=m instanceof C.E1?m.a:y.g
q.l(new C.d6C(q,l,d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.d6D(q))
q.J9()
q.a0Q()
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$RA,v)},
bgo(){var w=this,v=null,u=w.as,t=u!=null
if(t&&u.b===!1){w.amY()
return}if(t&&!u.a){w.yh(y.f)
return}u=w.c
u.toString
A.dI(B.y,v,new C.d5Z(w),v,u,!0,!0,!1,Q.pW,v,v,!1,!1,x.H)},
I_(d){return this.bsR(d)},
bsR(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$I_=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
r.a.toString
w=d==="camera"?7:9
break
case 7:w=10
return A.b(r.Ih(),$async$I_)
case 10:w=8
break
case 9:w=11
return A.b(r.Tc(d),$async$I_)
case 11:case 8:q=f
p=m.a=q
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.yh("N\xe3o consegui abrir o arquivo agora.")
w=1
break
w=6
break
case 3:w=2
break
case 6:if(p==null||r.c==null){w=1
break}if(p.b.length>11184810){r.yh("Arquivo maior que 8MB")
w=1
break}r.l(new C.d6m(m,r))
r.a.toString
w=12
return A.b(C.dST(m.a),$async$I_)
case 12:n=f
if(r.c!=null&&r.at===m.a)r.l(new C.d6n(r,n))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$I_,v)},
Tc(d){return this.bRW(d)},
bRW(d){var w=0,v=A.m(x.D),u,t=this,s,r,q,p
var $async$Tc=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.Ok:B.bcg
w=3
return A.b(Ac.blS(r?B.afu:null,q),$async$Tc)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.mY(),$async$Tc)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.yh("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.NS(C.et6(r),B.lY.gk7().bL(s),r)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Tc,v)},
Ih(){return this.bve()},
bve(){var w=0,v=A.m(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Ih=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
k=m
w=7
return A.b(W.dTx(),$async$Ih)
case 7:q=k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
q=m.a=D.cB7
w=6
break
case 3:w=2
break
case 6:w=J.bG(q)?8:9
break
case 8:w=10
return A.b(Ac.blS(null,B.a2K),$async$Ih)
case 10:o=e
if(o==null){u=null
w=1
break}w=11
return A.b(o.mY(),$async$Ih)
case 11:n=e
if(n.length>8388608){if(r.c!=null)r.yh("Arquivo maior que 8MB")
u=null
w=1
break}m=o.a
u=new C.NS(C.et6(m),B.lY.gk7().bL(n),m)
w=1
break
case 9:q=r.c
if(q==null){u=null
w=1
break}m=A.bn(new C.d6x(m),null,x.l)
u=A.af(q,!1).al(m)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ih,v)},
a3p(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a3p=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch)r.CW=B.b.q(r.d.a.a)
q=new C.d6I(r)
t=4
w=7
return A.b(r.gagY().wd(new C.d6K(r),new C.d6L(q),new C.d6M(q)),$async$a3p)
case 7:if(r.c!=null)r.l(new C.d6N(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a3(m)
if(n instanceof A9.T0){p=n
if(r.c==null){w=1
break}r.l(new C.d6O(r))
p.toString
r.yh("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a3p,v)},
aIW(d){var w,v,u=null,t=x.p,s=A.a([D.bbH],t)
if(d!=null)s.push(A.bd(u,u,u,u,Ar.Pv,u,u,d,u,u,A.ig(u,F.eD,u,u,u,u,u,u,u,u,u,u,u,u,B.wi,u,u,u,u,u),"Fechar",u))
s=A.v(u,A.F(s,B.i,u,B.d,B.e,0,u),B.h,u,u,AY.BR,u,u,u,u,Y.ed,u,u,u)
w=P.dd(D.bxp,D.flu,X.ayF,new C.d6S(this,d),A.c_(B.o,u,u,u,u,u,u,Ap.kh,u,u,new A.bl(A.r(12),B.A),u,u,u))
v=this.w.length
return A.v(u,A.cp(!0,A.x(A.a([s,new A.B(D.b6R,w,u),D.aC2,A.a1(v===0?D.dnn:A.jO(!0,u,u,new C.d6T(this,d),v,u,u,u,B.f4,u,u,B.B),1)],t),B.i,u,B.d,B.e,0,B.j),B.W,!0),B.h,u,u,AX.XL,u,1/0,D.fjR,u,u,u,u,300)},
bKG(){return this.aIW(null)},
bdM(){var w=this.c
w.toString
B1.HG(B.C.j(0.5),!0,"Fechar conversas",w,new C.d5U(this),new C.d5V(),B.cR,x.H)},
bqa(d){var w=new A.aN(A.iQ(d,0),0,!1),v=new C.d6k()
return A.n(v.$1(A.dk(w)))+"/"+A.n(v.$1(A.cO(w)))+"/"+A.cW(w)},
A(d){var w,v,u=this,t=null,s=A.ad(d,B.X,x.w).w,r=x.p,q=A.a([u.bkI(d)],r),p=u.as
if(p!=null&&!p.a)q.push(u.btD(AC.a3j,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.as
if(p!=null&&p.b===!1)q.push(u.aDl(Am.z0,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbWg()))
p=u.r.length
if(p===0&&!u.Q)p=u.bsZ()
else{w=u.Q?1:0
w=A.jO(!0,t,u.e,new C.d6W(u),p+w,t,t,B.HW,B.ad,t,t,B.B)
p=w}q.push(A.a1(p,1))
q.push(u.blc(d))
v=A.x(q,B.i,t,B.d,B.e,0,B.j)
return A.bD(t,B.L,s.a.a>=1024?A.F(A.a([u.bKG(),A.a1(v,1)],r),B.i,t,B.d,B.e,0,t):v,t,t,D.fkY)},
bkI(d){var w,v,u,t,s,r=this,q=null,p=x.w,o=A.ad(d,B.bw,p).w.r.b
p=A.ad(d,B.X,p).w
w=B.L.j(0.95)
v=B.a1.j(0.7)
u=B.o.j(0.15)
t=A.r(999)
s=x.p
t=A.a([new A.dV(new C.d64(r,d),"Voltar",D.fdo),B.N,A.a1(A.aP(A.v(q,D.dQU,B.h,q,q,new A.t(u,q,A.ai(B.o,1),t,q,q,B.l),q,q,D.fmb,q,AF.Na,q,q,q),q,q,q),1)],s)
if(p.a.a<1024)B.c.v(t,A.a([B.N,r.az2("Conversas do Chat Jur\xeddico",B.yL,r.gbdL()),B.N,r.az2("Nova conversa",D.bsW,r.gbHL())],s))
return A.v(q,A.F(t,B.i,q,B.d,B.e,0,q),B.h,q,new A.aE(0,1/0,64+o,1/0),new A.t(w,q,new A.br(B.A,B.A,new A.av(v,1,B.D,-1),B.A),q,q,q,B.l),q,q,q,q,new A.P(16,o+9.6,16,8),q,q,q)},
az2(d,e,f){var w=null,v=B.b4.j(0.8)
return A.oz(A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,new A.a9(44,44,A.am(e,B.f,w,w,w,20),w),B.b8,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,v,0,w,w,B.b8,w,w,B.T),d)},
aDl(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.am(d,B.o,w,w,w,18),B.N,A.a1(A.d(e,w,w,w,w,w,B.AW,w,w,w),1)],x.p)
if(f!=null)u.push(A.ds(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.v(w,A.F(u,B.i,w,B.d,B.e,0,w),B.h,v,w,w,w,w,w,w,AQ.jw,w,w,1/0)},
btD(d,e){return this.aDl(d,e,null,null)},
bsZ(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.ae(q,q,B.a4,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.I,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.e()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.J)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ao(999,999)
n.push(A_.HX(q,F.eD.j(0.5),new A.z("chat-sugestao-"+t,v),s,B.AW,new C.d6p(this,t),B.pb,new A.bl(new A.aD(r,r,r,r),B.A),new A.av(B.a1.j(0.7),1,B.D,-1)))}return A.dp(A.x(A.a([D.fqw,B.aa,B.M,D.ew1,B.M,new A.b6(new A.aE(0,340,0,1/0),p,q),B.ki,A.cH(B.n1,n,B.b1,q,8,8)],o),B.i,q,B.d,B.e,0,B.j),q,B.E,q,Ak.hz,q,q,!1,B.B)},
biK(d){var w,v,u,t,s,r,q,p,o=this,n=null
if(d.b==="user"){w=o.c
w.toString
w=A.ad(w,B.X,x.w).w
v=B.o.j(0.15)
u=A.ai(B.o.j(0.4),1)
t=x.p
s=A.a([],t)
r=d.w
q=r==null
if(q){p=d.r
p=p==null?n:p.c}else p=r
if(p!=null){t=A.a([A.F(A.a([D.bvn,B.bC,new A.bR(1,B.ap,A.d(q?d.r.c:r,n,1,B.x,n,n,B.bz,n,n,n),n)],t),B.i,n,B.d,B.F,0,n)],t)
if(d.c.length!==0)t.push(B.ai)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(new A7.jH(O.ju(t,n,n,D.e7V,n),n))
s.push(D.aBY)
return new A.bK(B.aE,n,n,A.v(n,A.x(s,B.n,n,B.d,B.e,0,B.j),B.h,n,new A.aE(0,w.a.a*0.85,0,1/0),new A.t(v,n,u,D.aIe,n,n,B.l),n,n,n,B8.a0U,Y.ed,n,n,n),n)}w=A.ai(B.a1,1)
v=A.r(16)
u=x.p
t=A.a([new C.abl(d.c,n)],u)
s=d.f==null
if(s){r=d.a
q=A.hi(n,n,n,n,n,n,n,n,n,B.f,n,D.auK,n,n,new A.bl(A.r(999),B.A),B.bk,n,n,B.bj,n)
q=A.a([B.z,Ag.k3,B.M,A.F(A.a([A.a1(A.fA(D.buG,new A.z("chat-fontes-"+r,x.O),A.d("Fontes usadas ("+o.aDX(d).length+")",n,1,B.x,n,n,n,n,n,n),new C.d60(o,d),q),1),B.ah,A.a1(new C.a71(new C.d61(o,d),n),1)],u),B.i,n,B.d,B.e,0,n)],u)
if(o.y&&r===B.c.gam(o.r).a)q.push(new A.bK(B.a2,n,n,A.nM(D.btO,n,Ah.ayA,new C.d62(o),n),n))
B.c.v(t,q)}if(!s){s=o.Q?n:new C.d63(o,d)
B.c.v(t,A.a([B.z,Ag.k3,B.a_,A.cK(B.cM,n,s,A.c_(B.cZ,n,n,n,n,n,n,n,n,n,new A.bl(A.r(999),B.A),n,n,n))],u))}return A.v(n,A.x(t,B.n,n,B.d,B.e,0,B.j),B.h,n,n,new A.t(B.y,n,w,v,n,n,B.l),n,n,n,D.a0J,Y.ed,n,n,1/0)},
aDX(d){var w,v,u,t,s,r=new C.d6t(),q=A.I(d.e,x.x),p=new A.ab(q,new C.d6w(r),A.a2(q).i("ab<1,c>")).di(0)
for(w=A.U("art\\.\\s*[0-9]+[\xbao\xb0]?(?:-[A-Z])?(?:\\s*,?\\s*\xa7\\s*[0-9]+[\xbao\xb0]?)?\\s+d[aoe]\\s+[^,.;\\n)]+",!1,!1,!1,!1).hd(0,d.c),w=new A.nT(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s=B.b.q(t)
if(p.E(0,r.$1(s)))q.push(new C.yh(s,null))}return q},
bmZ(d){var w,v,u=null,t={},s=this.r,r=B.c.kv(s,new C.d5W(d))
t.a=""
for(w=r-1;w>=0;--w){v=s[w]
if(v.b==="user"){t.a=v.c
break}}s=this.c
s.toString
A.dI(B.y,u,new C.d5X(t,this,d),u,s,!0,!0,!0,Q.pW,u,u,!1,!1,x.H)},
bdE(d){var w=null,v=this.aDX(d),u=this.c
u.toString
A.dI(B.y,w,new C.d5S(d,v),w,u,!0,!0,!0,Q.pW,w,w,!1,!1,x.H)},
blc(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ad(d,B.bw,x.w).w,k=x.p,j=A.a([],k)
if(n.at!=null&&n.ax!=null){w=A.ai(B.f.j(0.1),1)
v=A.r(16)
u=n.ax
t=A.bB(m,m,m,m,m,m,m,m,m,Ad.wB,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.F(A.a([A.a1(A.eO(A.bB(A.a([t,A.bB(m,m,m,m,m,m,m,m,m,A.ae(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.bd(m,m,m,m,Ah.a4J,m,m,new C.d6a(n),m,m,m,"Remover anexo",B.dO)],k),B.n,m,B.d,B.e,0,m)],k)
t=n.ax
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.ax.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.efz,m,m,m)
t.push(A_.HX(m,B.o.j(0.15),m,o,m,new C.d6b(n,p),m,m,new A.av(B.o.j(0.35),1,B.D,-1)))}t.push(A_.HX(m,B.f.j(0.05),m,D.etj,m,new C.d6c(n),m,m,new A.av(B.f.j(0.15),1,B.D,-1)))
B.c.v(u,A.a([B.M,A.cH(B.aH,t,B.b1,m,6,6)],k))}w=A.v(m,A.x(u,B.n,m,B.d,B.e,0,B.j),B.h,m,m,new A.t(B.y,m,w,v,m,m,B.l),m,m,m,B.bm,B.bc,m,m,1/0)
v=A.ai(B.a1,1)
u=A.r(12)
B.c.v(j,A.a([w,new A.bK(B.a2,m,m,A.v(m,A.F(A.a([D.btY,B.b_,new A.b6(D.aJe,A.d(n.at.c,m,1,B.x,m,m,At.mU,m,m,m),m),B.bC,A.aG(!1,m,!0,D.bA3,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.d6d(n),m,m,m,m,m,m,m)],k),B.i,m,B.d,B.F,0,m),B.h,m,m,new A.t(F.eD,m,v,u,m,m,B.l),m,m,m,B.bM,B.fh,m,m,m),m)],k))}if(n.ch)j.push(D.dmP)
w=F.eD.j(0.85)
v=A.ai(B.a1,1)
u=A.r(28)
t=A.bd(m,m,m,m,D.bu4,m,m,n.gbgn(),m,m,m,"Anexar arquivo",m)
s=n.d
k=A.a([t,A.a1(A.d5(m,B.u,!1,m,!0,B.t,m,A.d7(),s,m,m,m,m,m,2,A.en(m,B.jV,m,B.pe,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bQ,n.ch?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.E,!0,m,m,!0,m,!1,m,B.aT,m,m,m,D.fiA,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.d6e(n),m,new C.d6f(n),m,!1,m,m,!1,m,!0,m,B.ao,m,m,m,m,m,m,m,m,m,m,m,D.eaM,!0,B.ag,m,B.b0,m,B.IJ,m,m),1),B.bC],k)
t=n.ch
if(!t&&B.b.q(s.a.a).length===0&&n.at==null&&!n.Q)k.push(I.yk(m,D.a4w,D.aAb,n.gaHZ(),A.ig(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,R.wj,m,m,m,m,m),"Gravar \xe1udio para transcrever em texto"))
else if(t)k.push(I.yk(m,D.a4w,D.aAb,n.gaHZ(),A.ig(m,B.cw,m,m,m,m,m,m,m,m,m,m,m,m,R.wj,m,m,m,m,m),"Parar grava\xe7\xe3o"))
else{t=n.Q?m:new C.d6g(n)
k.push(I.yk(m,D.bwr,D.fmH,t,A.ig(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,R.wj,m,m,m,m,m),"Enviar mensagem"))}j.push(A.v(m,A.F(k,B.d7,m,B.d,B.e,0,m),B.h,m,m,new A.t(w,m,v,u,m,m,B.l),m,m,m,m,B.dV,m,m,m))
return A.v(m,A.x(j,B.i,m,B.d,B.F,0,B.j),B.h,m,m,Bf.KQ,m,m,m,m,new A.P(12,8,12,12+l.r.d),m,m,m)}}
C.UL.prototype={
J(){return new C.apr()}}
C.apr.prototype={
a1(){this.a7()
this.Ph()},
Ph(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Ph=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=W.eer(J.avH(r.a.c,new C.d4s(),new C.d4t(r)),B.dOD,!1)
t=4
q=o
w=7
return A.b(q.CH(q.a.CW),$async$Ph)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.m(),$async$Ph)
case 10:w=1
break
case 9:r.l(new C.d4u(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.d4v(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ph,v)},
m(){var w=this.d
if(w!=null)w.m()
this.Z()},
Tw(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Tw=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.d4w(r))
t=4
w=7
return A.b(k.uQ(),$async$Tw)
case 7:q=e
w=8
return A.b(q.mY(),$async$Tw)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.aq(p)>8388608){o.a0(x.q).f.aQ(D.dYS)
r.l(new C.d4x(r))
w=1
break}n=B.lY.gk7().bL(p)
m=q.b.length===0?"foto.jpg":q.b
A.af(o,!1).aK(new C.NS("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.d4y(r))
r.c.a0(x.q).f.aQ(D.dYc)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Tw,v)},
A(d){var w,v,u,t=this,s=null,r=t.d,q=A3.dM(d)?64:s
q=A.eS(s,B.C,s,s,s,s,s,A3.dM(d)?A.f5(s,new C.d4z(d)):s,q,s,D.erp,s)
w=t.f
if(w!=null)w=A.aP(new A.B(B.c7,A.d(w,s,s,s,s,s,B.bu,B.I,s,s),s),s,s,s)
else if(r==null||!r.a.a)w=AV.fM
else{w=A.cN(0,new W.a7g(r,s),s,0,0,0)
v=t.e
u=v?s:t.gbVo()
v=v?D.dXj:D.bxm
u=new A.aK(B.Q,s,B.Y,B.t,A.a([w,A.b8(32,A.aP(I.yk(s,v,D.fjm,u,A.ig(s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,D.dWi,s,s,s,s,s),"Tirar foto"),s,s,s),s,s,0,0,s,s)],x.p),s)
w=u}return A.bD(q,B.C,w,s,s,s)}}
C.aif.prototype={
J(){return new C.aig(null,null)}}
C.aig.prototype={
gHw(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,B.nE,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aAi(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gHw()
w.aR(0)
v=w.x
v===$&&A.e()
if(v===0)w.sB(0,0.18)}else{w=u.gHw()
v=w.r
if(!(v!=null&&v.a!=null))w.hB(0)}},
aAh(){return this.aAi(null)},
ah(){var w,v=this
v.b5()
w=v.c
w.toString
v.f=A.n5(w).a
w=v.c
w.toString
v.r=A.ad(w,B.ak,x.w).w.ax
v.aAh()},
m(){this.gHw().m()
this.b8B()},
Pj(d,e){var w,v=this.gHw().x
v===$&&A.e()
w=v*60
if(w<d)return 0
return B.k.a2(w-d,e)/e},
A(d){var w=A.ad(d,B.X,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.Cd(this.gbn_(),new A.da(new A.a9(v,v*0.94,A.cS(this.gHw(),new C.c53(this,v),null,null),D.fi9),null))}}
C.al2.prototype={
J(){return new C.aSx(null,null)}}
C.aSx.prototype={
gC1(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,A1.md,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b5()
w=u.c
w.toString
if(A.ad(w,B.ak,x.w).w.ax){w=u.gC1()
w.aR(0)
w.sB(0,0)}else{w=u.gC1()
v=w.r
if(!(v!=null&&v.a!=null))w.hB(0)}},
a1(){this.a7()
this.e=A.n6(AE.MO,new C.cqS(this))},
m(){var w=this.e
if(w!=null)w.V(0)
this.gC1().m()
this.b9o()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.afJ[n.f],k=B.o.j(0.1),j=A.ai(B.o.j(0.25),1),i=A.r(12),h=n.gC1(),g=x.p
i=A.a([A.F(A.a([A.v(m,A.cS(h,new C.cqO(n),B2.Po,m),B.h,m,m,new A.t(k,m,j,i,m,m,B.l),m,28,m,m,m,m,m,28),B.ah,A.a1(A.x(A.a([A.d(l.a,m,1,B.x,m,m,AB.fm,m,m,m),B.aO,A.d(l.b,m,1,B.x,m,m,AJ.q8,m,m,m)],g),B.n,m,B.d,B.e,0,B.j),1),A.cS(h,new C.cqP(n),m,m)],g),B.i,m,B.d,B.e,0,m),B.z],g)
for(k=[D.dKQ,D.dIu,D.dK9],j=k.length,w=x.Z,v=0;v<j;++v){u={}
t=k[v]
u.a=u.b=null
u.b=t.b
u.a=t.c
s=new A.ao(999,999)
s=A.v(m,new A.Dz(new C.cqQ(u,n),m,h,m),B.a0,m,m,new A.t(B.o.j(0.1),m,m,new A.aD(s,s,s,s),m,m,B.l),m,8,m,m,m,m,m,m)
r=A.a([],w)
for(q=0;q<3;++q){p=D.afJ[q]
o=n.f
if(q<o)o=D.ba_
else o=q===o?D.b9Z:D.b9Y
r.push(new C.aA3(p.a,o,p.b))}B.c.v(i,A.a([new A.wk(t.a,m,B.a2,s,m),B.M,new C.aA5(r,B.o,m),B.M,D.aBZ],g))}return new A.bK(B.a2,m,m,A.v(m,A.x(i,B.n,m,B.d,B.e,0,B.j),B.h,m,D.aJo,m,m,m,m,D.a0J,D.b99,m,m,m),m)}}
C.aLM.prototype={
ag(d,e){var w=new A.ac(0,0,0+e.a,0+e.b),v=new C.c29()
d.dn(w,-2.35,1.57,!1,v.$1(0.4))
d.dn(w,0.79,1.57,!1,v.$1(0.4))
d.dn(w,2.36,1.57,!1,v.$1(0.15))
d.dn(w,-0.79,1.57,!1,v.$1(0.15))},
bj(d){return!1}}
C.aPt.prototype={
ag(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.q(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a2(v,4)*0.7
u=Math.cos(B.k.a2(w+B.m.a2(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a2(v,3)
$.ar()
s=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.aX(new A.q((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.e5(b8,b6*1.02,b4*1.12)
b4=$.ar()
b6=A.aC()
u=this.c
t=x.W
b6.sdO(new A.jq(B.v,0.5,B.O,b3,0,A.a([E.iM.j(0.2+0.08*u),B.o.j(0.24),E.a_P.j(0.15),B.K],t),D.cv2,b3).dT(0,r))
b9.hN(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bi(b4.r,B.a7,b3,b3,n)
l=p+o*2*3.141592653589793/5
for(k=0;k<=42;++k){j=k/42
i=b5*(0.98-0.72*j)
h=l+2.5*j
b4=b5+Math.cos(h)*i
g=b7+Math.sin(h)*i*0.8
if(k===0){b4=new A.c3(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.bw(g)
m.bC()}else{b4=new A.aY(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.bw(g)
m.bC()}}b4=$.ar()
n=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
n.b=B.aB
n.c=1.1
n.d=B.b7
n.r=((o&1)===0?E.iM:B.o).j(s).gB(0)
b9.b0(m,n)}for(b4=b5*0.98,v=0;v<42;++v){f=2.7+B.m.a2(v,6)*0.48
e=B.k.a2(w+B.k.a2(v*0.29,3.4),f)/f
d=B.ec.a8(0,e)
h=v*2.399963+2.9*d
i=b4*Math.pow(1-d,0.86)
q=Math.cos(h)
n=Math.sin(h)
if(e<0.16)a0=0.95*e/0.16
else a0=e>0.84?0.9*(1-e)/0.16:0.9
g=B.m.a2(v,3)
a1=Math.max(0.45,(1.5+g*0.65)*(1-0.82*d))
a2=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
g=g===0?E.iK:E.iM
a2.r=g.j(B.k.K(a0,0,1)).gB(0)
b9.aX(new A.q(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.wT(new A.q(g,b7),new A.q(n,b7+a4*b5*0.78))
a1=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
a2=a4<0
a6=a2?B.aW:B.aQ
a2=a2?B.aQ:B.aW
a1.sdO(new A.aZ(a6,a2,B.O,A.a([E.iK.j(b6),B.o.j(0.1),B.K],t),b3,b3).dT(0,a5))
a1.y=B.yB
b9.hN(a5,a1)}b4=b9.c
J.bC(b4.save())
b4.translate(b5,b7)
b9.fq(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.e5(B.G,b6,b6)
for(b6=[D.dM0,D.dM3,D.dMK,D.dMU],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
q.b=B.aB
q.c=b0
q.d=B.b7
q.r=E.iK.j(a0).gB(0)
b9.dn(a7,a8,a9,!1,q)}b4.restore()
for(b6=b5*0.035,t=b5+0,w=w/6*2*3.141592653589793,q=-b5,n=-b7,g=0.12566370614359174+p*0.035,p=3.392920065876977-p*0.025,b1=0;b1<7;++b1){b2=b1/6
b0=b5*(1.96-0.78*b2)
a5=A.e5(new A.q(t,b7+b6*b2),b0*0.3,b0)
a1=A.aH(B.o,E.iK,b2)
a1.toString
J.bC(b4.save())
b4.translate(b5,b7)
b4.rotate((-0.055+0.018*Math.sin(w))*180/3.141592653589793,0,0)
b4.translate(q,n)
a2=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
a2.b=B.aB
a2.c=7.5-4.6*b2
a2.d=B.b7
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.dn(a5,g,2.8902652413026098,!1,a2)
a2=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
a2.b=B.aB
a2.c=5.8-3.4*b2
a2.d=B.b7
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.dn(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.aC()
b4.b=B.aB
b4.c=1.3
b4.r=E.iK.j(0.58+0.24*u).gB(0)
b9.aX(b8,b5*0.335,b4)
b4=A.aC()
b4.b=B.aB
b4.c=4
b4.r=E.iM.j(s).gB(0)
b4.y=B.a24
b9.aX(b8,b5*0.365,b4)},
bj(d){return d.b!==this.b||d.c!==this.c}}
C.arY.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.asD.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.q1.prototype={
aJ(){var w=this
return A.a6(["id",w.a,"tipo",w.b,"pergunta",w.c,"alternativas",w.d,"gabarito",w.e,"resposta",w.f,"explicacao",w.r,"tema",w.w],x.N,x.z)}}
C.a71.prototype={
J(){return new C.aMR(null,null)}}
C.aMR.prototype={
gPk(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,B.qV,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b5()
w=u.c
w.toString
if(A.ad(w,B.ak,x.w).w.ax){w=u.gPk()
w.aR(0)
w.sB(0,0)}else{w=u.gPk()
v=w.r
if(!(v!=null&&v.a!=null))w.hB(0)}},
m(){this.gPk().m()
this.b8v()},
A(d){var w=null,v=A.ad(d,B.ak,x.w).w,u=A.r(999),t=A.a([P.dd(D.bzK,D.fng,D.eok,this.a.c,A.c_(B.o,w,w,w,w,B.f,w,D.auK,w,w,new A.bl(A.r(999),B.A),w,w,B.bj))],x.p)
if(!v.ax)t.push(A.cN(0,new A.dL(!0,A.cS(this.gPk(),new C.c4o(this),w,w),w),w,0,0,0))
return A.dO(u,new A.aK(B.Q,w,B.Y,B.t,t,w),B.a0,w)}}
C.Pg.prototype={
J(){var w=x.S
return new C.akx(D.adq,A.K(w,w),A.as(w))}}
C.akx.prototype={
gTt(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cq(new A.eu(w,B.dE,B.cu),$.aA())}return v},
m(){var w=this.gTt()
w.a4$=$.aA()
w.Y$=0
this.Z()},
gaAj(){var w=this
return C.b5u(B.b.q(w.gTt().a.a))+"|"+w.e+"|"+w.f+"|"+w.r+"|"+w.w},
Ij(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Ij=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:e=B.b.q(r.gTt().a.a)
if(J.aq(e)!==0)k=!r.e&&!r.f
else k=!0
if(k){r.l(new C.cmT(r))
w=1
break}r.l(new C.cmU(r))
t=4
j={}
w=7
return A.b(A.bj(),$async$Ij)
case 7:q=a2
p=A.bh(J.w(q.a,"chat_pratica_cache_v1"))
k=x.N
i=x.z
o=p==null?A.K(k,i):A.bX(x.f.a(B.R.bx(0,p,null)),k,i)
n=J.w(o,r.gaAj())
j.a=null
w=x.j.b(n)&&J.ch(n)?8:10
break
case 8:m=A.a([],x.r)
for(k=J.ag(n);k.t();){l=k.gC(k)
if(C.eh_(l)!=null){i=C.eh_(l)
i.toString
J.bf(m,i)}}h=m
j.a=h
r.z=J.ch(h)
w=9
break
case 10:m=r.a
k=r.e
i=r.f
g=r.r
g=B.m.K(g,1,m.d?20:5)
a0=j
w=11
return A.b(C.f0j().$5$dificuldade$flashcards$quantidade$questoes$tema(r.w,i,g,k,e),$async$Ij)
case 11:h=a0.a=a2
w=J.ch(h)?12:13
break
case 12:m=r.gaAj()
k=J.bI(h,new C.cmV(),x.P)
k=A.I(k,k.$ti.i("at.E"))
J.bv(o,m,k)
w=14
return A.b(q.aW("String","chat_pratica_cache_v1",B.R.bn(o,null)),$async$Ij)
case 14:case 13:case 9:if(r.c==null){w=1
break}r.l(new C.cmW(j,r))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new C.cmX(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ij,v)},
C2(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$C2=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:if(J.bG(r.as)||r.y){w=1
break}r.l(new C.cn1(r))
q=B.b.q(r.gTt().a.a)
p="Chat: "+A.n(q)
t=4
w=7
return A.b(A.bj(),$async$C2)
case 7:o=a7
g=J.bM(r.as,new C.cn2())
f=A.I(g,g.$ti.i("L.E"))
n=f
g=J.bM(r.as,new C.cn3())
e=A.I(g,g.$ti.i("L.E"))
m=e
w=J.aq(n)!==0?8:9
break
case 8:g=n
d=A.a2(g).i("ab<1,c>")
g=A.I(new A.ab(g,new C.cn4(),d),d.i("at.E"))
d=x.N
a0=x.K
l=A.a6(["origem","chat_juridico","tema",q,"questao_ids",g,"quantidade",J.aq(n)],d,a0)
a1=o.fh("questoes_cadernos_locais_v1")
k=a1==null?A.a([],x.s):a1
J.bf(k,B.R.bn(A.a6(["id","local-"+Date.now(),"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","filtros",l,"created_at",new A.aN(Date.now(),0,!1).d4().cd()],d,a0),null))
w=10
return A.b(o.aW("StringList","questoes_cadernos_locais_v1",k),$async$C2)
case 10:t=12
g=$.b5().b
g===$&&A.e()
j=g
g=j.gaO().e.a
i=g==null?null:g.r
w=i!=null?15:16
break
case 15:w=17
return A.b(j.a3("questoes_cadernos").eM(0,A.a6(["user_id",i.a,"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","icone","notebook","filtros",l,"total_estimado",J.aq(n)],d,a0)),$async$C2)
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
case 18:a3=o.fh("flashcards_decks_locais_v1")
h=a3==null?A.a([],x.s):a3
g=Date.now()
d=m
a0=A.a2(d).i("ab<1,c>")
d=A.I(new A.ab(d,new C.cn5(),a0),a0.i("at.E"))
J.bf(h,B.R.bn(A.a6(["id","local-"+g,"nome",p,"tema",q,"card_ids",d,"created_at",new A.aN(Date.now(),0,!1).d4().cd()],x.N,x.K),null))
w=20
return A.b(o.aW("StringList","flashcards_decks_locais_v1",h),$async$C2)
case 20:case 19:if(r.c==null){w=1
break}r.l(new C.cn6(r))
t=2
w=6
break
case 4:t=3
a5=s.pop()
if(r.c==null){w=1
break}r.l(new C.cn7(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$C2,v)},
Qa(d,e,f){var w=null,v=A.d(d,w,w,w,w,w,w,w,w,w)
return AK.kk(B.y,w,v,w,A.ae(w,w,e?B.f:B.a4,w,w,w,w,w,w,w,w,w,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),new C.cmS(f),w,e,B.o,w,w,B.bk)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=x.w,g=A.ad(d,B.X,h).w
h=A.ad(d,B.fq,h).w
w=x.p
v=A.F(A.a([D.by_,B.ah,D.bbr,A.bd(i,i,i,i,A5.eK,i,i,new C.cnd(d),i,i,i,"Fechar",i)],w),B.i,i,B.d,B.e,0,i)
u=A.d5(i,B.u,!1,i,!0,B.t,i,A.d7(),j.gTt(),i,i,i,i,i,2,D.bCv,B.E,!0,i,i,!0,i,!1,i,B.aT,i,i,i,D.fif,i,i,i,i,i,1,i,i,!1,"\u2022",i,i,i,i,i,!1,i,i,!1,i,!0,i,B.ao,i,i,i,i,i,i,i,i,i,i,i,H.bY,!0,B.ag,i,B.b0,i,i,i,i)
t=j.e&&j.f
t=j.Qa("Quest\xf5es e flashcards",t,new C.cne(j))
s=j.e&&!j.f
s=j.Qa("S\xf3 quest\xf5es",s,new C.cnf(j))
r=!j.e&&j.f
r=A.cH(B.aH,A.a([t,s,j.Qa("S\xf3 flashcards",r,new C.cng(j))],w),B.b1,i,8,8)
s=A.a([],w)
for(q=0;q<3;++q){p=D.c9a[q]
s.push(j.Qa(""+p+" itens",j.r===p,new C.cnh(j,p)))}for(q=0;q<3;++q){o=D.c9g[q]
s.push(j.Qa(o,j.w===o,new C.cni(j,o)))}t=A.cH(B.aH,s,B.b1,i,8,8)
s=A.d(j.a.d?"Pr\xe1tica com quest\xf5es e flashcards reais do banco, at\xe9 20 itens.":"Plano gratuito pratica at\xe9 5 itens. Premium libera at\xe9 20.",i,i,i,i,i,D.ecZ,i,i,i)
n=j.x?i:j.gbvv()
m=A.c_(B.o,i,i,i,i,B.f,i,D.dWq,i,i,i,i,i,B.bj)
l=j.x
k=l?Bc.TP:D.byW
u=A.a([u,B.a8,r,B.a8,t,B.a_,s,B.a8,P.dd(k,D.fn5,A.d(l?"Montando pr\xe1tica":"Gerar pr\xe1tica",i,i,i,i,i,i,i,i,i),n,m)],w)
t=j.Q
if(t!=null)B.c.v(u,A.a([B.z,A.d(t,i,i,i,i,i,AR.ayh,i,i,i)],w))
if(J.ch(j.as)){t=J.aq(j.as)
s=j.z?", do cache deste aparelho":""
s=A.a1(A.d(""+t+" itens"+s,i,i,i,i,i,L.B5,i,i,i),1)
t=A.a([B.J,A.F(A.a([s,A.nM(D.bxw,D.fmj,Bd.Jq,j.y?i:j.gbn0(),i)],w),B.i,i,B.d,B.e,0,i)],w)
for(s=A.h1(j.as,0,x.c),r=J.ag(s.a),s=s.b,n=new A.fP(r,s);n.t();){m=n.c
m=m>=0?new A.W(s+m,r.gC(r)):A.az(A.de())
t.push(j.bDS(0,m.a,m.b))}B.c.v(u,t)}return A.cp(!0,new A.b6(new A.aE(0,1/0,0,g.a.b*0.88),new A.B(new A.P(0,0,0,h.f.d),A.x(A.a([new A.B(D.b85,v,i),new A.bR(1,B.ap,A.bu(!0,i,u,i,i,AG.Nw,i,i,B.B,!0),i)],w),B.i,i,B.d,B.F,0,B.j),i),i),B.W,!0)},
bDS(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at.h(0,a0),j=m.ax.k(0,a0),i=A.ai(B.a1,1),h=A.r(14),g=a1.b==="questao",f=""+(a0+1),e=x.p
f=A.a([A.d(g?"Quest\xe3o "+f:"Flashcard "+f,l,l,l,l,l,B.q7,l,l,l),B.M,A.d(a1.c,l,l,l,l,l,D.axj,l,l,l)],e)
if(g){g=A.a([B.a_],e)
for(w=A.h1(a1.d,0,x.N),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),t=a1.e,s=k==null;u.t();){r={}
q=u.c
q=q>=0?new A.W(w+q,v.gC(v)):A.az(A.de())
r.a=null
p=r.a=q.a
o=s?new C.cn_(r,m,a0):l
if(s)n=B.a1
else if(p===t)n=D.aXT
else n=p===k?B.o:B.a1
n=A.hi(B.a2,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,new A.av(n,1,B.D,-1),l,l,B.bj,l)
g.push(new A.B(B.bM,A.fu(A.d(A.fd(65+r.a)+". "+q.b,l,l,l,l,l,l,l,l,l),l,o,n),l))}if(!s){w=A.a([A.d(k===t?"Voc\xea acertou.":"Gabarito: alternativa "+A.fd(65+t)+".",l,l,l,l,l,H.bY,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ai,A.d(v,l,l,l,l,l,D.Vq,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}else{g=A.a([B.a_],e)
if(!j)g.push(A.fu(D.ek5,l,new C.cn0(m,a0),A.hi(l,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,B.bk,l,l,B.bj,l)))
else{w=A.a([A.d(a1.f,l,l,l,l,l,D.axj,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ai,A.d(v,l,l,l,l,l,D.Vq,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}return A.v(l,A.x(f,B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.t(B.L,l,i,h,l,l,B.l),l,l,l,AL.p8,B.bb,l,l,l)}}
C.arS.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.a96.prototype={
P(){return"EstadoEtapaEstudos."+this.b}}
C.aA3.prototype={
gaq(){return this.a}}
C.bkL.prototype={
P(){return"EstadoEntregaEstudos."+this.b}}
C.aA5.prototype={
A(d){var w,v,u,t,s,r=A.a([],x.a)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
switch(t.b.a){case 0:s=D.U_
break
case 1:s=D.Iu
break
case 2:s=D.avd
break
case 3:s=D.Iv
break
default:s=null}r.push(new C.NQ(t.a,s,t.c))}return new C.a5Q(r,this.d,D.aUU,26,20,K.fQ,null)},
gdz(){return K.fQ}}
C.aKm.prototype={
A(d){switch(2){case 2:break}return new C.a8p(D.b3c,16,null,B.a4,B.o,D.aY1,B.Dm,B.qT,null)},
gdz(){return B.Dm}}
C.awM.prototype={
A(d){return new C.agX(null,null,B.o,8,22,AU.a1t,B.p5,K.fQ,B.hQ,!1,"Professor digitando",null)},
gdz(){return K.fQ}}
C.aAK.prototype={
aau(d,e){return this.a},
aap(d,e){return this.a},
p(d){return"FixedColumnWidth("+A.nW(this.a)+")"}}
C.a00.prototype={
P(){return"StepStatus."+this.b}}
C.NQ.prototype={}
C.a5Q.prototype={
J(){return new C.aLE(A.as(x.y),null,1,!1)}}
C.aLE.prototype={
ga5j(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,A1.md,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
axA(){var w,v=this
if(B.c.aN(v.a.c,new C.c20())){w=v.c
w.toString
N.q7(w,v.ga5j(),0.2)}else v.ga5j().aR(0)},
ah(){this.b8g()
this.axA()},
aI(d){this.aS(d)
this.axA()},
m(){this.ga5j().m()
this.b8h()},
A(d){var w,v,u,t,s=A.a([],x.p)
for(w=A.h1(this.a.c,0,x.u),v=J.ag(w.a),w=w.b,u=new A.fP(v,w);u.t();){t=u.c
t=t>=0?new A.W(w+t,v.gC(v)):A.az(A.de())
s.push(this.bQA(d,t.b,t.a===this.a.c.length-1))}return A.x(s,B.as,null,B.d,B.F,0,B.j)},
bQA(a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.aw(a2).ax,f=M.ih(a2,i.a.w),e=a3.b,d=e===D.Iu||e===D.Iv,a0=a3.a,a1=e.b
if(d)a1=a1+", "+a3.c
w=e===D.Iu||e===D.Iv
v=e===D.avd?1:0
u=x.t
t=B.k.a6(f.a*1.4)
s=a4?0:i.a.r
r=e.a>=2?1:0
q=x.i
r=A.fp(new C.c1Y(i,e,f,g),h,B.ac,f,h,h,new A.aL(h,r,u),q)
p=e===D.U_?0.5:1
o=i.a.f
n=g.k3
m=A.d(a0,h,h,h,h,h,A.ae(h,h,n,h,h,h,h,h,h,h,h,16.5,h,h,B.V,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)
l=d?1:0
k=g.rx
j=x.p
return A.b4(h,h,h,A.fp(new C.c1Z(i,a4,g),new A.B(new A.P(0,0,0,s),A.F(A.a([r,B.cd,A.a1(A.qR(A.x(A.a([new A.b6(new A.aE(0,1/0,o,1/0),new A.bK(B.a2,h,1,m,h),h),A.fp(new C.c2_(),new A.B(AO.mh,A.d(a3.c,h,h,h,h,h,A.ae(h,h,k==null?n:k,h,h,h,h,h,h,h,h,14,h,h,h,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),h),A0.dG,f,h,h,new A.aL(h,l,u),q)],j),B.n,h,B.d,B.e,0,B.j),B.ac,f,p),1)],j),B.n,h,B.d,B.e,0,h),h),B.ac,new A.aS(t),h,h,new A.aL(h,v,u),q),!1,h,h,h,h,!0,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,a0,h,h,w,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,a1)}}
C.aTd.prototype={
ag(d,e){var w,v,u=this,t=u.c,s=t/2,r=t+4,q=e.b-4
if(q<=r)return
$.ar()
w=A.aC()
w.c=2.5
w.d=B.b7
w.r=u.e.gB(0)
d.bQ(new A.q(s,r),new A.q(s,q),w)
t=u.b
if(t>0){v=u.d
w.r=v.gB(v)
d.bQ(new A.q(s,r),new A.q(s,r+(q-r)*t),w)}},
bj(d){return d.b!==this.b||!d.d.u(0,this.d)||!d.e.u(0,this.e)}}
C.aTK.prototype={
ag(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a1.eX(B.G),f=a1.gdu()/2-1.5,e=$.ar(),d=A.aC()
d.b=B.aB
d.c=2.6
d.d=B.b7
d.e=B.c4
d.r=i.r.gB(0)
a0.aX(g,f,d)
w=i.c
if(w>0&&i.d<1){v=i.b
u=v.x
u===$&&A.e()
t=(0.9+0.7*Math.sin(u*3.141592653589793*2)+0.5)*w
w=A.fv(g,f)
v=v.x
u=B.ec.a8(0,i.d)
s=i.f
d.r=s.gB(s)
a0.dn(w,v*3.141592653589793*4-1.5707963267948966,t+(6.283185307179586-t)*u,!1,d)}w=i.d
if(w<=0)return
r=Av.wo.a8(0,w)
v=A.aC()
u=i.f
v.r=u.gB(u)
a0.aX(g,(f+1.3)*r,v)
q=Aj.a5t.a8(0,w)
p=f*0.92
w=x.v
v=g.a
u=g.b
s=p*0.5
e=e.r
if(i.e){o=new A.bi(e,B.a7,h,h,A.a([],w))
o.H(new A.c3(v,u-s))
o.H(new A.aY(v,u+p*0.12))
o.H(new A.c3(v,u+p*0.52))
o.H(new A.aY(v,u+p*0.53))}else{o=new A.bi(e,B.a7,h,h,A.a([],w))
o.H(new A.c3(v-p*0.45,u+p*0.03))
o.H(new A.aY(v-p*0.1,u+p*0.38))
o.H(new A.aY(v+s,u-p*0.34))}for(e=A.oe(o),v=A.a([],x.L),u=new A.of(e,!1,v),s=e.a,n=i.w;u.t();){m=u.c
if(m===0||u.f)A.az(A.jr('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--m
u.hf()
l=v[m].b
l===$&&A.e()
l=l.a.length()
k=e.b
j=A.a([],w)
d.r=n.gB(n)
a0.b0(new A.bi(s,k,h,new A.ct([new A.yb(u,m),0,l*q,!0]),j),d)}},
bj(d){return!0}}
C.arF.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=S.fo(w)
w=s.c
w.toString
v=T.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=A.cd(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
C.a8o.prototype={
P(){return"DeliveryStatus."+this.b}}
C.a8p.prototype={
J(){return new C.aP8(A.as(x.y),null,1,!1)}}
C.aP8.prototype={
ga0k(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,v.a.y,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aC2(){var w,v=this
if(v.a.c===D.b3b){w=v.c
w.toString
N.q7(w,v.ga0k(),0.125)}else v.ga0k().aR(0)},
ah(){this.b8U()
this.aC2()},
aI(d){this.aS(d)
if(d.c!==this.a.c)this.aC2()},
m(){this.ga0k().m()
this.b8V()},
A(d){var w=null,v=A.aw(d),u=this.a,t=u.c,s=t===D.b3d,r=s?0:t.a,q=M.ih(d,u.x)
return A.b4(w,w,w,A.fp(new C.c9v(this,s,q,v.ax),w,B.ac,new A.aS(B.k.a6(q.a*Math.max(1,r))),w,w,new A.aL(w,r,x.t),x.i),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,t.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)}}
C.b1F.prototype={
ag(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=e.b,j=new C.dIo(l)
$.ar()
w=A.aC()
w.b=B.aB
v=l.e
w.c=v
w.d=B.b7
w.e=B.c4
u=l.d
t=B.k.K(1-j.$1(0)*2,0,1)*(1-B.k.K(u,0,1))
if(t>0){s=new A.q(k*0.9,k*0.5)
r=k*0.33*t
q=l.b.x
q===$&&A.e()
p=q*3.141592653589793*2-1.5707963267948966
q=l.f
w.r=q.j(q.a*t).gB(0)
d.aX(s,r,w)
d.bQ(s,s.ak(0,A2.BM(p,r*0.62)),w)
d.bQ(s,s.ak(0,A2.BM(p/12,r*0.42)),w)}q=new C.dIp(l,k,d,w)
o=j.$1(1)
n=k*0.18
m=(l.c-2)*2
q.$3(n*(1-o),j.$1(0),B.k.K(m,0,1))
q.$3(k*0.38,o,B.k.K(m-1,0,1))
if(u>0){s=new A.q(k*0.9,k*0.5)
j=A.aC()
j.r=l.w.gB(0)
d.aX(s,k*0.4*u,j)
j=s.an(0,new A.q(0,k*0.17*u))
q=s.ak(0,new A.q(0,k*0.03*u))
m=l.x
w.r=m.gB(0)
d.bQ(j,q,w)
n=s.ak(0,new A.q(0,n*u))
q=A.aC()
q.r=m.gB(0)
d.aX(n,v*0.62*u,q)}},
bj(d){return!0}}
C.asf.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=S.fo(w)
w=s.c
w.toString
v=T.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=A.cd(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
C.agX.prototype={
J(){return new C.b2l(A.as(x.y),null,1,!1)}}
C.b2l.prototype={
ga6i(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,v.a.x,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ga5Y(){var w,v=this,u=v.e
if(u===$){w=A.bH(null,B.nD,null,1,null,v)
v.e!==$&&A.aW()
v.e=w
u=w}return u},
bWz(){this.a.toString
var w=this.c
w.toString
N.q7(w,this.ga6i(),0)},
ah(){var w,v,u=this
u.bb2()
w=u.ga5Y()
if(w.gbs(0)===B.bA){v=u.c
v.toString
Ai.om(v,w)}u.bWz()},
aI(d){this.aS(d)
this.ga6i().e=this.a.x},
m(){this.ga6i().m()
this.ga5Y().m()
this.bb3()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.aw(d),k=M.ih(d,n.a.y)
n.a.toString
w=n.ga5Y()
v=n.a
u=v.r
t=v.z
s=v.w
r=v.as
v=v.f
q=n.ga6i()
p=n.a
o=p.e
v=A.b4(m,m,m,A.cB(m,m,m,new C.aPH(q,o,p.f,q),new A.ak(v*5.2,v*2.4)),!1,m,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,D.fk7,r,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.S,m)
return A.cS(w,new C.dJE(n,B.h7),A.cB(new Al.JI(k,t,B.h7,B.t,new A.B(s,new A.fb(v,k,m,D.bCH,V.a5s,A.oH(),new C.dJF(B.h7),m),m),m),m,m,new C.aN4(l.ax.k2,u,!1,m),B.ay),m)}}
C.aPH.prototype={
ag(d,e){var w,v,u,t,s,r,q,p,o,n,m
for(w=this.d,v=w/2,u=e.a-w,t=e.b,s=t-v,w=t-w,t=this.c,r=t.a,q=this.b,p=0;p<3;++p){o=q.x
o===$&&A.e()
n=B.k.a2(o-p*0.13,1)
m=n<0.5?Math.sin(n*2*3.141592653589793):0
$.ar()
o=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
o.r=t.j(r*(0.5+0.5*m)).gB(0)
d.aX(new A.q(v+p*u/2,s-m*w),v*(0.88+0.16*m),o)}},
bj(d){return!d.c.u(0,this.c)||d.d!==this.d}}
C.aN4.prototype={
ag(d,e){var w,v=e.a,u=e.b,t=Math.min(this.c,Math.min(v,u)/2),s=new A.ao(t,t),r=new A.bi($.ar().r,B.a7,null,null,A.a([],x.v))
r.H(new A.c3(t,0))
w=v-t
r.H(new A.aY(w,0))
r.iM(new A.q(v,t),s)
r.H(new A.aY(v,u-t))
r.iM(new A.q(w,u),s)
r.H(new A.aY(t,u))
r.H(new A.ec(t*0.55,u,t*0.38,u-t*0.16))
r.H(new A.ec(t*0.05,u+1,-t*0.3,u))
r.H(new A.ec(0,u-t*0.28,0,u-t*0.72))
r.H(new A.aY(0,t))
r.iM(new A.q(t,0),s)
r.H(new A.di())
w=A.aC()
w.r=this.b.gB(0)
d.b0(r,w)},
bj(d){var w
if(d.b.u(0,this.b))w=d.c!==this.c
else w=!0
return w}}
C.atT.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=S.fo(w)
w=s.c
w.toString
v=T.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=A.cd(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
var z=a.updateTypes(["~()","aa<~>()","C(uX)","C(ta)","X<c,@>(ta)","C(q1)","c(q1)","X<c,@>(yh)","X<c,@>(uX)","K8()","p(ta,ta)","UL(A)","c(yh)","Pg(A)","~([C?])","X<c,@>(q1)","C(NQ)","c(c)","aa<O<q1>>({dificuldade!c,flashcards!C,quantidade!p,questoes!C,tema!c})"])
C.e0y.prototype={
$1(d){var w,v=d.dB(0),u=D.d68.h(0,v.toLowerCase())
if(u==null)return v
if(v===v.toUpperCase())return u.toUpperCase()
w=v[0]
if(w===w.toUpperCase())return u[0].toUpperCase()+B.b.aC(u,1)
return u},
$S:13}
C.e0i.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.e0j.prototype={
$1(d){return d.length!==0},
$S:1}
C.bwy.prototype={
$1(d){return d.aJ()},
$S:z+7}
C.bfU.prototype={
$1(d){return d.aJ()},
$S:z+8}
C.dSU.prototype={
$0(){var w=this.a
return new C.K8(!1,B.b.S(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.QX)},
$S:z+9}
C.e2g.prototype={
b_S(d,e){var w=0,v=A.m(x.cB),u,t=2,s=[],r=this,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.b.a3(d).aB(0,"status, expires_at").ab("user_id",r.c.a).iv("status",e).jr("expires_at.is.null,expires_at.gt."+r.d).bH(1).aH(0,B.bf),$async$$2)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$2,v)},
$2(d,e){return this.b_S(d,e)},
$S:605}
C.cuu.prototype={
$0(){return this.a.Pi(this.b)},
$S:0}
C.cuv.prototype={
$0(){return this.a.Pi(this.b)},
$S:0}
C.cut.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.cuw.prototype={
$1(d){return"|\n|"},
$S:13}
C.cux.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.length
if(e===0)e=1
w=Math.max(a0.b/e,B.k.K(112*h.c,112,180))
v=A.K(x.S,x.bA)
for(u=0;u<e;++u)v.n(0,u,new C.aAK(w))
t=x.p
s=A.a([],t)
for(r=f.length,q=h.a,p=h.d,o=h.e-2,n=0;n<f.length;f.length===r||(0,A.J)(f),++n){u=f[n]
m=p.UM(o,B.q)
l=q.Iw(u,m)
s.push(new A.B(B.dV,C.aeG(new A.bo(g,l,g,B.a3,g,g,g,g,g,g,g),m),g))}s=A.a([new G.kp(D.aKc,s)],x.d)
for(r=h.f,m=r.length,n=0;n<r.length;r.length===m||(0,A.J)(r),++n){k=r[n]
l=A.a([],t)
for(u=0;u<f.length;++u){j=u<k.length?k[u]:""
i=p.UM(o,B.q)
j=q.Iw(j,i)
l.push(new A.B(B.dV,C.aeG(new A.bo(g,j,g,B.a3,g,g,g,g,g,g,g),i),g))}s.push(new G.kp(g,l))}return A.dp(new A.a9(w*e,g,G.a0e(D.dZP,s,v,A8.uS,A8.tl),g),g,B.E,g,g,g,g,!1,B.a9)},
$S:176}
C.bJh.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:213}
C.bJi.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.ad(d,B.ak,x.w).w.ax)return g
w=A.dr(B.qO,e,D.b23)
v=x.I
return A.hd(new A.da(new A.c8(D.aK9,B.ax,new A.px(e.gbs(e)===B.bT&&f.gbs(f)===B.bA,g,u),u),u),new A.b_(w,new A.aL(B.kY,B.G,v),v.i("b_<bp.T>")),u,!0)},
$C:"$4",
$R:4,
$S:205}
C.dSf.prototype={
$1(d){return C.ekk(this.b,null,this.a)},
$S:1436}
C.d6j.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.d6h.prototype={
$2(d,e){return B.m.ad(e.d,d.d)},
$S:z+10}
C.d6i.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.d6U.prototype={
$1(d){return d.a!==this.a.f},
$S:z+3}
C.d6V.prototype={
$1(d){return d.aJ()},
$S:z+4}
C.d6l.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gd9(v).Q
v.toString
w.fl(v,B.ce,B.eG)}},
$S:4}
C.d6P.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.eY.ky(1073741824)
B.c.a9(w.r)
w.d.cm(0,B.bO)
w.ax=w.at=null},
$S:0}
C.d5P.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a9(w)
B.c.v(w,v.c)},
$S:0}
C.d6r.prototype={
$0(){var w=this.a,v=w.w,u=A.a2(v).i("V<1>")
v=A.I(new A.V(v,new C.d6q(this.b),u),u.i("L.E"))
return w.w=v},
$S:0}
C.d6q.prototype={
$1(d){return d.a!==this.a.a},
$S:z+3}
C.d6s.prototype={
$1(d){return d.aJ()},
$S:z+4}
C.d6z.prototype={
$0(){var w=this.a,v=Date.now(),u=B.eY.ky(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.uX(""+1000*v+"-"+u,"user",this.b,t,D.G5,null,s,r))
w.d.cm(0,B.bO)
w.ax=w.at=null
w.Q=!0},
$S:0}
C.d6A.prototype={
$1(d){return d.f==null},
$S:z+2}
C.d6E.prototype={
$1(d){var w,v,u=this.a
if(u.c==null||d.length===0)return
u.l(new C.d6G(u,this.b,d))
w=u.e.f
if(w.length!==0){v=B.c.gd9(w).at
v.toString
w=B.c.gd9(w).Q
w.toString
w=v>w-240}else w=!1
if(w)u.a0Q()},
$S:2}
C.d6G.prototype={
$0(){var w,v,u,t=this.a
t.y=!0
t=t.r
u=this.b
w=B.c.kv(t,new C.d6F(u))
v=new C.uX(u,"assistant",this.c,Date.now(),D.G5,null,null,null)
if(w<0)t.push(v)
else t[w]=v},
$S:0}
C.d6F.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.d6B.prototype={
$0(){var w,v,u,t,s=this.b
s.z=s.y=!1
s=s.r
u=this.c
w=B.c.kv(s,new C.d6y(u))
t=this.a
v=new C.uX(u,"assistant",t.a.a,Date.now(),t.a.b,null,null,null)
if(w<0)s.push(v)
else s[w]=v},
$S:0}
C.d6y.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.d6C.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.uX(""+1000*w+"-"+B.eY.ky(1073741824),"assistant",this.b,Date.now(),D.G5,this.c,null,null))},
$S:0}
C.d6D.prototype={
$0(){var w=this.a
w.y=w.Q=!1},
$S:0}
C.d5Z.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dMp,D.dM5],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
q=w[s]
r.a=null
q=q.a
p=q[0]
r.a=p
o=q[1]
n=q[2]
m=q[3]
q=B.o.j(0.2)
q=A.v(k,A.am(o,B.o,k,k,k,18),B.h,k,k,new A.t(q,k,k,k,k,k,B.af),k,36,k,k,k,k,k,36)
l=A.d(n,k,k,k,k,k,B.h5,k,k,k)
j.push(A.is(!1,k,k,k,!0,k,k,k,!0,k,new A.z("chat-anexo-"+p,u),q,k,k,k,k,new C.d5Y(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dF,k,k,k),k,l,k,k))}return A.cp(!0,new A.B(Z.a13,A.x(j,B.i,k,B.d,B.F,0,B.j),k),B.W,!0)},
$S:51}
C.d5Y.prototype={
$0(){A.af(this.c,!1).aK(null)
this.b.I_(this.a.a)},
$S:0}
C.d6m.prototype={
$0(){var w=this.b,v=this.a.a
w.at=v
w.ax=new C.K8(!0,B.b.S(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.u)},
$S:0}
C.d6n.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.d6x.prototype={
$1(d){return new C.UL(this.a.a,null)},
$S:z+11}
C.d6I.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.CW
v.l(new C.d6J(v,e,w.length===0?d:w+" "+d))},
$S:606}
C.d6J.prototype={
$0(){var w,v=this.a
v.ch=!this.b
v=v.d
w=this.c
v.sd8(0,w)
v.sv7(A.tP(B.au,w.length))},
$S:0}
C.d6M.prototype={
$1(d){return this.a.$2(d,!1)},
$S:2}
C.d6L.prototype={
$1(d){return this.a.$2(d,!0)},
$S:2}
C.d6K.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.d6H(w))
w.yh(d)},
$S:2}
C.d6H.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.d6N.prototype={
$0(){var w=this.a
return w.ch=w.gagY().b},
$S:0}
C.d6O.prototype={
$0(){return this.a.ch=!1},
$S:0}
C.d6S.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.ak1()},
$S:0}
C.d6T.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.r(12),r=t?B.o.j(0.15):B.K,q=t?B.f:B.b9
q=A.d(u.b,w,1,B.x,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,16,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.is(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new C.d6Q(v,this.b,u),!1,w,w,new A.bl(s,B.A),w,w,A.d(v.bqa(u.d),w,w,w,w,w,B.bz,w,w,w),r,q,A.bd(w,w,w,w,D.bvD,w,w,new C.d6R(v,u),w,w,w,"Excluir conversa",w),w)},
$S:251}
C.d6R.prototype={
$0(){return this.a.Qe(this.b)},
$S:0}
C.d6Q.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bde(this.c)},
$S:0}
C.d5V.prototype={
$4(d,e,f,g){var w=x.I
return A.hd(g,new A.b_(A.dr(B.aw,e,null),new A.aL(B.zL,B.G,w),w.i("b_<bp.T>")),null,!0)},
$S:107}
C.d5U.prototype={
$3(d,e,f){var w=null
return new A.bK(B.a2,w,w,A.b3(!1,B.H,!0,w,this.a.aIW(new C.d5T(d)),B.h,B.K,0,w,w,w,w,w,B.T),w)},
$C:"$3",
$R:3,
$S:292}
C.d5T.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.d6k.prototype={
$1(d){return B.b.aP(B.m.p(d),2,"0")},
$S:31}
C.d6W.prototype={
$2(d,e){var w=this.a,v=w.r
if(e===v.length)return D.fu1
return w.biK(v[e])},
$S:27}
C.d64.prototype={
$0(){return AA.oI(this.b,this.a.a.d)},
$S:0}
C.d6p.prototype={
$0(){var w=this.a
w.l(new C.d6o(w,this.b))},
$S:0}
C.d6o.prototype={
$0(){var w=this.a.d,v=this.b
w.sd8(0,v)
w.sv7(A.tP(B.au,v.length))},
$S:0}
C.d60.prototype={
$0(){return this.a.bdE(this.b)},
$S:0}
C.d61.prototype={
$0(){return this.a.bmZ(this.b)},
$S:0}
C.d62.prototype={
$0(){var w=this.a
return w.l(new C.d6_(w))},
$S:0}
C.d6_.prototype={
$0(){return this.a.z=!0},
$S:0}
C.d63.prototype={
$0(){return this.a.RA(this.b.f)},
$S:0}
C.d6t.prototype={
$1(d){var w,v,u=A.U("[a-z\xe0-\xff0-9]+",!0,!1,!1,!1).hd(0,d.toLowerCase())
u=A.eU(u,new C.d6u(),A.N(u).i("L.E"),x.N)
w=A.N(u).i("V<L.E>")
v=A.I(new A.V(u,new C.d6v(),w),w.i("L.E"))
B.c.ek(v)
return B.c.a5(v," ")},
$S:7}
C.d6u.prototype={
$1(d){var w=d.b[0]
w.toString
return w},
$S:323}
C.d6v.prototype={
$1(d){return!D.dTI.k(0,d)},
$S:1}
C.d6w.prototype={
$1(d){return this.a.$1(d.a)},
$S:z+12}
C.d5W.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
C.d5X.prototype={
$1(d){var w,v,u="Tema da resposta",t=B.b.q(this.a.a),s=A.U("\\s+",!0,!1,!1,!1),r=A.a5(t,s," ")
t=A.U("^(o que \xe9|o que e|explique|explica|como funciona|qual \xe9|qual e)\\s+",!1,!1,!1,!1)
r=A.a5(r,t,"")
t=A.U("[?.!]+$",!0,!1,!1,!1)
r=B.b.q(A.a5(r,t,""))
if(r.length===0){w=A.U("^#{1,3}\\s*(.+)$",!0,!1,!0,!1).br(this.c.c)
t=w==null?null:w.b[1]
r=B.b.q(t==null?u:t)}if(r.length>90)r=B.b.q(B.b.a_(r,0,90))
t=r.length===0?u:r
s=this.b
v=s.as
v=v!=null&&v.b===!1
s.a.toString
return new C.Pg(t,!v,null,null)},
$S:z+13}
C.d5S.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ad(d,B.X,x.w).w,m=x.p,l=A.F(A.a([D.bzI,B.ah,D.baB,A.bd(o,o,o,o,A5.eK,o,o,new C.d5Q(d),o,o,o,"Fechar",o)],m),B.i,o,B.d,B.e,0,o),k=A.a([],m)
if(this.a.e.length===0)k.push(D.dm2)
w=this.b
if(w.length===0)k.push(D.esN)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=A.d(t.a,o,o,o,o,o,H.bY,o,o,o)
r=t.b
q=r==null
r=q?o:A.d(r,o,o,o,o,o,L.B5,o,o,o)
p=q?o:D.bz2
k.push(A.is(!1,B.W,o,o,!0,o,o,o,!0,o,o,D.bxH,o,o,o,o,q?o:new C.d5R(t),!1,o,o,o,o,o,r,o,s,p,o))}return A.cp(!0,new A.b6(new A.aE(0,1/0,0,n.a.b*0.72),A.x(A.a([new A.B(Be.a1C,l,o),new A.bR(1,B.ap,A.bu(!0,o,k,o,o,AT.a1J,o,o,B.B,!1),o)],m),B.i,o,B.d,B.F,0,B.j),o),B.W,!0)},
$S:51}
C.d5Q.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.d5R.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:p=s.a.b
p.toString
r=A.jT(p)
w=r!=null?2:3
break
case 2:u=5
w=8
return A.b(A.je(r,B.ei,null),$async$$0)
case 8:u=1
w=7
break
case 5:u=4
o=t.pop()
w=7
break
case 4:w=1
break
case 7:case 3:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
C.d6a.prototype={
$0(){var w=this.a
return w.l(new C.d69(w))},
$S:0}
C.d69.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.d6b.prototype={
$0(){var w=this.a
return w.l(new C.d68(w,this.b))},
$S:0}
C.d68.prototype={
$0(){var w=this.a.d,v=this.b
w.sd8(0,v)
w.sv7(A.tP(B.au,v.length))},
$S:0}
C.d6c.prototype={
$0(){var w=this.a
return w.l(new C.d67(w))},
$S:0}
C.d67.prototype={
$0(){this.a.d.cm(0,B.bO)
return null},
$S:0}
C.d6d.prototype={
$0(){var w=this.a
return w.l(new C.d66(w))},
$S:0}
C.d66.prototype={
$0(){var w=this.a
w.ax=w.at=null},
$S:0}
C.d6e.prototype={
$1(d){return this.a.l(new C.d65())},
$S:2}
C.d65.prototype={
$0(){},
$S:0}
C.d6f.prototype={
$1(d){return this.a.aHC()},
$S:2}
C.d6g.prototype={
$0(){return this.a.aHC()},
$S:0}
C.d4s.prototype={
$1(d){return d.b===B.u4},
$S:530}
C.d4t.prototype={
$0(){return J.eL(this.a.a.c)},
$S:531}
C.d4u.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d4v.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.d4w.prototype={
$0(){return this.a.e=!0},
$S:0}
C.d4x.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d4y.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d4z.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.c53.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=m/2,k=m*0.47,j=this.a,i=j.gHw(),h=i.x
h===$&&A.e()
w=0.5+0.5*Math.sin(h*60/3.2*2*3.141592653589793)
h=A.a([A.cN(0,A.cB(n,n,n,new C.aPt(i.x*60,w,n),B.ay),n,0,0,0),A.b8(32,new A.c8(new A.t(n,n,n,n,n,new A.jq(B.v,0.5,B.O,n,0,A.a([B.o.j(0.22+0.1*w),B.K],x.W),n,n),B.af),B.ax,n,n),n,n,32,32,32,n)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=j.Pj(s,4.2)
q=B.dA.a8(0,j.Pj(s,4.2))
p=B.k.K(Math.sin(j.Pj(s,4.2)*3.141592653589793),0,1)
o=new A.av(B.o.j(0.35),1,B.D,-1)
q=A.eP(B.v,new A.mm(0.45*p,A.v(n,n,B.h,n,n,new A.t(n,n,new A.br(o,o,o,o),n,n,n,B.af),n,176,n,n,n,n,n,176),n),n,1.5-1.2*q,n,n)
h.push(new A.cV(B.v,n,n,new A.nO(A.agQ(r*140*3.141592653589793/180),n,B.v,!0,n,q,n),n))}h.push(A.aP(A.lC(B.v,i.x*60/24*2*3.141592653589793,D.b2k,n),n,n,n))
for(t=0;t<8;++t)h.push(new A.eh(new C.c51(j,D.c6r[t],m,l,k),n))
for(t=0;t<8;++t)h.push(new A.eh(new C.c52(j,D.ckb[t],m,l,k),n))
j=m*0.155
m*=0.31
h.push(A.b8(n,A.eP(B.v,A.v(n,n,B.h,n,n,new A.t(n,n,A.ai(E.iK.j(0.72+0.2*w),1.6),n,A.a([new A.bt(2,B.am,E.iM.j(0.38+0.22*w),B.G,26+16*w),new A.bt(5,B.am,B.o.j(0.42),B.G,48)],x.V),D.dAM,B.af),n,m,D.fdY,n,n,n,n,m),n,1+0.025*w,n,n),n,n,l-j,n,k-j,n))
return new A.aK(B.Q,n,B.Y,B.h,h,n)},
$S:54}
C.c51.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.Pj(n[2],n[3]),l=B.ec.a8(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.k.K(w,0,1)
t=Math.sin(i)
s=A.ai(n[4].j(0.31),1)
r=A.r(999)
q=A.a([new A.bt(0,B.am,n[4].j(0.21),B.G,14)],x.V)
return A.b8(o,A.aBa(A.fj(A.lC(B.v,0.38*l*t,A.eP(B.v,A.v(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.ae(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.V,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.t(D.aXR,o,s,r,q,o,B.l),o,o,o,o,AD.uB,o,o,o),o,0.98-0.9*l,o,o),o),o,u),!0,Z.S6),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:200}
C.c52.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.Pj(o[2],o[3]),m=B.ec.a8(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.k.K(w,0,1)
t=(B.k.ai(o[1],45)&1)===0?2.1:-2.1
s=A.ai(o[4].j(0.42),1)
r=A.a([new A.bt(0,B.am,o[4].j(0.28),B.G,16)],x.V)
return A.b8(p,A.aBa(A.fj(A.lC(B.v,t*m,A.eP(B.v,A.v(p,A.am(o[0],o[4],p,p,p,18),B.h,p,p,new A.t(D.aTq,p,s,p,r,p,B.af),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p),p),p,u),!0,Z.S6),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:200}
C.cqS.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cqR(w))},
$S:44}
C.cqR.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cqO.prototype={
$2(d,e){var w=this.a.gC1().x
w===$&&A.e()
return A.lC(B.v,w*2*3.141592653589793,e,null)},
$S:62}
C.cqP.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bC)
t=w.gC1().x
t===$&&A.e()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.eP(B.v,A.v(s,s,B.h,s,s,B.i9,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.F(q,B.i,s,B.d,B.e,0,s)},
$S:178}
C.cqQ.prototype={
$2(d,e){var w,v=null,u=this.b.gC1().x
u===$&&A.e()
w=this.a
return A.r4(new A.ep(-1+3.5*B.k.a2(u+w.a,1),0),new A.c8(new A.t(v,v,v,v,v,new A.aZ(B.a2,B.aE,B.O,A.a([B.K,B.o.j(w.b),B.K],x.W),v,v),B.l),B.ax,v,v),v,0.5)},
$S:1438}
C.c29.prototype={
$1(d){var w
$.ar()
w=A.aC()
w.b=B.aB
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1439}
C.dQK.prototype={
$1(d){var w=J.w(this.a,d)
return A.n(w==null?"":w)},
$S:7}
C.dXz.prototype={
$2(d,e){var w=new C.dXC(this.a),v=this.b,u=C.dQJ(d,v,D.QY),t=w.$1(d)
return B.k.ad(C.dQJ(e,v,D.QY)+w.$1(e),u+t)},
$S:101}
C.dXC.prototype={
$1(d){var w=J.w(d,"nivel")
return B.b.k(C.b5u(A.n(w==null?"":w)),C.b5u(this.a))?2:0},
$S:607}
C.dXA.prototype={
$1(d){return d.length!==0},
$S:1}
C.dXB.prototype={
$2(d,e){var w=this.a
return B.m.ad(C.dQJ(e,w,D.R5),C.dQJ(d,w,D.R5))},
$S:101}
C.c4o.prototype={
$2(d,e){var w,v=null,u=this.a.gPk().x
u===$&&A.e()
w=-1.4+u*2.8
return new A.c8(new A.t(v,v,v,v,v,new A.aZ(new A.ep(w-0.35,0),new A.ep(w+0.35,0),B.O,A.a([B.f.j(0),B.f.j(0.28),B.f.j(0)],x.W),v,v),B.l),B.ax,v,v)},
$S:339}
C.cmT.prototype={
$0(){return this.a.Q="Escreva o tema e escolha quest\xf5es, flashcards ou os dois."},
$S:0}
C.cmU.prototype={
$0(){var w=this.a
w.x=!0
w.Q=null
w.z=!1
w.at.a9(0)
w.ax.a9(0)},
$S:0}
C.cmV.prototype={
$1(d){return d.aJ()},
$S:z+15}
C.cmW.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.x=!1
w.Q=J.bG(v)?"Ainda n\xe3o h\xe1 quest\xf5es ou flashcards guardados para esse tema. Tente um tema mais curto, como o nome do instituto ou do artigo.":null},
$S:0}
C.cmX.prototype={
$0(){var w=this.a
w.x=!1
w.Q="N\xe3o consegui montar a pr\xe1tica agora. Confira a conex\xe3o e tente de novo."},
$S:0}
C.cn1.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cn2.prototype={
$1(d){return d.b==="questao"},
$S:z+5}
C.cn3.prototype={
$1(d){return d.b==="flashcard"},
$S:z+5}
C.cn4.prototype={
$1(d){return d.a},
$S:z+6}
C.cn5.prototype={
$1(d){return d.a},
$S:z+6}
C.cn6.prototype={
$0(){var w=this.a
w.y=!1
w.Q="Salvo. Quest\xf5es no caderno e flashcards no deck deste aparelho."},
$S:0}
C.cn7.prototype={
$0(){var w=this.a
w.y=!1
w.Q="N\xe3o consegui salvar agora. A pr\xe1tica continua aberta aqui."},
$S:0}
C.cmS.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cnd.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.cne.prototype={
$0(){var w=this.a
return w.l(new C.cnc(w))},
$S:0}
C.cnc.prototype={
$0(){var w=this.a
w.f=w.e=!0},
$S:0}
C.cnf.prototype={
$0(){var w=this.a
return w.l(new C.cnb(w))},
$S:0}
C.cnb.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cng.prototype={
$0(){var w=this.a
return w.l(new C.cna(w))},
$S:0}
C.cna.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cnh.prototype={
$0(){var w=this.a
return w.l(new C.cn9(w,this.b))},
$S:0}
C.cn9.prototype={
$0(){var w=this.a,v=w.a.d?20:5
return w.r=B.m.K(this.b,1,v)},
$S:0}
C.cni.prototype={
$0(){var w=this.a
return w.l(new C.cn8(w,this.b))},
$S:0}
C.cn8.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cn_.prototype={
$0(){var w=this.b
return w.l(new C.cmZ(this.a,w,this.c))},
$S:0}
C.cmZ.prototype={
$0(){var w=this.a
this.b.at.n(0,this.c,w.a)
return w.a},
$S:0}
C.cn0.prototype={
$0(){var w=this.a
return w.l(new C.cmY(w,this.b))},
$S:0}
C.cmY.prototype={
$0(){return this.a.ax.E(0,this.b)},
$S:0}
C.c20.prototype={
$1(d){return d.b===D.Iu},
$S:z+16}
C.c1Z.prototype={
$3(d,e,f){var w,v,u,t=null
if(this.b)w=t
else{w=D.bDs.a8(0,e)
v=this.a.a
u=v.f
v=v.d
w=new C.aTd(w,u,v,this.c.k3.j(0.18),t)}return A.cB(f,t,t,w,B.ay)},
$S:79}
C.c1Y.prototype={
$3(d,e,f){var w=this,v=null,u=w.b,t=u===D.U_?0:1
return A.fp(new C.c1X(w.a,e,u,w.d),v,B.ac,w.c,v,v,new A.aL(v,t,x.t),x.i)},
$S:354}
C.c1X.prototype={
$3(d,e,f){var w,v,u=this,t=u.a,s=t.a.f,r=t.ga5j(),q=u.c===D.Iv
t=t.a
if(q)t=t.e
else t=t.d
w=u.d
v=w.k3.j(0.26)
w=q?B.f:w.c
return A.cB(null,null,null,new C.aTK(r,e,u.b,q,t,v,w,r),new A.ak(s,s))},
$S:79}
C.c2_.prototype={
$3(d,e,f){var w=null
return e<=0?AM.TQ:A.ky(new A.bK(B.aI,w,e,A.fj(f,w,e),w),B.t,w)},
$S:1442}
C.c9v.prototype={
$3(d,e,f){var w=this,v=null,u=w.b,t=u?1:0
u=u?B7.Is:B.ce
return A.fp(new C.c9u(w.a,e,w.d),v,u,w.c,v,v,new A.aL(v,t,x.t),x.i)},
$S:354}
C.c9u.prototype={
$3(d,e,f){var w,v,u,t=this.a,s=t.a.d,r=t.ga0k()
t=t.a
w=t.d
v=t.f
u=t.r
return A.cB(null,null,null,new C.b1F(r,this.b,e,w*0.105,v,u,t.w,this.c.k2,r),new A.ak(s*1.5,s))},
$S:79}
C.dIo.prototype={
$1(d){return A0.dG.a8(0,B.k.K(this.a.c-d,0,1))},
$S:5}
C.dIp.prototype={
$3(d,e,f){var w,v,u,t,s,r=this
if(e<=0)return
w=new A.bi($.ar().r,B.a7,null,null,A.a([],x.v))
v=r.b
w.H(new A.c3(v*0.22+d,v*0.52))
w.H(new A.aY(v*0.44+d,v*0.74))
w.H(new A.aY(v*0.88+d,v*0.26))
u=new A.wf(new A.of(A.oe(w),!1,A.a([],x.L))).gN(0)
v=u.a
v.hf()
t=v.e[u.b].b
t===$&&A.e()
t=A.OV(v.a,u,0,t.a.length()*e,!0)
v=r.d
s=r.a
v.r=A.aH(s.f,s.r,f).gB(0)
r.c.b0(t,v)},
$S:198}
C.dJE.prototype={
$2(d,e){var w,v=null,u=this.a.ga5Y(),t=u.x
t===$&&A.e()
w=V.ava.a8(0,t)
u=Math.min(1,u.x*5)
return A.fj(A.eP(this.b,e,v,0.4+0.6*w,v,v),v,u)},
$S:97}
C.dJF.prototype={
$2(d,e){var w,v=null,u=A.a([],x.p)
for(w=J.ag(e);w.t();)u.push(new A.dz(0,v,v,0,v,v,w.gC(w),v))
if(d!=null)u.push(d)
return new A.aK(this.a,v,B.Y,B.t,u,v)},
$S:129};(function aliases(){var w=C.arY.prototype
w.b8B=w.m
w=C.asD.prototype
w.b9o=w.m
w=C.arS.prototype
w.b8v=w.m
w=C.arF.prototype
w.b8g=w.ah
w.b8h=w.m
w=C.asf.prototype
w.b8U=w.ah
w.b8V=w.m
w=C.atT.prototype
w.bb2=w.ah
w.bb3=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a.installInstanceTearOff,t=a.installStaticTearOff
w(C,"f0i","av9",17)
var s
v(s=C.apt.prototype,"gbWg","amY",0)
v(s,"gbHL","ak1",0)
v(s,"gbgn","bgo",0)
v(s,"gaHZ","a3p",1)
v(s,"gbdL","bdM",0)
v(C.apr.prototype,"gbVo","Tw",1)
u(C.aig.prototype,"gbn_",0,0,null,["$1","$0"],["aAi","aAh"],14,0,0)
t(C,"f0j",0,null,["$5$dificuldade$flashcards$quantidade$questoes$tema"],["b6G"],18,0)
v(s=C.akx.prototype,"gbvv","Ij",1)
v(s,"gbn0","C2",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.e0y,C.e0i,C.e0j,C.bwy,C.bfU,C.cut,C.cuw,C.bJh,C.bJi,C.dSf,C.d6U,C.d6V,C.d6l,C.d6q,C.d6s,C.d6A,C.d6E,C.d6F,C.d6y,C.d5Z,C.d6x,C.d6M,C.d6L,C.d6K,C.d5V,C.d5U,C.d6k,C.d6t,C.d6u,C.d6v,C.d6w,C.d5W,C.d5X,C.d5S,C.d6e,C.d6f,C.d4s,C.c51,C.c52,C.cqS,C.c29,C.dQK,C.dXC,C.dXA,C.cmV,C.cn2,C.cn3,C.cn4,C.cn5,C.cmS,C.c20,C.c1Z,C.c1Y,C.c1X,C.c2_,C.c9v,C.c9u,C.dIo,C.dIp])
v(A.T,[C.yh,C.NS,C.K8,C.uX,C.ta,C.aH4,C.NN,C.E1,C.q1,C.aA3,C.NQ])
v(A.c7,[C.dSU,C.cuu,C.cuv,C.d6j,C.d6i,C.d6P,C.d5P,C.d6r,C.d6z,C.d6G,C.d6B,C.d6C,C.d6D,C.d5Y,C.d6m,C.d6n,C.d6J,C.d6H,C.d6N,C.d6O,C.d6S,C.d6R,C.d6Q,C.d5T,C.d64,C.d6p,C.d6o,C.d60,C.d61,C.d62,C.d6_,C.d63,C.d5Q,C.d5R,C.d6a,C.d69,C.d6b,C.d68,C.d6c,C.d67,C.d6d,C.d66,C.d65,C.d6g,C.d4t,C.d4u,C.d4v,C.d4w,C.d4x,C.d4y,C.d4z,C.cqR,C.cmT,C.cmU,C.cmW,C.cmX,C.cn1,C.cn6,C.cn7,C.cnd,C.cne,C.cnc,C.cnf,C.cnb,C.cng,C.cna,C.cnh,C.cn9,C.cni,C.cn8,C.cn_,C.cmZ,C.cn0,C.cmY])
v(A.co,[C.e2g,C.cux,C.d6h,C.d6I,C.d6T,C.d6W,C.c53,C.cqO,C.cqP,C.cqQ,C.dXz,C.dXB,C.c4o,C.dJE,C.dJF])
v(A.Q,[C.abl,C.Co,C.UL,C.aif,C.al2,C.a71,C.Pg,C.a5Q,C.a8p,C.agX])
v(A.Z,[C.aTO,C.apt,C.apr,C.arY,C.asD,C.arS,C.akx,C.arF,C.asf,C.atT])
u(C.aHf,A.EP)
u(C.aig,C.arY)
u(C.aSx,C.asD)
v(A.bw,[C.aLM,C.aPt,C.aTd,C.aTK,C.b1F,C.aPH,C.aN4])
u(C.aMR,C.arS)
v(A.eQ,[C.a96,C.bkL,C.a00,C.a8o])
v(A.R,[C.aA5,C.aKm,C.awM])
u(C.aAK,G.za)
u(C.aLE,C.arF)
u(C.aP8,C.asf)
u(C.b2l,C.atT)
w(C.arY,A.es)
w(C.asD,A.es)
w(C.arS,A.es)
w(C.arF,U.f6)
w(C.asf,U.f6)
w(C.atT,U.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"abl":{"Q":[],"h":[]},"UL":{"Q":[],"h":[]},"aif":{"Q":[],"h":[]},"al2":{"Q":[],"h":[]},"E1":{"bE":[]},"aTO":{"Z":["abl"]},"aHf":{"EP":["~"],"pf":["~"],"hq":["~"],"kr":["~"],"f7":["~"],"f7.T":"~","hq.T":"~"},"Co":{"Q":[],"h":[]},"apt":{"Z":["Co"]},"apr":{"Z":["UL"]},"aig":{"Z":["aif"]},"aSx":{"Z":["al2"]},"aLM":{"bw":[],"aO":[]},"aPt":{"bw":[],"aO":[]},"a71":{"Q":[],"h":[]},"Pg":{"Q":[],"h":[]},"aMR":{"Z":["a71"]},"akx":{"Z":["Pg"]},"aA5":{"R":[],"h":[]},"aKm":{"R":[],"h":[]},"awM":{"R":[],"h":[]},"aAK":{"za":[]},"a5Q":{"Q":[],"h":[]},"aLE":{"Z":["a5Q"]},"aTd":{"bw":[],"aO":[]},"aTK":{"bw":[],"aO":[]},"a8p":{"Q":[],"h":[]},"aP8":{"Z":["a8p"]},"b1F":{"bw":[],"aO":[]},"agX":{"Q":[],"h":[]},"b2l":{"Z":["agX"]},"aPH":{"bw":[],"aO":[]},"aN4":{"bw":[],"aO":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.G
return{B:w("NN"),u:w("NQ"),l:w("NS"),M:w("c5<c>"),G:w("ta"),x:w("yh"),c:w("q1"),a:w("o<NQ>"),L:w("o<vY>"),V:w("o<bt>"),W:w("o<E>"),A:w("o<ta>"),Z:w("o<aA3>"),Y:w("o<yh>"),R:w("o<fQ>"),r:w("o<q1>"),b:w("o<aV>"),E:w("o<O<c>>"),X:w("o<X<c,@>>"),T:w("o<uX>"),J:w("o<yB>"),v:w("o<dG>"),s:w("o<c>"),d:w("o<kp>"),k:w("o<ms>"),p:w("o<h>"),n:w("o<M>"),m:w("o<aa<C>()>"),Q:w("cg<Z<Q>>"),C:w("cg<qD<~>>"),o:w("O<q1>"),j:w("O<@>"),P:w("X<c,@>"),f:w("X<@,@>"),e:w("ab<c,c>"),w:w("dc"),_:w("uX"),K:w("T"),g:w("acX<T?>"),bj:w("K8"),F:w("oo"),bX:w("aH4"),N:w("c"),bA:w("za"),I:w("aL<q>"),t:w("aL<M>"),O:w("z<c>"),U:w("V<c>"),h:w("bJ<~>"),d4:w("b1<~>"),q:w("fC"),y:w("hw"),cB:w("C"),i:w("M"),z:w("@"),S:w("p"),D:w("NS?"),aL:w("O<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aBR=new C.NN(!1,null)
D.aBS=new C.NN(!0,null)
D.Kg=new C.NN(!0,!0)
D.fxR=new C.bkL(2,"entregue")
D.aY1=new A.E(1,0.8509803921568627,0.17647058823529413,0.22745098039215686,B.p)
D.ey5=new C.aKm(null)
D.aBY=new A.bK(B.aE,null,null,D.ey5,null)
D.aHd=new C.awM(null)
D.aBZ=new A.bK(B.a2,null,null,D.aHd,null)
D.b6K=new A.P(16,10,16,6)
D.erF=new A.H("Conversas passadas",null,An.J8,null,null,null,null,null,null,null,null)
D.dmO=new A.B(D.b6K,D.erF,null)
D.aC2=new A.bK(B.a2,null,null,D.dmO,null)
D.aIe=new A.aD(B.eR,B.eR,B.eR,B9.HI)
D.aJe=new A.aE(0,240,0,1/0)
D.aJo=new A.aE(240,340,0,1/0)
D.dll=new A.q(-14,0)
D.aMj=new A.bt(0,B.am,Bi.m9,D.dll,36)
D.dls=new A.q(-4,0)
D.aMx=new A.bt(0,B.am,V.M4,D.dls,22)
D.cRw=w([D.aMj,D.aMx],x.V)
D.aK9=new A.t(B.L,null,null,null,D.cRw,null,B.l)
D.aKc=new A.t(F.eD,null,null,null,null,null,B.l)
D.aLo=new A.t(F.eD,null,AS.Xi,null,null,null,B.l)
D.aSd=new C.E1("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aSe=new C.E1(y.f)
D.aSf=new C.E1(y.g)
D.aSg=new C.E1("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aSh=new C.E1("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aTq=new A.E(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aUU=new A.E(1,1,0.4196078431372549,0.4196078431372549,B.p)
D.aXR=new A.E(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aXT=new A.E(1,0.1803921568627451,0.6196078431372549,0.3568627450980392,B.p)
D.b23=new A.hA(0.55,0,0.85,0.36)
D.fpP=new C.aLM(null)
D.dVY=new A.ak(224,224)
D.b2k=new A.lP(D.fpP,null,D.dVY,null,null)
D.b3b=new C.a8o(0,"sending")
D.b3c=new C.a8o(2,"delivered")
D.b3d=new C.a8o(4,"failed")
D.b4_=new A.ip(20,null,null,null,B.a1,null)
D.b4R=new A.aS(36e4)
D.a0J=new A.P(0,10,0,6)
D.b6E=new A.P(16,0,16,96)
D.b6R=new A.P(16,12,16,8)
D.b85=new A.P(20,16,12,4)
D.b99=new A.P(4,10,4,10)
D.b9b=new A.P(4,2,0,2)
D.b9Y=new C.a96(0,"esperando")
D.b9Z=new C.a96(1,"rodando")
D.ba_=new C.a96(2,"feita")
D.evP=new A.H("Fontes usadas",null,Ab.Vo,null,null,null,null,null,null,null,null)
D.baB=new A.aQ(1,B.P,D.evP,null)
D.evA=new A.H("Praticar este tema",null,Ab.Vo,null,null,null,null,null,null,null,null)
D.bbr=new A.aQ(1,B.P,D.evA,null)
D.ev2=new A.H("Chat Jur\xeddico",null,AZ.Jb,null,null,null,null,null,null,null,null)
D.bbH=new A.aQ(1,B.P,D.ev2,null)
D.bsW=new A.ah(985182,"MaterialIcons",!1)
D.bsb=new A.ah(62441,"MaterialIcons",!1)
D.btO=new A.a7(D.bsb,18,null,null,null,null)
D.btY=new A.a7(X.Em,14,B.o,null,null,null)
D.bu4=new A.a7(Bg.nM,26,B.a4,null,null,null)
D.buG=new A.a7(B.aU,18,null,null,null,null)
D.a4w=new A.a7(Bh.pi,null,null,null,null,null)
D.bvn=new A.a7(X.Em,14,B.a4,null,null,null)
D.bvD=new A.a7(B.cP,18,B.a4,null,null,null)
D.bwr=new A.a7(Ay.yO,null,null,null,null,null)
D.bqb=new A.ah(57648,"MaterialIcons",!1)
D.bxm=new A.a7(D.bqb,28,null,null,null,null)
D.bxp=new A.a7(B_.ON,16,null,null,null,null)
D.bxw=new A.a7(Bb.a3D,18,null,null,null,null)
D.bxH=new A.a7(B.fy,null,B.o,null,null,null)
D.a3J=new A.ah(61562,"MaterialIcons",!1)
D.by_=new A.a7(D.a3J,null,B.o,null,null,null)
D.bs1=new A.ah(62126,"MaterialIcons",!1)
D.byW=new A.a7(D.bs1,null,null,null,null,null)
D.bz2=new A.a7(Au.hA,18,B.a4,null,null,null)
D.bzI=new A.a7(B.aU,null,B.o,null,null,null)
D.bzK=new A.a7(D.a3J,18,null,null,null,null)
D.bA3=new A.a7(B.cP,12,B.a4,null,null,null)
D.bCv=new A.hc(null,null,null,"Tema",L.B5,null,null,null,null,null,null,"Ex.: boa-f\xe9 objetiva",null,L.B5,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,B.L,null,null,null,null,null,null,null,AI.zO,!0,null,null,null,null,null)
D.bCH=new A.cy(0.3,1,B.ce)
D.bDs=new A.cy(0.35,1,B.dA)
D.dN6=new A.ea(["STF",0,0,4.6,B.cq])
D.dNA=new A.ea(["Jurisprud\xeancia",45,0.7,5.2,B.ha])
D.dNJ=new A.ea(["STJ",90,1.4,4.8,B.bZ])
D.dNq=new A.ea(["Leis",135,2.1,4.4,A4.bF])
D.dNy=new A.ea(["S\xfamulas",180,2.8,5,Ae.ib])
D.dNt=new A.ea(["Constitui\xe7\xe3o",225,3.5,5.4,B.dd])
D.dNN=new A.ea(["Doutrina",270,4.2,4.7,AH.jn])
D.dNr=new A.ea(["Precedentes",315,4.9,5.1,B.cN])
D.c6r=w([D.dN6,D.dNA,D.dNJ,D.dNq,D.dNy,D.dNt,D.dNN,D.dNr],A.G("o<+(c,M,M,M,E)>"))
D.c9a=w([5,10,20],A.G("o<p>"))
D.c9g=w(["f\xe1cil","m\xe9dia","dif\xedcil"],x.s)
D.dNx=new A.ea([B.dh,22,0.35,4.1,E.iK])
D.dNz=new A.ea([B.eI,67,1.05,4.7,E.iM])
D.dNb=new A.ea([B.fx,112,1.75,5,B.cq])
D.dNI=new A.ea([B.bW,157,2.45,4.4,B.c_])
D.dNw=new A.ea([B.aU,202,3.15,4.9,A4.bF])
D.dNe=new A.ea([B.er,247,3.85,4.6,Ae.ib])
D.dNK=new A.ea([B.nR,292,4.55,5.2,B.ha])
D.dNl=new A.ea([B.fy,337,5.25,4.8,B.cN])
D.ckb=w([D.dNx,D.dNz,D.dNb,D.dNI,D.dNw,D.dNe,D.dNK,D.dNl],A.G("o<+(ah,M,M,M,E)>"))
D.cut=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.cv2=w([0,0.34,0.6,0.82],x.n)
D.cB7=w([],A.G("o<pP>"))
D.G5=w([],x.Y)
D.adq=w([],x.r)
D.QX=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.QY=w(["tema_central","assunto","disciplina","enunciado"],x.s)
D.dEx=new A.W("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.dE9=new A.W("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dG3=new A.W("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.afJ=w([D.dEx,D.dE9,D.dG3],A.G("o<+(c,c)>"))
D.R5=w(["tema","subtema","area","pergunta"],x.s)
D.cYA=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.ddY={acao:0,acoes:1,acordao:2,acusacao:3,administracao:4,aeronautico:5,agencia:6,agrario:7,alem:8,alimentacao:9,alvara:10,ameaca:11,analise:12,anulavel:13,apelacao:14,aplicacao:15,apos:16,associacao:17,ate:18,atencao:19,atraves:20,audiencia:21,autorizacao:22,basica:23,basico:24,beneficio:25,beneficios:26,brasil:27,camara:28,capitulo:29,caracteristica:30,certidao:31,cidadao:32,cidadaos:33,citacao:34,clausula:35,clausulas:36,codigo:37,codigos:38,competencia:39,conclusao:40,consorcio:41,constituicao:42,contemporaneo:43,conteudo:44,conteudos:45,contratacao:46,contribuicao:47,controversia:48,crianca:49,critica:50,culpavel:51,duvida:52,ha:53,decadencia:54,decisao:55,decisoes:56,definicao:57,denuncia:58,detencao:59,determinacao:60,devera:61,diferenca:62,disponiveis:63,disponivel:64,divorcio:65,educacao:66,eficacia:67,eleicao:68,eleicoes:69,eletronica:70,eletronico:71,escrivao:72,especie:73,especifica:74,especifico:75,estao:76,evidencia:77,evolucao:78,excecao:79,execucao:80,exercicio:81,exercicios:82,existencia:83,familia:84,federacao:85,ferias:86,fianca:87,fiscalizacao:88,funcao:89,funcionario:90,funcoes:91,fundacao:92,genero:93,heranca:94,heterogeneo:95,historia:96,homogeneo:97,ilicito:98,impossivel:99,imprescritivel:100,inafiancavel:101,indenizacao:102,independencia:103,inquerito:104,instancia:105,instrucao:106,interpretacao:107,intimacao:108,introducao:109,invalido:110,inventario:111,investigacao:112,ja:113,judiciario:114,juridica:115,juridicas:116,juridico:117,juridicos:118,jurisdicao:119,jurisprudencia:120,justica:121,legislacao:122,legitima:123,legitimo:124,lesao:125,lesoes:126,licenca:127,licitacao:128,licito:129,maritimo:130,materia:131,materias:132,maximo:133,mes:134,minerario:135,minimo:136,ministerio:137,municipio:138,municipios:139,nao:140,necessaria:141,necessario:142,notificacao:143,numero:144,numeros:145,obrigacao:146,obrigacoes:147,obrigatoria:148,obrigatorio:149,observacao:150,oficio:151,opiniao:152,orcamentario:153,orgao:154,orgaos:155,paragrafo:156,pericia:157,petrea:158,petreas:159,podera:160,polemica:161,politica:162,politico:163,portugues:164,possivel:165,pratica:166,pratico:167,precatoria:168,prescricao:169,previdencia:170,previdenciario:171,principio:172,principios:173,prisao:174,protecao:175,provisorio:176,proxima:177,proximo:178,publica:179,publico:180,punivel:181,questao:182,questoes:183,reclusao:184,regulamentacao:185,relacao:186,relatorio:187,republica:188,resolucao:189,reu:190,revogacao:191,rogatoria:192,salario:193,sao:194,saude:195,secao:196,seguranca:197,semelhanca:198,sentenca:199,sera:200,serao:201,servico:202,servicos:203,simultaneo:204,sintese:205,situacao:206,subtitulo:207,subtracao:208,sucessao:209,sumula:210,sumulas:211,tambem:212,temporario:213,tendencia:214,teorico:215,territorio:216,titulo:217,topico:218,topicos:219,transito:220,tres:221,tributaria:222,tributario:223,ultima:224,ultimo:225,uniao:226,unica:227,unico:228,urbanistico:229,urgencia:230,usucapiao:231,valida:232,valido:233,vigencia:234,violencia:235,vitima:236,vitimas:237}
D.d68=new A.a4(D.ddY,["a\xe7\xe3o","a\xe7\xf5es","ac\xf3rd\xe3o","acusa\xe7\xe3o","administra\xe7\xe3o","aeron\xe1utico","ag\xeancia","agr\xe1rio","al\xe9m","alimenta\xe7\xe3o","alvar\xe1","amea\xe7a","an\xe1lise","anul\xe1vel","apela\xe7\xe3o","aplica\xe7\xe3o","ap\xf3s","associa\xe7\xe3o","at\xe9","aten\xe7\xe3o","atrav\xe9s","audi\xeancia","autoriza\xe7\xe3o","b\xe1sica","b\xe1sico","benef\xedcio","benef\xedcios","Brasil","c\xe2mara","cap\xedtulo","caracter\xedstica","certid\xe3o","cidad\xe3o","cidad\xe3os","cita\xe7\xe3o","cl\xe1usula","cl\xe1usulas","c\xf3digo","c\xf3digos","compet\xeancia","conclus\xe3o","cons\xf3rcio","Constitui\xe7\xe3o","contempor\xe2neo","conte\xfado","conte\xfados","contrata\xe7\xe3o","contribui\xe7\xe3o","controv\xe9rsia","crian\xe7a","cr\xedtica","culp\xe1vel","d\xfavida","h\xe1","decad\xeancia","decis\xe3o","decis\xf5es","defini\xe7\xe3o","den\xfancia","deten\xe7\xe3o","determina\xe7\xe3o","dever\xe1","diferen\xe7a","dispon\xedveis","dispon\xedvel","div\xf3rcio","educa\xe7\xe3o","efic\xe1cia","elei\xe7\xe3o","elei\xe7\xf5es","eletr\xf4nica","eletr\xf4nico","escriv\xe3o","esp\xe9cie","espec\xedfica","espec\xedfico","est\xe3o","evid\xeancia","evolu\xe7\xe3o","exce\xe7\xe3o","execu\xe7\xe3o","exerc\xedcio","exerc\xedcios","exist\xeancia","fam\xedlia","federa\xe7\xe3o","f\xe9rias","fian\xe7a","fiscaliza\xe7\xe3o","fun\xe7\xe3o","funcion\xe1rio","fun\xe7\xf5es","funda\xe7\xe3o","g\xeanero","heran\xe7a","heterog\xeaneo","hist\xf3ria","homog\xeaneo","il\xedcito","imposs\xedvel","imprescrit\xedvel","inafian\xe7\xe1vel","indeniza\xe7\xe3o","independ\xeancia","inqu\xe9rito","inst\xe2ncia","instru\xe7\xe3o","interpreta\xe7\xe3o","intima\xe7\xe3o","introdu\xe7\xe3o","inv\xe1lido","invent\xe1rio","investiga\xe7\xe3o","j\xe1","judici\xe1rio","jur\xeddica","jur\xeddicas","jur\xeddico","jur\xeddicos","jurisdi\xe7\xe3o","jurisprud\xeancia","justi\xe7a","legisla\xe7\xe3o","leg\xedtima","leg\xedtimo","les\xe3o","les\xf5es","licen\xe7a","licita\xe7\xe3o","l\xedcito","mar\xedtimo","mat\xe9ria","mat\xe9rias","m\xe1ximo","m\xeas","miner\xe1rio","m\xednimo","minist\xe9rio","munic\xedpio","munic\xedpios","n\xe3o","necess\xe1ria","necess\xe1rio","notifica\xe7\xe3o","n\xfamero","n\xfameros","obriga\xe7\xe3o","obriga\xe7\xf5es","obrigat\xf3ria","obrigat\xf3rio","observa\xe7\xe3o","of\xedcio","opini\xe3o","or\xe7ament\xe1rio","\xf3rg\xe3o","\xf3rg\xe3os","par\xe1grafo","per\xedcia","p\xe9trea","p\xe9treas","poder\xe1","pol\xeamica","pol\xedtica","pol\xedtico","portugu\xeas","poss\xedvel","pr\xe1tica","pr\xe1tico","precat\xf3ria","prescri\xe7\xe3o","previd\xeancia","previdenci\xe1rio","princ\xedpio","princ\xedpios","pris\xe3o","prote\xe7\xe3o","provis\xf3rio","pr\xf3xima","pr\xf3ximo","p\xfablica","p\xfablico","pun\xedvel","quest\xe3o","quest\xf5es","reclus\xe3o","regulamenta\xe7\xe3o","rela\xe7\xe3o","relat\xf3rio","rep\xfablica","resolu\xe7\xe3o","r\xe9u","revoga\xe7\xe3o","rogat\xf3ria","sal\xe1rio","s\xe3o","sa\xfade","se\xe7\xe3o","seguran\xe7a","semelhan\xe7a","senten\xe7a","ser\xe1","ser\xe3o","servi\xe7o","servi\xe7os","simult\xe2neo","s\xedntese","situa\xe7\xe3o","subt\xedtulo","subtra\xe7\xe3o","sucess\xe3o","s\xfamula","s\xfamulas","tamb\xe9m","tempor\xe1rio","tend\xeancia","te\xf3rico","territ\xf3rio","t\xedtulo","t\xf3pico","t\xf3picos","tr\xe2nsito","tr\xeas","tribut\xe1ria","tribut\xe1rio","\xfaltima","\xfaltimo","uni\xe3o","\xfanica","\xfanico","urban\xedstico","urg\xeancia","usucapi\xe3o","v\xe1lida","v\xe1lido","vig\xeancia","viol\xeancia","v\xedtima","v\xedtimas"],A.G("a4<c,c>"))
D.Vq=new A.u(!0,B.a4,null,null,null,null,null,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ewI=new A.H("Esta resposta n\xe3o trouxe fonte externa consultada. Abaixo est\xe1 s\xf3 a base legal citada no texto.",null,D.Vq,null,null,null,null,null,null,null,null)
D.dm2=new A.B(B.cn,D.ewI,null)
D.dd_=new AP.EF(B.cw,"Ouvindo no Chat Jur\xeddico",null)
D.dmP=new A.B(Aq.kG,D.dd_,null)
D.eim=new A.H("Sem conversas ainda.",null,B.bQ,null,null,null,null,null,null,null,null)
D.dnn=new A.B(B0.Nk,D.eim,null)
D.aZY=new A.E(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.p)
D.aWC=new A.E(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.p)
D.cck=w([B.C,D.aZY,D.aWC],x.W)
D.ct9=w([0,0.72,1],x.n)
D.dAM=new A.jq(B.v,0.5,B.O,null,0,D.cck,D.ct9,null)
D.dIu=new A.aJ(0.82,0.35,0.1)
D.dK9=new A.aJ(0.55,0.25,0.2)
D.dKQ=new A.aJ(1,0.45,0)
D.dM0=new A.ct([-2.55,1.45,0.52,2.2])
D.dM3=new A.ct([0.55,1.45,0.52,2.2])
D.dM5=new A.ct(["pdf",B.bW,"PDF","Anexar documento"])
D.br2=new A.ah(61214,"MaterialIcons",!1)
D.dMp=new A.ct(["camera",D.br2,"C\xe2mera","Tirar foto"])
D.dMK=new A.ct([-0.75,0.72,0.2,1.4])
D.dMU=new A.ct([2.35,0.72,0.2,1.4])
D.dPN=new A.fB("/chat-juridico",null)
D.bAW=new A.a7(B3.OG,14,B.o,null,null,null)
D.eko=new A.H("An\xe1lise em tempo real",null,Ad.wB,null,null,null,B.x,null,1,null,null)
D.bd6=new A.bR(1,B.ap,D.eko,null)
D.cjs=w([D.bAW,B.N,D.bd6],x.p)
D.dQU=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cjs,null)
D.den={art:0,artigo:1,da:2,do:3,de:4,das:5,dos:6,e:7}
D.dTI=new A.c5(D.den,8,x.M)
D.dfj={o:0,a:1,os:2,as:3,de:4,da:5,do:6,das:7,dos:8,e:9,em:10,no:11,na:12,nos:13,nas:14,que:15,qual:16,quais:17,como:18,por:19,para:20,com:21,sem:22,sobre:23,explique:24,explica:25,diferenca:26,entre:27,funciona:28,sao:29,"\xe9":30,um:31,uma:32,ao:33,aos:34,se:35,me:36}
D.dU2=new A.c5(D.dfj,37,x.M)
D.auK=new A.ak(0,46)
D.dWi=new A.ak(72,72)
D.dWq=new A.ak(1/0,50)
D.dXj=new A.a9(20,20,AW.La,null)
D.enR=new A.H("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dYc=new A.et(D.enR,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.elF=new A.H("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dYS=new A.et(D.elF,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.U_=new C.a00(0,"waiting")
D.Iu=new C.a00(1,"running")
D.avd=new C.a00(2,"done")
D.Iv=new C.a00(3,"failed")
D.dZP=new G.RL(B.A,B.A,B.A,B.A,B.bk,B.A,B.cK)
D.e7V=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axj=new A.u(!0,B.f,null,null,null,null,null,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaM=new A.u(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecZ=new A.u(!0,B.a4,null,null,null,null,null,B.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeP=new A.u(!0,null,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efz=new A.u(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ek5=new A.H("Virar card",null,null,null,null,null,null,null,null,null,null)
D.eok=new A.H("Praticar",null,null,null,null,null,null,null,null,null,null)
D.erp=new A.H("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.esN=new A.H("Nenhuma base legal foi citada nesta resposta.",null,H.bY,null,null,null,null,null,null,null,null)
D.etj=new A.H("Personalizar...",null,Az.tt,null,null,null,null,null,null,null,null)
D.ebE=new A.u(!0,B.f,null,"PlusJakartaSans",null,null,23,B.al,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ew1=new A.H("Como posso ajudar hoje?",null,D.ebE,B.I,null,null,null,null,null,null,null)
D.fdo=new A.z("chat-juridico-voltar",x.O)
D.fdY=new A.z("chat-juridico-horizonte-eventos",x.O)
D.fi9=new A.z("chat-juridico-buraco-negro",x.O)
D.fif=new A.z("chat-praticar-tema",x.O)
D.aAb=new A.z("chat-juridico-microfone",x.O)
D.fiA=new A.z("chat-juridico-campo",x.O)
D.fjm=new A.z("chat-anexo-disparar",x.O)
D.fjR=new A.z("chat-menu-conversas",x.O)
D.fk7=new A.z("dots",x.O)
D.fkY=new A.z("chat-juridico-tela-dedicada",x.O)
D.flu=new A.z("chat-nova-conversa",x.O)
D.fmb=new A.z("chat-analise-tempo-real-selo",x.O)
D.fmj=new A.z("chat-praticar-salvar",x.O)
D.fmH=new A.z("chat-juridico-enviar",x.O)
D.fn5=new A.z("chat-praticar-gerar",x.O)
D.fng=new A.z("chat-praticar",x.O)
D.fqw=new C.aif(null)
D.fu1=new C.al2(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"ffr","exR",()=>A.U("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["Q0HR5oLpPNjuWFKVxQxXu/d4K3M="]=a.current})($__dart_deferred_initializers__);