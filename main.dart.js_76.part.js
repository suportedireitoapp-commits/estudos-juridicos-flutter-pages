((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aEn(d){var w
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
KS(){$.aJv=$.aJu=$.e6y=$.bRb=$.bRh=$.aJx=$.e6z=$.bRg=$.aJw=null},
ejV(d){if($.aJw===d)return
B.KS()
$.aJw=d},
wH:function wH(d,e){this.a=d
this.b=e},
nj:function nj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
EV:function EV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ul:function ul(d,e,f){this.a=d
this.b=e
this.c=f},
r6:function r6(d,e,f){this.a=d
this.b=e
this.c=f},
P_:function P_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
KR:function KR(){},
bRq:function bRq(d,e){this.a=d
this.b=e},
bRr:function bRr(d){this.a=d},
bRj:function bRj(){},
bRi:function bRi(){},
bRk:function bRk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRl:function bRl(d){this.a=d},
bRe:function bRe(d){this.a=d},
bRc:function bRc(d,e,f){this.a=d
this.b=e
this.c=f},
bRd:function bRd(){},
bRf:function bRf(){},
bRn:function bRn(d,e){this.a=d
this.b=e},
bRo:function bRo(){},
bRp:function bRp(){},
bRm:function bRm(d,e){this.a=d
this.b=e},
bRs:function bRs(d){this.a=d},
bRt:function bRt(){},
e_i(d){return C.b.q(d==null?"":d).toLowerCase()},
Dj(d,e,f,g){return B.f6n(d,e,f,g)},
f6n(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$Dj=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$Dj)
case 9:w=1
break
case 8:n=$.b5().b
n===$&&A.e()
q=n
n=q.gaO().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.d4().cd()
m=x.z
w=10
return A.b(q.h7("registrar_evento_funil_assinatura_estudos",A.a6(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aH(0,C.p5),$async$Dj)
case 10:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a3(k)
o=A.al(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dj,v)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[236],B)
D=c[689]
E=c[311]
B.wH.prototype={
P(){return"OrigemAssinatura."+this.b}}
B.nj.prototype={
gU4(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaWR(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
garY(){var w,v=this,u=v.d,t=C.b.q(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gU4()||v.gaWR()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.Hq||u===D.Hp||u===D.t1}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hJ)return"Premium Vital\xedcio"
if(w===D.ix)return u
if(w===D.l_)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gc5a(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hJ)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.ix)return"Premium liberado para a conta administrativa."
if(w===D.l_)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.aEn(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.aEn(w)+"."
return"Ativa via "+B.aEn(w)+"."},
gaZ2(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hJ)return"VITAL\xcdCIO"
if(w===D.l_)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.ix)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.EV.prototype={
gFu(){var w=C.b.q(this.c)
return w.length!==0?w:C.c.gN(this.b.split("@"))},
gas5(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.ul.prototype={}
B.r6.prototype={
gaq(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(C.b.k(t,"anual")||C.b.k(t,"year"))return"Premium Anual"
if(C.b.k(t,"mensal")||C.b.k(t,"month"))return"Premium Mensal"
if(C.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gb45(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.P_.prototype={}
B.KR.prototype={
go9(){var w,v
try{w=$.b5().b
w===$&&A.e()
return w}catch(v){return null}},
gr_(){var w=this.go9()
if(w==null)w=null
else{w=w.gaO().e.a
w=w==null?null:w.r}return w},
rz(){var w,v,u,t,s=this.gr_()
if(this.go9()==null||s==null)return A.dC(null,x.F)
w=s.a
B.ejV(w)
if($.bRg!=null){v=$.e6z
v=v!=null&&new A.aN(Date.now(),0,!1).cR(v).a<45e6}else v=!1
if(v)return A.dC($.bRg,x.F)
u=$.aJx
if(u!=null&&$.bRh===w)return u
t=$.aJx=new B.bRq(this,s).$0()
$.bRh=w
A.Pt(t.fz(new B.bRr(t)),x.F)
return t},
a3Q(){var w=0,v=A.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a3Q=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.go9()
a7=r.gr_()
if(a6==null||a7==null){u=D.dGQ
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.cdj[o]
t=7
w=10
return A.b(a6.a3("profiles").aB(0,p).ab("id",a7.a).ev(),$async$a3Q)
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
if(m==null)m=C.bN
l=new B.bRj()
k=q
if(J.aq(l.$1(k==null?null:J.w(k,"display_name")))!==0){k=q
j=l.$1(k==null?null:J.w(k,"display_name"))}else{k=q
if(J.aq(l.$1(k==null?null:J.w(k,"nome")))!==0){k=q
k=l.$1(k==null?null:J.w(k,"nome"))
j=k}else{k=J.S(m)
k=J.aq(l.$1(k.h(m,"display_name")))!==0?l.$1(k.h(m,"display_name")):l.$1(k.h(m,"full_name"))
j=k}}k=q
if(J.aq(l.$1(k==null?null:J.w(k,"avatar_url")))!==0){k=q
i=l.$1(k==null?null:J.w(k,"avatar_url"))}else{k=J.S(m)
i=J.aq(l.$1(k.h(m,"avatar_url")))!==0?l.$1(k.h(m,"avatar_url")):l.$1(k.h(m,"picture"))}k=q
h=k==null?null:J.w(k,"perfil_tipos")
k=a7.z
if(k==null){k=q
k=l.$1(k==null?null:J.w(k,"email"))}g=i.length===0?null:i
f=a7.Q
f=f==null?null:f.length!==0
if(f===!0)f=a7.Q
else{f=J.S(m)
f=J.aq(l.$1(f.h(m,"phone")))===0?null:l.$1(f.h(m,"phone"))}e=J.w(a7.b,"provider")
e=e==null?null:J.a0(e)
if(e==null)e="email"
d=a7.ax
a0=A.ej(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.ej(a1)}if(x.j.b(h)){a2=J.bI(h,new B.bRi(),x.N)
a2=A.I(a2,a2.$ti.i("at.E"))}else a2=C.u
a3=q
if(J.aq(l.$1(a3==null?null:J.w(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.w(a3,"perfil_contexto"))}a4=q
if(J.aq(l.$1(a4==null?null:J.w(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.w(a4,"categoria_perfil"))}a4=q
a4=A.e2f(a4==null?null:J.w(a4,"is_premium"))
a5=q
if(J.aq(l.$1(a5==null?null:J.w(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.w(a5,"plano"))}u=new A.W(new B.EV(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a3Q,v)},
Uf(d){var w,v,u,t,s,r,q,p=this.gr_()
if(this.go9()==null||p==null)return A.dC(D.Kq,x.n)
w=p.a
B.ejV(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bRb!=null)if($.aJv===s){w=$.e6y
w=w!=null&&new A.aN(Date.now(),0,!1).cR(w).a<45e6}if(w)return A.dC($.bRb,x.n)
r=$.aJu
if(r!=null&&$.aJv===s)return r
q=$.aJu=new B.bRk(this,d,p,s).$0()
$.aJv=s
A.Pt(q.fz(new B.bRl(q)),x.n)
return q},
BO(d){return this.bhS(d)},
bhS(a6){var w=0,v=A.m(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$BO=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)A:switch(w){case 0:a3=r.go9()
a4=r.gr_()
if(a3==null||a4==null){u=D.Kq
w=1
break}if(!A.ua(a4.z))o=A.ua(a6==null?null:a6.b)
else o=!0
if(o){q=new A.aN(Date.now(),0,!1)
u=new B.nj(!0,"anual",D.ix,"SUBSCRIPTION_STATE_ACTIVE",A.du(A.cW(q)+1,A.cO(q),A.dk(q),0,0,0),q)
w=1
break}o=a6==null
n=o?null:a6.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aN(Date.now(),0,!1).d4().cd()
l=new B.bRc(a3,a4,q)
k=new B.bRd()
p=E.bi
t=4
w=7
return A.b(a3.a3("assinaturas").aB(0,"plano, status, expires_at").ab("user_id",a4.a).iv("status",D.cHt).jr("expires_at.is.null,expires_at.gt."+A.n(q)).cl(0,"expires_at",!1).bH(10),$async$BO)
case 7:p=a8
t=2
w=6
break
case 4:t=3
a5=s.pop()
p=E.bi
w=6
break
case 3:w=2
break
case 6:i=new B.bRf()
for(n=J.ag(p);n.t();){h=n.gC(n)
g=J.S(h)
f=g.h(h,"plano")
f=f==null?null:J.a0(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a0(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.Hq)
w=1
break A}}if(m){u=new B.bRe(a6).$0()
w=1
break}w=8
return A.b(A.eG(A.a([l.$3("play_subscriptions","product_id, status, expires_at",C.Fv),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",C.FN)],x.o),!1,x.h),$async$BO)
case 8:e=a8
n=J.S(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.Hp)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.t1)
w=1
break}for(n=J.ag(p);n.t();){h=n.gC(n)
g=J.S(h)
f=g.h(h,"plano")
f=f==null?null:J.a0(f)
if(f==null)f=""
if(A.dn(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a0(o)
h=g.h(h,"status")
u=new B.nj(!0,o,D.hJ,h==null?null:J.a0(h),null,null)
w=1
break A}}if(J.ch(p)){u=k.$3(J.eL(p),"plano",D.Hq)
w=1
break}n=o?null:a6.as
if(n!==!0)n=A.eaY(o?null:a6.at)
else n=!0
if(n){u=new B.nj(!0,o?null:a6.at,D.dlP,"active",null,null)
w=1
break}w=9
return A.b(r.a5V(a4.a),$async$BO)
case 9:a1=a8
if(a1!=null){u=a1
w=1
break}w=10
return A.b(r.a5U(a4.a),$async$BO)
case 10:a2=a8
if(a2!=null){u=a2
w=1
break}u=D.Kq
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BO,v)},
a5V(d){return this.bWl(d)},
bWl(d){var w=0,v=A.m(x.O),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a5V=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.go9()
if(k==null){u=null
w=1
break}t=4
w=7
return A.b(k.a3("assinatura_trials_estudos").aB(0,"plano_codigo, status, iniciado_em, expira_em").ab("user_id",d).ev().aH(0,C.p6),$async$a5V)
case 7:q=f
if(q==null){u=null
w=1
break}m=J.w(q,"status")
m=m==null?null:J.a0(m)
if(m==null)m=""
p=m.toLowerCase()
m=J.w(q,"expira_em")
m=m==null?null:J.a0(m)
o=A.ej(m==null?"":m)
if(!J.D(p,"ativo")||o==null||!o.hQ(new A.aN(Date.now(),0,!1))){u=null
w=1
break}m=J.w(q,"iniciado_em")
m=m==null?null:J.a0(m)
n=A.ej(m==null?"":m)
B.Dj("iniciou_teste",null,n,"trial_3_dias")
m=J.w(q,"plano_codigo")
m=m==null?null:J.a0(m)
if(m==null)m="trial_3_dias"
u=new B.nj(!0,m,D.l_,"active",o,n)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5V,v)},
a5U(d){return this.bWk(d)},
bWk(a0){var w=0,v=A.m(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a5U=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a5U)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bh(J.w(r.a,q))
if(p==null)continue
o=C.R.bx(0,p,null)
if(!j.b(o))continue
h=J.w(o,"expiresAt")
h=h==null?null:J.a0(h)
n=A.ej(h==null?"":h)
if(n!=null){h=n
g=new A.aN(Date.now(),0,!1)
f=h.a
if(f<=g.gdW())h=f===g.gdW()&&h.b>g.giS()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.w(o,"startedAt")
l=l==null?null:J.a0(l)
m=A.ej(l==null?"":l)
B.Dj("iniciou_teste",null,m,"trial_3_dias")
u=new B.nj(!0,"trial_3_dias",D.l_,"active",n,m)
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
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5U,v)},
a9x(){var w=0,v=A.m(x.f),u,t=this,s,r,q,p,o
var $async$a9x=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.go9()
o=t.gr_()
if(p==null||o==null){u=D.G6
w=1
break}s=new B.bRn(p,o)
w=3
return A.b(A.eG(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a9x)
case 3:r=e
s=J.S(r)
q=A.I(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.bh(q,new B.bRp())
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9x,v)},
a8J(d,e){return this.c6d(d,e)},
c6d(d,e){var w=0,v=A.m(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a8J=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=t.go9()
k=t.gr_()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.ai(new A.aN(Date.now(),0,!1).cR(j).a,864e8)
if(l==null||k==null){u=new B.P_(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bRm(l,k)
w=3
return A.b(A.eG(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a8J)
case 3:q=g
r=s<1?1:s
p=J.S(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.P_(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a8J,v)},
rR(d){return this.b1f(d)},
b1f(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$rR=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.go9()
q=u.gr_()
if(r==null||q==null)throw A.y(A.aX("Entre na conta primeiro."))
t=C.b.q(d)
if(t.length===0)throw A.y(A.aX("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaO().AU(A.aKO(A.a6(["display_name",t],s,s),null)),$async$rR)
case 2:s=x.z
w=3
return A.b(r.a3("profiles").dt(0,A.a6(["display_name",t],s,s)).ab("id",q.a),$async$rR)
case 3:B.KS()
return A.k(null,v)}})
return A.l($async$rR,v)},
Gh(d,e){return this.b1b(d,e)},
b1b(d,e){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Gh=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=t.go9()
i=t.gr_()
if(j==null||i==null)throw A.y(A.aX("Entre na conta primeiro."))
s=d.length
if(s===0||s>5242880)throw A.y(A.aX("Escolha uma imagem de ate 5 MB."))
r=A.a5(e.toLowerCase(),".","")
switch(r){case"png":s="image/png"
break
case"webp":s="image/webp"
break
default:s="image/jpeg"
break}q=i.a
p=q+"/foto-"+Date.now()+"."+r
o=j.ay
o===$&&A.e()
w=3
return A.b(o.a3("avatars").acL(p,new Uint8Array(A.jb(d)),new A.aAq(!0,s)),$async$Gh)
case 3:o=o.a3("avatars")
n=o.aEo(p)
m="object"
l=A.dh(o.a+"/"+m+"/public/"+n,0,null)
k=l.p(0)
s=x.z
w=4
return A.b(j.a3("profiles").dt(0,A.a6(["avatar_url",k],s,s)).ab("id",q),$async$Gh)
case 4:q=x.N
w=5
return A.b(j.gaO().AU(A.aKO(A.a6(["avatar_url",k],q,q),null)),$async$Gh)
case 5:B.KS()
u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gh,v)},
Yr(d){return this.b17(d)},
b17(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Yr=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.go9()
q=u.gr_()
if(r==null||q==null)throw A.y(A.aX("Entre na conta primeiro."))
t=new A.eT(new A.V(D.afh,new B.bRs(d),x.t),new B.bRt(),x.i).a5(0," + ")
s=x.z
w=2
return A.b(r.a3("profiles").dt(0,A.a6(["perfil_tipos",d,"perfil_contexto",t],s,s)).ab("id",q.a),$async$Yr)
case 2:B.KS()
return A.k(null,v)}})
return A.l($async$Yr,v)},
Nb(){var w=0,v=A.m(x.H)
var $async$Nb=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.KS()
w=2
return A.b(A.avc(),$async$Nb)
case 2:B.KS()
return A.k(null,v)}})
return A.l($async$Nb,v)},
L1(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$L1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=u.go9()
if(q==null||u.gr_()==null)throw A.y(A.aX("Entre na conta primeiro."))
t=q.gaO().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.e()
if(s==null)r=null
else{r=x.N
r=A.a6(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.c9q("excluir-conta",r),$async$L1)
case 2:if(e.b>=400)throw A.y(A.aX("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.KS()
w=3
return A.b(q.gaO().tI(C.Tq,C.wh),$async$L1)
case 3:B.KS()
return A.k(null,v)}})
return A.l($async$L1,v)},
a7m(d){return this.c0y(d)},
c0y(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a7m=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.go9()
l=s.gr_()
if(m==null||l==null)throw A.y(A.aX("Entre na conta primeiro."))
if(!d.garY()||d.c!==D.Hq)throw A.y(A.aX("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.e()
w=6
return A.b(q.rn("cancelar-assinatura",A.a6(["action","cancelar-renovacao","plano",d.b,"email",B.e_i(l.z)],x.N,x.T)),$async$a7m)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a3(k) instanceof A.wl)throw A.y(A.aX(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.S(o)
q=J.D(q.h(o,"success"),!0)||J.D(q.h(o,"canceled"),!0)||J.D(q.h(o,"cancelled"),!0)||J.D(q.h(o,"status"),"canceled")||J.D(q.h(o,"status"),"cancelled")||J.D(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aX(y.d))
B.KS()
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a7m,v)}}
var z=a.updateTypes(["aa<EV?>()","aa<nj>()","nj()","nj(X<c,@>,c,wH)","aa<O<r6>>(c)","r6(X<c,@>)","p(r6,r6)","C(ul)","c(ul)"])
B.bRq.prototype={
$0(){var w=0,v=A.m(x.F),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a3Q(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aJw===t.b.a){$.bRg=r
$.e6z=new A.aN(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+0}
B.bRr.prototype={
$0(){if($.aJx===this.a)$.bRh=$.aJx=null},
$S:12}
B.bRj.prototype={
$1(d){var w=d==null?null:C.b.q(J.a0(d))
return w==null?"":w},
$S:104}
B.bRi.prototype={
$1(d){return J.a0(d)},
$S:25}
B.bRk.prototype={
$0(){var w=0,v=A.m(x.n),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.BO(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aJw===t.c.a){$.bRb=s
$.e6y=new A.aN(Date.now(),0,!1)
$.aJv=t.d}u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+1}
B.bRl.prototype={
$0(){if($.aJu===this.a)$.aJu=null},
$S:12}
B.bRe.prototype={
$0(){var w=this.a
return new B.nj(!0,w==null?null:w.at,D.hJ,"active",null,null)},
$S:z+2}
B.bRc.prototype={
b_j(d,e,f){var w=0,v=A.m(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a3(d).aB(0,e).ab("user_id",r.b.a).iv("status",f).jr("expires_at.is.null,expires_at.gt."+r.c).cl(0,"expires_at",!1).bH(1),$async$$3)
case 7:q=h
p=J.bG(q)?null:J.eL(q)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$3,v)},
$3(d,e,f){return this.b_j(d,e,f)},
$S:1455}
B.bRd.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.S(d),q=r.h(d,e)
q=q==null?u:J.a0(q)
w=r.h(d,"status")
w=w==null?u:J.a0(w)
v=r.h(d,t)==null?u:A.ej(J.a0(r.h(d,t)))
return new B.nj(!0,q,f,w,v,r.h(d,s)==null?u:A.ej(J.a0(r.h(d,s))))},
$S:z+3}
B.bRf.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bRn.prototype={
b_l(d){var w=0,v=A.m(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a3(d).aB(0,"product_id, status, expires_at, created_at").ab("user_id",r.b.a).cl(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bI(q,new B.bRo(),x.s)
p=A.I(p,p.$ti.i("at.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.G6
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_l(d)},
$S:z+4}
B.bRo.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.S(d),r=s.h(d,"product_id")
r=r==null?null:J.a0(r)
w=s.h(d,"status")
w=w==null?null:J.a0(w)
v=s.h(d,u)==null?null:A.ej(J.a0(s.h(d,u)))
if(s.h(d,t)!=null)A.ej(J.a0(s.h(d,t)))
return new B.r6(r,w,v)},
$S:z+5}
B.bRp.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.du(1970,1,1,0,0,0)
w=d.c
return v.ad(0,w==null?A.du(1970,1,1,0,0,0):w)},
$S:z+6}
B.bRm.prototype={
b_k(d){var w=0,v=A.m(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a3(d).aB(0,"id").ab("user_id",r.b.a).m4(0,C.nw),$async$$1)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_k(d)},
$S:1456}
B.bRs.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bRt.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.wH,A.eQ)
v(A.T,[B.nj,B.EV,B.ul,B.r6,B.P_,B.KR])
v(A.c7,[B.bRq,B.bRr,B.bRk,B.bRl,B.bRe])
v(A.bA,[B.bRj,B.bRi,B.bRc,B.bRd,B.bRf,B.bRn,B.bRo,B.bRm,B.bRs,B.bRt])
w(B.bRp,A.co)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.G
return{n:w("nj"),A:w("P_"),s:w("r6"),g:w("o<aa<O<r6>>>"),K:w("o<aa<p>>"),o:w("o<aa<X<c,@>?>>"),f:w("O<r6>"),j:w("O<@>"),G:w("X<@,@>"),i:w("eT<ul,c>"),W:w("+(EV?,C)"),N:w("c"),t:w("V<ul>"),z:w("@"),S:w("p"),O:w("nj?"),h:w("X<c,@>?"),F:w("EV?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dlQ=new B.wH(7,"nenhuma")
D.Kq=new B.nj(!1,null,D.dlQ,null,null,null)
D.ix=new B.wH(4,"admin")
D.cdj=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.G("o<c>"))
D.G6=w([],A.G("o<r6>"))
D.cHt=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.G("o<@>"))
D.aFD=new B.ul("faculdade","Estudante de Direito",C.co)
D.aFF=new B.ul("oab","Rumo \xe0 OAB",C.c8)
D.aFE=new B.ul("concurso","Concurseiro Jur\xeddico",C.eg)
D.aFC=new B.ul("advogado","Advogado(a)",C.il)
D.afh=w([D.aFD,D.aFF,D.aFE,D.aFC],A.G("o<ul>"))
D.Hp=new B.wH(0,"play")
D.t1=new B.wH(1,"apple")
D.Hq=new B.wH(2,"asaas")
D.hJ=new B.wH(3,"vitalicio")
D.dlP=new B.wH(5,"perfil")
D.l_=new B.wH(6,"trial")
D.dGQ=new A.W(null,!1)})();(function staticFields(){$.aJw=null
$.bRg=null
$.e6z=null
$.aJx=null
$.bRh=null
$.bRb=null
$.e6y=null
$.aJu=null
$.aJv=null})()};
(a=>{a["Q4wgRBZpFFJxhOR/CBGjL9lPpW8="]=a.current})($__dart_deferred_initializers__);