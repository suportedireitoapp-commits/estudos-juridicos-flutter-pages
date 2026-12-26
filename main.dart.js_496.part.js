((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
eqy(d){var x=$.ecS()
return D.b.q(D.b.cD(D.b.cD(A.a5(d,x,""),$.e2P(),""),A.U("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eXV(d){return A.h5(A.h5(A.h5(d,A.U("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dQS(),null),A.U("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dQT(),null),A.U("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dQU(),null)},
eUj(d){var x=A.U("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.az4
x=A.U("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.exH
x=A.U("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.exI
return C.exJ},
Vp(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.q(d).length===0)return C.adi
x=B.eXV(A.a5(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.q(v[t])
if(s.length===0)continue
r=$.ecN()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.eyM()
if(!q.b.test(s)){r=$.ezt()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gam(w)
r=w.length
q=A.U("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.U("[-\u2013]$",!0,!1,!1,!1)
q=A.h6(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cK(w,new B.dYV())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.eAe()
l=r.b.test(s)
if(!l&&v){r=$.ecS()
k=D.b.q(A.a5(s,r,""))
if(k.length===0){r=A.a5(s,r,"")
q=$.e2P()
r=A.h6(r,q,"",0)
q=A.U(j,!0,!1,!1,!1)
r=D.b.q(A.h6(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.e2P()
r=A.h6(s,r,"",0)
q=A.U(j,!0,!1,!1,!1)
s=D.b.q(A.h6(r,q,"",0))}r=$.ezz()
s=A.e1M(s,r,new B.dYW(),0)
r=$.ecN()
q=D.b.q(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.aD2(s,n.length===0?C.exG:B.eUj(s),l))}return n},
SK:function SK(d,e){this.a=d
this.b=e},
aD2:function aD2(d,e,f){this.a=d
this.b=e
this.c=f},
dQS:function dQS(){},
dQT:function dQT(){},
dQU:function dQU(){},
dYV:function dYV(){},
dYW:function dYW(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[168],B)
C=c[970]
B.SK.prototype={
P(){return"TipoLinhaArtigoVacatio."+this.b}}
B.aD2.prototype={}
var z=a.updateTypes([])
B.dQS.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:13}
B.dQT.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:13}
B.dQU.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:13}
B.dYV.prototype={
$1(d){return!B.eqy(d)},
$S:1}
B.dYW.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:13};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.SK,A.eQ)
x(B.aD2,A.T)
w(A.bA,[B.dQS,B.dQT,B.dQU,B.dYV,B.dYW])})()
var y={a:A.G("o<aD2>"),h:A.G("o<c>")};(function constants(){var x=a.makeConstList
C.jZ=new A.E(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.EL=new A.ah(62610,"MaterialIcons",!1)
C.adi=x([],y.a)
C.exG=new B.SK(0,"caput")
C.az4=new B.SK(1,"inciso")
C.exH=new B.SK(2,"alinea")
C.exI=new B.SK(3,"paragrafo")
C.exJ=new B.SK(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fhN","ecS",()=>A.U("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fj_","eAe",()=>A.U("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fi1","e2P",()=>A.U("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"fhV","ezz",()=>A.U("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"fhp","ecN",()=>A.U("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"fgO","eyM",()=>A.U("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"fhO","ezt",()=>A.U("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["Cx2suV2E5XoySVUd8HyUQVtaVbw="]=a.current})($__dart_deferred_initializers__);