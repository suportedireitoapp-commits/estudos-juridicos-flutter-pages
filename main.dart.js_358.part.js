((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
eaj(d){var x=$.dXY()
return D.b.q(D.b.cI(D.b.cI(A.a6(d,x,""),$.dOe(),""),A.S("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eH5(d){return A.fX(A.fX(A.fX(d,A.S("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dBB(),null),A.S("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dBC(),null),A.S("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dBD(),null)},
eDE(d){var x=A.S("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.axG
x=A.S("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoC
x=A.S("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoD
return C.eoE},
U9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.q(d).length===0)return C.abM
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
q=A.S("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.S("[-\u2013]$",!0,!1,!1,!1)
q=A.h3(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cG(w,new B.dJp())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.ejR()
l=r.b.test(s)
if(!l&&v){r=$.dXY()
k=D.b.q(A.a6(s,r,""))
if(k.length===0){r=A.a6(s,r,"")
q=$.dOe()
r=A.h3(r,q,"",0)
q=A.S(j,!0,!1,!1,!1)
r=D.b.q(A.h3(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.dOe()
r=A.h3(s,r,"",0)
q=A.S(j,!0,!1,!1,!1)
s=D.b.q(A.h3(r,q,"",0))}r=$.ejd()
s=A.dWB(s,r,new B.dJq(),0)
r=$.dXT()
q=D.b.q(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.axO(s,n.length===0?C.eoB:B.eDE(s),l))}return n},
Rw:function Rw(d,e){this.a=d
this.b=e},
axO:function axO(d,e,f){this.a=d
this.b=e
this.c=f},
dBB:function dBB(){},
dBC:function dBC(){},
dBD:function dBD(){},
dJp:function dJp(){},
dJq:function dJq(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[146],B)
C=c[862]
B.Rw.prototype={
R(){return"TipoLinhaArtigoVacatio."+this.b}}
B.axO.prototype={}
var z=a.updateTypes([])
B.dBB.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dBC.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dBD.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dJp.prototype={
$1(d){return!B.eaj(d)},
$S:1}
B.dJq.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Rw,A.fk)
x(B.axO,A.Q)
w(A.c0,[B.dBB,B.dBC,B.dBD,B.dJp,B.dJq])})()
var y={a:A.K("q<axO>"),h:A.K("q<c>")};(function constants(){var x=a.makeConstList
C.kb=new A.F(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.abM=x([],y.a)
C.eoB=new B.Rw(0,"caput")
C.axG=new B.Rw(1,"inciso")
C.eoC=new B.Rw(2,"alinea")
C.eoD=new B.Rw(3,"paragrafo")
C.eoE=new B.Rw(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f0E","dXY",()=>A.S("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f1P","ejR",()=>A.S("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f0T","dOe",()=>A.S("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"f0M","ejd",()=>A.S("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"f0g","dXT",()=>A.S("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"f_F","eiq",()=>A.S("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"f0F","ej7",()=>A.S("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["jHuJa7SXx1rqW1C9gorb2P85NhI="]=a.current})($__dart_deferred_initializers__);