((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
dg(d){var x=d==null?null:C.b.u(J.a7(d))
return x==null?"":x},
dOj(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return new A.fX(n,k,d,m,j,f,u,p,e,g,q,s,v,o,l,i,t,h,r)},
dCk(c9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2="resposta_correta",a3=null,a4="gabarito",a5="enunciado",a6="disciplina",a7="assunto",a8="tema_central",a9="tema",b0="nivel",b1="banca",b2="texto_associado",b3="imagem_url",b4="gabarito_comentado",b5="correct_comment",b6="comentario_ia",b7="comentario",b8="explicacao",b9="incorrect_comment",c0="comentario_incorretas",c1="segmento",c2="cargo",c3=J.R(c9),c4=y.l,c5=c4.b(c3.h(c9,"payload"))?B.c5(c4.a(c3.h(c9,"payload")),y.g,y.b):C.c_,c6=c4.b(c3.h(c9,a2))?B.c5(c4.a(c3.h(c9,a2)),y.g,y.b):C.c_,c7=y.g,c8=B.I(c7,c7)
for(x=0;x<5;++x){w=D.a5F[x]
c7=c3.h(c9,"alt_"+w)
if(c7==null)c7=c3.h(c9,"alternativa_"+w)
v=c7==null?a3:C.b.u(J.a7(c7))
if(v==null)v=""
if(v.length!==0)c8.m(0,w,v)}c7=c5.h(0,"opcoes")
if(c7==null)c7=c3.h(c9,"opcoes")
u=c7==null?c3.h(c9,"alternativas"):c7
if(u==null)u=c3.h(c9,"options")
if(y.i.b(u)){c7=J.R(u)
t=0
for(;;){if(!(t<c7.gD(u)&&t<5))break
s=c7.h(u,t)
if(c4.b(s)){r=J.R(s)
q=r.h(s,"id")
if(q==null)q=r.h(s,"letra")
q=q==null?a3:C.b.u(J.a7(q))
if(q==null)q=""
p=q.toLowerCase()
w=p.length===0?"abcde"[t]:p[0]
q=r.h(s,"texto")
if(q==null)q=r.h(s,"label")
r=q==null?r.h(s,"alternativa"):q
v=r==null?a3:C.b.u(J.a7(r))
if(v==null)v=""
if(v.length!==0)c8.m(0,w,v)}else{r=s==null
q=r?a3:C.b.u(J.a7(s))
if((q==null?"":q).length!==0){q="abcde"[t]
r=r?a3:C.b.u(J.a7(s))
c8.m(0,q,r==null?"":r)}}++t}}else if(c4.b(u))J.k2(u,new A.bsh(c8))
c4=c3.h(c9,"gabarito_oficial")
if(c4==null)c4=c3.h(c9,a4)
if(c4==null)c4=c6.h(0,"id_correto")
if(c4==null)c4=c6.h(0,a4)
c4=A.dg(c4==null?c5.h(0,a4):c4)
o=B.W("[a-e]",!0,!1,!1,!1).bD(c4.toLowerCase())
n=o==null?a3:o.b[0]
if(n==null)n=""
c4=A.dg(c3.h(c9,"id"))
c7=c3.h(c9,a5)
if(c7==null)c7=c3.h(c9,"text")
if(c7==null)c7=c5.h(0,a5)
c7=A.dg(c7==null?c5.h(0,"pergunta"):c7)
r=c3.h(c9,a6)
if(r==null)r=c5.h(0,a6)
if(A.dg(r==null?c5.h(0,"area"):r).length===0)r=a3
else{r=c3.h(c9,a6)
if(r==null)r=c5.h(0,a6)
r=A.dg(r==null?c5.h(0,"area"):r)}q=c3.h(c9,a7)
if(A.dg(q==null?c5.h(0,a7):q).length===0)q=a3
else{q=c3.h(c9,a7)
q=A.dg(q==null?c5.h(0,a7):q)}m=c3.h(c9,a8)
if(m==null)m=c3.h(c9,a9)
if(A.dg(m==null?c5.h(0,a9):m).length===0)m=a3
else{m=c3.h(c9,a8)
if(m==null)m=c3.h(c9,a9)
m=A.dg(m==null?c5.h(0,a9):m)}l=c3.h(c9,b0)
if(A.dg(l==null?c5.h(0,b0):l).length===0)l=a3
else{l=c3.h(c9,b0)
l=A.dg(l==null?c5.h(0,b0):l)}k=c3.h(c9,"ano")
if(k==null)k=c3.h(c9,"year")
if(k==null)k=c5.h(0,"ano")
k=typeof k=="number"?C.l.a9(k):B.bg(A.dg(k),a3)
j=c3.h(c9,b1)
if(A.dg(j==null?c5.h(0,b1):j).length===0)j=a3
else{j=c3.h(c9,b1)
j=A.dg(j==null?c5.h(0,b1):j)}i=A.dg(c3.h(c9,"orgao")).length===0?a3:A.dg(c3.h(c9,"orgao"))
h=A.dg(c3.h(c9,"prova")).length===0?a3:A.dg(c3.h(c9,"prova"))
g=c3.h(c9,b2)
if(A.dg(g==null?c5.h(0,b2):g).length===0)g=a3
else{g=c3.h(c9,b2)
g=A.dg(g==null?c5.h(0,b2):g)}f=c3.h(c9,b3)
if(A.dg(f==null?c5.h(0,b3):f).length===0)f=a3
else{f=c3.h(c9,b3)
f=A.dg(f==null?c5.h(0,b3):f)}e=c3.h(c9,b4)
if(e==null)e=c3.h(c9,b5)
if(e==null)e=c3.h(c9,b6)
if(e==null)e=c3.h(c9,b7)
if(e==null)e=c6.h(0,b8)
if(A.dg(e==null?c5.h(0,b8):e).length===0)e=a3
else{e=c3.h(c9,b4)
if(e==null)e=c3.h(c9,b5)
if(e==null)e=c3.h(c9,b6)
if(e==null)e=c3.h(c9,b7)
if(e==null)e=c6.h(0,b8)
e=A.dg(e==null?c5.h(0,b8):e)}d=c3.h(c9,b9)
if(A.dg(d==null?c3.h(c9,c0):d).length===0)d=a3
else{d=c3.h(c9,b9)
d=A.dg(d==null?c3.h(c9,c0):d)}a0=c3.h(c9,c1)
if(A.dg(a0==null?c5.h(0,c1):a0).length===0)a0=a3
else{a0=c3.h(c9,c1)
a0=A.dg(a0==null?c5.h(0,c1):a0)}a1=c3.h(c9,c2)
if(A.dg(a1==null?c5.h(0,c2):a1).length===0)c3=a3
else{c3=c3.h(c9,c2)
c3=A.dg(c3==null?c5.h(0,c2):c3)}return A.dOj(c8,k,q,j,c3,d,r,c7,e,n,c4,f,l,i,c5.gae(c5)?"questoes":"aprender_blocos",h,a0,m,g)},
dLU(d){var x,w,v,u,t,s,r,q,p,o="pergunta",n="resposta",m=J.R(d),l=y.l,k=l.b(m.h(d,"payload"))?B.c5(l.a(m.h(d,"payload")),y.g,y.b):C.c_
l=new A.baN(d,k)
x=A.dg(m.h(d,"id"))
w=m.h(d,o)
if(w==null)w=k.h(0,o)
w=A.dg(w==null?k.h(0,"frente"):w)
m=m.h(d,n)
if(m==null)m=k.h(0,n)
m=A.dg(m==null?k.h(0,"verso"):m)
v=l.$2("area","disciplina")
u=l.$2("tema","assunto")
t=l.$1("subtema")
s=l.$1("exemplo")
r=l.$1("base_legal")
q=l.$1("dica")
p=l.$2("reforco_conteudo","reforco")
l.$2("artigo_numero","artigo")
l.$1("status")
return new A.o0(x,w,m,v,u,t,s,r,q,p,l.$1("tipo"))},
fX:function fX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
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
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v},
bsh:function bsh(d){this.a=d},
o0:function o0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.as=n},
baN:function baN(d,e){this.a=d
this.b=e}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[187],A)
D=c[878]
A.fX.prototype={
gnE(){var x=this
return x.a.length!==0&&x.b.length!==0&&x.c.a>=2&&x.d.length!==0}}
A.o0.prototype={
ga9a(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
var z=a.updateTypes(["c(P?)"])
A.bsh.prototype={
$2(d,e){if(A.dg(e).length!==0)this.a.m(0,A.dg(d).toLowerCase()[0],A.dg(e))},
$S:163}
A.baN.prototype={
$2(d,e){var x,w=this.a,v=J.R(w),u=v.h(w,d)
if(u==null)w=e==null?null:v.h(w,e)
else w=u
if(w==null)w=this.b.h(0,d)
if(w==null)w=e==null?null:this.b.h(0,e)
x=A.dg(w)
return x.length===0?null:x},
$1(d){return this.$2(d,null)},
$S:1527};(function installTearOffs(){var x=a._static_1
x(A,"dwW","dg",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.P,[A.fX,A.o0])
w(A.bsh,B.cG)
w(A.baN,B.bV)})()
var y={i:B.H("L<@>"),l:B.H("U<@,@>"),g:B.H("c"),b:B.H("@")}};
(a=>{a["sstYwao/C7vSx4UcBhkA8zhGsYk="]=a.current})($__dart_deferred_initializers__);