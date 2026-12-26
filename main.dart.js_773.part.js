((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,O,P,Q,R,S,T,B={
emh(d,e,f,g,h,i,j){return new B.aim(i,j,d,g,h,f,e,null)},
ean(d){var w,v,u,t,s,r,q,p=A.U("(^|[\\s;:])([1-9]\\d?)[.)]\\s+(?=[A-Z\xc1\xc0\xc2\xc3\xc9\xca\xcd\xd3\xd4\xd5\xda\xc7])",!0,!1,!1,!1).hd(0,d),o=A.I(p,A.N(p).i("L.E"))
if(o.length<2)return d
w=A.a([],x.B)
for(p=o.length,v=1,u=0;u<o.length;o.length===p||(0,A.J)(o),++u){t=o[u]
s=t.b[2]
s.toString
if(A.eV(s,null,null)===v){w.push(t);++v}}if(w.length<2||C.c.gN(w).b[2]!=="1")return d
for(p=w.length,r=0,u=0,s="";u<w.length;w.length===p||(0,A.J)(w),++u,r=q){t=w[u]
q=t.gdP(0)+t.dB(1).length
s+=C.b.G_(C.b.a_(d,r,q))
if(s.length!==0)s+="\n\n"}p=s+C.b.aC(d,r)
return p.charCodeAt(0)==0?p:p},
cF(d){var w=d==null?null:C.b.q(J.a0(d))
return w==null?"":w},
nc(d){var w
if(x.j.b(d)){w=J.fx(d,x.f)
w=A.eU(w,new B.dPA(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.N(w).i("L.E"))}else w=V.bi
return w},
ebl(d,e){var w,v=d.toLowerCase(),u=new B.e1i(v)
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
eiR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){return new B.hE(o,l,d,n,k,f,v,q,e,g,r,t,w,p,m,j,h,u,i,s)},
eJZ(d){return B.e62(d)},
e62(d3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="resposta_correta",a5=null,a6="gabarito",a7="enunciado",a8="disciplina",a9="assunto",b0="tema_central",b1="tema",b2="nivel",b3="banca",b4="texto_associado",b5="imagem_url",b6="gabarito_comentado",b7="correct_comment",b8="comentario_ia",b9="comentario",c0="explicacao",c1="incorrect_comment",c2="comentario_incorretas",c3="base_legal",c4="baseLegal",c5="segmento",c6="cargo",c7=J.S(d3),c8=x.f,c9=c8.b(c7.h(d3,"payload"))?A.bX(c8.a(c7.h(d3,"payload")),x.N,x.z):C.bN,d0=c8.b(c7.h(d3,a4))?A.bX(c8.a(c7.h(d3,a4)),x.N,x.z):C.bN,d1=x.N,d2=A.K(d1,d1)
for(w=0;w<5;++w){v=T.Q1[w]
d1=c7.h(d3,"alt_"+v)
if(d1==null)d1=c7.h(d3,"alternativa_"+v)
u=d1==null?a5:C.b.q(J.a0(d1))
if(u==null)u=""
if(u.length!==0)d2.n(0,v,u)}d1=c9.h(0,"opcoes")
if(d1==null)d1=c7.h(d3,"opcoes")
t=d1==null?c7.h(d3,"alternativas"):d1
if(t==null)t=c7.h(d3,"options")
if(x.j.b(t)){d1=J.S(t)
s=0
for(;;){if(!(s<d1.gD(t)&&s<5))break
r=d1.h(t,s)
if(c8.b(r)){q=J.S(r)
p=q.h(r,"id")
if(p==null)p=q.h(r,"letra")
p=p==null?a5:C.b.q(J.a0(p))
if(p==null)p=""
o=p.toLowerCase()
v=o.length===0?"abcde"[s]:o[0]
p=q.h(r,"texto")
if(p==null)p=q.h(r,"label")
q=p==null?q.h(r,"alternativa"):p
u=q==null?a5:C.b.q(J.a0(q))
if(u==null)u=""
if(u.length!==0)d2.n(0,v,u)}else{q=r==null
p=q?a5:C.b.q(J.a0(r))
if((p==null?"":p).length!==0){p="abcde"[s]
q=q?a5:C.b.q(J.a0(r))
d2.n(0,p,q==null?"":q)}}++s}}else if(c8.b(t))J.kv(t,new B.bED(d2))
c8=c7.h(d3,"gabarito_oficial")
if(c8==null)c8=c7.h(d3,a6)
if(c8==null)c8=d0.h(0,"id_correto")
if(c8==null)c8=d0.h(0,a6)
c8=B.cF(c8==null?c9.h(0,a6):c8)
n=A.U("[a-e]",!0,!1,!1,!1).br(c8.toLowerCase())
m=n==null?a5:n.b[0]
if(m==null)m=""
c8=B.cF(c7.h(d3,"id"))
d1=c7.h(d3,a7)
if(d1==null)d1=c7.h(d3,"text")
if(d1==null)d1=c9.h(0,a7)
d1=B.cF(d1==null?c9.h(0,"pergunta"):d1)
q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
if(B.cF(q==null?c9.h(0,"area"):q).length===0)q=a5
else{q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
q=B.cF(q==null?c9.h(0,"area"):q)}p=c7.h(d3,a9)
if(B.cF(p==null?c9.h(0,a9):p).length===0)p=a5
else{p=c7.h(d3,a9)
p=B.cF(p==null?c9.h(0,a9):p)}l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
if(B.cF(l==null?c9.h(0,b1):l).length===0)l=a5
else{l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
l=B.cF(l==null?c9.h(0,b1):l)}k=c7.h(d3,b2)
if(B.cF(k==null?c9.h(0,b2):k).length===0)k=a5
else{k=c7.h(d3,b2)
k=B.cF(k==null?c9.h(0,b2):k)}j=c7.h(d3,"ano")
if(j==null)j=c7.h(d3,"year")
if(j==null)j=c9.h(0,"ano")
j=typeof j=="number"?C.k.aa(j):A.bb(B.cF(j),a5)
i=c7.h(d3,b3)
if(B.cF(i==null?c9.h(0,b3):i).length===0)i=a5
else{i=c7.h(d3,b3)
i=B.cF(i==null?c9.h(0,b3):i)}h=B.cF(c7.h(d3,"orgao")).length===0?a5:B.cF(c7.h(d3,"orgao"))
g=B.cF(c7.h(d3,"prova")).length===0?a5:B.cF(c7.h(d3,"prova"))
f=c7.h(d3,b4)
if(B.cF(f==null?c9.h(0,b4):f).length===0)f=a5
else{f=c7.h(d3,b4)
f=B.cF(f==null?c9.h(0,b4):f)}e=c7.h(d3,b5)
if(B.cF(e==null?c9.h(0,b5):e).length===0)e=a5
else{e=c7.h(d3,b5)
e=B.cF(e==null?c9.h(0,b5):e)}d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
if(B.cF(d==null?c9.h(0,c0):d).length===0)d=a5
else{d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
d=B.cF(d==null?c9.h(0,c0):d)}a0=c7.h(d3,c1)
if(B.cF(a0==null?c7.h(d3,c2):a0).length===0)a0=a5
else{a0=c7.h(d3,c1)
a0=B.cF(a0==null?c7.h(d3,c2):a0)}a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
if(B.cF(a1==null?c9.h(0,c4):a1).length===0)a1=a5
else{a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
a1=B.cF(a1==null?c9.h(0,c4):a1)}a2=c7.h(d3,c5)
if(B.cF(a2==null?c9.h(0,c5):a2).length===0)a2=a5
else{a2=c7.h(d3,c5)
a2=B.cF(a2==null?c9.h(0,c5):a2)}a3=c7.h(d3,c6)
if(B.cF(a3==null?c9.h(0,c6):a3).length===0)c7=a5
else{c7=c7.h(d3,c6)
c7=B.cF(c7==null?c9.h(0,c6):c7)}return B.eiR(d2,j,p,i,a1,c7,a0,q,d1,d,m,c8,e,k,h,c9.gae(c9)?"questoes":"aprender_blocos",g,a2,l,f)},
eFR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new B.p_(i,m,o,d,r,q,h,f,g,n,e,k,j,l,s)},
eFS(d){return B.egg(d)},
egg(d){var w,v,u,t,s,r,q,p,o,n,m,l="pergunta",k="resposta",j=J.S(d),i=x.f,h=i.b(j.h(d,"payload"))?A.bX(i.a(j.h(d,"payload")),x.N,x.z):C.bN
i=new B.bmA(d,h)
w=B.cF(j.h(d,"id"))
v=j.h(d,l)
if(v==null)v=h.h(0,l)
v=B.cF(v==null?h.h(0,"frente"):v)
j=j.h(d,k)
if(j==null)j=h.h(0,k)
j=B.cF(j==null?h.h(0,"verso"):j)
u=i.$2("area","disciplina")
t=i.$2("tema","assunto")
s=i.$1("subtema")
r=i.$1("exemplo")
q=i.$1("base_legal")
p=i.$1("dica")
o=i.$2("reforco_conteudo","reforco")
n=i.$2("artigo_numero","artigo")
m=i.$1("lei_slug")
return B.eFR(u,n,q,p,r,w,i.$2("lei_nome","lei"),m,i.$2("parte_artigo","dispositivo"),v,o,j,i.$1("status"),s,t,i.$1("tipo"))},
a4F(d){var w,v=A.U("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a5(d.toLowerCase(),v,"a")
w=A.U("[\xe9\xea]",!0,!1,!1,!1)
v=A.a5(v,w,"e")
v=A.a5(v,"\xed","i")
w=A.U("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a5(v,w,"o")
v=A.a5(v,"\xfa","u")
v=A.a5(v,"\xe7","c")
v=A.a5(v,"\xba","")
return A.a5(v,"\xb0","")},
eqx(d,e){var w,v,u,t,s="[^a-z0-9]"
if(d==null)return!1
w=B.a4F(d)
v=A.U(s,!0,!1,!1,!1)
u=A.a5(w,v,"")
w=B.a4F(e)
v=A.U(s,!0,!1,!1,!1)
t=A.a5(w,v,"")
if(u===t)return!0
return D.am9.h(0,u)===t||D.am9.h(0,t)===u},
e9s(d,e,f){var w,v,u=B.a4F(d)
if(f!=null&&C.b.q(f).length!==0)if(C.b.k(u,B.a4F(f)))return!0
w=e.toLowerCase()
v=D.d1P.h(0,w)
if(v==null)v=C.u
if(C.c.aN(v,C.b.gdZ(u)))return!0
v=A.U("(^|[^a-z0-9])"+A.Aa(w)+"([^a-z0-9]|$)",!0,!1,!1,!1)
return v.b.test(u)},
eqM(d,e){var w=B.a4F(d),v=A.U("(?:art\\.?|artigo)\\s*"+e+"(?![0-9])",!0,!1,!1,!1)
return v.b.test(w)},
f61(d,e,f,g,h){var w,v,u,t,s=null
if(B.eqx(s,g)){w=A.U("^\\d+",!0,!1,!1,!1).br(B.cF(s))
w=w==null?s:w.b[0]
w=A.bb(w==null?"":w,s)===e}else w=!1
if(w)return!0
v=new A.ab(A.a([d.ch,null,d.f,d.r],x.m),B.av6(),x.C).a5(0," ")
if(!B.eqM(v,e))return!1
if(B.e9s(v,g,f))return!0
if(h==null||C.b.q(h).length===0)return!1
u=B.a4F(B.cF(d.e))
t=B.a4F(h)
return C.b.k(u,t)||C.b.k(t,u)},
f2a(d,e,f,g){var w,v=A.U("^\\d+",!0,!1,!1,!1).br(B.cF(d.z))
v=v==null?null:v.b[0]
if(A.bb(v==null?"":v,null)===e)v=B.eqx(d.Q,g)||B.e9s(B.cF(d.as),g,f)
else v=!1
if(v)return!0
w=new A.ab(A.a([d.w,d.as,d.e,d.f],x.m),B.av6(),x.C).a5(0," ")
return B.eqM(w,e)&&B.e9s(w,g,f)},
dO0(d,e){var w=null,v=x.D,u=A.a([A.d(d,w,w,w,w,w,C.j8,C.I,w,w)],v)
C.c.v(u,A.a([C.a8,A.cK(L.ayB,w,e,w)],v))
return A.aP(A.x(u,C.i,w,C.d,C.F,0,C.j),w,w,w)},
eaX(d){var w,v,u,t,s,r=A.a([],x.s),q=A.as(x.N)
for(w=C.b.dv(B.cF(d),A.U("[;\\n|]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=C.b.q(w[u])
s=A.U("\\s*\\([^)]*\\)\\s*$",!0,!1,!1,!1)
t=C.b.q(A.a5(t,s,""))
s=A.U("\\s*\\[[^\\]]*\\]\\s*$",!0,!1,!1,!1)
t=C.b.q(A.a5(t,s,""))
s=A.U("[\\s,.\\-]+$",!0,!1,!1,!1)
t=C.b.q(A.a5(t,s,""))
if(t.length===0)continue
if(!q.E(0,t.toLowerCase()))continue
r.push(t)}return r},
aim:function aim(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aNb:function aNb(){this.d=!1
this.c=this.a=null},
c5G:function c5G(d){this.a=d},
c5I:function c5I(d){this.a=d},
c5H:function c5H(d){this.a=d},
c5F:function c5F(d){this.a=d},
dPA:function dPA(){},
e1i:function e1i(d){this.a=d},
hE:function hE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
bED:function bED(d){this.a=d},
p_:function p_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bmA:function bmA(d,e){this.a=d
this.b=e},
KT:function KT(){},
bS9:function bS9(){},
bSa:function bSa(){},
bSb:function bSb(){},
bSc:function bSc(){},
bS4:function bS4(d){this.a=d},
bS3:function bS3(d){this.a=d},
bRM:function bRM(){},
bRN:function bRN(d){this.a=d},
bRL:function bRL(d,e,f){this.a=d
this.b=e
this.c=f},
bRJ:function bRJ(d){this.a=d},
bRK:function bRK(d){this.a=d},
bRF:function bRF(){},
bRG:function bRG(d,e,f){this.a=d
this.b=e
this.c=f},
bS1:function bS1(){},
bS2:function bS2(d){this.a=d},
bRX:function bRX(d,e,f){this.a=d
this.b=e
this.c=f},
bRY:function bRY(d,e,f){this.a=d
this.b=e
this.c=f},
bRZ:function bRZ(d,e,f){this.a=d
this.b=e
this.c=f},
bS_:function bS_(){},
bS0:function bS0(d){this.a=d},
bRR:function bRR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRS:function bRS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRT:function bRT(d,e,f){this.a=d
this.b=e
this.c=f},
bRU:function bRU(d,e,f){this.a=d
this.b=e
this.c=f},
bRV:function bRV(){},
bRW:function bRW(d){this.a=d},
bSo:function bSo(){},
bSn:function bSn(d,e,f){this.a=d
this.b=e
this.c=f},
bSp:function bSp(){},
bSq:function bSq(){},
bRH:function bRH(d){this.a=d},
bRI:function bRI(d){this.a=d},
bS5:function bS5(){},
bS6:function bS6(){},
bS7:function bS7(){},
bS8:function bS8(){},
bSs:function bSs(){},
bSt:function bSt(){},
bSu:function bSu(){},
bSv:function bSv(){},
bSd:function bSd(){},
bSi:function bSi(d){this.a=d},
bSj:function bSj(d){this.a=d},
bSk:function bSk(d){this.a=d},
bSl:function bSl(d){this.a=d},
bSe:function bSe(d){this.a=d},
bSm:function bSm(){},
bSf:function bSf(d){this.a=d},
bSg:function bSg(){},
bSh:function bSh(d){this.a=d},
bRO:function bRO(d){this.a=d},
bRP:function bRP(d){this.a=d},
bRQ:function bRQ(d){this.a=d},
bSr:function bSr(d,e){this.a=d
this.b=e},
et5(d,e,f){var w,v,u,t,s,r=J.w(e,"_dedupe"),q=r==null?null:J.a0(r)
if(q==null)q=""
r=A.a([],x.t)
for(w=d.length,v=q.length!==0,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
if(v){s=J.w(t,"_dedupe")
s=(s==null?null:J.a0(s))!==q}else s=!0
if(s)r.push(t)}r.push(e)
w=r.length
if(w>f)C.c.xj(r,0,w-f)
return r},
e8x(d){var w,v,u,t,s,r,q,p,o=A.a([],x.t)
for(u=d.length,t=x.f,s=x.N,r=x.z,q=0;q<d.length;d.length===u||(0,A.J)(d),++q){w=d[q]
try{v=C.R.bx(0,w,null)
if(t.b(v))J.bf(o,A.bX(v,s,r))}catch(p){}}return o},
auR(d,e){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n
var $async$auR=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bj(),$async$auR)
case 2:r=g
q=U.a5p()
w=3
return A.b(E.qL(r,d,q),$async$auR)
case 3:p=g
o=r.fh(p)
n=B.e8x(o==null?C.u:o)
o=A.ci(e,x.N,x.z)
if(q!=null)o.n(0,"user_id",q)
u=B.et5(n,o,500)
o=A.a([],x.s)
for(t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)o.push(C.R.bn(u[s],null))
w=4
return A.b(r.aW("StringList",p,o),$async$auR)
case 4:return A.k(null,v)}})
return A.l($async$auR,v)},
Nu(d,e,f){return B.f1B(d,e,f)},
f1B(a3,a4,a5){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Nu=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$Nu)
case 3:e=a7
w=4
return A.b(E.qL(e,a3,a5),$async$Nu)
case 4:d=a7
a0=e.fh(d)
a1=B.e8x(a0==null?C.u:a0)
if(a1.length===0){u=D.dFU
w=1
break}r=A.a([],x.t)
q=0
p=!1
a0=a1.length,l=x.N,k=x.z,j=0
case 5:if(!(j<a1.length)){w=7
break}o=a1[j]
i=J.w(o,"user_id")
h=i==null?null:J.a0(i)
if(!p)i=h!=null&&h!==a5
else i=!0
if(i){J.bf(r,o)
w=6
break}t=9
i=A.uV(null,null,l,k)
i.v(0,o)
n=i
g=n
J.li(g,"_dedupe")
m=g
w=12
return A.b(a4.$1(m),$async$Nu)
case 12:++q
t=2
w=11
break
case 9:t=8
a2=s.pop()
p=!0
J.bf(r,o)
w=11
break
case 8:w=2
break
case 11:case 6:a1.length===a0||(0,A.J)(a1),++j
w=5
break
case 7:w=J.aq(r)===0?13:15
break
case 13:w=16
return A.b(e.I(0,d),$async$Nu)
case 16:w=14
break
case 15:n=A.a([],x.s)
for(a0=r,l=a0.length,j=0;j<a0.length;a0.length===l||(0,A.J)(a0),++j)n.push(C.R.bn(a0[j],null))
w=17
return A.b(e.aW("StringList",d,n),$async$Nu)
case 17:case 14:u=new A.an7(q,J.aq(r))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Nu,v)},
eaO(d,e,f){var w=A.cw(d,x.N)
w.v(0,e)
return w.cR(f)}},D,E,U,F,G,H,V,W,X
J=c[1]
A=c[0]
C=c[2]
I=c[468]
K=c[597]
L=c[841]
M=c[488]
N=c[443]
O=c[273]
P=c[282]
Q=c[654]
R=c[902]
S=c[627]
T=c[671]
B=a.updateHolder(c[239],B)
D=c[1076]
E=c[278]
U=c[283]
F=c[259]
G=c[261]
H=c[272]
V=c[311]
W=c[809]
X=c[1025]
B.aim.prototype={
J(){return new B.aNb()}}
B.aNb.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=B.eaX(i.a.c),f=B.eaX(i.a.d),e=g.length===0?"":C.c.gN(g),d=f.length===0?"":C.c.gN(f),a0=d.length!==0&&d.toLowerCase()!==e.toLowerCase(),a1=e.length===0
if(a1&&!a0&&i.a.w==null)return C.ba
w=x.N
v=A.dZ([e.toLowerCase()],w)
if(a0)v.E(0,d.toLowerCase())
u=A.a([],x.s)
w=A.I(A.bV(g,1,h,A.a2(g).c),w)
C.c.v(w,A.bV(f,1,h,A.a2(f).c))
t=w.length
s=0
for(;s<w.length;w.length===t||(0,A.J)(w),++s){r=w[s]
if(v.k(0,r.toLowerCase()))continue
if(C.c.aN(u,new B.c5G(r)))continue
u.push(r)}q=new B.c5I(i)
w=i.a
v=w.e
t=x.W
w=A.aH(w.x,C.C,0.82)
w.toString
p=A.r(16)
o=A.ai(i.a.x.j(0.55),1)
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
l=A.d(a1,h,h,h,h,h,A.ae(h,h,l.x,h,h,h,h,h,h,h,h,13,h,h,C.q,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
a1=A.aG(!1,j,!0,new A.B(S.kI,A.F(A.a([l,C.bC,O.VZ(D.bwi,C.aw,I.dU,i.d?0.5:0)],n),C.i,h,C.d,C.F,0,h),h),h,!0,h,h,h,h,new A.z(k+"-expandir",t),h,h,h,h,h,h,new B.c5H(i),h,h,h,h,h,h,h)
if(i.d){l=A.a([],n)
for(k=u.length,s=0;s<u.length;u.length===k||(0,A.J)(u),++s)l.push(new A.B(W.MX,A.d("\u2022  "+u[s],h,h,h,h,h,X.V2,h,h,h),h))
l=new A.B(K.kG,A.x(l,C.n,h,C.d,C.e,0,C.j),h)}else l=Q.TQ
C.c.v(m,A.a([a1,A.DA(C.aQ,l,C.t,C.aw,C.f2,h)],n))}return A.v(h,A.x(m,C.n,h,C.d,C.e,0,C.j),C.h,h,h,new A.t(w,h,o,p,h,h,C.l),h,h,new A.z(v,t),h,D.b6m,h,h,1/0)}}
B.hE.prototype={
gn6(){var w=this
return w.a.length!==0&&w.b.length!==0&&w.c.a>=2&&w.d.length!==0}}
B.p_.prototype={
gXS(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
B.KT.prototype={
gnv(){var w,v
try{w=$.b5().b
w===$&&A.e()
return w}catch(v){return null}},
tC(d,e){return this.bQC(d,e)},
bQB(d){return this.tC(d,null)},
bQC(d,e){var w=0,v=A.m(x.Q),u,t=this,s
var $async$tC=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.gnv()
if(s==null)throw A.y(A.aX(y.h))
u=s.h7(d,e,x.z).aH(0,C.dq)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$tC,v)},
Kq(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Kq=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.tC("questoes_areas",A.a6(["_nivel",null,"_cargo_id",null],x.N,x.z)),$async$Kq)
case 7:q=f.nc(e)
k=q
k=new A.ab(k,new B.bS9(),A.a2(k).i("ab<1,c>")).bK(0,new B.bSa())
k=A.cw(k,k.$ti.i("L.E"))
j=A.I(k,A.N(k).c)
C.c.ek(j)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a3(h)
n=A.al(h)
w=6
break
case 3:w=2
break
case 6:m=r.gnv()
if(m==null){u=C.u
w=1
break}t=9
f=B
w=12
return A.b(m.a3("questoes").aB(0,"disciplina").bH(1000),$async$Kq)
case 12:l=f.nc(e)
k=l
k=new A.ab(k,new B.bSb(),A.a2(k).i("ab<1,c>")).bK(0,new B.bSc())
k=A.cw(k,k.$ti.i("L.E"))
k=A.I(k,A.N(k).c)
C.c.ek(k)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.u
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Kq,v)},
bSi(d){var w=J.bM(d,new B.bS4(A.as(x.N)))
w=A.I(w,w.$ti.i("L.E"))
return w},
bRP(d,e){var w
if(e.length===0)return!0
w=new A.ab(A.a([d.db,d.dx,d.w,d.z,d.Q],x.m),B.av6(),x.C).a5(0," ").toLowerCase()
if(C.b.q(w).length===0)return!0
return C.c.aN(e,new B.bS3(w))},
aDA(d,e,f){var w=this.bSi(d),v=A.a2(w).i("V<1>"),u=A.I(new A.V(w,new B.bRL(this,new B.bRM(),e),v),v.i("L.E"))
if(e.Q)C.c.lM(u,C.eY)
return f?A.bV(u,0,A.cu(e.y,"count",x.S),A.a2(u).c).bv(0):u},
bun(d,e){return this.aDA(d,e,!0)},
y7(d,e){return this.bhk(d,e)},
bhk(a3,a4){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$y7=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=a4.x
a0=A.ho(d,A.a2(d).c)
d=a4.a
if(d==="revisar")a0.E(0,"errei")
if(d==="novas"||a4.as)a0.E(0,"nao_resolvidas")
if(d==="favoritas")a0.E(0,"favoritas")
if(a0.a===0){u=r.bun(a3,a4)
w=1
break}a2=J
w=3
return A.b(E.nf("questoes_favoritas_v1",null,null),$async$y7)
case 3:l=a2.uh(a6)
q=A.K(x.N,x.y)
p=r.gnv()
d=p
if(d==null)k=null
else{d=d.gaO().e.a
d=d==null?null:d.r
k=d==null?null:d.a}o=k
w=a0.aN(0,new B.bRF())&&p!=null&&o!=null?4:5
break
case 4:t=7
a2=B
w=10
return A.b(p.a3("questoes_respostas").aB(0,"questao_id,acertou").ab("user_id",o).bH(1e4),$async$y7)
case 10:n=a2.nc(a6)
for(d=n,j=d.length,i=0;i<d.length;d.length===j||(0,A.J)(d),++i){m=d[i]
h=J.w(m,"questao_id")
h=h==null?null:C.b.q(J.a0(h))
if(h==null)h=""
if(!J.D(J.w(m,"acertou"),!0)){g=J.w(m,"acertou")
g=g==null?null:C.b.q(J.a0(g))
if(g==null)g=""
g=g.toLowerCase()==="true"}else g=!0
J.bv(q,h,g)}t=2
w=9
break
case 7:t=6
a1=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:d=r.aDA(a3,a4,!1)
j=A.a2(d).i("V<1>")
e=A.I(new A.V(d,new B.bRG(a0,l,q),j),j.i("L.E"))
u=A.bV(e,0,A.cu(a4.y,"count",x.S),A.a2(e).c).bv(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$y7,v)},
Da(){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Da=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=B
w=3
return A.b(F.HB("questao"),$async$Da)
case 3:a5=a9
a6=J
w=4
return A.b(E.nf("questoes_favoritas_v1",null,null),$async$Da)
case 4:a6=a6.uh(a9)
a7=J
w=5
return A.b(E.nf("questoes_favoritas_excluidas_v1",null,null),$async$Da)
case 5:a0=a4.eaO(a5,a6,a7.uh(a9))
a1=A.I(a0,A.N(a0).c)
a2=r.gnv()
if(a1.length===0||a2==null){u=D.pF
w=1
break}q=A.K(x.N,x.X)
a0=A.a2(a1),j=a0.c,a0=a0.i("iX<1>"),i=0
case 6:if(!(i<a1.length)){w=8
break}h=new A.iX(a1,i,null,a0)
h.nf(a1,i,null,j)
p=h.ja(0,100).bv(0)
g=0
case 9:if(!(g<2)){w=11
break}o=D.afH[g]
t=13
h=a2.a3(o).iY(0)
f=h.f6(h.f9("id","in.("+h.ph(p)+")"))
a4=B
w=16
return A.b(new A.lu(f.a,f.b,A.hp("supabase.postgrest"),h.$ti),$async$Da)
case 16:n=a4.nc(a9)
for(h=n,h=new A.ab(h,B.a5f(),A.a2(h).i("ab<1,hE>")).bK(0,new B.bS1()),f=J.ag(h.a),h=new A.jw(f,h.b);h.t();){m=f.gC(f)
J.rZ(q,m.a,new B.bS2(m))}t=2
w=15
break
case 13:t=12
a3=s.pop()
l=A.a3(a3)
k=A.al(a3)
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
for(j=a1.length,g=0;g<a1.length;a1.length===j||(0,A.J)(a1),++g){d=a1[g]
if(J.w(q,d)!=null){h=J.w(q,d)
h.toString
a0.push(h)}}u=a0
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Da,v)},
bY5(d){var w,v=d.toLowerCase()
switch(v){case"cf88":w=D.cx8
break
case"cf":w=D.cx9
break
default:w=A.a([v],x.s)
break}return w},
a4f(d){return this.bNq(d)},
bNq(b0){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$a4f=A.i(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=r.gnv()
if(a8==null)throw A.y(A.aX(y.h))
q=null
p=!1
j=x.X
o=A.K(x.N,j)
i=b0.ay,h=i!=null,g=b0.ch,f=g!=null,e=x.l,d=0
case 3:if(!(d<2)){w=5
break}a0=D.c8i[d]
a1=A.a([new B.bRX(a8,a0,b0)],e)
if(f&&g.length!==0)a1.push(new B.bRY(a8,a0,b0))
if(h&&i.length!==0)a1.push(new B.bRZ(a8,a0,b0))
a2=a1.length,a3=0
case 6:if(!(a3<a1.length)){w=8
break}n=a1[a3]
t=10
w=13
return A.b(n.$0(),$async$a4f)
case 13:m=b2
p=!0
for(a4=J.bI(m,B.a5f(),j).bK(0,new B.bS_()).gU(0),a5=new A.jw(a4,new B.bS0(b0));a5.t();){l=a4.gC(0)
J.bv(o,l.a,l)}t=2
w=12
break
case 10:t=9
a9=s.pop()
k=A.a3(a9)
q=k
w=12
break
case 9:w=2
break
case 12:case 7:a1.length===a2||(0,A.J)(a1),++a3
w=6
break
case 8:if(p){w=5
break}case 4:++d
w=3
break
case 5:if(!p&&q!=null)throw A.y(q)
j=o
i=A.N(j).i("bs<2>")
a7=A.I(new A.bs(j,i),i.i("L.E"))
if(b0.Q)C.c.lM(a7,C.eY)
u=b0.z?a7:A.bV(a7,0,A.cu(b0.y,"count",x.S),A.a2(a7).c).bv(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4f,v)},
a1B(d){return this.buQ(d)},
buQ(a8){var w=0,v=A.m(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$a1B=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gnv()
if(a6==null)throw A.y(A.aX(y.h))
q=null
p=!1
j=x.G
o=A.K(x.N,j)
i=a8.y,h=x.l,g=0
case 3:if(!(g<3)){w=5
break}f=D.cOW[g]
e=A.a([],h)
i.toString
d=r.bY5(i)
a0=d.length
a1=0
for(;a1<d.length;d.length===a0||(0,A.J)(d),++a1){a2=d[a1]
C.c.v(e,A.a([new B.bRR(a6,f,a2,a8),new B.bRS(a6,f,a2,a8),new B.bRT(a6,f,a2)],h))}e.push(new B.bRU(a6,f,a8))
d=e.length,a1=0
case 6:if(!(a1<e.length)){w=8
break}n=e[a1]
t=10
w=13
return A.b(n.$0(),$async$a1B)
case 13:m=b0
p=!0
for(a0=J.bI(m,B.e0n(),j).bK(0,new B.bRV()).gU(0),a3=new A.jw(a0,new B.bRW(a8));a3.t();){l=a0.gC(0)
J.bv(o,l.a,l)}t=2
w=12
break
case 10:t=9
a7=s.pop()
k=A.a3(a7)
q=k
w=12
break
case 9:w=2
break
case 12:case 7:e.length===d||(0,A.J)(e),++a1
w=6
break
case 8:if(p){w=5
break}case 4:++g
w=3
break
case 5:if(!p&&q!=null)throw A.y(q)
j=o
i=A.N(j).i("bs<2>")
a5=A.I(new A.bs(j,i),i.i("L.E"))
if(a8.w)C.c.lM(a5,C.eY)
u=A.bV(a5,0,A.cu(a8.r,"count",x.S),A.a2(a5).c).bv(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a1B,v)},
mX(d){return this.cf0(d)},
cf0(b2){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$mX=A.i(function(b3,b4){if(b3===1){s.push(b4)
w=t}for(;;)switch(w){case 0:if(b2.ganX()){u=r.a4f(b2)
w=1
break}q=null
p=!1
d=b2.a
w=d==="favoritas"||C.c.k(b2.x,"favoritas")?3:4
break
case 3:w=5
return A.b(r.Da(),$async$mX)
case 5:a0=b4
w=6
return A.b(r.y7(a0,b2),$async$mX)
case 6:a1=b4
if(J.ch(a1)){u=a1
w=1
break}if(J.ch(a0)){u=D.pF
w=1
break}case 4:t=8
w=d==="revisar"?11:13
break
case 11:w=14
return A.b(r.tC("questoes_para_revisar",A.a6(["_limit",b2.y],x.N,x.z)),$async$mX)
case 14:a2=b4
w=12
break
case 13:w=b2.gc_S()?15:17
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
return A.b(r.tC("questoes_filtrar",A.a6(["_segmentos",d,"_disciplinas",a3,"_materias",a4,"_assuntos",a5,"_anos",a6,"_bancas",a7.length===0?null:a7],x.N,x.z)),$async$mX)
case 18:d=b4
a2=d
w=16
break
case 17:d=b2.as||d==="novas"
w=19
return A.b(r.tC("questoes_sortear",A.a6(["_nivel",null,"_area",b2.b,"_cargo_id",null,"_limit",b2.y,"_excluir_respondidas",d],x.N,x.z)),$async$mX)
case 19:d=b4
a2=d
case 16:case 12:o=a2
d=B.nc(o)
d=new A.ab(d,B.a5f(),A.a2(d).i("ab<1,hE>")).bK(0,new B.bSo())
d=A.I(d,d.$ti.i("L.E"))
w=20
return A.b(r.y7(d,b2),$async$mX)
case 20:n=b4
if(J.ch(n)){u=n
w=1
break}t=2
w=10
break
case 8:t=7
a9=s.pop()
m=A.a3(a9)
q=m
w=10
break
case 7:w=2
break
case 10:l=r.gnv()
w=l!=null?21:22
break
case 21:t=24
d=b2.y
k=b2.x.length===0?Math.max(d*4,100):Math.max(d*20,1000)
j=new B.bSn(l,b2,k)
w=27
return A.b(j.$0(),$async$mX)
case 27:i=b4
p=!0
d=J.bI(i,B.a5f(),x.X).bK(0,new B.bSp())
d=A.I(d,d.$ti.i("L.E"))
w=28
return A.b(r.y7(d,b2),$async$mX)
case 28:h=b4
if(J.ch(h)){u=h
w=1
break}t=2
w=26
break
case 24:t=23
b0=s.pop()
g=A.a3(b0)
q=g
w=26
break
case 23:w=2
break
case 26:t=30
d=A.a6(["tipo","pergunta"],x.N,x.K)
a3=b2.y
w=33
return A.b(G.No("aprender_blocos",!1,d,b2.x.length===0?Math.max(a3*4,100):Math.max(a3*20,1000),null,"id,payload,resposta_correta"),$async$mX)
case 33:f=b4
d=J.bI(f,B.a5f(),x.X).bK(0,new B.bSq())
d=A.I(d,d.$ti.i("L.E"))
w=34
return A.b(r.y7(d,b2),$async$mX)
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
case 32:case 22:if(p){u=D.pF
w=1
break}if(q!=null)throw A.y(q)
u=D.pF
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$mX,v)},
Dc(d,e,f){return this.bui(d,e,f)},
bui(d,e,f){var w=0,v=A.m(x.H),u
var $async$Dc=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:u=A.ci(e,x.N,x.z)
u.n(0,"_dedupe",f)
w=2
return A.b(B.auR(d,u),$async$Dc)
case 2:return A.k(null,v)}})
return A.l($async$Dc,v)},
HW(d,e){return this.bs0(d,e)},
bs0(d,e){var w=0,v=A.m(x.H)
var $async$HW=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(B.Nu("questoes_respostas_fila_v1",new B.bRH(d),e),$async$HW)
case 2:w=3
return A.b(B.Nu("flashcards_progresso_fila_v1",new B.bRI(d),e),$async$HW)
case 3:return A.k(null,v)}})
return A.l($async$HW,v)},
xg(d,e,f,g){return this.cfA(d,e,f,g)},
cfA(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$xg=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=r.gnv()
j=k
if(j==null)o=null
else{j=j.gaO().e.a
o=j==null?null:j.r}q=o
j=A.K(x.N,x.K)
n=d.a
j.n(0,"questao_id",n)
j.n(0,"alternativa",e)
j.n(0,"acertou",f)
j.n(0,"tempo_ms",C.m.K(g,0,36e5))
j.n(0,"contexto","pratica")
if(q!=null)j.n(0,"user_id",q.a)
p=j
w=k==null||q==null||d.dy!=="questoes"?3:4
break
case 3:w=5
return A.b(r.Dc("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$xg)
case 5:w=1
break
case 4:t=7
w=10
return A.b(r.HW(k,q.a),$async$xg)
case 10:w=11
return A.b(k.a3("questoes_respostas").eM(0,p),$async$xg)
case 11:j=f?1:0
m=d.e
w=12
return A.b(F.Vv(n,j,"questoes",m==null?"":m,1),$async$xg)
case 12:w=13
return A.b(H.Ab("questoes",n,C.m.ai(g,1000)),$async$xg)
case 13:t=2
w=9
break
case 7:t=6
i=s.pop()
w=14
return A.b(r.Dc("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$xg)
case 14:w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$xg,v)},
Ua(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ua=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.bQB("flashcards_resumo_areas"),$async$Ua)
case 7:q=f.nc(e)
k=q
k=new A.ab(k,new B.bS5(),A.a2(k).i("ab<1,c>")).bK(0,new B.bS6())
k=A.cw(k,k.$ti.i("L.E"))
j=A.I(k,A.N(k).c)
C.c.ek(j)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a3(h)
n=A.al(h)
w=6
break
case 3:w=2
break
case 6:m=r.gnv()
if(m==null){u=C.u
w=1
break}t=9
f=B
w=12
return A.b(m.a3("flashcards_areas").aB(0,"area").bH(200),$async$Ua)
case 12:l=f.nc(e)
k=l
k=new A.ab(k,new B.bS7(),A.a2(k).i("ab<1,c>")).bK(0,new B.bS8())
k=A.cw(k,k.$ti.i("L.E"))
k=A.I(k,A.N(k).c)
C.c.ek(k)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.u
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ua,v)},
Xu(d){return this.cgY(d)},
cgY(d){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Xu=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.tC("flashcards_temas",A.a6(["_area",d],x.N,x.z)),$async$Xu)
case 7:q=f.nc(a0)
k=q
k=new A.ab(k,new B.bSs(),A.a2(k).i("ab<1,c>")).bK(0,new B.bSt())
k=A.cw(k,k.$ti.i("L.E"))
j=A.I(k,A.N(k).c)
p=j
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a3(h)
n=A.al(h)
w=6
break
case 3:w=2
break
case 6:m=r.gnv()
if(m==null){u=C.u
w=1
break}t=9
k=m.a3("flashcards_cards").aB(0,"tema")
f=B
w=12
return A.b(A.jQ(k.f6(k.f9("area","ilike."+("%"+d+"%"))),k.$ti.c).bH(1e4),$async$Xu)
case 12:l=f.nc(a0)
k=l
k=new A.ab(k,new B.bSu(),A.a2(k).i("ab<1,c>")).bK(0,new B.bSv())
k=A.cw(k,k.$ti.i("L.E"))
k=A.I(k,A.N(k).c)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.u
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Xu,v)},
Eg(d,e,f){return this.c1E(d,e,f)},
c1C(){return this.Eg(null,null,null)},
c1D(d){return this.Eg(null,d,null)},
c1E(c4,c5,c6){var w=0,v=A.m(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Eg=A.i(function(c7,c8){if(c7===1){s.push(c8)
w=t}for(;;)switch(w){case 0:t=4
f=x.N
e=x.z
w=7
return A.b(r.tC("flashcards_filtro_counts",A.a6(["_segmento",c6,"_area",c4,"_materia",c5],f,e)),$async$Eg)
case 7:q=c8
d=x.f
if(d.b(q))a0=A.bX(q,f,e)
else a0=x.j.b(q)&&J.ch(q)&&d.b(J.eL(q))?A.bX(d.a(J.eL(q)),f,e):C.bN
p=a0
if(J.ch(p)){u=p
w=1
break}t=2
w=6
break
case 4:t=3
c1=s.pop()
o=A.a3(c1)
n=A.al(c1)
w=6
break
case 3:w=2
break
case 6:m=r.gnv()
if(m==null){u=C.bN
w=1
break}l=A.a([],x.t)
t=9
k=0,f=c4!=null
case 12:if(!(k<1e4)){w=14
break}j=m.a3("flashcards_cards").aB(0,"area,tema,subtema,lei_slug,tipo")
if(f)j=j.ab("area",c4)
e=J.edu(j,"id").iV(k,k+999).aH(0,C.fg)
c3=B
w=15
return A.b(e,$async$Eg)
case 15:i=c3.nc(c8)
J.em(l,i)
if(J.aq(i)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:t=2
w=11
break
case 9:t=8
c2=s.pop()
h=A.a3(c2)
g=A.al(c2)
u=C.bN
w=1
break
w=11
break
case 8:w=2
break
case 11:a2=new B.bSd()
f=x.N
e=x.S
a3=A.a6(["materias",0,"lei_artigo",0],f,e)
a4=A.K(f,e)
a5=A.K(f,e)
a6=A.K(f,e)
for(e=l,d=e.length,a7=c5!=null,a8=c4!=null,a9=0,b0=0;b0<e.length;e.length===d||(0,A.J)(e),++b0){b1=e[b0]
b2=J.S(b1)
b3=b2.h(b1,"area")
b4=b3==null?null:C.b.q(J.a0(b3))
if(b4==null)b4=""
b3=b2.h(b1,"tema")
b5=b3==null?null:C.b.q(J.a0(b3))
if(b5==null)b5=""
b3=b2.h(b1,"subtema")
b6=b3==null?null:C.b.q(J.a0(b3))
if(b6==null)b6=""
b7=a2.$2(b1,c6)
b8=!a8||b4===c4
b9=!a7||b5===c5
if(b8&&b9){b2=b2.h(b1,"lei_slug")
b2=b2==null?null:C.b.q(J.a0(b2))
c0=(b2==null?"":b2).length!==0?"lei_artigo":"materias"
b2=a3.h(0,c0)
b2.toString
a3.n(0,c0,b2+1)}if(b7&&b9&&b4.length!==0){b2=a4.h(0,b4)
a4.n(0,b4,(b2==null?0:b2)+1)}if(b7&&b8&&b5.length!==0){b2=a5.h(0,b5)
a5.n(0,b5,(b2==null?0:b2)+1)}if(b7&&b8&&b9&&b6.length!==0){b2=a6.h(0,b6)
a6.n(0,b6,(b2==null?0:b2)+1)}if(b7&&b8&&b9)++a9}u=A.a6(["total",a9,"segmentos",a3,"areas",a4,"materias",a5,"assuntos",a6],f,x.z)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Eg,v)},
EY(d){return this.c6S(d)},
c6S(b9){var w=0,v=A.m(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$EY=A.i(function(c0,c1){if(c0===1){s.push(c1)
w=t}for(;;)switch(w){case 0:if(b9.ganX()){u=r.a1B(b9)
w=1
break}q=null
p=!1
o=new B.bSi(b9)
t=4
a1=b9.c
a1=a1==null?null:A.a([a1],x.m)
a2=b9.guS().length===0?null:b9.guS()
a3=b9.r
a4=b9.x
if(a4.length===0)a4=null
w=7
return A.b(r.tC("flashcards_sessao",A.a6(["_areas",a1,"_temas",a2,"_modo",b9.a,"_deck_id",null,"_limit",a3,"_tipos",a4],x.N,x.z)),$async$EY)
case 7:n=c1
a4=B.nc(n)
a4=new A.ab(a4,B.e0n(),A.a2(a4).i("ab<1,p_>")).bK(0,new B.bSe(o))
a5=A.I(a4,a4.$ti.i("L.E"))
m=a5
if(b9.w)J.b7P(m,C.eY)
if(J.aq(m)!==0){a1=m
a1=A.bV(a1,0,A.cu(a3,"count",x.S),A.a2(a1).c).bv(0)
u=a1
w=1
break}t=2
w=6
break
case 4:t=3
b5=s.pop()
l=A.a3(b5)
q=l
w=6
break
case 3:w=2
break
case 6:k=r.gnv()
w=k!=null?8:9
break
case 8:j=new B.bSm()
a1=b9.w,a2=b9.a,a3=b9.r,a4=a3*10,a7=b9.b,a8=a7==="materias",a7=a7==="lei_artigo",a9=b9.f,b0=b9.c,b1=b0!=null,b2=0
case 10:if(!(b2<3)){w=12
break}i=D.cK5[b2]
t=14
h=k.a3("flashcards_cards").aB(0,i)
if(b1){b3=h
b4=b3.f6(b3.f9("area","ilike."+("%"+A.n(j.$1(b0))+"%")))
h=new A.lu(b4.a,b4.b,A.hp("supabase.postgrest"),b3.$ti)}if(b9.guS().length===1)h=h.ab("tema",C.c.gN(b9.guS()))
else if(b9.guS().length>1){b3=h
b4=b3.f6(b3.f9("tema","in.("+b3.ph(b9.guS())+")"))
h=new A.lu(b4.a,b4.b,A.hp("supabase.postgrest"),b3.$ti)}if(a9.length!==0){b3=h
b4=b3.f6(b3.f9("subtema","in.("+b3.ph(a9)+")"))
h=new A.lu(b4.a,b4.b,A.hp("supabase.postgrest"),b3.$ti)}if(a7)h=h.rt("lei_slug","is",null)
else if(a8){b3=h
b4=b3.f6(b3.f9("lei_slug","is.null"))
h=new A.lu(b4.a,b4.b,A.hp("supabase.postgrest"),b3.$ti)}b3=h.bH(Math.max(a4,500))
b8=B
w=17
return A.b(b3,$async$EY)
case 17:g=b8.nc(c1)
p=!0
b3=g
b3=new A.ab(b3,B.e0n(),A.a2(b3).i("ab<1,p_>")).bK(0,new B.bSf(o))
m=A.I(b3,b3.$ti.i("L.E"))
f=m
w=18
return A.b(r.a1v(k,f,a2),$async$EY)
case 18:f=c1
if(a1){b3=f
J.b7P(b3,C.eY)}if(J.ch(f)){b3=J.oL(f,a3).bv(0)
u=b3
w=1
break}w=12
break
t=2
w=16
break
case 14:t=13
b6=s.pop()
e=A.a3(b6)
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
return A.b(G.No("aprender_blocos",!1,A.a6(["tipo","flashcard"],x.N,x.K),Math.max(a3*3,100),null,"id,payload"),$async$EY)
case 23:d=c1
a2=J.bI(d,B.e0n(),x.G).bK(0,new B.bSg())
m=A.I(a2,a2.$ti.i("L.E"))
a0=m
if(b1){a2=a0
a4=A.a2(a2).i("V<1>")
m=A.I(new A.V(a2,new B.bSh(b9),a4),a4.i("L.E"))
a0=m}a2=a0
a4=A.a2(a2).i("V<1>")
m=A.I(new A.V(a2,o,a4),a4.i("L.E"))
a0=m
if(a1){a1=a0
J.b7P(a1,C.eY)}if(J.aq(a0)!==0){a1=a0
a1=A.bV(a1,0,A.cu(a3,"count",x.S),A.a2(a1).c).bv(0)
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
case 22:case 9:if(p){u=D.G3
w=1
break}if(q!=null)throw A.y(q)
u=D.G3
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$EY,v)},
a1v(d,e,f){return this.buo(d,e,f)},
buo(a1,a2,a3){var w=0,v=A.m(x.w),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$a1v=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:if(a2.length===0||!D.dU9.k(0,a3)){u=a2
w=1
break}j=a1.gaO().e.a
r=j==null?null:j.r
if(r==null){u=a2
w=1
break}t=4
a0=B
w=7
return A.b(a1.a3("flashcards_progresso").aB(0,"card_id,status").ab("user_id",r.a).bH(1e4),$async$a1v)
case 7:q=a0.nc(a5)
j=x.N
p=A.K(j,j)
for(j=q,i=j.length,h=0;h<j.length;j.length===i||(0,A.J)(j),++h){o=j[h]
g=J.w(o,"card_id")
g=g==null?null:C.b.q(J.a0(g))
if(g==null)g=""
f=J.w(o,"status")
f=f==null?null:C.b.q(J.a0(f))
if(f==null)f=""
J.bv(p,g,f)}n=p
m=null
p=A.a2(a2).i("V<1>")
switch(a3){case"revisar":p=A.I(new A.V(a2,new B.bRO(n),p),p.i("L.E"))
m=p
break
case"compreendidos":p=A.I(new A.V(a2,new B.bRP(n),p),p.i("L.E"))
m=p
break
default:p=A.I(new A.V(a2,new B.bRQ(n),p),p.i("L.E"))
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
l=A.a3(d)
k=A.al(d)
u=a2
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a1v,v)},
Oc(d,e){return this.bft(d,e)},
bft(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Oc=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$Oc)
case 3:j=a1
i=x.N
h=x.z
g=A.K(i,h)
try{t=A.bh(J.w(j.a,"flashcards_revisao_espacada_v1"))
if(t!=null)g=A.bX(x.f.a(C.R.bx(0,t,null)),i,h)}catch(f){s=A.a3(f)
r=A.al(f)}p=d.a
o=x.f
n=o.b(J.w(g,p))?A.bX(o.a(J.w(g,p)),i,h):C.bN
h=e==="compreendido"
if(h){o=n.h(0,"repeticoes")
o=typeof o=="number"?C.k.aa(o):A.bb(B.cF(o),null)
m=(o==null?0:o)+1}else m=0
l=h?D.cmI[Math.min(m-1,5)]:1
k=A.a6(["intervalo_dias",l,"repeticoes",m,"proxima_revisao_em",new A.aN(Date.now(),0,!1).d4().eI(A.cI(l,0,0,0,0).a).cd()],i,x.K)
J.bv(g,p,k)
w=4
return A.b(j.aW("String","flashcards_revisao_espacada_v1",C.R.bn(g,null)),$async$Oc)
case 4:u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Oc,v)},
rF(d,e){return this.cfz(d,e)},
cfz(d,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$rF=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=r.gnv()
g=h
if(g==null)m=null
else{g=g.gaO().e.a
m=g==null?null:g.r}q=m
g=x.N
l=A.K(g,x.T)
k=d.a
l.n(0,"card_id",k)
j=d.d
l.n(0,"area",j)
l.n(0,"tema",d.e)
l.n(0,"status",a0)
l.n(0,"ultima_resposta_em",new A.aN(Date.now(),0,!1).d4().cd())
if(q!=null)l.n(0,"user_id",q.a)
p=l
w=h==null||q==null?3:4
break
case 3:w=5
return A.b(r.Dc("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rF)
case 5:w=1
break
case 4:w=6
return A.b(r.Oc(d,a0),$async$rF)
case 6:o=a2
t=8
w=11
return A.b(r.HW(h,q.a),$async$rF)
case 11:t=13
l=h.a3("flashcards_progresso")
n=A.ci(p,g,x.z)
J.em(n,o)
w=16
return A.b(l.hC(n,"user_id,card_id"),$async$rF)
case 16:t=8
w=15
break
case 13:t=12
f=s.pop()
w=17
return A.b(h.a3("flashcards_progresso").hC(p,"user_id,card_id"),$async$rF)
case 17:w=15
break
case 12:w=8
break
case 15:n=a0==="compreendido"?1:0
w=18
return A.b(F.Vv(k,n,"flashcards",j==null?"":j,1),$async$rF)
case 18:w=19
return A.b(H.Ab("flashcards",k,0),$async$rF)
case 19:t=2
w=10
break
case 8:t=7
e=s.pop()
w=20
return A.b(r.Dc("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rF)
case 20:w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$rF,v)},
Ba(d,e,f,g){return this.b19(d,e,f,g)},
b18(d,e){return this.Ba(d,e,"#8B5CF6","Caderno personalizado")},
b19(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Ba=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$Ba)
case 3:k=a0
j=k.fh("questoes_cadernos_locais_v1")
if(j==null)j=A.a([],x.s)
o=C.c.aN(j,new B.bSr(d,C.R.bn(e.aJ(),null)))
w=!o?4:5
break
case 4:C.c.E(j,C.R.bn(A.a6(["id","local-"+Date.now(),"nome",C.b.q(d),"descricao",g,"cor",f,"filtros",e.aJ(),"created_at",new A.aN(Date.now(),0,!1).d4().cd()],x.N,x.K),null))
w=6
return A.b(k.aW("StringList","questoes_cadernos_locais_v1",j),$async$Ba)
case 6:case 5:q=r.gnv()
n=q
if(n==null)m=null
else{n=n.gaO().e.a
m=n==null?null:n.r}p=m
if(q==null||p==null||o){w=1
break}t=8
w=11
return A.b(q.a3("questoes_cadernos").eM(0,A.a6(["user_id",p.a,"nome",C.b.q(d),"descricao",g,"cor",f,"icone","notebook","filtros",e.aJ(),"total_estimado",e.y],x.N,x.K)),$async$Ba)
case 11:t=2
w=10
break
case 8:t=7
i=s.pop()
w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ba,v)}}
var z=a.updateTypes(["C(p_)","C(hE)","aa<X<c,@>>({area:c?,materia:c?,segmento:c?})","hE()","c(T?)","hE(X<c,@>)","p_(X<c,@>)"])
B.c5G.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.c5I.prototype={
$2(d,e){var w=null
return new A.B(R.MY,new P.jH(A.yY(C.c3,w,w,w,C.en,w,w,!0,w,A.bB(A.a([A.bB(w,w,w,w,w,w,w,w,w,A.ae(w,w,this.a.a.x,w,w,w,w,w,w,w,w,11,w,w,C.q,w,w,!0,w,1.2,w,w,w,w,w,w),d+"  "),A.bB(w,w,w,w,w,w,w,w,w,M.ex,e)],x.R),w,w,w,w,w,w,w,w,D.eak,w),C.ag,w,w,C.aM,C.bE),w),w)},
$S:1646}
B.c5H.prototype={
$0(){var w=this.a
return w.l(new B.c5F(w))},
$S:0}
B.c5F.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.dPA.prototype={
$1(d){return A.bX(d,x.N,x.z)},
$S:47}
B.e1i.prototype={
$1(d){return C.c.aN(d,C.b.gdZ(this.a))},
$S:147}
B.bED.prototype={
$2(d,e){if(B.cF(e).length!==0)this.a.n(0,B.cF(d).toLowerCase()[0],B.cF(e))},
$S:191}
B.bmA.prototype={
$2(d,e){var w,v=this.a,u=J.S(v),t=u.h(v,d)
if(t==null)v=e==null?null:u.h(v,e)
else v=t
if(v==null)v=this.b.h(0,d)
if(v==null)v=e==null?null:this.b.h(0,e)
w=B.cF(v)
return w.length===0?null:w},
$1(d){return this.$2(d,null)},
$S:1647}
B.bS9.prototype={
$1(d){var w=J.S(d),v=w.h(d,"area")
return B.cF(v==null?w.h(d,"disciplina"):v)},
$S:73}
B.bSa.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSb.prototype={
$1(d){return B.cF(J.w(d,"disciplina"))},
$S:73}
B.bSc.prototype={
$1(d){return d.length!==0},
$S:1}
B.bS4.prototype={
$1(d){var w=d.a
return w.length===0||this.a.E(0,w)},
$S:z+1}
B.bS3.prototype={
$1(d){return B.ebl(this.a,d)},
$S:1}
B.bRM.prototype={
$2(d,e){return d.length===0||C.c.aN(d,new B.bRN(e))},
$S:1648}
B.bRN.prototype={
$1(d){return C.b.k(B.cF(this.a).toLowerCase(),d.toLowerCase())},
$S:1}
B.bRL.prototype={
$1(d){var w,v,u=this.b,t=this.c,s=d.e,r=!1
if(u.$2(t.c,s)){w=t.d
if(w.length===0||C.c.aN(w,new B.bRJ(d))){w=t.e
v=J.S(w)
if(v.gae(w)||v.aN(w,new B.bRK(d)))if(u.$2(t.r,d.y)){u=t.f
if(u.length===0||C.c.k(u,d.x))if(this.a.bRP(d,t.w)){u=t.b
u=u==null||C.b.k(B.cF(s).toLowerCase(),u.toLowerCase())}else u=r
else u=r}else u=r
else u=r}else u=r}else u=r
return u},
$S:z+1}
B.bRJ.prototype={
$1(d){return B.cF(this.a.r).toLowerCase()===d.toLowerCase()},
$S:1}
B.bRK.prototype={
$1(d){return B.cF(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bRF.prototype={
$1(d){return D.dTJ.k(0,d)},
$S:1}
B.bRG.prototype={
$1(d){var w,v,u,t=this.a
if(t.k(0,"favoritas")&&!this.b.k(0,d.a))return!1
w=this.c
v=d.a
u=w.W(0,v)
if(t.k(0,"nao_resolvidas")&&u)return!1
if(t.k(0,"resolvidas")&&!u)return!1
if(t.k(0,"acertei")&&w.h(0,v)!==!0)return!1
if(t.k(0,"errei")&&w.h(0,v)!==!1)return!1
return!0},
$S:z+1}
B.bS1.prototype={
$1(d){return d.gn6()},
$S:z+1}
B.bS2.prototype={
$0(){return this.a},
$S:z+3}
B.bRX.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a.a3("questoes").aB(0,t.b)
r=B
w=3
return A.b(A.jQ(s.f6(s.f9("base_legal","ilike."+("%art%"+A.n(t.c.ax)+"%"))),s.$ti.c).bH(2000),$async$$0)
case 3:u=r.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bRY.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a.a3("questoes").aB(0,t.b)
r=t.c
s=A.jQ(s.f6(s.f9("disciplina","ilike."+("%"+A.n(r.ch)+"%"))),s.$ti.c)
q=B
w=3
return A.b(A.jQ(s.f6(s.f9("base_legal","ilike."+("%art%"+A.n(r.ax)+"%"))),s.$ti.c).bH(2000),$async$$0)
case 3:u=q.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bRZ.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a.a3("questoes").aB(0,t.b)
r=B
w=3
return A.b(A.jQ(s.f6(s.f9("base_legal","ilike."+("%"+A.n(t.c.ay)+"%"))),s.$ti.c).bH(2000),$async$$0)
case 3:u=r.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bS_.prototype={
$1(d){return d.gn6()},
$S:z+1}
B.bS0.prototype={
$1(d){var w,v=this.a,u=v.at
u.toString
w=v.ax
w.toString
return B.f61(d,w,v.ay,u,v.ch)},
$S:z+1}
B.bRR.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a.a3("flashcards_cards").aB(0,t.b).ab("lei_slug",t.c)
r=t.d.z
r.toString
q=B
w=3
return A.b(s.ab("artigo_numero",r).bH(500),$async$$0)
case 3:u=q.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bRS.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=B
w=3
return A.b(t.a.a3("flashcards_cards").aB(0,t.b).ab("lei_slug",t.c).ab("artigo_numero",A.n(t.d.z)).bH(500),$async$$0)
case 3:u=s.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bRT.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=B
w=3
return A.b(t.a.a3("flashcards_cards").aB(0,t.b).ab("lei_slug",t.c).bH(2000),$async$$0)
case 3:u=s.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bRU.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a.a3("flashcards_cards").aB(0,t.b)
r=B
w=3
return A.b(A.jQ(s.f6(s.f9("base_legal","ilike."+("%art%"+A.n(t.c.z)+"%"))),s.$ti.c).bH(2000),$async$$0)
case 3:u=r.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bRV.prototype={
$1(d){return d.gXS()},
$S:z+0}
B.bRW.prototype={
$1(d){var w,v=this.a,u=v.y
u.toString
w=v.z
w.toString
return B.f2a(d,w,v.Q,u)},
$S:z+0}
B.bSo.prototype={
$1(d){return d.gn6()},
$S:z+1}
B.bSn.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.a.a3("questoes").aB(0,y.d)
q=t.b
p=q.b
if(p!=null){s=r
r=A.jQ(s.f6(s.f9("disciplina","ilike."+("%"+p+"%"))),s.$ti.c)}p=q.c
s=p.length
if(s===1){s=r
r=A.jQ(s.f6(s.f9("disciplina","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.iv("disciplina",p)
p=q.d
if(p.length!==0)r=r.iv("tema_central",p)
p=q.e
if(J.ch(p))r=r.iv("assunto",p)
p=q.r
s=p.length
if(s===1){s=r
r=A.jQ(s.f6(s.f9("banca","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.iv("banca",p)
q=q.f
if(q.length!==0)r=r.iv("ano",q)
q=r.bH(t.c)
o=B
w=3
return A.b(q,$async$$0)
case 3:u=o.nc(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:69}
B.bSp.prototype={
$1(d){return d.gn6()},
$S:z+1}
B.bSq.prototype={
$1(d){return d.gn6()},
$S:z+1}
B.bRH.prototype={
$1(d){return this.a.a3("questoes_respostas").eM(0,d)},
$S:652}
B.bRI.prototype={
$1(d){return this.a.a3("flashcards_progresso").hC(d,"user_id,card_id")},
$S:652}
B.bS5.prototype={
$1(d){return B.cF(J.w(d,"area"))},
$S:73}
B.bS6.prototype={
$1(d){return d.length!==0},
$S:1}
B.bS7.prototype={
$1(d){return B.cF(J.w(d,"area"))},
$S:73}
B.bS8.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSs.prototype={
$1(d){return B.cF(J.w(d,"tema"))},
$S:73}
B.bSt.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSu.prototype={
$1(d){return B.cF(J.w(d,"tema"))},
$S:73}
B.bSv.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSd.prototype={
$2(d,e){var w=B.cF(J.w(d,"lei_slug")).length===0,v=!w
switch(e){case"lei_artigo":w=v
break
case"materias":break
default:w=!0
break}return w},
$S:1650}
B.bSi.prototype={
$1(d){var w,v,u,t=B.cF(d.e),s=this.a,r=s.guS().length===0||C.c.aN(s.guS(),new B.bSj(t.toLowerCase()))
t=s.f
w=t.length===0||C.c.aN(t,new B.bSk(d))
switch(s.b){case"lei_artigo":t=B.cF(d.Q).length!==0
break
case"materias":t=B.cF(d.Q).length===0
break
default:t=!0
break}v=B.cF(d.ay)
s=s.x
u=s.length===0||C.c.aN(s,new B.bSl(v.toLowerCase()))
return r&&w&&t&&u},
$S:z+0}
B.bSj.prototype={
$1(d){var w=d.toLowerCase(),v=this.a
return C.b.k(v,w)||C.b.k(w,v)},
$S:1}
B.bSk.prototype={
$1(d){return B.cF(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSl.prototype={
$1(d){return C.b.k(this.a,d.toLowerCase())},
$S:1}
B.bSe.prototype={
$1(d){return d.gXS()&&this.a.$1(d)},
$S:z+0}
B.bSm.prototype={
$1(d){var w=A.a5(d,"\\","\\\\")
w=A.a5(w,"%","\\%")
return A.a5(w,"_","\\_")},
$S:7}
B.bSf.prototype={
$1(d){return d.gXS()&&this.a.$1(d)},
$S:z+0}
B.bSg.prototype={
$1(d){return d.gXS()},
$S:z+0}
B.bSh.prototype={
$1(d){return C.b.k(B.cF(d.d).toLowerCase(),this.a.c.toLowerCase())},
$S:z+0}
B.bRO.prototype={
$1(d){return this.a.h(0,d.a)==="revisar"},
$S:z+0}
B.bRP.prototype={
$1(d){return this.a.h(0,d.a)==="compreendido"},
$S:z+0}
B.bRQ.prototype={
$1(d){return!this.a.W(0,d.a)},
$S:z+0}
B.bSr.prototype={
$1(d){var w,v,u
try{w=A.bX(x.f.a(C.R.bx(0,d,null)),x.N,x.z)
v=B.cF(J.w(w,"nome")).toLowerCase()===C.b.q(this.a).toLowerCase()&&C.R.bn(J.w(w,"filtros"),null)===this.b
return v}catch(u){return!1}},
$S:1};(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff
w(B,"av6","cF",4)
w(B,"a5f","eJZ",5)
w(B,"e0n","eFS",6)
v(B.KT.prototype,"gc1B",0,0,null,["$3$area$materia$segmento","$0","$1$materia"],["Eg","c1C","c1D"],2,0,0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.aim,A.Q)
w(B.aNb,A.Z)
v(A.bA,[B.c5G,B.dPA,B.e1i,B.bmA,B.bS9,B.bSa,B.bSb,B.bSc,B.bS4,B.bS3,B.bRN,B.bRL,B.bRJ,B.bRK,B.bRF,B.bRG,B.bS1,B.bS_,B.bS0,B.bRV,B.bRW,B.bSo,B.bSp,B.bSq,B.bRH,B.bRI,B.bS5,B.bS6,B.bS7,B.bS8,B.bSs,B.bSt,B.bSu,B.bSv,B.bSi,B.bSj,B.bSk,B.bSl,B.bSe,B.bSm,B.bSf,B.bSg,B.bSh,B.bRO,B.bRP,B.bRQ,B.bSr])
v(A.co,[B.c5I,B.bED,B.bRM,B.bSd])
v(A.c7,[B.c5H,B.c5F,B.bS2,B.bRX,B.bRY,B.bRZ,B.bRR,B.bRS,B.bRT,B.bRU,B.bSn])
v(A.T,[B.hE,B.p_,B.KT])})()
A.bm(b.typeUniverse,JSON.parse('{"aim":{"Q":[],"h":[]},"aNb":{"Z":["aim"]}}'))
var y={h:"Chave publica nao configurada nesta build.",d:"id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal"}
var x=(function rtii(){var w=A.G
return{M:w("c5<c>"),G:w("p_"),R:w("o<fQ>"),t:w("o<X<c,@>>"),B:w("o<JB>"),O:w("o<hE>"),s:w("o<c>"),D:w("o<h>"),m:w("o<c?>"),l:w("o<aa<O<X<c,@>>>()>"),w:w("O<p_>"),p:w("O<X<c,@>>"),b:w("O<hE>"),a:w("O<c>"),j:w("O<@>"),P:w("X<c,@>"),f:w("X<@,@>"),C:w("ab<c?,c>"),K:w("T"),X:w("hE"),k:w("+enviados,restantes(p,p)"),N:w("c"),W:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),Q:w("T?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Cw=new A.E(1,0.7803921568627451,0.7019607843137254,1,C.p)
D.b6m=new A.P(14,11,14,6)
D.bwi=new A.a7(N.ph,18,D.Cw,null,null,null)
D.c8i=w(["id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal,lei_slug,artigo_numero,lei_nome",y.d],x.s)
D.cmI=w([1,3,7,15,30,60],A.G("o<p>"))
D.cx8=w(["cf88","cf"],x.s)
D.cx9=w(["cf","cf88"],x.s)
D.G3=w([],A.G("o<p_>"))
D.pF=w([],x.O)
D.cK5=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug","id,area,tema,subtema,pergunta,resposta"],x.s)
D.cOW=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,artigo_numero"],x.s)
D.afH=w(["questoes","aprender_blocos"],x.s)
D.dfP={cf:0,cf88:1,constituicaofederal:2,codigopenal:3,codigocivil:4}
D.am9=new A.a4(D.dfP,["cf88","cf","cf88","cp","cc"],A.G("a4<c,c>"))
D.det={cp:0,cf88:1,cf:2,cc:3,cpc:4,cpp:5,clt:6,cdc:7,eca:8,ctn:9}
D.cen=w(["codigo penal","decreto-lei 2.848","decreto lei 2848"],x.s)
D.a8Q=w(["constituicao federal","constituicao de 1988","cf/88","cf 88"],x.s)
D.csz=w(["codigo civil","lei 10.406","lei 10406"],x.s)
D.cyo=w(["codigo de processo civil","lei 13.105","lei 13105"],x.s)
D.cju=w(["codigo de processo penal","decreto-lei 3.689","decreto lei 3689"],x.s)
D.cjo=w(["consolidacao das leis do trabalho","decreto-lei 5.452"],x.s)
D.cHb=w(["codigo de defesa do consumidor","lei 8.078","lei 8078"],x.s)
D.cpv=w(["estatuto da crianca e do adolescente","lei 8.069","lei 8069"],x.s)
D.crA=w(["codigo tributario nacional","lei 5.172","lei 5172"],x.s)
D.d1P=new A.a4(D.det,[D.cen,D.a8Q,D.a8Q,D.csz,D.cyo,D.cju,D.cjo,D.cHb,D.cpv,D.crA],A.G("a4<c,O<c>>"))
D.dFU=new A.an7(0,0)
D.dhd={nao_resolvidas:0,resolvidas:1,acertei:2,errei:3}
D.dTJ=new A.c5(D.dhd,4,x.M)
D.dfh={revisar:0,compreendidos:1,novos:2,novo:3}
D.dU9=new A.c5(D.dfh,4,x.M)
D.awv=new A.u(!0,null,null,null,null,null,26,C.d3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eak=new A.u(!0,null,null,null,null,null,null,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayo=new A.H("Filtro avan\xe7ado",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["A9za1ORW7ZD+AzHT+NaMSOXGY1Q="]=a.current})($__dart_deferred_initializers__);