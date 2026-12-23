((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dxC(){var x,w,v,u=y.N,t=y.z,s=A.D(u,t)
for(x=0;x<4;++x){w=B.yi[x]
v=w.a
s.m(0,v,A.Z(["ligada",v==="texto","premium",w.f],u,t))}v=A.D(u,t)
for(x=0;x<6;++x)v.m(0,B.qV[x],!0)
return A.Z(["numero_whatsapp","5511914910906","mensagem_inicial","Ol\xe1 Horus! Preciso da sua ajuda com uma d\xfavida jur\xeddica.","onboarding_ligado",!0,"verificacao_ligada",!0,"capacidades",s,"alertas",v,"opt_ins",A.Z(["leis",!0,"blog",!0,"lembretes",!0],u,t)],u,t)},
oV(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m6(d,new C.dfe(),y.N,y.z)
return A.D(y.N,y.z)},
eev(d){var x
if(!y.j.b(d))return B.bI
x=J.by(d,C.egQ(),y.P)
x=A.B(x,x.$ti.i("aq.E"))
x.$flags=1
return x},
E9(d){var x
if(typeof d=="number")return B.l.ad(d)
x=A.bn(A.m(d==null?"":d),null)
return x==null?0:x},
Az(d,e){var x
if(d==null)return e
x=J.f9(d)
return x.q(d,!0)||x.q(d,1)||A.m(d).toLowerCase()==="true"},
dgn(d,e){var x=B.b.u(A.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
dL6(d){var x=A.f3(A.m(d==null?"":d)),w=x==null?null:x.iM()
if(w==null)return"Sem registro"
x=new C.dcJ()
return A.m(x.$1(A.dX(w)))+"/"+A.m(x.$1(A.cZ(w)))+"/"+A.d0(w)},
egh(d){var x,w=C.dgn(d,""),v=A.Q("\\D",!0,!1,!1,!1),u=A.a4(w,v,"")
w=u.length
if(w<10)return C.dgn(d,"Sem telefone")
x=B.b.S(u,"55")&&w>11?B.b.aM(u,2):u
w=x.length
if(w===11)return"("+B.b.Y(x,0,2)+") "+B.b.Y(x,2,7)+"-"+B.b.aM(x,7)
if(w===10)return"("+B.b.Y(x,0,2)+") "+B.b.Y(x,2,6)+"-"+B.b.aM(x,6)
return u},
e6m(){return new C.Hd(null)},
dfe:function dfe(){},
dcJ:function dcJ(){},
Hd:function Hd(d){this.a=d},
ahB:function ahB(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=!0
_.y=_.x=!1
_.z=null
_.Q=""
_.as=g
_.at=h
_.ax=i
_.ay=0
_.c=_.a=null},
csl:function csl(d){this.a=d},
csm:function csm(d,e,f){this.a=d
this.b=e
this.c=f},
csn:function csn(d,e){this.a=d
this.b=e},
csk:function csk(d,e){this.a=d
this.b=e},
csj:function csj(d,e){this.a=d
this.b=e},
cso:function cso(d){this.a=d},
csp:function csp(d,e){this.a=d
this.b=e},
csq:function csq(d){this.a=d},
csi:function csi(d,e,f){this.a=d
this.b=e
this.c=f},
csg:function csg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csh:function csh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csA:function csA(d){this.a=d},
csz:function csz(d,e){this.a=d
this.b=e},
csr:function csr(d){this.a=d},
css:function css(d){this.a=d},
cst:function cst(d,e){this.a=d
this.b=e},
csu:function csu(d,e){this.a=d
this.b=e},
csv:function csv(d,e){this.a=d
this.b=e},
csw:function csw(d){this.a=d},
csx:function csx(d){this.a=d},
csy:function csy(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[40]
C=a.updateHolder(c[14],C)
D=c[39]
F=c[38]
C.Hd.prototype={
M(){var x=$.aD()
return new C.ahB(new A.cJ(B.bl,x),new A.cJ(B.bl,x),new A.cJ(B.bl,x),C.dxC(),B.bX,B.bI)}}
C.ahB.prototype={
gaEO(){var x,w,v,u
this.a.toString
try{v=$.be().b
v===$&&A.d()
v=v.gaO().e.a
v=v==null?null:v.r
v=A.vI(v==null?null:v.z)
return!v}catch(u){x=A.W(u)
w=A.al(u)
return!0}},
a0(){var x=this
x.a5()
x.a9R()
if(!x.gaEO())x.Au()},
p(){var x,w=this,v=w.r
if(v!=null)v.T(0)
v=w.d
x=v.a3$=$.aD()
v.Z$=0
v=w.e
v.a3$=x
v.Z$=0
v=w.f
v.a3$=x
v.Z$=0
w.a6()},
a9R(){var x=this
x.e.sd7(0,C.dgn(x.as.h(0,"numero_whatsapp"),""))
x.f.sd7(0,C.dgn(x.as.h(0,"mensagem_inicial"),""))},
We(d){return this.b9Z(d)},
b9Z(d){var x=0,w=A.k(y.P),v,u=this,t,s,r
var $async$We=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u.a.toString
t=$.be().b
t===$&&A.d()
s=y.z
r=C
x=3
return A.b(t.nr("admin_horus_estudos",A.Z(["p_busca",d],y.N,s),s).aT(0,B.eY),$async$We)
case 3:v=r.oV(f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$We,w)},
Au(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Au=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.csl(s))
u=4
x=7
return A.b(s.We(s.Q),$async$Au)
case 7:r=e
if(s.c==null){x=1
break}q=C.oV(J.w(r,"config"))
s.l(new C.csm(s,q,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.W(m)
o=A.al(m)
if(s.c==null){x=1
break}s.l(new C.csn(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$Au,w)},
b9R(d){var x=this.r
if(x!=null)x.T(0)
this.r=A.cy(B.e0,new C.csk(this,d))},
Wg(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Wg=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.x||!s.y){x=1
break}s.l(new C.cso(s))
u=4
l=y.N
k=y.z
j=A.c4(s.as,l,k)
i=s.e.a.a
h=A.Q("\\D",!0,!1,!1,!1)
j.m(0,"numero_whatsapp",A.a4(i,h,""))
j.m(0,"mensagem_inicial",B.b.u(s.f.a.a))
r=j
q=null
s.a.toString
i=$.be().b
i===$&&A.d()
x=7
return A.b(i.nr("admin_horus_salvar_config_estudos",A.Z(["p_config",r],l,k),k).aT(0,B.eY),$async$Wg)
case 7:p=e
q=C.oV(p)
if(s.c==null){x=1
break}o=C.oV(J.w(q,"config"))
s.l(new C.csp(s,o))
s.c.X(y.q).f.ar(D.doH)
s.Au()
u=2
x=6
break
case 4:u=3
f=t.pop()
n=A.W(f)
m=A.al(f)
if(s.c==null){x=1
break}s.l(new C.csq(s))
s.c.X(y.q).f.ar(A.bW(null,null,null,null,null,B.r,null,A.c("N\xe3o salvou: "+s.aAM(n),null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$Wg,w)},
aAM(d){var x=A.m(d)
if(B.b.k(x,"admin_required"))return"esta conta n\xe3o tem acesso de administrador no servidor."
if(B.b.k(x,"admin_horus")||B.b.k(x,"PGRST202")||B.b.k(x,"404"))return"a migration 048 do Horus ainda n\xe3o foi ativada na VPS."
return"erro de conex\xe3o com o servidor. Tente de novo."},
aro(d,e){this.l(new C.csi(this,d,e))},
Wk(d,e,f){this.l(new C.csg(this,d,e,f))},
arp(d,e,f){this.l(new C.csh(this,d,e,f))},
B(d){var x=null,w=A.aL(!1,B.B,!0,x,A.ar(!1,x,!0,B.vD,B.au,!0,x,x,x,x,x,x,x,x,x,x,x,new C.csA(d),x,x,x,x,x,x,x),B.h,B.aH,0,x,x,B.au,x,x,B.N),v=y.p
return A.bM(x,B.Q,A.cc(!1,A.u(A.a([A.p(x,new A.a0(x,68,A.F(A.a([w,B.T,D.b4i,A.aQ(x,x,x,x,D.bhp,x,x,this.w?x:this.gb5u(),x,x,x,"Atualizar",x)],v),B.j,x,B.d,B.e,0,x,x),x),B.h,x,x,B.lu,x,x,x,x,B.ce,x,x,x),A.R(this.beD(),1)],v),B.j,x,B.d,B.e,0,B.i),B.U,!0),x,x,x,x)},
beD(){var x,w,v,u,t,s,r=this,q=null
if(r.gaEO())return D.aMf
x=r.c
x.toString
x=A.r0(x).Ip(!1)
w=A.a([],y.p)
if(!r.y&&!r.w){v=B.ao.j(0.12)
u=A.o(14)
t=A.a3(B.ao.j(0.45),1)
s=r.z
w.push(A.p(q,A.c("O banco ainda n\xe3o respondeu: "+r.aAM(s==null?"":s)+" Abaixo vai o padr\xe3o atual do c\xf3digo, sem n\xfamero inventado. Estat\xedsticas e usu\xe1rios aparecem quando a migration 048 for ativada na VPS.",q,q,q,q,q,D.dvj,q,q,q),B.h,q,q,new A.q(v,q,t,u,q,q,B.k),q,q,D.e8E,B.jT,B.bu,q,q,q))}w.push(r.bEX())
w.push(B.cV)
w.push(r.bEW())
w.push(B.cV)
w.push(r.bEY())
w.push(B.cV)
w.push(r.bF_())
return A.axw(x,A.bw(!0,q,w,q,D.e7S,B.fR,q,q,B.C,!1))},
Wh(d,e){var x=null
return new A.y(F.ZE,A.u(A.a([A.c(d,x,x,x,x,x,B.RL,x,x,x),B.aI,A.c(e,x,x,x,x,x,B.bq,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i),x)},
Wf(d){var x=null,w=B.aH.j(0.3),v=A.o(16),u=A.a3(B.a2.j(0.6),1)
return A.p(x,A.cM(A.o(16),A.aL(!1,B.B,!0,x,A.u(d,B.j,x,B.d,B.e,0,B.i),B.h,B.G,0,x,x,x,x,x,B.N),B.W,x),B.h,x,x,new A.q(w,x,u,v,x,x,B.k),x,x,x,x,x,x,x,x)},
bEX(){var x=this,w=A.a([new A.aJ("Usu\xe1rios no Horus",""+C.E9(J.w(x.at,"total_usuarios")),B.n9),new A.aJ("Verificados",""+C.E9(J.w(x.at,"verificados")),B.a0u),new A.aJ("Mensagens recebidas",""+C.E9(J.w(x.at,"mensagens_total")),B.f1),new A.aJ("Ativos em 7 dias",""+C.E9(J.w(x.at,"ativos_7d")),B.xZ),new A.aJ("Ativos em 30 dias",""+C.E9(J.w(x.at,"ativos_30d")),B.jq),new A.aJ("Novos em 7 dias",""+C.E9(J.w(x.at,"novos_7d")),D.bc0),new A.aJ("Bloqueados",""+C.E9(J.w(x.at,"bloqueados")),B.a03),new A.aJ("Com alertas ligados",""+C.E9(J.w(x.at,"com_opt_in")),B.oB)],y.c)
return A.u(A.a([x.Wh("Estat\xedsticas",x.y?"Contagem real de quem manda mensagem para o Horus":"Sem contagem at\xe9 o banco responder, nenhum n\xfamero inventado"),A.dB(new C.csz(x,w))],y.p),B.n,null,B.d,B.e,0,B.i)},
Oj(d,e,f,g,h){var x=null,w=A.c(g,x,x,x,x,x,B.lg,x,x,x)
return A.H6(B.o,x,new A.K("admin-horus-config-"+e,y.O),d,x,A.c(f,x,x,x,x,x,B.jx,x,x,x),x,w,h)},
bEW(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="admin-horus-config-",k=C.oV(n.as.h(0,"capacidades")),j=C.oV(n.as.h(0,"alertas")),i=C.oV(n.as.h(0,"opt_ins")),h=n.Wh("Configura\xe7\xf5es","Tudo que d\xe1 para mexer no Horus, salvo no servidor"),g=y.p,f=A.a([new A.y(D.b0f,A.cL(m,B.t,!1,m,!0,B.r,m,A.cP(),n.e,m,m,m,m,m,2,D.bme,B.D,!0,m,m,!0,m,!1,m,B.aN,m,m,m,D.e7L,m,B.j2,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.as,m,m,m,m,m,m,m,m,m,m,m,B.GC,!0,B.ah,m,B.aY,m,m,m,m),m),new A.y(D.b0z,A.cL(m,B.t,!1,m,!0,B.r,m,A.cP(),n.f,m,m,m,m,m,2,D.bmc,B.D,!0,m,m,!0,m,!1,m,B.aN,m,m,m,D.e2O,m,m,m,m,m,2,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.as,m,m,m,m,m,m,m,m,m,m,m,B.GC,!0,B.ah,m,B.aY,m,m,m,m),m),A.Br(B.a2.j(0.5),1,m),n.Oj(new C.csr(n),"onboarding","Apresenta\xe7\xe3o animada antes de falar com o Horus","Onboarding do Horus",C.Az(n.as.h(0,"onboarding_ligado"),!0)),A.Br(B.a2.j(0.5),1,m),n.Oj(new C.css(n),"verificacao","C\xf3digo de 6 d\xedgitos para vincular o WhatsApp","Verifica\xe7\xe3o de n\xfamero",C.Az(n.as.h(0,"verificacao_ligada"),!0)),A.Br(B.a2.j(0.5),1,m),D.cRa],g)
for(x=J.O(k),w=y.O,v=0;v<4;++v){u=B.yi[v]
t=u.a
s="capacidade-"+t
r=u.b
q=C.Az(J.w(C.oV(x.h(k,t)),"ligada"),t==="texto")
p=A.c(r,m,m,m,m,m,B.lg,m,m,m)
q=A.H6(B.o,m,new A.K(l+s,w),new C.cst(n,u),m,A.c(u.c,m,m,m,m,m,B.jx,m,m,m),m,p,q)
t=C.Az(J.w(C.oV(x.h(k,t)),"premium"),u.f)
r=A.c(r+" s\xf3 Premium",m,m,m,m,m,B.lg,m,m,m)
B.c.v(f,A.a([q,A.H6(B.o,m,new A.K(l+(s+"-premium"),w),new C.csu(n,u),m,A.c("Trava Premium desta capacidade",m,m,m,m,m,B.jx,m,m,m),m,r,t)],g))}f.push(A.Br(B.a2.j(0.5),1,m))
f.push(D.cRp)
for(x=J.O(j),o=0;o<6;++o){t=B.qV[o]
s=B.a3o[o]
r=C.Az(x.h(j,t),!0)
q=A.c(s.a,m,m,m,m,m,B.lg,m,m,m)
f.push(A.H6(B.o,m,new A.K(l+("alerta-"+t),w),new C.csv(n,o),m,A.c(s.b,m,m,m,m,m,B.jx,m,m,m),m,q,r))}f.push(A.Br(B.a2.j(0.5),1,m))
f.push(D.cQM)
x=J.O(i)
f.push(n.Oj(new C.csw(n),"opt-in-leis","Aviso de leis novas pelo Horus","Leis",C.Az(x.h(i,"leis"),!0)))
f.push(n.Oj(new C.csx(n),"opt-in-blog","Aviso de novos artigos do blog pelo Horus","Blog",C.Az(x.h(i,"blog"),!0)))
f.push(n.Oj(new C.csy(n),"opt-in-lembretes","Lembretes de estudo pelo Horus","Lembretes",C.Az(x.h(i,"lembretes"),!0)))
x=n.y&&!n.x?n.gb5v():m
w=A.bR(B.o,m,m,m,m,B.f,m,m,B.iD,m,m,m,m,m)
t=A.ae(n.x?B.a_L:D.baU,m,m,m,m,m)
f.push(new A.y(B.ae,new A.a0(1/0,m,A.cW(t,D.e6p,A.c(n.y?"Salvar configura\xe7\xf5es":"Salvar libera com a migration 048 na VPS",m,m,m,m,m,m,m,m,m),x,w),m),m))
return A.u(A.a([h,n.Wf(f)],g),B.n,m,B.d,B.e,0,B.i)},
bEY(){var x,w,v,u,t,s,r,q,p=null,o=C.oV(this.as.h(0,"capacidades")),n=this.Wh("Fun\xe7\xf5es dispon\xedveis","O que a pessoa pode pedir ao Horus no WhatsApp"),m=y.p,l=A.a([],m)
for(x=0;x<6;++x){w=new A.ak(12,12)
v=B.a3A[x]
w=A.p(p,A.ae(v.c,v.d,p,p,p,20),B.h,p,p,new A.q(B.Q,p,p,new A.ax(w,w,w,w),p,p,B.k),p,40,p,p,p,p,p,40)
u=A.c(v.a,p,p,p,p,p,B.lg,p,p,p)
u=A.a([A.h9(!1,p,p,p,!0,p,p,p,!0,p,p,w,p,p,p,p,p,p,!1,p,p,p,p,p,A.c(v.b,p,p,p,p,p,B.jx,p,p,p),p,u,p,p)],m)
if(x<5)u.push(new A.h7(1,p,p,p,B.a2.j(0.5),p))
B.c.v(l,u)}l.push(A.Br(B.a2.j(0.5),1,p))
w=A.a([],m)
for(v=J.O(o),t=0;t<4;++t){s=B.yi[t]
u=A.ae(s.d,s.e,p,p,p,16)
r=s.a
q=C.Az(J.w(C.oV(v.h(o,r)),"ligada"),r==="texto")?"ligada":"desligada"
r=C.Az(J.w(C.oV(v.h(o,r)),"premium"),s.f)?", Premium":""
w.push(A.b0y(u,B.Q,A.c(s.b+": "+q+r,p,p,p,p,p,D.dG_,p,p,p),new A.an(B.a2.j(0.7),1,B.z,-1),p))}l.push(new A.y(B.ed,A.cm(B.aB,w,B.aK,p,8,8),p))
return A.u(A.a([n,this.Wf(l)],m),B.n,p,B.d,B.e,0,B.i)},
bF_(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.Wh("Usu\xe1rios cadastrados no Horus",j.y?""+j.ay+" no total, mostrando "+j.ax.length:"A lista aparece quando o banco responder"),g=B.aH.j(0.3),f=y.p
g=A.a([h,A.cL(i,B.t,!1,i,!0,B.r,i,A.cP(),j.d,i,i,i,i,i,2,A.e7(i,new A.c2(4,A.o(14),new A.an(B.a2.j(0.6),1,B.z,-1)),i,i,i,i,i,i,!0,new A.c2(4,A.o(14),new A.an(B.a2.j(0.6),1,B.z,-1)),i,i,i,i,i,g,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,B.c3,"Buscar por nome, telefone ou e-mail",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.bhZ,i,i,i,i,i,i,i,i,i,i,i,i,i),B.D,!0,i,i,!0,i,!1,i,B.aN,i,i,i,D.e7T,i,i,i,i,i,1,i,i,!1,"\u2022",i,j.gb9Q(),i,i,i,!1,i,i,!1,i,!0,i,B.as,i,i,i,i,i,i,i,i,i,i,i,B.GC,!0,B.ah,i,B.aY,i,i,i,i),B.y],f)
if(j.w)g.push(D.cRw)
else if(j.ax.length===0)g.push(j.Wf(A.a([new A.y(B.as,A.c(j.y?"Nenhum usu\xe1rio do Horus encontrado.":"Nenhum usu\xe1rio para mostrar ainda. A lista real vem de horus_whatsapp_users depois da ativa\xe7\xe3o na VPS.",i,i,i,i,i,B.lh,i,i,i),i)],f)))
else{h=A.a([],f)
for(x=y.O,w=0;v=j.ax,w<v.length;++w){v=v[w]
u=J.O(v)
t=u.h(v,"nome_preferido")
s=u.h(v,"display_name")
r=B.b.u(A.m(s==null?"":s))
q=r.length===0||r==="null"?"Sem nome":r
r=B.b.u(A.m(t==null?"":t))
q=r.length===0||r==="null"?q:r
p=u.h(v,"verified_at")!=null
o=C.Az(u.h(v,"blocked"),!1)
t=A.m(u.h(v,"id"))
s=B.o.j(0.18)
n=A.c(q.length===0?"?":q[0].toUpperCase(),i,i,i,i,i,D.dEE,i,i,i)
m=A.c(q,i,1,B.u,i,i,B.lg,i,i,i)
l=C.egh(u.h(v,"phone_e164"))
k=u.h(v,"email")
r=B.b.u(A.m(k==null?"":k))
if((r.length===0||r==="null"?"":r).length===0)k=""
else{k=u.h(v,"email")
r=B.b.u(A.m(k==null?"":k))
k=" \xb7 "+(r.length===0||r==="null"?"":r)}v=A.c(l+k+"\n"+C.E9(u.h(v,"msg_count"))+" mensagens \xb7 \xfaltima vez "+C.dL6(u.h(v,"last_seen_at"))+" \xb7 desde "+C.dL6(u.h(v,"first_seen_at")),i,i,i,i,i,B.jx,i,i,i)
if(o)u=E.a_F
else u=p?D.bb4:B.i7
if(o)l=B.cv
else l=p?B.bS:B.a6
l=A.a([A.h9(!1,i,i,i,!0,i,i,i,!0,!0,new A.K("admin-horus-usuario-"+t,x),new A.yc(n,s,i,i,i,i),i,i,i,i,i,i,!1,i,i,i,i,i,v,i,m,A.ae(u,l,i,i,i,20),i)],f)
if(w<j.ax.length-1)l.push(new A.h7(1,i,i,i,B.a2.j(0.5),i))
B.c.v(h,l)}g.push(j.Wf(h))}return A.u(g,B.n,i,B.d,B.e,0,B.i)}}
var z=a.updateTypes(["ac<~>()","~(e)","a8<e,@>(a_?)"])
C.dfe.prototype={
$2(d,e){return new A.aX(A.m(d),e,y.I)},
$S:273}
C.dcJ.prototype={
$1(d){return B.b.aS(B.m.n(d),2,"0")},
$S:33}
C.csl.prototype={
$0(){var x=this.a
x.w=!0
x.z=null},
$S:0}
C.csm.prototype={
$0(){var x,w,v=this.a
v.y=!0
w=this.b
if(J.cq(w)){x=A.c8(C.dxC(),y.N,y.z)
J.em(x,w)
v.as=x
v.a9R()}x=this.c
w=J.O(x)
v.at=C.oV(w.h(x,"stats"))
v.ax=C.eev(w.h(x,"usuarios"))
v.ay=C.E9(w.h(x,"total_usuarios"))
v.w=!1},
$S:0}
C.csn.prototype={
$0(){var x=this.a
x.y=x.w=!1
x.z=this.b
x.at=B.bX
x.ax=B.bI
x.ay=0},
$S:0}
C.csk.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.csj(x,this.b))
x.Au()},
$S:0}
C.csj.prototype={
$0(){return this.a.Q=B.b.u(this.b)},
$S:0}
C.cso.prototype={
$0(){return this.a.x=!0},
$S:0}
C.csp.prototype={
$0(){var x,w,v=this.b
if(J.cq(v)){w=this.a
x=A.c8(C.dxC(),y.N,y.z)
J.em(x,v)
w.as=x
w.a9R()}this.a.x=!1},
$S:0}
C.csq.prototype={
$0(){return this.a.x=!1},
$S:0}
C.csi.prototype={
$0(){var x=this.c
this.a.as.m(0,this.b,x)
return x},
$S:0}
C.csg.prototype={
$0(){var x=this,w=x.a,v=x.b,u=C.oV(w.as.h(0,v))
J.br(u,x.c,x.d)
w.as.m(0,v,u)},
$S:0}
C.csh.prototype={
$0(){var x=this,w="capacidades",v=x.a,u=C.oV(v.as.h(0,w)),t=x.b,s=J.O(u),r=C.oV(s.h(u,t))
J.br(r,x.c,x.d)
s.m(u,t,r)
v.as.m(0,w,u)},
$S:0}
C.csA.prototype={
$0(){return A.mG(this.a,null)},
$S:0}
C.csz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=e.b,m=n>=720?4:2,l=(n-(m-1)*10)/m
n=y.p
x=A.a([],n)
for(w=this.b,v=this.a,u=0;u<8;++u){t=w[u]
s=B.aH.j(0.3)
r=new A.ak(16,16)
q=new A.an(B.a2.j(0.6),1,B.z,-1)
p=A.ae(t.c,B.bV,o,o,o,20)
x.push(new A.a0(l,o,A.p(o,A.u(A.a([p,B.a0,A.c(v.w?"...":t.b,o,o,o,o,o,D.dud,o,o,o),B.aI,A.c(t.a,o,o,o,o,o,B.jx,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.q(s,o,new A.bd(q,q,q,q),new A.ax(r,r,r,r),o,o,B.k),o,o,o,o,B.bu,o,o,o),o))}return A.cm(B.aB,x,B.aK,o,10,10)},
$S:120}
C.csr.prototype={
$1(d){return this.a.aro("onboarding_ligado",d)},
$S:7}
C.css.prototype={
$1(d){return this.a.aro("verificacao_ligada",d)},
$S:7}
C.cst.prototype={
$1(d){return this.a.arp(this.b.a,"ligada",d)},
$S:7}
C.csu.prototype={
$1(d){return this.a.arp(this.b.a,"premium",d)},
$S:7}
C.csv.prototype={
$1(d){return this.a.Wk("alertas",B.qV[this.b],d)},
$S:7}
C.csw.prototype={
$1(d){return this.a.Wk("opt_ins","leis",d)},
$S:7}
C.csx.prototype={
$1(d){return this.a.Wk("opt_ins","blog",d)},
$S:7}
C.csy.prototype={
$1(d){return this.a.Wk("opt_ins","lembretes",d)},
$S:7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"egQ","oV",2)
var u
w(u=C.ahB.prototype,"gb5u","Au",0)
v(u,"gb9Q","b9R",1)
w(u,"gb5v","Wg",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.lA,[C.dfe,C.csz])
x(A.iY,[C.dcJ,C.csr,C.css,C.cst,C.csu,C.csv,C.csw,C.csx,C.csy])
w(C.Hd,A.a9)
w(C.ahB,A.ab)
x(A.jF,[C.csl,C.csm,C.csn,C.csk,C.csj,C.cso,C.csp,C.csq,C.csi,C.csg,C.csh,C.csA])})()
A.k4(b.typeUniverse,JSON.parse('{"Hd":{"a9":[],"l":[]},"ahB":{"ab":["Hd"]}}'))
var y=(function rtii(){var x=A.ao
return{c:x("H<+(e,e,aa)>"),p:x("H<l>"),j:x("L<@>"),I:x("aX<e,@>"),P:x("a8<e,@>"),f:x("a8<@,@>"),N:x("e"),O:x("K<e>"),q:x("q9"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dOV=new A.z("Entre com uma conta de administrador para ver o Horus.",null,B.h3,B.I,null,null,null,null,null,null,null)
D.cQZ=new A.y(B.cl,D.dOV,null)
D.aMf=new A.cI(B.w,null,null,D.cQZ,null)
D.b0f=new A.M(16,14,16,6)
D.b0z=new A.M(16,6,16,14)
D.dIE=new A.z("Horus",null,B.GS,null,null,null,null,null,null,null,null)
D.dXJ=new A.z("Configura\xe7\xf5es, estat\xedsticas, usu\xe1rios e fun\xe7\xf5es",null,B.jx,null,null,null,B.u,null,1,null,null)
D.co4=x([D.dIE,D.dXJ],y.p)
D.aUS=new A.e4(B.C,B.aj,B.e,B.n,null,B.i,null,0,D.co4,null)
D.b4i=new A.aM(1,B.P,D.aUS,null)
D.baU=new A.aa(58704,"MaterialIcons",!1)
D.bb4=new A.aa(59033,"MaterialIcons",!1)
D.bc0=new A.aa(62070,"MaterialIcons",!1)
D.bhp=new A.U(B.he,null,B.a5,null,null,null)
D.bhZ=new A.U(B.dM,null,B.a6,null,null,null)
D.bmc=new A.fI(null,null,null,"Mensagem inicial ao abrir o WhatsApp",B.c3,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bme=new A.fI(null,null,null,"N\xfamero do WhatsApp do Horus",B.c3,null,null,null,"S\xf3 d\xedgitos, com DDI e DDD",B.c3,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.KS=new A.M(16,14,16,4)
D.dPl=new A.z("Opt-ins oferecidos",null,B.GL,null,null,null,null,null,null,null,null)
D.axv=new A.bZ(B.ad,null,null,D.dPl,null)
D.cQM=new A.y(D.KS,D.axv,null)
D.dSM=new A.z("Capacidades",null,B.GL,null,null,null,null,null,null,null,null)
D.axs=new A.bZ(B.ad,null,null,D.dSM,null)
D.cRa=new A.y(D.KS,D.axs,null)
D.dL4=new A.z("Alertas oferecidos",null,B.GL,null,null,null,null,null,null,null,null)
D.axu=new A.bZ(B.ad,null,null,D.dL4,null)
D.cRp=new A.y(D.KS,D.axu,null)
D.cRw=new A.y(B.n0,B.eI,null)
D.dJR=new A.z("Configura\xe7\xf5es do Horus salvas e conferidas de volta.",null,null,null,null,null,null,null,null,null,null)
D.doH=new A.el(D.dJR,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dud=new A.n(!0,B.a5,null,null,null,null,22,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvj=new A.n(!0,B.a5,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEE=new A.n(!0,B.bV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dG_=new A.n(!0,B.a5,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2O=new A.K("admin-horus-mensagem",y.O)
D.e6p=new A.K("admin-horus-salvar",y.O)
D.e7L=new A.K("admin-horus-numero",y.O)
D.e7T=new A.K("admin-horus-busca",y.O)
D.e7S=new A.K("admin-horus-lista",y.O)
D.e8E=new A.K("admin-horus-aviso-banco",y.O)})()};
(a=>{a["IrIpKCv0DsqA0fzPsEo7u/gibzg="]=a.current})($__dart_deferred_initializers__);