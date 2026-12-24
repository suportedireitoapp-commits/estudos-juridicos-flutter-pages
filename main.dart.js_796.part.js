((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,E,H,A={
aYO(d){var x,w=C.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a7(d.toLowerCase(),w,"a")
x=C.V("[\xe9\xea]",!0,!1,!1,!1)
w=C.a7(w,x,"e")
w=C.a7(w,"\xed","i")
x=C.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a7(w,x,"o")
w=C.a7(w,"\xfa","u")
return C.a7(w,"\xe7","c")},
eMn(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.q(d),n=A.aYO(o),m=C.V("(\\d+)",!0,!1,!1,!1).bp(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eW(w,p,p)}if(f===B.Iw){v={}
v.a=e
for(u=0;u<9;++u){t=B.FN[u]
w=A.aYO(t.a)
if(C.dp(n,w,0)||D.c.aP(t.d,new A.dHA(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.FN)
s=D.c.eM(B.r8,new A.dHB(v),new A.dHC())
w=x==null?v.a.c:x
return new C.ak5([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.r8[u]
q=A.aYO(s.e)
if(q.length>=2){w=C.V("(^|[^a-z0-9])"+C.GH(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.aYO(s.a)
w=C.dp(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eM(B.r8,new A.dHD(),new A.dHE())
return new C.ak5([x==null?5:x,r,null,o])},
euK(d){return new A.JW(d,null)},
exP(){var x=D.c.eM(B.r8,new A.c3a(),new A.c3b()),w=D.c.gN(B.FN)
return new A.agF(x,B.aym,w,new C.cj(new C.em("artigo 5 do C\xf3digo Penal",D.dA,D.cr),$.ay()))},
aEL:function aEL(d,e){this.a=d
this.b=e},
w6:function w6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uu:function uu(d,e){this.a=d
this.e=e},
dHA:function dHA(d){this.a=d},
dHB:function dHB(d){this.a=d},
dHC:function dHC(){},
dHD:function dHD(){},
dHE:function dHE(){},
JW:function JW(d,e){this.c=d
this.a=e},
agF:function agF(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
c3a:function c3a(){},
c3b:function c3b(){},
c3c:function c3c(d,e){this.a=d
this.b=e},
c3h:function c3h(d){this.a=d},
c3g:function c3g(d){this.a=d},
c3i:function c3i(d){this.a=d},
c3f:function c3f(d){this.a=d},
c3k:function c3k(){},
c3j:function c3j(d){this.a=d},
c3e:function c3e(d,e){this.a=d
this.b=e},
c3d:function c3d(d,e){this.a=d
this.b=e},
c3l:function c3l(d){this.a=d},
aeM:function aeM(d,e,f){this.c=d
this.d=e
this.a=f},
aGz:function aGz(){var _=this
_.e=_.d=$
_.c=_.a=null},
bVk:function bVk(d){this.a=d},
bVl:function bVl(d){this.a=d}},B,F,I
C=c[0]
D=c[2]
G=c[355]
E=c[248]
H=c[249]
A=a.updateHolder(c[10],A)
B=c[353]
F=c[356]
I=c[354]
A.aEL.prototype={
R(){return"TipoBuscaAtlas."+this.b}}
A.w6.prototype={}
A.uu.prototype={}
A.JW.prototype={
K(){return A.exP()}}
A.agF.prototype={
p(){var x=this.x
x.a1$=$.ay()
x.Y$=0
this.a5()},
bBw(d){var x,w,v
if(this.c==null||!D.b.O(d,"atlas-funcao:"))return
x=D.b.aC(d,13)
for(w=0;w<8;++w){v=B.cMq[w]
if(v.a===x){this.Yt(v)
return}}},
aij(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.c3c(x,A.eMn(w,x.r,v)))},
gbcZ(){var x,w,v=this,u=v.d,t=u.y.J(),s=v.e,r=v.f,q=r===B.Iw,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.q(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a5(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
Yt(d){return this.b9F(d)},
b9F(d){var x=0,w=C.l(y.v),v,u=this,t,s
var $async$Yt=C.h(function(e,f){if(e===1)return C.i(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbcZ()),$async$Yt)
case 3:x=1
break
case 1:return C.j(v,w)}})
return C.k($async$Yt,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.Iw,s=C.f1(u,D.J,u,u,0,u,u,u,u,u,B.ejM,u),r=y.u
r=C.a([new C.B(B.a0f,C.M(C.a([E.iG(u,B.fbu,I.axU,u,u,new A.c3h(v),!t,u,u,u,u),D.P,E.iG(u,B.ffI,B.elc,u,u,new A.c3i(v),t,u,u,u,u)],r),D.j,u,D.d,D.e,0,u,u),u)],r)
if(t)r.push(new C.ab(u,42,H.fV(!0,u,u,new A.c3j(v),9,u,D.ch,u,u,D.F,new A.c3k(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.b6(u,u,u,u,B.bu9,u,u,v.gbGD(),u,u,u,u,u)
r.push(new C.B(B.a0f,C.cT(u,D.r,!1,u,!0,D.t,u,C.cV(),v.x,u,u,u,u,u,2,C.ed(u,new C.cb(4,C.r(16),D.z),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.tT,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e0I,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.bvt,u,u,u,u,u,u,w,u,u,u,u,u,u),D.D,!0,u,u,!0,u,!1,u,D.aJ,u,u,u,B.fbe,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.c3l(v),u,!1,u,u,!1,u,!0,u,D.an,u,u,u,u,u,u,u,u,u,u,u,D.bB,!0,D.ai,u,D.aR,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b4g,new C.bZ(D.ab,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,G.awa,u,u,u),u),u))
r.push(C.a0(new A.aeM("assets/atlas-juridico/index.html",v.gbBv(),u),1))
return C.by(s,B.aXK,C.cg(!0,C.x(r,D.j,u,D.d,D.e,0,D.i),D.X,!0),u,u,u)}}
A.aeM.prototype={
K(){return new A.aGz()},
c5Z(d){return this.d.$1(d)}}
A.aGz.prototype={
a2(){var x,w,v=this
v.a7()
x=C.BW().aj("assets/"+v.a.c).n(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.c0()
v.d=w
$.GQ()
$.rn().rg(w,new A.bVk(x),!0)
w=C.dM(new A.bVl(v))
v.e!==$&&C.c0()
v.e=w
b.G.window.addEventListener("message",w)},
p(){var x=b.G.window,w=this.e
w===$&&C.f()
x.removeEventListener("message",w)
this.a5()},
A(d){var x=this.d
x===$&&C.f()
return C.a87(null,D.rB,x)}}
var z=a.updateTypes(["~(c)","~()","Hu(D,p)"])
A.dHA.prototype={
$1(d){return D.b.k(this.a,A.aYO(d))},
$S:1}
A.dHB.prototype={
$1(d){return d.d===this.a.a.b},
$S:52}
A.dHC.prototype={
$0(){return D.c.gN(B.r8)},
$S:237}
A.dHD.prototype={
$1(d){return d.d==="cp"},
$S:52}
A.dHE.prototype={
$0(){return D.c.gN(B.r8)},
$S:237}
A.c3a.prototype={
$1(d){return d.d==="cp"},
$S:52}
A.c3b.prototype={
$0(){return D.c.gN(B.r8)},
$S:237}
A.c3c.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.c3h.prototype={
$1(d){var x=this.a
return x.l(new A.c3g(x))},
$S:6}
A.c3g.prototype={
$0(){var x=this.a
x.f=B.aym
x.w=""},
$S:0}
A.c3i.prototype={
$1(d){var x=this.a
return x.l(new A.c3f(x))},
$S:6}
A.c3f.prototype={
$0(){var x=this.a
x.f=B.Iw
x.w=""},
$S:0}
A.c3k.prototype={
$2(d,e){return D.P},
$S:11}
A.c3j.prototype={
$2(d,e){var x=null,w=B.FN[e],v=w.a,u=this.a
return E.iG(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.c3e(u,w),u.r.a===v,x,x,x,x)},
$S:z+2}
A.c3e.prototype={
$1(d){var x=this.a
x.l(new A.c3d(x,this.b))
x.aij()},
$S:6}
A.c3d.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.c3l.prototype={
$1(d){return this.a.aij()},
$S:2}
A.bVk.prototype={
$1(d){var x=C.bi2()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:165}
A.bVl.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.c5Z(C.be(w))}},
$S:13};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.agF.prototype,"gbBv","bBw",0)
w(v,"gbGD","aij",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aEL,C.f6)
w(C.Q,[A.w6,A.uu])
w(C.bV,[A.dHA,A.dHB,A.dHD,A.c3a,A.c3h,A.c3i,A.c3e,A.c3l,A.bVk,A.bVl])
w(C.ci,[A.dHC,A.dHE,A.c3b,A.c3c,A.c3g,A.c3f,A.c3d])
w(C.Y,[A.JW,A.aeM])
w(C.a6,[A.agF,A.aGz])
w(C.cI,[A.c3k,A.c3j])})()
C.bE(b.typeUniverse,JSON.parse('{"JW":{"Y":[],"m":[]},"agF":{"a6":["JW"]},"aeM":{"Y":[],"m":[]},"aGz":{"a6":["aeM"]}}'))
var y={x:C.J("q<c>"),u:C.J("q<m>"),w:C.J("c"),q:C.J("z<c>"),y:C.J("Q?"),v:C.J("~")};(function constants(){var x=a.makeConstList
B.aXK=new C.E(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b4g=new C.O(16,0,16,4)
B.a0f=new C.O(16,2,16,6)
B.bu9=new C.a4(D.kk,null,D.bV,null,null,null)
B.bvt=new C.a4(D.cU,null,D.b8,null,null,null)
B.bW4=new C.bp("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.aj,"cp","CP","codigo","CP_CODIGO_PENAL","",D.r,D.cK)
B.bXq=new C.bp("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.aj,"cf88","CF","constituicao","cf","",D.r,D.am)
B.bW8=new C.bp("C\xf3digo Civil","Lei n\xba 10.406/2002",D.aj,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.r,D.cZ)
B.bXR=new C.bp("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.aj,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.r,D.bb)
B.bY5=new C.bp("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.aj,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.r,D.cg)
B.bWK=new C.bp("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.aj,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.r,D.iZ)
B.bW9=new C.bp("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.aj,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.r,D.iX)
B.bY6=new C.bp("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.aj,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.r,D.db)
B.bX4=new C.bp("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.aj,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.r,D.fz)
B.r8=x([B.bW4,B.bXq,B.bW8,B.bXR,B.bY5,B.bWK,B.bW9,B.bY6,B.bX4],C.J("q<bp>"))
B.d69=new A.uu("flashcards","/flashcards")
B.d6d=new A.uu("ler-artigo","/vade-mecum")
B.d68=new A.uu("questoes","/questoes")
B.d6b=new A.uu("licao","/licoes")
B.d6a=new A.uu("resumo","/resumos-juridicos")
B.d6c=new A.uu("lei-seca","/lei-seca-audio")
B.d67=new A.uu("mapa","/mapas-mentais")
B.d6e=new A.uu("chat","/chat-juridico")
B.cMq=x([B.d69,B.d6d,B.d68,B.d6b,B.d6a,B.d6c,B.d67,B.d6e],C.J("q<uu>"))
B.cGz=x(["penal","crime","pena"],y.x)
B.d4G=new A.w6("Penal","cp",5,B.cGz)
B.ceg=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.d4I=new A.w6("Constitucional","cf88",5,B.ceg)
B.c6F=x(["civil","contrato","fam\xedlia"],y.x)
B.d4J=new A.w6("Civil","cc",1,B.c6F)
B.cb5=x(["processo civil","processual civil"],y.x)
B.d4F=new A.w6("Processo Civil","cpc",1,B.cb5)
B.ccB=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.d4E=new A.w6("Processo Penal","cpp",1,B.ccB)
B.d4H=new A.w6("Trabalho","clt",1,F.aeZ)
B.d4K=new A.w6("Consumidor","cdc",1,F.abw)
B.chS=x(["crian\xe7a","adolescente","eca"],y.x)
B.d4D=new A.w6("Crian\xe7a e Adolescente","eca",1,B.chS)
B.c8O=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.d4C=new A.w6("Tribut\xe1rio","ctn",1,B.c8O)
B.FN=x([B.d4G,B.d4I,B.d4J,B.d4F,B.d4E,B.d4H,B.d4K,B.d4D,B.d4C],C.J("q<w6>"))
B.e0I=new C.o(!0,D.l_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ejM=new C.F("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.elc=new C.F("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.aym=new A.aEL(0,"leis")
B.Iw=new A.aEL(1,"materias")
B.fbe=new C.z("atlas-busca",y.q)
B.fbu=new C.z("atlas-busca-leis",y.q)
B.ffI=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["iXlQkNLGsWU3UxI5avHVoXbyfM4="]=a.current})($__dart_deferred_initializers__);