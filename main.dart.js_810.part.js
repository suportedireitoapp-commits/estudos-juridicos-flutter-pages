((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,O,P,Q,R,S,T,G,U,B={
cr(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
mM(d){var w
if(x.j.b(d)){w=J.fv(d,x.f)
w=A.f3(w,new B.dzg(),w.$ti.i("K.E"),x.P)
w=A.G(w,A.N(w).i("K.E"))}else w=O.bk
return w},
dV9(d,e){var w,v=d.toLowerCase(),u=new B.dLA(v)
switch(e){case"conceituais":w=u.$1(A.a(["conceitu","faculdade","teoria","fundamento"],x.s))
break
case"concursos":w=u.$1(A.a(["concurso"],x.s))
break
case"policiais":w=u.$1(A.a(["policia","pol\xedcia","policial","carreira policial"],x.s))
break
case"oab":w=u.$1(A.a(["oab","exame de ordem","ordem dos advogados"],x.s))
break
default:w=C.b.k(v,e.toLowerCase())
break}return w},
e1t(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){return new B.hm(o,l,d,n,k,f,v,q,e,g,r,t,w,p,m,j,h,u,i,s)},
esk(d){return B.dQ3(d)},
dQ3(d3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="resposta_correta",a5=null,a6="gabarito",a7="enunciado",a8="disciplina",a9="assunto",b0="tema_central",b1="tema",b2="nivel",b3="banca",b4="texto_associado",b5="imagem_url",b6="gabarito_comentado",b7="correct_comment",b8="comentario_ia",b9="comentario",c0="explicacao",c1="incorrect_comment",c2="comentario_incorretas",c3="base_legal",c4="baseLegal",c5="segmento",c6="cargo",c7=J.P(d3),c8=x.f,c9=c8.b(c7.h(d3,"payload"))?A.bT(c8.a(c7.h(d3,"payload")),x.N,x.z):C.bK,d0=c8.b(c7.h(d3,a4))?A.bT(c8.a(c7.h(d3,a4)),x.N,x.z):C.bK,d1=x.N,d2=A.H(d1,d1)
for(w=0;w<5;++w){v=S.OT[w]
d1=c7.h(d3,"alt_"+v)
if(d1==null)d1=c7.h(d3,"alternativa_"+v)
u=d1==null?a5:C.b.q(J.a3(d1))
if(u==null)u=""
if(u.length!==0)d2.m(0,v,u)}d1=c9.h(0,"opcoes")
if(d1==null)d1=c7.h(d3,"opcoes")
t=d1==null?c7.h(d3,"alternativas"):d1
if(t==null)t=c7.h(d3,"options")
if(x.j.b(t)){d1=J.P(t)
s=0
for(;;){if(!(s<d1.gD(t)&&s<5))break
r=d1.h(t,s)
if(c8.b(r)){q=J.P(r)
p=q.h(r,"id")
if(p==null)p=q.h(r,"letra")
p=p==null?a5:C.b.q(J.a3(p))
if(p==null)p=""
o=p.toLowerCase()
v=o.length===0?"abcde"[s]:o[0]
p=q.h(r,"texto")
if(p==null)p=q.h(r,"label")
q=p==null?q.h(r,"alternativa"):p
u=q==null?a5:C.b.q(J.a3(q))
if(u==null)u=""
if(u.length!==0)d2.m(0,v,u)}else{q=r==null
p=q?a5:C.b.q(J.a3(r))
if((p==null?"":p).length!==0){p="abcde"[s]
q=q?a5:C.b.q(J.a3(r))
d2.m(0,p,q==null?"":q)}}++s}}else if(c8.b(t))J.k9(t,new B.bwh(d2))
c8=c7.h(d3,"gabarito_oficial")
if(c8==null)c8=c7.h(d3,a6)
if(c8==null)c8=d0.h(0,"id_correto")
if(c8==null)c8=d0.h(0,a6)
c8=B.cr(c8==null?c9.h(0,a6):c8)
n=A.V("[a-e]",!0,!1,!1,!1).bp(c8.toLowerCase())
m=n==null?a5:n.b[0]
if(m==null)m=""
c8=B.cr(c7.h(d3,"id"))
d1=c7.h(d3,a7)
if(d1==null)d1=c7.h(d3,"text")
if(d1==null)d1=c9.h(0,a7)
d1=B.cr(d1==null?c9.h(0,"pergunta"):d1)
q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
if(B.cr(q==null?c9.h(0,"area"):q).length===0)q=a5
else{q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
q=B.cr(q==null?c9.h(0,"area"):q)}p=c7.h(d3,a9)
if(B.cr(p==null?c9.h(0,a9):p).length===0)p=a5
else{p=c7.h(d3,a9)
p=B.cr(p==null?c9.h(0,a9):p)}l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
if(B.cr(l==null?c9.h(0,b1):l).length===0)l=a5
else{l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
l=B.cr(l==null?c9.h(0,b1):l)}k=c7.h(d3,b2)
if(B.cr(k==null?c9.h(0,b2):k).length===0)k=a5
else{k=c7.h(d3,b2)
k=B.cr(k==null?c9.h(0,b2):k)}j=c7.h(d3,"ano")
if(j==null)j=c7.h(d3,"year")
if(j==null)j=c9.h(0,"ano")
j=typeof j=="number"?C.l.a8(j):A.b9(B.cr(j),a5)
i=c7.h(d3,b3)
if(B.cr(i==null?c9.h(0,b3):i).length===0)i=a5
else{i=c7.h(d3,b3)
i=B.cr(i==null?c9.h(0,b3):i)}h=B.cr(c7.h(d3,"orgao")).length===0?a5:B.cr(c7.h(d3,"orgao"))
g=B.cr(c7.h(d3,"prova")).length===0?a5:B.cr(c7.h(d3,"prova"))
f=c7.h(d3,b4)
if(B.cr(f==null?c9.h(0,b4):f).length===0)f=a5
else{f=c7.h(d3,b4)
f=B.cr(f==null?c9.h(0,b4):f)}e=c7.h(d3,b5)
if(B.cr(e==null?c9.h(0,b5):e).length===0)e=a5
else{e=c7.h(d3,b5)
e=B.cr(e==null?c9.h(0,b5):e)}d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
if(B.cr(d==null?c9.h(0,c0):d).length===0)d=a5
else{d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
d=B.cr(d==null?c9.h(0,c0):d)}a0=c7.h(d3,c1)
if(B.cr(a0==null?c7.h(d3,c2):a0).length===0)a0=a5
else{a0=c7.h(d3,c1)
a0=B.cr(a0==null?c7.h(d3,c2):a0)}a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
if(B.cr(a1==null?c9.h(0,c4):a1).length===0)a1=a5
else{a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
a1=B.cr(a1==null?c9.h(0,c4):a1)}a2=c7.h(d3,c5)
if(B.cr(a2==null?c9.h(0,c5):a2).length===0)a2=a5
else{a2=c7.h(d3,c5)
a2=B.cr(a2==null?c9.h(0,c5):a2)}a3=c7.h(d3,c6)
if(B.cr(a3==null?c9.h(0,c6):a3).length===0)c7=a5
else{c7=c7.h(d3,c6)
c7=B.cr(c7==null?c9.h(0,c6):c7)}return B.e1t(d2,j,p,i,a1,c7,a0,q,d1,d,m,c8,e,k,h,c9.gae(c9)?"questoes":"aprender_blocos",g,a2,l,f)},
eoh(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new B.om(i,m,o,d,r,q,h,f,g,n,e,k,j,l,s)},
eoi(d){return B.e_0(d)},
e_0(d){var w,v,u,t,s,r,q,p,o,n,m,l="pergunta",k="resposta",j=J.P(d),i=x.f,h=i.b(j.h(d,"payload"))?A.bT(i.a(j.h(d,"payload")),x.N,x.z):C.bK
i=new B.bem(d,h)
w=B.cr(j.h(d,"id"))
v=j.h(d,l)
if(v==null)v=h.h(0,l)
v=B.cr(v==null?h.h(0,"frente"):v)
j=j.h(d,k)
if(j==null)j=h.h(0,k)
j=B.cr(j==null?h.h(0,"verso"):j)
u=i.$2("area","disciplina")
t=i.$2("tema","assunto")
s=i.$1("subtema")
r=i.$1("exemplo")
q=i.$1("base_legal")
p=i.$1("dica")
o=i.$2("reforco_conteudo","reforco")
n=i.$2("artigo_numero","artigo")
m=i.$1("lei_slug")
return B.eoh(u,n,q,p,r,w,i.$2("lei_nome","lei"),m,i.$2("parte_artigo","dispositivo"),v,o,j,i.$1("status"),s,t,i.$1("tipo"))},
a35(d){var w,v=A.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a7(d.toLowerCase(),v,"a")
w=A.V("[\xe9\xea]",!0,!1,!1,!1)
v=A.a7(v,w,"e")
v=A.a7(v,"\xed","i")
w=A.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a7(v,w,"o")
v=A.a7(v,"\xfa","u")
v=A.a7(v,"\xe7","c")
v=A.a7(v,"\xba","")
return A.a7(v,"\xb0","")},
e92(d,e){var w,v,u,t,s="[^a-z0-9]"
if(d==null)return!1
w=B.a35(d)
v=A.V(s,!0,!1,!1,!1)
u=A.a7(w,v,"")
w=B.a35(e)
v=A.V(s,!0,!1,!1,!1)
t=A.a7(w,v,"")
if(u===t)return!0
return D.akV.h(0,u)===t||D.akV.h(0,t)===u},
dTk(d,e,f){var w,v,u=B.a35(d)
if(f!=null&&C.b.q(f).length!==0)if(C.b.k(u,B.a35(f)))return!0
w=e.toLowerCase()
v=D.cVy.h(0,w)
if(v==null)v=C.r
if(C.c.aP(v,C.b.gdH(u)))return!0
v=A.V("(^|[^a-z0-9])"+A.GH(w)+"([^a-z0-9]|$)",!0,!1,!1,!1)
return v.b.test(u)},
e9h(d,e){var w=B.a35(d),v=A.V("(?:art\\.?|artigo)\\s*"+e+"(?![0-9])",!0,!1,!1,!1)
return v.b.test(w)},
eOJ(d,e,f,g,h){var w,v,u,t,s=null
if(B.e92(s,g)){w=A.V("^\\d+",!0,!1,!1,!1).bp(B.cr(s))
w=w==null?s:w.b[0]
w=A.b9(w==null?"":w,s)===e}else w=!1
if(w)return!0
v=new A.aa(A.a([d.ch,null,d.f,d.r],x.m),B.aqP(),x.C).a3(0," ")
if(!B.e9h(v,e))return!1
if(B.dTk(v,g,f))return!0
if(h==null||C.b.q(h).length===0)return!1
u=B.a35(B.cr(d.e))
t=B.a35(h)
return C.b.k(u,t)||C.b.k(t,u)},
eKW(d,e,f,g){var w,v=A.V("^\\d+",!0,!1,!1,!1).bp(B.cr(d.z))
v=v==null?null:v.b[0]
if(A.b9(v==null?"":v,null)===e)v=B.e92(d.Q,g)||B.dTk(B.cr(d.as),g,f)
else v=!1
if(v)return!0
w=new A.aa(A.a([d.w,d.as,d.e,d.f],x.m),B.aqP(),x.C).a3(0," ")
return B.e9h(w,e)&&B.dTk(w,g,f)},
dxJ(d,e){var w=null,v=x.D,u=A.a([A.d(d,w,w,w,w,w,C.iO,C.I,w,w)],v)
C.c.v(u,A.a([C.aa,A.ct(I.Uv,w,e,w)],v))
return A.aS(A.x(u,C.j,w,C.d,C.H,0,C.i),w,w,w)},
dUM(d){var w,v,u,t,s,r=A.a([],x.s),q=A.au(x.N)
for(w=C.b.dB(B.cr(d),A.V("[;\\n|]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=C.b.q(w[u])
s=A.V("\\s*\\([^)]*\\)\\s*$",!0,!1,!1,!1)
t=C.b.q(A.a7(t,s,""))
s=A.V("\\s*\\[[^\\]]*\\]\\s*$",!0,!1,!1,!1)
t=C.b.q(A.a7(t,s,""))
s=A.V("[\\s,.\\-]+$",!0,!1,!1,!1)
t=C.b.q(A.a7(t,s,""))
if(t.length===0)continue
if(!q.E(0,t.toLowerCase()))continue
r.push(t)}return r},
e4Q(d,e,f,g,h,i,j){return new B.afk(i,j,d,g,h,f,e,null)},
dUe(d){var w,v,u,t,s,r,q,p=A.V("(^|[\\s;:])([1-9]\\d?)[.)]\\s+(?=[A-Z\xc1\xc0\xc2\xc3\xc9\xca\xcd\xd3\xd4\xd5\xda\xc7])",!0,!1,!1,!1).iu(0,d),o=A.G(p,A.N(p).i("K.E"))
if(o.length<2)return d
w=A.a([],x.B)
for(p=o.length,v=1,u=0;u<o.length;o.length===p||(0,A.I)(o),++u){t=o[u]
s=t.b[2]
s.toString
if(A.eW(s,null,null)===v){w.push(t);++v}}if(w.length<2||C.c.gN(w).b[2]!=="1")return d
for(p=w.length,r=0,u=0,s="";u<w.length;w.length===p||(0,A.I)(w),++u,r=q){t=w[u]
q=t.gdC(0)+t.dA(1).length
s+=C.b.Fn(C.b.Z(d,r,q))
if(s.length!==0)s+="\n\n"}p=s+C.b.aC(d,r)
return p.charCodeAt(0)==0?p:p},
dzg:function dzg(){},
dLA:function dLA(d){this.a=d},
hm:function hm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.db=u
_.dx=v
_.dy=w},
bwh:function bwh(d){this.a=d},
om:function om(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.Q=o
_.as=p
_.at=q
_.ay=r},
bem:function bem(d,e){this.a=d
this.b=e},
JM:function JM(){},
bJ4:function bJ4(){},
bJ5:function bJ5(){},
bJ6:function bJ6(){},
bJ7:function bJ7(){},
bJ_:function bJ_(d){this.a=d},
bIZ:function bIZ(d){this.a=d},
bIH:function bIH(){},
bII:function bII(d){this.a=d},
bIG:function bIG(d,e,f){this.a=d
this.b=e
this.c=f},
bIE:function bIE(d){this.a=d},
bIF:function bIF(d){this.a=d},
bIA:function bIA(){},
bIB:function bIB(d,e,f){this.a=d
this.b=e
this.c=f},
bIX:function bIX(){},
bIY:function bIY(d){this.a=d},
bIS:function bIS(d,e,f){this.a=d
this.b=e
this.c=f},
bIT:function bIT(d,e,f){this.a=d
this.b=e
this.c=f},
bIU:function bIU(d,e,f){this.a=d
this.b=e
this.c=f},
bIV:function bIV(){},
bIW:function bIW(d){this.a=d},
bIM:function bIM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIN:function bIN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIO:function bIO(d,e,f){this.a=d
this.b=e
this.c=f},
bIP:function bIP(d,e,f){this.a=d
this.b=e
this.c=f},
bIQ:function bIQ(){},
bIR:function bIR(d){this.a=d},
bJj:function bJj(){},
bJi:function bJi(d,e,f){this.a=d
this.b=e
this.c=f},
bJk:function bJk(){},
bJl:function bJl(){},
bIC:function bIC(d){this.a=d},
bID:function bID(d){this.a=d},
bJ0:function bJ0(){},
bJ1:function bJ1(){},
bJ2:function bJ2(){},
bJ3:function bJ3(){},
bJn:function bJn(){},
bJo:function bJo(){},
bJp:function bJp(){},
bJq:function bJq(){},
bJ8:function bJ8(){},
bJd:function bJd(d){this.a=d},
bJe:function bJe(d){this.a=d},
bJf:function bJf(d){this.a=d},
bJg:function bJg(d){this.a=d},
bJ9:function bJ9(d){this.a=d},
bJh:function bJh(){},
bJa:function bJa(d){this.a=d},
bJb:function bJb(){},
bJc:function bJc(d){this.a=d},
bIJ:function bIJ(d){this.a=d},
bIK:function bIK(d){this.a=d},
bIL:function bIL(d){this.a=d},
bJm:function bJm(d,e){this.a=d
this.b=e},
afk:function afk(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aHf:function aHf(){this.d=!1
this.c=this.a=null},
bXu:function bXu(d){this.a=d},
bXw:function bXw(d){this.a=d},
bXv:function bXv(d){this.a=d},
bXt:function bXt(d){this.a=d},
ebx(d,e,f){var w,v,u,t,s,r=J.w(e,"_dedupe"),q=r==null?null:J.a3(r)
if(q==null)q=""
r=A.a([],x.t)
for(w=d.length,v=q.length!==0,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
if(v){s=J.w(t,"_dedupe")
s=(s==null?null:J.a3(s))!==q}else s=!0
if(s)r.push(t)}r.push(e)
w=r.length
if(w>f)C.c.wT(r,0,w-f)
return r},
dSr(d){var w,v,u,t,s,r,q,p,o=A.a([],x.t)
for(u=d.length,t=x.f,s=x.N,r=x.z,q=0;q<d.length;d.length===u||(0,A.I)(d),++q){w=d[q]
try{v=C.U.bA(0,w,null)
if(t.b(v))J.bi(o,A.bT(v,s,r))}catch(p){}}return o},
aqz(d,e){var w=0,v=A.l(x.H),u,t,s,r,q,p,o,n
var $async$aqz=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bl(),$async$aqz)
case 2:r=g
q=V.a3L()
w=3
return A.b(E.q8(r,d,q),$async$aqz)
case 3:p=g
o=r.f5(p)
n=B.dSr(o==null?C.r:o)
o=A.ca(e,x.N,x.z)
if(q!=null)o.m(0,"user_id",q)
u=B.ebx(n,o,500)
o=A.a([],x.s)
for(t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)o.push(C.U.bi(u[s],null))
w=4
return A.b(r.aQ("StringList",p,o),$async$aqz)
case 4:return A.j(null,v)}})
return A.k($async$aqz,v)},
Mn(d,e,f){return B.eKm(d,e,f)},
eKm(a3,a4,a5){var w=0,v=A.l(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Mn=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$Mn)
case 3:e=a7
w=4
return A.b(E.q8(e,a3,a5),$async$Mn)
case 4:d=a7
a0=e.f5(d)
a1=B.dSr(a0==null?C.r:a0)
if(a1.length===0){u=D.dyl
w=1
break}r=A.a([],x.t)
q=0
p=!1
a0=a1.length,l=x.N,k=x.z,j=0
case 5:if(!(j<a1.length)){w=7
break}o=a1[j]
i=J.w(o,"user_id")
h=i==null?null:J.a3(i)
if(!p)i=h!=null&&h!==a5
else i=!0
if(i){J.bi(r,o)
w=6
break}t=9
i=A.un(null,null,l,k)
i.v(0,o)
n=i
g=n
J.l2(g,"_dedupe")
m=g
w=12
return A.b(a4.$1(m),$async$Mn)
case 12:++q
t=2
w=11
break
case 9:t=8
a2=s.pop()
p=!0
J.bi(r,o)
w=11
break
case 8:w=2
break
case 11:case 6:a1.length===a0||(0,A.I)(a1),++j
w=5
break
case 7:w=J.aq(r)===0?13:15
break
case 13:w=16
return A.b(e.H(0,d),$async$Mn)
case 16:w=14
break
case 15:n=A.a([],x.s)
for(a0=r,l=a0.length,j=0;j<a0.length;a0.length===l||(0,A.I)(a0),++j)n.push(C.U.bi(a0[j],null))
w=17
return A.b(e.aQ("StringList",d,n),$async$Mn)
case 17:case 14:u=new A.ajR(q,J.aq(r))
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mn,v)},
dUD(d,e,f){var w=A.cm(d,x.N)
w.v(0,e)
return w.d3(f)}},D,E,V,F,H,W
J=c[1]
A=c[0]
C=c[2]
I=c[746]
K=c[384]
L=c[408]
M=c[233]
N=c[223]
O=c[252]
P=c[829]
Q=c[533]
R=c[769]
S=c[576]
T=c[507]
G=c[215]
U=c[714]
B=a.updateHolder(c[194],B)
D=c[985]
E=c[232]
V=c[234]
F=c[212]
H=c[227]
W=c[935]
B.hm.prototype={
gmS(){var w=this
return w.a.length!==0&&w.b.length!==0&&w.c.a>=2&&w.d.length!==0}}
B.om.prototype={
gWA(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
B.JM.prototype={
gnh(){var w,v
try{w=$.b1().b
w===$&&A.f()
return w}catch(v){return null}},
td(d,e){return this.bL0(d,e)},
bL_(d){return this.td(d,null)},
bL0(d,e){var w=0,v=A.l(x.Q),u,t=this,s
var $async$td=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=t.gnh()
if(s==null)throw A.y(A.aR(y.h))
u=s.h4(d,e,x.z).aL(0,C.dW)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$td,v)},
JP(){var w=0,v=A.l(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$JP=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.td("questoes_areas",A.a5(["_nivel",null,"_cargo_id",null],x.N,x.z)),$async$JP)
case 7:q=f.mM(e)
k=q
k=new A.aa(k,new B.bJ4(),A.a_(k).i("aa<1,c>")).bE(0,new B.bJ5())
k=A.cm(k,k.$ti.i("K.E"))
j=A.G(k,A.N(k).c)
C.c.ew(j)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a2(h)
n=A.am(h)
w=6
break
case 3:w=2
break
case 6:m=r.gnh()
if(m==null){u=C.r
w=1
break}t=9
f=B
w=12
return A.b(m.a0("questoes").aD(0,"disciplina").bD(1000),$async$JP)
case 12:l=f.mM(e)
k=l
k=new A.aa(k,new B.bJ6(),A.a_(k).i("aa<1,c>")).bE(0,new B.bJ7())
k=A.cm(k,k.$ti.i("K.E"))
k=A.G(k,A.N(k).c)
C.c.ew(k)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.r
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$JP,v)},
bMF(d){var w=J.bO(d,new B.bJ_(A.au(x.N)))
w=A.G(w,w.$ti.i("K.E"))
return w},
bMb(d,e){var w
if(e.length===0)return!0
w=new A.aa(A.a([d.db,d.dx,d.w,d.z,d.Q],x.m),B.aqP(),x.C).a3(0," ").toLowerCase()
if(C.b.q(w).length===0)return!0
return C.c.aP(e,new B.bIZ(w))},
aBh(d,e,f){var w=this.bMF(d),v=A.a_(w).i("R<1>"),u=A.G(new A.R(w,new B.bIG(this,new B.bIH(),e),v),v.i("K.E"))
if(e.Q)C.c.nO(u,C.eP)
return f?A.c3(u,0,A.cw(e.y,"count",x.S),A.a_(u).c).bm(0):u},
bpx(d,e){return this.aBh(d,e,!0)},
xG(d,e){return this.bcJ(d,e)},
bcJ(a3,a4){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xG=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=a4.x
a0=A.h_(d,A.a_(d).c)
d=a4.a
if(d==="revisar")a0.E(0,"errei")
if(d==="novas"||a4.as)a0.E(0,"nao_resolvidas")
if(d==="favoritas")a0.E(0,"favoritas")
if(a0.a===0){u=r.bpx(a3,a4)
w=1
break}a2=J
w=3
return A.b(E.mP("questoes_favoritas_v1",null,null),$async$xG)
case 3:l=a2.tM(a6)
q=A.H(x.N,x.y)
p=r.gnh()
d=p
if(d==null)k=null
else{d=d.gaN().e.a
d=d==null?null:d.r
k=d==null?null:d.a}o=k
w=a0.aP(0,new B.bIA())&&p!=null&&o!=null?4:5
break
case 4:t=7
a2=B
w=10
return A.b(p.a0("questoes_respostas").aD(0,"questao_id,acertou").aa("user_id",o).bD(1e4),$async$xG)
case 10:n=a2.mM(a6)
for(d=n,j=d.length,i=0;i<d.length;d.length===j||(0,A.I)(d),++i){m=d[i]
h=J.w(m,"questao_id")
h=h==null?null:C.b.q(J.a3(h))
if(h==null)h=""
if(!J.A(J.w(m,"acertou"),!0)){g=J.w(m,"acertou")
g=g==null?null:C.b.q(J.a3(g))
if(g==null)g=""
g=g.toLowerCase()==="true"}else g=!0
J.bm(q,h,g)}t=2
w=9
break
case 7:t=6
a1=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:d=r.aBh(a3,a4,!1)
j=A.a_(d).i("R<1>")
e=A.G(new A.R(d,new B.bIB(a0,l,q),j),j.i("K.E"))
u=A.c3(e,0,A.cw(a4.y,"count",x.S),A.a_(e).c).bm(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$xG,v)},
CA(){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$CA=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=B
w=3
return A.b(F.GC("questao"),$async$CA)
case 3:a5=a9
a6=J
w=4
return A.b(E.mP("questoes_favoritas_v1",null,null),$async$CA)
case 4:a6=a6.tM(a9)
a7=J
w=5
return A.b(E.mP("questoes_favoritas_excluidas_v1",null,null),$async$CA)
case 5:a0=a4.dUD(a5,a6,a7.tM(a9))
a1=A.G(a0,A.N(a0).c)
a2=r.gnh()
if(a1.length===0||a2==null){u=D.rc
w=1
break}q=A.H(x.N,x.X)
a0=A.a_(a1),j=a0.c,a0=a0.i("lh<1>"),i=0
case 6:if(!(i<a1.length)){w=8
break}h=new A.lh(a1,i,null,a0)
h.uQ(a1,i,null,j)
p=h.jz(0,100).bm(0)
g=0
case 9:if(!(g<2)){w=11
break}o=D.aes[g]
t=13
h=a2.a0(o).je(0)
f=h.eE(h.eF("id","in.("+h.n9(p)+")"))
a4=B
w=16
return A.b(new A.ku(f.a,f.b,A.fW("supabase.postgrest"),h.$ti),$async$CA)
case 16:n=a4.mM(a9)
for(h=n,h=new A.aa(h,B.a3B(),A.a_(h).i("aa<1,hm>")).bE(0,new B.bIX()),f=J.aj(h.a),h=new A.j9(f,h.b);h.t();){m=f.gC(f)
J.rq(q,m.a,new B.bIY(m))}t=2
w=15
break
case 13:t=12
a3=s.pop()
l=A.a2(a3)
k=A.am(a3)
w=15
break
case 12:w=2
break
case 15:case 10:++g
w=9
break
case 11:case 7:i+=100
w=6
break
case 8:a0=A.a([],x.O)
for(j=a1.length,g=0;g<a1.length;a1.length===j||(0,A.I)(a1),++g){d=a1[g]
if(J.w(q,d)!=null){h=J.w(q,d)
h.toString
a0.push(h)}}u=a0
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CA,v)},
bS7(d){var w,v=d.toLowerCase()
switch(v){case"cf88":w=D.cqR
break
case"cf":w=D.cqS
break
default:w=A.a([v],x.s)
break}return w},
a2F(d){return this.bHV(d)},
bHV(b0){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$a2F=A.h(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=r.gnh()
if(a8==null)throw A.y(A.aR(y.h))
q=null
p=!1
j=x.X
o=A.H(x.N,j)
i=b0.ay,h=i!=null,g=b0.ch,f=g!=null,e=x.l,d=0
case 3:if(!(d<2)){w=5
break}a0=D.c2h[d]
a1=A.a([new B.bIS(a8,a0,b0)],e)
if(f&&g.length!==0)a1.push(new B.bIT(a8,a0,b0))
if(h&&i.length!==0)a1.push(new B.bIU(a8,a0,b0))
a2=a1.length,a3=0
case 6:if(!(a3<a1.length)){w=8
break}n=a1[a3]
t=10
w=13
return A.b(n.$0(),$async$a2F)
case 13:m=b2
p=!0
for(a4=J.bC(m,B.a3B(),j).bE(0,new B.bIV()).gS(0),a5=new A.j9(a4,new B.bIW(b0));a5.t();){l=a4.gC(0)
J.bm(o,l.a,l)}t=2
w=12
break
case 10:t=9
a9=s.pop()
k=A.a2(a9)
q=k
w=12
break
case 9:w=2
break
case 12:case 7:a1.length===a2||(0,A.I)(a1),++a3
w=6
break
case 8:if(p){w=5
break}case 4:++d
w=3
break
case 5:if(!p&&q!=null)throw A.y(q)
j=o
i=A.N(j).i("bn<2>")
a7=A.G(new A.bn(j,i),i.i("K.E"))
if(b0.Q)C.c.nO(a7,C.eP)
u=b0.z?a7:A.c3(a7,0,A.cw(b0.y,"count",x.S),A.a_(a7).c).bm(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a2F,v)},
a0c(d){return this.bq_(d)},
bq_(a8){var w=0,v=A.l(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$a0c=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gnh()
if(a6==null)throw A.y(A.aR(y.h))
q=null
p=!1
j=x.G
o=A.H(x.N,j)
i=a8.y,h=x.l,g=0
case 3:if(!(g<3)){w=5
break}f=D.cHT[g]
e=A.a([],h)
i.toString
d=r.bS7(i)
a0=d.length
a1=0
for(;a1<d.length;d.length===a0||(0,A.I)(d),++a1){a2=d[a1]
C.c.v(e,A.a([new B.bIM(a6,f,a2,a8),new B.bIN(a6,f,a2,a8),new B.bIO(a6,f,a2)],h))}e.push(new B.bIP(a6,f,a8))
d=e.length,a1=0
case 6:if(!(a1<e.length)){w=8
break}n=e[a1]
t=10
w=13
return A.b(n.$0(),$async$a0c)
case 13:m=b0
p=!0
for(a0=J.bC(m,B.dKH(),j).bE(0,new B.bIQ()).gS(0),a3=new A.j9(a0,new B.bIR(a8));a3.t();){l=a0.gC(0)
J.bm(o,l.a,l)}t=2
w=12
break
case 10:t=9
a7=s.pop()
k=A.a2(a7)
q=k
w=12
break
case 9:w=2
break
case 12:case 7:e.length===d||(0,A.I)(e),++a1
w=6
break
case 8:if(p){w=5
break}case 4:++g
w=3
break
case 5:if(!p&&q!=null)throw A.y(q)
j=o
i=A.N(j).i("bn<2>")
a5=A.G(new A.bn(j,i),i.i("K.E"))
if(a8.w)C.c.nO(a5,C.eP)
u=A.c3(a5,0,A.cw(a8.r,"count",x.S),A.a_(a5).c).bm(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a0c,v)},
mH(d){return this.c8x(d)},
c8x(b2){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$mH=A.h(function(b3,b4){if(b3===1){s.push(b4)
w=t}for(;;)switch(w){case 0:if(b2.galC()){u=r.a2F(b2)
w=1
break}q=null
p=!1
d=b2.a
w=d==="favoritas"||C.c.k(b2.x,"favoritas")?3:4
break
case 3:w=5
return A.b(r.CA(),$async$mH)
case 5:a0=b4
w=6
return A.b(r.xG(a0,b2),$async$mH)
case 6:a1=b4
if(J.ch(a1)){u=a1
w=1
break}if(J.ch(a0)){u=D.rc
w=1
break}case 4:t=8
w=d==="revisar"?11:13
break
case 11:w=14
return A.b(r.td("questoes_para_revisar",A.a5(["_limit",b2.y],x.N,x.z)),$async$mH)
case 14:a2=b4
w=12
break
case 13:w=b2.gbUK()?15:17
break
case 15:d=b2.w
if(d.length===0)d=null
a3=b2.c
if(a3.length===0)a3=null
a4=b2.d
if(a4.length===0)a4=null
a5=b2.e
if(J.bG(a5))a5=null
a6=b2.f
if(a6.length===0)a6=null
a7=b2.r
w=18
return A.b(r.td("questoes_filtrar",A.a5(["_segmentos",d,"_disciplinas",a3,"_materias",a4,"_assuntos",a5,"_anos",a6,"_bancas",a7.length===0?null:a7],x.N,x.z)),$async$mH)
case 18:d=b4
a2=d
w=16
break
case 17:d=b2.as||d==="novas"
w=19
return A.b(r.td("questoes_sortear",A.a5(["_nivel",null,"_area",b2.b,"_cargo_id",null,"_limit",b2.y,"_excluir_respondidas",d],x.N,x.z)),$async$mH)
case 19:d=b4
a2=d
case 16:case 12:o=a2
d=B.mM(o)
d=new A.aa(d,B.a3B(),A.a_(d).i("aa<1,hm>")).bE(0,new B.bJj())
d=A.G(d,d.$ti.i("K.E"))
w=20
return A.b(r.xG(d,b2),$async$mH)
case 20:n=b4
if(J.ch(n)){u=n
w=1
break}t=2
w=10
break
case 8:t=7
a9=s.pop()
m=A.a2(a9)
q=m
w=10
break
case 7:w=2
break
case 10:l=r.gnh()
w=l!=null?21:22
break
case 21:t=24
d=b2.y
k=b2.x.length===0?Math.max(d*4,100):Math.max(d*20,1000)
j=new B.bJi(l,b2,k)
w=27
return A.b(j.$0(),$async$mH)
case 27:i=b4
p=!0
d=J.bC(i,B.a3B(),x.X).bE(0,new B.bJk())
d=A.G(d,d.$ti.i("K.E"))
w=28
return A.b(r.xG(d,b2),$async$mH)
case 28:h=b4
if(J.ch(h)){u=h
w=1
break}t=2
w=26
break
case 24:t=23
b0=s.pop()
g=A.a2(b0)
q=g
w=26
break
case 23:w=2
break
case 26:t=30
d=A.a5(["tipo","pergunta"],x.N,x.K)
a3=b2.y
w=33
return A.b(G.Mh("aprender_blocos",!1,d,b2.x.length===0?Math.max(a3*4,100):Math.max(a3*20,1000),null,"id,payload,resposta_correta"),$async$mH)
case 33:f=b4
d=J.bC(f,B.a3B(),x.X).bE(0,new B.bJl())
d=A.G(d,d.$ti.i("K.E"))
w=34
return A.b(r.xG(d,b2),$async$mH)
case 34:e=b4
if(J.ch(e)){u=e
w=1
break}t=2
w=32
break
case 30:t=29
b1=s.pop()
w=32
break
case 29:w=2
break
case 32:case 22:if(p){u=D.rc
w=1
break}if(q!=null)throw A.y(q)
u=D.rc
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$mH,v)},
CC(d,e,f){return this.bps(d,e,f)},
bps(d,e,f){var w=0,v=A.l(x.H),u
var $async$CC=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:u=A.ca(e,x.N,x.z)
u.m(0,"_dedupe",f)
w=2
return A.b(B.aqz(d,u),$async$CC)
case 2:return A.j(null,v)}})
return A.k($async$CC,v)},
Hn(d,e){return this.bne(d,e)},
bne(d,e){var w=0,v=A.l(x.H)
var $async$Hn=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(B.Mn("questoes_respostas_fila_v1",new B.bIC(d),e),$async$Hn)
case 2:w=3
return A.b(B.Mn("flashcards_progresso_fila_v1",new B.bID(d),e),$async$Hn)
case 3:return A.j(null,v)}})
return A.k($async$Hn,v)},
wQ(d,e,f,g){return this.c94(d,e,f,g)},
c94(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$wQ=A.h(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=r.gnh()
j=k
if(j==null)o=null
else{j=j.gaN().e.a
o=j==null?null:j.r}q=o
j=A.H(x.N,x.K)
n=d.a
j.m(0,"questao_id",n)
j.m(0,"alternativa",e)
j.m(0,"acertou",f)
j.m(0,"tempo_ms",C.m.U(g,0,36e5))
j.m(0,"contexto","pratica")
if(q!=null)j.m(0,"user_id",q.a)
p=j
w=k==null||q==null||d.dy!=="questoes"?3:4
break
case 3:w=5
return A.b(r.CC("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$wQ)
case 5:w=1
break
case 4:t=7
w=10
return A.b(r.Hn(k,q.a),$async$wQ)
case 10:w=11
return A.b(k.a0("questoes_respostas").eC(0,p),$async$wQ)
case 11:j=f?1:0
m=d.e
w=12
return A.b(F.U6(n,j,"questoes",m==null?"":m,1),$async$wQ)
case 12:w=13
return A.b(H.zv("questoes",n,C.m.ah(g,1000)),$async$wQ)
case 13:t=2
w=9
break
case 7:t=6
i=s.pop()
w=14
return A.b(r.CC("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$wQ)
case 14:w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$wQ,v)},
T_(){var w=0,v=A.l(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$T_=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.bL_("flashcards_resumo_areas"),$async$T_)
case 7:q=f.mM(e)
k=q
k=new A.aa(k,new B.bJ0(),A.a_(k).i("aa<1,c>")).bE(0,new B.bJ1())
k=A.cm(k,k.$ti.i("K.E"))
j=A.G(k,A.N(k).c)
C.c.ew(j)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a2(h)
n=A.am(h)
w=6
break
case 3:w=2
break
case 6:m=r.gnh()
if(m==null){u=C.r
w=1
break}t=9
f=B
w=12
return A.b(m.a0("flashcards_areas").aD(0,"area").bD(200),$async$T_)
case 12:l=f.mM(e)
k=l
k=new A.aa(k,new B.bJ2(),A.a_(k).i("aa<1,c>")).bE(0,new B.bJ3())
k=A.cm(k,k.$ti.i("K.E"))
k=A.G(k,A.N(k).c)
C.c.ew(k)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.r
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$T_,v)},
We(d){return this.cat(d)},
cat(d){var w=0,v=A.l(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$We=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.td("flashcards_temas",A.a5(["_area",d],x.N,x.z)),$async$We)
case 7:q=f.mM(a0)
k=q
k=new A.aa(k,new B.bJn(),A.a_(k).i("aa<1,c>")).bE(0,new B.bJo())
k=A.cm(k,k.$ti.i("K.E"))
j=A.G(k,A.N(k).c)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a2(h)
n=A.am(h)
w=6
break
case 3:w=2
break
case 6:m=r.gnh()
if(m==null){u=C.r
w=1
break}t=9
k=m.a0("flashcards_cards").aD(0,"tema")
f=B
w=12
return A.b(A.jy(k.eE(k.eF("area","ilike."+("%"+d+"%"))),k.$ti.c).bD(1e4),$async$We)
case 12:l=f.mM(a0)
k=l
k=new A.aa(k,new B.bJp(),A.a_(k).i("aa<1,c>")).bE(0,new B.bJq())
k=A.cm(k,k.$ti.i("K.E"))
k=A.G(k,A.N(k).c)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.r
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$We,v)},
DC(d,e,f){return this.bWu(d,e,f)},
bWs(){return this.DC(null,null,null)},
bWt(d){return this.DC(null,d,null)},
bWu(c4,c5,c6){var w=0,v=A.l(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$DC=A.h(function(c7,c8){if(c7===1){s.push(c8)
w=t}for(;;)switch(w){case 0:t=4
f=x.N
e=x.z
w=7
return A.b(r.td("flashcards_filtro_counts",A.a5(["_segmento",c6,"_area",c4,"_materia",c5],f,e)),$async$DC)
case 7:q=c8
d=x.f
if(d.b(q))a0=A.bT(q,f,e)
else a0=x.j.b(q)&&J.ch(q)&&d.b(J.eK(q))?A.bT(d.a(J.eK(q)),f,e):C.bK
p=a0
if(J.ch(p)){u=p
w=1
break}t=2
w=6
break
case 4:t=3
c1=s.pop()
o=A.a2(c1)
n=A.am(c1)
w=6
break
case 3:w=2
break
case 6:m=r.gnh()
if(m==null){u=C.bK
w=1
break}l=A.a([],x.t)
t=9
k=0,f=c4!=null
case 12:if(!(k<1e4)){w=14
break}j=m.a0("flashcards_cards").aD(0,"area,tema,subtema,lei_slug,tipo")
if(f)j=j.aa("area",c4)
e=J.dXf(j,"id").jy(k,k+999).aL(0,C.fB)
c3=B
w=15
return A.b(e,$async$DC)
case 15:i=c3.mM(c8)
J.e4(l,i)
if(J.aq(i)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:t=2
w=11
break
case 9:t=8
c2=s.pop()
h=A.a2(c2)
g=A.am(c2)
u=C.bK
w=1
break
w=11
break
case 8:w=2
break
case 11:a2=new B.bJ8()
f=x.N
e=x.S
a3=A.a5(["materias",0,"lei_artigo",0],f,e)
a4=A.H(f,e)
a5=A.H(f,e)
a6=A.H(f,e)
for(e=l,d=e.length,a7=c5!=null,a8=c4!=null,a9=0,b0=0;b0<e.length;e.length===d||(0,A.I)(e),++b0){b1=e[b0]
b2=J.P(b1)
b3=b2.h(b1,"area")
b4=b3==null?null:C.b.q(J.a3(b3))
if(b4==null)b4=""
b3=b2.h(b1,"tema")
b5=b3==null?null:C.b.q(J.a3(b3))
if(b5==null)b5=""
b3=b2.h(b1,"subtema")
b6=b3==null?null:C.b.q(J.a3(b3))
if(b6==null)b6=""
b7=a2.$2(b1,c6)
b8=!a8||b4===c4
b9=!a7||b5===c5
if(b8&&b9){b2=b2.h(b1,"lei_slug")
b2=b2==null?null:C.b.q(J.a3(b2))
c0=(b2==null?"":b2).length!==0?"lei_artigo":"materias"
b2=a3.h(0,c0)
b2.toString
a3.m(0,c0,b2+1)}if(b7&&b9&&b4.length!==0){b2=a4.h(0,b4)
a4.m(0,b4,(b2==null?0:b2)+1)}if(b7&&b8&&b5.length!==0){b2=a5.h(0,b5)
a5.m(0,b5,(b2==null?0:b2)+1)}if(b7&&b8&&b9&&b6.length!==0){b2=a6.h(0,b6)
a6.m(0,b6,(b2==null?0:b2)+1)}if(b7&&b8&&b9)++a9}u=A.a5(["total",a9,"segmentos",a3,"areas",a4,"materias",a5,"assuntos",a6],f,x.z)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$DC,v)},
Ei(d){return this.c0y(d)},
c0y(b9){var w=0,v=A.l(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$Ei=A.h(function(c0,c1){if(c0===1){s.push(c1)
w=t}for(;;)switch(w){case 0:if(b9.galC()){u=r.a0c(b9)
w=1
break}q=null
p=!1
o=new B.bJd(b9)
t=4
a1=b9.c
a1=a1==null?null:A.a([a1],x.m)
a2=b9.guu().length===0?null:b9.guu()
a3=b9.r
a4=b9.x
if(a4.length===0)a4=null
w=7
return A.b(r.td("flashcards_sessao",A.a5(["_areas",a1,"_temas",a2,"_modo",b9.a,"_deck_id",null,"_limit",a3,"_tipos",a4],x.N,x.z)),$async$Ei)
case 7:n=c1
a4=B.mM(n)
a4=new A.aa(a4,B.dKH(),A.a_(a4).i("aa<1,om>")).bE(0,new B.bJ9(o))
a5=A.G(a4,a4.$ti.i("K.E"))
m=a5
if(b9.w)J.b04(m,C.eP)
if(J.aq(m)!==0){a1=m
a1=A.c3(a1,0,A.cw(a3,"count",x.S),A.a_(a1).c).bm(0)
u=a1
w=1
break}t=2
w=6
break
case 4:t=3
b5=s.pop()
l=A.a2(b5)
q=l
w=6
break
case 3:w=2
break
case 6:k=r.gnh()
w=k!=null?8:9
break
case 8:j=new B.bJh()
a1=b9.w,a2=b9.a,a3=b9.r,a4=a3*10,a7=b9.b,a8=a7==="materias",a7=a7==="lei_artigo",a9=b9.f,b0=b9.c,b1=b0!=null,b2=0
case 10:if(!(b2<3)){w=12
break}i=D.cDc[b2]
t=14
h=k.a0("flashcards_cards").aD(0,i)
if(b1){b3=h
b4=b3.eE(b3.eF("area","ilike."+("%"+A.n(j.$1(b0))+"%")))
h=new A.ku(b4.a,b4.b,A.fW("supabase.postgrest"),b3.$ti)}if(b9.guu().length===1)h=h.aa("tema",C.c.gN(b9.guu()))
else if(b9.guu().length>1){b3=h
b4=b3.eE(b3.eF("tema","in.("+b3.n9(b9.guu())+")"))
h=new A.ku(b4.a,b4.b,A.fW("supabase.postgrest"),b3.$ti)}if(a9.length!==0){b3=h
b4=b3.eE(b3.eF("subtema","in.("+b3.n9(a9)+")"))
h=new A.ku(b4.a,b4.b,A.fW("supabase.postgrest"),b3.$ti)}if(a7)h=h.r7("lei_slug","is",null)
else if(a8){b3=h
b4=b3.eE(b3.eF("lei_slug","is.null"))
h=new A.ku(b4.a,b4.b,A.fW("supabase.postgrest"),b3.$ti)}b3=h.bD(Math.max(a4,500))
b8=B
w=17
return A.b(b3,$async$Ei)
case 17:g=b8.mM(c1)
p=!0
b3=g
b3=new A.aa(b3,B.dKH(),A.a_(b3).i("aa<1,om>")).bE(0,new B.bJa(o))
m=A.G(b3,b3.$ti.i("K.E"))
f=m
w=18
return A.b(r.a06(k,f,a2),$async$Ei)
case 18:f=c1
if(a1){b3=f
J.b04(b3,C.eP)}if(J.ch(f)){b3=J.o9(f,a3).bm(0)
u=b3
w=1
break}w=12
break
t=2
w=16
break
case 14:t=13
b6=s.pop()
e=A.a2(b6)
q=e
w=16
break
case 13:w=2
break
case 16:case 11:++b2
w=10
break
case 12:t=20
w=23
return A.b(G.Mh("aprender_blocos",!1,A.a5(["tipo","flashcard"],x.N,x.K),Math.max(a3*3,100),null,"id,payload"),$async$Ei)
case 23:d=c1
a2=J.bC(d,B.dKH(),x.G).bE(0,new B.bJb())
m=A.G(a2,a2.$ti.i("K.E"))
a0=m
if(b1){a2=a0
a4=A.a_(a2).i("R<1>")
m=A.G(new A.R(a2,new B.bJc(b9),a4),a4.i("K.E"))
a0=m}a2=a0
a4=A.a_(a2).i("R<1>")
m=A.G(new A.R(a2,o,a4),a4.i("K.E"))
a0=m
if(a1){a1=a0
J.b04(a1,C.eP)}if(J.aq(a0)!==0){a1=a0
a1=A.c3(a1,0,A.cw(a3,"count",x.S),A.a_(a1).c).bm(0)
u=a1
w=1
break}t=2
w=22
break
case 20:t=19
b7=s.pop()
w=22
break
case 19:w=2
break
case 22:case 9:if(p){u=D.PI
w=1
break}if(q!=null)throw A.y(q)
u=D.PI
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ei,v)},
a06(d,e,f){return this.bpy(d,e,f)},
bpy(a1,a2,a3){var w=0,v=A.l(x.w),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$a06=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:if(a2.length===0||!D.dM2.k(0,a3)){u=a2
w=1
break}j=a1.gaN().e.a
r=j==null?null:j.r
if(r==null){u=a2
w=1
break}t=4
a0=B
w=7
return A.b(a1.a0("flashcards_progresso").aD(0,"card_id,status").aa("user_id",r.a).bD(1e4),$async$a06)
case 7:q=a0.mM(a5)
j=x.N
p=A.H(j,j)
for(j=q,i=j.length,h=0;h<j.length;j.length===i||(0,A.I)(j),++h){o=j[h]
g=J.w(o,"card_id")
g=g==null?null:C.b.q(J.a3(g))
if(g==null)g=""
f=J.w(o,"status")
f=f==null?null:C.b.q(J.a3(f))
if(f==null)f=""
J.bm(p,g,f)}n=p
m=null
p=A.a_(a2).i("R<1>")
switch(a3){case"revisar":p=A.G(new A.R(a2,new B.bIJ(n),p),p.i("K.E"))
m=p
break
case"compreendidos":p=A.G(new A.R(a2,new B.bIK(n),p),p.i("K.E"))
m=p
break
default:p=A.G(new A.R(a2,new B.bIL(n),p),p.i("K.E"))
m=p
break}p=m
u=p
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
l=A.a2(d)
k=A.am(d)
u=a2
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a06,v)},
Nx(d,e){return this.bb3(d,e)},
bb3(d,e){var w=0,v=A.l(x.P),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Nx=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$Nx)
case 3:j=a1
i=x.N
h=x.z
g=A.H(i,h)
try{t=A.bg(J.w(j.a,"flashcards_revisao_espacada_v1"))
if(t!=null)g=A.bT(x.f.a(C.U.bA(0,t,null)),i,h)}catch(f){s=A.a2(f)
r=A.am(f)}p=d.a
o=x.f
n=o.b(J.w(g,p))?A.bT(o.a(J.w(g,p)),i,h):C.bK
h=e==="compreendido"
if(h){o=n.h(0,"repeticoes")
o=typeof o=="number"?C.l.a8(o):A.b9(B.cr(o),null)
m=(o==null?0:o)+1}else m=0
l=h?D.cgC[Math.min(m-1,5)]:1
k=A.a5(["intervalo_dias",l,"repeticoes",m,"proxima_revisao_em",new A.aL(Date.now(),0,!1).cU().eJ(A.cA(l,0,0,0,0).a).c4()],i,x.K)
J.bm(g,p,k)
w=4
return A.b(j.aQ("String","flashcards_revisao_espacada_v1",C.U.bi(g,null)),$async$Nx)
case 4:u=k
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Nx,v)},
rh(d,e){return this.c93(d,e)},
c93(d,a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$rh=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=r.gnh()
g=h
if(g==null)m=null
else{g=g.gaN().e.a
m=g==null?null:g.r}q=m
g=x.N
l=A.H(g,x.T)
k=d.a
l.m(0,"card_id",k)
j=d.d
l.m(0,"area",j)
l.m(0,"tema",d.e)
l.m(0,"status",a0)
l.m(0,"ultima_resposta_em",new A.aL(Date.now(),0,!1).cU().c4())
if(q!=null)l.m(0,"user_id",q.a)
p=l
w=h==null||q==null?3:4
break
case 3:w=5
return A.b(r.CC("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rh)
case 5:w=1
break
case 4:w=6
return A.b(r.Nx(d,a0),$async$rh)
case 6:o=a2
t=8
w=11
return A.b(r.Hn(h,q.a),$async$rh)
case 11:t=13
l=h.a0("flashcards_progresso")
n=A.ca(p,g,x.z)
J.e4(n,o)
w=16
return A.b(l.hf(n,"user_id,card_id"),$async$rh)
case 16:t=8
w=15
break
case 13:t=12
f=s.pop()
w=17
return A.b(h.a0("flashcards_progresso").hf(p,"user_id,card_id"),$async$rh)
case 17:w=15
break
case 12:w=8
break
case 15:n=a0==="compreendido"?1:0
w=18
return A.b(F.U6(k,n,"flashcards",j==null?"":j,1),$async$rh)
case 18:w=19
return A.b(H.zv("flashcards",k,0),$async$rh)
case 19:t=2
w=10
break
case 8:t=7
e=s.pop()
w=20
return A.b(r.CC("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rh)
case 20:w=10
break
case 7:w=2
break
case 10:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rh,v)},
AH(d,e,f,g){return this.aZ2(d,e,f,g)},
aZ1(d,e){return this.AH(d,e,"#8B5CF6","Caderno personalizado")},
aZ2(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$AH=A.h(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$AH)
case 3:k=a0
j=k.f5("questoes_cadernos_locais_v1")
if(j==null)j=A.a([],x.s)
o=C.c.aP(j,new B.bJm(d,C.U.bi(e.aE(),null)))
w=!o?4:5
break
case 4:C.c.E(j,C.U.bi(A.a5(["id","local-"+Date.now(),"nome",C.b.q(d),"descricao",g,"cor",f,"filtros",e.aE(),"created_at",new A.aL(Date.now(),0,!1).cU().c4()],x.N,x.K),null))
w=6
return A.b(k.aQ("StringList","questoes_cadernos_locais_v1",j),$async$AH)
case 6:case 5:q=r.gnh()
n=q
if(n==null)m=null
else{n=n.gaN().e.a
m=n==null?null:n.r}p=m
if(q==null||p==null||o){w=1
break}t=8
w=11
return A.b(q.a0("questoes_cadernos").eC(0,A.a5(["user_id",p.a,"nome",C.b.q(d),"descricao",g,"cor",f,"icone","notebook","filtros",e.aE(),"total_estimado",e.y],x.N,x.K)),$async$AH)
case 11:t=2
w=10
break
case 8:t=7
i=s.pop()
w=10
break
case 7:w=2
break
case 10:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$AH,v)}}
B.afk.prototype={
K(){return new B.aHf()}}
B.aHf.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=B.dUM(i.a.c),f=B.dUM(i.a.d),e=g.length===0?"":C.c.gN(g),d=f.length===0?"":C.c.gN(f),a0=d.length!==0&&d.toLowerCase()!==e.toLowerCase(),a1=e.length===0
if(a1&&!a0&&i.a.w==null)return C.b9
w=x.N
v=A.dU([e.toLowerCase()],w)
if(a0)v.E(0,d.toLowerCase())
u=A.a([],x.s)
w=A.G(A.c3(g,1,h,A.a_(g).c),w)
C.c.v(w,A.c3(f,1,h,A.a_(f).c))
t=w.length
s=0
for(;s<w.length;w.length===t||(0,A.I)(w),++s){r=w[s]
if(v.k(0,r.toLowerCase()))continue
if(C.c.aP(u,new B.bXu(r)))continue
u.push(r)}q=new B.bXw(i)
w=i.a
v=w.e
t=x.W
w=A.aI(w.x,C.B,0.82)
w.toString
p=A.r(16)
o=A.ah(i.a.x.j(0.55),1)
n=x.D
m=A.a([],n)
if(!a1)m.push(q.$2(i.a.f,e))
if(a0)m.push(q.$2(i.a.r,d))
a1=i.a.w
if(a1!=null)m.push(q.$2(a1.a,a1.b))
a1=u.length
if(a1!==0){l=i.a
k=l.e
j=A.r(8)
a1=i.d?"Mostrar menos":"Ver todos os temas e t\xf3picos (+"+a1+")"
l=A.d(a1,h,h,h,h,h,A.af(h,h,l.x,h,h,h,h,h,h,h,h,13,h,h,C.S,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
a1=A.aB(!1,j,!0,new A.B(Q.kf,A.M(A.a([l,C.bD,N.a4m(D.btr,C.aE,L.e4,i.d?0.5:0)],n),C.j,h,C.d,C.H,0,h,h),h),h,!0,h,h,h,h,new A.z(k+"-expandir",t),h,h,h,h,h,h,new B.bXv(i),h,h,h,h,h,h,h)
if(i.d){l=A.a([],n)
for(k=u.length,s=0;s<u.length;u.length===k||(0,A.I)(u),++s)l.push(new A.B(U.CW,A.d("\u2022  "+u[s],h,h,h,h,h,W.awD,h,h,h),h))
l=new A.B(T.kd,A.x(l,C.n,h,C.d,C.e,0,C.i),h)}else l=R.atO
C.c.v(m,A.a([a1,A.xd(C.aT,l,C.t,C.aE,C.hY,h)],n))}return A.t(h,A.x(m,C.n,h,C.d,C.e,0,C.i),C.h,h,h,new A.u(w,h,o,p,h,h,C.k),h,h,new A.z(v,t),h,D.b41,h,h,1/0)}}
var z=a.updateTypes(["C(om)","C(hm)","a9<U<c,@>>({area:c?,materia:c?,segmento:c?})","hm()","c(Q?)","hm(U<c,@>)","om(U<c,@>)"])
B.dzg.prototype={
$1(d){return A.bT(d,x.N,x.z)},
$S:46}
B.dLA.prototype={
$1(d){return C.c.aP(d,C.b.gdH(this.a))},
$S:182}
B.bwh.prototype={
$2(d,e){if(B.cr(e).length!==0)this.a.m(0,B.cr(d).toLowerCase()[0],B.cr(e))},
$S:185}
B.bem.prototype={
$2(d,e){var w,v=this.a,u=J.P(v),t=u.h(v,d)
if(t==null)v=e==null?null:u.h(v,e)
else v=t
if(v==null)v=this.b.h(0,d)
if(v==null)v=e==null?null:this.b.h(0,e)
w=B.cr(v)
return w.length===0?null:w},
$1(d){return this.$2(d,null)},
$S:1579}
B.bJ4.prototype={
$1(d){var w=J.P(d),v=w.h(d,"area")
return B.cr(v==null?w.h(d,"disciplina"):v)},
$S:63}
B.bJ5.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJ6.prototype={
$1(d){return B.cr(J.w(d,"disciplina"))},
$S:63}
B.bJ7.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJ_.prototype={
$1(d){var w=d.a
return w.length===0||this.a.E(0,w)},
$S:z+1}
B.bIZ.prototype={
$1(d){return B.dV9(this.a,d)},
$S:1}
B.bIH.prototype={
$2(d,e){return d.length===0||C.c.aP(d,new B.bII(e))},
$S:1580}
B.bII.prototype={
$1(d){return C.b.k(B.cr(this.a).toLowerCase(),d.toLowerCase())},
$S:1}
B.bIG.prototype={
$1(d){var w,v,u=this.b,t=this.c,s=d.e,r=!1
if(u.$2(t.c,s)){w=t.d
if(w.length===0||C.c.aP(w,new B.bIE(d))){w=t.e
v=J.P(w)
if(v.gae(w)||v.aP(w,new B.bIF(d)))if(u.$2(t.r,d.y)){u=t.f
if(u.length===0||C.c.k(u,d.x))if(this.a.bMb(d,t.w)){u=t.b
u=u==null||C.b.k(B.cr(s).toLowerCase(),u.toLowerCase())}else u=r
else u=r}else u=r
else u=r}else u=r}else u=r
return u},
$S:z+1}
B.bIE.prototype={
$1(d){return B.cr(this.a.r).toLowerCase()===d.toLowerCase()},
$S:1}
B.bIF.prototype={
$1(d){return B.cr(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bIA.prototype={
$1(d){return D.dLC.k(0,d)},
$S:1}
B.bIB.prototype={
$1(d){var w,v,u,t=this.a
if(t.k(0,"favoritas")&&!this.b.k(0,d.a))return!1
w=this.c
v=d.a
u=w.V(0,v)
if(t.k(0,"nao_resolvidas")&&u)return!1
if(t.k(0,"resolvidas")&&!u)return!1
if(t.k(0,"acertei")&&w.h(0,v)!==!0)return!1
if(t.k(0,"errei")&&w.h(0,v)!==!1)return!1
return!0},
$S:z+1}
B.bIX.prototype={
$1(d){return d.gmS()},
$S:z+1}
B.bIY.prototype={
$0(){return this.a},
$S:z+3}
B.bIS.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("questoes").aD(0,t.b)
r=B
w=3
return A.b(A.jy(s.eE(s.eF("base_legal","ilike."+("%art%"+A.n(t.c.ax)+"%"))),s.$ti.c).bD(2000),$async$$0)
case 3:u=r.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIT.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("questoes").aD(0,t.b)
r=t.c
s=A.jy(s.eE(s.eF("disciplina","ilike."+("%"+A.n(r.ch)+"%"))),s.$ti.c)
q=B
w=3
return A.b(A.jy(s.eE(s.eF("base_legal","ilike."+("%art%"+A.n(r.ax)+"%"))),s.$ti.c).bD(2000),$async$$0)
case 3:u=q.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIU.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("questoes").aD(0,t.b)
r=B
w=3
return A.b(A.jy(s.eE(s.eF("base_legal","ilike."+("%"+A.n(t.c.ay)+"%"))),s.$ti.c).bD(2000),$async$$0)
case 3:u=r.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIV.prototype={
$1(d){return d.gmS()},
$S:z+1}
B.bIW.prototype={
$1(d){var w,v=this.a,u=v.at
u.toString
w=v.ax
w.toString
return B.eOJ(d,w,v.ay,u,v.ch)},
$S:z+1}
B.bIM.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("flashcards_cards").aD(0,t.b).aa("lei_slug",t.c)
r=t.d.z
r.toString
q=B
w=3
return A.b(s.aa("artigo_numero",r).bD(500),$async$$0)
case 3:u=q.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIN.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=B
w=3
return A.b(t.a.a0("flashcards_cards").aD(0,t.b).aa("lei_slug",t.c).aa("artigo_numero",A.n(t.d.z)).bD(500),$async$$0)
case 3:u=s.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIO.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=B
w=3
return A.b(t.a.a0("flashcards_cards").aD(0,t.b).aa("lei_slug",t.c).bD(2000),$async$$0)
case 3:u=s.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIP.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("flashcards_cards").aD(0,t.b)
r=B
w=3
return A.b(A.jy(s.eE(s.eF("base_legal","ilike."+("%art%"+A.n(t.c.z)+"%"))),s.$ti.c).bD(2000),$async$$0)
case 3:u=r.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bIQ.prototype={
$1(d){return d.gWA()},
$S:z+0}
B.bIR.prototype={
$1(d){var w,v=this.a,u=v.y
u.toString
w=v.z
w.toString
return B.eKW(d,w,v.Q,u)},
$S:z+0}
B.bJj.prototype={
$1(d){return d.gmS()},
$S:z+1}
B.bJi.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r,q,p,o
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.a.a0("questoes").aD(0,y.d)
q=t.b
p=q.b
if(p!=null){s=r
r=A.jy(s.eE(s.eF("disciplina","ilike."+("%"+p+"%"))),s.$ti.c)}p=q.c
s=p.length
if(s===1){s=r
r=A.jy(s.eE(s.eF("disciplina","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.jR("disciplina",p)
p=q.d
if(p.length!==0)r=r.jR("tema_central",p)
p=q.e
if(J.ch(p))r=r.jR("assunto",p)
p=q.r
s=p.length
if(s===1){s=r
r=A.jy(s.eE(s.eF("banca","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.jR("banca",p)
q=q.f
if(q.length!==0)r=r.jR("ano",q)
q=r.bD(t.c)
o=B
w=3
return A.b(q,$async$$0)
case 3:u=o.mM(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:54}
B.bJk.prototype={
$1(d){return d.gmS()},
$S:z+1}
B.bJl.prototype={
$1(d){return d.gmS()},
$S:z+1}
B.bIC.prototype={
$1(d){return this.a.a0("questoes_respostas").eC(0,d)},
$S:612}
B.bID.prototype={
$1(d){return this.a.a0("flashcards_progresso").hf(d,"user_id,card_id")},
$S:612}
B.bJ0.prototype={
$1(d){return B.cr(J.w(d,"area"))},
$S:63}
B.bJ1.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJ2.prototype={
$1(d){return B.cr(J.w(d,"area"))},
$S:63}
B.bJ3.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJn.prototype={
$1(d){return B.cr(J.w(d,"tema"))},
$S:63}
B.bJo.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJp.prototype={
$1(d){return B.cr(J.w(d,"tema"))},
$S:63}
B.bJq.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJ8.prototype={
$2(d,e){var w=B.cr(J.w(d,"lei_slug")).length===0,v=!w
switch(e){case"lei_artigo":w=v
break
case"materias":break
default:w=!0
break}return w},
$S:1582}
B.bJd.prototype={
$1(d){var w,v,u,t=B.cr(d.e),s=this.a,r=s.guu().length===0||C.c.aP(s.guu(),new B.bJe(t.toLowerCase()))
t=s.f
w=t.length===0||C.c.aP(t,new B.bJf(d))
switch(s.b){case"lei_artigo":t=B.cr(d.Q).length!==0
break
case"materias":t=B.cr(d.Q).length===0
break
default:t=!0
break}v=B.cr(d.ay)
s=s.x
u=s.length===0||C.c.aP(s,new B.bJg(v.toLowerCase()))
return r&&w&&t&&u},
$S:z+0}
B.bJe.prototype={
$1(d){var w=d.toLowerCase(),v=this.a
return C.b.k(v,w)||C.b.k(w,v)},
$S:1}
B.bJf.prototype={
$1(d){return B.cr(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bJg.prototype={
$1(d){return C.b.k(this.a,d.toLowerCase())},
$S:1}
B.bJ9.prototype={
$1(d){return d.gWA()&&this.a.$1(d)},
$S:z+0}
B.bJh.prototype={
$1(d){var w=A.a7(d,"\\","\\\\")
w=A.a7(w,"%","\\%")
return A.a7(w,"_","\\_")},
$S:7}
B.bJa.prototype={
$1(d){return d.gWA()&&this.a.$1(d)},
$S:z+0}
B.bJb.prototype={
$1(d){return d.gWA()},
$S:z+0}
B.bJc.prototype={
$1(d){return C.b.k(B.cr(d.d).toLowerCase(),this.a.c.toLowerCase())},
$S:z+0}
B.bIJ.prototype={
$1(d){return this.a.h(0,d.a)==="revisar"},
$S:z+0}
B.bIK.prototype={
$1(d){return this.a.h(0,d.a)==="compreendido"},
$S:z+0}
B.bIL.prototype={
$1(d){return!this.a.V(0,d.a)},
$S:z+0}
B.bJm.prototype={
$1(d){var w,v,u
try{w=A.bT(x.f.a(C.U.bA(0,d,null)),x.N,x.z)
v=B.cr(J.w(w,"nome")).toLowerCase()===C.b.q(this.a).toLowerCase()&&C.U.bi(J.w(w,"filtros"),null)===this.b
return v}catch(u){return!1}},
$S:1}
B.bXu.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.bXw.prototype={
$2(d,e){var w=null
return new A.B(P.M1,new M.kP(A.Bj(C.cm,w,w,w,C.ec,w,w,!0,w,A.bA(A.a([A.bA(w,w,w,w,w,w,w,w,w,A.af(w,w,this.a.a.x,w,w,w,w,w,w,w,w,11,w,w,C.S,w,w,!0,w,1.2,w,w,w,w,w,w),d+"  "),A.bA(w,w,w,w,w,w,w,w,w,D.If,e)],x.R),w,w,w,w,w,w,w,w,D.e34,w),C.ai,w,w,C.aX,C.bR),w),w)},
$S:1583}
B.bXv.prototype={
$0(){var w=this.a
return w.l(new B.bXt(w))},
$S:0}
B.bXt.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0};(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff
w(B,"aqP","cr",4)
w(B,"a3B","esk",5)
w(B,"dKH","eoi",6)
v(B.JM.prototype,"gbWr",0,0,null,["$3$area$materia$segmento","$0","$1$materia"],["DC","bWs","bWt"],2,0,0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.bV,[B.dzg,B.dLA,B.bem,B.bJ4,B.bJ5,B.bJ6,B.bJ7,B.bJ_,B.bIZ,B.bII,B.bIG,B.bIE,B.bIF,B.bIA,B.bIB,B.bIX,B.bIV,B.bIW,B.bIQ,B.bIR,B.bJj,B.bJk,B.bJl,B.bIC,B.bID,B.bJ0,B.bJ1,B.bJ2,B.bJ3,B.bJn,B.bJo,B.bJp,B.bJq,B.bJd,B.bJe,B.bJf,B.bJg,B.bJ9,B.bJh,B.bJa,B.bJb,B.bJc,B.bIJ,B.bIK,B.bIL,B.bJm,B.bXu])
w(A.Q,[B.hm,B.om,B.JM])
w(A.cI,[B.bwh,B.bIH,B.bJ8,B.bXw])
w(A.ci,[B.bIY,B.bIS,B.bIT,B.bIU,B.bIM,B.bIN,B.bIO,B.bIP,B.bJi,B.bXv,B.bXt])
v(B.afk,A.Y)
v(B.aHf,A.a6)})()
A.bE(b.typeUniverse,JSON.parse('{"afk":{"Y":[],"m":[]},"aHf":{"a6":["afk"]}}'))
var y={h:"Chave publica nao configurada nesta build.",d:"id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal"}
var x=(function rtii(){var w=A.J
return{M:w("c6<c>"),G:w("om"),R:w("q<fU>"),t:w("q<U<c,@>>"),B:w("q<Iz>"),O:w("q<hm>"),s:w("q<c>"),D:w("q<m>"),m:w("q<c?>"),l:w("q<a9<L<U<c,@>>>()>"),w:w("L<om>"),p:w("L<U<c,@>>"),b:w("L<hm>"),a:w("L<c>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),C:w("aa<c?,c>"),K:w("Q"),X:w("hm"),k:w("+enviados,restantes(p,p)"),N:w("c"),W:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),Q:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.BO=new A.E(1,0.7803921568627451,0.7019607843137254,1,C.p)
D.b41=new A.O(14,11,14,6)
D.rY=new A.o(!0,null,null,null,null,null,17,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.btr=new A.a4(K.oL,18,D.BO,null,null,null)
D.c2h=w(["id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal,lei_slug,artigo_numero,lei_nome",y.d],x.s)
D.cgC=w([1,3,7,15,30,60],A.J("q<p>"))
D.cqR=w(["cf88","cf"],x.s)
D.cqS=w(["cf","cf88"],x.s)
D.PI=w([],A.J("q<om>"))
D.rc=w([],x.O)
D.cDc=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug","id,area,tema,subtema,pergunta,resposta"],x.s)
D.cHT=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,artigo_numero"],x.s)
D.aes=w(["questoes","aprender_blocos"],x.s)
D.d8h={cf:0,cf88:1,constituicaofederal:2,codigopenal:3,codigocivil:4}
D.akV=new A.a1(D.d8h,["cf88","cf","cf88","cp","cc"],A.J("a1<c,c>"))
D.d6X={cp:0,cf88:1,cf:2,cc:3,cpc:4,cpp:5,clt:6,cdc:7,eca:8,ctn:9}
D.c8j=w(["codigo penal","decreto-lei 2.848","decreto lei 2848"],x.s)
D.a7C=w(["constituicao federal","constituicao de 1988","cf/88","cf 88"],x.s)
D.cmi=w(["codigo civil","lei 10.406","lei 10406"],x.s)
D.cs3=w(["codigo de processo civil","lei 13.105","lei 13105"],x.s)
D.cdp=w(["codigo de processo penal","decreto-lei 3.689","decreto lei 3689"],x.s)
D.cdj=w(["consolidacao das leis do trabalho","decreto-lei 5.452"],x.s)
D.cAx=w(["codigo de defesa do consumidor","lei 8.078","lei 8078"],x.s)
D.cjk=w(["estatuto da crianca e do adolescente","lei 8.069","lei 8069"],x.s)
D.clm=w(["codigo tributario nacional","lei 5.172","lei 5172"],x.s)
D.cVy=new A.a1(D.d6X,[D.c8j,D.a7C,D.a7C,D.cmi,D.cs3,D.cdp,D.cdj,D.cAx,D.cjk,D.clm],A.J("a1<c,L<c>>"))
D.dyl=new A.ajR(0,0)
D.d9G={nao_resolvidas:0,resolvidas:1,acertei:2,errei:3}
D.dLC=new A.c6(D.d9G,4,x.M)
D.d7M={revisar:0,compreendidos:1,novos:2,novo:3}
D.dM2=new A.c6(D.d7M,4,x.M)
D.avt=new A.o(!0,null,null,null,null,null,26,C.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.If=new A.o(!0,C.f,null,null,null,null,15,C.S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e34=new A.o(!0,null,null,null,null,null,null,C.S,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axF=new A.F("Filtro avan\xe7ado",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["RR2x0I491PqXBVlSzmr6L+8Ceu0="]=a.current})($__dart_deferred_initializers__);