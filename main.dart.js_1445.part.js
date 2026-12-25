((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,F,A={
aYL(d){var x,w=C.T("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a6(d.toLowerCase(),w,"a")
x=C.T("[\xe9\xea]",!0,!1,!1,!1)
w=C.a6(w,x,"e")
w=C.a6(w,"\xed","i")
x=C.T("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a6(w,x,"o")
w=C.a6(w,"\xfa","u")
return C.a6(w,"\xe7","c")},
eNH(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.q(d),n=A.aYL(o),m=C.T("(\\d+)",!0,!1,!1,!1).br(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eW(w,p,p)}if(f===B.IR){v={}
v.a=e
for(u=0;u<9;++u){t=B.G5[u]
w=A.aYL(t.a)
if(C.ds(n,w,0)||D.c.aO(t.d,new A.dIM(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.G5)
s=D.c.eB(B.rg,new A.dIN(v),new A.dIO())
w=x==null?v.a.c:x
return new C.ak1([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rg[u]
q=A.aYL(s.e)
if(q.length>=2){w=C.T("(^|[^a-z0-9])"+C.GN(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.aYL(s.a)
w=C.ds(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eB(B.rg,new A.dIP(),new A.dIQ())
return new C.ak1([x==null?5:x,r,null,o])},
evW(d){return new A.K1(d,null)},
ez1(){var x=D.c.eB(B.rg,new A.c3i(),new A.c3j()),w=D.c.gN(B.G5)
return new A.agD(x,B.axH,w,new C.ci(new C.el("artigo 5 do C\xf3digo Penal",D.dC,D.cs),$.aD()))},
aEF:function aEF(d,e){this.a=d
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
c3i:function c3i(){},
c3j:function c3j(){},
c3k:function c3k(d,e){this.a=d
this.b=e},
c3p:function c3p(d){this.a=d},
c3o:function c3o(d){this.a=d},
c3q:function c3q(d){this.a=d},
c3n:function c3n(d){this.a=d},
c3s:function c3s(){},
c3r:function c3r(d){this.a=d},
c3m:function c3m(d,e){this.a=d
this.b=e},
c3l:function c3l(d,e){this.a=d
this.b=e},
c3t:function c3t(d){this.a=d},
aeK:function aeK(d,e,f){this.c=d
this.d=e
this.a=f},
aGv:function aGv(){var _=this
_.e=_.d=$
_.c=_.a=null},
bVs:function bVs(d){this.a=d},
bVt:function bVt(d){this.a=d}},B,H,E,I
C=c[0]
D=c[2]
G=c[342]
F=c[344]
A=a.updateHolder(c[10],A)
B=c[341]
H=c[343]
E=c[242]
I=c[243]
A.aEF.prototype={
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
bBJ(d){var x,w,v
if(this.c==null||!D.b.O(d,"atlas-funcao:"))return
x=D.b.aA(d,13)
for(w=0;w<8;++w){v=B.cLR[w]
if(v.a===x){this.Yp(v)
return}}},
aij(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.c3k(x,A.eNH(w,x.r,v)))},
gbd5(){var x,w,v=this,u=v.d,t=u.y.J(),s=v.e,r=v.f,q=r===B.IR,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.q(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a5(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
Yp(d){return this.b9D(d)},
b9D(d){var x=0,w=C.l(y.v),v,u=this,t,s
var $async$Yp=C.h(function(e,f){if(e===1)return C.i(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbd5()),$async$Yp)
case 3:x=1
break
case 1:return C.j(v,w)}})
return C.k($async$Yp,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.IR,s=C.eX(u,D.J,u,u,0,u,u,u,u,u,B.ei5,u),r=y.u
r=C.a([new C.B(B.a_Y,C.M(C.a([E.iG(u,B.f9X,G.axe,u,u,new A.c3p(v),!t,u,u,u,u),D.O,E.iG(u,B.feh,B.ejx,u,u,new A.c3q(v),t,u,u,u,u)],r),D.j,u,D.d,D.e,0,u,u),u)],r)
if(t)r.push(new C.ac(u,42,I.fU(!0,u,u,new A.c3r(v),9,u,D.cg,u,u,D.E,new A.c3s(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.b5(u,u,u,u,B.btA,u,u,v.gbGS(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a_Y,C.cT(u,D.t,!1,u,!0,D.v,u,C.cW(),v.x,u,u,u,u,u,2,C.eb(u,new C.cb(4,C.p(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.qq,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e_s,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.buU,u,u,u,u,u,u,w,u,u,u,u,u,u),D.G,!0,u,u,!0,u,!1,u,D.aH,u,u,u,B.f9H,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.c3t(v),u,!1,u,u,!1,u,!0,u,D.ak,u,u,u,u,u,u,u,u,u,u,u,D.bz,!0,D.ag,u,D.aQ,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b3E,new C.bV(D.a8,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,H.avM,u,u,u),u),u))
r.push(C.Z(new A.aeK("assets/atlas-juridico/index.html",v.gbBI(),u),1))
return C.by(s,B.aX6,C.ch(!0,C.x(r,D.j,u,D.d,D.e,0,D.i),D.W,!0),u,u,u)}}
A.aeK.prototype={
K(){return new A.aGv()},
c6c(d){return this.d.$1(d)}}
A.aGv.prototype={
a2(){var x,w,v=this
v.a7()
x=C.FN().aj("assets/"+v.a.c).n(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.c_()
v.d=w
$.GV()
$.ro().ra(w,new A.bVs(x),!0)
w=C.dM(new A.bVt(v))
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
$1(d){return D.b.k(this.a,A.aYL(d))},
$S:1}
A.dIN.prototype={
$1(d){return d.d===this.a.a.b},
$S:51}
A.dIO.prototype={
$0(){return D.c.gN(B.rg)},
$S:179}
A.dIP.prototype={
$1(d){return d.d==="cp"},
$S:51}
A.dIQ.prototype={
$0(){return D.c.gN(B.rg)},
$S:179}
A.c3i.prototype={
$1(d){return d.d==="cp"},
$S:51}
A.c3j.prototype={
$0(){return D.c.gN(B.rg)},
$S:179}
A.c3k.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.c3p.prototype={
$1(d){var x=this.a
return x.l(new A.c3o(x))},
$S:6}
A.c3o.prototype={
$0(){var x=this.a
x.f=B.axH
x.w=""},
$S:0}
A.c3q.prototype={
$1(d){var x=this.a
return x.l(new A.c3n(x))},
$S:6}
A.c3n.prototype={
$0(){var x=this.a
x.f=B.IR
x.w=""},
$S:0}
A.c3s.prototype={
$2(d,e){return D.O},
$S:11}
A.c3r.prototype={
$2(d,e){var x=null,w=B.G5[e],v=w.a,u=this.a
return E.iG(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.c3m(u,w),u.r.a===v,x,x,x,x)},
$S:z+2}
A.c3m.prototype={
$1(d){var x=this.a
x.l(new A.c3l(x,this.b))
x.aij()},
$S:6}
A.c3l.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.c3t.prototype={
$1(d){return this.a.aij()},
$S:3}
A.bVs.prototype={
$1(d){var x=C.bi6()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:165}
A.bVt.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.c6c(C.bd(w))}},
$S:13};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.agD.prototype,"gbBI","bBJ",0)
w(v,"gbGS","aij",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aEF,C.fk)
w(C.Q,[A.w4,A.ut])
w(C.c0,[A.dIM,A.dIN,A.dIP,A.c3i,A.c3p,A.c3q,A.c3m,A.c3t,A.bVs,A.bVt])
w(C.cm,[A.dIO,A.dIQ,A.c3j,A.c3k,A.c3o,A.c3n,A.c3l])
w(C.Y,[A.K1,A.aeK])
w(C.a7,[A.agD,A.aGv])
w(C.cM,[A.c3s,A.c3r])})()
C.bE(b.typeUniverse,JSON.parse('{"K1":{"Y":[],"m":[]},"agD":{"a7":["K1"]},"aeK":{"Y":[],"m":[]},"aGv":{"a7":["aeK"]}}'))
var y={x:C.K("q<c>"),u:C.K("q<m>"),w:C.K("c"),q:C.K("z<c>"),y:C.K("Q?"),v:C.K("~")};(function constants(){var x=a.makeConstList
B.aX6=new C.F(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b3E=new C.O(16,0,16,4)
B.a_Y=new C.O(16,2,16,6)
B.btA=new C.a4(D.kw,null,D.bU,null,null,null)
B.buU=new C.a4(D.cX,null,D.b6,null,null,null)
B.bVx=new C.bq("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.af,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.cV)
B.bWT=new C.bq("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.af,"cf88","CF","constituicao","cf","",D.t,D.aj)
B.bVB=new C.bq("C\xf3digo Civil","Lei n\xba 10.406/2002",D.af,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.d8)
B.bXj=new C.bq("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.af,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bj)
B.bXy=new C.bq("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.af,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cn)
B.bWc=new C.bq("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.af,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.j8)
B.bVC=new C.bq("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.af,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.jG)
B.bXz=new C.bq("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.af,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.dn)
B.bWx=new C.bq("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.af,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.fJ)
B.rg=x([B.bVx,B.bWT,B.bVB,B.bXj,B.bXy,B.bWc,B.bVC,B.bXz,B.bWx],C.K("q<bq>"))
B.d5B=new A.ut("flashcards","/flashcards")
B.d5F=new A.ut("ler-artigo","/vade-mecum")
B.d5A=new A.ut("questoes","/questoes")
B.d5D=new A.ut("licao","/licoes")
B.d5C=new A.ut("resumo","/resumos-juridicos")
B.d5E=new A.ut("lei-seca","/lei-seca-audio")
B.d5z=new A.ut("mapa","/mapas-mentais")
B.d5G=new A.ut("chat","/chat-juridico")
B.cLR=x([B.d5B,B.d5F,B.d5A,B.d5D,B.d5C,B.d5E,B.d5z,B.d5G],C.K("q<ut>"))
B.cFZ=x(["penal","crime","pena"],y.x)
B.d47=new A.w4("Penal","cp",5,B.cFZ)
B.cdy=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.d49=new A.w4("Constitucional","cf88",5,B.cdy)
B.c67=x(["civil","contrato","fam\xedlia"],y.x)
B.d4a=new A.w4("Civil","cc",1,B.c67)
B.cax=x(["processo civil","processual civil"],y.x)
B.d46=new A.w4("Processo Civil","cpc",1,B.cax)
B.cbZ=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.d45=new A.w4("Processo Penal","cpp",1,B.cbZ)
B.d48=new A.w4("Trabalho","clt",1,F.aeH)
B.d4b=new A.w4("Consumidor","cdc",1,F.abf)
B.ch9=x(["crian\xe7a","adolescente","eca"],y.x)
B.d44=new A.w4("Crian\xe7a e Adolescente","eca",1,B.ch9)
B.c8e=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.d43=new A.w4("Tribut\xe1rio","ctn",1,B.c8e)
B.G5=x([B.d47,B.d49,B.d4a,B.d46,B.d45,B.d48,B.d4b,B.d44,B.d43],C.K("q<w4>"))
B.e_s=new C.t(!0,D.lc,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ei5=new C.E("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.ejx=new C.E("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.axH=new A.aEF(0,"leis")
B.IR=new A.aEF(1,"materias")
B.f9H=new C.z("atlas-busca",y.q)
B.f9X=new C.z("atlas-busca-leis",y.q)
B.feh=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["hfPp4cOM3A/h+8zkEpeOTXDxEWc="]=a.current})($__dart_deferred_initializers__);