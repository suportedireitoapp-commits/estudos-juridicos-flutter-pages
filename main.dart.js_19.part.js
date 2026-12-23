((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
PY(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
aSh(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return B.bH
w=J.hz(v,x.f)
w=A.eV(w,new C.dck(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))
return w},
duE(d){var w
if(!x.j.b(d))return B.t
w=J.bv(d,C.ejz(),x.N).bF(0,new C.de8())
w=A.B(w,w.$ti.i("G.E"))
return w},
dK4(d){var w,v,u,t,s=A.aw(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=B.b.u(d[v])
if(u.length===0)continue
t=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.u(A.a8(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
al7(d,e,f){var w=x.N,v=x.z
return A.Z(["titulo",d,"palavra_chave",C.Q9(A.Z(["titulo",d],w,v)),"resumo",f,"itens",C.dK4(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dtP(d){var w=C.PY(J.w(d,"titulo")),v=A.Q("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.u(A.a8(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
dKE(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aSh(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aR(c8,new C.dfn()))return c9
w=A.T(c8)
v=new A.a2(c8,new C.dfo(),w.i("a2<1,e>")).bF(0,new C.dfp())
u=A.B(v,v.$ti.i("G.E"))
v=w.i("ez<1,e>")
t=v.i("S<G.E>")
s=A.B(new A.S(new A.ez(new A.S(c8,new C.dfq(),w.i("S<1>")),new C.dfr(),v),new C.dfs(),t),t.i("G.E"))
r=B.b.u(B.c.gP(C.PY(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.PY(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.O(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aSh(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.J)(m),++k){j=m[k]
i=J.O(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.u(J.a1(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.u(J.a1(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.u(J.a1(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.Q("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a5(h," \u2014 "))}if(n.length!==0)p.push(C.al7("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.O(d)
a1=C.PY(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aSh(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.J)(l),++k){a2=l[k]
h=J.O(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.u(J.a1(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.u(J.a1(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.u(J.a1(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.u(J.a1(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a5(h," "))}a8=C.PY(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.al7("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aSh(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.J)(t),++k){b1=t[k]
l=J.O(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.u(J.a1(i))
if(f==null)f=""
b2=C.duE(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.u(J.a1(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a5(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a5(i," "))}if(b0.length!==0)p.push(C.al7(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a5(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.al7(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.J)(c8),++k){b7=c8[k]
m=J.O(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.u(J.a1(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.u(J.a1(l))
if(l==null)l=""
i=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.u(A.a8(l.toLowerCase(),i," "))
if(!A.fd(b8,"nao confunda",0))l=A.fd(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.duE(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.J)(m),++b9){c0=m[b9]
c1=B.b.cG(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.u(B.b.Y(c0,0,c1)))}}t=C.dK4(b6)
c2=A.c3(t,0,A.cF(8,"count",x.S),A.T(t).c).bz(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.J)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.al7("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a5(s," \u2192 ")+".")
for(t=B.c.gR(c8),m=new A.j4(t,new C.dft());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.u(J.a1(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aR(u,new C.dfu()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aR(u,new C.dfv()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.o8(c8,C.ejy())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.al7("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c6(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
enf(d){var w,v,u,t,s,r
for(w=C.aSh(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=J.O(s)
u+=1+C.duE(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.u(J.a1(r))
if((r==null?"":r).length!==0)++u}return u},
dck:function dck(){},
de8:function de8(){},
dfn:function dfn(){},
dfo:function dfo(){},
dfp:function dfp(){},
dfq:function dfq(){},
dfr:function dfr(){},
dfs:function dfs(){},
dft:function dft(){},
dfu:function dfu(){},
dfv:function dfv(){},
duO(d,e){var w,v=B.b.cG(d,"#tema-")
if(v<0)return null
w=B.b.u(B.b.aM(d,v+6))
if(w.length===0)return null
return A.qa("mapas/narracao/"+w+"-b"+B.b.aV(B.m.n(e+1),2,"0")+".mp3")},
edJ(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dIW(d){var w=A.Q("\\s+",!0,!1,!1,!1),v=B.b.u(A.a8(d,w," "))
if(v.length===0)return""
v=A.a8(v,"\xa7","par\xe1grafo ")
v=A.a8(v,"\u203a",", ")
w=A.Q("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eda(d){var w=new A.iX(d)
return w.cX(w,0,new C.ddI())},
e8u(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a1(Math.abs(f),8)]},
edI(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a1(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a1(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a1(Math.abs(f+e*3),8)]},
ebF(d,e,f){var w,v,u=C.dIW(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a1(Math.abs(f+e*5),8)]
v=B.b.cT(w,":")?u:u[0].toLowerCase()+B.b.aM(u,1)
return w+" "+v},
ecB(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a1(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a1(Math.abs(f+e*13),5)]},
eai(d,e,f){var w=new A.S(e,new C.daP(),A.T(e).i("S<1>")).a5(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a1(Math.abs(f),4)]},
ejT(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.u(B.b.cN(a9,A.Q("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.a2(A.a(a6.split("\n"),a3),new C.dkE(),x.e).bF(0,new C.dkF()),a5=A.B(a4,a4.$ti.i("G.E"))
if(a5.length===0)w=""
else w=B.c.gP(a5)===a2&&a5.length>1?A.c3(a5,1,a0,A.T(a5).c).a5(0,", "):B.c.gP(a5)
v=C.eda(a2)
C.e8u(a2,w,v)
u=A.a([new C.EF(-1,"Abertura",C.duO(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.x(J.w(a8[t],"narrar"),!1)&&!J.x(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.O(o)
m=n.h(o,a1)
l=m==null?a0:B.b.u(J.a1(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bv(k,C.ejA(),q).bF(0,new C.dkG())
j=A.B(m,m.$ti.i("G.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.u(J.a1(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.u(J.a1(n))
g=n==null?"":n}else g=a0
f=A.a([C.edI(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.ebF(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a1(Math.abs(v+p*7),6)]+" "+C.dIW(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a1(Math.abs(v+p*11),8)])
f.push(C.ecB(g,p,v))
new A.S(f,new C.dkH(),s).a5(0," ")
u.push(new C.EF(t,l,C.duO(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.J)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.u(J.a1(q))
a3.push(q==null?"":q)}C.eai(a2,a3,v)
u.push(new C.EF(s,"Fechamento",C.duO(a7,a4.length)))
return u},
EF:function EF(d,e,f){this.a=d
this.b=e
this.d=f},
ddI:function ddI(){},
daP:function daP(){},
dkE:function dkE(){},
dkF:function dkF(){},
dkG:function dkG(){},
dkH:function dkH(){},
atl:function atl(d){this.a=d
this.b=0},
anp:function anp(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
dKk(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dL_(d){var w=new A.a2(A.a(d.toLowerCase().split(""),x.s),new C.dhl(),x.e).hQ(0),v=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.u(A.a8(w,v," "))},
ech(d,e){var w=new C.ddi(),v=x.s,u=new A.a2(A.a(e.split(" "),v),w,x.e).dw(0)
return B.c.cF(A.a(d.split(" "),v),new C.ddh(u,w))},
Q9(d){var w=J.O(d),v=C.dKk(w.h(d,"titulo")),u=A.Q(", parte \\d+$",!0,!1,!1,!1),t=C.dL_(B.b.u(A.a8(v,u,""))),s=D.cxk.h(0,t),r=C.dKk(w.h(d,"palavra_chave")),q=C.dL_(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.ech(q,t)
if(w)return r
if(s!=null)return s
return""},
dhl:function dhl(){},
ddi:function ddi(){},
ddh:function ddh(d,e){this.a=d
this.b=e},
efg(d){var w,v,u,t=D.cwT.h(0,d)
if(t!=null)return t
w=A.Q("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bH(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a8(v,"_","-")+".jpg"},
dnI(d){var w=C.efg(d)
return w==null?null:A.qa(w)},
em9(d,e){var w,v,u=B.b.u(e)
if(u.length!==0)return u
w=D.ahj.h(0,d)
if(w!=null)return w
v=A.Q("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bH(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a8(u,"_","-").toUpperCase()},
egO(d){var w,v,u,t,s,r,q,p=null,o=d.length
if(o<4||d[0]!==255||d[1]!==216)return p
for(w=2;v=w+1,v<o;){if(d[w]!==255)return p
u=d[v]
for(;;){if(!(u===255&&w+2<o))break;++w
u=d[w+1]}v=!0
if(u!==216)if(u!==217)if(u!==1)v=u>=208&&u<=215
if(v){w+=2
continue}v=w+3
if(v>=o)return p
t=w+2
s=(d[t]<<8|d[v])>>>0
if(s<2||t+s>o)return p
if(u>=192&&u<=207&&u!==196&&u!==200&&u!==204){if(s<7)return p
r=(d[w+5]<<8|d[w+6])>>>0
q=(d[w+7]<<8|d[w+8])>>>0
if(q<=0||r<=0)return p
return new A.aK6(r,q)}if(u===218)return p
w+=2+s}return p},
due(d){var w,v=A.a8(d,"\u203a",">")
v=A.a8(v,"\xb7","-")
v=A.a8(v,"\u2014","-")
v=A.a8(v,"\u2013","-")
v=A.a8(v,"\u2192","->")
v=A.a8(v,"\u201c",'"')
v=A.a8(v,"\u201d",'"')
v=A.a8(v,"\u2018","'")
v=A.a8(v,"\u2019","'")
w=A.Q("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a8(v,w,"")},
ZN(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.due(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=B.b.eC(B.b.u(w[u]),A.Q("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eaa(d){var w=C.due(d)
w=A.a8(w,"\\","\\\\")
w=A.a8(w,"(","\\(")
return A.a8(w,")","\\)")},
ej8(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dk2(e),a0=new C.dk9(),a1=new C.dk4(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.ao(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a8(v,"\n"," - "),14,!0,14,64)
u=new C.dk6(a0,d,new C.dk7(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.T(t).i("S<1>")
q=A.B(new A.S(t,new C.dk3(a0),s),s.i("G.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.w(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.m(a0.$1(J.w(q[p],"titulo"))):t+". "+o+" - "+A.m(a0.$1(J.w(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.w(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.O(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.O(k)
d.$5("Decisao "+p+": "+A.m(a0.$1(s.h(k,"pergunta"))),13,!0,14,70)
j=a0.$1(s.h(k,"seSim"))
if(j.length!==0)d.$5("Se sim: "+j,11,!1,3,88)
i=a0.$1(s.h(k,"seNao"))
if(i.length!==0)d.$5("Se nao: "+i,11,!1,3,88)
h=a0.$1(s.h(k,"base"))
if(h.length!==0)d.$5("Base: "+h,10,!1,3,92)}g=a0.$1(a2.h(0,"resultado"))
if(g.length!==0){d.$5("Resultado",13,!0,14,70)
d.$5(g,11,!1,3,88)}f=a3.length!==0?a3:a0.$1(a2.h(0,"fonte"))
if(f.length!==0)d.$5("Fonte: "+f,9,!1,18,100)
d.$5("Estudos Juridicos - Mapas Mentais",9,!1,6,100)
return e},
ehQ(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.ded.k(0,a7))return C.eaA(a5,a6,a7,a8,a9,b0)
w=C.ej8(a5,a6,a7,a9,b0)
v=A.a([],x.ef)
u=x.cA
t=A.a([],u)
for(s=w.length,r=744,q=0;q<w.length;w.length===s||(0,A.J)(w),++q){p=w[q].a
o=p[0]
n=p[1]
m=p[2]
l=p[3]
if(r-(n*1.45+l)<52&&t.length!==0){v.push(t)
t=A.a([],u)
r=744}r-=l+n
t.push(new A.dq([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.a2(s,new C.diZ(),x.cM).a5(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.el("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.J)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.l.aT(f,1)
d=C.due(o)
d=A.a8(d,"\\","\\\\")
d=A.a8(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a8(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.jf.bX(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.Xl($.J3())
a1=new C.dj_(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.J)(a2),++q)a1.$1(B.b.aV(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.zs()},
eaA(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dbu(),g2=new C.dbk(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.ah(g2.$1("cards")),u=new A.j4(v,new C.dbe(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.O(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.ao(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.m(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.Z(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.Z(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.ao(g2.$1(f2));m=l){l=m+1
t.push(A.Z(["titulo","Decisao "+l+": "+A.m(g1.$1(J.w(J.w(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.m(g1.$1(J.w(J.w(g2.$1(f2),m),"seSim"))),"Se nao: "+A.m(g1.$1(J.w(J.w(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.w(J.w(g2.$1(f2),m),"base"))],v,u))}t.push(A.Z(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.ao(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.ao(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.egO(g6)
g=!v&&h!=null&&C.dnI(j)!=null
f=new C.dbm()
e=new C.dbs(f)
d=new C.dbp(f)
a0=new C.dbd(f)
a1=new A.el("")
v="1 1 1 rg 0 0 "+A.m(f.$1(842))+" "+A.m(f.$1(595))+" re f\n"
a1.a=v
v+=A.m(d.$5(44,543,118,20,f3))+"\n"
a1.a=v
a1.a=v+(A.m(e.$6(g5.toUpperCase(),56,550,10,!0,f4))+"\n")
g0.a=a1
v=x.s
a2=A.a(k.split("\n"),v)
u=g0.a
t=A.m(d.$5(44,473,330,46,f5))+"\n"
u.a+=t
t=g0.a
u=A.m(e.$6(B.c.gP(a2),64,487,24,!0,f4))+"\n"
t.a+=u
if(a2.length>1){u=g0.a
t=A.m(e.$6(A.c3(a2,1,null,x.N).a5(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.m(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dbb(g0,a0,f)
a4=new C.dbq(g0,d,e)
a5=new C.dbr(g0,f,a4)
a6=new C.dbj(g0,f)
a7=new C.dbc(a6,648,445)
a8=new C.dbo(g0,a0,f,a6)
a9=new C.dbn(g0,a0,a6)
b0=new C.db9(g0,f,a0)
b1=new C.dbf(g0,f,a6)
b2=new C.db7(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.m(f.$1(b4))+" 0 0 "+A.m(f.$1(t*b3))+" "+A.m(f.$1(736-b4/2))+" "+A.m(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.em9(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
a5.$5$rotulo(720,497,780,523,"1")
a5.$5$rotulo(720,475,780,453,"2")
break
case"uma_conduta":a3.$3(682,485,1)
a5.$4(714,487,744,487)
u=g0.a
t=A.m(a0.$4(744,487,4,f3))+"\n"
u.a+=t
a5.$5$rotulo(744,487,784,525,"1")
a5.$5$rotulo(744,487,784,449,"2")
break
case"continuacao":a3.$3(678,489,0.95)
for(m=0;m<3;){b5=730+m*26
b6=517-m*30
if(m<2)a5.$4(b5+8,b6-8,b5+18,b6-22);++m
a4.$3(b5,b6,""+m)}break
case"vida_fundamental":u=g0.a
t="0.89 0.94 1.00 rg 0.00 0.36 1.00 RG 3 w "+A.m(f.$1(702))+" "+A.m(f.$1(541))+" m "+A.m(f.$1(744))+" "+A.m(f.$1(529))+" l "+A.m(f.$1(744))+" "+A.m(f.$1(493))+" l "+A.m(f.$1(744))+" "+A.m(f.$1(467))+" "+A.m(f.$1(702))+" "+A.m(f.$1(451))+" "+A.m(f.$1(702))+" "+A.m(f.$1(451))+" c "+A.m(f.$1(660))+" "+A.m(f.$1(467))+" "+A.m(f.$1(660))+" "+A.m(f.$1(493))+" "+A.m(f.$1(660))+" "+A.m(f.$1(493))+" c "+A.m(f.$1(660))+" "+A.m(f.$1(529))+" l h B\n"
u.a+=t
a8.$3(702,461,0.82)
b1.$3(768,517,0.82)
a4.$3(774,469,"5o")
break
case"homicidio":a7.$0()
a8.$5$maoDireitaX$maoDireitaY(680,455,0.96,708,503)
b0.$3(708,503,0.92)
a9.$3(736,467,0.82)
a4.$3(782,531,"121")
break
case"privilegiado":a7.$0()
a8.$6$maoDireitaX$maoDireitaY$triste(680,455,0.94,706,485,!0)
b0.$3(706,485,0.82)
b1.$4$partido(720,527,0.78,!0)
a9.$3(740,467,0.8)
a4.$3(784,531,"1o")
break
case"qualificadoras":a7.$0()
a8.$6$maoDireitaX$maoDireitaY$mascara(680,455,0.96,708,503,!0)
b0.$3(708,503,0.92)
b2.$3(732,525,0.78)
a9.$3(740,467,0.8)
a4.$3(784,531,"2o")
break
case"culposo":a7.$0()
u=g0.a
t=A.m(d.$5(652,469,78,22,f5))+"\n"
u.a+=t
t=g0.a
u="0.75 0.84 1.00 rg 0.02 0.16 0.37 RG 2 w "+A.m(f.$1(668))+" "+A.m(f.$1(491))+" m "+A.m(f.$1(682))+" "+A.m(f.$1(509))+" l "+A.m(f.$1(710))+" "+A.m(f.$1(509))+" l "+A.m(f.$1(724))+" "+A.m(f.$1(491))+" l h B\n"
t.a+=u
u=g0.a
t=A.m(a0.$4(696,499,7,f6))+"\n"
u.a+=t
t=g0.a
u=A.m(a0.$5$borda(696,499,7,f3,!0))+"\n"
t.a+=u
for(u=[670,714],t=u.length,b7=0;b7<t;++b7){b8=u[b7]
s=g0.a
r=A.m(a0.$4(b8,463,9,f3))+"\n"
s.a+=r
r=g0.a
s=A.m(a0.$4(b8,463,3.5,f4))+"\n"
r.a+=s}b2.$3(690,529,0.72)
a9.$3(742,467,0.78)
a4.$3(784,531,"3o")
break
case"inducao":a7.$0()
a8.$5$maoDireitaX$maoDireitaY(680,455,0.94,710,503)
u=g0.a
t=A.m(d.$5(700,521,52,24,f4))+"\n"
u.a+=t
for(m=0;m<3;++m){u=g0.a
t=A.m(a0.$4(714+m*12,533,2.6,f3))+"\n"
u.a+=t}a5.$4(746,517,762,501)
a8.$6$cor$sentada$triste(774,455,0.88,f3,!0,!0)
a4.$3(786,535,"122")
break
case"infanticidio":a7.$0()
a8.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(700,455,0.96,746,487,718,487,!0,!0)
u=g0.a
t=A.m(a0.$4(734,487,17,"1.00 0.89 0.93"))+"\n"
u.a+=t
t=g0.a
u=A.m(a0.$5$borda(734,487,17,f5,!0))+"\n"
t.a+=u
u=g0.a
t=A.m(a0.$4(726,493,8,f6))+"\n"
u.a+=t
t=g0.a
u=A.m(a0.$5$borda(726,493,8,f3,!0))+"\n"
t.a+=u
u=g0.a
t=A.m(a0.$4(752,527,18,f7))+"\n"
u.a+=t
t=g0.a
u=A.m(a0.$4(770,527,15,f7))+"\n"
t.a+=u
a4.$3(670,531,"123")
break
case"aborto":a7.$0()
a8.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(692,455,0.96,!0,710,483,668,485)
u=g0.a
t="1 1 1 rg 0.02 0.16 0.37 RG 2 w "+A.m(f.$1(740))+" "+A.m(f.$1(479))+" 46 48 re B\n"
u.a+=t
t=g0.a
u="0.84 0.10 0.25 rg "+A.m(f.$1(740))+" "+A.m(f.$1(515))+" 46 12 re f\n"
t.a+=u
b1.$3(763,497,0.62)
a4.$3(784,535,"124")
break
default:a3.$3(682,479,0.88)
a3.$3(754,479,0.88)
u=g0.a
t="0.02 0.16 0.37 RG 2 w "+A.m(f.$1(718))+" "+A.m(f.$1(537))+" m "+A.m(f.$1(718))+" "+A.m(f.$1(521))+" l "+A.m(f.$1(682))+" "+A.m(f.$1(531))+" m "+A.m(f.$1(754))+" "+A.m(f.$1(531))+" l S\n"
u.a+=t
a4.$3(718,443,"2+")}b9=g0.a
c0=A.a([b9],x.fA)
c1=new C.dba(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dbt()
c3=new C.dbh(g1)
c4=new C.db8(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.J)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aKV([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.O(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.m(f.$1(s))+" "+A.m(f.$1(d1-6))+" m "+A.m(f.$1(s))+" "+A.m(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.n(m))
s=J.O(d0)
d2=g1.$1(s.h(d0,"titulo"))
t=d2.length
if(t>34)d3=10
else d3=t>26?11:12
d4=B.l.a_(t*d3*0.62+28,90,319)
t=g0.a
r=A.m(d.$5(b8+30,d1-30,d4,26,f3))+"\n"
t.a+=r
r=g0.a
t=A.m(e.$6(d2,b8+44,d1-21,d3,!0,f4))+"\n"
r.a+=t
d5=d1-48
d6=C.Q9(d0)
if(d6.length!==0){t=g0.a
r=A.m(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.ZN(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7){d8=t[b7]
p=g0.a
o=A.m(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7)for(p=C.ZN("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.J)(p),++d9){e0=p[d9]
n=g0.a
e1=A.m(e.$6(e0,q,d5,10,!1,f8))+"\n"
n.a+=e1
d5-=11.5}e2=g1.$1(s.h(d0,"nota"))
if(e2.length!==0){d5-=4
t=g0.a
s=A.m(d.$5(q,d5-4,64,15,"1.00 0.83 0.00"))+"\n"
t.a+=s
s=g0.a
t=A.m(e.$6("Atencao!",b8+42,d5,9,!0,f3))+"\n"
s.a+=t
d5-=16
for(t=C.ZN(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.J)(t),++b7){e0=t[b7]
r=g0.a
p=A.m(e.$6(e0,q,d5,10,!1,f3))+"\n"
r.a+=p
d5-=11}}}e3=g4.length!==0?g4:g1.$1(g3.h(0,"fonte"))
e4=c0.length
for(w=""+e4,u=e3.length!==0,t="Fonte: "+e3,e5=0;e5<e4;){a1=c0[e5]
g0.a=a1
if(u){s=A.m(e.$6(t,44,38,8,!1,f9))+"\n"
a1.a+=s}s=g0.a;++e5
r=A.m(e.$6("Estudos Juridicos - Mapas Mentais - pagina "+e5+" de "+w,44,26,8,!1,f9))+"\n"
s.a+=r}g0.a=b9
e6=g?"/XObject << /Im1 "+(5+e4*2)+" 0 R >> ":""
u=A.a([],v)
for(m=0;m<e4;++m)u.push(""+(5+m*2)+" 0 R")
w=A.a(["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+B.c.a5(u," ")+"] /Count "+w+" >>",y.e,y.j],v)
for(u="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> "+e6+">> /Contents ",e5=0;e5<e4;++e5){t=c0[e5].a
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.jf.bX(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.ju.cI(0,g6)+"\nendstream")
e7=new A.Xl($.J3())
e8=new C.dbg(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.J)(e9),++b7)e8.$1(B.b.aV(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.zs()},
dk2:function dk2(d){this.a=d},
dk9:function dk9(){},
dk4:function dk4(d){this.a=d},
dk5:function dk5(){},
dk7:function dk7(d){this.a=d},
dk8:function dk8(){},
dk6:function dk6(d,e,f){this.a=d
this.b=e
this.c=f},
dk3:function dk3(d){this.a=d},
diZ:function diZ(){},
dj_:function dj_(d){this.a=d},
dbu:function dbu(){},
dbk:function dbk(d){this.a=d},
dbl:function dbl(){},
dbe:function dbe(d){this.a=d},
dbm:function dbm(){},
dbs:function dbs(d){this.a=d},
dbp:function dbp(d){this.a=d},
dbd:function dbd(d){this.a=d},
dbb:function dbb(d,e,f){this.a=d
this.b=e
this.c=f},
dbq:function dbq(d,e,f){this.a=d
this.b=e
this.c=f},
dbr:function dbr(d,e,f){this.a=d
this.b=e
this.c=f},
dbj:function dbj(d,e){this.a=d
this.b=e},
dbc:function dbc(d,e,f){this.a=d
this.b=e
this.c=f},
dbo:function dbo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dbn:function dbn(d,e,f){this.a=d
this.b=e
this.c=f},
db9:function db9(d,e,f){this.a=d
this.b=e
this.c=f},
dbf:function dbf(d,e,f){this.a=d
this.b=e
this.c=f},
db7:function db7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dba:function dba(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dbt:function dbt(){},
dbh:function dbh(d){this.a=d},
dbi:function dbi(){},
db8:function db8(d,e){this.a=d
this.b=e},
dbg:function dbg(d){this.a=d},
dr(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dmr(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.O(d),l=C.dr(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dr(m.h(d,"titulo"))
v=A.Q(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.u(A.a8(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
break
case"n\xe3o confunda":w="O erro de leitura mais comum neste tema."
break
case"pegadinhas da banca":w="A troca que a banca faz para derrubar a quest\xe3o."
break
case"aten\xe7\xe3o":w="O cuidado final antes de fechar o tema."
break
case"localiza\xe7\xe3o":w="O lugar deste tema dentro do material."
break
default:w=""
break}if(w.length!==0)return w
u=m.h(d,"itens")
if(x.j.b(u)){m=J.bv(u,C.dvG(),x.N).bF(0,new C.dms())
t=A.B(m,m.$ti.i("G.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gP(t)
w=A.Q("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a8(m,w,"")
w=A.Q("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.u(A.a8(m,w,""))
for(r=0;r<3;++r){q=B.b.cG(s,D.bWH[r])
if(q>=35&&q<=118){p=B.b.u(B.b.Y(s,0,q))
s=p
break}}if(s.length>118){m=B.b.eC(s,A.Q("\\s+",!0,!1,!1,!1))
s=A.c3(m,0,A.cF(16,"count",x.S),A.T(m).c).a5(0," ")
m=A.Q("[,;:]+$",!0,!1,!1,!1)
s=A.a8(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aM(s,1)
return B.b.cT(o,".")?o:o+"."},
e4U(d){return C.dsl(d)},
dsl(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.C(l,k),i=J.O(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cH(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.T.bA(0,h,null)
if(g.b(w))j=J.cH(w,l,k)}catch(t){v=A.V(t)
u=A.ak(t)}l=C.dr(i.h(d,"id"))
k=C.dr(i.h(d,"tipo")).length===0?"mapa_mental":C.dr(i.h(d,"tipo"))
g=C.dr(i.h(d,"categoria"))
s=C.dr(i.h(d,"item_key"))
r=C.dr(i.h(d,"item_label"))
q=C.dr(i.h(d,n)).length===0?C.dr(J.w(j,n)):C.dr(i.h(d,n))
p=j
o=C.dr(i.h(d,m)).length===0?C.dr(J.w(j,m)):C.dr(i.h(d,m))
return new C.i4(l,k,g,s,r,q,p,o,A.a_5(i.h(d,"views")))},
aSF(d){var w,v,u,t,s,r=A.C(x.N,x.b)
for(w=J.cD(d),v=w.gR(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bq(r.bn(0,u.d,new C.dfx()),t,u.r)}v=A.a([],x.B)
for(w=w.gR(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aKa(C.dKE(t,s==null?B.uM:s)))}else v.push(u)}return v},
aSG(d){var w=0,v=A.k(x.v),u,t,s,r,q,p,o,n,m
var $async$aSG=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:m=A.C(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bq(m.bn(0,r.d,new C.dfw()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=B.uM
n=r.aKa(C.dKE(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fw(B.a6,null,q),$async$aSG)
case 8:o=0
case 7:case 4:d.length===t||(0,A.J)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aSG,v)},
dvC(d){var w=B.b.cN(B.b.u(d),A.Q("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.u(B.b.cN(B.b.cN(B.b.cN(w,A.Q("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.Q("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.Q("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
alp(d,e,f){var w,v,u=B.b.cN(B.b.u(e),A.Q("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=A.dN(u)
return d.a+"#"+w+"-"+A.a8(v," ","-")},
aSX(d){var w,v=B.b.eC(d.e,A.Q("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.a2(v,new C.dgB(),A.T(v).i("a2<1,e>")).bF(0,new C.dgC())
w=A.B(v,v.$ti.i("G.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a5(w," \u203a ")},
ek4(d,e){var w,v,u,t,s=new C.dl7(),r=D.oO.h(0,B.b.u(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aSX(d)
v=s.$1(A.a8(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cT(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.Ki(B.b.Y(v,0,180-t.length))+t}return v+".pdf"},
dKI(d){var w,v=B.b.u(d.b)
if(v.length!==0){w=A.Q("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.Q("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
dMF(d){var w=A.dN(B.b.u(d))
if(B.b.S(w,"parte"))return 0
if(B.b.S(w,"livro"))return 1
if(B.b.S(w,"titulo"))return 2
if(B.b.S(w,"capitulo"))return 3
if(B.b.S(w,"subsecao"))return 5
if(B.b.S(w,"secao"))return 4
if(B.b.S(w,"anexo"))return 0
return null},
ecg(d,e){var w,v,u=d.toUpperCase()
if(D.deK.k(0,u))return u
w=A.Q("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dfe.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aM(v,1)},
dKl(d){var w,v=B.b.eC(B.b.u(d),A.Q("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.ecg(v[w],w===0))
return B.c.a5(u," ")},
em3(d){var w,v,u,t=d.b,s=C.dKl(B.b.u(t)),r=B.b.u(d.d)
if(r.length===0){w=new A.a2(A.a(d.c.split("\n"),x.s),new C.dmw(),x.e).bF(0,new C.dmx())
v=A.B(w,w.$ti.i("G.E"))
if(v.length>1)r=B.c.a5(B.c.h7(v,1)," ")}w=A.Q("\\s+",!0,!1,!1,!1)
r=B.b.u(A.a8(r,w," "))
if(r.length===0||A.dN(r)===A.dN(t))return s
u=r===r.toUpperCase()?C.dKl(r):r
return s+" \xb7 "+u},
eeB(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=s.b
q=C.dMF(r)
if(q!=null&&!C.dKI(s)){u&1&&A.bz(p,16)
B.c.af5(p,new C.dfI(q),!0)
p.push(new A.P(q,C.em3(s)))
continue}if(!C.dKI(s))continue
o.push(s.f.length!==0?s:new C.qe(s.a,r,s.c,s.d,s.e,new A.a2(p,new C.dfJ(),v).a5(0," \u203a "),s.r))}return o},
dLM(d,e){var w,v=A.dN(e)
if(v.length===0)return d
w=A.T(d).i("S<1>")
w=A.B(new A.S(d,new C.dil(v),w),w.i("G.E"))
return w},
emM(d,e){var w=A.B(d,x.L)
B.c.bE(w,new C.dnq(new C.dnr(A.dV(e))))
return A.c3(w,0,A.cF(15,"count",x.S),A.T(w).c).bz(0)},
IF(){var w,v
try{w=$.bb().b
w===$&&A.d()
return w}catch(v){return null}},
dKZ(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.S(f,"Estatuto"))return"estatutos"
if(B.Pw.k(0,e))return"leis_penais"
w=A.Q("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.S(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.S(d,"Decreto"))return"decretos"
if(B.Py.k(0,e))return"leis_especiais"
return"ordinarias"},
aT0(){var w=0,v=A.k(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aT0=A.f(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.a0Q("mapas/leis_catalogo_reserva.json"),$async$aT0)
case 3:b2=b7
b3=b2==null||b2.length===0?B.bH:J.dg(x.j.a(B.T.bA(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.ah(b3);f.t();){e=f.gC(f)
d=J.O(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.u(J.a1(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.u(J.a1(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.u(J.a1(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.u(J.a1(a3))
a4=C.dKZ(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.u(J.a1(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.u(J.a1(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.u(J.a1(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.u(J.a1(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.u(J.a1(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.u(J.a1(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.u(J.a1(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.u(J.a1(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.u(J.a1(e))
if(e==null)e=""
J.bl(b4,new C.iw("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.IF()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a6("vade_mecum_leis").aO(0,"id, nome, slug").cq(0,"nome",!0).c9(500).aQ(0,B.br),$async$aT0)
case 10:q=b7
f=x.N
e=x.P
p=A.C(f,e)
o=A.C(f,e)
for(f=J.dg(q,e),d=A.H(f),f=new A.aY(f,f.gD(f),d.i("aY<aO.E>")),d=d.i("aO.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.u(J.a1(a0))
J.bq(p,A.dN(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.u(J.a1(a0))
J.bq(o,A.dN(a0==null?"":a0),n)}for(m=0;m<J.ao(b4);++m){n=J.w(p,A.dN(J.w(b4,m).r))
l=n==null?J.w(o,A.dN(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.u(J.a1(a0))
if(a0==null)a0=""
J.bq(b4,f,new C.iw(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.a2(f,new C.dgT(),A.T(f).i("a2<1,e>")).dw(0)
f=b4
j=new A.a2(f,new C.dgU(),A.T(f).i("a2<1,e>")).dw(0)
for(f=J.dg(q,e),e=A.H(f),f=new A.aY(f,f.gD(f),e.i("aY<aO.E>")),e=e.i("aO.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.u(J.a1(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a1(d))
if((d==null?"":d).length===0){d=A.dN(h)
b0=A.a8(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a1(d))
b0=d==null?"":d}g=b0
if(J.ao(h)===0||J.lZ(k,A.dN(h))||J.lZ(j,A.dN(g)))continue
J.bl(k,A.dN(h))
J.bl(j,A.dN(g))
d=A.m(g)
a0=A.m(h)
a1=C.dKZ("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.u(J.a1(a2))
if(a2==null)a2=""
J.bl(b4,new C.iw("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
w=9
break
case 7:t=6
b5=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:u=b4
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aT0,v)},
eni(d){var w,v=A.Q("\\s+",!0,!1,!1,!1),u=B.b.cN(B.b.u(A.a8(d,v," ")),A.Q("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.Q("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.u(B.b.cN(A.a8(u,v,""),A.Q("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.Q("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bH(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aT_(d){return C.efm(d)},
efm(d){var w=0,v=A.k(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aT_=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dtu.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dtB.bn(0,m,new C.dgH(d))
t=3
w=6
return A.b(q,$async$aT_)
case 6:p=f
u=p
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
p=$.dtB.h(0,m)
o=q
if(p==null?o==null:p===o)$.dtB.H(0,m)
w=r.pop()
break
case 5:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aT_,v)},
d9M(d){var w=0,v=A.k(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$d9M=A.f(function(a0,a1){if(a0===1)return A.h(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.u(g)
e=A.Q("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.uz
w=1
break}w=3
return A.b(A.ZY(d.b,f,d.w),$async$d9M)
case 3:t=a1
s=A.a([],x.I)
for(e=J.O(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.O(p)
n=o.h(p,"texto")
m=n==null?null:B.b.u(J.a1(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.u(J.a1(n))
l=C.ek9(n==null?"":n,m)
n=C.dMF(l)==null
k=A.Q("^\\d",!0,!1,!1,!1)
if(!k.b.test(l)&&n||m.length===0)continue
n=o.h(p,"id")
n=n==null?null:B.b.u(J.a1(n))
if((n==null?"":n).length===0)n=r+l
else{n=o.h(p,"id")
n=n==null?null:B.b.u(J.a1(n))
if(n==null)n=""}k=o.h(p,"epigrafe")
k=k==null?null:B.b.u(J.a1(k))
if(k==null)k=""
j=A.a_5(o.h(p,"ordem"))===0?q:A.a_5(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.u(J.a1(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.u(J.a1(o))
if(o==null)o=""
s.push(new C.qe(n,l,m,k,j,i,A.dN("art "+l+" "+o+" "+m)))}h=C.eeB(s)
if(h.length!==0)$.dtu.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$d9M,v)},
ek9(d,e){var w=A.Q("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bH(B.b.u(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.B(new A.eh(A.a([u,v?null:w.b[3]],x.d4),t),t.i("G.E"))
if(!v&&s.length!==0)return A.m(w.b[1])+"-"+new A.a2(s,new C.dlm(),A.T(s).i("a2<1,e>")).a5(0,"-")
return B.b.u(d)},
dhe(d){return C.efz(d)},
efz(d){var w=0,v=A.k(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dhe=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.IF()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a6("vade_mecum_artigos").aO(0,"texto").ah("id",d).fn().aQ(0,B.hU),$async$dhe)
case 7:r=f
o=r
o=C.dr(o==null?null:J.w(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.V(l)
p=A.ak(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$dhe,v)},
dMJ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.O(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.T.bA(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.c4(e,v,u):A.C(v,u)
for(s=0;s<5;++s){r=D.cjH[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dr(f.h(d,h)).length!==0?C.dr(f.h(d,h)):C.dr(f.h(d,"chave"))
if(q.length===0){p=C.dr(f.h(d,"lei_slug"))
o=C.dr(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=A.dN(o)
q="lei:"+p+"#art-"+A.a8(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dr(f.h(d,"id"))
if(C.dr(f.h(d,"tipo")).length!==0)m=C.dr(f.h(d,"tipo"))
else m=C.dr(f.h(d,"formato")).length!==0?C.dr(f.h(d,"formato")):"mapa_mental"
l=C.dr(f.h(d,"categoria"))
k=C.dr(f.h(d,g)).length!==0?C.dr(f.h(d,g)):C.dr(f.h(d,"label"))
j=C.dr(f.h(d,"titulo"))
i=C.dr(f.h(d,"fonte"))
f=f.h(d,"views")
return A.Z(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dwl(d){var w,v,u=A.a([],x.B)
for(w=J.ah(d);w.t();){v=C.dMJ(w.gC(w))
if(v!=null)u.push(C.dsl(v))}w=x.cb
u=A.B(new A.S(u,new C.dnQ(),w),w.i("G.E"))
return u},
aT5(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aT5=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.IF()
if(k==null){u=D.DD
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.ao(r)<2e4)){w=8
break}w=9
return A.b(k.a6("visuais_juridicos").aO(0,y.o).cq(0,"created_at",!1).nn(J.ao(r),J.ao(r)+999).aQ(0,B.hT),$async$aT5)
case 9:q=e
p=J.dg(q,m)
if(J.ao(p)===0){w=8
break}J.em(r,p)
if(J.ao(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.a2(m,C.dMu(),A.T(m).i("a2<1,i4>")).bF(0,new C.dh7())
m=A.B(m,m.$ti.i("G.E"))
w=10
return A.b(C.aSG(m),$async$aT5)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.V(j)
n=A.ak(j)
u=D.DD
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aT5,v)},
dJy(d){var w=x.N,v=x.z
return x.f.b(d)?J.m_(d,new C.dd8(),w,v):A.C(w,v)},
dgN(){return C.efp()},
efp(){var w=0,v=A.k(x.d),u,t,s,r,q,p,o
var $async$dgN=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:p={}
o=C.IF()
if(o==null){u=D.b5N
w=1
break}t=o.gaN().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.C(x.N,x.P)
t=new C.dgS(p,s,o,q)
w=3
return A.b(A.ep(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dgQ(o,r,q).$0(),new C.dgR(p,o).$0()],x.fG),!1,x.H),$async$dgN)
case 3:u=new C.a39(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dgN,v)},
aTk(d,e,f){return C.eic(d,e,f)},
eic(d,e,f){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$aTk=A.f(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.IF()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a6("mapas_favoritos").jr(A.Z(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aT(Date.now(),0,!1).e7().cB()],x.N,x.K),"user_id,chave").aQ(0,B.hU),$async$aTk)
case 10:w=8
break
case 9:w=11
return A.b(o.a6("mapas_favoritos").hb(0).ah("user_id",r.a).ah("chave",d).aQ(0,B.hU),$async$aTk)
case 11:case 8:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aTk,v)},
dmi(d,e){return C.elw(d,e)},
elw(d,e){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dmi=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.IF()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a6("mapas_recentes").jr(A.Z(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aT(Date.now(),0,!1).e7().cB()],x.N,x.K),"user_id,chave").aQ(0,B.hU),$async$dmi)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$dmi,v)},
efv(){var w=$.ddr
return w==null?$.ddr=new C.dh8().$0():w},
eg5(d){var w=A.T(d),v=w.i("ez<1,e>")
return A.cv(new A.ez(new A.S(d,new C.dhC(),w.i("S<1>")),new C.dhD(),v),v.i("G.E")).a},
ZF(d,e){var w=0,v=A.k(x.v),u,t,s,r,q,p
var $async$ZF=A.f(function(f,g){if(f===1)return A.h(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A.R8(r),$async$ZF)
case 3:q=g
if(x.j.b(q)&&J.cp(q)){r=J.hz(q,x.f)
u=C.dwl(A.eV(r,new C.dd_(),r.$ti.i("G.E"),x.P))
w=1
break}w=4
return A.b(C.ZZ(d,"",50),$async$ZF)
case 4:t=g
w=J.bG(t)&&B.b.u(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.ZZ("",B.b.u(e).toLowerCase(),5000),$async$ZF)
case 7:s=p.cB(g,new C.dd0(d))
t=A.B(s,s.$ti.i("G.E"))
case 6:w=J.cp(t)?8:9
break
case 8:w=10
return A.b(A.R7(r,t),$async$ZF)
case 10:case 9:u=C.dwl(t)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$ZF,v)},
aS1(d,e,f){return C.e99(d,e,f)},
e99(d,e,f){var w=0,v=A.k(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aS1=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.ZF(d,e),$async$aS1)
case 3:h=a1
w=J.bG(h)?4:5
break
case 4:r=C.IF()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a6("visuais_juridicos").aO(0,y.o).ah("item_key",d).cq(0,"created_at",!1).aQ(0,B.hU),$async$aS1)
case 12:q=a1
n=J.dg(q,x.P)
n=new A.a2(n,C.dMu(),A.H(n).i("a2<aO.E,i4>")).bF(0,new C.d9R())
m=A.B(n,n.$ti.i("G.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.V(g)
o=A.ak(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aSF(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aS1,v)},
efr(d,e){var w=C.alp(new C.iw("lei:"+B.b.u(d),"","","","","","","",""),e,"artigo")
return $.dIa.bn(0,w,new C.dgX(d,e,w))},
aSB(d,e,f){var w=0,v=A.k(x.cJ),u,t,s
var $async$aSB=A.f(function(g,h){if(g===1)return A.h(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.efr(e,f),$async$aSB)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bC(new C.deT(s),null,x.H)
w=4
return A.b(A.ag(d,!1).aF(t),$async$aSB)
case 4:u=!0
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aSB,v)},
dB4(d){return new C.yw(d)},
dj0(d,e,f,g,h){return C.ehS(d,e,f,g,h)},
ehS(d,e,a0,a1,a2){var w=0,v=A.k(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dj0=A.f(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.IF()
if(g==null)throw A.t(D.b5O)
r=g.gaN().e.a
if(r==null)throw A.t(D.b5R)
t=4
l=g.ax
l===$&&A.d()
k=x.N
j=A.Z(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.ky("visual-juridico-gerar",A.Z(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aQ(0,B.JK),$async$dj0)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.T.bA(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.dB4(C.dr(J.w(p,"error")))
throw A.t(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.t(D.b5P)
n=C.dsl(J.cH(o,k,x.z))
l=n.r
if(l.gab(l))throw A.t(D.b5Q)
l=B.c.gP(C.aSF(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.V(f)
if(l instanceof C.yw)throw f
else{m=l
l=C.dB4("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.m(m))
throw A.t(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$dj0,v)},
e3U(){return new C.Hg(null)},
dms:function dms(){},
Wk:function Wk(d,e,f){this.c=d
this.d=e
this.a=f},
aPf:function aPf(d,e){var _=this
_.d=$
_.e=!1
_.cb$=d
_.ap$=e
_.c=_.a=null},
d6E:function d6E(d,e){this.a=d
this.b=e},
aI5:function aI5(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
iw:function iw(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
qe:function qe(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
i4:function i4(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dfx:function dfx(){},
dfw:function dfw(){},
dgB:function dgB(){},
dgC:function dgC(){},
dl7:function dl7(){},
dmw:function dmw(){},
dmx:function dmx(){},
dfI:function dfI(d){this.a=d},
dfJ:function dfJ(){},
dil:function dil(d){this.a=d},
dnr:function dnr(d){this.a=d},
dnq:function dnq(d){this.a=d},
dgT:function dgT(){},
dgU:function dgU(){},
dgH:function dgH(d){this.a=d},
dlm:function dlm(){},
dnQ:function dnQ(){},
dh7:function dh7(){},
BJ:function BJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a39:function a39(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dd8:function dd8(){},
dgS:function dgS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgQ:function dgQ(d,e,f){this.a=d
this.b=e
this.c=f},
dgR:function dgR(d,e){this.a=d
this.b=e},
dgO:function dgO(){},
dgP:function dgP(){},
dh8:function dh8(){},
dhC:function dhC(){},
dhD:function dhD(){},
dd_:function dd_(){},
dd0:function dd0(d){this.a=d},
d9R:function d9R(){},
dgX:function dgX(d,e,f){this.a=d
this.b=e
this.c=f},
deT:function deT(d){this.a=d},
yw:function yw(d){this.a=d},
aae:function aae(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aBn:function aBn(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cb$=d
_.ap$=e
_.c=_.a=null},
bLd:function bLd(d,e){this.a=d
this.b=e},
aib:function aib(d){this.a=d},
aOG:function aOG(d,e){var _=this
_.d=$
_.e=!1
_.cb$=d
_.ap$=e
_.c=_.a=null},
d56:function d56(d){this.a=d},
d55:function d55(d){this.a=d},
Hg:function Hg(d){this.a=d},
ahG:function ahG(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as="constituicoes"
_.at="todos"
_.ay=_.ax=""
_.ch=30
_.CW=60
_.cx="todos"
_.cy=""
_.db=76
_.dy=_.dx=null
_.fr=l
_.fx=m
_.fy=n
_.go=!0
_.k1=_.id=!1
_.k3=_.k2=null
_.k4=o
_.ok=p
_.c=_.a=null},
cPi:function cPi(d){this.a=d},
cOV:function cOV(){},
cOW:function cOW(){},
cOX:function cOX(){},
cOY:function cOY(){},
cOZ:function cOZ(){},
cP_:function cP_(d,e,f){this.a=d
this.b=e
this.c=f},
cP0:function cP0(d){this.a=d},
cP1:function cP1(){},
cP2:function cP2(){},
cOR:function cOR(d,e){this.a=d
this.b=e},
cOS:function cOS(d){this.a=d},
cPj:function cPj(){},
cOT:function cOT(){},
cOU:function cOU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cOG:function cOG(d,e,f){this.a=d
this.b=e
this.c=f},
cOE:function cOE(d){this.a=d},
cOF:function cOF(d){this.a=d},
cPw:function cPw(d,e){this.a=d
this.b=e},
cPv:function cPv(d){this.a=d},
cOr:function cOr(d,e,f){this.a=d
this.b=e
this.c=f},
cOs:function cOs(d,e){this.a=d
this.b=e},
cOt:function cOt(d){this.a=d},
cOu:function cOu(){},
cOv:function cOv(d,e){this.a=d
this.b=e},
cOw:function cOw(d){this.a=d},
cOx:function cOx(d,e){this.a=d
this.b=e},
cOy:function cOy(d,e){this.a=d
this.b=e},
cOz:function cOz(d){this.a=d},
cQ3:function cQ3(d){this.a=d},
cQ4:function cQ4(d){this.a=d},
cQ5:function cQ5(d){this.a=d},
cPR:function cPR(d){this.a=d},
cPS:function cPS(d,e,f){this.a=d
this.b=e
this.c=f},
cPT:function cPT(d){this.a=d},
cOA:function cOA(d){this.a=d},
cP7:function cP7(){},
cP8:function cP8(){},
cP9:function cP9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cP6:function cP6(d){this.a=d},
cOQ:function cOQ(d,e){this.a=d
this.b=e},
cPC:function cPC(){},
cPB:function cPB(d){this.a=d},
cPU:function cPU(){},
cPV:function cPV(d,e){this.a=d
this.b=e},
cPD:function cPD(d){this.a=d},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPh:function cPh(){},
cOH:function cOH(d){this.a=d},
cOI:function cOI(d){this.a=d},
cOJ:function cOJ(d){this.a=d},
cOK:function cOK(d){this.a=d},
cOM:function cOM(d){this.a=d},
cOL:function cOL(d,e){this.a=d
this.b=e},
cON:function cON(d,e){this.a=d
this.b=e},
cPG:function cPG(){},
cPF:function cPF(d,e){this.a=d
this.b=e},
cOP:function cOP(d,e){this.a=d
this.b=e},
cOO:function cOO(d,e){this.a=d
this.b=e},
cPc:function cPc(d){this.a=d},
cPb:function cPb(d){this.a=d},
cPa:function cPa(d,e){this.a=d
this.b=e},
cOo:function cOo(d,e){this.a=d
this.b=e},
cOp:function cOp(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cOn:function cOn(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cOm:function cOm(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
cOi:function cOi(d){this.a=d},
cOj:function cOj(d,e){this.a=d
this.b=e},
cOh:function cOh(d,e){this.a=d
this.b=e},
cOl:function cOl(){},
cOk:function cOk(d,e){this.a=d
this.b=e},
cPo:function cPo(d,e){this.a=d
this.b=e},
cPn:function cPn(d,e){this.a=d
this.b=e},
cPk:function cPk(d,e){this.a=d
this.b=e},
cPI:function cPI(d,e){this.a=d
this.b=e},
cPH:function cPH(d,e){this.a=d
this.b=e},
cPf:function cPf(d,e){this.a=d
this.b=e},
cPe:function cPe(d,e){this.a=d
this.b=e},
cPg:function cPg(d){this.a=d},
cPd:function cPd(d){this.a=d},
cP5:function cP5(d,e){this.a=d
this.b=e},
cP4:function cP4(d,e){this.a=d
this.b=e},
cPZ:function cPZ(d){this.a=d},
cQ_:function cQ_(d){this.a=d},
cQ0:function cQ0(d){this.a=d},
cQ1:function cQ1(d){this.a=d},
cQ2:function cQ2(d){this.a=d},
cPy:function cPy(d,e){this.a=d
this.b=e},
cPz:function cPz(d,e){this.a=d
this.b=e},
cPx:function cPx(d){this.a=d},
cPA:function cPA(d){this.a=d},
cP3:function cP3(d,e,f){this.a=d
this.b=e
this.c=f},
cOq:function cOq(d){this.a=d},
cPP:function cPP(){},
cPQ:function cPQ(){},
cPY:function cPY(d,e,f){this.a=d
this.b=e
this.c=f},
cPX:function cPX(d){this.a=d},
cPW:function cPW(d,e){this.a=d
this.b=e},
cPu:function cPu(){},
cPs:function cPs(d,e){this.a=d
this.b=e},
cPr:function cPr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPt:function cPt(){},
cPp:function cPp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cPq:function cPq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cOB:function cOB(d){this.a=d},
cOD:function cOD(d,e){this.a=d
this.b=e},
cOC:function cOC(d,e){this.a=d
this.b=e},
cPK:function cPK(d){this.a=d},
cPL:function cPL(d,e){this.a=d
this.b=e},
cPM:function cPM(){},
cPN:function cPN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cPO:function cPO(d){this.a=d},
cPJ:function cPJ(d){this.a=d},
cPl:function cPl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cPm:function cPm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Y4:function Y4(d,e){this.c=d
this.a=e},
HI:function HI(d,e){this.c=d
this.a=e},
aiX:function aiX(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=$
_.c=_.a=null},
d83:function d83(d){this.a=d},
d87:function d87(d){this.a=d},
d88:function d88(d,e){this.a=d
this.b=e},
d89:function d89(d){this.a=d},
d8a:function d8a(d){this.a=d},
d7L:function d7L(d){this.a=d},
d7X:function d7X(d,e){this.a=d
this.b=e},
d7Z:function d7Z(d){this.a=d},
d7Y:function d7Y(){},
d86:function d86(){},
d85:function d85(d){this.a=d},
d82:function d82(d){this.a=d},
d8_:function d8_(d){this.a=d},
d80:function d80(d){this.a=d},
d81:function d81(d){this.a=d},
d8b:function d8b(d,e){this.a=d
this.b=e},
d8c:function d8c(d){this.a=d},
d8d:function d8d(d,e,f){this.a=d
this.b=e
this.c=f},
d8e:function d8e(d){this.a=d},
d8f:function d8f(d,e){this.a=d
this.b=e},
d7W:function d7W(d,e,f){this.a=d
this.b=e
this.c=f},
d7R:function d7R(d,e){this.a=d
this.b=e},
d7S:function d7S(d){this.a=d},
d7O:function d7O(){},
d7P:function d7P(d,e,f){this.a=d
this.b=e
this.c=f},
d7N:function d7N(d,e,f){this.a=d
this.b=e
this.c=f},
d7Q:function d7Q(d,e,f){this.a=d
this.b=e
this.c=f},
d7V:function d7V(){},
d84:function d84(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
d7U:function d7U(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d7T:function d7T(d){this.a=d},
d7M:function d7M(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
adB:function adB(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
c5Z:function c5Z(){},
c61:function c61(){},
c60:function c60(d,e,f){this.a=d
this.b=e
this.c=f},
c6_:function c6_(d,e,f){this.a=d
this.b=e
this.c=f},
c5Y:function c5Y(){},
c62:function c62(d,e,f){this.a=d
this.b=e
this.c=f},
aEq:function aEq(d){this.a=d},
aMD:function aMD(d){this.a=d},
aDw:function aDw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bRS:function bRS(d){this.a=d},
aPH:function aPH(d,e,f){this.b=d
this.c=e
this.a=f},
d72:function d72(d,e){this.a=d
this.b=e},
acl:function acl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
acm:function acm(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
bY1:function bY1(d){this.a=d},
bY2:function bY2(d,e){this.a=d
this.b=e},
bY3:function bY3(d){this.a=d},
bY6:function bY6(){},
bY4:function bY4(d){this.a=d},
bY5:function bY5(d){this.a=d},
ajh:function ajh(){},
akz:function akz(){},
akF:function akF(){},
awb:function awb(d,e,f,g){var _=this
_.dk$=d
_.aC$=e
_.du$=f
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=g
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
aLp:function aLp(){},
axS:function axS(d,e){this.c=d
this.a=e},
aMZ:function aMZ(d,e,f){var _=this
_.p1=$
_.p2=d
_.c=_.b=_.a=_.CW=_.ay=null
_.d=$
_.e=e
_.r=_.f=null
_.w=f
_.z=_.y=null
_.Q=!1
_.as=!0
_.at=!1},
a0Q(d){var w=0,v=A.k(x.dk),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$a0Q=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=A.qa(d)
if(J.ao(l)===0){u=null
w=1
break}t=4
w=7
return A.b(A.Q4(A.cV(l,0,null),null).aQ(0,B.eV),$async$a0Q)
case 7:r=f
w=r.b>=200&&r.b<300?8:9
break
case 8:q=B.aR.cI(0,r.w)
w=J.ao(q)!==0?10:11
break
case 10:w=12
return A.b(A.a0R(l,r.w,!0),$async$a0Q)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.V(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:w=13
return A.b(A.a0S(l),$async$a0Q)
case 13:m=f
u=m==null?null:B.aR.cI(0,m)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$a0Q,v)},
ZZ(d,e,f){return C.ef2(d,e,f)},
ef2(a3,a4,a5){var w=0,v=A.k(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$ZZ=A.f(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A.dL4()
if(a0==null){u=B.bH
w=1
break}i=A.a([],x.J)
h=B.b.u(a3)
g=h.length!==0
if(g)i.push(new A.P("item_key",h))
if(g)i.push(new A.P("chave",h))
h=B.b.u(a4)
if(h.length!==0)i.push(new A.P("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
case 9:if(!(J.ao(r)<a5)){w=10
break}w=11
return A.b(a0.a6("mapas_conteudo").iw(0).nn(J.ao(r),J.ao(r)+999).aQ(0,B.hT),$async$ZZ)
case 11:q=a7
p=J.dg(q,i)
if(J.ao(p)===0){w=10
break}J.em(r,p)
if(J.ao(p)<1000){w=10
break}w=9
break
case 10:u=r
w=1
break
t=2
w=8
break
case 6:t=5
a1=s.pop()
o=A.V(a1)
n=A.ak(a1)
u=B.bH
w=1
break
w=8
break
case 5:w=2
break
case 8:case 4:g=x.P,e=0
case 12:if(!(e<i.length)){w=14
break}d=i[e]
m=null
l=null
m=d.a
l=d.b
t=16
w=19
return A.b(a0.a6("mapas_conteudo").iw(0).ah(m,l).c9(a5).aQ(0,B.br),$async$ZZ)
case 19:k=a7
j=J.dg(k,g)
if(!J.bG(j)){d=j
u=d
w=1
break}t=2
w=18
break
case 16:t=15
a2=s.pop()
w=18
break
case 15:w=2
break
case 18:case 13:i.length===h||(0,A.J)(i),++e
w=12
break
case 14:u=B.bH
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$ZZ,v)}},D,E,F,G
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[8],C)
D=c[50]
E=c[45]
F=c[51]
G=c[52]
C.EF.prototype={}
C.atl.prototype={
vq(d){return this.bSR(d)},
bSR(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$vq=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.t(A.aN("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.b_(0),$async$vq)
case 7:if(!J.x(q,r.b)){w=1
break}w=8
return A.b(A.anM(k),$async$vq)
case 8:p=f
if(!J.x(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.aUT(p),$async$vq)
case 12:w=10
break
case 11:w=13
return A.b(m.KZ(k),$async$vq)
case 13:A.a0P(k,!1)
case 10:w=14
return A.b(m.hg(1),$async$vq)
case 14:if(!J.x(q,r.b)){w=1
break}w=15
return A.b(m.dU(0),$async$vq)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.V(j)
n=A.ak(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$vq,v)},
hB(){var w=0,v=A.k(x.H),u=this
var $async$hB=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.b_(0),$async$hB)
case 2:return A.i(null,v)}})
return A.j($async$hB,v)},
lJ(){var w=0,v=A.k(x.H),u=this
var $async$lJ=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lJ)
case 2:return A.i(null,v)}})
return A.j($async$lJ,v)}}
C.anp.prototype={
B(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.o(999)
if(v){u=A.aS(B.f,D.HU,B.AX,p,D.bh9,p,p,q.y,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iL,p),"Bloco anterior",B.eC)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.fk(p,D.cP,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iL,p)
u=A.dt(B.w,A.F(A.a([u,A.aS(B.f,D.aCb,p,p,A.af(t?B.M4:B.kz,p,p,p,p,22),p,D.auu,q.x,B.U,p,r,s,B.eC),A.aS(B.f,D.HU,B.AX,p,D.bfY,p,p,q.z,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iL,p),"Pr\xf3ximo bloco",B.eC),A.aS(B.f,D.HU,B.AX,p,D.bdH,p,p,q.Q,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iL,p),"Parar narra\xe7\xe3o",B.eC)],x.p),B.j,p,B.ah,B.F,0,p,p),B.h,B.b1)}else{u=A.c0(D.cP,p,p,p,p,B.f,p,B.oY,B.XK,p,new A.bc(A.o(12),B.x),p,p,p)
u=A.dt(B.w,A.d4(D.bfc,D.auu,A.c(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.ic,p,p,p),q.x,u),B.h,B.b1)}return A.aK(!1,B.B,!0,o,new A.a0(p,52,new A.aI(B.R,p,B.Z,B.r,A.a([A.cI(0,A.aU(u,p,p,p),p),A.b7(0,A.cM(D.aBe,A.fl(D.aNU,p,p,p,3,p,p,B.l.a_(w,0,1),D.awI),B.X,p),p,p,0,0,p,p)],x.p),p),p),B.h,B.VH,0,D.e0A,p,p,p,p,B.N)}}
C.Wk.prototype={
N(){return new C.aPf(null,null)}}
C.aPf.prototype={
a0(){var w,v=this
v.a4()
w=A.cc(null,D.aXL,null,1,null,v)
v.d!==$&&A.bO()
v.d=w},
b9(){var w,v=this
v.bK()
w=v.c
w.toString
if(A.a5(w,B.aV,x.w).w.ax){w=v.d
w===$&&A.d()
w.b_(0)
w.sA(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.d()
w.mm(0,0)},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b1q()},
B(d){var w=null,v=A.a5(d,B.aV,x.w).w,u=this.d
u===$&&A.d()
return new A.eP(!0,new A.dF(new A.a0(32,32,A.db(u,new C.d6E(this,v.ax),w,w),w),w),w)}}
C.aI5.prototype={
aH(d,e){var w,v,u,t,s,r,q=this,p=new A.r(e.a/2,e.b/2)
if(q.e){$.aC()
w=A.aZ()
w.r=q.d.j(0.32).gA(0)
w.b=B.b9
w.c=2
d.b6(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a1(v+D.c07[t],1)
$.aC()
r=new A.cY(B.b0,B.aQ,B.b6,B.b7,B.b2)
r.r=u.j((1-s)*0.55*w).gA(0)
r.b=B.b9
r.c=1.7
d.b6(p,5+10*s,r)}},
cV(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.q(0,w.d)||d.e!==w.e}}
C.iw.prototype={}
C.qe.prototype={}
C.i4.prototype={
aKa(d){var w=this
return new C.i4(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)}}
C.BJ.prototype={}
C.a39.prototype={}
C.yw.prototype={
n(d){return this.a},
$ibn:1}
C.aae.prototype={
N(){return new C.aBn(null,null)}}
C.aBn.prototype={
a0(){var w,v,u=this,t=null
u.a4()
w=A.cc(t,D.aXh,t,1,t,u)
u.d!==$&&A.bO()
u.d=w
v=B.l.a_(u.a.e*0.16,0,0.55)
w=A.dc(new A.f3(v,v+0.42,B.fq),w,t)
u.e!==$&&A.bO()
u.e=w},
b9(){var w,v,u=this
u.bK()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.a5(w,B.aV,x.w).w
v=u.d
if(w.ax){v===$&&A.d()
v.sA(0,1)}else{v===$&&A.d()
v.c8(0)}},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b_P()},
B(d){var w=this.a.c,v=this.e
v===$&&A.d()
return A.db(v,new C.bLd(this,w),null,null)}}
C.aib.prototype={
N(){return new C.aOG(null,null)}}
C.aOG.prototype={
a0(){var w,v=this
v.a4()
w=A.cc(null,D.aXf,null,1,null,v)
v.d!==$&&A.bO()
v.d=w},
b9(){var w,v,u=this
u.bK()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.a5(w,B.aV,x.w).w
v=u.d
if(w.ax){v===$&&A.d()
v.sA(0,0.35)}else{v===$&&A.d()
v.h0(0)}},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b1f()},
B(d){var w=null,v=this.d
v===$&&A.d()
return new A.e8(!0,new A.eP(!0,new A.dF(A.db(v,new C.d56(this),w,w),w),w),w)}}
C.Hg.prototype={
N(){var w=$.aD()
return new C.ahG(B.DC,D.a87,D.cwb,B.t,B.t,B.t,D.a88,B.uM,D.Ne,D.Nf,D.uz,new A.cJ(B.bl,w),new A.cJ(B.bl,w))}}
C.ahG.prototype={
a0(){var w=this
w.a4()
w.a.toString
w.k2=null
w.Gw()},
p(){var w=this.k4,v=$.aD()
w.a3$=v
w.Z$=0
w=this.ok
w.a3$=v
w.Z$=0
this.a7()},
gBk(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bG(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.bR3[v]
t=u.a
s=A.dN(t)
w.push(new C.iw("materia:"+A.a8(s," ","-"),t,n,u.b,p+t+o,"","","",t))}return w}w=A.a([],x.A)
for(t=J.ah(this.d);t.t();){s=t.gC(t)
r=s.a
q=A.dN(r)
w.push(new C.iw("materia:"+A.a8(q," ","-"),r,n,A.AB(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaFJ(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.bTL[w]
u=v.b
t=v.c
s.push(new C.iw("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
Zr(d){var w
if(d==="materias")return this.gBk()
if(d==="sumulas")return this.gaFJ()
w=J.cB(this.e,new C.cPi(d))
w=A.B(w,w.$ti.i("G.E"))
return w},
gaGr(){var w=A.B(this.gBk(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaFJ())
return w},
Gw(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Gw=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.wU(),$async$Gw)
case 3:t=5
r.a.toString
o=A.duU().bZ(new C.cOV())
r.a.toString
n=C.aT0().bZ(new C.cOW())
m=C.efv().bZ(new C.cOX())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.ep(A.a([o,n,A.ep(A.a([m,C.aT5().bZ(new C.cOY())],x.cY),!1,l).b3(new C.cOZ(),k)],x.G),!1,k),$async$Gw)
case 8:q=e
if(r.c==null){w=1
break}p=C.aSF(l.a(J.w(q,2)))
r.l(new C.cP_(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.cP0(r))
w=7
break
case 4:w=2
break
case 7:i=A.h2(J.cB(r.e,new C.cP1()))
if(i!=null)C.aT_(i).bZ(new C.cP2())
r.Mn()
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Gw,v)},
Mn(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Mn=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k2!=null){w=1
break}t=4
q=new A.zk()
w=7
return A.b(q.pw(),$async$Mn)
case 7:p=e
w=8
return A.b(q.I0(p),$async$Mn)
case 8:o=e
if(r.c!=null)r.l(new C.cOR(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.cOS(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Mn,v)},
Ot(d){return this.bsw(d)},
bsw(d){var w=0,v=A.k(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Ot=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bf(),$async$Ot)
case 7:r=f
q=A.bd(J.w(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bv(x.j.a(B.T.bA(0,q,null)),C.dvG(),x.N).bF(0,new C.cPj())
p=A.B(p,p.$ti.i("G.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.t
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Ot,v)},
wU(){return this.bb5()},
bb5(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$wU=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:j={}
w=3
return A.b(r.Ot("vj:favoritos"),$async$wU)
case 3:i=a1
w=4
return A.b(r.Ot("vj:recentes"),$async$wU)
case 4:h=a1
w=5
return A.b(A.E9("mapas_mentais"),$async$wU)
case 5:g=a1
f=x.N
e=x.P
j.a=A.C(f,e)
t=7
w=10
return A.b(A.bf(),$async$wU)
case 10:q=a1
p=A.bd(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.T.bA(0,p,null)
if(x.f.b(o))j.a=J.m_(o,new C.cOT(),f,e)}t=2
w=9
break
case 7:t=6
d=s.pop()
n=A.V(d)
m=A.ak(d)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dgN(),$async$wU)
case 11:k=a1
if(r.c==null){w=1
break}r.l(new C.cOU(j,r,k,g,i,h))
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$wU,v)},
xn(){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$xn=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bf(),$async$xn)
case 6:r=e
w=7
return A.b(r.aP("String","vj:favoritos",B.T.bs(s.w,null)),$async$xn)
case 7:o=s.x
w=8
return A.b(r.aP("String","vj:recentes",B.T.bs(A.c3(o,0,A.cF(60,"count",x.S),A.T(o).c).bz(0),null)),$async$xn)
case 8:w=9
return A.b(r.aP("String","vj:metadados",B.T.bs(s.Q,null)),$async$xn)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.V(m)
p=A.ak(m)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$xn,v)},
aCS(d,e,f,g,h,i){var w=x.N,v=A.c6(this.Q,w,x.P)
v.m(0,d,A.Z(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
Bj(d,e,f,g,h,i){return this.b5N(d,e,f,g,h,i)},
btT(d,e,f,g,h){return this.Bj(d,e,f,g,h,"")},
btU(d,e,f,g,h){return this.Bj(d,"",e,f,g,h)},
btS(d,e,f,g){return this.Bj(d,"",e,f,"",g)},
adU(d,e,f){return this.Bj(d,"",e,f,"","")},
b5N(d,e,f,g,h,i){var w=0,v=A.k(x.H),u=this,t,s
var $async$Bj=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aCS(d,e,f,g,h,i)
u.l(new C.cOG(u,s,d))
w=2
return A.b(u.xn(),$async$Bj)
case 2:A.IV("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.aTk(d,t==null?B.c_:t,s)
return A.i(null,v)}})
return A.j($async$Bj,v)},
ZT(d,e,f,g,h){return this.bu4(d,e,f,g,h)},
bu4(d,e,f,g,h){var w=0,v=A.k(x.H),u=this,t
var $async$ZT=A.f(function(i,j){if(i===1)return A.h(j,v)
for(;;)switch(w){case 0:u.aCS(d,"",e,f,g,h)
u.l(new C.cPw(u,d))
w=2
return A.b(u.xn(),$async$ZT)
case 2:A.xy("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.dmi(d,t==null?B.c_:t)
A.Qd(g,1,"mapas_mentais",e.b,1)
return A.i(null,v)}})
return A.j($async$ZT,v)},
Al(d,e){return this.b3H(d,e)},
aqy(d){return this.Al(d,null)},
b3H(a0,a1){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Al=A.f(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.ok.cC(0,B.ci)
r.l(new C.cOr(r,a0,a1))
t=4
j=a0.c
w=j==="materias"?7:9
break
case 7:i={}
j=r.d
h=a0.x
q=A.aSI(j,h.length===0?a0.b:h)
j=q
g=j==null?null:j.c
if(g==null)g=D.Ne
i.a=g
w=g.length===0&&C.IF()!=null?10:11
break
case 10:t=13
w=16
return A.b(A.a__(a0.b),$async$Al)
case 16:p=a3
o=A.a([],x._)
for(j=J.ah(p);j.t();){n=j.gC(j)
J.bl(o,new A.pR(n.a,n.c,D.Nf))}i.a=o
t=4
w=15
break
case 13:t=12
e=s.pop()
m=A.V(e)
l=A.ak(e)
w=15
break
case 12:w=4
break
case 15:case 11:if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cOs(i,r))
w=a1!=null?17:18
break
case 17:w=19
return A.b(r.Ly(a1),$async$Al)
case 19:case 18:w=8
break
case 9:w=j==="sumulas"||j==="jurisprudencia"?20:22
break
case 20:if(r.c!=null)r.l(new C.cOt(r))
w=21
break
case 22:r.a.toString
w=23
return A.b(C.aT_(a0).bZ(new C.cOu()),$async$Al)
case 23:k=a3
if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cOv(r,k))
case 21:case 8:t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c!=null)r.l(new C.cOw(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Al,v)},
Ly(d){return this.b4e(d)},
b4e(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Ly=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=r.dx
if(m==null){w=1
break}r.ok.cC(0,B.ci)
r.l(new C.cOx(r,d))
if(d.c.length!==0){w=1
break}t=4
p=d.a
w=7
return A.b(A.aT6(m.b,p),$async$Ly)
case 7:q=f
if(r.c!=null){o=r.dy
p=(o==null?null:o.a)!==p}else p=!0
if(p){w=1
break}r.l(new C.cOy(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.l(new C.cOz(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Ly,v)},
bu0(){var w,v=this
if(v.dy!=null){v.l(new C.cQ3(v))
v.ok.cC(0,B.ci)
return}if(v.dx!=null){v.l(new C.cQ4(v))
v.ok.cC(0,B.ci)
return}if(v.at!=="todos"){v.l(new C.cQ5(v))
return}v.a.toString
w=v.c
w.toString
A.fR(w)},
rG(d,e,f,g,h){return this.bGa(d,e,f,g,h)},
bG9(d,e,f,g){return this.rG(d,e,f,g,"")},
aFl(d,e,f,g){return this.rG("",d,e,f,g)},
bGa(a4,a5,a6,a7,a8){var w=0,v=A.k(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$rG=A.f(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.alp(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cN(a7,A.Q("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.aw(x.N)
for(g=J.ah(D.oO.gbV(D.oO));g.t();){f=g.gC(g)
if(q.f.U(0,A.m(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k2===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.OS(),$async$rG)
case 5:w=1
break
case 4:w=6
return A.b(q.bhm(h),$async$rG)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.m(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.Am(e,a1,a5,p,a7,a8),$async$rG)
case 9:w=1
break
case 8:h=q.k2===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.OS(),$async$rG)
case 12:w=1
break
case 11:q.l(new C.cPR(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bl(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bl(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bl(n,a4)
m=J.AK(n," ")
q.a.toString
w=17
return A.b(C.ejB().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$rG)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.U(0,l.d+"|mapa_mental")
q.l(new C.cPS(q,l,k))
w=18
return A.b(q.Am(l,a1,a5,p,a7,a8),$async$rG)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.V(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.X(x.q).f
n.aA(A.bV(null,null,null,null,null,B.r,null,A.c(j instanceof C.yw?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.kp,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.cPT(q))
w=r.pop()
break
case 16:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$rG,v)},
Am(d,e,f,g,h,i){return this.b4n(d,e,f,g,h,i)},
b4n(d,e,f,g,h,i){var w=0,v=A.k(x.H),u,t=this,s,r
var $async$Am=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ZT(e,f,g,h,i),$async$Am)
case 3:s=t.c
if(s==null){w=1
break}r=A.bC(new C.cOA(d),null,x.H)
w=4
return A.b(A.ag(s,!1).aF(r),$async$Am)
case 4:case 1:return A.i(u,v)}})
return A.j($async$Am,v)},
bhm(d){var w,v=null,u=D.oO.gbU(D.oO),t=u.hx(u,new C.cP7())
u=D.oO.gbU(D.oO)
w=u.eW(u,new C.cP8()).bz(0)
u=this.c
u.toString
return A.d_(B.G,v,new C.cP9(this,t,d,w),v,u,!0,!0,!0,v,v,!1,!1,x.N)},
ato(d,e,f,g,h){var w,v,u,t=null,s=A.o(g?18:14),r=g?58:40,q=g?58:40,p=B.bS.j(g?0.3:0.14),o=g?A.a3(B.dH.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.p(t,A.af(m,l,t,t,t,g?32:23),B.h,t,t,new A.q(p,t,o,t,t,t,B.ac),t,q,t,t,t,t,t,r)
r=n[0]
r=A.dt(B.ab,A.c(r,t,1,t,t,!1,A.a6(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.K,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.b1)
q=g?5:4
p=x.p
q=A.a([r,new A.a0(t,q,t,t)],p)
if(g)q.push(A.c(n[1],t,2,B.u,t,t,A.a6(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.c(n[1],t,3,B.Qx,t,!0,B.vD,t,t,t))
w=A.u(q,B.n,t,B.ah,B.e,0,B.i)
r=e.a
q=x.O
v=new C.aae(g,h,f,new A.L("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bzi:t
m=g?t:D.aPo
l=g?B.bS:B.cp
l=A.a3(l,g?1.6:1)
u=g?A.a([new A.bJ(0,B.ao,B.bS.j(0.28),B.i5,18)],x.V):t
p=g?A.cM(s,new A.aI(B.R,t,B.Z,B.r,A.a([D.cY4,new A.y(B.Yj,A.u(A.a([A.F(A.a([k,B.dV,A.R(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.y,new A.bX(B.aH,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.X,t):new A.y(D.aZ6,A.F(A.a([k,B.rf,A.R(w,1),B.ai,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aK(!1,B.B,!0,s,A.ar(!1,s,!0,A.p(t,p,B.h,t,new A.aA(0,1/0,o,1/0),new A.q(m,t,l,s,u,n,B.k),t,t,t,t,B.U,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cOQ(d,e),t,t,t,t,t,t,t),B.h,B.G,0,new A.L("mapas-formato-"+r,q),t,t,t,t,B.N)},
OS(){var w=0,v=A.k(x.H),u=this,t
var $async$OS=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.d_(B.G,null,new C.cPC(),null,t,!0,!0,!1,null,null,!1,!1,x.H),$async$OS)
case 2:return A.i(null,v)}})
return A.j($async$OS,v)},
B(d){var w,v,u=this,t=null,s=A.a([u.dx==null?u.bH7(d):u.bH8(d)],x.p)
if(u.k1){w=B.A.j(0.86)
v=A.o(22)
s.push(A.cI(0,new A.fn(w,!0,A.aU(A.p(t,D.aT9,B.h,t,t,new A.q(B.v,t,A.a3(B.cp,1),v,t,t,B.k),t,t,t,t,B.BM,t,t,300),t,t,t),t),t))}return A.aK(!1,B.B,!0,t,new A.aI(B.R,t,B.Z,B.r,s,t),B.h,B.Q,0,t,t,t,t,t,B.N)},
bH7(d){var w,v,u=this,t=null,s=A.a5(d,B.Y,x.w).w.a.a>=1024,r=s?56:16,q=B.b.u(u.ax).length!==0,p=q?u.bCP():C.dLM(u.Zr(u.as),u.ax),o=new C.cPU(),n=u.arn(d,s),m=s?n:n-32,l=x.p
m=A.a([new A.d8(new A.aI(B.R,t,B.Z,B.h,A.a([new A.y(new A.M(0,m,0,0),u.b9u(s),t),u.btX(d)],l),t),t),new A.iN(new A.M(r,14,r,0),new A.d8(o.$1(u.b7g()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iN(new A.M(r,16,r,48),new A.d8(o.$1(A.u(A.a([A.c(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,B.fX,t,t,t),B.y,new C.cPV(u,p).$0()],l),B.aD,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iN(new A.M(r,20,w,0),new A.d8(o.$1(u.bEm()),t),t),new A.iN(new A.M(r,24,r,0),new A.d8(o.$1(u.bi1()),t),t),new A.iN(new A.M(r,24,r,48),new A.d8(o.$1(u.bEn()),t),t)],l))}return A.o7(t,B.r,t,B.E,B.bO,t,t,!1,t,t,B.C,m)},
bCP(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=A.dN(a0.ax),a3=A.a([],x.A),a4=A.aw(x.N)
for(w=a0.gaGr(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=A.dN(t.b+" "+t.d)
if(A.fd(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.ah(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.J)(s),++u){m=s[u]
l=m.a
k=A.dN(l)
if(A.fd(k,a2,0)){t=B.c.f7(a0.gBk(),new C.cPD(v),new C.cPE(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iw(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.J)(k),++g){f=k[g]
e=f.b
d=A.dN(e)
if(!A.fd(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iw(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c3(a3,0,A.cF(100,"count",x.S),x.L).bz(0)},
btX(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="PlayfairDisplay",a0=x.w,a1=A.a5(a3,B.Y,a0).w.a.a>=1024,a2=a1?0:A.a5(a3,B.bj,a0).w.r.b
a0=this.arn(a3,a1)
w=A.cI(0,new A.mx(A.dn("assets/images/praticar/mapas-mentais-hero.webp",D.SK,e,e,e,e,new C.cPh(),!1,B.aX,B.aY,!0,e,e,e,e,e),D.SK,e),e)
v=a1?56:16
u=a1?16:14+a2
t=a1?56:16
s=a1?14:18
r=B.A.j(0.42)
q=B.f.j(0.14)
q=A.aK(!1,B.B,!0,e,A.ar(!1,e,!0,B.Q0,B.aq,!0,e,e,e,e,e,e,e,e,e,e,e,this.gaAl(),e,e,e,e,e,e,e),B.h,r,0,e,e,new A.f9(0,new A.an(q,1,B.z,-1)),e,e,B.N)
r=a1?8:14
p=a1?25:28
o=x.g5
p=A.c("Mapas",e,e,e,e,e,A.a6(e,e,B.f,e,e,e,e,e,d,e,e,p,e,e,B.aC,e,1.02,!0,e,e,e,e,e,A.a([new A.eN(B.A,B.L,8)],o),e,e),e,e,e)
n=a1?27:30
o=A.c("Mentais",e,e,e,e,e,A.a6(e,e,A.cU(4290807036),e,e,e,e,e,d,e,e,n,B.bh,e,B.D,e,1.02,!0,e,e,e,e,e,A.a([new A.eN(A.cU(2796049911),B.L,14)],o),e,e),e,e,e)
n=a1?5:8
m=x.p
l=A.F(A.a([A.p(e,e,B.h,e,e,new A.q(e,e,e,A.o(999),e,D.bAw,B.k),e,e,e,e,e,e,e,3),B.jl,D.b24],m),B.aD,e,B.d,B.e,0,e,e)
k=a1?8:9
j=this.r
if(j==null)i="Contando mapas mentais..."
else i=j===1?"1 mapa mental dispon\xedvel":A.AB(j)+" mapas mentais dispon\xedveis"
h=B.A.j(0.48)
g=A.o(999)
f=A.a3(B.dH.j(0.58),1)
return A.p(e,new A.aI(B.R,e,B.Z,B.r,A.a([w,D.cXQ,D.cYq,A.cI(0,new A.y(new A.M(v,u,t,s),A.u(A.a([q,new A.a0(e,r,e,e),p,o,new A.a0(e,n,e,e),new A.oh(l,e),new A.a0(e,k,e,e),A.bt(e,e,e,new A.eP(!0,new A.bX(B.ab,e,e,new A.b8(D.aCx,A.dt(B.ab,A.p(e,A.F(A.a([D.beS,B.mg,A.c(i,e,1,e,e,e,D.dnL,e,e,e)],m),B.j,e,B.d,B.F,0,e,e),B.h,e,e,new A.q(h,e,f,g,B.a4J,e,B.k),e,e,D.dYh,e,B.oc,e,e,e),B.h,B.b1),e),e),e),!1,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,i,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a7,e),B.bs],m),B.n,e,B.d,B.e,0,B.i),e),e)],m),e),B.X,e,e,D.aCY,e,a0,D.dY1,B.tG,e,e,e,e)},
arn(d,e){var w,v,u=e?0:A.a5(d,B.bj,x.w).w.r.b,t=A.cq(d,B.bF)
t=t==null?null:t.gbY()
w=(t==null?B.aS:t).aX(0,10)/10
v=w>1?B.l.a_((w-1)*160,0,110):0
return(e?225:250+u)+v},
b7g(){var w=this,v=null,u=A.o(26),t=A.a3(B.cp,1)
return A.p(v,A.F(A.a([w.Wr(B.dd,"Favoritos",new C.cOH(w)),w.Wr(B.ez,"Recentes",new C.cOI(w)),w.Wr(B.ds,"Sugeridos",new C.cOJ(w)),w.Wr(B.hv,"Sobre",new C.cOK(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.q(B.v,v,t,u,v,v,B.k),v,v,D.dWf,v,D.b0G,v,v,v)},
Wr(d,e,f){var w=null
return A.R(A.aK(!1,B.B,!0,A.o(18),A.ar(!1,A.o(18),!0,new A.y(D.b0l,A.u(A.a([A.af(d,B.dH,w,w,w,22),B.eN,A.c(e.toUpperCase(),w,1,B.u,w,w,D.dy4,w,w,w)],x.p),B.j,w,B.d,B.F,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.G,0,w,w,w,w,w,B.N),1)},
b9u(d){var w=this,v=null,u=w.adV(w.k4,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.cOM(w),w.ax),t=d?B.qe:B.tM,s=x.p
return A.p(v,new A.aI(B.R,v,B.Z,B.r,A.a([B.yw,new A.y(t,d?A.F(A.a([D.b1X,B.dV,new A.a0(520,v,u,v)],s),B.j,v,B.d,B.e,0,v,v):A.u(A.a([D.dIt,B.a0,u],s),B.j,v,B.d,B.e,0,B.i),v)],s),v),B.X,v,v,new A.q(v,v,v,B.cv,v,B.uj,B.k),v,v,D.dY0,v,v,v,v,v)},
adV(d,e,f,g){var w=null,v=A.o(999),u=A.a3(B.f.j(0.15),1),t=A.a6(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.p(w,B.n1,B.h,w,w,D.TL,w,40,w,B.dp,w,w,w,40)
return A.p(w,A.cK(w,B.t,!1,w,!0,B.r,w,A.cO(),d,w,w,w,w,w,2,A.e5(w,B.mp,w,D.aYc,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.aS(w,w,w,w,A.af(B.cD,B.f.j(0.72),w,w,w,18),w,w,new C.cON(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aJ,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,B.id,!0,B.af,w,B.aU,w,w,w,w),B.h,w,w,new A.q(B.nU,w,u,v,w,w,B.k),w,60,D.dZG,w,w,w,w,w)},
ags(d){var w=null
return new A.y(B.cA,A.F(A.a([A.p(w,w,B.h,w,w,new A.q(B.bS,w,w,A.o(999),w,w,B.k),w,20,w,w,w,w,w,4),B.O,A.R(A.c(d.toUpperCase(),w,1,B.u,w,w,B.QI,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bEm(){var w,v=this,u=null,t=v.gBk(),s=v.c
s.toString
s=A.a5(s,B.Y,x.w).w
w=v.ags("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.u(A.a([w,B.y,new A.a0(u,164,A.h6(!0,180,u,new C.cPF(v,t),t.length,u,new A.M(0,0,s,0),B.es,u,B.H,new C.cPG(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
bas(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.Dl[B.m.a1(e,8)],i=l.c
i.toString
i=A.a5(i,B.Y,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.o(18)
i=i.a.a>=1024?176:148
t=A.o(18)
s=A.a3(j.j(0.42),1)
r=A.a([j.j(0.42),D.aRK,D.aRm],x.W)
q=A.b7(k,A.af(l.O4(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.o(12)
n=A.a3(j.j(0.45),1)
o=A.p(k,A.af(l.O4(d),j,k,k,k,21),B.h,k,k,new A.q(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?B.jO:B.dd
m=x.p
return A.aK(!1,B.B,!0,k,A.ar(!1,u,!0,A.p(k,new A.aI(B.R,k,B.Z,B.r,A.a([q,new A.y(B.bC,A.u(A.a([A.F(A.a([o,B.bs,A.aS(k,k,k,k,A.af(n,v?B.dH:B.a_,k,k,k,18),k,k,new C.cOO(l,d),k,k,k,p,B.eC)],m),B.j,k,B.d,B.e,0,k,k),B.bs,A.c(C.dvC(d.b),k,2,B.u,k,k,D.dyO,k,k,k),B.ad,A.c(d.d,k,2,B.u,k,k,E.zw,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.X,k,k,new A.q(k,k,s,t,D.bNo,new A.aX(B.b_,B.b8,B.S,r,B.de,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.L("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.cOP(l,d),k,k,k,k,k,k,k),B.h,B.G,0,k,k,k,k,k,B.N)},
bi1(){return A.u(A.a([this.ags("Explorar Cat\xe1logo"),B.y,A.dz(new C.cPc(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
VS(d){return this.b3a(d)},
b3a(d){var w=0,v=A.k(x.H),u=this,t,s,r,q,p,o,n
var $async$VS=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.cOo(u,d))
t=d.a
s=u.Zr(t)
r=D.Ew.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aD()
p=new A.cJ(B.bl,t)
o=u.c
o.toString
w=2
return A.b(A.d_(B.Q,null,new C.cOp(n,u,s,d,r,q,p),B.t2,o,!0,!0,!0,B.d3,null,!1,!0,x.H),$async$VS)
case 2:p.a3$=t
p.Z$=0
return A.i(null,v)}})
return A.j($async$VS,v)},
bsY(d,e){var w=this,v=null,u=D.Dl[B.m.a1(e,8)],t=d.a,s=B.c.k(w.w,t),r=w.f.U(0,t),q=A.o(16),p=x.O,o=A.o(16),n=A.a3(B.cp,1),m=A.af(w.O4(d),u,new A.L("mapas-explorar-icone-"+t,p),v,v,27),l=x.p,k=A.a([A.c(d.b,v,2,B.u,v,v,B.QT,v,v,v)],l),j=d.d
if(j.length!==0)k.push(A.c(j,v,1,B.u,v,v,B.k7,v,v,v))
m=A.a([new A.a0(44,44,m,v),B.V,A.R(A.u(k,B.n,v,B.ah,B.e,0,B.i),1)],l)
if(r)m.push(D.cLN)
l=s?"Remover dos favoritos":"Favoritar"
k=s?B.jO:B.dd
m.push(A.aS(v,v,v,v,A.af(k,s?B.dH:B.a_,v,v,v,18),v,v,new C.cPn(w,d),v,v,v,l,B.eC))
m.push(E.CL)
return A.aK(!1,B.B,!0,q,A.ar(!1,v,!0,A.p(v,A.F(m,B.j,v,B.d,B.e,0,v,v),B.h,v,B.HX,new A.q(v,v,n,o,v,v,B.k),v,v,v,v,B.BF,v,v,v),v,!0,v,v,v,v,new A.L("mapas-explorar-item-"+t,p),v,v,v,v,v,v,new C.cPo(w,d),v,v,v,v,v,v,v),B.X,B.v,0,v,v,v,v,v,B.N)},
azW(d,e){var w=null,v=D.Dl[B.m.a1(e,8)],u=x.p
return A.ar(!1,w,!0,A.p(w,A.F(A.a([A.af(this.O4(d),v,w,w,w,24),B.cc,A.R(A.u(A.a([A.c(C.dvC(d.b),w,1,B.u,w,w,B.Gb,w,w,w),A.c(d.d,w,1,B.u,w,w,B.bt,w,w,w)],u),B.n,w,B.ah,B.e,0,B.i),1),B.V,A.af(B.c4,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.h2,w,w,w,w,w,D.aZn,w,w,w),w,!0,w,w,w,w,new A.L("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.cPk(this,d),w,w,w,w,w,w,w)},
bEn(){var w=this.gBk()
return A.u(A.a([this.ags("\xc1reas do Direito"),B.y,A.dz(new C.cPI(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
axY(d){var w,v,u,t=this,s=null
if(d.length===0)return t.FU("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dz(new C.cPf(t,A.c3(d,0,A.cF(t.ch,"count",x.S),A.T(d).c).bz(0)))],w)
if(d.length>t.ch){u=A.hl(s,s,s,s,s,s,s,s,s,B.f,s,s,B.iv,s,s,B.nG,s,s,s,s)
B.c.v(v,A.a([B.J,A.h7(A.c("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.cPg(t),u)],w))}return A.u(v,B.aD,s,B.d,B.e,0,B.i)},
O4(d){var w,v=A.dN(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cB
if(B.b.k(v,"civil"))return B.mZ
if(B.b.k(v,"constitucional"))return B.ca
if(B.b.k(v,"trabalho"))return B.hZ
if(B.b.k(v,"tribut"))return B.op
if(B.b.k(v,"administr"))return B.e9
if(B.b.k(v,"consumidor"))return B.LT
if(B.b.k(v,"previd"))return B.dZ
if(B.b.k(v,"ambiental"))return B.u8
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cB
w=d.c
if(w==="materias")return B.bd
if(w==="constituicoes")return B.e9
if(w==="leis_penais")return B.cB
if(w==="estatutos")return B.i0
return B.bU},
bbl(d,e){var w,v=this,u=null,t=D.Dl[B.m.a1(e,8)],s=d.a,r=B.c.k(v.w,s),q=v.f.U(0,s),p=A.o(16),o=A.p(u,u,B.h,u,u,new A.q(t.j(0.24),u,A.a3(B.cp,1),D.aBg,u,u,B.k),u,14,u,B.q8,u,u,u,64),n=A.a3(B.cp,1),m=x.p,l=A.a([A.af(v.O4(d),t,u,u,u,27),B.bs],m)
if(q){w=A.o(6)
l.push(A.p(u,D.dGE,B.h,u,u,new A.q(B.Vd,u,A.a3(B.WE,1),w,u,u,B.k),u,u,u,u,B.Kt,u,u,u))}w=r?B.jO:B.dd
l.push(A.aS(u,u,u,u,A.af(w,r?B.dH:B.a_,u,u,u,18),u,u,new C.cP4(v,d),u,u,u,u,B.eC))
l=A.a([A.F(l,B.j,u,B.d,B.e,0,u,u),B.bs,A.c(C.dvC(d.b),u,2,B.u,u,u,D.dAY,u,u,u)],m)
w=d.d
if(w.length!==0)B.c.v(l,A.a([B.ch,A.c(w,u,1,B.u,u,u,E.zw,u,u,u)],m))
return A.aK(!1,B.B,!0,u,A.ar(!1,p,!0,A.u(A.a([o,A.R(A.p(u,A.u(l,B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.q(B.v,u,n,D.aB2,u,u,B.k),u,u,u,u,B.mR,u,u,1/0),1)],m),B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,new A.L("mapas-item-"+s,x.O),u,u,u,u,u,u,new C.cP5(v,d),u,u,u,u,u,u,u),B.h,B.G,0,u,u,u,u,u,B.N)},
uP(d){return this.bHU(d)},
bHU(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o
var $async$uP=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.f7(t.gBk(),new C.cPZ(s),new C.cQ_(d))
q=A.aSI(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.h2(new A.S(o,new C.cQ0(s),A.T(o).i("S<1>")))}w=5
return A.b(t.Al(r,p),$async$uP)
case 5:w=1
break
case 4:w=B.b.S(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aFl(B.c.f7(t.gBk(),new C.cQ1(d),new C.cQ2(d)),"tema",d.b,B.b.u(B.c.gan(d.d.split("\xb7")))),$async$uP)
case 8:w=1
break
case 7:w=9
return A.b(t.aqy(d),$async$uP)
case 9:case 1:return A.i(u,v)}})
return A.j($async$uP,v)},
awa(d,e){var w=null,v=A.o(16),u=x.p
v=A.a([A.p(w,D.baW,B.h,w,w,new A.q(B.v,w,A.a3(B.cp,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.an,A.c(d,w,w,w,w,w,D.arv,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.h7(B.cV,w,e,w)],u))
return new A.y(B.YF,A.u(v,B.j,w,B.d,B.e,0,B.i),w)},
FU(d){return this.awa(d,null)},
Bl(d){return this.buT(d)},
buT(d){var w=0,v=A.k(x.H),u=this,t
var $async$Bl=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u.l(new C.cPy(u,d))
t=u.c
t.toString
w=2
return A.b(A.d_(B.G,null,new C.cPz(u,d),null,t,!0,!0,!0,null,null,!1,!1,x.H),$async$Bl)
case 2:if(u.c!=null)u.l(new C.cPA(u))
return A.i(null,v)}})
return A.j($async$Bl,v)},
bt8(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([q.atr(u[s],e),B.fW],w))
return A.u(v,B.aD,null,B.d,B.e,0,B.i)}return q.axY(C.emM(q.Zr(q.as),new A.aT(Date.now(),0,!1)))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.FU(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.J)(r),++s)B.c.v(v,A.a([q.atr(r[s],e),B.fW],w))
return A.u(v,B.aD,null,B.d,B.e,0,B.i)},
atr(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.c_
w=J.O(l)
v=C.dr(w.h(l,"label")).length===0?d:C.dr(w.h(l,"label"))
u=C.dr(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.o(16)
s=A.o(16)
r=A.o(16)
q=A.a3(B.cp,1)
p=A.c(v,m,2,B.u,m,m,B.iT,m,m,m)
o=D.Ew.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aK(!1,B.B,!0,w,A.ar(!1,s,!0,A.p(m,A.F(A.a([D.bbs,B.V,A.R(A.u(A.a([p,B.ch,A.c(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,B.k7,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),B.kA],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.q(m,m,q,r,m,m,B.k),m,m,m,m,B.bC,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cP3(this,e,d),m,m,m,m,m,m,m),B.h,B.v,0,m,m,m,m,m,B.N)},
Lr(d){return this.b3b(d)},
b3b(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Lr=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.c_
s=J.O(j)
r=C.dr(s.h(j,"item_key")).length===0?B.c.gP(d.split("#")):C.dr(s.h(j,"item_key"))
q=t.gaGr()
p=A.h2(new A.S(q,new C.cOq(r),A.T(q).i("S<1>")))
if(p==null){q=C.dr(s.h(j,"item_label")).length===0?C.dr(s.h(j,"label")):C.dr(s.h(j,"item_label"))
o=C.dr(s.h(j,"categoria")).length===0?"materias":C.dr(s.h(j,"categoria"))
n=C.dr(s.h(j,"area"))
m=C.dr(s.h(j,"slug"))
l=C.dr(s.h(j,"lei_id"))
p=new C.iw(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dr(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dr(s.h(j,"label"))
o=C.dr(s.h(j,"tema"))
w=5
return A.b(t.Am(k,d,p,q,C.dr(s.h(j,"subtema")),o),$async$Lr)
case 5:w=1
break
case 4:w=6
return A.b(t.aqy(p),$async$Lr)
case 6:case 1:return A.i(u,v)}})
return A.j($async$Lr,v)},
bG8(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.cPP(),f=new C.cPQ()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
w.push(new A.dX([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.bNd
w=x.p
v=A.a([D.dEo,B.M,D.dEQ,B.aF],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.J)(r),++t){q=new A.am(18,18)
p=new A.an(B.cp,1,B.z,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.am(14,14)
l=new A.an(o[3].j(0.3),1,B.z,-1)
m=A.p(h,A.af(o[4],o[3],h,h,h,27),B.h,h,h,new A.q(n,h,new A.be(l,l,l,l),new A.az(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.c(o[0],h,h,h,h,h,B.jp,h,h,h)
k=A.c(o[1],h,h,h,h,h,D.as1,h,h,h)
j=B.A.j(0.32)
i=new A.am(10,10)
l=new A.an(B.cp,1,B.z,-1)
B.c.v(v,A.a([A.p(h,new A.aW(B.H,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.cc,new A.aP(1,B.P,A.u(A.a([n,B.ei,k,B.apq,A.p(h,A.u(A.a([D.dI1,B.ad,A.c(o[2],h,h,h,h,h,D.dpJ,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.q(j,h,new A.be(l,l,l,l),new A.az(i,i,i,i),h,h,B.k),h,h,h,h,D.aYF,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.q(B.v,h,new A.be(p,p,p,p),new A.az(q,q,q,q),h,h,B.k),h,h,h,h,B.eI,h,h,h),B.an],w))}return A.aU(new A.b8(B.Ab,A.u(v,B.aD,h,B.d,B.e,0,B.i),h),h,h,h)},
bH8(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dx
n.toString
w=A.a5(d,B.Y,x.w).w.a.a>=1024?56:16
v=B.f.j(0.08)
v=A.aK(!1,B.B,!0,o,A.ar(!1,o,!0,D.dhG,B.aq,!0,o,o,o,o,o,o,o,o,o,o,o,p.gaAl(),o,o,o,o,o,o,o),B.h,v,0,o,o,B.aq,o,o,B.N)
u=D.Ew.h(0,n.c)
if(u==null)u="Cat\xe1logo"
t=p.dy
s=t==null
r=s?"":" \u203a "+n.b
r=A.c("In\xedcio \u203a "+u+r,o,1,B.u,o,o,B.k7,o,o,o)
u=s?o:t.a
t=x.p
u=A.a([v,B.cc,A.R(A.u(A.a([r,B.ch,A.c(u==null?n.b:u,o,1,B.u,o,o,B.jp,o,o,o)],t),B.n,o,B.d,B.e,0,B.i),1)],t)
v=n.d
if(B.b.k(v,"\xb7")){s=B.bS.j(0.18)
r=A.o(7)
q=A.a3(B.bS.j(0.35),1)
u.push(A.p(o,A.c(B.b.u(B.c.gP(v.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.dmK,o,o,o),B.h,o,o,new A.q(s,o,q,r,o,o,B.k),o,o,o,o,B.oh,o,o,o))}return A.u(A.a([A.p(o,A.aU(new A.b8(D.Tn,A.F(u,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,B.I0,o,o,o,o,new A.M(w,12,w,12),o,o,o),A.R(A.dz(new C.cPY(p,w,n)),1)],t),B.j,o,B.d,B.e,0,B.i)},
btc(d){var w,v,u,t,s,r,q=this,p=A.dN(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fr,v<u.length;++v){if(w){u=A.dN(u[v].a)
u=A.fd(u,p,0)}else u=!0
if(u)o.push(new A.P(v,q.fr[v]))}B.c.bE(o,new C.cPu())
if(o.length===0)return q.FU("Nenhum t\xf3pico encontrado.")
w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.J)(o),++s){r=o[s]
B.c.v(u,A.a([q.bt2(d,r.b,r.a),B.y],w))}return A.u(u,B.aD,null,B.d,B.e,0,B.i)},
bt2(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.alp(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.U(0,q),n=A.o(18),m=A.o(18),l=A.a3(B.f.j(0.08),1)
r=A.c(r,s,s,s,s,!0,D.dwo,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.c(""+w+" "+v,s,s,s,s,s,B.bt,s,s,s)],u)
if(o)B.c.v(v,A.a([B.O,D.asU],u))
r=A.R(A.u(A.a([r,B.eN,A.F(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?B.jO:B.dd
return A.aK(!1,B.B,!0,s,A.ar(!1,n,!0,A.p(s,A.F(A.a([D.cMk,B.dV,r,A.aS(s,s,s,s,A.af(v,p?B.dH:B.a_,s,s,s,19),s,s,new C.cPr(t,q,d,e),s,s,s,w,B.eC),B.kE],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.q(D.aNe,s,l,m,s,s,B.k),s,s,s,s,D.b_4,s,s,s),s,!0,s,s,s,s,new A.L("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.cPs(t,e),s,s,s,s,s,s,s),B.h,B.G,0,s,s,s,s,s,B.N)},
btb(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.dy
k.toString
w=A.dN(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fx,t<s.length;++t){if(u){s=A.dN(s[t].b)
s=A.fd(s,w,0)}else s=!0
if(s)v.push(new A.P(t,m.fx[t]))}if(v.length===0)return m.FU("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.a5(u,B.aV,x.w).w.ax?B.a6:B.Xd
r=x.p
q=A.a([A.c("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,B.fX,l,l,l),B.y],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.J)(v),++o){n=v[o]
B.c.v(q,A.a([m.bt1(d,k,n.b,n.a),B.fW],r))}return A.mu(new C.cPt(),A.u(q,B.aD,l,B.d,B.e,0,B.i),B.aM,u,new A.L("mapas-subtemas-"+s,x.O),new A.bh(0,1,x.Y),x.i)},
bt1(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.alp(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.o(14),l=A.a3(B.cp,1),k=B.bS.j(0.14),j=A.a3(B.bS.j(0.3),1)
j=A.p(r,A.aU(A.c(""+(g+1),r,r,r,r,r,D.dq6,r,r,r),r,r,r),B.h,r,r,new A.q(k,r,j,r,r,r,B.ac),r,29,r,r,r,r,r,29)
q=B.b.u(q)
w=B.b.cN(q,A.Q("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.R(A.c(w.length===0?q:w,r,r,r,r,!0,D.doV,r,r,r),1)
k=o?B.jO:B.dd
k=A.aS(r,r,r,r,A.af(k,o?B.dH:B.a_,r,r,r,19),r,r,new C.cPp(s,p,d,f,e),r,r,r,r,r)
v=n==null
u=v?B.im.j(0.18):B.im
t=v?B.dH:B.f
u=A.c0(u,r,r,r,r,t,r,B.kV,B.tK,r,r,v?D.Tc:B.x,r,r)
return A.p(r,A.F(A.a([j,B.V,q,k,A.cm(A.c(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cPq(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.v,r,l,m,r,r,B.k),r,r,r,r,B.mR,r,r,r)},
b5q(d,e,f){var w=null,v=new C.cOB(this),u=A.o(999),t=A.a3(B.cp,1)
return A.p(w,A.F(A.a([v.$4("todos",D.b6N,"Todos",f),v.$4("capitulos",B.bd,"Cap\xedtulos",d),v.$4("favoritos",B.jO,"Favoritos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.q(B.v,w,t,u,w,w,B.k),w,w,w,w,B.e8,w,w,w)},
bG4(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2={},b3=A.dN(b0.ay),b4=J.cB(b0.fy,new C.cPK(b3)),b5=A.B(b4,b4.$ti.i("G.E"))
b4=A.T(b5).i("S<1>")
w=A.B(new A.S(b5,new C.cPL(b0,b6),b4),b4.i("G.E"))
b4=x.N
v=A.aw(b4)
for(u=b5.length,t=0;s=b5.length,t<s;b5.length===u||(0,A.J)(b5),++t){s=b5[t].f
if(s.length!==0)v.E(0,s)}r=v.a
q=b0.cx==="favoritos"?w:b5
p=b0.b5q(r,w.length,s)
if(q.length===0)return new A.d8(A.u(A.a([p,b0.FU(b0.cx==="favoritos"?"Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei.")],x.p),B.aD,b1,B.d,B.e,0,B.i),b1)
v=x.S
o=A.c3(q,0,A.cF(b0.CW,"count",v),A.T(q).c).bz(0)
n=B.c.aR(o,new C.cPM())
u=b0.c
u.toString
u=A.cq(u,B.bF)
m=u==null?b1:u.gbY()
if(m==null)m=B.aS
l=b6.a+"|"+b0.cx+"|"+b0.ay+"|"+B.l.ac(b7)+"|"+B.l.aT(m.aX(0,10),2)+"|"+o.length+"|"+n+"|"+B.c.gP(o).b+"|"+B.c.gan(o).b
b2.a=null
if(b0.cy===l)b2.a=b0.db
else{k=B.l.a_(b7-28-48-76,80,1/0)
for(u=o.length,s=x.x,j=x.R,i=x.D,h=0,t=0;t<o.length;o.length===u||(0,A.J)(o),++t){g=o[t]
f=A.Q("^art\\.?\\s*",!1,!1,!1,!1)
e=A.fL(g.b,f,"",0)
f=b0.c.X(i)
if(f==null)f=B.Be
d=A.a([new A.bg("Art. "+e,b1,b1,B.a2,b1,b1,b1,b1,b1,b1,D.dyE)],j)
a0=g.d
if(a0.length!==0)d.push(new A.bg(" \xb7 "+a0,b1,b1,B.a2,b1,b1,b1,b1,b1,b1,D.dnz))
a0=b0.c.X(s).w
a1=m.q(0,B.fB)?new A.jZ(1):m
a2=new A.r_(new A.bg(b1,d,b1,B.a2,b1,b1,b1,b1,b1,b1,f.w),B.af,a0,a1,b1,b1,b1,b1,B.bA,b1,B.c3)
a2.SN(k)
f=a2.b.a.c
if(f.gba(f)>h){f=a2.b.a.c
h=f.gba(f)}a2.p()}a3=n?5+m.aX(0,12)*1.4*2:0
a4=28+h+a3+2
a5=a4<76?76:a4
b2.a=a5
b0.cy=l
b0.db=a5}u=x.u
a6=A.a([],u)
if(b0.cx==="capitulos")for(u=o.length,a7=b1,t=0;t<o.length;o.length===u||(0,A.J)(o),++t){g=o[t]
a8=g.f
if(a8!==a7){a6.push(new A.P(a8,b1))
a7=a8}a6.push(new A.P(b1,g))}else{u=A.a([],u)
for(s=o.length,t=0;t<o.length;o.length===s||(0,A.J)(o),++t)u.push(new A.P(b1,o[t]))
B.c.v(a6,u)}a9=A.C(b4,v)
for(b4=q.length,t=0;v=q.length,t<v;q.length===b4||(0,A.J)(q),++t){v=q[t].f
u=a9.h(0,v)
a9.m(0,v,(u==null?0:u)+1)}switch(b0.cx){case"favoritos":b4=v===1?"1 favorito nesta lei":A.AB(v)+" favoritos nesta lei"
break
case"capitulos":b4=A.AB(v)+" artigos em "+A.AB(r)+" cap\xedtulos"
break
default:b4=A.AB(v)+" artigos"
break}v=x.p
v=A.a([new A.d8(A.u(A.a([p,B.an,A.c(b4,b1,b1,b1,b1,b1,B.fX,b1,b1,b1),B.y],v),B.aD,b1,B.d,B.e,0,B.i),b1),new A.pK(new A.nE(new C.cPN(b2,b0,a6,a9,b6,n),a6.length,!0,!0,!0,0,A.vC(),b1),b1)],v)
if(q.length>o.length){b4=A.hl(b1,b1,b1,b1,b1,b1,b1,b1,b1,B.dH,b1,B.kV,b1,b1,b1,B.nG,b1,b1,b1,b1)
v.push(new A.d8(new A.y(B.iv,A.h7(A.c("Mostrar mais artigos ("+(q.length-o.length)+" restantes)",b1,b1,b1,b1,b1,b1,b1,b1,b1),D.dWg,new C.cPO(b0),b4),b1),b1))}return new C.axS(v,b1)},
btY(d,e,f,g){var w,v,u,t,s=this,r=null,q=B.b.cN(e.b,A.Q("^art\\.?\\s*",!1,!1,!1,!1),""),p=C.alp(d,q,"artigo"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=C.eni(e.c),l=A.o(14),k=A.a3(B.cp,1),j=A.a([A.bu(r,r,r,r,r,r,r,r,r,D.dzX,"Art. "+q)],x.R),i=e.d
if(i.length!==0)j.push(A.bu(r,r,r,r,r,r,r,r,r,D.dA6," \xb7 "+i))
i=x.p
j=A.a([A.eA(A.bu(j,r,r,r,r,r,r,r,r,r,r),r,r,r,r,r)],i)
if(g){w=s.c
w.toString
w=A.cq(w,B.bF)
w=w==null?r:w.gbY()
w=(w==null?B.aS:w).aX(0,12)
v=m.length===0?r:new A.bX(B.b_,r,r,A.c(m,r,2,B.u,r,r,B.Rm,r,r,r),r)
B.c.v(j,A.a([B.eN,new A.a0(r,w*1.4*2,v,r)],i))}j=A.R(A.u(j,B.n,r,B.d,B.e,0,B.i),1)
w=o?B.jO:B.dd
w=A.aS(r,r,r,r,A.af(w,o?B.dH:B.a_,r,r,r,19),r,r,new C.cPl(s,p,d,q,e),r,r,r,r,r)
v=n==null
u=v?B.im.j(0.18):B.im
t=v?B.dH:B.f
u=A.c0(u,r,r,r,r,t,r,D.dhl,D.b0R,r,r,v?D.Tc:B.x,r,r)
return A.p(r,A.F(A.a([j,w,new A.a0(76,r,A.cm(A.c(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cPm(s,m,n,e,d,q),u),r)],i),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.v,r,k,l,r,r,B.k),r,f,new A.L("mapas-artigo-card-"+q,x.O),r,B.bC,r,r,r)}}
C.Y4.prototype={
B(d){var w=null
return new A.y(B.bx,A.F(A.a([A.p(w,w,B.h,w,w,D.TL,w,8,w,w,w,w,w,8),B.ai,A.R(A.c(this.c,w,w,w,w,w,D.dy7,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.HI.prototype={
N(){return new C.aiX(new A.eS(0,!0,null,null,null,A.a([],x.fP),$.aD()),A.a([],x.o))}}
C.aiX.prototype={
gGD(){var w,v=this.e
if(v===$){this.a.toString
w=A.nY()
v=new C.atl(w)
v=this.e=v}return v},
gek(){var w=this.Q
return w===$?this.Q=B.c.gP(C.aSF(A.a([this.a.c],x.B))):w},
gatA(){var w,v=this
if(C.dr(v.gek().r.h(0,"central")).length!==0)w=C.dr(v.gek().r.h(0,"central"))
else w=C.dr(v.gek().r.h(0,"raiz")).length!==0?C.dr(v.gek().r.h(0,"raiz")):v.gek().f
return w},
gaeD(){var w=this,v=!1
if(w.gek().b==="mapa_mental")if(w.uo("ramos").length!==0)v=B.b.k(w.gek().d,"tema-concurso-de-crimes-")||B.b.k(w.gek().d,"tema-crimes-contra-a-vida-")
return v},
gWM(){var w=this,v=w.gek().f.length===0?w.gek().e:w.gek().f,u=w.gatA(),t=w.uo("ramos")
return C.ejT(u,w.gek().d,t,v)},
ax9(){var w,v,u,t=this.uo("ramos").length
if(this.f.length!==t){w=J.iK(t,x.E)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c5(null,v)
this.f=w}},
b0(d){var w,v,u=this
u.bc(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.Q=B.c.gP(C.aSF(A.a([v],x.B)));++u.z
u.gGD().hB()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gGD().lJ()
w.d.p()
w.a7()},
uj(d){return this.bfm(d)},
bfm(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$uj=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aJ.gRN(),$async$uj)
case 3:s=t.c
if(s==null){w=1
break}r=A.a5(s,B.aV,x.w).w.ax
w=d<0||d>=t.uo("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fk(0,B.ly,r?B.a6:B.JR),$async$uj)
case 8:case 7:w=1
break
case 5:t.ax9()
s=t.f[d]
q=$.aJ.aI$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.wO(q,0.14,B.kT,B.ly,r?B.a6:D.aXI),$async$uj)
case 9:case 1:return A.i(u,v)}})
return A.j($async$uj,v)},
gaeI(){var w=B.c.o8(this.gWM(),new C.d83(this))
return w<0?0:w},
y6(d){return this.bHX(d)},
bHX(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$y6=A.f(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gWM()
g=B.c.o8(h,new C.d87(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.x(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.d88(r,m).$0()
r.c.eF()
w=5
return A.b(r.uj(m),$async$y6)
case 5:if(r.c==null||!J.x(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.nY()
l=new C.atl(k)
l=r.e=l}w=10
return A.b(l.vq(q),$async$y6)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.V(f)
o=A.ak(f)
if(r.c!=null&&J.x(i,r.z)){new C.d89(r).$0()
r.c.eF()
r.c.X(x.q).f.aA(D.diU)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.x(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.fw(B.eG,null,n),$async$y6)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.x(i,r.z)){w=1
break}r.l(new C.d8a(r))
w=14
return A.b(r.uj(-1),$async$y6)
case 14:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$y6,v)},
LL(){var w=0,v=A.k(x.H),u,t=this
var $async$LL=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gGD().hB(),$async$LL)
case 5:if(t.c==null){w=1
break}t.l(new C.d7L(t))
w=1
break
case 4:w=6
return A.b(t.y6(t.x&&t.r!==-2?t.r:-1),$async$LL)
case 6:case 1:return A.i(u,v)}})
return A.j($async$LL,v)},
xp(d){return this.brq(d)},
brq(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$xp=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:r=t.gWM()
q=r.length
if(q===0){w=1
break}s=r[B.m.a_(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gGD().hB(),$async$xp)
case 5:w=6
return A.b(t.y6(s),$async$xp)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gGD().hB(),$async$xp)
case 7:if(t.c==null){w=1
break}t.l(new C.d7X(t,s))
w=8
return A.b(t.uj(s),$async$xp)
case 8:case 1:return A.i(u,v)}})
return A.j($async$xp,v)},
P5(){var w=0,v=A.k(x.H),u,t=this
var $async$P5=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gGD().hB(),$async$P5)
case 3:if(t.c==null){w=1
break}t.l(new C.d7Z(t))
w=4
return A.b(t.uj(-1),$async$P5)
case 4:case 1:return A.i(u,v)}})
return A.j($async$P5,v)},
uo(d){var w,v=this.gek().r.h(0,d)
if(!x.j.b(v))return B.bH
w=J.hz(v,x.f)
w=A.eV(w,new C.d7Y(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))
return w},
aGh(d){var w
if(!x.j.b(d))return B.t
w=J.bv(d,C.dvG(),x.N).bF(0,new C.d86())
w=A.B(w,w.$ti.i("G.E"))
return w},
aGg(){var w=this,v=A.a([C.aSX(w.gek()),w.gek().f,""],x.s)
new C.d85(v).$1(w.gek().r)
if(w.gek().w.length!==0)v.push("Fonte: "+w.gek().w)
return B.c.a5(v,"\n")},
Nx(d,e){return this.bi2(d,e)},
bi2(d,e){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Nx=A.f(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aSX(s.gek())
q=C.dr(s.gek().r.h(0,"imagem_url")).length!==0?A.qa(C.dr(s.gek().r.h(0,"imagem_url"))):C.dnI(C.dr(s.gek().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a0P(q,!0),$async$Nx)
case 9:case 7:p=g
k=s.gek().f.length===0?s.gek().e:s.gek().f
o=C.ehQ(s.gek().r,s.gek().w,e,p,r,k)
n=C.ek4(s.gek(),e)
k=$.xF()
j=A.a([A.bJd(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.ih(0,A.zf(A.a([n],x.s),j,J.dy8(n,0,J.ao(n)-4),J.dy8(n,0,J.ao(n)-4))),$async$Nx)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.V(h)
l=A.ak(h)
if(d.e!=null)d.X(x.q).f.aA(D.djh)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$Nx,v)},
MY(d){return this.bdV(d)},
bdV(d){var w=0,v=A.k(x.H),u=this
var $async$MY=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.mR(new A.lu(u.aGg())),$async$MY)
case 2:if(d.e!=null)d.X(x.q).f.aA(D.diY)
return A.i(null,v)}})
return A.j($async$MY,v)},
bzF(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gaeI()+1:0,p=w.gWM().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.d8_(w):v
o=n&&o<w.uo("ramos").length?new C.d80(w):v
n=w.r!==-2?new C.d81(w):v
return new C.anp(u,t,s,r,q,p,new C.d82(w),m,o,n,v)},
aa9(d,e,f,g,h,i){var w=null,v=A.c0(f,w,w,w,w,g,w,D.PU,E.YQ,w,new A.bc(A.o(999),new A.an(e,1,B.z,-1)),w,w,w)
return A.d4(A.af(h,w,w,w,w,18),w,A.dt(B.w,A.c(i,w,1,w,w,w,B.arL,w,w,w),B.h,B.b1),d,v)},
B(d){var w,v,u,t,s,r,q=this,p=null,o=D.oO.h(0,q.gek().b)
if(o==null)o=D.and
w=A.a5(d,B.Y,x.w).w.a.a>=1024?56:16
v=A.o(999)
u=A.a3(B.f.j(0.14),1)
t=A.a([new A.bJ(0,B.ao,B.A.j(0.45),B.r_,24)],x.V)
s=x.p
t=A.cf(!0,new A.y(D.aZ4,new A.bX(B.w,p,1,new A.b8(B.t2,A.p(p,A.F(A.a([A.R(q.gaeD()?q.bzF():q.aa9(new C.d8b(q,d),D.aPG,D.aMO,D.VI,B.kx,"Copiar"),1),B.aO,A.R(q.aa9(new C.d8c(q),D.aMr,D.aOg,D.VI,B.lO,"Compartilhar"),1),B.aO,A.R(q.aa9(new C.d8d(q,d,o),D.aPg,D.aQm,B.f,B.xG,"Exportar PDF"),1)],s),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.q(B.v,p,u,v,t,p,B.k),p,p,D.e1p,p,B.BQ,p,p,p),p),p),p),B.U,!1)
v=B.f.j(0.08)
v=A.aK(!1,B.B,!0,p,A.ar(!1,p,!0,B.app,B.aq,!0,p,p,p,p,p,p,p,p,p,p,p,new C.d8e(d),p,p,p,p,p,p,p),B.h,v,0,p,p,B.aq,p,p,B.N)
u=o.a
r=A.c(u[0].toUpperCase(),p,p,p,p,p,A.a6(p,p,u[2],p,p,p,p,p,p,p,p,10,p,p,B.a8,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
v=A.a([v,B.rf,A.R(A.u(A.a([r,A.c(q.gek().f.length===0?q.gek().e:q.gek().f,p,1,B.u,p,p,B.jp,p,p,p)],s),B.n,p,B.d,B.e,0,B.i),1)],s)
if(q.gaeD())B.c.v(v,A.a([B.O,A.aS(B.f,p,p,p,B.M8,p,D.dXP,new C.d8f(q,d),p,p,A.fk(p,B.f.j(0.08),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),"Copiar",p)],s))
return A.bT(p,B.Q,A.cf(!0,A.u(A.a([A.p(p,A.aU(new A.b8(B.le,A.F(v,B.j,p,B.d,B.e,0,p,p),p),p,p,p),B.h,p,p,B.I0,p,p,p,p,new A.M(w,12,w,12),p,p,p),A.R(A.bw(!0,p,A.a([A.aU(new A.b8(new A.aA(0,1/0,0,1/0),A.u(A.a([q.btW(d,u[2])],s),B.aD,p,B.d,B.e,0,B.i),p),p,p,p)],s),q.d,p,B.U,p,p,B.C,!1),1)],s),B.j,p,B.d,B.e,0,B.i),B.U,!0),t,p,p,p)},
axX(d,e,f){if(f===0)return B.bf
return A.dz(new C.d7W(d,f,e))},
btW(d,e){var w,v,u,t,s,r=this,q=r.gatA()
r.ax9()
w=new C.d7R(r,q)
switch(r.gek().b){case"infografico":v=r.uo("cards")
u=A.T(v).i("S<1>")
t=A.B(new A.S(v,new C.d7O(),u),u.i("G.E"))
return w.$1(A.dz(new C.d7P(r,t,e)))
case"fluxograma":return w.$1(new C.acl(C.dr(r.gek().r.h(0,"entrada")),r.uo("decisoes"),C.dr(r.gek().r.h(0,"resultado")),e,null))
case"diagrama":s=r.uo("grupos")
return w.$1(new C.aDw(C.dr(r.gek().r.h(0,"raiz")),s.length,e,r.gbkP(),new C.d7Q(r,s,e),null))
default:return w.$1(B.bf)}},
aw6(d,e,f){if(A.a5(d,B.aV,x.w).w.ax)return f
return A.mu(new C.d7V(),f,B.aM,A.cA(0,0,380+B.m.a1(e,6)*70,0,0),null,new A.bh(0,1,x.Y),x.i)},
bu_(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.o(14),s=A.o(14),r=A.a3(D.cP,1.2),q=A.p(B.w,A.c(""+e,v,v,v,v,v,D.dul,v,v,v),B.h,v,v,B.t3,v,24,v,v,v,v,v,24),p=A.o(8),o=x.p
p=A.a([A.F(A.a([q,B.ai,new A.bK(1,B.ak,A.p(v,A.c(f,v,v,v,v,v,B.QY,v,v,v),B.h,v,v,new A.q(D.cX,v,v,p,v,v,B.k),v,v,v,v,B.eX,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.Q9(A.Z(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.a0,A.c(C.Q9(A.Z(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dpv,v,v,v)],o))
p.push(B.as)
p.push(A.c(C.dmr(A.Z(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dwO,v,v,v))
p.push(B.a0)
q=g.length
w=q===1?"item":"itens"
p.push(A.F(A.a([new C.Wk(u,D.cP,v),B.bM,A.R(A.c("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.arj,v,v,v),1),D.a_Z],o),B.j,v,B.d,B.e,0,v,v))
return this.aw6(d,u,A.aK(!1,B.B,!0,v,A.ar(!1,t,!0,A.p(v,A.u(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.q(B.f,v,r,s,v,v,B.k),v,v,v,v,B.qb,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d84(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.G,0,v,v,v,v,v,B.N))},
abn(d,e,f,g,h,i,j){var w=null
A.d_(B.G,w,new C.d7U(i,e,j,f,g),w,d,!0,!0,!0,w,w,!1,!1,x.H)},
bfF(d,e,f,g,h){return this.abn(d,e,f,g,h,"","")},
bbk(d,e,f,g,h,i){var w,v=null,u=A.o(14),t=A.o(14),s=A.a3(D.cP,1.2),r=A.p(v,v,B.h,D.cP,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.p(B.w,A.c(""+e,v,v,v,v,v,D.dmS,v,v,v),B.h,v,v,B.t3,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.V,A.R(A.c(i,v,v,v,v,v,D.dzQ,v,v,v),1)],q))
p=A.F(p,B.n,v,B.d,B.e,0,v,v)
w=A.o(8)
return this.aw6(d,e-1,A.aK(!1,B.B,!0,v,A.ar(!1,u,!0,A.p(v,A.u(A.a([r,new A.y(B.qb,A.u(A.a([p,B.y,A.p(v,A.c(f,v,v,v,v,v,B.arN,v,v,v),B.h,v,v,new A.q(D.cX,v,v,w,v,v,B.k),v,v,v,v,B.jL,v,v,v),B.fW,A.c(g,v,v,v,v,v,D.dzg,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.X,v,v,new A.q(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d7M(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.G,0,v,v,v,v,v,B.N))}}
C.adB.prototype={
a1j(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
bs2(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.t
w=J.bv(v,this.gbIu(),x.N).bF(0,new C.c5Z())
w=A.B(w,w.$ti.i("G.E"))
return w},
bCT(d,e){var w=null,v=new C.c61(),u=A.o(999),t=A.a3(D.cP.j(0.35),1)
return new A.bX(B.ab,w,w,A.dt(B.ab,A.p(w,A.F(A.a([v.$2(B.hx,"Mapa"),B.V,v.$2(B.fL,""+d+" ramos"),B.V,v.$2(B.xy,""+e+" elementos")],x.p),B.j,w,B.d,B.F,0,w,w),B.h,w,w,new A.q(D.aOK,w,t,u,w,w,B.k),w,w,D.dZ0,w,B.oc,w,w,w),B.h,B.b1),w)},
bqp(d,e){var w,v=J.O(d)
if(!J.x(v.h(d,"aprofundamento"),!0))return B.a80[B.m.a1(e,6)]
w=this.a1j(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return B.xy
if(B.b.k(w,"rota"))return B.n0
if(B.b.k(w,"palavras"))return B.a_Q
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.cS
return B.fL},
btZ(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.O(j),h=l.a1j(i.h(j,"titulo")),g=C.Q9(j),f=C.dmr(j),e=l.bs2(j),d=l.a1j(i.h(j,"nota")),a0=J.x(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.o(12)
t=A.o(8)
t=A.p(k,A.c(h,k,k,k,k,k,B.aqU,k,k,k),B.h,k,k,new A.q(D.cX,k,k,t,k,k,B.k),k,k,k,k,B.tJ,k,k,k)
s=l.bqp(j,a2)
r=x.p
s=A.a([A.F(A.a([new A.bK(1,B.ak,t,k),B.ai,new A.y(B.lF,A.af(s,a0?D.cP:D.cX,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([B.fW,A.c(g,new A.L("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.a6(k,k,D.cP,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.a8,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.as)
s.push(A.c(f,k,k,k,k,k,D.dw7,k,k,k))
s.push(B.a0)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.J)(e),++q){p=e[q]
o=B.b.cG(p,":")
if(o>2&&o<=34){n=B.b.Y(p,0,o)
m=B.b.u(B.b.aM(p,o+1))
n=A.a([new A.bg(n+": ",k,k,B.a2,k,k,k,k,k,k,D.dBf),new A.bg(m,k,k,B.a2,k,k,k,k,k,k,D.ard)],t)
n=A.eA(new A.bg(k,n,k,B.a2,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.c(p,k,k,k,k,k,D.ard,k,k,k)
i.push(new A.y(B.JW,new A.aW(B.H,B.d,B.e,B.n,k,B.i,k,0,A.a([D.cKQ,B.O,new A.aP(1,B.P,n,k)],r),k),k))}if(d.length!==0){w=A.o(8)
t=A.a3(D.cP,1.2)
i.push(A.p(k,new A.aI(B.R,k,B.Z,B.h,A.a([A.c(d,k,k,k,k,k,D.dAa,k,k,k),A.b7(k,A.p(k,D.dcb,B.h,k,k,new A.q(B.iY,k,k,A.o(4),k,k,B.k),k,k,k,k,B.eY,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.q(B.f,k,t,w,k,k,B.k),k,k,k,B.j7,B.K4,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.F(A.a([new C.Wk(a2,D.cP,k),B.bM,A.R(A.c("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.arj,k,k,k),1),D.a_Z],r),B.j,k,B.d,B.e,0,k,k))}return A.bt(k,!0,k,A.aK(!1,B.B,!0,k,A.ar(!1,u,!0,new A.b8(B.w6,new A.y(B.jK,A.u(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.c6_(l,a1,j),k,k,k,k,k,k,k),B.h,B.G,0,k,k,k,k,k,B.N),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.c60(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a7,k)},
bh7(d,e,f){if(A.a5(d,B.aV,x.w).w.ax)return f
return A.mu(new C.c5Y(),f,B.aM,A.cA(0,0,380+B.m.a1(e,6)*70,0,0),null,new A.bh(0,1,x.Y),x.i)},
B(d){return A.dz(new C.c62(this,A.a(this.e.split("\n"),x.s),d))}}
C.aEq.prototype={
aH(d,e){var w,v,u
$.aC()
w=A.aZ()
w.r=D.cX.gA(0)
w.c=2
w.d=B.bJ
for(v=e.b,u=0;u<v;){d.bQ(new A.r(1,u),new A.r(1,u+3),w)
u+=8}},
cV(d){return!1}}
C.aMD.prototype={
aH(d,e){var w,v,u,t,s,r,q
$.aC()
w=A.aZ()
w.r=D.cX.gA(0)
w.c=2
w.d=B.bJ
w.b=B.b9
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bQ(new A.r(r,s),new A.r(r+3,s),w)
r+=7}q=new A.bN($.aC().r,B.ap,null,null,A.a([],x.gr))
u=v-6
q.M(new A.cE(u,1))
q.M(new A.ba(v,s))
q.M(new A.ba(u,t-1))
d.by(q,w)},
cV(d){return!1}}
C.aDw.prototype={
B(d){return A.dz(new C.bRS(this))}}
C.aPH.prototype={
aH(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aC()
w=A.aZ()
w.r=D.cX.gA(0)
w.b=B.b9
w.c=2
w.d=B.bJ
v=new C.d72(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.r(t,0),new A.r(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.r(B.c.gP(p),r),new A.r(B.c.gan(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.J)(p),++o){n=p[o]
v.$2(new A.r(n,r),new A.r(n,s))
m=new A.cY(B.b0,B.aQ,B.b6,B.b7,B.b2)
m.r=B.iY.gA(0)
d.b6(new A.r(n,q),6,m)
m=new A.cY(B.b0,B.aQ,B.b6,B.b7,B.b2)
m.r=D.cX.gA(0)
m.c=1.4
m.b=B.b9
d.b6(new A.r(n,q),6,m)}},
cV(d){return!d.b.q(0,this.b)||d.c!==this.c}}
C.acl.prototype={
N(){return new C.acm(A.a([],x.f7),new A.c5(null,x.C))}}
C.acm.prototype={
a9l(){$.aJ.p1$.push(new C.bY1(this))},
aAk(d){this.l(new C.bY2(this,d))
this.a9l()},
bKF(){this.l(new C.bY3(this))
this.a9l()},
bBd(){this.l(B.c.gyo(this.d))
this.a9l()},
aea(d,e,f){var w=null,v=A.o(14),u=A.a3(D.cP,1.2)
return A.p(w,A.u(A.a([A.c(d.toUpperCase(),w,w,w,w,w,D.arn,w,w,w),B.ei,A.c(e,w,w,w,w,w,D.dtA,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.q(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,w)},
B(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.aea("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.w(o.a.d[w],m)
t=t==null?n:B.b.u(J.a1(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.w(r.d[w],"seSim")
s=s==null?n:B.b.u(J.a1(s))
if(s==null)s=""}else{s=J.w(r.d[w],"seNao")
s=s==null?n:B.b.u(J.a1(s))
if(s==null)s=""}r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.u(J.a1(r))
if((r==null?"":r).length===0)r=""
else{r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.u(J.a1(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.OE,o.aea("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.a5(d,B.aV,x.w).w.ax?B.a6:B.hr
s=A.o(14)
r=A.a3(D.cX,1.6)
q=A.c("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.arn,n,n,n)
p=A.o(999)
B.c.v(l,A.a([D.OE,new A.hP(new A.hL(A.p(n,A.u(A.a([q,B.a0,A.cM(p,A.fl(D.aME,n,n,n,7,n,n,k===0?0:i/k,D.awH),B.X,n),B.an,A.c(C.dr(J.w(o.a.d[i],m)),n,n,n,n,n,D.dyi,n,n,n),B.J,A.F(A.a([A.R(A.d4(B.ow,n,D.dKU,new C.bY4(o),A.c0(D.cP,n,n,n,n,n,n,D.PU,n,n,n,n,n,n)),1),B.V,A.R(A.d4(B.h9,n,D.dDc,new C.bY5(o),A.c0(B.f,n,n,n,n,D.cX,n,D.PU,n,n,n,D.aBF,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.aD,n,B.d,B.e,0,B.i),B.h,n,n,new A.q(B.f,n,r,s,n,n,B.k),n,n,new A.L(i,x.ac),n,B.eI,n,n,n),t,n,B.aM,B.aK,new C.bY6(),A.jO(),n),u)],h))}else B.c.v(l,A.a([D.OE,new A.hP(o.aea("Resultado",o.a.e,D.cP),u),B.J,A.eQ(D.bfq,n,D.dNg,o.gbBc(),A.hl(n,n,n,n,n,n,n,n,n,D.cP,n,n,B.iv,n,n,D.aBD,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.an,A.oC(D.bfK,n,D.dLZ,o.gbKE(),A.ik(n,n,n,n,n,n,n,n,n,n,n,D.cP,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.u(l,B.aD,n,B.d,B.e,0,B.i)}}
C.ajh.prototype={
p(){var w=this,v=w.ap$
if(v!=null)v.W(0,w.gcQ())
w.ap$=null
w.a7()},
be(){this.bO()
this.bN()
this.cR()}}
C.akz.prototype={
p(){var w=this,v=w.ap$
if(v!=null)v.W(0,w.gcQ())
w.ap$=null
w.a7()},
be(){this.bO()
this.bN()
this.cR()}}
C.akF.prototype={
p(){var w=this,v=w.ap$
if(v!=null)v.W(0,w.gcQ())
w.ap$=null
w.a7()},
be(){this.bO()
this.bN()
this.cR()}}
C.awb.prototype={
hF(d){if(!(d.b instanceof A.n4))d.b=new A.n4(null,null,B.L)},
a2C(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bug(d)
switch(x.r.a(A.as.prototype.gaj.call(r)).b.a){case 0:v=d.b
v.toString
u=A.H(r).i("br.1")
t=u.a(v).ef$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).ef$}return s-w
case 1:v=d.b
v.toString
u=A.H(r).i("br.1")
t=u.a(v).aW$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aW$}return s-w}},
bug(d){var w,v,u,t=this
switch(x.r.a(A.as.prototype.gaj.call(d)).b.a){case 0:w=t.aC$
for(v=A.H(t).i("br.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aW$}return 0
case 1:w=t.du$
for(v=A.H(t).i("br.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).ef$}return 0}},
Ib(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.vv(w.a(A.as.prototype.gaj.call(d)).a,w.a(A.as.prototype.gaj.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
ci(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.as.prototype.gaj.call(a4)).f,a8=a6.a(A.as.prototype.gaj.call(a4)).z,a9=a6.a(A.as.prototype.gaj.call(a4)).Q
switch(a6.a(A.as.prototype.gaj.call(a4)).b.a){case 0:w=new A.P(a4.aC$,a4.grY())
break
case 1:w=new A.P(a4.du$,a4.gve())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.t(A.aN("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.va(a6.a(A.as.prototype.gaj.call(a4)),0,q)
m=Math.max(0,a6.a(A.as.prototype.gaj.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.as.prototype.gaj.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.as.prototype.gaj.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.ds(t.bQJ(l,j,q+a6.a(A.as.prototype.gaj.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.nF(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.di(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:j=new A.r(0,e)
break
case 0:j=new A.r(e,0)
break
default:j=a5}t.a=j
q+=g.a
p+=g.d
o+=g.e
a7=Math.max(e+g.c,a7)
t=g.z
if(t!==0){a9=a9-t-k
if(Math.abs(a9)<1e-10)a9=0
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.as.prototype.gaj.call(a4)).d)
if(a7>d){a6.a(A.as.prototype.gaj.call(a4))
a0=a7-d
r=a4.aC$
for(t=A.H(a4).i("br.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.di(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.di(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:j=new A.r(0,i.a.b-a0)
break
case 0:j=new A.r(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aW$}a7=d}a1=a4.yl(a6.a(A.as.prototype.gaj.call(a4)),Math.min(a6.a(A.as.prototype.gaj.call(a4)).d,0),q)
a2=A.av(a7,0,a6.a(A.as.prototype.gaj.call(a4)).r)
a4.dy=A.nF(a1,q>a6.a(A.as.prototype.gaj.call(a4)).r||a6.a(A.as.prototype.gaj.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.vv(a6.a(A.as.prototype.gaj.call(a4)).a,a6.a(A.as.prototype.gaj.call(a4)).b)
A:{if(B.fo===a3){j=new A.r(0,a2-t.a.b-r.dy.c)
break A}if(B.h1===a3){j=new A.r(a2-t.a.a-r.dy.c,0)
break A}if(B.kd===a3||B.f7===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aH(d,e){var w,v,u,t,s,r=this.du$
for(w=A.H(this).i("br.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eV(r,new A.r(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).ef$}},
fw(d,e){var w=d.b
w.toString
x.g.a(w).a2c(e)},
So(d,e,f){var w,v,u,t,s=this.aC$
for(w=A.H(this).i("br.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.Ib(s)
if(d.aIz(0,e,s.gaN9(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aW$}return!1},
kM(d){var w,v,u=this.aC$
for(w=A.H(this).i("br.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aW$}}}
C.aLp.prototype={
b8(d){var w,v,u
this.fI(d)
w=this.aC$
for(v=x.y;w!=null;){w.b8(d)
u=w.b
u.toString
w=v.a(u).aW$}},
b1(d){var w,v,u
this.fq(0)
w=this.aC$
for(v=x.y;w!=null;){w.b1(0)
u=w.b
u.toString
w=v.a(u).aW$}}}
C.axS.prototype={
ep(d){return new C.aMZ(A.iv(null,null,x.h),this,B.dF)},
bk(d){var w=new C.awb(0,null,null,A.bB())
w.bj()
return w}}
C.aMZ.prototype={}
var z=a.updateTypes(["D(iw)","D(i4)","e(a_?)","~()","iw()","D(qe)","e(iw)","HI(E)","K<i4>(@)","K<qe>(@)","D(EF)","v(iw)","v(iw,iw)","ac<K<qe>>()","BJ(a4<e,@>)","D(BJ)","ac<K<i4>>()","e(i4)","ac<i4?>()","ac<~>()","K<iw>(@)","K<i4>(K<K<i4>>)","l({colunas!v,construir!l(E,v),total!v})","D(a4<e,@>)","i4(a4<e,@>)","ac<i4>({categoria!e,contexto!e,itemKey!e,itemLabel!e,tipo!e})"])
C.dck.prototype={
$1(d){return J.cH(d,x.N,x.z)},
$S:53}
C.de8.prototype={
$1(d){return d.length!==0},
$S:2}
C.dfn.prototype={
$1(d){return J.x(J.w(d,"aprofundamento"),!0)},
$S:20}
C.dfo.prototype={
$1(d){return C.PY(J.w(d,"titulo"))},
$S:63}
C.dfp.prototype={
$1(d){return d.length!==0},
$S:2}
C.dfq.prototype={
$1(d){return!C.dtP(d)},
$S:20}
C.dfr.prototype={
$1(d){return C.PY(J.w(d,"titulo"))},
$S:63}
C.dfs.prototype={
$1(d){return d.length!==0},
$S:2}
C.dft.prototype={
$1(d){return!C.dtP(d)},
$S:20}
C.dfu.prototype={
$1(d){var w=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a8(d.toLowerCase(),w," ")),"nao confunda")},
$S:2}
C.dfv.prototype={
$1(d){var w=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a8(d.toLowerCase(),w," ")),"pegadinha")},
$S:2}
C.ddI.prototype={
$2(d,e){return B.m.a1(d*17+e,1000003)},
$S:74}
C.daP.prototype={
$1(d){return d.length!==0},
$S:2}
C.dkE.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dkF.prototype={
$1(d){return d.length!==0},
$S:2}
C.dkG.prototype={
$1(d){return d.length!==0},
$S:2}
C.dkH.prototype={
$1(d){return d.length!==0},
$S:2}
C.dhl.prototype={
$1(d){var w=D.cst.h(0,d)
return w==null?d:w},
$S:6}
C.ddi.prototype={
$1(d){var w=d.length
return w>3&&B.b.cT(d,"s")?B.b.Y(d,0,w-1):d},
$S:6}
C.ddh.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:2}
C.dk2.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.ZN(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.dq([r,e,f,t?g:0]))}},
$S:1967}
C.dk9.prototype={
$1(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
$S:62}
C.dk4.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return B.bH
w=J.hz(v,x.f)
w=A.eV(w,new C.dk5(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))
return w},
$S:717}
C.dk5.prototype={
$1(d){return J.cH(d,x.N,x.z)},
$S:53}
C.dk7.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bv(d,this.a,x.N).bF(0,new C.dk8())
w=A.B(w,w.$ti.i("G.E"))}else w=B.t
return w},
$S:401}
C.dk8.prototype={
$1(d){return d.length!==0},
$S:2}
C.dk6.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.O(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:405}
C.dk3.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.diZ.prototype={
$1(d){return""+d+" 0 R"},
$S:37}
C.dj_.prototype={
$1(d){return this.a.E(0,B.jf.bX(d))},
$S:4}
C.dbu.prototype={
$1(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
$S:62}
C.dbk.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.hz(v,x.f)
w=A.eV(w,new C.dbl(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))}else w=A.a([],x.t)
return w},
$S:717}
C.dbl.prototype={
$1(d){return J.cH(d,x.N,x.z)},
$S:53}
C.dbe.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.dbm.prototype={
$1(d){return B.l.aT(d,1)},
$S:577}
C.dbs.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.m(v.$1(e))+" "+A.m(v.$1(f))+" Td ("+C.eaa(d)+") Tj ET"},
$S:1969}
C.dbp.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=g/2
if(p>12)p=12
w=this.a
v=d+p
u=d+f
t=u-p
s=e+p
r=e+g
q=r-p
return h+" rg "+(A.m(w.$1(v))+" "+A.m(w.$1(e))+" m "+A.m(w.$1(t))+" "+A.m(w.$1(e))+" l "+A.m(w.$1(u))+" "+A.m(w.$1(e))+" "+A.m(w.$1(u))+" "+A.m(w.$1(s))+" "+A.m(w.$1(u))+" "+A.m(w.$1(s))+" c "+A.m(w.$1(u))+" "+A.m(w.$1(q))+" l "+A.m(w.$1(u))+" "+A.m(w.$1(r))+" "+A.m(w.$1(t))+" "+A.m(w.$1(r))+" "+A.m(w.$1(t))+" "+A.m(w.$1(r))+" c "+A.m(w.$1(v))+" "+A.m(w.$1(r))+" l "+A.m(w.$1(d))+" "+A.m(w.$1(r))+" "+A.m(w.$1(d))+" "+A.m(w.$1(q))+" "+A.m(w.$1(d))+" "+A.m(w.$1(q))+" c "+A.m(w.$1(d))+" "+A.m(w.$1(s))+" l "+A.m(w.$1(d))+" "+A.m(w.$1(e))+" "+A.m(w.$1(v))+" "+A.m(w.$1(e))+" "+A.m(w.$1(v))+" "+A.m(w.$1(e))+" c h")+" f"},
$S:1970}
C.dbd.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.m(v.$1(u))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(u))+" "+A.m(v.$1(t))+" "+A.m(v.$1(s))+" "+A.m(v.$1(r))+" "+A.m(v.$1(d))+" "+A.m(v.$1(r))+" c "+A.m(v.$1(q))+" "+A.m(v.$1(r))+" "+A.m(v.$1(p))+" "+A.m(v.$1(t))+" "+A.m(v.$1(p))+" "+A.m(v.$1(e))+" c "+A.m(v.$1(p))+" "+A.m(v.$1(o))+" "+A.m(v.$1(q))+" "+A.m(v.$1(n))+" "+A.m(v.$1(d))+" "+A.m(v.$1(n))+" c "+A.m(v.$1(s))+" "+A.m(v.$1(n))+" "+A.m(v.$1(u))+" "+A.m(v.$1(o))+" "+A.m(v.$1(u))+" "+A.m(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1971}
C.dbb.prototype={
$3(d,e,f){var w,v,u,t="0.02 0.16 0.37",s="0.00 0.36 1.00 RG 2 w ",r=this.a,q=r.a,p=this.b,o=21*f,n=A.m(p.$4(d,e,o,"0.86 0.91 1.00"))+"\n"
q.a+=n
n=r.a
o=A.m(p.$5$borda(d,e,o,"0.00 0.36 1.00",!0))+"\n"
n.a+=o
o=r.a
n=this.c
q=15*f
w=e+12*f
w=s+A.m(n.$1(d-q))+" "+A.m(n.$1(w))+" m "+A.m(n.$1(d))+" "+A.m(n.$1(e+30*f))+" "+A.m(n.$1(d+q))+" "+A.m(n.$1(w))+" v S\n"
o.a+=w
w=r.a
o=6*f
q=e+2*f
v=A.m(p.$4(d-o,q,1.8,t))+"\n"
w.a+=v
v=r.a
q=A.m(p.$4(d+o,q,1.8,t))+"\n"
v.a+=q
q=r.a
v=5*f
o=e-9*f
o=s+A.m(n.$1(d-v))+" "+A.m(n.$1(o))+" m "+A.m(n.$1(d))+" "+A.m(n.$1(e-13*f))+" "+A.m(n.$1(d+v))+" "+A.m(n.$1(o))+" v S\n"
q.a+=o
r=r.a
o=27*f
q=e-48*f
v=24*f
p=e-v
w=8*f
u=e-20*f
q="0.86 0.91 1.00 rg 0.00 0.36 1.00 RG 2 w "+A.m(n.$1(d-o))+" "+A.m(n.$1(q))+" m "+A.m(n.$1(d-v))+" "+A.m(n.$1(p))+" "+A.m(n.$1(d-w))+" "+A.m(n.$1(u))+" "+A.m(n.$1(d))+" "+A.m(n.$1(e-32*f))+" "+A.m(n.$1(d+w))+" "+A.m(n.$1(u))+" "+A.m(n.$1(d+v))+" "+A.m(n.$1(p))+" "+A.m(n.$1(d+o))+" "+A.m(n.$1(q))+" l h B\n"
r.a+=q},
$S:226}
C.dbq.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n="0.02 0.16 0.37",m=f.length
if(m===0)return
w=m>1?11:9
v=w*2
u=B.m.a_(m*7+14,v,92)
t=this.a
s=t.a
r=this.b
q=d-u/2
p=e-w
o=A.m(r.$5(q-1.5,p-1.5,u+3,v+3,n))+"\n"
s.a+=o
o=t.a
v=A.m(r.$5(q,p,u,v,"1.00 0.83 0.00"))+"\n"
o.a+=v
t=t.a
m=A.m(this.c.$6(f,d-m*3.2,e-4,11,!0,n))+"\n"
t.a+=m},
$S:1973}
C.dbr.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.m(v.$1(d))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(f))+" "+A.m(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1974}
C.dbj.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.m(v.$1(i))+" w 1 J "+A.m(v.$1(d))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(f))+" "+A.m(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1975}
C.dbc.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dbo.prototype={
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,a0,a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p=this,o="0.86 0.91 1.00",n="0.02 0.16 0.37",m=e+62*f,l=p.a,k=l.a,j=p.b,i=11*f,h=A.m(j.$4(d,m,i,o))+"\n"
k.a+=h
h=l.a
k=A.m(j.$5$borda(d,m,i,g,!0))+"\n"
h.a+=k
k=l.a
h=4*f
if(a5){w=p.c
w="0.02 0.16 0.37 rg "+A.m(w.$1(d-i))+" "+A.m(w.$1(m-h))+" "+A.m(w.$1(22*f))+" "+A.m(w.$1(9*f))+" re f\n"
k.a+=w}else{w=d-h
v=m+f
u=A.m(j.$4(w,v,1.4,n))+"\n"
k.a+=u
u=l.a
k=d+h
v=A.m(j.$4(k,v,1.4,n))+"\n"
u.a+=v
v=a7?7:5
u=a7?7:5
p.d.$6$cor$largura(w,m-v*f,k,m-u*f,n,1.7)}t=e+49*f
s=e+(a6?24:27)*f
k=p.d
k.$6$cor$largura(d,t,d,s,g,5*f)
if(a0){w=l.a
v=d+8*f
u=e+32*f
r=14*f
q=A.m(j.$4(v,u,r,o))+"\n"
w.a+=q
l=l.a
r=A.m(j.$5$borda(v,u,r,g,!0))+"\n"
l.a+=r}l=a3==null?d-18*f:a3
k.$6$cor$largura(d,t,l,a4==null?e+30*f:a4,g,h)
l=a1==null?d+18*f:a1
k.$6$cor$largura(d,t,l,a2==null?e+30*f:a2,g,h)
if(a6){l=d+17*f
j=e+15*f
k.$6$cor$largura(d,s,l,j,n,h)
k.$6$cor$largura(l,j,l,e,n,h)
l=13*f
j=d-l
l=e+l
k.$6$cor$largura(d,s,j,l,n,h)
k.$6$cor$largura(j,l,j,e,n,h)}else{l=4.5*f
k.$6$cor$largura(d,s,d-i,e,n,l)
k.$6$cor$largura(d,s,d+12*f,e,n,l)}},
$3(d,e,f){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,w,w,w,w,!1,!1,!1)},
$4$cor(d,e,f,g){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,!1,w,w,w,w,!1,!1,!1)},
$5$maoDireitaX$maoDireitaY(d,e,f,g,h){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,!1,!1,!1)},
$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,!1,!1,i)},
$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,i,!1,!1)},
$6$cor$sentada$triste(d,e,f,g,h,i){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,!1,w,w,w,w,!1,h,i)},
$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,i,j,!1,k,l)},
$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",g,h,i,j,k,!1,!1,!1)},
$S:1976}
C.dbn.prototype={
$3(d,e,f){var w,v,u="0.02 0.16 0.37",t=this.a,s=t.a,r=this.b,q=9*f,p=A.m(r.$4(d,e,q,"0.86 0.91 1.00"))+"\n"
s.a+=p
t=t.a
q=A.m(r.$5$borda(d,e,q,u,!0))+"\n"
t.a+=q
w=d+34*f
v=e-5*f
q=this.c
q.$6$cor$largura(d+8*f,e-3*f,w,v,u,6*f)
q.$6$cor$largura(d+14*f,v,d+25*f,e-13*f,u,3.5*f)
t=4*f
q.$6$cor$largura(w,v,d+54*f,e-f,u,t)
q.$6$cor$largura(w,v,d+55*f,e-12*f,u,t)},
$S:226}
C.db9.prototype={
$3(d,e,f){var w=this.a,v=w.a,u=this.b,t=d-3*f,s=5*f,r=8*f
u="0.02 0.16 0.37 rg "+A.m(u.$1(t))+" "+A.m(u.$1(e+s))+" m "+A.m(u.$1(d+25*f))+" "+A.m(u.$1(e+r))+" l "+A.m(u.$1(d+27*f))+" "+A.m(u.$1(e+2*f))+" l "+A.m(u.$1(d+r))+" "+A.m(u.$1(e))+" l "+A.m(u.$1(d+s))+" "+A.m(u.$1(e-13*f))+" l "+A.m(u.$1(t))+" "+A.m(u.$1(e-12*f))+" l h f\n"
v.a+=u
u=w.a
v=this.c
t=4*f
s=A.m(v.$4(d,e,t,"0.86 0.91 1.00"))+"\n"
u.a+=s
w=w.a
t=A.m(v.$5$borda(d,e,t,"0.00 0.36 1.00",!0))+"\n"
w.a+=t},
$S:226}
C.dbf.prototype={
$4$partido(d,e,f,g){var w="1 1 1",v=this.a.a,u=this.b,t=e-13*f,s=20*f,r=14*f,q=e+16*f
t="0.84 0.10 0.25 rg "+A.m(u.$1(d))+" "+A.m(u.$1(t))+" m "+A.m(u.$1(d-s))+" "+A.m(u.$1(e))+" "+A.m(u.$1(d-r))+" "+A.m(u.$1(q))+" "+A.m(u.$1(d))+" "+A.m(u.$1(e+6*f))+" c "+A.m(u.$1(d+r))+" "+A.m(u.$1(q))+" "+A.m(u.$1(d+s))+" "+A.m(u.$1(e))+" "+A.m(u.$1(d))+" "+A.m(u.$1(t))+" c h f\n"
v.a+=t
if(g){v=this.c
u=4*f
t=d-u
s=e+f
v.$6$cor$largura(d,e+7*f,t,s,w,2)
r=d+3*f
u=e-u
v.$6$cor$largura(t,s,r,u,w,2)
v.$6$cor$largura(r,u,d-2*f,e-12*f,w,2)}},
$3(d,e,f){return this.$4$partido(d,e,f,!1)},
$S:1977}
C.db7.prototype={
$3(d,e,f){var w,v=this,u="0.02 0.16 0.37",t=v.a,s=t.a,r=v.b,q=e+15*f,p=16*f,o=d+p,n=e-12*f
p=d-p
w="1.00 0.83 0.00 rg "+A.m(r.$1(d))+" "+A.m(r.$1(q))+" m "+A.m(r.$1(o))+" "+A.m(r.$1(n))+" l "+A.m(r.$1(p))+" "+A.m(r.$1(n))+" l h f\n"
s.a+=w
w=t.a
n="0.02 0.16 0.37 RG 2 w "+A.m(r.$1(d))+" "+A.m(r.$1(q))+" m "+A.m(r.$1(o))+" "+A.m(r.$1(n))+" l "+A.m(r.$1(p))+" "+A.m(r.$1(n))+" l h S\n"
w.a+=n
v.c.$6$cor$largura(d,e+6*f,d,e-4*f,u,3)
t=t.a
n=A.m(v.d.$4(d,e-8*f,1.8,u))+"\n"
t.a+=n},
$S:226}
C.dba.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.el("")
l="1 1 1 rg 0 0 "+A.m(t.$1(842))+" "+A.m(t.$1(595))+" re f\n"
m.a=l
l+=A.m(s.$5(44,543,118,20,j))+"\n"
m.a=l
l+=A.m(r.$6(q.toUpperCase(),56,550,10,!0,"1 1 1"))+"\n"
m.a=l
n=l+(A.m(r.$6("continuacao - pagina "+(n+1),648,550,11,!0,i))+"\n")
m.a=n
n+=A.m(r.$6(B.c.gP(p),48,519,16,!0,j))+"\n"
m.a=n
m.a=n+(A.m(r.$6(u?o:v,48,503,10,!0,i))+"\n")
w.push(m)}return w[d]},
$S:1978}
C.dbt.prototype={
$1(d){return d===0?399:483},
$S:238}
C.dbh.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.bv(v,this.a,x.N).bF(0,new C.dbi())
w=A.B(w,w.$ti.i("G.E"))}else w=A.a([],x.s)
return w},
$S:1979}
C.dbi.prototype={
$1(d){return d.length!==0},
$S:2}
C.db8.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t)u+=C.ZN("- "+w[t],56).length
w=this.b
v=J.O(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.ZN(s,58).length
p=C.Q9(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.ZN(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:1980}
C.dbg.prototype={
$1(d){return this.a.E(0,B.jf.bX(d))},
$S:4}
C.dms.prototype={
$1(d){return d.length!==0},
$S:2}
C.d6E.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=B.m.a1(r.a.c,8),p=r.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=B.l.a_((p-q*0.035)/0.72,0,1)
v=B.l.a1(w*4,1)
if(w<=0||w>=1)u=0
else u=w<0.85?1:(1-w)/0.15
if(v<0.34){q=v/0.34
t=q<0.5?q*2:(1-q)*2}else t=0
r=r.a.d
return new A.aI(B.w,s,B.Z,B.r,A.a([A.cI(0,A.ey(s,s,s,new C.aI5(v,u,r,this.b,s),B.aT),s),A.hm(A.h9(B.w,A.af(F.LD,r,s,s,s,19),s,1-0.12*t,s,s),new A.r(0,1.6*t))],x.p),s)},
$S:93}
C.dfx.prototype={
$0(){return A.C(x.N,x.P)},
$S:718}
C.dfw.prototype={
$0(){return A.C(x.N,x.P)},
$S:718}
C.dgB.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dgC.prototype={
$1(d){return d.length!==0},
$S:2}
C.dl7.prototype={
$1(d){var w,v=A.Q('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a8(d,v," ")
w=A.Q("\\s+",!0,!1,!1,!1)
v=A.a8(v,w," ")
w=A.Q("\\s+-\\s+",!0,!1,!1,!1)
v=A.a8(v,w," - ")
w=A.Q("( - )+",!0,!1,!1,!1)
v=B.b.u(A.a8(v,w," - "))
w=A.Q("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a8(v,w,"")},
$S:6}
C.dmw.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dmx.prototype={
$1(d){return d.length!==0},
$S:2}
C.dfI.prototype={
$1(d){return d.a>=this.a},
$S:1982}
C.dfJ.prototype={
$1(d){return d.b},
$S:1983}
C.dil.prototype={
$1(d){return B.b.k(A.dN(d.b+" "+d.d),this.a)},
$S:z+0}
C.dnr.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a1((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+11}
C.dnq.prototype={
$2(d,e){var w=this.a
return J.AJ(w.$1(d),w.$1(e))},
$S:z+12}
C.dgT.prototype={
$1(d){return A.dN(d.b)},
$S:z+6}
C.dgU.prototype={
$1(d){return A.dN(d.r)},
$S:z+6}
C.dgH.prototype={
$0(){return C.d9M(this.a)},
$S:z+13}
C.dlm.prototype={
$1(d){return d.toUpperCase()},
$S:6}
C.dnQ.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbv(w)}else w=!1
return w},
$S:z+1}
C.dh7.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbv(w)}else w=!1
return w},
$S:z+1}
C.dd8.prototype={
$2(d,e){return new A.aV(J.a1(d),e,x.e1)},
$S:254}
C.dgS.prototype={
aSt(d,e,a0){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a6(d).aO(0,"chave, metadados").ah("user_id",g.a).cq(0,e,!1).c9(500).aQ(0,B.hU),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dg(q,x.P),l=A.H(g),g=new A.aY(g,g.gD(g),l.i("aY<aO.E>")),l=l.i("aO.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.u(J.a1(j))
n=i==null?"":i
if(J.ao(n)===0)continue
J.bl(p,n)
m=C.dJy(J.w(o,"metadados"))
if(m.a!==0)k.m(0,n,m)}g=r.a
if(a0)g.a=p
else g.b=p
t=2
w=6
break
case 4:t=3
f=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$3,v)},
$3(d,e,f){return this.aSt(d,e,f)},
$S:1984}
C.dgQ.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.f(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a6("mapas_sugeridos").aO(0,"chave, titulo, subtitulo, categoria, metadados").ah("ativo",!0).cq(0,"ordem",!0).c9(60).aQ(0,B.hU),$async$$0)
case 6:r=a0
for(n=J.dg(r,x.P),m=A.H(n),n=new A.aY(n,n.gD(n),m.i("aY<aO.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("aO.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.u(J.a1(h))
p=g==null?"":g
if(J.ao(p)===0)continue
l.push(p)
o=A.C(j,i)
h=J.w(q,"titulo")
h=h==null?null:B.b.u(J.a1(h))
if(h==null)h=""
J.bq(o,"label",h)
h=J.w(q,"categoria")
h=h==null?null:B.b.u(J.a1(h))
if(h==null)h=""
J.bq(o,"categoria",h)
J.em(o,C.dJy(J.w(q,"metadados")))
k.m(0,p,o)}u=1
w=5
break
case 3:u=2
e=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$$0,v)},
$S:30}
C.dgR.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a6("mapas_sobre").aO(0,"titulo, descricao, quando_usar, cor, icone").ah("ativo",!0).cq(0,"ordem",!0).c9(20).aQ(0,B.hU),$async$$0)
case 6:r=e
q=J.dg(r,x.P)
q=new A.a2(q,new C.dgO(),A.H(q).i("a2<aO.E,BJ>")).bF(0,new C.dgP())
p=A.B(q,q.$ti.i("G.E"))
s.a.c=p
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$$0,v)},
$S:30}
C.dgO.prototype={
$1(d){var w=J.O(d)
return new C.BJ(C.dr(w.h(d,"titulo")),C.dr(w.h(d,"descricao")),C.dr(w.h(d,"quando_usar")),C.dr(w.h(d,"cor")),C.dr(w.h(d,"icone")))},
$S:z+14}
C.dgP.prototype={
$1(d){return d.a.length!==0},
$S:z+15}
C.dh8.prototype={
$0(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.ZZ("","",2e4),$async$$0)
case 7:r=e
q=C.dwl(r)
if(J.ao(q)===0)$.ddr=null
w=8
return A.b(C.aSG(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.ddr=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+16}
C.dhC.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbv(w)}return w},
$S:z+1}
C.dhD.prototype={
$1(d){return d.d},
$S:z+17}
C.dd_.prototype={
$1(d){return A.c4(d,x.N,x.z)},
$S:53}
C.dd0.prototype={
$1(d){var w=C.dMJ(d)
w=w==null?null:w.h(0,"item_key")
return J.x(w,this.a)},
$S:20}
C.d9R.prototype={
$1(d){var w=d.r
return w.gbv(w)},
$S:z+1}
C.dgX.prototype={
$0(){var w=0,v=A.k(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aS1(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.dIa.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+18}
C.deT.prototype={
$1(d){return new C.HI(this.a,null)},
$S:z+7}
C.bLd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.d()
w=n.gA(0)
n=this.b
v=n?38:32
u=A.o(999)
t=A.a([new A.bJ(0,B.ao,B.iY.j(o.a.d?0.32:0.18),B.r0,12)],x.V)
s=A.o(999)
o=n?16:12
r=A.c("Acessar",p,p,p,p,p,A.a6(p,p,D.cX,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.a8,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.p(p,A.cM(s,new A.aI(B.w,p,B.Z,B.r,A.a([new A.y(new A.M(o,0,o,0),A.F(A.a([r,B.mf,A.af(B.a_H,D.cX,p,p,p,n?17:15)],q),B.j,p,B.d,B.F,0,p,p),p),A.b7(-12,A.lI(0.32,A.p(p,p,B.h,p,p,new A.q(p,p,p,p,p,new A.aX(B.ab,B.aH,B.S,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.X,p),B.h,p,p,new A.q(p,p,p,u,t,D.bzd,B.k),p,v,p,p,p,p,p,p)},
$S:277}
C.d56.prototype={
$2(d,e){return A.dz(new C.d55(this.a))},
$S:182}
C.d55.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.bYA[u].a
s=t[0]
r=t[1]
q=t[2]
p=t[3]
o=t[4]
t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
n=B.l.a1(t+q,1)
if(n<0.18)m=n/0.18
else m=n>0.82?(1-n)/0.18:1
t=n<0.5?n:1-n
l=o.j(0.05+0.14*m)
l=A.c(s,k,1,k,k,!1,new A.n(!0,l,k,k,k,k,p,B.K,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.d6(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.tp(A.dsg(-0.06+n*0.12),B.w,!0,k,l,k),k))}return new A.aI(B.R,k,B.Z,B.r,i,k)},
$S:96}
C.cPi.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cOV.prototype={
$1(d){return B.DC},
$S:566}
C.cOW.prototype={
$1(d){return D.a87},
$S:z+20}
C.cOX.prototype={
$1(d){return D.DD},
$S:z+8}
C.cOY.prototype={
$1(d){return D.DD},
$S:z+8}
C.cOZ.prototype={
$1(d){var w=J.O(d),v=A.B(w.h(d,0),x.m),u=v
J.em(u,w.h(d,1))
return u},
$S:z+21}
C.cP_.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.O(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.C(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.J)(q),++t){v=q[t]
J.bq(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.J)(q),++t){u=q[t]
J.bq(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.eg5(q)
w=r.go=!1
r.k3=(J.bG(r.d)?J.bG(r.e):w)?y.f:null},
$S:0}
C.cP0.prototype={
$0(){var w=this.a
w.go=!1
w.k3=y.f},
$S:0}
C.cP1.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.cP2.prototype={
$1(d){return D.uz},
$S:z+9}
C.cOR.prototype={
$0(){return this.a.k2=this.b.a},
$S:0}
C.cOS.prototype={
$0(){return this.a.k2=!1},
$S:0}
C.cPj.prototype={
$1(d){return d.length!==0},
$S:2}
C.cOT.prototype={
$2(d,e){var w=J.a1(d),v=x.N,u=x.z
v=x.f.b(e)?J.cH(e,v,u):A.C(v,u)
return new A.aV(w,v,x.aw)},
$S:1985}
C.cOU.prototype={
$0(){var w=this,v=w.b,u=w.c,t=x.N,s=A.cv(u.a,t)
s.v(0,w.d)
s.v(0,w.e)
s=A.B(s,A.H(s).c)
v.w=s
s=A.cv(u.b,t)
s.v(0,w.f)
s=A.jj(s,60,A.H(s).c)
s=A.B(s,A.H(s).i("G.E"))
v.x=s
t=A.c6(u.c,t,x.P)
t.v(0,w.a.a)
v.Q=t
v.y=u.d
v.z=u.e},
$S:0}
C.cOG.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.S(v,new C.cOE(t),A.T(v).i("S<1>")))
t=w}else{w=u.w
v=A.T(w).i("S<1>")
t=A.B(new A.S(w,new C.cOF(t),v),v.i("G.E"))}u.w=t},
$S:0}
C.cOE.prototype={
$1(d){return d!==this.a},
$S:2}
C.cOF.prototype={
$1(d){return d!==this.a},
$S:2}
C.cPw.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.S(t,new C.cPv(v),A.T(t).i("S<1>")))
w.x=A.c3(u,0,A.cF(60,"count",x.S),x.N).bz(0)},
$S:0}
C.cPv.prototype={
$1(d){return d!==this.a},
$S:2}
C.cOr.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dx=v
w.dy=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fr=D.Ne
w.fx=D.Nf
if(u==="materias")v=D.uz
else{u=v.r
v=$.dtu.h(0,u.length!==0?u:v.a)
if(v==null)v=D.uz}w.fy=v
w.id=B.c.gab(v)
w.at="todos"},
$S:0}
C.cOs.prototype={
$0(){var w=this.b
w.fr=this.a.a
w.id=!1},
$S:0}
C.cOt.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cOu.prototype={
$1(d){return D.uz},
$S:z+9}
C.cOv.prototype={
$0(){var w=this.a
w.fy=this.b
w.id=!1},
$S:0}
C.cOw.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cOx.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
w.ay=""
v=v.c
w.fx=v
w.id=v.length===0},
$S:0}
C.cOy.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.ah(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bl(p,new A.uZ(u,t,A.m(s==null?"":s),r,r,r,r,r))}q.fx=p
q.id=!1},
$S:0}
C.cOz.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cQ3.prototype={
$0(){var w=this.a
w.dy=null
w.ay=""},
$S:0}
C.cQ4.prototype={
$0(){var w=this.a
w.dx=null
w.ay=""},
$S:0}
C.cQ5.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cPR.prototype={
$0(){return this.a.k1=!0},
$S:0}
C.cPS.prototype={
$0(){var w=this.a,v=A.c6(w.f,x.N,x.m),u=this.b,t=u.d
J.bq(v,t,u)
J.bq(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.cPT.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cOA.prototype={
$1(d){return new C.HI(this.a,null)},
$S:z+7}
C.cP7.prototype={
$1(d){return d.a==="mapa_mental"},
$S:719}
C.cP8.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:719}
C.cP9.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aU(A.p(q,q,B.h,q,q,new A.q(B.f.j(0.18),q,q,A.o(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.J,A.F(A.a([D.b2w,A.aS(q,q,q,q,B.Ml,q,q,new C.cP6(d),q,q,q,q,q)],p),B.j,q,B.d,B.e,0,q,q),B.an,o.ato(d,n,0,!0,m.k(0,n.a)),B.J,D.dOJ,B.a0],p)
for(w=A.rQ(r.d,0,x.dr),v=J.ah(w.a),w=w.b,u=new A.nr(v,w);u.t();){t=u.c
t=t>=0?new A.P(w+t,v.gC(v)):A.aB(A.dU())
s=t.b
B.c.v(n,A.a([o.ato(d,s,t.a+1,!1,m.k(0,s.a)),B.a0],p))}return A.cf(!0,A.p(q,A.dG(A.u(n,B.aD,q,B.d,B.e,0,B.i),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aE4,q,q,q,B.ew,B.xg,q,q,q),B.U,!1)},
$S:38}
C.cP6.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
C.cOQ.prototype={
$0(){A.ag(this.a,!1).aG(this.b.a)
return null},
$S:0}
C.cPC.prototype={
$1(d){var w=null
return A.cf(!0,A.p(w,A.u(A.a([A.p(w,D.ber,B.h,w,w,new A.q(B.bS.j(0.16),w,A.a3(B.bS.j(0.4),1),w,w,w,B.ac),w,58,w,w,w,w,w,58),B.an,D.dDJ,B.M,D.dIR,B.bR,A.cm(B.at5,w,new C.cPB(d),A.c0(B.bS,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.F,0,B.i),B.h,w,w,D.aEr,w,w,w,B.ew,D.b_R,w,w,w),B.U,!1)},
$S:38}
C.cPB.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
C.cPU.prototype={
$1(d){var w=null
return A.aU(new A.b8(D.Tn,d,w),w,w,w)},
$S:340}
C.cPV.prototype={
$0(){var w,v=this.a
if(v.go)v=D.cLa
else{w=v.k3
v=w!=null&&this.b.length===0?v.awa(w,v.gbtV()):v.axY(this.b)}return v},
$S:97}
C.cPD.prototype={
$1(d){return A.dN(d.x)===A.dN(this.a.a)},
$S:z+0}
C.cPE.prototype={
$0(){var w=this.a.a,v=A.dN(w)
return new C.iw("materia:"+A.a8(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.cPh.prototype={
$3(d,e,f){return D.aSp},
$S:72}
C.cOH.prototype={
$0(){return this.a.Bl("favoritos")},
$S:0}
C.cOI.prototype={
$0(){return this.a.Bl("recentes")},
$S:0}
C.cOJ.prototype={
$0(){return this.a.Bl("sugeridos")},
$S:0}
C.cOK.prototype={
$0(){return this.a.Bl("sobre")},
$S:0}
C.cOM.prototype={
$1(d){var w=this.a
return w.l(new C.cOL(w,d))},
$S:4}
C.cOL.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.cON.prototype={
$0(){this.a.cC(0,B.ci)
this.b.$1("")},
$S:0}
C.cPG.prototype={
$2(d,e){return B.V},
$S:11}
C.cPF.prototype={
$2(d,e){return this.a.bas(this.b[e],e)},
$S:23}
C.cOP.prototype={
$0(){return this.a.uP(this.b)},
$S:0}
C.cOO.prototype={
$0(){var w=this.b
return this.a.adU(w.a,w,w.b)},
$S:0}
C.cPc.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cq(t,B.bF)
t=t==null?w:t.gbY()
return A.mU(w,B.E,new A.jV(v,10,10,1,68*(t==null?B.aS:t).aX(0,10)/10),new C.cPb(u),11,w,w,B.cM,!0)},
$S:158}
C.cPb.prototype={
$2(d,e){var w,v,u=null,t=D.bDp[e],s=this.a,r=t.a,q=s.Zr(r).length,p=A.o(16),o=A.o(16),n=A.a3(B.f.j(0.1),1),m=A.af(t.b,t.c,u,u,u,20),l=D.Ew.h(0,r)
l.toString
l=A.dt(B.ab,A.c(l,u,1,u,u,!1,D.dsF,u,u,u),B.h,B.b1)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aK(!1,B.B,!0,u,A.ar(!1,p,!0,A.p(u,A.F(A.a([m,B.ai,A.R(A.u(A.a([l,A.c(w,u,1,u,u,u,E.zw,u,u,u)],v),B.n,u,B.ah,B.e,0,B.i),1),A.af(B.c4,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.q(B.v,u,n,o,u,u,B.k),u,u,u,u,B.BF,u,u,u),u,!0,u,u,u,u,new A.L("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.cPa(s,t),u,u,u,u,u,u,u),B.h,B.G,0,u,u,u,u,u,B.N)},
$S:77}
C.cPa.prototype={
$0(){return this.a.VS(this.b)},
$S:0}
C.cOo.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cOp.prototype={
$1(d){var w=this
return new A.kE(new C.cOn(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:102}
C.cOn.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.apE(new C.cOm(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.dLM(v,u.a)),!1,0.9,0.9,0.5)},
$S:1987}
C.cOm.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.a0,A.p(v,v,B.h,v,v,new A.q(B.f.j(0.28),v,v,A.o(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.y(D.b_0,A.F(A.a([new A.a0(42,42,A.af(u.b,u.c,D.e_o,v,v,28),v),B.V,A.R(A.u(A.a([A.c(t,v,v,v,v,v,B.nm,v,v,v),A.c(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bt,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.aS(v,v,v,v,B.eL,v,D.e0V,new C.cOi(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.y(D.b_b,w.b.adV(w.w,"Pesquisar em "+t+"...",new C.cOj(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.R(t===0?s.FU("Nenhuma lei nesta categoria com esse termo."):A.h6(!0,v,e,new C.cOk(s,u),t,v,D.b_a,v,v,B.C,new C.cOl(),!1),1))
return A.u(r,B.j,v,B.d,B.e,0,B.i)},
$S:1988}
C.cOi.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
C.cOj.prototype={
$1(d){return this.b.$1(new C.cOh(this.a,d))},
$S:4}
C.cOh.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cOl.prototype={
$2(d,e){return B.fW},
$S:11}
C.cOk.prototype={
$2(d,e){return this.a.bsY(this.b[e],e)},
$S:23}
C.cPo.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ag(v,!1).aG(null)
w.uP(this.b)},
$S:0}
C.cPn.prototype={
$0(){var w=this.b
return this.a.adU(w.a,w,w.b)},
$S:0}
C.cPk.prototype={
$0(){return this.a.uP(this.b)},
$S:0}
C.cPI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.mU(o,B.E,new A.jV(n>=1280?3:2,12,12,1,70),new C.cPH(p.a,w),v,o,o,B.cM,!0)}n=A.o(16)
w=A.a3(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.hg(1,1,o,o,B.f.j(0.1),o))
q.push(s.azW(t[r],r))
B.c.v(u,q)}return A.p(o,A.aK(!1,B.B,!0,o,A.u(u,B.j,o,B.d,B.e,0,B.i),B.h,B.v,0,o,o,o,o,o,B.N),B.X,o,o,new A.q(B.v,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:1989}
C.cPH.prototype={
$2(d,e){var w=null
return A.aK(!1,B.B,!0,A.o(16),this.a.azW(this.b[e],e),B.X,B.v,0,w,w,w,w,w,B.N)},
$S:77}
C.cPf.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.mU(null,B.E,new A.jV(w,11,11,1,132),new C.cPe(this.a,v),v.length,null,null,B.cM,!0)},
$S:158}
C.cPe.prototype={
$2(d,e){return this.a.bbl(this.b[e],e)},
$S:23}
C.cPg.prototype={
$0(){var w=this.a
return w.l(new C.cPd(w))},
$S:0}
C.cPd.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.cP5.prototype={
$0(){return this.a.uP(this.b)},
$S:0}
C.cP4.prototype={
$0(){var w=this.b
return this.a.adU(w.a,w,w.b)},
$S:0}
C.cPZ.prototype={
$1(d){return d.a===B.c.gP(this.a)},
$S:z+0}
C.cQ_.prototype={
$0(){return this.a},
$S:z+4}
C.cQ0.prototype={
$1(d){return d.a===B.c.gan(this.a)},
$S:1990}
C.cQ1.prototype={
$1(d){return A.dN(d.x)===A.dN(this.a.x)},
$S:z+0}
C.cQ2.prototype={
$0(){return this.a},
$S:z+4}
C.cPy.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cPz.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.b
switch(q){case"favoritos":w="Favoritos"
break
case"recentes":w="Recentes"
break
case"sugeridos":w="Sugeridos"
break
default:w="Sobre"
break}v=A.a5(d,B.Y,x.w).w
u=B.A.j(0.6)
t=B.bS.j(0.3)
s=x.p
w=A.p(r,A.F(A.a([A.aK(!1,B.B,!0,r,A.ar(!1,r,!0,D.dit,B.aq,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cPx(d),r,r,r,r,r,r,r),B.h,u,0,r,r,new A.f9(0,new A.an(t,1,B.z,-1)),r,r,B.N),B.cc,A.c(w.toUpperCase(),r,r,r,r,r,D.ds5,r,r,r)],s),B.j,r,B.d,B.e,0,r,r),B.h,r,r,D.aDV,r,r,r,r,D.aZv,r,r,r)
u=this.a
return A.cf(!0,A.p(r,A.u(A.a([w,A.R(A.dG(q==="sobre"?u.bG8():u.bt8(q,d),r,B.E,r,D.aZx,r,r,!1,B.C),1)],s),B.j,r,B.d,B.e,0,B.i),B.h,r,r,D.aD6,r,v.a.b*0.92,r,B.ew,r,r,r,r),B.U,!1)},
$S:38}
C.cPx.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
C.cPA.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cP3.prototype={
$0(){var w=0,v=A.k(x.H),u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aG(null)
w=2
return A.b(u.a.Lr(u.c),$async$$0)
case 2:return A.i(null,v)}})
return A.j($async$$0,v)},
$S:1}
C.cOq.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.cPP.prototype={
$1(d){var w
switch(d){case"ambar":w=B.au
break
case"verde":w=B.bQ
break
case"violeta":w=B.cF
break
default:w=B.bS
break}return w},
$S:1991}
C.cPQ.prototype={
$1(d){var w
switch(d){case"infografico":w=B.i_
break
case"fluxograma":w=B.hx
break
case"diagrama":w=B.fL
break
default:w=B.fK
break}return w},
$S:1992}
C.cPY.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.a_(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.dy
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.u(A.a([q.adV(q.ok,t,new C.cPX(q),q.ay),B.J],s),B.aD,r,B.d,B.e,0,B.i)
if(q.id)q=D.diH
else if(u&&q.dy==null)q=new A.d8(q.btc(w),r)
else if(u)q=new A.d8(q.btb(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.o(18)
v=A.a3(B.cp,1)
q=new A.d8(A.p(r,A.u(A.a([D.ba6,B.y,A.c(w.b,r,r,r,r,r,B.di,r,r,r),B.ei,A.c(w.d,r,r,r,r,r,D.arv,r,r,r),B.y,D.dQ6],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.q(B.v,r,v,q,r,r,B.k),r,r,r,r,B.eI,r,r,r),r)}else q=q.bG4(w,p)
return A.o7(r,B.r,r,B.E,B.bO,r,r,!1,r,r,B.C,A.a([new A.iN(new A.M(o,16,o,0),new A.d8(t,r),r),new A.iN(new A.M(o,0,o,0),q,r),D.diK],s))},
$S:1993}
C.cPX.prototype={
$1(d){var w=this.a
return w.l(new C.cPW(w,d))},
$S:4}
C.cPW.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.cPu.prototype={
$2(d,e){return B.b.ad(d.b.a,e.b.a)},
$S:1994}
C.cPs.prototype={
$0(){return this.a.Ly(this.b)},
$S:0}
C.cPr.prototype={
$0(){var w=this,v=w.d.a
return w.a.btS(w.b,w.c,v,v)},
$S:0}
C.cPt.prototype={
$3(d,e,f){return A.hm(f,new A.r(72*(1-e),0))},
$S:248}
C.cPp.prototype={
$0(){var w=this,v=w.d.b
return w.a.btU(w.b,w.c,v,v,w.e.a)},
$S:0}
C.cPq.prototype={
$0(){var w=this
return w.a.aFl(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.cOB.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bS:B.G,s=A.o(999),r=A.o(999),q=A.af(e,u?B.f:B.a_,w,w,w,16),p=A.c(f,w,1,w,w,w,A.a6(w,w,u?B.f:B.a_,w,w,w,w,w,w,w,w,13,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.o(999),m=A.AB(g)
return A.R(A.bt(w,!0,w,A.aK(!1,B.B,!0,s,A.ar(!1,r,!0,A.p(B.w,A.dt(B.w,A.F(A.a([q,B.aO,p,B.aO,A.p(w,A.c(m,w,w,w,w,w,A.a6(w,w,u?B.f:B.a_,w,w,w,w,w,w,w,w,11,w,w,B.a8,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.q(o,w,w,n,w,w,B.k),w,w,w,w,D.b0D,w,w,w)],x.p),B.j,w,B.d,B.F,0,w,w),B.h,B.b1),B.h,w,B.w6,w,w,w,w,w,B.Ku,w,w,w),w,!0,w,w,w,w,new A.L("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.cOD(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.N),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a7,w),1)},
$S:1995}
C.cOD.prototype={
$0(){var w=this.a
return w.l(new C.cOC(w,this.b))},
$S:0}
C.cOC.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.cPK.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:A.dN("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+5}
C.cPL.prototype={
$1(d){return B.c.k(this.a.w,C.alp(this.b,d.b,"artigo"))},
$S:z+5}
C.cPM.prototype={
$1(d){return B.b.u(d.c).length!==0},
$S:z+5}
C.cPN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gan(t)
r=t.length
q=r>1?B.c.a5(B.c.dO(t,0,r-1)," \u203a "):""
r=B.bS.j(0.16)
p=A.o(10)
p=A.p(j,D.bfH,B.h,j,j,new A.q(r,j,A.a3(B.bS.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.c(q,j,j,j,j,j,B.k7,j,j,j))
o.push(A.c(s,j,j,j,j,j,D.dsZ,j,j,j))
o=A.R(A.u(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.o(999)
l=A.a3(B.cp,1)
return new A.y(D.b0j,A.F(A.a([p,B.ai,o,B.O,A.p(j,A.c(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,D.dou,j,j,j),B.h,j,j,new A.q(n,j,l,m,j,j,B.k),j,j,j,j,B.h6,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.L("mapas-capitulo-"+v,x.O))}return new A.y(D.aY1,k.b.btY(k.e,g,k.a.a,k.f),j)},
$S:23}
C.cPO.prototype={
$0(){var w=this.a
return w.l(new C.cPJ(w))},
$S:0}
C.cPJ.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.cPl.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.btT(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.cPm.prototype={
$0(){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dhe(t.d.a),$async$$0)
case 5:s=e
r=A.Q("\\s+",!0,!1,!1,!1)
q=B.b.u(A.a8(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Y(q,0,B.m.a_(r,0,1800))
w=6
return A.b(s.bG9(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.i(u,v)}})
return A.j($async$$0,v)},
$S:1}
C.d83.prototype={
$1(d){return d.a===this.a.r},
$S:z+10}
C.d87.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.d88.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.d89.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.d8a.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.d7L.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.d7X.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.d7Z.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.d7Y.prototype={
$1(d){return J.cH(d,x.N,x.z)},
$S:53}
C.d86.prototype={
$1(d){return d.length!==0},
$S:2}
C.d85.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dK(d),w=w.gR(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.f8(t)
if(s.q(t,"aprofundamento")||s.q(t,"aprofundado")||s.q(t,"narrar")||s.q(t,"palavra_chave")||s.q(t,"resumo")||s.q(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.u(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.m(t)
u=B.b.u(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.ah(d);w.t();)this.$1(w.gC(w))},
$S:17}
C.d82.prototype={
$0(){this.a.LL()
return null},
$S:0}
C.d8_.prototype={
$0(){var w=this.a
w.xp(w.gaeI()-1)
return null},
$S:0}
C.d80.prototype={
$0(){var w=this.a
w.xp(w.gaeI()+1)
return null},
$S:0}
C.d81.prototype={
$0(){this.a.P5()
return null},
$S:0}
C.d8b.prototype={
$0(){this.a.MY(this.b)
return null},
$S:0}
C.d8c.prototype={
$0(){var w=$.xF(),v=this.a,u=v.aGg()
return w.ih(0,A.zf(null,null,C.aSX(v.gek()),u))},
$S:0}
C.d8d.prototype={
$0(){return this.a.Nx(this.b,this.c.a[0])},
$S:0}
C.d8e.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
C.d8f.prototype={
$0(){this.a.MY(this.b)
return null},
$S:0}
C.d7W.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.y)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.V)
o=t+q
p.push(new A.aP(1,B.P,o<w?u.$2(d,o):B.bf,n))
B.c.v(r,p)}s.push(new A.oh(new A.aW(B.H,B.d,B.e,B.aD,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.u(l,B.aD,n,B.d,B.e,0,B.i)},
$S:173}
C.d7R.prototype={
$1(d){var w,v=this.a,u=v.gek(),t=C.aSX(v.gek()),s=v.uo("ramos"),r=C.dr(v.gek().r.h(0,"personagem")),q=C.dr(v.gek().r.h(0,"selo")),p=v.gaeD()&&v.r!==-2?v.r:null,o=v.f
switch(v.gek().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.adB(u.f,t,this.b,s,r,q,new C.d7S(v),w,d,p,o,null)},
$S:340}
C.d7S.prototype={
$2(d,e){var w=this.a,v=J.O(e)
return w.abn(d,C.dr(v.h(e,"titulo")),w.aGh(v.h(e,"itens")),C.dr(v.h(e,"nota")),D.cP,C.Q9(e),C.dmr(e))},
$S:1996}
C.d7O.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=C.dr(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.d7P.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.axX(w,new C.d7N(u,v,this.c),v.length)},
$S:229}
C.d7N.prototype={
$2(d,e){var w=this.b
return this.a.bbk(d,e+1,C.dr(J.w(w[e],"titulo")),C.dr(J.w(w[e],"texto")),this.c,C.dr(J.w(w[e],"destaque")))},
$S:23}
C.d7Q.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bu_(d,e+1,C.dr(J.w(v[e],"titulo")),w.aGh(J.w(v[e],"itens")),C.dr(J.w(v[e],"nota")),this.c)},
$S:23}
C.d7V.prototype={
$3(d,e,f){return A.fb(A.hm(f,new A.r(0,16*(1-e))),null,e)},
$S:109}
C.d84.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.abn(w.b,v,u,w.e,w.f,C.Q9(A.Z(["titulo",v,"itens",u],t,s)),C.dmr(A.Z(["titulo",v,"itens",u],t,s)))},
$S:0}
C.d7U.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.a5(d,B.Y,x.w).w,q=x.p,p=A.F(A.a([B.me,A.R(A.aU(A.p(s,s,B.h,s,s,new A.q(D.cX.j(0.25),s,s,A.o(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),A.w8(B.ld,B.h9,D.e_x,new C.d7T(d),A.fk(s,D.cX,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.c(n,s,s,s,s,s,D.dBa,s,s,s),B.M],q))
o.push(A.c(t.b,s,s,s,s,s,D.dxE,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.c(n,s,s,s,s,s,D.dAm,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.J)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aW(B.H,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.y(B.j7,A.p(s,s,B.h,s,s,new A.q(D.cP,s,s,s,s,s,B.ac),s,7,s,s,s,s,s,7),s),B.re,new A.aP(1,B.P,A.c(u,s,s,s,s,s,D.dr5,s,s,s),s)],q),s),B.a0],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.aWZ,B.as,A.c(n,s,s,s,s,s,D.dB0,s,s,s)],q))
return A.cf(!0,A.p(s,new A.b8(new A.aA(0,1/0,0,r.a.b*0.88),A.u(A.a([p,B.a0,new A.bK(1,B.ak,A.dG(A.u(o,B.aD,s,B.d,B.e,0,B.i),s,B.E,s,s,s,s,!1,B.C),s)],q),B.aD,s,B.d,B.F,0,B.i),s),B.h,s,s,D.aEQ,s,s,s,B.ew,D.b_P,s,s,s),B.U,!1)},
$S:38}
C.d7T.prototype={
$0(){return A.ag(this.a,!1).cr()},
$S:0}
C.d7M.prototype={
$0(){var w=this
return w.a.bfF(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0}
C.c5Z.prototype={
$1(d){return d.length!==0},
$S:2}
C.c61.prototype={
$2(d,e){var w=null
return A.F(A.a([A.af(d,D.cP,w,w,w,15),B.mf,A.c(e,w,1,w,w,!1,D.dqZ,w,w,w)],x.p),B.j,w,B.d,B.F,0,w,w)},
$S:380}
C.c60.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c6_.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c5Y.prototype={
$3(d,e,f){return A.fb(A.hm(f,new A.r(0,16*(1-e))),null,e)},
$S:109}
C.c62.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gP(w)
u=b8?30:18
t=b8?30:18
s=A.o(6)
r=this.a
s=A.dt(B.ab,A.p(b5,A.c(r.y,b5,1,b5,b5,!1,A.a6(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.K,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.q(D.cX,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.eH,b5,b5,b5),B.h,B.b1)
q=B.l.a_(b7-(b8?60:36),120,1e4)
p=A.o(12)
if(v.length>42)o=A.c(v,b5,b5,b5,b5,b5,A.a6(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.a8,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.dt(B.ab,A.c(v,b5,1,b5,b5,!1,A.a6(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.a8,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.b1)
n=x.p
p=A.a([A.p(b5,o,B.h,b5,new A.aA(0,q,0,1/0),new A.q(D.cP,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,B.Ym,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.ei,new A.y(B.BP,A.c(A.c3(w,1,b5,A.T(w).c).a5(0," \xb7 "),b5,b5,b5,b5,b5,D.dAM,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bg9)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.cP:D.cX
j.push(A.c(i,b5,b5,b5,b5,b5,new A.n(!0,h,b5,b5,b5,b5,12.5,B.K,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.y(B.BP,A.bt(b5,b5,b5,A.ck(B.aB,m,B.hf,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a7,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.o(24)
m=A.a3(D.cP.j(0.34),1.2)
l=A.a([new A.bJ(0,B.ao,D.cX.j(0.16),B.fu,26)],x.V)
if(B.b.S(w,"cp_art_"))j=b6+r.w+" do Codigo Penal"
else if(B.b.S(w,"eoab_art_"))j=b6+r.w+" do Estatuto da OAB"
else if(B.b.S(w,"ei_art_"))j=b6+r.w+" do Estatuto da Pessoa Idosa"
else if(B.b.S(w,"cc_art_"))j=b6+r.w+" do Codigo Civil"
else if(B.b.S(w,"cpc_art_"))j=b6+r.w+" do Codigo de Processo Civil"
else switch(w){case"pluralidade":j="Personagem do mapa: pessoa diante da balanca com crimes 1 e 2, artigos 69 a 71"
break
case"duas_condutas":j="Personagem do mapa: uma pessoa com duas condutas, crimes 1 e 2"
break
case"uma_conduta":j="Personagem do mapa: uma conduta com dois resultados, crimes 1 e 2"
break
case"continuacao":j="Personagem do mapa: conduta repetida nos crimes 1, 2 e 3"
break
case"vida_fundamental":j="Personagem do mapa: pessoa protegida por escudo e coracao, artigo quinto da Constituicao"
break
case"homicidio":j="Personagem do mapa: pessoa apontando arma e outra pessoa deitada no chao, artigo 121"
break
case"privilegiado":j="Personagem do mapa: pessoa com coracao partido, arma abaixada e outra pessoa deitada no chao, paragrafo primeiro"
break
case"qualificadoras":j="Personagem do mapa: pessoa mascarada apontando arma, sinal de alerta e outra pessoa deitada no chao, paragrafo segundo"
break
case"culposo":j="Personagem do mapa: carro, sinal de alerta e pessoa deitada no chao, paragrafo terceiro"
break
case"inducao":j="Personagem do mapa: uma pessoa falando e outra sentada triste, artigo 122"
break
case"infanticidio":j="Personagem do mapa: mae sentada segurando o bebe, artigo 123"
break
case"aborto":j="Personagem do mapa: gestante com a mao na barriga e calendario, artigos 124 a 128"
break
case"fe_moeda_falsa":j="Personagem do mapa: pessoa conferindo cedula com lupa e moedas na bandeja, artigo 289"
break
case"fe_doc_publico":j="Personagem do mapa: pessoa com documento publico, selo e carimbo no cartorio, artigo 297"
break
case"fe_doc_particular":j="Personagem do mapa: contrato particular, cartao generico e prancheta medica, artigos 298 e 302"
break
case"fe_ideologica":j="Personagem do mapa: certidao verdadeira com campo destacado sendo preenchido, artigo 299"
break
case"fe_certidao":j="Personagem do mapa: funcionario entregando certidao com selo e livro de registro, artigo 301"
break
case"fe_uso_identidade":j="Personagem do mapa: pessoa apresentando habilitacao conferida com lupa, artigos 304, 307 e 308"
break
case"fe_veiculo":j="Personagem do mapa: carro com fita cobrindo parte da placa, artigo 311"
break
case"fe_certame":j="Personagem do mapa: envelope lacrado de provas com cadeado em sala de concurso, artigo 311-A"
break
case"honra_introducao":j="Personagem do mapa: pessoa protegida por escudo, coracao e balanca, artigo quinto, inciso dez"
break
case"honra_calunia_tipo":j="Personagem do mapa: pessoa acusando outra de furto falso, artigo 138"
break
case"honra_calunia_formas":j="Personagem do mapa: pessoa compartilhando fake news no celular, artigo 138"
break
case"honra_excecao_verdade":j="Personagem do mapa: pessoa apresentando prova ao juiz com lupa, artigo 138"
break
case"honra_difamacao":j="Personagem do mapa: boato de divida espalhado para grupo, artigo 139"
break
case"honra_injuria_1":j="Personagem do mapa: pessoa xingando outra cara a cara, artigo 140"
break
case"honra_injuria_2":j="Personagem do mapa: tapa humilhante estilizado e escudo de protecao, artigo 140"
break
case"honra_sujeitos":j="Personagem do mapa: advogado em juizo, empresa e crianca, artigo 142"
break
case"honra_aumento":j="Personagem do mapa: ofensa divulgada em redes sociais para multidao, artigo 141"
break
case"honra_excludentes":j="Personagem do mapa: pessoa se retratando com microfone, artigos 142 e 143"
break
case"honra_acao_penal":j="Personagem do mapa: pessoa pedindo explicacoes ao juiz, artigo 144"
break
case"cp_art1_legalidade":j="Personagem do mapa: pessoa protegida por escudo ao lado de livro da lei, calendario e balanca, artigo primeiro do Codigo Penal"
break
case"cp_art2_tempo":j="Personagem do mapa: pessoa caminhando na linha do tempo com calendarios, corrente aberta e porta de luz, artigo segundo do Codigo Penal"
break
default:j="Personagem do mapa: dois ou mais crimes na balanca"
break}i=A.o(17)
if(C.dnI(w)!=null){h=C.dnI(w)
h.toString
h=A.a3B(B.w,960,A.p(B.w,D.a0s,B.h,b5,b5,b5,b5,b5,D.auz,b5,b5,b5,b5,b5),B.j8,B.cw,D.dZL,b5,h)}else h=A.p(B.w,D.a0s,B.h,b5,b5,b5,b5,b5,D.auz,b5,b5,b5,b5,b5)
h=A.cM(i,new A.iq(1.3333333333333333,new A.fn(B.f,!0,h,b5),b5),B.X,b5)
i=A.o(999)
g=A.a3(D.cX,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.ahj.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bR,new A.bX(B.w,b5,b5,new A.b8(new A.aA(0,q,0,1/0),A.p(b5,A.bt(b5,b5,b5,A.u(A.a([h,new A.y(B.YS,A.F(A.a([D.beK,B.mg,D.b1W,B.ai,A.p(B.w,A.c(w,b5,b5,b5,b5,b5,D.arG,b5,b5,b5),B.h,b5,D.aCP,new A.q(B.iY,b5,g,i,b5,b5,B.k),b5,b5,D.dXL,b5,D.b0F,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.aD,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a7,b5),B.h,b5,b5,new A.q(B.f,b5,m,o,l,b5,B.k),b5,b5,D.dXa,b5,B.dp,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bX(B.ab,b5,b5,s,b5),B.bR,A.u(p,B.aD,b5,B.d,B.e,0,B.i),B.cT],n)
s=r.z
q=s instanceof A.a0
if(q){p=r.f
B.c.v(w,A.a([r.bCT(p.length,C.enf(A.Z(["ramos",p],x.N,x.z))),B.bR],n))}if(!q)w.push(s)
else{s=A.b7(14,A.ey(b5,b5,b5,new C.aEq(b5),B.aT),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aF)
a0=k+1
a1=new A.aI(B.R,b5,B.Z,B.h,A.a([new A.y(B.YK,r.bh7(m,k,r.btZ(m,k)),b5),new A.d6(0,8,b5,b5,b5,b5,new A.aW(B.H,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.p(B.w,A.c(""+a0,b5,b5,b5,b5,b5,D.arG,b5,b5,b5),B.h,b5,b5,B.t3,b5,22,b5,b5,b5,b5,b5,22),new A.yb(new C.aMD(b5),b5,B.ap6,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.a5(m,B.aV,o).w.ax
if(a3)a1=new A.a3z(new A.Ko(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a6:B.x7
a5=a3?0.34:1
a6=a4?B.a6:B.lB
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a6:B.lB
b0=a3?B.kh:B.G
b1=new A.am(16,16)
if(a2){b2=new A.an(D.aO6,3,B.z,-1)
b3=new A.be(b2,b2,b2,b2)}else b3=b5
b4=a2?D.bCJ:b5
a7.push(new A.d6(0,0,0,0,b5,b5,new A.e8(!0,A.ip(b5,b5,b5,B.aK,new A.q(b0,b5,b3,new A.az(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.L(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hP(new A.QD(new A.QC(new A.aI(B.R,b5,B.Z,B.h,a7,b5),a5,B.aM,a6,b5,b5),g,B.ab,B.aM,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aI(B.R,b5,B.Z,B.r,A.a([s,A.u(q,B.aD,b5,B.d,B.e,0,B.i)],n),b5))}return A.p(b5,A.u(w,B.aD,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aE0,b5,b5,D.e1m,b5,new A.M(u,20,t,24),b5,b5,1/0)},
$S:384}
C.bRS.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.o(12),t=this.a
return A.u(A.a([A.aU(A.p(w,A.c(t.c,w,w,w,w,w,D.drP,B.I,w,w),B.h,w,D.aCa,new A.q(D.cP,w,w,u,w,w,B.k),w,w,w,w,B.hV,w,w,w),w,w,w),new A.a0(w,46,A.ey(w,w,w,new C.aPH(t.e,v,w),B.aT),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.aD,w,B.d,B.e,0,B.i)},
$S:173}
C.d72.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.ai(0,d).gee()
if(n===0)return
w=e.ai(0,d).fi(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bQ(new A.r(s+u*p,r+t*p),new A.r(s+u*o,r+t*o),q)
p+=9}},
$S:1997}
C.bY1.prototype={
$1(d){var w=this.a,v=$.aJ.aI$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.ou(x.w)
w=w==null?null:w.w.ax
A.wO(v,0.06,B.kT,B.ly,w===!0?B.a6:B.x7)},
$S:5}
C.bY2.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.bY3.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.bY6.prototype={
$2(d,e){var w=x.dJ
return new A.e4(e,!1,A.i0(d,new A.b1(e,new A.bh(D.cJc,B.L,w),w.i("b1<bp.T>")),null,!0),null)},
$S:94}
C.bY4.prototype={
$0(){return this.a.aAk(!0)},
$S:0}
C.bY5.prototype={
$0(){return this.a.aAk(!1)},
$S:0};(function aliases(){var w=C.ajh.prototype
w.b_P=w.p
w=C.akz.prototype
w.b1f=w.p
w=C.akF.prototype
w.b1q=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a.installInstanceTearOff,s=a._instance_1u
w(C,"ejz","PY",2)
w(C,"ejy","dtP",23)
w(C,"ejA","edJ",2)
w(C,"dvG","dr",2)
w(C,"dMu","e4U",24)
v(C,"ejB",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dj0"],25,0)
var r
u(r=C.ahG.prototype,"gbtV","Gw",19)
u(r,"gaAl","bu0",3)
t(C.aiX.prototype,"gbkP",0,0,function(){return{colunas:B.Un,construir:B.Un,total:B.Un}},["$3$colunas$construir$total"],["axX"],22,0,0)
s(C.adB.prototype,"gbIu","a1j",2)
u(r=C.acm.prototype,"gbKE","bKF",3)
u(r,"gbBc","bBd",3)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.js,[C.dck,C.de8,C.dfn,C.dfo,C.dfp,C.dfq,C.dfr,C.dfs,C.dft,C.dfu,C.dfv,C.daP,C.dkE,C.dkF,C.dkG,C.dkH,C.dhl,C.ddi,C.ddh,C.dk2,C.dk9,C.dk4,C.dk5,C.dk7,C.dk8,C.dk6,C.dk3,C.diZ,C.dj_,C.dbu,C.dbk,C.dbl,C.dbe,C.dbm,C.dbs,C.dbp,C.dbd,C.dbb,C.dbq,C.dbr,C.dbj,C.dbo,C.dbn,C.db9,C.dbf,C.db7,C.dba,C.dbt,C.dbh,C.dbi,C.db8,C.dbg,C.dms,C.dgB,C.dgC,C.dl7,C.dmw,C.dmx,C.dfI,C.dfJ,C.dil,C.dnr,C.dgT,C.dgU,C.dlm,C.dnQ,C.dh7,C.dgS,C.dgO,C.dgP,C.dhC,C.dhD,C.dd_,C.dd0,C.d9R,C.deT,C.cPi,C.cOV,C.cOW,C.cOX,C.cOY,C.cOZ,C.cP1,C.cP2,C.cPj,C.cOE,C.cOF,C.cPv,C.cOu,C.cOA,C.cP7,C.cP8,C.cP9,C.cPC,C.cPU,C.cPD,C.cPh,C.cOM,C.cOp,C.cOj,C.cPZ,C.cQ0,C.cQ1,C.cPz,C.cOq,C.cPP,C.cPQ,C.cPX,C.cPt,C.cOB,C.cPK,C.cPL,C.cPM,C.d83,C.d87,C.d7Y,C.d86,C.d85,C.d7R,C.d7O,C.d7V,C.d7U,C.c5Z,C.c5Y,C.bY1])
v(A.a_,[C.EF,C.atl,C.iw,C.qe,C.i4,C.BJ,C.a39,C.yw])
v(A.m6,[C.ddI,C.d6E,C.dnq,C.dd8,C.bLd,C.d56,C.d55,C.cOT,C.cPG,C.cPF,C.cPc,C.cPb,C.cOn,C.cOm,C.cOl,C.cOk,C.cPI,C.cPH,C.cPf,C.cPe,C.cPY,C.cPu,C.cPN,C.d7W,C.d7S,C.d7P,C.d7N,C.d7Q,C.c61,C.c62,C.bRS,C.d72,C.bY6])
v(A.ai,[C.anp,C.Y4,C.adB,C.aDw])
v(A.kS,[C.dbc,C.dfx,C.dfw,C.dgH,C.dgQ,C.dgR,C.dh8,C.dgX,C.cP_,C.cP0,C.cOR,C.cOS,C.cOU,C.cOG,C.cPw,C.cOr,C.cOs,C.cOt,C.cOv,C.cOw,C.cOx,C.cOy,C.cOz,C.cQ3,C.cQ4,C.cQ5,C.cPR,C.cPS,C.cPT,C.cP6,C.cOQ,C.cPB,C.cPV,C.cPE,C.cOH,C.cOI,C.cOJ,C.cOK,C.cOL,C.cON,C.cOP,C.cOO,C.cPa,C.cOo,C.cOi,C.cOh,C.cPo,C.cPn,C.cPk,C.cPg,C.cPd,C.cP5,C.cP4,C.cQ_,C.cQ2,C.cPy,C.cPx,C.cPA,C.cP3,C.cPW,C.cPs,C.cPr,C.cPp,C.cPq,C.cOD,C.cOC,C.cPO,C.cPJ,C.cPl,C.cPm,C.d88,C.d89,C.d8a,C.d7L,C.d7X,C.d7Z,C.d82,C.d8_,C.d80,C.d81,C.d8b,C.d8c,C.d8d,C.d8e,C.d8f,C.d84,C.d7T,C.d7M,C.c60,C.c6_,C.bY2,C.bY3,C.bY4,C.bY5])
v(A.a9,[C.Wk,C.aae,C.aib,C.Hg,C.HI,C.acl])
v(A.ab,[C.akF,C.ajh,C.akz,C.ahG,C.aiX,C.acm])
u(C.aPf,C.akF)
v(A.K7,[C.aI5,C.aEq,C.aMD,C.aPH])
u(C.aBn,C.ajh)
u(C.aOG,C.akz)
u(C.aLp,A.f6)
u(C.awb,C.aLp)
u(C.axS,A.je)
u(C.aMZ,A.qM)
w(C.ajh,A.e0)
w(C.akz,A.e0)
w(C.akF,A.e0)
w(C.aLp,A.br)})()
A.lR(b.typeUniverse,JSON.parse('{"anp":{"ai":[],"l":[]},"Wk":{"a9":[],"l":[]},"aae":{"a9":[],"l":[]},"aib":{"a9":[],"l":[]},"HI":{"a9":[],"l":[]},"acl":{"a9":[],"l":[]},"aPf":{"ab":["Wk"]},"aI5":{"b3":[]},"yw":{"bn":[]},"aBn":{"ab":["aae"]},"aOG":{"ab":["aib"]},"Hg":{"a9":[],"l":[]},"ahG":{"ab":["Hg"]},"Y4":{"ai":[],"l":[]},"aiX":{"ab":["HI"]},"adB":{"ai":[],"l":[]},"aEq":{"b3":[]},"aMD":{"b3":[]},"aDw":{"ai":[],"l":[]},"aPH":{"b3":[]},"acm":{"ab":["acl"]},"awb":{"f6":[],"br":["f6","n4"],"as":[],"bQ":[],"br.1":"n4","br.0":"f6"},"axS":{"je":[],"bP":[],"l":[]},"aMZ":{"dp":[],"dj":[],"E":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.aq
return{l:w("W<e,e>"),M:w("cg<e>"),D:w("Bi"),x:w("p7"),h:w("dj"),d:w("a39"),E:w("jD<ab<a9>>"),L:w("iw"),I:w("I<qe>"),gF:w("I<EF>"),V:w("I<bJ>"),W:w("I<A>"),cY:w("I<ac<K<i4>>>"),G:w("I<ac<a_?>>"),fG:w("I<ac<~>>"),o:w("I<jD<ab<a9>>>"),R:w("I<jG>"),A:w("I<iw>"),F:w("I<BJ>"),ef:w("I<K<+(e,v,D,X)>>"),t:w("I<a4<e,@>>"),gr:w("I<hG>"),J:w("I<+(e,e)>"),ek:w("I<+(v,e)>"),ar:w("I<+(v,uZ)>"),gP:w("I<+(v,pR)>"),u:w("I<+(e?,qe?)>"),cA:w("I<+(e,v,D,X)>"),dP:w("I<+(e,v,D,v)>"),T:w("I<+(e,e,e,A,aa)>"),hc:w("I<+altura,coluna,pagina,x,yTopo(X,v,v,X,X)>"),fP:w("I<l6>"),g5:w("I<eN>"),s:w("I<e>"),fA:w("I<el>"),Z:w("I<uZ>"),_:w("I<pR>"),B:w("I<i4>"),p:w("I<l>"),fH:w("I<tw>"),f7:w("I<D>"),n:w("I<X>"),X:w("I<v>"),d4:w("I<e?>"),C:w("c5<ab<a9>>"),fj:w("K<lo>"),Q:w("K<qe>"),a:w("K<iw>"),fO:w("K<a4<e,@>>"),dy:w("K<e>"),v:w("K<i4>"),j:w("K<@>"),e1:w("aV<e,@>"),aw:w("aV<e,a4<e,@>>"),dr:w("aV<e,+(e,e,A,aa)>"),P:w("a4<e,@>"),f:w("a4<@,@>"),b:w("a4<e,a4<e,@>>"),e:w("a2<e,e>"),cM:w("a2<v,e>"),bY:w("a2<+(v,e),e>"),w:w("jd"),c:w("bZ"),K:w("a_"),fu:w("f6"),r:w("zg"),y:w("n4"),g:w("wR"),N:w("e"),dJ:w("bh<r>"),Y:w("bh<X>"),O:w("L<e>"),ac:w("L<v>"),m:w("i4"),cc:w("S<e>"),cb:w("S<i4>"),eJ:w("eh<e>"),q:w("rd"),cJ:w("D"),i:w("X"),z:w("@"),S:w("v"),cK:w("a_?"),k:w("f6?(f6)"),dk:w("e?"),U:w("i4?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.SK=new A.fe(0.5,0)
D.awH=new A.jQ(B.iY,A.aq("jQ<A>"))
D.awI=new A.jQ(B.iY,A.aq("jQ<A?>"))
D.aB2=new A.az(B.av,B.dT,B.dT,B.dT)
D.aBe=new A.az(B.av,B.av,B.oR,B.oR)
D.aBg=new A.az(B.k_,B.k_,B.av,B.av)
D.Tc=new A.an(B.im,1,B.z,-1)
D.cP=new A.A(1,0,0.3568627450980392,1,B.p)
D.aBD=new A.an(D.cP,1.4,B.z,-1)
D.cX=new A.A(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aBF=new A.an(D.cX,1.4,B.z,-1)
D.HU=new A.aA(26,26,36,36)
D.aCa=new A.aA(0,340,0,1/0)
D.aCb=new A.aA(36,36,36,36)
D.Tn=new A.aA(0,1400,0,1/0)
D.aCx=new A.aA(0,360,0,1/0)
D.aCP=new A.aA(30,1/0,30,1/0)
D.aOi=new A.A(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aCY=new A.q(D.aOi,null,null,B.eq,null,null,B.k)
D.aD6=new A.q(B.Vb,null,B.pr,B.rY,null,null,B.k)
D.aQu=new A.A(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aDV=new A.q(D.aQu,null,B.HS,B.rY,null,null,B.k)
D.aE0=new A.q(B.f,null,null,null,null,null,B.k)
D.aE4=new A.q(B.v,null,B.pr,B.jt,null,null,B.k)
D.TL=new A.q(B.bS,null,null,null,null,null,B.ac)
D.an3=new A.am(30,30)
D.aBa=new A.az(D.an3,D.an3,B.av,B.av)
D.aEr=new A.q(B.v,null,B.pr,D.aBa,null,null,B.k)
D.aBE=new A.an(D.cP,2,B.z,-1)
D.aC1=new A.be(D.aBE,B.x,B.x,B.x)
D.aEQ=new A.q(B.f,null,D.aC1,B.jt,null,null,B.k)
D.aMr=new A.A(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aME=new A.A(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aMO=new A.A(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aNe=new A.A(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aNU=new A.A(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aO6=new A.A(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aOg=new A.A(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aOK=new A.A(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.VI=new A.A(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aPg=new A.A(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aPo=new A.A(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aPG=new A.A(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aQm=new A.A(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aRm=new A.A(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aRK=new A.A(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aNo=new A.A(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aSp=new A.fn(D.aNo,!0,null,null)
D.aLw=new A.hf(3,null,null,null,null,B.bS,null,null,null,null)
D.dhZ=new A.a0(62,62,D.aLw,null)
D.e7E=new C.Y4("Analisando legisla\xe7\xe3o e doutrina...",null)
D.e7D=new C.Y4("Estruturando t\xf3picos e conex\xf5es...",null)
D.e7F=new C.Y4("Renderizando material visual...",null)
D.bRR=w([D.dhZ,B.bR,D.e7E,D.e7D,D.e7F],x.p)
D.aT9=new A.e2(B.C,B.d,B.F,B.j,null,B.i,null,0,D.bRR,null)
D.aRQ=new A.A(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.aWZ=new A.hg(null,null,null,null,D.aRQ,null)
D.aXf=new A.b6(16e6)
D.aXh=new A.b6(175e4)
D.aXI=new A.b6(68e4)
D.aXL=new A.b6(76e5)
D.aY1=new A.M(0,0,0,9)
D.aYc=new A.M(0,17,0,17)
D.aYF=new A.M(11,11,11,11)
D.aZ4=new A.M(14,8,14,12)
D.aZ6=new A.M(15,14,15,14)
D.aZn=new A.M(16,13,16,13)
D.aZv=new A.M(16,18,16,14)
D.aZx=new A.M(16,18,16,40)
D.b_0=new A.M(18,14,10,6)
D.b_4=new A.M(18,16,10,16)
D.b_a=new A.M(18,4,18,32)
D.b_b=new A.M(18,6,18,10)
D.b_P=new A.M(22,10,22,26)
D.b_R=new A.M(22,14,22,26)
D.b0j=new A.M(2,14,2,10)
D.b0l=new A.M(2,7,2,7)
D.b0D=new A.M(7,2,7,2)
D.b0F=new A.M(7,5,7,5)
D.b0G=new A.M(7,7,7,7)
D.b0R=new A.M(8,9,8,9)
D.dyf=new A.n(!0,D.cX,null,null,null,null,12.5,B.D,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCP=new A.z("Cena ilustrativa do mapa",null,D.dyf,null,null,null,null,null,null,null,null)
D.b1W=new A.aP(1,B.P,D.dCP,null)
D.dLo=new A.z("Mapas, em segundos",null,B.Gm,null,null,null,B.u,null,2,null,null)
D.dKA=new A.z("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,B.Gv,null,null,null,B.u,null,2,null,null)
D.cbi=w([D.dLo,B.aN,D.dKA],x.p)
D.aSV=new A.e2(B.C,B.d,B.e,B.n,null,B.i,null,0,D.cbi,null)
D.b1X=new A.aP(1,B.P,D.aSV,null)
D.dyz=new A.n(!0,B.dm,null,"PlayfairDisplay",null,null,12,null,B.bh,null,null,null,1.25,null,null,null,null,null,null,null,null,null,B.MD,null,null,null)
D.dMK=new A.z("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.dyz,null,null,null,null,null,null,null,null)
D.b24=new A.aP(1,B.P,D.dMK,null)
D.dF2=new A.z("Escolha o Formato Visual",null,B.rz,null,null,null,null,null,null,null,null)
D.b2w=new A.aP(1,B.P,D.dF2,null)
D.a88=w([],x.F)
D.b5N=new C.a39(B.t,B.t,B.uM,B.t,D.a88)
D.b5O=new C.yw("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.b5P=new C.yw("A fun\xe7\xe3o respondeu sem o mapa.")
D.b5Q=new C.yw("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.b5R=new C.yw("Entre na sua conta para gerar este mapa.")
D.b6N=new A.aa(58245,"MaterialIcons",!0)
D.a_Z=new A.U(B.c4,18,D.cP,null,null,null)
D.ba6=new A.U(B.cB,34,B.dH,null,null,null)
D.b7H=new A.aa(61585,"MaterialIcons",!1)
D.baW=new A.U(D.b7H,26,B.a_,null,null,null)
D.bbs=new A.U(B.fK,27,B.dH,null,null,null)
D.aN4=new A.A(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a0s=new A.U(B.lM,44,D.aN4,null,null,null)
D.b8X=new A.aa(983516,"MaterialIcons",!1)
D.bdH=new A.U(D.b8X,20,null,null,null,null)
D.ber=new A.U(B.i0,29,B.dH,null,null,null)
D.beK=new A.U(B.lM,17,D.cP,null,null,null)
D.beS=new A.U(B.hx,18,B.nQ,null,null,null)
D.bfc=new A.U(B.kz,20,null,null,null,null)
D.b8h=new A.aa(62218,"MaterialIcons",!1)
D.bfq=new A.U(D.b8h,null,null,null,null,null)
D.bfH=new A.U(B.bd,18,B.dH,null,null,null)
D.b8x=new A.aa(62575,"MaterialIcons",!0)
D.bfK=new A.U(D.b8x,18,null,null,null,null)
D.bfY=new A.U(B.a_M,20,null,null,null,null)
D.bg9=new A.U(B.c4,15,D.cP,null,null,null)
D.bh9=new A.U(B.a_N,20,null,null,null,null)
D.aMP=new A.A(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.bX7=w([D.aMP,B.iY],x.W)
D.bzd=new A.aX(B.b_,B.b8,B.S,D.bX7,null,null)
D.aRt=new A.A(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aPE=new A.A(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.bQ8=w([D.aRt,D.aPE],x.W)
D.bzi=new A.aX(B.b_,B.b8,B.S,D.bQ8,null,null)
D.cez=w([B.dH,B.AF,B.IR],x.W)
D.bAw=new A.aX(B.aW,B.b4,B.S,D.cez,null,null)
D.aN3=new A.A(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aFQ=new A.bJ(0,B.ao,D.aN3,B.fT,20)
D.bCJ=w([D.aFQ],x.V)
D.d7z=new A.aL("constituicoes",B.ex,B.aj)
D.d6H=new A.aL("codigos",B.jQ,B.dl)
D.d6V=new A.aL("estatutos",B.bU,B.au)
D.d6Y=new A.aL("leis_penais",B.dO,B.cx)
D.d5z=new A.aL("sumulas",B.cQ,B.cF)
D.d5U=new A.aL("oab",B.cS,B.ho)
D.d7L=new A.aL("ordinarias",B.hy,B.mE)
D.d78=new A.aL("complementares",B.dd,B.fD)
D.d7q=new A.aL("decretos",B.a_b,B.jz)
D.d5l=new A.aL("decretos_leis",B.ky,B.et)
D.d5b=new A.aL("leis_especiais",B.ds,B.ck)
D.bDp=w([D.d7z,D.d6H,D.d6V,D.d6Y,D.d5z,D.d5U,D.d7L,D.d78,D.d7q,D.d5l,D.d5b],A.aq("I<+(e,aa,A)>"))
D.d8T=new A.dX(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bS,B.fK])
D.d9_=new A.dX(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.au,B.i_])
D.d93=new A.dX(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bQ,B.hx])
D.d9m=new A.dX(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cF,B.fL])
D.bNd=w([D.d8T,D.d9_,D.d93,D.d9m],x.T)
D.aFr=new A.bJ(0,B.ao,B.kh,B.fT,16)
D.bNo=w([D.aFr],x.V)
D.Dl=w([B.bS,B.dk,B.au,B.bQ,B.ho,B.jz,B.et,B.cF],x.W)
D.d2b=new A.P("Direito Penal","Crime, pena, tipicidade")
D.d0P=new A.P("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.d_A=new A.P("Direito Constitucional","CF/88, direitos fundamentais")
D.d34=new A.P("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.d0O=new A.P("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.d_V=new A.P("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.d4g=new A.P("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.d3e=new A.P("Direito do Trabalho","CLT, contrato de trabalho")
D.d3Y=new A.P("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.d_Z=new A.P("Direito do Consumidor","CDC, responsabilidade")
D.d_e=new A.P("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.d2e=new A.P("Direito Ambiental","Licenciamento, crimes ambientais")
D.d0D=new A.P("Direito Eleitoral","Elegibilidade, propaganda")
D.d00=new A.P("Direito Internacional","Tratados, migra\xe7\xe3o")
D.d_9=new A.P("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.d4X=new A.P("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.bR3=w([D.d2b,D.d0P,D.d_A,D.d34,D.d0O,D.d_V,D.d4g,D.d3e,D.d3Y,D.d_Z,D.d_e,D.d2e,D.d0D,D.d00,D.d_9,D.d4X],x.J)
D.d65=new A.aL("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.d6L=new A.aL("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.d6D=new A.aL("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.d6_=new A.aL("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.d6f=new A.aL("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.d66=new A.aL("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.d5M=new A.aL("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.d6Z=new A.aL("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.bTL=w([D.d65,D.d6L,D.d6D,D.d6_,D.d6f,D.d66,D.d5M,D.d6Z],A.aq("I<+(e,e,e)>"))
D.bWH=w([". ","; ",": "],x.s)
D.d8Z=new A.dX(["JUSTI\xc7A",0.04,0,11,B.dH])
D.d95=new A.dX(["LEI",0.78,0.14,10,B.iY])
D.d8O=new A.dX(["ARTIGO",0.58,0.28,9.5,B.f])
D.d9v=new A.dX(["DOUTRINA",0.1,0.42,9.5,B.dH])
D.d8V=new A.dX(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.d8L=new A.dX(["CONSTITUI\xc7\xc3O",0.06,0.7,9,B.iY])
D.d94=new A.dX(["DIREITO",0.72,0.82,10.5,B.dH])
D.d9l=new A.dX(["PROCESSO",0.34,0.92,9.5,B.f])
D.bYA=w([D.d8Z,D.d95,D.d8O,D.d9v,D.d8V,D.d8L,D.d94,D.d9l],A.aq("I<+(e,X,X,X,A)>"))
D.c07=w([0,0.5],x.n)
D.uz=w([],x.I)
D.a87=w([],x.A)
D.Nf=w([],x.Z)
D.Ne=w([],x._)
D.DD=w([],x.B)
D.cjH=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.cE7={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.and=new A.dq(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.dH,B.fK])
D.d8a=new A.dq(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bS,B.i_])
D.d8r=new A.dq(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.dH,B.hx])
D.d8G=new A.dq(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bS,B.fL])
D.oO=new A.W(D.cE7,[D.and,D.d8a,D.d8r,D.d8G],A.aq("W<e,+(e,e,A,aa)>"))
D.cEE={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cst=new A.W(D.cEE,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.cEm={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.Ew=new A.W(D.cEm,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cwb=new A.W(B.cJ,[],A.aq("W<e,i4>"))
D.ahJ={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.cwT=new A.W(D.ahJ,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.ahj=new A.W(D.ahJ,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.cFi={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.cxk=new A.W(D.cFi,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.cJc=new A.r(0,0.04)
D.bgj=new A.U(B.u2,6,D.cP,null,null,null)
D.cKQ=new A.y(B.j5,D.bgj,null)
D.aYu=new A.M(0,70,0,70)
D.aLi=new A.hf(null,null,null,null,null,B.bS,null,null,null,null)
D.UH=new A.cL(B.w,null,null,D.aLi,null)
D.cLa=new A.y(D.aYu,D.UH,null)
D.bfe=new A.U(B.u0,24,D.cX,null,null,null)
D.OE=new A.y(G.XF,D.bfe,null)
D.b0x=new A.M(6,0,0,0)
D.asU=new A.z("PRONTO",null,B.QW,null,null,null,null,null,null,null,null)
D.cLN=new A.y(D.b0x,D.asU,null)
D.bcl=new A.U(B.hx,27,B.bS,null,null,null)
D.cMk=new A.y(B.j5,D.bcl,null)
D.bSu=w([B.tp,B.pP,B.G],x.W)
D.bAr=new A.aX(B.ab,B.aH,B.S,D.bSu,B.de,null)
D.aEP=new A.q(null,null,null,null,null,D.bAr,B.k)
D.aVA=new A.ct(D.aEP,B.aP,null,null)
D.cXQ=new A.d6(0,0,0,0,null,null,D.aVA,null)
D.e9u=new C.aib(null)
D.e_n=new A.L("mapas-termos-juridicos-subindo",x.O)
D.cY4=new A.d6(0,0,0,0,null,null,D.e9u,D.e_n)
D.aGi=new A.mP(!1,B.bS,!1,90,null)
D.dak=new A.dF(D.aGi,null)
D.cYq=new A.d6(0,0,0,0,null,null,D.dak,null)
D.beQ=new A.U(B.b6T,11,D.cX,null,null,null)
D.dvm=new A.n(!0,D.cX,null,null,null,null,10.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQC=new A.z("Aten\xe7\xe3o!",null,D.dvm,null,null,null,null,null,null,null,null)
D.bRG=w([D.beQ,B.aph,D.dQC],x.p)
D.dcb=new A.aW(B.H,B.d,B.F,B.j,null,B.i,null,0,D.bRG,null)
D.cF3={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.ded=new A.cg(D.cF3,4,x.M)
D.cGm={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.deK=new A.cg(D.cGm,9,x.M)
D.cEl={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dfe=new A.cg(D.cEl,9,x.M)
D.PU=new A.aj(0,52)
D.dhl=new A.aj(76,48)
D.dhG=new A.a0(50,50,B.ou,null)
D.dit=new A.a0(48,48,B.xK,null)
D.cM_=new A.y(B.lG,D.UH,null)
D.diH=new A.d8(D.cM_,null)
D.diK=new A.d8(B.yZ,null)
D.dG5=new A.z("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.diU=new A.ek(D.dG5,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dJc=new A.z("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.diY=new A.ek(D.dJc,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dQ4=new A.z("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.djh=new A.ek(D.dQ4,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dmK=new A.n(!0,B.nQ,null,null,null,null,10,B.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dmS=new A.n(!0,D.cX,null,null,null,null,14,B.a8,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dnz=new A.n(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dnL=new A.n(!0,B.f,null,null,null,null,13.5,B.D,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,B.MD,null,null,null)
D.dou=new A.n(!0,B.a_,null,null,null,null,11,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.doV=new A.n(!0,B.f,null,null,null,null,13.5,B.a9,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpv=new A.n(!0,D.cP,null,null,null,null,22,B.a8,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpJ=new A.n(!0,B.e5,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dq6=new A.n(!0,B.dH,null,null,null,null,12,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.IP=new A.A(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.ard=new A.n(!0,D.IP,null,null,null,null,13,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arj=new A.n(!0,D.cX,null,null,null,null,11.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqZ=new A.n(!0,D.cX,null,null,null,null,11.5,B.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dr5=new A.n(!0,B.v,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arn=new A.n(!0,D.cP,null,null,null,null,10,B.a8,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drP=new A.n(!0,B.f,null,null,null,null,16,B.a8,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ds5=new A.n(!0,B.f,null,null,null,null,17,B.a8,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsF=new A.n(!0,B.f,null,null,null,null,13.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arv=new A.n(!0,B.a_,null,null,null,null,13.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsZ=new A.n(!0,B.f,null,null,null,null,14.5,B.K,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtA=new A.n(!0,B.v,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arG=new A.n(!0,D.cX,null,null,null,null,12,B.a8,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dul=new A.n(!0,D.cX,null,null,null,null,12.5,B.a8,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dw7=new A.n(!0,D.IP,null,null,null,null,13.5,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.as1=new A.n(!0,B.hm,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwo=new A.n(!0,B.f,null,null,null,null,15,B.a9,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwO=new A.n(!0,B.v,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxE=new A.n(!0,D.cX,null,null,null,null,19,B.a8,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aPK=new A.A(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.dy4=new A.n(!0,D.aPK,null,null,null,null,9,B.K,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dy7=new A.n(!0,B.hm,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyi=new A.n(!0,D.cX,null,null,null,null,16,B.K,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyE=new A.n(!0,null,null,null,null,null,13.5,B.K,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyO=new A.n(!0,B.f,null,null,null,null,16,B.a8,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.uH,null,null,null)
D.dzg=new A.n(!0,B.v,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzQ=new A.n(!0,D.cP,null,null,null,null,26,B.a8,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzX=new A.n(!0,B.f,null,null,null,null,13.5,B.K,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dA6=new A.n(!0,B.nQ,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAa=new A.n(!0,D.IP,null,null,null,null,12.5,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAm=new A.n(!0,B.v,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAM=new A.n(!0,D.cX,null,null,null,null,13.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAY=new A.n(!0,B.f,null,null,null,null,12.5,B.K,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dB0=new A.n(!0,D.cX,null,null,null,null,13,null,B.bh,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBa=new A.n(!0,D.cP,null,null,null,null,26,B.a8,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBf=new A.n(!0,D.cP,null,null,null,null,13,B.D,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDc=new A.z("N\xe3o",null,B.dE,null,null,null,null,null,null,null,null)
D.dDJ=new A.z("Mapas Mentais Premium",null,B.di,null,null,null,null,null,null,null,null)
D.dxm=new A.n(!0,B.f,null,null,null,null,20,B.a8,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEo=new A.z("Guia de Esbo\xe7os Visuais",null,D.dxm,null,null,null,null,null,null,null,null)
D.dEQ=new A.z("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,E.R8,null,null,null,null,null,null,null,null)
D.duS=new A.n(!0,B.bp,null,null,null,null,9,B.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGE=new A.z("PRONTO",null,D.duS,null,null,null,null,null,null,null,null)
D.dpQ=new A.n(!0,B.a_,null,null,null,null,10,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dI1=new A.z("QUANDO USAR",null,D.dpQ,null,null,null,null,null,null,null,null)
D.dIt=new A.z("Mapas, em segundos",null,B.Gq,B.I,null,null,B.u,null,2,null,null)
D.dIR=new A.z("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,B.Rs,B.I,null,null,null,null,null,null,null)
D.dKU=new A.z("Sim",null,B.dE,null,null,null,null,null,null,null,null)
D.dLZ=new A.z("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dNg=new A.z("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.dnX=new A.n(!0,B.a_,null,null,null,null,12,B.D,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dOJ=new A.z("Outros formatos",null,D.dnX,null,null,null,null,null,null,null,null)
D.dQ6=new A.z("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.as1,null,null,null,null,null,null,null,null)
D.dWf=new A.L("mapas-atalhos-fora-capa",x.O)
D.dWg=new A.L("mapas-artigos-mostrar-mais",x.O)
D.auu=new A.L("player-narracao-alternar",x.O)
D.dXa=new A.L("moldura-foto-mapa",x.O)
D.dXL=new A.L("selo-personagem-mapa",x.O)
D.dXP=new A.L("copiar-mapa-topo",x.O)
D.dY0=new A.L("mapas-busca-fundo-brilho-inicio",x.O)
D.dY1=new A.L("mapas-capa",x.O)
D.dYh=new A.L("mapas-capa-quantidade",x.O)
D.auz=new A.L("personagem-mapa-sem-imagem",x.O)
D.dZ0=new A.L("resumo-mapa-uma-linha",x.O)
D.dZG=new A.L("mapas-busca-padrao-preta-inicio",x.O)
D.dZL=new A.L("imagem-personagem-mapa",x.O)
D.e_o=new A.L("mapas-explorar-cabecalho-icone",x.O)
D.e_x=new A.L("fechar-detalhe-ramo",x.O)
D.e0A=new A.L("player-narracao-mapa",x.O)
D.e0V=new A.L("mapas-explorar-fechar",x.O)
D.e1m=new A.L("folha-mapa-pdf-v2",x.O)
D.e1p=new A.L("menu-flutuante-mapa",x.O)})();(function staticFields(){$.dtu=A.C(x.N,x.Q)
$.dtB=A.C(x.N,A.aq("ac<K<qe>>"))
$.ddr=null
$.dIa=A.C(x.N,A.aq("ac<i4?>"))})()};
(a=>{a["5hrmC3j/kftNntyDAHeH37/gKcQ="]=a.current})($__dart_deferred_initializers__);