((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,A={
b5v(d){var x,w=C.U("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a5(d.toLowerCase(),w,"a")
x=C.U("[\xe9\xea]",!0,!1,!1,!1)
w=C.a5(w,x,"e")
w=C.a5(w,"\xed","i")
x=C.U("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a5(w,x,"o")
w=C.a5(w,"\xfa","u")
return C.a5(w,"\xe7","c")},
f3E(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.q(d),n=A.b5v(o),m=C.U("(\\d+)",!0,!1,!1,!1).br(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eV(w,p,p)}if(f===B.Ju){v={}
v.a=e
for(u=0;u<9;++u){t=B.Gy[u]
w=A.b5v(t.a)
if(C.dn(n,w,0)||D.c.aN(t.d,new A.dYd(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.Gy)
s=D.c.eT(B.rA,new A.dYe(v),new A.dYf())
w=x==null?v.a.c:x
return new C.anm([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rA[u]
q=A.b5v(s.e)
if(q.length>=2){w=C.U("(^|[^a-z0-9])"+C.Aa(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.b5v(s.a)
w=C.dn(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eT(B.rA,new A.dYg(),new A.dYh())
return new C.anm([x==null?5:x,r,null,o])},
eMr(d){return new A.L3(d,null)},
ePE(){var x=D.c.eT(B.rA,new A.ccX(),new A.ccY()),w=D.c.gN(B.Gy)
return new A.ajM(x,B.az3,w,new C.cq(new C.eu("artigo 5 do C\xf3digo Penal",D.dE,D.cu),$.aA()))},
aKk:function aKk(d,e){this.a=d
this.b=e},
wC:function wC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
v1:function v1(d,e){this.a=d
this.e=e},
dYd:function dYd(d){this.a=d},
dYe:function dYe(d){this.a=d},
dYf:function dYf(){},
dYg:function dYg(){},
dYh:function dYh(){},
L3:function L3(d,e){this.c=d
this.a=e},
ajM:function ajM(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
ccX:function ccX(){},
ccY:function ccY(){},
ccZ:function ccZ(d,e){this.a=d
this.b=e},
cd3:function cd3(d){this.a=d},
cd2:function cd2(d){this.a=d},
cd4:function cd4(d){this.a=d},
cd1:function cd1(d){this.a=d},
cd6:function cd6(){},
cd5:function cd5(d){this.a=d},
cd0:function cd0(d,e){this.a=d
this.b=e},
cd_:function cd_(d,e){this.a=d
this.b=e},
cd7:function cd7(d){this.a=d},
ahO:function ahO(d,e,f){this.c=d
this.d=e
this.a=f},
aMi:function aMi(){var _=this
_.e=_.d=$
_.c=_.a=null},
c33:function c33(d){this.a=d},
c34:function c34(d){this.a=d}},B,F,H,I,E
C=c[0]
D=c[2]
G=c[413]
A=a.updateHolder(c[10],A)
B=c[412]
F=c[415]
H=c[306]
I=c[414]
E=c[302]
A.aKk.prototype={
P(){return"TipoBuscaAtlas."+this.b}}
A.wC.prototype={}
A.v1.prototype={}
A.L3.prototype={
J(){return A.ePE()}}
A.ajM.prototype={
m(){var x=this.x
x.a4$=$.aA()
x.Y$=0
this.Z()},
bGJ(d){var x,w,v
if(this.c==null||!D.b.S(d,"atlas-funcao:"))return
x=D.b.aC(d,13)
for(w=0;w<8;++w){v=B.cTG[w]
if(v.a===x){this.ZF(v)
return}}},
aku(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.ccZ(x,A.f3E(w,x.r,v)))},
gbhA(){var x,w,v=this,u=v.d,t=u.y.M(),s=v.e,r=v.f,q=r===B.Ju,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.q(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a6(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
ZF(d){return this.be4(d)},
be4(d){var x=0,w=C.m(y.v),v,u=this,t,s
var $async$ZF=C.i(function(e,f){if(e===1)return C.j(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbhA()),$async$ZF)
case 3:x=1
break
case 1:return C.k(v,w)}})
return C.l($async$ZF,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.Ju,s=C.eS(u,D.K,u,u,0,u,u,u,u,u,B.er9,u),r=y.u
r=C.a([new C.B(B.a1o,C.F(C.a([E.kk(u,B.fjt,G.ayD,u,u,new A.cd3(v),u,!t,u,u,u,u),D.N,E.kk(u,B.fnU,B.esC,u,u,new A.cd4(v),u,t,u,u,u,u)],r),D.i,u,D.d,D.e,0,u),u)],r)
if(t)r.push(new C.a9(u,42,H.h2(!0,u,u,new A.cd5(v),9,u,D.cg,u,u,D.a9,new A.cd6(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.bd(u,u,u,u,B.bx1,u,u,v.gbM6(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a1o,C.d5(u,D.u,!1,u,!0,D.t,u,C.d7(),v.x,u,u,u,u,u,2,C.en(u,new C.cb(4,C.r(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.uk,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e8c,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.byl,u,u,u,u,u,u,w,u,u,u,u,u,u),D.E,!0,u,u,!0,u,!1,u,D.aT,u,u,u,B.fjd,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.cd7(v),u,!1,u,u,!1,u,!0,u,D.ao,u,u,u,u,u,u,u,u,u,u,u,D.bu,!0,D.ag,u,D.b0,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b6D,new C.bK(D.a2,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,I.ax9,u,u,u),u),u))
r.push(C.a1(new A.ahO("assets/atlas-juridico/index.html",v.gbGI(),u),1))
return C.bD(s,B.aZR,C.cp(!0,C.x(r,D.i,u,D.d,D.e,0,D.j),D.W,!0),u,u,u)}}
A.ahO.prototype={
J(){return new A.aMi()},
ccm(d){return this.d.$1(d)}}
A.aMi.prototype={
a1(){var x,w,v=this
v.a7()
x=C.GE().ao("assets/"+v.a.c).p(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.bQ()
v.d=w
$.HO()
$.rX().rE(w,new A.c33(x),!0)
w=C.e1(new A.c34(v))
v.e!==$&&C.bQ()
v.e=w
b.G.window.addEventListener("message",w)},
m(){var x=b.G.window,w=this.e
w===$&&C.e()
x.removeEventListener("message",w)
this.Z()},
A(d){var x=this.d
x===$&&C.e()
return C.aad(null,D.t4,x)}}
var z=a.updateTypes(["~(c)","~()","Iq(A,p)"])
A.dYd.prototype={
$1(d){return D.b.k(this.a,A.b5v(d))},
$S:1}
A.dYe.prototype={
$1(d){return d.d===this.a.a.b},
$S:58}
A.dYf.prototype={
$0(){return D.c.gN(B.rA)},
$S:204}
A.dYg.prototype={
$1(d){return d.d==="cp"},
$S:58}
A.dYh.prototype={
$0(){return D.c.gN(B.rA)},
$S:204}
A.ccX.prototype={
$1(d){return d.d==="cp"},
$S:58}
A.ccY.prototype={
$0(){return D.c.gN(B.rA)},
$S:204}
A.ccZ.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.cd3.prototype={
$1(d){var x=this.a
return x.l(new A.cd2(x))},
$S:6}
A.cd2.prototype={
$0(){var x=this.a
x.f=B.az3
x.w=""},
$S:0}
A.cd4.prototype={
$1(d){var x=this.a
return x.l(new A.cd1(x))},
$S:6}
A.cd1.prototype={
$0(){var x=this.a
x.f=B.Ju
x.w=""},
$S:0}
A.cd6.prototype={
$2(d,e){return D.N},
$S:11}
A.cd5.prototype={
$2(d,e){var x=null,w=B.Gy[e],v=w.a,u=this.a
return E.kk(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.cd0(u,w),x,u.r.a===v,x,x,x,x)},
$S:z+2}
A.cd0.prototype={
$1(d){var x=this.a
x.l(new A.cd_(x,this.b))
x.aku()},
$S:6}
A.cd_.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cd7.prototype={
$1(d){return this.a.aku()},
$S:2}
A.c33.prototype={
$1(d){var x=C.bq4()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:208}
A.c34.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.ccm(C.bk(w))}},
$S:14};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.ajM.prototype,"gbGI","bGJ",0)
w(v,"gbM6","aku",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aKk,C.eQ)
w(C.T,[A.wC,A.v1])
w(C.bA,[A.dYd,A.dYe,A.dYg,A.ccX,A.cd3,A.cd4,A.cd0,A.cd7,A.c33,A.c34])
w(C.c7,[A.dYf,A.dYh,A.ccY,A.ccZ,A.cd2,A.cd1,A.cd_])
w(C.Q,[A.L3,A.ahO])
w(C.Z,[A.ajM,A.aMi])
w(C.co,[A.cd6,A.cd5])})()
C.bm(b.typeUniverse,JSON.parse('{"L3":{"Q":[],"h":[]},"ajM":{"Z":["L3"]},"ahO":{"Q":[],"h":[]},"aMi":{"Z":["ahO"]}}'))
var y={x:C.G("o<c>"),u:C.G("o<h>"),w:C.G("c"),q:C.G("z<c>"),y:C.G("T?"),v:C.G("~")};(function constants(){var x=a.makeConstList
B.aZR=new C.E(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b6D=new C.P(16,0,16,4)
B.a1o=new C.P(16,2,16,6)
B.bx1=new C.a7(D.kM,null,D.bZ,null,null,null)
B.byl=new C.a7(D.cW,null,D.b9,null,null,null)
B.c0L=new C.bx("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.aj,"cp","CP","codigo","CP_CODIGO_PENAL","",D.u,D.cZ)
B.c26=new C.bx("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.aj,"cf88","CF","constituicao","cf","",D.u,D.an)
B.c0P=new C.bx("C\xf3digo Civil","Lei n\xba 10.406/2002",D.aj,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.u,D.df)
B.c2x=new C.bx("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.aj,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.u,D.bl)
B.c2M=new C.bx("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.aj,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.u,D.cr)
B.c1q=new C.bx("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.aj,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.u,D.jm)
B.c0Q=new C.bx("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.aj,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.u,D.k0)
B.c2N=new C.bx("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.aj,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.u,D.dd)
B.c1L=new C.bx("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.aj,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.u,D.hv)
B.rA=x([B.c0L,B.c26,B.c0P,B.c2x,B.c2M,B.c1q,B.c0Q,B.c2N,B.c1L],C.G("o<bx>"))
B.ddD=new A.v1("flashcards","/flashcards")
B.ddH=new A.v1("ler-artigo","/vade-mecum")
B.ddC=new A.v1("questoes","/questoes")
B.ddF=new A.v1("licao","/licoes")
B.ddE=new A.v1("resumo","/resumos-juridicos")
B.ddG=new A.v1("lei-seca","/lei-seca-audio")
B.ddB=new A.v1("mapa","/mapas-mentais")
B.ddI=new A.v1("chat","/chat-juridico")
B.cTG=x([B.ddD,B.ddH,B.ddC,B.ddF,B.ddE,B.ddG,B.ddB,B.ddI],C.G("o<v1>"))
B.cNz=x(["penal","crime","pena"],y.x)
B.dc0=new A.wC("Penal","cp",5,B.cNz)
B.ckj=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.dc2=new A.wC("Constitucional","cf88",5,B.ckj)
B.ccG=x(["civil","contrato","fam\xedlia"],y.x)
B.dc3=new A.wC("Civil","cc",1,B.ccG)
B.che=x(["processo civil","processual civil"],y.x)
B.dc_=new A.wC("Processo Civil","cpc",1,B.che)
B.ciI=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.dbZ=new A.wC("Processo Penal","cpp",1,B.ciI)
B.dc1=new A.wC("Trabalho","clt",1,F.age)
B.dc4=new A.wC("Consumidor","cdc",1,F.acL)
B.cnZ=x(["crian\xe7a","adolescente","eca"],y.x)
B.dbY=new A.wC("Crian\xe7a e Adolescente","eca",1,B.cnZ)
B.ceV=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.dbX=new A.wC("Tribut\xe1rio","ctn",1,B.ceV)
B.Gy=x([B.dc0,B.dc2,B.dc3,B.dc_,B.dbZ,B.dc1,B.dc4,B.dbY,B.dbX],C.G("o<wC>"))
B.e8c=new C.u(!0,D.m5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.er9=new C.H("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.esC=new C.H("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.az3=new A.aKk(0,"leis")
B.Ju=new A.aKk(1,"materias")
B.fjd=new C.z("atlas-busca",y.q)
B.fjt=new C.z("atlas-busca-leis",y.q)
B.fnU=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["vcnO4MCcjucjacWHaHdre8boxyM="]=a.current})($__dart_deferred_initializers__);