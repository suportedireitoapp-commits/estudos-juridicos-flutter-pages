((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dwI(){var x,w,v,u=y.N,t=y.z,s=A.C(u,t)
for(x=0;x<4;++x){w=B.y6[x]
v=w.a
s.m(0,v,A.Z(["ligada",v==="texto","premium",w.f],u,t))}v=A.C(u,t)
for(x=0;x<6;++x)v.m(0,B.qO[x],!0)
return A.Z(["numero_whatsapp","5511914910906","mensagem_inicial","Ol\xe1 Horus! Preciso da sua ajuda com uma d\xfavida jur\xeddica.","onboarding_ligado",!0,"verificacao_ligada",!0,"capacidades",s,"alertas",v,"opt_ins",A.Z(["leis",!0,"blog",!0,"lembretes",!0],u,t)],u,t)},
oV(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m4(d,new C.dex(),y.N,y.z)
return A.C(y.N,y.z)},
edx(d){var x
if(!y.j.b(d))return B.bH
x=J.bv(d,C.efP(),y.P)
x=A.B(x,x.$ti.i("aq.E"))
x.$flags=1
return x},
E5(d){var x
if(typeof d=="number")return B.l.ad(d)
x=A.bm(A.m(d==null?"":d),null)
return x==null?0:x},
At(d,e){var x
if(d==null)return e
x=J.f8(d)
return x.q(d,!0)||x.q(d,1)||A.m(d).toLowerCase()==="true"},
dfG(d,e){var x=B.b.u(A.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
dKa(d){var x=A.f2(A.m(d==null?"":d)),w=x==null?null:x.iM()
if(w==null)return"Sem registro"
x=new C.dc1()
return A.m(x.$1(A.dX(w)))+"/"+A.m(x.$1(A.cY(w)))+"/"+A.d_(w)},
efg(d){var x,w=C.dfG(d,""),v=A.Q("\\D",!0,!1,!1,!1),u=A.a8(w,v,"")
w=u.length
if(w<10)return C.dfG(d,"Sem telefone")
x=B.b.S(u,"55")&&w>11?B.b.aM(u,2):u
w=x.length
if(w===11)return"("+B.b.Y(x,0,2)+") "+B.b.Y(x,2,7)+"-"+B.b.aM(x,7)
if(w===10)return"("+B.b.Y(x,0,2)+") "+B.b.Y(x,2,6)+"-"+B.b.aM(x,6)
return u},
e5o(){return new C.H6(null)},
dex:function dex(){},
dc1:function dc1(){},
H6:function H6(d){this.a=d},
aho:function aho(d,e,f,g,h,i){var _=this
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
crE:function crE(d){this.a=d},
crF:function crF(d,e,f){this.a=d
this.b=e
this.c=f},
crG:function crG(d,e){this.a=d
this.b=e},
crD:function crD(d,e){this.a=d
this.b=e},
crC:function crC(d,e){this.a=d
this.b=e},
crH:function crH(d){this.a=d},
crI:function crI(d,e){this.a=d
this.b=e},
crJ:function crJ(d){this.a=d},
crB:function crB(d,e,f){this.a=d
this.b=e
this.c=f},
crz:function crz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crA:function crA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crT:function crT(d){this.a=d},
crS:function crS(d,e){this.a=d
this.b=e},
crK:function crK(d){this.a=d},
crL:function crL(d){this.a=d},
crM:function crM(d,e){this.a=d
this.b=e},
crN:function crN(d,e){this.a=d
this.b=e},
crO:function crO(d,e){this.a=d
this.b=e},
crP:function crP(d){this.a=d},
crQ:function crQ(d){this.a=d},
crR:function crR(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[40]
C=a.updateHolder(c[14],C)
D=c[39]
F=c[38]
C.H6.prototype={
M(){var x=$.aD()
return new C.aho(new A.cI(B.bm,x),new A.cI(B.bm,x),new A.cI(B.bm,x),C.dwI(),B.c1,B.bH)}}
C.aho.prototype={
gaEA(){var x,w,v,u
this.a.toString
try{v=$.bb().b
v===$&&A.d()
v=v.gaN().e.a
v=v==null?null:v.r
v=A.vD(v==null?null:v.z)
return!v}catch(u){x=A.W(u)
w=A.ak(u)
return!0}},
a0(){var x=this
x.a4()
x.a9P()
if(!x.gaEA())x.Au()},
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
w.a7()},
a9P(){var x=this
x.e.sd8(0,C.dfG(x.as.h(0,"numero_whatsapp"),""))
x.f.sd8(0,C.dfG(x.as.h(0,"mensagem_inicial"),""))},
Wc(d){return this.b9J(d)},
b9J(d){var x=0,w=A.k(y.P),v,u=this,t,s,r
var $async$Wc=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u.a.toString
t=$.bb().b
t===$&&A.d()
s=y.z
r=C
x=3
return A.b(t.nr("admin_horus_estudos",A.Z(["p_busca",d],y.N,s),s).aS(0,B.eV),$async$Wc)
case 3:v=r.oV(f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Wc,w)},
Au(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Au=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.crE(s))
u=4
x=7
return A.b(s.Wc(s.Q),$async$Au)
case 7:r=e
if(s.c==null){x=1
break}q=C.oV(J.w(r,"config"))
s.l(new C.crF(s,q,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.W(m)
o=A.ak(m)
if(s.c==null){x=1
break}s.l(new C.crG(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$Au,w)},
b9B(d){var x=this.r
if(x!=null)x.T(0)
this.r=A.cy(B.e0,new C.crD(this,d))},
We(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$We=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.x||!s.y){x=1
break}s.l(new C.crH(s))
u=4
l=y.N
k=y.z
j=A.c4(s.as,l,k)
i=s.e.a.a
h=A.Q("\\D",!0,!1,!1,!1)
j.m(0,"numero_whatsapp",A.a8(i,h,""))
j.m(0,"mensagem_inicial",B.b.u(s.f.a.a))
r=j
q=null
s.a.toString
i=$.bb().b
i===$&&A.d()
x=7
return A.b(i.nr("admin_horus_salvar_config_estudos",A.Z(["p_config",r],l,k),k).aS(0,B.eV),$async$We)
case 7:p=e
q=C.oV(p)
if(s.c==null){x=1
break}o=C.oV(J.w(q,"config"))
s.l(new C.crI(s,o))
s.c.X(y.q).f.aA(D.dkL)
s.Au()
u=2
x=6
break
case 4:u=3
f=t.pop()
n=A.W(f)
m=A.ak(f)
if(s.c==null){x=1
break}s.l(new C.crJ(s))
s.c.X(y.q).f.aA(A.bU(null,null,null,null,null,B.r,null,A.c("N\xe3o salvou: "+s.aAB(n),null,null,null,null,null,null,null,null,null),null,B.a2,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$We,w)},
aAB(d){var x=A.m(d)
if(B.b.k(x,"admin_required"))return"esta conta n\xe3o tem acesso de administrador no servidor."
if(B.b.k(x,"admin_horus")||B.b.k(x,"PGRST202")||B.b.k(x,"404"))return"a migration 048 do Horus ainda n\xe3o foi ativada na VPS."
return"erro de conex\xe3o com o servidor. Tente de novo."},
arh(d,e){this.l(new C.crB(this,d,e))},
Wi(d,e,f){this.l(new C.crz(this,d,e,f))},
ari(d,e,f){this.l(new C.crA(this,d,e,f))},
B(d){var x=null,w=A.aL(!1,B.B,!0,x,A.ar(!1,x,!0,B.vw,B.ap,!0,x,x,x,x,x,x,x,x,x,x,x,new C.crT(d),x,x,x,x,x,x,x),B.h,B.aG,0,x,x,B.ap,x,x,B.N),v=y.p
return A.bO(x,B.P,A.cg(!1,A.u(A.a([A.p(x,new A.a0(x,68,A.F(A.a([w,B.V,D.b3j,A.aS(x,x,x,x,D.bek,x,x,this.w?x:this.gb5e(),x,x,x,"Atualizar",x)],v),B.j,x,B.d,B.e,0,x,x),x),B.h,x,x,B.lo,x,x,x,x,B.cf,x,x,x),A.R(this.bei(),1)],v),B.j,x,B.d,B.e,0,B.i),B.U,!0),x,x,x,x)},
bei(){var x,w,v,u,t,s,r=this,q=null
if(r.gaEA())return D.aLh
x=r.c
x.toString
x=A.qZ(x).Io(!1)
w=A.a([],y.p)
if(!r.y&&!r.w){v=B.aq.j(0.12)
u=A.o(14)
t=A.a3(B.aq.j(0.45),1)
s=r.z
w.push(A.p(q,A.c("O banco ainda n\xe3o respondeu: "+r.aAB(s==null?"":s)+" Abaixo vai o padr\xe3o atual do c\xf3digo, sem n\xfamero inventado. Estat\xedsticas e usu\xe1rios aparecem quando a migration 048 for ativada na VPS.",q,q,q,q,q,D.dre,q,q,q),B.h,q,q,new A.q(v,q,t,u,q,q,B.k),q,q,D.e3W,B.lL,B.bA,q,q,q))}w.push(r.bEz())
w.push(B.cU)
w.push(r.bEy())
w.push(B.cU)
w.push(r.bEA())
w.push(B.cU)
w.push(r.bEC())
return A.axl(x,A.bw(!0,q,w,q,D.e3a,B.fL,q,q,B.C,!1))},
Wf(d,e){var x=null
return new A.y(F.Z9,A.u(A.a([A.c(d,x,x,x,x,x,B.Rk,x,x,x),B.aM,A.c(e,x,x,x,x,x,B.bo,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i),x)},
Wd(d){var x=null,w=B.aG.j(0.3),v=A.o(16),u=A.a3(B.a0.j(0.6),1)
return A.p(x,A.cM(A.o(16),A.aL(!1,B.B,!0,x,A.u(d,B.j,x,B.d,B.e,0,B.i),B.h,B.F,0,x,x,x,x,x,B.N),B.Y,x),B.h,x,x,new A.q(w,x,u,v,x,x,B.k),x,x,x,x,x,x,x,x)},
bEz(){var x=this,w=A.a([new A.aK("Usu\xe1rios no Horus",""+C.E5(J.w(x.at,"total_usuarios")),B.n3),new A.aK("Verificados",""+C.E5(J.w(x.at,"verificados")),B.a00),new A.aK("Mensagens recebidas",""+C.E5(J.w(x.at,"mensagens_total")),B.eZ),new A.aK("Ativos em 7 dias",""+C.E5(J.w(x.at,"ativos_7d")),B.xP),new A.aK("Ativos em 30 dias",""+C.E5(J.w(x.at,"ativos_30d")),B.jl),new A.aK("Novos em 7 dias",""+C.E5(J.w(x.at,"novos_7d")),D.b8X),new A.aK("Bloqueados",""+C.E5(J.w(x.at,"bloqueados")),B.a_A),new A.aK("Com alertas ligados",""+C.E5(J.w(x.at,"com_opt_in")),B.oy)],y.c)
return A.u(A.a([x.Wf("Estat\xedsticas",x.y?"Contagem real de quem manda mensagem para o Horus":"Sem contagem at\xe9 o banco responder, nenhum n\xfamero inventado"),A.dA(new C.crS(x,w))],y.p),B.n,null,B.d,B.e,0,B.i)},
Oh(d,e,f,g,h){var x=null,w=A.c(g,x,x,x,x,x,B.lc,x,x,x)
return A.H_(B.o,x,new A.K("admin-horus-config-"+e,y.O),d,x,A.c(f,x,x,x,x,x,B.ju,x,x,x),x,w,h)},
bEy(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="admin-horus-config-",k=C.oV(n.as.h(0,"capacidades")),j=C.oV(n.as.h(0,"alertas")),i=C.oV(n.as.h(0,"opt_ins")),h=n.Wf("Configura\xe7\xf5es","Tudo que d\xe1 para mexer no Horus, salvo no servidor"),g=y.p,f=A.a([new A.y(D.b_h,A.cL(m,B.t,!1,m,!0,B.r,m,A.cP(),n.e,m,m,m,m,m,2,D.bj7,B.E,!0,m,m,!0,m,!1,m,B.aJ,m,m,m,D.e33,m,B.iX,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.au,m,m,m,m,m,m,m,m,m,m,m,B.Go,!0,B.af,m,B.aW,m,m,m,m),m),new A.y(D.b_B,A.cL(m,B.t,!1,m,!0,B.r,m,A.cP(),n.f,m,m,m,m,m,2,D.bj5,B.E,!0,m,m,!0,m,!1,m,B.aJ,m,m,m,D.dZm,m,m,m,m,m,2,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.au,m,m,m,m,m,m,m,m,m,m,m,B.Go,!0,B.af,m,B.aW,m,m,m,m),m),A.Bm(B.a0.j(0.5),1,m),n.Oh(new C.crK(n),"onboarding","Apresenta\xe7\xe3o animada antes de falar com o Horus","Onboarding do Horus",C.At(n.as.h(0,"onboarding_ligado"),!0)),A.Bm(B.a0.j(0.5),1,m),n.Oh(new C.crL(n),"verificacao","C\xf3digo de 6 d\xedgitos para vincular o WhatsApp","Verifica\xe7\xe3o de n\xfamero",C.At(n.as.h(0,"verificacao_ligada"),!0)),A.Bm(B.a0.j(0.5),1,m),D.cNt],g)
for(x=J.O(k),w=y.O,v=0;v<4;++v){u=B.y6[v]
t=u.a
s="capacidade-"+t
r=u.b
q=C.At(J.w(C.oV(x.h(k,t)),"ligada"),t==="texto")
p=A.c(r,m,m,m,m,m,B.lc,m,m,m)
q=A.H_(B.o,m,new A.K(l+s,w),new C.crM(n,u),m,A.c(u.c,m,m,m,m,m,B.ju,m,m,m),m,p,q)
t=C.At(J.w(C.oV(x.h(k,t)),"premium"),u.f)
r=A.c(r+" s\xf3 Premium",m,m,m,m,m,B.lc,m,m,m)
B.c.v(f,A.a([q,A.H_(B.o,m,new A.K(l+(s+"-premium"),w),new C.crN(n,u),m,A.c("Trava Premium desta capacidade",m,m,m,m,m,B.ju,m,m,m),m,r,t)],g))}f.push(A.Bm(B.a0.j(0.5),1,m))
f.push(D.cNG)
for(x=J.O(j),o=0;o<6;++o){t=B.qO[o]
s=B.a2U[o]
r=C.At(x.h(j,t),!0)
q=A.c(s.a,m,m,m,m,m,B.lc,m,m,m)
f.push(A.H_(B.o,m,new A.K(l+("alerta-"+t),w),new C.crO(n,o),m,A.c(s.b,m,m,m,m,m,B.ju,m,m,m),m,q,r))}f.push(A.Bm(B.a0.j(0.5),1,m))
f.push(D.cN5)
x=J.O(i)
f.push(n.Oh(new C.crP(n),"opt-in-leis","Aviso de leis novas pelo Horus","Leis",C.At(x.h(i,"leis"),!0)))
f.push(n.Oh(new C.crQ(n),"opt-in-blog","Aviso de novos artigos do blog pelo Horus","Blog",C.At(x.h(i,"blog"),!0)))
f.push(n.Oh(new C.crR(n),"opt-in-lembretes","Lembretes de estudo pelo Horus","Lembretes",C.At(x.h(i,"lembretes"),!0)))
x=n.y&&!n.x?n.gb5f():m
w=A.bY(B.o,m,m,m,m,B.f,m,m,B.ix,m,m,m,m,m)
t=A.ae(n.x?B.a_h:D.b7Q,m,m,m,m,m)
f.push(new A.y(B.ae,new A.a0(1/0,m,A.d4(t,D.e1J,A.c(n.y?"Salvar configura\xe7\xf5es":"Salvar libera com a migration 048 na VPS",m,m,m,m,m,m,m,m,m),x,w),m),m))
return A.u(A.a([h,n.Wd(f)],g),B.n,m,B.d,B.e,0,B.i)},
bEA(){var x,w,v,u,t,s,r,q,p=null,o=C.oV(this.as.h(0,"capacidades")),n=this.Wf("Fun\xe7\xf5es dispon\xedveis","O que a pessoa pode pedir ao Horus no WhatsApp"),m=y.p,l=A.a([],m)
for(x=0;x<6;++x){w=new A.am(12,12)
v=B.a35[x]
w=A.p(p,A.ae(v.c,v.d,p,p,p,20),B.h,p,p,new A.q(B.P,p,p,new A.az(w,w,w,w),p,p,B.k),p,40,p,p,p,p,p,40)
u=A.c(v.a,p,p,p,p,p,B.lc,p,p,p)
u=A.a([A.h7(!1,p,p,p,!0,p,p,p,!0,p,p,w,p,p,p,p,p,p,!1,p,p,p,p,p,A.c(v.b,p,p,p,p,p,B.ju,p,p,p),p,u,p,p)],m)
if(x<5)u.push(new A.hg(1,p,p,p,B.a0.j(0.5),p))
B.c.v(l,u)}l.push(A.Bm(B.a0.j(0.5),1,p))
w=A.a([],m)
for(v=J.O(o),t=0;t<4;++t){s=B.y6[t]
u=A.ae(s.d,s.e,p,p,p,16)
r=s.a
q=C.At(J.w(C.oV(v.h(o,r)),"ligada"),r==="texto")?"ligada":"desligada"
r=C.At(J.w(C.oV(v.h(o,r)),"premium"),s.f)?", Premium":""
w.push(A.b0d(u,B.P,A.c(s.b+": "+q+r,p,p,p,p,p,D.dBN,p,p,p),new A.an(B.a0.j(0.7),1,B.A,-1),p))}l.push(new A.y(B.ec,A.ck(B.aB,w,B.aL,p,8,8),p))
return A.u(A.a([n,this.Wd(l)],m),B.n,p,B.d,B.e,0,B.i)},
bEC(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.Wf("Usu\xe1rios cadastrados no Horus",j.y?""+j.ay+" no total, mostrando "+j.ax.length:"A lista aparece quando o banco responder"),g=B.aG.j(0.3),f=y.p
g=A.a([h,A.cL(i,B.t,!1,i,!0,B.r,i,A.cP(),j.d,i,i,i,i,i,2,A.e7(i,new A.c1(4,A.o(14),new A.an(B.a0.j(0.6),1,B.A,-1)),i,i,i,i,i,i,!0,new A.c1(4,A.o(14),new A.an(B.a0.j(0.6),1,B.A,-1)),i,i,i,i,i,g,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,B.c3,"Buscar por nome, telefone ou e-mail",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.beU,i,i,i,i,i,i,i,i,i,i,i,i,i),B.E,!0,i,i,!0,i,!1,i,B.aJ,i,i,i,D.e3b,i,i,i,i,i,1,i,i,!1,"\u2022",i,j.gb9A(),i,i,i,!1,i,i,!1,i,!0,i,B.au,i,i,i,i,i,i,i,i,i,i,i,B.Go,!0,B.af,i,B.aW,i,i,i,i),B.y],f)
if(j.w)g.push(D.cNN)
else if(j.ax.length===0)g.push(j.Wd(A.a([new A.y(B.au,A.c(j.y?"Nenhum usu\xe1rio do Horus encontrado.":"Nenhum usu\xe1rio para mostrar ainda. A lista real vem de horus_whatsapp_users depois da ativa\xe7\xe3o na VPS.",i,i,i,i,i,B.ld,i,i,i),i)],f)))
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
o=C.At(u.h(v,"blocked"),!1)
t=A.m(u.h(v,"id"))
s=B.o.j(0.18)
n=A.c(q.length===0?"?":q[0].toUpperCase(),i,i,i,i,i,D.dAt,i,i,i)
m=A.c(q,i,1,B.u,i,i,B.lc,i,i,i)
l=C.efg(u.h(v,"phone_e164"))
k=u.h(v,"email")
r=B.b.u(A.m(k==null?"":k))
if((r.length===0||r==="null"?"":r).length===0)k=""
else{k=u.h(v,"email")
r=B.b.u(A.m(k==null?"":k))
k=" \xb7 "+(r.length===0||r==="null"?"":r)}v=A.c(l+k+"\n"+C.E5(u.h(v,"msg_count"))+" mensagens \xb7 \xfaltima vez "+C.dKa(u.h(v,"last_seen_at"))+" \xb7 desde "+C.dKa(u.h(v,"first_seen_at")),i,i,i,i,i,B.ju,i,i,i)
if(o)u=E.a_b
else u=p?D.b80:B.i3
if(o)l=B.cw
else l=p?B.bR:B.a5
l=A.a([A.h7(!1,i,i,i,!0,i,i,i,!0,!0,new A.K("admin-horus-usuario-"+t,x),new A.y5(n,s,i,i,i,i),i,i,i,i,i,i,!1,i,i,i,i,i,v,i,m,A.ae(u,l,i,i,i,20),i)],f)
if(w<j.ax.length-1)l.push(new A.hg(1,i,i,i,B.a0.j(0.5),i))
B.c.v(h,l)}g.push(j.Wd(h))}return A.u(g,B.n,i,B.d,B.e,0,B.i)}}
var z=a.updateTypes(["ac<~>()","~(e)","a6<e,@>(a_?)"])
C.dex.prototype={
$2(d,e){return new A.aV(A.m(d),e,y.I)},
$S:272}
C.dc1.prototype={
$1(d){return B.b.aX(B.m.n(d),2,"0")},
$S:40}
C.crE.prototype={
$0(){var x=this.a
x.w=!0
x.z=null},
$S:0}
C.crF.prototype={
$0(){var x,w,v=this.a
v.y=!0
w=this.b
if(J.cq(w)){x=A.c6(C.dwI(),y.N,y.z)
J.em(x,w)
v.as=x
v.a9P()}x=this.c
w=J.O(x)
v.at=C.oV(w.h(x,"stats"))
v.ax=C.edx(w.h(x,"usuarios"))
v.ay=C.E5(w.h(x,"total_usuarios"))
v.w=!1},
$S:0}
C.crG.prototype={
$0(){var x=this.a
x.y=x.w=!1
x.z=this.b
x.at=B.c1
x.ax=B.bH
x.ay=0},
$S:0}
C.crD.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.crC(x,this.b))
x.Au()},
$S:0}
C.crC.prototype={
$0(){return this.a.Q=B.b.u(this.b)},
$S:0}
C.crH.prototype={
$0(){return this.a.x=!0},
$S:0}
C.crI.prototype={
$0(){var x,w,v=this.b
if(J.cq(v)){w=this.a
x=A.c6(C.dwI(),y.N,y.z)
J.em(x,v)
w.as=x
w.a9P()}this.a.x=!1},
$S:0}
C.crJ.prototype={
$0(){return this.a.x=!1},
$S:0}
C.crB.prototype={
$0(){var x=this.c
this.a.as.m(0,this.b,x)
return x},
$S:0}
C.crz.prototype={
$0(){var x=this,w=x.a,v=x.b,u=C.oV(w.as.h(0,v))
J.bq(u,x.c,x.d)
w.as.m(0,v,u)},
$S:0}
C.crA.prototype={
$0(){var x=this,w="capacidades",v=x.a,u=C.oV(v.as.h(0,w)),t=x.b,s=J.O(u),r=C.oV(s.h(u,t))
J.bq(r,x.c,x.d)
s.m(u,t,r)
v.as.m(0,w,u)},
$S:0}
C.crT.prototype={
$0(){return A.mG(this.a,null)},
$S:0}
C.crS.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=e.b,m=n>=720?4:2,l=(n-(m-1)*10)/m
n=y.p
x=A.a([],n)
for(w=this.b,v=this.a,u=0;u<8;++u){t=w[u]
s=B.aG.j(0.3)
r=new A.am(16,16)
q=new A.an(B.a0.j(0.6),1,B.A,-1)
p=A.ae(t.c,B.bV,o,o,o,20)
x.push(new A.a0(l,o,A.p(o,A.u(A.a([p,B.a1,A.c(v.w?"...":t.b,o,o,o,o,o,D.dqa,o,o,o),B.aM,A.c(t.a,o,o,o,o,o,B.ju,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.q(s,o,new A.be(q,q,q,q),new A.az(r,r,r,r),o,o,B.k),o,o,o,o,B.bA,o,o,o),o))}return A.ck(B.aB,x,B.aL,o,10,10)},
$S:120}
C.crK.prototype={
$1(d){return this.a.arh("onboarding_ligado",d)},
$S:7}
C.crL.prototype={
$1(d){return this.a.arh("verificacao_ligada",d)},
$S:7}
C.crM.prototype={
$1(d){return this.a.ari(this.b.a,"ligada",d)},
$S:7}
C.crN.prototype={
$1(d){return this.a.ari(this.b.a,"premium",d)},
$S:7}
C.crO.prototype={
$1(d){return this.a.Wi("alertas",B.qO[this.b],d)},
$S:7}
C.crP.prototype={
$1(d){return this.a.Wi("opt_ins","leis",d)},
$S:7}
C.crQ.prototype={
$1(d){return this.a.Wi("opt_ins","blog",d)},
$S:7}
C.crR.prototype={
$1(d){return this.a.Wi("opt_ins","lembretes",d)},
$S:7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"efP","oV",2)
var u
w(u=C.aho.prototype,"gb5e","Au",0)
v(u,"gb9A","b9B",1)
w(u,"gb5f","We",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ly,[C.dex,C.crS])
x(A.iZ,[C.dc1,C.crK,C.crL,C.crM,C.crN,C.crO,C.crP,C.crQ,C.crR])
w(C.H6,A.a9)
w(C.aho,A.ab)
x(A.jF,[C.crE,C.crF,C.crG,C.crD,C.crC,C.crH,C.crI,C.crJ,C.crB,C.crz,C.crA,C.crT])})()
A.k4(b.typeUniverse,JSON.parse('{"H6":{"a9":[],"l":[]},"aho":{"ab":["H6"]}}'))
var y=(function rtii(){var x=A.ao
return{c:x("I<+(e,e,aa)>"),p:x("I<l>"),j:x("L<@>"),I:x("aV<e,@>"),P:x("a6<e,@>"),f:x("a6<@,@>"),N:x("e"),O:x("K<e>"),q:x("q6"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dKE=new A.z("Entre com uma conta de administrador para ver o Horus.",null,B.h0,B.H,null,null,null,null,null,null,null)
D.cNh=new A.y(B.cm,D.dKE,null)
D.aLh=new A.cK(B.w,null,null,D.cNh,null)
D.b_h=new A.M(16,14,16,6)
D.b_B=new A.M(16,6,16,14)
D.dEp=new A.z("Horus",null,B.GE,null,null,null,null,null,null,null,null)
D.dTl=new A.z("Configura\xe7\xf5es, estat\xedsticas, usu\xe1rios e fun\xe7\xf5es",null,B.ju,null,null,null,B.u,null,1,null,null)
D.cki=x([D.dEp,D.dTl],y.p)
D.aTU=new A.e4(B.C,B.ah,B.e,B.n,null,B.i,null,0,D.cki,null)
D.b3j=new A.aP(1,B.Q,D.aTU,null)
D.b7Q=new A.aa(58704,"MaterialIcons",!1)
D.b80=new A.aa(59033,"MaterialIcons",!1)
D.b8X=new A.aa(62070,"MaterialIcons",!1)
D.bek=new A.U(B.ha,null,B.a4,null,null,null)
D.beU=new A.U(B.dL,null,B.a5,null,null,null)
D.bj5=new A.fH(null,null,null,"Mensagem inicial ao abrir o WhatsApp",B.c3,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bj7=new A.fH(null,null,null,"N\xfamero do WhatsApp do Horus",B.c3,null,null,null,"S\xf3 d\xedgitos, com DDI e DDD",B.c3,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.Ks=new A.M(16,14,16,4)
D.dL3=new A.z("Opt-ins oferecidos",null,B.Gx,null,null,null,null,null,null,null,null)
D.awV=new A.bX(B.ab,null,null,D.dL3,null)
D.cN5=new A.y(D.Ks,D.awV,null)
D.dOr=new A.z("Capacidades",null,B.Gx,null,null,null,null,null,null,null,null)
D.awS=new A.bX(B.ab,null,null,D.dOr,null)
D.cNt=new A.y(D.Ks,D.awS,null)
D.dGO=new A.z("Alertas oferecidos",null,B.Gx,null,null,null,null,null,null,null,null)
D.awU=new A.bX(B.ab,null,null,D.dGO,null)
D.cNG=new A.y(D.Ks,D.awU,null)
D.cNN=new A.y(B.mU,B.eG,null)
D.dFA=new A.z("Configura\xe7\xf5es do Horus salvas e conferidas de volta.",null,null,null,null,null,null,null,null,null,null)
D.dkL=new A.ek(D.dFA,null,null,null,null,null,null,null,null,null,null,null,null,B.a2,!1,null,null,null,B.r,null)
D.dqa=new A.n(!0,B.a4,null,null,null,null,22,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dre=new A.n(!0,B.a4,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAt=new A.n(!0,B.bV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBN=new A.n(!0,B.a4,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZm=new A.K("admin-horus-mensagem",y.O)
D.e1J=new A.K("admin-horus-salvar",y.O)
D.e33=new A.K("admin-horus-numero",y.O)
D.e3b=new A.K("admin-horus-busca",y.O)
D.e3a=new A.K("admin-horus-lista",y.O)
D.e3W=new A.K("admin-horus-aviso-banco",y.O)})()};
(a=>{a["BYQpgnq8tnItonusCUsKqMDXGdw="]=a.current})($__dart_deferred_initializers__);