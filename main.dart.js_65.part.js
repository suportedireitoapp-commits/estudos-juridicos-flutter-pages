((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
azb(d){var w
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
JR(){$.aE9=$.aE8=$.dSm=$.bIY=$.bJ3=$.aEb=$.dSn=$.bJ2=$.aEa=null},
e4s(d){if($.aEa===d)return
B.JR()
$.aEa=d},
w8:function w8(d,e){this.a=d
this.b=e},
mR:function mR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
E3:function E3(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
NZ:function NZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
JQ:function JQ(){},
bJc:function bJc(d,e){this.a=d
this.b=e},
bJd:function bJd(d){this.a=d},
bJ5:function bJ5(){},
bJ4:function bJ4(){},
bJ6:function bJ6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJ7:function bJ7(d){this.a=d},
bJ0:function bJ0(d){this.a=d},
bIZ:function bIZ(d,e,f){this.a=d
this.b=e
this.c=f},
bJ_:function bJ_(){},
bJ1:function bJ1(){},
bJ9:function bJ9(d,e){this.a=d
this.b=e},
bJa:function bJa(){},
bJb:function bJb(){},
bJ8:function bJ8(d,e){this.a=d
this.b=e},
bJe:function bJe(d){this.a=d},
bJf:function bJf(){},
dLl(d){return C.b.q(d==null?"":d).toLowerCase()},
CB(d,e,f,g){return B.eRi(d,e,f,g)},
eRi(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$CB=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$CB)
case 9:w=1
break
case 8:n=$.b_().b
n===$&&A.f()
q=n
n=q.gaL().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.cK().c4()
m=x.z
w=10
return A.b(q.h_("registrar_evento_funil_assinatura_estudos",A.a5(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aF(0,C.uj),$async$CB)
case 10:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a0(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CB,v)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[191],B)
D=c[592]
B.w8.prototype={
R(){return"OrigemAssinatura."+this.b}}
B.mR.prototype={
gSM(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaTE(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
gapy(){var w,v=this,u=v.d,t=C.b.q(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gSM()||v.gaTE()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.H4||u===D.H3||u===D.rH}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hT)return"Premium Vital\xedcio"
if(w===D.io)return u
if(w===D.kQ)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gbZY(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hT)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.io)return"Premium liberado para a conta administrativa."
if(w===D.kQ)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.azb(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.azb(w)+"."
return"Ativa via "+B.azb(w)+"."},
gaVP(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hT)return"VITAL\xcdCIO"
if(w===D.kQ)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.io)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.E3.prototype={
gEN(){var w=C.b.q(this.c)
return w.length!==0?w:C.c.gN(this.b.split("@"))},
gapG(){switch(this.f){case"google":var w="Conta Google"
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
gb0M(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.NZ.prototype={}
B.JQ.prototype={
gnR(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
gqB(){var w=this.gnR()
if(w==null)w=null
else{w=w.gaL().e.a
w=w==null?null:w.r}return w},
r6(){var w,v,u,t,s=this.gqB()
if(this.gnR()==null||s==null)return A.ds(null,x.F)
w=s.a
B.e4s(w)
if($.bJ2!=null){v=$.dSn
v=v!=null&&new A.aK(Date.now(),0,!1).cX(v).a<45e6}else v=!1
if(v)return A.ds($.bJ2,x.F)
u=$.aEb
if(u!=null&&$.bJ3===w)return u
t=$.aEb=new B.bJc(this,s).$0()
$.bJ3=w
A.Op(t.fj(new B.bJd(t)),x.F)
return t},
a2a(){var w=0,v=A.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a2a=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gnR()
a7=r.gqB()
if(a6==null||a7==null){u=D.dyc
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.c66[o]
t=7
w=10
return A.b(a6.a0("profiles").az(0,p).a9("id",a7.a).eq(),$async$a2a)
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
if(m==null)m=C.bI
l=new B.bJ5()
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
e=e==null?null:J.a1(e)
if(e==null)e="email"
d=a7.ax
a0=A.e6(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.e6(a1)}if(x.j.b(h)){a2=J.bB(h,new B.bJ4(),x.N)
a2=A.G(a2,a2.$ti.i("at.E"))}else a2=C.t
a3=q
if(J.aq(l.$1(a3==null?null:J.w(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.w(a3,"perfil_contexto"))}a4=q
if(J.aq(l.$1(a4==null?null:J.w(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.w(a4,"categoria_perfil"))}a4=q
a4=A.dOf(a4==null?null:J.w(a4,"is_premium"))
a5=q
if(J.aq(l.$1(a5==null?null:J.w(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.w(a5,"plano"))}u=new A.Y(new B.E3(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a2a,v)},
SX(d){var w,v,u,t,s,r,q,p=this.gqB()
if(this.gnR()==null||p==null)return A.ds(D.JY,x.n)
w=p.a
B.e4s(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bIY!=null)if($.aE9===s){w=$.dSm
w=w!=null&&new A.aK(Date.now(),0,!1).cX(w).a<45e6}if(w)return A.ds($.bIY,x.n)
r=$.aE8
if(r!=null&&$.aE9===s)return r
q=$.aE8=new B.bJ6(this,d,p,s).$0()
$.aE9=s
A.Op(q.fj(new B.bJ7(q)),x.n)
return q},
Bl(d){return this.bd7(d)},
bd7(a6){var w=0,v=A.l(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Bl=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)A:switch(w){case 0:a3=r.gnR()
a4=r.gqB()
if(a3==null||a4==null){u=D.JY
w=1
break}if(!A.tC(a4.z))o=A.tC(a6==null?null:a6.b)
else o=!0
if(o){q=new A.aK(Date.now(),0,!1)
u=new B.mR(!0,"anual",D.io,"SUBSCRIPTION_STATE_ACTIVE",A.dg(A.cH(q)+1,A.cB(q),A.d8(q),0,0,0),q)
w=1
break}o=a6==null
n=o?null:a6.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aK(Date.now(),0,!1).cK().c4()
l=new B.bIZ(a3,a4,q)
k=new B.bJ_()
p=C.bl
t=4
w=7
return A.b(a3.a0("assinaturas").az(0,"plano, status, expires_at").a9("user_id",a4.a).ih("status",D.czt).jv("expires_at.is.null,expires_at.gt."+A.n(q)).ce(0,"expires_at",!1).bA(10),$async$Bl)
case 7:p=a8
t=2
w=6
break
case 4:t=3
a5=s.pop()
p=C.bl
w=6
break
case 3:w=2
break
case 6:i=new B.bJ1()
for(n=J.aj(p);n.t();){h=n.gC(n)
g=J.P(h)
f=g.h(h,"plano")
f=f==null?null:J.a1(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a1(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.H4)
w=1
break A}}if(m){u=new B.bJ0(a6).$0()
w=1
break}w=8
return A.b(A.ey(A.a([l.$3("play_subscriptions","product_id, status, expires_at",C.Fe),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",C.Fv)],x.o),!1,x.h),$async$Bl)
case 8:e=a8
n=J.P(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.H3)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.rH)
w=1
break}for(n=J.aj(p);n.t();){h=n.gC(n)
g=J.P(h)
f=g.h(h,"plano")
f=f==null?null:J.a1(f)
if(f==null)f=""
if(A.dD(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a1(o)
h=g.h(h,"status")
u=new B.mR(!0,o,D.hT,h==null?null:J.a1(h),null,null)
w=1
break A}}if(J.cf(p)){u=k.$3(J.eK(p),"plano",D.H4)
w=1
break}n=o?null:a6.as
if(n!==!0)n=A.dWJ(o?null:a6.at)
else n=!0
if(n){u=new B.mR(!0,o?null:a6.at,D.ddx,"active",null,null)
w=1
break}w=9
return A.b(r.a45(a4.a),$async$Bl)
case 9:a1=a8
if(a1!=null){u=a1
w=1
break}w=10
return A.b(r.a44(a4.a),$async$Bl)
case 10:a2=a8
if(a2!=null){u=a2
w=1
break}u=D.JY
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bl,v)},
a45(d){return this.bQt(d)},
bQt(d){var w=0,v=A.l(x.O),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a45=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.gnR()
if(k==null){u=null
w=1
break}t=4
w=7
return A.b(k.a0("assinatura_trials_estudos").az(0,"plano_codigo, status, iniciado_em, expira_em").a9("user_id",d).eq().aF(0,C.y0),$async$a45)
case 7:q=f
if(q==null){u=null
w=1
break}m=J.w(q,"status")
m=m==null?null:J.a1(m)
if(m==null)m=""
p=m.toLowerCase()
m=J.w(q,"expira_em")
m=m==null?null:J.a1(m)
o=A.e6(m==null?"":m)
if(!J.B(p,"ativo")||o==null||!o.hm(new A.aK(Date.now(),0,!1))){u=null
w=1
break}m=J.w(q,"iniciado_em")
m=m==null?null:J.a1(m)
n=A.e6(m==null?"":m)
B.CB("iniciou_teste",null,n,"trial_3_dias")
m=J.w(q,"plano_codigo")
m=m==null?null:J.a1(m)
if(m==null)m="trial_3_dias"
u=new B.mR(!0,m,D.kQ,"active",o,n)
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
return A.k($async$a45,v)},
a44(d){return this.bQs(d)},
bQs(a0){var w=0,v=A.l(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a44=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a44)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bg(J.w(r.a,q))
if(p==null)continue
o=C.R.bu(0,p,null)
if(!j.b(o))continue
h=J.w(o,"expiresAt")
h=h==null?null:J.a1(h)
n=A.e6(h==null?"":h)
if(n!=null){h=n
g=new A.aK(Date.now(),0,!1)
f=h.a
if(f<=g.gdF())h=f===g.gdF()&&h.b>g.giD()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.w(o,"startedAt")
l=l==null?null:J.a1(l)
m=A.e6(l==null?"":l)
B.CB("iniciou_teste",null,m,"trial_3_dias")
u=new B.mR(!0,"trial_3_dias",D.kQ,"active",n,m)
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
return A.k($async$a44,v)},
a7F(){var w=0,v=A.l(x.f),u,t=this,s,r,q,p,o
var $async$a7F=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.gnR()
o=t.gqB()
if(p==null||o==null){u=D.FN
w=1
break}s=new B.bJ9(p,o)
w=3
return A.b(A.ey(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a7F)
case 3:r=e
s=J.P(r)
q=A.G(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.b9(q,new B.bJb())
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a7F,v)},
a6Q(d,e){return this.c_Z(d,e)},
c_Z(d,e){var w=0,v=A.l(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a6Q=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=t.gnR()
k=t.gqB()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.ah(new A.aK(Date.now(),0,!1).cX(j).a,864e8)
if(l==null||k==null){u=new B.NZ(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bJ8(l,k)
w=3
return A.b(A.ey(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a6Q)
case 3:q=g
r=s<1?1:s
p=J.P(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.NZ(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6Q,v)},
rp(d){return this.aYW(d)},
aYW(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$rp=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gnR()
q=u.gqB()
if(r==null||q==null)throw A.y(A.aS("Entre na conta primeiro."))
t=C.b.q(d)
if(t.length===0)throw A.y(A.aS("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaL().Aq(A.aFm(A.a5(["display_name",t],s,s),null)),$async$rp)
case 2:s=x.z
w=3
return A.b(r.a0("profiles").dj(0,A.a5(["display_name",t],s,s)).a9("id",q.a),$async$rp)
case 3:B.JR()
return A.j(null,v)}})
return A.k($async$rp,v)},
FA(d,e){return this.aYS(d,e)},
aYS(d,e){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$FA=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:j=t.gnR()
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
return A.b(o.a0("avatars").aaN(p,new Uint8Array(A.jc(d)),new A.avE(!0,s)),$async$FA)
case 3:o=o.a0("avatars")
n=o.aBR(p)
m="object"
l=A.d6(o.a+"/"+m+"/public/"+n,0,null)
k=l.n(0)
s=x.z
w=4
return A.b(j.a0("profiles").dj(0,A.a5(["avatar_url",k],s,s)).a9("id",q),$async$FA)
case 4:q=x.N
w=5
return A.b(j.gaL().Aq(A.aFm(A.a5(["avatar_url",k],q,q),null)),$async$FA)
case 5:B.JR()
u=k
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$FA,v)},
X1(d){return this.aYN(d)},
aYN(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$X1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gnR()
q=u.gqB()
if(r==null||q==null)throw A.y(A.aS("Entre na conta primeiro."))
t=new A.eL(new A.R(D.adM,new B.bJe(d),x.t),new B.bJf(),x.i).a3(0," + ")
s=x.z
w=2
return A.b(r.a0("profiles").dj(0,A.a5(["perfil_tipos",d,"perfil_contexto",t],s,s)).a9("id",q.a),$async$X1)
case 2:B.JR()
return A.j(null,v)}})
return A.k($async$X1,v)},
Mp(){var w=0,v=A.l(x.H)
var $async$Mp=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.JR()
w=2
return A.b(A.ar1(),$async$Mp)
case 2:B.JR()
return A.j(null,v)}})
return A.k($async$Mp,v)},
Kf(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Kf=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=u.gnR()
if(q==null||u.gqB()==null)throw A.y(A.aS("Entre na conta primeiro."))
t=q.gaL().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.f()
if(s==null)r=null
else{r=x.N
r=A.a5(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.c3a("excluir-conta",r),$async$Kf)
case 2:if(e.b>=400)throw A.y(A.aS("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.JR()
w=3
return A.b(q.gaL().th(C.SC,C.wd),$async$Kf)
case 3:B.JR()
return A.j(null,v)}})
return A.k($async$Kf,v)},
a5p(d){return this.bVw(d)},
bVw(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a5p=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.gnR()
l=s.gqB()
if(m==null||l==null)throw A.y(A.aS("Entre na conta primeiro."))
if(!d.gapy()||d.c!==D.H4)throw A.y(A.aS("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.f()
w=6
return A.b(q.qY("cancelar-assinatura",A.a5(["action","cancelar-renovacao","plano",d.b,"email",B.dLl(l.z)],x.N,x.T)),$async$a5p)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a0(k) instanceof A.vM)throw A.y(A.aS(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.P(o)
q=J.B(q.h(o,"success"),!0)||J.B(q.h(o,"canceled"),!0)||J.B(q.h(o,"cancelled"),!0)||J.B(q.h(o,"status"),"canceled")||J.B(q.h(o,"status"),"cancelled")||J.B(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aS(y.d))
B.JR()
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a5p,v)}}
var z=a.updateTypes(["a9<E3?>()","a9<mR>()","mR()","mR(V<c,@>,c,w8)","a9<L<qv>>(c)","qv(V<c,@>)","o(qv,qv)","A(tN)","c(tN)"])
B.bJc.prototype={
$0(){var w=0,v=A.l(x.F),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a2a(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aEa===t.b.a){$.bJ2=r
$.dSn=new A.aK(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+0}
B.bJd.prototype={
$0(){if($.aEb===this.a)$.bJ3=$.aEb=null},
$S:12}
B.bJ5.prototype={
$1(d){var w=d==null?null:C.b.q(J.a1(d))
return w==null?"":w},
$S:103}
B.bJ4.prototype={
$1(d){return J.a1(d)},
$S:24}
B.bJ6.prototype={
$0(){var w=0,v=A.l(x.n),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.Bl(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aEa===t.c.a){$.bIY=s
$.dSm=new A.aK(Date.now(),0,!1)
$.aE9=t.d}u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+1}
B.bJ7.prototype={
$0(){if($.aE8===this.a)$.aE8=null},
$S:12}
B.bJ0.prototype={
$0(){var w=this.a
return new B.mR(!0,w==null?null:w.at,D.hT,"active",null,null)},
$S:z+2}
B.bIZ.prototype={
aX3(d,e,f){var w=0,v=A.l(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).az(0,e).a9("user_id",r.b.a).ih("status",f).jv("expires_at.is.null,expires_at.gt."+r.c).ce(0,"expires_at",!1).bA(1),$async$$3)
case 7:q=h
p=J.bD(q)?null:J.eK(q)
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
$3(d,e,f){return this.aX3(d,e,f)},
$S:1431}
B.bJ_.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.P(d),q=r.h(d,e)
q=q==null?u:J.a1(q)
w=r.h(d,"status")
w=w==null?u:J.a1(w)
v=r.h(d,t)==null?u:A.e6(J.a1(r.h(d,t)))
return new B.mR(!0,q,f,w,v,r.h(d,s)==null?u:A.e6(J.a1(r.h(d,s))))},
$S:z+3}
B.bJ1.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bJ9.prototype={
aX5(d){var w=0,v=A.l(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).az(0,"product_id, status, expires_at, created_at").a9("user_id",r.b.a).ce(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bB(q,new B.bJa(),x.s)
p=A.G(p,p.$ti.i("at.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.FN
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aX5(d)},
$S:z+4}
B.bJa.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.P(d),r=s.h(d,"product_id")
r=r==null?null:J.a1(r)
w=s.h(d,"status")
w=w==null?null:J.a1(w)
v=s.h(d,u)==null?null:A.e6(J.a1(s.h(d,u)))
if(s.h(d,t)!=null)A.e6(J.a1(s.h(d,t)))
return new B.qv(r,w,v)},
$S:z+5}
B.bJb.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.dg(1970,1,1,0,0,0)
w=d.c
return v.ac(0,w==null?A.dg(1970,1,1,0,0,0):w)},
$S:z+6}
B.bJ8.prototype={
aX4(d){var w=0,v=A.l(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).az(0,"id").a9("user_id",r.b.a).lO(0,C.nl),$async$$1)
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
$1(d){return this.aX4(d)},
$S:1432}
B.bJe.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bJf.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.w8,A.fg)
v(A.Q,[B.mR,B.E3,B.tN,B.qv,B.NZ,B.JQ])
v(A.ck,[B.bJc,B.bJd,B.bJ6,B.bJ7,B.bJ0])
v(A.bY,[B.bJ5,B.bJ4,B.bIZ,B.bJ_,B.bJ1,B.bJ9,B.bJa,B.bJ8,B.bJe,B.bJf])
w(B.bJb,A.cK)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.K
return{n:w("mR"),A:w("NZ"),s:w("qv"),g:w("q<a9<L<qv>>>"),K:w("q<a9<o>>"),o:w("q<a9<V<c,@>?>>"),f:w("L<qv>"),j:w("L<@>"),G:w("V<@,@>"),i:w("eL<tN,c>"),W:w("+(E3?,A)"),N:w("c"),t:w("R<tN>"),z:w("@"),S:w("o"),O:w("mR?"),h:w("V<c,@>?"),F:w("E3?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.ddy=new B.w8(7,"nenhuma")
D.JY=new B.mR(!1,null,D.ddy,null,null,null)
D.io=new B.w8(4,"admin")
D.c66=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.K("q<c>"))
D.FN=w([],A.K("q<qv>"))
D.czt=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.K("q<@>"))
D.aDU=new B.tN("faculdade","Estudante de Direito",C.ck)
D.aDW=new B.tN("oab","Rumo \xe0 OAB",C.c1)
D.aDV=new B.tN("concurso","Concurseiro Jur\xeddico",C.e9)
D.aDT=new B.tN("advogado","Advogado(a)",C.ia)
D.adM=w([D.aDU,D.aDW,D.aDV,D.aDT],A.K("q<tN>"))
D.H3=new B.w8(0,"play")
D.rH=new B.w8(1,"apple")
D.H4=new B.w8(2,"asaas")
D.hT=new B.w8(3,"vitalicio")
D.ddx=new B.w8(5,"perfil")
D.kQ=new B.w8(6,"trial")
D.dyc=new A.Y(null,!1)})();(function staticFields(){$.aEa=null
$.bJ2=null
$.dSn=null
$.aEb=null
$.bJ3=null
$.bIY=null
$.dSm=null
$.aE8=null
$.aE9=null})()};
(a=>{a["pj1MJ96MrC+DuZkaLQgG0a9FXAk="]=a.current})($__dart_deferred_initializers__);