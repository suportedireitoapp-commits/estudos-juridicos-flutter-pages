((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,F,A={
aYN(d){var x,w=C.S("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a6(d.toLowerCase(),w,"a")
x=C.S("[\xe9\xea]",!0,!1,!1,!1)
w=C.a6(w,x,"e")
w=C.a6(w,"\xed","i")
x=C.S("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a6(w,x,"o")
w=C.a6(w,"\xfa","u")
return C.a6(w,"\xe7","c")},
eNI(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.q(d),n=A.aYN(o),m=C.S("(\\d+)",!0,!1,!1,!1).br(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eX(w,p,p)}if(f===B.IS){v={}
v.a=e
for(u=0;u<9;++u){t=B.G6[u]
w=A.aYN(t.a)
if(C.ds(n,w,0)||D.c.aO(t.d,new A.dIM(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.G6)
s=D.c.eB(B.rg,new A.dIN(v),new A.dIO())
w=x==null?v.a.c:x
return new C.ak1([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rg[u]
q=A.aYN(s.e)
if(q.length>=2){w=C.S("(^|[^a-z0-9])"+C.GO(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.aYN(s.a)
w=C.ds(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eB(B.rg,new A.dIP(),new A.dIQ())
return new C.ak1([x==null?5:x,r,null,o])},
evW(d){return new A.K1(d,null)},
ez1(){var x=D.c.eB(B.rg,new A.c3l(),new A.c3m()),w=D.c.gN(B.G6)
return new A.agD(x,B.axF,w,new C.ci(new C.el("artigo 5 do C\xf3digo Penal",D.dB,D.cs),$.aD()))},
aEH:function aEH(d,e){this.a=d
this.b=e},
w4:function w4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ut:function ut(d,e){this.a=d
this.e=e},
dIM:function dIM(d){this.a=d},
dIN:function dIN(d){this.a=d},
dIO:function dIO(){},
dIP:function dIP(){},
dIQ:function dIQ(){},
K1:function K1(d,e){this.c=d
this.a=e},
agD:function agD(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
c3l:function c3l(){},
c3m:function c3m(){},
c3n:function c3n(d,e){this.a=d
this.b=e},
c3s:function c3s(d){this.a=d},
c3r:function c3r(d){this.a=d},
c3t:function c3t(d){this.a=d},
c3q:function c3q(d){this.a=d},
c3v:function c3v(){},
c3u:function c3u(d){this.a=d},
c3p:function c3p(d,e){this.a=d
this.b=e},
c3o:function c3o(d,e){this.a=d
this.b=e},
c3w:function c3w(d){this.a=d},
aeK:function aeK(d,e,f){this.c=d
this.d=e
this.a=f},
aGx:function aGx(){var _=this
_.e=_.d=$
_.c=_.a=null},
bVw:function bVw(d){this.a=d},
bVx:function bVx(d){this.a=d}},B,H,E,I
C=c[0]
D=c[2]
G=c[342]
F=c[344]
A=a.updateHolder(c[10],A)
B=c[341]
H=c[343]
E=c[243]
I=c[244]
A.aEH.prototype={
R(){return"TipoBuscaAtlas."+this.b}}
A.w4.prototype={}
A.ut.prototype={}
A.K1.prototype={
K(){return A.ez1()}}
A.agD.prototype={
p(){var x=this.x
x.a1$=$.aD()
x.Y$=0
this.a5()},
bBI(d){var x,w,v
if(this.c==null||!D.b.O(d,"atlas-funcao:"))return
x=D.b.az(d,13)
for(w=0;w<8;++w){v=B.cLQ[w]
if(v.a===x){this.Yq(v)
return}}},
aij(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.c3n(x,A.eNI(w,x.r,v)))},
gbd4(){var x,w,v=this,u=v.d,t=u.y.J(),s=v.e,r=v.f,q=r===B.IS,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.q(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a5(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
Yq(d){return this.b9C(d)},
b9C(d){var x=0,w=C.l(y.v),v,u=this,t,s
var $async$Yq=C.h(function(e,f){if(e===1)return C.i(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbd4()),$async$Yq)
case 3:x=1
break
case 1:return C.j(v,w)}})
return C.k($async$Yq,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.IS,s=C.eY(u,D.J,u,u,0,u,u,u,u,u,B.ei8,u),r=y.u
r=C.a([new C.B(B.a_Z,C.M(C.a([E.iG(u,B.fa_,G.axc,u,u,new A.c3s(v),!t,u,u,u,u),D.O,E.iG(u,B.fek,B.ejA,u,u,new A.c3t(v),t,u,u,u,u)],r),D.j,u,D.d,D.e,0,u,u),u)],r)
if(t)r.push(new C.ac(u,42,I.fU(!0,u,u,new A.c3u(v),9,u,D.cg,u,u,D.F,new A.c3v(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.b5(u,u,u,u,B.bty,u,u,v.gbGR(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a_Z,C.cT(u,D.t,!1,u,!0,D.v,u,C.cW(),v.x,u,u,u,u,u,2,C.eb(u,new C.cb(4,C.p(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.qq,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e_u,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.buS,u,u,u,u,u,u,w,u,u,u,u,u,u),D.H,!0,u,u,!0,u,!1,u,D.aH,u,u,u,B.f9K,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.c3w(v),u,!1,u,u,!1,u,!0,u,D.ak,u,u,u,u,u,u,u,u,u,u,u,D.bz,!0,D.ag,u,D.aQ,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b3B,new C.bW(D.a8,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,H.avK,u,u,u),u),u))
r.push(C.Z(new A.aeK("assets/atlas-juridico/index.html",v.gbBH(),u),1))
return C.by(s,B.aX3,C.ch(!0,C.x(r,D.j,u,D.d,D.e,0,D.i),D.W,!0),u,u,u)}}
A.aeK.prototype={
K(){return new A.aGx()},
c6b(d){return this.d.$1(d)}}
A.aGx.prototype={
a2(){var x,w,v=this
v.a7()
x=C.FO().aj("assets/"+v.a.c).n(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.c_()
v.d=w
$.GW()
$.ro().ra(w,new A.bVw(x),!0)
w=C.dM(new A.bVx(v))
v.e!==$&&C.c_()
v.e=w
b.G.window.addEventListener("message",w)},
p(){var x=b.G.window,w=this.e
w===$&&C.f()
x.removeEventListener("message",w)
this.a5()},
A(d){var x=this.d
x===$&&C.f()
return C.a86(null,D.rJ,x)}}
var z=a.updateTypes(["~(c)","~()","Hz(D,o)"])
A.dIM.prototype={
$1(d){return D.b.k(this.a,A.aYN(d))},
$S:1}
A.dIN.prototype={
$1(d){return d.d===this.a.a.b},
$S:50}
A.dIO.prototype={
$0(){return D.c.gN(B.rg)},
$S:165}
A.dIP.prototype={
$1(d){return d.d==="cp"},
$S:50}
A.dIQ.prototype={
$0(){return D.c.gN(B.rg)},
$S:165}
A.c3l.prototype={
$1(d){return d.d==="cp"},
$S:50}
A.c3m.prototype={
$0(){return D.c.gN(B.rg)},
$S:165}
A.c3n.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.c3s.prototype={
$1(d){var x=this.a
return x.l(new A.c3r(x))},
$S:6}
A.c3r.prototype={
$0(){var x=this.a
x.f=B.axF
x.w=""},
$S:0}
A.c3t.prototype={
$1(d){var x=this.a
return x.l(new A.c3q(x))},
$S:6}
A.c3q.prototype={
$0(){var x=this.a
x.f=B.IS
x.w=""},
$S:0}
A.c3v.prototype={
$2(d,e){return D.O},
$S:12}
A.c3u.prototype={
$2(d,e){var x=null,w=B.G6[e],v=w.a,u=this.a
return E.iG(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.c3p(u,w),u.r.a===v,x,x,x,x)},
$S:z+2}
A.c3p.prototype={
$1(d){var x=this.a
x.l(new A.c3o(x,this.b))
x.aij()},
$S:6}
A.c3o.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.c3w.prototype={
$1(d){return this.a.aij()},
$S:3}
A.bVw.prototype={
$1(d){var x=C.bia()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:184}
A.bVx.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.c6b(C.be(w))}},
$S:13};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.agD.prototype,"gbBH","bBI",0)
w(v,"gbGR","aij",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aEH,C.fk)
w(C.Q,[A.w4,A.ut])
w(C.c0,[A.dIM,A.dIN,A.dIP,A.c3l,A.c3s,A.c3t,A.c3p,A.c3w,A.bVw,A.bVx])
w(C.ck,[A.dIO,A.dIQ,A.c3m,A.c3n,A.c3r,A.c3q,A.c3o])
w(C.X,[A.K1,A.aeK])
w(C.a7,[A.agD,A.aGx])
w(C.cK,[A.c3v,A.c3u])})()
C.bE(b.typeUniverse,JSON.parse('{"K1":{"X":[],"m":[]},"agD":{"a7":["K1"]},"aeK":{"X":[],"m":[]},"aGx":{"a7":["aeK"]}}'))
var y={x:C.K("q<c>"),u:C.K("q<m>"),w:C.K("c"),q:C.K("z<c>"),y:C.K("Q?"),v:C.K("~")};(function constants(){var x=a.makeConstList
B.aX3=new C.F(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b3B=new C.O(16,0,16,4)
B.a_Z=new C.O(16,2,16,6)
B.bty=new C.a4(D.kw,null,D.bT,null,null,null)
B.buS=new C.a4(D.cX,null,D.b5,null,null,null)
B.bVv=new C.br("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.af,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.cV)
B.bWR=new C.br("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.af,"cf88","CF","constituicao","cf","",D.t,D.aj)
B.bVz=new C.br("C\xf3digo Civil","Lei n\xba 10.406/2002",D.af,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.d8)
B.bXh=new C.br("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.af,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bj)
B.bXw=new C.br("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.af,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cn)
B.bWa=new C.br("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.af,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.j8)
B.bVA=new C.br("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.af,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.jG)
B.bXx=new C.br("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.af,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.dm)
B.bWv=new C.br("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.af,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.fJ)
B.rg=x([B.bVv,B.bWR,B.bVz,B.bXh,B.bXw,B.bWa,B.bVA,B.bXx,B.bWv],C.K("q<br>"))
B.d5B=new A.ut("flashcards","/flashcards")
B.d5F=new A.ut("ler-artigo","/vade-mecum")
B.d5A=new A.ut("questoes","/questoes")
B.d5D=new A.ut("licao","/licoes")
B.d5C=new A.ut("resumo","/resumos-juridicos")
B.d5E=new A.ut("lei-seca","/lei-seca-audio")
B.d5z=new A.ut("mapa","/mapas-mentais")
B.d5G=new A.ut("chat","/chat-juridico")
B.cLQ=x([B.d5B,B.d5F,B.d5A,B.d5D,B.d5C,B.d5E,B.d5z,B.d5G],C.K("q<ut>"))
B.cFY=x(["penal","crime","pena"],y.x)
B.d47=new A.w4("Penal","cp",5,B.cFY)
B.cdx=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.d49=new A.w4("Constitucional","cf88",5,B.cdx)
B.c66=x(["civil","contrato","fam\xedlia"],y.x)
B.d4a=new A.w4("Civil","cc",1,B.c66)
B.caw=x(["processo civil","processual civil"],y.x)
B.d46=new A.w4("Processo Civil","cpc",1,B.caw)
B.cbY=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.d45=new A.w4("Processo Penal","cpp",1,B.cbY)
B.d48=new A.w4("Trabalho","clt",1,F.aeF)
B.d4b=new A.w4("Consumidor","cdc",1,F.abd)
B.ch8=x(["crian\xe7a","adolescente","eca"],y.x)
B.d44=new A.w4("Crian\xe7a e Adolescente","eca",1,B.ch8)
B.c8d=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.d43=new A.w4("Tribut\xe1rio","ctn",1,B.c8d)
B.G6=x([B.d47,B.d49,B.d4a,B.d46,B.d45,B.d48,B.d4b,B.d44,B.d43],C.K("q<w4>"))
B.e_u=new C.t(!0,D.lc,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ei8=new C.E("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.ejA=new C.E("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.axF=new A.aEH(0,"leis")
B.IS=new A.aEH(1,"materias")
B.f9K=new C.z("atlas-busca",y.q)
B.fa_=new C.z("atlas-busca-leis",y.q)
B.fek=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["G+MbKESKLnBPrXCQxYfInA68zGs="]=a.current})($__dart_deferred_initializers__);