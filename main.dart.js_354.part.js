((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
eaj(d){var x=$.dXY()
return D.b.q(D.b.cI(D.b.cI(A.a6(d,x,""),$.dOf(),""),A.T("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eH5(d){return A.h2(A.h2(A.h2(d,A.T("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dBA(),null),A.T("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dBB(),null),A.T("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dBC(),null)},
eDE(d){var x=A.T("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.axI
x=A.T("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoz
x=A.T("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoA
return C.eoB},
U8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.q(d).length===0)return C.abO
x=B.eH5(A.a6(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.q(v[t])
if(s.length===0)continue
r=$.dXT()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.eiq()
if(!q.b.test(s)){r=$.ej7()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gal(w)
r=w.length
q=A.T("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.T("[-\u2013]$",!0,!1,!1,!1)
q=A.h3(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cG(w,new B.dJq())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.ejR()
l=r.b.test(s)
if(!l&&v){r=$.dXY()
k=D.b.q(A.a6(s,r,""))
if(k.length===0){r=A.a6(s,r,"")
q=$.dOf()
r=A.h3(r,q,"",0)
q=A.T(j,!0,!1,!1,!1)
r=D.b.q(A.h3(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.dOf()
r=A.h3(s,r,"",0)
q=A.T(j,!0,!1,!1,!1)
s=D.b.q(A.h3(r,q,"",0))}r=$.ejd()
s=A.dWB(s,r,new B.dJr(),0)
r=$.dXT()
q=D.b.q(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.axM(s,n.length===0?C.eoy:B.eDE(s),l))}return n},
Rw:function Rw(d,e){this.a=d
this.b=e},
axM:function axM(d,e,f){this.a=d
this.b=e
this.c=f},
dBA:function dBA(){},
dBB:function dBB(){},
dBC:function dBC(){},
dJq:function dJq(){},
dJr:function dJr(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[145],B)
C=c[863]
B.Rw.prototype={
R(){return"TipoLinhaArtigoVacatio."+this.b}}
B.axM.prototype={}
var z=a.updateTypes([])
B.dBA.prototype={
$1(d){return A.n(d.dA(1))+"\n"+A.n(d.dA(2))},
$S:15}
B.dBB.prototype={
$1(d){return A.n(d.dA(1))+"\n"+A.n(d.dA(2))},
$S:15}
B.dBC.prototype={
$1(d){return A.n(d.dA(1))+"\n"+A.n(d.dA(2))},
$S:15}
B.dJq.prototype={
$1(d){return!B.eaj(d)},
$S:1}
B.dJr.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:15};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Rw,A.fk)
x(B.axM,A.Q)
w(A.c0,[B.dBA,B.dBB,B.dBC,B.dJq,B.dJr])})()
var y={a:A.K("q<axM>"),h:A.K("q<c>")};(function constants(){var x=a.makeConstList
C.kb=new A.F(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.abO=x([],y.a)
C.eoy=new B.Rw(0,"caput")
C.axI=new B.Rw(1,"inciso")
C.eoz=new B.Rw(2,"alinea")
C.eoA=new B.Rw(3,"paragrafo")
C.eoB=new B.Rw(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f0D","dXY",()=>A.T("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f1O","ejR",()=>A.T("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f0S","dOf",()=>A.T("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"f0L","ejd",()=>A.T("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"f0f","dXT",()=>A.T("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"f_E","eiq",()=>A.T("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"f0E","ej7",()=>A.T("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["D1n3bhYFakcC6AXDvGLoDJNnFDw="]=a.current})($__dart_deferred_initializers__);