((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,E,C={
jc(d){var x=d==null?null:B.b.u(J.a1(d))
return x==null?"":x},
doc(d){var x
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
dK8(d){var x
switch(d){case"vigente":x=B.bz
break
case"cancelada":x=B.eH
break
case"alterada":x=B.bj
break
case"superada":x=B.ht
break
case"parcialmente_cancelada":x=B.bP
break
case"pendente_publicacao":x=B.dd
break
default:x=B.a_
break}return x},
e55(d){return C.e54(d)},
e54(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.O(d),l=m.h(d,"artigos_relacionados"),k=C.jc(m.h(d,"tribunal")),j=C.jc(m.h(d,"tipo")).length===0?"sumula":C.jc(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.ab(i):A.bm(C.jc(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.ab(x):A.bm(C.jc(x),null)
w=C.jc(m.h(d,"titulo"))
v=C.jc(m.h(d,"enunciado"))
u=C.jc(m.h(d,n)).length===0?"vigente":C.jc(m.h(d,n))
t=C.jc(m.h(d,"observacao"))
s=C.jc(m.h(d,"data_publicacao"))
r=C.jc(m.h(d,"referencia"))
q=C.jc(m.h(d,"fonte_url"))
p=C.jc(m.h(d,"orgao"))
m=C.jc(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bv(l,C.ekE(),y.N).bG(0,new C.bAe())
o=A.B(o,o.$ti.i("G.E"))}else o=B.t
return new C.CS(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dvx(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.ah("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.ah("tipo",B.c.gP(w))
else if(v>1)x=x.jW("tipo",w)
if(h.length!==0)x=x.ah("situacao",h)
if(g.length!==0)x=x.ah("ramo",g)
u=B.b.u(e)
if(u.length!==0){t=A.bm(u,null)
if(t!=null){v=A.m(t)
x=x.nn("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a8(u,"%"," ")
v=A.a8(v,","," ")
v=A.a8(v,"("," ")
v=A.a8(v,")"," ")
s=B.b.u(A.a8(v,"*"," "))
if(s.length!==0)x=x.nn("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
alc(d,e,f,g,h,i,j){var x=0,w=A.k(y.h),v,u,t,s,r,q,p
var $async$alc=A.f(function(k,l){if(k===1)return A.h(l,w)
for(;;)switch(x){case 0:r=$.bb().b
r===$&&A.d()
u=C.dvx(r.a6("sumulas").aQ(0,"id"),d,e,g,h,i,j).lD(0,B.mN).aS(0,B.eV)
x=3
return A.b(u,$async$alc)
case 3:t=l
r=C.dvx(r.a6("sumulas").aQ(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cr(0,"tribunal",!0).cr(0,"tipo",!0).zb(0,"numero",!0,!1).zb(0,"numero_proposta",!0,!1).np(f,f+50-1).aS(0,B.eV)
q=J
p=y.j
x=4
return A.b(r,$async$alc)
case 4:r=q.dh(p.a(l),y.P)
u=A.H(r).i("a2<aO.E,CS>")
s=A.B(new A.a2(r,C.ekD(),u),u.i("aq.E"))
v=new A.aKS(s,A.dS(J.dVa(t)))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$alc,w)},
df4(d){var x=0,w=A.k(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$df4=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:k=$.bb().b
k===$&&A.d()
u=A.aw(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dvx(k.a6("sumulas").aQ(0,"ramo"),"",d,"","","","").np(r,q-1).aS(0,B.eV)
j=J
i=t
x=6
return A.b(p,$async$df4)
case 6:o=j.dh(i.a(f),s)
for(p=A.H(o),n=new A.aZ(o,o.gD(o),p.i("aZ<aO.E>")),p=p.i("aO.E");n.t();){m=n.d
m=J.w(m==null?p.a(m):m,"ramo")
l=m==null?null:B.b.u(J.a1(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.B(u,u.$ti.c)
B.c.eK(k)
v=k
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$df4,w)},
a__(d){var x=0,w=A.k(y.l),v,u,t
var $async$a__=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&A.d()
u=new C.dbo(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cU(d,"STF")?"STF":"STJ"),$async$a__)
case 11:u=t.bv(f,new C.dbl(),y.R)
u=A.B(u,u.$ti.i("aq.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cU(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a__)
case 12:u=t.bv(f,new C.dbm(),y.R)
u=A.B(u,u.$ti.i("aq.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cU(d,"STF")?"STF":"STJ"),$async$a__)
case 13:u=t.bv(f,new C.dbn(),y.R)
u=A.B(u,u.$ti.i("aq.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a__,w)},
dv2(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dmC
break A}if("PRONTAS_STJ"===w){x=D.dmD
break A}if("TESES_STF"===w){x=B.ar0
break A}if("TESES_STJ"===w){x=B.ar1
break A}x=B.b.S(w,"SUMULAS")
if(x){x=new C.aPb(e,"",null)
break A}x=new C.ahK(e,"",null)
break A}x=A.bx(new C.daH(x),null,y.z)
A.ag(d,!1).aD(x)},
dJC(d){var x=y.d,w=A.B(new A.S(D.a48,new C.daL(),x),x.i("G.E"))
A.d0(B.v,null,new C.daM(w,d),null,d,!0,!0,!0,B.yO,null,!1,!1,y.H)},
dL0(d,e){var x=null,w=B.v.j(0.7),v=A.o(16),u=A.a3(B.f.j(0.12),1),t=A.o(16),s=A.ae(d.e,d.Q,x,x,x,26),r=A.c(d.b,x,1,B.u,x,x,B.mm,x,x,x),q=d.z,p=d.c,o=y.p
return A.p(x,A.ar(!1,t,!0,new A.y(B.hy,A.F(A.a([new A.a0(48,48,s,x),B.V,A.R(A.u(A.a([r,B.co,A.c(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.u,x,x,B.hg,x,x,x)],o),B.n,x,B.ah,B.e,0,B.i),1),B.O,B.kK],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,B.wi,new A.q(w,x,u,v,x,x,B.k),x,x,x,B.bW,x,x,x,x)},
efL(d){return A.d0(B.v,null,new C.dgC(d),null,d,!0,!0,!0,B.yO,null,!1,!1,y.H)},
e5y(){return new C.Nv(null)},
CS:function CS(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bAe:function bAe(){},
rc:function rc(d,e,f){this.a=d
this.b=e
this.c=f},
lU:function lU(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dbo:function dbo(d){this.a=d},
dbl:function dbl(){},
dbm:function dbm(){},
dbn:function dbn(){},
daH:function daH(d){this.a=d},
daL:function daL(){},
daM:function daM(d,e){this.a=d
this.b=e},
daK:function daK(d,e){this.a=d
this.b=e},
daI:function daI(d){this.a=d},
daJ:function daJ(d,e,f){this.a=d
this.b=e
this.c=f},
abf:function abf(d,e,f){this.c=d
this.d=e
this.a=f},
bP_:function bP_(){},
bP0:function bP0(d,e,f){this.a=d
this.b=e
this.c=f},
dgC:function dgC(d){this.a=d},
dgB:function dgB(d){this.a=d},
dgy:function dgy(d){this.a=d},
dgz:function dgz(d){this.a=d},
dgA:function dgA(d,e){this.a=d
this.b=e},
Nv:function Nv(d){this.a=d},
bDQ:function bDQ(d){this.a=d},
aIT:function aIT(d,e){this.c=d
this.a=e},
ccv:function ccv(d){this.a=d},
aPb:function aPb(d,e,f){this.c=d
this.d=e
this.a=f},
adV:function adV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
adW:function adW(d,e,f,g){var _=this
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
c6N:function c6N(d){this.a=d},
c6u:function c6u(d,e){this.a=d
this.b=e},
c6F:function c6F(d){this.a=d},
c6G:function c6G(d,e){this.a=d
this.b=e},
c6H:function c6H(d,e){this.a=d
this.b=e},
c6C:function c6C(d){this.a=d},
c6D:function c6D(d,e){this.a=d
this.b=e},
c6E:function c6E(d,e){this.a=d
this.b=e},
c6B:function c6B(d){this.a=d},
c6t:function c6t(d){this.a=d},
c6s:function c6s(d){this.a=d},
c6m:function c6m(d,e){this.a=d
this.b=e},
c6l:function c6l(){},
c6n:function c6n(d){this.a=d},
c6o:function c6o(d,e){this.a=d
this.b=e},
c6j:function c6j(d){this.a=d},
c6k:function c6k(){},
c6p:function c6p(d,e,f){this.a=d
this.b=e
this.c=f},
c6h:function c6h(d,e){this.a=d
this.b=e},
c6i:function c6i(){},
c6q:function c6q(d,e){this.a=d
this.b=e},
c6f:function c6f(d){this.a=d},
c6g:function c6g(){},
c6r:function c6r(d,e,f){this.a=d
this.b=e
this.c=f},
c6d:function c6d(d,e){this.a=d
this.b=e},
c6e:function c6e(){},
c6J:function c6J(d){this.a=d},
c6K:function c6K(d){this.a=d},
c6I:function c6I(){},
c6L:function c6L(d){this.a=d},
c6M:function c6M(d){this.a=d},
c6w:function c6w(d){this.a=d},
c6x:function c6x(d){this.a=d},
c6v:function c6v(d,e){this.a=d
this.b=e},
c6A:function c6A(d,e){this.a=d
this.b=e},
c6y:function c6y(d,e){this.a=d
this.b=e},
c6z:function c6z(d){this.a=d},
ahK:function ahK(d,e,f){this.c=d
this.d=e
this.a=f},
aOv:function aOv(){var _=this
_.e=_.d=$
_.c=_.a=null},
cEV:function cEV(d){this.a=d},
cEU:function cEU(d,e){this.a=d
this.b=e},
cEW:function cEW(d){this.a=d},
cER:function cER(d){this.a=d},
cEQ:function cEQ(d){this.a=d},
cES:function cES(d){this.a=d},
cET:function cET(d){this.a=d},
cEP:function cEP(d,e){this.a=d
this.b=e},
cEO:function cEO(d){this.a=d},
a9_:function a9_(d,e){this.c=d
this.a=e},
bEC:function bEC(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[10]
E=c[52]
C=a.updateHolder(c[9],C)
D=c[51]
F=c[53]
C.CS.prototype={
gpF(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=B.b.u("S\xfamula Vinculante "+A.m(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=B.b.u("PSV "+A.m(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=B.b.u("S\xfamula "+A.m(x==null?"":x)+" do "+w.a)
break}return x}}
C.rc.prototype={}
C.lU.prototype={}
C.abf.prototype={
B(d){var x,w,v,u=null,t=A.a5(d,B.X,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gR(D.a48),w=new A.j7(x,new C.bP_());w.t();){v=x.gC(0)
s.push(C.dL0(v,new C.bP0(this,v,d)))}return A.bw(!0,u,s,this.c,u,new A.M(t,12,t,32),u,u,B.C,!1)}}
C.Nv.prototype={
B(d){var x=null
return A.bO(A.h_(A.a([A.aS(x,x,x,x,D.a0n,x,x,new C.bDQ(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.P,x,x,x,x,D.a0e,x,x,x,D.dMr,64),B.P,D.e6J,x,x,x,x)}}
C.aIT.prototype={
B(d){var x,w,v,u,t=null,s=y.w,r=A.a5(d,B.X,s).w
s=A.a5(d,B.bi,s).w
x=this.c
w=x.Q
v=y.O
u=y.p
return A.p(t,new A.aH(B.R,t,B.Z,B.r,A.a([A.cE(0,new A.a1p(x.y,r.a.a>=1024,t),t),A.cE(0,new A.ct(new A.q(t,t,t,t,t,new A.aX(B.ab,B.aH,B.S,A.a([A.aE(w,B.z,0.62).j(0.94),A.aE(w,B.z,0.42).j(0.74),w.j(0.3)],v),t,t),B.k),B.aQ,t,t),t),A.b7(0,new A.ct(new A.q(t,t,t,t,t,new A.aX(B.aU,B.b6,B.S,A.a([w.j(0),w.j(0.88)],v),t,t),B.k),B.aQ,t,t),120,t,0,0,t,t),A.cg(!1,new A.y(B.YK,A.u(A.a([A.F(A.a([A.aS(t,t,t,t,B.iF,t,t,new C.ccv(d),t,t,t,"Voltar",t)],u),B.j,t,B.d,B.e,0,t,t),B.br,new A.a0(260,t,A.u(A.a([A.c(x.x.toUpperCase(),t,t,t,t,t,B.ast,t,t,t),B.at,A.c(x.w.toUpperCase(),t,t,t,t,t,A.a7(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,14,t,t,B.W,t,1.25,!0,t,0.6,t,t,t,t,t,t),t,t,t),B.at,A.c(""+x.z+" s\xfamulas \xb7 "+x.c,t,2,B.u,t,t,A.a7(t,t,B.f.j(0.8),t,t,t,t,t,t,t,t,11,t,t,t,t,1.3,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.n,t,B.d,B.e,0,B.i),t)],u),B.n,t,B.d,B.e,0,B.i),t),B.U,!0)],u),t),B.Y,t,t,B.wl,t,250+s.r.b,t,t,t,t,t,t)}}
C.aPb.prototype={
B(d){var x=null,w=this.c
return A.bO(x,B.P,new C.adV(w,this.d,new C.aIT(w,x),x),x,x,x,x)}}
C.adV.prototype={
M(){var x=null
return new C.adW(new A.eS(0,!0,x,x,x,A.a([],y.F),$.aD()),A.kk(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.adW.prototype={
gAB(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cI(new A.ec(x,B.dG,B.cp),$.aD())}return w},
gawF(){return B.b.u(this.gAB().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a0(){var x=this
x.a4()
x.d.ag(0,new C.c6N(x))
x.oS()
x.Xj()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gAB()
w.a3$=$.aD()
w.Z$=0
x.f.p()
x.a7()},
Xj(){var x=0,w=A.k(y.H),v=1,u=[],t=this,s,r,q
var $async$Xj=A.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.df4(t.a.c),$async$Xj)
case 6:s=e
if(t.c!=null)t.l(new C.c6u(t,s))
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
return A.j($async$Xj,w)},
oS(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$oS=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.c6F(s))
u=4
p=s.a.c
o=s.gAB().a.a
n=s.ax
x=7
return A.b(C.alc(o,p,0,s.ay,n,"",""),$async$oS)
case 7:r=e
if(s.c==null||!J.x(l,s.at)){x=1
break}s.l(new C.c6G(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.W(k)
if(s.c==null||!J.x(l,s.at)){x=1
break}s.l(new C.c6H(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$oS,w)},
OH(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$OH=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.ap(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.c6C(s))
u=4
o=s.a.c
n=J.ap(s.w)
m=s.gAB().a.a
l=s.ax
x=7
return A.b(C.alc(m,o,n,s.ay,l,"",""),$async$OH)
case 7:q=e
if(s.c==null||!J.x(r,s.at)){x=1
break}s.l(new C.c6D(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.W(j)
if(s.c==null||!J.x(r,s.at)){x=1
break}s.l(new C.c6E(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$OH,w)},
azG(){var x=this
x.gAB().cD(0,B.ci)
x.l(new C.c6B(x))
x.oS()},
b3z(){var x=this.c
x.toString
A.d0(B.v,null,new C.c6t(this),null,x,!0,!0,!0,B.yO,null,!1,!1,y.H)},
B(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.a5(d,B.X,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new A.d3(u.a.e,t))
x=u.gAB()
w=A.a7(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.aS(t,t,t,t,B.MC,t,t,new C.c6J(u),t,t,t,"Limpar busca",t)
v=A.R(A.cL(t,B.t,!1,t,!0,B.r,t,A.cP(),x,t,t,t,t,t,2,A.e7(t,new A.c1(4,A.o(999),B.x),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.v,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,B.ur,t,t,t,t,t,t,v,t,t,t,t,t,t),B.E,!0,t,t,!0,t,!1,u.f,B.aJ,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.c6K(u),t,new C.c6L(u),t,!1,t,t,!1,t,!0,t,B.au,t,t,t,t,t,t,t,t,t,t,t,B.bD,!0,B.af,t,B.aW,t,B.vG,t,t),1)
x=q?B.am.j(0.28):B.v
w=A.a3(q?B.am:B.a0,1)
n.push(new A.d3(new A.y(new A.M(r,14,r,10),A.F(A.a([v,B.O,A.bu(t,!0,t,A.ar(!1,t,!0,A.p(t,A.ae(B.LT,q?B.fe:B.f,t,t,t,22),B.h,t,t,new A.q(x,t,w,t,t,t,B.ac),t,48,t,t,t,t,t,48),B.ap,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb3y(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.R(A.c(x,t,t,t,t,t,B.asw,t,t,t),1)],o)
if(u.gawF())x.push(A.dm(D.dPL,t,t,t,u.gbsd(),t,t))
n.push(new A.d3(new A.y(new A.M(r,4,r,8),A.F(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bek(r))
n=A.UY(A.nq(t,B.r,p,B.E,B.bO,B.fC,t,!1,t,t,B.C,n),t,u.gady())
x=u.a.c.Q
return new A.aH(B.R,t,B.Z,B.r,A.a([n,A.AS("sumulas-vade",x,320,new C.c6M(u),t,s,p),A.Rf(D.e3w,x,24,p)],o),t)},
Zw(d,e,f){var x=null,w=A.c(d,x,x,x,x,x,x,x,x,x)
return new A.y(B.kx,A.ke(x,B.v,x,w,x,A.a7(x,x,e?E.W4:B.f,x,x,x,x,x,x,x,x,13,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),new C.c6w(f),e,B.fe,new A.bc(A.o(999),B.x),!1,B.bn),x)},
bek(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.am(18,18)
x.push(A.p(t,t,B.h,t,t,new A.q(B.v,t,t,new A.az(v,v,v,v),t,t,B.k),t,84,t,B.bW,t,t,t,t))}return new A.iD(new A.M(d,0,d,0),new A.pO(A.ayj(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bJ(u.w))return A.GY(A.aT(new A.y(B.hA,A.u(A.a([D.bf7,B.y,D.dTc,B.M,D.dQ5,B.J,A.cm(B.cW,t,u.gady(),t)],y.p),B.j,t,B.d,B.G,0,B.i),t),t,t,t),!1)
if(J.bJ(u.w))return D.dkk
x=J.ap(u.w)
v=J.ap(u.w)<u.y||u.as!=null?1:0
return new A.iD(new A.M(d,0,d,70),new A.pO(new A.nJ(new C.c6x(u),x+v,!0,!0,!0,0,A.vF(),t),t),t)},
bbw(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.dK8(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.m(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gpF()
u=C.doc(l)
t=B.v.j(0.7)
s=A.o(16)
r=A.a3(B.f.j(0.12),1)
q=A.o(16)
p=A.o(12)
o=y.p
p=A.p(m,A.u(A.a([A.ds(B.w,new A.y(B.tY,A.c(x,m,1,m,m,m,D.dDd,m,m,m),m),B.h,B.b2),B.aM,A.c(w,m,1,m,m,m,A.a7(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.D,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.ah,B.e,0,B.i),B.h,m,m,new A.q(m,m,m,p,m,D.bAi,B.k),m,48,m,m,m,m,m,48)
w=A.th(B.c_,m,m,2,B.u,m,m,!0,m,A.bs(A.a([A.bs(m,m,m,m,m,m,m,m,m,B.h_,d.gpF()),B.QU,A.bs(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dus,m),B.af,m,m,B.aT,B.by)
l=A.a([C.doc(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gP(n))
return A.bu(m,!0,m,A.p(m,A.ar(!1,q,!0,new A.y(B.hy,A.F(A.a([p,B.V,A.R(A.u(A.a([w,B.ad,A.c(B.c.a5(l," \xb7 "),m,1,B.u,m,m,A.a7(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.D,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.ah,B.e,0,B.i),1),B.O,B.kK],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.c6v(this,d),m,m,m,m,m,m,m),B.h,m,B.wi,new A.q(t,m,r,s,m,m,B.k),m,m,m,B.bW,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a8,m)},
adz(d,e){var x=null,w=e.j(0.14),v=A.o(999)
return A.p(x,A.c(d,x,x,x,x,x,A.a7(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.q(w,x,x,v,x,x,B.k),x,x,x,x,B.h8,x,x,x)},
bfI(d){var x=this.c
x.toString
A.d0(B.v,null,new C.c6A(this,d),null,x,!0,!0,!0,B.nm,null,!1,!1,y.H)},
ZI(d,e){var x=null
return new A.y(B.eW,A.u(A.a([A.c(d.toUpperCase(),x,x,x,x,x,D.asU,x,x,x),B.ad,A.jN(e,x,A.a7(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.ahK.prototype={
M(){return new C.aOv()}}
C.aOv.prototype={
B(d){var x,w=this,v=null,u=A.h_(v,B.P,v,v,v,v,D.a0e,v,v,v,A.c(w.a.c.b,v,1,B.u,v,v,B.atd,v,v,v),64),t=A.a7(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cL(v,B.t,!1,v,!0,B.r,v,A.cP(),v,v,v,v,v,v,2,A.e7(v,new A.c1(4,A.o(999),B.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,B.ur,v,v,v,v,v,v,v,v,v,v,v,v,v),B.E,!0,v,v,!0,v,!1,v,B.aJ,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cEV(w),v,v,v,!1,v,v,!1,v,!0,v,B.au,v,v,v,v,v,v,v,v,v,v,v,B.bD,!0,B.af,v,B.aW,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a__(w.a.c.a)
return A.bO(u,B.P,A.u(A.a([new A.y(D.b10,t,v),A.R(A.yx(new C.cEW(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v,v)}}
C.a9_.prototype={
B(d){return new A.jA("Pesquisas prontas "+this.c,A.dxE(),new C.bEC(this),null)}}
var z=a.updateTypes(["rc(a6<e,@>)","D(lU)","ac<~>()","~()","~(lU)","l(E,h5<L<rc>>)","D(rc)","Hw()","e(a_?)","CS(a6<e,@>)"])
C.bAe.prototype={
$1(d){return d.length!==0},
$S:2}
C.dbo.prototype={
aSv(d,e,f,g,h,i){var x=0,w=A.k(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.f(function(j,a0){if(j===1)return A.h(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a6(d).aQ(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.ah(g,i):o).cr(0,h,f).np(p,n-1).aS(0,B.eV),$async$$6$ascendente$campoEq$ordem$valorEq)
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
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aSv(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1985}
C.dbl.prototype={
$1(d){var x=J.O(d),w=C.jc(x.h(d,"titulo")),v=C.jc(x.h(d,"assunto")).length===0?C.jc(x.h(d,"ramo")):C.jc(x.h(d,"assunto"))
return new C.rc(w,v,C.jc(x.h(d,"ramo")))},
$S:z+0}
C.dbm.prototype={
$1(d){var x="destaque",w=J.O(d),v=C.jc(w.h(d,"tema")).length===0?"Informativo "+A.m(w.h(d,"edicao")):C.jc(w.h(d,"tema")),u=C.jc(w.h(d,x)).length===0?C.jc(w.h(d,"inteiro_teor")):C.jc(w.h(d,x))
return new C.rc(v,u,"Edi\xe7\xe3o "+A.m(w.h(d,"edicao"))+" \xb7 "+C.jc(w.h(d,"ramo_direito")))},
$S:z+0}
C.dbn.prototype={
$1(d){var x=J.O(d),w=A.m(x.h(d,"edicao")),v=C.jc(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.rc("Edi\xe7\xe3o "+w+", "+v,A.m(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jc(x.h(d,"ramo")))},
$S:z+0}
C.daH.prototype={
$1(d){return this.a},
$S:18}
C.daL.prototype={
$1(d){return!B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.daM.prototype={
$1(d){return A.aq4(new C.daK(this.a,this.b),!1,0.82,0.96,0.25)},
$S:262}
C.daK.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aT(A.p(s,s,B.h,s,s,new A.q(B.f.j(0.35),s,s,A.o(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.J,A.F(A.a([D.a0i,B.ai,D.b30,A.aS(s,s,s,s,B.eN,s,s,new C.daI(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.y],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
r.push(C.dL0(t,new C.daJ(d,v,t)))}return A.bw(!0,s,r,e,s,B.mX,s,s,B.C,!1)},
$S:637}
C.daI.prototype={
$0(){return A.ag(this.a,!1).cp()},
$S:0}
C.daJ.prototype={
$0(){A.ag(this.a,!1).cp()
C.dv2(this.b,this.c)},
$S:0}
C.bP_.prototype={
$1(d){return B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.bP0.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dv2(this.c,w)},
$S:0}
C.dgC.prototype={
$1(d){return A.aq4(new C.dgB(this.a),!1,0.72,0.96,0.5)},
$S:262}
C.dgB.prototype={
$2(d,e){var x=null,w=y.p
return A.cg(!0,A.u(A.a([B.y,A.aT(A.p(x,x,B.h,x,x,new A.q(B.f.j(0.35),x,x,A.o(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.y(D.b_4,A.F(A.a([D.a0i,B.ai,D.b2t,A.aS(x,x,x,x,D.a0n,x,x,new C.dgy(d),x,x,x,"Mais cole\xe7\xf5es",x),A.aS(x,x,x,x,B.eN,x,x,new C.dgz(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.R(new C.abf(e,new C.dgA(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.U,!1)},
$S:1986}
C.dgy.prototype={
$0(){return C.dJC(this.a)},
$S:0}
C.dgz.prototype={
$0(){return A.ag(this.a,!1).cp()},
$S:0}
C.dgA.prototype={
$1(d){A.ag(this.a,!1).cp()
C.dv2(this.b,d)},
$S:z+4}
C.bDQ.prototype={
$0(){return C.dJC(this.a)},
$S:0}
C.ccv.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.c6N.prototype={
$0(){var x=this.a,w=B.c.gd1(x.d.f)
if(Math.max(w.gjE()-w.geS(),0)<700)x.OH()},
$S:0}
C.c6u.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.c6F.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.c6G.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.c6H.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.c6C.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.c6D.prototype={
$0(){var x=this.a,w=A.B(x.w,y._),v=w
w=this.b
J.em(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.c6E.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.c6B.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.c6t.prototype={
$1(d){return new A.kL(new C.c6s(this.a),null)},
$S:103}
C.c6s.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aT(A.p(t,t,B.h,t,t,new A.q(B.f.j(0.35),t,t,A.o(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b2X],r),p=this.a
if(p.gawF())q.push(A.dm(D.dIe,t,t,t,new C.c6m(p,e),t,t))
q.push(A.aS(t,t,t,t,B.eN,t,t,new C.c6n(d),t,t,t,"Fechar",t))
q=A.F(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.Zw("Todas",p.ax.length===0,new C.c6o(p,e))],r)
for(w=0;w<6;++w){v=D.bKv[w]
x.push(p.Zw(C.doc(v),p.ax===v,new C.c6p(p,v,e)))}s=A.a([s,B.J,q,B.M,D.dSy,B.a1,A.ck(B.aB,x,B.aL,t,8,8)],r)
if(J.cq(p.x)){q=A.a([p.Zw("Todos",p.ay.length===0,new C.c6q(p,e))],r)
for(x=J.ai(p.x);x.t();){u=x.gC(x)
q.push(p.Zw(u,p.ay===u,new C.c6r(p,u,e)))}B.c.v(s,A.a([B.aF,D.dRk,B.a1,A.ck(B.aB,q,B.aL,t,8,8)],r))}return A.cg(!0,A.dI(A.u(s,B.n,t,B.d,B.e,0,B.i),t,B.E,t,B.mX,t,t,!1,B.C),B.U,!0)},
$S:189}
C.c6m.prototype={
$0(){this.a.azG()
this.b.$1(new C.c6l())},
$S:0}
C.c6l.prototype={
$0(){},
$S:0}
C.c6n.prototype={
$0(){return A.ag(this.a,!1).cp()},
$S:0}
C.c6o.prototype={
$0(){var x=this.a
x.l(new C.c6j(x))
this.b.$1(new C.c6k())
x.oS()},
$S:0}
C.c6j.prototype={
$0(){return this.a.ax=""},
$S:0}
C.c6k.prototype={
$0(){},
$S:0}
C.c6p.prototype={
$0(){var x=this.a
x.l(new C.c6h(x,this.b))
this.c.$1(new C.c6i())
x.oS()},
$S:0}
C.c6h.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.c6i.prototype={
$0(){},
$S:0}
C.c6q.prototype={
$0(){var x=this.a
x.l(new C.c6f(x))
this.b.$1(new C.c6g())
x.oS()},
$S:0}
C.c6f.prototype={
$0(){return this.a.ay=""},
$S:0}
C.c6g.prototype={
$0(){},
$S:0}
C.c6r.prototype={
$0(){var x=this.a
x.l(new C.c6d(x,this.b))
this.c.$1(new C.c6e())
x.oS()},
$S:0}
C.c6d.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c6e.prototype={
$0(){},
$S:0}
C.c6J.prototype={
$0(){var x=this.a
x.gAB().cD(0,B.ci)
x.oS()},
$S:0}
C.c6K.prototype={
$1(d){var x,w=this.a
w.l(new C.c6I())
x=w.r
if(x!=null)x.T(0)
w.r=A.cy(B.qe,w.gady())},
$S:4}
C.c6I.prototype={
$0(){},
$S:0}
C.c6L.prototype={
$1(d){return this.a.oS()},
$S:4}
C.c6M.prototype={
$0(){var x=this.a
return A.xB(x.d,x.f)},
$S:0}
C.c6w.prototype={
$1(d){return this.a.$0()},
$S:7}
C.c6x.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.ap(w.w))return new A.y(B.BR,A.aT(w.as!=null?A.cm(D.dQZ,x,w.gbtU(),x):B.AF,x,x,x),x)
return w.bbw(J.w(w.w,e))},
$S:22}
C.c6v.prototype={
$0(){return this.a.bfI(this.b)},
$S:0}
C.c6A.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.a5(d,B.X,y.w).w,p=A.aT(A.p(r,r,B.h,r,r,new A.q(B.f.j(0.35),r,r,A.o(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.adz(n.a,B.fe),o.adz(C.doc(m),C.dK8(m))],l)
x=n.as
if(x.length!==0)m.push(o.adz(x,B.be))
p=A.a([p,B.bU,A.ck(B.aB,m,B.aL,r,6,6),B.y,A.c(n.gpF(),r,r,r,r,r,D.duv,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.at,A.c(m,r,r,r,r,r,D.duS,r,r,r)],l))
p.push(B.bU)
p.push(A.jN(n.f,r,A.a7(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.a9,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
t=B.bP.j(0.14)
s=new A.am(999,999)
x.push(A.p(r,A.c(u,r,r,r,r,r,new A.n(!0,B.bP,r,r,r,r,11,B.D,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.q(t,r,r,new A.az(s,s,s,s),r,r,B.k),r,r,r,r,B.h8,r,r,r))}B.c.v(p,A.a([B.cU,D.dSk,B.M,A.ck(B.aB,x,B.aL,r,6,6)],l))}p.push(B.cU)
m=n.w
if(m.length!==0)p.push(o.ZI("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.ZI("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.ZI("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.ZI("Refer\xeancia",m))
p.push(B.y)
o=A.a([A.d4(B.Mo,r,B.atu,new C.c6y(n,d),r)],l)
if(n.z.length!==0)o.push(A.eQ(B.CZ,r,D.dFV,new C.c6z(n),r))
p.push(A.ck(B.aB,o,B.aL,r,10,10))
return A.cg(!0,new A.a0(r,q.a.b*0.86,A.bw(!0,r,p,r,r,D.b0V,r,r,B.C,!1),r),B.U,!0)},
$S:38}
C.c6y.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.mT(new A.lx(u.gpF()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.X(y.q).f.aA(D.dlo)
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.c6z.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=A.j5(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.hp(u,B.dD,null),$async$$0)
case 4:case 3:return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cEV.prototype={
$1(d){var x=this.a
return x.l(new C.cEU(x,d))},
$S:4}
C.cEU.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cEW.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.tJ){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.am(18,18)
x.push(A.p(s,s,B.h,s,s,new A.q(B.v,s,s,new A.az(v,v,v,v),s,s,B.k),s,96,s,B.bw,s,s,s,s))}return A.bw(!0,s,x,s,s,B.kA,s,s,B.C,!1)}if(e.c!=null)return A.aT(new A.y(B.hA,A.u(A.a([D.dLO,B.ar,A.cm(B.cW,s,new C.cER(this.a),s)],y.p),B.j,s,B.d,B.G,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.u(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.cC(v,new C.cES(x.toLowerCase()))
t=A.B(x,x.$ti.i("G.E"))
x=t.length
if(x===0)return D.aLg
return A.l3(!0,s,s,new C.cET(t),x,s,s,s,D.b0K,s,s,B.C,!1)},
$S:z+5}
C.cER.prototype={
$0(){var x=this.a
return x.l(new C.cEQ(x))},
$S:0}
C.cEQ.prototype={
$0(){var x=this.a
return x.d=C.a__(x.a.c.a)},
$S:0}
C.cES.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cET.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.o(18),u=A.o(18),t=A.a3(B.a0,1),s=y.p,r=A.a([A.c(w.a,x,x,x,x,x,E.rH,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.ad,A.c(q,x,x,x,x,x,D.dx_,x,x,x)],s))
r.push(B.M)
r.push(A.c(w.b,x,3,B.u,x,x,A.a7(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.a9,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.ar(!1,v,!0,A.p(x,A.u(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.q(B.v,x,t,u,x,x,B.k),x,x,x,B.bw,B.e1,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cEP(d,w),x,x,x,x,x,x,x)},
$S:301}
C.cEP.prototype={
$0(){return A.d0(B.v,null,new C.cEO(this.b),null,this.a,!0,!0,!0,B.nm,null,!1,!1,y.H)},
$S:0}
C.cEO.prototype={
$1(d){var x=null,w=this.a
return new A.a0(x,A.a5(d,B.X,y.w).w.a.b*0.82,A.bw(!0,x,A.a([A.c(w.c,x,x,x,x,x,D.asU,x,x,x),B.M,A.c(w.a,x,x,x,x,x,B.zy,x,x,x),B.J,A.jN(w.b,x,A.a7(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.a9,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,B.YZ,x,x,B.C,!1),x)},
$S:166}
C.bEC.prototype={
$0(){A.jV("jurisprudencia_profunda")
return G.e5C(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ekE","jc",8)
x(C,"ekD","e55",9)
var v
w(v=C.adW.prototype,"gady","oS",2)
w(v,"gbtU","OH",2)
w(v,"gbsd","azG",3)
w(v,"gb3y","b3z",3)})();(function inheritance(){var x=a.inheritMany
x(A.a_,[C.CS,C.rc,C.lU])
x(A.iZ,[C.bAe,C.dbo,C.dbl,C.dbm,C.dbn,C.daH,C.daL,C.daM,C.bP_,C.dgC,C.dgA,C.c6t,C.c6K,C.c6L,C.c6w,C.c6A,C.cEV,C.cES,C.cEO])
x(A.ly,[C.daK,C.dgB,C.c6s,C.c6x,C.cEW,C.cET])
x(A.jF,[C.daI,C.daJ,C.bP0,C.dgy,C.dgz,C.bDQ,C.ccv,C.c6N,C.c6u,C.c6F,C.c6G,C.c6H,C.c6C,C.c6D,C.c6E,C.c6B,C.c6m,C.c6l,C.c6n,C.c6o,C.c6j,C.c6k,C.c6p,C.c6h,C.c6i,C.c6q,C.c6f,C.c6g,C.c6r,C.c6d,C.c6e,C.c6J,C.c6I,C.c6M,C.c6v,C.c6y,C.c6z,C.cEU,C.cER,C.cEQ,C.cEP,C.bEC])
x(A.ah,[C.abf,C.Nv,C.aIT,C.aPb,C.a9_])
x(A.a9,[C.adV,C.ahK])
x(A.ab,[C.adW,C.aOv])})()
A.k4(b.typeUniverse,JSON.parse('{"adV":{"a9":[],"l":[]},"ahK":{"a9":[],"l":[]},"abf":{"ah":[],"l":[]},"Nv":{"ah":[],"l":[]},"aIT":{"ah":[],"l":[]},"aPb":{"ah":[],"l":[]},"adW":{"ab":["adV"]},"aOv":{"ab":["ahK"]},"a9_":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=A.ao
return{O:x("I<A>"),k:x("I<jL>"),t:x("I<a6<e,@>>"),F:x("I<l9>"),s:x("I<e>"),X:x("I<CS>"),p:x("I<l>"),b:x("I<rc>"),D:x("L<a6<e,@>>"),a:x("L<e>"),l:x("L<rc>"),j:x("L<@>"),P:x("a6<e,@>"),w:x("iA"),h:x("+itens,total(L<CS>,v)"),N:x("e"),_:x("CS"),d:x("S<lU>"),R:x("rc"),q:x("q6"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dIM=new A.z("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bN,B.H,null,null,null,null,null,null,null)
D.cMM=new A.y(B.hA,D.dIM,null)
D.aLg=new A.cK(B.w,null,null,D.cMM,null)
D.b_4=new A.M(16,10,8,0)
D.b0K=new A.M(24,0,24,60)
D.b0V=new A.M(24,18,24,40)
D.b10=new A.M(24,8,24,14)
D.dJW=new A.z("S\xfamulas",null,B.pk,null,null,null,null,null,null,null,null)
D.dN_=new A.z("Vinculantes, STF, STJ, TST, TSE e STM",null,B.hg,null,null,null,B.u,null,1,null,null)
D.bRf=x([D.dJW,D.dN_],y.p)
D.aTt=new A.e4(B.C,B.d,B.e,B.n,null,B.i,null,0,D.bRf,null)
D.b2t=new A.aP(1,B.Q,D.aTt,null)
D.dIR=new A.z("Filtros",null,B.pk,null,null,null,null,null,null,null,null)
D.b2X=new A.aP(1,B.Q,D.dIR,null)
D.dHq=new A.z("Mais cole\xe7\xf5es",null,B.pk,null,null,null,null,null,null,null,null)
D.b30=new A.aP(1,B.Q,D.dHq,null)
D.a0e=new A.hj(24,null,null,null,null,B.f,null,null,null)
D.a0i=new A.U(B.cn,24,B.am,null,null,null)
D.a0n=new A.U(B.LJ,null,B.f,null,null,null)
D.bf7=new A.U(B.kF,40,B.a_,null,null,null)
D.bH9=x([B.o8,B.am],y.O)
D.bAi=new A.aX(B.ab,B.aH,B.S,D.bH9,null,null)
D.e7f=new C.lU("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.dS,"STF",F.abG,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.e7a=new C.lU("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e2,"STF",F.m5,"S\xfamulas do STF","STF","cf88",736,B.am)
D.e76=new C.lU("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c5,"STJ",F.m5,"S\xfamulas do STJ","STJ","cpc",676,B.aP)
D.e79=new C.lU("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.hD,"TST",F.m5,"S\xfamulas do TST","TST","clt",463,B.ey)
D.e7d=new C.lU("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.lQ,"TSE",F.m5,"S\xfamulas do TSE","TSE","ce",73,B.jG)
D.e7e=new C.lU("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.M4,"STM",F.m5,"S\xfamulas do STM","STM","cpm",18,B.q_)
D.e7b=new C.lU("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.cn,null,B.t,"","","default",0,B.am)
D.e77=new C.lU("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.cn,null,B.t,"","","default",0,B.am)
D.e7c=new C.lU("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bT,null,B.t,"","","default",0,B.am)
D.e74=new C.lU("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bT,null,B.t,"","","default",0,B.am)
D.e78=new C.lU("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",E.LY,null,B.t,"","","default",0,B.am)
D.e75=new C.lU("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",E.LY,null,B.t,"","","default",0,B.am)
D.a48=x([D.e7f,D.e7a,D.e76,D.e79,D.e7d,D.e7e,D.e7b,D.e77,D.e7c,D.e74,D.e78,D.e75],A.ao("I<lU>"))
D.bKv=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.dSY=new A.z("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bN,B.H,null,null,null,null,null,null,null)
D.cNl=new A.y(B.hA,D.dSY,null)
D.aLb=new A.cK(B.w,null,null,D.cNl,null)
D.dkk=new A.VH(D.aLb,!1,null)
D.dFd=new A.z("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dlo=new A.ek(D.dFd,null,null,null,null,null,null,null,null,null,null,null,null,B.a2,!1,null,null,null,B.r,null)
D.dmC=new C.a9_("STF",null)
D.dmD=new C.a9_("STJ",null)
D.dus=new A.n(!0,B.a_,null,null,null,null,12.5,B.W,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duv=new A.n(!0,B.f,null,null,null,null,24,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duS=new A.n(!0,B.am,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dx_=new A.n(!0,B.am,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asU=new A.n(!0,B.fe,null,null,null,null,11,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDd=new A.n(!0,B.f,null,null,null,null,16,B.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dFV=new A.z("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.dIe=new A.z("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.dLO=new A.z("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bD,B.H,null,null,null,null,null,null,null)
D.dMr=new A.z("S\xfamulas",null,B.zE,null,null,null,B.u,null,1,null,null)
D.dPL=new A.z("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.dQ5=new A.z("Confira a conex\xe3o e tente de novo.",null,B.bN,B.H,null,null,null,null,null,null,null)
D.dQZ=new A.z("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.dRk=new A.z("Ramo do Direito",null,E.rH,null,null,null,null,null,null,null,null)
D.dSk=new A.z("Artigos relacionados",null,E.rH,null,null,null,null,null,null,null,null)
D.dSy=new A.z("Situa\xe7\xe3o",null,E.rH,null,null,null,null,null,null,null,null)
D.dTc=new A.z("N\xe3o consegui carregar as s\xfamulas agora.",null,B.RL,B.H,null,null,null,null,null,null,null)
D.e3w=new A.K("voltar-topo-sumulas",A.ao("K<e>"))
D.e6J=new C.abf(null,null,null)})()};
(a=>{a["y32R78waexI99gv3MbthKU5BF0E="]=a.current})($__dart_deferred_initializers__);