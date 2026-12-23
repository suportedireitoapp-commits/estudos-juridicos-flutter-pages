((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dFU(){var x,w
try{x=$.bb().b
x===$&&A.f()
return x}catch(w){return null}},
a1O(d,e,f){var x=0,w=A.l(y.E),v,u,t,s
var $async$a1O=A.h(function(g,h){if(g===1)return A.i(h,w)
for(;;)switch(x){case 0:t=C.b.u(e).toLowerCase()
s=A.W("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!s.b.test(t)){v=D.bx
x=1
break}x=3
return A.b(E.LQ("vade_mecum_artigos/"+t),$async$a1O)
case 3:u=h
if(y.i.b(u)&&J.ct(u)){B.S8(t,d,f)
s=J.fO(u,y.B)
s=A.f4(s,new B.dqw(),s.$ti.i("M.E"),y.y)
s=A.G(s,A.N(s).i("M.E"))
v=s
x=1
break}v=B.S8(t,d,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1O,w)},
S8(d,e,f){return B.emH(d,e,f)},
emH(a6,a7,a8){var x=0,w=A.l(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$S8=A.h(function(a9,b0){if(a9===1){t.push(b0)
x=u}for(;;)switch(x){case 0:a3=B.dFU()
if(a3==null){v=D.bx
x=1
break}u=4
s=""
r=A.a([new A.V("slug",a6)],y.j)
f=C.b.u(a8)
e=f.length!==0
if(e)J.bc(r,new A.V("slug",f))
if(e)J.bc(r,new A.V("tabela_nome",f))
J.bc(r,new A.V("tabela_nome",a6))
J.bc(r,new A.V("id",a6))
q=r
r=q,f=r.length,d=0
case 7:if(!(d<r.length)){x=9
break}p=r[d]
o=null
n=null
m=p
o=m.a
n=m.b
e=n
a0=A.W("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!a0.b.test(e)){x=8
break}u=11
x=14
return A.b(a3.a1("vade_mecum_leis").aI(0,"id").ac(o,n).bR(1).f9().aJ(0,C.ib),$async$S8)
case 14:l=b0
e=l
e=e==null?null:J.x(e,"id")
s=C.b.u(A.n(e==null?"":e))
u=4
x=13
break
case 11:u=10
a4=t.pop()
s=""
x=13
break
case 10:x=4
break
case 13:if(J.at(s)!==0){x=9
break}case 8:r.length===f||(0,A.J)(r),++d
x=7
break
case 9:x=J.at(s)===0&&C.b.u(a7).length!==0?15:16
break
case 15:r=a3.a1("vade_mecum_leis").aI(0,"id")
x=17
return A.b(A.kw(r.hL(r.hQ("nome","ilike."+C.b.u(a7))),r.$ti.c).bR(1).f9().aJ(0,C.ib),$async$S8)
case 17:k=b0
r=k
r=r==null?null:J.x(r,"id")
s=C.b.u(A.n(r==null?"":r))
case 16:if(J.at(s)===0){v=D.bx
x=1
break}x=18
return A.b(a3.a1("vade_mecum_artigos").ig(0).ac("lei_id",s).cf(0,"ordem",!0).bR(5000).aJ(0,C.eo),$async$S8)
case 18:j=b0
r=J.dp(j,y.y)
r=new A.a8(r,new B.djn(),A.N(r).i("a8<aU.E,U<c,@>>")).bC(0,new B.djo())
a2=A.G(r,r.$ti.i("M.E"))
i=a2
x=J.at(i)!==0?19:20
break
case 19:x=21
return A.b(E.LP("vade_mecum_artigos/"+a6,i),$async$S8)
case 21:case 20:v=i
x=1
break
u=2
x=6
break
case 4:u=3
a5=t.pop()
h=A.a1(a5)
g=A.an(a5)
v=D.bx
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$S8,w)},
dqw:function dqw(){},
djn:function djn(){},
djo:function djo(){}},D
J=c[1]
A=c[0]
C=c[2]
E=c[208]
B=a.updateHolder(c[205],B)
D=c[243]
var z=a.updateTypes([])
B.dqw.prototype={
$1(d){return A.c5(d,y.w,y.b)},
$S:49}
B.djn.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l="audio_duracao_segundos",k="audio_transcricao",j="audio_ideia_titulo",i="audio_ideia_central",h="audio_ideia_complemento",g="audio_resumo_cornell",f=J.R(d),e=f.h(d,"id")
e=A.n(e==null?"":e)
x=f.h(d,"numero")
x=A.n(x==null?"":x)
w=f.h(d,"epigrafe")
if(w==null)w=f.h(d,"titulo")
w=A.n(w==null?"":w)
v=f.h(d,"texto")
v=A.n(v==null?"":v)
u=f.h(d,"ordem")
if(u==null)u=0
t=f.h(d,"capitulo")
t=A.n(t==null?"":t)
s=f.h(d,"audio_url")
s=A.n(s==null?"":s)
r=f.h(d,l)
q=f.h(d,k)
p=f.h(d,"audio_roteiro")
p=A.n(p==null?"":p)
o=f.h(d,j)
o=A.n(o==null?"":o)
n=f.h(d,i)
n=A.n(n==null?"":n)
m=f.h(d,h)
return A.a4(["id",e,"numero",x,"epigrafe",w,"texto",v,"ordem",u,"capitulo",t,"audio_url",s,l,r,k,q,"audio_roteiro",p,j,o,i,n,h,A.n(m==null?"":m),g,f.h(d,g),"audio_formula",f.h(d,"audio_formula"),"audio_termos",f.h(d,"audio_termos"),"audio_exemplo",f.h(d,"audio_exemplo")],y.w,y.b)},
$S:324}
B.djo.prototype={
$1(d){return C.b.u(A.n(J.x(d,"texto"))).length!==0},
$S:21};(function inheritance(){var x=a.inheritMany
x(A.bV,[B.dqw,B.djn,B.djo])})()
var y={j:A.H("r<+(c,c)>"),E:A.H("L<U<c,@>>"),i:A.H("L<@>"),y:A.H("U<c,@>"),B:A.H("U<@,@>"),w:A.H("c"),b:A.H("@")}};
(a=>{a["QwBoikp9eIIzLJDBVLeiIMcjwls="]=a.current})($__dart_deferred_initializers__);