((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,A={
aZ2(d){var x,w=C.S("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a6(d.toLowerCase(),w,"a")
x=C.S("[\xe9\xea]",!0,!1,!1,!1)
w=C.a6(w,x,"e")
w=C.a6(w,"\xed","i")
x=C.S("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a6(w,x,"o")
w=C.a6(w,"\xfa","u")
return C.a6(w,"\xe7","c")},
eOz(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.q(d),n=A.aZ2(o),m=C.S("(\\d+)",!0,!1,!1,!1).bo(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eT(w,p,p)}if(f===B.J0){v={}
v.a=e
for(u=0;u<9;++u){t=B.Gf[u]
w=A.aZ2(t.a)
if(C.dD(n,w,0)||D.c.aO(t.d,new A.dJk(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.Gf)
s=D.c.eD(B.rh,new A.dJl(v),new A.dJm())
w=x==null?v.a.c:x
return new C.akc([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rh[u]
q=A.aZ2(s.e)
if(q.length>=2){w=C.S("(^|[^a-z0-9])"+C.GM(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.aZ2(s.a)
w=C.dD(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eD(B.rh,new A.dJn(),new A.dJo())
return new C.akc([x==null?5:x,r,null,o])},
ewG(d){return new A.K2(d,null)},
ezQ(){var x=D.c.eD(B.rh,new A.c43(),new A.c44()),w=D.c.gN(B.Gf)
return new A.agO(x,B.axy,w,new C.ci(new C.em("artigo 5 do C\xf3digo Penal",D.dB,D.cs),$.aD()))},
aEW:function aEW(d,e){this.a=d
this.b=e},
w3:function w3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ut:function ut(d,e){this.a=d
this.e=e},
dJk:function dJk(d){this.a=d},
dJl:function dJl(d){this.a=d},
dJm:function dJm(){},
dJn:function dJn(){},
dJo:function dJo(){},
K2:function K2(d,e){this.c=d
this.a=e},
agO:function agO(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
c43:function c43(){},
c44:function c44(){},
c45:function c45(d,e){this.a=d
this.b=e},
c4a:function c4a(d){this.a=d},
c49:function c49(d){this.a=d},
c4b:function c4b(d){this.a=d},
c48:function c48(d){this.a=d},
c4d:function c4d(){},
c4c:function c4c(d){this.a=d},
c47:function c47(d,e){this.a=d
this.b=e},
c46:function c46(d,e){this.a=d
this.b=e},
c4e:function c4e(d){this.a=d},
aeV:function aeV(d,e,f){this.c=d
this.d=e
this.a=f},
aGN:function aGN(){var _=this
_.e=_.d=$
_.c=_.a=null},
bWa:function bWa(d){this.a=d},
bWb:function bWb(d){this.a=d}},B,F,H,E,I
C=c[0]
D=c[2]
G=c[343]
A=a.updateHolder(c[10],A)
B=c[342]
F=c[345]
H=c[245]
E=c[243]
I=c[344]
A.aEW.prototype={
R(){return"TipoBuscaAtlas."+this.b}}
A.w3.prototype={}
A.ut.prototype={}
A.K2.prototype={
K(){return A.ezQ()}}
A.agO.prototype={
p(){var x=this.x
x.a1$=$.aD()
x.Y$=0
this.a5()},
bBw(d){var x,w,v
if(this.c==null||!D.b.O(d,"atlas-funcao:"))return
x=D.b.aA(d,13)
for(w=0;w<8;++w){v=B.cLa[w]
if(v.a===x){this.Yi(v)
return}}},
aig(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.c45(x,A.eOz(w,x.r,v)))},
gbcS(){var x,w,v=this,u=v.d,t=u.y.J(),s=v.e,r=v.f,q=r===B.J0,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.q(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a5(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
Yi(d){return this.b9r(d)},
b9r(d){var x=0,w=C.l(y.v),v,u=this,t,s
var $async$Yi=C.h(function(e,f){if(e===1)return C.i(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbcS()),$async$Yi)
case 3:x=1
break
case 1:return C.j(v,w)}})
return C.k($async$Yi,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.J0,s=C.eU(u,D.K,u,u,0,u,u,u,u,u,B.ehO,u),r=y.u
r=C.a([new C.C(B.a05,C.M(C.a([E.jg(u,B.f9G,G.ax6,u,u,new A.c4a(v),u,!t,u,u,u,u),D.O,E.jg(u,B.fe2,B.ejf,u,u,new A.c4b(v),u,t,u,u,u,u)],r),D.j,u,D.d,D.e,0,u,u),u)],r)
if(t)r.push(new C.aa(u,42,H.fO(!0,u,u,new A.c4c(v),9,u,D.cc,u,u,D.F,new A.c4d(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.b5(u,u,u,u,B.bt0,u,u,v.gbGH(),u,u,u,"Pesquisar",u)
r.push(new C.C(B.a05,C.cT(u,D.t,!1,u,!0,D.v,u,C.cX(),v.x,u,u,u,u,u,2,C.eb(u,new C.cb(4,C.p(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.u0,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.dZX,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.buj,u,u,u,u,u,u,w,u,u,u,u,u,u),D.G,!0,u,u,!0,u,!1,u,D.aI,u,u,u,B.f9q,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.c4e(v),u,!1,u,u,!1,u,!0,u,D.ak,u,u,u,u,u,u,u,u,u,u,u,D.bz,!0,D.ag,u,D.aP,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.C(B.b31,new C.bW(D.a8,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,I.avG,u,u,u),u),u))
r.push(C.Z(new A.aeV("assets/atlas-juridico/index.html",v.gbBv(),u),1))
return C.bx(s,B.aWy,C.cg(!0,C.x(r,D.j,u,D.d,D.e,0,D.i),D.W,!0),u,u,u)}}
A.aeV.prototype={
K(){return new A.aGN()},
c61(d){return this.d.$1(d)}}
A.aGN.prototype={
a2(){var x,w,v=this
v.a7()
x=C.FM().aj("assets/"+v.a.c).n(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.c0()
v.d=w
$.GU()
$.rn().rb(w,new A.bWa(x),!0)
w=C.dN(new A.bWb(v))
v.e!==$&&C.c0()
v.e=w
b.G.window.addEventListener("message",w)},
p(){var x=b.G.window,w=this.e
w===$&&C.f()
x.removeEventListener("message",w)
this.a5()},
A(d){var x=this.d
x===$&&C.f()
return C.a8g(null,D.rK,x)}}
var z=a.updateTypes(["~(c)","~()","Hy(D,o)"])
A.dJk.prototype={
$1(d){return D.b.k(this.a,A.aZ2(d))},
$S:1}
A.dJl.prototype={
$1(d){return d.d===this.a.a.b},
$S:53}
A.dJm.prototype={
$0(){return D.c.gN(B.rh)},
$S:175}
A.dJn.prototype={
$1(d){return d.d==="cp"},
$S:53}
A.dJo.prototype={
$0(){return D.c.gN(B.rh)},
$S:175}
A.c43.prototype={
$1(d){return d.d==="cp"},
$S:53}
A.c44.prototype={
$0(){return D.c.gN(B.rh)},
$S:175}
A.c45.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.c4a.prototype={
$1(d){var x=this.a
return x.l(new A.c49(x))},
$S:6}
A.c49.prototype={
$0(){var x=this.a
x.f=B.axy
x.w=""},
$S:0}
A.c4b.prototype={
$1(d){var x=this.a
return x.l(new A.c48(x))},
$S:6}
A.c48.prototype={
$0(){var x=this.a
x.f=B.J0
x.w=""},
$S:0}
A.c4d.prototype={
$2(d,e){return D.O},
$S:11}
A.c4c.prototype={
$2(d,e){var x=null,w=B.Gf[e],v=w.a,u=this.a
return E.jg(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.c47(u,w),x,u.r.a===v,x,x,x,x)},
$S:z+2}
A.c47.prototype={
$1(d){var x=this.a
x.l(new A.c46(x,this.b))
x.aig()},
$S:6}
A.c46.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.c4e.prototype={
$1(d){return this.a.aig()},
$S:3}
A.bWa.prototype={
$1(d){var x=C.biv()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:166}
A.bWb.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.c61(C.bf(w))}},
$S:13};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.agO.prototype,"gbBv","bBw",0)
w(v,"gbGH","aig",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aEW,C.fg)
w(C.Q,[A.w3,A.ut])
w(C.bY,[A.dJk,A.dJl,A.dJn,A.c43,A.c4a,A.c4b,A.c47,A.c4e,A.bWa,A.bWb])
w(C.ck,[A.dJm,A.dJo,A.c44,A.c45,A.c49,A.c48,A.c46])
w(C.X,[A.K2,A.aeV])
w(C.a7,[A.agO,A.aGN])
w(C.cK,[A.c4d,A.c4c])})()
C.bF(b.typeUniverse,JSON.parse('{"K2":{"X":[],"m":[]},"agO":{"a7":["K2"]},"aeV":{"X":[],"m":[]},"aGN":{"a7":["aeV"]}}'))
var y={x:C.K("q<c>"),u:C.K("q<m>"),w:C.K("c"),q:C.K("z<c>"),y:C.K("Q?"),v:C.K("~")};(function constants(){var x=a.makeConstList
B.aWy=new C.F(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.q)
B.b31=new C.O(16,0,16,4)
B.a05=new C.O(16,2,16,6)
B.bt0=new C.a4(D.ll,null,D.bW,null,null,null)
B.buj=new C.a4(D.cS,null,D.b6,null,null,null)
B.bUV=new C.br("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.ae,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.cV)
B.bWg=new C.br("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.ae,"cf88","CF","constituicao","cf","",D.t,D.aj)
B.bUZ=new C.br("C\xf3digo Civil","Lei n\xba 10.406/2002",D.ae,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.d7)
B.bWH=new C.br("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.ae,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bj)
B.bWW=new C.br("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.ae,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cm)
B.bVA=new C.br("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.ae,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.j9)
B.bV_=new C.br("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.ae,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.jI)
B.bWX=new C.br("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.ae,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.dm)
B.bVV=new C.br("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.ae,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.fI)
B.rh=x([B.bUV,B.bWg,B.bUZ,B.bWH,B.bWW,B.bVA,B.bV_,B.bWX,B.bVV],C.K("q<br>"))
B.d4W=new A.ut("flashcards","/flashcards")
B.d5_=new A.ut("ler-artigo","/vade-mecum")
B.d4V=new A.ut("questoes","/questoes")
B.d4Y=new A.ut("licao","/licoes")
B.d4X=new A.ut("resumo","/resumos-juridicos")
B.d4Z=new A.ut("lei-seca","/lei-seca-audio")
B.d4U=new A.ut("mapa","/mapas-mentais")
B.d50=new A.ut("chat","/chat-juridico")
B.cLa=x([B.d4W,B.d5_,B.d4V,B.d4Y,B.d4X,B.d4Z,B.d4U,B.d50],C.K("q<ut>"))
B.cFj=x(["penal","crime","pena"],y.x)
B.d3s=new A.w3("Penal","cp",5,B.cFj)
B.ccT=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.d3u=new A.w3("Constitucional","cf88",5,B.ccT)
B.c5u=x(["civil","contrato","fam\xedlia"],y.x)
B.d3v=new A.w3("Civil","cc",1,B.c5u)
B.c9U=x(["processo civil","processual civil"],y.x)
B.d3r=new A.w3("Processo Civil","cpc",1,B.c9U)
B.cbl=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.d3q=new A.w3("Processo Penal","cpp",1,B.cbl)
B.d3t=new A.w3("Trabalho","clt",1,F.aeI)
B.d3w=new A.w3("Consumidor","cdc",1,F.abh)
B.cgt=x(["crian\xe7a","adolescente","eca"],y.x)
B.d3p=new A.w3("Crian\xe7a e Adolescente","eca",1,B.cgt)
B.c7C=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.d3o=new A.w3("Tribut\xe1rio","ctn",1,B.c7C)
B.Gf=x([B.d3s,B.d3u,B.d3v,B.d3r,B.d3q,B.d3t,B.d3w,B.d3p,B.d3o],C.K("q<w3>"))
B.dZX=new C.t(!0,D.la,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ehO=new C.E("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.ejf=new C.E("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.axy=new A.aEW(0,"leis")
B.J0=new A.aEW(1,"materias")
B.f9q=new C.z("atlas-busca",y.q)
B.f9G=new C.z("atlas-busca-leis",y.q)
B.fe2=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["d/sA2BT4NZQQrZV3qDcESiMlFIU="]=a.current})($__dart_deferred_initializers__);