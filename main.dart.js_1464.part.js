((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,F,A={
aYR(d){var x,w=C.R("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a6(d.toLowerCase(),w,"a")
x=C.R("[\xe9\xea]",!0,!1,!1,!1)
w=C.a6(w,x,"e")
w=C.a6(w,"\xed","i")
x=C.R("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a6(w,x,"o")
w=C.a6(w,"\xfa","u")
return C.a6(w,"\xe7","c")},
eO9(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.q(d),n=A.aYR(o),m=C.R("(\\d+)",!0,!1,!1,!1).br(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eY(w,p,p)}if(f===B.IW){v={}
v.a=e
for(u=0;u<9;++u){t=B.Ga[u]
w=A.aYR(t.a)
if(C.dp(n,w,0)||D.c.aO(t.d,new A.dJ5(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.Ga)
s=D.c.eC(B.rf,new A.dJ6(v),new A.dJ7())
w=x==null?v.a.c:x
return new C.ak4([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rf[u]
q=A.aYR(s.e)
if(q.length>=2){w=C.R("(^|[^a-z0-9])"+C.GO(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.aYR(s.a)
w=C.dp(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eC(B.rf,new A.dJ8(),new A.dJ9())
return new C.ak4([x==null?5:x,r,null,o])},
ewm(d){return new A.K1(d,null)},
ezs(){var x=D.c.eC(B.rf,new A.c3v(),new A.c3w()),w=D.c.gN(B.Ga)
return new A.agH(x,B.axF,w,new C.ci(new C.el("artigo 5 do C\xf3digo Penal",D.dC,D.cs),$.aD()))},
aEK:function aEK(d,e){this.a=d
this.b=e},
w4:function w4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ut:function ut(d,e){this.a=d
this.e=e},
dJ5:function dJ5(d){this.a=d},
dJ6:function dJ6(d){this.a=d},
dJ7:function dJ7(){},
dJ8:function dJ8(){},
dJ9:function dJ9(){},
K1:function K1(d,e){this.c=d
this.a=e},
agH:function agH(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
c3v:function c3v(){},
c3w:function c3w(){},
c3x:function c3x(d,e){this.a=d
this.b=e},
c3C:function c3C(d){this.a=d},
c3B:function c3B(d){this.a=d},
c3D:function c3D(d){this.a=d},
c3A:function c3A(d){this.a=d},
c3F:function c3F(){},
c3E:function c3E(d){this.a=d},
c3z:function c3z(d,e){this.a=d
this.b=e},
c3y:function c3y(d,e){this.a=d
this.b=e},
c3G:function c3G(d){this.a=d},
aeO:function aeO(d,e,f){this.c=d
this.d=e
this.a=f},
aGA:function aGA(){var _=this
_.e=_.d=$
_.c=_.a=null},
bVG:function bVG(d){this.a=d},
bVH:function bVH(d){this.a=d}},B,H,E,I
C=c[0]
D=c[2]
G=c[342]
F=c[344]
A=a.updateHolder(c[10],A)
B=c[341]
H=c[343]
E=c[243]
I=c[244]
A.aEK.prototype={
R(){return"TipoBuscaAtlas."+this.b}}
A.w4.prototype={}
A.ut.prototype={}
A.K1.prototype={
K(){return A.ezs()}}
A.agH.prototype={
p(){var x=this.x
x.a1$=$.aD()
x.Y$=0
this.a5()},
bBK(d){var x,w,v
if(this.c==null||!D.b.O(d,"atlas-funcao:"))return
x=D.b.az(d,13)
for(w=0;w<8;++w){v=B.cLP[w]
if(v.a===x){this.Yr(v)
return}}},
aik(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.c3x(x,A.eO9(w,x.r,v)))},
gbd4(){var x,w,v=this,u=v.d,t=u.y.J(),s=v.e,r=v.f,q=r===B.IW,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.q(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a5(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
Yr(d){return this.b9C(d)},
b9C(d){var x=0,w=C.l(y.v),v,u=this,t,s
var $async$Yr=C.h(function(e,f){if(e===1)return C.i(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbd4()),$async$Yr)
case 3:x=1
break
case 1:return C.j(v,w)}})
return C.k($async$Yr,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.IW,s=C.f_(u,D.J,u,u,0,u,u,u,u,u,B.ei9,u),r=y.u
r=C.a([new C.B(B.a00,C.M(C.a([E.jg(u,B.fa0,G.axc,u,u,new A.c3C(v),u,!t,u,u,u,u),D.O,E.jg(u,B.fem,B.ejB,u,u,new A.c3D(v),u,t,u,u,u,u)],r),D.j,u,D.d,D.e,0,u,u),u)],r)
if(t)r.push(new C.ac(u,42,I.fU(!0,u,u,new A.c3E(v),9,u,D.cg,u,u,D.F,new A.c3F(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.b5(u,u,u,u,B.btw,u,u,v.gbGU(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a00,C.cT(u,D.t,!1,u,!0,D.v,u,C.cW(),v.x,u,u,u,u,u,2,C.ea(u,new C.cb(4,C.p(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.u_,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e_w,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.buQ,u,u,u,u,u,u,w,u,u,u,u,u,u),D.H,!0,u,u,!0,u,!1,u,D.aH,u,u,u,B.f9L,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.c3G(v),u,!1,u,u,!1,u,!0,u,D.ak,u,u,u,u,u,u,u,u,u,u,u,D.bA,!0,D.ag,u,D.aQ,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b3z,new C.bW(D.a8,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,H.avK,u,u,u),u),u))
r.push(C.Z(new A.aeO("assets/atlas-juridico/index.html",v.gbBJ(),u),1))
return C.by(s,B.aX1,C.ch(!0,C.x(r,D.j,u,D.d,D.e,0,D.i),D.W,!0),u,u,u)}}
A.aeO.prototype={
K(){return new A.aGA()},
c6e(d){return this.d.$1(d)}}
A.aGA.prototype={
a2(){var x,w,v=this
v.a7()
x=C.FO().aj("assets/"+v.a.c).n(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.c_()
v.d=w
$.GW()
$.ro().ra(w,new A.bVG(x),!0)
w=C.dM(new A.bVH(v))
v.e!==$&&C.c_()
v.e=w
b.G.window.addEventListener("message",w)},
p(){var x=b.G.window,w=this.e
w===$&&C.f()
x.removeEventListener("message",w)
this.a5()},
A(d){var x=this.d
x===$&&C.f()
return C.a8a(null,D.rI,x)}}
var z=a.updateTypes(["~(c)","~()","Hz(D,o)"])
A.dJ5.prototype={
$1(d){return D.b.k(this.a,A.aYR(d))},
$S:1}
A.dJ6.prototype={
$1(d){return d.d===this.a.a.b},
$S:51}
A.dJ7.prototype={
$0(){return D.c.gN(B.rf)},
$S:179}
A.dJ8.prototype={
$1(d){return d.d==="cp"},
$S:51}
A.dJ9.prototype={
$0(){return D.c.gN(B.rf)},
$S:179}
A.c3v.prototype={
$1(d){return d.d==="cp"},
$S:51}
A.c3w.prototype={
$0(){return D.c.gN(B.rf)},
$S:179}
A.c3x.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.c3C.prototype={
$1(d){var x=this.a
return x.l(new A.c3B(x))},
$S:6}
A.c3B.prototype={
$0(){var x=this.a
x.f=B.axF
x.w=""},
$S:0}
A.c3D.prototype={
$1(d){var x=this.a
return x.l(new A.c3A(x))},
$S:6}
A.c3A.prototype={
$0(){var x=this.a
x.f=B.IW
x.w=""},
$S:0}
A.c3F.prototype={
$2(d,e){return D.O},
$S:12}
A.c3E.prototype={
$2(d,e){var x=null,w=B.Ga[e],v=w.a,u=this.a
return E.jg(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.c3z(u,w),x,u.r.a===v,x,x,x,x)},
$S:z+2}
A.c3z.prototype={
$1(d){var x=this.a
x.l(new A.c3y(x,this.b))
x.aik()},
$S:6}
A.c3y.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.c3G.prototype={
$1(d){return this.a.aik()},
$S:3}
A.bVG.prototype={
$1(d){var x=C.big()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:174}
A.bVH.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.c6e(C.bf(w))}},
$S:13};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.agH.prototype,"gbBJ","bBK",0)
w(v,"gbGU","aik",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aEK,C.fk)
w(C.Q,[A.w4,A.ut])
w(C.c0,[A.dJ5,A.dJ6,A.dJ8,A.c3v,A.c3C,A.c3D,A.c3z,A.c3G,A.bVG,A.bVH])
w(C.ck,[A.dJ7,A.dJ9,A.c3w,A.c3x,A.c3B,A.c3A,A.c3y])
w(C.X,[A.K1,A.aeO])
w(C.a7,[A.agH,A.aGA])
w(C.cK,[A.c3F,A.c3E])})()
C.bF(b.typeUniverse,JSON.parse('{"K1":{"X":[],"m":[]},"agH":{"a7":["K1"]},"aeO":{"X":[],"m":[]},"aGA":{"a7":["aeO"]}}'))
var y={x:C.K("q<c>"),u:C.K("q<m>"),w:C.K("c"),q:C.K("z<c>"),y:C.K("Q?"),v:C.K("~")};(function constants(){var x=a.makeConstList
B.aX1=new C.F(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b3z=new C.O(16,0,16,4)
B.a00=new C.O(16,2,16,6)
B.btw=new C.a4(D.kw,null,D.bT,null,null,null)
B.buQ=new C.a4(D.cS,null,D.b5,null,null,null)
B.bVt=new C.br("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.af,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.cW)
B.bWP=new C.br("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.af,"cf88","CF","constituicao","cf","",D.t,D.aj)
B.bVx=new C.br("C\xf3digo Civil","Lei n\xba 10.406/2002",D.af,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.d8)
B.bXf=new C.br("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.af,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bj)
B.bXu=new C.br("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.af,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cn)
B.bW8=new C.br("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.af,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.j8)
B.bVy=new C.br("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.af,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.jG)
B.bXv=new C.br("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.af,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.dm)
B.bWt=new C.br("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.af,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.fJ)
B.rf=x([B.bVt,B.bWP,B.bVx,B.bXf,B.bXu,B.bW8,B.bVy,B.bXv,B.bWt],C.K("q<br>"))
B.d5z=new A.ut("flashcards","/flashcards")
B.d5D=new A.ut("ler-artigo","/vade-mecum")
B.d5y=new A.ut("questoes","/questoes")
B.d5B=new A.ut("licao","/licoes")
B.d5A=new A.ut("resumo","/resumos-juridicos")
B.d5C=new A.ut("lei-seca","/lei-seca-audio")
B.d5x=new A.ut("mapa","/mapas-mentais")
B.d5E=new A.ut("chat","/chat-juridico")
B.cLP=x([B.d5z,B.d5D,B.d5y,B.d5B,B.d5A,B.d5C,B.d5x,B.d5E],C.K("q<ut>"))
B.cFZ=x(["penal","crime","pena"],y.x)
B.d45=new A.w4("Penal","cp",5,B.cFZ)
B.cdx=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.d47=new A.w4("Constitucional","cf88",5,B.cdx)
B.c65=x(["civil","contrato","fam\xedlia"],y.x)
B.d48=new A.w4("Civil","cc",1,B.c65)
B.caz=x(["processo civil","processual civil"],y.x)
B.d44=new A.w4("Processo Civil","cpc",1,B.caz)
B.cc_=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.d43=new A.w4("Processo Penal","cpp",1,B.cc_)
B.d46=new A.w4("Trabalho","clt",1,F.aeH)
B.d49=new A.w4("Consumidor","cdc",1,F.abg)
B.ch8=x(["crian\xe7a","adolescente","eca"],y.x)
B.d42=new A.w4("Crian\xe7a e Adolescente","eca",1,B.ch8)
B.c8f=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.d41=new A.w4("Tribut\xe1rio","ctn",1,B.c8f)
B.Ga=x([B.d45,B.d47,B.d48,B.d44,B.d43,B.d46,B.d49,B.d42,B.d41],C.K("q<w4>"))
B.e_w=new C.t(!0,D.lb,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ei9=new C.E("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.ejB=new C.E("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.axF=new A.aEK(0,"leis")
B.IW=new A.aEK(1,"materias")
B.f9L=new C.z("atlas-busca",y.q)
B.fa0=new C.z("atlas-busca-leis",y.q)
B.fem=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["466v0bQVgqIT5pVqrhJ3p1HQ/yc="]=a.current})($__dart_deferred_initializers__);