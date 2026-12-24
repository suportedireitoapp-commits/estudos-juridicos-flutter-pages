((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,G,F,H,B={
az_(d){var w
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
JL(){$.aDY=$.aDX=$.dQw=$.bI6=$.bIc=$.aE_=$.dQx=$.bIb=$.aDZ=null},
e2w(d){if($.aDZ===d)return
B.JL()
$.aDZ=d},
wb:function wb(d,e){this.a=d
this.b=e},
nD:function nD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
DV:function DV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
tP:function tP(d,e,f){this.a=d
this.b=e
this.c=f},
qt:function qt(d,e,f){this.a=d
this.b=e
this.c=f},
NV:function NV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
JK:function JK(){},
bIl:function bIl(d,e){this.a=d
this.b=e},
bIm:function bIm(d){this.a=d},
bIe:function bIe(){},
bId:function bId(){},
bIf:function bIf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIg:function bIg(d){this.a=d},
bI9:function bI9(d){this.a=d},
bI7:function bI7(d,e,f){this.a=d
this.b=e
this.c=f},
bI8:function bI8(){},
bIa:function bIa(){},
bIi:function bIi(d,e){this.a=d
this.b=e},
bIj:function bIj(){},
bIk:function bIk(){},
bIh:function bIh(d,e){this.a=d
this.b=e},
bIn:function bIn(d){this.a=d},
bIo:function bIo(){},
dJD(d){return C.b.q(d==null?"":d).toLowerCase()},
GI(d,e,f,g){return B.eP4(d,e,f,g)},
eP4(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$GI=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$GI)
case 9:w=1
break
case 8:n=$.b1().b
n===$&&A.f()
q=n
n=q.gaN().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.cU().c4()
m=x.z
w=10
return A.b(q.h4("registrar_evento_funil_assinatura_estudos",A.a5(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aL(0,C.u6),$async$GI)
case 10:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a2(k)
o=A.am(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$GI,v)},
b_l(){var w=0,v=A.l(x.H),u
var $async$b_l=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:u=$.b1().b
u===$&&A.f()
w=2
return A.b(u.gaN().tj(C.Sc,C.w0),$async$b_l)
case 2:return A.j(null,v)}})
return A.k($async$b_l,v)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[252]
G=c[202]
F=c[575]
H=c[205]
B=a.updateHolder(c[191],B)
D=c[591]
B.wb.prototype={
R(){return"OrigemAssinatura."+this.b}}
B.nD.prototype={
gSV(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaTV(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
gapH(){var w,v=this,u=v.d,t=C.b.q(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gSV()||v.gaTV()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.GD||u===D.GC||u===D.ry}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hH)return"Premium Vital\xedcio"
if(w===D.ib)return u
if(w===D.lq)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gbZT(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hH)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.ib)return"Premium liberado para a conta administrativa."
if(w===D.lq)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.az_(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.az_(w)+"."
return"Ativa via "+B.az_(w)+"."},
gaW0(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hH)return"VITAL\xcdCIO"
if(w===D.lq)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.ib)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.DV.prototype={
gER(){var w=C.b.q(this.c)
return w.length!==0?w:C.c.gN(this.b.split("@"))},
gapP(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.tP.prototype={}
B.qt.prototype={
gaq(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(C.b.k(t,"anual")||C.b.k(t,"year"))return"Premium Anual"
if(C.b.k(t,"mensal")||C.b.k(t,"month"))return"Premium Mensal"
if(C.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gb0Y(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.NV.prototype={}
B.JK.prototype={
gp_(){var w,v
try{w=$.b1().b
w===$&&A.f()
return w}catch(v){return null}},
gqG(){var w=this.gp_()
if(w==null)w=null
else{w=w.gaN().e.a
w=w==null?null:w.r}return w},
ra(){var w,v,u,t,s=this.gqG()
if(this.gp_()==null||s==null)return A.dC(null,x.F)
w=s.a
B.e2w(w)
if($.bIb!=null){v=$.dQx
v=v!=null&&new A.aL(Date.now(),0,!1).d3(v).a<45e6}else v=!1
if(v)return A.dC($.bIb,x.F)
u=$.aE_
if(u!=null&&$.bIc===w)return u
t=$.aE_=new B.bIl(this,s).$0()
$.bIc=w
A.Ol(t.ft(new B.bIm(t)),x.F)
return t},
a2h(){var w=0,v=A.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a2h=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gp_()
a7=r.gqG()
if(a6==null||a7==null){u=D.dzh
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.c7i[o]
t=7
w=10
return A.b(a6.a0("profiles").aD(0,p).aa("id",a7.a).f_(),$async$a2h)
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
if(m==null)m=C.bK
l=new B.bIe()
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
a0=A.ey(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.ey(a1)}if(x.j.b(h)){a2=J.bC(h,new B.bId(),x.N)
a2=A.G(a2,a2.$ti.i("at.E"))}else a2=C.r
a3=q
if(J.aq(l.$1(a3==null?null:J.w(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.w(a3,"perfil_contexto"))}a4=q
if(J.aq(l.$1(a4==null?null:J.w(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.w(a4,"categoria_perfil"))}a4=q
a4=H.dVv(a4==null?null:J.w(a4,"is_premium"))
a5=q
if(J.aq(l.$1(a5==null?null:J.w(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.w(a5,"plano"))}u=new A.X(new B.DV(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a2h,v)},
T4(d){var w,v,u,t,s,r,q,p=this.gqG()
if(this.gp_()==null||p==null)return A.dC(D.Ju,x.n)
w=p.a
B.e2w(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bI6!=null)if($.aDY===s){w=$.dQw
w=w!=null&&new A.aL(Date.now(),0,!1).d3(w).a<45e6}if(w)return A.dC($.bI6,x.n)
r=$.aDX
if(r!=null&&$.aDY===s)return r
q=$.aDX=new B.bIf(this,d,p,s).$0()
$.aDY=s
A.Ol(q.ft(new B.bIg(q)),x.n)
return q},
GB(d){return this.bdd(d)},
bdd(a5){var w=0,v=A.l(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$GB=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)A:switch(w){case 0:a2=r.gp_()
a3=r.gqG()
if(a2==null||a3==null){u=D.Ju
w=1
break}if(!A.vf(a3.z))o=A.vf(a5==null?null:a5.b)
else o=!0
if(o){q=new A.aL(Date.now(),0,!1)
u=new B.nD(!0,"anual",D.ib,"SUBSCRIPTION_STATE_ACTIVE",A.di(A.cH(q)+1,A.cB(q),A.d9(q),0,0,0),q)
w=1
break}o=a5==null
n=o?null:a5.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aL(Date.now(),0,!1).cU().c4()
l=new B.bI7(a2,a3,q)
k=new B.bI8()
p=E.bk
t=4
w=7
return A.b(a2.a0("assinaturas").aD(0,"plano, status, expires_at").aa("user_id",a3.a).jR("status",D.cAQ).jT("expires_at.is.null,expires_at.gt."+A.n(q)).cb(0,"expires_at",!1).bD(10),$async$GB)
case 7:p=a7
t=2
w=6
break
case 4:t=3
a4=s.pop()
p=E.bk
w=6
break
case 3:w=2
break
case 6:i=new B.bIa()
for(n=J.aj(p);n.t();){h=n.gC(n)
g=J.P(h)
f=g.h(h,"plano")
f=f==null?null:J.a3(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a3(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.GD)
w=1
break A}}if(m){u=new B.bI9(a5).$0()
w=1
break}w=8
return A.b(A.ez(A.a([l.$3("play_subscriptions","product_id, status, expires_at",F.OY),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",F.Pl)],x.o),!1,x.h),$async$GB)
case 8:e=a7
n=J.P(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.GC)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.ry)
w=1
break}for(n=J.aj(p);n.t();){h=n.gC(n)
g=J.P(h)
f=g.h(h,"plano")
f=f==null?null:J.a3(f)
if(f==null)f=""
if(A.dp(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a3(o)
h=g.h(h,"status")
u=new B.nD(!0,o,D.hH,h==null?null:J.a3(h),null,null)
w=1
break A}}if(J.ch(p)){u=k.$3(J.eK(p),"plano",D.GD)
w=1
break}n=o?null:a5.as
if(n!==!0)n=G.ec0(o?null:a5.at)
else n=!0
if(n){u=new B.nD(!0,o?null:a5.at,D.deE,"active",null,null)
w=1
break}w=9
return A.b(r.a49(a3.a),$async$GB)
case 9:a1=a7
if(a1!=null){u=a1
w=1
break}u=D.Ju
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$GB,v)},
a49(d){return this.bQp(d)},
bQp(a0){var w=0,v=A.l(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a49=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$a49)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bg(J.w(r.a,q))
if(p==null)continue
o=C.U.bA(0,p,null)
if(!j.b(o))continue
h=J.w(o,"expiresAt")
h=h==null?null:J.a3(h)
n=A.ey(h==null?"":h)
if(n!=null){h=n
g=new A.aL(Date.now(),0,!1)
f=h.a
if(f<=g.gdY())h=f===g.gdY()&&h.b>g.gj9()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.w(o,"startedAt")
l=l==null?null:J.a3(l)
m=A.ey(l==null?"":l)
B.GI("iniciou_teste",null,m,"trial_3_dias")
u=new B.nD(!0,"trial_3_dias",D.lq,"active",n,m)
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
return A.k($async$a49,v)},
a7I(){var w=0,v=A.l(x.f),u,t=this,s,r,q,p,o
var $async$a7I=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.gp_()
o=t.gqG()
if(p==null||o==null){u=D.Fk
w=1
break}s=new B.bIi(p,o)
w=3
return A.b(A.ez(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a7I)
case 3:r=e
s=J.P(r)
q=A.G(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.b9(q,new B.bIk())
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a7I,v)},
a6S(d,e){return this.c_U(d,e)},
c_U(d,e){var w=0,v=A.l(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a6S=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=t.gp_()
k=t.gqG()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.ah(new A.aL(Date.now(),0,!1).d3(j).a,864e8)
if(l==null||k==null){u=new B.NV(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bIh(l,k)
w=3
return A.b(A.ez(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a6S)
case 3:q=g
r=s<1?1:s
p=J.P(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.NV(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6S,v)},
rs(d){return this.aZ9(d)},
aZ9(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$rs=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gp_()
q=u.gqG()
if(r==null||q==null)throw A.y(A.aR("Entre na conta primeiro."))
t=C.b.q(d)
if(t.length===0)throw A.y(A.aR("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaN().Fq(A.bSM(A.a5(["display_name",t],s,s),null)),$async$rs)
case 2:s=x.z
w=3
return A.b(r.a0("profiles").dl(0,A.a5(["display_name",t],s,s)).aa("id",q.a),$async$rs)
case 3:B.JL()
return A.j(null,v)}})
return A.k($async$rs,v)},
FI(d,e){return this.aZ5(d,e)},
aZ5(d,e){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$FI=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:j=t.gp_()
i=t.gqG()
if(j==null||i==null)throw A.y(A.aR("Entre na conta primeiro."))
s=d.length
if(s===0||s>5242880)throw A.y(A.aR("Escolha uma imagem de ate 5 MB."))
r=A.a7(e.toLowerCase(),".","")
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
return A.b(o.a0("avatars").aaQ(p,new Uint8Array(A.jc(d)),new A.avt(!0,s)),$async$FI)
case 3:o=o.a0("avatars")
n=o.aC0(p)
m="object"
l=A.d3(o.a+"/"+m+"/public/"+n,0,null)
k=l.n(0)
s=x.z
w=4
return A.b(j.a0("profiles").dl(0,A.a5(["avatar_url",k],s,s)).aa("id",q),$async$FI)
case 4:q=x.N
w=5
return A.b(j.gaN().Fq(A.bSM(A.a5(["avatar_url",k],q,q),null)),$async$FI)
case 5:B.JL()
u=k
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$FI,v)},
Xa(d){return this.aZ0(d)},
aZ0(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Xa=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=u.gp_()
q=u.gqG()
if(r==null||q==null)throw A.y(A.aR("Entre na conta primeiro."))
t=new A.eL(new A.R(D.ae2,new B.bIn(d),x.t),new B.bIo(),x.i).a3(0," + ")
s=x.z
w=2
return A.b(r.a0("profiles").dl(0,A.a5(["perfil_tipos",d,"perfil_contexto",t],s,s)).aa("id",q.a),$async$Xa)
case 2:B.JL()
return A.j(null,v)}})
return A.k($async$Xa,v)},
MB(){var w=0,v=A.l(x.H)
var $async$MB=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.JL()
w=2
return A.b(B.b_l(),$async$MB)
case 2:B.JL()
return A.j(null,v)}})
return A.k($async$MB,v)},
Kt(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Kt=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=u.gp_()
if(q==null||u.gqG()==null)throw A.y(A.aR("Entre na conta primeiro."))
t=q.gaN().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.f()
if(s==null)r=null
else{r=x.N
r=A.a5(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.c37("excluir-conta",r),$async$Kt)
case 2:if(e.b>=400)throw A.y(A.aR("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.JL()
w=3
return A.b(q.gaN().tj(C.Sc,C.w0),$async$Kt)
case 3:B.JL()
return A.j(null,v)}})
return A.k($async$Kt,v)},
a5v(d){return this.bVr(d)},
bVr(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a5v=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.gp_()
l=s.gqG()
if(m==null||l==null)throw A.y(A.aR("Entre na conta primeiro."))
if(!d.gapH()||d.c!==D.GD)throw A.y(A.aR("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.f()
w=6
return A.b(q.r2("cancelar-assinatura",A.a5(["action","cancelar-renovacao","plano",d.b,"email",B.dJD(l.z)],x.N,x.T)),$async$a5v)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a2(k) instanceof A.vO)throw A.y(A.aR(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.P(o)
q=J.A(q.h(o,"success"),!0)||J.A(q.h(o,"canceled"),!0)||J.A(q.h(o,"cancelled"),!0)||J.A(q.h(o,"status"),"canceled")||J.A(q.h(o,"status"),"cancelled")||J.A(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aR(y.d))
B.JL()
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a5v,v)}}
var z=a.updateTypes(["a9<DV?>()","a9<nD>()","nD()","nD(U<c,@>,c,wb)","a9<L<qt>>(c)","qt(U<c,@>)","p(qt,qt)","C(tP)","c(tP)"])
B.bIl.prototype={
$0(){var w=0,v=A.l(x.F),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a2h(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aDZ===t.b.a){$.bIb=r
$.dQx=new A.aL(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+0}
B.bIm.prototype={
$0(){if($.aE_===this.a)$.bIc=$.aE_=null},
$S:12}
B.bIe.prototype={
$1(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
$S:101}
B.bId.prototype={
$1(d){return J.a3(d)},
$S:24}
B.bIf.prototype={
$0(){var w=0,v=A.l(x.n),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.GB(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aDZ===t.c.a){$.bI6=s
$.dQw=new A.aL(Date.now(),0,!1)
$.aDY=t.d}u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+1}
B.bIg.prototype={
$0(){if($.aDX===this.a)$.aDX=null},
$S:12}
B.bI9.prototype={
$0(){var w=this.a
return new B.nD(!0,w==null?null:w.at,D.hH,"active",null,null)},
$S:z+2}
B.bI7.prototype={
aXj(d,e,f){var w=0,v=A.l(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).aD(0,e).aa("user_id",r.b.a).jR("status",f).jT("expires_at.is.null,expires_at.gt."+r.c).cb(0,"expires_at",!1).bD(1),$async$$3)
case 7:q=h
p=J.bG(q)?null:J.eK(q)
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
$3(d,e,f){return this.aXj(d,e,f)},
$S:1428}
B.bI8.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.P(d),q=r.h(d,e)
q=q==null?u:J.a3(q)
w=r.h(d,"status")
w=w==null?u:J.a3(w)
v=r.h(d,t)==null?u:A.ey(J.a3(r.h(d,t)))
return new B.nD(!0,q,f,w,v,r.h(d,s)==null?u:A.ey(J.a3(r.h(d,s))))},
$S:z+3}
B.bIa.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bIi.prototype={
aXl(d){var w=0,v=A.l(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).aD(0,"product_id, status, expires_at, created_at").aa("user_id",r.b.a).cb(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bC(q,new B.bIj(),x.s)
p=A.G(p,p.$ti.i("at.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.Fk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aXl(d)},
$S:z+4}
B.bIj.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.P(d),r=s.h(d,"product_id")
r=r==null?null:J.a3(r)
w=s.h(d,"status")
w=w==null?null:J.a3(w)
v=s.h(d,u)==null?null:A.ey(J.a3(s.h(d,u)))
if(s.h(d,t)!=null)A.ey(J.a3(s.h(d,t)))
return new B.qt(r,w,v)},
$S:z+5}
B.bIk.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.di(1970,1,1,0,0,0)
w=d.c
return v.ab(0,w==null?A.di(1970,1,1,0,0,0):w)},
$S:z+6}
B.bIh.prototype={
aXk(d){var w=0,v=A.l(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a0(d).aD(0,"id").aa("user_id",r.b.a).lT(0,C.n7),$async$$1)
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
$1(d){return this.aXk(d)},
$S:1429}
B.bIn.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bIo.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.wb,A.f6)
v(A.Q,[B.nD,B.DV,B.tP,B.qt,B.NV,B.JK])
v(A.ci,[B.bIl,B.bIm,B.bIf,B.bIg,B.bI9])
v(A.bV,[B.bIe,B.bId,B.bI7,B.bI8,B.bIa,B.bIi,B.bIj,B.bIh,B.bIn,B.bIo])
w(B.bIk,A.cI)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.J
return{n:w("nD"),A:w("NV"),s:w("qt"),g:w("q<a9<L<qt>>>"),K:w("q<a9<p>>"),o:w("q<a9<U<c,@>?>>"),f:w("L<qt>"),j:w("L<@>"),G:w("U<@,@>"),i:w("eL<tP,c>"),W:w("+(DV?,C)"),N:w("c"),t:w("R<tP>"),z:w("@"),S:w("p"),O:w("nD?"),h:w("U<c,@>?"),F:w("DV?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.deF=new B.wb(7,"nenhuma")
D.Ju=new B.nD(!1,null,D.deF,null,null,null)
D.ib=new B.wb(4,"admin")
D.c7i=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.J("q<c>"))
D.Fk=w([],A.J("q<qt>"))
D.cAQ=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.J("q<@>"))
D.aEN=new B.tP("faculdade","Estudante de Direito",C.cw)
D.aEP=new B.tP("oab","Rumo \xe0 OAB",C.c0)
D.aEO=new B.tP("concurso","Concurseiro Jur\xeddico",C.e6)
D.aEM=new B.tP("advogado","Advogado(a)",C.i0)
D.ae2=w([D.aEN,D.aEP,D.aEO,D.aEM],A.J("q<tP>"))
D.GC=new B.wb(0,"play")
D.ry=new B.wb(1,"apple")
D.GD=new B.wb(2,"asaas")
D.hH=new B.wb(3,"vitalicio")
D.deE=new B.wb(5,"perfil")
D.lq=new B.wb(6,"trial")
D.dzh=new A.X(null,!1)})();(function staticFields(){$.aDZ=null
$.bIb=null
$.dQx=null
$.aE_=null
$.bIc=null
$.bI6=null
$.dQw=null
$.aDX=null
$.aDY=null})()};
(a=>{a["GSmwOaUi07fxPWxkOmEAwWUjOaE="]=a.current})($__dart_deferred_initializers__);