((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eqv(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.iM(o.a(d.h(0,q)),!0,y.z):C.da,m=n.length,l=y.f,k=0
for(;;){if(!(k<n.length)){x=""
w=""
break}v=n[k]
if(l.b(v)){u=J.P(v)
t=u.h(v,"text")
if(A.n(t==null?"":t).length===0){u=u.h(v,p)
u=A.n(u==null?"":u).length!==0}else u=!0}else u=!1
if(u){m=J.P(v)
l=m.h(v,"anotacao")
if(l==null)l=m.h(v,"annotation")
if(l==null)l=m.h(v,"note")
s=C.b.q(A.n(l==null?"":l))
r=o.b(m.h(v,"tags"))?J.bB(o.a(m.h(v,"tags")),new B.bkb(),y.N).a3(0," "):""
o=m.h(v,"text")
o=A.a([A.n(o==null?m.h(v,p):o)],y.s)
if(s.length!==0)o.push(s)
if(r.length!==0)o.push(r)
x=C.c.a3(o," \xb7 ")
o=m.h(v,"color")
if(o==null)o=m.h(v,"cor")
w=A.n(o==null?"":o)
break}n.length===m||(0,A.I)(n);++k}o=d.h(0,"id")
o=A.n(o==null?"":o)
m=d.h(0,"tabela_codigo")
m=A.n(m==null?"":m)
l=d.h(0,"numero_artigo")
l=A.n(l==null?"":l)
u=d.h(0,"updated_at")
u=A.en(A.n(u==null?"":u))
return new B.iv(C.o2,o,m,l,x,w,n,u==null?new A.aL(Date.now(),0,!1):u)},
zs(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.lv(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
ebD(d){var x,w,v,u,t=A.au(y.N),s=A.a([],y.A),r=y.F,q=A.G(d,r)
C.c.b9(q,new B.dGT())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.I)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.c3(s,0,A.cx(60,"count",y.S),r).bo(0)},
bfm(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a39(d,e){var x=0,w=A.l(y.H),v,u,t,s,r,q,p
var $async$a39=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:p=B.zs(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bk(new B.dD5(p),null,y.z)
A.ad(d,!1).ai(u)
x=1
break}x=3
return A.b(A.a8M(p),$async$a39)
case 3:t=g
if(d.e==null){x=1
break}s=new B.dD7()
r=s.$1(u)
u=J.aj(t)
for(;;){if(!u.t()){q=null
break}q=u.gC(u)
if(J.A(s.$1(q.a),r))break}if(q==null){u=A.bk(new B.dD6(p),null,y.z)
A.ad(d,!1).ai(u)
x=1
break}G.aqN(p,q)
I.TV(d,p,q,t)
case 1:return A.j(v,w)}})
return A.k($async$a39,w)},
iv:function iv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bkb:function bkb(){},
dGT:function dGT(){},
Oh:function Oh(){},
bfl:function bfl(){},
bfn:function bfn(d){this.a=d},
bfo:function bfo(){},
bfp:function bfp(d){this.a=d},
bfq:function bfq(){},
bfj:function bfj(d){this.a=d},
bfk:function bfk(d){this.a=d},
dD5:function dD5(d){this.a=d},
dD7:function dD7(){},
dD6:function dD6(d){this.a=d}},E,G,D,F,H,I
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[105],B)
E=c[825]
G=c[152]
D=c[227]
F=c[220]
H=c[219]
I=c[200]
B.iv.prototype={
aps(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
switch(t.a.a){case 0:x=A.H(y.N,y.z)
w=t.b
if(w.length!==0)x.m(0,"id",w)
x.m(0,"user_id",d)
w=t.c
x.m(0,s,w)
v=t.d
x.m(0,r,v)
u=t.e
x.m(0,"conteudo_preview",u.length===0?null:u)
x.m(0,q,w+"::"+v)
break
case 1:x=A.H(y.N,y.z)
w=t.b
if(w.length!==0)x.m(0,"id",w)
x.m(0,"user_id",d)
w=t.c
x.m(0,s,w)
v=t.d
x.m(0,r,v)
x.m(0,q,w+"::"+v)
x.m(0,"highlights",t.r)
x.m(0,"updated_at",t.w.cS().c4())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a5(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.cS().c4()],y.N,y.z)
break
default:x=null}return x}}
B.Oh.prototype={
ga1W(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
gal6(){var x=this.ga1W()
if(x==null)x=null
else{x=x.gaM().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
I8(d){return this.bAS(d)},
bAS(b5){var x=0,w=A.l(y.G),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$I8=A.h(function(b7,b8){if(b7===1)return A.i(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bm(),$async$I8)
case 3:b2=b8
b3=new A.aL(Date.now(),0,!1)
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
return A.b(D.mQ("favoritos",b2,null),$async$I8)
case 9:n=b4.aj(b8)
case 10:if(!n.t()){x=11
break}j=n.gC(n)
for(i=$.lv(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.O(j,e)){i=C.b.az(j,e.length)
k.push(new B.iv(b5,"",f.r,C.b.q(A.a6(i,"Art.","")),"","",C.da,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.d3(j),h=y.N,d=A.h7(i.gbW(j),h),d=A.dc(d,d.r,A.N(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.f,a4=y.z,a5=y.s;d.t();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.O(a6,"grifo_")||A.iV(i.h(j,a6))!==!0)continue
a7=C.b.az(a6,6)
a8=C.b.ny(a7,"_Art.")
if(a8<=0)continue
u=[A.a5(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bh(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.S.bx(0,s,null)
if(a2.b(r)&&J.cf(r)){u=A.iM(r,!0,a4)
q=J.eK(u)
if(a3.b(q)){a6=J.w(q,"anotacao")
if(a6==null)a6=J.w(q,"annotation")
p=C.b.q(A.n(a6==null?"":a6))
o=a2.b(J.w(q,"tags"))?J.bB(a2.a(J.w(q,"tags")),new B.bfl(),h).a3(0," "):""
a6=J.w(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.aq(p)!==0)J.bf(n,p)
if(J.aq(o)!==0)J.bf(n,o)
t=J.MI(n," \xb7 ")}}}catch(b6){m=A.a1(b6)
l=A.ak(b6)}k.push(new B.iv(b5,"",C.b.Z(a7,0,a8),C.b.q(C.b.az(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.lv(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.mQ("recentes_"+f.d,b2,null),$async$I8)
case 15:b0=b8
for(i=J.P(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.iv(b5,"",h,C.b.q(A.a6(d,"Art.","")),"","",C.da,b3.eE(0-6e7*b1)))}case 13:n.length===j||(0,A.I)(n),++g
x=12
break
case 14:v=B.ebD(k)
x=1
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$I8,w)},
kK(d){return this.c49(d)},
c49(b4){var x=0,w=A.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$kK=A.h(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.I8(b4),$async$kK)
case 3:b0=b6
b1=s.ga1W()
b2=s.gal6()
if(b1==null||b2==null){v=b0
x=1
break}u=5
r=null
x=b4===C.o1?8:10
break
case 8:x=11
return A.b(b1.a0("artigos_favoritos").aD(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").a9("user_id",b2).cc(0,"created_at",!1),$async$kK)
case 11:r=b6
x=9
break
case 10:x=b4===C.o2?12:14
break
case 12:x=15
return A.b(b1.a0("artigos_grifos").aD(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").a9("user_id",b2).cc(0,"updated_at",!1),$async$kK)
case 15:r=b6
x=13
break
case 14:x=16
return A.b(b1.a0("artigos_visualizacoes").aD(0,"tabela_codigo, numero_artigo, visualizado_em").a9("user_id",b2).Vp("tabela_codigo","noticia").cc(0,"visualizado_em",!1).bB(150),$async$kK)
case 16:r=b6
case 13:case 9:q=A.a([],y.A)
for(h=J.aj(r),g=b4.a,f=y.f,e=y.N,d=y.z;h.t();){p=h.gC(h)
o=null
switch(g){case 0:a0=A.bQ(f.a(p),e,d)
a1=a0.h(0,"id")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"tabela_codigo")
a2=A.n(a2==null?"":a2)
a3=a0.h(0,"numero_artigo")
a3=A.n(a3==null?"":a3)
a4=a0.h(0,"conteudo_preview")
a4=A.n(a4==null?"":a4)
a0=a0.h(0,"created_at")
a0=A.en(A.n(a0==null?"":a0))
o=new B.iv(C.o1,a1,a2,a3,a4,"",C.da,a0==null?new A.aL(Date.now(),0,!1):a0)
break
case 1:o=B.eqv(A.bQ(f.a(p),e,d))
break
case 2:a0=A.bQ(f.a(p),e,d)
a1=a0.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a0=a0.h(0,"visualizado_em")
a0=A.en(A.n(a0==null?"":a0))
o=new B.iv(C.mP,"",a1,a2,"","",C.da,a0==null?new A.aL(Date.now(),0,!1):a0)
break}J.bf(q,o)}q=q
o=A.a0(q).i("R<1>")
a5=A.G(new A.R(q,new B.bfn(b4),o),o.i("J.E"))
n=a5
q=n
m=new A.aa(q,new B.bfo(),A.a0(q).i("aa<1,c>")).dc(0)
q=J.bO(b0,new B.bfp(m))
a6=A.G(q,q.$ti.i("J.E"))
l=a6
q=b4===C.mP
x=!q?17:18
break
case 17:o=l,h=o.length,a7=0
case 19:if(!(a7<o.length)){x=21
break}k=o[a7]
x=22
return A.b(b1.a0(B.bfm(b4)).Fm(k.aps(b2),!0,"user_id,tabela_codigo,numero_artigo"),$async$kK)
case 22:case 20:o.length===h||(0,A.I)(o),++a7
x=19
break
case 21:case 18:o=A.G(n,y.F)
j=o
J.e9(j,l)
a8=j
J.tJ(a8,new B.bfq())
i=a8
q=q?B.ebD(i):i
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
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$kK,w)},
oW(d,e){return this.boi(d,e)},
boi(d,e){var x=0,w=A.l(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$oW=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bm(),$async$oW)
case 3:o=g
n=d.c
m=B.zs(n)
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
return A.b(D.mQ("favoritos",o,null),$async$oW)
case 9:t=l.tK(g)
if(e)t.E(0,u)
else t.H(0,u)
n=A.G(t,A.N(t).c)
x=10
return A.b(F.zr("favoritos",n,o,null),$async$oW)
case 10:x=11
return A.b(H.MA("favoritos_excluidos_v1",u,!e),$async$oW)
case 11:x=5
break
case 7:s="grifo_"+n+"_Art. "+d.d
x=e?12:14
break
case 12:x=15
return A.b(o.aQ("Bool",s,!0),$async$oW)
case 15:x=13
break
case 14:x=16
return A.b(o.H(0,s),$async$oW)
case 16:case 13:x=5
break
case 8:if(m!=null){n=d.d
n=n.length===0||n.toUpperCase()==="CAPA"}else n=!0
if(n){x=1
break}s="recentes_"+m.d
x=17
return A.b(D.mQ(s,o,null),$async$oW)
case 17:t=g
r="Art. "+d.d
n=J.cV(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.ed(t,new B.bfj(r)))
p=A.c3(q,0,A.cx(10,"count",y.S),y.N).bo(0)}else{n=n.ed(t,new B.bfk(r))
p=A.G(n,n.$ti.i("J.E"))}x=18
return A.b(F.zr(s,p,o,null),$async$oW)
case 18:x=5
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$oW,w)},
qU(d){return this.c0e(d)},
c0e(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$qU=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.oW(d,!1),$async$qU)
case 3:t=u.ga1W()
s=u.gal6()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.mP
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a0(B.bfm(p)).hj(0).a9("user_id",s).a9("id",r),$async$qU)
case 7:x=5
break
case 6:r=t.a0(B.bfm(p)).hj(0).a9("user_id",s).a9("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.a9("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$qU)
case 8:case 5:case 1:return A.j(v,w)}})
return A.k($async$qU,w)},
LI(d){return this.cae(d)},
cae(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$LI=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.oW(d,!0),$async$LI)
case 3:t=u.ga1W()
s=u.gal6()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.mP?4:6
break
case 4:x=7
return A.b(t.a0("artigos_visualizacoes").eu(0,d.aps(s)),$async$LI)
case 7:x=5
break
case 6:x=8
return A.b(t.a0(B.bfm(r)).hc(d.aps(s),"user_id,tabela_codigo,numero_artigo"),$async$LI)
case 8:case 5:case 1:return A.j(v,w)}})
return A.k($async$LI,w)}}
var z=a.updateTypes(["o(iv,iv)","C(iv)","c(iv)"])
B.bkb.prototype={
$1(d){return"#"+A.n(d)},
$S:24}
B.dGT.prototype={
$2(d,e){return e.w.ab(0,d.w)},
$S:z+0}
B.bfl.prototype={
$1(d){return"#"+A.n(d)},
$S:24}
B.bfn.prototype={
$1(d){return this.a!==C.o2||d.r.length!==0},
$S:z+1}
B.bfo.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bfp.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.bfq.prototype={
$2(d,e){return e.w.ab(0,d.w)},
$S:z+0}
B.bfj.prototype={
$1(d){return d!==this.a},
$S:1}
B.bfk.prototype={
$1(d){return d!==this.a},
$S:1}
B.dD5.prototype={
$1(d){return new A.pQ(this.a,null,null)},
$S:111}
B.dD7.prototype={
$1(d){var x=A.f1(A.a6(d,"Art.",""))
x=A.a6(x,"\xba","")
return C.b.q(A.a6(x,".",""))},
$S:7}
B.dD6.prototype={
$1(d){return new A.pQ(this.a,null,null)},
$S:111};(function inheritance(){var x=a.inheritMany
x(A.Q,[B.iv,B.Oh])
x(A.c0,[B.bkb,B.bfl,B.bfn,B.bfo,B.bfp,B.bfj,B.bfk,B.dD5,B.dD7,B.dD6])
x(A.cK,[B.dGT,B.bfq])})()
var y=(function rtii(){var x=A.K
return{F:x("iv"),A:x("q<iv>"),s:x("q<c>"),G:x("L<iv>"),j:x("L<@>"),f:x("V<@,@>"),K:x("Q"),N:x("c"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.ZS=new A.hV(1,null,null,null,null,null)
E.FF=x([],y.A)})()};
(a=>{a["AQs7Ks4uXmPi7/vkXK1uCXX6UYM="]=a.current})($__dart_deferred_initializers__);