((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
eaJ(d){var x=$.dYl()
return D.b.q(D.b.cI(D.b.cI(A.a6(d,x,""),$.dOz(),""),A.R("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eHw(d){return A.fW(A.fW(A.fW(d,A.R("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dBS(),null),A.R("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dBT(),null),A.R("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dBU(),null)},
eE4(d){var x=A.R("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.axG
x=A.R("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoD
x=A.R("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoE
return C.eoF},
Ua(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.q(d).length===0)return C.abP
x=B.eHw(A.a6(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.q(v[t])
if(s.length===0)continue
r=$.dYg()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.eiP()
if(!q.b.test(s)){r=$.ejw()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gam(w)
r=w.length
q=A.R("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.R("[-\u2013]$",!0,!1,!1,!1)
q=A.h2(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cG(w,new B.dJJ())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.ekf()
l=r.b.test(s)
if(!l&&v){r=$.dYl()
k=D.b.q(A.a6(s,r,""))
if(k.length===0){r=A.a6(s,r,"")
q=$.dOz()
r=A.h2(r,q,"",0)
q=A.R(j,!0,!1,!1,!1)
r=D.b.q(A.h2(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.dOz()
r=A.h2(s,r,"",0)
q=A.R(j,!0,!1,!1,!1)
s=D.b.q(A.h2(r,q,"",0))}r=$.ejC()
s=A.dWZ(s,r,new B.dJK(),0)
r=$.dYg()
q=D.b.q(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.axR(s,n.length===0?C.eoC:B.eE4(s),l))}return n},
Rx:function Rx(d,e){this.a=d
this.b=e},
axR:function axR(d,e,f){this.a=d
this.b=e
this.c=f},
dBS:function dBS(){},
dBT:function dBT(){},
dBU:function dBU(){},
dJJ:function dJJ(){},
dJK:function dJK(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[146],B)
C=c[863]
B.Rx.prototype={
R(){return"TipoLinhaArtigoVacatio."+this.b}}
B.axR.prototype={}
var z=a.updateTypes([])
B.dBS.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dBT.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dBU.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dJJ.prototype={
$1(d){return!B.eaJ(d)},
$S:1}
B.dJK.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Rx,A.fk)
x(B.axR,A.Q)
w(A.c0,[B.dBS,B.dBT,B.dBU,B.dJJ,B.dJK])})()
var y={a:A.K("q<axR>"),h:A.K("q<c>")};(function constants(){var x=a.makeConstList
C.kb=new A.F(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.abP=x([],y.a)
C.eoC=new B.Rx(0,"caput")
C.axG=new B.Rx(1,"inciso")
C.eoD=new B.Rx(2,"alinea")
C.eoE=new B.Rx(3,"paragrafo")
C.eoF=new B.Rx(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f17","dYl",()=>A.R("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f2i","ekf",()=>A.R("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f1m","dOz",()=>A.R("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"f1f","ejC",()=>A.R("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"f0K","dYg",()=>A.R("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"f08","eiP",()=>A.R("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"f18","ejw",()=>A.R("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["5cSLTcTn5ldJgHyZ0RR6AACLJMU="]=a.current})($__dart_deferred_initializers__);