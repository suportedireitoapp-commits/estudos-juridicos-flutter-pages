((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
e93(d){var x=$.dWC()
return D.b.q(D.b.cI(D.b.cI(A.a7(d,x,""),$.dN0(),""),A.V("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eFS(d){return A.h5(A.h5(A.h5(d,A.V("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dAu(),null),A.V("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dAv(),null),A.V("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dAw(),null)},
eCr(d){var x=A.V("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.ayn
x=A.V("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.eqk
x=A.V("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.eql
return C.eqm},
U0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.q(d).length===0)return C.ac5
x=B.eFS(A.a7(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.q(v[t])
if(s.length===0)continue
r=$.dWx()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.ehd()
if(!q.b.test(s)){r=$.ehV()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gal(w)
r=w.length
q=A.V("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.V("[-\u2013]$",!0,!1,!1,!1)
q=A.h6(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cH(w,new B.dIf())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.eiE()
l=r.b.test(s)
if(!l&&v){r=$.dWC()
k=D.b.q(A.a7(s,r,""))
if(k.length===0){r=A.a7(s,r,"")
q=$.dN0()
r=A.h6(r,q,"",0)
q=A.V(j,!0,!1,!1,!1)
r=D.b.q(A.h6(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.dN0()
r=A.h6(s,r,"",0)
q=A.V(j,!0,!1,!1,!1)
s=D.b.q(A.h6(r,q,"",0))}r=$.ei0()
s=A.dVh(s,r,new B.dIg(),0)
r=$.dWx()
q=D.b.q(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.axP(s,n.length===0?C.eqj:B.eCr(s),l))}return n},
Rq:function Rq(d,e){this.a=d
this.b=e},
axP:function axP(d,e,f){this.a=d
this.b=e
this.c=f},
dAu:function dAu(){},
dAv:function dAv(){},
dAw:function dAw(){},
dIf:function dIf(){},
dIg:function dIg(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[148],B)
C=c[921]
B.Rq.prototype={
R(){return"TipoLinhaArtigoVacatio."+this.b}}
B.axP.prototype={}
var z=a.updateTypes([])
B.dAu.prototype={
$1(d){return A.n(d.dA(1))+"\n"+A.n(d.dA(2))},
$S:15}
B.dAv.prototype={
$1(d){return A.n(d.dA(1))+"\n"+A.n(d.dA(2))},
$S:15}
B.dAw.prototype={
$1(d){return A.n(d.dA(1))+"\n"+A.n(d.dA(2))},
$S:15}
B.dIf.prototype={
$1(d){return!B.e93(d)},
$S:1}
B.dIg.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:15};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Rq,A.f6)
x(B.axP,A.Q)
w(A.bV,[B.dAu,B.dAv,B.dAw,B.dIf,B.dIg])})()
var y={a:A.J("q<axP>"),h:A.J("q<c>")};(function constants(){var x=a.makeConstList
C.ac5=x([],y.a)
C.eqj=new B.Rq(0,"caput")
C.ayn=new B.Rq(1,"inciso")
C.eqk=new B.Rq(2,"alinea")
C.eql=new B.Rq(3,"paragrafo")
C.eqm=new B.Rq(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f_j","dWC",()=>A.V("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f0u","eiE",()=>A.V("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f_y","dN0",()=>A.V("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"f_r","ei0",()=>A.V("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"eZW","dWx",()=>A.V("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"eZk","ehd",()=>A.V("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"f_k","ehV",()=>A.V("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["FLKvhvu33/pLPrHEbjC6xp8Bk4Y="]=a.current})($__dart_deferred_initializers__);