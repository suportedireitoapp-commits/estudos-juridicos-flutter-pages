((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,E,B={
epi(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.iO(o.a(d.h(0,q)),!0,y.z):C.d6,m=n.length,l=y.f,k=0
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
r=o.b(m.h(v,"tags"))?J.bC(o.a(m.h(v,"tags")),new B.bk4(),y.N).a3(0," "):""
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
u=A.ey(A.n(u==null?"":u))
return new B.iw(C.nV,o,m,l,x,w,n,u==null?new A.aL(Date.now(),0,!1):u)},
zt(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.lX(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
eao(d){var x,w,v,u,t=A.au(y.N),s=A.a([],y.A),r=y.F,q=A.G(d,r)
C.c.b9(q,new B.dFH())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.I)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.c3(s,0,A.cw(60,"count",y.S),r).bm(0)},
bfe(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a3b(d,e){var x=0,w=A.l(y.H),v,u,t,s,r,q,p
var $async$a3b=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:p=B.zt(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bk(new B.dBW(p),null,y.z)
A.ad(d,!1).ai(u)
x=1
break}x=3
return A.b(E.bkQ(p),$async$a3b)
case 3:t=g
if(d.e==null){x=1
break}s=new B.dBY()
r=s.$1(u)
u=J.aj(t)
for(;;){if(!u.t()){q=null
break}q=u.gC(u)
if(J.A(s.$1(q.a),r))break}if(q==null){u=A.bk(new B.dBX(p),null,y.z)
A.ad(d,!1).ai(u)
x=1
break}H.aqR(p,q)
E.a39(d,p,q,t)
case 1:return A.j(v,w)}})
return A.k($async$a3b,w)},
iw:function iw(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bk4:function bk4(){},
dFH:function dFH(){},
Oe:function Oe(){},
bfd:function bfd(){},
bff:function bff(d){this.a=d},
bfg:function bfg(){},
bfh:function bfh(d){this.a=d},
bfi:function bfi(){},
bfb:function bfb(d){this.a=d},
bfc:function bfc(d){this.a=d},
dBW:function dBW(d){this.a=d},
dBY:function dBY(){},
dBX:function dBX(d){this.a=d}},F,D,G,I
J=c[1]
A=c[0]
C=c[2]
H=c[155]
E=c[192]
B=a.updateHolder(c[105],B)
F=c[843]
D=c[232]
G=c[225]
I=c[224]
B.iw.prototype={
apt(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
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
x.m(0,"updated_at",t.w.cU().c4())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a5(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.cU().c4()],y.N,y.z)
break
default:x=null}return x}}
B.Oe.prototype={
ga1Q(){var x,w
try{x=$.b1().b
x===$&&A.f()
return x}catch(w){return null}},
gal5(){var x=this.ga1Q()
if(x==null)x=null
else{x=x.gaN().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
Ie(d){return this.bAF(d)},
bAF(b5){var x=0,w=A.l(y.G),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$Ie=A.h(function(b7,b8){if(b7===1)return A.i(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bl(),$async$Ie)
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
return A.b(D.mP("favoritos",b2,null),$async$Ie)
case 9:n=b4.aj(b8)
case 10:if(!n.t()){x=11
break}j=n.gC(n)
for(i=$.lX(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.O(j,e)){i=C.b.aC(j,e.length)
k.push(new B.iw(b5,"",f.r,C.b.q(A.a7(i,"Art.","")),"","",C.d6,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.d6(j),h=y.N,d=A.h_(i.gbW(j),h),d=A.dd(d,d.r,A.N(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.f,a4=y.z,a5=y.s;d.t();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.O(a6,"grifo_")||A.iZ(i.h(j,a6))!==!0)continue
a7=C.b.aC(a6,6)
a8=C.b.nC(a7,"_Art.")
if(a8<=0)continue
u=[A.a5(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bg(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.U.bA(0,s,null)
if(a2.b(r)&&J.ch(r)){u=A.iO(r,!0,a4)
q=J.eK(u)
if(a3.b(q)){a6=J.w(q,"anotacao")
if(a6==null)a6=J.w(q,"annotation")
p=C.b.q(A.n(a6==null?"":a6))
o=a2.b(J.w(q,"tags"))?J.bC(a2.a(J.w(q,"tags")),new B.bfd(),h).a3(0," "):""
a6=J.w(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.aq(p)!==0)J.bi(n,p)
if(J.aq(o)!==0)J.bi(n,o)
t=J.MB(n," \xb7 ")}}}catch(b6){m=A.a2(b6)
l=A.am(b6)}k.push(new B.iw(b5,"",C.b.Z(a7,0,a8),C.b.q(C.b.aC(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.lX(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.mP("recentes_"+f.d,b2,null),$async$Ie)
case 15:b0=b8
for(i=J.P(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.iw(b5,"",h,C.b.q(A.a7(d,"Art.","")),"","",C.d6,b3.eJ(0-6e7*b1)))}case 13:n.length===j||(0,A.I)(n),++g
x=12
break
case 14:v=B.eao(k)
x=1
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$Ie,w)},
kM(d){return this.c3X(d)},
c3X(b4){var x=0,w=A.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$kM=A.h(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.Ie(b4),$async$kM)
case 3:b0=b6
b1=s.ga1Q()
b2=s.gal5()
if(b1==null||b2==null){v=b0
x=1
break}u=5
r=null
x=b4===C.nU?8:10
break
case 8:x=11
return A.b(b1.a0("artigos_favoritos").aD(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").aa("user_id",b2).cb(0,"created_at",!1),$async$kM)
case 11:r=b6
x=9
break
case 10:x=b4===C.nV?12:14
break
case 12:x=15
return A.b(b1.a0("artigos_grifos").aD(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").aa("user_id",b2).cb(0,"updated_at",!1),$async$kM)
case 15:r=b6
x=13
break
case 14:x=16
return A.b(b1.a0("artigos_visualizacoes").aD(0,"tabela_codigo, numero_artigo, visualizado_em").aa("user_id",b2).Vq("tabela_codigo","noticia").cb(0,"visualizado_em",!1).bD(150),$async$kM)
case 16:r=b6
case 13:case 9:q=A.a([],y.A)
for(h=J.aj(r),g=b4.a,f=y.f,e=y.N,d=y.z;h.t();){p=h.gC(h)
o=null
switch(g){case 0:a0=A.bT(f.a(p),e,d)
a1=a0.h(0,"id")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"tabela_codigo")
a2=A.n(a2==null?"":a2)
a3=a0.h(0,"numero_artigo")
a3=A.n(a3==null?"":a3)
a4=a0.h(0,"conteudo_preview")
a4=A.n(a4==null?"":a4)
a0=a0.h(0,"created_at")
a0=A.ey(A.n(a0==null?"":a0))
o=new B.iw(C.nU,a1,a2,a3,a4,"",C.d6,a0==null?new A.aL(Date.now(),0,!1):a0)
break
case 1:o=B.epi(A.bT(f.a(p),e,d))
break
case 2:a0=A.bT(f.a(p),e,d)
a1=a0.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a0=a0.h(0,"visualizado_em")
a0=A.ey(A.n(a0==null?"":a0))
o=new B.iw(C.mJ,"",a1,a2,"","",C.d6,a0==null?new A.aL(Date.now(),0,!1):a0)
break}J.bi(q,o)}q=q
o=A.a_(q).i("R<1>")
a5=A.G(new A.R(q,new B.bff(b4),o),o.i("K.E"))
n=a5
q=n
m=new A.aa(q,new B.bfg(),A.a_(q).i("aa<1,c>")).dd(0)
q=J.bO(b0,new B.bfh(m))
a6=A.G(q,q.$ti.i("K.E"))
l=a6
q=b4===C.mJ
x=!q?17:18
break
case 17:o=l,h=o.length,a7=0
case 19:if(!(a7<o.length)){x=21
break}k=o[a7]
x=22
return A.b(b1.a0(B.bfe(b4)).Fs(k.apt(b2),!0,"user_id,tabela_codigo,numero_artigo"),$async$kM)
case 22:case 20:o.length===h||(0,A.I)(o),++a7
x=19
break
case 21:case 18:o=A.G(n,y.F)
j=o
J.e4(j,l)
a8=j
J.tL(a8,new B.bfi())
i=a8
q=q?B.eao(i):i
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
return A.k($async$kM,w)},
p0(d,e){return this.bo6(d,e)},
bo6(d,e){var x=0,w=A.l(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$p0=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bl(),$async$p0)
case 3:o=g
n=d.c
m=B.zt(n)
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
return A.b(D.mP("favoritos",o,null),$async$p0)
case 9:t=l.tM(g)
if(e)t.E(0,u)
else t.H(0,u)
n=A.G(t,A.N(t).c)
x=10
return A.b(G.zs("favoritos",n,o,null),$async$p0)
case 10:x=11
return A.b(I.Mt("favoritos_excluidos_v1",u,!e),$async$p0)
case 11:x=5
break
case 7:s="grifo_"+n+"_Art. "+d.d
x=e?12:14
break
case 12:x=15
return A.b(o.aQ("Bool",s,!0),$async$p0)
case 15:x=13
break
case 14:x=16
return A.b(o.H(0,s),$async$p0)
case 16:case 13:x=5
break
case 8:if(m!=null){n=d.d
n=n.length===0||n.toUpperCase()==="CAPA"}else n=!0
if(n){x=1
break}s="recentes_"+m.d
x=17
return A.b(D.mP(s,o,null),$async$p0)
case 17:t=g
r="Art. "+d.d
n=J.cX(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.ee(t,new B.bfb(r)))
p=A.c3(q,0,A.cw(10,"count",y.S),y.N).bm(0)}else{n=n.ee(t,new B.bfc(r))
p=A.G(n,n.$ti.i("K.E"))}x=18
return A.b(G.zs(s,p,o,null),$async$p0)
case 18:x=5
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$p0,w)},
r_(d){return this.c0_(d)},
c0_(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$r_=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.p0(d,!1),$async$r_)
case 3:t=u.ga1Q()
s=u.gal5()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.mJ
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a0(B.bfe(p)).hm(0).aa("user_id",s).aa("id",r),$async$r_)
case 7:x=5
break
case 6:r=t.a0(B.bfe(p)).hm(0).aa("user_id",s).aa("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.aa("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$r_)
case 8:case 5:case 1:return A.j(v,w)}})
return A.k($async$r_,w)},
LS(d){return this.ca1(d)},
ca1(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$LS=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.p0(d,!0),$async$LS)
case 3:t=u.ga1Q()
s=u.gal5()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.mJ?4:6
break
case 4:x=7
return A.b(t.a0("artigos_visualizacoes").eC(0,d.apt(s)),$async$LS)
case 7:x=5
break
case 6:x=8
return A.b(t.a0(B.bfe(r)).hf(d.apt(s),"user_id,tabela_codigo,numero_artigo"),$async$LS)
case 8:case 5:case 1:return A.j(v,w)}})
return A.k($async$LS,w)}}
var z=a.updateTypes(["p(iw,iw)","C(iw)","c(iw)"])
B.bk4.prototype={
$1(d){return"#"+A.n(d)},
$S:24}
B.dFH.prototype={
$2(d,e){return e.w.ab(0,d.w)},
$S:z+0}
B.bfd.prototype={
$1(d){return"#"+A.n(d)},
$S:24}
B.bff.prototype={
$1(d){return this.a!==C.nV||d.r.length!==0},
$S:z+1}
B.bfg.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bfh.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.bfi.prototype={
$2(d,e){return e.w.ab(0,d.w)},
$S:z+0}
B.bfb.prototype={
$1(d){return d!==this.a},
$S:1}
B.bfc.prototype={
$1(d){return d!==this.a},
$S:1}
B.dBW.prototype={
$1(d){return A.F0(null,this.a)},
$S:117}
B.dBY.prototype={
$1(d){var x=A.eX(A.a7(d,"Art.",""))
x=A.a7(x,"\xba","")
return C.b.q(A.a7(x,".",""))},
$S:7}
B.dBX.prototype={
$1(d){return A.F0(null,this.a)},
$S:117};(function inheritance(){var x=a.inheritMany
x(A.Q,[B.iw,B.Oe])
x(A.bV,[B.bk4,B.bfd,B.bff,B.bfg,B.bfh,B.bfb,B.bfc,B.dBW,B.dBY,B.dBX])
x(A.cI,[B.dFH,B.bfi])})()
var y=(function rtii(){var x=A.J
return{F:x("iw"),A:x("q<iw>"),s:x("q<c>"),G:x("L<iw>"),j:x("L<@>"),f:x("U<@,@>"),K:x("Q"),N:x("c"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
F.a_7=new A.hL(1,null,null,null,null,null)
F.Fm=x([],y.A)})()};
(a=>{a["YDmWvmmTTEh8Vv7n0giY/O4GyhQ="]=a.current})($__dart_deferred_initializers__);