((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,B={
eGS(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.it(o.a(d.h(0,q)),!0,y.z):C.d5,m=n.length,l=y.f,k=0
for(;;){if(!(k<n.length)){x=""
w=""
break}v=n[k]
if(l.b(v)){u=J.S(v)
t=u.h(v,"text")
if(A.n(t==null?"":t).length===0){u=u.h(v,p)
u=A.n(u==null?"":u).length!==0}else u=!0}else u=!1
if(u){m=J.S(v)
l=m.h(v,"anotacao")
if(l==null)l=m.h(v,"annotation")
if(l==null)l=m.h(v,"note")
s=C.b.q(A.n(l==null?"":l))
r=o.b(m.h(v,"tags"))?J.bI(o.a(m.h(v,"tags")),new B.bsa(),y.N).a5(0," "):""
o=m.h(v,"text")
o=A.a([A.n(o==null?m.h(v,p):o)],y.s)
if(s.length!==0)o.push(s)
if(r.length!==0)o.push(r)
x=C.c.a5(o," \xb7 ")
o=m.h(v,"color")
if(o==null)o=m.h(v,"cor")
w=A.n(o==null?"":o)
break}n.length===m||(0,A.J)(n);++k}o=d.h(0,"id")
o=A.n(o==null?"":o)
m=d.h(0,"tabela_codigo")
m=A.n(m==null?"":m)
l=d.h(0,"numero_artigo")
l=A.n(l==null?"":l)
u=d.h(0,"updated_at")
u=A.ej(A.n(u==null?"":u))
return new B.iS(C.om,o,m,l,x,w,n,u==null?new A.aN(Date.now(),0,!1):u)},
A8(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.lK(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
erU(d){var x,w,v,u,t=A.as(y.N),s=A.a([],y.A),r=y.F,q=A.I(d,r)
C.c.bh(q,new B.dWi())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.J)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.bV(s,0,A.cu(60,"count",y.S),r).bv(0)},
bnv(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a4L(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p
var $async$a4L=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=B.A8(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bn(new B.dSp(p),null,y.z)
A.af(d,!1).al(u)
x=1
break}x=3
return A.b(I.bsX(p),$async$a4L)
case 3:t=g
if(d.e==null){x=1
break}s=new B.dSr()
r=s.$1(u)
u=J.ag(t)
for(;;){if(!u.t()){q=null
break}q=u.gC(u)
if(J.D(s.$1(q.a),r))break}if(q==null){u=A.bn(new B.dSq(p),null,y.z)
A.af(d,!1).al(u)
x=1
break}H.av8(p,q)
G.Vb(d,p,q,t)
case 1:return A.k(v,w)}})
return A.l($async$a4L,w)},
iS:function iS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bsa:function bsa(){},
dWi:function dWi(){},
Pl:function Pl(){},
bnu:function bnu(){},
bnw:function bnw(d){this.a=d},
bnx:function bnx(){},
bny:function bny(d){this.a=d},
bnz:function bnz(){},
bns:function bns(d){this.a=d},
bnt:function bnt(d){this.a=d},
dSp:function dSp(d){this.a=d},
dSr:function dSr(){},
dSq:function dSq(d){this.a=d}},E,H,I,D,F,K
J=c[1]
A=c[0]
C=c[2]
G=c[248]
B=a.updateHolder(c[114],B)
E=c[929]
H=c[176]
I=c[237]
D=c[278]
F=c[269]
K=c[268]
B.iS.prototype={
arL(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
switch(t.a.a){case 0:x=A.K(y.N,y.z)
w=t.b
if(w.length!==0)x.n(0,"id",w)
x.n(0,"user_id",d)
w=t.c
x.n(0,s,w)
v=t.d
x.n(0,r,v)
u=t.e
x.n(0,"conteudo_preview",u.length===0?null:u)
x.n(0,q,w+"::"+v)
break
case 1:x=A.K(y.N,y.z)
w=t.b
if(w.length!==0)x.n(0,"id",w)
x.n(0,"user_id",d)
w=t.c
x.n(0,s,w)
v=t.d
x.n(0,r,v)
x.n(0,q,w+"::"+v)
x.n(0,"highlights",t.r)
x.n(0,"updated_at",t.w.d4().cd())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a6(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.d4().cd()],y.N,y.z)
break
default:x=null}return x}}
B.Pl.prototype={
ga3o(){var x,w
try{x=$.b5().b
x===$&&A.e()
return x}catch(w){return null}},
gans(){var x=this.ga3o()
if(x==null)x=null
else{x=x.gaO().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
IN(d){return this.bFS(d)},
bFS(b5){var x=0,w=A.m(y.G),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$IN=A.i(function(b7,b8){if(b7===1)return A.j(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bj(),$async$IN)
case 3:b2=b8
b3=new A.aN(Date.now(),0,!1)
case 4:switch(b5.a){case 0:x=6
break
case 1:x=7
break
case 2:x=8
break
default:x=5
break}break
case 6:k=A.a([],y.A)
b4=J
x=9
return A.b(D.nf("favoritos",b2,null),$async$IN)
case 9:n=b4.ag(b8)
case 10:if(!n.t()){x=11
break}j=n.gC(n)
for(i=$.lK(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.S(j,e)){i=C.b.aC(j,e.length)
k.push(new B.iS(b5,"",f.r,C.b.q(A.a5(i,"Art.","")),"","",C.d5,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.df(j),h=y.N,d=A.ho(i.gc2(j),h),d=A.cd(d,d.r,A.N(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.f,a4=y.z,a5=y.s;d.t();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.S(a6,"grifo_")||A.ja(i.h(j,a6))!==!0)continue
a7=C.b.aC(a6,6)
a8=C.b.nP(a7,"_Art.")
if(a8<=0)continue
u=[A.a6(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bh(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.R.bx(0,s,null)
if(a2.b(r)&&J.ch(r)){u=A.it(r,!0,a4)
q=J.eL(u)
if(a3.b(q)){a6=J.w(q,"anotacao")
if(a6==null)a6=J.w(q,"annotation")
p=C.b.q(A.n(a6==null?"":a6))
o=a2.b(J.w(q,"tags"))?J.bI(a2.a(J.w(q,"tags")),new B.bnu(),h).a5(0," "):""
a6=J.w(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.aq(p)!==0)J.bf(n,p)
if(J.aq(o)!==0)J.bf(n,o)
t=J.NI(n," \xb7 ")}}}catch(b6){m=A.a3(b6)
l=A.al(b6)}k.push(new B.iS(b5,"",C.b.a_(a7,0,a8),C.b.q(C.b.aC(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.lK(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.nf("recentes_"+f.d,b2,null),$async$IN)
case 15:b0=b8
for(i=J.S(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.iS(b5,"",h,C.b.q(A.a5(d,"Art.","")),"","",C.d5,b3.eI(0-6e7*b1)))}case 13:n.length===j||(0,A.J)(n),++g
x=12
break
case 14:v=B.erU(k)
x=1
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$IN,w)},
l4(d){return this.caf(d)},
caf(b4){var x=0,w=A.m(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$l4=A.i(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.IN(b4),$async$l4)
case 3:b0=b6
b1=s.ga3o()
b2=s.gans()
if(b1==null||b2==null){v=b0
x=1
break}u=5
r=null
x=b4===C.ol?8:10
break
case 8:x=11
return A.b(b1.a3("artigos_favoritos").aB(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").ab("user_id",b2).cl(0,"created_at",!1),$async$l4)
case 11:r=b6
x=9
break
case 10:x=b4===C.om?12:14
break
case 12:x=15
return A.b(b1.a3("artigos_grifos").aB(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").ab("user_id",b2).cl(0,"updated_at",!1),$async$l4)
case 15:r=b6
x=13
break
case 14:x=16
return A.b(b1.a3("artigos_visualizacoes").aB(0,"tabela_codigo, numero_artigo, visualizado_em").ab("user_id",b2).WE("tabela_codigo","noticia").cl(0,"visualizado_em",!1).bH(150),$async$l4)
case 16:r=b6
case 13:case 9:q=A.a([],y.A)
for(h=J.ag(r),g=b4.a,f=y.f,e=y.N,d=y.z;h.t();){p=h.gC(h)
o=null
switch(g){case 0:a0=A.bX(f.a(p),e,d)
a1=a0.h(0,"id")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"tabela_codigo")
a2=A.n(a2==null?"":a2)
a3=a0.h(0,"numero_artigo")
a3=A.n(a3==null?"":a3)
a4=a0.h(0,"conteudo_preview")
a4=A.n(a4==null?"":a4)
a0=a0.h(0,"created_at")
a0=A.ej(A.n(a0==null?"":a0))
o=new B.iS(C.ol,a1,a2,a3,a4,"",C.d5,a0==null?new A.aN(Date.now(),0,!1):a0)
break
case 1:o=B.eGS(A.bX(f.a(p),e,d))
break
case 2:a0=A.bX(f.a(p),e,d)
a1=a0.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a0=a0.h(0,"visualizado_em")
a0=A.ej(A.n(a0==null?"":a0))
o=new B.iS(C.n0,"",a1,a2,"","",C.d5,a0==null?new A.aN(Date.now(),0,!1):a0)
break}J.bf(q,o)}q=q
o=A.a2(q).i("V<1>")
a5=A.I(new A.V(q,new B.bnw(b4),o),o.i("L.E"))
n=a5
q=n
m=new A.ab(q,new B.bnx(),A.a2(q).i("ab<1,c>")).di(0)
q=J.bM(b0,new B.bny(m))
a6=A.I(q,q.$ti.i("L.E"))
l=a6
q=b4===C.n0
x=!q?17:18
break
case 17:o=l,h=o.length,a7=0
case 19:if(!(a7<o.length)){x=21
break}k=o[a7]
x=22
return A.b(b1.a3(B.bnv(b4)).G2(k.arL(b2),!0,"user_id,tabela_codigo,numero_artigo"),$async$l4)
case 22:case 20:o.length===h||(0,A.J)(o),++a7
x=19
break
case 21:case 18:o=A.I(n,y.F)
j=o
J.em(j,l)
a8=j
J.ug(a8,new B.bnz())
i=a8
q=q?B.erU(i):i
v=q
x=1
break
u=2
x=7
break
case 5:u=4
b3=t.pop()
v=b0
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$l4,w)},
pk(d,e){return this.bsV(d,e)},
bsV(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$pk=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bj(),$async$pk)
case 3:o=g
n=d.c
m=B.A8(n)
case 4:switch(d.a.a){case 0:x=6
break
case 1:x=7
break
case 2:x=8
break
default:x=5
break}break
case 6:if(m==null){x=1
break}u=m.a+"-Art. "+d.d
l=J
x=9
return A.b(D.nf("favoritos",o,null),$async$pk)
case 9:t=l.uh(g)
if(e)t.E(0,u)
else t.I(0,u)
n=A.I(t,A.N(t).c)
x=10
return A.b(F.A7("favoritos",n,o,null),$async$pk)
case 10:x=11
return A.b(K.NA("favoritos_excluidos_v1",u,!e),$async$pk)
case 11:x=5
break
case 7:s="grifo_"+n+"_Art. "+d.d
x=e?12:14
break
case 12:x=15
return A.b(o.aW("Bool",s,!0),$async$pk)
case 15:x=13
break
case 14:x=16
return A.b(o.I(0,s),$async$pk)
case 16:case 13:x=5
break
case 8:if(m!=null){n=d.d
n=n.length===0||n.toUpperCase()==="CAPA"}else n=!0
if(n){x=1
break}s="recentes_"+m.d
x=17
return A.b(D.nf(s,o,null),$async$pk)
case 17:t=g
r="Art. "+d.d
n=J.d3(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.eo(t,new B.bns(r)))
p=A.bV(q,0,A.cu(10,"count",y.S),y.N).bv(0)}else{n=n.eo(t,new B.bnt(r))
p=A.I(n,n.$ti.i("L.E"))}x=18
return A.b(F.A7(s,p,o,null),$async$pk)
case 18:x=5
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$pk,w)},
rk(d){return this.c6j(d)},
c6j(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$rk=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pk(d,!1),$async$rk)
case 3:t=u.ga3o()
s=u.gans()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.n0
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a3(B.bnv(p)).hv(0).ab("user_id",s).ab("id",r),$async$rk)
case 7:x=5
break
case 6:r=t.a3(B.bnv(p)).hv(0).ab("user_id",s).ab("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.ab("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$rk)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$rk,w)},
Ms(d){return this.cgx(d)},
cgx(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$Ms=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pk(d,!0),$async$Ms)
case 3:t=u.ga3o()
s=u.gans()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.n0?4:6
break
case 4:x=7
return A.b(t.a3("artigos_visualizacoes").eM(0,d.arL(s)),$async$Ms)
case 7:x=5
break
case 6:x=8
return A.b(t.a3(B.bnv(r)).hC(d.arL(s),"user_id,tabela_codigo,numero_artigo"),$async$Ms)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$Ms,w)}}
var z=a.updateTypes(["p(iS,iS)","C(iS)","c(iS)"])
B.bsa.prototype={
$1(d){return"#"+A.n(d)},
$S:25}
B.dWi.prototype={
$2(d,e){return e.w.ad(0,d.w)},
$S:z+0}
B.bnu.prototype={
$1(d){return"#"+A.n(d)},
$S:25}
B.bnw.prototype={
$1(d){return this.a!==C.om||d.r.length!==0},
$S:z+1}
B.bnx.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bny.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.bnz.prototype={
$2(d,e){return e.w.ad(0,d.w)},
$S:z+0}
B.bns.prototype={
$1(d){return d!==this.a},
$S:1}
B.bnt.prototype={
$1(d){return d!==this.a},
$S:1}
B.dSp.prototype={
$1(d){return new A.qq(this.a,null,null)},
$S:119}
B.dSr.prototype={
$1(d){var x=A.fg(A.a5(d,"Art.",""))
x=A.a5(x,"\xba","")
return C.b.q(A.a5(x,".",""))},
$S:7}
B.dSq.prototype={
$1(d){return new A.qq(this.a,null,null)},
$S:119};(function inheritance(){var x=a.inheritMany
x(A.T,[B.iS,B.Pl])
x(A.bA,[B.bsa,B.bnu,B.bnw,B.bnx,B.bny,B.bns,B.bnt,B.dSp,B.dSr,B.dSq])
x(A.co,[B.dWi,B.bnz])})()
var y=(function rtii(){var x=A.G
return{F:x("iS"),A:x("o<iS>"),s:x("o<c>"),G:x("O<iS>"),j:x("O<@>"),f:x("X<@,@>"),K:x("T"),N:x("c"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.a0l=new A.ip(1,null,null,null,null,null)
E.G8=x([],y.A)})()};
(a=>{a["+JkPZqSVyIl/59U3XImwhr/uPnY="]=a.current})($__dart_deferred_initializers__);