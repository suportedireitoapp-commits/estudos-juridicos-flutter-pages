((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,H,B={
eai(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.is(o.a(d.h(0,q)),!0,y.z):C.dy,m=n.length,l=y.f,k=0
for(;;){if(!(k<n.length)){x=""
w=""
break}v=n[k]
if(l.b(v)){u=J.R(v)
t=u.h(v,"text")
if(A.n(t==null?"":t).length===0){u=u.h(v,p)
u=A.n(u==null?"":u).length!==0}else u=!0}else u=!1
if(u){m=J.R(v)
l=m.h(v,"anotacao")
if(l==null)l=m.h(v,"annotation")
if(l==null)l=m.h(v,"note")
s=C.b.u(A.n(l==null?"":l))
r=o.b(m.h(v,"tags"))?J.bC(o.a(m.h(v,"tags")),new B.bgg(),y.N).a3(0," "):""
o=m.h(v,"text")
o=A.a([A.n(o==null?m.h(v,p):o)],y.s)
if(s.length!==0)o.push(s)
if(r.length!==0)o.push(r)
x=C.c.a3(o," \xb7 ")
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
u=A.eX(A.n(u==null?"":u))
return new B.id(C.nO,o,m,l,x,w,n,u==null?new A.aQ(Date.now(),0,!1):u)},
yF(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.l7(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
dWN(d){var x,w,v,u,t=A.ay(y.N),s=A.a([],y.A),r=y.F,q=A.G(d,r)
C.c.by(q,new B.dsm())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.J)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.ce(s,0,A.cS(60,"count",y.S),r).bu(0)},
bbE(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a1J(d,e){var x=0,w=A.l(y.H),v,u,t,s,r,q,p
var $async$a1J=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:p=B.yF(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bs(new B.doW(p),null,y.z)
A.ai(d,!1).aq(u)
x=1
break}x=3
return A.b(E.bh0(p),$async$a1J)
case 3:t=g
if(d.e==null){x=1
break}s=new B.doY()
r=s.$1(u)
u=J.aj(t)
for(;;){if(!u.q()){q=null
break}q=u.gC(u)
if(J.z(s.$1(q.a),r))break}if(q==null){u=A.bs(new B.doX(p),null,y.z)
A.ai(d,!1).aq(u)
x=1
break}H.aoO(p,q)
E.Sl(d,p,q,t)
case 1:return A.j(v,w)}})
return A.k($async$a1J,w)},
id:function id(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bgg:function bgg(){},
dsm:function dsm(){},
MT:function MT(){},
bbD:function bbD(){},
bbF:function bbF(d){this.a=d},
bbG:function bbG(){},
bbH:function bbH(d){this.a=d},
bbI:function bbI(){},
bbB:function bbB(d){this.a=d},
bbC:function bbC(d){this.a=d},
doW:function doW(d){this.a=d},
doY:function doY(){},
doX:function doX(d){this.a=d}},F,D,I,G
J=c[1]
A=c[0]
C=c[2]
E=c[184]
H=c[154]
B=a.updateHolder(c[101],B)
F=c[811]
D=c[221]
I=c[210]
G=c[215]
B.id.prototype={
ant(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
switch(t.a.a){case 0:x=A.I(y.N,y.z)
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
case 1:x=A.I(y.N,y.z)
w=t.b
if(w.length!==0)x.m(0,"id",w)
x.m(0,"user_id",d)
w=t.c
x.m(0,s,w)
v=t.d
x.m(0,r,v)
x.m(0,q,w+"::"+v)
x.m(0,"highlights",t.r)
x.m(0,"updated_at",t.w.dA().cc())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a4(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.dA().cc()],y.N,y.z)
break
default:x=null}return x}}
B.MT.prototype={
ga0l(){var x,w
try{x=$.bb().b
x===$&&A.f()
return x}catch(w){return null}},
gaj6(){var x=this.ga0l()
if(x==null)x=null
else{x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
Hb(d){return this.bwH(d)},
bwH(b5){var x=0,w=A.l(y.G),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$Hb=A.h(function(b7,b8){if(b7===1)return A.i(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bk(),$async$Hb)
case 3:b2=b8
b3=new A.aQ(Date.now(),0,!1)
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
return A.b(D.my("favoritos",b2,null),$async$Hb)
case 9:n=b4.aj(b8)
case 10:if(!n.q()){x=11
break}j=n.gC(n)
for(i=$.l7(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.S(j,e)){i=C.b.aK(j,e.length)
k.push(new B.id(b5,"",f.r,C.b.u(A.aa(i,"Art.","")),"","",C.dy,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.d0(j),h=y.N,d=A.fU(i.gbT(j),h),d=A.dc(d,d.r,A.N(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.f,a4=y.z,a5=y.s;d.q();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.S(a6,"grifo_")||A.jp(i.h(j,a6))!==!0)continue
a7=C.b.aK(a6,6)
a8=C.b.nw(a7,"_Art.")
if(a8<=0)continue
u=[A.a4(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bm(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.X.bz(0,s,null)
if(a2.b(r)&&J.ct(r)){u=A.is(r,!0,a4)
q=J.f6(u)
if(a3.b(q)){a6=J.x(q,"anotacao")
if(a6==null)a6=J.x(q,"annotation")
p=C.b.u(A.n(a6==null?"":a6))
o=a2.b(J.x(q,"tags"))?J.bC(a2.a(J.x(q,"tags")),new B.bbD(),h).a3(0," "):""
a6=J.x(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.at(p)!==0)J.bc(n,p)
if(J.at(o)!==0)J.bc(n,o)
t=J.BB(n," \xb7 ")}}}catch(b6){m=A.a1(b6)
l=A.an(b6)}k.push(new B.id(b5,"",C.b.Y(a7,0,a8),C.b.u(C.b.aK(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.l7(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.my("recentes_"+f.d,b2,null),$async$Hb)
case 15:b0=b8
for(i=J.R(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.id(b5,"",h,C.b.u(A.aa(d,"Art.","")),"","",C.dy,b3.ha(0-6e7*b1)))}case 13:n.length===j||(0,A.J)(n),++g
x=12
break
case 14:v=B.dWN(k)
x=1
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$Hb,w)},
kI(d){return this.c_9(d)},
c_9(b4){var x=0,w=A.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$kI=A.h(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.Hb(b4),$async$kI)
case 3:b0=b6
b1=s.ga0l()
b2=s.gaj6()
if(b1==null||b2==null){v=b0
x=1
break}u=5
r=null
x=b4===C.nN?8:10
break
case 8:x=11
return A.b(b1.a1("artigos_favoritos").aI(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").ac("user_id",b2).cf(0,"created_at",!1),$async$kI)
case 11:r=b6
x=9
break
case 10:x=b4===C.nO?12:14
break
case 12:x=15
return A.b(b1.a1("artigos_grifos").aI(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").ac("user_id",b2).cf(0,"updated_at",!1),$async$kI)
case 15:r=b6
x=13
break
case 14:x=16
return A.b(b1.a1("artigos_visualizacoes").aI(0,"tabela_codigo, numero_artigo, visualizado_em").ac("user_id",b2).Uc("tabela_codigo","noticia").cf(0,"visualizado_em",!1).bR(150),$async$kI)
case 16:r=b6
case 13:case 9:q=A.a([],y.A)
for(h=J.aj(r),g=b4.a,f=y.f,e=y.N,d=y.z;h.q();){p=h.gC(h)
o=null
switch(g){case 0:a0=A.c5(f.a(p),e,d)
a1=a0.h(0,"id")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"tabela_codigo")
a2=A.n(a2==null?"":a2)
a3=a0.h(0,"numero_artigo")
a3=A.n(a3==null?"":a3)
a4=a0.h(0,"conteudo_preview")
a4=A.n(a4==null?"":a4)
a0=a0.h(0,"created_at")
a0=A.eX(A.n(a0==null?"":a0))
o=new B.id(C.nN,a1,a2,a3,a4,"",C.dy,a0==null?new A.aQ(Date.now(),0,!1):a0)
break
case 1:o=B.eai(A.c5(f.a(p),e,d))
break
case 2:a0=A.c5(f.a(p),e,d)
a1=a0.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a0=a0.h(0,"visualizado_em")
a0=A.eX(A.n(a0==null?"":a0))
o=new B.id(C.mH,"",a1,a2,"","",C.dy,a0==null?new A.aQ(Date.now(),0,!1):a0)
break}J.bc(q,o)}q=q
o=A.a0(q).i("Y<1>")
a5=A.G(new A.Y(q,new B.bbF(b4),o),o.i("M.E"))
n=a5
q=n
m=new A.a8(q,new B.bbG(),A.a0(q).i("a8<1,c>")).dc(0)
q=J.cm(b0,new B.bbH(m))
a6=A.G(q,q.$ti.i("M.E"))
l=a6
q=b4===C.mH
x=!q?17:18
break
case 17:o=l,h=o.length,a7=0
case 19:if(!(a7<o.length)){x=21
break}k=o[a7]
x=22
return A.b(b1.a1(B.bbE(b4)).EG(k.ant(b2),!0,"user_id,tabela_codigo,numero_artigo"),$async$kI)
case 22:case 20:o.length===h||(0,A.J)(o),++a7
x=19
break
case 21:case 18:o=A.G(n,y.F)
j=o
J.ev(j,l)
a8=j
J.th(a8,new B.bbI())
i=a8
q=q?B.dWN(i):i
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
return A.k($async$kI,w)},
oW(d,e){return this.bkv(d,e)},
bkv(d,e){var x=0,w=A.l(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$oW=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bk(),$async$oW)
case 3:o=g
n=d.c
m=B.yF(n)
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
return A.b(D.my("favoritos",o,null),$async$oW)
case 9:t=l.qT(g)
if(e)t.E(0,u)
else t.H(0,u)
n=A.G(t,A.N(t).c)
x=10
return A.b(G.yE("favoritos",n,o,null),$async$oW)
case 10:x=11
return A.b(I.L7("favoritos_excluidos_v1",u,!e),$async$oW)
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
return A.b(D.my(s,o,null),$async$oW)
case 17:t=g
r="Art. "+d.d
n=J.cT(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.er(t,new B.bbB(r)))
p=A.ce(q,0,A.cS(10,"count",y.S),y.N).bu(0)}else{n=n.er(t,new B.bbC(r))
p=A.G(n,n.$ti.i("M.E"))}x=18
return A.b(G.yE(s,p,o,null),$async$oW)
case 18:x=5
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$oW,w)},
qV(d){return this.bWd(d)},
bWd(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$qV=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.oW(d,!1),$async$qV)
case 3:t=u.ga0l()
s=u.gaj6()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.mH
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a1(B.bbE(p)).he(0).ac("user_id",s).ac("id",r),$async$qV)
case 7:x=5
break
case 6:r=t.a1(B.bbE(p)).he(0).ac("user_id",s).ac("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.ac("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$qV)
case 8:case 5:case 1:return A.j(v,w)}})
return A.k($async$qV,w)},
KR(d){return this.c57(d)},
c57(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$KR=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.oW(d,!0),$async$KR)
case 3:t=u.ga0l()
s=u.gaj6()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.mH?4:6
break
case 4:x=7
return A.b(t.a1("artigos_visualizacoes").ez(0,d.ant(s)),$async$KR)
case 7:x=5
break
case 6:x=8
return A.b(t.a1(B.bbE(r)).hw(d.ant(s),"user_id,tabela_codigo,numero_artigo"),$async$KR)
case 8:case 5:case 1:return A.j(v,w)}})
return A.k($async$KR,w)}}
var z=a.updateTypes(["t(id,id)","A(id)","c(id)"])
B.bgg.prototype={
$1(d){return"#"+A.n(d)},
$S:23}
B.dsm.prototype={
$2(d,e){return e.w.ag(0,d.w)},
$S:z+0}
B.bbD.prototype={
$1(d){return"#"+A.n(d)},
$S:23}
B.bbF.prototype={
$1(d){return this.a!==C.nO||d.r.length!==0},
$S:z+1}
B.bbG.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bbH.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.bbI.prototype={
$2(d,e){return e.w.ag(0,d.w)},
$S:z+0}
B.bbB.prototype={
$1(d){return d!==this.a},
$S:1}
B.bbC.prototype={
$1(d){return d!==this.a},
$S:1}
B.doW.prototype={
$1(d){return A.J_(null,this.a)},
$S:111}
B.doY.prototype={
$1(d){var x=A.eT(A.aa(d,"Art.",""))
x=A.aa(x,"\xba","")
return C.b.u(A.aa(x,".",""))},
$S:7}
B.doX.prototype={
$1(d){return A.J_(null,this.a)},
$S:111};(function inheritance(){var x=a.inheritMany
x(A.P,[B.id,B.MT])
x(A.bV,[B.bgg,B.bbD,B.bbF,B.bbG,B.bbH,B.bbB,B.bbC,B.doW,B.doY,B.doX])
x(A.cG,[B.dsm,B.bbI])})()
var y=(function rtii(){var x=A.H
return{F:x("id"),A:x("r<id>"),s:x("r<c>"),G:x("L<id>"),j:x("L<@>"),f:x("U<@,@>"),K:x("P"),N:x("c"),z:x("@"),S:x("t"),H:x("~")}})();(function constants(){var x=a.makeConstList
F.YE=new A.hu(1,null,null,null,null,null)
F.EB=x([],y.A)})()};
(a=>{a["NJ0hCGlJMVW+8ZLYw9Qq+wROx9Q="]=a.current})($__dart_deferred_initializers__);