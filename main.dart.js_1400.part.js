((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,C={
e3P(d,e,f,g,h,i,j,k,l){var x=C.aYE(e),w=C.aYE(e),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a7(w,v,"-")
v=A.V("^-+|-+$",!0,!1,!1,!1)
return new C.iU(d,e,f,g,i,j,l,k,h,x,A.a7(w,v,""),C.aYE(e+" "+f+" "+g+" "+l+" "+C.dL1(i)))},
ewc(d){var x,w,v,u,t,s,r,q,p=null,o=J.P(d),n=o.h(d,"palavra"),m=n==null?p:J.a3(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a3(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a3(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fG(v)
if(!n.u(v,!0))u=(v==null?p:n.n(v).toLowerCase())==="true"||D.b.O(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a3(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a3(t)
if(t==null)t=""
s=B.dLc.k(0,w)?w:C.eCi(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a3(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a3(q)
q=A.b9(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return C.e3P(n,m,x,t,A.lq(o==null?p:J.a3(o)),s,u,q,r)},
aYE(d){var x,w=A.V("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a7(d.toLowerCase(),w,"a")
x=A.V("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a7(w,x,"e")
x=A.V("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a7(w,x,"i")
x=A.V("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a7(w,x,"o")
x=A.V("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a7(w,x,"u")
return A.a7(w,"\xe7","c")},
dL1(d){return D.c.eM(B.Ev,new C.dL2(d),new C.dL3(d)).b},
eCi(d){var x=C.aYE(d)
if(D.b.k(x,"direito constitucional"))return"constitucional"
if(D.b.k(x,"direito penal"))return"penal"
if(D.b.k(x,"direito processual"))return"processual-civil"
if(D.b.k(x,"direito do trabalho"))return"trabalhista"
if(D.b.k(x,"direito tributario"))return"tributario"
if(D.b.k(x,"direito administrativo"))return"administrativo"
if(D.b.k(x,"direito empresarial"))return"empresarial"
if(D.b.k(x,"direito do consumidor"))return"consumidor"
if(D.b.k(x,"direito ambiental"))return"ambiental"
return"civil"},
eCU(d){var x=J.dt(y.i.a(D.U.bA(0,d,null)),y.y)
x=new A.aa(x,C.eau(),A.N(x).i("aa<aU.E,iU>")).bE(0,new C.dxx())
x=A.G(x,x.$ti.i("K.E"))
return x},
e9X(d){var x,w=$.e6R
if(w!=null){if(d!=null){x=w.length
d.$2(x,x)}return A.dC(w,y.n)}x=$.dSc
return x==null?$.dSc=C.apN(d):x},
apN(d){return C.eCf(d)},
eCf(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$apN=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.u)
r=5000
q=0,n=d==null,m=y.w,l=y.a,k=y.v
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.rp().EL(B.clv[q]),$async$apN)
case 10:p=f
h=J
g=s
x=11
return A.b(A.aqv(C.eav(),p,null,m,l),$async$apN)
case 11:h.e4(g,f)
if(!n)d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fT(D.a1,null,k),$async$apN)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fI(s,y.c)
$.e6R=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
$.dSc=null
throw i
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$apN,w)},
iU:function iU(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
dL2:function dL2(d){this.a=d},
dL3:function dL3(d){this.a=d},
dxx:function dxx(){}},B
J=c[1]
A=c[0]
D=c[2]
E=c[386]
C=a.updateHolder(c[122],C)
B=c[971]
C.iU.prototype={
aE(){var x=this
return A.a5(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.w,y.b)}}
var z=a.updateTypes(["C(iU)","iU(U<c,@>)","L<iU>(c)"])
C.dL2.prototype={
$1(d){return d.a===this.a},
$S:287}
C.dL3.prototype={
$0(){return new A.X(this.a,"Direito")},
$S:1437}
C.dxx.prototype={
$1(d){return d.b.length!==0},
$S:z+0};(function installTearOffs(){var x=a._static_1
x(C,"eau","ewc",1)
x(C,"eav","eCU",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.iU,A.Q)
w(A.bV,[C.dL2,C.dxx])
x(C.dL3,A.ci)})()
var y={a:A.J("K<iU>"),u:A.J("q<iU>"),n:A.J("L<iU>"),i:A.J("L<@>"),y:A.J("U<c,@>"),w:A.J("c"),c:A.J("iU"),b:A.J("@"),v:A.J("~")};(function constants(){var x=a.makeConstList
B.dyy=new A.X("em-alta","Em alta")
B.dz0=new A.X("latim","Latim")
B.dy_=new A.X("constitucional","Constitucional")
B.dxY=new A.X("civil","Civil")
B.dzA=new A.X("penal","Penal")
B.dxw=new A.X("processual-civil","Processual Civil")
B.dvq=new A.X("processual-penal","Processual Penal")
B.dA9=new A.X("trabalhista","Trabalhista")
B.dza=new A.X("tributario","Tribut\xe1rio")
B.dxz=new A.X("administrativo","Administrativo")
B.dyj=new A.X("empresarial","Empresarial")
B.dy0=new A.X("consumidor","Consumidor")
B.dxA=new A.X("ambiental","Ambiental")
B.dwr=new A.X("previdenciario","Previdenci\xe1rio")
B.dyi=new A.X("eleitoral","Eleitoral")
B.dyJ=new A.X("internacional","Internacional")
B.dy8=new A.X("digital","Digital")
B.Ev=x([B.dyy,E.RD,B.dz0,B.dy_,B.dxY,B.dzA,B.dxw,B.dvq,B.dA9,B.dza,B.dxz,B.dyj,B.dy0,B.dxA,B.dwr,B.dyi,B.dyJ,B.dy8],A.J("q<+(c,c)>"))
B.clv=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],A.J("q<c>"))
B.d6Y={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
B.dLc=new A.c6(B.d6Y,15,A.J("c6<c>"))})();(function staticFields(){$.e6R=null
$.dSc=null})()};
(a=>{a["j9pWspYfbxpei7pXiIM2bXpHXZM="]=a.current})($__dart_deferred_initializers__);