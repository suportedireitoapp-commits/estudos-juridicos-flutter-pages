((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
eb0(d){var x=$.dYA()
return D.b.q(D.b.cI(D.b.cI(A.a6(d,x,""),$.dOP(),""),A.S("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eHU(d){return A.fW(A.fW(A.fW(d,A.S("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dC0(),null),A.S("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dC1(),null),A.S("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dC2(),null)},
eEs(d){var x=A.S("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.axz
x=A.S("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoh
x=A.S("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.eoi
return C.eoj},
Uc(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.q(d).length===0)return C.abQ
x=B.eHU(A.a6(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.q(v[t])
if(s.length===0)continue
r=$.dYv()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.ej7()
if(!q.b.test(s)){r=$.ejP()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gam(w)
r=w.length
q=A.S("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.S("[-\u2013]$",!0,!1,!1,!1)
q=A.h2(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cG(w,new B.dJY())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.eky()
l=r.b.test(s)
if(!l&&v){r=$.dYA()
k=D.b.q(A.a6(s,r,""))
if(k.length===0){r=A.a6(s,r,"")
q=$.dOP()
r=A.h2(r,q,"",0)
q=A.S(j,!0,!1,!1,!1)
r=D.b.q(A.h2(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.dOP()
r=A.h2(s,r,"",0)
q=A.S(j,!0,!1,!1,!1)
s=D.b.q(A.h2(r,q,"",0))}r=$.ejV()
s=A.dXe(s,r,new B.dJZ(),0)
r=$.dYv()
q=D.b.q(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.ay1(s,n.length===0?C.eog:B.eEs(s),l))}return n},
Rz:function Rz(d,e){this.a=d
this.b=e},
ay1:function ay1(d,e,f){this.a=d
this.b=e
this.c=f},
dC0:function dC0(){},
dC1:function dC1(){},
dC2:function dC2(){},
dJY:function dJY(){},
dJZ:function dJZ(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[144],B)
C=c[868]
B.Rz.prototype={
R(){return"TipoLinhaArtigoVacatio."+this.b}}
B.ay1.prototype={}
var z=a.updateTypes([])
B.dC0.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dC1.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dC2.prototype={
$1(d){return A.n(d.dr(1))+"\n"+A.n(d.dr(2))},
$S:14}
B.dJY.prototype={
$1(d){return!B.eb0(d)},
$S:1}
B.dJZ.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Rz,A.fg)
x(B.ay1,A.Q)
w(A.bY,[B.dC0,B.dC1,B.dC2,B.dJY,B.dJZ])})()
var y={a:A.K("q<ay1>"),h:A.K("q<c>")};(function constants(){var x=a.makeConstList
C.kd=new A.F(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.q)
C.abQ=x([],y.a)
C.eog=new B.Rz(0,"caput")
C.axz=new B.Rz(1,"inciso")
C.eoh=new B.Rz(2,"alinea")
C.eoi=new B.Rz(3,"paragrafo")
C.eoj=new B.Rz(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f1y","dYA",()=>A.S("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f2J","eky",()=>A.S("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"f1N","dOP",()=>A.S("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"f1G","ejV",()=>A.S("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"f1a","dYv",()=>A.S("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"f0z","ej7",()=>A.S("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"f1z","ejP",()=>A.S("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["0rBEnepuhk/JBqBZPfoElwbsr74="]=a.current})($__dart_deferred_initializers__);