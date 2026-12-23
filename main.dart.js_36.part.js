((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,E,C={
j9(d){var x=d==null?null:B.b.u(J.a1(d))
return x==null?"":x},
dmA(d){var x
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
dIv(d){var x
switch(d){case"vigente":x=B.bp
break
case"cancelada":x=B.eE
break
case"alterada":x=B.bm
break
case"superada":x=B.hn
break
case"parcialmente_cancelada":x=B.bV
break
case"pendente_publicacao":x=B.dk
break
default:x=B.a_
break}return x},
e3s(d){return C.e3r(d)},
e3r(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.O(d),l=m.h(d,"artigos_relacionados"),k=C.j9(m.h(d,"tribunal")),j=C.j9(m.h(d,"tipo")).length===0?"sumula":C.j9(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.aa(i):A.bm(C.j9(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.aa(x):A.bm(C.j9(x),null)
w=C.j9(m.h(d,"titulo"))
v=C.j9(m.h(d,"enunciado"))
u=C.j9(m.h(d,n)).length===0?"vigente":C.j9(m.h(d,n))
t=C.j9(m.h(d,"observacao"))
s=C.j9(m.h(d,"data_publicacao"))
r=C.j9(m.h(d,"referencia"))
q=C.j9(m.h(d,"fonte_url"))
p=C.j9(m.h(d,"orgao"))
m=C.j9(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bv(l,C.eiU(),y.N).bF(0,new C.bzy())
o=A.B(o,o.$ti.i("G.E"))}else o=B.t
return new C.CR(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dtV(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.ah("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.ah("tipo",B.c.gP(w))
else if(v>1)x=x.jU("tipo",w)
if(h.length!==0)x=x.ah("situacao",h)
if(g.length!==0)x=x.ah("ramo",g)
u=B.b.u(e)
if(u.length!==0){t=A.bm(u,null)
if(t!=null){v=A.m(t)
x=x.nl("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a8(u,"%"," ")
v=A.a8(v,","," ")
v=A.a8(v,"("," ")
v=A.a8(v,")"," ")
s=B.b.u(A.a8(v,"*"," "))
if(s.length!==0)x=x.nl("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
akP(d,e,f,g,h,i,j){var x=0,w=A.k(y.h),v,u,t,s,r,q,p
var $async$akP=A.f(function(k,l){if(k===1)return A.h(l,w)
for(;;)switch(x){case 0:r=$.bb().b
r===$&&A.d()
u=C.dtV(r.a6("sumulas").aO(0,"id"),d,e,g,h,i,j).lD(0,B.mJ).aQ(0,B.eV)
x=3
return A.b(u,$async$akP)
case 3:t=l
r=C.dtV(r.a6("sumulas").aO(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cq(0,"tribunal",!0).cq(0,"tipo",!0).z6(0,"numero",!0,!1).z6(0,"numero_proposta",!0,!1).nn(f,f+50-1).aQ(0,B.eV)
q=J
p=y.j
x=4
return A.b(r,$async$akP)
case 4:r=q.dg(p.a(l),y.P)
u=A.H(r).i("a2<aO.E,CR>")
s=A.B(new A.a2(r,C.eiT(),u),u.i("ap.E"))
v=new A.aKj(s,A.dQ(J.dTx(t)))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$akP,w)},
ddw(d){var x=0,w=A.k(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ddw=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:k=$.bb().b
k===$&&A.d()
u=A.aw(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dtV(k.a6("sumulas").aO(0,"ramo"),"",d,"","","","").nn(r,q-1).aQ(0,B.eV)
j=J
i=t
x=6
return A.b(p,$async$ddw)
case 6:o=j.dg(i.a(f),s)
for(p=A.H(o),n=new A.aY(o,o.gD(o),p.i("aY<aO.E>")),p=p.i("aO.E");n.t();){m=n.d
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
return A.j($async$ddw,w)},
Zz(d){var x=0,w=A.k(y.l),v,u,t
var $async$Zz=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&A.d()
u=new C.d9Q(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cT(d,"STF")?"STF":"STJ"),$async$Zz)
case 11:u=t.bv(f,new C.d9N(),y.R)
u=A.B(u,u.$ti.i("ap.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cT(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$Zz)
case 12:u=t.bv(f,new C.d9O(),y.R)
u=A.B(u,u.$ti.i("ap.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cT(d,"STF")?"STF":"STJ"),$async$Zz)
case 13:u=t.bv(f,new C.d9P(),y.R)
u=A.B(u,u.$ti.i("ap.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zz,w)},
dtq(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dkR
break A}if("PRONTAS_STJ"===w){x=D.dkS
break A}if("TESES_STF"===w){x=B.aqp
break A}if("TESES_STJ"===w){x=B.aqq
break A}x=B.b.S(w,"SUMULAS")
if(x){x=new C.aOz(e,"",null)
break A}x=new C.ahm(e,"",null)
break A}x=A.bC(new C.d98(x),null,y.z)
A.ag(d,!1).aF(x)},
dHZ(d){var x=y.d,w=A.B(new A.S(D.a3K,new C.d9c(),x),x.i("G.E"))
A.d_(B.v,null,new C.d9d(w,d),null,d,!0,!0,!0,B.yA,null,!1,!1,y.H)},
dJn(d,e){var x=null,w=B.v.j(0.7),v=A.o(16),u=A.a3(B.f.j(0.12),1),t=A.o(16),s=A.af(d.e,d.Q,x,x,x,26),r=A.c(d.b,x,1,B.u,x,x,B.mi,x,x,x),q=d.z,p=d.c,o=y.p
return A.p(x,A.ar(!1,t,!0,new A.y(B.ht,A.F(A.a([new A.a0(48,48,s,x),B.V,A.R(A.u(A.a([r,B.ch,A.c(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.u,x,x,B.fX,x,x,x)],o),B.n,x,B.ah,B.e,0,B.i),1),B.O,B.kA],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,B.w5,new A.q(w,x,u,v,x,x,B.k),x,x,x,B.bW,x,x,x,x)},
ee0(d){return A.d_(B.v,null,new C.df1(d),null,d,!0,!0,!0,B.yA,null,!1,!1,y.H)},
e3R(){return new C.Nh(null)},
CR:function CR(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bzy:function bzy(){},
r7:function r7(d,e,f){this.a=d
this.b=e
this.c=f},
lO:function lO(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d9Q:function d9Q(d){this.a=d},
d9N:function d9N(){},
d9O:function d9O(){},
d9P:function d9P(){},
d98:function d98(d){this.a=d},
d9c:function d9c(){},
d9d:function d9d(d,e){this.a=d
this.b=e},
d9b:function d9b(d,e){this.a=d
this.b=e},
d99:function d99(d){this.a=d},
d9a:function d9a(d,e,f){this.a=d
this.b=e
this.c=f},
aaS:function aaS(d,e,f){this.c=d
this.d=e
this.a=f},
bO4:function bO4(){},
bO5:function bO5(d,e,f){this.a=d
this.b=e
this.c=f},
df1:function df1(d){this.a=d},
df0:function df0(d){this.a=d},
deY:function deY(d){this.a=d},
deZ:function deZ(d){this.a=d},
df_:function df_(d,e){this.a=d
this.b=e},
Nh:function Nh(d){this.a=d},
bD2:function bD2(d){this.a=d},
aIk:function aIk(d,e){this.c=d
this.a=e},
cbx:function cbx(d){this.a=d},
aOz:function aOz(d,e,f){this.c=d
this.d=e
this.a=f},
adx:function adx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ady:function ady(d,e,f,g){var _=this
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
c5P:function c5P(d){this.a=d},
c5w:function c5w(d,e){this.a=d
this.b=e},
c5H:function c5H(d){this.a=d},
c5I:function c5I(d,e){this.a=d
this.b=e},
c5J:function c5J(d,e){this.a=d
this.b=e},
c5E:function c5E(d){this.a=d},
c5F:function c5F(d,e){this.a=d
this.b=e},
c5G:function c5G(d,e){this.a=d
this.b=e},
c5D:function c5D(d){this.a=d},
c5v:function c5v(d){this.a=d},
c5u:function c5u(d){this.a=d},
c5o:function c5o(d,e){this.a=d
this.b=e},
c5n:function c5n(){},
c5p:function c5p(d){this.a=d},
c5q:function c5q(d,e){this.a=d
this.b=e},
c5l:function c5l(d){this.a=d},
c5m:function c5m(){},
c5r:function c5r(d,e,f){this.a=d
this.b=e
this.c=f},
c5j:function c5j(d,e){this.a=d
this.b=e},
c5k:function c5k(){},
c5s:function c5s(d,e){this.a=d
this.b=e},
c5h:function c5h(d){this.a=d},
c5i:function c5i(){},
c5t:function c5t(d,e,f){this.a=d
this.b=e
this.c=f},
c5f:function c5f(d,e){this.a=d
this.b=e},
c5g:function c5g(){},
c5L:function c5L(d){this.a=d},
c5M:function c5M(d){this.a=d},
c5K:function c5K(){},
c5N:function c5N(d){this.a=d},
c5O:function c5O(d){this.a=d},
c5y:function c5y(d){this.a=d},
c5z:function c5z(d){this.a=d},
c5x:function c5x(d,e){this.a=d
this.b=e},
c5C:function c5C(d,e){this.a=d
this.b=e},
c5A:function c5A(d,e){this.a=d
this.b=e},
c5B:function c5B(d){this.a=d},
ahm:function ahm(d,e,f){this.c=d
this.d=e
this.a=f},
aNW:function aNW(){var _=this
_.e=_.d=$
_.c=_.a=null},
cDM:function cDM(d){this.a=d},
cDL:function cDL(d,e){this.a=d
this.b=e},
cDN:function cDN(d){this.a=d},
cDI:function cDI(d){this.a=d},
cDH:function cDH(d){this.a=d},
cDJ:function cDJ(d){this.a=d},
cDK:function cDK(d){this.a=d},
cDG:function cDG(d,e){this.a=d
this.b=e},
cDF:function cDF(d){this.a=d},
a8C:function a8C(d,e){this.c=d
this.a=e},
bDN:function bDN(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[10]
E=c[42]
C=a.updateHolder(c[9],C)
D=c[41]
F=c[43]
C.CR.prototype={
gpB(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=B.b.u("S\xfamula Vinculante "+A.m(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=B.b.u("PSV "+A.m(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=B.b.u("S\xfamula "+A.m(x==null?"":x)+" do "+w.a)
break}return x}}
C.r7.prototype={}
C.lO.prototype={}
C.aaS.prototype={
B(d){var x,w,v,u=null,t=A.a5(d,B.Y,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gR(D.a3K),w=new A.j4(x,new C.bO4());w.t();){v=x.gC(0)
s.push(C.dJn(v,new C.bO5(this,v,d)))}return A.bw(!0,u,s,this.c,u,new A.M(t,12,t,32),u,u,B.C,!1)}}
C.Nh.prototype={
B(d){var x=null
return A.bT(A.hd(A.a([A.aS(x,x,x,x,D.a00,x,x,new C.bD2(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.Q,x,x,x,x,D.a_S,x,x,x,D.dKE,64),B.Q,D.e4Q,x,x,x,x)}}
C.aIk.prototype={
B(d){var x,w,v,u,t=null,s=y.w,r=A.a5(d,B.Y,s).w
s=A.a5(d,B.bj,s).w
x=this.c
w=x.Q
v=y.O
u=y.p
return A.p(t,new A.aI(B.R,t,B.Z,B.r,A.a([A.cI(0,new A.a1_(x.y,r.a.a>=1024,t),t),A.cI(0,new A.ct(new A.q(t,t,t,t,t,new A.aX(B.ab,B.aH,B.S,A.a([A.aG(w,B.A,0.62).j(0.94),A.aG(w,B.A,0.42).j(0.74),w.j(0.3)],v),t,t),B.k),B.aP,t,t),t),A.b7(0,new A.ct(new A.q(t,t,t,t,t,new A.aX(B.aW,B.b4,B.S,A.a([w.j(0),w.j(0.88)],v),t,t),B.k),B.aP,t,t),120,t,0,0,t,t),A.cf(!1,new A.y(B.Yn,A.u(A.a([A.F(A.a([A.aS(t,t,t,t,B.kC,t,t,new C.cbx(d),t,t,t,"Voltar",t)],u),B.j,t,B.d,B.e,0,t,t),B.bs,new A.a0(260,t,A.u(A.a([A.c(x.x.toUpperCase(),t,t,t,t,t,B.arT,t,t,t),B.as,A.c(x.w.toUpperCase(),t,t,t,t,t,A.a6(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,14,t,t,B.W,t,1.25,!0,t,0.6,t,t,t,t,t,t),t,t,t),B.as,A.c(""+x.z+" s\xfamulas \xb7 "+x.c,t,2,B.u,t,t,A.a6(t,t,B.f.j(0.8),t,t,t,t,t,t,t,t,11,t,t,t,t,1.3,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.n,t,B.d,B.e,0,B.i),t)],u),B.n,t,B.d,B.e,0,B.i),t),B.U,!0)],u),t),B.X,t,t,B.w8,t,250+s.r.b,t,t,t,t,t,t)}}
C.aOz.prototype={
B(d){var x=null,w=this.c
return A.bT(x,B.Q,new C.adx(w,this.d,new C.aIk(w,x),x),x,x,x,x)}}
C.adx.prototype={
N(){var x=null
return new C.ady(new A.eS(0,!0,x,x,x,A.a([],y.F),$.aD()),A.kd(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.ady.prototype={
gAw(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cJ(new A.eb(x,B.dD,B.cn),$.aD())}return w},
gawD(){return B.b.u(this.gAw().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a0(){var x=this
x.a4()
x.d.af(0,new C.c5P(x))
x.oQ()
x.Xh()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gAw()
w.a3$=$.aD()
w.Z$=0
x.f.p()
x.a7()},
Xh(){var x=0,w=A.k(y.H),v=1,u=[],t=this,s,r,q
var $async$Xh=A.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.ddw(t.a.c),$async$Xh)
case 6:s=e
if(t.c!=null)t.l(new C.c5w(t,s))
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
return A.j($async$Xh,w)},
oQ(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$oQ=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.c5H(s))
u=4
p=s.a.c
o=s.gAw().a.a
n=s.ax
x=7
return A.b(C.akP(o,p,0,s.ay,n,"",""),$async$oQ)
case 7:r=e
if(s.c==null||!J.x(l,s.at)){x=1
break}s.l(new C.c5I(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.V(k)
if(s.c==null||!J.x(l,s.at)){x=1
break}s.l(new C.c5J(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$oQ,w)},
OE(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$OE=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.ao(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.c5E(s))
u=4
o=s.a.c
n=J.ao(s.w)
m=s.gAw().a.a
l=s.ax
x=7
return A.b(C.akP(m,o,n,s.ay,l,"",""),$async$OE)
case 7:q=e
if(s.c==null||!J.x(r,s.at)){x=1
break}s.l(new C.c5F(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.V(j)
if(s.c==null||!J.x(r,s.at)){x=1
break}s.l(new C.c5G(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$OE,w)},
azD(){var x=this
x.gAw().cC(0,B.ci)
x.l(new C.c5D(x))
x.oQ()},
b3u(){var x=this.c
x.toString
A.d_(B.v,null,new C.c5v(this),null,x,!0,!0,!0,B.yA,null,!1,!1,y.H)},
B(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.a5(d,B.Y,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new A.d8(u.a.e,t))
x=u.gAw()
w=A.a6(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.aS(t,t,t,t,B.Ml,t,t,new C.c5L(u),t,t,t,"Limpar busca",t)
v=A.R(A.cK(t,B.t,!1,t,!0,B.r,t,A.cO(),x,t,t,t,t,t,2,A.e5(t,new A.c1(4,A.o(999),B.x),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.v,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,B.ug,t,t,t,t,t,t,v,t,t,t,t,t,t),B.E,!0,t,t,!0,t,!1,u.f,B.aJ,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.c5M(u),t,new C.c5N(u),t,!1,t,t,!1,t,!0,t,B.ar,t,t,t,t,t,t,t,t,t,t,t,B.bD,!0,B.af,t,B.aU,t,B.vt,t,t),1)
x=q?B.aj.j(0.28):B.v
w=A.a3(q?B.aj:B.a1,1)
n.push(new A.d8(new A.y(new A.M(r,14,r,10),A.F(A.a([v,B.O,A.bt(t,!0,t,A.ar(!1,t,!0,A.p(t,A.af(B.LE,q?B.eT:B.f,t,t,t,22),B.h,t,t,new A.q(x,t,w,t,t,t,B.ac),t,48,t,t,t,t,t,48),B.aq,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb3t(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.R(A.c(x,t,t,t,t,t,B.arW,t,t,t),1)],o)
if(u.gawD())x.push(A.dk(D.dNY,t,t,t,u.gbs6(),t,t))
n.push(new A.d8(new A.y(new A.M(r,4,r,8),A.F(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bed(r))
n=A.UG(A.o7(t,B.r,p,B.E,B.bO,B.fx,t,!1,t,t,B.C,n),t,u.gadw())
x=u.a.c.Q
return new A.aI(B.R,t,B.Z,B.r,A.a([n,A.AQ("sumulas-vade",x,320,new C.c5O(u),t,s,p),A.R_(D.e1E,x,24,p)],o),t)},
Zu(d,e,f){var x=null,w=A.c(d,x,x,x,x,x,x,x,x,x)
return new A.y(B.kq,A.k7(x,B.v,x,w,x,A.a6(x,x,e?E.VK:B.f,x,x,x,x,x,x,x,x,13,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),new C.c5y(f),e,B.eT,new A.bc(A.o(999),B.x),!1,B.bk),x)},
bed(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.am(18,18)
x.push(A.p(t,t,B.h,t,t,new A.q(B.v,t,t,new A.az(v,v,v,v),t,t,B.k),t,84,t,B.bW,t,t,t,t))}return new A.iN(new A.M(d,0,d,0),new A.pK(A.axM(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bG(u.w))return A.GR(A.aU(new A.y(B.hW,A.u(A.a([D.bek,B.y,D.dRo,B.M,D.dOi,B.J,A.cm(B.cV,t,u.gadw(),t)],y.p),B.j,t,B.d,B.F,0,B.i),t),t,t,t),!1)
if(J.bG(u.w))return D.diB
x=J.ao(u.w)
v=J.ao(u.w)<u.y||u.as!=null?1:0
return new A.iN(new A.M(d,0,d,70),new A.pK(new A.nE(new C.c5z(u),x+v,!0,!0,!0,0,A.vC(),t),t),t)},
bbp(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.dIv(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.m(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gpB()
u=C.dmA(l)
t=B.v.j(0.7)
s=A.o(16)
r=A.a3(B.f.j(0.12),1)
q=A.o(16)
p=A.o(12)
o=y.p
p=A.p(m,A.u(A.a([A.dt(B.w,new A.y(B.tN,A.c(x,m,1,m,m,m,D.dBq,m,m,m),m),B.h,B.b1),B.aN,A.c(w,m,1,m,m,m,A.a6(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.D,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.ah,B.e,0,B.i),B.h,m,m,new A.q(m,m,m,p,m,D.bzw,B.k),m,48,m,m,m,m,m,48)
w=A.td(B.c3,m,m,2,B.u,m,m,!0,m,A.bu(A.a([A.bu(m,m,m,m,m,m,m,m,m,B.fY,d.gpB()),B.Qz,A.bu(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dsG,m),B.af,m,m,B.aS,B.bA)
l=A.a([C.dmA(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gP(n))
return A.bt(m,!0,m,A.p(m,A.ar(!1,q,!0,new A.y(B.ht,A.F(A.a([p,B.V,A.R(A.u(A.a([w,B.ad,A.c(B.c.a5(l," \xb7 "),m,1,B.u,m,m,A.a6(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.D,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.ah,B.e,0,B.i),1),B.O,B.kA],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.c5x(this,d),m,m,m,m,m,m,m),B.h,m,B.w5,new A.q(t,m,r,s,m,m,B.k),m,m,m,B.bW,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a7,m)},
adx(d,e){var x=null,w=e.j(0.14),v=A.o(999)
return A.p(x,A.c(d,x,x,x,x,x,A.a6(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.q(w,x,x,v,x,x,B.k),x,x,x,x,B.h6,x,x,x)},
bfB(d){var x=this.c
x.toString
A.d_(B.v,null,new C.c5C(this,d),null,x,!0,!0,!0,B.nd,null,!1,!1,y.H)},
ZG(d,e){var x=null
return new A.y(B.eW,A.u(A.a([A.c(d.toUpperCase(),x,x,x,x,x,D.ask,x,x,x),B.ad,A.jI(e,x,A.a6(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.ahm.prototype={
N(){return new C.aNW()}}
C.aNW.prototype={
B(d){var x,w=this,v=null,u=A.hd(v,B.Q,v,v,v,v,D.a_S,v,v,v,A.c(w.a.c.b,v,1,B.u,v,v,B.asE,v,v,v),64),t=A.a6(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cK(v,B.t,!1,v,!0,B.r,v,A.cO(),v,v,v,v,v,v,2,A.e5(v,new A.c1(4,A.o(999),B.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,B.ug,v,v,v,v,v,v,v,v,v,v,v,v,v),B.E,!0,v,v,!0,v,!1,v,B.aJ,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cDM(w),v,v,v,!1,v,v,!1,v,!0,v,B.ar,v,v,v,v,v,v,v,v,v,v,v,B.bD,!0,B.af,v,B.aU,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.Zz(w.a.c.a)
return A.bT(u,B.Q,A.u(A.a([new A.y(D.b0b,t,v),A.R(A.yv(new C.cDN(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v,v)}}
C.a8C.prototype={
B(d){return new A.kL("Pesquisas prontas "+this.c,A.dw0(),new C.bDN(this),null)}}
var z=a.updateTypes(["r7(a4<e,@>)","D(lO)","ac<~>()","~()","~(lO)","l(E,h3<K<r7>>)","D(r7)","Hi()","e(a_?)","CR(a4<e,@>)"])
C.bzy.prototype={
$1(d){return d.length!==0},
$S:2}
C.d9Q.prototype={
aSq(d,e,f,g,h,i){var x=0,w=A.k(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.f(function(j,a0){if(j===1)return A.h(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a6(d).aO(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.ah(g,i):o).cq(0,h,f).nn(p,n-1).aQ(0,B.eV),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dg(a0,t)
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
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aSq(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1965}
C.d9N.prototype={
$1(d){var x=J.O(d),w=C.j9(x.h(d,"titulo")),v=C.j9(x.h(d,"assunto")).length===0?C.j9(x.h(d,"ramo")):C.j9(x.h(d,"assunto"))
return new C.r7(w,v,C.j9(x.h(d,"ramo")))},
$S:z+0}
C.d9O.prototype={
$1(d){var x="destaque",w=J.O(d),v=C.j9(w.h(d,"tema")).length===0?"Informativo "+A.m(w.h(d,"edicao")):C.j9(w.h(d,"tema")),u=C.j9(w.h(d,x)).length===0?C.j9(w.h(d,"inteiro_teor")):C.j9(w.h(d,x))
return new C.r7(v,u,"Edi\xe7\xe3o "+A.m(w.h(d,"edicao"))+" \xb7 "+C.j9(w.h(d,"ramo_direito")))},
$S:z+0}
C.d9P.prototype={
$1(d){var x=J.O(d),w=A.m(x.h(d,"edicao")),v=C.j9(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.r7("Edi\xe7\xe3o "+w+", "+v,A.m(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.j9(x.h(d,"ramo")))},
$S:z+0}
C.d98.prototype={
$1(d){return this.a},
$S:19}
C.d9c.prototype={
$1(d){return!B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.d9d.prototype={
$1(d){return A.apE(new C.d9b(this.a,this.b),!1,0.82,0.96,0.25)},
$S:242}
C.d9b.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aU(A.p(s,s,B.h,s,s,new A.q(B.f.j(0.35),s,s,A.o(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.J,A.F(A.a([D.a_W,B.ai,D.b2c,A.aS(s,s,s,s,B.eL,s,s,new C.d99(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.y],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
r.push(C.dJn(t,new C.d9a(d,v,t)))}return A.bw(!0,s,r,e,s,B.mT,s,s,B.C,!1)},
$S:495}
C.d99.prototype={
$0(){return A.ag(this.a,!1).cr()},
$S:0}
C.d9a.prototype={
$0(){A.ag(this.a,!1).cr()
C.dtq(this.b,this.c)},
$S:0}
C.bO4.prototype={
$1(d){return B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.bO5.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dtq(this.c,w)},
$S:0}
C.df1.prototype={
$1(d){return A.apE(new C.df0(this.a),!1,0.72,0.96,0.5)},
$S:242}
C.df0.prototype={
$2(d,e){var x=null,w=y.p
return A.cf(!0,A.u(A.a([B.y,A.aU(A.p(x,x,B.h,x,x,new A.q(B.f.j(0.35),x,x,A.o(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.y(D.aZf,A.F(A.a([D.a_W,B.ai,D.b1E,A.aS(x,x,x,x,D.a00,x,x,new C.deY(d),x,x,x,"Mais cole\xe7\xf5es",x),A.aS(x,x,x,x,B.eL,x,x,new C.deZ(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.R(new C.aaS(e,new C.df_(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.U,!1)},
$S:1966}
C.deY.prototype={
$0(){return C.dHZ(this.a)},
$S:0}
C.deZ.prototype={
$0(){return A.ag(this.a,!1).cr()},
$S:0}
C.df_.prototype={
$1(d){A.ag(this.a,!1).cr()
C.dtq(this.b,d)},
$S:z+4}
C.bD2.prototype={
$0(){return C.dHZ(this.a)},
$S:0}
C.cbx.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
C.c5P.prototype={
$0(){var x=this.a,w=B.c.gd0(x.d.f)
if(Math.max(w.gjC()-w.geR(),0)<700)x.OE()},
$S:0}
C.c5w.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.c5H.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.c5I.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.c5J.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.c5E.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.c5F.prototype={
$0(){var x=this.a,w=A.B(x.w,y._),v=w
w=this.b
J.em(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.c5G.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.c5D.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.c5v.prototype={
$1(d){return new A.kE(new C.c5u(this.a),null)},
$S:102}
C.c5u.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aU(A.p(t,t,B.h,t,t,new A.q(B.f.j(0.35),t,t,A.o(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b28],r),p=this.a
if(p.gawD())q.push(A.dk(D.dGq,t,t,t,new C.c5o(p,e),t,t))
q.push(A.aS(t,t,t,t,B.eL,t,t,new C.c5p(d),t,t,t,"Fechar",t))
q=A.F(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.Zu("Todas",p.ax.length===0,new C.c5q(p,e))],r)
for(w=0;w<6;++w){v=D.bJH[w]
x.push(p.Zu(C.dmA(v),p.ax===v,new C.c5r(p,v,e)))}s=A.a([s,B.J,q,B.M,D.dQK,B.a0,A.ck(B.aB,x,B.aL,t,8,8)],r)
if(J.cp(p.x)){q=A.a([p.Zu("Todos",p.ay.length===0,new C.c5s(p,e))],r)
for(x=J.ah(p.x);x.t();){u=x.gC(x)
q.push(p.Zu(u,p.ay===u,new C.c5t(p,u,e)))}B.c.v(s,A.a([B.aF,D.dPx,B.a0,A.ck(B.aB,q,B.aL,t,8,8)],r))}return A.cf(!0,A.dG(A.u(s,B.n,t,B.d,B.e,0,B.i),t,B.E,t,B.mT,t,t,!1,B.C),B.U,!0)},
$S:205}
C.c5o.prototype={
$0(){this.a.azD()
this.b.$1(new C.c5n())},
$S:0}
C.c5n.prototype={
$0(){},
$S:0}
C.c5p.prototype={
$0(){return A.ag(this.a,!1).cr()},
$S:0}
C.c5q.prototype={
$0(){var x=this.a
x.l(new C.c5l(x))
this.b.$1(new C.c5m())
x.oQ()},
$S:0}
C.c5l.prototype={
$0(){return this.a.ax=""},
$S:0}
C.c5m.prototype={
$0(){},
$S:0}
C.c5r.prototype={
$0(){var x=this.a
x.l(new C.c5j(x,this.b))
this.c.$1(new C.c5k())
x.oQ()},
$S:0}
C.c5j.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.c5k.prototype={
$0(){},
$S:0}
C.c5s.prototype={
$0(){var x=this.a
x.l(new C.c5h(x))
this.b.$1(new C.c5i())
x.oQ()},
$S:0}
C.c5h.prototype={
$0(){return this.a.ay=""},
$S:0}
C.c5i.prototype={
$0(){},
$S:0}
C.c5t.prototype={
$0(){var x=this.a
x.l(new C.c5f(x,this.b))
this.c.$1(new C.c5g())
x.oQ()},
$S:0}
C.c5f.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c5g.prototype={
$0(){},
$S:0}
C.c5L.prototype={
$0(){var x=this.a
x.gAw().cC(0,B.ci)
x.oQ()},
$S:0}
C.c5M.prototype={
$1(d){var x,w=this.a
w.l(new C.c5K())
x=w.r
if(x!=null)x.T(0)
w.r=A.cx(B.q4,w.gadw())},
$S:4}
C.c5K.prototype={
$0(){},
$S:0}
C.c5N.prototype={
$1(d){return this.a.oQ()},
$S:4}
C.c5O.prototype={
$0(){var x=this.a
return A.xz(x.d,x.f)},
$S:0}
C.c5y.prototype={
$1(d){return this.a.$0()},
$S:7}
C.c5z.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.ao(w.w))return new A.y(B.BC,A.aU(w.as!=null?A.cm(D.dPb,x,w.gbtN(),x):B.Ar,x,x,x),x)
return w.bbp(J.w(w.w,e))},
$S:23}
C.c5x.prototype={
$0(){return this.a.bfB(this.b)},
$S:0}
C.c5C.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.a5(d,B.Y,y.w).w,p=A.aU(A.p(r,r,B.h,r,r,new A.q(B.f.j(0.35),r,r,A.o(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.adx(n.a,B.eT),o.adx(C.dmA(m),C.dIv(m))],l)
x=n.as
if(x.length!==0)m.push(o.adx(x,B.bc))
p=A.a([p,B.bR,A.ck(B.aB,m,B.aL,r,6,6),B.y,A.c(n.gpB(),r,r,r,r,r,D.dsJ,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.as,A.c(m,r,r,r,r,r,D.dt5,r,r,r)],l))
p.push(B.bR)
p.push(A.jI(n.f,r,A.a6(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.a9,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
t=B.bV.j(0.14)
s=new A.am(999,999)
x.push(A.p(r,A.c(u,r,r,r,r,r,new A.n(!0,B.bV,r,r,r,r,11,B.D,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.q(t,r,r,new A.az(s,s,s,s),r,r,B.k),r,r,r,r,B.h6,r,r,r))}B.c.v(p,A.a([B.cT,D.dQw,B.M,A.ck(B.aB,x,B.aL,r,6,6)],l))}p.push(B.cT)
m=n.w
if(m.length!==0)p.push(o.ZG("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.ZG("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.ZG("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.ZG("Refer\xeancia",m))
p.push(B.y)
o=A.a([A.d4(B.M8,r,B.asV,new C.c5A(n,d),r)],l)
if(n.z.length!==0)o.push(A.eQ(B.CM,r,D.dE8,new C.c5B(n),r))
p.push(A.ck(B.aB,o,B.aL,r,10,10))
return A.cf(!0,new A.a0(r,q.a.b*0.86,A.bw(!0,r,p,r,r,D.b05,r,r,B.C,!1),r),B.U,!0)},
$S:38}
C.c5A.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.mR(new A.lu(u.gpB()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.X(y.q).f.aA(D.djF)
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.c5B.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=A.j2(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.hp(u,B.dA,null),$async$$0)
case 4:case 3:return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cDM.prototype={
$1(d){var x=this.a
return x.l(new C.cDL(x,d))},
$S:4}
C.cDL.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cDN.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.ty){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.am(18,18)
x.push(A.p(s,s,B.h,s,s,new A.q(B.v,s,s,new A.az(v,v,v,v),s,s,B.k),s,96,s,B.bx,s,s,s,s))}return A.bw(!0,s,x,s,s,B.ks,s,s,B.C,!1)}if(e.c!=null)return A.aU(new A.y(B.hW,A.u(A.a([D.dK0,B.an,A.cm(B.cV,s,new C.cDI(this.a),s)],y.p),B.j,s,B.d,B.F,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.u(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.cB(v,new C.cDJ(x.toLowerCase()))
t=A.B(x,x.$ti.i("G.E"))
x=t.length
if(x===0)return D.aKh
return A.l_(!0,s,s,new C.cDK(t),x,s,s,s,D.b_V,s,s,B.C,!1)},
$S:z+5}
C.cDI.prototype={
$0(){var x=this.a
return x.l(new C.cDH(x))},
$S:0}
C.cDH.prototype={
$0(){var x=this.a
return x.d=C.Zz(x.a.c.a)},
$S:0}
C.cDJ.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cDK.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.o(18),u=A.o(18),t=A.a3(B.a1,1),s=y.p,r=A.a([A.c(w.a,x,x,x,x,x,E.rx,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.ad,A.c(q,x,x,x,x,x,D.dve,x,x,x)],s))
r.push(B.M)
r.push(A.c(w.b,x,3,B.u,x,x,A.a6(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.a9,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.ar(!1,v,!0,A.p(x,A.u(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.q(B.v,x,t,u,x,x,B.k),x,x,x,B.bx,B.eI,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cDG(d,w),x,x,x,x,x,x,x)},
$S:371}
C.cDG.prototype={
$0(){return A.d_(B.v,null,new C.cDF(this.b),null,this.a,!0,!0,!0,B.nd,null,!1,!1,y.H)},
$S:0}
C.cDF.prototype={
$1(d){var x=null,w=this.a
return new A.a0(x,A.a5(d,B.Y,y.w).w.a.b*0.82,A.bw(!0,x,A.a([A.c(w.c,x,x,x,x,x,D.ask,x,x,x),B.M,A.c(w.a,x,x,x,x,x,B.zl,x,x,x),B.J,A.jI(w.b,x,A.a6(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.a9,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,B.YC,x,x,B.C,!1),x)},
$S:167}
C.bDN.prototype={
$0(){A.lf("jurisprudencia_profunda")
return G.e3V(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eiU","j9",8)
x(C,"eiT","e3s",9)
var v
w(v=C.ady.prototype,"gadw","oQ",2)
w(v,"gbtN","OE",2)
w(v,"gbs6","azD",3)
w(v,"gb3t","b3u",3)})();(function inheritance(){var x=a.inheritMany
x(A.a_,[C.CR,C.r7,C.lO])
x(A.js,[C.bzy,C.d9Q,C.d9N,C.d9O,C.d9P,C.d98,C.d9c,C.d9d,C.bO4,C.df1,C.df_,C.c5v,C.c5M,C.c5N,C.c5y,C.c5C,C.cDM,C.cDJ,C.cDF])
x(A.m6,[C.d9b,C.df0,C.c5u,C.c5z,C.cDN,C.cDK])
x(A.kS,[C.d99,C.d9a,C.bO5,C.deY,C.deZ,C.bD2,C.cbx,C.c5P,C.c5w,C.c5H,C.c5I,C.c5J,C.c5E,C.c5F,C.c5G,C.c5D,C.c5o,C.c5n,C.c5p,C.c5q,C.c5l,C.c5m,C.c5r,C.c5j,C.c5k,C.c5s,C.c5h,C.c5i,C.c5t,C.c5f,C.c5g,C.c5L,C.c5K,C.c5O,C.c5x,C.c5A,C.c5B,C.cDL,C.cDI,C.cDH,C.cDG,C.bDN])
x(A.ai,[C.aaS,C.Nh,C.aIk,C.aOz,C.a8C])
x(A.a9,[C.adx,C.ahm])
x(A.ab,[C.ady,C.aNW])})()
A.lR(b.typeUniverse,JSON.parse('{"adx":{"a9":[],"l":[]},"ahm":{"a9":[],"l":[]},"aaS":{"ai":[],"l":[]},"Nh":{"ai":[],"l":[]},"aIk":{"ai":[],"l":[]},"aOz":{"ai":[],"l":[]},"ady":{"ab":["adx"]},"aNW":{"ab":["ahm"]},"a8C":{"ai":[],"l":[]}}'))
var y=(function rtii(){var x=A.aq
return{O:x("I<A>"),k:x("I<jG>"),t:x("I<a4<e,@>>"),F:x("I<l6>"),s:x("I<e>"),X:x("I<CR>"),p:x("I<l>"),b:x("I<r7>"),D:x("K<a4<e,@>>"),a:x("K<e>"),l:x("K<r7>"),j:x("K<@>"),P:x("a4<e,@>"),w:x("jd"),h:x("+itens,total(K<CR>,v)"),N:x("e"),_:x("CR"),d:x("S<lO>"),R:x("r7"),q:x("rd"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dGY=new A.z("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.cLf=new A.y(B.hW,D.dGY,null)
D.aKh=new A.cL(B.w,null,null,D.cLf,null)
D.aZf=new A.M(16,10,8,0)
D.b_V=new A.M(24,0,24,60)
D.b05=new A.M(24,18,24,40)
D.b0b=new A.M(24,8,24,14)
D.dI7=new A.z("S\xfamulas",null,B.p9,null,null,null,null,null,null,null,null)
D.dLc=new A.z("Vinculantes, STF, STJ, TST, TSE e STM",null,B.fX,null,null,null,B.u,null,1,null,null)
D.bQp=x([D.dI7,D.dLc],y.p)
D.aSF=new A.e2(B.C,B.d,B.e,B.n,null,B.i,null,0,D.bQp,null)
D.b1E=new A.aP(1,B.P,D.aSF,null)
D.dH2=new A.z("Filtros",null,B.p9,null,null,null,null,null,null,null,null)
D.b28=new A.aP(1,B.P,D.dH2,null)
D.dFD=new A.z("Mais cole\xe7\xf5es",null,B.p9,null,null,null,null,null,null,null,null)
D.b2c=new A.aP(1,B.P,D.dFD,null)
D.a_S=new A.hj(24,null,null,null,null,B.f,null,null,null)
D.a_W=new A.U(B.cB,24,B.aj,null,null,null)
D.a00=new A.U(B.Lu,null,B.f,null,null,null)
D.bek=new A.U(B.kw,40,B.a_,null,null,null)
D.bGm=x([B.nY,B.aj],y.O)
D.bzw=new A.aX(B.ab,B.aH,B.S,D.bGm,null,null)
D.e5m=new C.lO("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.dZ,"STF",F.abh,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.e5h=new C.lO("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e9,"STF",F.m1,"S\xfamulas do STF","STF","cf88",736,B.aj)
D.e5d=new C.lO("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.ca,"STJ",F.m1,"S\xfamulas do STJ","STJ","cpc",676,B.aZ)
D.e5g=new C.lO("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.hZ,"TST",F.m1,"S\xfamulas do TST","TST","clt",463,B.et)
D.e5k=new C.lO("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.lL,"TSE",F.m1,"S\xfamulas do TSE","TSE","ce",73,B.jz)
D.e5l=new C.lO("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.LQ,"STM",F.m1,"S\xfamulas do STM","STM","cpm",18,B.pO)
D.e5i=new C.lO("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.cB,null,B.t,"","","default",0,B.aj)
D.e5e=new C.lO("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.cB,null,B.t,"","","default",0,B.aj)
D.e5j=new C.lO("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bU,null,B.t,"","","default",0,B.aj)
D.e5b=new C.lO("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bU,null,B.t,"","","default",0,B.aj)
D.e5f=new C.lO("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",E.LI,null,B.t,"","","default",0,B.aj)
D.e5c=new C.lO("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",E.LI,null,B.t,"","","default",0,B.aj)
D.a3K=x([D.e5m,D.e5h,D.e5d,D.e5g,D.e5k,D.e5l,D.e5i,D.e5e,D.e5j,D.e5b,D.e5f,D.e5c],A.aq("I<lO>"))
D.bJH=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.dR9=new A.z("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.cLQ=new A.y(B.hW,D.dR9,null)
D.aKc=new A.cL(B.w,null,null,D.cLQ,null)
D.diB=new A.Vp(D.aKc,!1,null)
D.dDr=new A.z("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.djF=new A.ek(D.dDr,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dkR=new C.a8C("STF",null)
D.dkS=new C.a8C("STJ",null)
D.dsG=new A.n(!0,B.a_,null,null,null,null,12.5,B.W,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsJ=new A.n(!0,B.f,null,null,null,null,24,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dt5=new A.n(!0,B.aj,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dve=new A.n(!0,B.aj,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ask=new A.n(!0,B.eT,null,null,null,null,11,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBq=new A.n(!0,B.f,null,null,null,null,16,B.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dE8=new A.z("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.dGq=new A.z("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.dK0=new A.z("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bD,B.I,null,null,null,null,null,null,null)
D.dKE=new A.z("S\xfamulas",null,B.ar8,null,null,null,B.u,null,1,null,null)
D.dNY=new A.z("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.dOi=new A.z("Confira a conex\xe3o e tente de novo.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.dPb=new A.z("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.dPx=new A.z("Ramo do Direito",null,E.rx,null,null,null,null,null,null,null,null)
D.dQw=new A.z("Artigos relacionados",null,E.rx,null,null,null,null,null,null,null,null)
D.dQK=new A.z("Situa\xe7\xe3o",null,E.rx,null,null,null,null,null,null,null,null)
D.dRo=new A.z("N\xe3o consegui carregar as s\xfamulas agora.",null,B.Ro,B.I,null,null,null,null,null,null,null)
D.e1E=new A.L("voltar-topo-sumulas",A.aq("L<e>"))
D.e4Q=new C.aaS(null,null,null)})()};
(a=>{a["WKVLCSGptaCQhUn+O9NbsB8H704="]=a.current})($__dart_deferred_initializers__);