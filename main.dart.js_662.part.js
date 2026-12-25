((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,O,P,Q,R,S,T,B={
e68(d,e,f,g,h,i,j){return new B.afi(i,j,d,g,h,f,e,null)},
dVx(d){var w,v,u,t,s,r,q,p=A.T("(^|[\\s;:])([1-9]\\d?)[.)]\\s+(?=[A-Z\xc1\xc0\xc2\xc3\xc9\xca\xcd\xd3\xd4\xd5\xda\xc7])",!0,!1,!1,!1).iu(0,d),o=A.G(p,A.N(p).i("J.E"))
if(o.length<2)return d
w=A.a([],x.B)
for(p=o.length,v=1,u=0;u<o.length;o.length===p||(0,A.I)(o),++u){t=o[u]
s=t.b[2]
s.toString
if(A.eW(s,null,null)===v){w.push(t);++v}}if(w.length<2||C.c.gN(w).b[2]!=="1")return d
for(p=w.length,r=0,u=0,s="";u<w.length;w.length===p||(0,A.I)(w),++u,r=q){t=w[u]
q=t.gdB(0)+t.dA(1).length
s+=C.b.Fj(C.b.Z(d,r,q))
if(s.length!==0)s+="\n\n"}p=s+C.b.aA(d,r)
return p.charCodeAt(0)==0?p:p},
ct(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
mO(d){var w
if(x.j.b(d)){w=J.fn(d,x.f)
w=A.eZ(w,new B.dAm(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))}else w=C.bk
return w},
dWt(d,e){var w,v=d.toLowerCase(),u=new B.dML(v)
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
e2N(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){return new B.hk(o,l,d,n,k,f,v,q,e,g,r,t,w,p,m,j,h,u,i,s)},
etx(d){return B.dRk(d)},
dRk(d3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="resposta_correta",a5=null,a6="gabarito",a7="enunciado",a8="disciplina",a9="assunto",b0="tema_central",b1="tema",b2="nivel",b3="banca",b4="texto_associado",b5="imagem_url",b6="gabarito_comentado",b7="correct_comment",b8="comentario_ia",b9="comentario",c0="explicacao",c1="incorrect_comment",c2="comentario_incorretas",c3="base_legal",c4="baseLegal",c5="segmento",c6="cargo",c7=J.P(d3),c8=x.f,c9=c8.b(c7.h(d3,"payload"))?A.bQ(c8.a(c7.h(d3,"payload")),x.N,x.z):C.bH,d0=c8.b(c7.h(d3,a4))?A.bQ(c8.a(c7.h(d3,a4)),x.N,x.z):C.bH,d1=x.N,d2=A.H(d1,d1)
for(w=0;w<5;++w){v=S.P3[w]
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
d2.m(0,p,q==null?"":q)}}++s}}else if(c8.b(t))J.ka(t,new B.bwl(d2))
c8=c7.h(d3,"gabarito_oficial")
if(c8==null)c8=c7.h(d3,a6)
if(c8==null)c8=d0.h(0,"id_correto")
if(c8==null)c8=d0.h(0,a6)
c8=B.ct(c8==null?c9.h(0,a6):c8)
n=A.T("[a-e]",!0,!1,!1,!1).br(c8.toLowerCase())
m=n==null?a5:n.b[0]
if(m==null)m=""
c8=B.ct(c7.h(d3,"id"))
d1=c7.h(d3,a7)
if(d1==null)d1=c7.h(d3,"text")
if(d1==null)d1=c9.h(0,a7)
d1=B.ct(d1==null?c9.h(0,"pergunta"):d1)
q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
if(B.ct(q==null?c9.h(0,"area"):q).length===0)q=a5
else{q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
q=B.ct(q==null?c9.h(0,"area"):q)}p=c7.h(d3,a9)
if(B.ct(p==null?c9.h(0,a9):p).length===0)p=a5
else{p=c7.h(d3,a9)
p=B.ct(p==null?c9.h(0,a9):p)}l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
if(B.ct(l==null?c9.h(0,b1):l).length===0)l=a5
else{l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
l=B.ct(l==null?c9.h(0,b1):l)}k=c7.h(d3,b2)
if(B.ct(k==null?c9.h(0,b2):k).length===0)k=a5
else{k=c7.h(d3,b2)
k=B.ct(k==null?c9.h(0,b2):k)}j=c7.h(d3,"ano")
if(j==null)j=c7.h(d3,"year")
if(j==null)j=c9.h(0,"ano")
j=typeof j=="number"?C.l.a8(j):A.b7(B.ct(j),a5)
i=c7.h(d3,b3)
if(B.ct(i==null?c9.h(0,b3):i).length===0)i=a5
else{i=c7.h(d3,b3)
i=B.ct(i==null?c9.h(0,b3):i)}h=B.ct(c7.h(d3,"orgao")).length===0?a5:B.ct(c7.h(d3,"orgao"))
g=B.ct(c7.h(d3,"prova")).length===0?a5:B.ct(c7.h(d3,"prova"))
f=c7.h(d3,b4)
if(B.ct(f==null?c9.h(0,b4):f).length===0)f=a5
else{f=c7.h(d3,b4)
f=B.ct(f==null?c9.h(0,b4):f)}e=c7.h(d3,b5)
if(B.ct(e==null?c9.h(0,b5):e).length===0)e=a5
else{e=c7.h(d3,b5)
e=B.ct(e==null?c9.h(0,b5):e)}d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
if(B.ct(d==null?c9.h(0,c0):d).length===0)d=a5
else{d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
d=B.ct(d==null?c9.h(0,c0):d)}a0=c7.h(d3,c1)
if(B.ct(a0==null?c7.h(d3,c2):a0).length===0)a0=a5
else{a0=c7.h(d3,c1)
a0=B.ct(a0==null?c7.h(d3,c2):a0)}a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
if(B.ct(a1==null?c9.h(0,c4):a1).length===0)a1=a5
else{a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
a1=B.ct(a1==null?c9.h(0,c4):a1)}a2=c7.h(d3,c5)
if(B.ct(a2==null?c9.h(0,c5):a2).length===0)a2=a5
else{a2=c7.h(d3,c5)
a2=B.ct(a2==null?c9.h(0,c5):a2)}a3=c7.h(d3,c6)
if(B.ct(a3==null?c9.h(0,c6):a3).length===0)c7=a5
else{c7=c7.h(d3,c6)
c7=B.ct(c7==null?c9.h(0,c6):c7)}return B.e2N(d2,j,p,i,a1,c7,a0,q,d1,d,m,c8,e,k,h,c9.gad(c9)?"questoes":"aprender_blocos",g,a2,l,f)},
epu(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new B.or(i,m,o,d,r,q,h,f,g,n,e,k,j,l,s)},
epv(d){return B.e0j(d)},
e0j(d){var w,v,u,t,s,r,q,p,o,n,m,l="pergunta",k="resposta",j=J.P(d),i=x.f,h=i.b(j.h(d,"payload"))?A.bQ(i.a(j.h(d,"payload")),x.N,x.z):C.bH
i=new B.beq(d,h)
w=B.ct(j.h(d,"id"))
v=j.h(d,l)
if(v==null)v=h.h(0,l)
v=B.ct(v==null?h.h(0,"frente"):v)
j=j.h(d,k)
if(j==null)j=h.h(0,k)
j=B.ct(j==null?h.h(0,"verso"):j)
u=i.$2("area","disciplina")
t=i.$2("tema","assunto")
s=i.$1("subtema")
r=i.$1("exemplo")
q=i.$1("base_legal")
p=i.$1("dica")
o=i.$2("reforco_conteudo","reforco")
n=i.$2("artigo_numero","artigo")
m=i.$1("lei_slug")
return B.epu(u,n,q,p,r,w,i.$2("lei_nome","lei"),m,i.$2("parte_artigo","dispositivo"),v,o,j,i.$1("status"),s,t,i.$1("tipo"))},
a33(d){var w,v=A.T("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a6(d.toLowerCase(),v,"a")
w=A.T("[\xe9\xea]",!0,!1,!1,!1)
v=A.a6(v,w,"e")
v=A.a6(v,"\xed","i")
w=A.T("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a6(v,w,"o")
v=A.a6(v,"\xfa","u")
v=A.a6(v,"\xe7","c")
v=A.a6(v,"\xba","")
return A.a6(v,"\xb0","")},
eai(d,e){var w,v,u,t,s="[^a-z0-9]"
if(d==null)return!1
w=B.a33(d)
v=A.T(s,!0,!1,!1,!1)
u=A.a6(w,v,"")
w=B.a33(e)
v=A.T(s,!0,!1,!1,!1)
t=A.a6(w,v,"")
if(u===t)return!0
return D.akE.h(0,u)===t||D.akE.h(0,t)===u},
dUD(d,e,f){var w,v,u=B.a33(d)
if(f!=null&&C.b.q(f).length!==0)if(C.b.k(u,B.a33(f)))return!0
w=e.toLowerCase()
v=D.cV_.h(0,w)
if(v==null)v=C.t
if(C.c.aO(v,C.b.gdM(u)))return!0
v=A.T("(^|[^a-z0-9])"+A.GN(w)+"([^a-z0-9]|$)",!0,!1,!1,!1)
return v.b.test(u)},
eax(d,e){var w=B.a33(d),v=A.T("(?:art\\.?|artigo)\\s*"+e+"(?![0-9])",!0,!1,!1,!1)
return v.b.test(w)},
eQ2(d,e,f,g,h){var w,v,u,t,s=null
if(B.eai(s,g)){w=A.T("^\\d+",!0,!1,!1,!1).br(B.ct(s))
w=w==null?s:w.b[0]
w=A.b7(w==null?"":w,s)===e}else w=!1
if(w)return!0
v=new A.aa(A.a([d.ch,null,d.f,d.r],x.m),B.aqK(),x.C).a3(0," ")
if(!B.eax(v,e))return!1
if(B.dUD(v,g,f))return!0
if(h==null||C.b.q(h).length===0)return!1
u=B.a33(B.ct(d.e))
t=B.a33(h)
return C.b.k(u,t)||C.b.k(t,u)},
eMf(d,e,f,g){var w,v=A.T("^\\d+",!0,!1,!1,!1).br(B.ct(d.z))
v=v==null?null:v.b[0]
if(A.b7(v==null?"":v,null)===e)v=B.eai(d.Q,g)||B.dUD(B.ct(d.as),g,f)
else v=!1
if(v)return!0
w=new A.aa(A.a([d.w,d.as,d.e,d.f],x.m),B.aqK(),x.C).a3(0," ")
return B.eax(w,e)&&B.dUD(w,g,f)},
dyN(d,e){var w=null,v=x.D,u=A.a([A.d(d,w,w,w,w,w,C.iX,C.I,w,w)],v)
C.c.v(u,A.a([C.a6,A.cp(I.Ul,w,e,w)],v))
return A.aR(A.x(u,C.j,w,C.d,C.F,0,C.i),w,w,w)},
dW5(d){var w,v,u,t,s,r=A.a([],x.s),q=A.au(x.N)
for(w=C.b.dl(B.ct(d),A.T("[;\\n|]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=C.b.q(w[u])
s=A.T("\\s*\\([^)]*\\)\\s*$",!0,!1,!1,!1)
t=C.b.q(A.a6(t,s,""))
s=A.T("\\s*\\[[^\\]]*\\]\\s*$",!0,!1,!1,!1)
t=C.b.q(A.a6(t,s,""))
s=A.T("[\\s,.\\-]+$",!0,!1,!1,!1)
t=C.b.q(A.a6(t,s,""))
if(t.length===0)continue
if(!q.E(0,t.toLowerCase()))continue
r.push(t)}return r},
afi:function afi(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aHb:function aHb(){this.d=!1
this.c=this.a=null},
bXC:function bXC(d){this.a=d},
bXE:function bXE(d){this.a=d},
bXD:function bXD(d){this.a=d},
bXB:function bXB(d){this.a=d},
dAm:function dAm(){},
dML:function dML(d){this.a=d},
hk:function hk(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
bwl:function bwl(d){this.a=d},
or:function or(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
beq:function beq(d,e){this.a=d
this.b=e},
JR:function JR(){},
bJa:function bJa(){},
bJb:function bJb(){},
bJc:function bJc(){},
bJd:function bJd(){},
bJ5:function bJ5(d){this.a=d},
bJ4:function bJ4(d){this.a=d},
bIN:function bIN(){},
bIO:function bIO(d){this.a=d},
bIM:function bIM(d,e,f){this.a=d
this.b=e
this.c=f},
bIK:function bIK(d){this.a=d},
bIL:function bIL(d){this.a=d},
bIG:function bIG(){},
bIH:function bIH(d,e,f){this.a=d
this.b=e
this.c=f},
bJ2:function bJ2(){},
bJ3:function bJ3(d){this.a=d},
bIY:function bIY(d,e,f){this.a=d
this.b=e
this.c=f},
bIZ:function bIZ(d,e,f){this.a=d
this.b=e
this.c=f},
bJ_:function bJ_(d,e,f){this.a=d
this.b=e
this.c=f},
bJ0:function bJ0(){},
bJ1:function bJ1(d){this.a=d},
bIS:function bIS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIT:function bIT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIU:function bIU(d,e,f){this.a=d
this.b=e
this.c=f},
bIV:function bIV(d,e,f){this.a=d
this.b=e
this.c=f},
bIW:function bIW(){},
bIX:function bIX(d){this.a=d},
bJp:function bJp(){},
bJo:function bJo(d,e,f){this.a=d
this.b=e
this.c=f},
bJq:function bJq(){},
bJr:function bJr(){},
bII:function bII(d){this.a=d},
bIJ:function bIJ(d){this.a=d},
bJ6:function bJ6(){},
bJ7:function bJ7(){},
bJ8:function bJ8(){},
bJ9:function bJ9(){},
bJt:function bJt(){},
bJu:function bJu(){},
bJv:function bJv(){},
bJw:function bJw(){},
bJe:function bJe(){},
bJj:function bJj(d){this.a=d},
bJk:function bJk(d){this.a=d},
bJl:function bJl(d){this.a=d},
bJm:function bJm(d){this.a=d},
bJf:function bJf(d){this.a=d},
bJn:function bJn(){},
bJg:function bJg(d){this.a=d},
bJh:function bJh(){},
bJi:function bJi(d){this.a=d},
bIP:function bIP(d){this.a=d},
bIQ:function bIQ(d){this.a=d},
bIR:function bIR(d){this.a=d},
bJs:function bJs(d,e){this.a=d
this.b=e},
ecM(d,e,f){var w,v,u,t,s,r=J.w(e,"_dedupe"),q=r==null?null:J.a3(r)
if(q==null)q=""
r=A.a([],x.t)
for(w=d.length,v=q.length!==0,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
if(v){s=J.w(t,"_dedupe")
s=(s==null?null:J.a3(s))!==q}else s=!0
if(s)r.push(t)}r.push(e)
w=r.length
if(w>f)C.c.wR(r,0,w-f)
return r},
dTJ(d){var w,v,u,t,s,r,q,p,o=A.a([],x.t)
for(u=d.length,t=x.f,s=x.N,r=x.z,q=0;q<d.length;d.length===u||(0,A.I)(d),++q){w=d[q]
try{v=C.S.bx(0,w,null)
if(t.b(v))J.be(o,A.bQ(v,s,r))}catch(p){}}return o},
aqv(d,e){var w=0,v=A.l(x.H),u,t,s,r,q,p,o,n
var $async$aqv=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bl(),$async$aqv)
case 2:r=g
q=U.a3K()
w=3
return A.b(E.qc(r,d,q),$async$aqv)
case 3:p=g
o=r.f4(p)
n=B.dTJ(o==null?C.t:o)
o=A.c9(e,x.N,x.z)
if(q!=null)o.m(0,"user_id",q)
u=B.ecM(n,o,500)
o=A.a([],x.s)
for(t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)o.push(C.S.bi(u[s],null))
w=4
return A.b(r.aQ("StringList",p,o),$async$aqv)
case 4:return A.j(null,v)}})
return A.k($async$aqv,v)},
Mu(d,e,f){return B.eLG(d,e,f)},
eLG(a3,a4,a5){var w=0,v=A.l(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Mu=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$Mu)
case 3:e=a7
w=4
return A.b(E.qc(e,a3,a5),$async$Mu)
case 4:d=a7
a0=e.f4(d)
a1=B.dTJ(a0==null?C.t:a0)
if(a1.length===0){u=D.dxQ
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
if(i){J.be(r,o)
w=6
break}t=9
i=A.um(null,null,l,k)
i.v(0,o)
n=i
g=n
J.l5(g,"_dedupe")
m=g
w=12
return A.b(a4.$1(m),$async$Mu)
case 12:++q
t=2
w=11
break
case 9:t=8
a2=s.pop()
p=!0
J.be(r,o)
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
return A.b(e.H(0,d),$async$Mu)
case 16:w=14
break
case 15:n=A.a([],x.s)
for(a0=r,l=a0.length,j=0;j<a0.length;a0.length===l||(0,A.I)(a0),++j)n.push(C.S.bi(a0[j],null))
w=17
return A.b(e.aQ("StringList",d,n),$async$Mu)
case 17:case 14:u=new A.ajN(q,J.aq(r))
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mu,v)},
dVX(d,e,f){var w=A.ck(d,x.N)
w.v(0,e)
return w.d1(f)}},D,E,U,F,G,H,V,W
J=c[1]
A=c[0]
C=c[2]
I=c[737]
K=c[413]
L=c[370]
M=c[393]
N=c[228]
O=c[217]
P=c[801]
Q=c[758]
R=c[533]
S=c[575]
T=c[508]
B=a.updateHolder(c[192],B)
D=c[1003]
E=c[226]
U=c[229]
F=c[207]
G=c[210]
H=c[222]
V=c[704]
W=c[911]
B.afi.prototype={
K(){return new B.aHb()}}
B.aHb.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=B.dW5(i.a.c),f=B.dW5(i.a.d),e=g.length===0?"":C.c.gN(g),d=f.length===0?"":C.c.gN(f),a0=d.length!==0&&d.toLowerCase()!==e.toLowerCase(),a1=e.length===0
if(a1&&!a0&&i.a.w==null)return C.b5
w=x.N
v=A.dT([e.toLowerCase()],w)
if(a0)v.E(0,d.toLowerCase())
u=A.a([],x.s)
w=A.G(A.c3(g,1,h,A.a0(g).c),w)
C.c.v(w,A.c3(f,1,h,A.a0(f).c))
t=w.length
s=0
for(;s<w.length;w.length===t||(0,A.I)(w),++s){r=w[s]
if(v.k(0,r.toLowerCase()))continue
if(C.c.aO(u,new B.bXC(r)))continue
u.push(r)}q=new B.bXE(i)
w=i.a
v=w.e
t=x.W
w=A.aI(w.x,C.C,0.82)
w.toString
p=A.p(16)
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
j=A.p(8)
a1=i.d?"Mostrar menos":"Ver todos os temas e t\xf3picos (+"+a1+")"
l=A.d(a1,h,h,h,h,h,A.af(h,h,l.x,h,h,h,h,h,h,h,h,13,h,h,C.q,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
a1=A.aA(!1,j,!0,new A.B(R.kr,A.M(A.a([l,C.bA,O.a4m(D.bsR,C.aC,M.e5,i.d?0.5:0)],n),C.j,h,C.d,C.F,0,h,h),h),h,!0,h,h,h,h,new A.z(k+"-expandir",t),h,h,h,h,h,h,new B.bXD(i),h,h,h,h,h,h,h)
if(i.d){l=A.a([],n)
for(k=u.length,s=0;s<u.length;u.length===k||(0,A.I)(u),++s)l.push(new A.B(V.De,A.d("\u2022  "+u[s],h,h,h,h,h,W.TT,h,h,h),h))
l=new A.B(T.kp,A.x(l,C.n,h,C.d,C.e,0,C.i),h)}else l=Q.atB
C.c.v(m,A.a([a1,A.xe(C.aT,l,C.v,C.aC,C.hK,h)],n))}return A.r(h,A.x(m,C.n,h,C.d,C.e,0,C.i),C.h,h,h,new A.u(w,h,o,p,h,h,C.k),h,h,new A.z(v,t),h,D.b3p,h,h,1/0)}}
B.hk.prototype={
gmP(){var w=this
return w.a.length!==0&&w.b.length!==0&&w.c.a>=2&&w.d.length!==0}}
B.or.prototype={
gWy(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
B.JR.prototype={
gne(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
tb(d,e){return this.bLf(d,e)},
bLe(d){return this.tb(d,null)},
bLf(d,e){var w=0,v=A.l(x.Q),u,t=this,s
var $async$tb=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=t.gne()
if(s==null)throw A.y(A.aS(y.h))
u=s.h1(d,e,x.z).aF(0,C.dX)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$tb,v)},
JG(){var w=0,v=A.l(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$JG=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.tb("questoes_areas",A.a5(["_nivel",null,"_cargo_id",null],x.N,x.z)),$async$JG)
case 7:q=f.mO(e)
k=q
k=new A.aa(k,new B.bJa(),A.a0(k).i("aa<1,c>")).bE(0,new B.bJb())
k=A.ck(k,k.$ti.i("J.E"))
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
o=A.a1(h)
n=A.ak(h)
w=6
break
case 3:w=2
break
case 6:m=r.gne()
if(m==null){u=C.t
w=1
break}t=9
f=B
w=12
return A.b(m.a0("questoes").aD(0,"disciplina").bB(1000),$async$JG)
case 12:l=f.mO(e)
k=l
k=new A.aa(k,new B.bJc(),A.a0(k).i("aa<1,c>")).bE(0,new B.bJd())
k=A.ck(k,k.$ti.i("J.E"))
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
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$JG,v)},
bMV(d){var w=J.bO(d,new B.bJ5(A.au(x.N)))
w=A.G(w,w.$ti.i("J.E"))
return w},
bMr(d,e){var w
if(e.length===0)return!0
w=new A.aa(A.a([d.db,d.dx,d.w,d.z,d.Q],x.m),B.aqK(),x.C).a3(0," ").toLowerCase()
if(C.b.q(w).length===0)return!0
return C.c.aO(e,new B.bJ4(w))},
aBb(d,e,f){var w=this.bMV(d),v=A.a0(w).i("R<1>"),u=A.G(new A.R(w,new B.bIM(this,new B.bIN(),e),v),v.i("J.E"))
if(e.Q)C.c.nM(u,C.eV)
return f?A.c3(u,0,A.cx(e.y,"count",x.S),A.a0(u).c).bo(0):u},
bpL(d,e){return this.aBb(d,e,!0)},
xF(d,e){return this.bcQ(d,e)},
bcQ(a3,a4){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xF=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=a4.x
a0=A.h7(d,A.a0(d).c)
d=a4.a
if(d==="revisar")a0.E(0,"errei")
if(d==="novas"||a4.as)a0.E(0,"nao_resolvidas")
if(d==="favoritas")a0.E(0,"favoritas")
if(a0.a===0){u=r.bpL(a3,a4)
w=1
break}a2=J
w=3
return A.b(E.mR("questoes_favoritas_v1",null,null),$async$xF)
case 3:l=a2.tK(a6)
q=A.H(x.N,x.y)
p=r.gne()
d=p
if(d==null)k=null
else{d=d.gaM().e.a
d=d==null?null:d.r
k=d==null?null:d.a}o=k
w=a0.aO(0,new B.bIG())&&p!=null&&o!=null?4:5
break
case 4:t=7
a2=B
w=10
return A.b(p.a0("questoes_respostas").aD(0,"questao_id,acertou").a9("user_id",o).bB(1e4),$async$xF)
case 10:n=a2.mO(a6)
for(d=n,j=d.length,i=0;i<d.length;d.length===j||(0,A.I)(d),++i){m=d[i]
h=J.w(m,"questao_id")
h=h==null?null:C.b.q(J.a3(h))
if(h==null)h=""
if(!J.A(J.w(m,"acertou"),!0)){g=J.w(m,"acertou")
g=g==null?null:C.b.q(J.a3(g))
if(g==null)g=""
g=g.toLowerCase()==="true"}else g=!0
J.bo(q,h,g)}t=2
w=9
break
case 7:t=6
a1=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:d=r.aBb(a3,a4,!1)
j=A.a0(d).i("R<1>")
e=A.G(new A.R(d,new B.bIH(a0,l,q),j),j.i("J.E"))
u=A.c3(e,0,A.cx(a4.y,"count",x.S),A.a0(e).c).bo(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$xF,v)},
CC(){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$CC=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=B
w=3
return A.b(F.GI("questao"),$async$CC)
case 3:a5=a9
a6=J
w=4
return A.b(E.mR("questoes_favoritas_v1",null,null),$async$CC)
case 4:a6=a6.tK(a9)
a7=J
w=5
return A.b(E.mR("questoes_favoritas_excluidas_v1",null,null),$async$CC)
case 5:a0=a4.dVX(a5,a6,a7.tK(a9))
a1=A.G(a0,A.N(a0).c)
a2=r.gne()
if(a1.length===0||a2==null){u=D.rk
w=1
break}q=A.H(x.N,x.X)
a0=A.a0(a1),j=a0.c,a0=a0.i("lk<1>"),i=0
case 6:if(!(i<a1.length)){w=8
break}h=new A.lk(a1,i,null,a0)
h.uN(a1,i,null,j)
p=h.jx(0,100).bo(0)
g=0
case 9:if(!(g<2)){w=11
break}o=D.aea[g]
t=13
h=a2.a0(o).iI(0)
f=h.eF(h.eG("id","in.("+h.n5(p)+")"))
a4=B
w=16
return A.b(new A.kv(f.a,f.b,A.fV("supabase.postgrest"),h.$ti),$async$CC)
case 16:n=a4.mO(a9)
for(h=n,h=new A.aa(h,B.a3A(),A.a0(h).i("aa<1,hk>")).bE(0,new B.bJ2()),f=J.aj(h.a),h=new A.j8(f,h.b);h.t();){m=f.gC(f)
J.rq(q,m.a,new B.bJ3(m))}t=2
w=15
break
case 13:t=12
a3=s.pop()
l=A.a1(a3)
k=A.ak(a3)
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
return A.k($async$CC,v)},
bSo(d){var w,v=d.toLowerCase()
switch(v){case"cf88":w=D.cq5
break
case"cf":w=D.cq6
break
default:w=A.a([v],x.s)
break}return w},
a2H(d){return this.bI9(d)},
bI9(b0){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$a2H=A.h(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=r.gne()
if(a8==null)throw A.y(A.aS(y.h))
q=null
p=!1
j=x.X
o=A.H(x.N,j)
i=b0.ay,h=i!=null,g=b0.ch,f=g!=null,e=x.l,d=0
case 3:if(!(d<2)){w=5
break}a0=D.c1O[d]
a1=A.a([new B.bIY(a8,a0,b0)],e)
if(f&&g.length!==0)a1.push(new B.bIZ(a8,a0,b0))
if(h&&i.length!==0)a1.push(new B.bJ_(a8,a0,b0))
a2=a1.length,a3=0
case 6:if(!(a3<a1.length)){w=8
break}n=a1[a3]
t=10
w=13
return A.b(n.$0(),$async$a2H)
case 13:m=b2
p=!0
for(a4=J.bB(m,B.a3A(),j).bE(0,new B.bJ0()).gS(0),a5=new A.j8(a4,new B.bJ1(b0));a5.t();){l=a4.gC(0)
J.bo(o,l.a,l)}t=2
w=12
break
case 10:t=9
a9=s.pop()
k=A.a1(a9)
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
i=A.N(j).i("bp<2>")
a7=A.G(new A.bp(j,i),i.i("J.E"))
if(b0.Q)C.c.nM(a7,C.eV)
u=b0.z?a7:A.c3(a7,0,A.cx(b0.y,"count",x.S),A.a0(a7).c).bo(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a2H,v)},
a0g(d){return this.bqd(d)},
bqd(a8){var w=0,v=A.l(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$a0g=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gne()
if(a6==null)throw A.y(A.aS(y.h))
q=null
p=!1
j=x.G
o=A.H(x.N,j)
i=a8.y,h=x.l,g=0
case 3:if(!(g<3)){w=5
break}f=D.cHi[g]
e=A.a([],h)
i.toString
d=r.bSo(i)
a0=d.length
a1=0
for(;a1<d.length;d.length===a0||(0,A.I)(d),++a1){a2=d[a1]
C.c.v(e,A.a([new B.bIS(a6,f,a2,a8),new B.bIT(a6,f,a2,a8),new B.bIU(a6,f,a2)],h))}e.push(new B.bIV(a6,f,a8))
d=e.length,a1=0
case 6:if(!(a1<e.length)){w=8
break}n=e[a1]
t=10
w=13
return A.b(n.$0(),$async$a0g)
case 13:m=b0
p=!0
for(a0=J.bB(m,B.dLS(),j).bE(0,new B.bIW()).gS(0),a3=new A.j8(a0,new B.bIX(a8));a3.t();){l=a0.gC(0)
J.bo(o,l.a,l)}t=2
w=12
break
case 10:t=9
a7=s.pop()
k=A.a1(a7)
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
i=A.N(j).i("bp<2>")
a5=A.G(new A.bp(j,i),i.i("J.E"))
if(a8.w)C.c.nM(a5,C.eV)
u=A.c3(a5,0,A.cx(a8.r,"count",x.S),A.a0(a5).c).bo(0)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a0g,v)},
mE(d){return this.c8L(d)},
c8L(b2){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$mE=A.h(function(b3,b4){if(b3===1){s.push(b4)
w=t}for(;;)switch(w){case 0:if(b2.galC()){u=r.a2H(b2)
w=1
break}q=null
p=!1
d=b2.a
w=d==="favoritas"||C.c.k(b2.x,"favoritas")?3:4
break
case 3:w=5
return A.b(r.CC(),$async$mE)
case 5:a0=b4
w=6
return A.b(r.xF(a0,b2),$async$mE)
case 6:a1=b4
if(J.cf(a1)){u=a1
w=1
break}if(J.cf(a0)){u=D.rk
w=1
break}case 4:t=8
w=d==="revisar"?11:13
break
case 11:w=14
return A.b(r.tb("questoes_para_revisar",A.a5(["_limit",b2.y],x.N,x.z)),$async$mE)
case 14:a2=b4
w=12
break
case 13:w=b2.gbV0()?15:17
break
case 15:d=b2.w
if(d.length===0)d=null
a3=b2.c
if(a3.length===0)a3=null
a4=b2.d
if(a4.length===0)a4=null
a5=b2.e
if(J.bF(a5))a5=null
a6=b2.f
if(a6.length===0)a6=null
a7=b2.r
w=18
return A.b(r.tb("questoes_filtrar",A.a5(["_segmentos",d,"_disciplinas",a3,"_materias",a4,"_assuntos",a5,"_anos",a6,"_bancas",a7.length===0?null:a7],x.N,x.z)),$async$mE)
case 18:d=b4
a2=d
w=16
break
case 17:d=b2.as||d==="novas"
w=19
return A.b(r.tb("questoes_sortear",A.a5(["_nivel",null,"_area",b2.b,"_cargo_id",null,"_limit",b2.y,"_excluir_respondidas",d],x.N,x.z)),$async$mE)
case 19:d=b4
a2=d
case 16:case 12:o=a2
d=B.mO(o)
d=new A.aa(d,B.a3A(),A.a0(d).i("aa<1,hk>")).bE(0,new B.bJp())
d=A.G(d,d.$ti.i("J.E"))
w=20
return A.b(r.xF(d,b2),$async$mE)
case 20:n=b4
if(J.cf(n)){u=n
w=1
break}t=2
w=10
break
case 8:t=7
a9=s.pop()
m=A.a1(a9)
q=m
w=10
break
case 7:w=2
break
case 10:l=r.gne()
w=l!=null?21:22
break
case 21:t=24
d=b2.y
k=b2.x.length===0?Math.max(d*4,100):Math.max(d*20,1000)
j=new B.bJo(l,b2,k)
w=27
return A.b(j.$0(),$async$mE)
case 27:i=b4
p=!0
d=J.bB(i,B.a3A(),x.X).bE(0,new B.bJq())
d=A.G(d,d.$ti.i("J.E"))
w=28
return A.b(r.xF(d,b2),$async$mE)
case 28:h=b4
if(J.cf(h)){u=h
w=1
break}t=2
w=26
break
case 24:t=23
b0=s.pop()
g=A.a1(b0)
q=g
w=26
break
case 23:w=2
break
case 26:t=30
d=A.a5(["tipo","pergunta"],x.N,x.K)
a3=b2.y
w=33
return A.b(G.Mo("aprender_blocos",!1,d,b2.x.length===0?Math.max(a3*4,100):Math.max(a3*20,1000),null,"id,payload,resposta_correta"),$async$mE)
case 33:f=b4
d=J.bB(f,B.a3A(),x.X).bE(0,new B.bJr())
d=A.G(d,d.$ti.i("J.E"))
w=34
return A.b(r.xF(d,b2),$async$mE)
case 34:e=b4
if(J.cf(e)){u=e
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
case 32:case 22:if(p){u=D.rk
w=1
break}if(q!=null)throw A.y(q)
u=D.rk
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$mE,v)},
CE(d,e,f){return this.bpG(d,e,f)},
bpG(d,e,f){var w=0,v=A.l(x.H),u
var $async$CE=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:u=A.c9(e,x.N,x.z)
u.m(0,"_dedupe",f)
w=2
return A.b(B.aqv(d,u),$async$CE)
case 2:return A.j(null,v)}})
return A.k($async$CE,v)},
Hh(d,e){return this.bnr(d,e)},
bnr(d,e){var w=0,v=A.l(x.H)
var $async$Hh=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(B.Mu("questoes_respostas_fila_v1",new B.bII(d),e),$async$Hh)
case 2:w=3
return A.b(B.Mu("flashcards_progresso_fila_v1",new B.bIJ(d),e),$async$Hh)
case 3:return A.j(null,v)}})
return A.k($async$Hh,v)},
wO(d,e,f,g){return this.c9i(d,e,f,g)},
c9i(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$wO=A.h(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=r.gne()
j=k
if(j==null)o=null
else{j=j.gaM().e.a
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
return A.b(r.CE("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$wO)
case 5:w=1
break
case 4:t=7
w=10
return A.b(r.Hh(k,q.a),$async$wO)
case 10:w=11
return A.b(k.a0("questoes_respostas").eu(0,p),$async$wO)
case 11:j=f?1:0
m=d.e
w=12
return A.b(F.Ue(n,j,"questoes",m==null?"":m,1),$async$wO)
case 12:w=13
return A.b(H.zt("questoes",n,C.m.ah(g,1000)),$async$wO)
case 13:t=2
w=9
break
case 7:t=6
i=s.pop()
w=14
return A.b(r.CE("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$wO)
case 14:w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$wO,v)},
SX(){var w=0,v=A.l(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$SX=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.bLe("flashcards_resumo_areas"),$async$SX)
case 7:q=f.mO(e)
k=q
k=new A.aa(k,new B.bJ6(),A.a0(k).i("aa<1,c>")).bE(0,new B.bJ7())
k=A.ck(k,k.$ti.i("J.E"))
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
o=A.a1(h)
n=A.ak(h)
w=6
break
case 3:w=2
break
case 6:m=r.gne()
if(m==null){u=C.t
w=1
break}t=9
f=B
w=12
return A.b(m.a0("flashcards_areas").aD(0,"area").bB(200),$async$SX)
case 12:l=f.mO(e)
k=l
k=new A.aa(k,new B.bJ8(),A.a0(k).i("aa<1,c>")).bE(0,new B.bJ9())
k=A.ck(k,k.$ti.i("J.E"))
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
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$SX,v)},
Wc(d){return this.caG(d)},
caG(d){var w=0,v=A.l(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Wc=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.tb("flashcards_temas",A.a5(["_area",d],x.N,x.z)),$async$Wc)
case 7:q=f.mO(a0)
k=q
k=new A.aa(k,new B.bJt(),A.a0(k).i("aa<1,c>")).bE(0,new B.bJu())
k=A.ck(k,k.$ti.i("J.E"))
j=A.G(k,A.N(k).c)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a1(h)
n=A.ak(h)
w=6
break
case 3:w=2
break
case 6:m=r.gne()
if(m==null){u=C.t
w=1
break}t=9
k=m.a0("flashcards_cards").aD(0,"tema")
f=B
w=12
return A.b(A.jx(k.eF(k.eG("area","ilike."+("%"+d+"%"))),k.$ti.c).bB(1e4),$async$Wc)
case 12:l=f.mO(a0)
k=l
k=new A.aa(k,new B.bJv(),A.a0(k).i("aa<1,c>")).bE(0,new B.bJw())
k=A.ck(k,k.$ti.i("J.E"))
k=A.G(k,A.N(k).c)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Wc,v)},
DE(d,e,f){return this.bWL(d,e,f)},
bWJ(){return this.DE(null,null,null)},
bWK(d){return this.DE(null,d,null)},
bWL(c4,c5,c6){var w=0,v=A.l(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$DE=A.h(function(c7,c8){if(c7===1){s.push(c8)
w=t}for(;;)switch(w){case 0:t=4
f=x.N
e=x.z
w=7
return A.b(r.tb("flashcards_filtro_counts",A.a5(["_segmento",c6,"_area",c4,"_materia",c5],f,e)),$async$DE)
case 7:q=c8
d=x.f
if(d.b(q))a0=A.bQ(q,f,e)
else a0=x.j.b(q)&&J.cf(q)&&d.b(J.eK(q))?A.bQ(d.a(J.eK(q)),f,e):C.bH
p=a0
if(J.cf(p)){u=p
w=1
break}t=2
w=6
break
case 4:t=3
c1=s.pop()
o=A.a1(c1)
n=A.ak(c1)
w=6
break
case 3:w=2
break
case 6:m=r.gne()
if(m==null){u=C.bH
w=1
break}l=A.a([],x.t)
t=9
k=0,f=c4!=null
case 12:if(!(k<1e4)){w=14
break}j=m.a0("flashcards_cards").aD(0,"area,tema,subtema,lei_slug,tipo")
if(f)j=j.a9("area",c4)
e=J.dYB(j,"id").jw(k,k+999).aF(0,C.fa)
c3=B
w=15
return A.b(e,$async$DE)
case 15:i=c3.mO(c8)
J.e9(l,i)
if(J.aq(i)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:t=2
w=11
break
case 9:t=8
c2=s.pop()
h=A.a1(c2)
g=A.ak(c2)
u=C.bH
w=1
break
w=11
break
case 8:w=2
break
case 11:a2=new B.bJe()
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
return A.k($async$DE,v)},
Ej(d){return this.c0O(d)},
c0O(b9){var w=0,v=A.l(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$Ej=A.h(function(c0,c1){if(c0===1){s.push(c1)
w=t}for(;;)switch(w){case 0:if(b9.galC()){u=r.a0g(b9)
w=1
break}q=null
p=!1
o=new B.bJj(b9)
t=4
a1=b9.c
a1=a1==null?null:A.a([a1],x.m)
a2=b9.guo().length===0?null:b9.guo()
a3=b9.r
a4=b9.x
if(a4.length===0)a4=null
w=7
return A.b(r.tb("flashcards_sessao",A.a5(["_areas",a1,"_temas",a2,"_modo",b9.a,"_deck_id",null,"_limit",a3,"_tipos",a4],x.N,x.z)),$async$Ej)
case 7:n=c1
a4=B.mO(n)
a4=new A.aa(a4,B.dLS(),A.a0(a4).i("aa<1,or>")).bE(0,new B.bJf(o))
a5=A.G(a4,a4.$ti.i("J.E"))
m=a5
if(b9.w)J.b04(m,C.eV)
if(J.aq(m)!==0){a1=m
a1=A.c3(a1,0,A.cx(a3,"count",x.S),A.a0(a1).c).bo(0)
u=a1
w=1
break}t=2
w=6
break
case 4:t=3
b5=s.pop()
l=A.a1(b5)
q=l
w=6
break
case 3:w=2
break
case 6:k=r.gne()
w=k!=null?8:9
break
case 8:j=new B.bJn()
a1=b9.w,a2=b9.a,a3=b9.r,a4=a3*10,a7=b9.b,a8=a7==="materias",a7=a7==="lei_artigo",a9=b9.f,b0=b9.c,b1=b0!=null,b2=0
case 10:if(!(b2<3)){w=12
break}i=D.cCC[b2]
t=14
h=k.a0("flashcards_cards").aD(0,i)
if(b1){b3=h
b4=b3.eF(b3.eG("area","ilike."+("%"+A.n(j.$1(b0))+"%")))
h=new A.kv(b4.a,b4.b,A.fV("supabase.postgrest"),b3.$ti)}if(b9.guo().length===1)h=h.a9("tema",C.c.gN(b9.guo()))
else if(b9.guo().length>1){b3=h
b4=b3.eF(b3.eG("tema","in.("+b3.n5(b9.guo())+")"))
h=new A.kv(b4.a,b4.b,A.fV("supabase.postgrest"),b3.$ti)}if(a9.length!==0){b3=h
b4=b3.eF(b3.eG("subtema","in.("+b3.n5(a9)+")"))
h=new A.kv(b4.a,b4.b,A.fV("supabase.postgrest"),b3.$ti)}if(a7)h=h.r1("lei_slug","is",null)
else if(a8){b3=h
b4=b3.eF(b3.eG("lei_slug","is.null"))
h=new A.kv(b4.a,b4.b,A.fV("supabase.postgrest"),b3.$ti)}b3=h.bB(Math.max(a4,500))
b8=B
w=17
return A.b(b3,$async$Ej)
case 17:g=b8.mO(c1)
p=!0
b3=g
b3=new A.aa(b3,B.dLS(),A.a0(b3).i("aa<1,or>")).bE(0,new B.bJg(o))
m=A.G(b3,b3.$ti.i("J.E"))
f=m
w=18
return A.b(r.a0a(k,f,a2),$async$Ej)
case 18:f=c1
if(a1){b3=f
J.b04(b3,C.eV)}if(J.cf(f)){b3=J.od(f,a3).bo(0)
u=b3
w=1
break}w=12
break
t=2
w=16
break
case 14:t=13
b6=s.pop()
e=A.a1(b6)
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
return A.b(G.Mo("aprender_blocos",!1,A.a5(["tipo","flashcard"],x.N,x.K),Math.max(a3*3,100),null,"id,payload"),$async$Ej)
case 23:d=c1
a2=J.bB(d,B.dLS(),x.G).bE(0,new B.bJh())
m=A.G(a2,a2.$ti.i("J.E"))
a0=m
if(b1){a2=a0
a4=A.a0(a2).i("R<1>")
m=A.G(new A.R(a2,new B.bJi(b9),a4),a4.i("J.E"))
a0=m}a2=a0
a4=A.a0(a2).i("R<1>")
m=A.G(new A.R(a2,o,a4),a4.i("J.E"))
a0=m
if(a1){a1=a0
J.b04(a1,C.eV)}if(J.aq(a0)!==0){a1=a0
a1=A.c3(a1,0,A.cx(a3,"count",x.S),A.a0(a1).c).bo(0)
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
case 22:case 9:if(p){u=D.PS
w=1
break}if(q!=null)throw A.y(q)
u=D.PS
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ej,v)},
a0a(d,e,f){return this.bpM(d,e,f)},
bpM(a1,a2,a3){var w=0,v=A.l(x.w),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$a0a=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:if(a2.length===0||!D.dLO.k(0,a3)){u=a2
w=1
break}j=a1.gaM().e.a
r=j==null?null:j.r
if(r==null){u=a2
w=1
break}t=4
a0=B
w=7
return A.b(a1.a0("flashcards_progresso").aD(0,"card_id,status").a9("user_id",r.a).bB(1e4),$async$a0a)
case 7:q=a0.mO(a5)
j=x.N
p=A.H(j,j)
for(j=q,i=j.length,h=0;h<j.length;j.length===i||(0,A.I)(j),++h){o=j[h]
g=J.w(o,"card_id")
g=g==null?null:C.b.q(J.a3(g))
if(g==null)g=""
f=J.w(o,"status")
f=f==null?null:C.b.q(J.a3(f))
if(f==null)f=""
J.bo(p,g,f)}n=p
m=null
p=A.a0(a2).i("R<1>")
switch(a3){case"revisar":p=A.G(new A.R(a2,new B.bIP(n),p),p.i("J.E"))
m=p
break
case"compreendidos":p=A.G(new A.R(a2,new B.bIQ(n),p),p.i("J.E"))
m=p
break
default:p=A.G(new A.R(a2,new B.bIR(n),p),p.i("J.E"))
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
l=A.a1(d)
k=A.ak(d)
u=a2
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a0a,v)},
Np(d,e){return this.bb2(d,e)},
bb2(d,e){var w=0,v=A.l(x.P),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Np=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$Np)
case 3:j=a1
i=x.N
h=x.z
g=A.H(i,h)
try{t=A.bh(J.w(j.a,"flashcards_revisao_espacada_v1"))
if(t!=null)g=A.bQ(x.f.a(C.S.bx(0,t,null)),i,h)}catch(f){s=A.a1(f)
r=A.ak(f)}p=d.a
o=x.f
n=o.b(J.w(g,p))?A.bQ(o.a(J.w(g,p)),i,h):C.bH
h=e==="compreendido"
if(h){o=n.h(0,"repeticoes")
o=typeof o=="number"?C.l.a8(o):A.b7(B.ct(o),null)
m=(o==null?0:o)+1}else m=0
l=h?D.cfU[Math.min(m-1,5)]:1
k=A.a5(["intervalo_dias",l,"repeticoes",m,"proxima_revisao_em",new A.aL(Date.now(),0,!1).cS().eE(A.cy(l,0,0,0,0).a).c4()],i,x.K)
J.bo(g,p,k)
w=4
return A.b(j.aQ("String","flashcards_revisao_espacada_v1",C.S.bi(g,null)),$async$Np)
case 4:u=k
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Np,v)},
rb(d,e){return this.c9h(d,e)},
c9h(d,a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$rb=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=r.gne()
g=h
if(g==null)m=null
else{g=g.gaM().e.a
m=g==null?null:g.r}q=m
g=x.N
l=A.H(g,x.T)
k=d.a
l.m(0,"card_id",k)
j=d.d
l.m(0,"area",j)
l.m(0,"tema",d.e)
l.m(0,"status",a0)
l.m(0,"ultima_resposta_em",new A.aL(Date.now(),0,!1).cS().c4())
if(q!=null)l.m(0,"user_id",q.a)
p=l
w=h==null||q==null?3:4
break
case 3:w=5
return A.b(r.CE("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rb)
case 5:w=1
break
case 4:w=6
return A.b(r.Np(d,a0),$async$rb)
case 6:o=a2
t=8
w=11
return A.b(r.Hh(h,q.a),$async$rb)
case 11:t=13
l=h.a0("flashcards_progresso")
n=A.c9(p,g,x.z)
J.e9(n,o)
w=16
return A.b(l.hc(n,"user_id,card_id"),$async$rb)
case 16:t=8
w=15
break
case 13:t=12
f=s.pop()
w=17
return A.b(h.a0("flashcards_progresso").hc(p,"user_id,card_id"),$async$rb)
case 17:w=15
break
case 12:w=8
break
case 15:n=a0==="compreendido"?1:0
w=18
return A.b(F.Ue(k,n,"flashcards",j==null?"":j,1),$async$rb)
case 18:w=19
return A.b(H.zt("flashcards",k,0),$async$rb)
case 19:t=2
w=10
break
case 8:t=7
e=s.pop()
w=20
return A.b(r.CE("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rb)
case 20:w=10
break
case 7:w=2
break
case 10:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rb,v)},
AI(d,e,f,g){return this.aYV(d,e,f,g)},
aYU(d,e){return this.AI(d,e,"#8B5CF6","Caderno personalizado")},
aYV(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$AI=A.h(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$AI)
case 3:k=a0
j=k.f4("questoes_cadernos_locais_v1")
if(j==null)j=A.a([],x.s)
o=C.c.aO(j,new B.bJs(d,C.S.bi(e.aE(),null)))
w=!o?4:5
break
case 4:C.c.E(j,C.S.bi(A.a5(["id","local-"+Date.now(),"nome",C.b.q(d),"descricao",g,"cor",f,"filtros",e.aE(),"created_at",new A.aL(Date.now(),0,!1).cS().c4()],x.N,x.K),null))
w=6
return A.b(k.aQ("StringList","questoes_cadernos_locais_v1",j),$async$AI)
case 6:case 5:q=r.gne()
n=q
if(n==null)m=null
else{n=n.gaM().e.a
m=n==null?null:n.r}p=m
if(q==null||p==null||o){w=1
break}t=8
w=11
return A.b(q.a0("questoes_cadernos").eu(0,A.a5(["user_id",p.a,"nome",C.b.q(d),"descricao",g,"cor",f,"icone","notebook","filtros",e.aE(),"total_estimado",e.y],x.N,x.K)),$async$AI)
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
return A.k($async$AI,v)}}
var z=a.updateTypes(["C(or)","C(hk)","a9<V<c,@>>({area:c?,materia:c?,segmento:c?})","hk()","c(Q?)","hk(V<c,@>)","or(V<c,@>)"])
B.bXC.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.bXE.prototype={
$2(d,e){var w=null
return new A.B(P.Md,new N.jv(A.Bl(C.cl,w,w,w,C.e1,w,w,!0,w,A.bz(A.a([A.bz(w,w,w,w,w,w,w,w,w,A.af(w,w,this.a.a.x,w,w,w,w,w,w,w,w,11,w,w,C.q,w,w,!0,w,1.2,w,w,w,w,w,w),d+"  "),A.bz(w,w,w,w,w,w,w,w,w,K.ef,e)],x.R),w,w,w,w,w,w,w,w,D.e1B,w),C.ag,w,w,C.aR,C.bN),w),w)},
$S:1584}
B.bXD.prototype={
$0(){var w=this.a
return w.l(new B.bXB(w))},
$S:0}
B.bXB.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.dAm.prototype={
$1(d){return A.bQ(d,x.N,x.z)},
$S:45}
B.dML.prototype={
$1(d){return C.c.aO(d,C.b.gdM(this.a))},
$S:187}
B.bwl.prototype={
$2(d,e){if(B.ct(e).length!==0)this.a.m(0,B.ct(d).toLowerCase()[0],B.ct(e))},
$S:190}
B.beq.prototype={
$2(d,e){var w,v=this.a,u=J.P(v),t=u.h(v,d)
if(t==null)v=e==null?null:u.h(v,e)
else v=t
if(v==null)v=this.b.h(0,d)
if(v==null)v=e==null?null:this.b.h(0,e)
w=B.ct(v)
return w.length===0?null:w},
$1(d){return this.$2(d,null)},
$S:1585}
B.bJa.prototype={
$1(d){var w=J.P(d),v=w.h(d,"area")
return B.ct(v==null?w.h(d,"disciplina"):v)},
$S:64}
B.bJb.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJc.prototype={
$1(d){return B.ct(J.w(d,"disciplina"))},
$S:64}
B.bJd.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJ5.prototype={
$1(d){var w=d.a
return w.length===0||this.a.E(0,w)},
$S:z+1}
B.bJ4.prototype={
$1(d){return B.dWt(this.a,d)},
$S:1}
B.bIN.prototype={
$2(d,e){return d.length===0||C.c.aO(d,new B.bIO(e))},
$S:1586}
B.bIO.prototype={
$1(d){return C.b.k(B.ct(this.a).toLowerCase(),d.toLowerCase())},
$S:1}
B.bIM.prototype={
$1(d){var w,v,u=this.b,t=this.c,s=d.e,r=!1
if(u.$2(t.c,s)){w=t.d
if(w.length===0||C.c.aO(w,new B.bIK(d))){w=t.e
v=J.P(w)
if(v.gad(w)||v.aO(w,new B.bIL(d)))if(u.$2(t.r,d.y)){u=t.f
if(u.length===0||C.c.k(u,d.x))if(this.a.bMr(d,t.w)){u=t.b
u=u==null||C.b.k(B.ct(s).toLowerCase(),u.toLowerCase())}else u=r
else u=r}else u=r
else u=r}else u=r}else u=r
return u},
$S:z+1}
B.bIK.prototype={
$1(d){return B.ct(this.a.r).toLowerCase()===d.toLowerCase()},
$S:1}
B.bIL.prototype={
$1(d){return B.ct(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bIG.prototype={
$1(d){return D.dLn.k(0,d)},
$S:1}
B.bIH.prototype={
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
B.bJ2.prototype={
$1(d){return d.gmP()},
$S:z+1}
B.bJ3.prototype={
$0(){return this.a},
$S:z+3}
B.bIY.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("questoes").aD(0,t.b)
r=B
w=3
return A.b(A.jx(s.eF(s.eG("base_legal","ilike."+("%art%"+A.n(t.c.ax)+"%"))),s.$ti.c).bB(2000),$async$$0)
case 3:u=r.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bIZ.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("questoes").aD(0,t.b)
r=t.c
s=A.jx(s.eF(s.eG("disciplina","ilike."+("%"+A.n(r.ch)+"%"))),s.$ti.c)
q=B
w=3
return A.b(A.jx(s.eF(s.eG("base_legal","ilike."+("%art%"+A.n(r.ax)+"%"))),s.$ti.c).bB(2000),$async$$0)
case 3:u=q.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bJ_.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("questoes").aD(0,t.b)
r=B
w=3
return A.b(A.jx(s.eF(s.eG("base_legal","ilike."+("%"+A.n(t.c.ay)+"%"))),s.$ti.c).bB(2000),$async$$0)
case 3:u=r.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bJ0.prototype={
$1(d){return d.gmP()},
$S:z+1}
B.bJ1.prototype={
$1(d){var w,v=this.a,u=v.at
u.toString
w=v.ax
w.toString
return B.eQ2(d,w,v.ay,u,v.ch)},
$S:z+1}
B.bIS.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("flashcards_cards").aD(0,t.b).a9("lei_slug",t.c)
r=t.d.z
r.toString
q=B
w=3
return A.b(s.a9("artigo_numero",r).bB(500),$async$$0)
case 3:u=q.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bIT.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=B
w=3
return A.b(t.a.a0("flashcards_cards").aD(0,t.b).a9("lei_slug",t.c).a9("artigo_numero",A.n(t.d.z)).bB(500),$async$$0)
case 3:u=s.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bIU.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=B
w=3
return A.b(t.a.a0("flashcards_cards").aD(0,t.b).a9("lei_slug",t.c).bB(2000),$async$$0)
case 3:u=s.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bIV.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a.a0("flashcards_cards").aD(0,t.b)
r=B
w=3
return A.b(A.jx(s.eF(s.eG("base_legal","ilike."+("%art%"+A.n(t.c.z)+"%"))),s.$ti.c).bB(2000),$async$$0)
case 3:u=r.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bIW.prototype={
$1(d){return d.gWy()},
$S:z+0}
B.bIX.prototype={
$1(d){var w,v=this.a,u=v.y
u.toString
w=v.z
w.toString
return B.eMf(d,w,v.Q,u)},
$S:z+0}
B.bJp.prototype={
$1(d){return d.gmP()},
$S:z+1}
B.bJo.prototype={
$0(){var w=0,v=A.l(x.p),u,t=this,s,r,q,p,o
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.a.a0("questoes").aD(0,y.d)
q=t.b
p=q.b
if(p!=null){s=r
r=A.jx(s.eF(s.eG("disciplina","ilike."+("%"+p+"%"))),s.$ti.c)}p=q.c
s=p.length
if(s===1){s=r
r=A.jx(s.eF(s.eG("disciplina","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.j3("disciplina",p)
p=q.d
if(p.length!==0)r=r.j3("tema_central",p)
p=q.e
if(J.cf(p))r=r.j3("assunto",p)
p=q.r
s=p.length
if(s===1){s=r
r=A.jx(s.eF(s.eG("banca","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.j3("banca",p)
q=q.f
if(q.length!==0)r=r.j3("ano",q)
q=r.bB(t.c)
o=B
w=3
return A.b(q,$async$$0)
case 3:u=o.mO(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:55}
B.bJq.prototype={
$1(d){return d.gmP()},
$S:z+1}
B.bJr.prototype={
$1(d){return d.gmP()},
$S:z+1}
B.bII.prototype={
$1(d){return this.a.a0("questoes_respostas").eu(0,d)},
$S:614}
B.bIJ.prototype={
$1(d){return this.a.a0("flashcards_progresso").hc(d,"user_id,card_id")},
$S:614}
B.bJ6.prototype={
$1(d){return B.ct(J.w(d,"area"))},
$S:64}
B.bJ7.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJ8.prototype={
$1(d){return B.ct(J.w(d,"area"))},
$S:64}
B.bJ9.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJt.prototype={
$1(d){return B.ct(J.w(d,"tema"))},
$S:64}
B.bJu.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJv.prototype={
$1(d){return B.ct(J.w(d,"tema"))},
$S:64}
B.bJw.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJe.prototype={
$2(d,e){var w=B.ct(J.w(d,"lei_slug")).length===0,v=!w
switch(e){case"lei_artigo":w=v
break
case"materias":break
default:w=!0
break}return w},
$S:1588}
B.bJj.prototype={
$1(d){var w,v,u,t=B.ct(d.e),s=this.a,r=s.guo().length===0||C.c.aO(s.guo(),new B.bJk(t.toLowerCase()))
t=s.f
w=t.length===0||C.c.aO(t,new B.bJl(d))
switch(s.b){case"lei_artigo":t=B.ct(d.Q).length!==0
break
case"materias":t=B.ct(d.Q).length===0
break
default:t=!0
break}v=B.ct(d.ay)
s=s.x
u=s.length===0||C.c.aO(s,new B.bJm(v.toLowerCase()))
return r&&w&&t&&u},
$S:z+0}
B.bJk.prototype={
$1(d){var w=d.toLowerCase(),v=this.a
return C.b.k(v,w)||C.b.k(w,v)},
$S:1}
B.bJl.prototype={
$1(d){return B.ct(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bJm.prototype={
$1(d){return C.b.k(this.a,d.toLowerCase())},
$S:1}
B.bJf.prototype={
$1(d){return d.gWy()&&this.a.$1(d)},
$S:z+0}
B.bJn.prototype={
$1(d){var w=A.a6(d,"\\","\\\\")
w=A.a6(w,"%","\\%")
return A.a6(w,"_","\\_")},
$S:7}
B.bJg.prototype={
$1(d){return d.gWy()&&this.a.$1(d)},
$S:z+0}
B.bJh.prototype={
$1(d){return d.gWy()},
$S:z+0}
B.bJi.prototype={
$1(d){return C.b.k(B.ct(d.d).toLowerCase(),this.a.c.toLowerCase())},
$S:z+0}
B.bIP.prototype={
$1(d){return this.a.h(0,d.a)==="revisar"},
$S:z+0}
B.bIQ.prototype={
$1(d){return this.a.h(0,d.a)==="compreendido"},
$S:z+0}
B.bIR.prototype={
$1(d){return!this.a.V(0,d.a)},
$S:z+0}
B.bJs.prototype={
$1(d){var w,v,u
try{w=A.bQ(x.f.a(C.S.bx(0,d,null)),x.N,x.z)
v=B.ct(J.w(w,"nome")).toLowerCase()===C.b.q(this.a).toLowerCase()&&C.S.bi(J.w(w,"filtros"),null)===this.b
return v}catch(u){return!1}},
$S:1};(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff
w(B,"aqK","ct",4)
w(B,"a3A","etx",5)
w(B,"dLS","epv",6)
v(B.JR.prototype,"gbWI",0,0,null,["$3$area$materia$segmento","$0","$1$materia"],["DE","bWJ","bWK"],2,0,0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.afi,A.Y)
w(B.aHb,A.a7)
v(A.c0,[B.bXC,B.dAm,B.dML,B.beq,B.bJa,B.bJb,B.bJc,B.bJd,B.bJ5,B.bJ4,B.bIO,B.bIM,B.bIK,B.bIL,B.bIG,B.bIH,B.bJ2,B.bJ0,B.bJ1,B.bIW,B.bIX,B.bJp,B.bJq,B.bJr,B.bII,B.bIJ,B.bJ6,B.bJ7,B.bJ8,B.bJ9,B.bJt,B.bJu,B.bJv,B.bJw,B.bJj,B.bJk,B.bJl,B.bJm,B.bJf,B.bJn,B.bJg,B.bJh,B.bJi,B.bIP,B.bIQ,B.bIR,B.bJs])
v(A.cM,[B.bXE,B.bwl,B.bIN,B.bJe])
v(A.cm,[B.bXD,B.bXB,B.bJ3,B.bIY,B.bIZ,B.bJ_,B.bIS,B.bIT,B.bIU,B.bIV,B.bJo])
v(A.Q,[B.hk,B.or,B.JR])})()
A.bE(b.typeUniverse,JSON.parse('{"afi":{"Y":[],"m":[]},"aHb":{"a7":["afi"]}}'))
var y={h:"Chave publica nao configurada nesta build.",d:"id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal"}
var x=(function rtii(){var w=A.K
return{M:w("c5<c>"),G:w("or"),R:w("q<fT>"),t:w("q<V<c,@>>"),B:w("q<IE>"),O:w("q<hk>"),s:w("q<c>"),D:w("q<m>"),m:w("q<c?>"),l:w("q<a9<L<V<c,@>>>()>"),w:w("L<or>"),p:w("L<V<c,@>>"),b:w("L<hk>"),a:w("L<c>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),C:w("aa<c?,c>"),K:w("Q"),X:w("hk"),k:w("+enviados,restantes(o,o)"),N:w("c"),W:w("z<c>"),y:w("C"),z:w("@"),S:w("o"),Q:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.C3=new A.F(1,0.7803921568627451,0.7019607843137254,1,C.p)
D.b3p=new A.O(14,11,14,6)
D.bsR=new A.a4(L.oV,18,D.C3,null,null,null)
D.c1O=w(["id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal,lei_slug,artigo_numero,lei_nome",y.d],x.s)
D.cfU=w([1,3,7,15,30,60],A.K("q<o>"))
D.cq5=w(["cf88","cf"],x.s)
D.cq6=w(["cf","cf88"],x.s)
D.PS=w([],A.K("q<or>"))
D.rk=w([],x.O)
D.cCC=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug","id,area,tema,subtema,pergunta,resposta"],x.s)
D.cHi=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,artigo_numero"],x.s)
D.aea=w(["questoes","aprender_blocos"],x.s)
D.d7K={cf:0,cf88:1,constituicaofederal:2,codigopenal:3,codigocivil:4}
D.akE=new A.a2(D.d7K,["cf88","cf","cf88","cp","cc"],A.K("a2<c,c>"))
D.d6o={cp:0,cf88:1,cf:2,cc:3,cpc:4,cpp:5,clt:6,cdc:7,eca:8,ctn:9}
D.c7J=w(["codigo penal","decreto-lei 2.848","decreto lei 2848"],x.s)
D.a7m=w(["constituicao federal","constituicao de 1988","cf/88","cf 88"],x.s)
D.clz=w(["codigo civil","lei 10.406","lei 10406"],x.s)
D.cri=w(["codigo de processo civil","lei 13.105","lei 13105"],x.s)
D.ccM=w(["codigo de processo penal","decreto-lei 3.689","decreto lei 3689"],x.s)
D.ccG=w(["consolidacao das leis do trabalho","decreto-lei 5.452"],x.s)
D.czR=w(["codigo de defesa do consumidor","lei 8.078","lei 8078"],x.s)
D.ciD=w(["estatuto da crianca e do adolescente","lei 8.069","lei 8069"],x.s)
D.ckB=w(["codigo tributario nacional","lei 5.172","lei 5172"],x.s)
D.cV_=new A.a2(D.d6o,[D.c7J,D.a7m,D.a7m,D.clz,D.cri,D.ccM,D.ccG,D.czR,D.ciD,D.ckB],A.K("a2<c,L<c>>"))
D.dxQ=new A.ajN(0,0)
D.d98={nao_resolvidas:0,resolvidas:1,acertei:2,errei:3}
D.dLn=new A.c5(D.d98,4,x.M)
D.d7d={revisar:0,compreendidos:1,novos:2,novo:3}
D.dLO=new A.c5(D.d7d,4,x.M)
D.avb=new A.t(!0,null,null,null,null,null,26,C.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1B=new A.t(!0,null,null,null,null,null,null,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ax1=new A.E("Filtro avan\xe7ado",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["mljLP4AeejKemzJ1n0NJJ+oakEU="]=a.current})($__dart_deferred_initializers__);