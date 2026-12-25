((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Am,An,Ao,N,A0,Ap,Aq,Ar,As,At,Au,Av,Aw,Ax,A1,Ay,V,Az,AA,AB,A2,P,AC,AD,AE,AF,AG,A3,A4,AH,Q,AI,R,AJ,AK,AL,AM,H,S,O,AN,AO,A5,W,AP,A6,G,AQ,AR,X,AS,AT,AU,L,AV,Y,A7,AW,AX,C={
TV(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
aYy(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return B.bk
w=J.fl(v,x.f)
w=A.eU(w,new C.dAK(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))
return w},
dV0(d){var w
if(!x.j.b(d))return B.t
w=J.bB(d,C.eP0(),x.N).bE(0,new C.dCx())
w=A.G(w,w.$ti.i("J.E"))
return w},
eaF(d){var w,v,u,t,s=A.au(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.I)(d),++v){u=B.b.q(d[v])
if(u.length===0)continue
t=A.R("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.q(A.a6(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
aq8(d,e,f){var w=x.N,v=x.z
return A.a5(["titulo",d,"palavra_chave",C.Uc(A.a5(["titulo",d],w,v)),"resumo",f,"itens",C.eaF(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dU6(d){var w=C.TV(J.w(d,"titulo")),v=A.R("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.q(A.a6(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
ebg(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aYy(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aO(c8,new C.dDZ()))return c9
w=A.a3(c8)
v=new A.aa(c8,new C.dE_(),w.i("aa<1,c>")).bE(0,new C.dE0())
u=A.G(v,v.$ti.i("J.E"))
v=w.i("eL<1,c>")
t=v.i("S<J.E>")
s=A.G(new A.S(new A.eL(new A.S(c8,new C.dE1(),w.i("S<1>")),new C.dE2(),v),new C.dE3(),t),t.i("J.E"))
r=B.b.q(B.c.gN(C.TV(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.TV(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.P(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aYy(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.I)(m),++k){j=m[k]
i=J.P(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.q(J.a2(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.q(J.a2(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.q(J.a2(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.R("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a3(h," \u2014 "))}if(n.length!==0)p.push(C.aq8("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.P(d)
a1=C.TV(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aYy(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.I)(l),++k){a2=l[k]
h=J.P(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.q(J.a2(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.q(J.a2(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.q(J.a2(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.q(J.a2(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a3(h," "))}a8=C.TV(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.aq8("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aYy(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.I)(t),++k){b1=t[k]
l=J.P(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.q(J.a2(i))
if(f==null)f=""
b2=C.dV0(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.q(J.a2(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a3(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a3(i," "))}if(b0.length!==0)p.push(C.aq8(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a3(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.aq8(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.I)(c8),++k){b7=c8[k]
m=J.P(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.q(J.a2(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.q(J.a2(l))
if(l==null)l=""
i=A.R("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.q(A.a6(l.toLowerCase(),i," "))
if(!A.dp(b8,"nao confunda",0))l=A.dp(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.dV0(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.I)(m),++b9){c0=m[b9]
c1=B.b.cb(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.q(B.b.Z(c0,0,c1)))}}t=C.eaF(b6)
c2=A.c3(t,0,A.cx(8,"count",x.S),A.a3(t).c).bo(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.I)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.aq8("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a3(s," \u2192 ")+".")
for(t=B.c.gS(c8),m=new A.j8(t,new C.dE4());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.q(J.a2(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aO(u,new C.dE5()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aO(u,new C.dE6()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kJ(c8,C.eP_())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.aq8("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c9(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
eTQ(d){var w,v,u,t,s,r
for(w=C.aYy(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=J.P(s)
u+=1+C.dV0(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.q(J.a2(r))
if((r==null?"":r).length!==0)++u}return u},
dAK:function dAK(){},
dCx:function dCx(){},
dDZ:function dDZ(){},
dE_:function dE_(){},
dE0:function dE0(){},
dE1:function dE1(){},
dE2:function dE2(){},
dE3:function dE3(){},
dE4:function dE4(){},
dE5:function dE5(){},
dE6:function dE6(){},
dVg(d,e){var w,v=B.b.cb(d,"#tema-")
if(v<0)return null
w=B.b.q(B.b.az(d,v+6))
if(w.length===0)return null
return A.nx("mapas/narracao/"+w+"-b"+B.b.aN(B.m.n(e+1),2,"0")+".mp3")},
eID(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
e9l(d){var w=A.R("\\s+",!0,!1,!1,!1),v=B.b.q(A.a6(d,w," "))
if(v.length===0)return""
v=A.a6(v,"\xa7","par\xe1grafo ")
v=A.a6(v,"\u203a",", ")
w=A.R("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eI2(d){var w=new A.jI(d)
return w.cg(w,0,new C.dC7())},
eDa(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a4(Math.abs(f),8)]},
eIB(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a4(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a4(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a4(Math.abs(f+e*3),8)]},
eGs(d,e,f){var w,v,u=C.e9l(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a4(Math.abs(f+e*5),8)]
v=B.b.cK(w,":")?u:u[0].toLowerCase()+B.b.az(u,1)
return w+" "+v},
eHq(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a4(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a4(Math.abs(f+e*13),5)]},
eF2(d,e,f){var w=new A.S(e,new C.dz9(),A.a3(e).i("S<1>")).a3(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a4(Math.abs(f),4)]},
ePk(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.q(B.b.cI(a9,A.R("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.aa(A.a(a6.split("\n"),a3),new C.dKs(),x.e).bE(0,new C.dKt()),a5=A.G(a4,a4.$ti.i("J.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.c3(a5,1,a0,A.a3(a5).c).a3(0,", "):B.c.gN(a5)
v=C.eI2(a2)
C.eDa(a2,w,v)
u=A.a([new C.Hp(-1,"Abertura",C.dVg(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.A(J.w(a8[t],"narrar"),!1)&&!J.A(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.P(o)
m=n.h(o,a1)
l=m==null?a0:B.b.q(J.a2(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bB(k,C.eP1(),q).bE(0,new C.dKu())
j=A.G(m,m.$ti.i("J.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.q(J.a2(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.q(J.a2(n))
g=n==null?"":n}else g=a0
f=A.a([C.eIB(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.eGs(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a4(Math.abs(v+p*7),6)]+" "+C.e9l(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a4(Math.abs(v+p*11),8)])
f.push(C.eHq(g,p,v))
new A.S(f,new C.dKv(),s).a3(0," ")
u.push(new C.Hp(t,l,C.dVg(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.I)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.q(J.a2(q))
a3.push(q==null?"":q)}C.eF2(a2,a3,v)
u.push(new C.Hp(s,"Fechamento",C.dVg(a7,a4.length)))
return u},
Hp:function Hp(d,e,f){this.a=d
this.b=e
this.d=f},
dC7:function dC7(){},
dz9:function dz9(){},
dKs:function dKs(){},
dKt:function dKt(){},
dKu:function dKu(){},
dKv:function dKv(){},
ayz:function ayz(d){this.a=d
this.b=0},
ast:function ast(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eaY(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
ebE(d){var w=new A.aa(A.a(d.toLowerCase().split(""),x.s),new C.dGo(),x.e).hO(0),v=A.R("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.q(A.a6(w,v," "))},
eH6(d,e){var w=new C.dBG(),v=x.s,u=new A.aa(A.a(e.split(" "),v),w,x.e).dd(0)
return B.c.cG(A.a(d.split(" "),v),new C.dBF(u,w))},
Uc(d){var w=J.P(d),v=C.eaY(w.h(d,"titulo")),u=A.R(", parte \\d+$",!0,!1,!1,!1),t=C.ebE(B.b.q(A.a6(v,u,""))),s=D.d_D.h(0,t),r=C.eaY(w.h(d,"palavra_chave")),q=C.ebE(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.eH6(q,t)
if(w)return r
if(s!=null)return s
return""},
dGo:function dGo(){},
dBG:function dBG(){},
dBF:function dBF(d,e){this.a=d
this.b=e},
eKo(d){var w,v,u,t=D.d_4.h(0,d)
if(t!=null)return t
w=A.R("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).br(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a6(v,"_","-")+".jpg"},
dNY(d){var w=C.eKo(d)
return w==null?null:A.nx(w)},
eSE(d,e){var w,v,u=B.b.q(e)
if(u.length!==0)return u
w=D.al8.h(0,d)
if(w!=null)return w
v=A.R("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).br(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a6(u,"_","-").toUpperCase()},
eM5(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aPZ(r,q)}if(u===218)return p
w+=2+s}return p},
dUx(d){var w,v=A.a6(d,"\u203a",">")
v=A.a6(v,"\xb7","-")
v=A.a6(v,"\u2014","-")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u2192","->")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.R("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
a35(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dUx(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=B.b.dt(B.b.q(w[u]),A.R("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eET(d){var w=C.dUx(d)
w=A.a6(w,"\\","\\\\")
w=A.a6(w,"(","\\(")
return A.a6(w,")","\\)")},
eOK(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dJL(e),a0=new C.dJS(),a1=new C.dJN(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.aq(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a6(v,"\n"," - "),14,!0,14,64)
u=new C.dJP(a0,d,new C.dJQ(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a3(t).i("S<1>")
q=A.G(new A.S(t,new C.dJM(a0),s),s.i("J.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.w(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.n(a0.$1(J.w(q[p],"titulo"))):t+". "+o+" - "+A.n(a0.$1(J.w(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.w(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.P(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.P(k)
d.$5("Decisao "+p+": "+A.n(a0.$1(s.h(k,"pergunta"))),13,!0,14,70)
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
eNl(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dKG.k(0,a7))return C.eFk(a5,a6,a7,a8,a9,b0)
w=C.eOK(a5,a6,a7,a9,b0)
v=A.a([],x.ef)
u=x.cA
t=A.a([],u)
for(s=w.length,r=744,q=0;q<w.length;w.length===s||(0,A.I)(w),++q){p=w[q].a
o=p[0]
n=p[1]
m=p[2]
l=p[3]
if(r-(n*1.45+l)<52&&t.length!==0){v.push(t)
t=A.a([],u)
r=744}r-=l+n
t.push(new A.d0([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.aa(s,new C.dIo(),x.cM).a3(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.es("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.I)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.l.aS(f,1)
d=C.dUx(o)
d=A.a6(d,"\\","\\\\")
d=A.a6(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a6(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fv.bF(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.Cc($.x8())
a1=new C.dIp(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.I)(a2),++q)a1.$1(B.b.aN(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.pS()},
eFk(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dzP(),g2=new C.dzF(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.aj(g2.$1("cards")),u=new A.j8(v,new C.dzz(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.P(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.aq(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.n(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.a5(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.a5(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.aq(g2.$1(f2));m=l){l=m+1
t.push(A.a5(["titulo","Decisao "+l+": "+A.n(g1.$1(J.w(J.w(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.n(g1.$1(J.w(J.w(g2.$1(f2),m),"seSim"))),"Se nao: "+A.n(g1.$1(J.w(J.w(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.w(J.w(g2.$1(f2),m),"base"))],v,u))}t.push(A.a5(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.aq(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.aq(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.eM5(g6)
g=!v&&h!=null&&C.dNY(j)!=null
f=new C.dzH()
e=new C.dzN(f)
d=new C.dzK(f)
a0=new C.dzy(f)
a1=new A.es("")
v="1 1 1 rg 0 0 "+A.n(f.$1(842))+" "+A.n(f.$1(595))+" re f\n"
a1.a=v
v+=A.n(d.$5(44,543,118,20,f3))+"\n"
a1.a=v
a1.a=v+(A.n(e.$6(g5.toUpperCase(),56,550,10,!0,f4))+"\n")
g0.a=a1
v=x.s
a2=A.a(k.split("\n"),v)
u=g0.a
t=A.n(d.$5(44,473,330,46,f5))+"\n"
u.a+=t
t=g0.a
u=A.n(e.$6(B.c.gN(a2),64,487,24,!0,f4))+"\n"
t.a+=u
if(a2.length>1){u=g0.a
t=A.n(e.$6(A.c3(a2,1,null,x.N).a3(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.n(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dzw(g0,a0,f)
a4=new C.dzL(g0,d,e)
a5=new C.dzM(g0,f,a4)
a6=new C.dzE(g0,f)
a7=new C.dzx(a6,648,445)
a8=new C.dzJ(g0,a0,f,a6)
a9=new C.dzI(g0,a0,a6)
b0=new C.dzu(g0,f,a0)
b1=new C.dzA(g0,f,a6)
b2=new C.dzs(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.eSE(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
a5.$5$rotulo(720,497,780,523,"1")
a5.$5$rotulo(720,475,780,453,"2")
break
case"uma_conduta":a3.$3(682,485,1)
a5.$4(714,487,744,487)
u=g0.a
t=A.n(a0.$4(744,487,4,f3))+"\n"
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
t="0.89 0.94 1.00 rg 0.00 0.36 1.00 RG 3 w "+A.n(f.$1(702))+" "+A.n(f.$1(541))+" m "+A.n(f.$1(744))+" "+A.n(f.$1(529))+" l "+A.n(f.$1(744))+" "+A.n(f.$1(493))+" l "+A.n(f.$1(744))+" "+A.n(f.$1(467))+" "+A.n(f.$1(702))+" "+A.n(f.$1(451))+" "+A.n(f.$1(702))+" "+A.n(f.$1(451))+" c "+A.n(f.$1(660))+" "+A.n(f.$1(467))+" "+A.n(f.$1(660))+" "+A.n(f.$1(493))+" "+A.n(f.$1(660))+" "+A.n(f.$1(493))+" c "+A.n(f.$1(660))+" "+A.n(f.$1(529))+" l h B\n"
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
t=A.n(d.$5(652,469,78,22,f5))+"\n"
u.a+=t
t=g0.a
u="0.75 0.84 1.00 rg 0.02 0.16 0.37 RG 2 w "+A.n(f.$1(668))+" "+A.n(f.$1(491))+" m "+A.n(f.$1(682))+" "+A.n(f.$1(509))+" l "+A.n(f.$1(710))+" "+A.n(f.$1(509))+" l "+A.n(f.$1(724))+" "+A.n(f.$1(491))+" l h B\n"
t.a+=u
u=g0.a
t=A.n(a0.$4(696,499,7,f6))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$5$borda(696,499,7,f3,!0))+"\n"
t.a+=u
for(u=[670,714],t=u.length,b7=0;b7<t;++b7){b8=u[b7]
s=g0.a
r=A.n(a0.$4(b8,463,9,f3))+"\n"
s.a+=r
r=g0.a
s=A.n(a0.$4(b8,463,3.5,f4))+"\n"
r.a+=s}b2.$3(690,529,0.72)
a9.$3(742,467,0.78)
a4.$3(784,531,"3o")
break
case"inducao":a7.$0()
a8.$5$maoDireitaX$maoDireitaY(680,455,0.94,710,503)
u=g0.a
t=A.n(d.$5(700,521,52,24,f4))+"\n"
u.a+=t
for(m=0;m<3;++m){u=g0.a
t=A.n(a0.$4(714+m*12,533,2.6,f3))+"\n"
u.a+=t}a5.$4(746,517,762,501)
a8.$6$cor$sentada$triste(774,455,0.88,f3,!0,!0)
a4.$3(786,535,"122")
break
case"infanticidio":a7.$0()
a8.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(700,455,0.96,746,487,718,487,!0,!0)
u=g0.a
t=A.n(a0.$4(734,487,17,"1.00 0.89 0.93"))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$5$borda(734,487,17,f5,!0))+"\n"
t.a+=u
u=g0.a
t=A.n(a0.$4(726,493,8,f6))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$5$borda(726,493,8,f3,!0))+"\n"
t.a+=u
u=g0.a
t=A.n(a0.$4(752,527,18,f7))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$4(770,527,15,f7))+"\n"
t.a+=u
a4.$3(670,531,"123")
break
case"aborto":a7.$0()
a8.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(692,455,0.96,!0,710,483,668,485)
u=g0.a
t="1 1 1 rg 0.02 0.16 0.37 RG 2 w "+A.n(f.$1(740))+" "+A.n(f.$1(479))+" 46 48 re B\n"
u.a+=t
t=g0.a
u="0.84 0.10 0.25 rg "+A.n(f.$1(740))+" "+A.n(f.$1(515))+" 46 12 re f\n"
t.a+=u
b1.$3(763,497,0.62)
a4.$3(784,535,"124")
break
default:a3.$3(682,479,0.88)
a3.$3(754,479,0.88)
u=g0.a
t="0.02 0.16 0.37 RG 2 w "+A.n(f.$1(718))+" "+A.n(f.$1(537))+" m "+A.n(f.$1(718))+" "+A.n(f.$1(521))+" l "+A.n(f.$1(682))+" "+A.n(f.$1(531))+" m "+A.n(f.$1(754))+" "+A.n(f.$1(531))+" l S\n"
u.a+=t
a4.$3(718,443,"2+")}b9=g0.a
c0=A.a([b9],x.fA)
c1=new C.dzv(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dzO()
c3=new C.dzC(g1)
c4=new C.dzt(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.I)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aQR([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.P(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(f.$1(s))+" "+A.n(f.$1(d1-6))+" m "+A.n(f.$1(s))+" "+A.n(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.n(m))
s=J.P(d0)
d2=g1.$1(s.h(d0,"titulo"))
t=d2.length
if(t>34)d3=10
else d3=t>26?11:12
d4=B.l.U(t*d3*0.62+28,90,319)
t=g0.a
r=A.n(d.$5(b8+30,d1-30,d4,26,f3))+"\n"
t.a+=r
r=g0.a
t=A.n(e.$6(d2,b8+44,d1-21,d3,!0,f4))+"\n"
r.a+=t
d5=d1-48
d6=C.Uc(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a35(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7)for(p=C.a35("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.I)(p),++d9){e0=p[d9]
n=g0.a
e1=A.n(e.$6(e0,q,d5,10,!1,f8))+"\n"
n.a+=e1
d5-=11.5}e2=g1.$1(s.h(d0,"nota"))
if(e2.length!==0){d5-=4
t=g0.a
s=A.n(d.$5(q,d5-4,64,15,"1.00 0.83 0.00"))+"\n"
t.a+=s
s=g0.a
t=A.n(e.$6("Atencao!",b8+42,d5,9,!0,f3))+"\n"
s.a+=t
d5-=16
for(t=C.a35(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.I)(t),++b7){e0=t[b7]
r=g0.a
p=A.n(e.$6(e0,q,d5,10,!1,f3))+"\n"
r.a+=p
d5-=11}}}e3=g4.length!==0?g4:g1.$1(g3.h(0,"fonte"))
e4=c0.length
for(w=""+e4,u=e3.length!==0,t="Fonte: "+e3,e5=0;e5<e4;){a1=c0[e5]
g0.a=a1
if(u){s=A.n(e.$6(t,44,38,8,!1,f9))+"\n"
a1.a+=s}s=g0.a;++e5
r=A.n(e.$6("Estudos Juridicos - Mapas Mentais - pagina "+e5+" de "+w,44,26,8,!1,f9))+"\n"
s.a+=r}g0.a=b9
e6=g?"/XObject << /Im1 "+(5+e4*2)+" 0 R >> ":""
u=A.a([],v)
for(m=0;m<e4;++m)u.push(""+(5+m*2)+" 0 R")
w=A.a(["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+B.c.a3(u," ")+"] /Count "+w+" >>",y.e,y.j],v)
for(u="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> "+e6+">> /Contents ",e5=0;e5<e4;++e5){t=c0[e5].a
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fv.bF(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.k6.ct(0,g6)+"\nendstream")
e7=new A.Cc($.x8())
e8=new C.dzB(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.I)(e9),++b7)e8.$1(B.b.aN(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.pS()},
dJL:function dJL(d){this.a=d},
dJS:function dJS(){},
dJN:function dJN(d){this.a=d},
dJO:function dJO(){},
dJQ:function dJQ(d){this.a=d},
dJR:function dJR(){},
dJP:function dJP(d,e,f){this.a=d
this.b=e
this.c=f},
dJM:function dJM(d){this.a=d},
dIo:function dIo(){},
dIp:function dIp(d){this.a=d},
dzP:function dzP(){},
dzF:function dzF(d){this.a=d},
dzG:function dzG(){},
dzz:function dzz(d){this.a=d},
dzH:function dzH(){},
dzN:function dzN(d){this.a=d},
dzK:function dzK(d){this.a=d},
dzy:function dzy(d){this.a=d},
dzw:function dzw(d,e,f){this.a=d
this.b=e
this.c=f},
dzL:function dzL(d,e,f){this.a=d
this.b=e
this.c=f},
dzM:function dzM(d,e,f){this.a=d
this.b=e
this.c=f},
dzE:function dzE(d,e){this.a=d
this.b=e},
dzx:function dzx(d,e,f){this.a=d
this.b=e
this.c=f},
dzJ:function dzJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dzI:function dzI(d,e,f){this.a=d
this.b=e
this.c=f},
dzu:function dzu(d,e,f){this.a=d
this.b=e
this.c=f},
dzA:function dzA(d,e,f){this.a=d
this.b=e
this.c=f},
dzs:function dzs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dzv:function dzv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dzO:function dzO(){},
dzC:function dzC(d){this.a=d},
dzD:function dzD(){},
dzt:function dzt(d,e){this.a=d
this.b=e},
dzB:function dzB(d){this.a=d},
dN(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
dMt(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.P(d),l=C.dN(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dN(m.h(d,"titulo"))
v=A.R(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.q(A.a6(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.bB(u,C.dWg(),x.N).bE(0,new C.dMu())
t=A.G(m,m.$ti.i("J.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gN(t)
w=A.R("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a6(m,w,"")
w=A.R("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.q(A.a6(m,w,""))
for(r=0;r<3;++r){q=B.b.cb(s,D.cn_[r])
if(q>=35&&q<=118){p=B.b.q(B.b.Z(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dt(s,A.R("\\s+",!0,!1,!1,!1))
s=A.c3(m,0,A.cx(16,"count",x.S),A.a3(m).c).a3(0," ")
m=A.R("[,;:]+$",!0,!1,!1,!1)
s=A.a6(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.az(s,1)
return B.b.cK(o,".")?o:o+"."},
eyK(d){return C.dSv(d)},
dSv(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.H(l,k),i=J.P(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cY(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.R.bu(0,h,null)
if(g.b(w))j=J.cY(w,l,k)}catch(t){v=A.a0(t)
u=A.ak(t)}l=C.dN(i.h(d,"id"))
k=C.dN(i.h(d,"tipo")).length===0?"mapa_mental":C.dN(i.h(d,"tipo"))
g=C.dN(i.h(d,"categoria"))
s=C.dN(i.h(d,"item_key"))
r=C.dN(i.h(d,"item_label"))
q=C.dN(i.h(d,n)).length===0?C.dN(J.w(j,n)):C.dN(i.h(d,n))
p=j
o=C.dN(i.h(d,m)).length===0?C.dN(J.w(j,m)):C.dN(i.h(d,m))
return new C.iS(l,k,g,s,r,q,p,o,K.a3r(i.h(d,"views")))},
aZ6(d){var w,v,u,t,s,r=A.H(x.N,x.b)
for(w=J.cU(d),v=w.gS(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bo(r.bm(0,u.d,new C.dE8()),t,u.r)}v=A.a([],x.B)
for(w=w.gS(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aPj(C.ebg(t,s==null?T.vE:s)))}else v.push(u)}return v},
aZ7(d){var w=0,v=A.l(x.v),u,t,s,r,q,p,o,n,m
var $async$aZ7=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=A.H(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bo(m.bm(0,r.d,new C.dE7()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=T.vE
n=r.aPj(C.ebg(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fK(B.Z,null,q),$async$aZ7)
case 8:o=0
case 7:case 4:d.length===t||(0,A.I)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aZ7,v)},
dWc(d){var w=B.b.cI(B.b.q(d),A.R("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.q(B.b.cI(B.b.cI(B.b.cI(w,A.R("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.R("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.R("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
U3(d,e,f){var w,v,u=B.b.cI(B.b.q(e),A.R("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.ds(u)
return d.a+"#"+w+"-"+A.a6(v," ","-")},
aZu(d){var w,v=B.b.dt(d.e,A.R("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.aa(v,new C.dFx(),A.a3(v).i("aa<1,c>")).bE(0,new C.dFy())
w=A.G(v,v.$ti.i("J.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a3(w," \u203a ")},
ePv(d,e){var w,v,u,t,s=new C.dKZ(),r=D.pp.h(0,B.b.q(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aZu(d)
v=s.$1(A.a6(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cK(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.Fj(B.b.Z(v,0,180-t.length))+t}return v+".pdf"},
ebk(d){var w,v=B.b.q(d.b)
if(v.length!==0){w=A.R("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.R("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
edj(d){var w=E.ds(B.b.q(d))
if(B.b.O(w,"parte"))return 0
if(B.b.O(w,"livro"))return 1
if(B.b.O(w,"titulo"))return 2
if(B.b.O(w,"capitulo"))return 3
if(B.b.O(w,"subsecao"))return 5
if(B.b.O(w,"secao"))return 4
if(B.b.O(w,"anexo"))return 0
return null},
eH5(d,e){var w,v,u=d.toUpperCase()
if(D.dLg.k(0,u))return u
w=A.R("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dLM.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.az(v,1)},
eaZ(d){var w,v=B.b.dt(B.b.q(d),A.R("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eH5(v[w],w===0))
return B.c.a3(u," ")},
eSx(d){var w,v,u,t=d.b,s=C.eaZ(B.b.q(t)),r=B.b.q(d.d)
if(r.length===0){w=new A.aa(A.a(d.c.split("\n"),x.s),new C.dMA(),x.e).bE(0,new C.dMB())
v=A.G(w,w.$ti.i("J.E"))
if(v.length>1)r=B.c.a3(B.c.ff(v,1)," ")}w=A.R("\\s+",!0,!1,!1,!1)
r=B.b.q(A.a6(r,w," "))
if(r.length===0||E.ds(r)===E.ds(t))return s
u=r===r.toUpperCase()?C.eaZ(r):r
return s+" \xb7 "+u},
eJE(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=s.b
q=C.edj(r)
if(q!=null&&!C.ebk(s)){u&1&&A.bM(p,16)
B.c.aiT(p,new C.dEn(q),!0)
p.push(new A.Y(q,C.eSx(s)))
continue}if(!C.ebk(s))continue
o.push(s.f.length!==0?s:new C.rr(s.a,r,s.c,s.d,s.e,new A.aa(p,new C.dEo(),v).a3(0," \u203a "),s.r))}return o},
ecn(d,e){var w,v=E.ds(e)
if(v.length===0)return d
w=A.a3(d).i("S<1>")
w=A.G(new A.S(d,new C.dHB(v),w),w.i("J.E"))
return w},
eTl(d,e){var w=A.G(d,x.L)
B.c.b9(w,new C.dNB(new C.dNC(A.d9(e))))
return A.c3(w,0,A.cx(15,"count",x.S),A.a3(w).c).bo(0)},
dVc(d){var w,v=E.ds(d)
A:{if("teoria geral do direito"===v||"teoria e filosofia do direito"===v||"filosofia do direito"===v){w="Teoria E Filosofia Do Direito"
break A}if("direito internacional"===v){w="Direito Internacional Privado"
break A}w=d
break A}return w},
Mi(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
ebD(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.O(f,"Estatuto"))return"estatutos"
if(B.Sq.k(0,e))return"leis_penais"
w=A.R("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.O(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.O(d,"Decreto"))return"decretos"
if(B.Sr.k(0,e))return"leis_especiais"
return"ordinarias"},
aZC(){var w=0,v=A.l(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aZC=A.h(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.V7("mapas/leis_catalogo_reserva.json"),$async$aZC)
case 3:b2=b7
b3=b2==null||b2.length===0?B.bk:J.dx(x.j.a(B.R.bu(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.aj(b3);f.t();){e=f.gC(f)
d=J.P(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a2(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a2(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.q(J.a2(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.q(J.a2(a3))
a4=C.ebD(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a2(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a2(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.q(J.a2(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.q(J.a2(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.q(J.a2(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.q(J.a2(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.q(J.a2(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.q(J.a2(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.q(J.a2(e))
if(e==null)e=""
J.be(b4,new C.ij("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Mi()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a0("vade_mecum_leis").aD(0,"id, nome, slug").cc(0,"nome",!0).bB(500).aF(0,B.bf),$async$aZC)
case 10:q=b7
f=x.N
e=x.P
p=A.H(f,e)
o=A.H(f,e)
for(f=J.dx(q,e),d=A.N(f),f=new A.bi(f,f.gD(f),d.i("bi<b0.E>")),d=d.i("b0.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.q(J.a2(a0))
J.bo(p,E.ds(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.q(J.a2(a0))
J.bo(o,E.ds(a0==null?"":a0),n)}for(m=0;m<J.aq(b4);++m){n=J.w(p,E.ds(J.w(b4,m).r))
l=n==null?J.w(o,E.ds(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.q(J.a2(a0))
if(a0==null)a0=""
J.bo(b4,f,new C.ij(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.aa(f,new C.dFU(),A.a3(f).i("aa<1,c>")).dd(0)
f=b4
j=new A.aa(f,new C.dFV(),A.a3(f).i("aa<1,c>")).dd(0)
for(f=J.dx(q,e),e=A.N(f),f=new A.bi(f,f.gD(f),e.i("bi<b0.E>")),e=e.i("b0.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.q(J.a2(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a2(d))
if((d==null?"":d).length===0){d=E.ds(h)
b0=A.a6(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a2(d))
b0=d==null?"":d}g=b0
if(J.aq(h)===0||J.mj(k,E.ds(h))||J.mj(j,E.ds(g)))continue
J.be(k,E.ds(h))
J.be(j,E.ds(g))
d=A.n(g)
a0=A.n(h)
a1=C.ebD("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.q(J.a2(a2))
if(a2==null)a2=""
J.be(b4,new C.ij("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZC,v)},
eTU(d){var w,v=A.R("\\s+",!0,!1,!1,!1),u=B.b.cI(B.b.q(A.a6(d,v," ")),A.R("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.R("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.q(B.b.cI(A.a6(u,v,""),A.R("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.R("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).br(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aZz(d){return C.eKx(d)},
eKx(d){var w=0,v=A.l(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aZz=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dTJ.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dTR.bm(0,m,new C.dFH(d))
t=3
w=6
return A.b(q,$async$aZz)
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
p=$.dTR.h(0,m)
o=q
if(p==null?o==null:p===o)$.dTR.H(0,m)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZz,v)},
dy6(d){var w=0,v=A.l(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dy6=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.q(g)
e=A.R("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.vq
w=1
break}w=3
return A.b(A.Mn(d.b,f,d.w),$async$dy6)
case 3:t=a1
s=A.a([],x.I)
for(e=J.P(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.P(p)
n=o.h(p,"texto")
m=n==null?null:B.b.q(J.a2(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.q(J.a2(n))
l=C.ePz(n==null?"":n,m)
n=C.edj(l)==null
k=A.R("^\\d",!0,!1,!1,!1)
if(!k.b.test(l)&&n||m.length===0)continue
n=o.h(p,"id")
n=n==null?null:B.b.q(J.a2(n))
if((n==null?"":n).length===0)n=r+l
else{n=o.h(p,"id")
n=n==null?null:B.b.q(J.a2(n))
if(n==null)n=""}k=o.h(p,"epigrafe")
k=k==null?null:B.b.q(J.a2(k))
if(k==null)k=""
j=K.a3r(o.h(p,"ordem"))===0?q:K.a3r(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.q(J.a2(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.q(J.a2(o))
if(o==null)o=""
s.push(new C.rr(n,l,m,k,j,i,E.ds("art "+l+" "+o+" "+m)))}h=C.eJE(s)
if(h.length!==0)$.dTJ.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dy6,v)},
ePz(d,e){var w=A.R("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).br(B.b.q(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.G(new A.e2(A.a([u,v?null:w.b[3]],x.d4),t),t.i("J.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.aa(s,new C.dLe(),A.a3(s).i("aa<1,c>")).a3(0,"-")
return B.b.q(d)},
dGg(d){return C.eKM(d)},
eKM(d){var w=0,v=A.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dGg=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Mi()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a0("vade_mecum_artigos").aD(0,"texto").a9("id",d).eE().aF(0,B.fa),$async$dGg)
case 7:r=f
o=r
o=C.dN(o==null?null:J.w(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.a0(l)
p=A.ak(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dGg,v)},
edn(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.P(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.R.bu(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bQ(e,v,u):A.H(v,u)
for(s=0;s<5;++s){r=D.cMj[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dN(f.h(d,h)).length!==0?C.dN(f.h(d,h)):C.dN(f.h(d,"chave"))
if(q.length===0){p=C.dN(f.h(d,"lei_slug"))
o=C.dN(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.ds(o)
q="lei:"+p+"#art-"+A.a6(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dN(f.h(d,"id"))
if(C.dN(f.h(d,"tipo")).length!==0)m=C.dN(f.h(d,"tipo"))
else m=C.dN(f.h(d,"formato")).length!==0?C.dN(f.h(d,"formato")):"mapa_mental"
l=C.dN(f.h(d,"categoria"))
k=C.dN(f.h(d,g)).length!==0?C.dN(f.h(d,g)):C.dN(f.h(d,"label"))
j=C.dN(f.h(d,"titulo"))
i=C.dN(f.h(d,"fonte"))
f=f.h(d,"views")
return A.a5(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dXf(d){var w,v,u=A.a([],x.B)
for(w=J.aj(d);w.t();){v=C.edn(w.gC(w))
if(v!=null)u.push(C.dSv(v))}w=x.cb
u=A.G(new A.S(u,new C.dO4(),w),w.i("J.E"))
return u},
aZI(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aZI=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.Mi()
if(k==null){u=D.FA
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.aq(r)<2e4)){w=8
break}w=9
return A.b(k.a0("visuais_juridicos").aD(0,y.o).cc(0,"created_at",!1).jw(J.aq(r),J.aq(r)+999).aF(0,B.eZ),$async$aZI)
case 9:q=e
p=J.dx(q,m)
if(J.aq(p)===0){w=8
break}J.ei(r,p)
if(J.aq(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.aa(m,C.ed7(),A.a3(m).i("aa<1,iS>")).bE(0,new C.dG9())
m=A.G(m,m.$ti.i("J.E"))
w=10
return A.b(C.aZ7(m),$async$aZI)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a0(j)
n=A.ak(j)
u=D.FA
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZI,v)},
ea0(d){var w=x.N,v=x.z
return x.f.b(d)?J.mk(d,new C.dBs(),w,v):A.H(w,v)},
dFO(){return C.eKA()},
eKA(){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dFO=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p={}
o=C.Mi()
if(o==null){u=D.blS
w=1
break}t=o.gaM().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.H(x.N,x.P)
t=new C.dFT(p,s,o,q)
w=3
return A.b(A.eA(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dFR(o,r,q).$0(),new C.dFS(p,o).$0()],x.fG),!1,x.H),$async$dFO)
case 3:u=new C.a7S(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFO,v)},
b_5(d,e,f){return C.eNK(d,e,f)},
eNK(d,e,f){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b_5=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Mi()
n=o
if(n==null)q=null
else{n=n.gaM().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a0("mapas_favoritos").hc(A.a5(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aK(Date.now(),0,!1).cS().c4()],x.N,x.K),"user_id,chave").aF(0,B.fa),$async$b_5)
case 10:w=8
break
case 9:w=11
return A.b(o.a0("mapas_favoritos").hj(0).a9("user_id",r.a).a9("chave",d).aF(0,B.fa),$async$b_5)
case 11:case 8:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$b_5,v)},
dMi(d,e){return C.eQW(d,e)},
eQW(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dMi=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Mi()
n=o
if(n==null)q=null
else{n=n.gaM().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a0("mapas_recentes").hc(A.a5(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aK(Date.now(),0,!1).cS().c4()],x.N,x.K),"user_id,chave").aF(0,B.fa),$async$dMi)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dMi,v)},
eKH(){var w=$.dBR
return w==null?$.dBR=new C.dGa().$0():w},
eLk(d){var w=A.a3(d),v=w.i("eL<1,c>")
return A.cl(new A.eL(new A.S(d,new C.dGJ(),w.i("S<1>")),new C.dGK(),v),v.i("J.E")).a},
a3_(d,e){var w=0,v=A.l(x.v),u,t,s,r,q,p
var $async$a3_=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A.D8(r),$async$a3_)
case 3:q=g
if(x.j.b(q)&&J.cf(q)){r=J.fl(q,x.f)
u=C.dXf(A.eU(r,new C.dBj(),r.$ti.i("J.E"),x.P))
w=1
break}w=4
return A.b(C.a3k(d,"",50),$async$a3_)
case 4:t=g
w=J.bE(t)&&B.b.q(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a3k("",B.b.q(e).toLowerCase(),5000),$async$a3_)
case 7:s=p.bG(g,new C.dBk(d))
t=A.G(s,s.$ti.i("J.E"))
case 6:w=J.cf(t)?8:9
break
case 8:w=10
return A.b(A.D7(r,t),$async$a3_)
case 10:case 9:u=C.dXf(t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a3_,v)},
aYf(d,e,f){return C.eDS(d,e,f)},
eDS(d,e,f){var w=0,v=A.l(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aYf=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a3_(d,e),$async$aYf)
case 3:h=a1
w=J.bE(h)?4:5
break
case 4:r=C.Mi()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a0("visuais_juridicos").aD(0,y.o).a9("item_key",d).cc(0,"created_at",!1).aF(0,B.fa),$async$aYf)
case 12:q=a1
n=J.dx(q,x.P)
n=new A.aa(n,C.ed7(),A.N(n).i("aa<b0.E,iS>")).bE(0,new C.dyb())
m=A.G(n,n.$ti.i("J.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.a0(g)
o=A.ak(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aZ6(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aYf,v)},
eKC(d,e){var w=C.U3(new C.ij("lei:"+B.b.q(d),"","","","","","","",""),e,"artigo")
return $.e8v.bm(0,w,new C.dFY(d,e,w))},
aZ4(d,e,f){var w=0,v=A.l(x.cJ),u,t,s
var $async$aZ4=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.eKC(e,f),$async$aZ4)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bl(new C.dDp(s),null,x.H)
w=4
return A.b(A.ad(d,!1).ai(t),$async$aZ4)
case 4:u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aZ4,v)},
e0Y(d){return new C.Ay(d)},
dIv(d,e,f,g,h){return C.eNo(d,e,f,g,h)},
eNo(d,e,a0,a1,a2){var w=0,v=A.l(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dIv=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Mi()
if(g==null)throw A.y(D.blT)
r=g.gaM().e.a
if(r==null)throw A.y(D.blW)
t=4
l=g.ax
l===$&&A.f()
k=x.N
j=A.a5(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kc("visual-juridico-gerar",A.a5(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aF(0,B.Mb),$async$dIv)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.R.bu(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.e0Y(C.dN(J.w(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.blU)
n=C.dSv(J.cY(o,k,x.z))
l=n.r
if(l.gad(l))throw A.y(D.blV)
l=B.c.gN(C.aZ6(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a0(f)
if(l instanceof C.Ay)throw f
else{m=l
l=C.e0Y("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dIv,v)},
ex7(){return new C.Kx(null)},
af0:function af0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGS:function aGS(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
bWh:function bWh(d,e){this.a=d
this.b=e},
an5:function an5(d){this.a=d},
aUQ:function aUQ(d,e){var _=this
_.d=$
_.e=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
dtd:function dtd(d){this.a=d},
dtc:function dtc(d){this.a=d},
dMu:function dMu(){},
a_v:function a_v(d,e,f){this.c=d
this.d=e
this.a=f},
aVp:function aVp(d,e){var _=this
_.d=$
_.e=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
duM:function duM(d,e){this.a=d
this.b=e},
aNZ:function aNZ(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
ij:function ij(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
rr:function rr(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
iS:function iS(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dE8:function dE8(){},
dE7:function dE7(){},
dFx:function dFx(){},
dFy:function dFy(){},
dKZ:function dKZ(){},
dMA:function dMA(){},
dMB:function dMB(){},
dEn:function dEn(d){this.a=d},
dEo:function dEo(){},
dHB:function dHB(d){this.a=d},
dNC:function dNC(d){this.a=d},
dNB:function dNB(d){this.a=d},
dFU:function dFU(){},
dFV:function dFV(){},
dFH:function dFH(d){this.a=d},
dLe:function dLe(){},
dO4:function dO4(){},
dG9:function dG9(){},
aK8:function aK8(d){this.a=d},
aSB:function aSB(d){this.a=d},
aJe:function aJe(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c23:function c23(d){this.a=d},
aVR:function aVR(d,e,f){this.b=d
this.c=e
this.a=f},
dv6:function dv6(d,e){this.a=d
this.b=e},
ah5:function ah5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ah6:function ah6(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
c8m:function c8m(d){this.a=d},
c8n:function c8n(d,e){this.a=d
this.b=e},
c8o:function c8o(d){this.a=d},
c8r:function c8r(){},
c8p:function c8p(d){this.a=d},
c8q:function c8q(d){this.a=d},
aio:function aio(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cj_:function cj_(){},
cj2:function cj2(){},
cj1:function cj1(d,e,f){this.a=d
this.b=e
this.c=f},
cj0:function cj0(d,e,f){this.a=d
this.b=e
this.c=f},
ciZ:function ciZ(){},
cj3:function cj3(d,e,f){this.a=d
this.b=e
this.c=f},
DK:function DK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a7S:function a7S(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dBs:function dBs(){},
dFT:function dFT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dFR:function dFR(d,e,f){this.a=d
this.b=e
this.c=f},
dFS:function dFS(d,e){this.a=d
this.b=e},
dFP:function dFP(){},
dFQ:function dFQ(){},
dGa:function dGa(){},
dGJ:function dGJ(){},
dGK:function dGK(){},
dBj:function dBj(){},
dBk:function dBk(d){this.a=d},
dyb:function dyb(){},
dFY:function dFY(d,e,f){this.a=d
this.b=e
this.c=f},
dDp:function dDp(d){this.a=d},
Ay:function Ay(d){this.a=d},
Kx:function Kx(d){this.a=d},
amw:function amw(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.cy=null
_.db=""
_.dx=76
_.fr=_.dy=null
_.fx=l
_.fy=m
_.go=n
_.id=!0
_.k1=!1
_.k2=0
_.k3=!1
_.ok=_.k4=null
_.p1=o
_.p2=p
_.c=_.a=null},
d9m:function d9m(d){this.a=d},
d8Z:function d8Z(){},
d9_:function d9_(){},
d90:function d90(){},
d91:function d91(){},
d92:function d92(){},
d93:function d93(d,e,f){this.a=d
this.b=e
this.c=f},
d94:function d94(d){this.a=d},
d95:function d95(){},
d96:function d96(){},
d8V:function d8V(d,e){this.a=d
this.b=e},
d8W:function d8W(d){this.a=d},
d9n:function d9n(){},
d8X:function d8X(){},
d8Y:function d8Y(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d8K:function d8K(d,e,f){this.a=d
this.b=e
this.c=f},
d8I:function d8I(d){this.a=d},
d8J:function d8J(d){this.a=d},
d9D:function d9D(d,e){this.a=d
this.b=e},
d9C:function d9C(d){this.a=d},
d8t:function d8t(d,e,f){this.a=d
this.b=e
this.c=f},
d8u:function d8u(d,e){this.a=d
this.b=e},
d8v:function d8v(d,e){this.a=d
this.b=e},
d8w:function d8w(d){this.a=d},
d8x:function d8x(){},
d8y:function d8y(d,e){this.a=d
this.b=e},
d8z:function d8z(d){this.a=d},
d8A:function d8A(d,e){this.a=d
this.b=e},
d8B:function d8B(d,e){this.a=d
this.b=e},
d8C:function d8C(d){this.a=d},
da9:function da9(d){this.a=d},
daa:function daa(d){this.a=d},
dab:function dab(d){this.a=d},
d9X:function d9X(d){this.a=d},
d9Y:function d9Y(d,e,f){this.a=d
this.b=e
this.c=f},
d9Z:function d9Z(d){this.a=d},
d8D:function d8D(d){this.a=d},
d8E:function d8E(d,e){this.a=d
this.b=e},
d9b:function d9b(){},
d9c:function d9c(){},
d9d:function d9d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d9a:function d9a(d){this.a=d},
d8U:function d8U(d,e){this.a=d
this.b=e},
d9F:function d9F(){},
d9E:function d9E(d){this.a=d},
dac:function dac(d){this.a=d},
da_:function da_(){},
da0:function da0(d,e){this.a=d
this.b=e},
d9G:function d9G(d){this.a=d},
d9H:function d9H(d,e){this.a=d
this.b=e},
d9l:function d9l(){},
d8L:function d8L(d){this.a=d},
d8M:function d8M(d){this.a=d},
d8N:function d8N(d){this.a=d},
d8O:function d8O(d){this.a=d},
d8Q:function d8Q(d){this.a=d},
d8P:function d8P(d,e){this.a=d
this.b=e},
d8R:function d8R(d,e){this.a=d
this.b=e},
d9J:function d9J(){},
d9I:function d9I(d,e){this.a=d
this.b=e},
d8T:function d8T(d,e){this.a=d
this.b=e},
d8S:function d8S(d,e){this.a=d
this.b=e},
d9g:function d9g(d){this.a=d},
d9f:function d9f(d){this.a=d},
d9e:function d9e(d,e){this.a=d
this.b=e},
d8q:function d8q(d,e){this.a=d
this.b=e},
d8r:function d8r(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d8p:function d8p(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d8o:function d8o(d,e,f,g,h,i,j,k,l,m){var _=this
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
d8k:function d8k(d){this.a=d},
d8l:function d8l(d,e){this.a=d
this.b=e},
d8j:function d8j(d,e){this.a=d
this.b=e},
d8n:function d8n(){},
d8m:function d8m(d,e){this.a=d
this.b=e},
d9r:function d9r(d){this.a=d},
d9t:function d9t(d,e){this.a=d
this.b=e},
d9s:function d9s(d,e){this.a=d
this.b=e},
d9o:function d9o(d,e){this.a=d
this.b=e},
d9L:function d9L(d,e){this.a=d
this.b=e},
d9K:function d9K(d,e){this.a=d
this.b=e},
d9j:function d9j(d,e,f){this.a=d
this.b=e
this.c=f},
d9i:function d9i(d,e,f){this.a=d
this.b=e
this.c=f},
d9k:function d9k(d){this.a=d},
d9h:function d9h(d){this.a=d},
d99:function d99(d,e,f){this.a=d
this.b=e
this.c=f},
d98:function d98(d,e){this.a=d
this.b=e},
da4:function da4(d){this.a=d},
da5:function da5(d){this.a=d},
da6:function da6(d){this.a=d},
da7:function da7(d){this.a=d},
da8:function da8(d){this.a=d},
d8g:function d8g(d,e){this.a=d
this.b=e},
d8h:function d8h(d,e,f){this.a=d
this.b=e
this.c=f},
d8f:function d8f(d){this.a=d},
d8i:function d8i(d){this.a=d},
d9y:function d9y(d,e){this.a=d
this.b=e},
d97:function d97(d,e,f){this.a=d
this.b=e
this.c=f},
d8s:function d8s(d){this.a=d},
d9V:function d9V(){},
d9W:function d9W(){},
da3:function da3(d,e,f){this.a=d
this.b=e
this.c=f},
da2:function da2(d){this.a=d},
da1:function da1(d,e){this.a=d
this.b=e},
d9A:function d9A(){},
d9B:function d9B(d,e){this.a=d
this.b=e},
d9x:function d9x(d,e){this.a=d
this.b=e},
d9w:function d9w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d9z:function d9z(){},
d9u:function d9u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d9v:function d9v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d8F:function d8F(d){this.a=d},
d8H:function d8H(d,e){this.a=d
this.b=e},
d8G:function d8G(d,e){this.a=d
this.b=e},
d9N:function d9N(d){this.a=d},
d9O:function d9O(d,e){this.a=d
this.b=e},
d9P:function d9P(d,e){this.a=d
this.b=e},
d9Q:function d9Q(d,e){this.a=d
this.b=e},
d9R:function d9R(d,e){this.a=d
this.b=e},
d9S:function d9S(){},
d9T:function d9T(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
d9U:function d9U(d){this.a=d},
d9M:function d9M(d){this.a=d},
d9p:function d9p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d9q:function d9q(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a1i:function a1i(d,e){this.c=d
this.a=e},
Lk:function Lk(d,e){this.c=d
this.a=e},
anS:function anS(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dvU:function dvU(d,e){this.a=d
this.b=e},
dvS:function dvS(d,e){this.a=d
this.b=e},
dwc:function dwc(d){this.a=d},
dwg:function dwg(d){this.a=d},
dwh:function dwh(d,e){this.a=d
this.b=e},
dwi:function dwi(d){this.a=d},
dwj:function dwj(d){this.a=d},
dvT:function dvT(d){this.a=d},
dw5:function dw5(d,e){this.a=d
this.b=e},
dw7:function dw7(d){this.a=d},
dw6:function dw6(){},
dwf:function dwf(){},
dwe:function dwe(d){this.a=d},
dwb:function dwb(d){this.a=d},
dw8:function dw8(d){this.a=d},
dw9:function dw9(d){this.a=d},
dwa:function dwa(d){this.a=d},
dwk:function dwk(d,e){this.a=d
this.b=e},
dwl:function dwl(d){this.a=d},
dwm:function dwm(d,e,f){this.a=d
this.b=e
this.c=f},
dwn:function dwn(d){this.a=d},
dwo:function dwo(d,e){this.a=d
this.b=e},
dw4:function dw4(d,e,f){this.a=d
this.b=e
this.c=f},
dw_:function dw_(d,e){this.a=d
this.b=e},
dw0:function dw0(d){this.a=d},
dvX:function dvX(){},
dvY:function dvY(d,e,f){this.a=d
this.b=e
this.c=f},
dvW:function dvW(d,e,f){this.a=d
this.b=e
this.c=f},
dvZ:function dvZ(d,e,f){this.a=d
this.b=e
this.c=f},
dw3:function dw3(){},
dwd:function dwd(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dw2:function dw2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dw1:function dw1(d){this.a=d},
dvV:function dvV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aoc:function aoc(){},
apw:function apw(){},
apC:function apC(){},
aBo:function aBo(d,e,f,g){var _=this
_.dw$=d
_.aG$=e
_.dI$=f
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
aRm:function aRm(){},
ax9:function ax9(d,e,f){this.e=d
this.c=e
this.a=f},
ahQ:function ahQ(d,e,f,g,h){var _=this
_.X=d
_.aw=e
_.P$=f
_.dy=g
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=h
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
aDg:function aDg(d,e){this.c=d
this.a=e},
aSW:function aSW(d,e,f){var _=this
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
a3k(d,e,f){return C.eK9(d,e,f)},
eK9(a3,a4,a5){var w=0,v=A.l(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a3k=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A.dVu()
if(a0==null){u=B.bk
w=1
break}i=A.a([],x.J)
h=B.b.q(a3)
g=h.length!==0
if(g)i.push(new A.Y("item_key",h))
if(g)i.push(new A.Y("chave",h))
h=B.b.q(a4)
if(h.length!==0)i.push(new A.Y("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
case 9:if(!(J.aq(r)<a5)){w=10
break}w=11
return A.b(a0.a0("mapas_conteudo").iJ(0).jw(J.aq(r),J.aq(r)+999).aF(0,B.eZ),$async$a3k)
case 11:q=a7
p=J.dx(q,i)
if(J.aq(p)===0){w=10
break}J.ei(r,p)
if(J.aq(p)<1000){w=10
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
o=A.a0(a1)
n=A.ak(a1)
u=B.bk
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
return A.b(a0.a0("mapas_conteudo").iJ(0).a9(m,l).bB(a5).aF(0,B.bf),$async$a3k)
case 19:k=a7
j=J.dx(k,g)
if(!J.bE(j)){d=j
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
case 18:case 13:i.length===h||(0,A.I)(i),++e
w=12
break
case 14:u=B.bk
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3k,v)}},D,E,I,AY,Z,F,K,A8,T,M,AZ,A_,B_,A9,B0,B1,B2,B3,B4,B5,U,B6,Aa,B7,B8,Ab,B9,Ba,Ac,Bb,Bc,Bd,Ad,Be,Bf,Bg,Ae,Af,Bh,Bi,Ag,Bj,Bk,Bl,Bm,Bn,Ah,Ai,Bo,Bp,Bq,Aj,Br,Bs,Ak,Bt,Bu,Al,Bv,Bw,Bx
J=c[1]
A=c[0]
B=c[2]
Am=c[675]
An=c[676]
Ao=c[824]
N=c[810]
A0=c[687]
Ap=c[481]
Aq=c[290]
Ar=c[580]
As=c[289]
At=c[774]
Au=c[456]
Av=c[493]
Aw=c[595]
Ax=c[462]
A1=c[623]
Ay=c[443]
V=c[371]
Az=c[820]
AA=c[634]
AB=c[585]
A2=c[769]
P=c[414]
AC=c[364]
AD=c[349]
AE=c[703]
AF=c[818]
AG=c[334]
A3=c[335]
A4=c[415]
AH=c[488]
Q=c[738]
AI=c[825]
R=c[246]
AJ=c[322]
AK=c[463]
AL=c[799]
AM=c[754]
H=c[764]
S=c[487]
O=c[736]
AN=c[413]
AO=c[579]
A5=c[423]
W=c[279]
AP=c[597]
A6=c[759]
G=c[228]
AQ=c[393]
AR=c[718]
X=c[762]
AS=c[277]
AT=c[726]
AU=c[806]
L=c[431]
AV=c[633]
Y=c[283]
A7=c[800]
AW=c[524]
AX=c[805]
C=a.updateHolder(c[7],C)
D=c[795]
E=c[132]
I=c[807]
AY=c[797]
Z=c[678]
F=c[798]
K=c[150]
A8=c[803]
T=c[329]
M=c[180]
AZ=c[804]
A_=c[476]
B_=c[178]
A9=c[823]
B0=c[500]
B1=c[390]
B2=c[391]
B3=c[796]
B4=c[735]
B5=c[812]
U=c[809]
B6=c[254]
Aa=c[410]
B7=c[801]
B8=c[276]
Ab=c[257]
B9=c[802]
Ba=c[285]
Ac=c[692]
Bb=c[294]
Bc=c[822]
Bd=c[814]
Ad=c[496]
Be=c[534]
Bf=c[321]
Bg=c[816]
Ae=c[821]
Af=c[815]
Bh=c[499]
Bi=c[486]
Ag=c[683]
Bj=c[483]
Bk=c[813]
Bl=c[543]
Bm=c[237]
Bn=c[190]
Ah=c[231]
Ai=c[244]
Bo=c[214]
Bp=c[425]
Bq=c[811]
Aj=c[208]
Br=c[213]
Bs=c[223]
Ak=c[808]
Bt=c[817]
Bu=c[337]
Al=c[498]
Bv=c[447]
Bw=c[504]
Bx=c[819]
C.Hp.prototype={
gaq(){return this.b}}
C.ayz.prototype={
wb(d){return this.c0w(d)},
c0w(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wb=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aS("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.aX(0),$async$wb)
case 7:if(!J.A(q,r.b)){w=1
break}w=8
return A.b(A.asT(k),$async$wb)
case 8:p=f
if(!J.A(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b_5(p),$async$wb)
case 12:w=10
break
case 11:w=13
return A.b(m.MD(k),$async$wb)
case 13:A.a5r(k,!1)
case 10:w=14
return A.b(m.hp(1),$async$wb)
case 14:if(!J.A(q,r.b)){w=1
break}w=15
return A.b(m.e5(0),$async$wb)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a0(j)
n=A.ak(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$wb,v)},
hQ(){var w=0,v=A.l(x.H),u=this
var $async$hQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.aX(0),$async$hQ)
case 2:return A.j(null,v)}})
return A.k($async$hQ,v)},
lS(){var w=0,v=A.l(x.H),u=this
var $async$lS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lS)
case 2:return A.j(null,v)}})
return A.k($async$lS,v)}}
C.ast.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.p(999)
if(v){u=A.b5(B.f,D.K9,B.Cy,p,D.bxI,p,p,q.y,B.W,p,A.hM(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.kO,p),"Bloco anterior",B.dJ)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.hM(p,D.d2,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.kO,p)
u=A.de(B.w,A.M(A.a([u,A.b5(B.f,D.aHq,p,p,A.al(t?B1.Oy:B2.mj,p,p,p,p,22),p,D.ayE,q.x,B.W,p,r,s,B.dJ),A.b5(B.f,D.K9,B.Cy,p,D.bwu,p,p,q.z,B.W,p,A.hM(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.kO,p),"Pr\xf3ximo bloco",B.dJ),A.b5(B.f,D.K9,B.Cy,p,D.bu0,p,p,q.Q,B.W,p,A.hM(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.kO,p),"Parar narra\xe7\xe3o",B.dJ)],x.p),B.j,p,B.al,B.E,0,p,p),B.h,B.aN)}else{u=A.bP(D.d2,p,p,p,p,B.f,p,B3.pA,B.Ms,p,new A.bh(A.p(12),B.A),p,p,p)
u=A.de(B.w,R.d_(AY.a3H,D.ayE,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.bi,p,p,p),q.x,u),B.h,B.aN)}return A.aX(!1,B.G,!0,o,new A.ac(p,52,new A.aN(B.V,p,B.a_,B.v,A.a([A.cZ(0,A.aR(u,p,p,p),p,0,0,0),A.bd(0,A.fm(D.aT4,D.aGz,p,p,3,p,p,B.l.U(w,0,1),D.aB2),p,p,0,0,p,p)],x.p),p),p),B.h,B.Yr,0,D.fbU,p,p,p,p,B.S)}}
C.af0.prototype={
K(){return new C.aGS(null,null)}}
C.aGS.prototype={
a2(){var w,v,u=this,t=null
u.a7()
w=A.cu(t,D.b1B,t,1,t,u)
u.d!==$&&A.c_()
u.d=w
v=B.l.U(u.a.e*0.16,0,0.55)
w=A.dn(new A.fB(v,v+0.42,B.f9),w,t)
u.e!==$&&A.c_()
u.e=w},
b6(){var w,v,u=this
u.bL()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ab(w,B.aw,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,1)}else{v===$&&A.f()
v.ci(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b55()},
A(d){var w=this.a.c,v=this.e
v===$&&A.f()
return A.dm(v,new C.bWh(this,w),null,null)}}
C.an5.prototype={
K(){return new C.aUQ(null,null)}}
C.aUQ.prototype={
a2(){var w,v=this
v.a7()
w=A.cu(null,D.b1y,null,1,null,v)
v.d!==$&&A.c_()
v.d=w},
b6(){var w,v,u=this
u.bL()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ab(w,B.aw,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,0.35)}else{v===$&&A.f()
v.ho(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b6y()},
A(d){var w=null,v=this.d
v===$&&A.f()
return new A.e0(!0,new A.fp(!0,new A.dI(A.dm(v,new C.dtd(this),w,w),w),w),w)}}
C.a_v.prototype={
K(){return new C.aVp(null,null)}}
C.aVp.prototype={
a2(){var w,v=this
v.a7()
w=A.cu(null,D.b21,null,1,null,v)
v.d!==$&&A.c_()
v.d=w},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
if(A.ab(w,B.aw,x.w).w.ax){w=v.d
w===$&&A.f()
w.aX(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.f()
w.lg(0,0)},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b6J()},
A(d){var w=null,v=A.ab(d,B.aw,x.w).w,u=this.d
u===$&&A.f()
return new A.fp(!0,new A.dI(new A.ac(32,32,A.dm(u,new C.duM(this,v.ax),w,w),w),w),w)}}
C.aNZ.prototype={
aL(d,e){var w,v,u,t,s,r,q=this,p=new A.v(e.a/2,e.b/2)
if(q.e){$.aH()
w=A.b3()
w.r=q.d.j(0.32).gB(0)
w.b=B.b8
w.c=2
d.b0(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a4(v+D.crC[t],1)
$.aH()
r=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.b8
r.c=1.7
d.b0(p,5+10*s,r)}},
cJ(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.ij.prototype={}
C.rr.prototype={}
C.iS.prototype={
aPj(d){var w=this
return new C.iS(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)},
gaq(){return this.f}}
C.aK8.prototype={
aL(d,e){var w,v,u
$.aH()
w=A.b3()
w.r=D.de.gB(0)
w.c=2
w.d=B.bK
for(v=e.b,u=0;u<v;){d.bM(new A.v(1,u),new A.v(1,u+3),w)
u+=8}},
cJ(d){return!1}}
C.aSB.prototype={
aL(d,e){var w,v,u,t,s,r,q
$.aH()
w=A.b3()
w.r=D.de.gB(0)
w.c=2
w.d=B.bK
w.b=B.b8
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bM(new A.v(r,s),new A.v(r+3,s),w)
r+=7}q=new A.bV($.aH().r,B.an,null,null,A.a([],x.gr))
u=v-6
q.L(new A.cQ(u,1))
q.L(new A.bk(v,s))
q.L(new A.bk(u,t-1))
d.bv(q,w)},
cJ(d){return!1}}
C.aJe.prototype={
A(d){return A.dk(new C.c23(this))}}
C.aVR.prototype={
aL(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aH()
w=A.b3()
w.r=D.de.gB(0)
w.b=B.b8
w.c=2
w.d=B.bK
v=new C.dv6(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.v(t,0),new A.v(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.v(B.c.gN(p),r),new A.v(B.c.gam(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.I)(p),++o){n=p[o]
v.$2(new A.v(n,r),new A.v(n,s))
m=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
m.r=F.jF.gB(0)
d.b0(new A.v(n,q),6,m)
m=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
m.r=D.de.gB(0)
m.c=1.4
m.b=B.b8
d.b0(new A.v(n,q),6,m)}},
cJ(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.ah5.prototype={
K(){return new C.ah6(A.a([],x.f7),new A.c8(null,x.C))}}
C.ah6.prototype={
acH(){$.aJ.p1$.push(new C.c8m(this))},
aF5(d){this.l(new C.c8n(this,d))
this.acH()},
bT0(){this.l(new C.c8o(this))
this.acH()},
bIR(){this.l(B.c.gzj(this.d))
this.acH()},
ahP(d,e,f){var w=null,v=A.p(14),u=A.ah(D.d2,1.2)
return A.r(w,A.x(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.avV,w,w,w),B.e_,A.d(e,w,w,w,w,w,D.e_t,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.ahP("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.w(o.a.d[w],m)
t=t==null?n:B.b.q(J.a2(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.w(r.d[w],"seSim")
s=s==null?n:B.b.q(J.a2(s))
if(s==null)s=""}else{s=J.w(r.d[w],"seNao")
s=s==null?n:B.b.q(J.a2(s))
if(s==null)s=""}r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a2(r))
if((r==null?"":r).length===0)r=""
else{r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a2(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Rx,o.ahP("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ab(d,B.aw,x.w).w.ax?B.Z:B.h3
s=A.p(14)
r=A.ah(D.de,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.avV,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.Rx,new A.h5(new A.hn(A.r(n,A.x(A.a([q,B.X,A.fm(D.aRW,A.p(999),n,n,7,n,n,p,D.aB1),B.a6,A.d(C.dN(J.w(o.a.d[i],m)),n,n,n,n,n,D.dZw,n,n,n),B.K,A.M(A.a([A.Z(R.d_(AL.p5,n,D.egc,new C.c8p(o),A.bP(D.d2,n,n,n,n,n,n,D.SN,n,n,n,n,n,n)),1),B.U,A.Z(R.d_(B.hP,n,D.eo3,new C.c8q(o),A.bP(B.f,n,n,n,n,D.de,n,D.SN,n,n,n,D.aGZ,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.av,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.f,n,r,s,n,n,B.k),n,n,new A.z(i,x.ac),n,B.el,n,n,n),t,n,B.aC,B.aF,new C.c8r(),A.jD(),n),u)],h))}else B.c.v(l,A.a([D.Rx,new A.h5(o.ahP("Resultado",o.a.e,D.d2),u),B.K,A.fi(D.bvV,n,D.ejF,o.gbIQ(),A.hu(n,n,n,n,n,n,n,n,n,D.d2,n,n,B.jJ,n,n,D.aGX,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.a6,A.mF(D.bwh,n,D.eif,o.gbT_(),A.hF(n,n,n,n,n,n,n,n,n,n,n,D.d2,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.x(l,B.av,n,B.d,B.e,0,B.i)}}
C.aio.prototype={
a4g(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
bzf(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.t
w=J.bB(v,this.gbQU(),x.N).bE(0,new C.cj_())
w=A.G(w,w.$ti.i("J.E"))
return w},
bKA(d,e){var w=null,v=new C.cj2(),u=A.p(999),t=A.ah(D.d2.j(0.35),1)
return new A.bW(B.a8,w,w,A.de(B.a8,A.r(w,A.M(A.a([v.$2(B.ic,"Mapa"),B.U,v.$2(B.fP,""+d+" ramos"),B.U,v.$2(Ac.yu,""+e+" elementos")],x.p),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(D.aTX,w,t,u,w,w,B.k),w,w,D.f8m,w,A7.oQ,w,w,w),B.h,B.aN),w)},
bxA(d,e){var w,v=J.P(d)
if(!J.A(v.h(d,"aprofundamento"),!0))return F.abu[B.m.a4(e,6)]
w=this.a4g(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Ac.yu
if(B.b.k(w,"rota"))return Bb.ls
if(B.b.k(w,"palavras"))return B.a2P
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.ch
return B.fP},
bBg(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.P(j),h=l.a4g(i.h(j,"titulo")),g=C.Uc(j),f=C.dMt(j),e=l.bzf(j),d=l.a4g(i.h(j,"nota")),a0=J.A(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.p(12)
t=A.p(8)
t=A.r(k,A.d(h,k,k,k,k,k,AH.Iq,k,k,k),B.h,k,k,new A.u(D.de,k,k,t,k,k,B.k),k,k,k,k,AE.y4,k,k,k)
s=l.bxA(j,a2)
r=x.p
s=A.a([A.M(A.a([new A.bU(1,B.am,t,k),B.ad,new A.B(Bf.m7,A.al(s,a0?D.d2:D.de,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([L.fj,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ae(k,k,D.d2,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.q,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ah)
s.push(A.d(f,k,k,k,k,k,D.e1U,k,k,k))
s.push(B.X)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.I)(e),++q){p=e[q]
o=B.b.cb(p,":")
if(o>2&&o<=34){n=B.b.Z(p,0,o)
m=B.b.q(B.b.az(p,o+1))
n=A.a([new A.bm(n+": ",k,k,B.a3,k,k,k,k,k,k,D.e0L),new A.bm(m,k,k,B.a3,k,k,k,k,k,k,D.avo)],t)
n=A.eF(new A.bm(k,n,k,B.a3,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.avo,k,k,k)
i.push(new A.B(B7.Mm,new A.aU(B.F,B.d,B.e,B.n,k,B.i,k,0,A.a([D.der,B.O,new A.aO(1,B.P,n,k)],r),k),k))}if(d.length!==0){w=A.p(8)
t=A.ah(D.d2,1.2)
i.push(A.r(k,new A.aN(B.V,k,B.a_,B.h,A.a([A.d(d,k,k,k,k,k,D.e60,k,k,k),A.bd(k,A.r(k,D.dIt,B.h,k,k,new A.u(F.jF,k,k,A.p(4),k,k,B.k),k,k,k,k,Au.fd,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.u(B.f,k,t,w,k,k,B.k),k,k,k,Ab.jK,B9.Mw,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.M(A.a([new C.a_v(a2,D.d2,k),B.bB,A.Z(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.awP,k,k,k),1),D.a2Z],r),B.j,k,B.d,B.e,0,k,k))}return A.bA(k,!0,k,A.aX(!1,B.G,!0,k,A.aA(!1,u,!0,new A.b4(Ad.q3,new A.B(Be.kr,A.x(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.cj0(l,a1,j),k,k,k,k,k,k,k),B.h,B.J,0,k,k,k,k,k,B.S),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cj1(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a7,k)},
bnZ(d,e,f){if(A.ab(d,B.aw,x.w).w.ax)return f
return A.kE(new C.ciZ(),f,B.aC,A.cy(0,0,380+B.m.a4(e,6)*70,0,0),null,new A.aZ(0,1,x.Y),x.i)},
A(d){return A.dk(new C.cj3(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.DK.prototype={
gaq(){return this.a}}
C.a7S.prototype={}
C.Ay.prototype={
n(d){return this.a},
$ibv:1}
C.Kx.prototype={
K(){var w=$.aD()
return new C.amw(A8.Fx,D.abD,D.cZm,B.t,B.t,B.t,D.abE,T.vE,D.Fy,D.yV,D.vq,new A.ci(B.aS,w),new A.ci(B.aS,w))}}
C.amw.prototype={
ga1L(){var w=this.cy
return w==null?this.cy=AZ.QM:w},
a2(){var w=this
w.a7()
w.a.toString
w.k4=null
w.Ia()},
p(){var w=this.p1,v=$.aD()
w.a1$=v
w.Y$=0
w=this.p2
w.a1$=v
w.Y$=0
this.a5()},
gCn(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bE(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cgG[v]
t=u.a
s=E.ds(t)
w.push(new C.ij("materia:"+A.a6(s," ","-"),t,n,u.b,p+t+o,"","","",C.dVc(t)))}return w}w=A.a([],x.A)
for(t=J.aj(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.ds(r)
w.push(new C.ij("materia:"+A.a6(q," ","-"),r,n,E.vf(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaKQ(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cjH[w]
u=v.b
t=v.c
s.push(new C.ij("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a1l(d){var w
if(d==="materias")return this.gCn()
if(d==="sumulas")return this.gaKQ()
w=J.bG(this.e,new C.d9m(d))
w=A.G(w,w.$ti.i("J.E"))
return w},
gaLx(){var w=A.G(this.gCn(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaKQ())
return w},
Ia(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Ia=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.v2(),$async$Ia)
case 3:t=5
r.a.toString
o=K.dFJ().bV(new C.d8Z())
r.a.toString
n=C.aZC().bV(new C.d9_())
m=C.eKH().bV(new C.d90())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.eA(A.a([o,n,A.eA(A.a([m,C.aZI().bV(new C.d91())],x.cY),!1,l).b3(new C.d92(),k)],x.G),!1,k),$async$Ia)
case 8:q=e
if(r.c==null){w=1
break}p=C.aZ6(l.a(J.w(q,2)))
r.l(new C.d93(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.d94(r))
w=7
break
case 4:w=2
break
case 7:i=A.eQ(J.bG(r.e,new C.d95()))
if(i!=null)C.aZz(i).bV(new C.d96())
r.Of()
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ia,v)},
Of(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Of=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k4!=null){w=1
break}t=4
q=new Bn.JP()
w=7
return A.b(q.r5(),$async$Of)
case 7:p=e
w=8
return A.b(q.T3(p),$async$Of)
case 8:o=e
if(r.c!=null)r.l(new C.d8V(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.d8W(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Of,v)},
Qp(d){return this.bzV(d)},
bzV(d){var w=0,v=A.l(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Qp=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$Qp)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bB(x.j.a(B.R.bu(0,q,null)),C.dWg(),x.N).bE(0,new C.d9n())
p=A.G(p,p.$ti.i("J.E"))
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qp,v)},
v2(){return this.bhA()},
bhA(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$v2=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:i={}
w=3
return A.b(r.Qp("vj:favoritos"),$async$v2)
case 3:h=a2
w=4
return A.b(r.Qp("vj:recentes"),$async$v2)
case 4:g=a2
w=5
return A.b(Aj.GJ("mapas_mentais"),$async$v2)
case 5:f=a2
e=x.N
d=x.P
i.a=A.H(e,d)
t=7
w=10
return A.b(A.bj(),$async$v2)
case 10:q=a2
p=A.bg(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.R.bu(0,p,null)
if(x.f.b(o))i.a=J.mk(o,new C.d8X(),e,d)}t=2
w=9
break
case 7:t=6
a0=s.pop()
n=A.a0(a0)
m=A.ak(a0)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dFO(),$async$v2)
case 11:k=a2
w=12
return A.b(M.qZ("resumo_mapas"),$async$v2)
case 12:j=a2
if(r.c==null){w=1
break}r.l(new C.d8Y(i,r,j,k,f,h,g))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v2,v)},
yk(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yk=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$yk)
case 6:r=e
w=7
return A.b(r.aP("String","vj:favoritos",B.R.bh(s.w,null)),$async$yk)
case 7:o=s.x
w=8
return A.b(r.aP("String","vj:recentes",B.R.bh(A.c3(o,0,A.cx(60,"count",x.S),A.a3(o).c).bo(0),null)),$async$yk)
case 8:w=9
return A.b(r.aP("String","vj:metadados",B.R.bh(s.Q,null)),$async$yk)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a0(m)
p=A.ak(m)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$yk,v)},
aHP(d,e,f,g,h,i){var w=x.N,v=A.c9(this.Q,w,x.P)
v.m(0,d,A.a5(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
Cm(d,e,f,g,h,i){return this.bbE(d,e,f,g,h,i)},
bBa(d,e,f,g,h){return this.Cm(d,e,f,g,h,"")},
bBb(d,e,f,g,h){return this.Cm(d,"",e,f,g,h)},
bB9(d,e,f,g){return this.Cm(d,"",e,f,"",g)},
ahu(d,e,f){return this.Cm(d,"",e,f,"","")},
bbE(d,e,f,g,h,i){var w=0,v=A.l(x.H),u=this,t,s
var $async$Cm=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aHP(d,e,f,g,h,i)
u.l(new C.d8K(u,s,d))
w=2
return A.b(u.yk(),$async$Cm)
case 2:M.j7("resumo_mapas",d,!1,null,s,null)
Br.My("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b_5(d,t==null?B.bH:t,s)
return A.j(null,v)}})
return A.k($async$Cm,v)},
a1M(d,e,f,g,h){return this.bBl(d,e,f,g,h)},
bBl(d,e,f,g,h){var w=0,v=A.l(x.H),u=this,t
var $async$a1M=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:u.aHP(d,"",e,f,g,h)
u.l(new C.d9D(u,d))
w=2
return A.b(u.yk(),$async$a1M)
case 2:M.j7("resumo_mapas",d,!0,null,null,null)
Bs.zu("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.dMi(d,t==null?B.bH:t)
Aj.Ug(g,1,"mapas_mentais",e.b,1)
return A.j(null,v)}})
return A.k($async$a1M,v)},
xv(d,e){return this.b9m(d,e)},
Ym(d){return this.xv(d,null)},
b9m(a3,a4){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xv=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=++r.k2
r.p2.cd(0,B.bL)
r.l(new C.d8t(r,a3,a4))
t=4
h=a3.c
w=h==="materias"?7:9
break
case 7:g={}
h=a3.x
q=C.dVc(h.length===0?a3.b:h)
p=E.aZ9(r.d,q)
w=p==null&&J.bE(r.d)?10:11
break
case 10:t=13
r.a.toString
w=16
return A.b(J.a40(K.dFJ(),B.bf),$async$xv)
case 16:o=a6
if(r.c==null||!J.A(d,r.k2)){w=1
break}if(J.cf(o)){r.l(new C.d8u(r,o))
p=E.aZ9(r.d,q)}t=4
w=15
break
case 13:t=12
a0=s.pop()
w=15
break
case 12:w=4
break
case 15:case 11:h=p
e=h==null?null:h.c
if(e==null)e=D.Fy
g.a=e
w=e.length===0&&C.Mi()!=null?17:18
break
case 17:t=20
w=23
return A.b(E.aqr(q).aF(0,B.bf),$async$xv)
case 23:n=a6
m=A.a([],x._)
for(h=J.aj(n);h.t();){l=h.gC(h)
J.be(m,new K.oY(l.a,l.c,D.yV))}g.a=m
t=4
w=22
break
case 20:t=19
a1=s.pop()
k=A.a0(a1)
j=A.ak(a1)
w=22
break
case 19:w=4
break
case 22:case 18:m=!0
if(r.c!=null)if(J.A(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.d8v(g,r))
w=a4!=null?24:25
break
case 24:w=26
return A.b(r.Ni(a4),$async$xv)
case 26:case 25:w=8
break
case 9:w=h==="sumulas"||h==="jurisprudencia"?27:29
break
case 27:if(r.c!=null)r.l(new C.d8w(r))
w=28
break
case 29:r.a.toString
w=30
return A.b(C.aZz(a3).bV(new C.d8x()),$async$xv)
case 30:i=a6
m=!0
if(r.c!=null)if(J.A(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.d8y(r,i))
case 28:case 8:t=2
w=6
break
case 4:t=3
a2=s.pop()
if(r.c!=null&&J.A(d,r.k2))r.l(new C.d8z(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$xv,v)},
Ni(d){return this.ba4(d)},
ba4(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Ni=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=r.dy
if(l==null){w=1
break}q=++r.k2
r.p2.cd(0,B.bL)
r.l(new C.d8A(r,d))
if(d.c.length!==0){w=1
break}t=4
o=d.a
w=7
return A.b(E.aZJ(C.dVc(l.x.length===0?l.b:l.x),o).aF(0,B.bf),$async$Ni)
case 7:p=f
n=!0
if(r.c!=null)if(J.A(q,r.k2)){n=r.fr
o=(n==null?null:n.a)!==o}else o=n
else o=n
if(o){w=1
break}r.l(new C.d8B(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null&&J.A(q,r.k2))r.l(new C.d8C(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ni,v)},
aF7(){var w,v=this;++v.k2
if(v.fr!=null){v.l(new C.da9(v))
v.p2.cd(0,B.bL)
return}if(v.dy!=null){v.l(new C.daa(v))
v.p2.cd(0,B.bL)
return}if(v.at!=="todos"){v.l(new C.dab(v))
return}v.a.toString
w=v.c
w.toString
A.dq(w)},
tk(d,e,f,g,h){return this.bO5(d,e,f,g,h)},
bO4(d,e,f,g){return this.tk(d,e,f,g,"")},
aKq(d,e,f,g){return this.tk("",d,e,f,g)},
bO5(a4,a5,a6,a7,a8){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tk=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.U3(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cI(a7,A.R("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.au(x.N)
for(g=J.aj(D.pp.gbX(D.pp));g.t();){f=g.gC(g)
if(q.f.V(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k4===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.QM(),$async$tk)
case 5:w=1
break
case 4:w=6
return A.b(q.bof(h),$async$tk)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.xy(e,a1,a5,p,a7,a8),$async$tk)
case 9:w=1
break
case 8:h=q.k4===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.QM(),$async$tk)
case 12:w=1
break
case 11:q.l(new C.d9X(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.be(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.be(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.be(n,a4)
m=J.MI(n," ")
q.a.toString
w=17
return A.b(C.eP2().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tk)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.V(0,l.d+"|mapa_mental")
q.l(new C.d9Y(q,l,k))
w=18
return A.b(q.xy(l,a1,a5,p,a7,a8),$async$tk)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.a0(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.a_(x.q).f
n.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(j instanceof C.Ay?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.li,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.d9Z(q))
w=r.pop()
break
case 16:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$tk,v)},
xy(d,e,f,g,h,i){return this.baf(d,e,f,g,h,i)},
baf(d,e,f,g,h,i){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$xy=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a1M(e,f,g,h,i),$async$xy)
case 3:s=t.c
if(s==null){w=1
break}r=A.bl(new C.d8D(d),null,x.H)
w=4
return A.b(A.ad(s,!1).ai(r),$async$xy)
case 4:w=5
return A.b(M.qZ("resumo_mapas"),$async$xy)
case 5:q=k
if(t.c!=null)t.l(new C.d8E(t,q))
case 1:return A.j(u,v)}})
return A.k($async$xy,v)},
bof(d){var w,v=null,u=D.pp.gbW(D.pp),t=u.h9(u,new C.d9b())
u=D.pp.gbW(D.pp)
w=u.ed(u,new C.d9c()).bo(0)
u=this.c
u.toString
return A.dl(B.J,v,new C.d9d(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
axD(d,e,f,g,h){var w,v,u,t=null,s=A.p(g?18:14),r=g?58:40,q=g?58:40,p=B.bU.j(g?0.3:0.14),o=g?A.ah(B.du.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.r(t,A.al(m,l,t,t,t,g?32:23),B.h,t,t,new A.u(p,t,o,t,t,t,B.ae),t,q,t,t,t,t,t,r)
r=n[0]
r=A.de(B.a8,A.d(r,t,1,t,t,!1,A.ae(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aN)
q=g?5:4
p=x.p
q=A.a([r,new A.ac(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.y,t,t,A.ae(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.Tq,t,!0,AA.AJ,t,t,t))
w=A.x(q,B.n,t,B.al,B.e,0,B.i)
r=e.a
q=x.O
v=new C.af0(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bXZ:t
m=g?t:D.aUy
l=g?B.bU:B.d3
l=A.ah(l,g?1.6:1)
u=g?A.a([new A.bw(0,B.ap,B.bU.j(0.28),B.hR,18)],x.V):t
p=g?A.dD(s,new A.aN(B.V,t,B.a_,B.v,A.a([D.ds_,new A.B(AX.a07,A.x(A.a([A.M(A.a([k,B.eN,A.Z(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.z,new A.bW(B.aB,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.a1,t):new A.B(D.b3v,A.M(A.a([k,Aa.zX,A.Z(w,1),B.ad,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aX(!1,B.G,!0,s,A.aA(!1,s,!0,A.r(t,p,B.h,t,new A.az(0,1/0,o,1/0),new A.u(m,t,l,s,u,n,B.k),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.d8U(d,e),t,t,t,t,t,t,t),B.h,B.J,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.S)},
QM(){var w=0,v=A.l(x.H),u=this,t
var $async$QM=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dl(B.J,null,new C.d9F(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$QM)
case 2:return A.j(null,v)}})
return A.k($async$QM,v)},
A(d){var w,v=this,u=null,t=v.dy==null,s=t&&v.fr==null&&v.at==="todos",r=A.a([t?v.bP8(d):v.bP9(d)],x.p)
if(v.k3){t=B.C.j(0.86)
w=A.p(22)
r.push(A.cZ(0,new A.fX(t,!0,A.aR(A.r(u,D.aY8,B.h,u,u,new A.u(B.x,u,A.ah(B.d3,1),w,u,u,B.k),u,u,u,u,Bp.qL,u,u,300),u,u,u),u),u,0,0,0))}return A.bvE(s,A.aX(!1,B.G,!0,u,new A.aN(B.V,u,B.a_,B.v,r,u),B.h,B.L,0,u,u,u,u,u,B.S),new C.dac(v),x.K)},
bP8(d){var w,v,u=this,t=null,s=A.ab(d,B.T,x.w).w.a.a>=1024,r=s?56:16,q=B.b.q(u.ax).length!==0,p=q?u.bKw():C.ecn(u.a1l(u.as),u.ax),o=new C.da_(),n=u.avq(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.da(new A.aN(B.V,t,B.a_,B.h,A.a([new A.B(new A.O(0,m,0,0),u.bfI(s),t),u.bBe(d)],l),t),t),new A.ip(new A.O(r,14,r,0),new G.da(o.$1(u.bdp()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.ip(new A.O(r,16,r,48),new G.da(o.$1(A.x(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,S.f2,t,t,t),B.z,new C.da0(u,p).$0()],l),B.av,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.ip(new A.O(r,20,w,0),new G.da(o.$1(u.bMj()),t),t),new A.ip(new A.O(r,24,r,0),new G.da(o.$1(u.boY()),t),t),new A.ip(new A.O(r,24,r,48),new G.da(o.$1(u.bMl()),t),t)],l))}return G.nO(t,t,t,t,m)},
bKw(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.ds(a0.ax),a3=A.a([],x.A),a4=A.au(x.N)
for(w=a0.gaLx(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=E.ds(t.b+" "+t.d)
if(A.dp(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.aj(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.I)(s),++u){m=s[u]
l=m.a
k=E.ds(l)
if(A.dp(k,a2,0)){t=B.c.eC(a0.gCn(),new C.d9G(v),new C.d9H(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.ij(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.I)(k),++g){f=k[g]
e=f.b
d=E.ds(e)
if(!A.dp(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.ij(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c3(a3,0,A.cx(100,"count",x.S),x.L).bo(0)},
bBe(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ab(a2,B.T,d).w.a.a>=1024,a1=a0?0:A.ab(a2,B.bv,d).w.r.b
d=this.avq(a2,a0)
w=A.cZ(0,new A.pY(A.dQ("assets/images/praticar/mapas-mentais-hero.webp",D.Vx,f,f,f,f,new C.d9l(),!1,B.aY,B.aV,!0,f,f,f,f,f),D.Vx,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.ae(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eI(B.C,B.N,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.ae(f,f,A.d8(4290807036),f,f,f,f,f,e,f,f,o,B.bx,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eI(A.d8(2796049911),B.N,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.M(A.a([A.r(f,f,B.h,f,f,new A.u(f,f,f,A.p(999),f,D.bZa,B.k),f,f,f,f,f,f,f,3),AU.jW,D.b7S],n),B.av,f,B.d,B.e,0,f,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vf(k)+" mapas mentais dispon\xedveis"
i=B.C.j(0.48)
h=A.p(999)
g=A.ah(B.du.j(0.58),1)
return A.r(f,new A.aN(B.V,f,B.a_,B.v,A.a([w,D.drS,D.dsr,A.cZ(0,new A.B(new A.O(v,u,t,s),A.x(A.a([new A.dL(this.gaF6(),"Voltar",f),new A.ac(f,r,f,f),q,p,new A.ac(f,o,f,f),new A.qA(m,f),new A.ac(f,l,f,f),A.bA(f,f,f,new A.fp(!0,new A.bW(B.a8,f,f,new A.b4(B.Wm,A.de(B.a8,A.r(f,A.M(A.a([D.bvj,B.iS,A.d(j,f,1,f,f,f,D.dXB,f,f,f)],n),B.j,f,B.d,B.E,0,f,f),B.h,f,f,new A.u(i,f,g,h,B.a87,f,B.k),f,f,D.f7f,f,A7.oQ,f,f,f),B.h,B.aN),f),f),f),!1,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a7,f),B.bF],n),B.n,f,B.d,B.e,0,B.i),f),f,0,0,0)],n),f),B.a1,f,f,D.aIh,f,d,D.f6R,f,f,f,f,f)},
avq(d,e){var w,v,u=e?0:A.ab(d,B.bv,x.w).w.r.b,t=A.cw(d,B.bt)
t=t==null?null:t.gbZ()
w=(t==null?B.aR:t).aV(0,10)/10
v=w>1?B.l.U((w-1)*160,0,110):0
return(e?225:250+u)+v},
bdp(){var w=this,v=null,u=A.p(26),t=A.ah(B.d3,1)
return A.r(v,A.M(A.a([w.Z_(B.cX,"Favoritos",new C.d8L(w)),w.Z_(B.dY,"Recentes",new C.d8M(w)),w.Z_(B.dQ,"Sugeridos",new C.d8N(w)),w.Z_(As.ia,"Sobre",new C.d8O(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.k),v,v,D.f4e,v,D.b6c,v,v,v)},
Z_(d,e,f){var w=null
return A.Z(A.aX(!1,B.G,!0,A.p(18),A.aA(!1,A.p(18),!0,new A.B(D.b5S,A.x(A.a([A.al(d,B.du,w,w,w,22),Y.eO,A.d(e.toUpperCase(),w,1,B.y,w,w,D.e74,w,w,w)],x.p),B.j,w,B.d,B.E,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.J,0,w,w,w,w,w,B.S),1)},
bfI(d){var w=this,v=null,u=w.ahv(w.p1,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.d8Q(w),w.ax),t=d?B.cJ:B.eS,s=d?B.uy:B.y8,r=x.p
return A.r(v,new A.aN(B.V,v,B.a_,B.v,A.a([Z.aqv,new A.B(s,d?A.M(A.a([D.b8r,B.eN,new A.ac(520,v,u,v)],r),B.j,v,B.d,B.e,0,v,v):A.x(A.a([D.eeC,B.X,u],r),B.j,v,B.d,B.e,0,B.i),v)],r),v),B.a1,v,v,new A.u(v,v,v,t,v,B.yJ,B.k),v,v,D.f6Q,v,v,v,v,v)},
ahv(d,e,f,g){var w=null,v=A.p(999),u=A.ah(B.f.j(0.15),1),t=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.r(w,Am.v7,B.h,w,w,D.WA,w,40,w,B.dP,w,w,w,40)
return A.r(w,A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),d,w,w,w,w,w,2,A.ea(w,B.lS,w,D.b2x,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.b5(w,w,w,w,A.al(B.cN,B.f.j(0.72),w,w,w,18),w,w,new C.d8R(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.H,!0,w,w,!0,w,!1,w,B.aH,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kX,!0,B.ag,w,B.aQ,w,w,w,w),B.h,w,w,new A.u(An.ql,w,u,v,w,w,B.k),w,60,D.f9i,w,w,w,w,w)},
aku(d){var w=null
return new A.B(B.cw,A.M(A.a([A.r(w,w,B.h,w,w,new A.u(B.bU,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,4),B.O,A.Z(A.d(d.toUpperCase(),w,1,B.y,w,w,B.Tx,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bMj(){var w,v=this,u=null,t=v.gCn(),s=v.c
s.toString
s=A.ab(s,B.T,x.w).w
w=v.aku("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.x(A.a([w,B.z,new A.ac(u,164,Ai.fU(!0,180,u,new C.d9I(v,t),t.length,u,new A.O(0,0,s,0),B.eg,u,B.F,new C.d9J(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
bgQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.Ff[B.m.a4(e,8)],i=l.c
i.toString
i=A.ab(i,B.T,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.p(18)
i=i.a.a>=1024?176:148
t=A.p(18)
s=A.ah(j.j(0.42),1)
r=A.a([j.j(0.42),D.aWP,D.aWl],x.W)
q=A.bd(k,A.al(l.Q_(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.p(12)
n=A.ah(j.j(0.45),1)
o=A.r(k,A.al(l.Q_(d),j,k,k,k,21),B.h,k,k,new A.u(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?H.kx:B.cX
m=x.p
return A.aX(!1,B.G,!0,k,A.aA(!1,u,!0,A.r(k,new A.aN(B.V,k,B.a_,B.v,A.a([q,new A.B(B.bd,A.x(A.a([A.M(A.a([o,B.bF,A.b5(k,k,k,k,A.al(n,v?B.du:B.a2,k,k,k,18),k,k,new C.d8S(l,d),k,k,k,p,B.dJ)],m),B.j,k,B.d,B.e,0,k,k),B.bF,A.d(C.dWc(d.b),k,2,B.y,k,k,D.e6z,k,k,k),B.aa,A.d(d.d,k,2,B.y,k,k,O.AD,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.a1,k,k,new A.u(k,k,s,t,I.a84,new A.aY(B.aO,B.b2,B.Q,r,B.dy,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.d8T(l,d),k,k,k,k,k,k,k),B.h,B.J,0,k,k,k,k,k,B.S)},
boY(){return A.x(A.a([this.aku("Explorar Cat\xe1logo"),B.z,A.dk(new C.d9g(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
Yh(d){return this.b8E(d)},
b8E(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n
var $async$Yh=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.d8q(u,d))
t=d.a
s=u.a1l(t)
r=D.Gz.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aD()
p=new A.ci(B.aS,t)
o=u.c
o.toString
w=2
return A.b(A.dl(B.L,null,new C.d8r(n,u,s,d,r,q,p),A1.q4,o,!0,!0,!0,AD.dI,null,null,!1,!0,x.H),$async$Yh)
case 2:p.a1$=t
p.Y$=0
return A.j(null,v)}})
return A.k($async$Yh,v)},
bAp(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.Ff[B.m.a4(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.V(0,k),h=J.dj(n.ga1L())
h=h.ed(h,new C.d9r(d))
w=h.gD(h)
h=A.p(16)
v=x.O
u=A.p(16)
t=A.ah(B.d3,1)
s=A.al(n.Q_(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.y,m,m,Ap.U5,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.y,m,m,Q.mN,m,m,m))}s=A.a([new A.ac(44,44,s,m),B.U,A.Z(A.x(q,B.n,m,B.al,B.e,0,B.i),1)],r)
if(i)s.push(D.dg1)
r=j?"Remover dos favoritos":"Favoritar"
q=j?H.kx:B.cX
s.push(A.b5(m,m,m,m,A.al(q,j?B.du:B.a2,m,m,m,18),m,m,new C.d9s(n,d),m,m,m,r,B.dJ))
s.push(O.Ey)
return A.aX(!1,B.G,!0,h,A.aA(!1,m,!0,A.r(m,A.M(s,B.j,m,B.d,B.e,0,m,m),B.h,m,Ax.Ke,new A.u(m,m,t,u,m,m,B.k),m,m,m,m,Ak.Mx,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.d9t(n,d),m,m,m,m,m,m,m),B.a1,B.x,0,m,m,m,m,m,B.S)},
aEJ(d,e){var w=null,v=D.Ff[B.m.a4(e,8)],u=x.p
return A.aA(!1,w,!0,A.r(w,A.M(A.a([A.al(this.Q_(d),v,w,w,w,24),B.cf,A.Z(A.x(A.a([A.d(C.dWc(d.b),w,1,B.y,w,w,AN.ef,w,w,w),A.d(d.d,w,1,B.y,w,w,B.by,w,w,w)],u),B.n,w,B.al,B.e,0,B.i),1),B.U,A.al(B.bY,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.i2,w,w,w,w,w,D.b3Q,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.d9o(this,d),w,w,w,w,w,w,w)},
bMl(){var w=this.gCn()
return A.x(A.a([this.aku("\xc1reas do Direito"),B.z,A.dk(new C.d9L(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
aCw(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.a_S("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dk(new C.d9j(t,A.c3(d,0,A.cx(t.ch,"count",x.S),A.a3(d).c).bo(0),e))],w)
if(d.length>t.ch){u=A.hu(s,s,s,s,s,s,s,s,s,B.f,s,s,B.jJ,s,s,U.of,s,s,s,s)
B.c.v(v,A.a([B.K,A.fr(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.d9k(t),u)],w))}return A.x(v,B.av,s,B.d,B.e,0,B.i)},
bs_(d){return this.aCw(d,null)},
Q_(d){var w,v=E.ds(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.c9
if(B.b.k(v,"civil"))return Aq.qY
if(B.b.k(v,"constitucional"))return B.c_
if(B.b.k(v,"trabalho"))return B.ib
if(B.b.k(v,"tribut"))return Ay.p0
if(B.b.k(v,"administr"))return B.e8
if(B.b.k(v,"consumidor"))return At.Om
if(B.b.k(v,"previd"))return B.en
if(B.b.k(v,"ambiental"))return Bv.uX
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.c9
w=d.c
if(w==="materias")return B.aK
if(w==="constituicoes")return B.e8
if(w==="leis_penais")return B.c9
if(w==="estatutos")return B.h6
return B.bW},
bhX(d,e,f){var w,v,u=this,t=null,s=D.Ff[B.m.a4(e,8)],r=d.a,q=B.c.k(u.w,r),p=u.f.V(0,r),o=A.p(16),n=A.r(t,t,B.h,t,t,new A.u(s.j(0.24),t,A.ah(B.d3,1),D.aGB,t,t,B.k),t,14,t,Bu.uq,t,t,t,64),m=A.ah(B.d3,1),l=x.p,k=A.a([A.al(u.Q_(d),s,t,t,t,27),B.bF],l)
if(p){w=A.p(6)
k.push(A.r(t,D.ej1,B.h,t,t,new A.u(D.aSH,t,A.ah(I.Zu,1),w,t,t,B.k),t,t,t,t,B0.MX,t,t,t))}w=q?"Remover dos favoritos":"Salvar nos favoritos"
v=q?H.kx:B.cX
k.push(A.b5(t,t,t,t,A.al(v,q?B.du:B.a2,t,t,t,18),t,t,new C.d98(u,d),t,t,t,w,B.dJ))
k=A.a([A.M(k,B.j,t,B.d,B.e,0,t,t),B.bF,A.d(C.dWc(d.b),t,2,B.y,t,t,D.e4h,t,t,t)],l)
w=d.d
if(w.length!==0)B.c.v(k,A.a([B.cB,A.d(w,t,1,B.y,t,t,O.AD,t,t,t)],l))
return A.aX(!1,B.G,!0,t,A.aA(!1,o,!0,A.x(A.a([n,A.Z(A.r(t,A.x(k,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.x,t,m,D.aGn,t,t,B.k),t,t,t,t,B.ur,t,t,1/0),1)],l),B.n,t,B.d,B.e,0,B.i),t,!0,t,t,t,t,new A.z("mapas-item-"+r,x.O),t,t,t,t,t,t,new C.d99(u,f,d),t,t,t,t,t,t,t),B.h,B.J,0,t,t,t,t,t,B.S)},
tp(d){return this.bQ4(d)},
bQ4(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$tp=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eC(t.gCn(),new C.da4(s),new C.da5(d))
q=E.aZ9(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.eQ(new A.S(o,new C.da6(s),A.a3(o).i("S<1>")))}w=5
return A.b(t.xv(r,p),$async$tp)
case 5:w=1
break
case 4:w=B.b.O(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aKq(B.c.eC(t.gCn(),new C.da7(d),new C.da8(d)),"tema",d.b,B.b.q(B.c.gam(d.d.split("\xb7")))),$async$tp)
case 8:w=1
break
case 7:w=9
return A.b(t.Ym(d),$async$tp)
case 9:case 1:return A.j(u,v)}})
return A.k($async$tp,v)},
a_T(d,e){var w=null,v=A.p(16),u=x.p
v=A.a([A.r(w,D.br9,B.h,w,w,new A.u(B.x,w,A.ah(B.d3,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.a6,A.d(d,w,w,w,w,w,A2.Av,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.K,A.fr(B.cP,w,e,w)],u))
return new A.B(I.MR,A.x(v,B.j,w,B.d,B.e,0,B.i),w)},
a_S(d){return this.a_T(d,null)},
Bd(d){return this.b8q(d)},
b8q(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bd=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.l(new C.d8g(u,d))
switch(d){case"favoritos":t="Favoritos"
break
case"recentes":t="Recentes"
break
case"sugeridos":t="Sugeridos"
break
default:t="Sobre"
break}s=u.c
s.toString
w=2
return A.b(A.ad(s,!1).ai(A.bl(new C.d8h(u,d,t),new A.fu("/mapas-mentais/"+d,null),x.z)),$async$Bd)
case 2:if(u.c!=null)u.l(new C.d8i(u))
return A.j(null,v)}})
return A.k($async$Bd,v)},
bAC(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([q.axG(u[s],e),L.fj],w))
return A.x(v,B.av,null,B.d,B.e,0,B.i)}return q.aCw(C.eTl(q.a1l(q.as),new A.aK(Date.now(),0,!1)),new C.d9y(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.a_S(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.I)(r),++s)B.c.v(v,A.a([q.axG(r[s],e),L.fj],w))
return A.x(v,B.av,null,B.d,B.e,0,B.i)},
axG(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bH
w=J.P(l)
v=C.dN(w.h(l,"label")).length===0?d:C.dN(w.h(l,"label"))
u=C.dN(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.p(16)
s=A.p(16)
r=A.p(16)
q=A.ah(B.d3,1)
p=A.d(v,m,2,B.y,m,m,B.he,m,m,m)
o=D.Gz.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aX(!1,B.G,!0,w,A.aA(!1,s,!0,A.r(m,A.M(A.a([D.brN,B.U,A.Z(A.x(A.a([p,B.cB,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,Q.mN,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),AP.ie],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(m,m,q,r,m,m,B.k),m,m,m,m,B.bd,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.d97(this,e,d),m,m,m,m,m,m,m),B.h,B.x,0,m,m,m,m,m,B.S)},
N6(d){return this.b8F(d)},
b8F(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$N6=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bH
s=J.P(j)
r=C.dN(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.dN(s.h(j,"item_key"))
q=t.gaLx()
p=A.eQ(new A.S(q,new C.d8s(r),A.a3(q).i("S<1>")))
if(p==null){q=C.dN(s.h(j,"item_label")).length===0?C.dN(s.h(j,"label")):C.dN(s.h(j,"item_label"))
o=C.dN(s.h(j,"categoria")).length===0?"materias":C.dN(s.h(j,"categoria"))
n=C.dN(s.h(j,"area"))
m=C.dN(s.h(j,"slug"))
l=C.dN(s.h(j,"lei_id"))
p=new C.ij(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dN(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dN(s.h(j,"label"))
o=C.dN(s.h(j,"tema"))
w=5
return A.b(t.xy(k,d,p,q,C.dN(s.h(j,"subtema")),o),$async$N6)
case 5:w=1
break
case 4:w=6
return A.b(t.Ym(p),$async$N6)
case 6:case 1:return A.j(u,v)}})
return A.k($async$N6,v)},
bO3(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.d9V(),f=new C.d9W()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
w.push(new A.dT([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.ccq
w=x.p
v=A.a([D.ekU,B.M,D.ean,B.aI],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.I)(r),++t){q=new A.ap(18,18)
p=new A.as(B.d3,1,B.D,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ap(14,14)
l=new A.as(o[3].j(0.3),1,B.D,-1)
m=A.r(h,A.al(o[4],o[3],h,h,h,27),B.h,h,h,new A.u(n,h,new A.bq(l,l,l,l),new A.ay(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,P.e2,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.awb,h,h,h)
j=B.C.j(0.32)
i=new A.ap(10,10)
l=new A.as(B.d3,1,B.D,-1)
B.c.v(v,A.a([A.r(h,new A.aU(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.cf,new A.aO(1,B.P,A.x(A.a([n,B.e_,k,F.atE,A.r(h,A.x(A.a([D.ehC,B.aa,A.d(o[2],h,h,h,h,h,D.dWU,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(j,h,new A.bq(l,l,l,l),new A.ay(i,i,i,i),h,h,B.k),h,h,h,h,B.a_A,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,B.el,h,h,h),B.a6],w))}return A.aR(new A.b4(B.Bv,A.x(v,B.av,h,B.d,B.e,0,B.i),h),h,h,h)},
bP9(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ab(d,B.T,x.w).w.a.a>=1024?56:16
v=D.Gz.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.y,o,o,Q.mN,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dL(p.gaF6(),"Voltar",o),B.cf,A.Z(A.x(A.a([s,B.cB,A.d(v==null?n.b:v,o,1,B.y,o,o,P.e2,o,o,o)],u),B.n,o,B.d,B.e,0,B.i),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bU.j(0.18)
r=A.p(7)
q=A.ah(B.bU.j(0.35),1)
v.push(A.r(o,A.d(B.b.q(B.c.gN(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.e2G,o,o,o),B.h,o,o,new A.u(s,o,q,r,o,o,B.k),o,o,o,o,B.nr,o,o,o))}return A.x(A.a([A.r(o,A.aR(new A.b4(D.We,A.M(v,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,I.Kg,o,o,o,o,new A.O(w,12,w,12),o,o,o),A.Z(A.dk(new C.da3(p,w,n)),1)],u),B.j,o,B.d,B.e,0,B.i)},
bAG(d){var w,v,u,t,s,r,q=this,p=E.ds(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.ds(u[v].a)
u=A.dp(u,p,0)}else u=!0
if(u)o.push(new A.Y(v,q.fx[v]))}B.c.b9(o,new C.d9A())
if(o.length===0){o=B.b.q(q.ay).length===0
w=o?"Nenhum t\xf3pico de mapa mental em "+d.b+" ainda. Toque em tentar de novo ou volte para outra mat\xe9ria.":"Nenhum t\xf3pico encontrado para esse termo."
return q.a_T(w,o?new C.d9B(q,d):null)}w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.I)(o),++s){r=o[s]
B.c.v(u,A.a([q.bAw(d,r.b,r.a),B.z],w))}return A.x(u,B.av,null,B.d,B.e,0,B.i)},
bAw(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.U3(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.V(0,q),n=A.p(18),m=A.p(18),l=A.ah(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.e29,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.by,s,s,s)],u)
if(o)B.c.v(v,A.a([B.O,D.ax3],u))
r=A.Z(A.x(A.a([r,Y.eO,A.M(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?H.kx:B.cX
return A.aX(!1,B.G,!0,s,A.aA(!1,n,!0,A.r(s,A.M(A.a([D.dg7,B.eN,r,A.b5(s,s,s,s,A.al(v,p?B.du:B.a2,s,s,s,19),s,s,new C.d9w(t,q,d,e),s,s,s,w,B.dJ),Aw.p3],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.u(D.aSp,s,l,m,s,s,B.k),s,s,s,s,D.b4z,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.d9x(t,e),s,s,s,s,s,s,s),B.h,B.J,0,s,s,s,s,s,B.S)},
bAF(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.ds(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.ds(s[t].b)
s=A.dp(s,w,0)}else s=!0
if(s)v.push(new A.Y(t,m.fy[t]))}if(v.length===0)return m.a_S("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ab(u,B.aw,x.w).w.ax?B.Z:B.a_0
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,S.f2,l,l,l),B.z],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.I)(v),++o){n=v[o]
B.c.v(q,A.a([m.bAv(d,k,n.b,n.a),L.fj],r))}return A.kE(new C.d9z(),A.x(q,B.av,l,B.d,B.e,0,B.i),B.aC,u,new A.z("mapas-subtemas-"+s,x.O),new A.aZ(0,1,x.Y),x.i)},
bAv(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.U3(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.p(14),l=A.ah(B.d3,1),k=B.bU.j(0.14),j=A.ah(B.bU.j(0.3),1)
j=A.r(r,A.aR(A.d(""+(g+1),r,r,r,r,r,D.e35,r,r,r),r,r,r),B.h,r,r,new A.u(k,r,j,r,r,r,B.ae),r,29,r,r,r,r,r,29)
q=B.b.q(q)
w=B.b.cI(q,A.R("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.Z(A.d(w.length===0?q:w,r,r,r,r,!0,D.dWd,r,r,r),1)
k=o?"Remover dos favoritos":"Salvar nos favoritos"
v=o?H.kx:B.cX
k=A.b5(r,r,r,r,A.al(v,o?B.du:B.a2,r,r,r,19),r,r,new C.d9u(s,p,d,f,e),r,r,r,k,r)
v=n==null
u=v?N.j7.j(0.18):N.j7
t=v?B.du:B.f
u=A.bP(u,r,r,r,r,t,r,B.hT,B.ut,r,r,v?D.W0:B.A,r,r)
return A.r(r,A.M(A.a([j,B.U,q,k,A.cp(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.d9v(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.u(B.x,r,l,m,r,r,B.k),r,r,r,r,B.ur,r,r,r)},
bbf(d,e,f,g){var w=null,v=new C.d8F(this),u=A.p(999),t=A.ah(B.d3,1)
return A.r(w,A.M(A.a([v.$4("todos",D.bmT,"Todos",g),v.$4("capitulos",B.aK,"Cap\xedtulos",d),v.$4("favoritos",H.kx,"Favoritos",f),v.$4("concluidos",B.d5,"Conclu\xeddos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.x,w,t,u,w,w,B.k),w,w,w,w,B.fc,w,w,w)},
bO_(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.ds(b4.ay),b8=J.bG(b4.go,new C.d9N(b7)),b9=A.G(b8,b8.$ti.i("J.E"))
b8=A.a3(b9).i("S<1>")
w=b8.i("J.E")
v=A.G(new A.S(b9,new C.d9O(b4,c0),b8),w)
u=A.G(new A.S(b9,new C.d9P(b4,c0),b8),w)
t=J.bG(b4.go,new C.d9Q(b4,c0)).gD(0)
b8=x.N
w=A.au(b8)
for(s=b9.length,r=0;q=b9.length,r<q;b9.length===s||(0,A.I)(b9),++r){q=b9[r].f
if(q.length!==0)w.E(0,q)}p=w.a
switch(b4.cx){case"favoritos":w=v
break
case"concluidos":w=u
break
default:w=b9
break}s=v.length
q=b4.bbf(p,u.length,s,q)
s=J.aq(b4.go)
o=s===0?0:B.l.U(t/s,0,1)
n=x.p
m=A.x(A.a([q,B.z,A.x(A.a([A.M(A.a([D.bsy,B.aL,A.Z(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.f7C,b5,b5,b5,b5,S.f2,b5,b5,b5),1),A.d(""+B.l.ac(o*100)+"%",b5,b5,b5,b5,b5,B.AM,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),B.ah,A.fm(B.f.j(0.08),A.p(999),b5,D.fdw,6,b5,b5,o,D.aB4)],n),B.av,b5,B.d,B.e,0,B.i)],n),B.av,b5,B.d,B.e,0,B.i)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")w="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else w=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.da(A.x(A.a([m,b4.a_T(w,b8==="todos"&&J.bE(b4.go)&&B.b.q(b4.ay).length===0?new C.d9R(b4,c0):b5)],n),B.av,b5,B.d,B.e,0,B.i),b5)}s=x.S
l=A.c3(w,0,A.cx(b4.CW,"count",s),A.a3(w).c).bo(0)
k=B.c.aO(l,new C.d9S())
q=b4.c
q.toString
q=A.cw(q,B.bt)
j=q==null?b5:q.gbZ()
if(j==null)j=B.aR
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.l.ac(c1)+"|"+B.l.aS(j.aV(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gN(l).b+"|"+B.c.gam(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.l.U(c1-28-48-76,80,1/0)
for(q=l.length,g=x.x,f=x.R,e=x.D,d=0,r=0;r<l.length;l.length===q||(0,A.I)(l),++r){a0=l[r]
a1=A.R("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h2(a0.b,a1,"",0)
a1=b4.c.a_(e)
if(a1==null)a1=B.CS
a3=A.a([new A.bm("Art. "+a2,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.e2v)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bm(" \xb7 "+a4,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.dUS))
a4=b4.c.a_(g).w
a5=j.u(0,B.hH)?new A.kZ(1):j
a6=new A.td(new A.bm(b5,a3,b5,B.a3,b5,b5,b5,b5,b5,b5,a1.w),B.ag,a4,a5,b5,b5,b5,b5,B.bN,b5,B.cl)
a6.Vc(h)
a1=a6.b.a.c
if(a1.gbd(a1)>d){a1=a6.b.a.c
d=a1.gbd(a1)}a6.p()}a7=k?5+j.aV(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.u
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.I)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.Y(b2,b5))
b1=b2}b0.push(new A.Y(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.I)(l),++r)q.push(new A.Y(b5,l[r]))
B.c.v(b0,q)}b3=A.H(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.I)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.m(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vf(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vf(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vf(s)+" artigos em "+E.vf(p)+" cap\xedtulos"
break
default:b8=E.vf(s)+" artigos"
break}n=A.a([new G.da(A.x(A.a([m,B.a6,A.d(b8,b5,b5,b5,b5,b5,S.f2,b5,b5,b5),B.z],n),B.av,b5,B.d,B.e,0,B.i),b5),new A.r0(new A.oR(new C.d9T(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.x5(),b5),b5)],n)
if(w.length>l.length){b8=A.hu(b5,b5,b5,b5,b5,b5,b5,b5,b5,B.du,b5,B.hT,b5,b5,b5,U.of,b5,b5,b5,b5)
n.push(new G.da(new A.B(B.jJ,A.fr(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.f4g,new C.d9U(b4),b8),b5),b5))}return new C.aDg(n,b5)},
bBf(d,e,f,g){var w,v,u=this,t=null,s=B.b.cI(e.b,A.R("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.U3(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.eTU(e.c),n=A.p(14),m=A.ah(B.d3,1),l=A.a([A.bz(t,t,t,t,t,t,t,t,t,D.e1L,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bz(t,t,t,t,t,t,t,t,t,D.e5Y," \xb7 "+k))
k=x.p
l=A.a([A.eF(A.bz(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.cw(w,B.bt)
w=w==null?t:w.gbZ()
w=(w==null?B.aR:w).aV(0,12)
v=o.length===0?t:new A.bW(B.aO,t,t,A.d(o,t,2,B.y,t,t,Bq.U4,t,t,t),t)
B.c.v(l,A.a([Y.eO,new A.ac(t,w*1.4*2,v,t)],k))}l=A.a([A.Z(A.x(l,B.n,t,B.d,B.e,0,B.i),1)],k)
k=J.w(u.ga1L(),r)
if((k==null?t:k.b)===!0)l.push(D.dfJ)
k=q?"Remover dos favoritos":"Salvar nos favoritos"
w=q?H.kx:B.cX
l.push(A.b5(t,t,t,t,A.al(w,q?B.du:B.a2,t,t,t,19),t,t,new C.d9p(u,r,d,s,e),t,t,t,k,t))
k=p==null
w=k?N.j7.j(0.18):N.j7
v=k?B.du:B.f
w=A.bP(w,t,t,t,t,v,t,D.dNW,D.b6n,t,t,k?D.W0:B.A,t,t)
l.push(new A.ac(76,t,A.cp(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.d9q(u,o,p,e,d,s),w),t))
return A.r(t,A.M(l,B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.x,t,m,n,t,t,B.k),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.bd,t,t,t)}}
C.a1i.prototype={
A(d){var w=null
return new A.B(B.bm,A.M(A.a([A.r(w,w,B.h,w,w,D.WA,w,8,w,w,w,w,w,8),B.ad,A.Z(A.d(this.c,w,w,w,w,w,D.e3X,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.Lk.prototype={
K(){return new C.anS(A.i9(0,!0,null,null),A.a([],x.o))}}
C.anS.prototype={
gIg(){var w,v=this.e
if(v===$){this.a.toString
w=A.pe()
v=new C.ayz(w)
v=this.e=v}return v},
ga_d(){var w=this.Q
return w==null?this.Q=!1:w},
a2(){this.a7()
this.ZJ()},
ZJ(){var w=0,v=A.l(x.H),u,t=this,s
var $async$ZJ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(M.qZ("resumo_mapas"),$async$ZJ)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dvU(t,s))
case 1:return A.j(u,v)}})
return A.k($async$ZJ,v)},
YO(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$YO=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.ga_d()
u.l(new C.dvS(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(M.j7("resumo_mapas",t.d,!1,r,null,s),$async$YO)
case 2:return A.j(null,v)}})
return A.k($async$YO,v)},
ger(){var w=this.as
return w===$?this.as=B.c.gN(C.aZ6(A.a([this.a.c],x.B))):w},
gaxO(){var w,v=this
if(C.dN(v.ger().r.h(0,"central")).length!==0)w=C.dN(v.ger().r.h(0,"central"))
else w=C.dN(v.ger().r.h(0,"raiz")).length!==0?C.dN(v.ger().r.h(0,"raiz")):v.ger().f
return w},
gail(){var w=this,v=!1
if(w.ger().b==="mapa_mental")if(w.vc("ramos").length!==0)v=B.b.k(w.ger().d,"tema-concurso-de-crimes-")||B.b.k(w.ger().d,"tema-crimes-contra-a-vida-")
return v},
gZk(){var w=this,v=w.ger().f.length===0?w.ger().e:w.ger().f,u=w.gaxO(),t=w.vc("ramos")
return C.ePk(u,w.ger().d,t,v)},
aBJ(){var w,v,u,t=this.vc("ramos").length
if(this.f.length!==t){w=J.iw(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c8(null,v)
this.f=w}},
b2(d){var w,v,u=this
u.be(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gN(C.aZ6(A.a([v],x.B)));++u.z
u.gIg().hQ()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gIg().lS()
w.d.p()
w.a5()},
v6(d){return this.bmc(d)},
bmc(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$v6=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aJ.gUa(),$async$v6)
case 3:s=t.c
if(s==null){w=1
break}r=A.ab(s,B.aw,x.w).w.ax
w=d<0||d>=t.vc("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.eI(0,B.kj,r?B.Z:B.Mh),$async$v6)
case 8:case 7:w=1
break
case 5:t.aBJ()
s=t.f[d]
q=$.aJ.aR$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.qX(q,0.14,B.iP,B.kj,r?B.Z:D.b20),$async$v6)
case 9:case 1:return A.j(u,v)}})
return A.k($async$v6,v)},
gair(){var w=B.c.kJ(this.gZk(),new C.dwc(this))
return w<0?0:w},
z3(d){return this.bQ7(d)},
bQ7(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$z3=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gZk()
g=B.c.kJ(h,new C.dwg(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.A(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dwh(r,m).$0()
r.c.eN()
w=5
return A.b(r.v6(m),$async$z3)
case 5:if(r.c==null||!J.A(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pe()
l=new C.ayz(k)
l=r.e=l}w=10
return A.b(l.wb(q),$async$z3)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a0(f)
o=A.ak(f)
if(r.c!=null&&J.A(i,r.z)){new C.dwi(r).$0()
r.c.eN()
r.c.a_(x.q).f.aJ(D.dPB)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.A(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.fK(AQ.e5,null,n),$async$z3)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.A(i,r.z)){w=1
break}r.l(new C.dwj(r))
w=14
return A.b(r.v6(-1),$async$z3)
case 14:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z3,v)},
Nw(){var w=0,v=A.l(x.H),u,t=this
var $async$Nw=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gIg().hQ(),$async$Nw)
case 5:if(t.c==null){w=1
break}t.l(new C.dvT(t))
w=1
break
case 4:w=6
return A.b(t.z3(t.x&&t.r!==-2?t.r:-1),$async$Nw)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Nw,v)},
ym(d){return this.byD(d)},
byD(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$ym=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.gZk()
q=r.length
if(q===0){w=1
break}s=r[B.m.U(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gIg().hQ(),$async$ym)
case 5:w=6
return A.b(t.z3(s),$async$ym)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gIg().hQ(),$async$ym)
case 7:if(t.c==null){w=1
break}t.l(new C.dw5(t,s))
w=8
return A.b(t.v6(s),$async$ym)
case 8:case 1:return A.j(u,v)}})
return A.k($async$ym,v)},
R_(){var w=0,v=A.l(x.H),u,t=this
var $async$R_=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gIg().hQ(),$async$R_)
case 3:if(t.c==null){w=1
break}t.l(new C.dw7(t))
w=4
return A.b(t.v6(-1),$async$R_)
case 4:case 1:return A.j(u,v)}})
return A.k($async$R_,v)},
vc(d){var w,v=this.ger().r.h(0,d)
if(!x.j.b(v))return B.bk
w=J.fl(v,x.f)
w=A.eU(w,new C.dw6(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))
return w},
aLm(d){var w
if(!x.j.b(d))return B.t
w=J.bB(d,C.dWg(),x.N).bE(0,new C.dwf())
w=A.G(w,w.$ti.i("J.E"))
return w},
aLj(){var w=this,v=A.a([C.aZu(w.ger()),w.ger().f,""],x.s)
new C.dwe(v).$1(w.ger().r)
if(w.ger().w.length!==0)v.push("Fonte: "+w.ger().w)
return B.c.a3(v,"\n")},
Pp(d,e){return this.boZ(d,e)},
boZ(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Pp=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aZu(s.ger())
q=C.dN(s.ger().r.h(0,"imagem_url")).length!==0?A.nx(C.dN(s.ger().r.h(0,"imagem_url"))):C.dNY(C.dN(s.ger().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a5r(q,!0),$async$Pp)
case 9:case 7:p=g
k=s.ger().f.length===0?s.ger().e:s.ger().f
o=C.eNl(s.ger().r,s.ger().w,e,p,r,k)
n=C.ePv(s.ger(),e)
k=$.rp()
j=A.a([B_.RO(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hq(0,Ah.t8(A.a([n],x.s),j,J.dOR(n,0,J.aq(n)-4),J.dOR(n,0,J.aq(n)-4))),$async$Pp)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a0(h)
l=A.ak(h)
if(d.e!=null)d.a_(x.q).f.aJ(I.A_)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Pp,v)},
OQ(d){return this.bkP(d)},
bkP(d){var w=0,v=A.l(x.H),u=this
var $async$OQ=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.nL(new A.mu(u.aLj())),$async$OQ)
case 2:if(d.e!=null)d.a_(x.q).f.aJ(D.dPG)
return A.j(null,v)}})
return A.k($async$OQ,v)},
bH9(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gair()+1:0,p=w.gZk().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.dw8(w):v
o=n&&o<w.vc("ramos").length?new C.dw9(w):v
n=w.r!==-2?new C.dwa(w):v
return new C.ast(u,t,s,r,q,p,new C.dwb(w),m,o,n,v)},
adD(d,e,f,g,h,i){var w=null,v=A.bP(f,w,w,w,w,g,w,D.SN,B4.MV,w,new A.bh(A.p(999),new A.as(e,1,B.D,-1)),w,w,w)
return R.d_(A.al(h,w,w,w,w,18),w,A.de(B.w,A.d(i,w,1,w,w,w,B.lM,w,w,w),B.h,B.aN),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pp.h(0,o.ger().b)
if(m==null)m=D.arr
w=A.ab(d,B.T,x.w).w.a.a>=1024?56:16
v=A.p(999)
u=A.ah(B.f.j(0.14),1)
t=A.a([new A.bw(0,B.ap,B.C.j(0.45),B.rD,24)],x.V)
s=x.p
t=A.ch(!0,new A.B(B5.a_M,new A.bW(B.w,n,1,new A.b4(A1.q4,A.r(n,A.M(A.a([A.Z(o.gail()?o.bH9():o.adD(new C.dwk(o,d),D.aUO,D.aS4,D.Ys,AO.lp,"Copiar"),1),B.aL,A.Z(o.adD(new C.dwl(o),D.aRK,D.aTr,D.Ys,Bw.mh,"Compartilhar"),1),B.aL,A.Z(o.adD(new C.dwm(o,d,m),D.aUr,D.aVp,B.f,AK.v0,"Exportar PDF"),1)],s),B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.x,n,u,v,t,n,B.k),n,n,D.fd7,n,B.MY,n,n,n),n),n),n),B.W,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.ae(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.Y,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.Z(A.x(A.a([u,A.d(o.ger().f.length===0?o.ger().e:o.ger().f,n,1,B.y,n,n,P.e2,n,n,n)],s),B.n,n,B.d,B.e,0,B.i),1)
r=o.ga_d()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga_d()?W.bC:B.f
p=A.hM(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dL(new C.dwn(d),"Voltar",n),Aa.zX,u,B.O,A.b5(q,n,n,n,A.al(o.ga_d()?A4.em:B.d5,n,n,n,n,n),n,D.f5Q,o.gbbs(),n,n,p,r,n)],s)
if(o.gail())B.c.v(u,A.a([B.O,A.b5(B.f,n,n,n,AT.OF,n,D.f6z,new C.dwo(o,d),n,n,A.hM(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.by(n,B.L,A.ch(!0,A.x(A.a([A.r(n,A.aR(new A.b4(B6.k5,A.M(u,B.j,n,B.d,B.e,0,n,n),n),n,n,n),B.h,n,n,I.Kg,n,n,n,n,new A.O(w,12,w,12),n,n,n),A.Z(A.bn(!0,n,A.a([A.aR(new A.b4(new A.az(0,1/0,0,1/0),A.x(A.a([o.bBd(d,v[2])],s),B.av,n,B.d,B.e,0,B.i),n),n,n,n)],s),o.d,n,B.W,n,n,B.B,!1),1)],s),B.j,n,B.d,B.e,0,B.i),B.W,!0),t,n,n)},
aCv(d,e,f){if(f===0)return B.b7
return A.dk(new C.dw4(d,f,e))},
bBd(d,e){var w,v,u,t,s,r=this,q=r.gaxO()
r.aBJ()
w=new C.dw_(r,q)
switch(r.ger().b){case"infografico":v=r.vc("cards")
u=A.a3(v).i("S<1>")
t=A.G(new A.S(v,new C.dvX(),u),u.i("J.E"))
return w.$1(A.dk(new C.dvY(r,t,e)))
case"fluxograma":return w.$1(new C.ah5(C.dN(r.ger().r.h(0,"entrada")),r.vc("decisoes"),C.dN(r.ger().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vc("grupos")
return w.$1(new C.aJe(C.dN(r.ger().r.h(0,"raiz")),s.length,e,r.gbrY(),new C.dvZ(r,s,e),null))
default:return w.$1(B.b7)}},
aAG(d,e,f){if(A.ab(d,B.aw,x.w).w.ax)return f
return A.kE(new C.dw3(),f,B.aC,A.cy(0,0,380+B.m.a4(e,6)*70,0,0),null,new A.aZ(0,1,x.Y),x.i)},
bBh(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.p(14),s=A.p(14),r=A.ah(D.d2,1.2),q=A.r(B.w,A.d(""+e,v,v,v,v,v,D.e51,v,v,v),B.h,v,v,F.tB,v,24,v,v,v,v,v,24),p=A.p(8),o=x.p
p=A.a([A.M(A.a([q,B.ad,new A.bU(1,B.am,A.r(v,A.d(f,v,v,v,v,v,Bj.IK,v,v,v),B.h,v,v,new A.u(D.de,v,v,p,v,v,B.k),v,v,v,v,B.fb,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.Uc(A.a5(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.X,A.d(C.Uc(A.a5(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dXc,v,v,v)],o))
p.push(B.ah)
p.push(A.d(C.dMt(A.a5(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e2F,v,v,v))
p.push(B.X)
q=g.length
w=q===1?"item":"itens"
p.push(A.M(A.a([new C.a_v(u,D.d2,v),B.bB,A.Z(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.awP,v,v,v),1),D.a2Z],o),B.j,v,B.d,B.e,0,v,v))
return this.aAG(d,u,A.aX(!1,B.G,!0,v,A.aA(!1,t,!0,A.r(v,A.x(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.f,v,r,s,v,v,B.k),v,v,v,v,Ag.qH,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dwd(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.J,0,v,v,v,v,v,B.S))},
aeS(d,e,f,g,h,i,j){var w=null
A.dl(B.J,w,new C.dw2(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
bmx(d,e,f,g,h){return this.aeS(d,e,f,g,h,"","")},
bhV(d,e,f,g,h,i){var w,v=null,u=A.p(14),t=A.p(14),s=A.ah(D.d2,1.2),r=A.r(v,v,B.h,D.d2,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.r(B.w,A.d(""+e,v,v,v,v,v,D.e0t,v,v,v),B.h,v,v,F.tB,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.U,A.Z(A.d(i,v,v,v,v,v,D.e5E,v,v,v),1)],q))
p=A.M(p,B.n,v,B.d,B.e,0,v,v)
w=A.p(8)
return this.aAG(d,e-1,A.aX(!1,B.G,!0,v,A.aA(!1,u,!0,A.r(v,A.x(A.a([r,new A.B(Ag.qH,A.x(A.a([p,B.z,A.r(v,A.d(f,v,v,v,v,v,Bk.U0,v,v,v),B.h,v,v,new A.u(D.de,v,v,w,v,v,B.k),v,v,v,v,AG.ks,v,v,v),L.fj,A.d(g,v,v,v,v,v,D.e5b,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dvV(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.J,0,v,v,v,v,v,B.S))}}
C.aoc.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.apw.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.apC.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.aBo.prototype={
hV(d){if(!(d.b instanceof A.t9))d.b=new A.t9(null,null,B.N)},
a5C(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bBx(d)
switch(x.r.a(A.aw.prototype.gak.call(r)).b.a){case 0:v=d.b
v.toString
u=A.N(r).i("bD.1")
t=u.a(v).em$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).em$}return s-w
case 1:v=d.b
v.toString
u=A.N(r).i("bD.1")
t=u.a(v).aZ$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aZ$}return s-w}},
bBx(d){var w,v,u,t=this
switch(x.r.a(A.aw.prototype.gak.call(d)).b.a){case 0:w=t.aG$
for(v=A.N(t).i("bD.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aZ$}return 0
case 1:w=t.dI$
for(v=A.N(t).i("bD.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).em$}return 0}},
JR(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.wZ(w.a(A.aw.prototype.gak.call(d)).a,w.a(A.aw.prototype.gak.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cr(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.aw.prototype.gak.call(a4)).f,a8=a6.a(A.aw.prototype.gak.call(a4)).z,a9=a6.a(A.aw.prototype.gak.call(a4)).Q
switch(a6.a(A.aw.prototype.gak.call(a4)).b.a){case 0:w=new A.Y(a4.aG$,a4.gtD())
break
case 1:w=new A.Y(a4.dI$,a4.gw_())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.y(A.aS("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.zi(a6.a(A.aw.prototype.gak.call(a4)),0,q)
m=Math.max(0,a6.a(A.aw.prototype.gak.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.aw.prototype.gak.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.aw.prototype.gak.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.dq(t.bZj(l,j,q+a6.a(A.aw.prototype.gak.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.pL(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dF(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:j=new A.v(0,e)
break
case 0:j=new A.v(e,0)
break
default:j=a5}t.a=j
q+=g.a
p+=g.d
o+=g.e
a7=Math.max(e+g.c,a7)
t=g.z
if(t!==0){a9=a9-t-k
if(Math.abs(a9)<1e-10)a9=0
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.aw.prototype.gak.call(a4)).d)
if(a7>d){a6.a(A.aw.prototype.gak.call(a4))
a0=a7-d
r=a4.aG$
for(t=A.N(a4).i("bD.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dF(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dF(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:j=new A.v(0,i.a.b-a0)
break
case 0:j=new A.v(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aZ$}a7=d}a1=a4.Dx(a6.a(A.aw.prototype.gak.call(a4)),Math.min(a6.a(A.aw.prototype.gak.call(a4)).d,0),q)
a2=A.aC(a7,0,a6.a(A.aw.prototype.gak.call(a4)).r)
a4.dy=A.pL(a1,q>a6.a(A.aw.prototype.gak.call(a4)).r||a6.a(A.aw.prototype.gak.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.wZ(a6.a(A.aw.prototype.gak.call(a4)).a,a6.a(A.aw.prototype.gak.call(a4)).b)
A:{if(B.fZ===a3){j=new A.v(0,a2-t.a.b-r.dy.c)
break A}if(B.hF===a3){j=new A.v(a2-t.a.a-r.dy.c,0)
break A}if(B.l1===a3||B.fq===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aL(d,e){var w,v,u,t,s,r=this.dI$
for(w=A.N(this).i("bD.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eY(r,new A.v(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).em$}},
fz(d,e){var w=d.b
w.toString
x.g.a(w).a59(e)},
UN(d,e,f){var w,v,u,t,s=this.aG$
for(w=A.N(this).i("bD.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.JR(s)
if(d.aNK(0,e,s.gaSf(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aZ$}return!1},
kS(d){var w,v,u=this.aG$
for(w=A.N(this).i("bD.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aZ$}}}
C.aRm.prototype={
bc(d){var w,v,u
this.fJ(d)
w=this.aG$
for(v=x.y;w!=null;){w.bc(d)
u=w.b
u.toString
w=v.a(u).aZ$}},
b4(d){var w,v,u
this.fu(0)
w=this.aG$
for(v=x.y;w!=null;){w.b4(0)
u=w.b
u.toString
w=v.a(u).aZ$}}}
C.ax9.prototype={
bq(d){var w=new C.ahQ(!0,this.e,null,new A.cM(),A.bO())
w.bp()
w.sc3(null)
return w},
bD(d,e){var w
x.cQ.a(e)
e.stQ(0,!0)
w=this.e
if(!w.u(0,e.aw)){e.aw=w
e.aoR()}}}
C.ahQ.prototype={
stQ(d,e){return},
gmr(){var w=this.P$
return w!=null},
gj6(){var w=this.P$
return w!=null},
Fk(d){var w=d==null?A.e1c(null):d
w.sUR(this.aw)
return w}}
C.aDg.prototype={
ez(d){return new C.aSW(A.jl(null,null,x.h),this,B.dU)},
bq(d){var w=new C.aBo(0,null,null,A.bO())
w.bp()
return w}}
C.aSW.prototype={}
var z=a.updateTypes(["C(ij)","C(rr)","C(iS)","c(Q?)","~()","ij()","c(ij)","Lk(D)","a9<~>()","L<iS>(@)","L<rr>(@)","C(Hp)","o(ij)","o(ij,ij)","a9<L<rr>>()","DK(U<c,@>)","C(DK)","a9<L<iS>>()","c(iS)","a9<iS?>()","a9<~>(ij)","L<lv>(@)","L<ij>(@)","L<iS>(L<L<iS>>)","C(aV<c,fs>)","C(oY)","~(ij)","HJ(D,az)","o(+(o,oY),+(o,oY))","m({colunas!o,construir!m(D,o),total!o})","C(U<c,@>)","iS(U<c,@>)","a9<iS>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})"])
C.dAK.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.dCx.prototype={
$1(d){return d.length!==0},
$S:1}
C.dDZ.prototype={
$1(d){return J.A(J.w(d,"aprofundamento"),!0)},
$S:15}
C.dE_.prototype={
$1(d){return C.TV(J.w(d,"titulo"))},
$S:66}
C.dE0.prototype={
$1(d){return d.length!==0},
$S:1}
C.dE1.prototype={
$1(d){return!C.dU6(d)},
$S:15}
C.dE2.prototype={
$1(d){return C.TV(J.w(d,"titulo"))},
$S:66}
C.dE3.prototype={
$1(d){return d.length!==0},
$S:1}
C.dE4.prototype={
$1(d){return!C.dU6(d)},
$S:15}
C.dE5.prototype={
$1(d){var w=A.R("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a6(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dE6.prototype={
$1(d){var w=A.R("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a6(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dC7.prototype={
$2(d,e){return B.m.a4(d*17+e,1000003)},
$S:55}
C.dz9.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKs.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dKt.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKu.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKv.prototype={
$1(d){return d.length!==0},
$S:1}
C.dGo.prototype={
$1(d){var w=D.cVv.h(0,d)
return w==null?d:w},
$S:7}
C.dBG.prototype={
$1(d){var w=d.length
return w>3&&B.b.cK(d,"s")?B.b.Z(d,0,w-1):d},
$S:7}
C.dBF.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.dJL.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a35(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.d0([r,e,f,t?g:0]))}},
$S:1511}
C.dJS.prototype={
$1(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
$S:102}
C.dJN.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return B.bk
w=J.fl(v,x.f)
w=A.eU(w,new C.dJO(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))
return w},
$S:596}
C.dJO.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.dJQ.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bB(d,this.a,x.N).bE(0,new C.dJR())
w=A.G(w,w.$ti.i("J.E"))}else w=B.t
return w},
$S:348}
C.dJR.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJP.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.P(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:216}
C.dJM.prototype={
$1(d){var w=A.R("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:15}
C.dIo.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIp.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.dzP.prototype={
$1(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
$S:102}
C.dzF.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fl(v,x.f)
w=A.eU(w,new C.dzG(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))}else w=A.a([],x.t)
return w},
$S:596}
C.dzG.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.dzz.prototype={
$1(d){var w=A.R("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:15}
C.dzH.prototype={
$1(d){return B.l.aS(d,1)},
$S:388}
C.dzN.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eET(d)+") Tj ET"},
$S:1513}
C.dzK.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=g/2
if(p>12)p=12
w=this.a
v=d+p
u=d+f
t=u-p
s=e+p
r=e+g
q=r-p
return h+" rg "+(A.n(w.$1(v))+" "+A.n(w.$1(e))+" m "+A.n(w.$1(t))+" "+A.n(w.$1(e))+" l "+A.n(w.$1(u))+" "+A.n(w.$1(e))+" "+A.n(w.$1(u))+" "+A.n(w.$1(s))+" "+A.n(w.$1(u))+" "+A.n(w.$1(s))+" c "+A.n(w.$1(u))+" "+A.n(w.$1(q))+" l "+A.n(w.$1(u))+" "+A.n(w.$1(r))+" "+A.n(w.$1(t))+" "+A.n(w.$1(r))+" "+A.n(w.$1(t))+" "+A.n(w.$1(r))+" c "+A.n(w.$1(v))+" "+A.n(w.$1(r))+" l "+A.n(w.$1(d))+" "+A.n(w.$1(r))+" "+A.n(w.$1(d))+" "+A.n(w.$1(q))+" "+A.n(w.$1(d))+" "+A.n(w.$1(q))+" c "+A.n(w.$1(d))+" "+A.n(w.$1(s))+" l "+A.n(w.$1(d))+" "+A.n(w.$1(e))+" "+A.n(w.$1(v))+" "+A.n(w.$1(e))+" "+A.n(w.$1(v))+" "+A.n(w.$1(e))+" c h")+" f"},
$S:1514}
C.dzy.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1515}
C.dzw.prototype={
$3(d,e,f){var w,v,u,t="0.02 0.16 0.37",s="0.00 0.36 1.00 RG 2 w ",r=this.a,q=r.a,p=this.b,o=21*f,n=A.n(p.$4(d,e,o,"0.86 0.91 1.00"))+"\n"
q.a+=n
n=r.a
o=A.n(p.$5$borda(d,e,o,"0.00 0.36 1.00",!0))+"\n"
n.a+=o
o=r.a
n=this.c
q=15*f
w=e+12*f
w=s+A.n(n.$1(d-q))+" "+A.n(n.$1(w))+" m "+A.n(n.$1(d))+" "+A.n(n.$1(e+30*f))+" "+A.n(n.$1(d+q))+" "+A.n(n.$1(w))+" v S\n"
o.a+=w
w=r.a
o=6*f
q=e+2*f
v=A.n(p.$4(d-o,q,1.8,t))+"\n"
w.a+=v
v=r.a
q=A.n(p.$4(d+o,q,1.8,t))+"\n"
v.a+=q
q=r.a
v=5*f
o=e-9*f
o=s+A.n(n.$1(d-v))+" "+A.n(n.$1(o))+" m "+A.n(n.$1(d))+" "+A.n(n.$1(e-13*f))+" "+A.n(n.$1(d+v))+" "+A.n(n.$1(o))+" v S\n"
q.a+=o
r=r.a
o=27*f
q=e-48*f
v=24*f
p=e-v
w=8*f
u=e-20*f
q="0.86 0.91 1.00 rg 0.00 0.36 1.00 RG 2 w "+A.n(n.$1(d-o))+" "+A.n(n.$1(q))+" m "+A.n(n.$1(d-v))+" "+A.n(n.$1(p))+" "+A.n(n.$1(d-w))+" "+A.n(n.$1(u))+" "+A.n(n.$1(d))+" "+A.n(n.$1(e-32*f))+" "+A.n(n.$1(d+w))+" "+A.n(n.$1(u))+" "+A.n(n.$1(d+v))+" "+A.n(n.$1(p))+" "+A.n(n.$1(d+o))+" "+A.n(n.$1(q))+" l h B\n"
r.a+=q},
$S:227}
C.dzL.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n="0.02 0.16 0.37",m=f.length
if(m===0)return
w=m>1?11:9
v=w*2
u=B.m.U(m*7+14,v,92)
t=this.a
s=t.a
r=this.b
q=d-u/2
p=e-w
o=A.n(r.$5(q-1.5,p-1.5,u+3,v+3,n))+"\n"
s.a+=o
o=t.a
v=A.n(r.$5(q,p,u,v,"1.00 0.83 0.00"))+"\n"
o.a+=v
t=t.a
m=A.n(this.c.$6(f,d-m*3.2,e-4,11,!0,n))+"\n"
t.a+=m},
$S:1517}
C.dzM.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1518}
C.dzE.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1519}
C.dzx.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dzJ.prototype={
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,a0,a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p=this,o="0.86 0.91 1.00",n="0.02 0.16 0.37",m=e+62*f,l=p.a,k=l.a,j=p.b,i=11*f,h=A.n(j.$4(d,m,i,o))+"\n"
k.a+=h
h=l.a
k=A.n(j.$5$borda(d,m,i,g,!0))+"\n"
h.a+=k
k=l.a
h=4*f
if(a5){w=p.c
w="0.02 0.16 0.37 rg "+A.n(w.$1(d-i))+" "+A.n(w.$1(m-h))+" "+A.n(w.$1(22*f))+" "+A.n(w.$1(9*f))+" re f\n"
k.a+=w}else{w=d-h
v=m+f
u=A.n(j.$4(w,v,1.4,n))+"\n"
k.a+=u
u=l.a
k=d+h
v=A.n(j.$4(k,v,1.4,n))+"\n"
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
q=A.n(j.$4(v,u,r,o))+"\n"
w.a+=q
l=l.a
r=A.n(j.$5$borda(v,u,r,g,!0))+"\n"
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
$S:1520}
C.dzI.prototype={
$3(d,e,f){var w,v,u="0.02 0.16 0.37",t=this.a,s=t.a,r=this.b,q=9*f,p=A.n(r.$4(d,e,q,"0.86 0.91 1.00"))+"\n"
s.a+=p
t=t.a
q=A.n(r.$5$borda(d,e,q,u,!0))+"\n"
t.a+=q
w=d+34*f
v=e-5*f
q=this.c
q.$6$cor$largura(d+8*f,e-3*f,w,v,u,6*f)
q.$6$cor$largura(d+14*f,v,d+25*f,e-13*f,u,3.5*f)
t=4*f
q.$6$cor$largura(w,v,d+54*f,e-f,u,t)
q.$6$cor$largura(w,v,d+55*f,e-12*f,u,t)},
$S:227}
C.dzu.prototype={
$3(d,e,f){var w=this.a,v=w.a,u=this.b,t=d-3*f,s=5*f,r=8*f
u="0.02 0.16 0.37 rg "+A.n(u.$1(t))+" "+A.n(u.$1(e+s))+" m "+A.n(u.$1(d+25*f))+" "+A.n(u.$1(e+r))+" l "+A.n(u.$1(d+27*f))+" "+A.n(u.$1(e+2*f))+" l "+A.n(u.$1(d+r))+" "+A.n(u.$1(e))+" l "+A.n(u.$1(d+s))+" "+A.n(u.$1(e-13*f))+" l "+A.n(u.$1(t))+" "+A.n(u.$1(e-12*f))+" l h f\n"
v.a+=u
u=w.a
v=this.c
t=4*f
s=A.n(v.$4(d,e,t,"0.86 0.91 1.00"))+"\n"
u.a+=s
w=w.a
t=A.n(v.$5$borda(d,e,t,"0.00 0.36 1.00",!0))+"\n"
w.a+=t},
$S:227}
C.dzA.prototype={
$4$partido(d,e,f,g){var w="1 1 1",v=this.a.a,u=this.b,t=e-13*f,s=20*f,r=14*f,q=e+16*f
t="0.84 0.10 0.25 rg "+A.n(u.$1(d))+" "+A.n(u.$1(t))+" m "+A.n(u.$1(d-s))+" "+A.n(u.$1(e))+" "+A.n(u.$1(d-r))+" "+A.n(u.$1(q))+" "+A.n(u.$1(d))+" "+A.n(u.$1(e+6*f))+" c "+A.n(u.$1(d+r))+" "+A.n(u.$1(q))+" "+A.n(u.$1(d+s))+" "+A.n(u.$1(e))+" "+A.n(u.$1(d))+" "+A.n(u.$1(t))+" c h f\n"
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
$S:1521}
C.dzs.prototype={
$3(d,e,f){var w,v=this,u="0.02 0.16 0.37",t=v.a,s=t.a,r=v.b,q=e+15*f,p=16*f,o=d+p,n=e-12*f
p=d-p
w="1.00 0.83 0.00 rg "+A.n(r.$1(d))+" "+A.n(r.$1(q))+" m "+A.n(r.$1(o))+" "+A.n(r.$1(n))+" l "+A.n(r.$1(p))+" "+A.n(r.$1(n))+" l h f\n"
s.a+=w
w=t.a
n="0.02 0.16 0.37 RG 2 w "+A.n(r.$1(d))+" "+A.n(r.$1(q))+" m "+A.n(r.$1(o))+" "+A.n(r.$1(n))+" l "+A.n(r.$1(p))+" "+A.n(r.$1(n))+" l h S\n"
w.a+=n
v.c.$6$cor$largura(d,e+6*f,d,e-4*f,u,3)
t=t.a
n=A.n(v.d.$4(d,e-8*f,1.8,u))+"\n"
t.a+=n},
$S:227}
C.dzv.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.es("")
l="1 1 1 rg 0 0 "+A.n(t.$1(842))+" "+A.n(t.$1(595))+" re f\n"
m.a=l
l+=A.n(s.$5(44,543,118,20,j))+"\n"
m.a=l
l+=A.n(r.$6(q.toUpperCase(),56,550,10,!0,"1 1 1"))+"\n"
m.a=l
n=l+(A.n(r.$6("continuacao - pagina "+(n+1),648,550,11,!0,i))+"\n")
m.a=n
n+=A.n(r.$6(B.c.gN(p),48,519,16,!0,j))+"\n"
m.a=n
m.a=n+(A.n(r.$6(u?o:v,48,503,10,!0,i))+"\n")
w.push(m)}return w[d]},
$S:1522}
C.dzO.prototype={
$1(d){return d===0?399:483},
$S:223}
C.dzC.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.bB(v,this.a,x.N).bE(0,new C.dzD())
w=A.G(w,w.$ti.i("J.E"))}else w=A.a([],x.s)
return w},
$S:1523}
C.dzD.prototype={
$1(d){return d.length!==0},
$S:1}
C.dzt.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t)u+=C.a35("- "+w[t],56).length
w=this.b
v=J.P(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a35(s,58).length
p=C.Uc(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a35(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:598}
C.dzB.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bWh.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.f()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.p(999)
t=A.a([new A.bw(0,B.ap,F.jF.j(o.a.d?0.32:0.18),B.nI,12)],x.V)
s=A.p(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ae(p,p,D.de,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.Y,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.r(p,A.dD(s,new A.aN(B.w,p,B.a_,B.v,A.a([new A.B(new A.O(o,0,o,0),A.M(A.a([r,A3.iR,A.al(B.Eo,D.de,p,p,p,n?17:15)],q),B.j,p,B.d,B.E,0,p,p),p),A.bd(-12,A.mH(0.32,A.r(p,p,B.h,p,p,new A.u(p,p,p,p,p,new A.aY(B.a8,B.aB,B.Q,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.a1,p),B.h,p,p,new A.u(p,p,p,u,t,D.bXU,B.k),p,v,p,p,p,p,p,p)},
$S:213}
C.dtd.prototype={
$2(d,e){return A.dk(new C.dtc(this.a))},
$S:198}
C.dtc.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.coS[u].a
s=t[0]
r=t[1]
q=t[2]
p=t[3]
o=t[4]
t=v.d
t===$&&A.f()
t=t.x
t===$&&A.f()
n=B.l.a4(t+q,1)
if(n<0.18)m=n/0.18
else m=n>0.82?(1-n)/0.18:1
t=n<0.5?n:1-n
l=o.j(0.05+0.14*m)
l=A.d(s,k,1,k,k,!1,new A.t(!0,l,k,k,k,k,p,B.Y,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dV(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.tg(A.bSC(-0.06+n*0.12),B.w,!0,k,l,k),k))}return new A.aN(B.V,k,B.a_,B.v,i,k)},
$S:92}
C.dMu.prototype={
$1(d){return d.length!==0},
$S:1}
C.duM.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=B.m.a4(r.a.c,8),p=r.d
p===$&&A.f()
p=p.x
p===$&&A.f()
w=B.l.U((p-q*0.035)/0.72,0,1)
v=B.l.a4(w*4,1)
if(w<=0||w>=1)u=0
else u=w<0.85?1:(1-w)/0.15
if(v<0.34){q=v/0.34
t=q<0.5?q*2:(1-q)*2}else t=0
r=r.a.d
return new A.aN(B.w,s,B.a_,B.v,A.a([A.cZ(0,A.eO(s,s,s,new C.aNZ(v,u,r,this.b,s),B.b_),s,0,0,0),A.hG(A.hQ(B.w,A.al(Bd.O5,r,s,s,s,19),s,1-0.12*t,s,s),new A.v(0,1.6*t))],x.p),s)},
$S:72}
C.dE8.prototype={
$0(){return A.H(x.N,x.P)},
$S:599}
C.dE7.prototype={
$0(){return A.H(x.N,x.P)},
$S:599}
C.dFx.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dFy.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKZ.prototype={
$1(d){var w,v=A.R('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a6(d,v," ")
w=A.R("\\s+",!0,!1,!1,!1)
v=A.a6(v,w," ")
w=A.R("\\s+-\\s+",!0,!1,!1,!1)
v=A.a6(v,w," - ")
w=A.R("( - )+",!0,!1,!1,!1)
v=B.b.q(A.a6(v,w," - "))
w=A.R("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a6(v,w,"")},
$S:7}
C.dMA.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dMB.prototype={
$1(d){return d.length!==0},
$S:1}
C.dEn.prototype={
$1(d){return d.a>=this.a},
$S:1526}
C.dEo.prototype={
$1(d){return d.b},
$S:1527}
C.dHB.prototype={
$1(d){return B.b.k(E.ds(d.b+" "+d.d),this.a)},
$S:z+0}
C.dNC.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a4((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+12}
C.dNB.prototype={
$2(d,e){var w=this.a
return J.qd(w.$1(d),w.$1(e))},
$S:z+13}
C.dFU.prototype={
$1(d){return E.ds(d.b)},
$S:z+6}
C.dFV.prototype={
$1(d){return E.ds(d.r)},
$S:z+6}
C.dFH.prototype={
$0(){return C.dy6(this.a)},
$S:z+14}
C.dLe.prototype={
$1(d){return d.toUpperCase()},
$S:7}
C.dO4.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbz(w)}else w=!1
return w},
$S:z+2}
C.dG9.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbz(w)}else w=!1
return w},
$S:z+2}
C.c23.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.p(12),t=this.a
return A.x(A.a([A.aR(A.r(w,A.d(t.c,w,w,w,w,w,Bi.It,B.I,w,w),B.h,w,D.aHp,new A.u(D.d2,w,w,u,w,w,B.k),w,w,w,w,Bl.jM,w,w,w),w,w,w),new A.ac(w,46,A.eO(w,w,w,new C.aVR(t.e,v,w),B.b_),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.av,w,B.d,B.e,0,B.i)},
$S:103}
C.dv6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.al(0,d).gdX()
if(n===0)return
w=e.al(0,d).fq(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bM(new A.v(s+u*p,r+t*p),new A.v(s+u*o,r+t*o),q)
p+=9}},
$S:1528}
C.c8m.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.pY(x.w)
w=w==null?null:w.w.ax
A.qX(v,0.06,B.iP,B.kj,w===!0?B.Z:Af.D1)},
$S:5}
C.c8n.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.c8o.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.c8r.prototype={
$2(d,e){var w=x.dJ
return new A.e6(e,!1,A.hP(d,new A.b1(e,new A.aZ(D.dcs,B.N,w),w.i("b1<bu.T>")),null,!0),null)},
$S:86}
C.c8p.prototype={
$0(){return this.a.aF5(!0)},
$S:0}
C.c8q.prototype={
$0(){return this.a.aF5(!1)},
$S:0}
C.cj_.prototype={
$1(d){return d.length!==0},
$S:1}
C.cj2.prototype={
$2(d,e){var w=null
return A.M(A.a([A.al(d,D.d2,w,w,w,15),A3.iR,A.d(e,w,1,w,w,!1,D.e5U,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w)},
$S:300}
C.cj1.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cj0.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.ciZ.prototype={
$3(d,e,f){return A.fC(A.hG(f,new A.v(0,16*(1-e))),null,e)},
$S:75}
C.cj3.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.p(6)
r=this.a
s=A.de(B.a8,A.r(b5,A.d(r.y,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.Y,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.u(D.de,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.fL,b5,b5,b5),B.h,B.aN)
q=B.l.U(b7-(b8?60:36),120,1e4)
p=A.p(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.de(B.a8,A.d(v,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.aN)
n=x.p
p=A.a([A.r(b5,o,B.h,b5,new A.az(0,q,0,1/0),new A.u(D.d2,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,Bg.a0a,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.e_,new A.B(A6.DA,A.d(A.c3(w,1,b5,A.a3(w).c).a3(0," \xb7 "),b5,b5,b5,b5,b5,D.dYT,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bwG)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d2:D.de
j.push(A.d(i,b5,b5,b5,b5,b5,new A.t(!0,h,b5,b5,b5,b5,12.5,B.q,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(A6.DA,A.bA(b5,b5,b5,A.cs(B.az,m,B.fm,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a7,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.p(24)
m=A.ah(D.d2.j(0.34),1.2)
l=A.a([new A.bw(0,B.ap,D.de.j(0.16),B.h9,26)],x.V)
if(B.b.O(w,"cp_art_"))j=b6+r.w+" do Codigo Penal"
else if(B.b.O(w,"eoab_art_"))j=b6+r.w+" do Estatuto da OAB"
else if(B.b.O(w,"ei_art_"))j=b6+r.w+" do Estatuto da Pessoa Idosa"
else if(B.b.O(w,"cc_art_"))j=b6+r.w+" do Codigo Civil"
else if(B.b.O(w,"cpc_art_"))j=b6+r.w+" do Codigo de Processo Civil"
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
break}i=A.p(17)
if(C.dNY(w)!=null){h=C.dNY(w)
h.toString
h=new A.nS(h,B.cQ,B.w,960,B.jd,b5,b5,A.r(B.w,D.a3s,B.h,b5,b5,b5,b5,b5,D.ayK,b5,b5,b5,b5,b5),D.f9p)}else h=A.r(B.w,D.a3s,B.h,b5,b5,b5,b5,b5,D.ayK,b5,b5,b5,b5,b5)
h=A.dD(i,new Bm.iZ(1.3333333333333333,new A.fX(B.f,!0,h,b5),b5),B.a1,b5)
i=A.p(999)
g=A.ah(D.de,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.al8.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bJ,new A.bW(B.w,b5,b5,new A.b4(new A.az(0,q,0,1/0),A.r(b5,A.bA(b5,b5,b5,A.x(A.a([h,new A.B(F.a0B,A.M(A.a([D.bva,B.iS,D.b6U,B.ad,A.r(B.w,A.d(w,b5,b5,b5,b5,b5,D.aw2,b5,b5,b5),B.h,b5,D.aI8,new A.u(F.jF,b5,g,i,b5,b5,B.k),b5,b5,D.f6u,b5,D.b6b,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.av,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a7,b5),B.h,b5,b5,new A.u(B.f,b5,m,o,l,b5,B.k),b5,b5,D.f5A,b5,B.dP,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bW(B.a8,b5,b5,s,b5),B.bJ,A.x(p,B.av,b5,B.d,B.e,0,B.i),B.d0],n)
s=r.z
q=s instanceof A.ac
if(q){p=r.f
B.c.v(w,A.a([r.bKA(p.length,C.eTQ(A.a5(["ramos",p],x.N,x.z))),B.bJ],n))}if(!q)w.push(s)
else{s=A.bd(14,A.eO(b5,b5,b5,new C.aK8(b5),B.b_),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aI)
a0=k+1
a1=new A.aN(B.V,b5,B.a_,B.h,A.a([new A.B(F.a0x,r.bnZ(m,k,r.bBg(m,k)),b5),new A.dV(0,8,b5,b5,b5,b5,new A.aU(B.F,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.r(B.w,A.d(""+a0,b5,b5,b5,b5,b5,D.aw2,b5,b5,b5),B.h,b5,b5,F.tB,b5,22,b5,b5,b5,b5,b5,22),new A.Ad(new C.aSB(b5),b5,F.atn,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ab(m,B.aw,o).w.ax
if(a3)a1=new C.ax9(new A.Wc(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.Z:Af.D1
a5=a3?0.34:1
a6=a4?B.Z:Al.lh
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.Z:Al.lh
b0=a3?B.l7:B.J
b1=new A.ap(16,16)
if(a2){b2=new A.as(D.aTh,3,B.D,-1)
b3=new A.bq(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c0U:b5
a7.push(new A.dV(0,0,0,0,b5,b5,new A.e0(!0,A.iF(b5,b5,b5,B.aF,new A.u(b0,b5,b3,new A.ay(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.h5(new A.UF(new A.UE(new A.aN(B.V,b5,B.a_,B.h,a7,b5),a5,B.aC,a6,b5,b5),g,B.a8,B.aC,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aN(B.V,b5,B.a_,B.v,A.a([s,A.x(q,B.av,b5,B.d,B.e,0,B.i)],n),b5))}return A.r(b5,A.x(w,B.av,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aJg,b5,b5,D.fd4,b5,new A.O(u,20,t,24),b5,b5,1/0)},
$S:229}
C.dBs.prototype={
$2(d,e){return new A.aV(J.a2(d),e,x.e1)},
$S:221}
C.dFT.prototype={
aXB(d,e,a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a0(d).aD(0,"chave, metadados").a9("user_id",g.a).cc(0,e,!1).bB(500).aF(0,B.fa),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dx(q,x.P),l=A.N(g),g=new A.bi(g,g.gD(g),l.i("bi<b0.E>")),l=l.i("b0.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.q(J.a2(j))
n=i==null?"":i
if(J.aq(n)===0)continue
J.be(p,n)
m=C.ea0(J.w(o,"metadados"))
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$3,v)},
$3(d,e,f){return this.aXB(d,e,f)},
$S:1529}
C.dFR.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.h(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a0("mapas_sugeridos").aD(0,"chave, titulo, subtitulo, categoria, metadados").a9("ativo",!0).cc(0,"ordem",!0).bB(60).aF(0,B.fa),$async$$0)
case 6:r=a0
for(n=J.dx(r,x.P),m=A.N(n),n=new A.bi(n,n.gD(n),m.i("bi<b0.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("b0.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.q(J.a2(h))
p=g==null?"":g
if(J.aq(p)===0)continue
l.push(p)
o=A.H(j,i)
h=J.w(q,"titulo")
h=h==null?null:B.b.q(J.a2(h))
if(h==null)h=""
J.bo(o,"label",h)
h=J.w(q,"categoria")
h=h==null?null:B.b.q(J.a2(h))
if(h==null)h=""
J.bo(o,"categoria",h)
J.ei(o,C.ea0(J.w(q,"metadados")))
k.m(0,p,o)}u=1
w=5
break
case 3:u=2
e=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:28}
C.dFS.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a0("mapas_sobre").aD(0,"titulo, descricao, quando_usar, cor, icone").a9("ativo",!0).cc(0,"ordem",!0).bB(20).aF(0,B.fa),$async$$0)
case 6:r=e
q=J.dx(r,x.P)
q=new A.aa(q,new C.dFP(),A.N(q).i("aa<b0.E,DK>")).bE(0,new C.dFQ())
p=A.G(q,q.$ti.i("J.E"))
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
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:28}
C.dFP.prototype={
$1(d){var w=J.P(d)
return new C.DK(C.dN(w.h(d,"titulo")),C.dN(w.h(d,"descricao")),C.dN(w.h(d,"quando_usar")),C.dN(w.h(d,"cor")),C.dN(w.h(d,"icone")))},
$S:z+15}
C.dFQ.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
C.dGa.prototype={
$0(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a3k("","",2e4),$async$$0)
case 7:r=e
q=C.dXf(r)
if(J.aq(q)===0)$.dBR=null
w=8
return A.b(C.aZ7(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.dBR=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+17}
C.dGJ.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbz(w)}return w},
$S:z+2}
C.dGK.prototype={
$1(d){return d.d},
$S:z+18}
C.dBj.prototype={
$1(d){return A.bQ(d,x.N,x.z)},
$S:45}
C.dBk.prototype={
$1(d){var w=C.edn(d)
w=w==null?null:w.h(0,"item_key")
return J.A(w,this.a)},
$S:15}
C.dyb.prototype={
$1(d){var w=d.r
return w.gbz(w)},
$S:z+2}
C.dFY.prototype={
$0(){var w=0,v=A.l(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aYf(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.e8v.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+19}
C.dDp.prototype={
$1(d){return new C.Lk(this.a,null)},
$S:z+7}
C.d9m.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d8Z.prototype={
$1(d){return A8.Fx},
$S:z+21}
C.d9_.prototype={
$1(d){return D.abD},
$S:z+22}
C.d90.prototype={
$1(d){return D.FA},
$S:z+9}
C.d91.prototype={
$1(d){return D.FA},
$S:z+9}
C.d92.prototype={
$1(d){var w=J.P(d),v=A.G(w.h(d,0),x.m),u=v
J.ei(u,w.h(d,1))
return u},
$S:z+23}
C.d93.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.P(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.H(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.I)(q),++t){v=q[t]
J.bo(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.I)(q),++t){u=q[t]
J.bo(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.eLk(q)
w=r.id=!1
r.ok=(J.bE(r.d)?J.bE(r.e):w)?y.f:null},
$S:0}
C.d94.prototype={
$0(){var w=this.a
w.id=!1
w.ok=y.f},
$S:0}
C.d95.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.d96.prototype={
$1(d){return D.vq},
$S:z+10}
C.d8V.prototype={
$0(){return this.a.k4=this.b.a},
$S:0}
C.d8W.prototype={
$0(){return this.a.k4=!1},
$S:0}
C.d9n.prototype={
$1(d){return d.length!==0},
$S:1}
C.d8X.prototype={
$2(d,e){var w=J.a2(d),v=x.N,u=x.z
v=x.f.b(e)?J.cY(e,v,u):A.H(v,u)
return new A.aV(w,v,x.aw)},
$S:1530}
C.d8Y.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.cl(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.dj(q),q=q.gS(q);q.t();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.G(u,A.N(u).c)
r.w=q
q=A.cl(w.b,v)
q.v(0,s.r)
q=A.kD(q,60,A.N(q).c)
q=A.G(q,A.N(q).i("J.E"))
r.x=q
q=A.c9(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.d8K.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.S(v,new C.d8I(t),A.a3(v).i("S<1>")))
t=w}else{w=u.w
v=A.a3(w).i("S<1>")
t=A.G(new A.S(w,new C.d8J(t),v),v.i("J.E"))}u.w=t},
$S:0}
C.d8I.prototype={
$1(d){return d!==this.a},
$S:1}
C.d8J.prototype={
$1(d){return d!==this.a},
$S:1}
C.d9D.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.S(t,new C.d9C(v),A.a3(t).i("S<1>")))
w.x=A.c3(u,0,A.cx(60,"count",x.S),x.N).bo(0)},
$S:0}
C.d9C.prototype={
$1(d){return d!==this.a},
$S:1}
C.d8t.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.Fy
w.fy=D.yV
if(u==="materias")v=D.vq
else{u=v.r
v=$.dTJ.h(0,u.length!==0?u:v.a)
if(v==null)v=D.vq}w.go=v
w.k1=B.c.gad(v)
w.at="todos"},
$S:0}
C.d8u.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d8v.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.d8w.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d8x.prototype={
$1(d){return D.vq},
$S:z+10}
C.d8y.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.d8z.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d8A.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.d8B.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.aj(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.be(p,new K.Bv(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.d8C.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.da9.prototype={
$0(){var w=this.a
w.fr=null
w.fy=D.yV
w.k1=!1
w.ay=""},
$S:0}
C.daa.prototype={
$0(){var w=this.a
w.dy=null
w.fx=D.Fy
w.fy=D.yV
w.k1=!1
w.ay=""},
$S:0}
C.dab.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.d9X.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.d9Y.prototype={
$0(){var w=this.a,v=A.c9(w.f,x.N,x.m),u=this.b,t=u.d
J.bo(v,t,u)
J.bo(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.d9Z.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.d8D.prototype={
$1(d){return new C.Lk(this.a,null)},
$S:z+7}
C.d8E.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.d9b.prototype={
$1(d){return d.a==="mapa_mental"},
$S:600}
C.d9c.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:600}
C.d9d.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aR(A.r(q,q,B.h,q,q,new A.u(B.f.j(0.18),q,q,A.p(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.K,A.M(A.a([D.b7F,A.b5(q,q,q,q,AR.EA,q,q,new C.d9a(d),q,q,q,"Fechar",q)],p),B.j,q,B.d,B.e,0,q,q),B.a6,o.axD(d,n,0,!0,m.k(0,n.a)),B.K,D.egp,B.X],p)
for(w=A.qx(r.d,0,x.dr),v=J.aj(w.a),w=w.b,u=new A.n7(v,w);u.t();){t=u.c
t=t>=0?new A.Y(w+t,v.gC(v)):A.aF(A.eu())
s=t.b
B.c.v(n,A.a([o.axD(d,s,t.a+1,!1,m.k(0,s.a)),B.X],p))}return A.ch(!0,A.r(q,A.dJ(A.x(n,B.av,q,B.d,B.e,0,B.i),q,B.H,q,q,q,q,!1,B.B),B.h,q,q,D.aJj,q,q,q,B.fM,Bt.Dy,q,q,q),B.W,!1)},
$S:46}
C.d9a.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d8U.prototype={
$0(){A.ad(this.a,!1).aH(this.b.a)
return null},
$S:0}
C.d9F.prototype={
$1(d){var w=null
return A.ch(!0,A.r(w,A.x(A.a([A.r(w,D.buO,B.h,w,w,new A.u(B.bU.j(0.16),w,A.ah(B.bU.j(0.4),1),w,w,w,B.ae),w,58,w,w,w,w,w,58),B.a6,D.enq,B.M,D.ef_,B.bJ,A.cp(AB.axb,w,new C.d9E(d),A.bP(B.bU,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.E,0,B.i),B.h,w,w,D.aJG,w,w,w,B.fM,D.b5j,w,w,w),B.W,!1)},
$S:46}
C.d9E.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dac.prototype={
$2(d,e){if(!d)this.a.aF7()},
$S:250}
C.da_.prototype={
$1(d){var w=null
return A.aR(new A.b4(D.We,d,w),w,w,w)},
$S:329}
C.da0.prototype={
$0(){var w,v=this.a
if(v.id)v=D.deO
else{w=v.ok
v=w!=null&&this.b.length===0?v.a_T(w,v.gbBc()):v.bs_(this.b)}return v},
$S:94}
C.d9G.prototype={
$1(d){return E.ds(d.x)===E.ds(this.a.a)},
$S:z+0}
C.d9H.prototype={
$0(){var w=this.a.a,v=E.ds(w)
return new C.ij("materia:"+A.a6(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+5}
C.d9l.prototype={
$3(d,e,f){return D.aXq},
$S:65}
C.d8L.prototype={
$0(){return this.a.Bd("favoritos")},
$S:0}
C.d8M.prototype={
$0(){return this.a.Bd("recentes")},
$S:0}
C.d8N.prototype={
$0(){return this.a.Bd("sugeridos")},
$S:0}
C.d8O.prototype={
$0(){return this.a.Bd("sobre")},
$S:0}
C.d8Q.prototype={
$1(d){var w=this.a
return w.l(new C.d8P(w,d))},
$S:3}
C.d8P.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.d8R.prototype={
$0(){this.a.cd(0,B.bL)
this.b.$1("")},
$S:0}
C.d9J.prototype={
$2(d,e){return B.U},
$S:12}
C.d9I.prototype={
$2(d,e){return this.a.bgQ(this.b[e],e)},
$S:23}
C.d8T.prototype={
$0(){return this.a.tp(this.b)},
$S:0}
C.d8S.prototype={
$0(){var w=this.b
return this.a.ahu(w.a,w,w.b)},
$S:0}
C.d9g.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cw(t,B.bt)
t=t==null?w:t.gbZ()
return A.nQ(w,B.H,new A.kC(v,10,10,1,68*(t==null?B.aR:t).aV(0,10)/10),new C.d9f(u),11,w,w,B.cY,!0)},
$S:130}
C.d9f.prototype={
$2(d,e){var w,v,u=null,t=D.c1D[e],s=this.a,r=t.a,q=s.a1l(r).length,p=A.p(16),o=A.p(16),n=A.ah(B.f.j(0.1),1),m=A.al(t.b,t.c,u,u,u,20),l=D.Gz.h(0,r)
l.toString
l=A.de(B.a8,A.d(l,u,1,u,u,!1,AW.wo,u,u,u),B.h,B.aN)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aX(!1,B.G,!0,u,A.aA(!1,p,!0,A.r(u,A.M(A.a([m,B.ad,A.Z(A.x(A.a([l,A.d(w,u,1,u,u,u,O.AD,u,u,u)],v),B.n,u,B.al,B.e,0,B.i),1),A.al(B.bY,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(B.x,u,n,o,u,u,B.k),u,u,u,u,Ak.Mx,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.d9e(s,t),u,u,u,u,u,u,u),B.h,B.J,0,u,u,u,u,u,B.S)},
$S:73}
C.d9e.prototype={
$0(){return this.a.Yh(this.b)},
$S:0}
C.d8q.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.d8r.prototype={
$1(d){var w=this
return new A.jQ(new C.d8p(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:71}
C.d8p.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.Dp(new C.d8o(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.ecn(v,u.a)),null,!1,0.9,null,0.9,0.5)},
$S:1532}
C.d8o.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.X,A.r(v,v,B.h,v,v,new A.u(B.f.j(0.28),v,v,A.p(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.B(D.b4v,A.M(A.a([new A.ac(42,42,A.al(u.b,u.c,D.faj,v,v,28),v),B.U,A.Z(A.x(A.a([A.d(t,v,v,v,v,v,V.cI,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.by,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.b5(v,v,v,v,AC.ea,v,D.fcu,new C.d8k(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b4F,w.b.ahv(w.w,"Pesquisar em "+t+"...",new C.d8l(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.Z(t===0?s.a_S("Nenhuma lei nesta categoria com esse termo."):Ai.fU(!0,v,e,new C.d8m(s,u),t,v,D.b4E,v,v,B.B,new C.d8n(),!1),1))
return A.x(r,B.j,v,B.d,B.e,0,B.i)},
$S:1533}
C.d8k.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d8l.prototype={
$1(d){return this.b.$1(new C.d8j(this.a,d))},
$S:3}
C.d8j.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.d8n.prototype={
$2(d,e){return L.fj},
$S:12}
C.d8m.prototype={
$2(d,e){return this.a.bAp(this.b[e],e)},
$S:23}
C.d9r.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.O(w,v+"#")}else w=!1
return w},
$S:z+24}
C.d9t.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ad(v,!1).aH(null)
w.tp(this.b)},
$S:0}
C.d9s.prototype={
$0(){var w=this.b
return this.a.ahu(w.a,w,w.b)},
$S:0}
C.d9o.prototype={
$0(){return this.a.tp(this.b)},
$S:0}
C.d9L.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.nQ(o,B.H,new A.kC(n>=1280?3:2,12,12,1,70),new C.d9K(p.a,w),v,o,o,B.cY,!0)}n=A.p(16)
w=A.ah(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.hV(1,1,o,o,B.f.j(0.1),o))
q.push(s.aEJ(t[r],r))
B.c.v(u,q)}return A.r(o,A.aX(!1,B.G,!0,o,A.x(u,B.j,o,B.d,B.e,0,B.i),B.h,B.x,0,o,o,o,o,o,B.S),B.a1,o,o,new A.u(B.x,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:1534}
C.d9K.prototype={
$2(d,e){var w=null
return A.aX(!1,B.G,!0,A.p(16),this.a.aEJ(this.b[e],e),B.a1,B.x,0,w,w,w,w,w,B.S)},
$S:73}
C.d9j.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.nQ(null,B.H,new A.kC(w,11,11,1,132),new C.d9i(this.a,v,this.c),v.length,null,null,B.cY,!0)},
$S:130}
C.d9i.prototype={
$2(d,e){return this.a.bhX(this.b[e],e,this.c)},
$S:23}
C.d9k.prototype={
$0(){var w=this.a
return w.l(new C.d9h(w))},
$S:0}
C.d9h.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.d99.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbQ2()
return w.$1(this.c)},
$S:0}
C.d98.prototype={
$0(){var w=this.b
return this.a.ahu(w.a,w,w.b)},
$S:0}
C.da4.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+0}
C.da5.prototype={
$0(){return this.a},
$S:z+5}
C.da6.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:z+25}
C.da7.prototype={
$1(d){return E.ds(d.x)===E.ds(this.a.x)},
$S:z+0}
C.da8.prototype={
$0(){return this.a},
$S:z+5}
C.d8g.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.d8h.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.r(w,A.M(A.a([new A.dL(new C.d8f(d),"Voltar",w),B.cf,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e0b,w,w,w)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,w,D.aJ7,w,w,w,w,D.b3Z,w,w,w),s=this.a
return A.by(w,B.L,A.ch(!0,A.x(A.a([t,A.Z(A.dJ(v==="sobre"?s.bO3():s.bAC(v,d),w,B.H,w,D.b40,w,w,!1,B.B),1)],u),B.j,w,B.d,B.e,0,B.i),B.W,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:190}
C.d8f.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d8i.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.d9y.prototype={
$1(d){A.ad(this.b,!1).aH(null)
this.a.tp(d)},
$S:z+26}
C.d97.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ad(u.b,!1).aH(null)
w=2
return A.b(u.a.N6(u.c),$async$$0)
case 2:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.d8s.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.d9V.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ai
break
case"verde":w=B.bu
break
case"violeta":w=B.cG
break
default:w=B.bU
break}return w},
$S:1535}
C.d9W.prototype={
$1(d){var w
switch(d){case"infografico":w=A_.ji
break
case"fluxograma":w=B.ic
break
case"diagrama":w=B.fP
break
default:w=B.fu
break}return w},
$S:1536}
C.da3.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.U(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.x(A.a([q.ahv(q.p2,t,new C.da2(q),q.ay),B.K],s),B.av,r,B.d,B.e,0,B.i)
if(q.k1)q=D.dPn
else if(u&&q.fr==null)q=new G.da(q.bAG(w),r)
else if(u)q=new G.da(q.bAF(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.p(18)
v=A.ah(B.d3,1)
q=new G.da(A.r(r,A.x(A.a([D.bqg,B.z,A.d(w.b,r,r,r,r,r,V.cI,r,r,r),B.e_,A.d(w.d,r,r,r,r,r,A2.Av,r,r,r),B.z,D.emu],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.u(B.x,r,v,q,r,r,B.k),r,r,r,r,B.el,r,r,r),r)}else q=q.bO_(w,p)
return G.nO(r,r,r,r,A.a([new A.ip(new A.O(o,16,o,0),new G.da(t,r),r),new A.ip(new A.O(o,0,o,0),q,r),D.dPr],s))},
$S:z+27}
C.da2.prototype={
$1(d){var w=this.a
return w.l(new C.da1(w,d))},
$S:3}
C.da1.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.d9A.prototype={
$2(d,e){return B.b.ab(d.b.a,e.b.a)},
$S:z+28}
C.d9B.prototype={
$0(){return this.a.Ym(this.b)},
$S:0}
C.d9x.prototype={
$0(){return this.a.Ni(this.b)},
$S:0}
C.d9w.prototype={
$0(){var w=this,v=w.d.a
return w.a.bB9(w.b,w.c,v,v)},
$S:0}
C.d9z.prototype={
$3(d,e,f){return A.hG(f,new A.v(72*(1-e),0))},
$S:184}
C.d9u.prototype={
$0(){var w=this,v=w.d.b
return w.a.bBb(w.b,w.c,v,v,w.e.a)},
$S:0}
C.d9v.prototype={
$0(){var w=this
return w.a.aKq(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.d8F.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bU:B.J,s=A.p(999),r=A.p(999),q=A.al(e,u?B.f:B.a2,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ae(w,w,u?B.f:B.a2,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.p(999),m=E.vf(g)
return A.Z(A.bA(w,!0,w,A.aX(!1,B.G,!0,s,A.aA(!1,r,!0,A.r(B.w,A.de(B.w,A.M(A.a([q,B.aL,p,B.aL,A.r(w,A.d(m,w,w,w,w,w,A.ae(w,w,u?B.f:B.a2,w,w,w,w,w,w,w,w,11,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(o,w,w,n,w,w,B.k),w,w,w,w,AF.yf,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w),B.h,B.aN),B.h,w,Ad.q3,w,w,w,w,w,Bx.MZ,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.d8H(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.S),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a7,w),1)},
$S:1537}
C.d8H.prototype={
$0(){var w=this.a
return w.l(new C.d8G(w,this.b))},
$S:0}
C.d8G.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.d9N.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.ds("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+1}
C.d9O.prototype={
$1(d){return B.c.k(this.a.w,C.U3(this.b,d.b,"artigo"))},
$S:z+1}
C.d9P.prototype={
$1(d){var w=J.w(this.a.ga1L(),C.U3(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.d9Q.prototype={
$1(d){var w=J.w(this.a.ga1L(),C.U3(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.d9R.prototype={
$0(){return this.a.Ym(this.b)},
$S:0}
C.d9S.prototype={
$1(d){return B.b.q(d.c).length!==0},
$S:z+1}
C.d9T.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gam(t)
r=t.length
q=r>1?B.c.a3(B.c.dW(t,0,r-1)," \u203a "):""
r=B.bU.j(0.16)
p=A.p(10)
p=A.r(j,D.bwd,B.h,j,j,new A.u(r,j,A.ah(B.bU.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,Q.mN,j,j,j))
o.push(A.d(s,j,j,j,j,j,B.avv,j,j,j))
o=A.Z(A.x(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.p(999)
l=A.ah(B.d3,1)
return new A.B(D.b5Q,A.M(A.a([p,B.ad,o,B.O,A.r(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,Az.awJ,j,j,j),B.h,j,j,new A.u(n,j,l,m,j,j,B.k),j,j,j,j,B.h5,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.B(D.b2k,k.b.bBf(k.e,g,k.a.a,k.f),j)},
$S:23}
C.d9U.prototype={
$0(){var w=this.a
return w.l(new C.d9M(w))},
$S:0}
C.d9M.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.d9p.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bBa(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.d9q.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dGg(t.d.a),$async$$0)
case 5:s=e
r=A.R("\\s+",!0,!1,!1,!1)
q=B.b.q(A.a6(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Z(q,0,B.m.U(r,0,1800))
w=6
return A.b(s.bO4(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:2}
C.dvU.prototype={
$0(){var w=this.a,v=J.w(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dvS.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dwc.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dwg.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dwh.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dwi.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dwj.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dvT.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dw5.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dw7.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dw6.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.dwf.prototype={
$1(d){return d.length!==0},
$S:1}
C.dwe.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dj(d),w=w.gS(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.fF(t)
if(s.u(t,"aprofundamento")||s.u(t,"aprofundado")||s.u(t,"narrar")||s.u(t,"palavra_chave")||s.u(t,"resumo")||s.u(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.q(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.n(t)
u=B.b.q(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.aj(d);w.t();)this.$1(w.gC(w))},
$S:20}
C.dwb.prototype={
$0(){this.a.Nw()
return null},
$S:0}
C.dw8.prototype={
$0(){var w=this.a
w.ym(w.gair()-1)
return null},
$S:0}
C.dw9.prototype={
$0(){var w=this.a
w.ym(w.gair()+1)
return null},
$S:0}
C.dwa.prototype={
$0(){this.a.R_()
return null},
$S:0}
C.dwk.prototype={
$0(){this.a.OQ(this.b)
return null},
$S:0}
C.dwl.prototype={
$0(){var w=$.rp(),v=this.a,u=v.aLj()
return w.hq(0,Ah.t8(null,null,C.aZu(v.ger()),u))},
$S:0}
C.dwm.prototype={
$0(){return this.a.Pp(this.b,this.c.a[0])},
$S:0}
C.dwn.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dwo.prototype={
$0(){this.a.OQ(this.b)
return null},
$S:0}
C.dw4.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.z)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.U)
o=t+q
p.push(new A.aO(1,B.P,o<w?u.$2(d,o):B.b7,n))
B.c.v(r,p)}s.push(new A.qA(new A.aU(B.F,B.d,B.e,B.av,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.x(l,B.av,n,B.d,B.e,0,B.i)},
$S:103}
C.dw_.prototype={
$1(d){var w,v=this.a,u=v.ger(),t=C.aZu(v.ger()),s=v.vc("ramos"),r=C.dN(v.ger().r.h(0,"personagem")),q=C.dN(v.ger().r.h(0,"selo")),p=v.gail()&&v.r!==-2?v.r:null,o=v.f
switch(v.ger().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.aio(u.f,t,this.b,s,r,q,new C.dw0(v),w,d,p,o,null)},
$S:329}
C.dw0.prototype={
$2(d,e){var w=this.a,v=J.P(e)
return w.aeS(d,C.dN(v.h(e,"titulo")),w.aLm(v.h(e,"itens")),C.dN(v.h(e,"nota")),D.d2,C.Uc(e),C.dMt(e))},
$S:1538}
C.dvX.prototype={
$1(d){var w=A.R("^0(\\s|$)",!0,!1,!1,!1),v=C.dN(J.w(d,"destaque"))
return!w.b.test(v)},
$S:15}
C.dvY.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aCv(w,new C.dvW(u,v,this.c),v.length)},
$S:140}
C.dvW.prototype={
$2(d,e){var w=this.b
return this.a.bhV(d,e+1,C.dN(J.w(w[e],"titulo")),C.dN(J.w(w[e],"texto")),this.c,C.dN(J.w(w[e],"destaque")))},
$S:23}
C.dvZ.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bBh(d,e+1,C.dN(J.w(v[e],"titulo")),w.aLm(J.w(v[e],"itens")),C.dN(J.w(v[e],"nota")),this.c)},
$S:23}
C.dw3.prototype={
$3(d,e,f){return A.fC(A.hG(f,new A.v(0,16*(1-e))),null,e)},
$S:75}
C.dwd.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.aeS(w.b,v,u,w.e,w.f,C.Uc(A.a5(["titulo",v,"itens",u],t,s)),C.dMt(A.a5(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dw2.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ab(d,B.T,x.w).w,q=x.p,p=A.M(A.a([AJ.nS,A.Z(A.aR(A.r(s,s,B.h,s,s,new A.u(D.de.j(0.25),s,s,A.p(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),Bo.vO(B.jD,B.hP,D.fat,new C.dw1(d),A.hM(s,D.de,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.e6U,s,s,s),B.M],q))
o.push(A.d(t.b,s,s,s,s,s,D.e03,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.d(n,s,s,s,s,s,D.e68,s,s,s)],q))
o.push(B.K)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.I)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aU(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.B(Ab.jK,A.r(s,s,B.h,s,s,new A.u(D.d2,s,s,s,s,s,B.ae),s,7,s,s,s,s,s,7),s),AV.pC,new A.aO(1,B.P,A.d(u,s,s,s,s,s,D.dY3,s,s,s),s)],q),s),B.X],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b1_,B.ah,A.d(n,s,s,s,s,s,D.e6J,s,s,s)],q))
return A.ch(!0,A.r(s,new A.b4(new A.az(0,1/0,0,r.a.b*0.88),A.x(A.a([p,B.X,new A.bU(1,B.am,A.dJ(A.x(o,B.av,s,B.d,B.e,0,B.i),s,B.H,s,s,s,s,!1,B.B),s)],q),B.av,s,B.d,B.E,0,B.i),s),B.h,s,s,D.aK0,s,s,s,B.fM,D.b5h,s,s,s),B.W,!1)},
$S:46}
C.dw1.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.dvV.prototype={
$0(){var w=this
return w.a.bmx(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0};(function aliases(){var w=C.aoc.prototype
w.b55=w.p
w=C.apw.prototype
w.b6y=w.p
w=C.apC.prototype
w.b6J=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"eP0","TV",3)
w(C,"eP_","dU6",30)
w(C,"eP1","eID",3)
w(C,"dWg","dN",3)
w(C,"ed7","eyK",31)
v(C,"eP2",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dIv"],32,0)
var r
u(r=C.ah6.prototype,"gbT_","bT0",4)
u(r,"gbIQ","bIR",4)
t(C.aio.prototype,"gbQU","a4g",3)
u(r=C.amw.prototype,"gbBc","Ia",8)
u(r,"gaF6","aF7",4)
t(r,"gbQ2","tp",20)
u(r=C.anS.prototype,"gbbs","YO",8)
s(r,"gbrY",0,0,function(){return{colunas:B.Xc,construir:B.Xc,total:B.Xc}},["$3$colunas$construir$total"],["aCv"],29,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.c0,[C.dAK,C.dCx,C.dDZ,C.dE_,C.dE0,C.dE1,C.dE2,C.dE3,C.dE4,C.dE5,C.dE6,C.dz9,C.dKs,C.dKt,C.dKu,C.dKv,C.dGo,C.dBG,C.dBF,C.dJL,C.dJS,C.dJN,C.dJO,C.dJQ,C.dJR,C.dJP,C.dJM,C.dIo,C.dIp,C.dzP,C.dzF,C.dzG,C.dzz,C.dzH,C.dzN,C.dzK,C.dzy,C.dzw,C.dzL,C.dzM,C.dzE,C.dzJ,C.dzI,C.dzu,C.dzA,C.dzs,C.dzv,C.dzO,C.dzC,C.dzD,C.dzt,C.dzB,C.dMu,C.dFx,C.dFy,C.dKZ,C.dMA,C.dMB,C.dEn,C.dEo,C.dHB,C.dNC,C.dFU,C.dFV,C.dLe,C.dO4,C.dG9,C.c8m,C.cj_,C.ciZ,C.dFT,C.dFP,C.dFQ,C.dGJ,C.dGK,C.dBj,C.dBk,C.dyb,C.dDp,C.d9m,C.d8Z,C.d9_,C.d90,C.d91,C.d92,C.d95,C.d96,C.d9n,C.d8I,C.d8J,C.d9C,C.d8x,C.d8D,C.d9b,C.d9c,C.d9d,C.d9F,C.da_,C.d9G,C.d9l,C.d8Q,C.d8r,C.d8l,C.d9r,C.da4,C.da6,C.da7,C.d8h,C.d9y,C.d8s,C.d9V,C.d9W,C.da2,C.d9z,C.d8F,C.d9N,C.d9O,C.d9P,C.d9Q,C.d9S,C.dwc,C.dwg,C.dw6,C.dwf,C.dwe,C.dw_,C.dvX,C.dw3,C.dw2])
v(A.Q,[C.Hp,C.ayz,C.ij,C.rr,C.iS,C.DK,C.a7S,C.Ay])
v(A.cK,[C.dC7,C.bWh,C.dtd,C.dtc,C.duM,C.dNB,C.c23,C.dv6,C.c8r,C.cj2,C.cj3,C.dBs,C.d8X,C.dac,C.d9J,C.d9I,C.d9g,C.d9f,C.d8p,C.d8o,C.d8n,C.d8m,C.d9L,C.d9K,C.d9j,C.d9i,C.da3,C.d9A,C.d9T,C.dw4,C.dw0,C.dvY,C.dvW,C.dvZ])
v(A.a_,[C.ast,C.aJe,C.aio,C.a1i])
v(A.ck,[C.dzx,C.dE8,C.dE7,C.dFH,C.c8n,C.c8o,C.c8p,C.c8q,C.cj1,C.cj0,C.dFR,C.dFS,C.dGa,C.dFY,C.d93,C.d94,C.d8V,C.d8W,C.d8Y,C.d8K,C.d9D,C.d8t,C.d8u,C.d8v,C.d8w,C.d8y,C.d8z,C.d8A,C.d8B,C.d8C,C.da9,C.daa,C.dab,C.d9X,C.d9Y,C.d9Z,C.d8E,C.d9a,C.d8U,C.d9E,C.da0,C.d9H,C.d8L,C.d8M,C.d8N,C.d8O,C.d8P,C.d8R,C.d8T,C.d8S,C.d9e,C.d8q,C.d8k,C.d8j,C.d9t,C.d9s,C.d9o,C.d9k,C.d9h,C.d99,C.d98,C.da5,C.da8,C.d8g,C.d8f,C.d8i,C.d97,C.da1,C.d9B,C.d9x,C.d9w,C.d9u,C.d9v,C.d8H,C.d8G,C.d9R,C.d9U,C.d9M,C.d9p,C.d9q,C.dvU,C.dvS,C.dwh,C.dwi,C.dwj,C.dvT,C.dw5,C.dw7,C.dwb,C.dw8,C.dw9,C.dwa,C.dwk,C.dwl,C.dwm,C.dwn,C.dwo,C.dwd,C.dw1,C.dvV])
v(A.X,[C.af0,C.an5,C.a_v,C.ah5,C.Kx,C.Lk])
v(A.a7,[C.aoc,C.apw,C.apC,C.ah6,C.amw,C.anS])
u(C.aGS,C.aoc)
u(C.aUQ,C.apw)
u(C.aVp,C.apC)
v(A.kr,[C.aNZ,C.aK8,C.aSB,C.aVR])
u(C.aRm,A.fP)
u(C.aBo,C.aRm)
u(C.ax9,A.cP)
u(C.ahQ,A.wm)
u(C.aDg,A.jN)
u(C.aSW,A.qH)
w(C.aoc,A.er)
w(C.apw,A.er)
w(C.apC,A.er)
w(C.aRm,A.bD)})()
A.bF(b.typeUniverse,JSON.parse('{"ast":{"a_":[],"m":[]},"af0":{"X":[],"m":[]},"an5":{"X":[],"m":[]},"a_v":{"X":[],"m":[]},"ah5":{"X":[],"m":[]},"Lk":{"X":[],"m":[]},"aGS":{"a7":["af0"]},"aUQ":{"a7":["an5"]},"aVp":{"a7":["a_v"]},"aNZ":{"b6":[]},"aK8":{"b6":[]},"aSB":{"b6":[]},"aJe":{"a_":[],"m":[]},"aVR":{"b6":[]},"ah6":{"a7":["ah5"]},"aio":{"a_":[],"m":[]},"Ay":{"bv":[]},"Kx":{"X":[],"m":[]},"amw":{"a7":["Kx"]},"a1i":{"a_":[],"m":[]},"anS":{"a7":["Lk"]},"aBo":{"fP":[],"bD":["fP","t9"],"aw":[],"c6":[],"bD.1":"t9","bD.0":"fP"},"ax9":{"cP":[],"bZ":[],"m":[]},"ahQ":{"av":[],"cR":["av"],"aw":[],"c6":[]},"aDg":{"jN":[],"bZ":[],"m":[]},"aSW":{"dH":[],"dy":[],"D":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.K
return{c:w("fo<F?>"),l:w("a1<c,c>"),M:w("c5<c>"),D:w("Ag"),x:w("kN"),h:w("dy"),E:w("a7S"),eS:w("iK<a7<X>>"),L:w("ij"),I:w("q<rr>"),gF:w("q<Hp>"),V:w("q<bw>"),W:w("q<F>"),cY:w("q<a9<L<iS>>>"),G:w("q<a9<Q?>>"),fG:w("q<a9<~>>"),o:w("q<iK<a7<X>>>"),R:w("q<fM>"),A:w("q<ij>"),F:w("q<DK>"),ef:w("q<L<+(c,o,C,V)>>"),t:w("q<U<c,@>>"),gr:w("q<fj>"),J:w("q<+(c,c)>"),ek:w("q<+(o,c)>"),ar:w("q<+(o,Bv)>"),gP:w("q<+(o,oY)>"),u:w("q<+(c?,rr?)>"),cA:w("q<+(c,o,C,V)>"),dP:w("q<+(c,o,C,o)>"),T:w("q<+(c,c,c,F,ag)>"),hc:w("q<+altura,coluna,pagina,x,yTopo(V,o,o,V,V)>"),g5:w("q<eI>"),s:w("q<c>"),fA:w("q<es>"),Z:w("q<Bv>"),_:w("q<oY>"),B:w("q<iS>"),p:w("q<m>"),fH:w("q<pX>"),f7:w("q<C>"),n:w("q<V>"),X:w("q<o>"),d4:w("q<c?>"),C:w("c8<a7<X>>"),fj:w("L<lv>"),Q:w("L<rr>"),a:w("L<ij>"),fO:w("L<U<c,@>>"),dy:w("L<c>"),v:w("L<iS>"),j:w("L<@>"),e1:w("aV<c,@>"),aw:w("aV<c,U<c,@>>"),dr:w("aV<c,+(c,c,F,ag)>"),P:w("U<c,@>"),f:w("U<@,@>"),b:w("U<c,U<c,@>>"),e:w("aa<c,c>"),cM:w("aa<o,c>"),bY:w("aa<+(o,c),c>"),w:w("d5"),d:w("bH"),K:w("Q"),fu:w("fP"),r:w("wq"),y:w("t9"),g:w("wr"),N:w("c"),dJ:w("aZ<v>"),Y:w("aZ<V>"),O:w("z<c>"),ac:w("z<o>"),m:w("iS"),cc:w("S<c>"),cb:w("S<iS>"),eJ:w("e2<c>"),cQ:w("ahQ"),q:w("ff"),cJ:w("C"),i:w("V"),z:w("@"),S:w("o"),cK:w("Q?"),k:w("fP?(fP)"),U:w("iS?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Vx=new A.eZ(0.5,0)
D.aB1=new A.fo(F.jF,A.K("fo<F>"))
D.aB2=new A.fo(F.jF,x.c)
D.aB4=new A.fo(B.bU,x.c)
D.aGn=new A.ay(B.aA,B.eK,B.eK,B.eK)
D.aGz=new A.ay(B.aA,B.aA,B.ps,B.ps)
D.aGB=new A.ay(B.kR,B.kR,B.aA,B.aA)
D.W0=new A.as(N.j7,1,B.D,-1)
D.d2=new A.F(1,0,0.3568627450980392,1,B.p)
D.aGX=new A.as(D.d2,1.4,B.D,-1)
D.de=new A.F(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aGZ=new A.as(D.de,1.4,B.D,-1)
D.K9=new A.az(26,26,36,36)
D.aHp=new A.az(0,340,0,1/0)
D.aHq=new A.az(36,36,36,36)
D.We=new A.az(0,1400,0,1/0)
D.aI8=new A.az(30,1/0,30,1/0)
D.aTt=new A.F(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aIh=new A.u(D.aTt,null,null,B.eS,null,null,B.k)
D.aVx=new A.F(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aJ7=new A.u(D.aVx,null,I.W9,null,null,null,B.k)
D.aJg=new A.u(B.f,null,null,null,null,null,B.k)
D.aJj=new A.u(B.x,null,U.tx,B.jC,null,null,B.k)
D.WA=new A.u(B.bU,null,null,null,null,null,B.ae)
D.ard=new A.ap(30,30)
D.aGu=new A.ay(D.ard,D.ard,B.aA,B.aA)
D.aJG=new A.u(B.x,null,U.tx,D.aGu,null,null,B.k)
D.aGY=new A.as(D.d2,2,B.D,-1)
D.aHh=new A.bq(D.aGY,B.A,B.A,B.A)
D.aK0=new A.u(B.f,null,D.aHh,B.jC,null,null,B.k)
D.aRK=new A.F(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aRW=new A.F(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aS4=new A.F(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aSp=new A.F(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aSH=new A.F(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aT4=new A.F(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aTh=new A.F(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aTr=new A.F(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aTX=new A.F(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.Ys=new A.F(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aUr=new A.F(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aUy=new A.F(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aUO=new A.F(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aVp=new A.F(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aWl=new A.F(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aWP=new A.F(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aSC=new A.F(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aXq=new A.fX(D.aSC,!0,null,null)
D.aQT=new A.hJ(3,null,null,null,null,B.bU,null,null,null,null)
D.dOw=new A.ac(62,62,D.aQT,null)
D.flb=new C.a1i("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fla=new C.a1i("Estruturando t\xf3picos e conex\xf5es...",null)
D.flc=new C.a1i("Renderizando material visual...",null)
D.chB=w([D.dOw,B.bJ,D.flb,D.fla,D.flc],x.p)
D.aY8=new A.e9(B.B,B.d,B.E,B.j,null,B.i,null,0,D.chB,null)
D.aWU=new A.F(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b1_=new A.hV(null,null,null,null,D.aWU,null)
D.b1y=new A.b2(16e6)
D.b1B=new A.b2(175e4)
D.b20=new A.b2(68e4)
D.b21=new A.b2(76e5)
D.b2k=new A.O(0,0,0,9)
D.b2x=new A.O(0,17,0,17)
D.b3v=new A.O(15,14,15,14)
D.b3Q=new A.O(16,13,16,13)
D.b3Z=new A.O(16,18,16,14)
D.b40=new A.O(16,18,16,40)
D.b4v=new A.O(18,14,10,6)
D.b4z=new A.O(18,16,10,16)
D.b4E=new A.O(18,4,18,32)
D.b4F=new A.O(18,6,18,10)
D.b5h=new A.O(22,10,22,26)
D.b5j=new A.O(22,14,22,26)
D.b5Q=new A.O(2,14,2,10)
D.b5S=new A.O(2,7,2,7)
D.b6b=new A.O(7,5,7,5)
D.b6c=new A.O(7,7,7,7)
D.b6n=new A.O(8,9,8,9)
D.dY8=new A.t(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emH=new A.E("Cena ilustrativa do mapa",null,D.dY8,null,null,null,null,null,null,null,null)
D.b6U=new A.aO(1,B.P,D.emH,null)
D.e8z=new A.E("Escolha o Formato Visual",null,B.is,null,null,null,null,null,null,null,null)
D.b7F=new A.aO(1,B.P,D.e8z,null)
D.e4w=new A.t(!0,B.ey,null,"PlayfairDisplay",null,null,12,null,B.bx,null,null,null,1.25,null,null,null,null,null,null,null,null,null,Z.P8,null,null,null)
D.ej6=new A.E("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.e4w,null,null,null,null,null,null,null,null)
D.b7S=new A.aO(1,B.P,D.ej6,null)
D.em9=new A.E("Mapas, em segundos",null,P.e2,null,null,null,B.y,null,2,null,null)
D.egW=new A.E("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,A0.Ug,null,null,null,B.y,null,2,null,null)
D.cbq=w([D.em9,B.aD,D.egW],x.p)
D.aYe=new A.e9(B.B,B.d,B.e,B.n,null,B.i,null,0,D.cbq,null)
D.b8r=new A.aO(1,B.P,D.aYe,null)
D.abE=w([],x.F)
D.blS=new C.a7S(B.t,B.t,T.vE,B.t,D.abE)
D.blT=new C.Ay("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.blU=new C.Ay("A fun\xe7\xe3o respondeu sem o mapa.")
D.blV=new C.Ay("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.blW=new C.Ay("Entre na sua conta para gerar este mapa.")
D.bmT=new A.ag(58245,"MaterialIcons",!0)
D.a2Z=new A.a4(B.bY,18,D.d2,null,null,null)
D.bqg=new A.a4(B.c9,34,B.du,null,null,null)
D.bnP=new A.ag(61585,"MaterialIcons",!1)
D.br9=new A.a4(D.bnP,26,B.a2,null,null,null)
D.brN=new A.a4(B.fu,27,B.du,null,null,null)
D.bsy=new A.a4(B.d5,16,B.du,null,null,null)
D.aSe=new A.F(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a3s=new A.a4(Ae.me,44,D.aSe,null,null,null)
D.bp5=new A.ag(983516,"MaterialIcons",!1)
D.bu0=new A.a4(D.bp5,20,null,null,null,null)
D.buO=new A.a4(B.h6,29,B.du,null,null,null)
D.bva=new A.a4(Ae.me,17,D.d2,null,null,null)
D.bvj=new A.a4(B.ic,18,X.or,null,null,null)
D.bvV=new A.a4(Bc.yz,null,null,null,null,null)
D.bwd=new A.a4(B.aK,18,B.du,null,null,null)
D.boJ=new A.ag(62575,"MaterialIcons",!0)
D.bwh=new A.a4(D.boJ,18,null,null,null,null)
D.bwu=new A.a4(A9.a2K,20,null,null,null,null)
D.bwG=new A.a4(B.bY,15,D.d2,null,null,null)
D.bxI=new A.a4(A9.a2L,20,null,null,null,null)
D.aS5=new A.F(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.cnp=w([D.aS5,F.jF],x.W)
D.bXU=new A.aY(B.aO,B.b2,B.Q,D.cnp,null,null)
D.aWs=new A.F(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aUM=new A.F(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.cfF=w([D.aWs,D.aUM],x.W)
D.bXZ=new A.aY(B.aO,B.b2,B.Q,D.cfF,null,null)
D.cGY=w([B.du,B.Ci,Ao.Li],x.W)
D.bZa=new A.aY(B.aT,B.b4,B.Q,D.cGY,null,null)
D.aSd=new A.F(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aL0=new A.bw(0,B.ap,D.aSd,B.ha,20)
D.c0U=w([D.aL0],x.V)
D.dD9=new A.aG("constituicoes",B.fs,B.aj)
D.dC8=new A.aG("codigos",B.kz,B.d8)
D.dCn=new A.aG("estatutos",B.bW,B.ai)
D.dCp=new A.aG("leis_penais",B.eA,B.cu)
D.dAL=new A.aG("sumulas",B.dq,B.cG)
D.dB9=new A.aG("oab",B.ch,B.h0)
D.dDr=new A.aG("ordinarias",B.ft,B.oA)
D.dCF=new A.aG("complementares",B.cX,B.f5)
D.dCZ=new A.aG("decretos",B.O9,B.jE)
D.dAy=new A.aG("decretos_leis",B.kA,B.f6)
D.dAm=new A.aG("leis_especiais",B.dQ,B.cn)
D.c1D=w([D.dD9,D.dC8,D.dCn,D.dCp,D.dAL,D.dB9,D.dDr,D.dCF,D.dCZ,D.dAy,D.dAm],A.K("q<+(c,ag,F)>"))
D.dEN=new A.dT(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bU,B.fu])
D.dEV=new A.dT(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ai,A_.ji])
D.dEZ=new A.dT(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bu,B.ic])
D.dFi=new A.dT(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cG,B.fP])
D.ccq=w([D.dEN,D.dEV,D.dEZ,D.dFi],x.T)
D.Ff=w([B.bU,AS.cp,B.ai,B.bu,B.h0,B.jE,B.f6,B.cG],x.W)
D.dxc=new A.Y("Direito Penal","Crime, pena, tipicidade")
D.dvM=new A.Y("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dut=new A.Y("Direito Constitucional","CF/88, direitos fundamentais")
D.dy6=new A.Y("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dvL=new A.Y("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.duO=new A.Y("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dzn=new A.Y("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dyh=new A.Y("Direito do Trabalho","CLT, contrato de trabalho")
D.dz2=new A.Y("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.duT=new A.Y("Direito do Consumidor","CDC, responsabilidade")
D.du7=new A.Y("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dxg=new A.Y("Direito Ambiental","Licenciamento, crimes ambientais")
D.dvz=new A.Y("Direito Eleitoral","Elegibilidade, propaganda")
D.duV=new A.Y("Direito Internacional","Tratados, migra\xe7\xe3o")
D.du2=new A.Y("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dA5=new A.Y("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cgG=w([D.dxc,D.dvM,D.dut,D.dy6,D.dvL,D.duO,D.dzn,D.dyh,D.dz2,D.duT,D.du7,D.dxg,D.dvz,D.duV,D.du2,D.dA5],x.J)
D.dBp=new A.aG("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dCd=new A.aG("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dC4=new A.aG("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dBh=new A.aG("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dBD=new A.aG("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dBq=new A.aG("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dB0=new A.aG("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dCq=new A.aG("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cjH=w([D.dBp,D.dCd,D.dC4,D.dBh,D.dBD,D.dBq,D.dB0,D.dCq],A.K("q<+(c,c,c)>"))
D.cn_=w([". ","; ",": "],x.s)
D.dEU=new A.dT(["JUSTI\xc7A",0.04,0,11,B.du])
D.dF0=new A.dT(["LEI",0.78,0.14,10,F.jF])
D.dEI=new A.dT(["ARTIGO",0.58,0.28,9.5,B.f])
D.dFr=new A.dT(["DOUTRINA",0.1,0.42,9.5,B.du])
D.dEP=new A.dT(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dEH=new A.dT(["CONSTITUI\xc7\xc3O",0.06,0.7,9,F.jF])
D.dF_=new A.dT(["DIREITO",0.72,0.82,10.5,B.du])
D.dFh=new A.dT(["PROCESSO",0.34,0.92,9.5,B.f])
D.coS=w([D.dEU,D.dF0,D.dEI,D.dFr,D.dEP,D.dEH,D.dF_,D.dFh],A.K("q<+(c,V,V,V,F)>"))
D.crC=w([0,0.5],x.n)
D.vq=w([],x.I)
D.abD=w([],x.A)
D.yV=w([],x.Z)
D.Fy=w([],x._)
D.FA=w([],x.B)
D.cMj=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.d6P={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.arr=new A.d0(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.du,B.fu])
D.dE1=new A.d0(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bU,A_.ji])
D.dEj=new A.d0(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.du,B.ic])
D.dEA=new A.d0(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bU,B.fP])
D.pp=new A.a1(D.d6P,[D.arr,D.dE1,D.dEj,D.dEA],A.K("a1<c,+(c,c,F,ag)>"))
D.d7m={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cVv=new A.a1(D.d7m,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.d73={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.Gz=new A.a1(D.d73,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cZm=new A.a1(B.cO,[],A.K("a1<c,iS>"))
D.alD={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.d_4=new A.a1(D.alD,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.al8=new A.a1(D.alD,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.d85={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.d_D=new A.a1(D.d85,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.dcs=new A.v(0,0.04)
D.bwP=new A.a4(B8.yo,6,D.d2,null,null,null)
D.der=new A.B(A5.iG,D.bwP,null)
D.b2N=new A.O(0,70,0,70)
D.aQG=new A.hJ(null,null,null,null,null,B.bU,null,null,null,null)
D.Xv=new A.cV(B.w,null,null,D.aQG,null)
D.deO=new A.B(D.b2N,D.Xv,null)
D.bvI=new A.a4(Bh.qT,24,D.de,null,null,null)
D.Rx=new A.B(AI.Mr,D.bvI,null)
D.b2m=new A.O(0,0,2,0)
D.bqC=new A.a4(A4.em,20,B.du,null,null,null)
D.dfJ=new A.B(D.b2m,D.bqC,null)
D.b65=new A.O(6,0,0,0)
D.dWN=new A.t(!0,W.bC,null,null,null,null,8.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ax3=new A.E("PRONTO",null,D.dWN,null,null,null,null,null,null,null,null)
D.dg1=new A.B(D.b65,D.ax3,null)
D.bsF=new A.a4(B.ic,27,B.bU,null,null,null)
D.dg7=new A.B(A5.iG,D.bsF,null)
D.cil=w([B.qp,B.u2,B.J],x.W)
D.bZ5=new A.aY(B.a8,B.aB,B.Q,D.cil,B.dy,null)
D.aK_=new A.u(null,null,null,null,null,D.bZ5,B.k)
D.b_C=new A.co(D.aK_,B.aG,null,null)
D.drS=new A.dV(0,0,0,0,null,null,D.b_C,null)
D.fn1=new C.an5(null)
D.fai=new A.z("mapas-termos-juridicos-subindo",x.O)
D.ds_=new A.dV(0,0,0,0,null,null,D.fn1,D.fai)
D.aLp=new A.pg(!1,!1,B.bU,!1,90,!0,!0,null)
D.dGj=new A.dI(D.aLp,null)
D.dsr=new A.dV(0,0,0,0,null,null,D.dGj,null)
D.bvh=new A.a4(F.bn_,11,D.de,null,null,null)
D.e4I=new A.t(!0,D.de,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efs=new A.E("Aten\xe7\xe3o!",null,D.e4I,null,null,null,null,null,null,null,null)
D.clg=w([D.bvh,Ba.SR,D.efs],x.p)
D.dIt=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.clg,null)
D.d7P={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dKG=new A.c5(D.d7P,4,x.M)
D.d9o={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dLg=new A.c5(D.d9o,9,x.M)
D.d72={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dLM=new A.c5(D.d72,9,x.M)
D.SN=new A.ao(0,52)
D.dNW=new A.ao(76,48)
D.dfN=new A.B(Ar.oP,D.Xv,null)
D.dPn=new G.da(D.dfN,null)
D.dPr=new G.da(AM.zZ,null)
D.ebP=new A.E("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dPB=new A.ef(D.ebP,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.efj=new A.E("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dPG=new A.ef(D.efj,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dUS=new A.t(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWd=new A.t(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWU=new A.t(!0,B.eX,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXc=new A.t(!0,D.d2,null,null,null,null,22,B.ao,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ld=new A.F(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.avo=new A.t(!0,D.Ld,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXB=new A.t(!0,B.f,null,null,null,null,13.5,B.Y,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,Z.P8,null,null,null)
D.dY3=new A.t(!0,B.x,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYT=new A.t(!0,D.de,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZw=new A.t(!0,D.de,null,null,null,null,16,B.ao,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_t=new A.t(!0,B.x,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e03=new A.t(!0,D.de,null,null,null,null,19,B.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0b=new A.t(!0,B.f,null,null,null,null,17,B.ao,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0t=new A.t(!0,D.de,null,null,null,null,14,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avV=new A.t(!0,D.d2,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0L=new A.t(!0,D.d2,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw2=new A.t(!0,D.de,null,null,null,null,12,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1L=new A.t(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1U=new A.t(!0,D.Ld,null,null,null,null,13.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awb=new A.t(!0,B.j6,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e29=new A.t(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2v=new A.t(!0,null,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2F=new A.t(!0,B.x,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2G=new A.t(!0,X.or,null,null,null,null,10,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e35=new A.t(!0,B.du,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3X=new A.t(!0,B.j6,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4h=new A.t(!0,B.f,null,null,null,null,12.5,B.q,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e51=new A.t(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5b=new A.t(!0,B.x,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5E=new A.t(!0,D.d2,null,null,null,null,26,B.e7,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awP=new A.t(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5U=new A.t(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5Y=new A.t(!0,X.or,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e60=new A.t(!0,D.Ld,null,null,null,null,12.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e68=new A.t(!0,B.x,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6z=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.vz,null,null,null)
D.e6J=new A.t(!0,D.de,null,null,null,null,13,null,B.bx,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6U=new A.t(!0,D.d2,null,null,null,null,26,B.e7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUT=new A.F(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.e74=new A.t(!0,D.aUT,null,null,null,null,9,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ean=new A.E("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,O.TT,null,null,null,null,null,null,null,null)
D.eeC=new A.E("Mapas, em segundos",null,A0.TV,B.I,null,null,B.y,null,2,null,null)
D.ef_=new A.E("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,Av.IM,B.I,null,null,null,null,null,null,null)
D.egc=new A.E("Sim",null,B.k_,null,null,null,null,null,null,null,null)
D.e0_=new A.t(!0,B.a2,null,null,null,null,12,B.Y,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egp=new A.E("Outros formatos",null,D.e0_,null,null,null,null,null,null,null,null)
D.e1h=new A.t(!0,B.a2,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehC=new A.E("QUANDO USAR",null,D.e1h,null,null,null,null,null,null,null,null)
D.eif=new A.E("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.e_n=new A.t(!0,W.bC,null,null,null,null,9,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej1=new A.E("PRONTO",null,D.e_n,null,null,null,null,null,null,null,null)
D.ejF=new A.E("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.e4t=new A.t(!0,B.f,null,null,null,null,20,B.ao,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekU=new A.E("Guia de Esbo\xe7os Visuais",null,D.e4t,null,null,null,null,null,null,null,null)
D.emu=new A.E("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.awb,null,null,null,null,null,null,null,null)
D.enq=new A.E("Mapas Mentais Premium",null,V.cI,null,null,null,null,null,null,null,null)
D.eo3=new A.E("N\xe3o",null,B.bi,null,null,null,null,null,null,null,null)
D.f4e=new A.z("mapas-atalhos-fora-capa",x.O)
D.f4g=new A.z("mapas-artigos-mostrar-mais",x.O)
D.ayE=new A.z("player-narracao-alternar",x.O)
D.f5A=new A.z("moldura-foto-mapa",x.O)
D.f5Q=new A.z("mapas-concluir",x.O)
D.f6u=new A.z("selo-personagem-mapa",x.O)
D.f6z=new A.z("copiar-mapa-topo",x.O)
D.f6Q=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.f6R=new A.z("mapas-capa",x.O)
D.f7f=new A.z("mapas-capa-quantidade",x.O)
D.ayK=new A.z("personagem-mapa-sem-imagem",x.O)
D.f7C=new A.z("mapas-lei-progresso-rotulo",x.O)
D.f8m=new A.z("resumo-mapa-uma-linha",x.O)
D.f9i=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.f9p=new A.z("imagem-personagem-mapa",x.O)
D.faj=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fat=new A.z("fechar-detalhe-ramo",x.O)
D.fbU=new A.z("player-narracao-mapa",x.O)
D.fcu=new A.z("mapas-explorar-fechar",x.O)
D.fd4=new A.z("folha-mapa-pdf-v2",x.O)
D.fd7=new A.z("menu-flutuante-mapa",x.O)
D.fdw=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.dTJ=A.H(x.N,x.Q)
$.dTR=A.H(x.N,A.K("a9<L<rr>>"))
$.dBR=null
$.e8v=A.H(x.N,A.K("a9<iS?>"))})()};
(a=>{a["VV3RaihKOPcB7/q0yJAfwwx3rik="]=a.current})($__dart_deferred_initializers__);