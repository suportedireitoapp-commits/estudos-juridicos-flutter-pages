((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e1C(d,e){var x,w,v,u=C.b.q(d).toLowerCase(),t=D.d80.h(0,u)
if(t!=null)return t
x=C.b.q(e)
w=x.toLowerCase()
v=A.U("^[a-z0-9]+(-[a-z0-9]+)*$",!0,!1,!1,!1)
if(v.b.test(w)&&w!==u&&x===w)return w
return u},
Hv(d,e,f){var x=0,w=A.m(y.E),v,u,t,s,r
var $async$Hv=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:s=C.b.q(e).toLowerCase()
r=A.U("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!r.b.test(s)){v=E.bi
x=1
break}u=B.e1C(s,f)
x=3
return A.b(F.DW("vade_mecum_artigos_v2/"+u),$async$Hv)
case 3:t=h
if(y.i.b(t)&&J.ch(t)){B.V_(u,d,f)
r=J.fx(t,y.B)
r=A.eU(r,new B.dU3(),r.$ti.i("L.E"),y.y)
r=A.I(r,A.N(r).i("L.E"))
v=r
x=1
break}v=B.V_(u,d,f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Hv,w)},
V_(d,e,f){return B.eTC(d,e,f)},
eTC(a9,b0,b1){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$V_=A.i(function(b2,b3){if(b2===1){t.push(b3)
x=u}for(;;)switch(x){case 0:a6=G.e9Y()
if(a6==null){v=E.bi
x=1
break}u=4
s=""
r=A.a([new A.W("slug",B.e1C(a9,b1)),new A.W("slug",a9)],y.j)
d=r,a0=d.length,a1=0
case 7:if(!(a1<d.length)){x=9
break}q=d[a1]
p=null
o=null
n=q
p=n.a
o=n.b
a2=o
a3=A.U("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!a3.b.test(a2)){x=8
break}u=11
x=14
return A.b(a6.a3("vade_mecum_leis").aB(0,"id").ab(p,o).bH(1).ev().aH(0,C.fg),$async$V_)
case 14:m=b3
a2=m
a2=a2==null?null:J.w(a2,"id")
s=C.b.q(A.n(a2==null?"":a2))
u=4
x=13
break
case 11:u=10
a7=t.pop()
s=""
x=13
break
case 10:x=4
break
case 13:if(J.aq(s)!==0){x=9
break}case 8:d.length===a0||(0,A.J)(d),++a1
x=7
break
case 9:x=J.aq(s)===0&&C.b.q(b0).length!==0?15:16
break
case 15:q=a6.a3("vade_mecum_leis").aB(0,"id")
x=17
return A.b(A.jQ(q.f6(q.f9("nome","ilike."+C.b.q(b0))),q.$ti.c).bH(1).ev().aH(0,C.fg),$async$V_)
case 17:l=b3
q=l
q=q==null?null:J.w(q,"id")
s=C.b.q(A.n(q==null?"":q))
case 16:if(J.aq(s)===0){v=E.bi
x=1
break}k=A.a([],y.k)
j=0,q=y.y
case 18:x=21
return A.b(a6.a3("vade_mecum_artigos").aB(0,"id,numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos,audio_transcricao,audio_roteiro,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").ab("lei_id",s).cl(0,"ordem",!0).iV(j,j+400-1).aH(0,C.f1),$async$V_)
case 21:i=b3
h=J.dB(i,q)
J.em(k,h)
if(J.aq(h)<400){x=20
break}case 19:j+=400
x=18
break
case 20:q=k
d=A.a2(q).i("ev<1,X<c,@>>")
d=new A.ab(new A.ev(q,d),new B.dMA(),d.i("ab<b7.E,X<c,@>>")).bK(0,new B.dMB())
a5=A.I(d,d.$ti.i("L.E"))
g=a5
x=J.aq(g)!==0?22:23
break
case 22:x=24
return A.b(F.DV("vade_mecum_artigos_v2/"+a9,g),$async$V_)
case 24:case 23:v=g
x=1
break
u=2
x=6
break
case 4:u=3
a8=t.pop()
f=A.a3(a8)
e=A.al(a8)
v=E.bi
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$V_,w)},
dU3:function dU3(){},
dMA:function dMA(){},
dMB:function dMB(){}},D,F,G,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[267],B)
D=c[1150]
F=c[281]
G=c[275]
E=c[311]
var z=a.updateTypes([])
B.dU3.prototype={
$1(d){return A.bX(d,y.w,y.b)},
$S:47}
B.dMA.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m="audio_duracao_segundos",l="audio_transcricao",k="audio_ideia_titulo",j="audio_ideia_central",i="audio_ideia_complemento",h="audio_resumo_cornell",g=J.S(d),f=g.h(d,"id")
f=A.n(f==null?"":f)
x=g.h(d,"numero")
x=A.n(x==null?"":x)
w=g.h(d,"epigrafe")
if(w==null)w=g.h(d,"titulo")
w=A.n(w==null?"":w)
v=g.h(d,"texto")
v=A.n(v==null?"":v)
u=g.h(d,"ordem")
if(u==null)u=0
t=g.h(d,"audio_url")
t=A.n(t==null?"":t)
s=g.h(d,m)
r=g.h(d,l)
q=g.h(d,"audio_roteiro")
q=A.n(q==null?"":q)
p=g.h(d,k)
p=A.n(p==null?"":p)
o=g.h(d,j)
o=A.n(o==null?"":o)
n=g.h(d,i)
return A.a6(["id",f,"numero",x,"epigrafe",w,"texto",v,"ordem",u,"capitulo","","audio_url",t,m,s,l,r,"audio_roteiro",q,k,p,j,o,i,A.n(n==null?"":n),h,g.h(d,h),"audio_formula",g.h(d,"audio_formula"),"audio_termos",g.h(d,"audio_termos"),"audio_exemplo",g.h(d,"audio_exemplo")],y.w,y.b)},
$S:360}
B.dMB.prototype={
$1(d){return C.b.q(A.n(J.w(d,"texto"))).length!==0},
$S:16};(function inheritance(){var x=a.inheritMany
x(A.bA,[B.dU3,B.dMA,B.dMB])})()
var y={k:A.G("o<X<c,@>>"),j:A.G("o<+(c,c)>"),E:A.G("O<X<c,@>>"),i:A.G("O<@>"),y:A.G("X<c,@>"),B:A.G("X<@,@>"),w:A.G("c"),b:A.G("@")};(function constants(){D.dgc={cf88:0,cflor:1,cagua:2,cmin:3,ctel:4,eca:5,ei:6,epd:7,eir:8,ec:9,ed:10,eoab:11,et:12,ej:13,em:14,eind:15,eterra:16,emig:17,eref:18,emet:19,eme:20,epc:21,lep:22,lmp:23,ld:24,loc:25,laa:26,lit:27,l8112:28,lia:29,nll:30,lms:31,lacp:32,lgpd:33,mci:34,lf:35,la:36,li:37,lrp:38,loman:39,lat:40,lindb:41,lch:42,ltort:43,lca:44,llav:45,lpaf:46,lrf:47,lai:48,lap:49,lcp:50,lsa:51,lpi:52,lace:53,lcon:54,lppp:55,lhd:56,lfl:57,lcsf:58,line:59,ces:60,lbps:61,lcss:62,lpc:63,ced2015:64,ced1995:65,reg_oab:66,prov205:67,prov188:68,prov112:69,prov144:70,res02:71,res01:72}
D.d80=new A.a4(D.dgc,["cf","cflorestal","ca","cdm","cbt","estatuto-eca","estatuto-idoso","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-cidade","estatuto-desarmamento","estatuto-oab","estatuto-torcedor","estatuto-juventude","estatuto-militares","estatuto-indio","estatuto-terra","estatuto-migracao","estatuto-refugiado","estatuto-metropole","lc-simples-nacional","estatuto-cancer","lei-lep","lei-maria-penha","lei-drogas","lei-organizacoes-criminosas","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-servidor","lei-improbidade","lei-licitacoes","lei-mandado-seguranca","lei-acao-civil-publica","lei-lgpd","lei-marco-civil","lei-falencia","lei-arbitragem","lei-inquilinato","lei-registros-publicos","lc-loman","lei-antiterrorismo","lei-lindb","lei-crimes-hediondos","lei-tortura","lei-crimes-ambientais","lei-lavagem-dinheiro","lei-processo-administrativo","lei-lrf","lei-acesso-informacao","lei-acao-popular","lei-contravencoes","lei-sa","cpi","lei-anticorrupcao","lei-concessoes","lei-ppp","lei-habeas-data","lei-ficha-limpa","lei-crimes-financeiro","lc-inelegibilidades","decreto-etica","lei-beneficios","lei-custeio","complementar","codigo-etica-oab-2015","codigo-etica-oab-1995","regulamento-geral-oab","provimento-205-2021-oab","provimento-188-2018-oab","provimento-112-2006-oab","provimento-144-2011-oab","resolucao-02-2015-oab","resolucao-01-2011-oab"],A.G("a4<c,c>"))})()};
(a=>{a["UMiEU3RNDa8zS6v/nk5P0XhUU38="]=a.current})($__dart_deferred_initializers__);