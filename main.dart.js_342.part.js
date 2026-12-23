((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dVu(d){var x=$.dID()
return D.b.u(D.b.cE(D.b.cE(A.aa(d,x,""),$.dz8(),""),A.W("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eqM(d){return A.h1(A.h1(A.h1(d,A.W("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dnr(),null),A.W("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dns(),null),A.W("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dnt(),null)},
enm(d){var x=A.W("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.aw1
x=A.W("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.ekj
x=A.W("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.ekk
return C.ekl},
a1Y(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.u(d).length===0)return C.aan
x=B.eqM(A.aa(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.u(v[t])
if(s.length===0)continue
r=$.dIy()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.e2l()
if(!q.b.test(s)){r=$.e30()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gal(w)
r=w.length
q=A.W("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.W("[-\u2013]$",!0,!1,!1,!1)
q=A.h9(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cF(w,new B.duD())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.e3G()
l=r.b.test(s)
if(!l&&v){r=$.dID()
k=D.b.u(A.aa(s,r,""))
if(k.length===0){r=A.aa(s,r,"")
q=$.dz8()
r=A.h9(r,q,"",0)
q=A.W(j,!0,!1,!1,!1)
r=D.b.u(A.h9(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.dz8()
r=A.h9(s,r,"",0)
q=A.W(j,!0,!1,!1,!1)
s=D.b.u(A.h9(r,q,"",0))}r=$.e34()
s=A.dHj(s,r,new B.duE(),0)
r=$.dIy()
q=D.b.u(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.avF(s,n.length===0?C.eki:B.enm(s),l))}return n},
Qa:function Qa(d,e){this.a=d
this.b=e},
avF:function avF(d,e,f){this.a=d
this.b=e
this.c=f},
dnr:function dnr(){},
dns:function dns(){},
dnt:function dnt(){},
duD:function duD(){},
duE:function duE(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[147],B)
C=c[897]
B.Qa.prototype={
N(){return"TipoLinhaArtigoVacatio."+this.b}}
B.avF.prototype={}
var z=a.updateTypes([])
B.dnr.prototype={
$1(d){return A.n(d.dE(1))+"\n"+A.n(d.dE(2))},
$S:14}
B.dns.prototype={
$1(d){return A.n(d.dE(1))+"\n"+A.n(d.dE(2))},
$S:14}
B.dnt.prototype={
$1(d){return A.n(d.dE(1))+"\n"+A.n(d.dE(2))},
$S:14}
B.duD.prototype={
$1(d){return!B.dVu(d)},
$S:1}
B.duE.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Qa,A.eQ)
x(B.avF,A.P)
w(A.bV,[B.dnr,B.dns,B.dnt,B.duD,B.duE])})()
var y={a:A.H("r<avF>"),h:A.H("r<c>")};(function constants(){var x=a.makeConstList
C.aan=x([],y.a)
C.eki=new B.Qa(0,"caput")
C.aw1=new B.Qa(1,"inciso")
C.ekj=new B.Qa(2,"alinea")
C.ekk=new B.Qa(3,"paragrafo")
C.ekl=new B.Qa(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eKq","dID",()=>A.W("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"eLx","e3G",()=>A.W("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"eKD","dz8",()=>A.W("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"eKw","e34",()=>A.W("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"eK3","dIy",()=>A.W("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"eJu","e2l",()=>A.W("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"eKr","e30",()=>A.W("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["paEMkTnJwc0X6cKc8/hEcLZWJoM="]=a.current})($__dart_deferred_initializers__);