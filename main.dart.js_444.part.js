((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,X,L,Y,Z,A_,A0,A1,A2,N,A3,A4,O,A5,P,G,A6,A7,A8,C={
dM1(d){var w,v,u,t,s=null
if(typeof d=="string"&&B.b.u(d).length!==0)return new C.MS(B.b.u(d),s)
if(x.f.b(d)){w=J.R(d)
v=w.h(d,"rotulo")
if(v==null)v=w.h(d,"title")
if(v==null)v=w.h(d,"label")
if(v==null)v=w.h(d,"name")
u=B.b.u(A.n(v==null?"":v))
v=w.h(d,"url")
w=v==null?w.h(d,"link"):v
t=B.b.u(A.n(w==null?"":w))
w=u.length===0
if(w&&t.length===0)return s
w=w?t:u
return new C.MS(w,t.length===0?s:t)}return s},
dXY(d){var w,v=B.c.gal(d.toLowerCase().split("."))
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
dYl(d){var w,v=d.a
if(B.b.S(v,"image/")){w=x.N
return A.a4(["type","image_url","image_url",A.a4(["url","data:"+v+";base64,"+d.b],w,w)],w,x.z)}if(B.b.S(v,"audio/")){v=B.c.gal(v.split("/"))
w=x.N
return A.a4(["type","input_audio","input_audio",A.a4(["data",d.b,"format",A.aa(v,"mpeg","mp3")],w,w)],w,x.z)}w=x.N
return A.a4(["type","file","file",A.a4(["filename",d.c,"file_data","data:"+v+";base64,"+d.b],w,w)],w,x.z)},
eyZ(d,e){var w,v=A.W("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).bD(d),u=A.W("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).bD(d),t=v==null?null:v.b[1],s=B.b.u(t==null?B.c.gP(d.split("\n")):t)
if(u==null)w=D.OM
else{t=new A.a8(A.a(u.b[1].split("|"),x.s),new C.dwS(),x.e).bC(0,new C.dwT())
t=A.k8(t,4,t.$ti.i("M.E"))
w=A.G(t,A.N(t).i("M.E"))}if(s.length===0)t=B.b.S(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else t=s
return new C.HI(!1,t,w.length===0?D.OM:w)},
eb5(d){var w,v,u,t,s,r,q,p,o=null
if(!x.f.b(d))return o
w=J.R(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return o
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.aj(s);v.q();){r=C.dM1(v.gC(v))
if(r!=null)t.push(r)}v=w.h(d,"id")
v=A.n(v==null?"":v)
q=J.z(w.h(d,"role"),"user")?"user":"assistant"
p=A.cc(w.h(d,"createdAt"))
p=p==null?o:B.l.a9(p)
if(p==null)p=0
w=w.h(d,"attachmentName")
return new C.rp(v,q,u,p,t,o,o,w==null?o:J.a7(w))},
e7_(d){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=A.a([],x.T)
v=J.R(d)
u=v.h(d,"messages")
if(x.j.b(u))for(t=J.aj(u);t.q();){s=C.eb5(t.gC(t))
if(s!=null)w.push(s)}if(w.length===0)return null
t=v.h(d,"id")
t=A.n(t==null?"":t)
r=v.h(d,"title")
r=A.n(r==null?"Conversa":r)
v=A.cc(v.h(d,"updatedAt"))
v=v==null?null:B.l.a9(v)
return new C.r2(t,r,w,v==null?0:v)},
dsA(d,e){return C.ev0(d,e)},
ev0(a9,b0){var w=0,v=A.l(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$dsA=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a7=$.bb().b
a7===$&&A.f()
r=a7
q=r.gaL().e.a
if(q==null)throw A.y(D.aOF)
a7=J.R(a9)
l=a7.gD(a9)>12?a7.fn(a9,a7.gD(a9)-12):a9
a7=b0?"MODO PESQUISA NA WEB ATIVADO: Forne\xe7a informa\xe7\xf5es jur\xeddicas atualizadas, jurisprud\xeancias recentes dos tribunais superiores (STF, STJ) e novidades legislativas.":""
k=x.N
j=x.z
i=x.t
a7=A.a([A.a4(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\n"+a7+'\nREGRAS DE ESTILO E FORMATO:\n- Seja direto, t\xe9cnico e did\xe1tico. Primeira linha j\xe1 responde \xe0 quest\xe3o sem sauda\xe7\xf5es ou pre\xe2mbulos.\n- Cite artigos e leis com exatid\xe3o no formato can\xf4nico ("art. X da CF", "art. Y do CP", etc.).\n- Sempre que criar tabelas comparativas ou informativas, use a sintaxe padr\xe3o Markdown GFM, cada linha da tabela em sua pr\xf3pria linha separada por quebra de linha real, nunca emende linhas com "||".\n- Ao final de toda resposta jur\xeddica, inclua uma se\xe7\xe3o "## Base legal e fontes" listando os artigos, leis federais, emendas, s\xfamulas e refer\xeancias oficiais do governo (planalto.gov.br, stf.jus.br, stj.jus.br).\n- Utilize formata\xe7\xe3o rica com t\xedtulos, subt\xedtulos, negrito moderado e listas quando ajudar na clareza.'],k,j)],i)
for(h=J.aj(l);h.q();){g=h.gC(h)
f=g.r
e=g.b
if(f!=null){g=g.c
d=f.c
a7.push(A.a4(["role",e,"content",A.a([A.a4(["type","text","text",g.length===0?"[Arquivo Anexado: "+d+"]":g+"\n\n[Arquivo Anexado: "+d+"]"],k,k),C.dYl(f)],i)],k,j))}else a7.push(A.a4(["role",e,"content",g.c],k,j))}p=a7
o=null
t=4
a7=r.ax
a7===$&&A.f()
k=A.a4(["Authorization","Bearer "+q.c],k,k)
w=7
return A.b(a7.jK("assistente-juridica",S.ds6(p,"chat"),k).aJ(0,Z.C5),$async$dsA)
case 7:n=b3
o=n.a
t=2
w=6
break
case 4:t=3
a8=s.pop()
a7=A.a1(a8)
if(a7 instanceof A.tF){m=a7
if(m.a===403)throw A.y(D.aOI)
if(m.a===429)throw A.y(D.aOH)
throw a8}else throw a8
w=6
break
case 3:w=2
break
case 6:if(typeof o=="string")try{o=B.X.bz(0,o,null)}catch(b1){}a7=x.f
if(a7.b(o)&&J.x(o,"error")!=null)throw A.y(D.aOG)
if(a7.b(o)){a1=J.x(o,"choices")
a2=""
if(x.j.b(a1)){k=J.R(a1)
k=k.gbt(a1)&&a7.b(k.gP(a1))}else k=!1
if(k){a3=J.x(a7.a(J.f6(a1)),"message")
if(a7.b(a3)){k=J.x(a3,"content")
a2=B.b.u(A.n(k==null?"":k))}}if(a2.length===0){k=J.x(o,"reply")
if(k==null)k=J.x(o,"answer")
if(k==null)k=J.x(o,"text")
a2=B.b.u(A.n(k==null?"":k))}}else{k=o
a2=B.b.u(A.n(k==null?"":k))}if(a2.length===0)throw A.y(D.aOE)
a4=A.a([],x.Y)
if(a7.b(o)){a5=J.x(o,"sources")
if(a5==null)a5=J.x(o,"fontes")
if(x.j.b(a5))for(a7=J.aj(a5);a7.q();){a6=C.dM1(a7.gC(a7))
if(a6!=null)a4.push(a6)}}u=new C.Xi(a2,a4)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dsA,v)},
dpm(d){return C.esl(d)},
esl(a2){var w=0,v=A.l(x.c),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dpm=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dpn(a2)
a0=$.bb().b
a0===$&&A.f()
r=a0
q=r.gaL().e.a
if(q==null){u=d.$0()
w=1
break}p=B.b.S(a2.a,"image/")?"Identifique em 1 frase curta o que aparece nesta foto/documento e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: a\xe7\xe3o 1 | a\xe7\xe3o 2 | a\xe7\xe3o 3 | a\xe7\xe3o 4":"Analise brevemente este documento ("+a2.c+") em 1 frase curta e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: Fazer resumo | An\xe1lise jur\xeddica | Pontos de aten\xe7\xe3o | Explicar em linguagem simples"
t=4
a0=r.ax
a0===$&&A.f()
h=x.N
g=A.a4(["Authorization","Bearer "+q.c],h,h)
f=x.t
w=7
return A.b(a0.jK("assistente-juridica",S.ds6(A.a([A.a4(["role","user","content",A.a([A.a4(["type","text","text",p],h,h),C.dYl(a2)],f)],h,x.z)],f),"chat_anexo"),g).aJ(0,B.lZ),$async$dpm)
case 7:o=a5
n=o.a
if(typeof n=="string")try{n=B.X.bz(0,n,null)}catch(a3){m=A.a1(a3)
l=A.an(a3)}k=""
a0=x.f
if(a0.b(n)){j=J.x(n,"choices")
if(x.j.b(j)&&J.ct(j)&&a0.b(J.f6(j))){i=J.x(a0.a(J.f6(j)),"message")
if(a0.b(i)){a0=J.x(i,"content")
k=B.b.u(A.n(a0==null?"":a0))}}if(J.at(k)===0){a0=J.x(n,"reply")
if(a0==null)a0=J.x(n,"answer")
if(a0==null)a0=J.x(n,"text")
k=B.b.u(A.n(a0==null?"":a0))}}if(J.at(k)===0){a0=d.$0()
u=a0
w=1
break}a0=C.eyZ(k,a2)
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
return A.k($async$dpm,v)},
Lc(){var w=0,v=A.l(x.B),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Lc=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.bb().b
h===$&&A.f()
r=h
h=r.gaL().e.a
q=h==null?null:h.r
if(q==null){u=D.ayF
w=1
break}if(A.wm(q.z)){u=D.Is
w=1
break}t=4
h={}
p=null
t=8
w=11
return A.b(r.a1("profiles").aI(0,"is_premium, plano").ac("id",q.a).f9().aJ(0,B.bk),$async$Lc)
case 11:p=a0
t=4
w=10
break
case 8:t=7
g=s.pop()
k=r.a1("profiles").aI(0,"is_premium")
w=12
return A.b(k.ac("id",q.a).f9().aJ(0,B.bk),$async$Lc)
case 12:p=a0
w=10
break
case 7:w=4
break
case 10:k=q.z
j=p
j=Ab.dHv(j==null?null:J.x(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.x(i,"plano")
i=i==null?null:J.a7(i)}if(A.wm(k)||j||Aa.dYp(i)){u=D.Is
w=1
break}o=new A.aQ(Date.now(),0,!1).dA().cc()
k=h.a=!1
n=new C.dyD(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",T.NT),$async$Lc)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",T.Og),$async$Lc)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cNl),$async$Lc)
case 19:case 17:case 14:m=a0
if(m){u=D.Is
w=1
break}h=h.a?null:k
u=new C.Lm(!0,h)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=D.ayG
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Lc,v)},
ee1(d,e,f){var w=null,v=e?B.a5:B.YS,u=e?B.a5:D.b_W,t=A.a([],x.a),s=$.b5,r=x.X,q=x.h,p=A.mX(B.fX),o=A.a([],x.G),n=$.aF(),m=$.b5
return new C.azy(new C.bwL(d),new C.bwM(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.ay(x.g),new A.c1(w,x.C),new A.c1(w,x.I),new A.q7(),w,0,new A.bA(new A.aS(s,r),q),p,o,w,f,new A.eb(w,n),new A.bA(new A.aS(m,r),q),new A.bA(new A.aS(m,r),q))},
es7(d,e,f){return A.ai(d,!0).aq(C.ee1(new C.doK(f,e),A.af(d,B.aV,x.w).w.ax,D.dCI))},
dPD(d,e,f){return new C.AB(f,e,d,null)},
MS:function MS(d,e){this.a=d
this.b=e},
Lq:function Lq(d,e,f){this.a=d
this.b=e
this.c=f},
HI:function HI(d,e,f){this.a=d
this.b=e
this.c=f},
dwS:function dwS(){},
dwT:function dwT(){},
rp:function rp(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bks:function bks(){},
r2:function r2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b4B:function b4B(){},
Xi:function Xi(d,e){this.a=d
this.b=e},
Lm:function Lm(d,e){this.a=d
this.b=e},
C3:function C3(d){this.a=d},
dpn:function dpn(d){this.a=d},
dyD:function dyD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a7h:function a7h(d,e){this.c=d
this.a=e},
aKx:function aKx(d){this.d=d
this.c=this.a=null},
cdf:function cdf(d,e){this.a=d
this.b=e},
cdg:function cdg(d,e){this.a=d
this.b=e},
cde:function cde(){},
cdh:function cdh(){},
azy:function azy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.hg=d
_.kD=e
_.k0=f
_.lR=g
_.le=h
_.eC=i
_.bx=j
_.bc=k
_.a_=l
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
_.jn$=u
_.nm$=v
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
bwL:function bwL(d){this.a=d},
bwM:function bwM(d){this.a=d},
doK:function doK(d,e){this.a=d
this.b=e},
AB:function AB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akc:function akc(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=$
_.y=!0
_.z=!1
_.at=_.as=_.Q=null
_.ax=$
_.ay=!1
_.ch=""
_.c=_.a=null},
cK6:function cK6(d,e){this.a=d
this.b=e},
cK4:function cK4(){},
cK5:function cK5(d,e){this.a=d
this.b=e},
cKz:function cKz(d){this.a=d},
cKA:function cKA(){},
cK8:function cK8(d){this.a=d},
cKu:function cKu(d){this.a=d},
cJJ:function cJJ(d,e){this.a=d
this.b=e},
cKe:function cKe(d,e){this.a=d
this.b=e},
cKd:function cKd(d){this.a=d},
cKf:function cKf(){},
cKh:function cKh(d,e,f){this.a=d
this.b=e
this.c=f},
cKi:function cKi(){},
cKj:function cKj(d,e){this.a=d
this.b=e},
cKk:function cKk(d,e,f){this.a=d
this.b=e
this.c=f},
cKl:function cKl(d){this.a=d},
cJN:function cJN(d){this.a=d},
cJP:function cJP(d){this.a=d},
cJO:function cJO(d,e,f){this.a=d
this.b=e
this.c=f},
cK9:function cK9(d,e){this.a=d
this.b=e},
cKa:function cKa(d,e){this.a=d
this.b=e},
cKg:function cKg(d){this.a=d},
cKn:function cKn(d){this.a=d},
cKo:function cKo(d,e,f){this.a=d
this.b=e
this.c=f},
cKr:function cKr(d){this.a=d},
cKq:function cKq(d){this.a=d},
cKp:function cKp(d){this.a=d},
cKm:function cKm(d){this.a=d},
cKs:function cKs(d){this.a=d},
cKt:function cKt(d){this.a=d},
cKx:function cKx(d,e){this.a=d
this.b=e},
cKy:function cKy(d,e){this.a=d
this.b=e},
cKw:function cKw(d,e){this.a=d
this.b=e},
cKv:function cKv(d,e,f){this.a=d
this.b=e
this.c=f},
cJM:function cJM(){},
cJL:function cJL(d){this.a=d},
cJK:function cJK(d){this.a=d},
cK7:function cK7(){},
cKB:function cKB(d){this.a=d},
cJS:function cJS(d,e){this.a=d
this.b=e},
cKc:function cKc(d,e){this.a=d
this.b=e},
cKb:function cKb(d,e){this.a=d
this.b=e},
cJQ:function cJQ(d,e){this.a=d
this.b=e},
cJR:function cJR(d,e){this.a=d
this.b=e},
cJY:function cJY(d){this.a=d},
cJX:function cJX(d){this.a=d},
cJZ:function cJZ(d,e){this.a=d
this.b=e},
cJW:function cJW(d,e){this.a=d
this.b=e},
cK_:function cK_(d){this.a=d},
cJV:function cJV(d){this.a=d},
cK0:function cK0(d){this.a=d},
cJU:function cJU(d){this.a=d},
cK1:function cK1(d){this.a=d},
cJT:function cJT(){},
cK2:function cK2(d){this.a=d},
cK3:function cK3(d){this.a=d},
RV:function RV(d,e){this.c=d
this.a=e},
aka:function aka(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
cIC:function cIC(){},
cID:function cID(d){this.a=d},
cIE:function cIE(d,e){this.a=d
this.b=e},
cIF:function cIF(d){this.a=d},
cIG:function cIG(d){this.a=d},
cIH:function cIH(d){this.a=d},
cII:function cII(d){this.a=d},
adj:function adj(d){this.a=d},
adk:function adk(d,e){var _=this
_.d=$
_.f=_.e=!0
_.r=!1
_.ce$=d
_.au$=e
_.c=_.a=null},
bRX:function bRX(d,e){this.a=d
this.b=e},
bRV:function bRV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bRW:function bRW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
afV:function afV(d){this.a=d},
aJu:function aJu(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.ce$=d
_.au$=e
_.c=_.a=null},
cah:function cah(d){this.a=d},
cag:function cag(d){this.a=d},
cad:function cad(d){this.a=d},
cae:function cae(d){this.a=d},
caf:function caf(d,e){this.a=d
this.b=e},
aDN:function aDN(d){this.a=d},
bPR:function bPR(){},
aGU:function aGU(d,e,f){this.b=d
this.c=e
this.a=f},
aml:function aml(){},
amR:function amR(){},
aae(d,e){var w=null
return new L.Xz(w,d,e,w,w,w)}},D,Q,R,A9,M,H,S,Aa,T,Ab,E,U,Ac,Ad,Ae,Af,Ag,F,Ah,Ai,Aj,Ak,Al,Am,An,Ao,Ap,I,V,Aq,Ar,As,At,Au,Av,W,Aw,Ax,Ay,Az,AA,AB,AC,AD,AE,K,AF,AG,AH,AI
J=c[1]
A=c[0]
B=c[2]
X=c[240]
L=c[227]
Y=c[254]
Z=c[544]
A_=c[518]
A0=c[529]
A1=c[480]
A2=c[534]
N=c[446]
A3=c[531]
A4=c[540]
O=c[282]
A5=c[242]
P=c[455]
G=c[179]
A6=c[439]
A7=c[512]
A8=c[523]
C=a.updateHolder(c[24],C)
D=c[511]
Q=c[510]
R=c[169]
A9=c[195]
M=c[86]
H=c[515]
S=c[141]
Aa=c[200]
T=c[545]
Ab=c[204]
E=c[533]
U=c[142]
Ac=c[270]
Ad=c[542]
Ae=c[517]
Af=c[514]
Ag=c[513]
F=c[496]
Ah=c[516]
Ai=c[541]
Aj=c[218]
Ak=c[530]
Al=c[505]
Am=c[532]
An=c[519]
Ao=c[520]
Ap=c[521]
I=c[194]
V=c[450]
Aq=c[302]
Ar=c[500]
As=c[536]
At=c[502]
Au=c[525]
Av=c[535]
W=c[526]
Aw=c[324]
Ax=c[537]
Ay=c[527]
Az=c[528]
AA=c[498]
AB=c[538]
AC=c[539]
AD=c[524]
AE=c[522]
K=c[199]
AF=c[268]
AG=c[504]
AH=c[402]
AI=c[543]
C.MS.prototype={
aC(){return A.a4(["rotulo",this.a,"url",this.b],x.N,x.z)}}
C.Lq.prototype={}
C.HI.prototype={}
C.rp.prototype={
aC(){var w,v,u,t=this,s=A.I(x.N,x.z)
s.m(0,"id",t.a)
s.m(0,"role",t.b)
s.m(0,"content",t.c)
s.m(0,"createdAt",t.d)
w=t.e
if(w.length!==0){v=A.a0(w).i("a8<1,U<c,@>>")
w=A.G(new A.a8(w,new C.bks(),v),v.i("as.E"))
s.m(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.m(0,"attachmentName",v?t.r.c:w)
return s}}
C.r2.prototype={
aC(){var w=this,v=w.d,u=B.b.Y(new A.aQ(A.ic(v,0),0,!1).cc(),0,10),t=w.c,s=A.a0(t).i("a8<1,U<c,@>>")
t=A.G(new A.a8(t,new C.b4B(),s),s.i("as.E"))
return A.a4(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)}}
C.Xi.prototype={}
C.Lm.prototype={}
C.C3.prototype={
n(d){return this.a},
$ibr:1}
C.a7h.prototype={
M(){return new C.aKx(A.a([],x.k))}}
C.aKx.prototype={
p(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=t.db
if(s!=null){s.T(0)
t.db=null}t.nM()}this.a7()},
Ny(d){return this.b5z(d)},
b5z(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p
var $async$Ny=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jY(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.i0(q,B.dU,null),$async$Ny)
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
return A.k($async$Ny,v)},
GX(d,e){var w,v,u,t,s,r,q,p,o=null,n=A.a([],x.R)
for(w=this.d,v=d;v.length!==0;){u=$.e1r().bD(v)
if(u==null){n.push(new A.bl(v,o,o,B.a6,o,o,o,o,o,o,e))
break}t=u.b
s=t.index
if(s>0){r=B.b.Y(v,0,s)
n.push(new A.bl(r,o,o,B.a6,o,o,o,o,o,o,e))}if(t[1]!=null){r=t[2]
r.toString
q=A.Aw(A.oB(),o,-1,-1,o)
q.aa=new C.cdf(this,r)
w.push(q)
r=t[1]
p=r
p.toString
r=B.b.u(p).length===0?"Abrir link":r
p=e.Sk(P.tT,B.ko)
n.push(new A.bl(r,o,q,B.iv,o,o,o,o,o,o,p))}else{r=t[3]
if(r!=null||t[4]!=null){r=r
if(r==null)r=t[4]
p=e.a4h(B.a_)
n.push(new A.bl(r,o,o,B.a6,o,o,o,o,o,o,p))}else{r=t[5]
if(r!=null){p=e.aMX(B.rK)
n.push(new A.bl(r,o,o,B.a6,o,o,o,o,o,o,p))}else{r=t[6]
if(r!=null||t[7]!=null){r=r
if(r==null)r=t[7]
p=e.J7(B.bw)
n.push(new A.bl(r,o,o,B.a6,o,o,o,o,o,o,p))}else{r=t[8]
if(r!=null){p=e.bTO(F.e7,B.bo,"monospace")
n.push(new A.bl(r,o,o,B.a6,o,o,o,o,o,o,p))}else{r=t[9]
if(r!=null){r=r
r.toString
q=A.Aw(A.oB(),o,-1,-1,o)
q.aa=new C.cdg(this,r)
w.push(q)
p=e.Sk(P.tT,B.ko)
n.push(new A.bl(r,o,q,B.iv,o,o,o,o,o,o,p))}}}}}}v=B.b.aK(v,s+t[0].length)}return n},
avT(d){var w=B.b.u(d),v=x.e
w=A.G(new A.a8(A.a(B.b.Y(w,1,w.length-1).split("|"),x.s),new C.cde(),v),v.i("as.E"))
return w},
A(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="|"
a9.a.toString
w=Q.rU.cd(B.f)
v=a9.a.c
u=A.h1(A.aa(v,"\r\n","\n"),A.W("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.cdh(),b0).split("\n")
v=x.p
t=A.a([],v)
for(s=x.s,r=x.U,q=x.E,p=0;o=u.length,p<o;){n=u[p]
m=B.b.u(n)
if(m.length===0){++p
continue}l=!1
if(B.b.S(m,b1))if(B.b.cR(m,b1)){l=n.length
if(1>l)A.aE(A.fr(1,0,l,b0,b0))
l=A.fu(n,b1,1)}k=!1
if(l){l=p+1
if(l<o){l=u[l]
k=A.W("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
l=B.b.u(l)
l=k.b.test(l)}else l=k}else l=k
if(l){j=a9.avT(n)
p+=2
i=A.a([],q)
for(;;){l=!1
if(p<o){k=u[p]
h=B.b.u(k)
if(B.b.S(h,b1))if(B.b.cR(h,b1)){l=k.length
if(1>l)A.aE(A.fr(1,0,l,b0,b0))
l=A.fu(k,b1,1)}}if(!l)break
i.push(a9.avT(u[p]));++p}g=new A.ar(B.a2,1,B.A,-1)
o=new A.ao(12,12)
l=A.a([],v)
for(k=j.length,f=0;f<j.length;j.length===k||(0,A.J)(j),++f){e=j[f]
h=w.aNb(13,B.I)
d=a9.GX(e,h)
l.push(new A.B(B.dG,C.aae(new A.bl(b0,d,b0,B.a6,b0,b0,b0,b0,b0,b0,b0),h),b0))}l=A.a([new G.jW(D.aGV,l)],r)
for(k=i.length,f=0;f<i.length;i.length===k||(0,A.J)(i),++f){a0=i[f]
h=A.a([],v)
for(e=0;e<j.length;++e){d=e<a0.length?a0[e]:""
a1=w.bSw(13)
d=a9.GX(d,a1)
h.push(new A.B(B.dG,C.aae(new A.bl(b0,d,b0,B.a6,b0,b0,b0,b0,b0,b0,b0),a1),b0))}l.push(new G.jW(b0,h))}t.push(A.q(b0,new A.Dt(B.G,!1,b0,b0,b0,G.Yc(D.dLZ,l,b0,Ar.J5,A6.rF),B.E,b0,b0),B.h,b0,b0,new A.u(b0,b0,new A.bi(g,g,g,g),new A.az(o,o,o,o),b0,b0,B.k),b0,b0,b0,B.iL,b0,b0,b0,b0))
continue}if(B.b.S(m,"```")){a2=A.a([],s);++p
for(;;){if(!(p<o&&!B.b.S(B.b.u(u[p]),"```")))break
a2.push(u[p]);++p}++p
g=new A.ar(B.a2,1,B.A,-1)
o=new A.ao(12,12)
t.push(A.q(b0,L.jU(B.c.a3(a2,"\n"),b0,b0,w.bTU(B.bo,"monospace",13),b0),B.h,b0,b0,new A.u(F.e7,b0,new A.bi(g,g,g,g),new A.az(o,o,o,o),b0,b0,B.k),b0,b0,b0,B.iL,B.b5,b0,b0,1/0))
continue}a3=A.W("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).bD(m)
if(a3!=null){o=a3.b
a4=o[1].length
o=o[2]
o.toString
if(a4===1)l=19
else l=a4===2?17:15.5
l=w.aNb(l,B.I)
o=a9.GX(o,l)
t.push(new A.B(B.Z6,C.aae(new A.bl(b0,o,b0,B.a6,b0,b0,b0,b0,b0,b0,b0),l),b0));++p
continue}a5=A.W("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).bD(m)
a6=A.W("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).bD(m)
o=a5==null
if(!o||a6!=null){a7=!o?"\u2022":A.n(a6.b[1])+"."
a8=o?b0:a5.b[1]
if(a8==null){o=a6.b[2]
o.toString
a8=o}o=A.d(a7,b0,b0,b0,b0,b0,w.qM(B.o,B.I),b0,b0,b0)
l=a9.GX(a8,w)
t.push(new A.B(D.b3Y,new A.aV(B.G,B.d,B.e,B.n,b0,B.i,b0,0,A.a([new A.ac(22,b0,o,b0),new A.aN(1,B.P,C.aae(new A.bl(b0,l,b0,B.a6,b0,b0,b0,b0,b0,b0,b0),w),b0)],v),b0),b0));++p
continue}if(B.b.S(m,"> ")){o=B.b.aK(m,2)
l=w.J7(B.bw)
o=a9.GX(o,l)
t.push(A.q(b0,C.aae(new A.bl(b0,o,b0,B.a6,b0,b0,b0,b0,b0,b0,b0),l),B.h,b0,b0,D.aIb,b0,b0,b0,A7.k6,B.kO,b0,b0,b0));++p
continue}if(m==="---"||m==="***"){t.push(D.b_f);++p
continue}o=a9.GX(m,w)
t.push(new A.B(At.L5,C.aae(new A.bl(b0,o,b0,B.a6,b0,b0,b0,b0,b0,b0,b0),w),b0));++p}return A.w(t,B.n,b0,B.d,B.e,0,B.i)}}
C.azy.prototype={}
C.AB.prototype={
M(){var w=$.aF(),v=A.a([],x.F),u=Date.now()
return new C.akc(new A.cR(B.bj,w),new A.eF(0,!0,null,null,null,v,w),""+1000*u+"-"+B.f6.kK(1073741824),A.a([],x.T),A.a([],x.A))}}
C.akc.prototype={
gad8(){var w,v,u=this.ax
if(u===$){this.a.toString
w=$.aXz()
v=new R.Ur(w)
u=this.ax=v}return u},
gbeO(){this.a.toString
return C.etO()},
a0(){var w,v=this
v.a6()
w=A.G(D.ckt,x.N)
B.c.aYQ(w)
w=A.ce(w,0,A.cS(4,"count",x.S),A.a0(w).c).bu(0)
v.x!==$&&A.bX()
v.x=w
v.d.scZ(0,v.a.c)
v.Yt()
v.YU()},
b1(d){var w,v
this.bd(d)
w=this.a.c
if(w!==d.c&&w.length!==0){v=this.d
v.scZ(0,w)
v.suo(A.qz(B.ar,v.a.a.length))}},
p(){var w,v=this
v.gad8().hE()
w=v.d
w.a5$=$.aF()
w.a_$=0
v.e.p()
v.a7()},
YU(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$YU=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.Lc(),$async$YU)
case 6:r=e
if(s.c!=null)s.l(new C.cK6(s,r))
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
return A.k($async$YU,v)},
Yt(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Yt=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$Yt)
case 7:q=e
p=A.bm(J.x(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.X.bz(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.aj(o);k.q();){m=k.gC(k)
l=C.e7_(m)
if(l!=null)J.bc(n,l)}J.th(n,new C.cK4())
if(r.c!=null)r.l(new C.cK5(r,n))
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
return A.k($async$Yt,v)},
Hy(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Hy=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:l=r.r
if(l.length===0){w=1
break}p=B.c.gP(l).c
o=r.f
n=p.length>60?B.b.Y(p,0,60):p
l=A.G(l,x._)
l=A.a([new C.r2(o,n,l,Date.now())],x.A)
o=r.w
B.c.v(l,new A.Y(o,new C.cKz(r),A.a0(o).i("Y<1>")))
r.w=A.ce(l,0,A.cS(100,"count",x.S),x.K).bu(0)
t=4
w=7
return A.b(A.bk(),$async$Hy)
case 7:q=e
l=r.w
o=A.a0(l).i("a8<1,U<c,@>>")
l=A.G(new A.a8(l,new C.cKA(),o),o.i("as.E"))
w=8
return A.b(q.aQ("String","chat_juridico_hist_v2",B.X.bp(l,null)),$async$Hy)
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
return A.k($async$Hy,v)},
ad_(){$.aM.p1$.push(new C.cK8(this))},
xs(d){var w=null,v=this.c.X(x.q).f
v.amf()
v.ap(A.c6(w,w,w,B.w,B.zD,B.r,w,A.d(d,w,w,w,w,w,B.bD,w,w,w),w,B.a3,w,w,w,D.b1y,w,w,w,new A.bh(A.p(12),B.bh),w,w))},
a2A(){var w=this.a.e
if(w!=null)w.$0()},
afZ(){this.l(new C.cKu(this))},
b60(d){this.l(new C.cJJ(this,d))
this.ad_()},
Ou(d){return this.bkU(d)},
bkU(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Ou=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.cKe(s,d))
if(d.a===s.f)s.afZ()
u=3
w=6
return A.b(A.bk(),$async$Ou)
case 6:r=f
o=s.w
n=A.a0(o).i("a8<1,U<c,@>>")
o=A.G(new A.a8(o,new C.cKf(),n),n.i("as.E"))
w=7
return A.b(r.aQ("String","chat_juridico_hist_v2",B.X.bp(o,null)),$async$Ou)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.a1(l)
p=A.an(l)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Ou,v)},
PF(d){return this.bwV(d)},
aCS(){return this.PF(null)},
bwV(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f
var $async$PF=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=d==null
g=B.b.u(h?q.d.a.a:d)
if(J.at(g)===0&&q.as==null||q.z){w=1
break}l=q.Q
k=l!=null
if(k&&!l.a){q.xs(y.f)
w=1
break}if(k&&l.b===!1){q.a2A()
w=1
break}j=h?q.as:null
q.l(new C.cKh(q,g,j))
q.ad_()
q.Hy()
t=4
h=q.r
l=A.a0(h).i("Y<1>")
h=A.G(new A.Y(h,new C.cKi(),l),l.i("M.E"))
h.$flags=1
p=h
w=7
return A.b(q.beP(p,q.y),$async$PF)
case 7:o=a0
if(q.c==null){r=[1]
w=5
break}q.l(new C.cKj(q,o))
r.push(6)
w=5
break
case 4:t=3
f=s.pop()
n=A.a1(f)
if(q.c==null){r=[1]
w=5
break}m=n instanceof C.C3?n.a:y.g
q.l(new C.cKk(q,m,g))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.cKl(q))
q.Hy()
q.ad_()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$PF,v)},
b8p(){var w=this,v=w.Q
if(v!=null&&v.b===!1){w.a2A()
return}w.l(new C.cJN(w))},
b8Z(){var w=this,v=w.Q,u=v!=null
if(u&&v.b===!1){w.a2A()
return}if(u&&!v.a){w.xs(y.f)
return}v=w.c
v.toString
A.d6(B.w,null,new C.cJP(w),null,v,!0,!0,!1,AF.vL,null,!1,!1,x.H)},
Gw(d){return this.bkr(d)},
bkr(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Gw=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
r.a.toString
w=d==="camera"?7:9
break
case 7:w=10
return A.b(r.GL(),$async$Gw)
case 10:w=8
break
case 9:w=11
return A.b(r.QU(d),$async$Gw)
case 11:case 8:q=f
p=m.a=q
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.xs("N\xe3o consegui abrir o arquivo agora.")
w=1
break
w=6
break
case 3:w=2
break
case 6:if(p==null||r.c==null){w=1
break}if(p.b.length>11184810){r.xs("Arquivo maior que 8MB")
w=1
break}r.l(new C.cK9(m,r))
r.a.toString
w=12
return A.b(C.dpm(m.a),$async$Gw)
case 12:n=f
if(r.c!=null&&r.as===m.a)r.l(new C.cKa(r,n))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gw,v)},
QU(d){return this.bHT(d)},
bHT(d){var w=0,v=A.l(x.D),u,t=this,s,r,q,p
var $async$QU=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.Mj:B.b6D
w=3
return A.b(U.dAY(r?B.acu:null,q),$async$QU)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.nB(),$async$QU)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.xs("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.Lq(C.dXY(r),B.lz.gjG().bL(s),r)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$QU,v)},
GL(){return this.bmJ()},
bmJ(){var w=0,v=A.l(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$GL=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
k=m
w=7
return A.b(M.dq0(),$async$GL)
case 7:q=k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
q=m.a=D.cqR
w=6
break
case 3:w=2
break
case 6:w=J.bD(q)?8:9
break
case 8:w=10
return A.b(U.dAY(null,B.b6C),$async$GL)
case 10:o=e
if(o==null){u=null
w=1
break}w=11
return A.b(o.nB(),$async$GL)
case 11:n=e
if(n.length>8388608){if(r.c!=null)r.xs("Arquivo maior que 8MB")
u=null
w=1
break}m=o.a
u=new C.Lq(C.dXY(m),B.lz.gjG().bL(n),m)
w=1
break
case 9:q=r.c
if(q==null){u=null
w=1
break}m=A.bs(new C.cKg(m),null,x.l)
u=A.ai(q,!1).aq(m)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$GL,v)},
a0m(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a0m=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay)r.ch=B.b.u(r.d.a.a)
q=new C.cKn(r)
t=4
w=7
return A.b(r.gad8().vq(new C.cKp(r),new C.cKq(q),new C.cKr(q)),$async$a0m)
case 7:if(r.c!=null)r.l(new C.cKs(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a1(m)
if(n instanceof R.Qm){p=n
if(r.c==null){w=1
break}r.l(new C.cKt(r))
p.toString
r.xs("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a0m,v)},
aE0(d){var w,v,u=null,t=x.p,s=A.a([D.b5k],t)
if(d!=null)s.push(A.aW(u,u,u,u,Ag.Np,u,u,d,u,u,A.fA(u,F.e7,u,u,u,u,u,u,u,u,u,u,u,u,B.vQ,u,u,u,u,u),"Fechar",u))
s=A.q(u,A.K(s,B.j,u,B.d,B.e,0,u,u),B.h,u,u,Af.IY,u,u,u,u,B.eJ,u,u,u)
w=A5.d3(D.bry,D.f5O,H.avD,new C.cKx(this,d),A.bW(B.o,u,u,u,u,u,u,Ah.jE,u,u,new A.bh(A.p(12),B.z),u,u,u))
v=this.w.length
return A.q(u,A.cj(!0,A.w(A.a([s,new A.B(D.b1J,w,u),D.ayN,A.Z(v===0?D.dbm:A.lG(!0,u,u,new C.cKy(this,d),v,u,u,u,B.eK,u,u,B.C,!1),1)],t),B.j,u,B.d,B.e,0,B.i),B.W,!0),B.h,u,u,Ae.V6,u,1/0,D.f4u,u,u,u,u,300)},
bBg(){return this.aE0(null)},
b6s(){var w=this.c
w.toString
Aj.Fx(B.B.j(0.5),!0,"Fechar conversas",w,new C.cJL(this),new C.cJM(),B.d9,x.H)},
bhT(d){var w=new A.aQ(A.ic(d,0),0,!1),v=new C.cK7()
return A.n(v.$1(A.ea(w)))+"/"+A.n(v.$1(A.da(w)))+"/"+A.dd(w)},
A(d){var w,v,u=this,t=null,s=A.af(d,B.Z,x.w).w,r=x.p,q=A.a([u.bcN(d)],r),p=u.Q
if(p!=null&&!p.a)q.push(u.bld(A_.a0B,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.Q
if(p!=null&&p.b===!1)q.push(u.ayN(An.uL,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbLQ()))
p=u.r.length
if(p===0&&!u.z)p=u.bkz()
else{w=u.z?1:0
w=A.lG(!0,t,u.e,new C.cKB(u),p+w,t,t,B.Ge,B.ae,t,t,B.C,!1)
p=w}q.push(A.Z(p,1))
q.push(u.bdf(d))
v=A.w(q,B.j,t,B.d,B.e,0,B.i)
return A.bP(t,B.R,s.a.a>=1024?A.K(A.a([u.bBg(),A.Z(v,1)],r),B.j,t,B.d,B.e,0,t,t):v,t,t,D.f5p)},
bcN(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=x.w,i=A.af(d,B.bz,j).w.r.b,h=B.R.j(0.95),g=B.a2.j(0.7),f=x.p,e=A.a([],f)
if(A.af(d,B.Z,j).w.a.a<1024)B.c.v(e,A.a([l.auO("Conversas do Chat Jur\xeddico",B.y8,l.gb6r()),B.Q],f))
e.push(l.auP(D.f_w,"Voltar",B.eL,new C.cJS(l,d)))
e.push(B.Q)
w=l.y?B.o.j(0.15):B.aH.j(0.7)
v=A.p(999)
u=A.p(999)
t=A.p(999)
s=A.ab(l.y?B.o:B.a2.j(0.8),1)
r=l.y?A.a([new A.bx(0,B.at,B.o.j(0.1),B.M,8)],x.V):k
q=l.y
p=A.al(Ao.MH,q?B.o:B.a0,k,k,k,14)
o=A.d("An\xe1lise em tempo real",k,1,B.v,k,k,A.ad(k,k,q?B.o:B.a0,k,k,k,k,k,k,k,k,12,k,k,B.aI,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
q=l.y
n=q?B.aP:B.ac
q=q?B.o:B.a0.j(0.3)
m=A.p(999)
e.push(A.Z(A.aZ(A.aR(!1,B.D,!0,v,A.au(!1,u,!0,A.q(k,A.K(A.a([p,B.Q,new A.bQ(1,B.am,o,k),B.Q,A.q(n,A.q(k,k,B.h,k,k,Ap.wJ,k,12,k,k,k,k,k,12),B.h,k,k,new A.u(q,k,k,m,k,k,B.k),k,16,k,k,AE.xW,k,k,28)],f),B.j,k,B.d,B.J,0,k,k),B.h,k,k,new A.u(k,k,s,t,r,k,B.k),k,k,k,k,A8.ud,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,l.gb8o(),k,k,k,k,k,k,k),B.h,w,0,k,k,k,k,k,B.O),k,k,k),1))
if(A.af(d,B.Z,j).w.a.a<1024)B.c.v(e,A.a([B.Q,l.auO("Nova conversa",D.bn0,l.gbyz())],f))
return A.q(k,A.K(e,B.j,k,B.d,B.e,0,k,k),B.h,k,new A.aB(0,1/0,64+i,1/0),new A.u(h,k,new A.bi(B.z,B.z,new A.ar(g,1,B.A,-1),B.z),k,k,k,B.k),k,k,k,k,new A.O(16,i+9.6,16,8),k,k,k)},
auP(d,e,f,g){var w=null,v=B.aH.j(0.8)
return A.pk(A.aR(!1,B.D,!0,w,A.au(!1,w,!0,new A.ac(44,44,A.al(f,B.f,w,w,w,20),w),B.au,!0,w,w,w,w,d,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.h,v,0,w,w,B.au,w,w,B.O),e)},
auO(d,e,f){return this.auP(null,d,e,f)},
ayN(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.al(d,B.o,w,w,w,18),B.Q,A.Z(A.d(e,w,w,w,w,w,B.A6,w,w,w),1)],x.p)
if(f!=null)u.push(A.dx(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.q(w,A.K(u,B.j,w,B.d,B.e,0,w,w),B.h,v,w,w,w,w,w,w,AD.iM,w,w,1/0)},
bld(d,e){return this.ayN(d,e,null,null)},
bkz(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.ad(q,q,B.a0,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.K,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.f()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.J)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ao(999,999)
n.push(I.yQ(q,F.e7.j(0.5),new A.F("chat-sugestao-"+t,v),s,B.A6,new C.cKc(this,t),B.kO,new A.bh(new A.az(r,r,r,r),B.z),new A.ar(B.a2.j(0.7),1,B.A,-1)))}return A.dE(A.w(A.a([D.f9I,B.af,B.N,D.eiJ,B.N,new A.bd(new A.aB(0,340,0,1/0),p,q),B.j9,A.cs(B.pB,n,B.aM,q,8,8)],o),B.j,q,B.d,B.e,0,B.i),q,B.E,q,Aq.h0,q,q,!1,B.C)},
bb_(d){var w,v,u,t,s,r,q,p,o,n,m=null
if(d.b==="user"){w=this.c
w.toString
w=A.af(w,m,x.w).w
v=B.o.j(0.15)
u=A.ab(B.o.j(0.4),1)
t=x.p
s=A.a([],t)
r=d.w
q=r==null
if(q){p=d.r
p=p==null?m:p.c}else p=r
if(p!=null){t=A.a([A.K(A.a([D.bpq,B.bG,new A.bQ(1,B.am,A.d(q?d.r.c:r,m,1,B.v,m,m,B.bt,m,m,m),m)],t),B.j,m,B.d,B.J,0,m,m)],t)
if(d.c.length!==0)t.push(B.al)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(L.jU(t,m,m,D.dT5,m))
return new A.c_(B.aP,m,m,A.q(m,A.w(s,B.n,m,B.d,B.e,0,B.i),B.h,m,new A.aB(0,w.a.a*0.85,0,1/0),new A.u(v,m,u,D.aEQ,m,m,B.k),m,m,m,Au.Zh,B.eJ,m,m,m),m)}w=A.ab(B.a2,1)
v=A.p(16)
u=x.p
t=A.a([new C.a7h(d.c,m)],u)
s=d.e
if(s.length!==0){r=A.a([],u)
for(o=0;o<s.length;o=n){n=o+1
q=s[o]
p=A.d(""+n+". "+q.a,m,m,m,m,m,Aw.wg,m,m,m)
r.push(I.yQ(m,F.e7,m,p,m,q.b==null?m:new C.cJQ(d,o),m,m,B.bh))}B.c.v(t,A.a([B.y,W.n9,B.Y,D.ehx,B.al,A.cs(B.aA,r,B.aM,m,6,6)],u))}if(d.f!=null){s=this.z?m:new C.cJR(this,d)
B.c.v(t,A.a([B.y,W.n9,B.Y,A.cr(B.cV,m,s,A.bW(B.cH,m,m,m,m,m,m,m,m,m,new A.bh(A.p(999),B.z),m,m,m))],u))}return A.q(m,A.w(t,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.w,m,w,v,m,m,B.k),m,m,m,D.Z7,B.eJ,m,m,1/0)},
bdf(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.af(d,m,x.w).w,k=x.p,j=A.a([],k)
if(n.as!=null&&n.at!=null){w=A.ab(B.f.j(0.1),1)
v=A.p(16)
u=n.at
t=A.bu(m,m,m,m,m,m,m,m,m,Ay.Ss,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.K(A.a([A.Z(A.eK(A.bu(A.a([t,A.bu(m,m,m,m,m,m,m,m,m,A.ad(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.aW(m,m,m,m,Az.a22,m,m,new C.cJY(n),m,m,m,"Remover anexo",B.ej)],k),B.n,m,B.d,B.e,0,m,m)],k)
t=n.at
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.at.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.e2G,m,m,m)
t.push(I.yQ(m,B.o.j(0.15),m,o,m,new C.cJZ(n,p),m,m,new A.ar(B.o.j(0.35),1,B.A,-1)))}t.push(I.yQ(m,B.f.j(0.05),m,D.efW,m,new C.cK_(n),m,m,new A.ar(B.f.j(0.15),1,B.A,-1)))
B.c.v(u,A.a([B.N,A.cs(B.aA,t,B.aM,m,6,6)],k))}w=A.q(m,A.w(u,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.w,m,w,v,m,m,B.k),m,m,m,Y.bp,B.b5,m,m,1/0)
v=A.ab(B.a2,1)
u=A.p(12)
B.c.v(j,A.a([w,new A.c_(B.ac,m,m,A.q(m,A.K(A.a([D.bo8,B.aQ,new A.bd(D.aFV,A.d(n.as.c,m,1,B.v,m,m,A0.rO,m,m,m),m),B.bG,A.au(!1,m,!0,D.bu6,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cK0(n),m,m,m,m,m,m,m)],k),B.j,m,B.d,B.J,0,m,m),B.h,m,m,new A.u(F.e7,m,v,u,m,m,B.k),m,m,m,B.bY,B.eW,m,m,m),m)],k))}if(n.ay)j.push(D.daU)
w=F.e7.j(0.85)
v=A.ab(B.a2,1)
u=A.p(28)
t=A.aW(m,m,m,m,D.bog,m,m,n.gb8Y(),m,m,m,"Anexar arquivo",m)
s=n.d
k=A.a([t,A.Z(A.cU(m,B.u,!1,m,!0,B.r,m,A.cX(),s,m,m,m,m,m,2,A.ef(m,B.mL,m,B.kQ,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bK,n.ay?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.E,!0,m,m,!0,m,!1,m,B.aL,m,m,m,D.f3q,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.cK1(n),m,new C.cK2(n),m,!1,m,m,!1,m,!0,m,B.aq,m,m,m,m,m,m,m,m,m,m,m,D.dYW,!0,B.ah,m,B.aU,m,B.GX,m,m),1),B.bG],k)
t=n.ay
if(!t&&B.b.u(s.a.a).length===0&&n.as==null&&!n.z)k.push(K.x0(m,D.a1R,D.ax6,n.gaDc(),A.fA(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,B.pn,m,m,m,m,m),"Gravar \xe1udio para transcrever em texto"))
else if(t)k.push(K.x0(m,D.a1R,D.ax6,n.gaDc(),A.fA(m,B.cx,m,m,m,m,m,m,m,m,m,m,m,m,B.pn,m,m,m,m,m),"Parar grava\xe7\xe3o"))
else{t=n.z?m:new C.cK3(n)
k.push(K.x0(m,D.bqz,D.f6F,t,A.fA(m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,B.pn,m,m,m,m,m),"Enviar mensagem"))}j.push(A.q(m,A.K(k,B.dQ,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(w,m,v,u,m,m,B.k),m,m,m,m,B.dG,m,m,m))
return A.q(m,A.w(j,B.j,m,B.d,B.J,0,B.i),B.h,m,m,D.aIj,m,m,m,m,new A.O(12,8,12,12+l.r.d),m,m,m)},
beP(d,e){return this.gbeO().$2(d,e)}}
C.RV.prototype={
M(){return new C.aka()}}
C.aka.prototype={
a0(){this.a6()
this.Nx()},
Nx(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Nx=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=M.dKa(J.apm(r.a.c,new C.cIC(),new C.cID(r)),B.dBB,!1)
t=4
q=o
w=7
return A.b(q.BC(q.a.CW),$async$Nx)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.p(),$async$Nx)
case 10:w=1
break
case 9:r.l(new C.cIE(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.cIF(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Nx,v)},
p(){var w=this.d
if(w!=null)w.p()
this.a7()},
Ra(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Ra=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.cIG(r))
t=4
w=7
return A.b(k.u7(),$async$Ra)
case 7:q=e
w=8
return A.b(q.nB(),$async$Ra)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.at(p)>8388608){o.X(x.q).f.ap(D.dL7)
r.l(new C.cIH(r))
w=1
break}n=B.lz.gjG().bL(p)
m=q.b.length===0?"foto.jpg":q.b
A.ai(o,!1).aG(new C.Lq("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.cII(r))
r.c.X(x.q).f.ap(D.dKr)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ra,v)},
A(d){var w,v,u=this,t=null,s=u.d,r=X.fJ(t,B.B,t,t,t,t,t,t,t,t,D.ee4,t),q=u.f
if(q!=null)q=A.aZ(new A.B(B.cj,A.d(q,t,t,t,t,t,B.bD,B.K,t,t),t),t,t,t)
else if(s==null||!s.a.a)q=Ac.fI
else{q=A.cW(0,new M.a3Q(s,t),t)
w=u.e
v=w?t:u.gbL5()
w=w?D.dJE:D.bru
v=new A.aO(B.U,t,B.a1,B.r,A.a([q,A.bj(32,A.aZ(K.x0(t,w,D.f47,v,A.fA(t,B.o,t,t,t,t,t,t,t,t,t,t,t,t,D.dIJ,t,t,t,t,t),"Tirar foto"),t,t,t),t,t,0,0,t,t)],x.p),t)
q=v}return A.bP(r,B.B,q,t,t,t)}}
C.adj.prototype={
M(){return new C.adk(null,null)}}
C.adk.prototype={
gG7(){var w,v=this,u=v.d
if(u===$){w=A.cp(null,B.lZ,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
aw0(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gG7()
w.b0(0)
v=w.x
v===$&&A.f()
if(v===0)w.sB(0,0.18)}else{w=u.gG7()
v=w.r
if(!(v!=null&&v.a!=null))w.h4(0)}},
aw_(){return this.aw0(null)},
b7(){var w,v=this
v.bK()
w=v.c
w.toString
v.f=A.ky(w).a
w=v.c
w.toString
v.r=A.af(w,B.aV,x.w).w.ax
v.aw_()},
p(){this.gG7().p()
this.b2D()},
Nz(d,e){var w,v=this.gG7().x
v===$&&A.f()
w=v*60
if(w<d)return 0
return B.l.a2(w-d,e)/e},
A(d){var w=A.af(d,B.Z,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.rH(this.gbeQ(),new A.dV(new A.ac(v,v*0.94,A.dq(this.gG7(),new C.bRX(this,v),null,null),D.f39),null))}}
C.afV.prototype={
M(){return new C.aJu(null,null)}}
C.aJu.prototype={
gQq(){var w,v=this,u=v.d
if(u===$){w=A.cp(null,Ak.YI,null,1,null,v)
w.h4(0)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
a0(){this.a6()
this.e=A.ml(A3.YL,new C.cah(this))},
p(){var w=this.e
if(w!=null)w.T(0)
this.gQq().p()
this.b39()},
A(d){var w,v,u,t,s=this,r=null,q=D.cEh[s.f],p=B.o.j(0.1),o=A.ab(B.o.j(0.25),1),n=A.p(12),m=s.gQq(),l=x.p
n=A.a([A.K(A.a([A.q(r,A.dq(m,new C.cad(s),Al.Nh,r),B.h,r,r,new A.u(p,r,o,n,r,r,B.k),r,28,r,r,r,r,r,28),B.ai,A.Z(A.w(A.a([A.d(q.a,r,1,B.v,r,r,Am.aur,r,r,r),B.aK,A.d(q.b,r,1,B.v,r,r,A1.pv,r,r,r)],l),B.n,r,B.d,B.e,0,B.i),1),A.dq(m,new C.cae(s),r,r)],l),B.j,r,B.d,B.e,0,r,r),B.y],l)
for(p=[D.dyc,D.dw5,D.dxy],o=p.length,w=0;w<o;++w){v={}
u=p[w]
v.a=v.b=null
v.b=u.b
v.a=u.c
t=new A.ao(999,999)
B.c.v(n,A.a([new A.Cp(u.a,r,B.ac,A.q(r,new A.BI(new C.caf(v,s),r,m,r),B.V,r,r,new A.u(B.o.j(0.1),r,r,new A.az(t,t,t,t),r,r,B.k),r,8,r,r,r,r,r,r),r),B.N],l))}return new A.c_(B.ac,r,r,A.q(r,A.w(n,B.n,r,B.d,B.e,0,B.i),B.h,r,D.aG5,r,r,r,r,D.Z7,D.b3W,r,r,r),r)}}
C.aDN.prototype={
aH(d,e){var w=new A.ae(0,0,0+e.a,0+e.b),v=new C.bPR()
d.e8(w,-2.35,1.57,!1,v.$1(0.4))
d.e8(w,0.79,1.57,!1,v.$1(0.4))
d.e8(w,2.36,1.57,!1,v.$1(0.15))
d.e8(w,-0.79,1.57,!1,v.$1(0.15))},
cT(d){return!1}}
C.aGU.prototype={
aH(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.v(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a2(v,4)*0.7
u=Math.cos(B.l.a2(w+B.m.a2(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a2(v,3)
$.aG()
s=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.aZ(new A.v((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.eg(b8,b6*1.02,b4*1.12)
b4=$.aG()
b6=A.b0()
u=this.c
t=x.W
b6.sfv(new A.kT(B.x,0.5,B.T,b3,0,A.a([E.iI.j(0.2+0.08*u),B.o.j(0.24),E.Y5.j(0.15),B.H],t),D.cl1,b3).fF(0,r))
b9.hU(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bR(b4.r,B.ao,b3,b3,n)
l=p+o*2*3.141592653589793/5
for(k=0;k<=42;++k){j=k/42
i=b5*(0.98-0.72*j)
h=l+2.5*j
b4=b5+Math.cos(h)*i
g=b7+Math.sin(h)*i*0.8
if(k===0){b4=new A.cN(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cQ(g)
m.dk()}else{b4=new A.bf(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.cQ(g)
m.dk()}}b4=$.aG()
n=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
n.b=B.bd
n.c=1.1
n.d=B.bN
n.r=((o&1)===0?E.iI:B.o).j(s).gB(0)
b9.br(m,n)}for(b4=b5*0.98,v=0;v<42;++v){f=2.7+B.m.a2(v,6)*0.48
e=B.l.a2(w+B.l.a2(v*0.29,3.4),f)/f
d=B.fL.az(0,e)
h=v*2.399963+2.9*d
i=b4*Math.pow(1-d,0.86)
q=Math.cos(h)
n=Math.sin(h)
if(e<0.16)a0=0.95*e/0.16
else a0=e>0.84?0.9*(1-e)/0.16:0.9
g=B.m.a2(v,3)
a1=Math.max(0.45,(1.5+g*0.65)*(1-0.82*d))
a2=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
g=g===0?E.i6:E.iI
a2.r=g.j(B.l.Z(a0,0,1)).gB(0)
b9.aZ(new A.v(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.vE(new A.v(g,b7),new A.v(n,b7+a4*b5*0.78))
a1=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
a2=a4<0
a6=a2?B.b8:B.aW
a2=a2?B.aW:B.b8
a1.sfv(new A.b1(a6,a2,B.T,A.a([E.i6.j(b6),B.o.j(0.1),B.H],t),b3,b3).fF(0,a5))
a1.y=B.qx
b9.hU(a5,a1)}b4=b9.c
J.bF(b4.save())
b4.translate(b5,b7)
b9.fi(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.eg(B.M,b6,b6)
for(b6=[D.dza,D.dzc,D.dzD,D.dzN],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
q.b=B.bd
q.c=b0
q.d=B.bN
q.r=E.i6.j(a0).gB(0)
b9.e8(a7,a8,a9,!1,q)}b4.restore()
for(b6=b5*0.035,t=b5+0,w=w/6*2*3.141592653589793,q=-b5,n=-b7,g=0.12566370614359174+p*0.035,p=3.392920065876977-p*0.025,b1=0;b1<7;++b1){b2=b1/6
b0=b5*(1.96-0.78*b2)
a5=A.eg(new A.v(t,b7+b6*b2),b0*0.3,b0)
a1=A.aJ(B.o,E.i6,b2)
a1.toString
J.bF(b4.save())
b4.translate(b5,b7)
b4.rotate((-0.055+0.018*Math.sin(w))*180/3.141592653589793,0,0)
b4.translate(q,n)
a2=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
a2.b=B.bd
a2.c=7.5-4.6*b2
a2.d=B.bN
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.e8(a5,g,2.8902652413026098,!1,a2)
a2=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
a2.b=B.bd
a2.c=5.8-3.4*b2
a2.d=B.bN
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.e8(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.b0()
b4.b=B.bd
b4.c=1.3
b4.r=E.i6.j(0.58+0.24*u).gB(0)
b9.aZ(b8,b5*0.335,b4)
b4=A.b0()
b4.b=B.bd
b4.c=4
b4.r=E.iI.j(s).gB(0)
b4.y=B.a_y
b9.aZ(b8,b5*0.365,b4)},
cT(d){return d.b!==this.b||d.c!==this.c}}
C.aml.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
C.amR.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
var z=a.updateTypes(["~()","a9<~>()","A(r2)","U<c,@>(r2)","U<c,@>(MS)","U<c,@>(rp)","HI()","t(r2,r2)","A(rp)","RV(E)","~([A?])","a9<Xi>(L<rp>,A)"])
C.dwS.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.dwT.prototype={
$1(d){return d.length!==0},
$S:1}
C.bks.prototype={
$1(d){return d.aC()},
$S:z+4}
C.b4B.prototype={
$1(d){return d.aC()},
$S:z+5}
C.dpn.prototype={
$0(){var w=this.a
return new C.HI(!1,B.b.S(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.OM)},
$S:z+6}
C.dyD.prototype={
aVd(d,e){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$$2=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.b.a1(d).aI(0,"status, expires_at").ac("user_id",r.c.a).jJ("status",e).jt("expires_at.is.null,expires_at.gt."+r.d).bR(1).aJ(0,B.bk),$async$$2)
case 7:q=g
p=J.ct(q)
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
$2(d,e){return this.aVd(d,e)},
$S:562}
C.cdf.prototype={
$0(){return this.a.Ny(this.b)},
$S:0}
C.cdg.prototype={
$0(){return this.a.Ny(this.b)},
$S:0}
C.cde.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.cdh.prototype={
$1(d){return"|\n|"},
$S:14}
C.bwL.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:166}
C.bwM.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.af(d,B.aV,x.w).w.ax)return g
w=A.dr(B.os,e,D.aYo)
v=x.L
return A.ix(new A.dV(new A.cM(D.aGS,B.aS,new A.qB(e.gbn(e)===B.cl&&f.gbn(f)===B.bR,g,u),u),u),new A.b7(w,new A.b2(B.lf,B.M,v),v.i("b7<bw.T>")),u,!0)},
$C:"$4",
$R:4,
$S:235}
C.doK.prototype={
$1(d){return C.dPD(this.b,null,this.a)},
$S:1372}
C.cK6.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.cK4.prototype={
$2(d,e){return B.m.ag(e.d,d.d)},
$S:z+7}
C.cK5.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cKz.prototype={
$1(d){return d.a!==this.a.f},
$S:z+2}
C.cKA.prototype={
$1(d){return d.aC()},
$S:z+3}
C.cK8.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gd2(v).Q
v.toString
w.f8(v,B.dF,B.hE)}},
$S:5}
C.cKu.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.f6.kK(1073741824)
B.c.a4(w.r)
w.d.cA(0,B.ch)
w.at=w.as=null},
$S:0}
C.cJJ.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a4(w)
B.c.v(w,v.c)},
$S:0}
C.cKe.prototype={
$0(){var w=this.a,v=w.w,u=A.a0(v).i("Y<1>")
v=A.G(new A.Y(v,new C.cKd(this.b),u),u.i("M.E"))
return w.w=v},
$S:0}
C.cKd.prototype={
$1(d){return d.a!==this.a.a},
$S:z+2}
C.cKf.prototype={
$1(d){return d.aC()},
$S:z+3}
C.cKh.prototype={
$0(){var w=this.a,v=Date.now(),u=B.f6.kK(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.rp(""+1000*v+"-"+u,"user",this.b,t,D.aar,null,s,r))
w.d.cA(0,B.ch)
w.at=w.as=null
w.z=!0},
$S:0}
C.cKi.prototype={
$1(d){return d.f==null},
$S:z+8}
C.cKj.prototype={
$0(){var w=Date.now(),v=this.b
this.a.r.push(new C.rp(""+1000*w+"-"+B.f6.kK(1073741824),"assistant",v.a,Date.now(),v.b,null,null,null))},
$S:0}
C.cKk.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.rp(""+1000*w+"-"+B.f6.kK(1073741824),"assistant",this.b,Date.now(),D.aar,this.c,null,null))},
$S:0}
C.cKl.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cJN.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
C.cJP.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dzp,D.dzd],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
q=w[s]
r.a=null
q=q.a
p=q[0]
r.a=p
o=q[1]
n=q[2]
m=q[3]
q=B.o.j(0.2)
q=A.q(k,A.al(o,B.o,k,k,k,18),B.h,k,k,new A.u(q,k,k,k,k,k,B.ad),k,36,k,k,k,k,k,36)
l=A.d(n,k,k,k,k,k,B.w6,k,k,k)
j.push(A.hw(!1,k,k,k,!0,k,k,k,!0,k,new A.F("chat-anexo-"+p,u),q,k,k,k,k,k,new C.cJO(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dg,k,k,k),k,l,k,k))}return A.cj(!0,new A.B(E.Zo,A.w(j,B.j,k,B.d,B.J,0,B.i),k),B.W,!0)},
$S:39}
C.cJO.prototype={
$0(){A.ai(this.c,!1).aG(null)
this.b.Gw(this.a.a)},
$S:0}
C.cK9.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.at=new C.HI(!0,B.b.S(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.u)},
$S:0}
C.cKa.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cKg.prototype={
$1(d){return new C.RV(this.a.a,null)},
$S:z+9}
C.cKn.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.ch
v.l(new C.cKo(v,e,w.length===0?d:w+" "+d))},
$S:563}
C.cKo.prototype={
$0(){var w,v=this.a
v.ay=!this.b
v=v.d
w=this.c
v.scZ(0,w)
v.suo(A.qz(B.ar,w.length))},
$S:0}
C.cKr.prototype={
$1(d){return this.a.$2(d,!1)},
$S:2}
C.cKq.prototype={
$1(d){return this.a.$2(d,!0)},
$S:2}
C.cKp.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.cKm(w))
w.xs(d)},
$S:2}
C.cKm.prototype={
$0(){return this.a.ay=!1},
$S:0}
C.cKs.prototype={
$0(){var w=this.a
return w.ay=w.gad8().b},
$S:0}
C.cKt.prototype={
$0(){return this.a.ay=!1},
$S:0}
C.cKx.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.afZ()},
$S:0}
C.cKy.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.p(12),r=t?B.o.j(0.15):B.H,q=t?B.f:B.be
q=A.d(u.b,w,1,B.v,w,w,A.ad(w,w,q,w,w,w,w,w,w,w,w,w,w,w,t?B.F:B.a9,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.hw(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,new C.cKv(v,this.b,u),!1,w,w,new A.bh(s,B.z),w,w,A.d(v.bhT(u.d),w,w,w,w,w,B.dg,w,w,w),r,q,A.aW(w,w,w,w,D.bpJ,w,w,new C.cKw(v,u),w,w,w,"Excluir conversa",w),w)},
$S:195}
C.cKw.prototype={
$0(){return this.a.Ou(this.b)},
$S:0}
C.cKv.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b60(this.c)},
$S:0}
C.cJM.prototype={
$4(d,e,f,g){var w=x.L
return A.ix(g,new A.b7(A.dr(B.aN,e,null),new A.b2(B.FL,B.M,w),w.i("b7<bw.T>")),null,!0)},
$S:97}
C.cJL.prototype={
$3(d,e,f){var w=null
return new A.c_(B.ac,w,w,A.aR(!1,B.D,!0,w,this.a.aE0(new C.cJK(d)),B.h,B.H,0,w,w,w,w,w,B.O),w)},
$C:"$3",
$R:3,
$S:271}
C.cJK.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.cK7.prototype={
$1(d){return B.b.aR(B.m.n(d),2,"0")},
$S:31}
C.cKB.prototype={
$2(d,e){var w=this.a,v=w.r
if(e===v.length)return D.fcv
return w.bb_(v[e])},
$S:24}
C.cJS.prototype={
$0(){return A.n9(this.b,this.a.a.d)},
$S:0}
C.cKc.prototype={
$0(){var w=this.a
w.l(new C.cKb(w,this.b))},
$S:0}
C.cKb.prototype={
$0(){var w=this.a.d,v=this.b
w.scZ(0,v)
w.suo(A.qz(B.ar,v.length))},
$S:0}
C.cJQ.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.a.e[s.b].b
n.toString
r=A.jY(n)
w=r!=null?2:3
break
case 2:u=5
w=8
return A.b(A.i0(r,B.dU,null),$async$$0)
case 8:u=1
w=7
break
case 5:u=4
m=t.pop()
q=A.a1(m)
p=A.an(m)
w=7
break
case 4:w=1
break
case 7:case 3:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:4}
C.cJR.prototype={
$0(){return this.a.PF(this.b.f)},
$S:0}
C.cJY.prototype={
$0(){var w=this.a
return w.l(new C.cJX(w))},
$S:0}
C.cJX.prototype={
$0(){var w=this.a
w.at=w.as=null},
$S:0}
C.cJZ.prototype={
$0(){var w=this.a
return w.l(new C.cJW(w,this.b))},
$S:0}
C.cJW.prototype={
$0(){var w=this.a.d,v=this.b
w.scZ(0,v)
w.suo(A.qz(B.ar,v.length))},
$S:0}
C.cK_.prototype={
$0(){var w=this.a
return w.l(new C.cJV(w))},
$S:0}
C.cJV.prototype={
$0(){this.a.d.cA(0,B.ch)
return null},
$S:0}
C.cK0.prototype={
$0(){var w=this.a
return w.l(new C.cJU(w))},
$S:0}
C.cJU.prototype={
$0(){var w=this.a
w.at=w.as=null},
$S:0}
C.cK1.prototype={
$1(d){return this.a.l(new C.cJT())},
$S:2}
C.cJT.prototype={
$0(){},
$S:0}
C.cK2.prototype={
$1(d){return this.a.aCS()},
$S:2}
C.cK3.prototype={
$0(){return this.a.aCS()},
$S:0}
C.cIC.prototype={
$1(d){return d.b===B.tA},
$S:495}
C.cID.prototype={
$0(){return J.f6(this.a.a.c)},
$S:496}
C.cIE.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cIF.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.cIG.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cIH.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cII.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bRX.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=m/2,k=m*0.47,j=this.a,i=j.gG7(),h=i.x
h===$&&A.f()
w=0.5+0.5*Math.sin(h*60/3.2*2*3.141592653589793)
h=A.a([A.cW(0,A.eO(n,n,n,new C.aGU(i.x*60,w,n),B.aZ),n),A.bj(32,new A.cM(new A.u(n,n,n,n,n,new A.kT(B.x,0.5,B.T,n,0,A.a([B.o.j(0.22+0.1*w),B.H],x.W),n,n),B.ad),B.aS,n,n),n,n,32,32,32,n)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=j.Nz(s,4.2)
q=B.h_.az(0,j.Nz(s,4.2))
p=B.l.Z(Math.sin(j.Nz(s,4.2)*3.141592653589793),0,1)
o=new A.ar(B.o.j(0.35),1,B.A,-1)
q=A.hM(B.x,new A.me(0.45*p,A.q(n,n,B.h,n,n,new A.u(n,n,new A.bi(o,o,o,o),n,n,n,B.ad),n,176,n,n,n,n,n,176),n),n,1.5-1.2*q,n,n)
h.push(new A.cP(B.x,n,n,new A.uj(A.dD4(r*140*3.141592653589793/180),B.x,!0,n,q,n),n))}h.push(A.aZ(A.mm(i.x*60/24*2*3.141592653589793,D.aYC),n,n,n))
for(t=0;t<8;++t)h.push(new A.e7(new C.bRV(j,D.bYf[t],m,l,k),n))
for(t=0;t<8;++t)h.push(new A.e7(new C.bRW(j,D.caw[t],m,l,k),n))
j=m*0.155
m*=0.31
h.push(A.bj(n,A.hM(B.x,A.q(n,n,B.h,n,n,new A.u(n,n,A.ab(E.i6.j(0.72+0.2*w),1.6),n,A.a([new A.bx(2,B.at,E.iI.j(0.38+0.22*w),B.M,26+16*w),new A.bx(5,B.at,B.o.j(0.42),B.M,48)],x.V),D.doN,B.ad),n,m,D.f_T,n,n,n,n,m),n,1+0.025*w,n,n),n,n,l-j,n,k-j,n))
return new A.aO(B.U,n,B.a1,B.h,h,n)},
$S:85}
C.bRV.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.Nz(n[2],n[3]),l=B.fL.az(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.l.Z(w,0,1)
t=Math.sin(i)
s=A.ab(n[4].j(0.31),1)
r=A.p(999)
q=A.a([new A.bx(0,B.at,n[4].j(0.21),B.M,14)],x.V)
return A.bj(o,A.bc6(A.fp(A.mm(0.38*l*t,A.hM(B.x,A.q(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.ad(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.I,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.u(D.aTM,o,s,r,q,o,B.k),o,o,o,o,A2.ub,o,o,o),o,0.98-0.9*l,o,o)),o,u),!0,E.PR),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:158}
C.bRW.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.Nz(o[2],o[3]),m=B.fL.az(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.l.Z(w,0,1)
t=(B.l.ai(o[1],45)&1)===0?2.1:-2.1
s=A.ab(o[4].j(0.42),1)
r=A.a([new A.bx(0,B.at,o[4].j(0.28),B.M,16)],x.V)
return A.bj(p,A.bc6(A.fp(A.mm(t*m,A.hM(B.x,A.q(p,A.al(o[0],o[4],p,p,p,18),B.h,p,p,new A.u(D.aPR,p,s,p,r,p,B.ad),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p)),p,u),!0,E.PR),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:158}
C.cah.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cag(w))},
$S:43}
C.cag.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cad.prototype={
$2(d,e){var w=this.a.gQq().x
w===$&&A.f()
return A.mm(w*2*3.141592653589793,e)},
$S:74}
C.cae.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bG)
t=w.gQq().x
t===$&&A.f()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.hM(B.x,A.q(s,s,B.h,s,s,B.fp,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.K(q,B.j,s,B.d,B.e,0,s,s)},
$S:221}
C.caf.prototype={
$2(d,e){var w,v=null,u=this.b.gQq().x
u===$&&A.f()
w=this.a
return A.tD(new A.fw(-1+3.5*B.l.a2(u+w.a,1),0),new A.cM(new A.u(v,v,v,v,v,new A.b1(B.ac,B.aP,B.T,A.a([B.H,B.o.j(w.b),B.H],x.W),v,v),B.k),B.aS,v,v),v,0.5)},
$S:1374}
C.bPR.prototype={
$1(d){var w
$.aG()
w=A.b0()
w.b=B.bd
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1375};(function aliases(){var w=C.aml.prototype
w.b2D=w.p
w=C.amR.prototype
w.b39=w.p})();(function installTearOffs(){var w=a._static_2,v=a._instance_0u,u=a.installInstanceTearOff
w(C,"etO","dsA",11)
var t
v(t=C.akc.prototype,"gbLQ","a2A",0)
v(t,"gbyz","afZ",0)
v(t,"gb8o","b8p",0)
v(t,"gb8Y","b8Z",0)
v(t,"gaDc","a0m",1)
v(t,"gb6r","b6s",0)
v(C.aka.prototype,"gbL5","Ra",1)
u(C.adk.prototype,"gbeQ",0,0,null,["$1","$0"],["aw0","aw_"],10,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[C.MS,C.Lq,C.HI,C.rp,C.r2,C.Xi,C.Lm,C.C3])
v(A.bV,[C.dwS,C.dwT,C.bks,C.b4B,C.cde,C.cdh,C.bwL,C.bwM,C.doK,C.cKz,C.cKA,C.cK8,C.cKd,C.cKf,C.cKi,C.cJP,C.cKg,C.cKr,C.cKq,C.cKp,C.cJM,C.cJL,C.cK7,C.cK1,C.cK2,C.cIC,C.bRV,C.bRW,C.cah,C.bPR])
v(A.cg,[C.dpn,C.cdf,C.cdg,C.cK6,C.cK5,C.cKu,C.cJJ,C.cKe,C.cKh,C.cKj,C.cKk,C.cKl,C.cJN,C.cJO,C.cK9,C.cKa,C.cKo,C.cKm,C.cKs,C.cKt,C.cKx,C.cKw,C.cKv,C.cJK,C.cJS,C.cKc,C.cKb,C.cJQ,C.cJR,C.cJY,C.cJX,C.cJZ,C.cJW,C.cK_,C.cJV,C.cK0,C.cJU,C.cJT,C.cK3,C.cID,C.cIE,C.cIF,C.cIG,C.cIH,C.cII,C.cag])
v(A.cG,[C.dyD,C.cK4,C.cKn,C.cKy,C.cKB,C.bRX,C.cad,C.cae,C.caf])
v(A.X,[C.a7h,C.AB,C.RV,C.adj,C.afV])
v(A.a6,[C.aKx,C.akc,C.aka,C.aml,C.amR])
u(C.azy,A.A2)
u(C.adk,C.aml)
u(C.aJu,C.amR)
v(A.kr,[C.aDN,C.aGU])
w(C.aml,A.em)
w(C.amR,A.em)})()
A.bH(b.typeUniverse,JSON.parse('{"a7h":{"X":[],"m":[]},"RV":{"X":[],"m":[]},"adj":{"X":[],"m":[]},"afV":{"X":[],"m":[]},"C3":{"br":[]},"aKx":{"a6":["a7h"]},"azy":{"A2":["~"],"od":["~"],"fV":["~"],"jX":["~"],"eJ":["~"],"eJ.T":"~","fV.T":"~"},"AB":{"X":[],"m":[]},"akc":{"a6":["AB"]},"aka":{"a6":["RV"]},"adk":{"a6":["adj"]},"aJu":{"a6":["afV"]},"aDN":{"b3":[]},"aGU":{"b3":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.H
return{B:w("Lm"),l:w("Lq"),K:w("r2"),V:w("r<bx>"),W:w("r<C>"),A:w("r<r2>"),Y:w("r<MS>"),R:w("r<fH>"),E:w("r<L<c>>"),t:w("r<U<c,@>>"),T:w("r<rp>"),G:w("r<tX>"),v:w("r<f0>"),F:w("r<fY>"),s:w("r<c>"),U:w("r<jW>"),k:w("r<lN>"),p:w("r<m>"),n:w("r<S>"),a:w("r<a9<A>()>"),I:w("c1<a6<X>>"),C:w("c1<pt<~>>"),j:w("L<@>"),f:w("U<@,@>"),e:w("a8<c,c>"),w:w("d7"),_:w("rp"),g:w("Oi<P?>"),c:w("HI"),m:w("Xi"),N:w("c"),L:w("b2<v>"),O:w("F<c>"),h:w("bA<~>"),X:w("aS<~>"),q:w("f5"),y:w("A"),z:w("@"),S:w("t"),D:w("Lq?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.ayF=new C.Lm(!1,null)
D.ayG=new C.Lm(!0,null)
D.Is=new C.Lm(!0,!0)
D.b1D=new A.O(16,10,16,6)
D.dQ5=new A.o(!0,B.a0,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edE=new A.D("Conversas passadas",null,D.dQ5,null,null,null,null,null,null,null,null)
D.dax=new A.B(D.b1D,D.edE,null)
D.ayN=new A.c_(B.ac,null,null,D.dax,null)
D.aEQ=new A.az(B.f2,B.f2,B.f2,Av.Ql)
D.aFV=new A.aB(0,240,0,1/0)
D.aG5=new A.aB(240,340,0,1/0)
D.d9t=new A.v(-14,0)
D.aJ3=new A.bx(0,B.at,AH.lO,D.d9t,36)
D.d9E=new A.v(-4,0)
D.aJg=new A.bx(0,B.at,Q.Kc,D.d9E,22)
D.cGm=w([D.aJ3,D.aJg],x.V)
D.aGS=new A.u(B.R,null,null,null,D.cGm,null,B.k)
D.aGV=new A.u(F.e7,null,null,null,null,null,B.k)
D.aIb=new A.u(F.e7,null,As.UG,null,null,null,B.k)
D.aIj=new A.u(B.R,null,Ax.pO,null,null,null,B.k)
D.aOE=new C.C3("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aOF=new C.C3(y.f)
D.aOG=new C.C3(y.g)
D.aOH=new C.C3("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aOI=new C.C3("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aPR=new A.C(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aTM=new A.C(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aYo=new A.i2(0.55,0,0.85,0.36)
D.f9_=new C.aDN(null)
D.dIo=new A.ap(224,224)
D.aYC=new A.zj(D.f9_,null,D.dIo,null,null)
D.b_f=new A.hu(20,null,null,null,B.a2,null)
D.b_W=new A.b6(36e4)
D.Z7=new A.O(0,10,0,6)
D.b1y=new A.O(16,0,16,96)
D.b1J=new A.O(16,12,16,8)
D.b3W=new A.O(4,10,4,10)
D.b3Y=new A.O(4,2,0,2)
D.dRL=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,16,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5G=new A.D("Chat Jur\xeddico",null,D.dRL,null,null,null,null,null,null,null,null)
D.b5k=new A.aN(1,B.P,D.e5G,null)
D.bn0=new A.ag(985182,"MaterialIcons",!1)
D.bo8=new A.a3(H.CZ,14,B.o,null,null,null)
D.bog=new A.a3(AB.nh,26,B.a0,null,null,null)
D.a1R=new A.a3(AC.oH,null,null,null,null,null)
D.bpq=new A.a3(H.CZ,14,B.a0,null,null,null)
D.bpJ=new A.a3(B.cN,18,B.a0,null,null,null)
D.bqz=new A.a3(AG.uz,null,null,null,null,null)
D.bkm=new A.ag(57648,"MaterialIcons",!1)
D.bru=new A.a3(D.bkm,28,null,null,null,null)
D.bry=new A.a3(H.a0O,16,null,null,null,null)
D.bu6=new A.a3(B.cN,12,B.a0,null,null,null)
D.dzY=new A.dW(["STF",0,0,4.6,O.ds])
D.dAp=new A.dW(["Jurisprud\xeancia",45,0.7,5.2,B.hB])
D.dAy=new A.dW(["STJ",90,1.4,4.8,B.br])
D.dAg=new A.dW(["Leis",135,2.1,4.4,N.bE])
D.dAn=new A.dW(["S\xfamulas",180,2.8,5,V.i7])
D.dAi=new A.dW(["Constitui\xe7\xe3o",225,3.5,5.4,B.d7])
D.dAC=new A.dW(["Doutrina",270,4.2,4.7,A4.i8])
D.dAh=new A.dW(["Precedentes",315,4.9,5.1,B.cL])
D.bYf=w([D.dzY,D.dAp,D.dAy,D.dAg,D.dAn,D.dAi,D.dAC,D.dAh],A.H("r<+(c,S,S,S,C)>"))
D.dAm=new A.dW([B.dc,22,0.35,4.1,E.i6])
D.dAo=new A.dW([B.eq,67,1.05,4.7,E.iI])
D.dA2=new A.dW([B.fb,112,1.75,5,O.ds])
D.dAx=new A.dW([B.bX,157,2.45,4.4,B.bo])
D.dAl=new A.dW([B.b6,202,3.15,4.9,N.bE])
D.dA5=new A.dW([B.eb,247,3.85,4.6,V.i7])
D.dAz=new A.dW([B.nl,292,4.55,5.2,B.hB])
D.dAb=new A.dW([B.hl,337,5.25,4.8,B.cL])
D.caw=w([D.dAm,D.dAo,D.dA2,D.dAx,D.dAl,D.dA5,D.dAz,D.dAb],A.H("r<+(ag,S,S,S,C)>"))
D.ckt=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.cl1=w([0,0.34,0.6,0.82],x.n)
D.cqR=w([],A.H("r<oK>"))
D.aar=w([],x.Y)
D.OM=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.dsn=new A.V("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.ds1=new A.V("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dtQ=new A.V("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.cEh=w([D.dsn,D.ds1,D.dtQ],A.H("r<+(c,c)>"))
D.cNl=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.d1u=new A9.CF(B.cx,"Ouvindo no Chat Jur\xeddico",null)
D.daU=new A.B(AA.k4,D.d1u,null)
D.e5J=new A.D("Sem conversas ainda.",null,B.bK,null,null,null,null,null,null,null,null)
D.dbm=new A.B(Ai.Lk,D.e5J,null)
D.aVr=new A.C(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.p)
D.aSK=new A.C(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.p)
D.c2Z=w([B.B,D.aVr,D.aSK],x.W)
D.cja=w([0,0.72,1],x.n)
D.doN=new A.kT(B.x,0.5,B.T,null,0,D.c2Z,D.cja,null)
D.dw5=new A.aH(0.82,0.35,0.1)
D.dxy=new A.aH(0.55,0.25,0.2)
D.dyc=new A.aH(1,0.45,0)
D.dza=new A.d5([-2.55,1.45,0.52,2.2])
D.dzc=new A.d5([0.55,1.45,0.52,2.2])
D.dzd=new A.d5(["pdf",B.bX,"PDF","Anexar documento"])
D.blf=new A.ag(61214,"MaterialIcons",!1)
D.dzp=new A.d5(["camera",D.blf,"C\xe2mera","Tirar foto"])
D.dzD=new A.d5([-0.75,0.72,0.2,1.4])
D.dzN=new A.d5([2.35,0.72,0.2,1.4])
D.dCI=new A.hK("/chat-juridico",null)
D.dIJ=new A.ap(72,72)
D.dJE=new A.ac(20,20,Ad.Jm,null)
D.eaG=new A.D("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dKr=new A.eh(D.eaG,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.e8M=new A.D("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dL7=new A.eh(D.e8M,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dLZ=new G.Pb(B.z,B.z,B.z,B.z,B.bh,B.z,B.cA)
D.dT5=new A.o(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYW=new A.o(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2G=new A.o(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee4=new A.D("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.efW=new A.D("Personalizar...",null,AI.Af,null,null,null,null,null,null,null,null)
D.dRl=new A.o(!0,B.a0,null,null,null,null,12,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehx=new A.D("Fontes",null,D.dRl,null,null,null,null,null,null,null,null)
D.dZG=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,23,B.F,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiJ=new A.D("Como posso ajudar hoje?",null,D.dZG,B.K,null,null,null,null,null,null,null)
D.f_w=new A.F("chat-juridico-voltar",x.O)
D.f_T=new A.F("chat-juridico-horizonte-eventos",x.O)
D.f39=new A.F("chat-juridico-buraco-negro",x.O)
D.ax6=new A.F("chat-juridico-microfone",x.O)
D.f3q=new A.F("chat-juridico-campo",x.O)
D.f47=new A.F("chat-anexo-disparar",x.O)
D.f4u=new A.F("chat-menu-conversas",x.O)
D.f5p=new A.F("chat-juridico-tela-dedicada",x.O)
D.f5O=new A.F("chat-nova-conversa",x.O)
D.f6F=new A.F("chat-juridico-enviar",x.O)
D.f9I=new C.adj(null)
D.fcv=new C.afV(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eIc","e1r",()=>A.W("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["dUCGeo6swX+82zQJtpZT6pfVav0="]=a.current})($__dart_deferred_initializers__);