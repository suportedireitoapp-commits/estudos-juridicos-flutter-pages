((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,C={
dQq(d,e,f,g,h,i,j,k,l){var x=C.aVM(e),w=C.aVM(e),v=A.W("[^a-z0-9]+",!0,!1,!1,!1)
w=A.aa(w,v,"-")
v=A.W("^-+|-+$",!0,!1,!1,!1)
return new C.iA(d,e,f,g,i,j,l,k,h,x,A.aa(w,v,""),C.aVM(e+" "+f+" "+g+" "+l+" "+C.dxf(i)))},
eha(d){var x,w,v,u,t,s,r,q,p=null,o=J.R(d),n=o.h(d,"palavra"),m=n==null?p:J.a7(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a7(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a7(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.ft(v)
if(!n.t(v,!0))u=(v==null?p:n.n(v).toLowerCase())==="true"||D.b.S(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a7(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a7(t)
if(t==null)t=""
s=B.dFR.k(0,w)?w:C.end(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a7(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a7(q)
q=A.bg(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return C.dQq(n,m,x,t,A.mz(o==null?p:J.a7(o)),s,u,q,r)},
aVM(d){var x,w=A.W("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.aa(d.toLowerCase(),w,"a")
x=A.W("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.aa(w,x,"e")
x=A.W("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.aa(w,x,"i")
x=A.W("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.aa(w,x,"o")
x=A.W("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.aa(w,x,"u")
return A.aa(w,"\xe7","c")},
dxf(d){return D.c.f1(B.DM,new C.dxg(d),new C.dxh(d)).b},
end(d){var x=C.aVM(d)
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
enP(d){var x=J.dp(y.i.a(D.X.bz(0,d,null)),y.y)
x=new A.a8(x,C.dWT(),A.N(x).i("a8<aU.E,iA>")).bC(0,new C.dkB())
x=A.G(x,x.$ti.i("M.E"))
return x},
dWk(d){var x,w=$.dTq
if(w!=null){if(d!=null){x=w.length
d.$2(x,x)}return A.dG(w,y.n)}x=$.dEp
return x==null?$.dEp=C.anO(d):x},
anO(d){return C.ena(d)},
ena(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$anO=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.u)
r=5000
q=0,n=d==null,m=y.w,l=y.a,k=y.v
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.tf().Ka(B.chQ[q]),$async$anO)
case 10:p=f
h=J
g=s
x=11
return A.b(A.aou(C.dWU(),p,null,m,l),$async$anO)
case 11:h.ev(g,f)
if(!n)d.$2(J.at(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fS(D.a5,null,k),$async$anO)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fI(s,y.c)
$.dTq=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
$.dEp=null
throw i
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$anO,w)},
iA:function iA(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dxg:function dxg(d){this.a=d},
dxh:function dxh(d){this.a=d},
dkB:function dkB(){}},B
J=c[1]
A=c[0]
D=c[2]
E=c[375]
C=a.updateHolder(c[116],C)
B=c[937]
C.iA.prototype={
aC(){var x=this
return A.a4(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.w,y.b)}}
var z=a.updateTypes(["A(iA)","iA(U<c,@>)","L<iA>(c)"])
C.dxg.prototype={
$1(d){return d.a===this.a},
$S:326}
C.dxh.prototype={
$0(){return new A.V(this.a,"Direito")},
$S:1394}
C.dkB.prototype={
$1(d){return d.b.length!==0},
$S:z+0};(function installTearOffs(){var x=a._static_1
x(C,"dWT","eha",1)
x(C,"dWU","enP",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.iA,A.P)
w(A.bV,[C.dxg,C.dkB])
x(C.dxh,A.cg)})()
var y={a:A.H("M<iA>"),u:A.H("r<iA>"),n:A.H("L<iA>"),i:A.H("L<@>"),y:A.H("U<c,@>"),w:A.H("c"),c:A.H("iA"),b:A.H("@"),v:A.H("~")};(function constants(){var x=a.makeConstList
B.dtU=new A.V("em-alta","Em alta")
B.duk=new A.V("latim","Latim")
B.dtl=new A.V("constitucional","Constitucional")
B.dti=new A.V("civil","Civil")
B.duT=new A.V("penal","Penal")
B.dsS=new A.V("processual-civil","Processual Civil")
B.dqT=new A.V("processual-penal","Processual Penal")
B.dvo=new A.V("trabalhista","Trabalhista")
B.dut=new A.V("tributario","Tribut\xe1rio")
B.dsU=new A.V("administrativo","Administrativo")
B.dtE=new A.V("empresarial","Empresarial")
B.dtm=new A.V("consumidor","Consumidor")
B.dsV=new A.V("ambiental","Ambiental")
B.drQ=new A.V("previdenciario","Previdenci\xe1rio")
B.dtD=new A.V("eleitoral","Eleitoral")
B.du3=new A.V("internacional","Internacional")
B.dtt=new A.V("digital","Digital")
B.DM=x([B.dtU,E.Qp,B.duk,B.dtl,B.dti,B.duT,B.dsS,B.dqT,B.dvo,B.dut,B.dsU,B.dtE,B.dtm,B.dsV,B.drQ,B.dtD,B.du3,B.dtt],A.H("r<+(c,c)>"))
B.chQ=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],A.H("r<c>"))
B.d2E={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
B.dFR=new A.c9(B.d2E,15,A.H("c9<c>"))})();(function staticFields(){$.dTq=null
$.dEp=null})()};
(a=>{a["s5wvSfHpiORZR4hLku2TDQzeSnM="]=a.current})($__dart_deferred_initializers__);