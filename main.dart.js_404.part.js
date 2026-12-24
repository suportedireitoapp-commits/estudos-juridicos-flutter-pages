((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,As,At,P,Au,Av,Aw,A2,Ax,Ay,Az,AA,AB,AC,AD,AE,AF,AG,W,AH,AI,AJ,AK,AL,AM,A3,AN,AO,AP,AQ,A4,AR,A5,R,AS,S,A6,Q,AT,AU,AV,AW,X,H,T,L,AX,AY,Y,A7,AZ,A8,G,B_,B0,Z,B1,B2,B3,M,B4,A_,A9,B5,C={
TK(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
aYv(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return K.bk
w=J.fv(v,x.f)
w=A.f3(w,new C.dzm(),w.$ti.i("K.E"),x.P)
w=A.G(w,A.N(w).i("K.E"))
return w},
dTm(d){var w
if(!x.j.b(d))return B.r
w=J.bC(d,C.eNe(),x.N).bE(0,new C.dB9())
w=A.G(w,w.$ti.i("K.E"))
return w},
e9_(d){var w,v,u,t,s=A.au(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.I)(d),++v){u=B.b.q(d[v])
if(u.length===0)continue
t=A.V("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.q(A.a7(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
aq8(d,e,f){var w=x.N,v=x.z
return A.a5(["titulo",d,"palavra_chave",C.U2(A.a5(["titulo",d],w,v)),"resumo",f,"itens",C.e9_(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dSt(d){var w=C.TK(J.w(d,"titulo")),v=A.V("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.q(A.a7(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
e9B(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aYv(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aP(c8,new C.dCw()))return c9
w=A.a_(c8)
v=new A.aa(c8,new C.dCx(),w.i("aa<1,c>")).bE(0,new C.dCy())
u=A.G(v,v.$ti.i("K.E"))
v=w.i("eL<1,c>")
t=v.i("R<K.E>")
s=A.G(new A.R(new A.eL(new A.R(c8,new C.dCz(),w.i("R<1>")),new C.dCA(),v),new C.dCB(),t),t.i("K.E"))
r=B.b.q(B.c.gN(C.TK(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.TK(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.P(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aYv(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.I)(m),++k){j=m[k]
i=J.P(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.q(J.a3(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.q(J.a3(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.q(J.a3(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.V("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a3(h," \u2014 "))}if(n.length!==0)p.push(C.aq8("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.P(d)
a1=C.TK(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aYv(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.I)(l),++k){a2=l[k]
h=J.P(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.q(J.a3(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.q(J.a3(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.q(J.a3(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.q(J.a3(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a3(h," "))}a8=C.TK(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.aq8("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aYv(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.I)(t),++k){b1=t[k]
l=J.P(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.q(J.a3(i))
if(f==null)f=""
b2=C.dTm(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.q(J.a3(l))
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
f=l==null?c4:B.b.q(J.a3(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.q(J.a3(l))
if(l==null)l=""
i=A.V("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.q(A.a7(l.toLowerCase(),i," "))
if(!A.dp(b8,"nao confunda",0))l=A.dp(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.dTm(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.I)(m),++b9){c0=m[b9]
c1=B.b.ck(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.q(B.b.Z(c0,0,c1)))}}t=C.e9_(b6)
c2=A.c3(t,0,A.cw(8,"count",x.S),A.a_(t).c).bm(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.I)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.aq8("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a3(s," \u2192 ")+".")
for(t=B.c.gS(c8),m=new A.j9(t,new C.dCC());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.q(J.a3(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aP(u,new C.dCD()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aP(u,new C.dCE()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kL(c8,C.eNd())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.aq8("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.ca(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
eS2(d){var w,v,u,t,s,r
for(w=C.aYv(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=J.P(s)
u+=1+C.dTm(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.q(J.a3(r))
if((r==null?"":r).length!==0)++u}return u},
dzm:function dzm(){},
dB9:function dB9(){},
dCw:function dCw(){},
dCx:function dCx(){},
dCy:function dCy(){},
dCz:function dCz(){},
dCA:function dCA(){},
dCB:function dCB(){},
dCC:function dCC(){},
dCD:function dCD(){},
dCE:function dCE(){},
dTA(d,e){var w,v=B.b.ck(d,"#tema-")
if(v<0)return null
w=B.b.q(B.b.aC(d,v+6))
if(w.length===0)return null
return A.rm("mapas/narracao/"+w+"-b"+B.b.aM(B.m.n(e+1),2,"0")+".mp3")},
eGZ(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
e7G(d){var w=A.V("\\s+",!0,!1,!1,!1),v=B.b.q(A.a7(d,w," "))
if(v.length===0)return""
v=A.a7(v,"\xa7","par\xe1grafo ")
v=A.a7(v,"\u203a",", ")
w=A.V("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eGo(d){var w=new A.jH(d)
return w.cf(w,0,new C.dAK())},
eBy(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a4(Math.abs(f),8)]},
eGX(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a4(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a4(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a4(Math.abs(f+e*3),8)]},
eEO(d,e,f){var w,v,u=C.e7G(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a4(Math.abs(f+e*5),8)]
v=B.b.cL(w,":")?u:u[0].toLowerCase()+B.b.aC(u,1)
return w+" "+v},
eFM(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a4(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a4(Math.abs(f+e*13),5)]},
eDp(d,e,f){var w=new A.R(e,new C.dxO(),A.a_(e).i("R<1>")).a3(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a4(Math.abs(f),4)]},
eNy(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.q(B.b.cI(a9,A.V("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.aa(A.a(a6.split("\n"),a3),new C.dIZ(),x.e).bE(0,new C.dJ_()),a5=A.G(a4,a4.$ti.i("K.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.c3(a5,1,a0,A.a_(a5).c).a3(0,", "):B.c.gN(a5)
v=C.eGo(a2)
C.eBy(a2,w,v)
u=A.a([new C.Hj(-1,"Abertura",C.dTA(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.A(J.w(a8[t],"narrar"),!1)&&!J.A(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.P(o)
m=n.h(o,a1)
l=m==null?a0:B.b.q(J.a3(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bC(k,C.eNf(),q).bE(0,new C.dJ0())
j=A.G(m,m.$ti.i("K.E"))}else j=B.r
n=n.h(o,"nota")
i=n==null?a0:B.b.q(J.a3(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.q(J.a3(n))
g=n==null?"":n}else g=a0
f=A.a([C.eGX(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.eEO(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a4(Math.abs(v+p*7),6)]+" "+C.e7G(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a4(Math.abs(v+p*11),8)])
f.push(C.eFM(g,p,v))
new A.R(f,new C.dJ1(),s).a3(0," ")
u.push(new C.Hj(t,l,C.dTA(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.I)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.q(J.a3(q))
a3.push(q==null?"":q)}C.eDp(a2,a3,v)
u.push(new C.Hj(s,"Fechamento",C.dTA(a7,a4.length)))
return u},
Hj:function Hj(d,e,f){this.a=d
this.b=e
this.d=f},
dAK:function dAK(){},
dxO:function dxO(){},
dIZ:function dIZ(){},
dJ_:function dJ_(){},
dJ0:function dJ0(){},
dJ1:function dJ1(){},
ayx:function ayx(d){this.a=d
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
e9i(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
ea_(d){var w=new A.aa(A.a(d.toLowerCase().split(""),x.s),new C.dEU(),x.e).hQ(0),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.q(A.a7(w,v," "))},
eFs(d,e){var w=new C.dAi(),v=x.s,u=new A.aa(A.a(e.split(" "),v),w,x.e).dd(0)
return B.c.cH(A.a(d.split(" "),v),new C.dAh(u,w))},
U2(d){var w=J.P(d),v=C.e9i(w.h(d,"titulo")),u=A.V(", parte \\d+$",!0,!1,!1,!1),t=C.ea_(B.b.q(A.a7(v,u,""))),s=D.d0d.h(0,t),r=C.e9i(w.h(d,"palavra_chave")),q=C.ea_(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.eFs(q,t)
if(w)return r
if(s!=null)return s
return""},
dEU:function dEU(){},
dAi:function dAi(){},
dAh:function dAh(d,e){this.a=d
this.b=e},
eIG(d){var w,v,u,t=D.d_F.h(0,d)
if(t!=null)return t
w=A.V("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bp(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a7(v,"_","-")+".jpg"},
dMp(d){var w=C.eIG(d)
return w==null?null:A.rm(w)},
eQS(d,e){var w,v,u=B.b.q(e)
if(u.length!==0)return u
w=D.alp.h(0,d)
if(w!=null)return w
v=A.V("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bp(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a7(u,"_","-").toUpperCase()},
eKk(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aPX(r,q)}if(u===218)return p
w+=2+s}return p},
dSU(d){var w,v=A.a7(d,"\u203a",">")
v=A.a7(v,"\xb7","-")
v=A.a7(v,"\u2014","-")
v=A.a7(v,"\u2013","-")
v=A.a7(v,"\u2192","->")
v=A.a7(v,"\u201c",'"')
v=A.a7(v,"\u201d",'"')
v=A.a7(v,"\u2018","'")
v=A.a7(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a7(v,w,"")},
a33(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dSU(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=B.b.dB(B.b.q(w[u]),A.V("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eDf(d){var w=C.dSU(d)
w=A.a7(w,"\\","\\\\")
w=A.a7(w,"(","\\(")
return A.a7(w,")","\\)")},
eMY(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dIh(e),a0=new C.dIo(),a1=new C.dIj(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.aq(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a7(v,"\n"," - "),14,!0,14,64)
u=new C.dIl(a0,d,new C.dIm(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a_(t).i("R<1>")
q=A.G(new A.R(t,new C.dIi(a0),s),s.i("K.E"))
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
eLA(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dKU.k(0,a7))return C.eDH(a5,a6,a7,a8,a9,b0)
w=C.eMY(a5,a6,a7,a9,b0)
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
k.push("<< /Type /Pages /Kids ["+new A.aa(s,new C.dGU(),x.cM).a3(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.et("")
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
d=C.dSU(o)
d=A.a7(d,"\\","\\\\")
d=A.a7(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a7(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fm.bF(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.C6($.x7())
a1=new C.dGV(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.I)(a2),++q)a1.$1(B.b.aM(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.pW()},
eDH(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dyt(),g2=new C.dyj(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.aj(g2.$1("cards")),u=new A.j9(v,new C.dyd(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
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
h=v?null:C.eKk(g6)
g=!v&&h!=null&&C.dMp(j)!=null
f=new C.dyl()
e=new C.dyr(f)
d=new C.dyo(f)
a0=new C.dyc(f)
a1=new A.et("")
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
a3=new C.dya(g0,a0,f)
a4=new C.dyp(g0,d,e)
a5=new C.dyq(g0,f,a4)
a6=new C.dyi(g0,f)
a7=new C.dyb(a6,648,445)
a8=new C.dyn(g0,a0,f,a6)
a9=new C.dym(g0,a0,a6)
b0=new C.dy8(g0,f,a0)
b1=new C.dye(g0,f,a6)
b2=new C.dy6(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.eQS(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dy9(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dys()
c3=new C.dyg(g1)
c4=new C.dy7(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.I)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aQP([c9,c8,c7,44+c8*391,c6]))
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
d6=C.U2(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a33(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7)for(p=C.a33("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.I)(p),++d9){e0=p[d9]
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
for(t=C.a33(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.I)(t),++b7){e0=t[b7]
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
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fm.bF(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.jV.cs(0,g6)+"\nendstream")
e7=new A.C6($.x7())
e8=new C.dyf(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.I)(e9),++b7)e8.$1(B.b.aM(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.pW()},
dIh:function dIh(d){this.a=d},
dIo:function dIo(){},
dIj:function dIj(d){this.a=d},
dIk:function dIk(){},
dIm:function dIm(d){this.a=d},
dIn:function dIn(){},
dIl:function dIl(d,e,f){this.a=d
this.b=e
this.c=f},
dIi:function dIi(d){this.a=d},
dGU:function dGU(){},
dGV:function dGV(d){this.a=d},
dyt:function dyt(){},
dyj:function dyj(d){this.a=d},
dyk:function dyk(){},
dyd:function dyd(d){this.a=d},
dyl:function dyl(){},
dyr:function dyr(d){this.a=d},
dyo:function dyo(d){this.a=d},
dyc:function dyc(d){this.a=d},
dya:function dya(d,e,f){this.a=d
this.b=e
this.c=f},
dyp:function dyp(d,e,f){this.a=d
this.b=e
this.c=f},
dyq:function dyq(d,e,f){this.a=d
this.b=e
this.c=f},
dyi:function dyi(d,e){this.a=d
this.b=e},
dyb:function dyb(d,e,f){this.a=d
this.b=e
this.c=f},
dyn:function dyn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dym:function dym(d,e,f){this.a=d
this.b=e
this.c=f},
dy8:function dy8(d,e,f){this.a=d
this.b=e
this.c=f},
dye:function dye(d,e,f){this.a=d
this.b=e
this.c=f},
dy6:function dy6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dy9:function dy9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dys:function dys(){},
dyg:function dyg(d){this.a=d},
dyh:function dyh(){},
dy7:function dy7(d,e){this.a=d
this.b=e},
dyf:function dyf(d){this.a=d},
dN(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
dKY(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.P(d),l=C.dN(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dN(m.h(d,"titulo"))
v=A.V(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.q(A.a7(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.bC(u,C.dUA(),x.N).bE(0,new C.dKZ())
t=A.G(m,m.$ti.i("K.E"))}else t=B.r
if(t.length===0)return n
m=B.c.gN(t)
w=A.V("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a7(m,w,"")
w=A.V("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.q(A.a7(m,w,""))
for(r=0;r<3;++r){q=B.b.ck(s,D.cnH[r])
if(q>=35&&q<=118){p=B.b.q(B.b.Z(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dB(s,A.V("\\s+",!0,!1,!1,!1))
s=A.c3(m,0,A.cw(16,"count",x.S),A.a_(m).c).a3(0," ")
m=A.V("[,;:]+$",!0,!1,!1,!1)
s=A.a7(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aC(s,1)
return B.b.cL(o,".")?o:o+"."},
ex6(d){return C.dQT(d)},
dQT(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.H(l,k),i=J.P(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cZ(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.U.bA(0,h,null)
if(g.b(w))j=J.cZ(w,l,k)}catch(t){v=A.a2(t)
u=A.am(t)}l=C.dN(i.h(d,"id"))
k=C.dN(i.h(d,"tipo")).length===0?"mapa_mental":C.dN(i.h(d,"tipo"))
g=C.dN(i.h(d,"categoria"))
s=C.dN(i.h(d,"item_key"))
r=C.dN(i.h(d,"item_label"))
q=C.dN(i.h(d,n)).length===0?C.dN(J.w(j,n)):C.dN(i.h(d,n))
p=j
o=C.dN(i.h(d,m)).length===0?C.dN(J.w(j,m)):C.dN(i.h(d,m))
return new C.iW(l,k,g,s,r,q,p,o,N.a3p(i.h(d,"views")))},
aZ4(d){var w,v,u,t,s,r=A.H(x.N,x.b)
for(w=J.cX(d),v=w.gS(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bm(r.bo(0,u.d,new C.dCG()),t,u.r)}v=A.a([],x.B)
for(w=w.gS(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aPq(C.e9B(t,s==null?U.vv:s)))}else v.push(u)}return v},
aZ5(d){var w=0,v=A.l(x.v),u,t,s,r,q,p,o,n,m
var $async$aZ5=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=A.H(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bm(m.bo(0,r.d,new C.dCF()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=U.vv
n=r.aPq(C.e9B(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fT(B.a1,null,q),$async$aZ5)
case 8:o=0
case 7:case 4:d.length===t||(0,A.I)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aZ5,v)},
dUw(d){var w=B.b.cI(B.b.q(d),A.V("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.q(B.b.cI(B.b.cI(B.b.cI(w,A.V("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.V("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.V("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
TT(d,e,f){var w,v,u=B.b.cI(B.b.q(e),A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.ds(u)
return d.a+"#"+w+"-"+A.a7(v," ","-")},
aZr(d){var w,v=B.b.dB(d.e,A.V("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.aa(v,new C.dE3(),A.a_(v).i("aa<1,c>")).bE(0,new C.dE4())
w=A.G(v,v.$ti.i("K.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a3(w," \u203a ")},
eNJ(d,e){var w,v,u,t,s=new C.dJv(),r=D.pg.h(0,B.b.q(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aZr(d)
v=s.$1(A.a7(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cL(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.Fn(B.b.Z(v,0,180-t.length))+t}return v+".pdf"},
e9F(d){var w,v=B.b.q(d.b)
if(v.length!==0){w=A.V("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.V("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
ebG(d){var w=E.ds(B.b.q(d))
if(B.b.O(w,"parte"))return 0
if(B.b.O(w,"livro"))return 1
if(B.b.O(w,"titulo"))return 2
if(B.b.O(w,"capitulo"))return 3
if(B.b.O(w,"subsecao"))return 5
if(B.b.O(w,"secao"))return 4
if(B.b.O(w,"anexo"))return 0
return null},
eFr(d,e){var w,v,u=d.toUpperCase()
if(D.dLs.k(0,u))return u
w=A.V("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dLY.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aC(v,1)},
e9j(d){var w,v=B.b.dB(B.b.q(d),A.V("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eFr(v[w],w===0))
return B.c.a3(u," ")},
eQL(d){var w,v,u,t=d.b,s=C.e9j(B.b.q(t)),r=B.b.q(d.d)
if(r.length===0){w=new A.aa(A.a(d.c.split("\n"),x.s),new C.dL4(),x.e).bE(0,new C.dL5())
v=A.G(w,w.$ti.i("K.E"))
if(v.length>1)r=B.c.a3(B.c.fg(v,1)," ")}w=A.V("\\s+",!0,!1,!1,!1)
r=B.b.q(A.a7(r,w," "))
if(r.length===0||E.ds(r)===E.ds(t))return s
u=r===r.toUpperCase()?C.e9j(r):r
return s+" \xb7 "+u},
eHY(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=s.b
q=C.ebG(r)
if(q!=null&&!C.e9F(s)){u&1&&A.bM(p,16)
B.c.aiS(p,new C.dCW(q),!0)
p.push(new A.X(q,C.eQL(s)))
continue}if(!C.e9F(s))continue
o.push(s.f.length!==0?s:new C.rr(s.a,r,s.c,s.d,s.e,new A.aa(p,new C.dCX(),v).a3(0," \u203a "),s.r))}return o},
eaJ(d,e){var w,v=E.ds(e)
if(v.length===0)return d
w=A.a_(d).i("R<1>")
w=A.G(new A.R(d,new C.dG6(v),w),w.i("K.E"))
return w},
eRz(d,e){var w=A.G(d,x.L)
B.c.b9(w,new C.dM5(new C.dM6(A.d9(e))))
return A.c3(w,0,A.cw(15,"count",x.S),A.a_(w).c).bm(0)},
Mc(){var w,v
try{w=$.b1().b
w===$&&A.f()
return w}catch(v){return null}},
e9Z(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.O(f,"Estatuto"))return"estatutos"
if(B.S4.k(0,e))return"leis_penais"
w=A.V("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.O(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.O(d,"Decreto"))return"decretos"
if(B.S6.k(0,e))return"leis_especiais"
return"ordinarias"},
aZz(){var w=0,v=A.l(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aZz=A.h(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.V_("mapas/leis_catalogo_reserva.json"),$async$aZz)
case 3:b2=b7
b3=b2==null||b2.length===0?K.bk:J.dt(x.j.a(B.U.bA(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.aj(b3);f.t();){e=f.gC(f)
d=J.P(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a3(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.q(J.a3(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.q(J.a3(a3))
a4=C.e9Z(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a3(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.q(J.a3(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.q(J.a3(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.q(J.a3(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.q(J.a3(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.q(J.a3(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.q(J.a3(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.q(J.a3(e))
if(e==null)e=""
J.bi(b4,new C.ik("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Mc()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a0("vade_mecum_leis").aD(0,"id, nome, slug").cb(0,"nome",!0).bD(500).aL(0,B.bj),$async$aZz)
case 10:q=b7
f=x.N
e=x.P
p=A.H(f,e)
o=A.H(f,e)
for(f=J.dt(q,e),d=A.N(f),f=new A.b0(f,f.gD(f),d.i("b0<aU.E>")),d=d.i("aU.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.q(J.a3(a0))
J.bm(p,E.ds(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.q(J.a3(a0))
J.bm(o,E.ds(a0==null?"":a0),n)}for(m=0;m<J.aq(b4);++m){n=J.w(p,E.ds(J.w(b4,m).r))
l=n==null?J.w(o,E.ds(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
J.bm(b4,f,new C.ik(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.aa(f,new C.dEp(),A.a_(f).i("aa<1,c>")).dd(0)
f=b4
j=new A.aa(f,new C.dEq(),A.a_(f).i("aa<1,c>")).dd(0)
for(f=J.dt(q,e),e=A.N(f),f=new A.b0(f,f.gD(f),e.i("b0<aU.E>")),e=e.i("aU.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.q(J.a3(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a3(d))
if((d==null?"":d).length===0){d=E.ds(h)
b0=A.a7(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a3(d))
b0=d==null?"":d}g=b0
if(J.aq(h)===0||J.mk(k,E.ds(h))||J.mk(j,E.ds(g)))continue
J.bi(k,E.ds(h))
J.bi(j,E.ds(g))
d=A.n(g)
a0=A.n(h)
a1=C.e9Z("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.q(J.a3(a2))
if(a2==null)a2=""
J.bi(b4,new C.ik("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.k($async$aZz,v)},
eS6(d){var w,v=A.V("\\s+",!0,!1,!1,!1),u=B.b.cI(B.b.q(A.a7(d,v," ")),A.V("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.V("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.q(B.b.cI(A.a7(u,v,""),A.V("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.V("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bp(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aZw(d){return C.eIP(d)},
eIP(d){var w=0,v=A.l(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aZw=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dS5.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dSd.bo(0,m,new C.dEd(d))
t=3
w=6
return A.b(q,$async$aZw)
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
p=$.dSd.h(0,m)
o=q
if(p==null?o==null:p===o)$.dSd.H(0,m)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZw,v)},
dwL(d){var w=0,v=A.l(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dwL=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.q(g)
e=A.V("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.vh
w=1
break}w=3
return A.b(Ac.a3h(d.b,f,d.w),$async$dwL)
case 3:t=a1
s=A.a([],x.I)
for(e=J.P(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.P(p)
n=o.h(p,"texto")
m=n==null?null:B.b.q(J.a3(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.q(J.a3(n))
l=C.eNM(n==null?"":n,m)
n=C.ebG(l)==null
k=A.V("^\\d",!0,!1,!1,!1)
if(!k.b.test(l)&&n||m.length===0)continue
n=o.h(p,"id")
n=n==null?null:B.b.q(J.a3(n))
if((n==null?"":n).length===0)n=r+l
else{n=o.h(p,"id")
n=n==null?null:B.b.q(J.a3(n))
if(n==null)n=""}k=o.h(p,"epigrafe")
k=k==null?null:B.b.q(J.a3(k))
if(k==null)k=""
j=N.a3p(o.h(p,"ordem"))===0?q:N.a3p(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.q(J.a3(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.q(J.a3(o))
if(o==null)o=""
s.push(new C.rr(n,l,m,k,j,i,E.ds("art "+l+" "+o+" "+m)))}h=C.eHY(s)
if(h.length!==0)$.dS5.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dwL,v)},
eNM(d,e){var w=A.V("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bp(B.b.q(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.G(new A.e_(A.a([u,v?null:w.b[3]],x.d4),t),t.i("K.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.aa(s,new C.dJL(),A.a_(s).i("aa<1,c>")).a3(0,"-")
return B.b.q(d)},
dEM(d){return C.eJ2(d)},
eJ2(d){var w=0,v=A.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dEM=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Mc()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a0("vade_mecum_artigos").aD(0,"texto").aa("id",d).f_().aL(0,B.fB),$async$dEM)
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
q=A.a2(l)
p=A.am(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dEM,v)},
ebK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.P(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.U.bA(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bT(e,v,u):A.H(v,u)
for(s=0;s<5;++s){r=D.cMV[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dN(f.h(d,h)).length!==0?C.dN(f.h(d,h)):C.dN(f.h(d,"chave"))
if(q.length===0){p=C.dN(f.h(d,"lei_slug"))
o=C.dN(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.ds(o)
q="lei:"+p+"#art-"+A.a7(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dN(f.h(d,"id"))
if(C.dN(f.h(d,"tipo")).length!==0)m=C.dN(f.h(d,"tipo"))
else m=C.dN(f.h(d,"formato")).length!==0?C.dN(f.h(d,"formato")):"mapa_mental"
l=C.dN(f.h(d,"categoria"))
k=C.dN(f.h(d,g)).length!==0?C.dN(f.h(d,g)):C.dN(f.h(d,"label"))
j=C.dN(f.h(d,"titulo"))
i=C.dN(f.h(d,"fonte"))
f=f.h(d,"views")
return A.a5(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dVx(d){var w,v,u=A.a([],x.B)
for(w=J.aj(d);w.t();){v=C.ebK(w.gC(w))
if(v!=null)u.push(C.dQT(v))}w=x.cb
u=A.G(new A.R(u,new C.dMw(),w),w.i("K.E"))
return u},
aZE(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aZE=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.Mc()
if(k==null){u=D.Fc
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.aq(r)<2e4)){w=8
break}w=9
return A.b(k.a0("visuais_juridicos").aD(0,y.o).cb(0,"created_at",!1).jy(J.aq(r),J.aq(r)+999).aL(0,B.fA),$async$aZE)
case 9:q=e
p=J.dt(q,m)
if(J.aq(p)===0){w=8
break}J.e4(r,p)
if(J.aq(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.aa(m,C.ebt(),A.a_(m).i("aa<1,iW>")).bE(0,new C.dEF())
m=A.G(m,m.$ti.i("K.E"))
w=10
return A.b(C.aZ5(m),$async$aZE)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a2(j)
n=A.am(j)
u=D.Fc
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZE,v)},
e8l(d){var w=x.N,v=x.z
return x.f.b(d)?J.ml(d,new C.dA4(),w,v):A.H(w,v)},
dEj(){return C.eIS()},
eIS(){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dEj=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p={}
o=C.Mc()
if(o==null){u=D.bmv
w=1
break}t=o.gaN().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.H(x.N,x.P)
t=new C.dEo(p,s,o,q)
w=3
return A.b(A.ez(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dEm(o,r,q).$0(),new C.dEn(p,o).$0()],x.fG),!1,x.H),$async$dEj)
case 3:u=new C.a7P(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dEj,v)},
b_0(d,e,f){return C.eLY(d,e,f)},
eLY(d,e,f){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b_0=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Mc()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a0("mapas_favoritos").hf(A.a5(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aL(Date.now(),0,!1).cU().c4()],x.N,x.K),"user_id,chave").aL(0,B.fB),$async$b_0)
case 10:w=8
break
case 9:w=11
return A.b(o.a0("mapas_favoritos").hm(0).aa("user_id",r.a).aa("chave",d).aL(0,B.fB),$async$b_0)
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
return A.k($async$b_0,v)},
dKO(d,e){return C.eP8(d,e)},
eP8(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dKO=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Mc()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a0("mapas_recentes").hf(A.a5(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aL(Date.now(),0,!1).cU().c4()],x.N,x.K),"user_id,chave").aL(0,B.fB),$async$dKO)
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
return A.k($async$dKO,v)},
eIZ(){var w=$.dAt
return w==null?$.dAt=new C.dEG().$0():w},
eJz(d){var w=A.a_(d),v=w.i("eL<1,c>")
return A.cm(new A.eL(new A.R(d,new C.dFe(),w.i("R<1>")),new C.dFf(),v),v.i("K.E")).a},
a2Y(d,e){var w=0,v=A.l(x.v),u,t,s,r,q,p
var $async$a2Y=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(Aa.Na(r),$async$a2Y)
case 3:q=g
if(x.j.b(q)&&J.ch(q)){r=J.fv(q,x.f)
u=C.dVx(A.f3(r,new C.dzW(),r.$ti.i("K.E"),x.P))
w=1
break}w=4
return A.b(C.a3i(d,"",50),$async$a2Y)
case 4:t=g
w=J.bG(t)&&B.b.q(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a3i("",B.b.q(e).toLowerCase(),5000),$async$a2Y)
case 7:s=p.bO(g,new C.dzX(d))
t=A.G(s,s.$ti.i("K.E"))
case 6:w=J.ch(t)?8:9
break
case 8:w=10
return A.b(Aa.N9(r,t),$async$a2Y)
case 10:case 9:u=C.dVx(t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a2Y,v)},
aYd(d,e,f){return C.eCe(d,e,f)},
eCe(d,e,f){var w=0,v=A.l(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aYd=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a2Y(d,e),$async$aYd)
case 3:h=a1
w=J.bG(h)?4:5
break
case 4:r=C.Mc()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a0("visuais_juridicos").aD(0,y.o).aa("item_key",d).cb(0,"created_at",!1).aL(0,B.fB),$async$aYd)
case 12:q=a1
n=J.dt(q,x.P)
n=new A.aa(n,C.ebt(),A.N(n).i("aa<aU.E,iW>")).bE(0,new C.dwQ())
m=A.G(n,n.$ti.i("K.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.a2(g)
o=A.am(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aZ4(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aYd,v)},
eIU(d,e){var w=C.TT(new C.ik("lei:"+B.b.q(d),"","","","","","","",""),e,"artigo")
return $.e6Q.bo(0,w,new C.dEt(d,e,w))},
aZ1(d,e,f){var w=0,v=A.l(x.cJ),u,t,s
var $async$aZ1=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.eIU(e,f),$async$aZ1)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bk(new C.dBZ(s),null,x.H)
w=4
return A.b(A.ad(d,!1).ai(t),$async$aZ1)
case 4:u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aZ1,v)},
e_h(d){return new C.Ax(d)},
dH0(d,e,f,g,h){return C.eLD(d,e,f,g,h)},
eLD(d,e,a0,a1,a2){var w=0,v=A.l(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dH0=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Mc()
if(g==null)throw A.y(D.bmw)
r=g.gaN().e.a
if(r==null)throw A.y(D.bmz)
t=4
l=g.ax
l===$&&A.f()
k=x.N
j=A.a5(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kf("visual-juridico-gerar",A.a5(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aL(0,B.LR),$async$dH0)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.U.bA(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.e_h(C.dN(J.w(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bmx)
n=C.dQT(J.cZ(o,k,x.z))
l=n.r
if(l.gae(l))throw A.y(D.bmy)
l=B.c.gN(C.aZ4(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a2(f)
if(l instanceof C.Ax)throw f
else{m=l
l=C.e_h("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dH0,v)},
evv(){return new C.Ks(null)},
dKZ:function dKZ(){},
a_s:function a_s(d,e,f){this.c=d
this.d=e
this.a=f},
aVo:function aVo(d,e){var _=this
_.d=$
_.e=!1
_.cj$=d
_.au$=e
_.c=_.a=null},
dts:function dts(d,e){this.a=d
this.b=e},
aNX:function aNX(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
ik:function ik(d,e,f,g,h,i,j,k,l){var _=this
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
iW:function iW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dCG:function dCG(){},
dCF:function dCF(){},
dE3:function dE3(){},
dE4:function dE4(){},
dJv:function dJv(){},
dL4:function dL4(){},
dL5:function dL5(){},
dCW:function dCW(d){this.a=d},
dCX:function dCX(){},
dG6:function dG6(d){this.a=d},
dM6:function dM6(d){this.a=d},
dM5:function dM5(d){this.a=d},
dEp:function dEp(){},
dEq:function dEq(){},
dEd:function dEd(d){this.a=d},
dJL:function dJL(){},
dMw:function dMw(){},
dEF:function dEF(){},
DA:function DA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a7P:function a7P(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dA4:function dA4(){},
dEo:function dEo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dEm:function dEm(d,e,f){this.a=d
this.b=e
this.c=f},
dEn:function dEn(d,e){this.a=d
this.b=e},
dEk:function dEk(){},
dEl:function dEl(){},
dEG:function dEG(){},
dFe:function dFe(){},
dFf:function dFf(){},
dzW:function dzW(){},
dzX:function dzX(d){this.a=d},
dwQ:function dwQ(){},
dEt:function dEt(d,e,f){this.a=d
this.b=e
this.c=f},
dBZ:function dBZ(d){this.a=d},
Ax:function Ax(d){this.a=d},
aeZ:function aeZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGR:function aGR(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cj$=d
_.au$=e
_.c=_.a=null},
bVW:function bVW(d,e){this.a=d
this.b=e},
an6:function an6(d){this.a=d},
aUP:function aUP(d,e){var _=this
_.d=$
_.e=!1
_.cj$=d
_.au$=e
_.c=_.a=null},
drU:function drU(d){this.a=d},
drT:function drT(d){this.a=d},
Ks:function Ks(d){this.a=d},
amx:function amx(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.k2=_.k1=!1
_.k4=_.k3=null
_.ok=o
_.p1=p
_.c=_.a=null},
d8A:function d8A(d){this.a=d},
d8c:function d8c(){},
d8d:function d8d(){},
d8e:function d8e(){},
d8f:function d8f(){},
d8g:function d8g(){},
d8h:function d8h(d,e,f){this.a=d
this.b=e
this.c=f},
d8i:function d8i(d){this.a=d},
d8j:function d8j(){},
d8k:function d8k(){},
d88:function d88(d,e){this.a=d
this.b=e},
d89:function d89(d){this.a=d},
d8B:function d8B(){},
d8a:function d8a(){},
d8b:function d8b(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d7Y:function d7Y(d,e,f){this.a=d
this.b=e
this.c=f},
d7W:function d7W(d){this.a=d},
d7X:function d7X(d){this.a=d},
d8Q:function d8Q(d,e){this.a=d
this.b=e},
d8P:function d8P(d){this.a=d},
d7I:function d7I(d,e,f){this.a=d
this.b=e
this.c=f},
d7J:function d7J(d,e){this.a=d
this.b=e},
d7K:function d7K(d){this.a=d},
d7L:function d7L(){},
d7M:function d7M(d,e){this.a=d
this.b=e},
d7N:function d7N(d){this.a=d},
d7O:function d7O(d,e){this.a=d
this.b=e},
d7P:function d7P(d,e){this.a=d
this.b=e},
d7Q:function d7Q(d){this.a=d},
d9l:function d9l(d){this.a=d},
d9m:function d9m(d){this.a=d},
d9n:function d9n(d){this.a=d},
d98:function d98(d){this.a=d},
d99:function d99(d,e,f){this.a=d
this.b=e
this.c=f},
d9a:function d9a(d){this.a=d},
d7R:function d7R(d){this.a=d},
d7S:function d7S(d,e){this.a=d
this.b=e},
d8p:function d8p(){},
d8q:function d8q(){},
d8r:function d8r(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d8o:function d8o(d){this.a=d},
d87:function d87(d,e){this.a=d
this.b=e},
d8S:function d8S(){},
d8R:function d8R(d){this.a=d},
d9b:function d9b(){},
d9c:function d9c(d,e){this.a=d
this.b=e},
d8T:function d8T(d){this.a=d},
d8U:function d8U(d,e){this.a=d
this.b=e},
d8z:function d8z(){},
d7Z:function d7Z(d){this.a=d},
d8_:function d8_(d){this.a=d},
d80:function d80(d){this.a=d},
d81:function d81(d){this.a=d},
d83:function d83(d){this.a=d},
d82:function d82(d,e){this.a=d
this.b=e},
d84:function d84(d,e){this.a=d
this.b=e},
d8W:function d8W(){},
d8V:function d8V(d,e){this.a=d
this.b=e},
d86:function d86(d,e){this.a=d
this.b=e},
d85:function d85(d,e){this.a=d
this.b=e},
d8u:function d8u(d){this.a=d},
d8t:function d8t(d){this.a=d},
d8s:function d8s(d,e){this.a=d
this.b=e},
d7F:function d7F(d,e){this.a=d
this.b=e},
d7G:function d7G(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d7E:function d7E(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d7D:function d7D(d,e,f,g,h,i,j,k,l,m){var _=this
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
d7z:function d7z(d){this.a=d},
d7A:function d7A(d,e){this.a=d
this.b=e},
d7y:function d7y(d,e){this.a=d
this.b=e},
d7C:function d7C(){},
d7B:function d7B(d,e){this.a=d
this.b=e},
d8F:function d8F(d){this.a=d},
d8H:function d8H(d,e){this.a=d
this.b=e},
d8G:function d8G(d,e){this.a=d
this.b=e},
d8C:function d8C(d,e){this.a=d
this.b=e},
d8Y:function d8Y(d,e){this.a=d
this.b=e},
d8X:function d8X(d,e){this.a=d
this.b=e},
d8x:function d8x(d,e,f){this.a=d
this.b=e
this.c=f},
d8w:function d8w(d,e,f){this.a=d
this.b=e
this.c=f},
d8y:function d8y(d){this.a=d},
d8v:function d8v(d){this.a=d},
d8n:function d8n(d,e,f){this.a=d
this.b=e
this.c=f},
d8m:function d8m(d,e){this.a=d
this.b=e},
d9g:function d9g(d){this.a=d},
d9h:function d9h(d){this.a=d},
d9i:function d9i(d){this.a=d},
d9j:function d9j(d){this.a=d},
d9k:function d9k(d){this.a=d},
d7v:function d7v(d,e){this.a=d
this.b=e},
d7w:function d7w(d,e,f){this.a=d
this.b=e
this.c=f},
d7u:function d7u(d){this.a=d},
d7x:function d7x(d){this.a=d},
d8M:function d8M(d,e){this.a=d
this.b=e},
d8l:function d8l(d,e,f){this.a=d
this.b=e
this.c=f},
d7H:function d7H(d){this.a=d},
d96:function d96(){},
d97:function d97(){},
d9f:function d9f(d,e,f){this.a=d
this.b=e
this.c=f},
d9e:function d9e(d){this.a=d},
d9d:function d9d(d,e){this.a=d
this.b=e},
d8O:function d8O(){},
d8L:function d8L(d,e){this.a=d
this.b=e},
d8K:function d8K(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d8N:function d8N(){},
d8I:function d8I(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d8J:function d8J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d7T:function d7T(d){this.a=d},
d7V:function d7V(d,e){this.a=d
this.b=e},
d7U:function d7U(d,e){this.a=d
this.b=e},
d9_:function d9_(d){this.a=d},
d90:function d90(d,e){this.a=d
this.b=e},
d91:function d91(d,e){this.a=d
this.b=e},
d92:function d92(d,e){this.a=d
this.b=e},
d93:function d93(){},
d94:function d94(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
d95:function d95(d){this.a=d},
d8Z:function d8Z(d){this.a=d},
d8D:function d8D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d8E:function d8E(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a1f:function a1f(d,e){this.c=d
this.a=e},
Le:function Le(d,e){this.c=d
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
duz:function duz(d,e){this.a=d
this.b=e},
dux:function dux(d,e){this.a=d
this.b=e},
duS:function duS(d){this.a=d},
duW:function duW(d){this.a=d},
duX:function duX(d,e){this.a=d
this.b=e},
duY:function duY(d){this.a=d},
duZ:function duZ(d){this.a=d},
duy:function duy(d){this.a=d},
duL:function duL(d,e){this.a=d
this.b=e},
duN:function duN(d){this.a=d},
duM:function duM(){},
duV:function duV(){},
duU:function duU(d){this.a=d},
duR:function duR(d){this.a=d},
duO:function duO(d){this.a=d},
duP:function duP(d){this.a=d},
duQ:function duQ(d){this.a=d},
dv_:function dv_(d,e){this.a=d
this.b=e},
dv0:function dv0(d){this.a=d},
dv1:function dv1(d,e,f){this.a=d
this.b=e
this.c=f},
dv2:function dv2(d){this.a=d},
dv3:function dv3(d,e){this.a=d
this.b=e},
duK:function duK(d,e,f){this.a=d
this.b=e
this.c=f},
duF:function duF(d,e){this.a=d
this.b=e},
duG:function duG(d){this.a=d},
duC:function duC(){},
duD:function duD(d,e,f){this.a=d
this.b=e
this.c=f},
duB:function duB(d,e,f){this.a=d
this.b=e
this.c=f},
duE:function duE(d,e,f){this.a=d
this.b=e
this.c=f},
duJ:function duJ(){},
duT:function duT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
duI:function duI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
duH:function duH(d){this.a=d},
duA:function duA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ain:function ain(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ciz:function ciz(){},
ciC:function ciC(){},
ciB:function ciB(d,e,f){this.a=d
this.b=e
this.c=f},
ciA:function ciA(d,e,f){this.a=d
this.b=e
this.c=f},
ciy:function ciy(){},
ciD:function ciD(d,e,f){this.a=d
this.b=e
this.c=f},
aK7:function aK7(d){this.a=d},
aSz:function aSz(d){this.a=d},
aJd:function aJd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c1J:function c1J(d){this.a=d},
aVQ:function aVQ(d,e,f){this.b=d
this.c=e
this.a=f},
dtM:function dtM(d,e){this.a=d
this.b=e},
ah3:function ah3(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ah4:function ah4(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
c7Y:function c7Y(d){this.a=d},
c7Z:function c7Z(d,e){this.a=d
this.b=e},
c8_:function c8_(d){this.a=d},
c82:function c82(){},
c80:function c80(d){this.a=d},
c81:function c81(d){this.a=d},
aoc:function aoc(){},
apw:function apw(){},
apC:function apC(){},
aBo:function aBo(d,e,f,g){var _=this
_.dr$=d
_.aF$=e
_.dF$=f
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
aRk:function aRk(){},
ax7:function ax7(d,e,f){this.e=d
this.c=e
this.a=f},
ahP:function ahP(d,e,f,g,h){var _=this
_.X=d
_.az=e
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
aDf:function aDf(d,e){this.c=d
this.a=e},
aSV:function aSV(d,e,f){var _=this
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
a3i(d,e,f){return C.eIs(d,e,f)},
eIs(a3,a4,a5){var w=0,v=A.l(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a3i=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=Ac.dTP()
if(a0==null){u=K.bk
w=1
break}i=A.a([],x.J)
h=B.b.q(a3)
g=h.length!==0
if(g)i.push(new A.X("item_key",h))
if(g)i.push(new A.X("chave",h))
h=B.b.q(a4)
if(h.length!==0)i.push(new A.X("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
case 9:if(!(J.aq(r)<a5)){w=10
break}w=11
return A.b(a0.a0("mapas_conteudo").je(0).jy(J.aq(r),J.aq(r)+999).aL(0,B.fA),$async$a3i)
case 11:q=a7
p=J.dt(q,i)
if(J.aq(p)===0){w=10
break}J.e4(r,p)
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
o=A.a2(a1)
n=A.am(a1)
u=K.bk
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
return A.b(a0.a0("mapas_conteudo").je(0).aa(m,l).bD(a5).aL(0,B.bj),$async$a3i)
case 19:k=a7
j=J.dt(k,g)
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
case 18:case 13:i.length===h||(0,A.I)(i),++e
w=12
break
case 14:u=K.bk
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3i,v)}},D,E,I,B6,Aa,A0,F,N,Ab,Ac,K,U,O,B7,B8,A1,B9,Ad,Ba,Bb,Bc,Bd,Be,Bf,V,Bg,Ae,Bh,Bi,Af,Bj,Bk,Ag,Bl,Bm,Bn,Ah,Bo,Bp,Bq,Ai,Aj,Br,Ak,Al,Bs,Bt,Bu,Bv,Bw,Bx,Am,By,An,Ao,Bz,Ap,BA,BB,Aq,Ar,BC,BD,BE
J=c[1]
A=c[0]
B=c[2]
As=c[460]
At=c[463]
P=c[822]
Au=c[447]
Av=c[787]
Aw=c[642]
A2=c[781]
Ax=c[301]
Ay=c[261]
Az=c[689]
AA=c[478]
AB=c[685]
AC=c[581]
AD=c[300]
AE=c[473]
AF=c[586]
AG=c[841]
W=c[696]
AH=c[684]
AI=c[524]
AJ=c[819]
AK=c[835]
AL=c[493]
AM=c[596]
A3=c[628]
AN=c[286]
AO=c[377]
AP=c[362]
AQ=c[712]
A4=c[828]
AR=c[345]
A5=c[346]
R=c[748]
AS=c[842]
S=c[251]
A6=c[385]
Q=c[279]
AT=c[479]
AU=c[332]
AV=c[832]
AW=c[764]
X=c[430]
H=c[776]
T=c[489]
L=c[745]
AX=c[579]
AY=c[497]
Y=c[290]
A7=c[439]
AZ=c[598]
A8=c[770]
G=c[241]
B_=c[408]
B0=c[728]
Z=c[774]
B1=c[735]
B2=c[815]
B3=c[823]
M=c[448]
B4=c[641]
A_=c[293]
A9=c[816]
B5=c[814]
C=a.updateHolder(c[7],C)
D=c[809]
E=c[132]
I=c[817]
B6=c[811]
Aa=c[217]
A0=c[687]
F=c[821]
N=c[151]
Ab=c[812]
Ac=c[211]
K=c[252]
U=c[340]
O=c[181]
B7=c[813]
B8=c[826]
A1=c[649]
B9=c[179]
Ad=c[840]
Ba=c[500]
Bb=c[405]
Bc=c[406]
Bd=c[810]
Be=c[792]
Bf=c[825]
V=c[820]
Bg=c[259]
Ae=c[426]
Bh=c[829]
Bi=c[287]
Af=c[263]
Bj=c[830]
Bk=c[295]
Ag=c[702]
Bl=c[305]
Bm=c[839]
Bn=c[833]
Ah=c[831]
Bo=c[533]
Bp=c[331]
Bq=c[836]
Ai=c[838]
Aj=c[837]
Br=c[499]
Ak=c[647]
Al=c[692]
Bs=c[827]
Bt=c[542]
Bu=c[242]
Bv=c[529]
Bw=c[191]
Bx=c[442]
Am=c[274]
By=c[824]
An=c[236]
Ao=c[249]
Bz=c[222]
Ap=c[212]
BA=c[218]
BB=c[227]
Aq=c[818]
Ar=c[498]
BC=c[834]
BD=c[348]
BE=c[504]
C.Hj.prototype={
gaq(){return this.b}}
C.ayx.prototype={
wf(d){return this.c0e(d)},
c0e(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wf=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aR("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.b_(0),$async$wf)
case 7:if(!J.A(q,r.b)){w=1
break}w=8
return A.b(A.asT(k),$async$wf)
case 8:p=f
if(!J.A(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b_c(p),$async$wf)
case 12:w=10
break
case 11:w=13
return A.b(m.MM(k),$async$wf)
case 13:A.a5n(k,!1)
case 10:w=14
return A.b(m.hs(1),$async$wf)
case 14:if(!J.A(q,r.b)){w=1
break}w=15
return A.b(m.e5(0),$async$wf)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a2(j)
n=A.am(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$wf,v)},
hS(){var w=0,v=A.l(x.H),u=this
var $async$hS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.b_(0),$async$hS)
case 2:return A.j(null,v)}})
return A.k($async$hS,v)},
lX(){var w=0,v=A.l(x.H),u=this
var $async$lX=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lX)
case 2:return A.j(null,v)}})
return A.k($async$lX,v)}}
C.ast.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.r(999)
if(v){u=A.b6(B.f,D.JJ,B.Cc,p,D.byl,p,p,q.y,B.X,p,A.hO(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.hD,p),"Bloco anterior",B.dG)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.hO(p,D.d_,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.hD,p)
u=A.df(B.v,A.M(A.a([u,A.b6(B.f,D.aIf,p,p,A.ak(t?Bb.Ob:Bc.ma,p,p,p,p,22),p,D.azl,q.x,B.X,p,r,s,B.dG),A.b6(B.f,D.JJ,B.Cc,p,D.bx7,p,p,q.z,B.X,p,A.hO(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.hD,p),"Pr\xf3ximo bloco",B.dG),A.b6(B.f,D.JJ,B.Cc,p,D.buE,p,p,q.Q,B.X,p,A.hO(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.hD,p),"Parar narra\xe7\xe3o",B.dG)],x.p),B.j,p,B.ap,B.H,0,p,p),B.h,B.aU)}else{u=A.bU(D.d_,p,p,p,p,B.f,p,Bd.nJ,B.M7,p,new A.bf(A.r(12),B.z),p,p,p)
u=A.df(B.v,S.d1(B6.a3X,D.azl,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,Be.id,p,p,p),q.x,u),B.h,B.aU)}return A.aY(!1,B.G,!0,o,new A.ab(p,52,new A.aN(B.V,p,B.a0,B.t,A.a([A.cW(0,A.aS(u,p,p,p),p,0,0,0),A.bh(0,A.fq(D.aTZ,D.aHk,p,p,3,p,p,B.l.U(w,0,1),D.aBL),p,p,0,0,p,p)],x.p),p),p),B.h,B.Yz,0,D.fdk,p,p,p,p,B.T)}}
C.a_s.prototype={
K(){return new C.aVo(null,null)}}
C.aVo.prototype={
a2(){var w,v=this
v.a7()
w=A.cs(null,D.b2J,null,1,null,v)
v.d!==$&&A.c0()
v.d=w},
bb(){var w,v=this
v.bR()
w=v.c
w.toString
if(A.ac(w,B.aB,x.w).w.ax){w=v.d
w===$&&A.f()
w.b_(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.f()
w.ll(0,0)},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b6M()},
A(d){var w=null,v=A.ac(d,B.aB,x.w).w,u=this.d
u===$&&A.f()
return new A.fm(!0,new A.dW(new A.ab(32,32,A.dn(u,new C.dts(this,v.ax),w,w),w),w),w)}}
C.aNX.prototype={
aK(d,e){var w,v,u,t,s,r,q=this,p=new A.v(e.a/2,e.b/2)
if(q.e){$.aG()
w=A.b3()
w.r=q.d.j(0.32).gB(0)
w.b=B.bc
w.c=2
d.b0(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a4(v+D.cso[t],1)
$.aG()
r=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.bc
r.c=1.7
d.b0(p,5+10*s,r)}},
cK(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.ik.prototype={}
C.rr.prototype={}
C.iW.prototype={
aPq(d){var w=this
return new C.iW(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)},
gaq(){return this.f}}
C.DA.prototype={
gaq(){return this.a}}
C.a7P.prototype={}
C.Ax.prototype={
n(d){return this.a},
$ibu:1}
C.aeZ.prototype={
K(){return new C.aGR(null,null)}}
C.aGR.prototype={
a2(){var w,v,u=this,t=null
u.a7()
w=A.cs(t,D.b2j,t,1,t,u)
u.d!==$&&A.c0()
u.d=w
v=B.l.U(u.a.e*0.16,0,0.55)
w=A.dm(new A.fD(v,v+0.42,B.f3),w,t)
u.e!==$&&A.c0()
u.e=w},
bb(){var w,v,u=this
u.bR()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ac(w,B.aB,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,1)}else{v===$&&A.f()
v.ce(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b58()},
A(d){var w=this.a.c,v=this.e
v===$&&A.f()
return A.dn(v,new C.bVW(this,w),null,null)}}
C.an6.prototype={
K(){return new C.aUP(null,null)}}
C.aUP.prototype={
a2(){var w,v=this
v.a7()
w=A.cs(null,D.b2g,null,1,null,v)
v.d!==$&&A.c0()
v.d=w},
bb(){var w,v,u=this
u.bR()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ac(w,B.aB,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,0.35)}else{v===$&&A.f()
v.hr(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b6B()},
A(d){var w=null,v=this.d
v===$&&A.f()
return new A.e6(!0,new A.fm(!0,new A.dW(A.dn(v,new C.drU(this),w,w),w),w),w)}}
C.Ks.prototype={
K(){var w=$.ay()
return new C.amx(Ab.Fa,D.abU,D.cZX,B.r,B.r,B.r,D.abV,U.vv,D.Px,D.Py,D.vh,new A.cj(B.aW,w),new A.cj(B.aW,w))}}
C.amx.prototype={
ga1F(){var w=this.cy
return w==null?this.cy=B7.Qs:w},
a2(){var w=this
w.a7()
w.a.toString
w.k3=null
w.Ig()},
p(){var w=this.ok,v=$.ay()
w.a1$=v
w.Y$=0
w=this.p1
w.a1$=v
w.Y$=0
this.a5()},
gCm(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bG(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.chq[v]
t=u.a
s=E.ds(t)
w.push(new C.ik("materia:"+A.a7(s," ","-"),t,n,u.b,p+t+o,"","","",t))}return w}w=A.a([],x.A)
for(t=J.aj(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.ds(r)
w.push(new C.ik("materia:"+A.a7(q," ","-"),r,n,E.vg(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaKT(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.ckp[w]
u=v.b
t=v.c
s.push(new C.ik("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a1f(d){var w
if(d==="materias")return this.gCm()
if(d==="sumulas")return this.gaKT()
w=J.bO(this.e,new C.d8A(d))
w=A.G(w,w.$ti.i("K.E"))
return w},
gaLB(){var w=A.G(this.gCm(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaKT())
return w},
Ig(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Ig=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.v5(),$async$Ig)
case 3:t=5
r.a.toString
o=N.dTK().bZ(new C.d8c())
r.a.toString
n=C.aZz().bZ(new C.d8d())
m=C.eIZ().bZ(new C.d8e())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.ez(A.a([o,n,A.ez(A.a([m,C.aZE().bZ(new C.d8f())],x.cY),!1,l).b2(new C.d8g(),k)],x.G),!1,k),$async$Ig)
case 8:q=e
if(r.c==null){w=1
break}p=C.aZ4(l.a(J.w(q,2)))
r.l(new C.d8h(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.d8i(r))
w=7
break
case 4:w=2
break
case 7:i=A.fn(J.bO(r.e,new C.d8j()))
if(i!=null)C.aZw(i).bZ(new C.d8k())
r.On()
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ig,v)},
On(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$On=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k3!=null){w=1
break}t=4
q=new Bw.JK()
w=7
return A.b(q.ra(),$async$On)
case 7:p=e
w=8
return A.b(q.T4(p),$async$On)
case 8:o=e
if(r.c!=null)r.l(new C.d88(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.d89(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$On,v)},
Qv(d){return this.bzI(d)},
bzI(d){var w=0,v=A.l(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Qv=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$Qv)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=B.r
w=1
break}p=J.bC(x.j.a(B.U.bA(0,q,null)),C.dUA(),x.N).bE(0,new C.d8B())
p=A.G(p,p.$ti.i("K.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.r
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qv,v)},
v5(){return this.bhq()},
bhq(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$v5=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:i={}
w=3
return A.b(r.Qv("vj:favoritos"),$async$v5)
case 3:h=a2
w=4
return A.b(r.Qv("vj:recentes"),$async$v5)
case 4:g=a2
w=5
return A.b(Ap.GC("mapas_mentais"),$async$v5)
case 5:f=a2
e=x.N
d=x.P
i.a=A.H(e,d)
t=7
w=10
return A.b(A.bl(),$async$v5)
case 10:q=a2
p=A.bg(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.U.bA(0,p,null)
if(x.f.b(o))i.a=J.ml(o,new C.d8a(),e,d)}t=2
w=9
break
case 7:t=6
a0=s.pop()
n=A.a2(a0)
m=A.am(a0)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dEj(),$async$v5)
case 11:k=a2
w=12
return A.b(O.qX("resumo_mapas"),$async$v5)
case 12:j=a2
if(r.c==null){w=1
break}r.l(new C.d8b(i,r,j,k,f,h,g))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v5,v)},
yk(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yk=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bl(),$async$yk)
case 6:r=e
w=7
return A.b(r.aQ("String","vj:favoritos",B.U.bi(s.w,null)),$async$yk)
case 7:o=s.x
w=8
return A.b(r.aQ("String","vj:recentes",B.U.bi(A.c3(o,0,A.cw(60,"count",x.S),A.a_(o).c).bm(0),null)),$async$yk)
case 8:w=9
return A.b(r.aQ("String","vj:metadados",B.U.bi(s.Q,null)),$async$yk)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a2(m)
p=A.am(m)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$yk,v)},
aHS(d,e,f,g,h,i){var w=x.N,v=A.ca(this.Q,w,x.P)
v.m(0,d,A.a5(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
Cl(d,e,f,g,h,i){return this.bbG(d,e,f,g,h,i)},
bAX(d,e,f,g,h){return this.Cl(d,e,f,g,h,"")},
bAY(d,e,f,g,h){return this.Cl(d,"",e,f,g,h)},
bAW(d,e,f,g){return this.Cl(d,"",e,f,"",g)},
aht(d,e,f){return this.Cl(d,"",e,f,"","")},
bbG(d,e,f,g,h,i){var w=0,v=A.l(x.H),u=this,t,s
var $async$Cl=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aHS(d,e,f,g,h,i)
u.l(new C.d7Y(u,s,d))
w=2
return A.b(u.yk(),$async$Cl)
case 2:O.j8("resumo_mapas",d,!1,null,s,null)
BA.Mr("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b_0(d,t==null?B.bK:t,s)
return A.j(null,v)}})
return A.k($async$Cl,v)},
a1G(d,e,f,g,h){return this.bB8(d,e,f,g,h)},
bB8(d,e,f,g,h){var w=0,v=A.l(x.H),u=this,t
var $async$a1G=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:u.aHS(d,"",e,f,g,h)
u.l(new C.d8Q(u,d))
w=2
return A.b(u.yk(),$async$a1G)
case 2:O.j8("resumo_mapas",d,!0,null,null,null)
BB.zv("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.dKO(d,t==null?B.bK:t)
Ap.U6(g,1,"mapas_mentais",e.b,1)
return A.j(null,v)}})
return A.k($async$a1G,v)},
Bd(d,e){return this.b9q(d,e)},
auG(d){return this.Bd(d,null)},
b9q(a0,a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Bd=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.p1.co(0,B.c3)
r.l(new C.d7I(r,a0,a1))
t=4
j=a0.c
w=j==="materias"?7:9
break
case 7:i={}
j=r.d
h=a0.x
q=E.dCH(j,h.length===0?a0.b:h)
j=q
g=j==null?null:j.c
if(g==null)g=D.Px
i.a=g
w=g.length===0&&C.Mc()!=null?10:11
break
case 10:t=13
w=16
return A.b(E.aqr(a0.b),$async$Bd)
case 16:p=a3
o=A.a([],x._)
for(j=J.aj(p);j.t();){n=j.gC(j)
J.bi(o,new N.oU(n.a,n.c,D.Py))}i.a=o
t=4
w=15
break
case 13:t=12
e=s.pop()
m=A.a2(e)
l=A.am(e)
w=15
break
case 12:w=4
break
case 15:case 11:if(r.c!=null){o=r.dy
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.d7J(i,r))
w=a1!=null?17:18
break
case 17:w=19
return A.b(r.Np(a1),$async$Bd)
case 19:case 18:w=8
break
case 9:w=j==="sumulas"||j==="jurisprudencia"?20:22
break
case 20:if(r.c!=null)r.l(new C.d7K(r))
w=21
break
case 22:r.a.toString
w=23
return A.b(C.aZw(a0).bZ(new C.d7L()),$async$Bd)
case 23:k=a3
if(r.c!=null){o=r.dy
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.d7M(r,k))
case 21:case 8:t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c!=null)r.l(new C.d7N(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bd,v)},
Np(d){return this.ba6(d)},
ba6(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Np=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=r.dy
if(m==null){w=1
break}r.p1.co(0,B.c3)
r.l(new C.d7O(r,d))
if(d.c.length!==0){w=1
break}t=4
p=d.a
w=7
return A.b(E.aZF(m.b,p),$async$Np)
case 7:q=f
if(r.c!=null){o=r.fr
p=(o==null?null:o.a)!==p}else p=!0
if(p){w=1
break}r.l(new C.d7P(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.l(new C.d7Q(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Np,v)},
bB4(){var w,v=this
if(v.fr!=null){v.l(new C.d9l(v))
v.p1.co(0,B.c3)
return}if(v.dy!=null){v.l(new C.d9m(v))
v.p1.co(0,B.c3)
return}if(v.at!=="todos"){v.l(new C.d9n(v))
return}v.a.toString
w=v.c
w.toString
A.dv(w)},
tl(d,e,f,g,h){return this.bNO(d,e,f,g,h)},
bNN(d,e,f,g){return this.tl(d,e,f,g,"")},
aKt(d,e,f,g){return this.tl("",d,e,f,g)},
bNO(a4,a5,a6,a7,a8){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tl=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.TT(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cI(a7,A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.au(x.N)
for(g=J.aj(D.pg.gbW(D.pg));g.t();){f=g.gC(g)
if(q.f.V(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k3===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.QQ(),$async$tl)
case 5:w=1
break
case 4:w=6
return A.b(q.bo3(h),$async$tl)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.xA(e,a1,a5,p,a7,a8),$async$tl)
case 9:w=1
break
case 8:h=q.k3===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.QQ(),$async$tl)
case 12:w=1
break
case 11:q.l(new C.d98(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bi(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bi(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bi(n,a4)
m=J.MB(n," ")
q.a.toString
w=17
return A.b(C.eNg().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tl)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.V(0,l.d+"|mapa_mental")
q.l(new C.d99(q,l,k))
w=18
return A.b(q.xA(l,a1,a5,p,a7,a8),$async$tl)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.a2(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.a_(x.q).f
n.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(j instanceof C.Ax?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.l4,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.d9a(q))
w=r.pop()
break
case 16:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$tl,v)},
xA(d,e,f,g,h,i){return this.bah(d,e,f,g,h,i)},
bah(d,e,f,g,h,i){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$xA=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a1G(e,f,g,h,i),$async$xA)
case 3:s=t.c
if(s==null){w=1
break}r=A.bk(new C.d7R(d),null,x.H)
w=4
return A.b(A.ad(s,!1).ai(r),$async$xA)
case 4:w=5
return A.b(O.qX("resumo_mapas"),$async$xA)
case 5:q=k
if(t.c!=null)t.l(new C.d7S(t,q))
case 1:return A.j(u,v)}})
return A.k($async$xA,v)},
bo3(d){var w,v=null,u=D.pg.gbV(D.pg),t=u.hc(u,new C.d8p())
u=D.pg.gbV(D.pg)
w=u.ee(u,new C.d8q()).bm(0)
u=this.c
u.toString
return A.dk(B.J,v,new C.d8r(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
axH(d,e,f,g,h){var w,v,u,t=null,s=A.r(g?18:14),r=g?58:40,q=g?58:40,p=B.bW.j(g?0.3:0.14),o=g?A.ah(B.ds.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.t(t,A.ak(m,l,t,t,t,g?32:23),B.h,t,t,new A.u(p,t,o,t,t,t,B.ag),t,q,t,t,t,t,t,r)
r=n[0]
r=A.df(B.ab,A.d(r,t,1,t,t,!1,A.af(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.K,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aU)
q=g?5:4
p=x.p
q=A.a([r,new A.ab(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.w,t,t,A.af(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.T6,t,!0,Aw.Ax,t,t,t))
w=A.x(q,B.n,t,B.ap,B.e,0,B.i)
r=e.a
q=x.O
v=new C.aeZ(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bYA:t
m=g?t:D.aVk
l=g?B.bW:B.d0
l=A.ah(l,g?1.6:1)
u=g?A.a([new A.bt(0,B.ar,B.bW.j(0.28),B.hG,18)],x.V):t
p=g?A.dL(s,new A.aN(B.V,t,B.a0,B.t,A.a([D.dss,new A.B(B5.a0m,A.x(A.a([A.M(A.a([k,B.eI,A.a0(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.y,new A.bZ(B.aG,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.a3,t):new A.B(D.b4c,A.M(A.a([k,Ae.zM,A.a0(w,1),B.ah,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aY(!1,B.G,!0,s,A.aB(!1,s,!0,A.t(t,p,B.h,t,new A.aD(0,1/0,o,1/0),new A.u(m,t,l,s,u,n,B.k),t,t,t,t,B.X,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.d87(d,e),t,t,t,t,t,t,t),B.h,B.J,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.T)},
QQ(){var w=0,v=A.l(x.H),u=this,t
var $async$QQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dk(B.J,null,new C.d8S(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$QQ)
case 2:return A.j(null,v)}})
return A.k($async$QQ,v)},
A(d){var w,v,u=this,t=null,s=A.a([u.dy==null?u.bOR(d):u.bOS(d)],x.p)
if(u.k2){w=B.B.j(0.86)
v=A.r(22)
s.push(A.cW(0,new A.fY(w,!0,A.aS(A.t(t,D.aYR,B.h,t,t,new A.u(B.x,t,A.ah(B.d0,1),v,t,t,B.k),t,t,t,t,Bx.qF,t,t,300),t,t,t),t),t,0,0,0))}return A.aY(!1,B.G,!0,t,new A.aN(B.V,t,B.a0,B.t,s,t),B.h,B.M,0,t,t,t,t,t,B.T)},
bOR(d){var w,v,u=this,t=null,s=A.ac(d,B.Y,x.w).w.a.a>=1024,r=s?56:16,q=B.b.q(u.ax).length!==0,p=q?u.bKf():C.eaJ(u.a1f(u.as),u.ax),o=new C.d9b(),n=u.avw(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.da(new A.aN(B.V,t,B.a0,B.h,A.a([new A.B(new A.O(0,m,0,0),u.bfE(s),t),u.bB0(d)],l),t),t),new A.iq(new A.O(r,14,r,0),new G.da(o.$1(u.bdj()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iq(new A.O(r,16,r,48),new G.da(o.$1(A.x(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,T.eY,t,t,t),B.y,new C.d9c(u,p).$0()],l),B.ax,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iq(new A.O(r,20,w,0),new G.da(o.$1(u.bM1()),t),t),new A.iq(new A.O(r,24,r,0),new G.da(o.$1(u.boL()),t),t),new A.iq(new A.O(r,24,r,48),new G.da(o.$1(u.bM3()),t),t)],l))}return G.nK(t,B.t,t,B.D,B.bC,t,t,!1,t,t,B.A,m)},
bKf(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.ds(a0.ax),a3=A.a([],x.A),a4=A.au(x.N)
for(w=a0.gaLB(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=E.ds(t.b+" "+t.d)
if(A.dp(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.aj(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.I)(s),++u){m=s[u]
l=m.a
k=E.ds(l)
if(A.dp(k,a2,0)){t=B.c.eM(a0.gCm(),new C.d8T(v),new C.d8U(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.ik(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.I)(k),++g){f=k[g]
e=f.b
d=E.ds(e)
if(!A.dp(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.ik(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c3(a3,0,A.cw(100,"count",x.S),x.L).bm(0)},
bB0(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ac(a2,B.Y,d).w.a.a>=1024,a1=a0?0:A.ac(a2,B.by,d).w.r.b
d=this.avw(a2,a0)
w=A.cW(0,new A.pV(A.dQ("assets/images/praticar/mapas-mentais-hero.webp",D.VB,f,f,f,f,new C.d8z(),!1,B.b1,B.b_,!0,f,f,f,f,f),D.VB,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.af(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.aN,f,1.02,!0,f,f,f,f,f,A.a([new A.eI(B.B,B.O,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.af(f,f,A.db(4290807036),f,f,f,f,f,e,f,f,o,B.bw,f,B.E,f,1.02,!0,f,f,f,f,f,A.a([new A.eI(A.db(2796049911),B.O,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.M(A.a([A.t(f,f,B.h,f,f,new A.u(f,f,f,A.r(999),f,D.bZL,B.k),f,f,f,f,f,f,f,3),B2.jN,D.b8x],n),B.ax,f,B.d,B.e,0,f,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vg(k)+" mapas mentais dispon\xedveis"
i=B.B.j(0.48)
h=A.r(999)
g=A.ah(B.ds.j(0.58),1)
return A.t(f,new A.aN(B.V,f,B.a0,B.t,A.a([w,D.dsk,D.dsU,A.cW(0,new A.B(new A.O(v,u,t,s),A.x(A.a([new A.dK(this.gaFe(),"Voltar",f),new A.ab(f,r,f,f),q,p,new A.ab(f,o,f,f),new A.qy(m,f),new A.ab(f,l,f,f),A.bz(f,f,f,new A.fm(!0,new A.bZ(B.ab,f,f,new A.b7(D.aIB,A.df(B.ab,A.t(f,A.M(A.a([D.bvX,B.iI,A.d(j,f,1,f,f,f,D.dVv,f,f,f)],n),B.j,f,B.d,B.H,0,f,f),B.h,f,f,new A.u(i,f,g,h,B.a8m,f,B.k),f,f,D.f8M,f,A9.oG,f,f,f),B.h,B.aU),f),f),f),!1,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a8,f),B.bH],n),B.n,f,B.d,B.e,0,B.i),f),f,0,0,0)],n),f),B.a3,f,f,D.aJ3,f,d,D.f8o,f,f,f,f,f)},
avw(d,e){var w,v,u=e?0:A.ac(d,B.by,x.w).w.r.b,t=A.cy(d,B.bx)
t=t==null?null:t.gc_()
w=(t==null?B.aX:t).aW(0,10)/10
v=w>1?B.l.U((w-1)*160,0,110):0
return(e?225:250+u)+v},
bdj(){var w=this,v=null,u=A.r(26),t=A.ah(B.d0,1)
return A.t(v,A.M(A.a([w.Z1(B.cT,"Favoritos",new C.d7Z(w)),w.Z1(B.dY,"Recentes",new C.d8_(w)),w.Z1(B.dN,"Sugeridos",new C.d80(w)),w.Z1(AD.i_,"Sobre",new C.d81(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.k),v,v,D.f5V,v,D.b6U,v,v,v)},
Z1(d,e,f){var w=null
return A.a0(A.aY(!1,B.G,!0,A.r(18),A.aB(!1,A.r(18),!0,new A.B(D.b6z,A.x(A.a([A.ak(d,B.ds,w,w,w,22),A_.fM,A.d(e.toUpperCase(),w,1,B.w,w,w,D.e5x,w,w,w)],x.p),B.j,w,B.d,B.H,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.J,0,w,w,w,w,w,B.T),1)},
bfE(d){var w=this,v=null,u=w.ahu(w.ok,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.d83(w),w.ax),t=d?B.cH:B.eM,s=d?B.up:B.y2,r=x.p
return A.t(v,new A.aN(B.V,v,B.a0,B.t,A.a([A0.aqM,new A.B(s,d?A.M(A.a([D.b8n,B.eI,new A.ab(520,v,u,v)],r),B.j,v,B.d,B.e,0,v,v):A.x(A.a([D.egh,B.Z,u],r),B.j,v,B.d,B.e,0,B.i),v)],r),v),B.a3,v,v,new A.u(v,v,v,t,v,B.yA,B.k),v,v,D.f8n,v,v,v,v,v)},
ahu(d,e,f,g){var w=null,v=A.r(999),u=A.ah(B.f.j(0.15),1),t=A.af(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.t(w,AH.uZ,B.h,w,w,D.WB,w,40,w,B.dL,w,w,w,40)
return A.t(w,A.cT(w,B.r,!1,w,!0,B.t,w,A.cV(),d,w,w,w,w,w,2,A.ed(w,B.lK,w,D.b3e,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.b6(w,w,w,w,A.ak(B.cL,B.f.j(0.72),w,w,w,18),w,w,new C.d84(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.D,!0,w,w,!0,w,!1,w,B.aJ,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,B.kM,!0,B.ai,w,B.aR,w,w,w,w),B.h,w,w,new A.u(AB.qc,w,u,v,w,w,B.k),w,60,D.faN,w,w,w,w,w)},
akt(d){var w=null
return new A.B(B.cv,A.M(A.a([A.t(w,w,B.h,w,w,new A.u(B.bW,w,w,A.r(999),w,w,B.k),w,20,w,w,w,w,w,4),B.P,A.a0(A.d(d.toUpperCase(),w,1,B.w,w,w,B.Tj,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bM1(){var w,v=this,u=null,t=v.gCm(),s=v.c
s.toString
s=A.ac(s,B.Y,x.w).w
w=v.akt("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.x(A.a([w,B.y,new A.ab(u,164,Ao.fV(!0,180,u,new C.d8V(v,t),t.length,u,new A.O(0,0,s,0),B.ef,u,B.F,new C.d8W(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
bgH(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.ET[B.m.a4(e,8)],i=l.c
i.toString
i=A.ac(i,B.Y,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.r(18)
i=i.a.a>=1024?176:148
t=A.r(18)
s=A.ah(j.j(0.42),1)
r=A.a([j.j(0.42),D.aXw,D.aX9],x.W)
q=A.bh(k,A.ak(l.Q5(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.r(12)
n=A.ah(j.j(0.45),1)
o=A.t(k,A.ak(l.Q5(d),j,k,k,k,21),B.h,k,k,new A.u(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?H.kl:B.cT
m=x.p
return A.aY(!1,B.G,!0,k,A.aB(!1,u,!0,A.t(k,new A.aN(B.V,k,B.a0,B.t,A.a([q,new A.B(B.bf,A.x(A.a([A.M(A.a([o,B.bH,A.b6(k,k,k,k,A.ak(n,v?B.ds:B.a2,k,k,k,18),k,k,new C.d85(l,d),k,k,k,p,B.dG)],m),B.j,k,B.d,B.e,0,k,k),B.bH,A.d(C.dUw(d.b),k,2,B.w,k,k,D.e6g,k,k,k),B.ad,A.d(d.d,k,2,B.w,k,k,L.Ar,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.a3,k,k,new A.u(k,k,s,t,I.a8j,new A.aZ(B.aP,B.b5,B.R,r,B.dv,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.d86(l,d),k,k,k,k,k,k,k),B.h,B.J,0,k,k,k,k,k,B.T)},
boL(){return A.x(A.a([this.akt("Explorar Cat\xe1logo"),B.y,A.dq(new C.d8u(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
Yk(d){return this.b8I(d)},
b8I(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n
var $async$Yk=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.d7F(u,d))
t=d.a
s=u.a1f(t)
r=D.Gb.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.ay()
p=new A.cj(B.aW,t)
o=u.c
o.toString
w=2
return A.b(A.dk(B.M,null,new C.d7G(n,u,s,d,r,q,p),A3.pV,o,!0,!0,!0,AP.dy,null,null,!1,!0,x.H),$async$Yk)
case 2:p.a1$=t
p.Y$=0
return A.j(null,v)}})
return A.k($async$Yk,v)},
bAc(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.ET[B.m.a4(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.V(0,k),h=J.dl(n.ga1F())
h=h.ee(h,new C.d8F(d))
w=h.gD(h)
h=A.r(16)
v=x.O
u=A.r(16)
t=A.ah(B.d0,1)
s=A.ak(n.Q5(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.w,m,m,Az.Tw,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.w,m,m,R.mH,m,m,m))}s=A.a([new A.ab(44,44,s,m),B.W,A.a0(A.x(q,B.n,m,B.ap,B.e,0,B.i),1)],r)
if(i)s.push(D.dfV)
r=j?"Remover dos favoritos":"Favoritar"
q=j?H.kl:B.cT
s.push(A.b6(m,m,m,m,A.ak(q,j?B.ds:B.a2,m,m,m,18),m,m,new C.d8G(n,d),m,m,m,r,B.dG))
s.push(L.Ed)
return A.aY(!1,B.G,!0,h,A.aB(!1,m,!0,A.t(m,A.M(s,B.j,m,B.d,B.e,0,m,m),B.h,m,AA.JP,new A.u(m,m,t,u,m,m,B.k),m,m,m,m,Aq.Mc,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.d8H(n,d),m,m,m,m,m,m,m),B.a3,B.x,0,m,m,m,m,m,B.T)},
aEP(d,e){var w=null,v=D.ET[B.m.a4(e,8)],u=x.p
return A.aB(!1,w,!0,A.t(w,A.M(A.a([A.ak(this.Q5(d),v,w,w,w,24),B.ci,A.a0(A.x(A.a([A.d(C.dUw(d.b),w,1,B.w,w,w,AJ.I1,w,w,w),A.d(d.d,w,1,B.w,w,w,B.bA,w,w,w)],u),B.n,w,B.ap,B.e,0,B.i),1),B.W,A.ak(B.bX,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.hR,w,w,w,w,w,D.b4x,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.d8C(this,d),w,w,w,w,w,w,w)},
bM3(){var w=this.gCm()
return A.x(A.a([this.akt("\xc1reas do Direito"),B.y,A.dq(new C.d8Y(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
aCB(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.Ht("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dq(new C.d8x(t,A.c3(d,0,A.cw(t.ch,"count",x.S),A.a_(d).c).bm(0),e))],w)
if(d.length>t.ch){u=A.hw(s,s,s,s,s,s,s,s,s,B.f,s,s,B.j4,s,s,V.o7,s,s,s,s)
B.c.v(v,A.a([B.L,A.fy(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.d8y(t),u)],w))}return A.x(v,B.ax,s,B.d,B.e,0,B.i)},
brN(d){return this.aCB(d,null)},
Q5(d){var w,v=E.ds(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cb
if(B.b.k(v,"civil"))return Ax.qS
if(B.b.k(v,"constitucional"))return B.c0
if(B.b.k(v,"trabalho"))return B.i0
if(B.b.k(v,"tribut"))return As.oS
if(B.b.k(v,"administr"))return B.e6
if(B.b.k(v,"consumidor"))return Av.O_
if(B.b.k(v,"previd"))return B.ej
if(B.b.k(v,"ambiental"))return At.uN
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cb
w=d.c
if(w==="materias")return B.aO
if(w==="constituicoes")return B.e6
if(w==="leis_penais")return B.cb
if(w==="estatutos")return Am.hh
return B.bY},
bhM(d,e,f){var w,v=this,u=null,t=D.ET[B.m.a4(e,8)],s=d.a,r=B.c.k(v.w,s),q=v.f.V(0,s),p=A.r(16),o=A.t(u,u,B.h,u,u,new A.u(t.j(0.24),u,A.ah(B.d0,1),D.aHm,u,u,B.k),u,14,u,BD.uh,u,u,u,64),n=A.ah(B.d0,1),m=x.p,l=A.a([A.ak(v.Q5(d),t,u,u,u,27),B.bH],m)
if(q){w=A.r(6)
l.push(A.t(u,D.eej,B.h,u,u,new A.u(D.aTB,u,A.ah(I.ZI,1),w,u,u,B.k),u,u,u,u,Ba.MB,u,u,u))}w=r?H.kl:B.cT
l.push(A.b6(u,u,u,u,A.ak(w,r?B.ds:B.a2,u,u,u,18),u,u,new C.d8m(v,d),u,u,u,u,B.dG))
l=A.a([A.M(l,B.j,u,B.d,B.e,0,u,u),B.bH,A.d(C.dUw(d.b),u,2,B.w,u,u,D.e8u,u,u,u)],m)
w=d.d
if(w.length!==0)B.c.v(l,A.a([B.cD,A.d(w,u,1,B.w,u,u,L.Ar,u,u,u)],m))
return A.aY(!1,B.G,!0,u,A.aB(!1,p,!0,A.x(A.a([o,A.a0(A.t(u,A.x(l,B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.x,u,n,D.aH8,u,u,B.k),u,u,u,u,B.ui,u,u,1/0),1)],m),B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,new A.z("mapas-item-"+s,x.O),u,u,u,u,u,u,new C.d8n(v,f,d),u,u,u,u,u,u,u),B.h,B.J,0,u,u,u,u,u,B.T)},
tq(d){return this.bPO(d)},
bPO(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$tq=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eM(t.gCm(),new C.d9g(s),new C.d9h(d))
q=E.dCH(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.fn(new A.R(o,new C.d9i(s),A.a_(o).i("R<1>")))}w=5
return A.b(t.Bd(r,p),$async$tq)
case 5:w=1
break
case 4:w=B.b.O(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aKt(B.c.eM(t.gCm(),new C.d9j(d),new C.d9k(d)),"tema",d.b,B.b.q(B.c.gal(d.d.split("\xb7")))),$async$tq)
case 8:w=1
break
case 7:w=9
return A.b(t.auG(d),$async$tq)
case 9:case 1:return A.j(u,v)}})
return A.k($async$tq,v)},
aAN(d,e){var w=null,v=A.r(16),u=x.p
v=A.a([A.t(w,D.brO,B.h,w,w,new A.u(B.x,w,A.ah(B.d0,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.aa,A.d(d,w,w,w,w,w,A2.Ai,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.L,A.fy(B.cQ,w,e,w)],u))
return new A.B(I.Mx,A.x(v,B.j,w,B.d,B.e,0,B.i),w)},
Ht(d){return this.aAN(d,null)},
Bc(d){return this.b8u(d)},
b8u(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bc=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.l(new C.d7v(u,d))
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
return A.b(A.ad(s,!1).ai(A.bk(new C.d7w(u,d,t),new A.ft("/mapas-mentais/"+d,null),x.z)),$async$Bc)
case 2:if(u.c!=null)u.l(new C.d7x(u))
return A.j(null,v)}})
return A.k($async$Bc,v)},
bAo(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([q.axK(u[s],e),M.fc],w))
return A.x(v,B.ax,null,B.d,B.e,0,B.i)}return q.aCB(C.eRz(q.a1f(q.as),new A.aL(Date.now(),0,!1)),new C.d8M(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.Ht(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.I)(r),++s)B.c.v(v,A.a([q.axK(r[s],e),M.fc],w))
return A.x(v,B.ax,null,B.d,B.e,0,B.i)},
axK(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bK
w=J.P(l)
v=C.dN(w.h(l,"label")).length===0?d:C.dN(w.h(l,"label"))
u=C.dN(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.r(16)
s=A.r(16)
r=A.r(16)
q=A.ah(B.d0,1)
p=A.d(v,m,2,B.w,m,m,B.mF,m,m,m)
o=D.Gb.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aY(!1,B.G,!0,w,A.aB(!1,s,!0,A.t(m,A.M(A.a([D.bss,B.W,A.a0(A.x(A.a([p,B.cD,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,R.mH,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),AZ.i3],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(m,m,q,r,m,m,B.k),m,m,m,m,B.bf,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.d8l(this,e,d),m,m,m,m,m,m,m),B.h,B.x,0,m,m,m,m,m,B.T)},
Ne(d){return this.b8J(d)},
b8J(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Ne=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bK
s=J.P(j)
r=C.dN(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.dN(s.h(j,"item_key"))
q=t.gaLB()
p=A.fn(new A.R(q,new C.d7H(r),A.a_(q).i("R<1>")))
if(p==null){q=C.dN(s.h(j,"item_label")).length===0?C.dN(s.h(j,"label")):C.dN(s.h(j,"item_label"))
o=C.dN(s.h(j,"categoria")).length===0?"materias":C.dN(s.h(j,"categoria"))
n=C.dN(s.h(j,"area"))
m=C.dN(s.h(j,"slug"))
l=C.dN(s.h(j,"lei_id"))
p=new C.ik(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dN(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dN(s.h(j,"label"))
o=C.dN(s.h(j,"tema"))
w=5
return A.b(t.xA(k,d,p,q,C.dN(s.h(j,"subtema")),o),$async$Ne)
case 5:w=1
break
case 4:w=6
return A.b(t.auG(p),$async$Ne)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Ne,v)},
bNM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.d96(),f=new C.d97()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
w.push(new A.dS([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.cd3
w=x.p
v=A.a([D.ebT,B.N,D.eck,B.aK],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.I)(r),++t){q=new A.ap(18,18)
p=new A.as(B.d0,1,B.C,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ap(14,14)
l=new A.as(o[3].j(0.3),1,B.C,-1)
m=A.t(h,A.ak(o[4],o[3],h,h,h,27),B.h,h,h,new A.u(n,h,new A.br(l,l,l,l),new A.aC(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,X.jq,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.awB,h,h,h)
j=B.B.j(0.32)
i=new A.ap(10,10)
l=new A.as(B.d0,1,B.C,-1)
B.c.v(v,A.a([A.t(h,new A.aV(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.ci,new A.aO(1,B.Q,A.x(A.a([n,B.dP,k,F.atT,A.t(h,A.x(A.a([D.efP,B.ad,A.d(o[2],h,h,h,h,h,D.dXv,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(j,h,new A.br(l,l,l,l),new A.aC(i,i,i,i),h,h,B.k),h,h,h,h,B.a_P,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.k),h,h,h,h,B.ei,h,h,h),B.aa],w))}return A.aS(new A.b7(B.Bj,A.x(v,B.ax,h,B.d,B.e,0,B.i),h),h,h,h)},
bOS(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ac(d,B.Y,x.w).w.a.a>=1024?56:16
v=D.Gb.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.w,o,o,R.mH,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dK(p.gaFe(),"Voltar",o),B.ci,A.a0(A.x(A.a([s,B.cD,A.d(v==null?n.b:v,o,1,B.w,o,o,X.jq,o,o,o)],u),B.n,o,B.d,B.e,0,B.i),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bW.j(0.18)
r=A.r(7)
q=A.ah(B.bW.j(0.35),1)
v.push(A.t(o,A.d(B.b.q(B.c.gN(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.dUw,o,o,o),B.h,o,o,new A.u(s,o,q,r,o,o,B.k),o,o,o,o,B.ni,o,o,o))}return A.x(A.a([A.t(o,A.aS(new A.b7(D.Wg,A.M(v,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,I.JS,o,o,o,o,new A.O(w,12,w,12),o,o,o),A.a0(A.dq(new C.d9f(p,w,n)),1)],u),B.j,o,B.d,B.e,0,B.i)},
bAs(d){var w,v,u,t,s,r,q=this,p=E.ds(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.ds(u[v].a)
u=A.dp(u,p,0)}else u=!0
if(u)o.push(new A.X(v,q.fx[v]))}B.c.b9(o,new C.d8O())
if(o.length===0)return q.Ht("Nenhum t\xf3pico encontrado.")
w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.I)(o),++s){r=o[s]
B.c.v(u,A.a([q.bAi(d,r.b,r.a),B.y],w))}return A.x(u,B.ax,null,B.d,B.e,0,B.i)},
bAi(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.TT(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.V(0,q),n=A.r(18),m=A.r(18),l=A.ah(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.e3B,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.bA,s,s,s)],u)
if(o)B.c.v(v,A.a([B.P,D.axG],u))
r=A.a0(A.x(A.a([r,A_.fM,A.M(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?H.kl:B.cT
return A.aY(!1,B.G,!0,s,A.aB(!1,n,!0,A.t(s,A.M(A.a([D.dgB,B.eI,r,A.b6(s,s,s,s,A.ak(v,p?B.ds:B.a2,s,s,s,19),s,s,new C.d8K(t,q,d,e),s,s,s,w,B.dG),AM.oV],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.u(D.aTj,s,l,m,s,s,B.k),s,s,s,s,D.b5g,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.d8L(t,e),s,s,s,s,s,s,s),B.h,B.J,0,s,s,s,s,s,B.T)},
bAr(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.ds(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.ds(s[t].b)
s=A.dp(s,w,0)}else s=!0
if(s)v.push(new A.X(t,m.fy[t]))}if(v.length===0)return m.Ht("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ac(u,B.aB,x.w).w.ax?B.a1:B.a_f
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,T.eY,l,l,l),B.y],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.I)(v),++o){n=v[o]
B.c.v(q,A.a([m.bAh(d,k,n.b,n.a),M.fc],r))}return A.kB(new C.d8N(),A.x(q,B.ax,l,B.d,B.e,0,B.i),B.aE,u,new A.z("mapas-subtemas-"+s,x.O),new A.b_(0,1,x.Y),x.i)},
bAh(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.TT(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.r(14),l=A.ah(B.d0,1),k=B.bW.j(0.14),j=A.ah(B.bW.j(0.3),1)
j=A.t(r,A.aS(A.d(""+(g+1),r,r,r,r,r,D.dXU,r,r,r),r,r,r),B.h,r,r,new A.u(k,r,j,r,r,r,B.ag),r,29,r,r,r,r,r,29)
q=B.b.q(q)
w=B.b.cI(q,A.V("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.a0(A.d(w.length===0?q:w,r,r,r,r,!0,D.dWL,r,r,r),1)
k=o?H.kl:B.cT
k=A.b6(r,r,r,r,A.ak(k,o?B.ds:B.a2,r,r,r,19),r,r,new C.d8I(s,p,d,f,e),r,r,r,r,r)
v=n==null
u=v?P.iY.j(0.18):P.iY
t=v?B.ds:B.f
u=A.bU(u,r,r,r,r,t,r,B.lu,B.uk,r,r,v?D.W3:B.z,r,r)
return A.t(r,A.M(A.a([j,B.W,q,k,A.ct(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.d8J(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.u(B.x,r,l,m,r,r,B.k),r,r,r,r,B.ui,r,r,r)},
bbh(d,e,f,g){var w=null,v=new C.d7T(this),u=A.r(999),t=A.ah(B.d0,1)
return A.t(w,A.M(A.a([v.$4("todos",D.bnw,"Todos",g),v.$4("capitulos",B.aO,"Cap\xedtulos",d),v.$4("favoritos",H.kl,"Favoritos",f),v.$4("concluidos",B.d1,"Conclu\xeddos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.x,w,t,u,w,w,B.k),w,w,w,w,B.f5,w,w,w)},
bNI(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.ds(b4.ay),b8=J.bO(b4.go,new C.d9_(b7)),b9=A.G(b8,b8.$ti.i("K.E"))
b8=A.a_(b9).i("R<1>")
w=b8.i("K.E")
v=A.G(new A.R(b9,new C.d90(b4,c0),b8),w)
u=A.G(new A.R(b9,new C.d91(b4,c0),b8),w)
t=J.bO(b4.go,new C.d92(b4,c0)).gD(0)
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
q=b4.bbh(p,u.length,s,q)
s=J.aq(b4.go)
o=s===0?0:B.l.U(t/s,0,1)
n=x.p
m=A.x(A.a([q,B.y,A.x(A.a([A.M(A.a([D.btd,B.aS,A.a0(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.f98,b5,b5,b5,b5,T.eY,b5,b5,b5),1),A.d(""+B.l.ac(o*100)+"%",b5,b5,b5,b5,b5,B3.axq,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),B.ak,A.fq(B.f.j(0.08),A.r(999),b5,D.feS,6,b5,b5,o,D.aBP)],n),B.ax,b5,B.d,B.e,0,B.i)],n),B.ax,b5,B.d,B.e,0,B.i)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")b8="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else b8=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.da(A.x(A.a([m,b4.Ht(b8)],n),B.ax,b5,B.d,B.e,0,B.i),b5)}s=x.S
l=A.c3(w,0,A.cw(b4.CW,"count",s),A.a_(w).c).bm(0)
k=B.c.aP(l,new C.d93())
q=b4.c
q.toString
q=A.cy(q,B.bx)
j=q==null?b5:q.gc_()
if(j==null)j=B.aX
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.l.ac(c1)+"|"+B.l.aS(j.aW(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gN(l).b+"|"+B.c.gal(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.l.U(c1-28-48-76,80,1/0)
for(q=l.length,g=x.x,f=x.R,e=x.D,d=0,r=0;r<l.length;l.length===q||(0,A.I)(l),++r){a0=l[r]
a1=A.V("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h6(a0.b,a1,"",0)
a1=b4.c.a_(e)
if(a1==null)a1=B.xM
a3=A.a([new A.bq("Art. "+a2,b5,b5,B.a7,b5,b5,b5,b5,b5,b5,D.e66)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bq(" \xb7 "+a4,b5,b5,B.a7,b5,b5,b5,b5,b5,b5,D.dVj))
a4=b4.c.a_(g).w
a5=j.u(0,B.hv)?new A.kW(1):j
a6=new A.te(new A.bq(b5,a3,b5,B.a7,b5,b5,b5,b5,b5,b5,a1.w),B.ai,a4,a5,b5,b5,b5,b5,B.bR,b5,B.cm)
a6.Vc(h)
a1=a6.b.a.c
if(a1.gbd(a1)>d){a1=a6.b.a.c
d=a1.gbd(a1)}a6.p()}a7=k?5+j.aW(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.u
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.I)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.X(b2,b5))
b1=b2}b0.push(new A.X(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.I)(l),++r)q.push(new A.X(b5,l[r]))
B.c.v(b0,q)}b3=A.H(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.I)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.m(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vg(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vg(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vg(s)+" artigos em "+E.vg(p)+" cap\xedtulos"
break
default:b8=E.vg(s)+" artigos"
break}n=A.a([new G.da(A.x(A.a([m,B.aa,A.d(b8,b5,b5,b5,b5,b5,T.eY,b5,b5,b5),B.y],n),B.ax,b5,B.d,B.e,0,B.i),b5),new A.qZ(new A.oL(new C.d94(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.x4(),b5),b5)],n)
if(w.length>l.length){b8=A.hw(b5,b5,b5,b5,b5,b5,b5,b5,b5,B.ds,b5,B.lu,b5,b5,b5,V.o7,b5,b5,b5,b5)
n.push(new G.da(new A.B(B.j4,A.fy(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.f5W,new C.d95(b4),b8),b5),b5))}return new C.aDf(n,b5)},
bB1(d,e,f,g){var w,v,u=this,t=null,s=B.b.cI(e.b,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.TT(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.eS6(e.c),n=A.r(14),m=A.ah(B.d0,1),l=A.a([A.bA(t,t,t,t,t,t,t,t,t,D.e7p,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bA(t,t,t,t,t,t,t,t,t,D.e7A," \xb7 "+k))
k=x.p
l=A.a([A.eQ(A.bA(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.cy(w,B.bx)
w=w==null?t:w.gc_()
w=(w==null?B.aX:w).aW(0,12)
v=o.length===0?t:new A.bZ(B.aP,t,t,A.d(o,t,2,B.w,t,t,By.U6,t,t,t),t)
B.c.v(l,A.a([A_.fM,new A.ab(t,w*1.4*2,v,t)],k))}l=A.a([A.a0(A.x(l,B.n,t,B.d,B.e,0,B.i),1)],k)
k=J.w(u.ga1F(),r)
if((k==null?t:k.b)===!0)l.push(D.dg6)
k=q?H.kl:B.cT
l.push(A.b6(t,t,t,t,A.ak(k,q?B.ds:B.a2,t,t,t,19),t,t,new C.d8D(u,r,d,s,e),t,t,t,t,t))
k=p==null
w=k?P.iY.j(0.18):P.iY
v=k?B.ds:B.f
w=A.bU(w,t,t,t,t,v,t,D.dO7,D.b73,t,t,k?D.W3:B.z,t,t)
l.push(new A.ab(76,t,A.ct(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.d8E(u,o,p,e,d,s),w),t))
return A.t(t,A.M(l,B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.x,t,m,n,t,t,B.k),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.bf,t,t,t)}}
C.a1f.prototype={
A(d){var w=null
return new A.B(Ay.bt,A.M(A.a([A.t(w,w,B.h,w,w,D.WB,w,8,w,w,w,w,w,8),B.ah,A.a0(A.d(this.c,w,w,w,w,w,D.e5A,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.Le.prototype={
K(){return new C.anS(new A.e8(0,!0,null,null,null,A.a([],x.fP),$.ay()),A.a([],x.o))}}
C.anS.prototype={
gIm(){var w,v=this.e
if(v===$){this.a.toString
w=A.pa()
v=new C.ayx(w)
v=this.e=v}return v},
ga_c(){var w=this.Q
return w==null?this.Q=!1:w},
a2(){this.a7()
this.ZK()},
ZK(){var w=0,v=A.l(x.H),u,t=this,s
var $async$ZK=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(O.qX("resumo_mapas"),$async$ZK)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.duz(t,s))
case 1:return A.j(u,v)}})
return A.k($async$ZK,v)},
YQ(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$YQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.ga_c()
u.l(new C.dux(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(O.j8("resumo_mapas",t.d,!1,r,null,s),$async$YQ)
case 2:return A.j(null,v)}})
return A.k($async$YQ,v)},
ger(){var w=this.as
return w===$?this.as=B.c.gN(C.aZ4(A.a([this.a.c],x.B))):w},
gaxS(){var w,v=this
if(C.dN(v.ger().r.h(0,"central")).length!==0)w=C.dN(v.ger().r.h(0,"central"))
else w=C.dN(v.ger().r.h(0,"raiz")).length!==0?C.dN(v.ger().r.h(0,"raiz")):v.ger().f
return w},
gaik(){var w=this,v=!1
if(w.ger().b==="mapa_mental")if(w.vg("ramos").length!==0)v=B.b.k(w.ger().d,"tema-concurso-de-crimes-")||B.b.k(w.ger().d,"tema-crimes-contra-a-vida-")
return v},
gZk(){var w=this,v=w.ger().f.length===0?w.ger().e:w.ger().f,u=w.gaxS(),t=w.vg("ramos")
return C.eNy(u,w.ger().d,t,v)},
aBN(){var w,v,u,t=this.vg("ramos").length
if(this.f.length!==t){w=J.iN(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c7(null,v)
this.f=w}},
b4(d){var w,v,u=this
u.bh(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gN(C.aZ4(A.a([v],x.B)));++u.z
u.gIm().hS()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gIm().lX()
w.d.p()
w.a5()},
va(d){return this.bm0(d)},
bm0(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$va=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aJ.gUb(),$async$va)
case 3:s=t.c
if(s==null){w=1
break}r=A.ac(s,B.aB,x.w).w.ax
w=d<0||d>=t.vg("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.ec(0,B.k7,r?B.a1:B.LX),$async$va)
case 8:case 7:w=1
break
case 5:t.aBN()
s=t.f[d]
q=$.aJ.aR$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.t5(q,0.14,B.jo,B.k7,r?B.a1:D.b2I),$async$va)
case 9:case 1:return A.j(u,v)}})
return A.k($async$va,v)},
gaiq(){var w=B.c.kL(this.gZk(),new C.duS(this))
return w<0?0:w},
z2(d){return this.bPR(d)},
bPR(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$z2=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gZk()
g=B.c.kL(h,new C.duW(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.A(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.duX(r,m).$0()
r.c.eQ()
w=5
return A.b(r.va(m),$async$z2)
case 5:if(r.c==null||!J.A(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pa()
l=new C.ayx(k)
l=r.e=l}w=10
return A.b(l.wf(q),$async$z2)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a2(f)
o=A.am(f)
if(r.c!=null&&J.A(i,r.z)){new C.duY(r).$0()
r.c.eQ()
r.c.a_(x.q).f.aJ(D.dPN)}w=1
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
return A.b(A.fT(B_.e4,null,n),$async$z2)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.A(i,r.z)){w=1
break}r.l(new C.duZ(r))
w=14
return A.b(r.va(-1),$async$z2)
case 14:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z2,v)},
NC(){var w=0,v=A.l(x.H),u,t=this
var $async$NC=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gIm().hS(),$async$NC)
case 5:if(t.c==null){w=1
break}t.l(new C.duy(t))
w=1
break
case 4:w=6
return A.b(t.z2(t.x&&t.r!==-2?t.r:-1),$async$NC)
case 6:case 1:return A.j(u,v)}})
return A.k($async$NC,v)},
ym(d){return this.byo(d)},
byo(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$ym=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.gZk()
q=r.length
if(q===0){w=1
break}s=r[B.m.U(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gIm().hS(),$async$ym)
case 5:w=6
return A.b(t.z2(s),$async$ym)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gIm().hS(),$async$ym)
case 7:if(t.c==null){w=1
break}t.l(new C.duL(t,s))
w=8
return A.b(t.va(s),$async$ym)
case 8:case 1:return A.j(u,v)}})
return A.k($async$ym,v)},
R2(){var w=0,v=A.l(x.H),u,t=this
var $async$R2=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gIm().hS(),$async$R2)
case 3:if(t.c==null){w=1
break}t.l(new C.duN(t))
w=4
return A.b(t.va(-1),$async$R2)
case 4:case 1:return A.j(u,v)}})
return A.k($async$R2,v)},
vg(d){var w,v=this.ger().r.h(0,d)
if(!x.j.b(v))return K.bk
w=J.fv(v,x.f)
w=A.f3(w,new C.duM(),w.$ti.i("K.E"),x.P)
w=A.G(w,A.N(w).i("K.E"))
return w},
aLq(d){var w
if(!x.j.b(d))return B.r
w=J.bC(d,C.dUA(),x.N).bE(0,new C.duV())
w=A.G(w,w.$ti.i("K.E"))
return w},
aLn(){var w=this,v=A.a([C.aZr(w.ger()),w.ger().f,""],x.s)
new C.duU(v).$1(w.ger().r)
if(w.ger().w.length!==0)v.push("Fonte: "+w.ger().w)
return B.c.a3(v,"\n")},
Pw(d,e){return this.boM(d,e)},
boM(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Pw=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aZr(s.ger())
q=C.dN(s.ger().r.h(0,"imagem_url")).length!==0?A.rm(C.dN(s.ger().r.h(0,"imagem_url"))):C.dMp(C.dN(s.ger().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a5n(q,!0),$async$Pw)
case 9:case 7:p=g
k=s.ger().f.length===0?s.ger().e:s.ger().f
o=C.eLA(s.ger().r,s.ger().w,e,p,r,k)
n=C.eNJ(s.ger(),e)
k=$.ro()
j=A.a([B9.RF(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.ht(0,An.ta(A.a([n],x.s),j,J.dNi(n,0,J.aq(n)-4),J.dNi(n,0,J.aq(n)-4))),$async$Pw)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a2(h)
l=A.am(h)
if(d.e!=null)d.a_(x.q).f.aJ(I.zP)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Pw,v)},
OY(d){return this.bkD(d)},
bkD(d){var w=0,v=A.l(x.H),u=this
var $async$OY=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.nH(new A.mv(u.aLn())),$async$OY)
case 2:if(d.e!=null)d.a_(x.q).f.aJ(D.dPS)
return A.j(null,v)}})
return A.k($async$OY,v)},
bGT(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gaiq()+1:0,p=w.gZk().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.duO(w):v
o=n&&o<w.vg("ramos").length?new C.duP(w):v
n=w.r!==-2?new C.duQ(w):v
return new C.ast(u,t,s,r,q,p,new C.duR(w),m,o,n,v)},
ady(d,e,f,g,h,i){var w=null,v=A.bU(f,w,w,w,w,g,w,D.Ss,L.a0R,w,new A.bf(A.r(999),new A.as(e,1,B.C,-1)),w,w,w)
return S.d1(A.ak(h,w,w,w,w,18),w,A.df(B.v,A.d(i,w,1,w,w,w,D.e1E,w,w,w),B.h,B.aU),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pg.h(0,o.ger().b)
if(m==null)m=D.arH
w=A.ac(d,B.Y,x.w).w.a.a>=1024?56:16
v=A.r(999)
u=A.ah(B.f.j(0.14),1)
t=A.a([new A.bt(0,B.ar,B.B.j(0.45),B.rw,24)],x.V)
s=x.p
t=A.cg(!0,new A.B(Bf.a00,new A.bZ(B.v,n,1,new A.b7(A3.pV,A.t(n,A.M(A.a([A.a0(o.gaik()?o.bGT():o.ady(new C.dv_(o,d),D.aVB,D.aSW,D.YA,AX.lb,"Copiar"),1),B.aS,A.a0(o.ady(new C.dv0(o),D.aSA,D.aUm,D.YA,BE.m8,"Compartilhar"),1),B.aS,A.a0(o.ady(new C.dv1(o,d,m),D.aVe,D.aWb,B.f,AT.uR,"Exportar PDF"),1)],s),B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.x,n,u,v,t,n,B.k),n,n,D.fev,n,B.MC,n,n,n),n),n),n),B.X,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.af(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.a9,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.a0(A.x(A.a([u,A.d(o.ger().f.length===0?o.ger().e:o.ger().f,n,1,B.w,n,n,X.jq,n,n,n)],s),B.n,n,B.d,B.e,0,B.i),1)
r=o.ga_c()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga_c()?Y.bE:B.f
p=A.hO(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dK(new C.dv2(d),"Voltar",n),Ae.zM,u,B.P,A.b6(q,n,n,n,A.ak(o.ga_c()?B.e5:B.d1,n,n,n,n,n),n,D.f7q,o.gbbu(),n,n,p,r,n)],s)
if(o.gaik())B.c.v(u,A.a([B.P,A.b6(B.f,n,n,n,B1.Oj,n,D.f86,new C.dv3(o,d),n,n,A.hO(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.by(n,B.M,A.cg(!0,A.x(A.a([A.t(n,A.aS(new A.b7(Bg.jU,A.M(u,B.j,n,B.d,B.e,0,n,n),n),n,n,n),B.h,n,n,I.JS,n,n,n,n,new A.O(w,12,w,12),n,n,n),A.a0(A.bo(!0,n,A.a([A.aS(new A.b7(new A.aD(0,1/0,0,1/0),A.x(A.a([o.bB_(d,v[2])],s),B.ax,n,B.d,B.e,0,B.i),n),n,n,n)],s),o.d,n,B.X,n,n,B.A,!1),1)],s),B.j,n,B.d,B.e,0,B.i),B.X,!0),t,n,n)},
aCA(d,e,f){if(f===0)return B.b9
return A.dq(new C.duK(d,f,e))},
bB_(d,e){var w,v,u,t,s,r=this,q=r.gaxS()
r.aBN()
w=new C.duF(r,q)
switch(r.ger().b){case"infografico":v=r.vg("cards")
u=A.a_(v).i("R<1>")
t=A.G(new A.R(v,new C.duC(),u),u.i("K.E"))
return w.$1(A.dq(new C.duD(r,t,e)))
case"fluxograma":return w.$1(new C.ah3(C.dN(r.ger().r.h(0,"entrada")),r.vg("decisoes"),C.dN(r.ger().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vg("grupos")
return w.$1(new C.aJd(C.dN(r.ger().r.h(0,"raiz")),s.length,e,r.gbrL(),new C.duE(r,s,e),null))
default:return w.$1(B.b9)}},
aAJ(d,e,f){if(A.ac(d,B.aB,x.w).w.ax)return f
return A.kB(new C.duJ(),f,B.aE,A.cA(0,0,380+B.m.a4(e,6)*70,0,0),null,new A.b_(0,1,x.Y),x.i)},
bB3(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.r(14),s=A.r(14),r=A.ah(D.d_,1.2),q=A.t(B.v,A.d(""+e,v,v,v,v,v,D.e1r,v,v,v),B.h,v,v,F.tv,v,24,v,v,v,v,v,24),p=A.r(8),o=x.p
p=A.a([A.M(A.a([q,B.ah,new A.bP(1,B.ao,A.t(v,A.d(f,v,v,v,v,v,B8.TB,v,v,v),B.h,v,v,new A.u(D.dc,v,v,p,v,v,B.k),v,v,v,v,B.f4,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.U2(A.a5(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.Z,A.d(C.U2(A.a5(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dXk,v,v,v)],o))
p.push(B.ak)
p.push(A.d(C.dKY(A.a5(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e44,v,v,v))
p.push(B.Z)
q=g.length
w=q===1?"item":"itens"
p.push(A.M(A.a([new C.a_s(u,D.d_,v),B.bD,A.a0(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.avR,v,v,v),1),D.a3d],o),B.j,v,B.d,B.e,0,v,v))
return this.aAJ(d,u,A.aY(!1,B.G,!0,v,A.aB(!1,t,!0,A.t(v,A.x(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.f,v,r,s,v,v,B.k),v,v,v,v,Al.qC,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.duT(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.J,0,v,v,v,v,v,B.T))},
aeS(d,e,f,g,h,i,j){var w=null
A.dk(B.J,w,new C.duI(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
bml(d,e,f,g,h){return this.aeS(d,e,f,g,h,"","")},
bhK(d,e,f,g,h,i){var w,v=null,u=A.r(14),t=A.r(14),s=A.ah(D.d_,1.2),r=A.t(v,v,B.h,D.d_,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.t(B.v,A.d(""+e,v,v,v,v,v,D.dUC,v,v,v),B.h,v,v,F.tv,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.W,A.a0(A.d(i,v,v,v,v,v,D.e7h,v,v,v),1)],q))
p=A.M(p,B.n,v,B.d,B.e,0,v,v)
w=A.r(8)
return this.aAJ(d,e-1,A.aY(!1,B.G,!0,v,A.aB(!1,u,!0,A.t(v,A.x(A.a([r,new A.B(Al.qC,A.x(A.a([p,B.y,A.t(v,A.d(f,v,v,v,v,v,Bs.awn,v,v,v),B.h,v,v,new A.u(D.dc,v,v,w,v,v,B.k),v,v,v,v,AR.kg,v,v,v),M.fc,A.d(g,v,v,v,v,v,D.e6K,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.a3,v,v,new A.u(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.duA(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.J,0,v,v,v,v,v,B.T))}}
C.ain.prototype={
a4b(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
bz0(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.r
w=J.bC(v,this.gbQB(),x.N).bE(0,new C.ciz())
w=A.G(w,w.$ti.i("K.E"))
return w},
bKj(d,e){var w=null,v=new C.ciC(),u=A.r(999),t=A.ah(D.d_.j(0.35),1)
return new A.bZ(B.ab,w,w,A.df(B.ab,A.t(w,A.M(A.a([v.$2(B.i1,"Mapa"),B.W,v.$2(B.fH,""+d+" ramos"),B.W,v.$2(Ag.yn,""+e+" elementos")],x.p),B.j,w,B.d,B.H,0,w,w),B.h,w,w,new A.u(D.aUP,w,t,u,w,w,B.k),w,w,D.f9S,w,A9.oG,w,w,w),B.h,B.aU),w)},
bxm(d,e){var w,v=J.P(d)
if(!J.A(v.h(d,"aprofundamento"),!0))return F.abK[B.m.a4(e,6)]
w=this.a4b(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Ag.yn
if(B.b.k(w,"rota"))return Bl.lf
if(B.b.k(w,"palavras"))return B.a34
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.cw
return B.fH},
bB2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.P(j),h=l.a4b(i.h(j,"titulo")),g=C.U2(j),f=C.dKY(j),e=l.bz0(j),d=l.a4b(i.h(j,"nota")),a0=J.A(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.r(12)
t=A.r(8)
t=A.t(k,A.d(h,k,k,k,k,k,A4.avq,k,k,k),B.h,k,k,new A.u(D.dc,k,k,t,k,k,B.k),k,k,k,k,AQ.xY,k,k,k)
s=l.bxm(j,a2)
r=x.p
s=A.a([A.M(A.a([new A.bP(1,B.ao,t,k),B.ah,new A.B(Bp.m1,A.ak(s,a0?D.d_:D.dc,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([M.fc,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.af(k,k,D.d_,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.a9,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ak)
s.push(A.d(f,k,k,k,k,k,D.e3g,k,k,k))
s.push(B.Z)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.I)(e),++q){p=e[q]
o=B.b.ck(p,":")
if(o>2&&o<=34){n=B.b.Z(p,0,o)
m=B.b.q(B.b.aC(p,o+1))
n=A.a([new A.bq(n+": ",k,k,B.a7,k,k,k,k,k,k,D.e8I),new A.bq(m,k,k,B.a7,k,k,k,k,k,k,D.avN)],t)
n=A.eQ(new A.bq(k,n,k,B.a7,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.avN,k,k,k)
i.push(new A.B(Bh.M1,new A.aV(B.F,B.d,B.e,B.n,k,B.i,k,0,A.a([D.deW,B.P,new A.aO(1,B.Q,n,k)],r),k),k))}if(d.length!==0){w=A.r(8)
t=A.ah(D.d_,1.2)
i.push(A.t(k,new A.aN(B.V,k,B.a0,B.h,A.a([A.d(d,k,k,k,k,k,D.e7G,k,k,k),A.bh(k,A.t(k,D.dIy,B.h,k,k,new A.u(F.jx,k,k,A.r(4),k,k,B.k),k,k,k,k,AE.f6,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.u(B.f,k,t,w,k,k,B.k),k,k,k,Af.jB,Bj.Mb,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.M(A.a([new C.a_s(a2,D.d_,k),B.bD,A.a0(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.avR,k,k,k),1),D.a3d],r),B.j,k,B.d,B.e,0,k,k))}return A.bz(k,!0,k,A.aY(!1,B.G,!0,k,A.aB(!1,u,!0,new A.b7(Ah.Bk,new A.B(Bo.kf,A.x(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.ciA(l,a1,j),k,k,k,k,k,k,k),B.h,B.J,0,k,k,k,k,k,B.T),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.ciB(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a8,k)},
bnN(d,e,f){if(A.ac(d,B.aB,x.w).w.ax)return f
return A.kB(new C.ciy(),f,B.aE,A.cA(0,0,380+B.m.a4(e,6)*70,0,0),null,new A.b_(0,1,x.Y),x.i)},
A(d){return A.dq(new C.ciD(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.aK7.prototype={
aK(d,e){var w,v,u
$.aG()
w=A.b3()
w.r=D.dc.gB(0)
w.c=2
w.d=B.bM
for(v=e.b,u=0;u<v;){d.bL(new A.v(1,u),new A.v(1,u+3),w)
u+=8}},
cK(d){return!1}}
C.aSz.prototype={
aK(d,e){var w,v,u,t,s,r,q
$.aG()
w=A.b3()
w.r=D.dc.gB(0)
w.c=2
w.d=B.bM
w.b=B.bc
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bL(new A.v(r,s),new A.v(r+3,s),w)
r+=7}q=new A.bW($.aG().r,B.aq,null,null,A.a([],x.gr))
u=v-6
q.L(new A.cR(u,1))
q.L(new A.bj(v,s))
q.L(new A.bj(u,t-1))
d.bt(q,w)},
cK(d){return!1}}
C.aJd.prototype={
A(d){return A.dq(new C.c1J(this))}}
C.aVQ.prototype={
aK(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aG()
w=A.b3()
w.r=D.dc.gB(0)
w.b=B.bc
w.c=2
w.d=B.bM
v=new C.dtM(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.v(t,0),new A.v(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.v(B.c.gN(p),r),new A.v(B.c.gal(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.I)(p),++o){n=p[o]
v.$2(new A.v(n,r),new A.v(n,s))
m=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
m.r=F.jx.gB(0)
d.b0(new A.v(n,q),6,m)
m=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
m.r=D.dc.gB(0)
m.c=1.4
m.b=B.bc
d.b0(new A.v(n,q),6,m)}},
cK(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.ah3.prototype={
K(){return new C.ah4(A.a([],x.f7),new A.c7(null,x.C))}}
C.ah4.prototype={
acG(){$.aJ.p1$.push(new C.c7Y(this))},
aFd(d){this.l(new C.c7Z(this,d))
this.acG()},
bSI(){this.l(new C.c8_(this))
this.acG()},
bIA(){this.l(B.c.gzh(this.d))
this.acG()},
ahO(d,e,f){var w=null,v=A.r(14),u=A.ah(D.d_,1.2)
return A.t(w,A.x(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.avW,w,w,w),B.dP,A.d(e,w,w,w,w,w,D.e0G,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.f,w,u,v,w,w,B.k),w,w,w,w,B.af,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.ahO("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.w(o.a.d[w],m)
t=t==null?n:B.b.q(J.a3(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.w(r.d[w],"seSim")
s=s==null?n:B.b.q(J.a3(s))
if(s==null)s=""}else{s=J.w(r.d[w],"seNao")
s=s==null?n:B.b.q(J.a3(s))
if(s==null)s=""}r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a3(r))
if((r==null?"":r).length===0)r=""
else{r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a3(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Rd,o.ahO("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ac(d,B.aB,x.w).w.ax?B.a1:B.hb
s=A.r(14)
r=A.ah(D.dc,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.avW,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.Rd,new A.hl(new A.hD(A.t(n,A.x(A.a([q,B.Z,A.fq(D.aSN,A.r(999),n,n,7,n,n,p,D.aBK),B.aa,A.d(C.dN(J.w(o.a.d[i],m)),n,n,n,n,n,D.e5L,n,n,n),B.L,A.M(A.a([A.a0(S.d1(AV.oX,n,D.eiM,new C.c80(o),A.bU(D.d_,n,n,n,n,n,n,D.Ss,n,n,n,n,n,n)),1),B.W,A.a0(S.d1(B.hC,n,D.eaF,new C.c81(o),A.bU(B.f,n,n,n,n,D.dc,n,D.Ss,n,n,n,D.aHL,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.ax,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.f,n,r,s,n,n,B.k),n,n,new A.z(i,x.ac),n,B.ei,n,n,n),t,n,B.aE,B.aH,new C.c82(),A.jX(),n),u)],h))}else B.c.v(l,A.a([D.Rd,new A.hl(o.ahO("Resultado",o.a.e,D.d_),u),B.L,A.fk(D.bwy,n,D.eli,o.gbIz(),A.hw(n,n,n,n,n,n,n,n,n,D.d_,n,n,B.j4,n,n,D.aHJ,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.aa,A.mG(D.bwV,n,D.ejR,o.gbSH(),A.i2(n,n,n,n,n,n,n,n,n,n,n,D.d_,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.x(l,B.ax,n,B.d,B.e,0,B.i)}}
C.aoc.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.apw.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.apC.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.aBo.prototype={
hX(d){if(!(d.b instanceof A.nX))d.b=new A.nX(null,null,B.O)},
a5z(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bBk(d)
switch(x.r.a(A.aw.prototype.gak.call(r)).b.a){case 0:v=d.b
v.toString
u=A.N(r).i("bB.1")
t=u.a(v).en$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).en$}return s-w
case 1:v=d.b
v.toString
u=A.N(r).i("bB.1")
t=u.a(v).aZ$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aZ$}return s-w}},
bBk(d){var w,v,u,t=this
switch(x.r.a(A.aw.prototype.gak.call(d)).b.a){case 0:w=t.aF$
for(v=A.N(t).i("bB.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aZ$}return 0
case 1:w=t.dF$
for(v=A.N(t).i("bB.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).en$}return 0}},
K_(d){var w,v=d.b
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
cn(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.aw.prototype.gak.call(a4)).f,a8=a6.a(A.aw.prototype.gak.call(a4)).z,a9=a6.a(A.aw.prototype.gak.call(a4)).Q
switch(a6.a(A.aw.prototype.gak.call(a4)).b.a){case 0:w=new A.X(a4.aF$,a4.gtG())
break
case 1:w=new A.X(a4.dF$,a4.gw4())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.y(A.aR("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.w_(a6.a(A.aw.prototype.gak.call(a4)),0,q)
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
r.ds(t.bZ1(l,j,q+a6.a(A.aw.prototype.gak.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.oM(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dG(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:j=new A.v(0,e)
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
r=a4.aF$
for(t=A.N(a4).i("bB.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dG(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dG(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:j=new A.v(0,i.a.b-a0)
break
case 0:j=new A.v(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aZ$}a7=d}a1=a4.zg(a6.a(A.aw.prototype.gak.call(a4)),Math.min(a6.a(A.aw.prototype.gak.call(a4)).d,0),q)
a2=A.az(a7,0,a6.a(A.aw.prototype.gak.call(a4)).r)
a4.dy=A.oM(a1,q>a6.a(A.aw.prototype.gak.call(a4)).r||a6.a(A.aw.prototype.gak.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.wZ(a6.a(A.aw.prototype.gak.call(a4)).a,a6.a(A.aw.prototype.gak.call(a4)).b)
A:{if(B.fS===a3){j=new A.v(0,a2-t.a.b-r.dy.c)
break A}if(B.ht===a3){j=new A.v(a2-t.a.a-r.dy.c,0)
break A}if(B.kR===a3||B.fg===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aK(d,e){var w,v,u,t,s,r=this.dF$
for(w=A.N(this).i("bB.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.f1(r,new A.v(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).en$}},
fC(d,e){var w=d.b
w.toString
x.g.a(w).a56(e)},
UM(d,e,f){var w,v,u,t,s=this.aF$
for(w=A.N(this).i("bB.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.K_(s)
if(d.aNQ(0,e,s.gaSo(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aZ$}return!1},
kW(d){var w,v,u=this.aF$
for(w=A.N(this).i("bB.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aZ$}}}
C.aRk.prototype={
ba(d){var w,v,u
this.fL(d)
w=this.aF$
for(v=x.y;w!=null;){w.ba(d)
u=w.b
u.toString
w=v.a(u).aZ$}},
b3(d){var w,v,u
this.fz(0)
w=this.aF$
for(v=x.y;w!=null;){w.b3(0)
u=w.b
u.toString
w=v.a(u).aZ$}}}
C.ax7.prototype={
bl(d){var w=new C.ahP(!0,this.e,null,new A.cL(),A.bJ())
w.bj()
w.sc0(null)
return w},
bB(d,e){var w
x.cQ.a(e)
e.stT(0,!0)
w=this.e
if(!w.u(0,e.az)){e.az=w
e.aoS()}}}
C.ahP.prototype={
stT(d,e){return},
gmu(){var w=this.P$
return w!=null},
gj7(){var w=this.P$
return w!=null},
Fo(d){var w=d==null?A.e_w(null):d
w.sUQ(this.az)
return w}}
C.aDf.prototype={
ey(d){return new C.aSV(A.jl(null,null,x.h),this,B.dS)},
bl(d){var w=new C.aBo(0,null,null,A.bJ())
w.bj()
return w}}
C.aSV.prototype={}
var z=a.updateTypes(["C(ik)","C(rr)","C(iW)","c(Q?)","~()","ik()","c(ik)","Le(D)","a9<~>()","L<iW>(@)","L<rr>(@)","C(Hj)","p(ik)","p(ik,ik)","a9<L<rr>>()","DA(U<c,@>)","C(DA)","a9<L<iW>>()","c(iW)","a9<iW?>()","a9<~>(ik)","L<ls>(@)","L<ik>(@)","L<iW>(L<L<iW>>)","C(aW<c,fr>)","C(oU)","~(ik)","D6(D,aD)","p(+(p,oU),+(p,oU))","m({colunas!p,construir!m(D,p),total!p})","C(U<c,@>)","iW(U<c,@>)","a9<iW>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})"])
C.dzm.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:46}
C.dB9.prototype={
$1(d){return d.length!==0},
$S:1}
C.dCw.prototype={
$1(d){return J.A(J.w(d,"aprofundamento"),!0)},
$S:14}
C.dCx.prototype={
$1(d){return C.TK(J.w(d,"titulo"))},
$S:63}
C.dCy.prototype={
$1(d){return d.length!==0},
$S:1}
C.dCz.prototype={
$1(d){return!C.dSt(d)},
$S:14}
C.dCA.prototype={
$1(d){return C.TK(J.w(d,"titulo"))},
$S:63}
C.dCB.prototype={
$1(d){return d.length!==0},
$S:1}
C.dCC.prototype={
$1(d){return!C.dSt(d)},
$S:14}
C.dCD.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a7(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dCE.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a7(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dAK.prototype={
$2(d,e){return B.m.a4(d*17+e,1000003)},
$S:58}
C.dxO.prototype={
$1(d){return d.length!==0},
$S:1}
C.dIZ.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dJ_.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJ0.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJ1.prototype={
$1(d){return d.length!==0},
$S:1}
C.dEU.prototype={
$1(d){var w=D.cW6.h(0,d)
return w==null?d:w},
$S:7}
C.dAi.prototype={
$1(d){var w=d.length
return w>3&&B.b.cL(d,"s")?B.b.Z(d,0,w-1):d},
$S:7}
C.dAh.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.dIh.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a33(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.d0([r,e,f,t?g:0]))}},
$S:1503}
C.dIo.prototype={
$1(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
$S:101}
C.dIj.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return K.bk
w=J.fv(v,x.f)
w=A.f3(w,new C.dIk(),w.$ti.i("K.E"),x.P)
w=A.G(w,A.N(w).i("K.E"))
return w},
$S:593}
C.dIk.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:46}
C.dIm.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bC(d,this.a,x.N).bE(0,new C.dIn())
w=A.G(w,w.$ti.i("K.E"))}else w=B.r
return w},
$S:350}
C.dIn.prototype={
$1(d){return d.length!==0},
$S:1}
C.dIl.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.P(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:256}
C.dIi.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:14}
C.dGU.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dGV.prototype={
$1(d){return this.a.E(0,B.fm.bF(d))},
$S:2}
C.dyt.prototype={
$1(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
$S:101}
C.dyj.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fv(v,x.f)
w=A.f3(w,new C.dyk(),w.$ti.i("K.E"),x.P)
w=A.G(w,A.N(w).i("K.E"))}else w=A.a([],x.t)
return w},
$S:593}
C.dyk.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:46}
C.dyd.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:14}
C.dyl.prototype={
$1(d){return B.l.aS(d,1)},
$S:498}
C.dyr.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eDf(d)+") Tj ET"},
$S:1505}
C.dyo.prototype={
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
$S:1506}
C.dyc.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1507}
C.dya.prototype={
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
$S:254}
C.dyp.prototype={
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
$S:1509}
C.dyq.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1510}
C.dyi.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1511}
C.dyb.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dyn.prototype={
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
$S:1512}
C.dym.prototype={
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
$S:254}
C.dy8.prototype={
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
$S:254}
C.dye.prototype={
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
$S:1513}
C.dy6.prototype={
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
$S:254}
C.dy9.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.et("")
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
$S:1514}
C.dys.prototype={
$1(d){return d===0?399:483},
$S:216}
C.dyg.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.bC(v,this.a,x.N).bE(0,new C.dyh())
w=A.G(w,w.$ti.i("K.E"))}else w=A.a([],x.s)
return w},
$S:1515}
C.dyh.prototype={
$1(d){return d.length!==0},
$S:1}
C.dy7.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t)u+=C.a33("- "+w[t],56).length
w=this.b
v=J.P(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a33(s,58).length
p=C.U2(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a33(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:595}
C.dyf.prototype={
$1(d){return this.a.E(0,B.fm.bF(d))},
$S:2}
C.dKZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dts.prototype={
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
return new A.aN(B.v,s,B.a0,B.t,A.a([A.cW(0,A.eO(s,s,s,new C.aNX(v,u,r,this.b,s),B.aZ),s,0,0,0),A.hn(A.hR(B.v,A.ak(Bn.NJ,r,s,s,s,19),s,1-0.12*t,s,s),new A.v(0,1.6*t))],x.p),s)},
$S:70}
C.dCG.prototype={
$0(){return A.H(x.N,x.P)},
$S:596}
C.dCF.prototype={
$0(){return A.H(x.N,x.P)},
$S:596}
C.dE3.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dE4.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJv.prototype={
$1(d){var w,v=A.V('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a7(d,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
v=A.a7(v,w," ")
w=A.V("\\s+-\\s+",!0,!1,!1,!1)
v=A.a7(v,w," - ")
w=A.V("( - )+",!0,!1,!1,!1)
v=B.b.q(A.a7(v,w," - "))
w=A.V("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a7(v,w,"")},
$S:7}
C.dL4.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dL5.prototype={
$1(d){return d.length!==0},
$S:1}
C.dCW.prototype={
$1(d){return d.a>=this.a},
$S:1518}
C.dCX.prototype={
$1(d){return d.b},
$S:1519}
C.dG6.prototype={
$1(d){return B.b.k(E.ds(d.b+" "+d.d),this.a)},
$S:z+0}
C.dM6.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a4((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+12}
C.dM5.prototype={
$2(d,e){var w=this.a
return J.qa(w.$1(d),w.$1(e))},
$S:z+13}
C.dEp.prototype={
$1(d){return E.ds(d.b)},
$S:z+6}
C.dEq.prototype={
$1(d){return E.ds(d.r)},
$S:z+6}
C.dEd.prototype={
$0(){return C.dwL(this.a)},
$S:z+14}
C.dJL.prototype={
$1(d){return d.toUpperCase()},
$S:7}
C.dMw.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gby(w)}else w=!1
return w},
$S:z+2}
C.dEF.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gby(w)}else w=!1
return w},
$S:z+2}
C.dA4.prototype={
$2(d,e){return new A.aW(J.a3(d),e,x.e1)},
$S:213}
C.dEo.prototype={
aXJ(d,e,a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a0(d).aD(0,"chave, metadados").aa("user_id",g.a).cb(0,e,!1).bD(500).aL(0,B.fB),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dt(q,x.P),l=A.N(g),g=new A.b0(g,g.gD(g),l.i("b0<aU.E>")),l=l.i("aU.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.q(J.a3(j))
n=i==null?"":i
if(J.aq(n)===0)continue
J.bi(p,n)
m=C.e8l(J.w(o,"metadados"))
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
$3(d,e,f){return this.aXJ(d,e,f)},
$S:1520}
C.dEm.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.h(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a0("mapas_sugeridos").aD(0,"chave, titulo, subtitulo, categoria, metadados").aa("ativo",!0).cb(0,"ordem",!0).bD(60).aL(0,B.fB),$async$$0)
case 6:r=a0
for(n=J.dt(r,x.P),m=A.N(n),n=new A.b0(n,n.gD(n),m.i("b0<aU.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("aU.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.q(J.a3(h))
p=g==null?"":g
if(J.aq(p)===0)continue
l.push(p)
o=A.H(j,i)
h=J.w(q,"titulo")
h=h==null?null:B.b.q(J.a3(h))
if(h==null)h=""
J.bm(o,"label",h)
h=J.w(q,"categoria")
h=h==null?null:B.b.q(J.a3(h))
if(h==null)h=""
J.bm(o,"categoria",h)
J.e4(o,C.e8l(J.w(q,"metadados")))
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
C.dEn.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a0("mapas_sobre").aD(0,"titulo, descricao, quando_usar, cor, icone").aa("ativo",!0).cb(0,"ordem",!0).bD(20).aL(0,B.fB),$async$$0)
case 6:r=e
q=J.dt(r,x.P)
q=new A.aa(q,new C.dEk(),A.N(q).i("aa<aU.E,DA>")).bE(0,new C.dEl())
p=A.G(q,q.$ti.i("K.E"))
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
C.dEk.prototype={
$1(d){var w=J.P(d)
return new C.DA(C.dN(w.h(d,"titulo")),C.dN(w.h(d,"descricao")),C.dN(w.h(d,"quando_usar")),C.dN(w.h(d,"cor")),C.dN(w.h(d,"icone")))},
$S:z+15}
C.dEl.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
C.dEG.prototype={
$0(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a3i("","",2e4),$async$$0)
case 7:r=e
q=C.dVx(r)
if(J.aq(q)===0)$.dAt=null
w=8
return A.b(C.aZ5(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.dAt=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+17}
C.dFe.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gby(w)}return w},
$S:z+2}
C.dFf.prototype={
$1(d){return d.d},
$S:z+18}
C.dzW.prototype={
$1(d){return A.bT(d,x.N,x.z)},
$S:46}
C.dzX.prototype={
$1(d){var w=C.ebK(d)
w=w==null?null:w.h(0,"item_key")
return J.A(w,this.a)},
$S:14}
C.dwQ.prototype={
$1(d){var w=d.r
return w.gby(w)},
$S:z+2}
C.dEt.prototype={
$0(){var w=0,v=A.l(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aYd(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.e6Q.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+19}
C.dBZ.prototype={
$1(d){return new C.Le(this.a,null)},
$S:z+7}
C.bVW.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.f()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.r(999)
t=A.a([new A.bt(0,B.ar,F.jx.j(o.a.d?0.32:0.18),B.nA,12)],x.V)
s=A.r(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.af(p,p,D.dc,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.a9,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.t(p,A.dL(s,new A.aN(B.v,p,B.a0,B.t,A.a([new A.B(new A.O(o,0,o,0),A.M(A.a([r,A5.iH,A.ak(B.E3,D.dc,p,p,p,n?17:15)],q),B.j,p,B.d,B.H,0,p,p),p),A.bh(-12,A.lj(0.32,A.t(p,p,B.h,p,p,new A.u(p,p,p,p,p,new A.aZ(B.ab,B.aG,B.R,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.a3,p),B.h,p,p,new A.u(p,p,p,u,t,D.bYv,B.k),p,v,p,p,p,p,p,p)},
$S:211}
C.drU.prototype={
$2(d,e){return A.dq(new C.drT(this.a))},
$S:202}
C.drT.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.cpF[u].a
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
l=A.d(s,k,1,k,k,!1,new A.o(!0,l,k,k,k,k,p,B.K,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dV(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.th(A.bSg(-0.06+n*0.12),B.v,!0,k,l,k),k))}return new A.aN(B.V,k,B.a0,B.t,i,k)},
$S:96}
C.d8A.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d8c.prototype={
$1(d){return Ab.Fa},
$S:z+21}
C.d8d.prototype={
$1(d){return D.abU},
$S:z+22}
C.d8e.prototype={
$1(d){return D.Fc},
$S:z+9}
C.d8f.prototype={
$1(d){return D.Fc},
$S:z+9}
C.d8g.prototype={
$1(d){var w=J.P(d),v=A.G(w.h(d,0),x.m),u=v
J.e4(u,w.h(d,1))
return u},
$S:z+23}
C.d8h.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.P(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.H(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.I)(q),++t){v=q[t]
J.bm(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.I)(q),++t){u=q[t]
J.bm(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.eJz(q)
w=r.id=!1
r.k4=(J.bG(r.d)?J.bG(r.e):w)?y.f:null},
$S:0}
C.d8i.prototype={
$0(){var w=this.a
w.id=!1
w.k4=y.f},
$S:0}
C.d8j.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.d8k.prototype={
$1(d){return D.vh},
$S:z+10}
C.d88.prototype={
$0(){return this.a.k3=this.b.a},
$S:0}
C.d89.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.d8B.prototype={
$1(d){return d.length!==0},
$S:1}
C.d8a.prototype={
$2(d,e){var w=J.a3(d),v=x.N,u=x.z
v=x.f.b(e)?J.cZ(e,v,u):A.H(v,u)
return new A.aW(w,v,x.aw)},
$S:1521}
C.d8b.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.cm(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.dl(q),q=q.gS(q);q.t();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.G(u,A.N(u).c)
r.w=q
q=A.cm(w.b,v)
q.v(0,s.r)
q=A.kj(q,60,A.N(q).c)
q=A.G(q,A.N(q).i("K.E"))
r.x=q
q=A.ca(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.d7Y.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.R(v,new C.d7W(t),A.a_(v).i("R<1>")))
t=w}else{w=u.w
v=A.a_(w).i("R<1>")
t=A.G(new A.R(w,new C.d7X(t),v),v.i("K.E"))}u.w=t},
$S:0}
C.d7W.prototype={
$1(d){return d!==this.a},
$S:1}
C.d7X.prototype={
$1(d){return d!==this.a},
$S:1}
C.d8Q.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.R(t,new C.d8P(v),A.a_(t).i("R<1>")))
w.x=A.c3(u,0,A.cw(60,"count",x.S),x.N).bm(0)},
$S:0}
C.d8P.prototype={
$1(d){return d!==this.a},
$S:1}
C.d7I.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.Px
w.fy=D.Py
if(u==="materias")v=D.vh
else{u=v.r
v=$.dS5.h(0,u.length!==0?u:v.a)
if(v==null)v=D.vh}w.go=v
w.k1=B.c.gae(v)
w.at="todos"},
$S:0}
C.d7J.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.d7K.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d7L.prototype={
$1(d){return D.vh},
$S:z+10}
C.d7M.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.d7N.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d7O.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.d7P.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.aj(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bi(p,new N.Bs(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.d7Q.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d9l.prototype={
$0(){var w=this.a
w.fr=null
w.ay=""},
$S:0}
C.d9m.prototype={
$0(){var w=this.a
w.dy=null
w.ay=""},
$S:0}
C.d9n.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.d98.prototype={
$0(){return this.a.k2=!0},
$S:0}
C.d99.prototype={
$0(){var w=this.a,v=A.ca(w.f,x.N,x.m),u=this.b,t=u.d
J.bm(v,t,u)
J.bm(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.d9a.prototype={
$0(){return this.a.k2=!1},
$S:0}
C.d7R.prototype={
$1(d){return new C.Le(this.a,null)},
$S:z+7}
C.d7S.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.d8p.prototype={
$1(d){return d.a==="mapa_mental"},
$S:597}
C.d8q.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:597}
C.d8r.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aS(A.t(q,q,B.h,q,q,new A.u(B.f.j(0.18),q,q,A.r(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.L,A.M(A.a([D.b90,A.b6(q,q,q,q,B0.Ef,q,q,new C.d8o(d),q,q,q,q,q)],p),B.j,q,B.d,B.e,0,q,q),B.aa,o.axH(d,n,0,!0,m.k(0,n.a)),B.L,D.emG,B.Z],p)
for(w=A.qv(r.d,0,x.dr),v=J.aj(w.a),w=w.b,u=new A.n4(v,w);u.t();){t=u.c
t=t>=0?new A.X(w+t,v.gC(v)):A.aF(A.ep())
s=t.b
B.c.v(n,A.a([o.axH(d,s,t.a+1,!1,m.k(0,s.a)),B.Z],p))}return A.cg(!0,A.t(q,A.dE(A.x(n,B.ax,q,B.d,B.e,0,B.i),q,B.D,q,q,q,q,!1,B.A),B.h,q,q,D.aK7,q,q,q,B.fj,BC.Da,q,q,q),B.X,!1)},
$S:45}
C.d8o.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.d87.prototype={
$0(){A.ad(this.a,!1).aG(this.b.a)
return null},
$S:0}
C.d8S.prototype={
$1(d){var w=null
return A.cg(!0,A.t(w,A.x(A.a([A.t(w,D.bvr,B.h,w,w,new A.u(B.bW.j(0.16),w,A.ah(B.bW.j(0.4),1),w,w,w,B.ag),w,58,w,w,w,w,w,58),B.aa,D.ebd,B.N,D.egG,Q.bQ,A.ct(AF.axT,w,new C.d8R(d),A.bU(B.bW,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.H,0,B.i),B.h,w,w,D.aKw,w,w,w,B.fj,D.b60,w,w,w),B.X,!1)},
$S:45}
C.d8R.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.d9b.prototype={
$1(d){var w=null
return A.aS(new A.b7(D.Wg,d,w),w,w,w)},
$S:338}
C.d9c.prototype={
$0(){var w,v=this.a
if(v.id)v=D.dfd
else{w=v.k4
v=w!=null&&this.b.length===0?v.aAN(w,v.gbAZ()):v.brN(this.b)}return v},
$S:90}
C.d8T.prototype={
$1(d){return E.ds(d.x)===E.ds(this.a.a)},
$S:z+0}
C.d8U.prototype={
$0(){var w=this.a.a,v=E.ds(w)
return new C.ik("materia:"+A.a7(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+5}
C.d8z.prototype={
$3(d,e,f){return D.aY8},
$S:65}
C.d7Z.prototype={
$0(){return this.a.Bc("favoritos")},
$S:0}
C.d8_.prototype={
$0(){return this.a.Bc("recentes")},
$S:0}
C.d80.prototype={
$0(){return this.a.Bc("sugeridos")},
$S:0}
C.d81.prototype={
$0(){return this.a.Bc("sobre")},
$S:0}
C.d83.prototype={
$1(d){var w=this.a
return w.l(new C.d82(w,d))},
$S:2}
C.d82.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.d84.prototype={
$0(){this.a.co(0,B.c3)
this.b.$1("")},
$S:0}
C.d8W.prototype={
$2(d,e){return B.W},
$S:11}
C.d8V.prototype={
$2(d,e){return this.a.bgH(this.b[e],e)},
$S:23}
C.d86.prototype={
$0(){return this.a.tq(this.b)},
$S:0}
C.d85.prototype={
$0(){var w=this.b
return this.a.aht(w.a,w,w.b)},
$S:0}
C.d8u.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cy(t,B.bx)
t=t==null?w:t.gc_()
return A.nM(w,B.D,new A.kA(v,10,10,1,68*(t==null?B.aX:t).aW(0,10)/10),new C.d8t(u),11,w,w,B.d2,!0)},
$S:128}
C.d8t.prototype={
$2(d,e){var w,v,u=null,t=D.c2a[e],s=this.a,r=t.a,q=s.a1f(r).length,p=A.r(16),o=A.r(16),n=A.ah(B.f.j(0.1),1),m=A.ak(t.b,t.c,u,u,u,20),l=D.Gb.h(0,r)
l.toString
l=A.df(B.ab,A.d(l,u,1,u,u,!1,AI.aw2,u,u,u),B.h,B.aU)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aY(!1,B.G,!0,u,A.aB(!1,p,!0,A.t(u,A.M(A.a([m,B.ah,A.a0(A.x(A.a([l,A.d(w,u,1,u,u,u,L.Ar,u,u,u)],v),B.n,u,B.ap,B.e,0,B.i),1),A.ak(B.bX,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(B.x,u,n,o,u,u,B.k),u,u,u,u,Aq.Mc,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.d8s(s,t),u,u,u,u,u,u,u),B.h,B.J,0,u,u,u,u,u,B.T)},
$S:67}
C.d8s.prototype={
$0(){return this.a.Yk(this.b)},
$S:0}
C.d7F.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.d7G.prototype={
$1(d){var w=this
return new A.jP(new C.d7E(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:69}
C.d7E.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.Df(new C.d7D(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.eaJ(v,u.a)),null,!1,0.9,null,0.9,0.5)},
$S:1523}
C.d7D.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.Z,A.t(v,v,B.h,v,v,new A.u(B.f.j(0.28),v,v,A.r(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.B(D.b5c,A.M(A.a([new A.ab(42,42,A.ak(u.b,u.c,D.fbN,v,v,28),v),B.W,A.a0(A.x(A.a([A.d(t,v,v,v,v,v,Au.nP,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bA,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.b6(v,v,v,v,AO.e8,v,D.fdS,new C.d7z(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b5m,w.b.ahu(w.w,"Pesquisar em "+t+"...",new C.d7A(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.a0(t===0?s.Ht("Nenhuma lei nesta categoria com esse termo."):Ao.fV(!0,v,e,new C.d7B(s,u),t,v,D.b5l,v,v,B.A,new C.d7C(),!1),1))
return A.x(r,B.j,v,B.d,B.e,0,B.i)},
$S:1524}
C.d7z.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.d7A.prototype={
$1(d){return this.b.$1(new C.d7y(this.a,d))},
$S:2}
C.d7y.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.d7C.prototype={
$2(d,e){return M.fc},
$S:11}
C.d7B.prototype={
$2(d,e){return this.a.bAc(this.b[e],e)},
$S:23}
C.d8F.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.O(w,v+"#")}else w=!1
return w},
$S:z+24}
C.d8H.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ad(v,!1).aG(null)
w.tq(this.b)},
$S:0}
C.d8G.prototype={
$0(){var w=this.b
return this.a.aht(w.a,w,w.b)},
$S:0}
C.d8C.prototype={
$0(){return this.a.tq(this.b)},
$S:0}
C.d8Y.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.nM(o,B.D,new A.kA(n>=1280?3:2,12,12,1,70),new C.d8X(p.a,w),v,o,o,B.d2,!0)}n=A.r(16)
w=A.ah(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.hL(1,1,o,o,B.f.j(0.1),o))
q.push(s.aEP(t[r],r))
B.c.v(u,q)}return A.t(o,A.aY(!1,B.G,!0,o,A.x(u,B.j,o,B.d,B.e,0,B.i),B.h,B.x,0,o,o,o,o,o,B.T),B.a3,o,o,new A.u(B.x,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:1525}
C.d8X.prototype={
$2(d,e){var w=null
return A.aY(!1,B.G,!0,A.r(16),this.a.aEP(this.b[e],e),B.a3,B.x,0,w,w,w,w,w,B.T)},
$S:67}
C.d8x.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.nM(null,B.D,new A.kA(w,11,11,1,132),new C.d8w(this.a,v,this.c),v.length,null,null,B.d2,!0)},
$S:128}
C.d8w.prototype={
$2(d,e){return this.a.bhM(this.b[e],e,this.c)},
$S:23}
C.d8y.prototype={
$0(){var w=this.a
return w.l(new C.d8v(w))},
$S:0}
C.d8v.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.d8n.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbPM()
return w.$1(this.c)},
$S:0}
C.d8m.prototype={
$0(){var w=this.b
return this.a.aht(w.a,w,w.b)},
$S:0}
C.d9g.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+0}
C.d9h.prototype={
$0(){return this.a},
$S:z+5}
C.d9i.prototype={
$1(d){return d.a===B.c.gal(this.a)},
$S:z+25}
C.d9j.prototype={
$1(d){return E.ds(d.x)===E.ds(this.a.x)},
$S:z+0}
C.d9k.prototype={
$0(){return this.a},
$S:z+5}
C.d7v.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.d7w.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.t(w,A.M(A.a([new A.dK(new C.d7u(d),"Voltar",w),B.ci,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e_1,w,w,w)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,w,D.aJV,w,w,w,w,D.b4G,w,w,w),s=this.a
return A.by(w,B.M,A.cg(!0,A.x(A.a([t,A.a0(A.dE(v==="sobre"?s.bNM():s.bAo(v,d),w,B.D,w,D.b4I,w,w,!1,B.A),1)],u),B.j,w,B.d,B.e,0,B.i),B.X,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:186}
C.d7u.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.d7x.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.d8M.prototype={
$1(d){A.ad(this.b,!1).aG(null)
this.a.tq(d)},
$S:z+26}
C.d8l.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ad(u.b,!1).aG(null)
w=2
return A.b(u.a.Ne(u.c),$async$$0)
case 2:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
C.d7H.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.d96.prototype={
$1(d){var w
switch(d){case"ambar":w=B.al
break
case"verde":w=B.bv
break
case"violeta":w=B.cF
break
default:w=B.bW
break}return w},
$S:1526}
C.d97.prototype={
$1(d){var w
switch(d){case"infografico":w=A1.iy
break
case"fluxograma":w=B.i1
break
case"diagrama":w=B.fH
break
default:w=B.fG
break}return w},
$S:1527}
C.d9f.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.U(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.x(A.a([q.ahu(q.p1,t,new C.d9e(q),q.ay),B.L],s),B.ax,r,B.d,B.e,0,B.i)
if(q.k1)q=D.dPz
else if(u&&q.fr==null)q=new G.da(q.bAs(w),r)
else if(u)q=new G.da(q.bAr(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.r(18)
v=A.ah(B.d0,1)
q=new G.da(A.t(r,A.x(A.a([D.bqV,B.y,A.d(w.b,r,r,r,r,r,A6.dF,r,r,r),B.dP,A.d(w.d,r,r,r,r,r,A2.Ai,r,r,r),B.y,D.eo6],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.u(B.x,r,v,q,r,r,B.k),r,r,r,r,B.ei,r,r,r),r)}else q=q.bNI(w,p)
return G.nK(r,B.t,r,B.D,B.bC,r,r,!1,r,r,B.A,A.a([new A.iq(new A.O(o,16,o,0),new G.da(t,r),r),new A.iq(new A.O(o,0,o,0),q,r),D.dPD],s))},
$S:z+27}
C.d9e.prototype={
$1(d){var w=this.a
return w.l(new C.d9d(w,d))},
$S:2}
C.d9d.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.d8O.prototype={
$2(d,e){return B.b.ab(d.b.a,e.b.a)},
$S:z+28}
C.d8L.prototype={
$0(){return this.a.Np(this.b)},
$S:0}
C.d8K.prototype={
$0(){var w=this,v=w.d.a
return w.a.bAW(w.b,w.c,v,v)},
$S:0}
C.d8N.prototype={
$3(d,e,f){return A.hn(f,new A.v(72*(1-e),0))},
$S:174}
C.d8I.prototype={
$0(){var w=this,v=w.d.b
return w.a.bAY(w.b,w.c,v,v,w.e.a)},
$S:0}
C.d8J.prototype={
$0(){var w=this
return w.a.aKt(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.d7T.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bW:B.J,s=A.r(999),r=A.r(999),q=A.ak(e,u?B.f:B.a2,w,w,w,16),p=A.d(f,w,1,w,w,w,A.af(w,w,u?B.f:B.a2,w,w,w,w,w,w,w,w,13,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.r(999),m=E.vg(g)
return A.a0(A.bz(w,!0,w,A.aY(!1,B.G,!0,s,A.aB(!1,r,!0,A.t(B.v,A.df(B.v,A.M(A.a([q,B.aS,p,B.aS,A.t(w,A.d(m,w,w,w,w,w,A.af(w,w,u?B.f:B.a2,w,w,w,w,w,w,w,w,11,w,w,B.a9,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(o,w,w,n,w,w,B.k),w,w,w,w,A4.y8,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w),B.h,B.aU),B.h,w,Ah.Bk,w,w,w,w,w,AK.MD,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.d7V(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a8,w),1)},
$S:1528}
C.d7V.prototype={
$0(){var w=this.a
return w.l(new C.d7U(w,this.b))},
$S:0}
C.d7U.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.d9_.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.ds("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+1}
C.d90.prototype={
$1(d){return B.c.k(this.a.w,C.TT(this.b,d.b,"artigo"))},
$S:z+1}
C.d91.prototype={
$1(d){var w=J.w(this.a.ga1F(),C.TT(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.d92.prototype={
$1(d){var w=J.w(this.a.ga1F(),C.TT(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.d93.prototype={
$1(d){return B.b.q(d.c).length!==0},
$S:z+1}
C.d94.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gal(t)
r=t.length
q=r>1?B.c.a3(B.c.dV(t,0,r-1)," \u203a "):""
r=B.bW.j(0.16)
p=A.r(10)
p=A.t(j,D.bwR,B.h,j,j,new A.u(r,j,A.ah(B.bW.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,R.mH,j,j,j))
o.push(A.d(s,j,j,j,j,j,D.e01,j,j,j))
o=A.a0(A.x(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.r(999)
l=A.ah(B.d0,1)
return new A.B(D.b6w,A.M(A.a([p,B.ah,o,B.P,A.t(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,D.dWg,j,j,j),B.h,j,j,new A.u(n,j,l,m,j,j,B.k),j,j,j,j,AY.he,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.B(D.b31,k.b.bB1(k.e,g,k.a.a,k.f),j)},
$S:23}
C.d95.prototype={
$0(){var w=this.a
return w.l(new C.d8Z(w))},
$S:0}
C.d8Z.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.d8D.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bAX(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.d8E.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dEM(t.d.a),$async$$0)
case 5:s=e
r=A.V("\\s+",!0,!1,!1,!1)
q=B.b.q(A.a7(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Z(q,0,B.m.U(r,0,1800))
w=6
return A.b(s.bNN(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:3}
C.duz.prototype={
$0(){var w=this.a,v=J.w(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dux.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.duS.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.duW.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.duX.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.duY.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.duZ.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.duy.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.duL.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.duN.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.duM.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:46}
C.duV.prototype={
$1(d){return d.length!==0},
$S:1}
C.duU.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dl(d),w=w.gS(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.fG(t)
if(s.u(t,"aprofundamento")||s.u(t,"aprofundado")||s.u(t,"narrar")||s.u(t,"palavra_chave")||s.u(t,"resumo")||s.u(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.q(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.n(t)
u=B.b.q(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.aj(d);w.t();)this.$1(w.gC(w))},
$S:20}
C.duR.prototype={
$0(){this.a.NC()
return null},
$S:0}
C.duO.prototype={
$0(){var w=this.a
w.ym(w.gaiq()-1)
return null},
$S:0}
C.duP.prototype={
$0(){var w=this.a
w.ym(w.gaiq()+1)
return null},
$S:0}
C.duQ.prototype={
$0(){this.a.R2()
return null},
$S:0}
C.dv_.prototype={
$0(){this.a.OY(this.b)
return null},
$S:0}
C.dv0.prototype={
$0(){var w=$.ro(),v=this.a,u=v.aLn()
return w.ht(0,An.ta(null,null,C.aZr(v.ger()),u))},
$S:0}
C.dv1.prototype={
$0(){return this.a.Pw(this.b,this.c.a[0])},
$S:0}
C.dv2.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.dv3.prototype={
$0(){this.a.OY(this.b)
return null},
$S:0}
C.duK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.y)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.W)
o=t+q
p.push(new A.aO(1,B.Q,o<w?u.$2(d,o):B.b9,n))
B.c.v(r,p)}s.push(new A.qy(new A.aV(B.F,B.d,B.e,B.ax,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.x(l,B.ax,n,B.d,B.e,0,B.i)},
$S:104}
C.duF.prototype={
$1(d){var w,v=this.a,u=v.ger(),t=C.aZr(v.ger()),s=v.vg("ramos"),r=C.dN(v.ger().r.h(0,"personagem")),q=C.dN(v.ger().r.h(0,"selo")),p=v.gaik()&&v.r!==-2?v.r:null,o=v.f
switch(v.ger().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.ain(u.f,t,this.b,s,r,q,new C.duG(v),w,d,p,o,null)},
$S:338}
C.duG.prototype={
$2(d,e){var w=this.a,v=J.P(e)
return w.aeS(d,C.dN(v.h(e,"titulo")),w.aLq(v.h(e,"itens")),C.dN(v.h(e,"nota")),D.d_,C.U2(e),C.dKY(e))},
$S:1529}
C.duC.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=C.dN(J.w(d,"destaque"))
return!w.b.test(v)},
$S:14}
C.duD.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aCA(w,new C.duB(u,v,this.c),v.length)},
$S:169}
C.duB.prototype={
$2(d,e){var w=this.b
return this.a.bhK(d,e+1,C.dN(J.w(w[e],"titulo")),C.dN(J.w(w[e],"texto")),this.c,C.dN(J.w(w[e],"destaque")))},
$S:23}
C.duE.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bB3(d,e+1,C.dN(J.w(v[e],"titulo")),w.aLq(J.w(v[e],"itens")),C.dN(J.w(v[e],"nota")),this.c)},
$S:23}
C.duJ.prototype={
$3(d,e,f){return A.h1(A.hn(f,new A.v(0,16*(1-e))),null,e)},
$S:68}
C.duT.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.aeS(w.b,v,u,w.e,w.f,C.U2(A.a5(["titulo",v,"itens",u],t,s)),C.dKY(A.a5(["titulo",v,"itens",u],t,s)))},
$S:0}
C.duI.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ac(d,B.Y,x.w).w,q=x.p,p=A.M(A.a([AU.nL,A.a0(A.aS(A.t(s,s,B.h,s,s,new A.u(D.dc.j(0.25),s,s,A.r(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),Bz.vQ(B.ju,B.hC,D.fbX,new C.duH(d),A.hO(s,D.dc,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.e8E,s,s,s),B.N],q))
o.push(A.d(t.b,s,s,s,s,s,D.e52,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.N,A.d(n,s,s,s,s,s,D.e7R,s,s,s)],q))
o.push(B.L)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.I)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aV(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.B(Af.jB,A.t(s,s,B.h,s,s,new A.u(D.d_,s,s,s,s,s,B.ag),s,7,s,s,s,s,s,7),s),B4.pr,new A.aO(1,B.Q,A.d(u,s,s,s,s,s,D.dYV,s,s,s),s)],q),s),B.Z],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b1I,B.ak,A.d(n,s,s,s,s,s,D.e8w,s,s,s)],q))
return A.cg(!0,A.t(s,new A.b7(new A.aD(0,1/0,0,r.a.b*0.88),A.x(A.a([p,B.Z,new A.bP(1,B.ao,A.dE(A.x(o,B.ax,s,B.d,B.e,0,B.i),s,B.D,s,s,s,s,!1,B.A),s)],q),B.ax,s,B.d,B.H,0,B.i),s),B.h,s,s,D.aKS,s,s,s,B.fj,D.b5Z,s,s,s),B.X,!1)},
$S:45}
C.duH.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.duA.prototype={
$0(){var w=this
return w.a.bml(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0}
C.ciz.prototype={
$1(d){return d.length!==0},
$S:1}
C.ciC.prototype={
$2(d,e){var w=null
return A.M(A.a([A.ak(d,D.d_,w,w,w,15),A5.iH,A.d(e,w,1,w,w,!1,D.dYO,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w)},
$S:342}
C.ciB.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.ciA.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.ciy.prototype={
$3(d,e,f){return A.h1(A.hn(f,new A.v(0,16*(1-e))),null,e)},
$S:68}
C.ciD.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.r(6)
r=this.a
s=A.df(B.ab,A.t(b5,A.d(r.y,b5,1,b5,b5,!1,A.af(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.K,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.u(D.dc,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.fD,b5,b5,b5),B.h,B.aU)
q=B.l.U(b7-(b8?60:36),120,1e4)
p=A.r(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.af(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.a9,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.df(B.ab,A.d(v,b5,1,b5,b5,!1,A.af(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.a9,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.aU)
n=x.p
p=A.a([A.t(b5,o,B.h,b5,new A.aD(0,q,0,1/0),new A.u(D.d_,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,Bq.a0p,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.dP,new A.B(A8.Dd,A.d(A.c3(w,1,b5,A.a_(w).c).a3(0," \xb7 "),b5,b5,b5,b5,b5,D.e8g,b5,b5,b5),b5)],n))
p.push(B.N)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bxj)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d_:D.dc
j.push(A.d(i,b5,b5,b5,b5,b5,new A.o(!0,h,b5,b5,b5,b5,12.5,B.K,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(A8.Dd,A.bz(b5,b5,b5,A.cv(B.aA,m,B.h4,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a8,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.r(24)
m=A.ah(D.d_.j(0.34),1.2)
l=A.a([new A.bt(0,B.ar,D.dc.j(0.16),B.h_,26)],x.V)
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
break}i=A.r(17)
if(C.dMp(w)!=null){h=C.dMp(w)
h.toString
h=new A.ps(h,B.cR,B.v,960,B.j6,b5,b5,A.t(B.v,D.a3I,B.h,b5,b5,b5,b5,b5,D.azr,b5,b5,b5,b5,b5),D.faU)}else h=A.t(B.v,D.a3I,B.h,b5,b5,b5,b5,b5,D.azr,b5,b5,b5,b5,b5)
h=A.dL(i,new Bu.jg(1.3333333333333333,new A.fY(B.f,!0,h,b5),b5),B.a3,b5)
i=A.r(999)
g=A.ah(D.dc,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.alp.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([Q.bQ,new A.bZ(B.v,b5,b5,new A.b7(new A.aD(0,q,0,1/0),A.t(b5,A.bz(b5,b5,b5,A.x(A.a([h,new A.B(F.a0T,A.M(A.a([D.bvO,B.iI,D.b8m,B.ah,A.t(B.v,A.d(w,b5,b5,b5,b5,b5,D.awg,b5,b5,b5),B.h,b5,D.aIV,new A.u(F.jx,b5,g,i,b5,b5,B.k),b5,b5,D.f82,b5,D.b6T,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.ax,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a8,b5),B.h,b5,b5,new A.u(B.f,b5,m,o,l,b5,B.k),b5,b5,D.f7a,b5,B.dL,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bZ(B.ab,b5,b5,s,b5),Q.bQ,A.x(p,B.ax,b5,B.d,B.e,0,B.i),AN.d7],n)
s=r.z
q=s instanceof A.ab
if(q){p=r.f
B.c.v(w,A.a([r.bKj(p.length,C.eS2(A.a5(["ramos",p],x.N,x.z))),Q.bQ],n))}if(!q)w.push(s)
else{s=A.bh(14,A.eO(b5,b5,b5,new C.aK7(b5),B.aZ),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aK)
a0=k+1
a1=new A.aN(B.V,b5,B.a0,B.h,A.a([new A.B(F.a0O,r.bnN(m,k,r.bB2(m,k)),b5),new A.dV(0,8,b5,b5,b5,b5,new A.aV(B.F,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.t(B.v,A.d(""+a0,b5,b5,b5,b5,b5,D.awg,b5,b5,b5),B.h,b5,b5,F.tv,b5,22,b5,b5,b5,b5,b5,22),new A.Ad(new C.aSz(b5),b5,F.atC,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ac(m,B.aB,o).w.ax
if(a3)a1=new C.ax7(new A.W4(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a1:Aj.CE
a5=a3?0.34:1
a6=a4?B.a1:Ar.l3
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a1:Ar.l3
b0=a3?B.kX:B.J
b1=new A.ap(16,16)
if(a2){b2=new A.as(D.aUc,3,B.C,-1)
b3=new A.br(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c1s:b5
a7.push(new A.dV(0,0,0,0,b5,b5,new A.e6(!0,A.iF(b5,b5,b5,B.aH,new A.u(b0,b5,b3,new A.aC(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hl(new A.Uw(new A.Uv(new A.aN(B.V,b5,B.a0,B.h,a7,b5),a5,B.aE,a6,b5,b5),g,B.ab,B.aE,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aN(B.V,b5,B.a0,B.t,A.a([s,A.x(q,B.ax,b5,B.d,B.e,0,B.i)],n),b5))}return A.t(b5,A.x(w,B.ax,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aK4,b5,b5,D.fes,b5,new A.O(u,20,t,24),b5,b5,1/0)},
$S:210}
C.c1J.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.r(12),t=this.a
return A.x(A.a([A.aS(A.t(w,A.d(t.c,w,w,w,w,w,D.dZK,B.I,w,w),B.h,w,D.aIe,new A.u(D.d_,w,w,u,w,w,B.k),w,w,w,w,Bt.jC,w,w,w),w,w,w),new A.ab(w,46,A.eO(w,w,w,new C.aVQ(t.e,v,w),B.aZ),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.ax,w,B.d,B.e,0,B.i)},
$S:104}
C.dtM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.an(0,d).gel()
if(n===0)return
w=e.an(0,d).fu(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bL(new A.v(s+u*p,r+t*p),new A.v(s+u*o,r+t*o),q)
p+=9}},
$S:1530}
C.c7Y.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.q1(x.w)
w=w==null?null:w.w.ax
A.t5(v,0.06,B.jo,B.k7,w===!0?B.a1:Aj.CE)},
$S:5}
C.c7Z.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.c8_.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.c82.prototype={
$2(d,e){var w=x.dJ
return new A.ec(e,!1,A.i0(d,new A.b2(e,new A.b_(D.dcZ,B.O,w),w.i("b2<bv.T>")),null,!0),null)},
$S:92}
C.c80.prototype={
$0(){return this.a.aFd(!0)},
$S:0}
C.c81.prototype={
$0(){return this.a.aFd(!1)},
$S:0};(function aliases(){var w=C.aoc.prototype
w.b58=w.p
w=C.apw.prototype
w.b6B=w.p
w=C.apC.prototype
w.b6M=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"eNe","TK",3)
w(C,"eNd","dSt",30)
w(C,"eNf","eGZ",3)
w(C,"dUA","dN",3)
w(C,"ebt","ex6",31)
v(C,"eNg",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dH0"],32,0)
var r
u(r=C.amx.prototype,"gbAZ","Ig",8)
u(r,"gaFe","bB4",4)
t(r,"gbPM","tq",20)
u(r=C.anS.prototype,"gbbu","YQ",8)
s(r,"gbrL",0,0,function(){return{colunas:B.Xd,construir:B.Xd,total:B.Xd}},["$3$colunas$construir$total"],["aCA"],29,0,0)
t(C.ain.prototype,"gbQB","a4b",3)
u(r=C.ah4.prototype,"gbSH","bSI",4)
u(r,"gbIz","bIA",4)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bV,[C.dzm,C.dB9,C.dCw,C.dCx,C.dCy,C.dCz,C.dCA,C.dCB,C.dCC,C.dCD,C.dCE,C.dxO,C.dIZ,C.dJ_,C.dJ0,C.dJ1,C.dEU,C.dAi,C.dAh,C.dIh,C.dIo,C.dIj,C.dIk,C.dIm,C.dIn,C.dIl,C.dIi,C.dGU,C.dGV,C.dyt,C.dyj,C.dyk,C.dyd,C.dyl,C.dyr,C.dyo,C.dyc,C.dya,C.dyp,C.dyq,C.dyi,C.dyn,C.dym,C.dy8,C.dye,C.dy6,C.dy9,C.dys,C.dyg,C.dyh,C.dy7,C.dyf,C.dKZ,C.dE3,C.dE4,C.dJv,C.dL4,C.dL5,C.dCW,C.dCX,C.dG6,C.dM6,C.dEp,C.dEq,C.dJL,C.dMw,C.dEF,C.dEo,C.dEk,C.dEl,C.dFe,C.dFf,C.dzW,C.dzX,C.dwQ,C.dBZ,C.d8A,C.d8c,C.d8d,C.d8e,C.d8f,C.d8g,C.d8j,C.d8k,C.d8B,C.d7W,C.d7X,C.d8P,C.d7L,C.d7R,C.d8p,C.d8q,C.d8r,C.d8S,C.d9b,C.d8T,C.d8z,C.d83,C.d7G,C.d7A,C.d8F,C.d9g,C.d9i,C.d9j,C.d7w,C.d8M,C.d7H,C.d96,C.d97,C.d9e,C.d8N,C.d7T,C.d9_,C.d90,C.d91,C.d92,C.d93,C.duS,C.duW,C.duM,C.duV,C.duU,C.duF,C.duC,C.duJ,C.duI,C.ciz,C.ciy,C.c7Y])
v(A.Q,[C.Hj,C.ayx,C.ik,C.rr,C.iW,C.DA,C.a7P,C.Ax])
v(A.cI,[C.dAK,C.dts,C.dM5,C.dA4,C.bVW,C.drU,C.drT,C.d8a,C.d8W,C.d8V,C.d8u,C.d8t,C.d7E,C.d7D,C.d7C,C.d7B,C.d8Y,C.d8X,C.d8x,C.d8w,C.d9f,C.d8O,C.d94,C.duK,C.duG,C.duD,C.duB,C.duE,C.ciC,C.ciD,C.c1J,C.dtM,C.c82])
v(A.Z,[C.ast,C.a1f,C.ain,C.aJd])
v(A.ci,[C.dyb,C.dCG,C.dCF,C.dEd,C.dEm,C.dEn,C.dEG,C.dEt,C.d8h,C.d8i,C.d88,C.d89,C.d8b,C.d7Y,C.d8Q,C.d7I,C.d7J,C.d7K,C.d7M,C.d7N,C.d7O,C.d7P,C.d7Q,C.d9l,C.d9m,C.d9n,C.d98,C.d99,C.d9a,C.d7S,C.d8o,C.d87,C.d8R,C.d9c,C.d8U,C.d7Z,C.d8_,C.d80,C.d81,C.d82,C.d84,C.d86,C.d85,C.d8s,C.d7F,C.d7z,C.d7y,C.d8H,C.d8G,C.d8C,C.d8y,C.d8v,C.d8n,C.d8m,C.d9h,C.d9k,C.d7v,C.d7u,C.d7x,C.d8l,C.d9d,C.d8L,C.d8K,C.d8I,C.d8J,C.d7V,C.d7U,C.d95,C.d8Z,C.d8D,C.d8E,C.duz,C.dux,C.duX,C.duY,C.duZ,C.duy,C.duL,C.duN,C.duR,C.duO,C.duP,C.duQ,C.dv_,C.dv0,C.dv1,C.dv2,C.dv3,C.duT,C.duH,C.duA,C.ciB,C.ciA,C.c7Z,C.c8_,C.c80,C.c81])
v(A.Y,[C.a_s,C.aeZ,C.an6,C.Ks,C.Le,C.ah3])
v(A.a6,[C.apC,C.aoc,C.apw,C.amx,C.anS,C.ah4])
u(C.aVo,C.apC)
v(A.ke,[C.aNX,C.aK7,C.aSz,C.aVQ])
u(C.aGR,C.aoc)
u(C.aUP,C.apw)
u(C.aRk,A.fA)
u(C.aBo,C.aRk)
u(C.ax7,A.cP)
u(C.ahP,A.wo)
u(C.aDf,A.jw)
u(C.aSV,A.qF)
w(C.aoc,A.es)
w(C.apw,A.es)
w(C.apC,A.es)
w(C.aRk,A.bB)})()
A.bE(b.typeUniverse,JSON.parse('{"ast":{"Z":[],"m":[]},"a_s":{"Y":[],"m":[]},"aeZ":{"Y":[],"m":[]},"an6":{"Y":[],"m":[]},"Le":{"Y":[],"m":[]},"ah3":{"Y":[],"m":[]},"aVo":{"a6":["a_s"]},"aNX":{"b5":[]},"Ax":{"bu":[]},"aGR":{"a6":["aeZ"]},"aUP":{"a6":["an6"]},"Ks":{"Y":[],"m":[]},"amx":{"a6":["Ks"]},"a1f":{"Z":[],"m":[]},"anS":{"a6":["Le"]},"ain":{"Z":[],"m":[]},"aK7":{"b5":[]},"aSz":{"b5":[]},"aJd":{"Z":[],"m":[]},"aVQ":{"b5":[]},"ah4":{"a6":["ah3"]},"aBo":{"fA":[],"bB":["fA","nX"],"aw":[],"c4":[],"bB.1":"nX","bB.0":"fA"},"ax7":{"cP":[],"bX":[],"m":[]},"ahP":{"av":[],"cQ":["av"],"aw":[],"c4":[]},"aDf":{"jw":[],"bX":[],"m":[]},"aSV":{"dI":[],"du":[],"D":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.J
return{c:w("fh<E?>"),l:w("a1<c,c>"),M:w("c6<c>"),D:w("xt"),x:w("kJ"),h:w("du"),E:w("a7P"),eS:w("iM<a6<Y>>"),L:w("ik"),I:w("q<rr>"),gF:w("q<Hj>"),V:w("q<bt>"),W:w("q<E>"),cY:w("q<a9<L<iW>>>"),G:w("q<a9<Q?>>"),fG:w("q<a9<~>>"),o:w("q<iM<a6<Y>>>"),R:w("q<fU>"),A:w("q<ik>"),F:w("q<DA>"),ef:w("q<L<+(c,p,C,T)>>"),t:w("q<U<c,@>>"),gr:w("q<fe>"),J:w("q<+(c,c)>"),ek:w("q<+(p,c)>"),ar:w("q<+(p,Bs)>"),gP:w("q<+(p,oU)>"),u:w("q<+(c?,rr?)>"),cA:w("q<+(c,p,C,T)>"),dP:w("q<+(c,p,C,p)>"),T:w("q<+(c,c,c,E,ag)>"),hc:w("q<+altura,coluna,pagina,x,yTopo(T,p,p,T,T)>"),fP:w("q<fO>"),g5:w("q<eI>"),s:w("q<c>"),fA:w("q<et>"),Z:w("q<Bs>"),_:w("q<oU>"),B:w("q<iW>"),p:w("q<m>"),fH:w("q<pU>"),f7:w("q<C>"),n:w("q<T>"),X:w("q<p>"),d4:w("q<c?>"),C:w("c7<a6<Y>>"),fj:w("L<ls>"),Q:w("L<rr>"),a:w("L<ik>"),fO:w("L<U<c,@>>"),dy:w("L<c>"),v:w("L<iW>"),j:w("L<@>"),e1:w("aW<c,@>"),aw:w("aW<c,U<c,@>>"),dr:w("aW<c,+(c,c,E,ag)>"),P:w("U<c,@>"),f:w("U<@,@>"),b:w("U<c,U<c,@>>"),e:w("aa<c,c>"),cM:w("aa<p,c>"),bY:w("aa<+(p,c),c>"),w:w("d4"),d:w("bF"),K:w("Q"),fu:w("fA"),r:w("wr"),y:w("nX"),g:w("ws"),N:w("c"),dJ:w("b_<v>"),Y:w("b_<T>"),O:w("z<c>"),ac:w("z<p>"),m:w("iW"),cc:w("R<c>"),cb:w("R<iW>"),eJ:w("e_<c>"),cQ:w("ahP"),q:w("fl"),cJ:w("C"),i:w("T"),z:w("@"),S:w("p"),cK:w("Q?"),k:w("fA?(fA)"),U:w("iW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.VB=new A.f0(0.5,0)
D.aBK=new A.fh(F.jx,A.J("fh<E>"))
D.aBL=new A.fh(F.jx,x.c)
D.aBP=new A.fh(B.bW,x.c)
D.aH8=new A.aC(B.aC,B.eF,B.eF,B.eF)
D.aHk=new A.aC(B.aC,B.aC,B.pj,B.pj)
D.aHm=new A.aC(B.kF,B.kF,B.aC,B.aC)
D.W3=new A.as(P.iY,1,B.C,-1)
D.d_=new A.E(1,0,0.3568627450980392,1,B.p)
D.aHJ=new A.as(D.d_,1.4,B.C,-1)
D.dc=new A.E(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aHL=new A.as(D.dc,1.4,B.C,-1)
D.JJ=new A.aD(26,26,36,36)
D.aIe=new A.aD(0,340,0,1/0)
D.aIf=new A.aD(36,36,36,36)
D.Wg=new A.aD(0,1400,0,1/0)
D.aIB=new A.aD(0,360,0,1/0)
D.aIV=new A.aD(30,1/0,30,1/0)
D.aUo=new A.E(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aJ3=new A.u(D.aUo,null,null,B.eM,null,null,B.k)
D.aWj=new A.E(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aJV=new A.u(D.aWj,null,I.Wb,null,null,null,B.k)
D.aK4=new A.u(B.f,null,null,null,null,null,B.k)
D.aK7=new A.u(B.x,null,V.ts,B.jt,null,null,B.k)
D.WB=new A.u(B.bW,null,null,null,null,null,B.ag)
D.aru=new A.ap(30,30)
D.aHf=new A.aC(D.aru,D.aru,B.aC,B.aC)
D.aKw=new A.u(B.x,null,V.ts,D.aHf,null,null,B.k)
D.aHK=new A.as(D.d_,2,B.C,-1)
D.aI6=new A.br(D.aHK,B.z,B.z,B.z)
D.aKS=new A.u(B.f,null,D.aI6,B.jt,null,null,B.k)
D.aSA=new A.E(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aSN=new A.E(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aSW=new A.E(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aTj=new A.E(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aTB=new A.E(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aTZ=new A.E(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aUc=new A.E(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aUm=new A.E(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aUP=new A.E(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.YA=new A.E(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aVe=new A.E(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aVk=new A.E(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aVB=new A.E(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aWb=new A.E(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aX9=new A.E(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aXw=new A.E(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aTw=new A.E(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aY8=new A.fY(D.aTw,!0,null,null)
D.aRJ=new A.hK(3,null,null,null,null,B.bW,null,null,null,null)
D.dOJ=new A.ab(62,62,D.aRJ,null)
D.fmu=new C.a1f("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fmt=new C.a1f("Estruturando t\xf3picos e conex\xf5es...",null)
D.fmv=new C.a1f("Renderizando material visual...",null)
D.cil=w([D.dOJ,Q.bQ,D.fmu,D.fmt,D.fmv],x.p)
D.aYR=new A.eb(B.A,B.d,B.H,B.j,null,B.i,null,0,D.cil,null)
D.aXA=new A.E(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b1I=new A.hL(null,null,null,null,D.aXA,null)
D.b2g=new A.b4(16e6)
D.b2j=new A.b4(175e4)
D.b2I=new A.b4(68e4)
D.b2J=new A.b4(76e5)
D.b31=new A.O(0,0,0,9)
D.b3e=new A.O(0,17,0,17)
D.b4c=new A.O(15,14,15,14)
D.b4x=new A.O(16,13,16,13)
D.b4G=new A.O(16,18,16,14)
D.b4I=new A.O(16,18,16,40)
D.b5c=new A.O(18,14,10,6)
D.b5g=new A.O(18,16,10,16)
D.b5l=new A.O(18,4,18,32)
D.b5m=new A.O(18,6,18,10)
D.b5Z=new A.O(22,10,22,26)
D.b60=new A.O(22,14,22,26)
D.b6w=new A.O(2,14,2,10)
D.b6z=new A.O(2,7,2,7)
D.b6T=new A.O(7,5,7,5)
D.b6U=new A.O(7,7,7,7)
D.b73=new A.O(8,9,8,9)
D.e5I=new A.o(!0,D.dc,null,null,null,null,12.5,B.E,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eai=new A.F("Cena ilustrativa do mapa",null,D.e5I,null,null,null,null,null,null,null,null)
D.b8m=new A.aO(1,B.Q,D.eai,null)
D.ejg=new A.F("Mapas, em segundos",null,W.TN,null,null,null,B.w,null,2,null,null)
D.eis=new A.F("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,W.Uk,null,null,null,B.w,null,2,null,null)
D.cEc=w([D.ejg,B.aD,D.eis],x.p)
D.aYB=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,D.cEc,null)
D.b8n=new A.aO(1,B.Q,D.aYB,null)
D.e61=new A.o(!0,B.eg,null,"PlayfairDisplay",null,null,12,null,B.bw,null,null,null,1.25,null,null,null,null,null,null,null,null,null,A0.OP,null,null,null)
D.ekH=new A.F("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.e61,null,null,null,null,null,null,null,null)
D.b8x=new A.aO(1,B.Q,D.ekH,null)
D.ecy=new A.F("Escolha o Formato Visual",null,Bv.wp,null,null,null,null,null,null,null,null)
D.b90=new A.aO(1,B.Q,D.ecy,null)
D.abV=w([],x.F)
D.bmv=new C.a7P(B.r,B.r,U.vv,B.r,D.abV)
D.bmw=new C.Ax("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bmx=new C.Ax("A fun\xe7\xe3o respondeu sem o mapa.")
D.bmy=new C.Ax("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bmz=new C.Ax("Entre na sua conta para gerar este mapa.")
D.bnw=new A.ag(58245,"MaterialIcons",!0)
D.a3d=new A.a4(B.bX,18,D.d_,null,null,null)
D.bqV=new A.a4(B.cb,34,B.ds,null,null,null)
D.bos=new A.ag(61585,"MaterialIcons",!1)
D.brO=new A.a4(D.bos,26,B.a2,null,null,null)
D.bss=new A.a4(B.fG,27,B.ds,null,null,null)
D.btd=new A.a4(B.d1,16,B.ds,null,null,null)
D.aTa=new A.E(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a3I=new A.a4(Ai.m5,44,D.aTa,null,null,null)
D.bpJ=new A.ag(983516,"MaterialIcons",!1)
D.buE=new A.a4(D.bpJ,20,null,null,null,null)
D.bvr=new A.a4(Am.hh,29,B.ds,null,null,null)
D.bvO=new A.a4(Ai.m5,17,D.d_,null,null,null)
D.bvX=new A.a4(B.i1,18,Z.oj,null,null,null)
D.bwy=new A.a4(Bm.yr,null,null,null,null,null)
D.bwR=new A.a4(B.aO,18,B.ds,null,null,null)
D.bpl=new A.ag(62575,"MaterialIcons",!0)
D.bwV=new A.a4(D.bpl,18,null,null,null,null)
D.bx7=new A.a4(Ad.a30,20,null,null,null,null)
D.bxj=new A.a4(B.bX,15,D.d_,null,null,null)
D.byl=new A.a4(Ad.a31,20,null,null,null,null)
D.aSX=new A.E(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.co8=w([D.aSX,F.jx],x.W)
D.bYv=new A.aZ(B.aP,B.b5,B.R,D.co8,null,null)
D.aXf=new A.E(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aVz=new A.E(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.cgm=w([D.aXf,D.aVz],x.W)
D.bYA=new A.aZ(B.aP,B.b5,B.R,D.cgm,null,null)
D.cHy=w([B.ds,B.BX,AG.KV],x.W)
D.bZL=new A.aZ(B.aT,B.b7,B.R,D.cHy,null,null)
D.aT8=new A.E(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aLR=new A.bt(0,B.ar,D.aT8,B.h0,20)
D.c1s=w([D.aLR],x.V)
D.dDq=new A.aH("constituicoes",B.fk,B.am)
D.dCv=new A.aH("codigos",B.kn,B.cZ)
D.dCK=new A.aH("estatutos",B.bY,B.al)
D.dCM=new A.aH("leis_penais",B.ex,B.ct)
D.dBd=new A.aH("sumulas",B.df,B.cF)
D.dBB=new A.aH("oab",B.cw,B.fT)
D.dDF=new A.aH("ordinarias",B.fl,B.or)
D.dCY=new A.aH("complementares",B.cT,B.eZ)
D.dDg=new A.aH("decretos",B.NN,B.jv)
D.dB0=new A.aH("decretos_leis",B.kp,B.eR)
D.dAQ=new A.aH("leis_especiais",B.dN,B.cg)
D.c2a=w([D.dDq,D.dCv,D.dCK,D.dCM,D.dBd,D.dBB,D.dDF,D.dCY,D.dDg,D.dB0,D.dAQ],A.J("q<+(c,ag,E)>"))
D.dF2=new A.dS(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bW,B.fG])
D.dF9=new A.dS(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.al,A1.iy])
D.dFd=new A.dS(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bv,B.i1])
D.dFw=new A.dS(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cF,B.fH])
D.cd3=w([D.dF2,D.dF9,D.dFd,D.dFw],x.T)
D.ET=w([B.bW,B.co,B.al,B.bv,B.fT,B.jv,B.eR,B.cF],x.W)
D.dxF=new A.X("Direito Penal","Crime, pena, tipicidade")
D.dwe=new A.X("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.duW=new A.X("Direito Constitucional","CF/88, direitos fundamentais")
D.dyz=new A.X("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dwd=new A.X("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.dvg=new A.X("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dzR=new A.X("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dyK=new A.X("Direito do Trabalho","CLT, contrato de trabalho")
D.dzw=new A.X("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.dvl=new A.X("Direito do Consumidor","CDC, responsabilidade")
D.duA=new A.X("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dxJ=new A.X("Direito Ambiental","Licenciamento, crimes ambientais")
D.dw1=new A.X("Direito Eleitoral","Elegibilidade, propaganda")
D.dvn=new A.X("Direito Internacional","Tratados, migra\xe7\xe3o")
D.duv=new A.X("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dAz=new A.X("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.chq=w([D.dxF,D.dwe,D.duW,D.dyz,D.dwd,D.dvg,D.dzR,D.dyK,D.dzw,D.dvl,D.duA,D.dxJ,D.dw1,D.dvn,D.duv,D.dAz],x.J)
D.dBP=new A.aH("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dCA=new A.aH("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dCr=new A.aH("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dBI=new A.aH("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dC1=new A.aH("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dBQ=new A.aH("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dBs=new A.aH("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dCN=new A.aH("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.ckp=w([D.dBP,D.dCA,D.dCr,D.dBI,D.dC1,D.dBQ,D.dBs,D.dCN],A.J("q<+(c,c,c)>"))
D.cnH=w([". ","; ",": "],x.s)
D.dF8=new A.dS(["JUSTI\xc7A",0.04,0,11,B.ds])
D.dFf=new A.dS(["LEI",0.78,0.14,10,F.jx])
D.dEY=new A.dS(["ARTIGO",0.58,0.28,9.5,B.f])
D.dFF=new A.dS(["DOUTRINA",0.1,0.42,9.5,B.ds])
D.dF4=new A.dS(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dEV=new A.dS(["CONSTITUI\xc7\xc3O",0.06,0.7,9,F.jx])
D.dFe=new A.dS(["DIREITO",0.72,0.82,10.5,B.ds])
D.dFv=new A.dS(["PROCESSO",0.34,0.92,9.5,B.f])
D.cpF=w([D.dF8,D.dFf,D.dEY,D.dFF,D.dF4,D.dEV,D.dFe,D.dFv],A.J("q<+(c,T,T,T,E)>"))
D.cso=w([0,0.5],x.n)
D.vh=w([],x.I)
D.abU=w([],x.A)
D.Py=w([],x.Z)
D.Px=w([],x._)
D.Fc=w([],x.B)
D.cMV=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.d7o={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.arH=new A.d0(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.ds,B.fG])
D.dEf=new A.d0(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bW,A1.iy])
D.dEx=new A.d0(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.ds,B.i1])
D.dEO=new A.d0(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bW,B.fH])
D.pg=new A.a1(D.d7o,[D.arH,D.dEf,D.dEx,D.dEO],A.J("a1<c,+(c,c,E,ag)>"))
D.d7W={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cW6=new A.a1(D.d7W,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.d7D={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.Gb=new A.a1(D.d7D,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cZX=new A.a1(B.cN,[],A.J("a1<c,iW>"))
D.alU={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.d_F=new A.a1(D.alU,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.alp=new A.a1(D.alU,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.d8E={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.d0d=new A.a1(D.d8E,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.dcZ=new A.v(0,0.04)
D.bxs=new A.a4(Bi.yh,6,D.d_,null,null,null)
D.deW=new A.B(A7.iv,D.bxs,null)
D.b3v=new A.O(0,70,0,70)
D.aRw=new A.hK(null,null,null,null,null,B.bW,null,null,null,null)
D.Xx=new A.cU(B.v,null,null,D.aRw,null)
D.dfd=new A.B(D.b3v,D.Xx,null)
D.bwl=new A.a4(Br.qN,24,D.dc,null,null,null)
D.Rd=new A.B(AS.M6,D.bwl,null)
D.b6O=new A.O(6,0,0,0)
D.e_0=new A.o(!0,Y.bE,null,null,null,null,8.5,B.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axG=new A.F("PRONTO",null,D.e_0,null,null,null,null,null,null,null,null)
D.dfV=new A.B(D.b6O,D.axG,null)
D.b33=new A.O(0,0,2,0)
D.brg=new A.a4(B.e5,20,B.ds,null,null,null)
D.dg6=new A.B(D.b33,D.brg,null)
D.btk=new A.a4(B.i1,27,B.bW,null,null,null)
D.dgB=new A.B(A7.iv,D.btk,null)
D.cj2=w([B.qh,B.tW,B.J],x.W)
D.bZG=new A.aZ(B.ab,B.aG,B.R,D.cj2,B.dv,null)
D.aKR=new A.u(null,null,null,null,null,D.bZG,B.k)
D.b0k=new A.co(D.aKR,B.aI,null,null)
D.dsk=new A.dV(0,0,0,0,null,null,D.b0k,null)
D.fom=new C.an6(null)
D.fbM=new A.z("mapas-termos-juridicos-subindo",x.O)
D.dss=new A.dV(0,0,0,0,null,null,D.fom,D.fbM)
D.aMf=new A.pd(!1,!1,B.bW,!1,90,!0,!0,null)
D.dGx=new A.dW(D.aMf,null)
D.dsU=new A.dV(0,0,0,0,null,null,D.dGx,null)
D.bvV=new A.a4(F.bnD,11,D.dc,null,null,null)
D.e2u=new A.o(!0,D.dc,null,null,null,null,10.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoF=new A.F("Aten\xe7\xe3o!",null,D.e2u,null,null,null,null,null,null,null,null)
D.ci7=w([D.bvV,Bk.Sw,D.eoF],x.p)
D.dIy=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,D.ci7,null)
D.d8n={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dKU=new A.c6(D.d8n,4,x.M)
D.d9X={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dLs=new A.c6(D.d9X,9,x.M)
D.d7C={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dLY=new A.c6(D.d7C,9,x.M)
D.Ss=new A.ao(0,52)
D.dO7=new A.ao(76,48)
D.dgc=new A.B(AC.oF,D.Xx,null)
D.dPz=new G.da(D.dgc,null)
D.dPD=new G.da(AW.zO,null)
D.edK=new A.F("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dPN=new A.ef(D.edK,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.egZ=new A.F("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dPS=new A.ef(D.egZ,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.dUw=new A.o(!0,Z.oj,null,null,null,null,10,B.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUC=new A.o(!0,D.dc,null,null,null,null,14,B.a9,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVj=new A.o(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVv=new A.o(!0,B.f,null,null,null,null,13.5,B.E,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,A0.OP,null,null,null)
D.dWg=new A.o(!0,B.a2,null,null,null,null,11,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWL=new A.o(!0,B.f,null,null,null,null,13.5,B.S,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXk=new A.o(!0,D.d_,null,null,null,null,22,B.a9,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXv=new A.o(!0,B.es,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXU=new A.o(!0,B.ds,null,null,null,null,12,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.KQ=new A.E(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.avN=new A.o(!0,D.KQ,null,null,null,null,13,B.S,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avR=new A.o(!0,D.dc,null,null,null,null,11.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYO=new A.o(!0,D.dc,null,null,null,null,11.5,B.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYV=new A.o(!0,B.x,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avW=new A.o(!0,D.d_,null,null,null,null,10,B.a9,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZK=new A.o(!0,B.f,null,null,null,null,16,B.a9,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_1=new A.o(!0,B.f,null,null,null,null,17,B.a9,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e01=new A.o(!0,B.f,null,null,null,null,14.5,B.K,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0G=new A.o(!0,B.x,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awg=new A.o(!0,D.dc,null,null,null,null,12,B.a9,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1r=new A.o(!0,D.dc,null,null,null,null,12.5,B.a9,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1E=new A.o(!0,null,null,null,null,null,13,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3g=new A.o(!0,D.KQ,null,null,null,null,13.5,B.S,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awB=new A.o(!0,B.iW,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3B=new A.o(!0,B.f,null,null,null,null,15,B.S,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e44=new A.o(!0,B.x,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e52=new A.o(!0,D.dc,null,null,null,null,19,B.a9,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aVF=new A.E(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.e5x=new A.o(!0,D.aVF,null,null,null,null,9,B.K,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5A=new A.o(!0,B.iW,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5L=new A.o(!0,D.dc,null,null,null,null,16,B.K,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e66=new A.o(!0,null,null,null,null,null,13.5,B.K,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6g=new A.o(!0,B.f,null,null,null,null,16,B.a9,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.vq,null,null,null)
D.e6K=new A.o(!0,B.x,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7h=new A.o(!0,D.d_,null,null,null,null,26,B.a9,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7p=new A.o(!0,B.f,null,null,null,null,13.5,B.K,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7A=new A.o(!0,Z.oj,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7G=new A.o(!0,D.KQ,null,null,null,null,12.5,B.S,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7R=new A.o(!0,B.x,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8g=new A.o(!0,D.dc,null,null,null,null,13.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8u=new A.o(!0,B.f,null,null,null,null,12.5,B.K,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8w=new A.o(!0,D.dc,null,null,null,null,13,null,B.bw,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8E=new A.o(!0,D.d_,null,null,null,null,26,B.a9,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8I=new A.o(!0,D.d_,null,null,null,null,13,B.E,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaF=new A.F("N\xe3o",null,Ak.ee,null,null,null,null,null,null,null,null)
D.ebd=new A.F("Mapas Mentais Premium",null,A6.dF,null,null,null,null,null,null,null,null)
D.e4I=new A.o(!0,B.f,null,null,null,null,20,B.a9,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebT=new A.F("Guia de Esbo\xe7os Visuais",null,D.e4I,null,null,null,null,null,null,null,null)
D.eck=new A.F("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,L.TO,null,null,null,null,null,null,null,null)
D.e20=new A.o(!0,Y.bE,null,null,null,null,9,B.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eej=new A.F("PRONTO",null,D.e20,null,null,null,null,null,null,null,null)
D.dXC=new A.o(!0,B.a2,null,null,null,null,10,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efP=new A.F("QUANDO USAR",null,D.dXC,null,null,null,null,null,null,null,null)
D.egh=new A.F("Mapas, em segundos",null,W.TR,B.I,null,null,B.w,null,2,null,null)
D.egG=new A.F("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,AL.Im,B.I,null,null,null,null,null,null,null)
D.eiM=new A.F("Sim",null,Ak.ee,null,null,null,null,null,null,null,null)
D.ejR=new A.F("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.eli=new A.F("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.dVI=new A.o(!0,B.a2,null,null,null,null,12,B.E,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emG=new A.F("Outros formatos",null,D.dVI,null,null,null,null,null,null,null,null)
D.eo6=new A.F("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.awB,null,null,null,null,null,null,null,null)
D.f5V=new A.z("mapas-atalhos-fora-capa",x.O)
D.f5W=new A.z("mapas-artigos-mostrar-mais",x.O)
D.azl=new A.z("player-narracao-alternar",x.O)
D.f7a=new A.z("moldura-foto-mapa",x.O)
D.f7q=new A.z("mapas-concluir",x.O)
D.f82=new A.z("selo-personagem-mapa",x.O)
D.f86=new A.z("copiar-mapa-topo",x.O)
D.f8n=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.f8o=new A.z("mapas-capa",x.O)
D.f8M=new A.z("mapas-capa-quantidade",x.O)
D.azr=new A.z("personagem-mapa-sem-imagem",x.O)
D.f98=new A.z("mapas-lei-progresso-rotulo",x.O)
D.f9S=new A.z("resumo-mapa-uma-linha",x.O)
D.faN=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.faU=new A.z("imagem-personagem-mapa",x.O)
D.fbN=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fbX=new A.z("fechar-detalhe-ramo",x.O)
D.fdk=new A.z("player-narracao-mapa",x.O)
D.fdS=new A.z("mapas-explorar-fechar",x.O)
D.fes=new A.z("folha-mapa-pdf-v2",x.O)
D.fev=new A.z("menu-flutuante-mapa",x.O)
D.feS=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.dS5=A.H(x.N,x.Q)
$.dSd=A.H(x.N,A.J("a9<L<rr>>"))
$.dAt=null
$.e6Q=A.H(x.N,A.J("a9<iW?>"))})()};
(a=>{a["7CrVkuwpGZti/zWIosCUx+fmvjw="]=a.current})($__dart_deferred_initializers__);