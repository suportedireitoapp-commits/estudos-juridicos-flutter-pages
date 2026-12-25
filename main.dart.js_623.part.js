((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,B={
ayY(d){var w
switch(d.a){case 0:w="Google Play"
break
case 1:w="App Store"
break
case 2:w="Asaas"
break
case 3:w="Premium vital\xedcio"
break
case 4:w="Acesso administrativo"
break
case 5:w="Conta Estudos Jur\xeddicos"
break
case 6:w="Teste de 3 dias"
break
case 7:w="Sem assinatura"
break
default:w=null}return w},
JQ(){$.aDV=$.aDU=$.dRM=$.bIg=$.bIm=$.aDX=$.dRN=$.bIl=$.aDW=null},
e3P(d){if($.aDW===d)return
B.JQ()
$.aDW=d},
w9:function w9(d,e){this.a=d
this.b=e},
mT:function mT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
E5:function E5(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.as=n
_.at=o},
tN:function tN(d,e,f){this.a=d
this.b=e
this.c=f},
qv:function qv(d,e,f){this.a=d
this.b=e
this.c=f},
NY:function NY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
JP:function JP(){},
bIv:function bIv(d,e){this.a=d
this.b=e},
bIw:function bIw(d){this.a=d},
bIo:function bIo(){},
bIn:function bIn(){},
bIp:function bIp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIq:function bIq(d){this.a=d},
bIj:function bIj(d){this.a=d},
bIh:function bIh(d,e,f){this.a=d
this.b=e
this.c=f},
bIi:function bIi(){},
bIk:function bIk(){},
bIs:function bIs(d,e){this.a=d
this.b=e},
bIt:function bIt(){},
bIu:function bIu(){},
bIr:function bIr(d,e){this.a=d
this.b=e},
bIx:function bIx(d){this.a=d},
bIy:function bIy(){},
dKN(d){return C.b.q(d==null?"":d).toLowerCase()},
CC(d,e,f,g){return B.eQp(d,e,f,g)},
eQp(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$CC=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$CC)
case 9:w=1
break
case 8:n=$.b_().b
n===$&&A.f()
q=n
n=q.gaM().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.cS().c4()
m=x.z
w=10
return A.b(q.h1("registrar_evento_funil_assinatura_estudos",A.a5(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aF(0,C.ug),$async$CC)
case 10:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a1(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CC,v)},
b_n(){var w=0,v=A.l(x.H),u
var $async$b_n=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:u=$.b_().b
u===$&&A.f()
w=2
return A.b(u.gaM().th(C.Sw,C.wa),$async$b_n)
case 2:return A.j(null,v)}})
return A.k($async$b_n,v)}},D
J=c[1]
A=c[0]
C=c[2]
F=c[199]
E=c[574]
G=c[205]
B=a.updateHolder(c[190],B)
D=c[589]
B.w9.prototype={
R(){return"OrigemAssinatura."+this.b}}
B.mT.prototype={
gSS(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaTL(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
gapG(){var w,v=this,u=v.d,t=C.b.q(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gSS()||v.gaTL()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.GW||u===D.GV||u===D.rG}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hS)return"Premium Vital\xedcio"
if(w===D.io)return u
if(w===D.kR)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gc_7(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hS)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.io)return"Premium liberado para a conta administrativa."
if(w===D.kR)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.ayY(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.ayY(w)+"."
return"Ativa via "+B.ayY(w)+"."},
gaVW(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hS)return"VITAL\xcdCIO"
if(w===D.kR)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.io)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.E5.prototype={
gEO(){var w=C.b.q(this.c)
return w.length!==0?w:C.c.gN(this.b.split("@"))},
gapO(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.tN.prototype={}
B.qv.prototype={
gaq(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(C.b.k(t,"anual")||C.b.k(t,"year"))return"Premium Anual"
if(C.b.k(t,"mensal")||C.b.k(t,"month"))return"Premium Mensal"
if(C.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gb0S(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.NY.prototype={}
B.JP.prototype={
gnT(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
gqB(){var w=this.gnT()
if(w==null)w=null
else{w=w.gaM().e.a
w=w==null?null:w.r}return w},
r5(){var w,v,u,t,s=this.gqB()
if(this.gnT()==null||s==null)return A.dt(null,x.F)
w=s.a
B.e3P(w)
if($.bIl!=null){v=$.dRN
v=v!=null&&new A.aL(Date.now(),0,!1).d1(v).a<45e6}else v=!1
if(v)return A.dt($.bIl,x.F)
u=$.aDX
if(u!=null&&$.bIm===w)return u
t=$.aDX=new B.bIv(this,s).$0()
$.bIm=w
A.Oo(t.fi(new B.bIw(t)),x.F)
return t},
a2l(){var w=0,v=A.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a2l=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gnT()
a7=r.gqB()
if(a6==null||a7==null){u=D.dyM
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.c6J[o]
t=7
w=10
return A.b(a6.a0("profiles").aD(0,p).a9("id",a7.a).eD(),$async$a2l)
case 10:q=b0
w=5
break
t=2
w=9
break
case 7:t=6
a8=s.pop()
q=null
w=9
break
case 6:w=2
break
case 9:case 4:++o
w=3
break
case 5:m=a7.c
if(m==null)m=C.bH
l=new B.bIo()
k=q
if(J.aq(l.$1(k==null?null:J.w(k,"display_name")))!==0){k=q
j=l.$1(k==null?null:J.w(k,"display_name"))}else{k=q
if(J.aq(l.$1(k==null?null:J.w(k,"nome")))!==0){k=q
k=l.$1(k==null?null:J.w(k,"nome"))
j=k}else{k=J.P(m)
k=J.aq(l.$1(k.h(m,"display_name")))!==0?l.$1(k.h(m,"display_name")):l.$1(k.h(m,"full_name"))
j=k}}k=q
if(J.aq(l.$1(k==null?null:J.w(k,"avatar_url")))!==0){k=q
i=l.$1(k==null?null:J.w(k,"avatar_url"))}else{k=J.P(m)
i=J.aq(l.$1(k.h(m,"avatar_url")))!==0?l.$1(k.h(m,"avatar_url")):l.$1(k.h(m,"picture"))}k=q
h=k==null?null:J.w(k,"perfil_tipos")
k=a7.z
if(k==null){k=q
k=l.$1(k==null?null:J.w(k,"email"))}g=i.length===0?null:i
f=a7.Q
f=f==null?null:f.length!==0
if(f===!0)f=a7.Q
else{f=J.P(m)
f=J.aq(l.$1(f.h(m,"phone")))===0?null:l.$1(f.h(m,"phone"))}e=J.w(a7.b,"provider")
e=e==null?null:J.a3(e)
if(e==null)e="email"
d=a7.ax
a0=A.en(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.en(a1)}if(x.j.b(h)){a2=J.bB(h,new B.bIn(),x.N)
a2=A.G(a2,a2.$ti.i("at.E"))}else a2=C.t
a3=q
if(J.aq(l.$1(a3==null?null:J.w(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.w(a3,"perfil_contexto"))}a4=q
if(J.aq(l.$1(a4==null?null:J.w(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.w(a4,"categoria_perfil"))}a4=q
a4=G.dWQ(a4==null?null:J.w(a4,"is_premium"))
a5=q
if(J.aq(l.$1(a5==null?null:J.w(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.w(a5,"plano"))}u=new A.Y(new B.E5(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a2l,v)},
T2(d){var w,v,u,t,s,r,q,p=this.gqB()
if(this.gnT()==null||p==null)return A.dt(D.JQ,x.n)
w=p.a
B.e3P(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bIg!=null)if($.aDV===s){w=$.dRM
w=w!=null&&new A.aL(Date.now(),0,!1).d1(w).a<45e6}if(w)return A.dt($.bIg,x.n)
r=$.aDU
if(r!=null&&$.aDV===s)return r
q=$.aDU=new B.bIp(this,d,p,s).$0()
$.aDV=s
A.Oo(q.fi(new B.bIq(q)),x.n)
return q},
Bm(d){return this.bdj(d)},
bdj(a6){var w=0,v=A.l(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Bm=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)A:switch(w){case 0:a3=r.gnT()
a4=r.gqB()
if(a3==null||a4==null){u=D.JQ
w=1
break}if(!A.ve(a4.z))o=A.ve(a6==null?null:a6.b)
else o=!0
if(o){q=new A.aL(Date.now(),0,!1)
u=new B.mT(!0,"anual",D.io,"SUBSCRIPTION_STATE_ACTIVE",A.dg(A.cH(q)+1,A.cA(q),A.d9(q),0,0,0),q)
w=1
break}o=a6==null
n=o?null:a6.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aL(Date.now(),0,!1).cS().c4()
l=new B.bIh(a3,a4,q)
k=new B.bIi()
p=C.bk
t=4
w=7
return A.b(a3.a0("assinaturas").aD(0,"plano, status, expires_at").a9("user_id",a4.a).j3("status",D.cA6).jO("expires_at.is.null,expires_at.gt."+A.n(q)).cc(0,"expires_at",!1).bB(10),$async$Bm)
case 7:p=a8
t=2
w=6
break
case 4:t=3
a5=s.pop()
p=C.bk
w=6
break
case 3:w=2
break
case 6:i=new B.bIk()
for(n=J.aj(p);n.t();){h=n.gC(n)
g=J.P(h)
f=g.h(h,"plano")
f=f==null?null:J.a3(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a3(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.GW)
w=1
break A}}if(m){u=new B.bIj(a6).$0()
w=1
break}w=8
return A.b(A.eD(A.a([l.$3("play_subscriptions","product_id, status, expires_at",E.Pe),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",E.PC)],x.o),!1,x.h),$async$Bm)
case 8:e=a8
n=J.P(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.GV)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.rG)
w=1
break}for(n=J.aj(p);n.t();){h=n.gC(n)
g=J.P(h)
f=g.h(h,"plano")
f=f==null?null:J.a3(f)
if(f==null)f=""
if(A.ds(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a3(o)
h=g.h(h,"status")
u=new B.mT(!0,o,D.hS,h==null?null:J.a3(h),null,null)
w=1
break A}}if(J.cf(p)){u=k.$3(J.eK(p),"plano",D.GW)
w=1
break}n=o?null:a6.as
if(n!==!0)n=F.ede(o?null:a6.at)
else n=!0
if(n){u=new B.mT(!0,o?null:a6.at,D.de7,"active",null,null)
w=1
break}w=9
return A.b(r.a4e(a4.a),$async$Bm)
case 9:a1=a8
if(a1!=null){u=a1
w=1
break}w=10
return A.b(r.a4d(a4.a),$async$Bm)
case 10:a2=a8
if(a2!=null){u=a2
w=1
break}u=D.JQ
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bm,v)},
a4e(d){return this.bQF(d)},
bQF(d){var w=0,v=A.l(x.O),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a4e=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gnT()
if(k==null){u=null
w=1
break}t=4
w=7
return A.b(k.a0("assinatura_trials_estudos").aD(0,"plano_codigo, status, iniciado_em, expira_em").a9("user_id",d).eD().aF(0,C.xX),$async$a4e)
case 7:q=f
if(q==null){u=null
w=1
break}m=J.w(q,"status")
m=m==null?null:J.a3(m)
if(m==null)m=""
p=m.toLowerCase()
m=J.w(q,"expira_em")
m=m==null?null:J.a3(m)
o=A.en(m==null?"":m)
if(!J.A(p,"ativo")||o==null||!o.iB(new A.aL(Date.now(),0,!1))){u=null
w=1
break}m=J.w(q,"iniciado_em")
m=m==null?null:J.a3(m)
n=A.en(m==null?"":m)
B.CC("iniciou_teste",null,n,"trial_3_dias")
m=J.w(q,"plano_codigo")
m=m==null?null:J.a3(m)
if(m==null)m="trial_3_dias"
u=new B.mT(!0,m,D.kR,"active",o,n)
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a4e,v)},
a4d(d){return this.bQE(d)},
bQE(a0){var w=0,v=A.l(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a4d=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bm(),$async$a4d)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bh(J.w(r.a,q))
if(p==null)continue
o=C.S.bx(0,p,null)
if(!j.b(o))continue
h=J.w(o,"expiresAt")
h=h==null?null:J.a3(h)
n=A.en(h==null?"":h)
if(n!=null){h=n
g=new A.aL(Date.now(),0,!1)
f=h.a
if(f<=g.gdY())h=f===g.gdY()&&h.b>g.gj8()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.w(o,"startedAt")
l=l==null?null:J.a3(l)
m=A.en(l==null?"":l)
B.CC("iniciou_teste",null,m,"trial_3_dias")
u=new B.mT(!0,"trial_3_dias",D.kR,"active",n,m)
w=1
break A}t=2
w=6
break
case 4:t=3
d=s.pop()
w=6
break
case 3:w=2
break
case 6:u=null
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a4d,v)},
a7K(){var w=0,v=A.l(x.f),u,t=this,s,r,q,p,o
var $async$a7K=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.gnT()
o=t.gqB()
if(p==null||o==null){u=D.FD
w=1
break}s=new B.bIs(p,o)
w=3
return A.b(A.eD(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a7K)
case 3:r=e
s=J.P(r)
q=A.G(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.b9(q,new B.bIu())
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a7K,v)},
a6W(d,e){return this.c08(d,e)},
c08(d,e){var w=0,v=A.l(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a6W=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=t.gnT()
k=t.gqB()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.ah(new A.aL(Date.now(),0,!1).d1(j).a,864e8)
if(l==null||k==null){u=new B.NY(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bIr(l,k)
w=3
return A.b(A.eD(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a6W)
case 3:q=g
r=s<1?1:s
p=J.P(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.NY(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6W,v)},
ro(d){return this.aZ1(d)},
aZ1(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$ro=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gnT()
q=u.gqB()
if(r==null||q==null)throw A.y(A.aS("Entre na conta primeiro."))
t=C.b.q(d)
if(t.length===0)throw A.y(A.aS("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaM().Aq(A.aF7(A.a5(["display_name",t],s,s),null)),$async$ro)
case 2:s=x.z
w=3
return A.b(r.a0("profiles").dk(0,A.a5(["display_name",t],s,s)).a9("id",q.a),$async$ro)
case 3:B.JQ()
return A.j(null,v)}})
return A.k($async$ro,v)},
FB(d,e){return this.aYY(d,e)},
aYY(d,e){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$FB=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:j=t.gnT()
i=t.gqB()
if(j==null||i==null)throw A.y(A.aS("Entre na conta primeiro."))
s=d.length
if(s===0||s>5242880)throw A.y(A.aS("Escolha uma imagem de ate 5 MB."))
r=A.a6(e.toLowerCase(),".","")
switch(r){case"png":s="image/png"
break
case"webp":s="image/webp"
break
default:s="image/jpeg"
break}q=i.a
p=q+"/foto-"+Date.now()+"."+r
o=j.ay
o===$&&A.f()
w=3
return A.b(o.a0("avatars").aaR(p,new Uint8Array(A.jb(d)),new A.avr(!0,s)),$async$FB)
case 3:o=o.a0("avatars")
n=o.aBX(p)
m="object"
l=A.d6(o.a+"/"+m+"/public/"+n,0,null)
k=l.n(0)
s=x.z
w=4
return A.b(j.a0("profiles").dk(0,A.a5(["avatar_url",k],s,s)).a9("id",q),$async$FB)
case 4:q=x.N
w=5
return A.b(j.gaM().Aq(A.aF7(A.a5(["avatar_url",k],q,q),null)),$async$FB)
case 5:B.JQ()
u=k
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$FB,v)},
X8(d){return this.aYT(d)},
aYT(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$X8=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gnT()
q=u.gqB()
if(r==null||q==null)throw A.y(A.aS("Entre na conta primeiro."))
t=new A.eL(new A.R(D.adJ,new B.bIx(d),x.t),new B.bIy(),x.i).a3(0," + ")
s=x.z
w=2
return A.b(r.a0("profiles").dk(0,A.a5(["perfil_tipos",d,"perfil_contexto",t],s,s)).a9("id",q.a),$async$X8)
case 2:B.JQ()
return A.j(null,v)}})
return A.k($async$X8,v)},
Ms(){var w=0,v=A.l(x.H)
var $async$Ms=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.JQ()
w=2
return A.b(B.b_n(),$async$Ms)
case 2:B.JQ()
return A.j(null,v)}})
return A.k($async$Ms,v)},
Ki(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Ki=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=u.gnT()
if(q==null||u.gqB()==null)throw A.y(A.aS("Entre na conta primeiro."))
t=q.gaM().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.f()
if(s==null)r=null
else{r=x.N
r=A.a5(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.c3k("excluir-conta",r),$async$Ki)
case 2:if(e.b>=400)throw A.y(A.aS("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.JQ()
w=3
return A.b(q.gaM().th(C.Sw,C.wa),$async$Ki)
case 3:B.JQ()
return A.j(null,v)}})
return A.k($async$Ki,v)},
a5y(d){return this.bVH(d)},
bVH(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a5y=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.gnT()
l=s.gqB()
if(m==null||l==null)throw A.y(A.aS("Entre na conta primeiro."))
if(!d.gapG()||d.c!==D.GW)throw A.y(A.aS("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.f()
w=6
return A.b(q.qX("cancelar-assinatura",A.a5(["action","cancelar-renovacao","plano",d.b,"email",B.dKN(l.z)],x.N,x.T)),$async$a5y)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a1(k) instanceof A.vM)throw A.y(A.aS(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.P(o)
q=J.A(q.h(o,"success"),!0)||J.A(q.h(o,"canceled"),!0)||J.A(q.h(o,"cancelled"),!0)||J.A(q.h(o,"status"),"canceled")||J.A(q.h(o,"status"),"cancelled")||J.A(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aS(y.d))
B.JQ()
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a5y,v)}}
var z=a.updateTypes(["a9<E5?>()","a9<mT>()","mT()","mT(V<c,@>,c,w9)","a9<L<qv>>(c)","qv(V<c,@>)","o(qv,qv)","C(tN)","c(tN)"])
B.bIv.prototype={
$0(){var w=0,v=A.l(x.F),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a2l(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aDW===t.b.a){$.bIl=r
$.dRN=new A.aL(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+0}
B.bIw.prototype={
$0(){if($.aDX===this.a)$.bIm=$.aDX=null},
$S:11}
B.bIo.prototype={
$1(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
$S:101}
B.bIn.prototype={
$1(d){return J.a3(d)},
$S:24}
B.bIp.prototype={
$0(){var w=0,v=A.l(x.n),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.Bm(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aDW===t.c.a){$.bIg=s
$.dRM=new A.aL(Date.now(),0,!1)
$.aDV=t.d}u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+1}
B.bIq.prototype={
$0(){if($.aDU===this.a)$.aDU=null},
$S:11}
B.bIj.prototype={
$0(){var w=this.a
return new B.mT(!0,w==null?null:w.at,D.hS,"active",null,null)},
$S:z+2}
B.bIh.prototype={
aXa(d,e,f){var w=0,v=A.l(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).aD(0,e).a9("user_id",r.b.a).j3("status",f).jO("expires_at.is.null,expires_at.gt."+r.c).cc(0,"expires_at",!1).bB(1),$async$$3)
case 7:q=h
p=J.bF(q)?null:J.eK(q)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$3,v)},
$3(d,e,f){return this.aXa(d,e,f)},
$S:1424}
B.bIi.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.P(d),q=r.h(d,e)
q=q==null?u:J.a3(q)
w=r.h(d,"status")
w=w==null?u:J.a3(w)
v=r.h(d,t)==null?u:A.en(J.a3(r.h(d,t)))
return new B.mT(!0,q,f,w,v,r.h(d,s)==null?u:A.en(J.a3(r.h(d,s))))},
$S:z+3}
B.bIk.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bIs.prototype={
aXc(d){var w=0,v=A.l(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).aD(0,"product_id, status, expires_at, created_at").a9("user_id",r.b.a).cc(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bB(q,new B.bIt(),x.s)
p=A.G(p,p.$ti.i("at.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.FD
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aXc(d)},
$S:z+4}
B.bIt.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.P(d),r=s.h(d,"product_id")
r=r==null?null:J.a3(r)
w=s.h(d,"status")
w=w==null?null:J.a3(w)
v=s.h(d,u)==null?null:A.en(J.a3(s.h(d,u)))
if(s.h(d,t)!=null)A.en(J.a3(s.h(d,t)))
return new B.qv(r,w,v)},
$S:z+5}
B.bIu.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.dg(1970,1,1,0,0,0)
w=d.c
return v.ab(0,w==null?A.dg(1970,1,1,0,0,0):w)},
$S:z+6}
B.bIr.prototype={
aXb(d){var w=0,v=A.l(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).aD(0,"id").a9("user_id",r.b.a).lO(0,C.ng),$async$$1)
case 7:q=f
p=q.b
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=0
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aXb(d)},
$S:1425}
B.bIx.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bIy.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.w9,A.fk)
v(A.Q,[B.mT,B.E5,B.tN,B.qv,B.NY,B.JP])
v(A.ck,[B.bIv,B.bIw,B.bIp,B.bIq,B.bIj])
v(A.c0,[B.bIo,B.bIn,B.bIh,B.bIi,B.bIk,B.bIs,B.bIt,B.bIr,B.bIx,B.bIy])
w(B.bIu,A.cK)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.K
return{n:w("mT"),A:w("NY"),s:w("qv"),g:w("q<a9<L<qv>>>"),K:w("q<a9<o>>"),o:w("q<a9<V<c,@>?>>"),f:w("L<qv>"),j:w("L<@>"),G:w("V<@,@>"),i:w("eL<tN,c>"),W:w("+(E5?,C)"),N:w("c"),t:w("R<tN>"),z:w("@"),S:w("o"),O:w("mT?"),h:w("V<c,@>?"),F:w("E5?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.de8=new B.w9(7,"nenhuma")
D.JQ=new B.mT(!1,null,D.de8,null,null,null)
D.io=new B.w9(4,"admin")
D.c6J=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.K("q<c>"))
D.FD=w([],A.K("q<qv>"))
D.cA6=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.K("q<@>"))
D.aE1=new B.tN("faculdade","Estudante de Direito",C.ch)
D.aE3=new B.tN("oab","Rumo \xe0 OAB",C.c_)
D.aE2=new B.tN("concurso","Concurseiro Jur\xeddico",C.e8)
D.aE0=new B.tN("advogado","Advogado(a)",C.ib)
D.adJ=w([D.aE1,D.aE3,D.aE2,D.aE0],A.K("q<tN>"))
D.GV=new B.w9(0,"play")
D.rG=new B.w9(1,"apple")
D.GW=new B.w9(2,"asaas")
D.hS=new B.w9(3,"vitalicio")
D.de7=new B.w9(5,"perfil")
D.kR=new B.w9(6,"trial")
D.dyM=new A.Y(null,!1)})();(function staticFields(){$.aDW=null
$.bIl=null
$.dRN=null
$.aDX=null
$.bIm=null
$.bIg=null
$.dRM=null
$.aDU=null
$.aDV=null})()};
(a=>{a["HWbok3Sh4fenyte6Jq2XKl1AG4o="]=a.current})($__dart_deferred_initializers__);