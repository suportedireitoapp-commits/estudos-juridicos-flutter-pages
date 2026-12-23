((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,G,F,H,B={
awP(d){var w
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
P8(){$.aBL=$.aBK=$.dCN=$.bE2=$.bE8=$.aBN=$.dCO=$.bE7=$.aBM=null},
dPk(d){if($.aBM===d)return
B.P8()
$.aBM=d},
vt:function vt(d,e){this.a=d
this.b=e},
nj:function nj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
CV:function CV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
tj:function tj(d,e,f){this.a=d
this.b=e
this.c=f},
pU:function pU(d,e,f){this.a=d
this.b=e
this.c=f},
Mz:function Mz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
Im:function Im(){},
bEh:function bEh(d,e){this.a=d
this.b=e},
bEi:function bEi(d){this.a=d},
bEa:function bEa(){},
bE9:function bE9(){},
bEb:function bEb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bEc:function bEc(d){this.a=d},
bE5:function bE5(d){this.a=d},
bE3:function bE3(d,e,f){this.a=d
this.b=e
this.c=f},
bE4:function bE4(){},
bE6:function bE6(){},
bEe:function bEe(d,e){this.a=d
this.b=e},
bEf:function bEf(){},
bEg:function bEg(){},
bEd:function bEd(d,e){this.a=d
this.b=e},
bEj:function bEj(d){this.a=d},
bEk:function bEk(){},
dvY(d){return D.b.u(d==null?"":d).toLowerCase()},
aX9(){var w=0,v=A.l(x.H),u
var $async$aX9=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:u=$.bb().b
u===$&&A.f()
w=2
return A.b(u.gaL().t4(D.R_,D.vP),$async$aX9)
case 2:return A.j(null,v)}})
return A.k($async$aX9,v)}},C
J=c[1]
A=c[0]
D=c[2]
E=c[243]
G=c[200]
F=c[545]
H=c[204]
B=a.updateHolder(c[193],B)
C=c[561]
B.vt.prototype={
N(){return"OrigemAssinatura."+this.b}}
B.nj.prototype={
gIH(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return D.b.k(w,"anual")||D.b.k(w,"annual")||D.b.k(w,"year")},
gaRq(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return D.b.k(w,"mensal")||D.b.k(w,"monthly")||D.b.k(w,"month")},
ganH(){var w,v=this,u=v.d,t=D.b.u(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gIH()||v.gaRq()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===C.FO||u===C.FN||u===C.ny}else u=w
else u=w
return u},
gj5(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===C.is)return"Premium Vital\xedcio"
if(w===C.hp)return u
if(w===C.lg)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(D.b.k(v,"anual")||D.b.k(v,"year"))return u
if(D.b.k(v,"mensal")||D.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gbV7(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===C.is)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===C.hp)return"Premium liberado para a conta administrativa."
if(w===C.lg)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(D.b.k(u,"anual")||D.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.awP(w)+"."
if(D.b.k(u,"mensal")||D.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.awP(w)+"."
return"Ativa via "+B.awP(w)+"."},
gaos(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===C.is)return"VITAL\xcdCIO"
if(w===C.lg)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(D.b.k(u,"anual")||D.b.k(u,"year")||w===C.hp)return"ANUAL"
if(D.b.k(u,"mensal")||D.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.CV.prototype={
gE6(){var w=D.b.u(this.c)
return w.length!==0?w:D.c.gP(this.b.split("@"))},
ganP(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.tj.prototype={}
B.pU.prototype={
gj5(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(D.b.k(t,"anual")||D.b.k(t,"year"))return"Premium Anual"
if(D.b.k(t,"mensal")||D.b.k(t,"month"))return"Premium Mensal"
if(D.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gaZl(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.Mz.prototype={}
B.Im.prototype={
gq8(){var w,v
try{w=$.bb().b
w===$&&A.f()
return w}catch(v){return null}},
gta(){var w=this.gq8()
if(w==null)w=null
else{w=w.gaL().e.a
w=w==null?null:w.r}return w},
r4(){var w,v,u,t,s=this.gta()
if(this.gq8()==null||s==null)return A.dG(null,x.F)
w=s.a
B.dPk(w)
if($.bE7!=null){v=$.dCO
v=v!=null&&new A.aQ(Date.now(),0,!1).dd(v).a<45e6}else v=!1
if(v)return A.dG($.bE7,x.F)
u=$.aBN
if(u!=null&&$.bE8===w)return u
t=$.aBN=new B.bEh(this,s).$0()
$.bE8=w
A.N_(t.fk(new B.bEi(t)),x.F)
return t},
a0M(){var w=0,v=A.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a0M=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gq8()
a7=r.gta()
if(a6==null||a7==null){u=C.duB
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=C.c3Y[o]
t=7
w=10
return A.b(a6.a1("profiles").aI(0,p).ac("id",a7.a).f9(),$async$a0M)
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
if(m==null)m=D.c_
l=new B.bEa()
k=q
if(J.at(l.$1(k==null?null:J.x(k,"display_name")))!==0){k=q
j=l.$1(k==null?null:J.x(k,"display_name"))}else{k=q
if(J.at(l.$1(k==null?null:J.x(k,"nome")))!==0){k=q
k=l.$1(k==null?null:J.x(k,"nome"))
j=k}else{k=J.R(m)
k=J.at(l.$1(k.h(m,"display_name")))!==0?l.$1(k.h(m,"display_name")):l.$1(k.h(m,"full_name"))
j=k}}k=q
if(J.at(l.$1(k==null?null:J.x(k,"avatar_url")))!==0){k=q
i=l.$1(k==null?null:J.x(k,"avatar_url"))}else{k=J.R(m)
i=J.at(l.$1(k.h(m,"avatar_url")))!==0?l.$1(k.h(m,"avatar_url")):l.$1(k.h(m,"picture"))}k=q
h=k==null?null:J.x(k,"perfil_tipos")
k=a7.z
if(k==null){k=q
k=l.$1(k==null?null:J.x(k,"email"))}g=i.length===0?null:i
f=a7.Q
f=f==null?null:f.length!==0
if(f===!0)f=a7.Q
else{f=J.R(m)
f=J.at(l.$1(f.h(m,"phone")))===0?null:l.$1(f.h(m,"phone"))}e=J.x(a7.b,"provider")
e=e==null?null:J.a7(e)
if(e==null)e="email"
d=a7.ax
a0=A.eX(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.eX(a1)}if(x.j.b(h)){a2=J.bC(h,new B.bE9(),x.N)
a2=A.G(a2,a2.$ti.i("as.E"))}else a2=D.u
a3=q
if(J.at(l.$1(a3==null?null:J.x(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.x(a3,"perfil_contexto"))}a4=q
if(J.at(l.$1(a4==null?null:J.x(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.x(a4,"categoria_perfil"))}a4=q
a4=H.dHv(a4==null?null:J.x(a4,"is_premium"))
a5=q
if(J.at(l.$1(a5==null?null:J.x(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.x(a5,"plano"))}u=new A.V(new B.CV(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a0M,v)},
RT(d){var w,v,u,t,s,r,q,p=this.gta()
if(this.gq8()==null||p==null)return A.dG(C.Iz,x.n)
w=p.a
B.dPk(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bE2!=null)if($.aBL===s){w=$.dCN
w=w!=null&&new A.aQ(Date.now(),0,!1).dd(w).a<45e6}if(w)return A.dG($.bE2,x.n)
r=$.aBK
if(r!=null&&$.aBL===s)return r
q=$.aBK=new B.bEb(this,d,p,s).$0()
$.aBL=s
A.N_(q.fk(new B.bEc(q)),x.n)
return q},
FN(d){return this.ba9(d)},
ba9(a5){var w=0,v=A.l(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FN=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)A:switch(w){case 0:a2=r.gq8()
a3=r.gta()
if(a2==null||a3==null){u=C.Iz
w=1
break}if(!A.wm(a3.z))o=A.wm(a5==null?null:a5.b)
else o=!0
if(o){q=new A.aQ(Date.now(),0,!1)
u=new B.nj(!0,"anual",C.hp,"SUBSCRIPTION_STATE_ACTIVE",A.e3(A.dd(q)+1,A.da(q),A.ea(q),0,0,0),q)
w=1
break}o=a5==null
n=o?null:a5.at
if(n==null)n=""
m=D.b.k(n.toLowerCase(),"vital")
q=new A.aQ(Date.now(),0,!1).dA().cc()
l=new B.bE3(a2,a3,q)
k=new B.bE4()
p=E.bx
t=4
w=7
return A.b(a2.a1("assinaturas").aI(0,"plano, status, expires_at").ac("user_id",a3.a).jJ("status",C.cwX).jt("expires_at.is.null,expires_at.gt."+A.n(q)).cf(0,"expires_at",!1).bR(10),$async$FN)
case 7:p=a7
t=2
w=6
break
case 4:t=3
a4=s.pop()
p=E.bx
w=6
break
case 3:w=2
break
case 6:i=new B.bE6()
for(n=J.aj(p);n.q();){h=n.gC(n)
g=J.R(h)
f=g.h(h,"plano")
f=f==null?null:J.a7(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a7(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",C.FO)
w=1
break A}}if(m){u=new B.bE5(a5).$0()
w=1
break}w=8
return A.b(A.ez(A.a([l.$3("play_subscriptions","product_id, status, expires_at",F.NT),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",F.Og)],x.o),!1,x.h),$async$FN)
case 8:e=a7
n=J.R(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",C.FN)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",C.ny)
w=1
break}for(n=J.aj(p);n.q();){h=n.gC(n)
g=J.R(h)
f=g.h(h,"plano")
f=f==null?null:J.a7(f)
if(f==null)f=""
if(A.fu(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a7(o)
h=g.h(h,"status")
u=new B.nj(!0,o,C.is,h==null?null:J.a7(h),null,null)
w=1
break A}}if(J.ct(p)){u=k.$3(J.f6(p),"plano",C.FO)
w=1
break}n=o?null:a5.as
if(n!==!0)n=G.dYp(o?null:a5.at)
else n=!0
if(n){u=new B.nj(!0,o?null:a5.at,C.da1,"active",null,null)
w=1
break}w=9
return A.b(r.a2C(a3.a),$async$FN)
case 9:a1=a7
if(a1!=null){u=a1
w=1
break}u=C.Iz
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$FN,v)},
a2C(d){return this.bLT(d)},
bLT(d){var w=0,v=A.l(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a2C=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$a2C)
case 7:r=a1
for(m=["vacatio:trial:v2:"+d],l=m.length,k=x.G,j=0;j<l;++j){q=m[j]
p=A.bm(J.x(r.a,q))
if(p==null)continue
o=D.X.bz(0,p,null)
if(!k.b(o))continue
i=J.x(o,"expiresAt")
i=i==null?null:J.a7(i)
n=A.eX(i==null?"":i)
if(n!=null){i=n
h=new A.aQ(Date.now(),0,!1)
g=i.a
if(g<=h.gef())i=g===h.gef()&&i.b>h.gk6()
else i=!0
i=!i}else i=!0
if(i)continue
m=J.x(o,"startedAt")
m=m==null?null:J.a7(m)
m=A.eX(m==null?"":m)
u=new B.nj(!0,"trial_3_dias",C.lg,"active",n,m)
w=1
break A}t=2
w=6
break
case 4:t=3
e=s.pop()
w=6
break
case 3:w=2
break
case 6:u=null
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a2C,v)},
a63(){var w=0,v=A.l(x.f),u,t=this,s,r,q,p,o
var $async$a63=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.gq8()
o=t.gta()
if(p==null||o==null){u=C.Ez
w=1
break}s=new B.bEe(p,o)
w=3
return A.b(A.ez(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a63)
case 3:r=e
s=J.R(r)
q=A.G(s.h(r,0),x.s)
D.c.v(q,s.h(r,1))
D.c.by(q,new B.bEg())
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a63,v)},
a5f(d,e){return this.bW7(d,e)},
bW7(d,e){var w=0,v=A.l(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a5f=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=t.gq8()
k=t.gta()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:D.m.ai(new A.aQ(Date.now(),0,!1).dd(j).a,864e8)
if(l==null||k==null){u=new B.Mz(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bEd(l,k)
w=3
return A.b(A.ez(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a5f)
case 3:q=g
r=s<1?1:s
p=J.R(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.Mz(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a5f,v)},
rk(d){return this.aWz(d)},
aWz(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$rk=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gq8()
q=u.gta()
if(r==null||q==null)throw A.y(A.aT("Entre na conta primeiro."))
t=D.b.u(d)
if(t.length===0)throw A.y(A.aT("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaL().L7(A.dD6(A.a4(["display_name",t],s,s),null)),$async$rk)
case 2:s=x.z
w=3
return A.b(r.a1("profiles").di(0,A.a4(["display_name",t],s,s)).ac("id",q.a),$async$rk)
case 3:B.P8()
return A.j(null,v)}})
return A.k($async$rk,v)},
VY(d){return this.aWr(d)},
aWr(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$VY=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gq8()
q=u.gta()
if(r==null||q==null)throw A.y(A.aT("Entre na conta primeiro."))
t=new A.f_(new A.Y(C.ach,new B.bEj(d),x.t),new B.bEk(),x.i).a3(0," + ")
s=x.z
w=2
return A.b(r.a1("profiles").di(0,A.a4(["perfil_tipos",d,"perfil_contexto",t],s,s)).ac("id",q.a),$async$VY)
case 2:B.P8()
return A.j(null,v)}})
return A.k($async$VY,v)},
LC(){var w=0,v=A.l(x.H)
var $async$LC=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.P8()
w=2
return A.b(B.aX9(),$async$LC)
case 2:B.P8()
return A.j(null,v)}})
return A.k($async$LC,v)},
Jt(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Jt=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=u.gq8()
if(q==null||u.gta()==null)throw A.y(A.aT("Entre na conta primeiro."))
t=q.gaL().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.f()
if(s==null)r=null
else{r=x.N
r=A.a4(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.bZj("excluir-conta",r),$async$Jt)
case 2:if(e.b>=400)throw A.y(A.aT("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.P8()
w=3
return A.b(q.gaL().t4(D.R_,D.vP),$async$Jt)
case 3:B.P8()
return A.j(null,v)}})
return A.k($async$Jt,v)},
a3U(d){return this.bQM(d)},
bQM(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a3U=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.gq8()
l=s.gta()
if(m==null||l==null)throw A.y(A.aT("Entre na conta primeiro."))
if(!d.ganH()||d.c!==C.FO)throw A.y(A.aT("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.f()
w=6
return A.b(q.qY("cancelar-assinatura",A.a4(["action","cancelar-renovacao","plano",d.b,"email",B.dvY(l.z)],x.N,x.T)),$async$a3U)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a1(k) instanceof A.tF)throw A.y(A.aT(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.R(o)
q=J.z(q.h(o,"success"),!0)||J.z(q.h(o,"canceled"),!0)||J.z(q.h(o,"cancelled"),!0)||J.z(q.h(o,"status"),"canceled")||J.z(q.h(o,"status"),"cancelled")||J.z(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aT(y.d))
B.P8()
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a3U,v)}}
var z=a.updateTypes(["a9<CV?>()","a9<nj>()","nj()","nj(U<c,@>,c,vt)","a9<L<pU>>(c)","pU(U<c,@>)","t(pU,pU)","A(tj)","c(tj)"])
B.bEh.prototype={
$0(){var w=0,v=A.l(x.F),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a0M(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aBM===t.b.a){$.bE7=r
$.dCO=new A.aQ(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+0}
B.bEi.prototype={
$0(){if($.aBN===this.a)$.bE8=$.aBN=null},
$S:11}
B.bEa.prototype={
$1(d){var w=d==null?null:D.b.u(J.a7(d))
return w==null?"":w},
$S:94}
B.bE9.prototype={
$1(d){return J.a7(d)},
$S:23}
B.bEb.prototype={
$0(){var w=0,v=A.l(x.n),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.FN(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aBM===t.c.a){$.bE2=s
$.dCN=new A.aQ(Date.now(),0,!1)
$.aBL=t.d}u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+1}
B.bEc.prototype={
$0(){if($.aBK===this.a)$.aBK=null},
$S:11}
B.bE5.prototype={
$0(){var w=this.a
return new B.nj(!0,w==null?null:w.at,C.is,"active",null,null)},
$S:z+2}
B.bE3.prototype={
aUL(d,e,f){var w=0,v=A.l(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).aI(0,e).ac("user_id",r.b.a).jJ("status",f).jt("expires_at.is.null,expires_at.gt."+r.c).cf(0,"expires_at",!1).bR(1),$async$$3)
case 7:q=h
p=J.bD(q)?null:J.f6(q)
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
$3(d,e,f){return this.aUL(d,e,f)},
$S:1379}
B.bE4.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.R(d),q=r.h(d,e)
q=q==null?u:J.a7(q)
w=r.h(d,"status")
w=w==null?u:J.a7(w)
v=r.h(d,t)==null?u:A.eX(J.a7(r.h(d,t)))
return new B.nj(!0,q,f,w,v,r.h(d,s)==null?u:A.eX(J.a7(r.h(d,s))))},
$S:z+3}
B.bE6.prototype={
$1(d){var w
if(!D.b.k(d,"vital"))w=D.b.k(d,"mensal")||D.b.k(d,"monthly")||D.b.k(d,"month")||D.b.k(d,"anual")||D.b.k(d,"annual")||D.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bEe.prototype={
aUN(d){var w=0,v=A.l(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).aI(0,"product_id, status, expires_at, created_at").ac("user_id",r.b.a).cf(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bC(q,new B.bEf(),x.s)
p=A.G(p,p.$ti.i("as.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.Ez
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aUN(d)},
$S:z+4}
B.bEf.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.R(d),r=s.h(d,"product_id")
r=r==null?null:J.a7(r)
w=s.h(d,"status")
w=w==null?null:J.a7(w)
v=s.h(d,u)==null?null:A.eX(J.a7(s.h(d,u)))
if(s.h(d,t)!=null)A.eX(J.a7(s.h(d,t)))
return new B.pU(r,w,v)},
$S:z+5}
B.bEg.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.e3(1970,1,1,0,0,0)
w=d.c
return v.ag(0,w==null?A.e3(1970,1,1,0,0,0):w)},
$S:z+6}
B.bEd.prototype={
aUM(d){var w=0,v=A.l(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).aI(0,"id").ac("user_id",r.b.a).kA(0,D.kJ),$async$$1)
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
$1(d){return this.aUM(d)},
$S:1380}
B.bEj.prototype={
$1(d){return D.c.k(this.a,d.a)},
$S:z+7}
B.bEk.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.vt,A.eQ)
v(A.P,[B.nj,B.CV,B.tj,B.pU,B.Mz,B.Im])
v(A.cg,[B.bEh,B.bEi,B.bEb,B.bEc,B.bE5])
v(A.bV,[B.bEa,B.bE9,B.bE3,B.bE4,B.bE6,B.bEe,B.bEf,B.bEd,B.bEj,B.bEk])
w(B.bEg,A.cG)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.H
return{n:w("nj"),A:w("Mz"),s:w("pU"),g:w("r<a9<L<pU>>>"),K:w("r<a9<t>>"),o:w("r<a9<U<c,@>?>>"),f:w("L<pU>"),j:w("L<@>"),G:w("U<@,@>"),i:w("f_<tj,c>"),W:w("+(CV?,A)"),N:w("c"),t:w("Y<tj>"),z:w("@"),S:w("t"),O:w("nj?"),h:w("U<c,@>?"),F:w("CV?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.da2=new B.vt(7,"nenhuma")
C.Iz=new B.nj(!1,null,C.da2,null,null,null)
C.hp=new B.vt(4,"admin")
C.c3Y=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.H("r<c>"))
C.Ez=w([],A.H("r<pU>"))
C.cwX=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.H("r<@>"))
C.aCe=new B.tj("faculdade","Estudante de Direito",D.cK)
C.aCg=new B.tj("oab","Rumo \xe0 OAB",D.c7)
C.aCf=new B.tj("concurso","Concurseiro Jur\xeddico",D.er)
C.aCd=new B.tj("advogado","Advogado(a)",D.ij)
C.ach=w([C.aCe,C.aCg,C.aCf,C.aCd],A.H("r<tj>"))
C.FN=new B.vt(0,"play")
C.ny=new B.vt(1,"apple")
C.FO=new B.vt(2,"asaas")
C.is=new B.vt(3,"vitalicio")
C.da1=new B.vt(5,"perfil")
C.lg=new B.vt(6,"trial")
C.duB=new A.V(null,!1)})();(function staticFields(){$.aBM=null
$.bE7=null
$.dCO=null
$.aBN=null
$.bE8=null
$.bE2=null
$.dCN=null
$.aBK=null
$.aBL=null})()};
(a=>{a["NbQF6hR/uU1KmocVL3v3/N2pR2Q="]=a.current})($__dart_deferred_initializers__);