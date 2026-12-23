((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,E,C={
jc(d){var x=d==null?null:B.b.u(J.a1(d))
return x==null?"":x},
dp5(d){var x
switch(d){case"vigente":x="Vigente"
break
case"cancelada":x="Cancelada"
break
case"alterada":x="Alterada e vigente"
break
case"superada":x="Superada"
break
case"parcialmente_cancelada":x="Parte cancelada"
break
case"pendente_publicacao":x="Pendente de publica\xe7\xe3o"
break
default:x=d.length===0?"Sem situa\xe7\xe3o":d
break}return x},
dL4(d){var x
switch(d){case"vigente":x=B.bA
break
case"cancelada":x=B.eJ
break
case"alterada":x=B.bo
break
case"superada":x=B.hy
break
case"parcialmente_cancelada":x=B.bQ
break
case"pendente_publicacao":x=B.de
break
default:x=B.a_
break}return x},
e63(d){return C.e62(d)},
e62(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.O(d),l=m.h(d,"artigos_relacionados"),k=C.jc(m.h(d,"tribunal")),j=C.jc(m.h(d,"tipo")).length===0?"sumula":C.jc(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.ab(i):A.bn(C.jc(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.ab(x):A.bn(C.jc(x),null)
w=C.jc(m.h(d,"titulo"))
v=C.jc(m.h(d,"enunciado"))
u=C.jc(m.h(d,n)).length===0?"vigente":C.jc(m.h(d,n))
t=C.jc(m.h(d,"observacao"))
s=C.jc(m.h(d,"data_publicacao"))
r=C.jc(m.h(d,"referencia"))
q=C.jc(m.h(d,"fonte_url"))
p=C.jc(m.h(d,"orgao"))
m=C.jc(m.h(d,"ramo"))
if(y.j.b(l)){o=J.by(l,C.elM(),y.N).bH(0,new C.bAG())
o=A.B(o,o.$ti.i("G.E"))}else o=B.t
return new C.CX(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dwq(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.ah("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.ah("tipo",B.c.gP(w))
else if(v>1)x=x.jW("tipo",w)
if(h.length!==0)x=x.ah("situacao",h)
if(g.length!==0)x=x.ah("ramo",g)
u=B.b.u(e)
if(u.length!==0){t=A.bn(u,null)
if(t!=null){v=A.m(t)
x=x.nn("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a4(u,"%"," ")
v=A.a4(v,","," ")
v=A.a4(v,"("," ")
v=A.a4(v,")"," ")
s=B.b.u(A.a4(v,"*"," "))
if(s.length!==0)x=x.nn("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
alq(d,e,f,g,h,i,j){var x=0,w=A.k(y.h),v,u,t,s,r,q,p
var $async$alq=A.f(function(k,l){if(k===1)return A.h(l,w)
for(;;)switch(x){case 0:r=$.be().b
r===$&&A.d()
u=C.dwq(r.a7("sumulas").aQ(0,"id"),d,e,g,h,i,j).lD(0,B.mU).aT(0,B.eY)
x=3
return A.b(u,$async$alq)
case 3:t=l
r=C.dwq(r.a7("sumulas").aQ(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cr(0,"tribunal",!0).cr(0,"tipo",!0).zb(0,"numero",!0,!1).zb(0,"numero_proposta",!0,!1).np(f,f+50-1).aT(0,B.eY)
q=J
p=y.j
x=4
return A.b(r,$async$alq)
case 4:r=q.dh(p.a(l),y.P)
u=A.I(r).i("a2<aP.E,CX>")
s=A.B(new A.a2(r,C.elL(),u),u.i("aq.E"))
v=new A.aL8(s,A.dS(J.dW8(t)))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$alq,w)},
dfM(d){var x=0,w=A.k(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dfM=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:k=$.be().b
k===$&&A.d()
u=A.aw(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dwq(k.a7("sumulas").aQ(0,"ramo"),"",d,"","","","").np(r,q-1).aT(0,B.eY)
j=J
i=t
x=6
return A.b(p,$async$dfM)
case 6:o=j.dh(i.a(f),s)
for(p=A.I(o),n=new A.b_(o,o.gD(o),p.i("b_<aP.E>")),p=p.i("aP.E");n.t();){m=n.d
m=J.w(m==null?p.a(m):m,"ramo")
l=m==null?null:B.b.u(J.a1(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.B(u,u.$ti.c)
B.c.eL(k)
v=k
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$dfM,w)},
a_9(d){var x=0,w=A.k(y.l),v,u,t
var $async$a_9=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=$.be().b
u===$&&A.d()
u=new C.dc5(u)
case 3:switch(d){case"PRONTAS_STF":x=5
break
case"PRONTAS_STJ":x=6
break
case"INFORMATIVOS_STF":x=7
break
case"INFORMATIVOS_STJ":x=8
break
case"TESES_STF":x=9
break
case"TESES_STJ":x=10
break
default:x=4
break}break
case 5:case 6:t=J
x=11
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cV(d,"STF")?"STF":"STJ"),$async$a_9)
case 11:u=t.by(f,new C.dc2(),y.R)
u=A.B(u,u.$ti.i("aq.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cV(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a_9)
case 12:u=t.by(f,new C.dc3(),y.R)
u=A.B(u,u.$ti.i("aq.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cV(d,"STF")?"STF":"STJ"),$async$a_9)
case 13:u=t.by(f,new C.dc4(),y.R)
u=A.B(u,u.$ti.i("aq.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_9,w)},
dvW(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dqy
break A}if("PRONTAS_STJ"===w){x=D.dqz
break A}if("TESES_STF"===w){x=B.ary
break A}if("TESES_STJ"===w){x=B.arz
break A}x=B.b.S(w,"SUMULAS")
if(x){x=new C.aPt(e,"",null)
break A}x=new C.ahX(e,"",null)
break A}x=A.bx(new C.dbo(x),null,y.z)
A.ag(d,!1).aB(x)},
dKy(d){var x=y.d,w=A.B(new A.S(D.a4E,new C.dbs(),x),x.i("G.E"))
A.d1(B.v,null,new C.dbt(w,d),null,d,!0,!0,!0,B.z_,null,!1,!1,y.H)},
dM_(d,e){var x=null,w=B.v.j(0.7),v=A.o(16),u=A.a3(B.f.j(0.12),1),t=A.o(16),s=A.ae(d.e,d.Q,x,x,x,26),r=A.c(d.b,x,1,B.u,x,x,B.mu,x,x,x),q=d.z,p=d.c,o=y.p
return A.p(x,A.ar(!1,t,!0,new A.y(B.hD,A.F(A.a([new A.a0(48,48,s,x),B.T,A.R(A.u(A.a([r,B.cm,A.c(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.u,x,x,B.hm,x,x,x)],o),B.n,x,B.aj,B.e,0,B.i),1),B.O,B.kO],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,B.wq,new A.q(w,x,u,v,x,x,B.k),x,x,x,B.bW,x,x,x,x)},
egM(d){return A.d1(B.v,null,new C.dhi(d),null,d,!0,!0,!0,B.z_,null,!1,!1,y.H)},
e6w(){return new C.NG(null)},
CX:function CX(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q},
bAG:function bAG(){},
re:function re(d,e,f){this.a=d
this.b=e
this.c=f},
lW:function lW(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n},
dc5:function dc5(d){this.a=d},
dc2:function dc2(){},
dc3:function dc3(){},
dc4:function dc4(){},
dbo:function dbo(d){this.a=d},
dbs:function dbs(){},
dbt:function dbt(d,e){this.a=d
this.b=e},
dbr:function dbr(d,e){this.a=d
this.b=e},
dbp:function dbp(d){this.a=d},
dbq:function dbq(d,e,f){this.a=d
this.b=e
this.c=f},
abr:function abr(d,e,f){this.c=d
this.d=e
this.a=f},
bPq:function bPq(){},
bPr:function bPr(d,e,f){this.a=d
this.b=e
this.c=f},
dhi:function dhi(d){this.a=d},
dhh:function dhh(d){this.a=d},
dhe:function dhe(d){this.a=d},
dhf:function dhf(d){this.a=d},
dhg:function dhg(d,e){this.a=d
this.b=e},
NG:function NG(d){this.a=d},
bEh:function bEh(d){this.a=d},
aJ8:function aJ8(d,e){this.c=d
this.a=e},
cdc:function cdc(d){this.a=d},
aPt:function aPt(d,e,f){this.c=d
this.d=e
this.a=f},
ae7:function ae7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ae8:function ae8(d,e,f,g){var _=this
_.d=d
_.e=$
_.f=e
_.r=null
_.w=f
_.x=g
_.y=0
_.z=!0
_.Q=!1
_.as=null
_.at=0
_.ay=_.ax=""
_.c=_.a=null},
c7u:function c7u(d){this.a=d},
c7b:function c7b(d,e){this.a=d
this.b=e},
c7m:function c7m(d){this.a=d},
c7n:function c7n(d,e){this.a=d
this.b=e},
c7o:function c7o(d,e){this.a=d
this.b=e},
c7j:function c7j(d){this.a=d},
c7k:function c7k(d,e){this.a=d
this.b=e},
c7l:function c7l(d,e){this.a=d
this.b=e},
c7i:function c7i(d){this.a=d},
c7a:function c7a(d){this.a=d},
c79:function c79(d){this.a=d},
c73:function c73(d,e){this.a=d
this.b=e},
c72:function c72(){},
c74:function c74(d){this.a=d},
c75:function c75(d,e){this.a=d
this.b=e},
c70:function c70(d){this.a=d},
c71:function c71(){},
c76:function c76(d,e,f){this.a=d
this.b=e
this.c=f},
c6Z:function c6Z(d,e){this.a=d
this.b=e},
c7_:function c7_(){},
c77:function c77(d,e){this.a=d
this.b=e},
c6X:function c6X(d){this.a=d},
c6Y:function c6Y(){},
c78:function c78(d,e,f){this.a=d
this.b=e
this.c=f},
c6V:function c6V(d,e){this.a=d
this.b=e},
c6W:function c6W(){},
c7q:function c7q(d){this.a=d},
c7r:function c7r(d){this.a=d},
c7p:function c7p(){},
c7s:function c7s(d){this.a=d},
c7t:function c7t(d){this.a=d},
c7d:function c7d(d){this.a=d},
c7e:function c7e(d){this.a=d},
c7c:function c7c(d,e){this.a=d
this.b=e},
c7h:function c7h(d,e){this.a=d
this.b=e},
c7f:function c7f(d,e){this.a=d
this.b=e},
c7g:function c7g(d){this.a=d},
ahX:function ahX(d,e,f){this.c=d
this.d=e
this.a=f},
aON:function aON(){var _=this
_.e=_.d=$
_.c=_.a=null},
cFC:function cFC(d){this.a=d},
cFB:function cFB(d,e){this.a=d
this.b=e},
cFD:function cFD(d){this.a=d},
cFy:function cFy(d){this.a=d},
cFx:function cFx(d){this.a=d},
cFz:function cFz(d){this.a=d},
cFA:function cFA(d){this.a=d},
cFw:function cFw(d,e){this.a=d
this.b=e},
cFv:function cFv(d){this.a=d},
a9b:function a9b(d,e){this.c=d
this.a=e},
bF3:function bF3(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[10]
E=c[52]
C=a.updateHolder(c[9],C)
D=c[51]
F=c[53]
C.CX.prototype={
gpE(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=B.b.u("S\xfamula Vinculante "+A.m(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=B.b.u("PSV "+A.m(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=B.b.u("S\xfamula "+A.m(x==null?"":x)+" do "+w.a)
break}return x}}
C.re.prototype={}
C.lW.prototype={}
C.abr.prototype={
B(d){var x,w,v,u=null,t=A.a6(d,B.X,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gR(D.a4E),w=new A.j7(x,new C.bPq());w.t();){v=x.gC(0)
s.push(C.dM_(v,new C.bPr(this,v,d)))}return A.bw(!0,u,s,this.c,u,new A.M(t,12,t,32),u,u,B.C,!1)}}
C.NG.prototype={
B(d){var x=null
return A.bM(A.ft(A.a([A.aQ(x,x,x,x,D.a0S,x,x,new C.bEh(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.Q,x,x,x,x,D.a0J,x,x,x,D.dQK,64),B.Q,D.ebt,x,x,x,x)}}
C.aJ8.prototype={
B(d){var x,w,v,u,t=null,s=y.w,r=A.a6(d,B.X,s).w
s=A.a6(d,B.bm,s).w
x=this.c
w=x.Q
v=y.O
u=y.p
return A.p(t,new A.aH(B.R,t,B.Z,B.r,A.a([A.cF(0,new A.a1B(x.y,r.a.a>=1024,t),t),A.cF(0,new A.cu(new A.q(t,t,t,t,t,new A.aZ(B.ad,B.aL,B.S,A.a([A.aE(w,B.A,0.62).j(0.94),A.aE(w,B.A,0.42).j(0.74),w.j(0.3)],v),t,t),B.k),B.aR,t,t),t),A.b9(0,new A.cu(new A.q(t,t,t,t,t,new A.aZ(B.aW,B.b7,B.S,A.a([w.j(0),w.j(0.88)],v),t,t),B.k),B.aR,t,t),120,t,0,0,t,t),A.cc(!1,new A.y(B.Ze,A.u(A.a([A.F(A.a([A.aQ(t,t,t,t,B.iK,t,t,new C.cdc(d),t,t,t,"Voltar",t)],u),B.j,t,B.d,B.e,0,t,t),B.bv,new A.a0(260,t,A.u(A.a([A.c(x.x.toUpperCase(),t,t,t,t,t,B.at3,t,t,t),B.ap,A.c(x.w.toUpperCase(),t,t,t,t,t,A.a5(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,14,t,t,B.Y,t,1.25,!0,t,0.6,t,t,t,t,t,t),t,t,t),B.ap,A.c(""+x.z+" s\xfamulas \xb7 "+x.c,t,2,B.u,t,t,A.a5(t,t,B.f.j(0.8),t,t,t,t,t,t,t,t,11,t,t,t,t,1.3,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.n,t,B.d,B.e,0,B.i),t)],u),B.n,t,B.d,B.e,0,B.i),t),B.U,!0)],u),t),B.W,t,t,B.wt,t,250+s.r.b,t,t,t,t,t,t)}}
C.aPt.prototype={
B(d){var x=null,w=this.c
return A.bM(x,B.Q,new C.ae7(w,this.d,new C.aJ8(w,x),x),x,x,x,x)}}
C.ae7.prototype={
M(){var x=null
return new C.ae8(new A.eT(0,!0,x,x,x,A.a([],y.F),$.aD()),A.kk(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.ae8.prototype={
gAB(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cJ(new A.ec(x,B.dH,B.cn),$.aD())}return w},
gawQ(){return B.b.u(this.gAB().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a0(){var x=this
x.a5()
x.d.ag(0,new C.c7u(x))
x.oS()
x.Xk()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gAB()
w.a3$=$.aD()
w.Z$=0
x.f.p()
x.a6()},
Xk(){var x=0,w=A.k(y.H),v=1,u=[],t=this,s,r,q
var $async$Xk=A.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dfM(t.a.c),$async$Xk)
case 6:s=e
if(t.c!=null)t.l(new C.c7b(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u.at(-1),w)}})
return A.j($async$Xk,w)},
oS(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$oS=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.c7m(s))
u=4
p=s.a.c
o=s.gAB().a.a
n=s.ax
x=7
return A.b(C.alq(o,p,0,s.ay,n,"",""),$async$oS)
case 7:r=e
if(s.c==null||!J.x(l,s.at)){x=1
break}s.l(new C.c7n(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.W(k)
if(s.c==null||!J.x(l,s.at)){x=1
break}s.l(new C.c7o(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$oS,w)},
OJ(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$OJ=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.ap(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.c7j(s))
u=4
o=s.a.c
n=J.ap(s.w)
m=s.gAB().a.a
l=s.ax
x=7
return A.b(C.alq(m,o,n,s.ay,l,"",""),$async$OJ)
case 7:q=e
if(s.c==null||!J.x(r,s.at)){x=1
break}s.l(new C.c7k(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.W(j)
if(s.c==null||!J.x(r,s.at)){x=1
break}s.l(new C.c7l(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$OJ,w)},
azR(){var x=this
x.gAB().cC(0,B.ch)
x.l(new C.c7i(x))
x.oS()},
b3P(){var x=this.c
x.toString
A.d1(B.v,null,new C.c7a(this),null,x,!0,!0,!0,B.z_,null,!1,!1,y.H)},
B(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.a6(d,B.X,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new A.d4(u.a.e,t))
x=u.gAB()
w=A.a5(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.aQ(t,t,t,t,B.N1,t,t,new C.c7q(u),t,t,t,"Limpar busca",t)
v=A.R(A.cL(t,B.t,!1,t,!0,B.r,t,A.cP(),x,t,t,t,t,t,2,A.e7(t,new A.c2(4,A.o(999),B.x),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.v,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,B.uy,t,t,t,t,t,t,v,t,t,t,t,t,t),B.D,!0,t,t,!0,t,!1,u.f,B.aN,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.c7r(u),t,new C.c7s(u),t,!1,t,t,!1,t,!0,t,B.as,t,t,t,t,t,t,t,t,t,t,t,B.bE,!0,B.ah,t,B.aY,t,B.vN,t,t),1)
x=q?B.an.j(0.28):B.v
w=A.a3(q?B.an:B.a2,1)
n.push(new A.d4(new A.y(new A.M(r,14,r,10),A.F(A.a([v,B.O,A.bv(t,!0,t,A.ar(!1,t,!0,A.p(t,A.ae(B.Mj,q?B.fi:B.f,t,t,t,22),B.h,t,t,new A.q(x,t,w,t,t,t,B.ac),t,48,t,t,t,t,t,48),B.au,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb3O(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.R(A.c(x,t,t,t,t,t,B.at6,t,t,t),1)],o)
if(u.gawQ())x.push(A.dl(D.dU6,t,t,t,u.gbsy(),t,t))
n.push(new A.d4(new A.y(new A.M(r,4,r,8),A.F(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.beF(r))
n=A.V9(A.nr(t,B.r,p,B.D,B.bP,B.fI,t,!1,t,t,B.C,n),t,u.gadD())
x=u.a.c.Q
return new A.aH(B.R,t,B.Z,B.r,A.a([n,A.AX("sumulas-vade",x,320,new C.c7t(u),t,s,p),A.Rr(D.e8e,x,24,p)],o),t)},
Zy(d,e,f){var x=null,w=A.c(d,x,x,x,x,x,x,x,x,x)
return new A.y(B.iC,A.ke(x,B.v,x,w,x,A.a5(x,x,e?E.Ww:B.f,x,x,x,x,x,x,x,x,13,x,x,B.E,x,x,!0,x,x,x,x,x,x,x,x),new C.c7d(f),e,B.fi,new A.bc(A.o(999),B.x),!1,B.bn),x)},
beF(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ak(18,18)
x.push(A.p(t,t,B.h,t,t,new A.q(B.v,t,t,new A.ax(v,v,v,v),t,t,B.k),t,84,t,B.bW,t,t,t,t))}return new A.iC(new A.M(d,0,d,0),new A.pR(A.ayx(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bK(u.w))return A.H4(A.aT(new A.y(B.hF,A.u(A.a([D.bic,B.y,D.dXz,B.M,D.dUr,B.K,A.cj(B.cX,t,u.gadD(),t)],y.p),B.j,t,B.d,B.H,0,B.i),t),t,t,t),!1)
if(J.bK(u.w))return D.dog
x=J.ap(u.w)
v=J.ap(u.w)<u.y||u.as!=null?1:0
return new A.iC(new A.M(d,0,d,70),new A.pR(new A.nK(new C.c7e(u),x+v,!0,!0,!0,0,A.vK(),t),t),t)},
bbQ(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.dL4(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.m(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gpE()
u=C.dp5(l)
t=B.v.j(0.7)
s=A.o(16)
r=A.a3(B.f.j(0.12),1)
q=A.o(16)
p=A.o(12)
o=y.p
p=A.p(m,A.u(A.a([A.du(B.w,new A.y(B.u4,A.c(x,m,1,m,m,m,D.dHr,m,m,m),m),B.h,B.b3),B.aI,A.c(w,m,1,m,m,m,A.a5(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.E,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.aj,B.e,0,B.i),B.h,m,m,new A.q(m,m,m,p,m,D.bDp,B.k),m,48,m,m,m,m,m,48)
w=A.tm(B.c1,m,m,2,B.u,m,m,!0,m,A.bt(A.a([A.bt(m,m,m,m,m,m,m,m,m,B.fH,d.gpE()),B.Rh,A.bt(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dyB,m),B.ah,m,m,B.aU,B.bz)
l=A.a([C.dp5(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gP(n))
return A.bv(m,!0,m,A.p(m,A.ar(!1,q,!0,new A.y(B.hD,A.F(A.a([p,B.T,A.R(A.u(A.a([w,B.af,A.c(B.c.a4(l," \xb7 "),m,1,B.u,m,m,A.a5(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.E,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.aj,B.e,0,B.i),1),B.O,B.kO],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.c7c(this,d),m,m,m,m,m,m,m),B.h,m,B.wq,new A.q(t,m,r,s,m,m,B.k),m,m,m,B.bW,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a9,m)},
adE(d,e){var x=null,w=e.j(0.14),v=A.o(999)
return A.p(x,A.c(d,x,x,x,x,x,A.a5(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.E,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.q(w,x,x,v,x,x,B.k),x,x,x,x,B.hc,x,x,x)},
bg2(d){var x=this.c
x.toString
A.d1(B.v,null,new C.c7h(this,d),null,x,!0,!0,!0,B.ns,null,!1,!1,y.H)},
ZK(d,e){var x=null
return new A.y(B.eZ,A.u(A.a([A.c(d.toUpperCase(),x,x,x,x,x,D.atv,x,x,x),B.af,A.jN(e,x,A.a5(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.ahX.prototype={
M(){return new C.aON()}}
C.aON.prototype={
B(d){var x,w=this,v=null,u=A.ft(v,B.Q,v,v,v,v,D.a0J,v,v,v,A.c(w.a.c.b,v,1,B.u,v,v,B.atP,v,v,v),64),t=A.a5(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cL(v,B.t,!1,v,!0,B.r,v,A.cP(),v,v,v,v,v,v,2,A.e7(v,new A.c2(4,A.o(999),B.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,B.uy,v,v,v,v,v,v,v,v,v,v,v,v,v),B.D,!0,v,v,!0,v,!1,v,B.aN,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cFC(w),v,v,v,!1,v,v,!1,v,!0,v,B.as,v,v,v,v,v,v,v,v,v,v,v,B.bE,!0,B.ah,v,B.aY,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a_9(w.a.c.a)
return A.bM(u,B.Q,A.u(A.a([new A.y(D.b1Y,t,v),A.R(A.yE(new C.cFD(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v,v)}}
C.a9b.prototype={
B(d){return new A.jA("Pesquisas prontas "+this.c,A.dyy(),new C.bF3(this),null)}}
var z=a.updateTypes(["re(a8<e,@>)","C(lW)","ac<~>()","~()","~(lW)","l(E,h6<L<re>>)","C(re)","HD()","e(a_?)","CX(a8<e,@>)"])
C.bAG.prototype={
$1(d){return d.length!==0},
$S:2}
C.dc5.prototype={
aSK(d,e,f,g,h,i){var x=0,w=A.k(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.f(function(j,a0){if(j===1)return A.h(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a7(d).aQ(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.ah(g,i):o).cr(0,h,f).np(p,n-1).aT(0,B.eY),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dh(a0,t)
B.c.v(l,m)
if(m.gD(m)<100){x=5
break}case 4:p=n
x=3
break
case 5:v=l
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$$6$ascendente$campoEq$ordem$valorEq,w)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aSK(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1988}
C.dc2.prototype={
$1(d){var x=J.O(d),w=C.jc(x.h(d,"titulo")),v=C.jc(x.h(d,"assunto")).length===0?C.jc(x.h(d,"ramo")):C.jc(x.h(d,"assunto"))
return new C.re(w,v,C.jc(x.h(d,"ramo")))},
$S:z+0}
C.dc3.prototype={
$1(d){var x="destaque",w=J.O(d),v=C.jc(w.h(d,"tema")).length===0?"Informativo "+A.m(w.h(d,"edicao")):C.jc(w.h(d,"tema")),u=C.jc(w.h(d,x)).length===0?C.jc(w.h(d,"inteiro_teor")):C.jc(w.h(d,x))
return new C.re(v,u,"Edi\xe7\xe3o "+A.m(w.h(d,"edicao"))+" \xb7 "+C.jc(w.h(d,"ramo_direito")))},
$S:z+0}
C.dc4.prototype={
$1(d){var x=J.O(d),w=A.m(x.h(d,"edicao")),v=C.jc(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.re("Edi\xe7\xe3o "+w+", "+v,A.m(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jc(x.h(d,"ramo")))},
$S:z+0}
C.dbo.prototype={
$1(d){return this.a},
$S:18}
C.dbs.prototype={
$1(d){return!B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.dbt.prototype={
$1(d){return A.aqf(new C.dbr(this.a,this.b),!1,0.82,0.96,0.25)},
$S:244}
C.dbr.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aT(A.p(s,s,B.h,s,s,new A.q(B.f.j(0.35),s,s,A.o(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.K,A.F(A.a([D.a0N,B.ag,D.b4_,A.aQ(s,s,s,s,B.eP,s,s,new C.dbp(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.y],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
r.push(C.dM_(t,new C.dbq(d,v,t)))}return A.bw(!0,s,r,e,s,B.n3,s,s,B.C,!1)},
$S:516}
C.dbp.prototype={
$0(){return A.ag(this.a,!1).cn()},
$S:0}
C.dbq.prototype={
$0(){A.ag(this.a,!1).cn()
C.dvW(this.b,this.c)},
$S:0}
C.bPq.prototype={
$1(d){return B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.bPr.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dvW(this.c,w)},
$S:0}
C.dhi.prototype={
$1(d){return A.aqf(new C.dhh(this.a),!1,0.72,0.96,0.5)},
$S:244}
C.dhh.prototype={
$2(d,e){var x=null,w=y.p
return A.cc(!0,A.u(A.a([B.y,A.aT(A.p(x,x,B.h,x,x,new A.q(B.f.j(0.35),x,x,A.o(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.y(D.b02,A.F(A.a([D.a0N,B.ag,D.b3s,A.aQ(x,x,x,x,D.a0S,x,x,new C.dhe(d),x,x,x,"Mais cole\xe7\xf5es",x),A.aQ(x,x,x,x,B.eP,x,x,new C.dhf(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.R(new C.abr(e,new C.dhg(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.U,!1)},
$S:1989}
C.dhe.prototype={
$0(){return C.dKy(this.a)},
$S:0}
C.dhf.prototype={
$0(){return A.ag(this.a,!1).cn()},
$S:0}
C.dhg.prototype={
$1(d){A.ag(this.a,!1).cn()
C.dvW(this.b,d)},
$S:z+4}
C.bEh.prototype={
$0(){return C.dKy(this.a)},
$S:0}
C.cdc.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.c7u.prototype={
$0(){var x=this.a,w=B.c.gd0(x.d.f)
if(Math.max(w.gjE()-w.geT(),0)<700)x.OJ()},
$S:0}
C.c7b.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.c7m.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.c7n.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.c7o.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.c7j.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.c7k.prototype={
$0(){var x=this.a,w=A.B(x.w,y._),v=w
w=this.b
J.em(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.c7l.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.c7i.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.c7a.prototype={
$1(d){return new A.kL(new C.c79(this.a),null)},
$S:104}
C.c79.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aT(A.p(t,t,B.h,t,t,new A.q(B.f.j(0.35),t,t,A.o(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b3W],r),p=this.a
if(p.gawQ())q.push(A.dl(D.dMv,t,t,t,new C.c73(p,e),t,t))
q.push(A.aQ(t,t,t,t,B.eP,t,t,new C.c74(d),t,t,t,"Fechar",t))
q=A.F(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.Zy("Todas",p.ax.length===0,new C.c75(p,e))],r)
for(w=0;w<6;++w){v=D.bNT[w]
x.push(p.Zy(C.dp5(v),p.ax===v,new C.c76(p,v,e)))}s=A.a([s,B.K,q,B.M,D.dWV,B.a0,A.cm(B.aB,x,B.aK,t,8,8)],r)
if(J.cq(p.x)){q=A.a([p.Zy("Todos",p.ay.length===0,new C.c77(p,e))],r)
for(x=J.ai(p.x);x.t();){u=x.gC(x)
q.push(p.Zy(u,p.ay===u,new C.c78(p,u,e)))}B.c.v(s,A.a([B.aG,D.dVH,B.a0,A.cm(B.aB,q,B.aK,t,8,8)],r))}return A.cc(!0,A.dy(A.u(s,B.n,t,B.d,B.e,0,B.i),t,B.D,t,B.n3,t,t,!1,B.C),B.U,!0)},
$S:188}
C.c73.prototype={
$0(){this.a.azR()
this.b.$1(new C.c72())},
$S:0}
C.c72.prototype={
$0(){},
$S:0}
C.c74.prototype={
$0(){return A.ag(this.a,!1).cn()},
$S:0}
C.c75.prototype={
$0(){var x=this.a
x.l(new C.c70(x))
this.b.$1(new C.c71())
x.oS()},
$S:0}
C.c70.prototype={
$0(){return this.a.ax=""},
$S:0}
C.c71.prototype={
$0(){},
$S:0}
C.c76.prototype={
$0(){var x=this.a
x.l(new C.c6Z(x,this.b))
this.c.$1(new C.c7_())
x.oS()},
$S:0}
C.c6Z.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.c7_.prototype={
$0(){},
$S:0}
C.c77.prototype={
$0(){var x=this.a
x.l(new C.c6X(x))
this.b.$1(new C.c6Y())
x.oS()},
$S:0}
C.c6X.prototype={
$0(){return this.a.ay=""},
$S:0}
C.c6Y.prototype={
$0(){},
$S:0}
C.c78.prototype={
$0(){var x=this.a
x.l(new C.c6V(x,this.b))
this.c.$1(new C.c6W())
x.oS()},
$S:0}
C.c6V.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c6W.prototype={
$0(){},
$S:0}
C.c7q.prototype={
$0(){var x=this.a
x.gAB().cC(0,B.ch)
x.oS()},
$S:0}
C.c7r.prototype={
$1(d){var x,w=this.a
w.l(new C.c7p())
x=w.r
if(x!=null)x.T(0)
w.r=A.cy(B.qj,w.gadD())},
$S:4}
C.c7p.prototype={
$0(){},
$S:0}
C.c7s.prototype={
$1(d){return this.a.oS()},
$S:4}
C.c7t.prototype={
$0(){var x=this.a
return A.xI(x.d,x.f)},
$S:0}
C.c7d.prototype={
$1(d){return this.a.$0()},
$S:7}
C.c7e.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.ap(w.w))return new A.y(B.C0,A.aT(w.as!=null?A.cj(D.dVk,x,w.gbue(),x):B.AS,x,x,x),x)
return w.bbQ(J.w(w.w,e))},
$S:22}
C.c7c.prototype={
$0(){return this.a.bg2(this.b)},
$S:0}
C.c7h.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.a6(d,B.X,y.w).w,p=A.aT(A.p(r,r,B.h,r,r,new A.q(B.f.j(0.35),r,r,A.o(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.adE(n.a,B.fi),o.adE(C.dp5(m),C.dL4(m))],l)
x=n.as
if(x.length!==0)m.push(o.adE(x,B.bf))
p=A.a([p,B.bN,A.cm(B.aB,m,B.aK,r,6,6),B.y,A.c(n.gpE(),r,r,r,r,r,D.dyE,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.ap,A.c(m,r,r,r,r,r,D.dz1,r,r,r)],l))
p.push(B.bN)
p.push(A.jN(n.f,r,A.a5(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.a8,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
t=B.bQ.j(0.14)
s=new A.ak(999,999)
x.push(A.p(r,A.c(u,r,r,r,r,r,new A.n(!0,B.bQ,r,r,r,r,11,B.E,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.q(t,r,r,new A.ax(s,s,s,s),r,r,B.k),r,r,r,r,B.hc,r,r,r))}B.c.v(p,A.a([B.cV,D.dWH,B.M,A.cm(B.aB,x,B.aK,r,6,6)],l))}p.push(B.cV)
m=n.w
if(m.length!==0)p.push(o.ZK("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.ZK("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.ZK("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.ZK("Refer\xeancia",m))
p.push(B.y)
o=A.a([A.cW(B.MN,r,B.au5,new C.c7f(n,d),r)],l)
if(n.z.length!==0)o.push(A.eN(B.Da,r,D.dKb,new C.c7g(n),r))
p.push(A.cm(B.aB,o,B.aK,r,10,10))
return A.cc(!0,new A.a0(r,q.a.b*0.86,A.bw(!0,r,p,r,r,D.b1S,r,r,B.C,!1),r),B.U,!0)},
$S:39}
C.c7f.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.mT(new A.lz(u.gpE()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.X(y.q).f.ar(D.dpj)
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.c7g.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=A.j5(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.hp(u,B.dE,null),$async$$0)
case 4:case 3:return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cFC.prototype={
$1(d){var x=this.a
return x.l(new C.cFB(x,d))},
$S:4}
C.cFB.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cFD.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.tQ){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ak(18,18)
x.push(A.p(s,s,B.h,s,s,new A.q(B.v,s,s,new A.ax(v,v,v,v),s,s,B.k),s,96,s,B.bs,s,s,s,s))}return A.bw(!0,s,x,s,s,B.kE,s,s,B.C,!1)}if(e.c!=null)return A.aT(new A.y(B.hF,A.u(A.a([D.dQ6,B.ak,A.cj(B.cX,s,new C.cFy(this.a),s)],y.p),B.j,s,B.d,B.H,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.u(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.cC(v,new C.cFz(x.toLowerCase()))
t=A.B(x,x.$ti.i("G.E"))
x=t.length
if(x===0)return D.aMe
return A.l4(!0,s,s,new C.cFA(t),x,s,s,s,D.b1H,s,s,B.C,!1)},
$S:z+5}
C.cFy.prototype={
$0(){var x=this.a
return x.l(new C.cFx(x))},
$S:0}
C.cFx.prototype={
$0(){var x=this.a
return x.d=C.a_9(x.a.c.a)},
$S:0}
C.cFz.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cFA.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.o(18),u=A.o(18),t=A.a3(B.a2,1),s=y.p,r=A.a([A.c(w.a,x,x,x,x,x,E.rP,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.af,A.c(q,x,x,x,x,x,D.dB9,x,x,x)],s))
r.push(B.M)
r.push(A.c(w.b,x,3,B.u,x,x,A.a5(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.a8,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.ar(!1,v,!0,A.p(x,A.u(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.q(B.v,x,t,u,x,x,B.k),x,x,x,B.bs,B.e1,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cFw(d,w),x,x,x,x,x,x,x)},
$S:281}
C.cFw.prototype={
$0(){return A.d1(B.v,null,new C.cFv(this.b),null,this.a,!0,!0,!0,B.ns,null,!1,!1,y.H)},
$S:0}
C.cFv.prototype={
$1(d){var x=null,w=this.a
return new A.a0(x,A.a6(d,B.X,y.w).w.a.b*0.82,A.bw(!0,x,A.a([A.c(w.c,x,x,x,x,x,D.atv,x,x,x),B.M,A.c(w.a,x,x,x,x,x,B.zK,x,x,x),B.K,A.jN(w.b,x,A.a5(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.a8,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,B.Zt,x,x,B.C,!1),x)},
$S:151}
C.bF3.prototype={
$0(){A.jV("jurisprudencia_profunda")
return G.e6A(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"elM","jc",8)
x(C,"elL","e63",9)
var v
w(v=C.ae8.prototype,"gadD","oS",2)
w(v,"gbue","OJ",2)
w(v,"gbsy","azR",3)
w(v,"gb3O","b3P",3)})();(function inheritance(){var x=a.inheritMany
x(A.a_,[C.CX,C.re,C.lW])
x(A.iY,[C.bAG,C.dc5,C.dc2,C.dc3,C.dc4,C.dbo,C.dbs,C.dbt,C.bPq,C.dhi,C.dhg,C.c7a,C.c7r,C.c7s,C.c7d,C.c7h,C.cFC,C.cFz,C.cFv])
x(A.lA,[C.dbr,C.dhh,C.c79,C.c7e,C.cFD,C.cFA])
x(A.jF,[C.dbp,C.dbq,C.bPr,C.dhe,C.dhf,C.bEh,C.cdc,C.c7u,C.c7b,C.c7m,C.c7n,C.c7o,C.c7j,C.c7k,C.c7l,C.c7i,C.c73,C.c72,C.c74,C.c75,C.c70,C.c71,C.c76,C.c6Z,C.c7_,C.c77,C.c6X,C.c6Y,C.c78,C.c6V,C.c6W,C.c7q,C.c7p,C.c7t,C.c7c,C.c7f,C.c7g,C.cFB,C.cFy,C.cFx,C.cFw,C.bF3])
x(A.ah,[C.abr,C.NG,C.aJ8,C.aPt,C.a9b])
x(A.a9,[C.ae7,C.ahX])
x(A.ab,[C.ae8,C.aON])})()
A.k4(b.typeUniverse,JSON.parse('{"ae7":{"a9":[],"l":[]},"ahX":{"a9":[],"l":[]},"abr":{"ah":[],"l":[]},"NG":{"ah":[],"l":[]},"aJ8":{"ah":[],"l":[]},"aPt":{"ah":[],"l":[]},"ae8":{"ab":["ae7"]},"aON":{"ab":["ahX"]},"a9b":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=A.ao
return{O:x("H<A>"),k:x("H<jL>"),t:x("H<a8<e,@>>"),F:x("H<la>"),s:x("H<e>"),X:x("H<CX>"),p:x("H<l>"),b:x("H<re>"),D:x("L<a8<e,@>>"),a:x("L<e>"),l:x("L<re>"),j:x("L<@>"),P:x("a8<e,@>"),w:x("j2"),h:x("+itens,total(L<CX>,v)"),N:x("e"),_:x("CX"),d:x("S<lW>"),R:x("re"),q:x("q9"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dN2=new A.z("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bO,B.I,null,null,null,null,null,null,null)
D.cQs=new A.y(B.hF,D.dN2,null)
D.aMe=new A.cI(B.w,null,null,D.cQs,null)
D.b02=new A.M(16,10,8,0)
D.b1H=new A.M(24,0,24,60)
D.b1S=new A.M(24,18,24,40)
D.b1Y=new A.M(24,8,24,14)
D.dOc=new A.z("S\xfamulas",null,B.pn,null,null,null,null,null,null,null,null)
D.dRj=new A.z("Vinculantes, STF, STJ, TST, TSE e STM",null,B.hm,null,null,null,B.u,null,1,null,null)
D.bUJ=x([D.dOc,D.dRj],y.p)
D.aUr=new A.e4(B.C,B.d,B.e,B.n,null,B.i,null,0,D.bUJ,null)
D.b3s=new A.aM(1,B.P,D.aUr,null)
D.dN7=new A.z("Filtros",null,B.pn,null,null,null,null,null,null,null,null)
D.b3W=new A.aM(1,B.P,D.dN7,null)
D.dLH=new A.z("Mais cole\xe7\xf5es",null,B.pn,null,null,null,null,null,null,null,null)
D.b4_=new A.aM(1,B.P,D.dLH,null)
D.a0J=new A.hl(24,null,null,null,null,B.f,null,null,null)
D.a0N=new A.U(B.cq,24,B.an,null,null,null)
D.a0S=new A.U(B.M9,null,B.f,null,null,null)
D.bic=new A.U(B.kK,40,B.a_,null,null,null)
D.bKr=x([B.oc,B.an],y.O)
D.bDp=new A.aZ(B.ad,B.aL,B.S,D.bKr,null,null)
D.ec_=new C.lW("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.dS,"STF",F.acc,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.ebV=new C.lW("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e2,"STF",F.mb,"S\xfamulas do STF","STF","cf88",736,B.an)
D.ebR=new C.lW("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c7,"STJ",F.mb,"S\xfamulas do STJ","STJ","cpc",676,B.aJ)
D.ebU=new C.lW("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.hI,"TST",F.mb,"S\xfamulas do TST","TST","clt",463,B.ey)
D.ebY=new C.lW("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.lW,"TSE",F.mb,"S\xfamulas do TSE","TSE","ce",73,B.jI)
D.ebZ=new C.lW("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.Mv,"STM",F.mb,"S\xfamulas do STM","STM","cpm",18,B.q3)
D.ebW=new C.lW("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.cq,null,B.t,"","","default",0,B.an)
D.ebS=new C.lW("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.cq,null,B.t,"","","default",0,B.an)
D.ebX=new C.lW("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bU,null,B.t,"","","default",0,B.an)
D.ebP=new C.lW("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bU,null,B.t,"","","default",0,B.an)
D.ebT=new C.lW("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",E.Mo,null,B.t,"","","default",0,B.an)
D.ebQ=new C.lW("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",E.Mo,null,B.t,"","","default",0,B.an)
D.a4E=x([D.ec_,D.ebV,D.ebR,D.ebU,D.ebY,D.ebZ,D.ebW,D.ebS,D.ebX,D.ebP,D.ebT,D.ebQ],A.ao("H<lW>"))
D.bNT=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.dXk=new A.z("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bO,B.I,null,null,null,null,null,null,null)
D.cR2=new A.y(B.hF,D.dXk,null)
D.aM9=new A.cI(B.w,null,null,D.cR2,null)
D.dog=new A.VT(D.aM9,!1,null)
D.dJs=new A.z("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dpj=new A.el(D.dJs,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dqy=new C.a9b("STF",null)
D.dqz=new C.a9b("STJ",null)
D.dyB=new A.n(!0,B.a_,null,null,null,null,12.5,B.Y,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyE=new A.n(!0,B.f,null,null,null,null,24,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dz1=new A.n(!0,B.an,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dB9=new A.n(!0,B.an,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atv=new A.n(!0,B.fi,null,null,null,null,11,B.J,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dHr=new A.n(!0,B.f,null,null,null,null,16,B.J,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dKb=new A.z("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.dMv=new A.z("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.dQ6=new A.z("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bE,B.I,null,null,null,null,null,null,null)
D.dQK=new A.z("S\xfamulas",null,B.zQ,null,null,null,B.u,null,1,null,null)
D.dU6=new A.z("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.dUr=new A.z("Confira a conex\xe3o e tente de novo.",null,B.bO,B.I,null,null,null,null,null,null,null)
D.dVk=new A.z("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.dVH=new A.z("Ramo do Direito",null,E.rP,null,null,null,null,null,null,null,null)
D.dWH=new A.z("Artigos relacionados",null,E.rP,null,null,null,null,null,null,null,null)
D.dWV=new A.z("Situa\xe7\xe3o",null,E.rP,null,null,null,null,null,null,null,null)
D.dXz=new A.z("N\xe3o consegui carregar as s\xfamulas agora.",null,B.Sc,B.I,null,null,null,null,null,null,null)
D.e8e=new A.K("voltar-topo-sumulas",A.ao("K<e>"))
D.ebt=new C.abr(null,null,null)})()};
(a=>{a["TZRzgM9OYpfTytkTsrVyX87AwLE="]=a.current})($__dart_deferred_initializers__);