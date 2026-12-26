((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Am,An,Ao,Ap,Aq,O,A0,Ar,As,At,Au,Av,P,Aw,Ax,Ay,Az,AA,AB,AC,A1,AD,AE,A2,AF,A3,AG,AH,A4,AI,A5,AJ,AK,AL,AM,AN,A6,V,W,A7,Q,AO,AP,AQ,AR,A8,AS,X,R,AT,AU,AV,H,S,L,AW,A9,AX,F,AY,AZ,B_,M,B0,B1,Y,Aa,B2,B3,B4,C={
TW(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
aYK(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return B.bl
w=J.fm(v,x.f)
w=A.eQ(w,new C.dAT(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))
return w},
dVg(d){var w
if(!x.j.b(d))return B.t
w=J.bB(d,C.ePr(),x.N).bE(0,new C.dCH())
w=A.G(w,w.$ti.i("J.E"))
return w},
eaX(d){var w,v,u,t,s=A.au(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.I)(d),++v){u=B.b.q(d[v])
if(u.length===0)continue
t=A.S("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.q(A.a6(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
aqh(d,e,f){var w=x.N,v=x.z
return A.a5(["titulo",d,"palavra_chave",C.Ue(A.a5(["titulo",d],w,v)),"resumo",f,"itens",C.eaX(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dUm(d){var w=C.TW(J.w(d,"titulo")),v=A.S("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.q(A.a6(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
eby(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aYK(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aO(c8,new C.dE8()))return c9
w=A.a2(c8)
v=new A.ab(c8,new C.dE9(),w.i("ab<1,c>")).bE(0,new C.dEa())
u=A.G(v,v.$ti.i("J.E"))
v=w.i("eL<1,c>")
t=v.i("R<J.E>")
s=A.G(new A.R(new A.eL(new A.R(c8,new C.dEb(),w.i("R<1>")),new C.dEc(),v),new C.dEd(),t),t.i("J.E"))
r=B.b.q(B.c.gN(C.TW(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.TW(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.P(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aYK(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.I)(m),++k){j=m[k]
i=J.P(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.q(J.a1(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.q(J.a1(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.q(J.a1(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.S("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a3(h," \u2014 "))}if(n.length!==0)p.push(C.aqh("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.P(d)
a1=C.TW(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aYK(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.I)(l),++k){a2=l[k]
h=J.P(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.q(J.a1(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.q(J.a1(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.q(J.a1(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.q(J.a1(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a3(h," "))}a8=C.TW(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.aqh("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aYK(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.I)(t),++k){b1=t[k]
l=J.P(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.q(J.a1(i))
if(f==null)f=""
b2=C.dVg(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.q(J.a1(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a3(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a3(i," "))}if(b0.length!==0)p.push(C.aqh(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a3(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.aqh(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.I)(c8),++k){b7=c8[k]
m=J.P(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.q(J.a1(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.q(J.a1(l))
if(l==null)l=""
i=A.S("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.q(A.a6(l.toLowerCase(),i," "))
if(!A.dD(b8,"nao confunda",0))l=A.dD(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.dVg(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.I)(m),++b9){c0=m[b9]
c1=B.b.cd(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.q(B.b.Z(c0,0,c1)))}}t=C.eaX(b6)
c2=A.c3(t,0,A.cw(8,"count",x.S),A.a2(t).c).bp(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.I)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.aqh("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a3(s," \u2192 ")+".")
for(t=B.c.gS(c8),m=new A.j9(t,new C.dEe());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.q(J.a1(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aO(u,new C.dEf()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aO(u,new C.dEg()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kK(c8,C.ePq())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.aqh("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c9(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
eUg(d){var w,v,u,t,s,r
for(w=C.aYK(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=J.P(s)
u+=1+C.dVg(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.q(J.a1(r))
if((r==null?"":r).length!==0)++u}return u},
dAT:function dAT(){},
dCH:function dCH(){},
dE8:function dE8(){},
dE9:function dE9(){},
dEa:function dEa(){},
dEb:function dEb(){},
dEc:function dEc(){},
dEd:function dEd(){},
dEe:function dEe(){},
dEf:function dEf(){},
dEg:function dEg(){},
dVw(d,e){var w,v=B.b.cd(d,"#tema-")
if(v<0)return null
w=B.b.q(B.b.aA(d,v+6))
if(w.length===0)return null
return A.nx("mapas/narracao/"+w+"-b"+B.b.aN(B.m.n(e+1),2,"0")+".mp3")},
eJ1(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
e9D(d){var w=A.S("\\s+",!0,!1,!1,!1),v=B.b.q(A.a6(d,w," "))
if(v.length===0)return""
v=A.a6(v,"\xa7","par\xe1grafo ")
v=A.a6(v,"\u203a",", ")
w=A.S("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eIr(d){var w=new A.jI(d)
return w.ca(w,0,new C.dCh())},
eDy(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a4(Math.abs(f),8)]},
eJ_(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a4(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a4(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a4(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a4(Math.abs(f+e*3),8)]},
eGQ(d,e,f){var w,v,u=C.e9D(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a4(Math.abs(f+e*5),8)]
v=B.b.cJ(w,":")?u:u[0].toLowerCase()+B.b.aA(u,1)
return w+" "+v},
eHO(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a4(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a4(Math.abs(f+e*13),5)]},
eFq(d,e,f){var w=new A.R(e,new C.dzi(),A.a2(e).i("R<1>")).a3(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a4(Math.abs(f),4)]},
ePL(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.q(B.b.cI(a9,A.S("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.ab(A.a(a6.split("\n"),a3),new C.dKH(),x.e).bE(0,new C.dKI()),a5=A.G(a4,a4.$ti.i("J.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.c3(a5,1,a0,A.a2(a5).c).a3(0,", "):B.c.gN(a5)
v=C.eIr(a2)
C.eDy(a2,w,v)
u=A.a([new C.Hn(-1,"Abertura",C.dVw(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.B(J.w(a8[t],"narrar"),!1)&&!J.B(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.P(o)
m=n.h(o,a1)
l=m==null?a0:B.b.q(J.a1(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bB(k,C.ePs(),q).bE(0,new C.dKJ())
j=A.G(m,m.$ti.i("J.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.q(J.a1(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.q(J.a1(n))
g=n==null?"":n}else g=a0
f=A.a([C.eJ_(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.eGQ(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a4(Math.abs(v+p*7),6)]+" "+C.e9D(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a4(Math.abs(v+p*11),8)])
f.push(C.eHO(g,p,v))
new A.R(f,new C.dKK(),s).a3(0," ")
u.push(new C.Hn(t,l,C.dVw(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.I)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.q(J.a1(q))
a3.push(q==null?"":q)}C.eFq(a2,a3,v)
u.push(new C.Hn(s,"Fechamento",C.dVw(a7,a4.length)))
return u},
Hn:function Hn(d,e,f){this.a=d
this.b=e
this.d=f},
dCh:function dCh(){},
dzi:function dzi(){},
dKH:function dKH(){},
dKI:function dKI(){},
dKJ:function dKJ(){},
dKK:function dKK(){},
ayK:function ayK(d){this.a=d
this.b=0},
asC:function asC(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ebf(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
ebX(d){var w=new A.ab(A.a(d.toLowerCase().split(""),x.s),new C.dGy(),x.e).hR(0),v=A.S("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.q(A.a6(w,v," "))},
eHu(d,e){var w=new C.dBP(),v=x.s,u=new A.ab(A.a(e.split(" "),v),w,x.e).dd(0)
return B.c.cG(A.a(d.split(" "),v),new C.dBO(u,w))},
Ue(d){var w=J.P(d),v=C.ebf(w.h(d,"titulo")),u=A.S(", parte \\d+$",!0,!1,!1,!1),t=C.ebX(B.b.q(A.a6(v,u,""))),s=D.cZZ.h(0,t),r=C.ebf(w.h(d,"palavra_chave")),q=C.ebX(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.eHu(q,t)
if(w)return r
if(s!=null)return s
return""},
dGy:function dGy(){},
dBP:function dBP(){},
dBO:function dBO(d,e){this.a=d
this.b=e},
eKN(d){var w,v,u,t=D.cZq.h(0,d)
if(t!=null)return t
w=A.S("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bo(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a6(v,"_","-")+".jpg"},
dOc(d){var w=C.eKN(d)
return w==null?null:A.nx(w)},
eT4(d,e){var w,v,u=B.b.q(e)
if(u.length!==0)return u
w=D.al8.h(0,d)
if(w!=null)return w
v=A.S("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bo(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a6(u,"_","-").toUpperCase()},
eMv(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aQ9(r,q)}if(u===218)return p
w+=2+s}return p},
dUN(d){var w,v=A.a6(d,"\u203a",">")
v=A.a6(v,"\xb7","-")
v=A.a6(v,"\u2014","-")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u2192","->")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.S("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
a3a(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dUN(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=B.b.dt(B.b.q(w[u]),A.S("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eFg(d){var w=C.dUN(d)
w=A.a6(w,"\\","\\\\")
w=A.a6(w,"(","\\(")
return A.a6(w,")","\\)")},
ePa(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dK_(e),a0=new C.dK6(),a1=new C.dK1(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.aq(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a6(v,"\n"," - "),14,!0,14,64)
u=new C.dK3(a0,d,new C.dK4(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a2(t).i("R<1>")
q=A.G(new A.R(t,new C.dK0(a0),s),s.i("J.E"))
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
eNL(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dK4.k(0,a7))return C.eFI(a5,a6,a7,a8,a9,b0)
w=C.ePa(a5,a6,a7,a9,b0)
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
k.push("<< /Type /Pages /Kids ["+new A.ab(s,new C.dID(),x.cM).a3(0," ")+"] /Count "+v.length+" >>")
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
d=C.dUN(o)
d=A.a6(d,"\\","\\\\")
d=A.a6(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a6(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fv.bF(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.Cb($.x7())
a1=new C.dIE(a0)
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
eFI(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dzY(),g2=new C.dzO(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.aj(g2.$1("cards")),u=new A.j9(v,new C.dzI(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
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
h=v?null:C.eMv(g6)
g=!v&&h!=null&&C.dOc(j)!=null
f=new C.dzQ()
e=new C.dzW(f)
d=new C.dzT(f)
a0=new C.dzH(f)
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
a3=new C.dzF(g0,a0,f)
a4=new C.dzU(g0,d,e)
a5=new C.dzV(g0,f,a4)
a6=new C.dzN(g0,f)
a7=new C.dzG(a6,648,445)
a8=new C.dzS(g0,a0,f,a6)
a9=new C.dzR(g0,a0,a6)
b0=new C.dzD(g0,f,a0)
b1=new C.dzJ(g0,f,a6)
b2=new C.dzB(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.eT4(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dzE(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dzX()
c3=new C.dzL(g1)
c4=new C.dzC(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.I)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aR1([c9,c8,c7,44+c8*391,c6]))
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
d6=C.Ue(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a3a(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7)for(p=C.a3a("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.I)(p),++d9){e0=p[d9]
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
for(t=C.a3a(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.I)(t),++b7){e0=t[b7]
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
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fv.bF(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.k7.ct(0,g6)+"\nendstream")
e7=new A.Cb($.x7())
e8=new C.dzK(e7)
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
dK_:function dK_(d){this.a=d},
dK6:function dK6(){},
dK1:function dK1(d){this.a=d},
dK2:function dK2(){},
dK4:function dK4(d){this.a=d},
dK5:function dK5(){},
dK3:function dK3(d,e,f){this.a=d
this.b=e
this.c=f},
dK0:function dK0(d){this.a=d},
dID:function dID(){},
dIE:function dIE(d){this.a=d},
dzY:function dzY(){},
dzO:function dzO(d){this.a=d},
dzP:function dzP(){},
dzI:function dzI(d){this.a=d},
dzQ:function dzQ(){},
dzW:function dzW(d){this.a=d},
dzT:function dzT(d){this.a=d},
dzH:function dzH(d){this.a=d},
dzF:function dzF(d,e,f){this.a=d
this.b=e
this.c=f},
dzU:function dzU(d,e,f){this.a=d
this.b=e
this.c=f},
dzV:function dzV(d,e,f){this.a=d
this.b=e
this.c=f},
dzN:function dzN(d,e){this.a=d
this.b=e},
dzG:function dzG(d,e,f){this.a=d
this.b=e
this.c=f},
dzS:function dzS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dzR:function dzR(d,e,f){this.a=d
this.b=e
this.c=f},
dzD:function dzD(d,e,f){this.a=d
this.b=e
this.c=f},
dzJ:function dzJ(d,e,f){this.a=d
this.b=e
this.c=f},
dzB:function dzB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dzE:function dzE(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dzX:function dzX(){},
dzL:function dzL(d){this.a=d},
dzM:function dzM(){},
dzC:function dzC(d,e){this.a=d
this.b=e},
dzK:function dzK(d){this.a=d},
dO(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
dMI(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.P(d),l=C.dO(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dO(m.h(d,"titulo"))
v=A.S(", parte \\d+$",!0,!1,!1,!1)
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
if(x.j.b(u)){m=J.bB(u,C.dWv(),x.N).bE(0,new C.dMJ())
t=A.G(m,m.$ti.i("J.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gN(t)
w=A.S("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a6(m,w,"")
w=A.S("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.q(A.a6(m,w,""))
for(r=0;r<3;++r){q=B.b.cd(s,D.cmk[r])
if(q>=35&&q<=118){p=B.b.q(B.b.Z(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dt(s,A.S("\\s+",!0,!1,!1,!1))
s=A.c3(m,0,A.cw(16,"count",x.S),A.a2(m).c).a3(0," ")
m=A.S("[,;:]+$",!0,!1,!1,!1)
s=A.a6(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aA(s,1)
return B.b.cJ(o,".")?o:o+"."},
ez4(d){return C.dSJ(d)},
dSJ(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.H(l,k),i=J.P(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cZ(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.R.bu(0,h,null)
if(g.b(w))j=J.cZ(w,l,k)}catch(t){v=A.a0(t)
u=A.ak(t)}l=C.dO(i.h(d,"id"))
k=C.dO(i.h(d,"tipo")).length===0?"mapa_mental":C.dO(i.h(d,"tipo"))
g=C.dO(i.h(d,"categoria"))
s=C.dO(i.h(d,"item_key"))
r=C.dO(i.h(d,"item_label"))
q=C.dO(i.h(d,n)).length===0?C.dO(J.w(j,n)):C.dO(i.h(d,n))
p=j
o=C.dO(i.h(d,m)).length===0?C.dO(J.w(j,m)):C.dO(i.h(d,m))
return new C.iS(l,k,g,s,r,q,p,o,K.a3w(i.h(d,"views")))},
aZj(d){var w,v,u,t,s,r=A.H(x.N,x.b)
for(w=J.cU(d),v=w.gS(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bn(r.bm(0,u.d,new C.dEi()),t,u.r)}v=A.a([],x.B)
for(w=w.gS(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aPd(C.eby(t,s==null?T.vH:s)))}else v.push(u)}return v},
aZk(d){var w=0,v=A.l(x.v),u,t,s,r,q,p,o,n,m
var $async$aZk=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=A.H(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bn(m.bm(0,r.d,new C.dEh()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=T.vH
n=r.aPd(C.eby(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fK(B.a_,null,q),$async$aZk)
case 8:o=0
case 7:case 4:d.length===t||(0,A.I)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aZk,v)},
dWr(d){var w=B.b.cI(B.b.q(d),A.S("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.q(B.b.cI(B.b.cI(B.b.cI(w,A.S("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.S("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.S("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
U4(d,e,f){var w,v,u=B.b.cI(B.b.q(e),A.S("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.dq(u)
return d.a+"#"+w+"-"+A.a6(v," ","-")},
aZH(d){var w,v=B.b.dt(d.e,A.S("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.ab(v,new C.dFH(),A.a2(v).i("ab<1,c>")).bE(0,new C.dFI())
w=A.G(v,v.$ti.i("J.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a3(w," \u203a ")},
ePW(d,e){var w,v,u,t,s=new C.dLd(),r=D.pq.h(0,B.b.q(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aZH(d)
v=s.$1(A.a6(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cJ(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.Fi(B.b.Z(v,0,180-t.length))+t}return v+".pdf"},
ebC(d){var w,v=B.b.q(d.b)
if(v.length!==0){w=A.S("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.S("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
edD(d){var w=E.dq(B.b.q(d))
if(B.b.O(w,"parte"))return 0
if(B.b.O(w,"livro"))return 1
if(B.b.O(w,"titulo"))return 2
if(B.b.O(w,"capitulo"))return 3
if(B.b.O(w,"subsecao"))return 5
if(B.b.O(w,"secao"))return 4
if(B.b.O(w,"anexo"))return 0
return null},
eHt(d,e){var w,v,u=d.toUpperCase()
if(D.dKF.k(0,u))return u
w=A.S("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dLa.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aA(v,1)},
ebg(d){var w,v=B.b.dt(B.b.q(d),A.S("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eHt(v[w],w===0))
return B.c.a3(u," ")},
eSY(d){var w,v,u,t=d.b,s=C.ebg(B.b.q(t)),r=B.b.q(d.d)
if(r.length===0){w=new A.ab(A.a(d.c.split("\n"),x.s),new C.dMP(),x.e).bE(0,new C.dMQ())
v=A.G(w,w.$ti.i("J.E"))
if(v.length>1)r=B.c.a3(B.c.fg(v,1)," ")}w=A.S("\\s+",!0,!1,!1,!1)
r=B.b.q(A.a6(r,w," "))
if(r.length===0||E.dq(r)===E.dq(t))return s
u=r===r.toUpperCase()?C.ebg(r):r
return s+" \xb7 "+u},
eK2(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=s.b
q=C.edD(r)
if(q!=null&&!C.ebC(s)){u&1&&A.bM(p,16)
B.c.aiN(p,new C.dEx(q),!0)
p.push(new A.Y(q,C.eSY(s)))
continue}if(!C.ebC(s))continue
o.push(s.f.length!==0?s:new C.rq(s.a,r,s.c,s.d,s.e,new A.ab(p,new C.dEy(),v).a3(0," \u203a "),s.r))}return o},
ecH(d,e){var w,v=E.dq(e)
if(v.length===0)return d
w=A.a2(d).i("R<1>")
w=A.G(new A.R(d,new C.dHQ(v),w),w.i("J.E"))
return w},
eTM(d,e){var w=A.G(d,x.L)
B.c.b9(w,new C.dNQ(new C.dNR(A.d8(e))))
return A.c3(w,0,A.cw(15,"count",x.S),A.a2(w).c).bp(0)},
dVs(d){var w,v=E.dq(d)
A:{if("teoria geral do direito"===v||"teoria e filosofia do direito"===v||"filosofia do direito"===v){w="Teoria E Filosofia Do Direito"
break A}if("direito internacional"===v){w="Direito Internacional Privado"
break A}w=d
break A}return w},
Mk(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
ebV(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.O(f,"Estatuto"))return"estatutos"
if(B.Sv.k(0,e))return"leis_penais"
w=A.S("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.O(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.O(d,"Decreto"))return"decretos"
if(B.Sw.k(0,e))return"leis_especiais"
return"ordinarias"},
aZP(){var w=0,v=A.l(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aZP=A.h(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.V9("mapas/leis_catalogo_reserva.json"),$async$aZP)
case 3:b2=b7
b3=b2==null||b2.length===0?B.bl:J.dv(x.j.a(B.R.bu(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.aj(b3);f.t();){e=f.gC(f)
d=J.P(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a1(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a1(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.q(J.a1(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.q(J.a1(a3))
a4=C.ebV(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a1(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a1(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.q(J.a1(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.q(J.a1(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.q(J.a1(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.q(J.a1(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.q(J.a1(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.q(J.a1(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.q(J.a1(e))
if(e==null)e=""
J.bh(b4,new C.ij("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Mk()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a0("vade_mecum_leis").az(0,"id, nome, slug").ce(0,"nome",!0).bA(500).aF(0,B.bf),$async$aZP)
case 10:q=b7
f=x.N
e=x.P
p=A.H(f,e)
o=A.H(f,e)
for(f=J.dv(q,e),d=A.N(f),f=new A.bk(f,f.gD(f),d.i("bk<b0.E>")),d=d.i("b0.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.q(J.a1(a0))
J.bn(p,E.dq(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.q(J.a1(a0))
J.bn(o,E.dq(a0==null?"":a0),n)}for(m=0;m<J.aq(b4);++m){n=J.w(p,E.dq(J.w(b4,m).r))
l=n==null?J.w(o,E.dq(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.q(J.a1(a0))
if(a0==null)a0=""
J.bn(b4,f,new C.ij(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.ab(f,new C.dG3(),A.a2(f).i("ab<1,c>")).dd(0)
f=b4
j=new A.ab(f,new C.dG4(),A.a2(f).i("ab<1,c>")).dd(0)
for(f=J.dv(q,e),e=A.N(f),f=new A.bk(f,f.gD(f),e.i("bk<b0.E>")),e=e.i("b0.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.q(J.a1(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a1(d))
if((d==null?"":d).length===0){d=E.dq(h)
b0=A.a6(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a1(d))
b0=d==null?"":d}g=b0
if(J.aq(h)===0||J.mi(k,E.dq(h))||J.mi(j,E.dq(g)))continue
J.bh(k,E.dq(h))
J.bh(j,E.dq(g))
d=A.n(g)
a0=A.n(h)
a1=C.ebV("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.q(J.a1(a2))
if(a2==null)a2=""
J.bh(b4,new C.ij("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.k($async$aZP,v)},
eUk(d){var w,v=A.S("\\s+",!0,!1,!1,!1),u=B.b.cI(B.b.q(A.a6(d,v," ")),A.S("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.S("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.q(B.b.cI(A.a6(u,v,""),A.S("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.S("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bo(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aZM(d){return C.eKW(d)},
eKW(d){var w=0,v=A.l(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aZM=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dTZ.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dU6.bm(0,m,new C.dFR(d))
t=3
w=6
return A.b(q,$async$aZM)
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
p=$.dU6.h(0,m)
o=q
if(p==null?o==null:p===o)$.dU6.H(0,m)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZM,v)},
dyf(d){var w=0,v=A.l(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dyf=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.q(g)
e=A.S("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.vt
w=1
break}w=3
return A.b(A.Mp(d.b,f,d.w),$async$dyf)
case 3:t=a1
s=A.a([],x.I)
for(e=J.P(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.P(p)
n=o.h(p,"texto")
m=n==null?null:B.b.q(J.a1(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.q(J.a1(n))
l=C.eQ_(n==null?"":n,m)
n=C.edD(l)==null
k=A.S("^\\d",!0,!1,!1,!1)
if(!k.b.test(l)&&n||m.length===0)continue
n=o.h(p,"id")
n=n==null?null:B.b.q(J.a1(n))
if((n==null?"":n).length===0)n=r+l
else{n=o.h(p,"id")
n=n==null?null:B.b.q(J.a1(n))
if(n==null)n=""}k=o.h(p,"epigrafe")
k=k==null?null:B.b.q(J.a1(k))
if(k==null)k=""
j=K.a3w(o.h(p,"ordem"))===0?q:K.a3w(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.q(J.a1(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.q(J.a1(o))
if(o==null)o=""
s.push(new C.rq(n,l,m,k,j,i,E.dq("art "+l+" "+o+" "+m)))}h=C.eK2(s)
if(h.length!==0)$.dTZ.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dyf,v)},
eQ_(d,e){var w=A.S("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bo(B.b.q(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.G(new A.e2(A.a([u,v?null:w.b[3]],x.d4),t),t.i("J.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.ab(s,new C.dLt(),A.a2(s).i("ab<1,c>")).a3(0,"-")
return B.b.q(d)},
dGq(d){return C.eLa(d)},
eLa(d){var w=0,v=A.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dGq=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Mk()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a0("vade_mecum_artigos").az(0,"texto").a9("id",d).eq().aF(0,B.fa),$async$dGq)
case 7:r=f
o=r
o=C.dO(o==null?null:J.w(o,"texto"))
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
return A.k($async$dGq,v)},
edH(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.P(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.R.bu(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bR(e,v,u):A.H(v,u)
for(s=0;s<5;++s){r=D.cLF[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dO(f.h(d,h)).length!==0?C.dO(f.h(d,h)):C.dO(f.h(d,"chave"))
if(q.length===0){p=C.dO(f.h(d,"lei_slug"))
o=C.dO(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.dq(o)
q="lei:"+p+"#art-"+A.a6(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dO(f.h(d,"id"))
if(C.dO(f.h(d,"tipo")).length!==0)m=C.dO(f.h(d,"tipo"))
else m=C.dO(f.h(d,"formato")).length!==0?C.dO(f.h(d,"formato")):"mapa_mental"
l=C.dO(f.h(d,"categoria"))
k=C.dO(f.h(d,g)).length!==0?C.dO(f.h(d,g)):C.dO(f.h(d,"label"))
j=C.dO(f.h(d,"titulo"))
i=C.dO(f.h(d,"fonte"))
f=f.h(d,"views")
return A.a5(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dXu(d){var w,v,u=A.a([],x.B)
for(w=J.aj(d);w.t();){v=C.edH(w.gC(w))
if(v!=null)u.push(C.dSJ(v))}w=x.cb
u=A.G(new A.R(u,new C.dOk(),w),w.i("J.E"))
return u},
aZV(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aZV=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.Mk()
if(k==null){u=D.FG
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.aq(r)<2e4)){w=8
break}w=9
return A.b(k.a0("visuais_juridicos").az(0,y.o).ce(0,"created_at",!1).jx(J.aq(r),J.aq(r)+999).aF(0,B.eW),$async$aZV)
case 9:q=e
p=J.dv(q,m)
if(J.aq(p)===0){w=8
break}J.ej(r,p)
if(J.aq(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.ab(m,C.edr(),A.a2(m).i("ab<1,iS>")).bE(0,new C.dGj())
m=A.G(m,m.$ti.i("J.E"))
w=10
return A.b(C.aZk(m),$async$aZV)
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
u=D.FG
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZV,v)},
eai(d){var w=x.N,v=x.z
return x.f.b(d)?J.mj(d,new C.dBB(),w,v):A.H(w,v)},
dFY(){return C.eKZ()},
eKZ(){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dFY=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p={}
o=C.Mk()
if(o==null){u=D.blj
w=1
break}t=o.gaL().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.H(x.N,x.P)
t=new C.dG2(p,s,o,q)
w=3
return A.b(A.ey(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dG0(o,r,q).$0(),new C.dG1(p,o).$0()],x.fG),!1,x.H),$async$dFY)
case 3:u=new C.a7Y(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFY,v)},
b_j(d,e,f){return C.eO9(d,e,f)},
eO9(d,e,f){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b_j=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Mk()
n=o
if(n==null)q=null
else{n=n.gaL().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a0("mapas_favoritos").hc(A.a5(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aK(Date.now(),0,!1).cK().c4()],x.N,x.K),"user_id,chave").aF(0,B.fa),$async$b_j)
case 10:w=8
break
case 9:w=11
return A.b(o.a0("mapas_favoritos").hj(0).a9("user_id",r.a).a9("chave",d).aF(0,B.fa),$async$b_j)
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
return A.k($async$b_j,v)},
dMx(d,e){return C.eRm(d,e)},
eRm(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dMx=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Mk()
n=o
if(n==null)q=null
else{n=n.gaL().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a0("mapas_recentes").hc(A.a5(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aK(Date.now(),0,!1).cK().c4()],x.N,x.K),"user_id,chave").aF(0,B.fa),$async$dMx)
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
return A.k($async$dMx,v)},
eL5(){var w=$.dC_
return w==null?$.dC_=new C.dGk().$0():w},
eLJ(d){var w=A.a2(d),v=w.i("eL<1,c>")
return A.cl(new A.eL(new A.R(d,new C.dGY(),w.i("R<1>")),new C.dGZ(),v),v.i("J.E")).a},
a34(d,e){var w=0,v=A.l(x.v),u,t,s,r,q,p
var $async$a34=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A.D6(r),$async$a34)
case 3:q=g
if(x.j.b(q)&&J.cf(q)){r=J.fm(q,x.f)
u=C.dXu(A.eQ(r,new C.dBs(),r.$ti.i("J.E"),x.P))
w=1
break}w=4
return A.b(C.a3p(d,"",50),$async$a34)
case 4:t=g
w=J.bD(t)&&B.b.q(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a3p("",B.b.q(e).toLowerCase(),5000),$async$a34)
case 7:s=p.bG(g,new C.dBt(d))
t=A.G(s,s.$ti.i("J.E"))
case 6:w=J.cf(t)?8:9
break
case 8:w=10
return A.b(A.D5(r,t),$async$a34)
case 10:case 9:u=C.dXu(t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a34,v)},
aYr(d,e,f){return C.eEf(d,e,f)},
eEf(d,e,f){var w=0,v=A.l(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aYr=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a34(d,e),$async$aYr)
case 3:h=a1
w=J.bD(h)?4:5
break
case 4:r=C.Mk()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a0("visuais_juridicos").az(0,y.o).a9("item_key",d).ce(0,"created_at",!1).aF(0,B.fa),$async$aYr)
case 12:q=a1
n=J.dv(q,x.P)
n=new A.ab(n,C.edr(),A.N(n).i("ab<b0.E,iS>")).bE(0,new C.dyk())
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
case 11:case 7:case 5:for(n=C.aZj(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aYr,v)},
eL0(d,e){var w=C.U4(new C.ij("lei:"+B.b.q(d),"","","","","","","",""),e,"artigo")
return $.e8N.bm(0,w,new C.dG7(d,e,w))},
aZh(d,e,f){var w=0,v=A.l(x.cJ),u,t,s
var $async$aZh=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.eL0(e,f),$async$aZh)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bi(new C.dDz(s),null,x.H)
w=4
return A.b(A.ad(d,!1).ai(t),$async$aZh)
case 4:u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aZh,v)},
e1c(d){return new C.Ay(d)},
dIK(d,e,f,g,h){return C.eNO(d,e,f,g,h)},
eNO(d,e,a0,a1,a2){var w=0,v=A.l(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dIK=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Mk()
if(g==null)throw A.y(D.blk)
r=g.gaL().e.a
if(r==null)throw A.y(D.bln)
t=4
l=g.ax
l===$&&A.f()
k=x.N
j=A.a5(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kd("visual-juridico-gerar",A.a5(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aF(0,B.Mf),$async$dIK)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.R.bu(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.e1c(C.dO(J.w(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bll)
n=C.dSJ(J.cZ(o,k,x.z))
l=n.r
if(l.gad(l))throw A.y(D.blm)
l=B.c.gN(C.aZj(A.a([n],x.B)))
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
l=C.e1c("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dIK,v)},
exr(){return new C.Ky(null)},
af7:function af7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aH4:function aH4(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
bWM:function bWM(d,e){this.a=d
this.b=e},
ane:function ane(d){this.a=d},
aV0:function aV0(d,e){var _=this
_.d=$
_.e=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
dtm:function dtm(d){this.a=d},
dtl:function dtl(d){this.a=d},
dMJ:function dMJ(){},
a_w:function a_w(d,e,f){this.c=d
this.d=e
this.a=f},
aVB:function aVB(d,e){var _=this
_.d=$
_.e=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
duV:function duV(d,e){this.a=d
this.b=e},
aOa:function aOa(d,e,f,g,h){var _=this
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
rq:function rq(d,e,f,g,h,i,j){var _=this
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
dEi:function dEi(){},
dEh:function dEh(){},
dFH:function dFH(){},
dFI:function dFI(){},
dLd:function dLd(){},
dMP:function dMP(){},
dMQ:function dMQ(){},
dEx:function dEx(d){this.a=d},
dEy:function dEy(){},
dHQ:function dHQ(d){this.a=d},
dNR:function dNR(d){this.a=d},
dNQ:function dNQ(d){this.a=d},
dG3:function dG3(){},
dG4:function dG4(){},
dFR:function dFR(d){this.a=d},
dLt:function dLt(){},
dOk:function dOk(){},
dGj:function dGj(){},
aKj:function aKj(d){this.a=d},
aSM:function aSM(d){this.a=d},
aJp:function aJp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c2C:function c2C(d){this.a=d},
aW2:function aW2(d,e,f){this.b=d
this.c=e
this.a=f},
dvf:function dvf(d,e){this.a=d
this.b=e},
ahc:function ahc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahd:function ahd(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
c8V:function c8V(d){this.a=d},
c8W:function c8W(d,e){this.a=d
this.b=e},
c8X:function c8X(d){this.a=d},
c9_:function c9_(){},
c8Y:function c8Y(d){this.a=d},
c8Z:function c8Z(d){this.a=d},
aiv:function aiv(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cjA:function cjA(){},
cjD:function cjD(){},
cjC:function cjC(d,e,f){this.a=d
this.b=e
this.c=f},
cjB:function cjB(d,e,f){this.a=d
this.b=e
this.c=f},
cjz:function cjz(){},
cjE:function cjE(d,e,f){this.a=d
this.b=e
this.c=f},
DJ:function DJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a7Y:function a7Y(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dBB:function dBB(){},
dG2:function dG2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dG0:function dG0(d,e,f){this.a=d
this.b=e
this.c=f},
dG1:function dG1(d,e){this.a=d
this.b=e},
dFZ:function dFZ(){},
dG_:function dG_(){},
dGk:function dGk(){},
dGY:function dGY(){},
dGZ:function dGZ(){},
dBs:function dBs(){},
dBt:function dBt(d){this.a=d},
dyk:function dyk(){},
dG7:function dG7(d,e,f){this.a=d
this.b=e
this.c=f},
dDz:function dDz(d){this.a=d},
Ay:function Ay(d){this.a=d},
Ky:function Ky(d){this.a=d},
amF:function amF(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
d9S:function d9S(d){this.a=d},
d9u:function d9u(){},
d9v:function d9v(){},
d9w:function d9w(){},
d9x:function d9x(){},
d9y:function d9y(){},
d9z:function d9z(d,e,f){this.a=d
this.b=e
this.c=f},
d9A:function d9A(d){this.a=d},
d9B:function d9B(){},
d9C:function d9C(){},
d9q:function d9q(d,e){this.a=d
this.b=e},
d9r:function d9r(d){this.a=d},
d9T:function d9T(){},
d9s:function d9s(){},
d9t:function d9t(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d9f:function d9f(d,e,f){this.a=d
this.b=e
this.c=f},
d9d:function d9d(d){this.a=d},
d9e:function d9e(d){this.a=d},
da8:function da8(d,e){this.a=d
this.b=e},
da7:function da7(d){this.a=d},
d8Z:function d8Z(d,e,f){this.a=d
this.b=e
this.c=f},
d9_:function d9_(d,e){this.a=d
this.b=e},
d90:function d90(d,e){this.a=d
this.b=e},
d91:function d91(d){this.a=d},
d92:function d92(){},
d93:function d93(d,e){this.a=d
this.b=e},
d94:function d94(d){this.a=d},
d95:function d95(d,e){this.a=d
this.b=e},
d96:function d96(d,e){this.a=d
this.b=e},
d97:function d97(d){this.a=d},
daF:function daF(d){this.a=d},
daG:function daG(d){this.a=d},
daH:function daH(d){this.a=d},
das:function das(d){this.a=d},
dat:function dat(d,e,f){this.a=d
this.b=e
this.c=f},
dau:function dau(d){this.a=d},
d98:function d98(d){this.a=d},
d99:function d99(d,e){this.a=d
this.b=e},
d9H:function d9H(){},
d9I:function d9I(){},
d9J:function d9J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d9G:function d9G(d){this.a=d},
d9p:function d9p(d,e){this.a=d
this.b=e},
daa:function daa(){},
da9:function da9(d){this.a=d},
daI:function daI(d){this.a=d},
dav:function dav(){},
daw:function daw(d,e){this.a=d
this.b=e},
dab:function dab(d){this.a=d},
dac:function dac(d,e){this.a=d
this.b=e},
d9R:function d9R(){},
d9g:function d9g(d){this.a=d},
d9h:function d9h(d){this.a=d},
d9i:function d9i(d){this.a=d},
d9j:function d9j(d){this.a=d},
d9l:function d9l(d){this.a=d},
d9k:function d9k(d,e){this.a=d
this.b=e},
d9m:function d9m(d,e){this.a=d
this.b=e},
dae:function dae(){},
dad:function dad(d,e){this.a=d
this.b=e},
d9o:function d9o(d,e){this.a=d
this.b=e},
d9n:function d9n(d,e){this.a=d
this.b=e},
d9M:function d9M(d){this.a=d},
d9L:function d9L(d){this.a=d},
d9K:function d9K(d,e){this.a=d
this.b=e},
d8W:function d8W(d,e){this.a=d
this.b=e},
d8X:function d8X(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d8V:function d8V(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d8U:function d8U(d,e,f,g,h,i,j,k,l,m){var _=this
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
d8Q:function d8Q(d){this.a=d},
d8R:function d8R(d,e){this.a=d
this.b=e},
d8P:function d8P(d,e){this.a=d
this.b=e},
d8T:function d8T(){},
d8S:function d8S(d,e){this.a=d
this.b=e},
d9X:function d9X(d){this.a=d},
d9Z:function d9Z(d,e){this.a=d
this.b=e},
d9Y:function d9Y(d,e){this.a=d
this.b=e},
d9U:function d9U(d,e){this.a=d
this.b=e},
dag:function dag(d,e){this.a=d
this.b=e},
daf:function daf(d,e){this.a=d
this.b=e},
d9P:function d9P(d,e,f){this.a=d
this.b=e
this.c=f},
d9O:function d9O(d,e,f){this.a=d
this.b=e
this.c=f},
d9Q:function d9Q(d){this.a=d},
d9N:function d9N(d){this.a=d},
d9F:function d9F(d,e,f){this.a=d
this.b=e
this.c=f},
d9E:function d9E(d,e){this.a=d
this.b=e},
daA:function daA(d){this.a=d},
daB:function daB(d){this.a=d},
daC:function daC(d){this.a=d},
daD:function daD(d){this.a=d},
daE:function daE(d){this.a=d},
d8M:function d8M(d,e){this.a=d
this.b=e},
d8N:function d8N(d,e,f){this.a=d
this.b=e
this.c=f},
d8L:function d8L(d){this.a=d},
d8O:function d8O(d){this.a=d},
da3:function da3(d,e){this.a=d
this.b=e},
d9D:function d9D(d,e,f){this.a=d
this.b=e
this.c=f},
d8Y:function d8Y(d){this.a=d},
daq:function daq(){},
dar:function dar(){},
daz:function daz(d,e,f){this.a=d
this.b=e
this.c=f},
day:function day(d){this.a=d},
dax:function dax(d,e){this.a=d
this.b=e},
da5:function da5(){},
da6:function da6(d,e){this.a=d
this.b=e},
da2:function da2(d,e){this.a=d
this.b=e},
da1:function da1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
da4:function da4(){},
da_:function da_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
da0:function da0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d9a:function d9a(d){this.a=d},
d9c:function d9c(d,e){this.a=d
this.b=e},
d9b:function d9b(d,e){this.a=d
this.b=e},
dai:function dai(d){this.a=d},
daj:function daj(d,e){this.a=d
this.b=e},
dak:function dak(d,e){this.a=d
this.b=e},
dal:function dal(d,e){this.a=d
this.b=e},
dam:function dam(d,e){this.a=d
this.b=e},
dan:function dan(){},
dao:function dao(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dap:function dap(d){this.a=d},
dah:function dah(d){this.a=d},
d9V:function d9V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d9W:function d9W(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a1l:function a1l(d,e){this.c=d
this.a=e},
Ll:function Ll(d,e){this.c=d
this.a=e},
ao0:function ao0(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dw2:function dw2(d,e){this.a=d
this.b=e},
dw0:function dw0(d,e){this.a=d
this.b=e},
dwl:function dwl(d){this.a=d},
dwp:function dwp(d){this.a=d},
dwq:function dwq(d,e){this.a=d
this.b=e},
dwr:function dwr(d){this.a=d},
dws:function dws(d){this.a=d},
dw1:function dw1(d){this.a=d},
dwe:function dwe(d,e){this.a=d
this.b=e},
dwg:function dwg(d){this.a=d},
dwf:function dwf(){},
dwo:function dwo(){},
dwn:function dwn(d){this.a=d},
dwk:function dwk(d){this.a=d},
dwh:function dwh(d){this.a=d},
dwi:function dwi(d){this.a=d},
dwj:function dwj(d){this.a=d},
dwt:function dwt(d,e){this.a=d
this.b=e},
dwu:function dwu(d){this.a=d},
dwv:function dwv(d,e,f){this.a=d
this.b=e
this.c=f},
dww:function dww(d){this.a=d},
dwx:function dwx(d,e){this.a=d
this.b=e},
dwd:function dwd(d,e,f){this.a=d
this.b=e
this.c=f},
dw8:function dw8(d,e){this.a=d
this.b=e},
dw9:function dw9(d){this.a=d},
dw5:function dw5(){},
dw6:function dw6(d,e,f){this.a=d
this.b=e
this.c=f},
dw4:function dw4(d,e,f){this.a=d
this.b=e
this.c=f},
dw7:function dw7(d,e,f){this.a=d
this.b=e
this.c=f},
dwc:function dwc(){},
dwm:function dwm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dwb:function dwb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dwa:function dwa(d){this.a=d},
dw3:function dw3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aol:function aol(){},
apF:function apF(){},
apL:function apL(){},
aBA:function aBA(d,e,f,g){var _=this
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
aRx:function aRx(){},
axj:function axj(d,e,f){this.e=d
this.c=e
this.a=f},
ahX:function ahX(d,e,f,g,h){var _=this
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
aDs:function aDs(d,e){this.c=d
this.a=e},
aT6:function aT6(d,e,f){var _=this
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
a3p(d,e,f){return C.eKy(d,e,f)},
eKy(a3,a4,a5){var w=0,v=A.l(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a3p=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A.dVK()
if(a0==null){u=B.bl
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
return A.b(a0.a0("mapas_conteudo").iJ(0).jx(J.aq(r),J.aq(r)+999).aF(0,B.eW),$async$a3p)
case 11:q=a7
p=J.dv(q,i)
if(J.aq(p)===0){w=10
break}J.ej(r,p)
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
u=B.bl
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
return A.b(a0.a0("mapas_conteudo").iJ(0).a9(m,l).bA(a5).aF(0,B.bf),$async$a3p)
case 19:k=a7
j=J.dv(k,g)
if(!J.bD(j)){d=j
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
case 14:u=B.bl
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3p,v)}},D,E,I,B5,Z,G,K,Ab,T,N,A_,B6,Ac,B7,B8,B9,Ba,Bb,Bc,U,Bd,Ad,Be,Bf,Ae,Bg,Bh,Af,Bi,Bj,Bk,Bl,Bm,Ag,Ah,Bn,Bo,Ai,Bp,Bq,Br,Aj,Bs,Bt,Ak,Bu,Bv,Bw,Bx,By,Al,Bz
J=c[1]
A=c[0]
B=c[2]
Am=c[581]
An=c[824]
Ao=c[678]
Ap=c[679]
Aq=c[829]
O=c[814]
A0=c[690]
Ar=c[290]
As=c[499]
At=c[495]
Au=c[350]
Av=c[776]
P=c[246]
Aw=c[466]
Ax=c[807]
Ay=c[446]
Az=c[428]
AA=c[825]
AB=c[637]
AC=c[587]
A1=c[771]
AD=c[816]
AE=c[395]
A2=c[417]
AF=c[459]
A3=c[245]
AG=c[821]
AH=c[213]
A4=c[230]
AI=c[323]
A5=c[501]
AJ=c[755]
AK=c[507]
AL=c[582]
AM=c[289]
AN=c[597]
A6=c[625]
V=c[373]
W=c[279]
A7=c[760]
Q=c[416]
AO=c[366]
AP=c[706]
AQ=c[823]
AR=c[335]
A8=c[336]
AS=c[490]
X=c[764]
R=c[740]
AT=c[830]
AU=c[467]
AV=c[802]
H=c[766]
S=c[489]
L=c[738]
AW=c[415]
A9=c[426]
AX=c[599]
F=c[227]
AY=c[721]
AZ=c[729]
B_=c[809]
M=c[434]
B0=c[815]
B1=c[636]
Y=c[283]
Aa=c[803]
B2=c[526]
B3=c[545]
B4=c[808]
C=a.updateHolder(c[7],C)
D=c[798]
E=c[131]
I=c[810]
B5=c[800]
Z=c[681]
G=c[801]
K=c[149]
Ab=c[806]
T=c[330]
N=c[180]
A_=c[478]
B6=c[178]
Ac=c[828]
B7=c[503]
B8=c[392]
B9=c[393]
Ba=c[236]
Bb=c[799]
Bc=c[817]
U=c[812]
Bd=c[254]
Ad=c[412]
Be=c[804]
Bf=c[276]
Ae=c[257]
Bg=c[805]
Bh=c[285]
Af=c[695]
Bi=c[294]
Bj=c[827]
Bk=c[819]
Bl=c[536]
Bm=c[322]
Ag=c[826]
Ah=c[820]
Bn=c[502]
Bo=c[488]
Ai=c[686]
Bp=c[485]
Bq=c[818]
Br=c[191]
Aj=c[207]
Bs=c[212]
Bt=c[222]
Ak=c[811]
Bu=c[822]
Bv=c[338]
Bw=c[450]
Bx=c[483]
By=c[813]
Al=c[498]
Bz=c[277]
C.Hn.prototype={
gaq(){return this.b}}
C.ayK.prototype={
wb(d){return this.c0j(d)},
c0j(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wb=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aS("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.aX(0),$async$wb)
case 7:if(!J.B(q,r.b)){w=1
break}w=8
return A.b(A.at2(k),$async$wb)
case 8:p=f
if(!J.B(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b__(p),$async$wb)
case 12:w=10
break
case 11:w=13
return A.b(m.MA(k),$async$wb)
case 13:A.a5x(k,!1)
case 10:w=14
return A.b(m.hq(1),$async$wb)
case 14:if(!J.B(q,r.b)){w=1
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
hT(){var w=0,v=A.l(x.H),u=this
var $async$hT=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.aX(0),$async$hT)
case 2:return A.j(null,v)}})
return A.k($async$hT,v)},
lS(){var w=0,v=A.l(x.H),u=this
var $async$lS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lS)
case 2:return A.j(null,v)}})
return A.k($async$lS,v)}}
C.asC.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.p(999)
if(v){u=A.b5(B.f,D.Kd,B.CC,p,D.bxa,p,p,q.y,B.W,p,A.hM(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.nK,p),"Bloco anterior",B.dJ)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.hM(p,D.d3,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.nK,p)
u=A.db(B.x,A.M(A.a([u,A.b5(B.f,D.aHi,p,p,A.al(t?B8.OF:B9.mi,p,p,p,p,22),p,D.ayx,q.x,B.W,p,r,s,B.dJ),A.b5(B.f,D.Kd,B.CC,p,D.bvY,p,p,q.z,B.W,p,A.hM(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.nK,p),"Pr\xf3ximo bloco",B.dJ),A.b5(B.f,D.Kd,B.CC,p,D.btv,p,p,q.Q,B.W,p,A.hM(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.nK,p),"Parar narra\xe7\xe3o",B.dJ)],x.p),B.j,p,B.am,B.E,0,p,p),B.h,B.aL)}else{u=A.bN(D.d3,p,p,p,p,B.f,p,Bb.nW,B.a_B,p,new A.bd(A.p(12),B.A),p,p,p)
u=A.db(B.x,P.d_(B5.a3I,D.ayx,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.bh,p,p,p),q.x,u),B.h,B.aL)}return A.aX(!1,B.H,!0,o,new A.aa(p,52,new A.aN(B.U,p,B.Z,B.v,A.a([A.cW(0,A.aR(u,p,p,p),p,0,0,0),A.be(0,A.fn(D.aSR,D.aGr,p,p,3,p,p,B.l.U(w,0,1),D.aAV),p,p,0,0,p,p)],x.p),p),p),B.h,B.Yu,0,D.fbB,p,p,p,p,B.S)}}
C.af7.prototype={
K(){return new C.aH4(null,null)}}
C.aH4.prototype={
a2(){var w,v,u=this,t=null
u.a7()
w=A.ct(t,D.b15,t,1,t,u)
u.d!==$&&A.c0()
u.d=w
v=B.l.U(u.a.e*0.16,0,0.55)
w=A.dm(new A.fB(v,v+0.42,B.f9),w,t)
u.e!==$&&A.c0()
u.e=w},
b6(){var w,v,u=this
u.bL()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ac(w,B.aw,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,1)}else{v===$&&A.f()
v.ci(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b4Y()},
A(d){var w=this.a.c,v=this.e
v===$&&A.f()
return A.dl(v,new C.bWM(this,w),null,null)}}
C.ane.prototype={
K(){return new C.aV0(null,null)}}
C.aV0.prototype={
a2(){var w,v=this
v.a7()
w=A.ct(null,D.b12,null,1,null,v)
v.d!==$&&A.c0()
v.d=w},
b6(){var w,v,u=this
u.bL()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ac(w,B.aw,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,0.35)}else{v===$&&A.f()
v.hp(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b6q()},
A(d){var w=null,v=this.d
v===$&&A.f()
return new A.dZ(!0,new A.fr(!0,new A.dM(A.dl(v,new C.dtm(this),w,w),w),w),w)}}
C.a_w.prototype={
K(){return new C.aVB(null,null)}}
C.aVB.prototype={
a2(){var w,v=this
v.a7()
w=A.ct(null,D.b1w,null,1,null,v)
v.d!==$&&A.c0()
v.d=w},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
if(A.ac(w,B.aw,x.w).w.ax){w=v.d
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
this.b6B()},
A(d){var w=null,v=A.ac(d,B.aw,x.w).w,u=this.d
u===$&&A.f()
return new A.fr(!0,new A.dM(new A.aa(32,32,A.dl(u,new C.duV(this,v.ax),w,w),w),w),w)}}
C.aOa.prototype={
aM(d,e){var w,v,u,t,s,r,q=this,p=new A.v(e.a/2,e.b/2)
if(q.e){$.aH()
w=A.b3()
w.r=q.d.j(0.32).gB(0)
w.b=B.b8
w.c=2
d.b0(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a4(v+D.cqY[t],1)
$.aH()
r=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.b8
r.c=1.7
d.b0(p,5+10*s,r)}},
cL(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.ij.prototype={}
C.rq.prototype={}
C.iS.prototype={
aPd(d){var w=this
return new C.iS(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)},
gaq(){return this.f}}
C.aKj.prototype={
aM(d,e){var w,v,u
$.aH()
w=A.b3()
w.r=D.de.gB(0)
w.c=2
w.d=B.bL
for(v=e.b,u=0;u<v;){d.bM(new A.v(1,u),new A.v(1,u+3),w)
u+=8}},
cL(d){return!1}}
C.aSM.prototype={
aM(d,e){var w,v,u,t,s,r,q
$.aH()
w=A.b3()
w.r=D.de.gB(0)
w.c=2
w.d=B.bL
w.b=B.b8
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bM(new A.v(r,s),new A.v(r+3,s),w)
r+=7}q=new A.bV($.aH().r,B.ao,null,null,A.a([],x.gr))
u=v-6
q.L(new A.cQ(u,1))
q.L(new A.bl(v,s))
q.L(new A.bl(u,t-1))
d.bv(q,w)},
cL(d){return!1}}
C.aJp.prototype={
A(d){return A.dn(new C.c2C(this))}}
C.aW2.prototype={
aM(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aH()
w=A.b3()
w.r=D.de.gB(0)
w.b=B.b8
w.c=2
w.d=B.bL
v=new C.dvf(d,w)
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
m=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
m.r=G.jH.gB(0)
d.b0(new A.v(n,q),6,m)
m=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
m.r=D.de.gB(0)
m.c=1.4
m.b=B.b8
d.b0(new A.v(n,q),6,m)}},
cL(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.ahc.prototype={
K(){return new C.ahd(A.a([],x.f7),new A.c8(null,x.C))}}
C.ahd.prototype={
acD(){$.aJ.p1$.push(new C.c8V(this))},
aF_(d){this.l(new C.c8W(this,d))
this.acD()},
bSM(){this.l(new C.c8X(this))
this.acD()},
bIE(){this.l(B.c.gzj(this.d))
this.acD()},
ahL(d,e,f){var w=null,v=A.p(14),u=A.ah(D.d3,1.2)
return A.r(w,A.x(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.avR,w,w,w),B.eq,A.d(e,w,w,w,w,w,D.dZU,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.ahL("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.w(o.a.d[w],m)
t=t==null?n:B.b.q(J.a1(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.w(r.d[w],"seSim")
s=s==null?n:B.b.q(J.a1(s))
if(s==null)s=""}else{s=J.w(r.d[w],"seNao")
s=s==null?n:B.b.q(J.a1(s))
if(s==null)s=""}r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a1(r))
if((r==null?"":r).length===0)r=""
else{r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a1(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.RC,o.ahL("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ac(d,B.aw,x.w).w.ax?B.a_:B.h2
s=A.p(14)
r=A.ah(D.de,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.avR,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.RC,new A.h5(new A.ho(A.r(n,A.x(A.a([q,B.X,A.fn(D.aRI,A.p(999),n,n,7,n,n,p,D.aAU),B.a7,A.d(C.dO(J.w(o.a.d[i],m)),n,n,n,n,n,D.dYY,n,n,n),B.J,A.M(A.a([A.Z(P.d_(AV.p7,n,D.efO,new C.c8Y(o),A.bN(D.d3,n,n,n,n,n,n,D.SS,n,n,n,n,n,n)),1),B.V,A.Z(P.d_(B.hR,n,D.enI,new C.c8Z(o),A.bN(B.f,n,n,n,n,D.de,n,D.SS,n,n,n,D.aGR,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.av,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.f,n,r,s,n,n,B.k),n,n,new A.z(i,x.ac),n,B.ek,n,n,n),t,n,B.aA,B.aG,new C.c9_(),A.jD(),n),u)],h))}else B.c.v(l,A.a([D.RC,new A.h5(o.ahL("Resultado",o.a.e,D.d3),u),B.J,A.fj(D.bvo,n,D.ejk,o.gbID(),A.hj(n,n,n,n,n,n,n,n,n,D.d3,n,n,B.jM,n,n,D.aGP,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.a7,A.no(D.bvL,n,D.ehU,o.gbSL(),A.hz(n,n,n,n,n,n,n,n,n,n,n,D.d3,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.x(l,B.av,n,B.d,B.e,0,B.i)}}
C.aiv.prototype={
a47(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
bz2(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.t
w=J.bB(v,this.gbQF(),x.N).bE(0,new C.cjA())
w=A.G(w,w.$ti.i("J.E"))
return w},
bKn(d,e){var w=null,v=new C.cjD(),u=A.p(999),t=A.ah(D.d3.j(0.35),1)
return new A.bW(B.a8,w,w,A.db(B.a8,A.r(w,A.M(A.a([v.$2(B.ib,"Mapa"),B.V,v.$2(B.fM,""+d+" ramos"),B.V,v.$2(Af.yA,""+e+" elementos")],x.p),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(D.aTF,w,t,u,w,w,B.k),w,w,D.f80,w,Aa.oT,w,w,w),B.h,B.aL),w)},
bxn(d,e){var w,v=J.P(d)
if(!J.B(v.h(d,"aprofundamento"),!0))return G.abv[B.m.a4(e,6)]
w=this.a47(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Af.yA
if(B.b.k(w,"rota"))return Bi.ls
if(B.b.k(w,"palavras"))return B.a2R
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.ck
return B.fM},
bB2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.P(j),h=l.a47(i.h(j,"titulo")),g=C.Ue(j),f=C.dMI(j),e=l.bz2(j),d=l.a47(i.h(j,"nota")),a0=J.B(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.p(12)
t=A.p(8)
t=A.r(k,A.d(h,k,k,k,k,k,AS.Iv,k,k,k),B.h,k,k,new A.u(D.de,k,k,t,k,k,B.k),k,k,k,k,AP.y9,k,k,k)
s=l.bxn(j,a2)
r=x.p
s=A.a([A.M(A.a([new A.bO(1,B.al,t,k),B.ad,new A.C(Bm.m7,A.al(s,a0?D.d3:D.de,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([M.fj,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ae(k,k,D.d3,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.p,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ah)
s.push(A.d(f,k,k,k,k,k,D.e1k,k,k,k))
s.push(B.X)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.I)(e),++q){p=e[q]
o=B.b.cd(p,":")
if(o>2&&o<=34){n=B.b.Z(p,0,o)
m=B.b.q(B.b.aA(p,o+1))
n=A.a([new A.bm(n+": ",k,k,B.a3,k,k,k,k,k,k,D.e0a),new A.bm(m,k,k,B.a3,k,k,k,k,k,k,D.avk)],t)
n=A.eF(new A.bm(k,n,k,B.a3,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.avk,k,k,k)
i.push(new A.C(Be.Mq,new A.aV(B.F,B.d,B.e,B.n,k,B.i,k,0,A.a([D.ddP,B.O,new A.aO(1,B.P,n,k)],r),k),k))}if(d.length!==0){w=A.p(8)
t=A.ah(D.d3,1.2)
i.push(A.r(k,new A.aN(B.U,k,B.Z,B.h,A.a([A.d(d,k,k,k,k,k,D.e5w,k,k,k),A.be(k,A.r(k,D.dHS,B.h,k,k,new A.u(G.jH,k,k,A.p(4),k,k,B.k),k,k,k,k,AF.fd,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.u(B.f,k,t,w,k,k,B.k),k,k,k,Ae.jN,Bg.Mz,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.M(A.a([new C.a_w(a2,D.d3,k),B.bx,A.Z(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.awJ,k,k,k),1),D.a30],r),B.j,k,B.d,B.e,0,k,k))}return A.by(k,!0,k,A.aX(!1,B.H,!0,k,A.az(!1,u,!0,new A.b4(Al.q3,new A.C(Bl.ku,A.x(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.cjB(l,a1,j),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.S),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cjC(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a6,k)},
bnM(d,e,f){if(A.ac(d,B.aw,x.w).w.ax)return f
return A.kC(new C.cjz(),f,B.aA,A.cy(0,0,380+B.m.a4(e,6)*70,0,0),null,new A.aZ(0,1,x.Y),x.i)},
A(d){return A.dn(new C.cjE(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.DJ.prototype={
gaq(){return this.a}}
C.a7Y.prototype={}
C.Ay.prototype={
n(d){return this.a},
$ibw:1}
C.Ky.prototype={
K(){var w=$.aD()
return new C.amF(Ab.FD,D.abE,D.cYI,B.t,B.t,B.t,D.abF,T.vH,D.FE,D.yZ,D.vt,new A.ci(B.aQ,w),new A.ci(B.aQ,w))}}
C.amF.prototype={
ga1A(){var w=this.cy
return w==null?this.cy=Ax.QR:w},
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
gCl(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bD(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cg0[v]
t=u.a
s=E.dq(t)
w.push(new C.ij("materia:"+A.a6(s," ","-"),t,n,u.b,p+t+o,"","","",C.dVs(t)))}return w}w=A.a([],x.A)
for(t=J.aj(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.dq(r)
w.push(new C.ij("materia:"+A.a6(q," ","-"),r,n,E.vh(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaKK(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cj1[w]
u=v.b
t=v.c
s.push(new C.ij("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a1a(d){var w
if(d==="materias")return this.gCl()
if(d==="sumulas")return this.gaKK()
w=J.bG(this.e,new C.d9S(d))
w=A.G(w,w.$ti.i("J.E"))
return w},
gaLs(){var w=A.G(this.gCl(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaKK())
return w},
Ia(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Ia=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.v1(),$async$Ia)
case 3:t=5
r.a.toString
o=K.dFT().bU(new C.d9u())
r.a.toString
n=C.aZP().bU(new C.d9v())
m=C.eL5().bU(new C.d9w())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.ey(A.a([o,n,A.ey(A.a([m,C.aZV().bU(new C.d9x())],x.cY),!1,l).b3(new C.d9y(),k)],x.G),!1,k),$async$Ia)
case 8:q=e
if(r.c==null){w=1
break}p=C.aZj(l.a(J.w(q,2)))
r.l(new C.d9z(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.d9A(r))
w=7
break
case 4:w=2
break
case 7:i=A.eP(J.bG(r.e,new C.d9B()))
if(i!=null)C.aZM(i).bU(new C.d9C())
r.O9()
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ia,v)},
O9(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$O9=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k4!=null){w=1
break}t=4
q=new Br.JQ()
w=7
return A.b(q.r6(),$async$O9)
case 7:p=e
w=8
return A.b(q.SX(p),$async$O9)
case 8:o=e
if(r.c!=null)r.l(new C.d9q(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.d9r(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$O9,v)},
Qi(d){return this.bzH(d)},
bzH(d){var w=0,v=A.l(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Qi=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$Qi)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bB(x.j.a(B.R.bu(0,q,null)),C.dWv(),x.N).bE(0,new C.d9T())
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
return A.k($async$Qi,v)},
v1(){return this.bhp()},
bhp(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$v1=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:i={}
w=3
return A.b(r.Qi("vj:favoritos"),$async$v1)
case 3:h=a2
w=4
return A.b(r.Qi("vj:recentes"),$async$v1)
case 4:g=a2
w=5
return A.b(Aj.GH("mapas_mentais"),$async$v1)
case 5:f=a2
e=x.N
d=x.P
i.a=A.H(e,d)
t=7
w=10
return A.b(A.bj(),$async$v1)
case 10:q=a2
p=A.bg(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.R.bu(0,p,null)
if(x.f.b(o))i.a=J.mj(o,new C.d9s(),e,d)}t=2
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
return A.b(C.dFY(),$async$v1)
case 11:k=a2
w=12
return A.b(N.qY("resumo_mapas"),$async$v1)
case 12:j=a2
if(r.c==null){w=1
break}r.l(new C.d9t(i,r,j,k,f,h,g))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v1,v)},
yi(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yi=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$yi)
case 6:r=e
w=7
return A.b(r.aP("String","vj:favoritos",B.R.bh(s.w,null)),$async$yi)
case 7:o=s.x
w=8
return A.b(r.aP("String","vj:recentes",B.R.bh(A.c3(o,0,A.cw(60,"count",x.S),A.a2(o).c).bp(0),null)),$async$yi)
case 8:w=9
return A.b(r.aP("String","vj:metadados",B.R.bh(s.Q,null)),$async$yi)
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
return A.k($async$yi,v)},
aHK(d,e,f,g,h,i){var w=x.N,v=A.c9(this.Q,w,x.P)
v.m(0,d,A.a5(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
Ck(d,e,f,g,h,i){return this.bbr(d,e,f,g,h,i)},
bAX(d,e,f,g,h){return this.Ck(d,e,f,g,h,"")},
bAY(d,e,f,g,h){return this.Ck(d,"",e,f,g,h)},
bAW(d,e,f,g){return this.Ck(d,"",e,f,"",g)},
ahq(d,e,f){return this.Ck(d,"",e,f,"","")},
bbr(d,e,f,g,h,i){var w=0,v=A.l(x.H),u=this,t,s
var $async$Ck=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aHK(d,e,f,g,h,i)
u.l(new C.d9f(u,s,d))
w=2
return A.b(u.yi(),$async$Ck)
case 2:N.j8("resumo_mapas",d,!1,null,s,null)
Bs.MA("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b_j(d,t==null?B.bI:t,s)
return A.j(null,v)}})
return A.k($async$Ck,v)},
a1B(d,e,f,g,h){return this.bB7(d,e,f,g,h)},
bB7(d,e,f,g,h){var w=0,v=A.l(x.H),u=this,t
var $async$a1B=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:u.aHK(d,"",e,f,g,h)
u.l(new C.da8(u,d))
w=2
return A.b(u.yi(),$async$a1B)
case 2:N.j8("resumo_mapas",d,!0,null,null,null)
Bt.zt("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.dMx(d,t==null?B.bI:t)
Aj.Ui(g,1,"mapas_mentais",e.b,1)
return A.j(null,v)}})
return A.k($async$a1B,v)},
xv(d,e){return this.b9a(d,e)},
Yd(d){return this.xv(d,null)},
b9a(a3,a4){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xv=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=++r.k2
r.p2.cb(0,B.bG)
r.l(new C.d8Z(r,a3,a4))
t=4
h=a3.c
w=h==="materias"?7:9
break
case 7:g={}
h=a3.x
q=C.dVs(h.length===0?a3.b:h)
p=E.aZm(r.d,q)
w=p==null&&J.bD(r.d)?10:11
break
case 10:t=13
r.a.toString
w=16
return A.b(J.a46(K.dFT(),B.bf),$async$xv)
case 16:o=a6
if(r.c==null||!J.B(d,r.k2)){w=1
break}if(J.cf(o)){r.l(new C.d9_(r,o))
p=E.aZm(r.d,q)}t=4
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
if(e==null)e=D.FE
g.a=e
w=e.length===0&&C.Mk()!=null?17:18
break
case 17:t=20
w=23
return A.b(E.aqz(q).aF(0,B.bf),$async$xv)
case 23:n=a6
m=A.a([],x._)
for(h=J.aj(n);h.t();){l=h.gC(h)
J.bh(m,new K.oZ(l.a,l.c,D.yZ))}g.a=m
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
if(r.c!=null)if(J.B(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.d90(g,r))
w=a4!=null?24:25
break
case 24:w=26
return A.b(r.Ne(a4),$async$xv)
case 26:case 25:w=8
break
case 9:w=h==="sumulas"||h==="jurisprudencia"?27:29
break
case 27:if(r.c!=null)r.l(new C.d91(r))
w=28
break
case 29:r.a.toString
w=30
return A.b(C.aZM(a3).bU(new C.d92()),$async$xv)
case 30:i=a6
m=!0
if(r.c!=null)if(J.B(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.d93(r,i))
case 28:case 8:t=2
w=6
break
case 4:t=3
a2=s.pop()
if(r.c!=null&&J.B(d,r.k2))r.l(new C.d94(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$xv,v)},
Ne(d){return this.b9T(d)},
b9T(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Ne=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=r.dy
if(l==null){w=1
break}q=++r.k2
r.p2.cb(0,B.bG)
r.l(new C.d95(r,d))
if(d.c.length!==0){w=1
break}t=4
o=d.a
w=7
return A.b(E.aZW(C.dVs(l.x.length===0?l.b:l.x),o).aF(0,B.bf),$async$Ne)
case 7:p=f
n=!0
if(r.c!=null)if(J.B(q,r.k2)){n=r.fr
o=(n==null?null:n.a)!==o}else o=n
else o=n
if(o){w=1
break}r.l(new C.d96(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null&&J.B(q,r.k2))r.l(new C.d97(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ne,v)},
aF1(){var w,v=this;++v.k2
if(v.fr!=null){v.l(new C.daF(v))
v.p2.cb(0,B.bG)
return}if(v.dy!=null){v.l(new C.daG(v))
v.p2.cb(0,B.bG)
return}if(v.at!=="todos"){v.l(new C.daH(v))
return}v.a.toString
w=v.c
w.toString
A.dy(w)},
tj(d,e,f,g,h){return this.bNT(d,e,f,g,h)},
bNS(d,e,f,g){return this.tj(d,e,f,g,"")},
aKk(d,e,f,g){return this.tj("",d,e,f,g)},
bNT(a4,a5,a6,a7,a8){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tj=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.U4(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cI(a7,A.S("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.au(x.N)
for(g=J.aj(D.pq.gbX(D.pq));g.t();){f=g.gC(g)
if(q.f.V(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k4===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.QF(),$async$tj)
case 5:w=1
break
case 4:w=6
return A.b(q.bo3(h),$async$tj)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.xz(e,a1,a5,p,a7,a8),$async$tj)
case 9:w=1
break
case 8:h=q.k4===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.QF(),$async$tj)
case 12:w=1
break
case 11:q.l(new C.das(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bh(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bh(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bh(n,a4)
m=J.MJ(n," ")
q.a.toString
w=17
return A.b(C.ePt().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tj)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.V(0,l.d+"|mapa_mental")
q.l(new C.dat(q,l,k))
w=18
return A.b(q.xz(l,a1,a5,p,a7,a8),$async$tj)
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
n.aK(A.cI(null,null,null,null,null,B.v,null,A.d(j instanceof C.Ay?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.li,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.dau(q))
w=r.pop()
break
case 16:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$tj,v)},
xz(d,e,f,g,h,i){return this.ba3(d,e,f,g,h,i)},
ba3(d,e,f,g,h,i){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$xz=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a1B(e,f,g,h,i),$async$xz)
case 3:s=t.c
if(s==null){w=1
break}r=A.bi(new C.d98(d),null,x.H)
w=4
return A.b(A.ad(s,!1).ai(r),$async$xz)
case 4:w=5
return A.b(N.qY("resumo_mapas"),$async$xz)
case 5:q=k
if(t.c!=null)t.l(new C.d99(t,q))
case 1:return A.j(u,v)}})
return A.k($async$xz,v)},
bo3(d){var w,v=null,u=D.pq.gbW(D.pq),t=u.h9(u,new C.d9H())
u=D.pq.gbW(D.pq)
w=u.ed(u,new C.d9I()).bp(0)
u=this.c
u.toString
return A.dp(B.K,v,new C.d9J(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
axy(d,e,f,g,h){var w,v,u,t=null,s=A.p(g?18:14),r=g?58:40,q=g?58:40,p=B.bS.j(g?0.3:0.14),o=g?A.ah(B.du.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.r(t,A.al(m,l,t,t,t,g?32:23),B.h,t,t,new A.u(p,t,o,t,t,t,B.af),t,q,t,t,t,t,t,r)
r=n[0]
r=A.db(B.a8,A.d(r,t,1,t,t,!1,A.ae(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.p,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aL)
q=g?5:4
p=x.p
q=A.a([r,new A.aa(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.w,t,t,A.ae(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.Tv,t,!0,AB.AP,t,t,t))
w=A.x(q,B.n,t,B.am,B.e,0,B.i)
r=e.a
q=x.O
v=new C.af7(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bXp:t
m=g?t:D.aUc
l=g?B.bS:B.d4
l=A.ah(l,g?1.6:1)
u=g?A.a([new A.bv(0,B.ap,B.bS.j(0.28),B.il,18)],x.V):t
p=g?A.dE(s,new A.aN(B.U,t,B.Z,B.v,A.a([D.drp,new A.C(B4.a0b,A.x(A.a([A.M(A.a([k,B.eM,A.Z(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.z,new A.bW(B.aD,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.a1,t):new A.C(D.b2Y,A.M(A.a([k,Ad.wh,A.Z(w,1),B.ad,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aX(!1,B.H,!0,s,A.az(!1,s,!0,A.r(t,p,B.h,t,new A.aC(0,1/0,o,1/0),new A.u(m,t,l,s,u,n,B.k),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.d9p(d,e),t,t,t,t,t,t,t),B.h,B.K,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.S)},
QF(){var w=0,v=A.l(x.H),u=this,t
var $async$QF=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dp(B.K,null,new C.daa(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$QF)
case 2:return A.j(null,v)}})
return A.k($async$QF,v)},
A(d){var w,v=this,u=null,t=v.dy==null,s=t&&v.fr==null&&v.at==="todos",r=A.a([t?v.bOW(d):v.bOX(d)],x.p)
if(v.k3){t=B.C.j(0.86)
w=A.p(22)
r.push(A.cW(0,new A.fX(t,!0,A.aR(A.r(u,D.aXD,B.h,u,u,new A.u(B.y,u,A.ah(B.d4,1),w,u,u,B.k),u,u,u,u,Az.qM,u,u,300),u,u,u),u),u,0,0,0))}return A.bvS(s,A.aX(!1,B.H,!0,u,new A.aN(B.U,u,B.Z,B.v,r,u),B.h,B.L,0,u,u,u,u,u,B.S),new C.daI(v),x.K)},
bOW(d){var w,v,u=this,t=null,s=A.ac(d,B.T,x.w).w.a.a>=1024,r=s?56:16,q=B.b.q(u.ax).length!==0,p=q?u.bKj():C.ecH(u.a1a(u.as),u.ax),o=new C.dav(),n=u.avk(d,s),m=s?n:n-32,l=x.p
m=A.a([new F.da(new A.aN(B.U,t,B.Z,B.h,A.a([new A.C(new A.O(0,m,0,0),u.bfw(s),t),u.bB0(d)],l),t),t),new A.ip(new A.O(r,14,r,0),new F.da(o.$1(u.bdd()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.ip(new A.O(r,16,r,48),new F.da(o.$1(A.x(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,S.f1,t,t,t),B.z,new C.daw(u,p).$0()],l),B.av,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.ip(new A.O(r,20,w,0),new F.da(o.$1(u.bM5()),t),t),new A.ip(new A.O(r,24,r,0),new F.da(o.$1(u.boK()),t),t),new A.ip(new A.O(r,24,r,48),new F.da(o.$1(u.bM7()),t),t)],l))}return F.nN(t,t,t,t,m)},
bKj(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.dq(a0.ax),a3=A.a([],x.A),a4=A.au(x.N)
for(w=a0.gaLs(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=E.dq(t.b+" "+t.d)
if(A.dD(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.aj(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.I)(s),++u){m=s[u]
l=m.a
k=E.dq(l)
if(A.dD(k,a2,0)){t=B.c.eD(a0.gCl(),new C.dab(v),new C.dac(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.ij(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.I)(k),++g){f=k[g]
e=f.b
d=E.dq(e)
if(!A.dD(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.ij(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c3(a3,0,A.cw(100,"count",x.S),x.L).bp(0)},
bB0(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ac(a2,B.T,d).w.a.a>=1024,a1=a0?0:A.ac(a2,B.bt,d).w.r.b
d=this.avk(a2,a0)
w=A.cW(0,new A.pY(A.dR("assets/images/praticar/mapas-mentais-hero.webp",D.VB,f,f,f,f,new C.d9R(),!1,B.aY,B.aV,!0,f,f,f,f,f),D.VB,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.ae(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.p,f,1.02,!0,f,f,f,f,f,A.a([new A.eI(B.C,B.N,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.ae(f,f,A.d9(4290807036),f,f,f,f,f,e,f,f,o,B.bA,f,B.p,f,1.02,!0,f,f,f,f,f,A.a([new A.eI(A.d9(2796049911),B.N,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.M(A.a([A.r(f,f,B.h,f,f,new A.u(f,f,f,A.p(999),f,D.bYA,B.k),f,f,f,f,f,f,f,3),B_.jX,D.b7j],n),B.av,f,B.d,B.e,0,f,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vh(k)+" mapas mentais dispon\xedveis"
i=B.C.j(0.48)
h=A.p(999)
g=A.ah(B.du.j(0.58),1)
return A.r(f,new A.aN(B.U,f,B.Z,B.v,A.a([w,D.dri,D.drR,A.cW(0,new A.C(new A.O(v,u,t,s),A.x(A.a([new A.dL(this.gaF0(),"Voltar",f),new A.aa(f,r,f,f),q,p,new A.aa(f,o,f,f),new A.qA(m,f),new A.aa(f,l,f,f),A.by(f,f,f,new A.fr(!0,new A.bW(B.a8,f,f,new A.b4(B.Wq,A.db(B.a8,A.r(f,A.M(A.a([D.buN,B.ip,A.d(j,f,1,f,f,f,D.dX2,f,f,f)],n),B.j,f,B.d,B.E,0,f,f),B.h,f,f,new A.u(i,f,g,h,B.a8a,f,B.k),f,f,D.f6U,f,Aa.oT,f,f,f),B.h,B.aL),f),f),f),!1,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a6,f),B.bE],n),B.n,f,B.d,B.e,0,B.i),f),f,0,0,0)],n),f),B.a1,f,f,D.aI5,f,d,D.f6v,f,f,f,f,f)},
avk(d,e){var w,v,u=e?0:A.ac(d,B.bt,x.w).w.r.b,t=A.cA(d,B.bv)
t=t==null?null:t.gc_()
w=(t==null?B.aT:t).aW(0,10)/10
v=w>1?B.l.U((w-1)*160,0,110):0
return(e?225:250+u)+v},
bdd(){var w=this,v=null,u=A.p(26),t=A.ah(B.d4,1)
return A.r(v,A.M(A.a([w.YR(B.cW,"Favoritos",new C.d9g(w)),w.YR(B.dZ,"Recentes",new C.d9h(w)),w.YR(B.dR,"Sugeridos",new C.d9i(w)),w.YR(AM.i9,"Sobre",new C.d9j(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.y,v,t,u,v,v,B.k),v,v,D.f3T,v,D.b5G,v,v,v)},
YR(d,e,f){var w=null
return A.Z(A.aX(!1,B.H,!0,A.p(18),A.az(!1,A.p(18),!0,new A.C(D.b5l,A.x(A.a([A.al(d,B.du,w,w,w,22),Y.fi,A.d(e.toUpperCase(),w,1,B.w,w,w,D.e6A,w,w,w)],x.p),B.j,w,B.d,B.E,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.K,0,w,w,w,w,w,B.S),1)},
bfw(d){var w=this,v=null,u=w.ahr(w.p1,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.d9l(w),w.ax),t=d?B.cJ:B.f3,s=d?B.uz:B.ye,r=x.p
return A.r(v,new A.aN(B.U,v,B.Z,B.v,A.a([Z.aqt,new A.C(s,d?A.M(A.a([D.b7T,B.eM,new A.aa(520,v,u,v)],r),B.j,v,B.d,B.e,0,v,v):A.x(A.a([D.eef,B.X,u],r),B.j,v,B.d,B.e,0,B.i),v)],r),v),B.a1,v,v,new A.u(v,v,v,t,v,B.yN,B.k),v,v,D.f6u,v,v,v,v,v)},
ahr(d,e,f,g){var w=null,v=A.p(999),u=A.ah(B.f.j(0.15),1),t=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.r(w,Ao.v8,B.h,w,w,D.WE,w,40,w,B.dQ,w,w,w,40)
return A.r(w,A.cT(w,B.t,!1,w,!0,B.v,w,A.cX(),d,w,w,w,w,w,2,A.eb(w,B.lU,w,D.b20,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.b5(w,w,w,w,A.al(B.cN,B.f.j(0.72),w,w,w,18),w,w,new C.d9m(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.G,!0,w,w,!0,w,!1,w,B.aI,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kX,!0,B.ag,w,B.aP,w,w,w,w),B.h,w,w,new A.u(Ap.qm,w,u,v,w,w,B.k),w,60,D.f8Y,w,w,w,w,w)},
akn(d){var w=null
return new A.C(B.cD,A.M(A.a([A.r(w,w,B.h,w,w,new A.u(B.bS,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,4),B.O,A.Z(A.d(d.toUpperCase(),w,1,B.w,w,w,B.TC,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bM5(){var w,v=this,u=null,t=v.gCl(),s=v.c
s.toString
s=A.ac(s,B.T,x.w).w
w=v.akn("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.x(A.a([w,B.z,new A.aa(u,164,A3.fO(!0,180,u,new C.dad(v,t),t.length,u,new A.O(0,0,s,0),B.eh,u,B.F,new C.dae(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
bgE(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.Fk[B.m.a4(e,8)],i=l.c
i.toString
i=A.ac(i,B.T,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.p(18)
i=i.a.a>=1024?176:148
t=A.p(18)
s=A.ah(j.j(0.42),1)
r=A.a([j.j(0.42),D.aWl,D.aVY],x.W)
q=A.be(k,A.al(l.PT(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.p(12)
n=A.ah(j.j(0.45),1)
o=A.r(k,A.al(l.PT(d),j,k,k,k,21),B.h,k,k,new A.u(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?H.kz:B.cW
m=x.p
return A.aX(!1,B.H,!0,k,A.az(!1,u,!0,A.r(k,new A.aN(B.U,k,B.Z,B.v,A.a([q,new A.C(B.bd,A.x(A.a([A.M(A.a([o,B.bE,A.b5(k,k,k,k,A.al(n,v?B.du:B.a2,k,k,k,18),k,k,new C.d9n(l,d),k,k,k,p,B.dJ)],m),B.j,k,B.d,B.e,0,k,k),B.bE,A.d(C.dWr(d.b),k,2,B.w,k,k,D.e64,k,k,k),B.aa,A.d(d.d,k,2,B.w,k,k,L.AJ,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.a1,k,k,new A.u(k,k,s,t,I.a87,new A.aY(B.aN,B.b2,B.Q,r,B.dF,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.d9o(l,d),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.S)},
boK(){return A.x(A.a([this.akn("Explorar Cat\xe1logo"),B.z,A.dn(new C.d9M(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
Y9(d){return this.b8v(d)},
b8v(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n
var $async$Y9=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.d8W(u,d))
t=d.a
s=u.a1a(t)
r=D.GE.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aD()
p=new A.ci(B.aQ,t)
o=u.c
o.toString
w=2
return A.b(A.dp(B.L,null,new C.d8X(n,u,s,d,r,q,p),A6.q4,o,!0,!0,!0,Au.dH,null,null,!1,!0,x.H),$async$Y9)
case 2:p.a1$=t
p.Y$=0
return A.j(null,v)}})
return A.k($async$Y9,v)},
bAb(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.Fk[B.m.a4(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.V(0,k),h=J.dj(n.ga1A())
h=h.ed(h,new C.d9X(d))
w=h.gD(h)
h=A.p(16)
v=x.O
u=A.p(16)
t=A.ah(B.d4,1)
s=A.al(n.PT(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.w,m,m,Bx.AN,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.w,m,m,R.mP,m,m,m))}s=A.a([new A.aa(44,44,s,m),B.V,A.Z(A.x(q,B.n,m,B.am,B.e,0,B.i),1)],r)
if(i)s.push(D.dfs)
r=j?"Remover dos favoritos":"Favoritar"
q=j?H.kz:B.cW
s.push(A.b5(m,m,m,m,A.al(q,j?B.du:B.a2,m,m,m,18),m,m,new C.d9Y(n,d),m,m,m,r,B.dJ))
s.push(L.EC)
return A.aX(!1,B.H,!0,h,A.az(!1,m,!0,A.r(m,A.M(s,B.j,m,B.d,B.e,0,m,m),B.h,m,Aw.Ki,new A.u(m,m,t,u,m,m,B.k),m,m,m,m,Ak.MA,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.d9Z(n,d),m,m,m,m,m,m,m),B.a1,B.y,0,m,m,m,m,m,B.S)},
aED(d,e){var w=null,v=D.Fk[B.m.a4(e,8)],u=x.p
return A.az(!1,w,!0,A.r(w,A.M(A.a([A.al(this.PT(d),v,w,w,w,24),B.cf,A.Z(A.x(A.a([A.d(C.dWr(d.b),w,1,B.w,w,w,AW.er,w,w,w),A.d(d.d,w,1,B.w,w,w,B.bD,w,w,w)],u),B.n,w,B.am,B.e,0,B.i),1),B.V,A.al(B.bX,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.i1,w,w,w,w,w,D.b3i,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.d9U(this,d),w,w,w,w,w,w,w)},
bM7(){var w=this.gCl()
return A.x(A.a([this.akn("\xc1reas do Direito"),B.z,A.dn(new C.dag(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
aCq(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.a_I("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dn(new C.d9P(t,A.c3(d,0,A.cw(t.ch,"count",x.S),A.a2(d).c).bp(0),e))],w)
if(d.length>t.ch){u=A.hj(s,s,s,s,s,s,s,s,s,B.f,s,s,B.jM,s,s,U.oj,s,s,s,s)
B.c.v(v,A.a([B.J,A.fo(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.d9Q(t),u)],w))}return A.x(v,B.av,s,B.d,B.e,0,B.i)},
brN(d){return this.aCq(d,null)},
PT(d){var w,v=E.dq(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cd
if(B.b.k(v,"civil"))return Ar.qZ
if(B.b.k(v,"constitucional"))return B.c1
if(B.b.k(v,"trabalho"))return B.ia
if(B.b.k(v,"tribut"))return Ay.p2
if(B.b.k(v,"administr"))return B.e9
if(B.b.k(v,"consumidor"))return Av.Ot
if(B.b.k(v,"previd"))return B.el
if(B.b.k(v,"ambiental"))return Bw.uY
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cd
w=d.c
if(w==="materias")return B.aK
if(w==="constituicoes")return B.e9
if(w==="leis_penais")return B.cd
if(w==="estatutos")return B.h5
return B.bU},
bhL(d,e,f){var w,v,u=this,t=null,s=D.Fk[B.m.a4(e,8)],r=d.a,q=B.c.k(u.w,r),p=u.f.V(0,r),o=A.p(16),n=A.r(t,t,B.h,t,t,new A.u(s.j(0.24),t,A.ah(B.d4,1),D.aGt,t,t,B.k),t,14,t,Bv.us,t,t,t,64),m=A.ah(B.d4,1),l=x.p,k=A.a([A.al(u.PT(d),s,t,t,t,27),B.bE],l)
if(p){w=A.p(6)
k.push(A.r(t,D.eiG,B.h,t,t,new A.u(D.aSt,t,A.ah(I.Zy,1),w,t,t,B.k),t,t,t,t,B7.N1,t,t,t))}w=q?"Remover dos favoritos":"Salvar nos favoritos"
v=q?H.kz:B.cW
k.push(A.b5(t,t,t,t,A.al(v,q?B.du:B.a2,t,t,t,18),t,t,new C.d9E(u,d),t,t,t,w,B.dJ))
k=A.a([A.M(k,B.j,t,B.d,B.e,0,t,t),B.bE,A.d(C.dWr(d.b),t,2,B.w,t,t,D.e3L,t,t,t)],l)
w=d.d
if(w.length!==0)B.c.v(k,A.a([B.cx,A.d(w,t,1,B.w,t,t,L.AJ,t,t,t)],l))
return A.aX(!1,B.H,!0,t,A.az(!1,o,!0,A.x(A.a([n,A.Z(A.r(t,A.x(k,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.y,t,m,D.aGf,t,t,B.k),t,t,t,t,B.ut,t,t,1/0),1)],l),B.n,t,B.d,B.e,0,B.i),t,!0,t,t,t,t,new A.z("mapas-item-"+r,x.O),t,t,t,t,t,t,new C.d9F(u,f,d),t,t,t,t,t,t,t),B.h,B.K,0,t,t,t,t,t,B.S)},
tn(d){return this.bPQ(d)},
bPQ(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$tn=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eD(t.gCl(),new C.daA(s),new C.daB(d))
q=E.aZm(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.eP(new A.R(o,new C.daC(s),A.a2(o).i("R<1>")))}w=5
return A.b(t.xv(r,p),$async$tn)
case 5:w=1
break
case 4:w=B.b.O(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aKk(B.c.eD(t.gCl(),new C.daD(d),new C.daE(d)),"tema",d.b,B.b.q(B.c.gam(d.d.split("\xb7")))),$async$tn)
case 8:w=1
break
case 7:w=9
return A.b(t.Yd(d),$async$tn)
case 9:case 1:return A.j(u,v)}})
return A.k($async$tn,v)},
a_J(d,e){var w=null,v=A.p(16),u=x.p
v=A.a([A.r(w,D.bqD,B.h,w,w,new A.u(B.y,w,A.ah(B.d4,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.a7,A.d(d,w,w,w,w,w,A1.AA,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.fo(B.cP,w,e,w)],u))
return new A.C(I.MX,A.x(v,B.j,w,B.d,B.e,0,B.i),w)},
a_I(d){return this.a_J(d,null)},
Bd(d){return this.b8h(d)},
b8h(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bd=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.l(new C.d8M(u,d))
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
return A.b(A.ad(s,!1).ai(A.bi(new C.d8N(u,d,t),new A.fp("/mapas-mentais/"+d,null),x.z)),$async$Bd)
case 2:if(u.c!=null)u.l(new C.d8O(u))
return A.j(null,v)}})
return A.k($async$Bd,v)},
bAo(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([q.axC(u[s],e),M.fj],w))
return A.x(v,B.av,null,B.d,B.e,0,B.i)}return q.aCq(C.eTM(q.a1a(q.as),new A.aK(Date.now(),0,!1)),new C.da3(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.a_I(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.I)(r),++s)B.c.v(v,A.a([q.axC(r[s],e),M.fj],w))
return A.x(v,B.av,null,B.d,B.e,0,B.i)},
axC(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bI
w=J.P(l)
v=C.dO(w.h(l,"label")).length===0?d:C.dO(w.h(l,"label"))
u=C.dO(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.p(16)
s=A.p(16)
r=A.p(16)
q=A.ah(B.d4,1)
p=A.d(v,m,2,B.w,m,m,B.hd,m,m,m)
o=D.GE.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aX(!1,B.H,!0,w,A.az(!1,s,!0,A.r(m,A.M(A.a([D.brg,B.V,A.Z(A.x(A.a([p,B.cx,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,R.mP,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),AX.id],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(m,m,q,r,m,m,B.k),m,m,m,m,B.bd,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.d9D(this,e,d),m,m,m,m,m,m,m),B.h,B.y,0,m,m,m,m,m,B.S)},
N3(d){return this.b8w(d)},
b8w(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$N3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bI
s=J.P(j)
r=C.dO(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.dO(s.h(j,"item_key"))
q=t.gaLs()
p=A.eP(new A.R(q,new C.d8Y(r),A.a2(q).i("R<1>")))
if(p==null){q=C.dO(s.h(j,"item_label")).length===0?C.dO(s.h(j,"label")):C.dO(s.h(j,"item_label"))
o=C.dO(s.h(j,"categoria")).length===0?"materias":C.dO(s.h(j,"categoria"))
n=C.dO(s.h(j,"area"))
m=C.dO(s.h(j,"slug"))
l=C.dO(s.h(j,"lei_id"))
p=new C.ij(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dO(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dO(s.h(j,"label"))
o=C.dO(s.h(j,"tema"))
w=5
return A.b(t.xz(k,d,p,q,C.dO(s.h(j,"subtema")),o),$async$N3)
case 5:w=1
break
case 4:w=6
return A.b(t.Yd(p),$async$N3)
case 6:case 1:return A.j(u,v)}})
return A.k($async$N3,v)},
bNR(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.daq(),f=new C.dar()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
w.push(new A.dC([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.cbM
w=x.p
v=A.a([D.ekA,B.M,D.e9W,B.aE],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.I)(r),++t){q=new A.ap(18,18)
p=new A.as(B.d4,1,B.D,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ap(14,14)
l=new A.as(o[3].j(0.3),1,B.D,-1)
m=A.r(h,A.al(o[4],o[3],h,h,h,27),B.h,h,h,new A.u(n,h,new A.bq(l,l,l,l),new A.ay(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,Q.dI,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.aw7,h,h,h)
j=B.C.j(0.32)
i=new A.ap(10,10)
l=new A.as(B.d4,1,B.D,-1)
B.c.v(v,A.a([A.r(h,new A.aV(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.cf,new A.aO(1,B.P,A.x(A.a([n,B.eq,k,By.SZ,A.r(h,A.x(A.a([D.ehf,B.aa,A.d(o[2],h,h,h,h,h,D.dWl,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(j,h,new A.bq(l,l,l,l),new A.ay(i,i,i,i),h,h,B.k),h,h,h,h,B.a_F,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,B.ek,h,h,h),B.a7],w))}return A.aR(new A.b4(B.BA,A.x(v,B.av,h,B.d,B.e,0,B.i),h),h,h,h)},
bOX(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ac(d,B.T,x.w).w.a.a>=1024?56:16
v=D.GE.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.w,o,o,R.mP,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dL(p.gaF0(),"Voltar",o),B.cf,A.Z(A.x(A.a([s,B.cx,A.d(v==null?n.b:v,o,1,B.w,o,o,Q.dI,o,o,o)],u),B.n,o,B.d,B.e,0,B.i),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bS.j(0.18)
r=A.p(7)
q=A.ah(B.bS.j(0.35),1)
v.push(A.r(o,A.d(B.b.q(B.c.gN(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.e27,o,o,o),B.h,o,o,new A.u(s,o,q,r,o,o,B.k),o,o,o,o,B.nv,o,o,o))}return A.x(A.a([A.r(o,A.aR(new A.b4(D.Wi,A.M(v,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,I.Kl,o,o,o,o,new A.O(w,12,w,12),o,o,o),A.Z(A.dn(new C.daz(p,w,n)),1)],u),B.j,o,B.d,B.e,0,B.i)},
bAs(d){var w,v,u,t,s,r,q=this,p=E.dq(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.dq(u[v].a)
u=A.dD(u,p,0)}else u=!0
if(u)o.push(new A.Y(v,q.fx[v]))}B.c.b9(o,new C.da5())
if(o.length===0){o=B.b.q(q.ay).length===0
w=o?"Nenhum t\xf3pico de mapa mental em "+d.b+" ainda. Toque em tentar de novo ou volte para outra mat\xe9ria.":"Nenhum t\xf3pico encontrado para esse termo."
return q.a_J(w,o?new C.da6(q,d):null)}w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.I)(o),++s){r=o[s]
B.c.v(u,A.a([q.bAi(d,r.b,r.a),B.z],w))}return A.x(u,B.av,null,B.d,B.e,0,B.i)},
bAi(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.U4(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.V(0,q),n=A.p(18),m=A.p(18),l=A.ah(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.e1A,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.bD,s,s,s)],u)
if(o)B.c.v(v,A.a([B.O,D.awX],u))
r=A.Z(A.x(A.a([r,Y.fi,A.M(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?H.kz:B.cW
return A.aX(!1,B.H,!0,s,A.az(!1,n,!0,A.r(s,A.M(A.a([D.dfy,B.eM,r,A.b5(s,s,s,s,A.al(v,p?B.du:B.a2,s,s,s,19),s,s,new C.da1(t,q,d,e),s,s,s,w,B.dJ),AN.p5],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.u(D.aSb,s,l,m,s,s,B.k),s,s,s,s,D.b42,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.da2(t,e),s,s,s,s,s,s,s),B.h,B.K,0,s,s,s,s,s,B.S)},
bAr(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.dq(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.dq(s[t].b)
s=A.dD(s,w,0)}else s=!0
if(s)v.push(new A.Y(t,m.fy[t]))}if(v.length===0)return m.a_I("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ac(u,B.aw,x.w).w.ax?B.a_:B.a_4
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,S.f1,l,l,l),B.z],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.I)(v),++o){n=v[o]
B.c.v(q,A.a([m.bAh(d,k,n.b,n.a),M.fj],r))}return A.kC(new C.da4(),A.x(q,B.av,l,B.d,B.e,0,B.i),B.aA,u,new A.z("mapas-subtemas-"+s,x.O),new A.aZ(0,1,x.Y),x.i)},
bAh(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.U4(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.p(14),l=A.ah(B.d4,1),k=B.bS.j(0.14),j=A.ah(B.bS.j(0.3),1)
j=A.r(r,A.aR(A.d(""+(g+1),r,r,r,r,r,D.e2z,r,r,r),r,r,r),B.h,r,r,new A.u(k,r,j,r,r,r,B.af),r,29,r,r,r,r,r,29)
q=B.b.q(q)
w=B.b.cI(q,A.S("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.Z(A.d(w.length===0?q:w,r,r,r,r,!0,D.dVF,r,r,r),1)
k=o?"Remover dos favoritos":"Salvar nos favoritos"
v=o?H.kz:B.cW
k=A.b5(r,r,r,r,A.al(v,o?B.du:B.a2,r,r,r,19),r,r,new C.da_(s,p,d,f,e),r,r,r,k,r)
v=n==null
u=v?O.j8.j(0.18):O.j8
t=v?B.du:B.f
u=A.bN(u,r,r,r,r,t,r,B.hU,As.ya,r,r,v?D.W4:B.A,r,r)
return A.r(r,A.M(A.a([j,B.V,q,k,A.cp(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.da0(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.u(B.y,r,l,m,r,r,B.k),r,r,r,r,B.ut,r,r,r)},
bb3(d,e,f,g){var w=null,v=new C.d9a(this),u=A.p(999),t=A.ah(B.d4,1)
return A.r(w,A.M(A.a([v.$4("todos",D.bml,"Todos",g),v.$4("capitulos",B.aK,"Cap\xedtulos",d),v.$4("favoritos",H.kz,"Favoritos",f),v.$4("concluidos",B.cX,"Conclu\xeddos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.y,w,t,u,w,w,B.k),w,w,w,w,B.eX,w,w,w)},
bNN(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.dq(b4.ay),b8=J.bG(b4.go,new C.dai(b7)),b9=A.G(b8,b8.$ti.i("J.E"))
b8=A.a2(b9).i("R<1>")
w=b8.i("J.E")
v=A.G(new A.R(b9,new C.daj(b4,c0),b8),w)
u=A.G(new A.R(b9,new C.dak(b4,c0),b8),w)
t=J.bG(b4.go,new C.dal(b4,c0)).gD(0)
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
q=b4.bb3(p,u.length,s,q)
s=J.aq(b4.go)
o=s===0?0:B.l.U(t/s,0,1)
n=x.p
m=A.x(A.a([q,B.z,A.x(A.a([A.M(A.a([D.bs2,B.aS,A.Z(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.f7g,b5,b5,b5,b5,S.f1,b5,b5,b5),1),A.d(""+B.l.ab(o*100)+"%",b5,b5,b5,b5,b5,B0.IR,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),B.ah,A.fn(B.f.j(0.08),A.p(999),b5,D.fdc,6,b5,b5,o,D.aAX)],n),B.av,b5,B.d,B.e,0,B.i)],n),B.av,b5,B.d,B.e,0,B.i)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")w="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else w=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new F.da(A.x(A.a([m,b4.a_J(w,b8==="todos"&&J.bD(b4.go)&&B.b.q(b4.ay).length===0?new C.dam(b4,c0):b5)],n),B.av,b5,B.d,B.e,0,B.i),b5)}s=x.S
l=A.c3(w,0,A.cw(b4.CW,"count",s),A.a2(w).c).bp(0)
k=B.c.aO(l,new C.dan())
q=b4.c
q.toString
q=A.cA(q,B.bv)
j=q==null?b5:q.gc_()
if(j==null)j=B.aT
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.l.ab(c1)+"|"+B.l.aS(j.aW(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gN(l).b+"|"+B.c.gam(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.l.U(c1-28-48-76,80,1/0)
for(q=l.length,g=x.x,f=x.R,e=x.D,d=0,r=0;r<l.length;l.length===q||(0,A.I)(l),++r){a0=l[r]
a1=A.S("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h2(a0.b,a1,"",0)
a1=b4.c.a_(e)
if(a1==null)a1=B.CX
a3=A.a([new A.bm("Art. "+a2,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.e1X)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bm(" \xb7 "+a4,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.dUh))
a4=b4.c.a_(g).w
a5=j.u(0,B.hJ)?new A.ll(1):j
a6=new A.uP(new A.bm(b5,a3,b5,B.a3,b5,b5,b5,b5,b5,b5,a1.w),B.ag,a4,a5,b5,b5,b5,b5,B.bP,b5,B.cn)
a6.V4(h)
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
if(b2!==b1){b0.push(new A.Y(b2,b5))
b1=b2}b0.push(new A.Y(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.I)(l),++r)q.push(new A.Y(b5,l[r]))
B.c.v(b0,q)}b3=A.H(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.I)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.m(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vh(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vh(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vh(s)+" artigos em "+E.vh(p)+" cap\xedtulos"
break
default:b8=E.vh(s)+" artigos"
break}n=A.a([new F.da(A.x(A.a([m,B.a7,A.d(b8,b5,b5,b5,b5,b5,S.f1,b5,b5,b5),B.z],n),B.av,b5,B.d,B.e,0,B.i),b5),new A.r_(new A.oS(new C.dao(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.x4(),b5),b5)],n)
if(w.length>l.length){b8=A.hj(b5,b5,b5,b5,b5,b5,b5,b5,b5,B.du,b5,B.hU,b5,b5,b5,U.oj,b5,b5,b5,b5)
n.push(new F.da(new A.C(B.jM,A.fo(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.f3V,new C.dap(b4),b8),b5),b5))}return new C.aDs(n,b5)},
bB1(d,e,f,g){var w,v,u=this,t=null,s=B.b.cI(e.b,A.S("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.U4(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.eUk(e.c),n=A.p(14),m=A.ah(B.d4,1),l=A.a([A.bA(t,t,t,t,t,t,t,t,t,D.e1b,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bA(t,t,t,t,t,t,t,t,t,D.e5t," \xb7 "+k))
k=x.p
l=A.a([A.eF(A.bA(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.cA(w,B.bv)
w=w==null?t:w.gc_()
w=(w==null?B.aT:w).aW(0,12)
v=o.length===0?t:new A.bW(B.aN,t,t,A.d(o,t,2,B.w,t,t,AD.U9,t,t,t),t)
B.c.v(l,A.a([Y.fi,new A.aa(t,w*1.4*2,v,t)],k))}l=A.a([A.Z(A.x(l,B.n,t,B.d,B.e,0,B.i),1)],k)
k=J.w(u.ga1A(),r)
if((k==null?t:k.b)===!0)l.push(D.df7)
k=q?"Remover dos favoritos":"Salvar nos favoritos"
w=q?H.kz:B.cW
l.push(A.b5(t,t,t,t,A.al(w,q?B.du:B.a2,t,t,t,19),t,t,new C.d9V(u,r,d,s,e),t,t,t,k,t))
k=p==null
w=k?O.j8.j(0.18):O.j8
v=k?B.du:B.f
w=A.bN(w,t,t,t,t,v,t,D.dNj,D.b5R,t,t,k?D.W4:B.A,t,t)
l.push(new A.aa(76,t,A.cp(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.d9W(u,o,p,e,d,s),w),t))
return A.r(t,A.M(l,B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.y,t,m,n,t,t,B.k),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.bd,t,t,t)}}
C.a1l.prototype={
A(d){var w=null
return new A.C(B.bk,A.M(A.a([A.r(w,w,B.h,w,w,D.WE,w,8,w,w,w,w,w,8),B.ad,A.Z(A.d(this.c,w,w,w,w,w,D.e3p,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.Ll.prototype={
K(){return new C.ao0(A.i9(0,!0,null,null),A.a([],x.o))}}
C.ao0.prototype={
gIg(){var w,v=this.e
if(v===$){this.a.toString
w=A.pe()
v=new C.ayK(w)
v=this.e=v}return v},
ga_3(){var w=this.Q
return w==null?this.Q=!1:w},
a2(){this.a7()
this.ZA()},
ZA(){var w=0,v=A.l(x.H),u,t=this,s
var $async$ZA=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(N.qY("resumo_mapas"),$async$ZA)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dw2(t,s))
case 1:return A.j(u,v)}})
return A.k($async$ZA,v)},
YF(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$YF=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.ga_3()
u.l(new C.dw0(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(N.j8("resumo_mapas",t.d,!1,r,null,s),$async$YF)
case 2:return A.j(null,v)}})
return A.k($async$YF,v)},
geu(){var w=this.as
return w===$?this.as=B.c.gN(C.aZj(A.a([this.a.c],x.B))):w},
gaxK(){var w,v=this
if(C.dO(v.geu().r.h(0,"central")).length!==0)w=C.dO(v.geu().r.h(0,"central"))
else w=C.dO(v.geu().r.h(0,"raiz")).length!==0?C.dO(v.geu().r.h(0,"raiz")):v.geu().f
return w},
gaih(){var w=this,v=!1
if(w.geu().b==="mapa_mental")if(w.vc("ramos").length!==0)v=B.b.k(w.geu().d,"tema-concurso-de-crimes-")||B.b.k(w.geu().d,"tema-crimes-contra-a-vida-")
return v},
gZb(){var w=this,v=w.geu().f.length===0?w.geu().e:w.geu().f,u=w.gaxK(),t=w.vc("ramos")
return C.ePL(u,w.geu().d,t,v)},
aBD(){var w,v,u,t=this.vc("ramos").length
if(this.f.length!==t){w=J.iw(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c8(null,v)
this.f=w}},
b2(d){var w,v,u=this
u.be(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gN(C.aZj(A.a([v],x.B)));++u.z
u.gIg().hT()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gIg().lS()
w.d.p()
w.a5()},
v5(d){return this.bm_(d)},
bm_(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$v5=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aJ.gU3(),$async$v5)
case 3:s=t.c
if(s==null){w=1
break}r=A.ac(s,B.aw,x.w).w.ax
w=d<0||d>=t.vc("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.eI(0,B.kk,r?B.a_:B.Ml),$async$v5)
case 8:case 7:w=1
break
case 5:t.aBD()
s=t.f[d]
q=$.aJ.aR$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.qW(q,0.14,B.iR,B.kk,r?B.a_:D.b1v),$async$v5)
case 9:case 1:return A.j(u,v)}})
return A.k($async$v5,v)},
gaik(){var w=B.c.kK(this.gZb(),new C.dwl(this))
return w<0?0:w},
z2(d){return this.bPT(d)},
bPT(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$z2=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gZb()
g=B.c.kK(h,new C.dwp(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.B(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dwq(r,m).$0()
r.c.eN()
w=5
return A.b(r.v5(m),$async$z2)
case 5:if(r.c==null||!J.B(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pe()
l=new C.ayK(k)
l=r.e=l}w=10
return A.b(l.wb(q),$async$z2)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a0(f)
o=A.ak(f)
if(r.c!=null&&J.B(i,r.z)){new C.dwr(r).$0()
r.c.eN()
r.c.a_(x.q).f.aK(D.dOZ)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.B(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.fK(AE.e4,null,n),$async$z2)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.B(i,r.z)){w=1
break}r.l(new C.dws(r))
w=14
return A.b(r.v5(-1),$async$z2)
case 14:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z2,v)},
Ns(){var w=0,v=A.l(x.H),u,t=this
var $async$Ns=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gIg().hT(),$async$Ns)
case 5:if(t.c==null){w=1
break}t.l(new C.dw1(t))
w=1
break
case 4:w=6
return A.b(t.z2(t.x&&t.r!==-2?t.r:-1),$async$Ns)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Ns,v)},
yk(d){return this.byq(d)},
byq(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$yk=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.gZb()
q=r.length
if(q===0){w=1
break}s=r[B.m.U(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gIg().hT(),$async$yk)
case 5:w=6
return A.b(t.z2(s),$async$yk)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gIg().hT(),$async$yk)
case 7:if(t.c==null){w=1
break}t.l(new C.dwe(t,s))
w=8
return A.b(t.v5(s),$async$yk)
case 8:case 1:return A.j(u,v)}})
return A.k($async$yk,v)},
QT(){var w=0,v=A.l(x.H),u,t=this
var $async$QT=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gIg().hT(),$async$QT)
case 3:if(t.c==null){w=1
break}t.l(new C.dwg(t))
w=4
return A.b(t.v5(-1),$async$QT)
case 4:case 1:return A.j(u,v)}})
return A.k($async$QT,v)},
vc(d){var w,v=this.geu().r.h(0,d)
if(!x.j.b(v))return B.bl
w=J.fm(v,x.f)
w=A.eQ(w,new C.dwf(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))
return w},
aLh(d){var w
if(!x.j.b(d))return B.t
w=J.bB(d,C.dWv(),x.N).bE(0,new C.dwo())
w=A.G(w,w.$ti.i("J.E"))
return w},
aLe(){var w=this,v=A.a([C.aZH(w.geu()),w.geu().f,""],x.s)
new C.dwn(v).$1(w.geu().r)
if(w.geu().w.length!==0)v.push("Fonte: "+w.geu().w)
return B.c.a3(v,"\n")},
Pi(d,e){return this.boL(d,e)},
boL(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Pi=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aZH(s.geu())
q=C.dO(s.geu().r.h(0,"imagem_url")).length!==0?A.nx(C.dO(s.geu().r.h(0,"imagem_url"))):C.dOc(C.dO(s.geu().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a5x(q,!0),$async$Pi)
case 9:case 7:p=g
k=s.geu().f.length===0?s.geu().e:s.geu().f
o=C.eNL(s.geu().r,s.geu().w,e,p,r,k)
n=C.ePW(s.geu(),e)
k=$.ro()
j=A.a([B6.RQ(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hr(0,A4.t9(A.a([n],x.s),j,J.dP6(n,0,J.aq(n)-4),J.dP6(n,0,J.aq(n)-4))),$async$Pi)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a0(h)
l=A.ak(h)
if(d.e!=null)d.a_(x.q).f.aK(I.A4)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Pi,v)},
OJ(d){return this.bkD(d)},
bkD(d){var w=0,v=A.l(x.H),u=this
var $async$OJ=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.nK(new A.mt(u.aLe())),$async$OJ)
case 2:if(d.e!=null)d.a_(x.q).f.aK(D.dP3)
return A.j(null,v)}})
return A.k($async$OJ,v)},
bGX(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gaik()+1:0,p=w.gZb().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.dwh(w):v
o=n&&o<w.vc("ramos").length?new C.dwi(w):v
n=w.r!==-2?new C.dwj(w):v
return new C.asC(u,t,s,r,q,p,new C.dwk(w),m,o,n,v)},
adA(d,e,f,g,h,i){var w=null,v=A.bN(f,w,w,w,w,g,w,D.SS,L.a0D,w,new A.bd(A.p(999),new A.as(e,1,B.D,-1)),w,w,w)
return P.d_(A.al(h,w,w,w,w,18),w,A.db(B.x,A.d(i,w,1,w,w,w,B.lN,w,w,w),B.h,B.aL),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pq.h(0,o.geu().b)
if(m==null)m=D.arp
w=A.ac(d,B.T,x.w).w.a.a>=1024?56:16
v=A.p(999)
u=A.ah(B.f.j(0.14),1)
t=A.a([new A.bv(0,B.ap,B.C.j(0.45),B.rF,24)],x.V)
s=x.p
t=A.cg(!0,new A.C(Bc.a_S,new A.bW(B.x,n,1,new A.b4(A6.q4,A.r(n,A.M(A.a([A.Z(o.gaih()?o.bGX():o.adA(new C.dwt(o,d),D.aUs,D.aRR,D.Yv,Am.lp,"Copiar"),1),B.aS,A.Z(o.adA(new C.dwu(o),D.aRw,D.aTb,D.Yv,AK.mg,"Compartilhar"),1),B.aS,A.Z(o.adA(new C.dwv(o,d,m),D.aU5,D.aV2,B.f,AU.v1,"Exportar PDF"),1)],s),B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.y,n,u,v,t,n,B.k),n,n,D.fcP,n,B.N2,n,n,n),n),n),n),B.W,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.ae(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.Y,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.Z(A.x(A.a([u,A.d(o.geu().f.length===0?o.geu().e:o.geu().f,n,1,B.w,n,n,Q.dI,n,n,n)],s),B.n,n,B.d,B.e,0,B.i),1)
r=o.ga_3()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga_3()?W.bB:B.f
p=A.hM(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dL(new C.dww(d),"Voltar",n),Ad.wh,u,B.O,A.b5(q,n,n,n,A.al(o.ga_3()?A2.e8:B.cX,n,n,n,n,n),n,D.f5u,o.gbbg(),n,n,p,r,n)],s)
if(o.gaih())B.c.v(u,A.a([B.O,A.b5(B.f,n,n,n,AZ.OM,n,D.f6e,new C.dwx(o,d),n,n,A.hM(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.bx(n,B.L,A.cg(!0,A.x(A.a([A.r(n,A.aR(new A.b4(Bd.k6,A.M(u,B.j,n,B.d,B.e,0,n,n),n),n,n,n),B.h,n,n,I.Kl,n,n,n,n,new A.O(w,12,w,12),n,n,n),A.Z(A.bo(!0,n,A.a([A.aR(new A.b4(new A.aC(0,1/0,0,1/0),A.x(A.a([o.bB_(d,v[2])],s),B.av,n,B.d,B.e,0,B.i),n),n,n,n)],s),o.d,n,B.W,n,n,B.B,!1),1)],s),B.j,n,B.d,B.e,0,B.i),B.W,!0),t,n,n)},
aCp(d,e,f){if(f===0)return B.b5
return A.dn(new C.dwd(d,f,e))},
bB_(d,e){var w,v,u,t,s,r=this,q=r.gaxK()
r.aBD()
w=new C.dw8(r,q)
switch(r.geu().b){case"infografico":v=r.vc("cards")
u=A.a2(v).i("R<1>")
t=A.G(new A.R(v,new C.dw5(),u),u.i("J.E"))
return w.$1(A.dn(new C.dw6(r,t,e)))
case"fluxograma":return w.$1(new C.ahc(C.dO(r.geu().r.h(0,"entrada")),r.vc("decisoes"),C.dO(r.geu().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vc("grupos")
return w.$1(new C.aJp(C.dO(r.geu().r.h(0,"raiz")),s.length,e,r.gbrL(),new C.dw7(r,s,e),null))
default:return w.$1(B.b5)}},
aAC(d,e,f){if(A.ac(d,B.aw,x.w).w.ax)return f
return A.kC(new C.dwc(),f,B.aA,A.cy(0,0,380+B.m.a4(e,6)*70,0,0),null,new A.aZ(0,1,x.Y),x.i)},
bB3(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.p(14),s=A.p(14),r=A.ah(D.d3,1.2),q=A.r(B.x,A.d(""+e,v,v,v,v,v,D.e4x,v,v,v),B.h,v,v,G.tE,v,24,v,v,v,v,v,24),p=A.p(8),o=x.p
p=A.a([A.M(A.a([q,B.ad,new A.bO(1,B.al,A.r(v,A.d(f,v,v,v,v,v,Bp.IP,v,v,v),B.h,v,v,new A.u(D.de,v,v,p,v,v,B.k),v,v,v,v,B.fb,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.Ue(A.a5(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.X,A.d(C.Ue(A.a5(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dWE,v,v,v)],o))
p.push(B.ah)
p.push(A.d(C.dMI(A.a5(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e26,v,v,v))
p.push(B.X)
q=g.length
w=q===1?"item":"itens"
p.push(A.M(A.a([new C.a_w(u,D.d3,v),B.bx,A.Z(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.awJ,v,v,v),1),D.a30],o),B.j,v,B.d,B.e,0,v,v))
return this.aAC(d,u,A.aX(!1,B.H,!0,v,A.az(!1,t,!0,A.r(v,A.x(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.f,v,r,s,v,v,B.k),v,v,v,v,Ai.qI,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dwm(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.S))},
aeP(d,e,f,g,h,i,j){var w=null
A.dp(B.K,w,new C.dwb(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
bmk(d,e,f,g,h){return this.aeP(d,e,f,g,h,"","")},
bhJ(d,e,f,g,h,i){var w,v=null,u=A.p(14),t=A.p(14),s=A.ah(D.d3,1.2),r=A.r(v,v,B.h,D.d3,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.r(B.x,A.d(""+e,v,v,v,v,v,D.e_U,v,v,v),B.h,v,v,G.tE,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.V,A.Z(A.d(i,v,v,v,v,v,D.e59,v,v,v),1)],q))
p=A.M(p,B.n,v,B.d,B.e,0,v,v)
w=A.p(8)
return this.aAC(d,e-1,A.aX(!1,B.H,!0,v,A.az(!1,u,!0,A.r(v,A.x(A.a([r,new A.C(Ai.qI,A.x(A.a([p,B.z,A.r(v,A.d(f,v,v,v,v,v,Bq.U5,v,v,v),B.h,v,v,new A.u(D.de,v,v,w,v,v,B.k),v,v,v,v,AR.kv,v,v,v),M.fj,A.d(g,v,v,v,v,v,D.e4H,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dw3(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.S))}}
C.aol.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.apF.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.apL.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.aBA.prototype={
hX(d){if(!(d.b instanceof A.ta))d.b=new A.ta(null,null,B.N)},
a5t(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bBj(d)
switch(x.r.a(A.aw.prototype.gak.call(r)).b.a){case 0:v=d.b
v.toString
u=A.N(r).i("bE.1")
t=u.a(v).en$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).en$}return s-w
case 1:v=d.b
v.toString
u=A.N(r).i("bE.1")
t=u.a(v).aZ$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aZ$}return s-w}},
bBj(d){var w,v,u,t=this
switch(x.r.a(A.aw.prototype.gak.call(d)).b.a){case 0:w=t.aG$
for(v=A.N(t).i("bE.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aZ$}return 0
case 1:w=t.dI$
for(v=A.N(t).i("bE.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).en$}return 0}},
JO(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.wY(w.a(A.aw.prototype.gak.call(d)).a,w.a(A.aw.prototype.gak.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cr(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.aw.prototype.gak.call(a4)).f,a8=a6.a(A.aw.prototype.gak.call(a4)).z,a9=a6.a(A.aw.prototype.gak.call(a4)).Q
switch(a6.a(A.aw.prototype.gak.call(a4)).b.a){case 0:w=new A.Y(a4.aG$,a4.gtC())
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
r.dq(t.bZ6(l,j,q+a6.a(A.aw.prototype.gak.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.pL(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dH(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:j=new A.v(0,e)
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
for(t=A.N(a4).i("bE.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dH(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dH(a6.a(A.aw.prototype.gak.call(a4)).a).a){case 1:j=new A.v(0,i.a.b-a0)
break
case 0:j=new A.v(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aZ$}a7=d}a1=a4.Dw(a6.a(A.aw.prototype.gak.call(a4)),Math.min(a6.a(A.aw.prototype.gak.call(a4)).d,0),q)
a2=A.aB(a7,0,a6.a(A.aw.prototype.gak.call(a4)).r)
a4.dy=A.pL(a1,q>a6.a(A.aw.prototype.gak.call(a4)).r||a6.a(A.aw.prototype.gak.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.wY(a6.a(A.aw.prototype.gak.call(a4)).a,a6.a(A.aw.prototype.gak.call(a4)).b)
A:{if(B.fY===a3){j=new A.v(0,a2-t.a.b-r.dy.c)
break A}if(B.hH===a3){j=new A.v(a2-t.a.a-r.dy.c,0)
break A}if(B.l1===a3||B.fq===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aM(d,e){var w,v,u,t,s,r=this.dI$
for(w=A.N(this).i("bE.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eY(r,new A.v(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).en$}},
fA(d,e){var w=d.b
w.toString
x.g.a(w).a50(e)},
UF(d,e,f){var w,v,u,t,s=this.aG$
for(w=A.N(this).i("bE.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.JO(s)
if(d.aNE(0,e,s.gaS9(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aZ$}return!1},
kS(d){var w,v,u=this.aG$
for(w=A.N(this).i("bE.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aZ$}}}
C.aRx.prototype={
bc(d){var w,v,u
this.fJ(d)
w=this.aG$
for(v=x.y;w!=null;){w.bc(d)
u=w.b
u.toString
w=v.a(u).aZ$}},
b4(d){var w,v,u
this.fv(0)
w=this.aG$
for(v=x.y;w!=null;){w.b4(0)
u=w.b
u.toString
w=v.a(u).aZ$}}}
C.axj.prototype={
br(d){var w=new C.ahX(!0,this.e,null,new A.cM(),A.bQ())
w.bq()
w.sc3(null)
return w},
bD(d,e){var w
x.cQ.a(e)
e.stO(0,!0)
w=this.e
if(!w.u(0,e.aw)){e.aw=w
e.aoI()}}}
C.ahX.prototype={
stO(d,e){return},
gms(){var w=this.P$
return w!=null},
gj6(){var w=this.P$
return w!=null},
Fj(d){var w=d==null?A.e1r(null):d
w.sUJ(this.aw)
return w}}
C.aDs.prototype={
eA(d){return new C.aT6(A.jl(null,null,x.h),this,B.dV)},
br(d){var w=new C.aBA(0,null,null,A.bQ())
w.bq()
return w}}
C.aT6.prototype={}
var z=a.updateTypes(["A(ij)","A(rq)","A(iS)","c(Q?)","~()","ij()","c(ij)","Ll(D)","a9<~>()","L<iS>(@)","L<rq>(@)","A(Hn)","o(ij)","o(ij,ij)","a9<L<rq>>()","DJ(V<c,@>)","A(DJ)","a9<L<iS>>()","c(iS)","a9<iS?>()","a9<~>(ij)","L<lt>(@)","L<ij>(@)","L<iS>(L<L<iS>>)","A(aU<c,ft>)","A(oZ)","~(ij)","HI(D,aC)","o(+(o,oZ),+(o,oZ))","m({colunas!o,construir!m(D,o),total!o})","A(V<c,@>)","iS(V<c,@>)","a9<iS>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})"])
C.dAT.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:45}
C.dCH.prototype={
$1(d){return d.length!==0},
$S:1}
C.dE8.prototype={
$1(d){return J.B(J.w(d,"aprofundamento"),!0)},
$S:15}
C.dE9.prototype={
$1(d){return C.TW(J.w(d,"titulo"))},
$S:65}
C.dEa.prototype={
$1(d){return d.length!==0},
$S:1}
C.dEb.prototype={
$1(d){return!C.dUm(d)},
$S:15}
C.dEc.prototype={
$1(d){return C.TW(J.w(d,"titulo"))},
$S:65}
C.dEd.prototype={
$1(d){return d.length!==0},
$S:1}
C.dEe.prototype={
$1(d){return!C.dUm(d)},
$S:15}
C.dEf.prototype={
$1(d){var w=A.S("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a6(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dEg.prototype={
$1(d){var w=A.S("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a6(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dCh.prototype={
$2(d,e){return B.m.a4(d*17+e,1000003)},
$S:48}
C.dzi.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKH.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dKI.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKJ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKK.prototype={
$1(d){return d.length!==0},
$S:1}
C.dGy.prototype={
$1(d){var w=D.cUR.h(0,d)
return w==null?d:w},
$S:7}
C.dBP.prototype={
$1(d){var w=d.length
return w>3&&B.b.cJ(d,"s")?B.b.Z(d,0,w-1):d},
$S:7}
C.dBO.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.dK_.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a3a(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.d0([r,e,f,t?g:0]))}},
$S:1517}
C.dK6.prototype={
$1(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
$S:103}
C.dK1.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return B.bl
w=J.fm(v,x.f)
w=A.eQ(w,new C.dK2(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))
return w},
$S:575}
C.dK2.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:45}
C.dK4.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bB(d,this.a,x.N).bE(0,new C.dK5())
w=A.G(w,w.$ti.i("J.E"))}else w=B.t
return w},
$S:359}
C.dK5.prototype={
$1(d){return d.length!==0},
$S:1}
C.dK3.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.P(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:228}
C.dK0.prototype={
$1(d){var w=A.S("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:15}
C.dID.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIE.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.dzY.prototype={
$1(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
$S:103}
C.dzO.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fm(v,x.f)
w=A.eQ(w,new C.dzP(),w.$ti.i("J.E"),x.P)
w=A.G(w,A.N(w).i("J.E"))}else w=A.a([],x.t)
return w},
$S:575}
C.dzP.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:45}
C.dzI.prototype={
$1(d){var w=A.S("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:15}
C.dzQ.prototype={
$1(d){return B.l.aS(d,1)},
$S:587}
C.dzW.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eFg(d)+") Tj ET"},
$S:1519}
C.dzT.prototype={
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
$S:1520}
C.dzH.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1521}
C.dzF.prototype={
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
$S:220}
C.dzU.prototype={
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
$S:1523}
C.dzV.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1524}
C.dzN.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1525}
C.dzG.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dzS.prototype={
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
$S:1526}
C.dzR.prototype={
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
$S:220}
C.dzD.prototype={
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
$S:220}
C.dzJ.prototype={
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
$S:1527}
C.dzB.prototype={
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
$S:220}
C.dzE.prototype={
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
$S:1528}
C.dzX.prototype={
$1(d){return d===0?399:483},
$S:222}
C.dzL.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.bB(v,this.a,x.N).bE(0,new C.dzM())
w=A.G(w,w.$ti.i("J.E"))}else w=A.a([],x.s)
return w},
$S:1529}
C.dzM.prototype={
$1(d){return d.length!==0},
$S:1}
C.dzC.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t)u+=C.a3a("- "+w[t],56).length
w=this.b
v=J.P(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a3a(s,58).length
p=C.Ue(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a3a(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:493}
C.dzK.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bWM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.f()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.p(999)
t=A.a([new A.bv(0,B.ap,G.jH.j(o.a.d?0.32:0.18),B.nN,12)],x.V)
s=A.p(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ae(p,p,D.de,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.Y,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.r(p,A.dE(s,new A.aN(B.x,p,B.Z,B.v,A.a([new A.C(new A.O(o,0,o,0),A.M(A.a([r,A8.iT,A.al(B.Es,D.de,p,p,p,n?17:15)],q),B.j,p,B.d,B.E,0,p,p),p),A.be(-12,A.mF(0.32,A.r(p,p,B.h,p,p,new A.u(p,p,p,p,p,new A.aY(B.a8,B.aD,B.Q,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.a1,p),B.h,p,p,new A.u(p,p,p,u,t,D.bXk,B.k),p,v,p,p,p,p,p,p)},
$S:199}
C.dtm.prototype={
$2(d,e){return A.dn(new C.dtl(this.a))},
$S:198}
C.dtl.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.coc[u].a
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
i.push(new A.e0(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.tg(A.bSz(-0.06+n*0.12),B.x,!0,k,l,k),k))}return new A.aN(B.U,k,B.Z,B.v,i,k)},
$S:96}
C.dMJ.prototype={
$1(d){return d.length!==0},
$S:1}
C.duV.prototype={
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
return new A.aN(B.x,s,B.Z,B.v,A.a([A.cW(0,A.eW(s,s,s,new C.aOa(v,u,r,this.b,s),B.b_),s,0,0,0),A.hl(A.hQ(B.x,A.al(Bk.O9,r,s,s,s,19),s,1-0.12*t,s,s),new A.v(0,1.6*t))],x.p),s)},
$S:69}
C.dEi.prototype={
$0(){return A.H(x.N,x.P)},
$S:486}
C.dEh.prototype={
$0(){return A.H(x.N,x.P)},
$S:486}
C.dFH.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dFI.prototype={
$1(d){return d.length!==0},
$S:1}
C.dLd.prototype={
$1(d){var w,v=A.S('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a6(d,v," ")
w=A.S("\\s+",!0,!1,!1,!1)
v=A.a6(v,w," ")
w=A.S("\\s+-\\s+",!0,!1,!1,!1)
v=A.a6(v,w," - ")
w=A.S("( - )+",!0,!1,!1,!1)
v=B.b.q(A.a6(v,w," - "))
w=A.S("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a6(v,w,"")},
$S:7}
C.dMP.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dMQ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dEx.prototype={
$1(d){return d.a>=this.a},
$S:1532}
C.dEy.prototype={
$1(d){return d.b},
$S:1533}
C.dHQ.prototype={
$1(d){return B.b.k(E.dq(d.b+" "+d.d),this.a)},
$S:z+0}
C.dNR.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a4((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+12}
C.dNQ.prototype={
$2(d,e){var w=this.a
return J.qd(w.$1(d),w.$1(e))},
$S:z+13}
C.dG3.prototype={
$1(d){return E.dq(d.b)},
$S:z+6}
C.dG4.prototype={
$1(d){return E.dq(d.r)},
$S:z+6}
C.dFR.prototype={
$0(){return C.dyf(this.a)},
$S:z+14}
C.dLt.prototype={
$1(d){return d.toUpperCase()},
$S:7}
C.dOk.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gby(w)}else w=!1
return w},
$S:z+2}
C.dGj.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gby(w)}else w=!1
return w},
$S:z+2}
C.c2C.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.p(12),t=this.a
return A.x(A.a([A.aR(A.r(w,A.d(t.c,w,w,w,w,w,Bo.Iy,B.I,w,w),B.h,w,D.aHh,new A.u(D.d3,w,w,u,w,w,B.k),w,w,w,w,B3.jP,w,w,w),w,w,w),new A.aa(w,46,A.eW(w,w,w,new C.aW2(t.e,v,w),B.b_),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.av,w,B.d,B.e,0,B.i)},
$S:100}
C.dvf.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.al(0,d).gdX()
if(n===0)return
w=e.al(0,d).fs(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bM(new A.v(s+u*p,r+t*p),new A.v(s+u*o,r+t*o),q)
p+=9}},
$S:1534}
C.c8V.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.pY(x.w)
w=w==null?null:w.w.ax
A.qW(v,0.06,B.iR,B.kk,w===!0?B.a_:Ah.D6)},
$S:5}
C.c8W.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.c8X.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.c9_.prototype={
$2(d,e){var w=x.dJ
return new A.e7(e,!1,A.hP(d,new A.b1(e,new A.aZ(D.dbP,B.N,w),w.i("b1<bu.T>")),null,!0),null)},
$S:83}
C.c8Y.prototype={
$0(){return this.a.aF_(!0)},
$S:0}
C.c8Z.prototype={
$0(){return this.a.aF_(!1)},
$S:0}
C.cjA.prototype={
$1(d){return d.length!==0},
$S:1}
C.cjD.prototype={
$2(d,e){var w=null
return A.M(A.a([A.al(d,D.d3,w,w,w,15),A8.iT,A.d(e,w,1,w,w,!1,D.e5p,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w)},
$S:291}
C.cjC.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cjB.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cjz.prototype={
$3(d,e,f){return A.fC(A.hl(f,new A.v(0,16*(1-e))),null,e)},
$S:73}
C.cjE.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.p(6)
r=this.a
s=A.db(B.a8,A.r(b5,A.d(r.y,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.Y,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.u(D.de,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.fJ,b5,b5,b5),B.h,B.aL)
q=B.l.U(b7-(b8?60:36),120,1e4)
p=A.p(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.p,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.db(B.a8,A.d(v,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.p,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.aL)
n=x.p
p=A.a([A.r(b5,o,B.h,b5,new A.aC(0,q,0,1/0),new A.u(D.d3,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,AG.a0e,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.eq,new A.C(A7.DE,A.d(A.c3(w,1,b5,A.a2(w).c).a3(0," \xb7 "),b5,b5,b5,b5,b5,D.dYk,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bw8)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d3:D.de
j.push(A.d(i,b5,b5,b5,b5,b5,new A.t(!0,h,b5,b5,b5,b5,12.5,B.p,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.C(A7.DE,A.by(b5,b5,b5,A.cv(B.az,m,B.fm,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a6,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.p(24)
m=A.ah(D.d3.j(0.34),1.2)
l=A.a([new A.bv(0,B.ap,D.de.j(0.16),B.h8,26)],x.V)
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
if(C.dOc(w)!=null){h=C.dOc(w)
h.toString
h=new A.nR(h,B.cQ,B.x,960,B.jd,b5,b5,A.r(B.x,D.a3t,B.h,b5,b5,b5,b5,b5,D.ayD,b5,b5,b5,b5,b5),D.f94)}else h=A.r(B.x,D.a3t,B.h,b5,b5,b5,b5,b5,D.ayD,b5,b5,b5,b5,b5)
h=A.dE(i,new Ba.j_(1.3333333333333333,new A.fX(B.f,!0,h,b5),b5),B.a1,b5)
i=A.p(999)
g=A.ah(D.de,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.al8.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bK,new A.bW(B.x,b5,b5,new A.b4(new A.aC(0,q,0,1/0),A.r(b5,A.by(b5,b5,b5,A.x(A.a([h,new A.C(G.a0F,A.M(A.a([D.buE,B.ip,D.b6n,B.ad,A.r(B.x,A.d(w,b5,b5,b5,b5,b5,D.avZ,b5,b5,b5),B.h,b5,D.aHY,new A.u(G.jH,b5,g,i,b5,b5,B.k),b5,b5,D.f69,b5,D.b5F,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.av,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a6,b5),B.h,b5,b5,new A.u(B.f,b5,m,o,l,b5,B.k),b5,b5,D.f5e,b5,B.dQ,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bW(B.a8,b5,b5,s,b5),B.bK,A.x(p,B.av,b5,B.d,B.e,0,B.i),B.d1],n)
s=r.z
q=s instanceof A.aa
if(q){p=r.f
B.c.v(w,A.a([r.bKn(p.length,C.eUg(A.a5(["ramos",p],x.N,x.z))),B.bK],n))}if(!q)w.push(s)
else{s=A.be(14,A.eW(b5,b5,b5,new C.aKj(b5),B.b_),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aE)
a0=k+1
a1=new A.aN(B.U,b5,B.Z,B.h,A.a([new A.C(G.a0A,r.bnM(m,k,r.bB2(m,k)),b5),new A.e0(0,8,b5,b5,b5,b5,new A.aV(B.F,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.r(B.x,A.d(""+a0,b5,b5,b5,b5,b5,D.avZ,b5,b5,b5),B.h,b5,b5,G.tE,b5,22,b5,b5,b5,b5,b5,22),new A.Ad(new C.aSM(b5),b5,G.atl,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ac(m,B.aw,o).w.ax
if(a3)a1=new C.axj(new A.We(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a_:Ah.D6
a5=a3?0.34:1
a6=a4?B.a_:A5.lh
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a_:A5.lh
b0=a3?B.k9:B.K
b1=new A.ap(16,16)
if(a2){b2=new A.as(D.aT2,3,B.D,-1)
b3=new A.bq(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c0j:b5
a7.push(new A.e0(0,0,0,0,b5,b5,new A.dZ(!0,A.iE(b5,b5,b5,B.aG,new A.u(b0,b5,b3,new A.ay(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.h5(new A.UH(new A.UG(new A.aN(B.U,b5,B.Z,B.h,a7,b5),a5,B.aA,a6,b5,b5),g,B.a8,B.aA,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aN(B.U,b5,B.Z,B.v,A.a([s,A.x(q,B.av,b5,B.d,B.e,0,B.i)],n),b5))}return A.r(b5,A.x(w,B.av,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aJ3,b5,b5,D.fcM,b5,new A.O(u,20,t,24),b5,b5,1/0)},
$S:247}
C.dBB.prototype={
$2(d,e){return new A.aU(J.a1(d),e,x.e1)},
$S:250}
C.dG2.prototype={
aXu(d,e,a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a0(d).az(0,"chave, metadados").a9("user_id",g.a).ce(0,e,!1).bA(500).aF(0,B.fa),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dv(q,x.P),l=A.N(g),g=new A.bk(g,g.gD(g),l.i("bk<b0.E>")),l=l.i("b0.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.q(J.a1(j))
n=i==null?"":i
if(J.aq(n)===0)continue
J.bh(p,n)
m=C.eai(J.w(o,"metadados"))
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
$3(d,e,f){return this.aXu(d,e,f)},
$S:1535}
C.dG0.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.h(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a0("mapas_sugeridos").az(0,"chave, titulo, subtitulo, categoria, metadados").a9("ativo",!0).ce(0,"ordem",!0).bA(60).aF(0,B.fa),$async$$0)
case 6:r=a0
for(n=J.dv(r,x.P),m=A.N(n),n=new A.bk(n,n.gD(n),m.i("bk<b0.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("b0.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.q(J.a1(h))
p=g==null?"":g
if(J.aq(p)===0)continue
l.push(p)
o=A.H(j,i)
h=J.w(q,"titulo")
h=h==null?null:B.b.q(J.a1(h))
if(h==null)h=""
J.bn(o,"label",h)
h=J.w(q,"categoria")
h=h==null?null:B.b.q(J.a1(h))
if(h==null)h=""
J.bn(o,"categoria",h)
J.ej(o,C.eai(J.w(q,"metadados")))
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
$S:27}
C.dG1.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a0("mapas_sobre").az(0,"titulo, descricao, quando_usar, cor, icone").a9("ativo",!0).ce(0,"ordem",!0).bA(20).aF(0,B.fa),$async$$0)
case 6:r=e
q=J.dv(r,x.P)
q=new A.ab(q,new C.dFZ(),A.N(q).i("ab<b0.E,DJ>")).bE(0,new C.dG_())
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
$S:27}
C.dFZ.prototype={
$1(d){var w=J.P(d)
return new C.DJ(C.dO(w.h(d,"titulo")),C.dO(w.h(d,"descricao")),C.dO(w.h(d,"quando_usar")),C.dO(w.h(d,"cor")),C.dO(w.h(d,"icone")))},
$S:z+15}
C.dG_.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
C.dGk.prototype={
$0(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a3p("","",2e4),$async$$0)
case 7:r=e
q=C.dXu(r)
if(J.aq(q)===0)$.dC_=null
w=8
return A.b(C.aZk(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.dC_=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+17}
C.dGY.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gby(w)}return w},
$S:z+2}
C.dGZ.prototype={
$1(d){return d.d},
$S:z+18}
C.dBs.prototype={
$1(d){return A.bR(d,x.N,x.z)},
$S:45}
C.dBt.prototype={
$1(d){var w=C.edH(d)
w=w==null?null:w.h(0,"item_key")
return J.B(w,this.a)},
$S:15}
C.dyk.prototype={
$1(d){var w=d.r
return w.gby(w)},
$S:z+2}
C.dG7.prototype={
$0(){var w=0,v=A.l(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aYr(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.e8N.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+19}
C.dDz.prototype={
$1(d){return new C.Ll(this.a,null)},
$S:z+7}
C.d9S.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d9u.prototype={
$1(d){return Ab.FD},
$S:z+21}
C.d9v.prototype={
$1(d){return D.abE},
$S:z+22}
C.d9w.prototype={
$1(d){return D.FG},
$S:z+9}
C.d9x.prototype={
$1(d){return D.FG},
$S:z+9}
C.d9y.prototype={
$1(d){var w=J.P(d),v=A.G(w.h(d,0),x.m),u=v
J.ej(u,w.h(d,1))
return u},
$S:z+23}
C.d9z.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.P(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.H(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.I)(q),++t){v=q[t]
J.bn(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.I)(q),++t){u=q[t]
J.bn(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.eLJ(q)
w=r.id=!1
r.ok=(J.bD(r.d)?J.bD(r.e):w)?y.f:null},
$S:0}
C.d9A.prototype={
$0(){var w=this.a
w.id=!1
w.ok=y.f},
$S:0}
C.d9B.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.d9C.prototype={
$1(d){return D.vt},
$S:z+10}
C.d9q.prototype={
$0(){return this.a.k4=this.b.a},
$S:0}
C.d9r.prototype={
$0(){return this.a.k4=!1},
$S:0}
C.d9T.prototype={
$1(d){return d.length!==0},
$S:1}
C.d9s.prototype={
$2(d,e){var w=J.a1(d),v=x.N,u=x.z
v=x.f.b(e)?J.cZ(e,v,u):A.H(v,u)
return new A.aU(w,v,x.aw)},
$S:1536}
C.d9t.prototype={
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
q=A.kB(q,60,A.N(q).c)
q=A.G(q,A.N(q).i("J.E"))
r.x=q
q=A.c9(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.d9f.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.R(v,new C.d9d(t),A.a2(v).i("R<1>")))
t=w}else{w=u.w
v=A.a2(w).i("R<1>")
t=A.G(new A.R(w,new C.d9e(t),v),v.i("J.E"))}u.w=t},
$S:0}
C.d9d.prototype={
$1(d){return d!==this.a},
$S:1}
C.d9e.prototype={
$1(d){return d!==this.a},
$S:1}
C.da8.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.R(t,new C.da7(v),A.a2(t).i("R<1>")))
w.x=A.c3(u,0,A.cw(60,"count",x.S),x.N).bp(0)},
$S:0}
C.da7.prototype={
$1(d){return d!==this.a},
$S:1}
C.d8Z.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.FE
w.fy=D.yZ
if(u==="materias")v=D.vt
else{u=v.r
v=$.dTZ.h(0,u.length!==0?u:v.a)
if(v==null)v=D.vt}w.go=v
w.k1=B.c.gad(v)
w.at="todos"},
$S:0}
C.d9_.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d90.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.d91.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d92.prototype={
$1(d){return D.vt},
$S:z+10}
C.d93.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.d94.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.d95.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.d96.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.aj(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bh(p,new K.Bv(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.d97.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.daF.prototype={
$0(){var w=this.a
w.fr=null
w.fy=D.yZ
w.k1=!1
w.ay=""},
$S:0}
C.daG.prototype={
$0(){var w=this.a
w.dy=null
w.fx=D.FE
w.fy=D.yZ
w.k1=!1
w.ay=""},
$S:0}
C.daH.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.das.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.dat.prototype={
$0(){var w=this.a,v=A.c9(w.f,x.N,x.m),u=this.b,t=u.d
J.bn(v,t,u)
J.bn(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.dau.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.d98.prototype={
$1(d){return new C.Ll(this.a,null)},
$S:z+7}
C.d99.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.d9H.prototype={
$1(d){return d.a==="mapa_mental"},
$S:483}
C.d9I.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:483}
C.d9J.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aR(A.r(q,q,B.h,q,q,new A.u(B.f.j(0.18),q,q,A.p(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.J,A.M(A.a([D.b76,A.b5(q,q,q,q,AY.EE,q,q,new C.d9G(d),q,q,q,"Fechar",q)],p),B.j,q,B.d,B.e,0,q,q),B.a7,o.axy(d,n,0,!0,m.k(0,n.a)),B.J,D.eg0,B.X],p)
for(w=A.qx(r.d,0,x.dr),v=J.aj(w.a),w=w.b,u=new A.n5(v,w);u.t();){t=u.c
t=t>=0?new A.Y(w+t,v.gC(v)):A.aF(A.eu())
s=t.b
B.c.v(n,A.a([o.axy(d,s,t.a+1,!1,m.k(0,s.a)),B.X],p))}return A.cg(!0,A.r(q,A.dF(A.x(n,B.av,q,B.d,B.e,0,B.i),q,B.G,q,q,q,q,!1,B.B),B.h,q,q,D.aJ6,q,q,q,B.fc,Bu.DC,q,q,q),B.W,!1)},
$S:46}
C.d9G.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d9p.prototype={
$0(){A.ad(this.a,!1).aH(this.b.a)
return null},
$S:0}
C.daa.prototype={
$1(d){var w=null
return A.cg(!0,A.r(w,A.x(A.a([A.r(w,D.buh,B.h,w,w,new A.u(B.bS.j(0.16),w,A.ah(B.bS.j(0.4),1),w,w,w,B.af),w,58,w,w,w,w,w,58),B.a7,D.en5,B.M,D.eeD,B.bK,A.cp(AC.ax5,w,new C.da9(d),A.bN(B.bS,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.E,0,B.i),B.h,w,w,D.aJs,w,w,w,B.fc,D.b4N,w,w,w),B.W,!1)},
$S:46}
C.da9.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.daI.prototype={
$2(d,e){if(!d)this.a.aF1()},
$S:234}
C.dav.prototype={
$1(d){var w=null
return A.aR(new A.b4(D.Wi,d,w),w,w,w)},
$S:264}
C.daw.prototype={
$0(){var w,v=this.a
if(v.id)v=D.deb
else{w=v.ok
v=w!=null&&this.b.length===0?v.a_J(w,v.gbAZ()):v.brN(this.b)}return v},
$S:113}
C.dab.prototype={
$1(d){return E.dq(d.x)===E.dq(this.a.a)},
$S:z+0}
C.dac.prototype={
$0(){var w=this.a.a,v=E.dq(w)
return new C.ij("materia:"+A.a6(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+5}
C.d9R.prototype={
$3(d,e,f){return D.aWV},
$S:62}
C.d9g.prototype={
$0(){return this.a.Bd("favoritos")},
$S:0}
C.d9h.prototype={
$0(){return this.a.Bd("recentes")},
$S:0}
C.d9i.prototype={
$0(){return this.a.Bd("sugeridos")},
$S:0}
C.d9j.prototype={
$0(){return this.a.Bd("sobre")},
$S:0}
C.d9l.prototype={
$1(d){var w=this.a
return w.l(new C.d9k(w,d))},
$S:3}
C.d9k.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.d9m.prototype={
$0(){this.a.cb(0,B.bG)
this.b.$1("")},
$S:0}
C.dae.prototype={
$2(d,e){return B.V},
$S:11}
C.dad.prototype={
$2(d,e){return this.a.bgE(this.b[e],e)},
$S:23}
C.d9o.prototype={
$0(){return this.a.tn(this.b)},
$S:0}
C.d9n.prototype={
$0(){var w=this.b
return this.a.ahq(w.a,w,w.b)},
$S:0}
C.d9M.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cA(t,B.bv)
t=t==null?w:t.gc_()
return A.nP(w,B.G,new A.kA(v,10,10,1,68*(t==null?B.aT:t).aW(0,10)/10),new C.d9L(u),11,w,w,B.cZ,!0)},
$S:143}
C.d9L.prototype={
$2(d,e){var w,v,u=null,t=D.c12[e],s=this.a,r=t.a,q=s.a1a(r).length,p=A.p(16),o=A.p(16),n=A.ah(B.f.j(0.1),1),m=A.al(t.b,t.c,u,u,u,20),l=D.GE.h(0,r)
l.toString
l=A.db(B.a8,A.d(l,u,1,u,u,!1,B2.wr,u,u,u),B.h,B.aL)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aX(!1,B.H,!0,u,A.az(!1,p,!0,A.r(u,A.M(A.a([m,B.ad,A.Z(A.x(A.a([l,A.d(w,u,1,u,u,u,L.AJ,u,u,u)],v),B.n,u,B.am,B.e,0,B.i),1),A.al(B.bX,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(B.y,u,n,o,u,u,B.k),u,u,u,u,Ak.MA,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.d9K(s,t),u,u,u,u,u,u,u),B.h,B.K,0,u,u,u,u,u,B.S)},
$S:70}
C.d9K.prototype={
$0(){return this.a.Y9(this.b)},
$S:0}
C.d8W.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.d8X.prototype={
$1(d){var w=this
return new A.k2(new C.d8V(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:77}
C.d8V.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.Dn(new C.d8U(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.ecH(v,u.a)),null,!1,0.9,null,0.9,0.5)},
$S:1538}
C.d8U.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.X,A.r(v,v,B.h,v,v,new A.u(B.f.j(0.28),v,v,A.p(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.C(D.b3Z,A.M(A.a([new A.aa(42,42,A.al(u.b,u.c,D.f9Z,v,v,28),v),B.V,A.Z(A.x(A.a([A.d(t,v,v,v,v,v,V.cI,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bD,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.b5(v,v,v,v,AO.eb,v,D.fcb,new C.d8Q(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.C(D.b48,w.b.ahr(w.w,"Pesquisar em "+t+"...",new C.d8R(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.Z(t===0?s.a_I("Nenhuma lei nesta categoria com esse termo."):A3.fO(!0,v,e,new C.d8S(s,u),t,v,D.b47,v,v,B.B,new C.d8T(),!1),1))
return A.x(r,B.j,v,B.d,B.e,0,B.i)},
$S:1539}
C.d8Q.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d8R.prototype={
$1(d){return this.b.$1(new C.d8P(this.a,d))},
$S:3}
C.d8P.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.d8T.prototype={
$2(d,e){return M.fj},
$S:11}
C.d8S.prototype={
$2(d,e){return this.a.bAb(this.b[e],e)},
$S:23}
C.d9X.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.O(w,v+"#")}else w=!1
return w},
$S:z+24}
C.d9Z.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ad(v,!1).aH(null)
w.tn(this.b)},
$S:0}
C.d9Y.prototype={
$0(){var w=this.b
return this.a.ahq(w.a,w,w.b)},
$S:0}
C.d9U.prototype={
$0(){return this.a.tn(this.b)},
$S:0}
C.dag.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.nP(o,B.G,new A.kA(n>=1280?3:2,12,12,1,70),new C.daf(p.a,w),v,o,o,B.cZ,!0)}n=A.p(16)
w=A.ah(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.hV(1,1,o,o,B.f.j(0.1),o))
q.push(s.aED(t[r],r))
B.c.v(u,q)}return A.r(o,A.aX(!1,B.H,!0,o,A.x(u,B.j,o,B.d,B.e,0,B.i),B.h,B.y,0,o,o,o,o,o,B.S),B.a1,o,o,new A.u(B.y,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:1540}
C.daf.prototype={
$2(d,e){var w=null
return A.aX(!1,B.H,!0,A.p(16),this.a.aED(this.b[e],e),B.a1,B.y,0,w,w,w,w,w,B.S)},
$S:70}
C.d9P.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.nP(null,B.G,new A.kA(w,11,11,1,132),new C.d9O(this.a,v,this.c),v.length,null,null,B.cZ,!0)},
$S:143}
C.d9O.prototype={
$2(d,e){return this.a.bhL(this.b[e],e,this.c)},
$S:23}
C.d9Q.prototype={
$0(){var w=this.a
return w.l(new C.d9N(w))},
$S:0}
C.d9N.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.d9F.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbPO()
return w.$1(this.c)},
$S:0}
C.d9E.prototype={
$0(){var w=this.b
return this.a.ahq(w.a,w,w.b)},
$S:0}
C.daA.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+0}
C.daB.prototype={
$0(){return this.a},
$S:z+5}
C.daC.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:z+25}
C.daD.prototype={
$1(d){return E.dq(d.x)===E.dq(this.a.x)},
$S:z+0}
C.daE.prototype={
$0(){return this.a},
$S:z+5}
C.d8M.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.d8N.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.r(w,A.M(A.a([new A.dL(new C.d8L(d),"Voltar",w),B.cf,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e_C,w,w,w)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,w,D.aIV,w,w,w,w,D.b3r,w,w,w),s=this.a
return A.bx(w,B.L,A.cg(!0,A.x(A.a([t,A.Z(A.dF(v==="sobre"?s.bNR():s.bAo(v,d),w,B.G,w,D.b3t,w,w,!1,B.B),1)],u),B.j,w,B.d,B.e,0,B.i),B.W,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:187}
C.d8L.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d8O.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.da3.prototype={
$1(d){A.ad(this.b,!1).aH(null)
this.a.tn(d)},
$S:z+26}
C.d9D.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ad(u.b,!1).aH(null)
w=2
return A.b(u.a.N3(u.c),$async$$0)
case 2:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.d8Y.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.daq.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ai
break
case"verde":w=B.bu
break
case"violeta":w=B.cG
break
default:w=B.bS
break}return w},
$S:1541}
C.dar.prototype={
$1(d){var w
switch(d){case"infografico":w=A_.ji
break
case"fluxograma":w=B.ib
break
case"diagrama":w=B.fM
break
default:w=B.fu
break}return w},
$S:1542}
C.daz.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.U(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.x(A.a([q.ahr(q.p2,t,new C.day(q),q.ay),B.J],s),B.av,r,B.d,B.e,0,B.i)
if(q.k1)q=D.dOL
else if(u&&q.fr==null)q=new F.da(q.bAs(w),r)
else if(u)q=new F.da(q.bAr(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.p(18)
v=A.ah(B.d4,1)
q=new F.da(A.r(r,A.x(A.a([D.bpL,B.z,A.d(w.b,r,r,r,r,r,V.cI,r,r,r),B.eq,A.d(w.d,r,r,r,r,r,A1.AA,r,r,r),B.z,D.em8],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.u(B.y,r,v,q,r,r,B.k),r,r,r,r,B.ek,r,r,r),r)}else q=q.bNN(w,p)
return F.nN(r,r,r,r,A.a([new A.ip(new A.O(o,16,o,0),new F.da(t,r),r),new A.ip(new A.O(o,0,o,0),q,r),D.dOP],s))},
$S:z+27}
C.day.prototype={
$1(d){var w=this.a
return w.l(new C.dax(w,d))},
$S:3}
C.dax.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.da5.prototype={
$2(d,e){return B.b.ac(d.b.a,e.b.a)},
$S:z+28}
C.da6.prototype={
$0(){return this.a.Yd(this.b)},
$S:0}
C.da2.prototype={
$0(){return this.a.Ne(this.b)},
$S:0}
C.da1.prototype={
$0(){var w=this,v=w.d.a
return w.a.bAW(w.b,w.c,v,v)},
$S:0}
C.da4.prototype={
$3(d,e,f){return A.hl(f,new A.v(72*(1-e),0))},
$S:181}
C.da_.prototype={
$0(){var w=this,v=w.d.b
return w.a.bAY(w.b,w.c,v,v,w.e.a)},
$S:0}
C.da0.prototype={
$0(){var w=this
return w.a.aKk(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.d9a.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bS:B.K,s=A.p(999),r=A.p(999),q=A.al(e,u?B.f:B.a2,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ae(w,w,u?B.f:B.a2,w,w,w,w,w,w,w,w,13,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.p(999),m=E.vh(g)
return A.Z(A.by(w,!0,w,A.aX(!1,B.H,!0,s,A.az(!1,r,!0,A.r(B.x,A.db(B.x,A.M(A.a([q,B.aS,p,B.aS,A.r(w,A.d(m,w,w,w,w,w,A.ae(w,w,u?B.f:B.a2,w,w,w,w,w,w,w,w,11,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(o,w,w,n,w,w,B.k),w,w,w,w,AQ.yl,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w),B.h,B.aL),B.h,w,Al.q3,w,w,w,w,w,An.N3,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.d9c(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.S),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a6,w),1)},
$S:1543}
C.d9c.prototype={
$0(){var w=this.a
return w.l(new C.d9b(w,this.b))},
$S:0}
C.d9b.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.dai.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.dq("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+1}
C.daj.prototype={
$1(d){return B.c.k(this.a.w,C.U4(this.b,d.b,"artigo"))},
$S:z+1}
C.dak.prototype={
$1(d){var w=J.w(this.a.ga1A(),C.U4(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dal.prototype={
$1(d){var w=J.w(this.a.ga1A(),C.U4(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dam.prototype={
$0(){return this.a.Yd(this.b)},
$S:0}
C.dan.prototype={
$1(d){return B.b.q(d.c).length!==0},
$S:z+1}
C.dao.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gam(t)
r=t.length
q=r>1?B.c.a3(B.c.dW(t,0,r-1)," \u203a "):""
r=B.bS.j(0.16)
p=A.p(10)
p=A.r(j,D.bvH,B.h,j,j,new A.u(r,j,A.ah(B.bS.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,R.mP,j,j,j))
o.push(A.d(s,j,j,j,j,j,B.avr,j,j,j))
o=A.Z(A.x(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.p(999)
l=A.ah(B.d4,1)
return new A.C(D.b5j,A.M(A.a([p,B.ad,o,B.O,A.r(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,AA.awD,j,j,j),B.h,j,j,new A.u(n,j,l,m,j,j,B.k),j,j,j,j,B.h4,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.C(D.b1P,k.b.bB1(k.e,g,k.a.a,k.f),j)},
$S:23}
C.dap.prototype={
$0(){var w=this.a
return w.l(new C.dah(w))},
$S:0}
C.dah.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.d9V.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bAX(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.d9W.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dGq(t.d.a),$async$$0)
case 5:s=e
r=A.S("\\s+",!0,!1,!1,!1)
q=B.b.q(A.a6(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Z(q,0,B.m.U(r,0,1800))
w=6
return A.b(s.bNS(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:2}
C.dw2.prototype={
$0(){var w=this.a,v=J.w(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dw0.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dwl.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dwp.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dwq.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dwr.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dws.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dw1.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dwe.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dwg.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dwf.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:45}
C.dwo.prototype={
$1(d){return d.length!==0},
$S:1}
C.dwn.prototype={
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
C.dwk.prototype={
$0(){this.a.Ns()
return null},
$S:0}
C.dwh.prototype={
$0(){var w=this.a
w.yk(w.gaik()-1)
return null},
$S:0}
C.dwi.prototype={
$0(){var w=this.a
w.yk(w.gaik()+1)
return null},
$S:0}
C.dwj.prototype={
$0(){this.a.QT()
return null},
$S:0}
C.dwt.prototype={
$0(){this.a.OJ(this.b)
return null},
$S:0}
C.dwu.prototype={
$0(){var w=$.ro(),v=this.a,u=v.aLe()
return w.hr(0,A4.t9(null,null,C.aZH(v.geu()),u))},
$S:0}
C.dwv.prototype={
$0(){return this.a.Pi(this.b,this.c.a[0])},
$S:0}
C.dww.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dwx.prototype={
$0(){this.a.OJ(this.b)
return null},
$S:0}
C.dwd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.z)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.V)
o=t+q
p.push(new A.aO(1,B.P,o<w?u.$2(d,o):B.b5,n))
B.c.v(r,p)}s.push(new A.qA(new A.aV(B.F,B.d,B.e,B.av,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.x(l,B.av,n,B.d,B.e,0,B.i)},
$S:100}
C.dw8.prototype={
$1(d){var w,v=this.a,u=v.geu(),t=C.aZH(v.geu()),s=v.vc("ramos"),r=C.dO(v.geu().r.h(0,"personagem")),q=C.dO(v.geu().r.h(0,"selo")),p=v.gaih()&&v.r!==-2?v.r:null,o=v.f
switch(v.geu().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.aiv(u.f,t,this.b,s,r,q,new C.dw9(v),w,d,p,o,null)},
$S:264}
C.dw9.prototype={
$2(d,e){var w=this.a,v=J.P(e)
return w.aeP(d,C.dO(v.h(e,"titulo")),w.aLh(v.h(e,"itens")),C.dO(v.h(e,"nota")),D.d3,C.Ue(e),C.dMI(e))},
$S:1544}
C.dw5.prototype={
$1(d){var w=A.S("^0(\\s|$)",!0,!1,!1,!1),v=C.dO(J.w(d,"destaque"))
return!w.b.test(v)},
$S:15}
C.dw6.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aCp(w,new C.dw4(u,v,this.c),v.length)},
$S:122}
C.dw4.prototype={
$2(d,e){var w=this.b
return this.a.bhJ(d,e+1,C.dO(J.w(w[e],"titulo")),C.dO(J.w(w[e],"texto")),this.c,C.dO(J.w(w[e],"destaque")))},
$S:23}
C.dw7.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bB3(d,e+1,C.dO(J.w(v[e],"titulo")),w.aLh(J.w(v[e],"itens")),C.dO(J.w(v[e],"nota")),this.c)},
$S:23}
C.dwc.prototype={
$3(d,e,f){return A.fC(A.hl(f,new A.v(0,16*(1-e))),null,e)},
$S:73}
C.dwm.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.aeP(w.b,v,u,w.e,w.f,C.Ue(A.a5(["titulo",v,"itens",u],t,s)),C.dMI(A.a5(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dwb.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ac(d,B.T,x.w).w,q=x.p,p=A.M(A.a([AI.nY,A.Z(A.aR(A.r(s,s,B.h,s,s,new A.u(D.de.j(0.25),s,s,A.p(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),AH.vO(B.jE,B.hR,D.fa8,new C.dwa(d),A.hM(s,D.de,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.e6p,s,s,s),B.M],q))
o.push(A.d(t.b,s,s,s,s,s,D.e_u,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.d(n,s,s,s,s,s,D.e5E,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.I)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aV(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.C(Ae.jN,A.r(s,s,B.h,s,s,new A.u(D.d3,s,s,s,s,s,B.af),s,7,s,s,s,s,s,7),s),B1.pD,new A.aO(1,B.P,A.d(u,s,s,s,s,s,D.dXv,s,s,s),s)],q),s),B.X],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b0u,B.ah,A.d(n,s,s,s,s,s,D.e6e,s,s,s)],q))
return A.cg(!0,A.r(s,new A.b4(new A.aC(0,1/0,0,r.a.b*0.88),A.x(A.a([p,B.X,new A.bO(1,B.al,A.dF(A.x(o,B.av,s,B.d,B.e,0,B.i),s,B.G,s,s,s,s,!1,B.B),s)],q),B.av,s,B.d,B.E,0,B.i),s),B.h,s,s,D.aJN,s,s,s,B.fc,D.b4L,s,s,s),B.W,!1)},
$S:46}
C.dwa.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.dw3.prototype={
$0(){var w=this
return w.a.bmk(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0};(function aliases(){var w=C.aol.prototype
w.b4Y=w.p
w=C.apF.prototype
w.b6q=w.p
w=C.apL.prototype
w.b6B=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"ePr","TW",3)
w(C,"ePq","dUm",30)
w(C,"ePs","eJ1",3)
w(C,"dWv","dO",3)
w(C,"edr","ez4",31)
v(C,"ePt",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dIK"],32,0)
var r
u(r=C.ahd.prototype,"gbSL","bSM",4)
u(r,"gbID","bIE",4)
t(C.aiv.prototype,"gbQF","a47",3)
u(r=C.amF.prototype,"gbAZ","Ia",8)
u(r,"gaF0","aF1",4)
t(r,"gbPO","tn",20)
u(r=C.ao0.prototype,"gbbg","YF",8)
s(r,"gbrL",0,0,function(){return{colunas:B.Xg,construir:B.Xg,total:B.Xg}},["$3$colunas$construir$total"],["aCp"],29,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bY,[C.dAT,C.dCH,C.dE8,C.dE9,C.dEa,C.dEb,C.dEc,C.dEd,C.dEe,C.dEf,C.dEg,C.dzi,C.dKH,C.dKI,C.dKJ,C.dKK,C.dGy,C.dBP,C.dBO,C.dK_,C.dK6,C.dK1,C.dK2,C.dK4,C.dK5,C.dK3,C.dK0,C.dID,C.dIE,C.dzY,C.dzO,C.dzP,C.dzI,C.dzQ,C.dzW,C.dzT,C.dzH,C.dzF,C.dzU,C.dzV,C.dzN,C.dzS,C.dzR,C.dzD,C.dzJ,C.dzB,C.dzE,C.dzX,C.dzL,C.dzM,C.dzC,C.dzK,C.dMJ,C.dFH,C.dFI,C.dLd,C.dMP,C.dMQ,C.dEx,C.dEy,C.dHQ,C.dNR,C.dG3,C.dG4,C.dLt,C.dOk,C.dGj,C.c8V,C.cjA,C.cjz,C.dG2,C.dFZ,C.dG_,C.dGY,C.dGZ,C.dBs,C.dBt,C.dyk,C.dDz,C.d9S,C.d9u,C.d9v,C.d9w,C.d9x,C.d9y,C.d9B,C.d9C,C.d9T,C.d9d,C.d9e,C.da7,C.d92,C.d98,C.d9H,C.d9I,C.d9J,C.daa,C.dav,C.dab,C.d9R,C.d9l,C.d8X,C.d8R,C.d9X,C.daA,C.daC,C.daD,C.d8N,C.da3,C.d8Y,C.daq,C.dar,C.day,C.da4,C.d9a,C.dai,C.daj,C.dak,C.dal,C.dan,C.dwl,C.dwp,C.dwf,C.dwo,C.dwn,C.dw8,C.dw5,C.dwc,C.dwb])
v(A.Q,[C.Hn,C.ayK,C.ij,C.rq,C.iS,C.DJ,C.a7Y,C.Ay])
v(A.cK,[C.dCh,C.bWM,C.dtm,C.dtl,C.duV,C.dNQ,C.c2C,C.dvf,C.c9_,C.cjD,C.cjE,C.dBB,C.d9s,C.daI,C.dae,C.dad,C.d9M,C.d9L,C.d8V,C.d8U,C.d8T,C.d8S,C.dag,C.daf,C.d9P,C.d9O,C.daz,C.da5,C.dao,C.dwd,C.dw9,C.dw6,C.dw4,C.dw7])
v(A.a_,[C.asC,C.aJp,C.aiv,C.a1l])
v(A.ck,[C.dzG,C.dEi,C.dEh,C.dFR,C.c8W,C.c8X,C.c8Y,C.c8Z,C.cjC,C.cjB,C.dG0,C.dG1,C.dGk,C.dG7,C.d9z,C.d9A,C.d9q,C.d9r,C.d9t,C.d9f,C.da8,C.d8Z,C.d9_,C.d90,C.d91,C.d93,C.d94,C.d95,C.d96,C.d97,C.daF,C.daG,C.daH,C.das,C.dat,C.dau,C.d99,C.d9G,C.d9p,C.da9,C.daw,C.dac,C.d9g,C.d9h,C.d9i,C.d9j,C.d9k,C.d9m,C.d9o,C.d9n,C.d9K,C.d8W,C.d8Q,C.d8P,C.d9Z,C.d9Y,C.d9U,C.d9Q,C.d9N,C.d9F,C.d9E,C.daB,C.daE,C.d8M,C.d8L,C.d8O,C.d9D,C.dax,C.da6,C.da2,C.da1,C.da_,C.da0,C.d9c,C.d9b,C.dam,C.dap,C.dah,C.d9V,C.d9W,C.dw2,C.dw0,C.dwq,C.dwr,C.dws,C.dw1,C.dwe,C.dwg,C.dwk,C.dwh,C.dwi,C.dwj,C.dwt,C.dwu,C.dwv,C.dww,C.dwx,C.dwm,C.dwa,C.dw3])
v(A.X,[C.af7,C.ane,C.a_w,C.ahc,C.Ky,C.Ll])
v(A.a7,[C.aol,C.apF,C.apL,C.ahd,C.amF,C.ao0])
u(C.aH4,C.aol)
u(C.aV0,C.apF)
u(C.aVB,C.apL)
v(A.kr,[C.aOa,C.aKj,C.aSM,C.aW2])
u(C.aRx,A.fQ)
u(C.aBA,C.aRx)
u(C.axj,A.cP)
u(C.ahX,A.wl)
u(C.aDs,A.jN)
u(C.aT6,A.qH)
w(C.aol,A.er)
w(C.apF,A.er)
w(C.apL,A.er)
w(C.aRx,A.bE)})()
A.bF(b.typeUniverse,JSON.parse('{"asC":{"a_":[],"m":[]},"af7":{"X":[],"m":[]},"ane":{"X":[],"m":[]},"a_w":{"X":[],"m":[]},"ahc":{"X":[],"m":[]},"Ll":{"X":[],"m":[]},"aH4":{"a7":["af7"]},"aV0":{"a7":["ane"]},"aVB":{"a7":["a_w"]},"aOa":{"b7":[]},"aKj":{"b7":[]},"aSM":{"b7":[]},"aJp":{"a_":[],"m":[]},"aW2":{"b7":[]},"ahd":{"a7":["ahc"]},"aiv":{"a_":[],"m":[]},"Ay":{"bw":[]},"Ky":{"X":[],"m":[]},"amF":{"a7":["Ky"]},"a1l":{"a_":[],"m":[]},"ao0":{"a7":["Ll"]},"aBA":{"fQ":[],"bE":["fQ","ta"],"aw":[],"c6":[],"bE.1":"ta","bE.0":"fQ"},"axj":{"cP":[],"c_":[],"m":[]},"ahX":{"av":[],"cR":["av"],"aw":[],"c6":[]},"aDs":{"jN":[],"c_":[],"m":[]},"aT6":{"dJ":[],"dw":[],"D":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.K
return{c:w("f4<F?>"),l:w("a3<c,c>"),M:w("c5<c>"),D:w("Ag"),x:w("kM"),h:w("dw"),E:w("a7Y"),eS:w("iJ<a7<X>>"),L:w("ij"),I:w("q<rq>"),gF:w("q<Hn>"),V:w("q<bv>"),W:w("q<F>"),cY:w("q<a9<L<iS>>>"),G:w("q<a9<Q?>>"),fG:w("q<a9<~>>"),o:w("q<iJ<a7<X>>>"),R:w("q<fM>"),A:w("q<ij>"),F:w("q<DJ>"),ef:w("q<L<+(c,o,A,U)>>"),t:w("q<V<c,@>>"),gr:w("q<fk>"),J:w("q<+(c,c)>"),ek:w("q<+(o,c)>"),ar:w("q<+(o,Bv)>"),gP:w("q<+(o,oZ)>"),u:w("q<+(c?,rq?)>"),cA:w("q<+(c,o,A,U)>"),dP:w("q<+(c,o,A,o)>"),T:w("q<+(c,c,c,F,af)>"),hc:w("q<+altura,coluna,pagina,x,yTopo(U,o,o,U,U)>"),g5:w("q<eI>"),s:w("q<c>"),fA:w("q<es>"),Z:w("q<Bv>"),_:w("q<oZ>"),B:w("q<iS>"),p:w("q<m>"),fH:w("q<pX>"),f7:w("q<A>"),n:w("q<U>"),X:w("q<o>"),d4:w("q<c?>"),C:w("c8<a7<X>>"),fj:w("L<lt>"),Q:w("L<rq>"),a:w("L<ij>"),fO:w("L<V<c,@>>"),dy:w("L<c>"),v:w("L<iS>"),j:w("L<@>"),e1:w("aU<c,@>"),aw:w("aU<c,V<c,@>>"),dr:w("aU<c,+(c,c,F,af)>"),P:w("V<c,@>"),f:w("V<@,@>"),b:w("V<c,V<c,@>>"),e:w("ab<c,c>"),cM:w("ab<o,c>"),bY:w("ab<+(o,c),c>"),w:w("d5"),d:w("bH"),K:w("Q"),fu:w("fQ"),r:w("wp"),y:w("ta"),g:w("wq"),N:w("c"),dJ:w("aZ<v>"),Y:w("aZ<U>"),O:w("z<c>"),ac:w("z<o>"),m:w("iS"),cc:w("R<c>"),cb:w("R<iS>"),eJ:w("e2<c>"),cQ:w("ahX"),q:w("fl"),cJ:w("A"),i:w("U"),z:w("@"),S:w("o"),cK:w("Q?"),k:w("fQ?(fQ)"),U:w("iS?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.VB=new A.f_(0.5,0)
D.aAU=new A.f4(G.jH,A.K("f4<F>"))
D.aAV=new A.f4(G.jH,x.c)
D.aAX=new A.f4(B.bS,x.c)
D.aGf=new A.ay(B.aB,B.eJ,B.eJ,B.eJ)
D.aGr=new A.ay(B.aB,B.aB,B.pu,B.pu)
D.aGt=new A.ay(B.kR,B.kR,B.aB,B.aB)
D.W4=new A.as(O.j8,1,B.D,-1)
D.d3=new A.F(1,0,0.3568627450980392,1,B.q)
D.aGP=new A.as(D.d3,1.4,B.D,-1)
D.de=new A.F(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.q)
D.aGR=new A.as(D.de,1.4,B.D,-1)
D.Kd=new A.aC(26,26,36,36)
D.aHh=new A.aC(0,340,0,1/0)
D.aHi=new A.aC(36,36,36,36)
D.Wi=new A.aC(0,1400,0,1/0)
D.aHY=new A.aC(30,1/0,30,1/0)
D.aTe=new A.F(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.q)
D.aI5=new A.u(D.aTe,null,null,B.f3,null,null,B.k)
D.aVa=new A.F(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.q)
D.aIV=new A.u(D.aVa,null,I.Wd,null,null,null,B.k)
D.aJ3=new A.u(B.f,null,null,null,null,null,B.k)
D.aJ6=new A.u(B.y,null,U.tz,B.jD,null,null,B.k)
D.WE=new A.u(B.bS,null,null,null,null,null,B.af)
D.arb=new A.ap(30,30)
D.aGm=new A.ay(D.arb,D.arb,B.aB,B.aB)
D.aJs=new A.u(B.y,null,U.tz,D.aGm,null,null,B.k)
D.aGQ=new A.as(D.d3,2,B.D,-1)
D.aH9=new A.bq(D.aGQ,B.A,B.A,B.A)
D.aJN=new A.u(B.f,null,D.aH9,B.jD,null,null,B.k)
D.aRw=new A.F(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.q)
D.aRI=new A.F(1,0.8627450980392157,0.9137254901960784,1,B.q)
D.aRR=new A.F(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.q)
D.aSb=new A.F(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.q)
D.aSt=new A.F(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.q)
D.aSR=new A.F(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.q)
D.aT2=new A.F(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.q)
D.aTb=new A.F(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.q)
D.aTF=new A.F(1,0.9176470588235294,0.9450980392156862,1,B.q)
D.Yv=new A.F(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.q)
D.aU5=new A.F(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.q)
D.aUc=new A.F(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.q)
D.aUs=new A.F(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.q)
D.aV2=new A.F(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.q)
D.aVY=new A.F(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.q)
D.aWl=new A.F(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.q)
D.aSo=new A.F(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.q)
D.aWV=new A.fX(D.aSo,!0,null,null)
D.aQG=new A.hJ(3,null,null,null,null,B.bS,null,null,null,null)
D.dNU=new A.aa(62,62,D.aQG,null)
D.fkP=new C.a1l("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fkO=new C.a1l("Estruturando t\xf3picos e conex\xf5es...",null)
D.fkQ=new C.a1l("Renderizando material visual...",null)
D.cgW=w([D.dNU,B.bK,D.fkP,D.fkO,D.fkQ],x.p)
D.aXD=new A.ea(B.B,B.d,B.E,B.j,null,B.i,null,0,D.cgW,null)
D.aWq=new A.F(1,0.8431372549019608,0.8941176470588236,1,B.q)
D.b0u=new A.hV(null,null,null,null,D.aWq,null)
D.b12=new A.b2(16e6)
D.b15=new A.b2(175e4)
D.b1v=new A.b2(68e4)
D.b1w=new A.b2(76e5)
D.b1P=new A.O(0,0,0,9)
D.b20=new A.O(0,17,0,17)
D.b2Y=new A.O(15,14,15,14)
D.b3i=new A.O(16,13,16,13)
D.b3r=new A.O(16,18,16,14)
D.b3t=new A.O(16,18,16,40)
D.b3Z=new A.O(18,14,10,6)
D.b42=new A.O(18,16,10,16)
D.b47=new A.O(18,4,18,32)
D.b48=new A.O(18,6,18,10)
D.b4L=new A.O(22,10,22,26)
D.b4N=new A.O(22,14,22,26)
D.b5j=new A.O(2,14,2,10)
D.b5l=new A.O(2,7,2,7)
D.b5F=new A.O(7,5,7,5)
D.b5G=new A.O(7,7,7,7)
D.b5R=new A.O(8,9,8,9)
D.dXA=new A.t(!0,D.de,null,null,null,null,12.5,B.p,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eml=new A.E("Cena ilustrativa do mapa",null,D.dXA,null,null,null,null,null,null,null,null)
D.b6n=new A.aO(1,B.P,D.eml,null)
D.e86=new A.E("Escolha o Formato Visual",null,B.it,null,null,null,null,null,null,null,null)
D.b76=new A.aO(1,B.P,D.e86,null)
D.e41=new A.t(!0,B.ey,null,"PlayfairDisplay",null,null,12,null,B.bA,null,null,null,1.25,null,null,null,null,null,null,null,null,null,Z.Ph,null,null,null)
D.eiL=new A.E("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.e41,null,null,null,null,null,null,null,null)
D.b7j=new A.aO(1,B.P,D.eiL,null)
D.elP=new A.E("Mapas, em segundos",null,Q.dI,null,null,null,B.w,null,2,null,null)
D.egz=new A.E("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,A0.Uj,null,null,null,B.w,null,2,null,null)
D.caL=w([D.elP,B.aF,D.egz],x.p)
D.aXJ=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.caL,null)
D.b7T=new A.aO(1,B.P,D.aXJ,null)
D.abF=w([],x.F)
D.blj=new C.a7Y(B.t,B.t,T.vH,B.t,D.abF)
D.blk=new C.Ay("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bll=new C.Ay("A fun\xe7\xe3o respondeu sem o mapa.")
D.blm=new C.Ay("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bln=new C.Ay("Entre na sua conta para gerar este mapa.")
D.bml=new A.af(58245,"MaterialIcons",!0)
D.a30=new A.a4(B.bX,18,D.d3,null,null,null)
D.bpL=new A.a4(B.cd,34,B.du,null,null,null)
D.bni=new A.af(61585,"MaterialIcons",!1)
D.bqD=new A.a4(D.bni,26,B.a2,null,null,null)
D.brg=new A.a4(B.fu,27,B.du,null,null,null)
D.bs2=new A.a4(B.cX,16,B.du,null,null,null)
D.aS1=new A.F(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.q)
D.a3t=new A.a4(Ag.md,44,D.aS1,null,null,null)
D.boB=new A.af(983516,"MaterialIcons",!1)
D.btv=new A.a4(D.boB,20,null,null,null,null)
D.buh=new A.a4(B.h5,29,B.du,null,null,null)
D.buE=new A.a4(Ag.md,17,D.d3,null,null,null)
D.buN=new A.a4(B.ib,18,X.ou,null,null,null)
D.bvo=new A.a4(Bj.yE,null,null,null,null,null)
D.bvH=new A.a4(B.aK,18,B.du,null,null,null)
D.bod=new A.af(62575,"MaterialIcons",!0)
D.bvL=new A.a4(D.bod,18,null,null,null,null)
D.bvY=new A.a4(Ac.a2M,20,null,null,null,null)
D.bw8=new A.a4(B.bX,15,D.d3,null,null,null)
D.bxa=new A.a4(Ac.a2N,20,null,null,null,null)
D.aRS=new A.F(1,1,0.8823529411764706,0.30196078431372547,B.q)
D.cmK=w([D.aRS,G.jH],x.W)
D.bXk=new A.aY(B.aN,B.b2,B.Q,D.cmK,null,null)
D.aW3=new A.F(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.q)
D.aUq=new A.F(1,0.11372549019607843,0.06274509803921569,0.2,B.q)
D.cf_=w([D.aW3,D.aUq],x.W)
D.bXp=new A.aY(B.aN,B.b2,B.Q,D.cf_,null,null)
D.cGi=w([B.du,B.Cn,Aq.Ln],x.W)
D.bYA=new A.aY(B.aR,B.b4,B.Q,D.cGi,null,null)
D.aS_=new A.F(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.q)
D.aKO=new A.bv(0,B.ap,D.aS_,B.fP,20)
D.c0j=w([D.aKO],x.V)
D.dCz=new A.aG("constituicoes",B.fs,B.aj)
D.dBy=new A.aG("codigos",B.kB,B.d7)
D.dBN=new A.aG("estatutos",B.bU,B.ai)
D.dBP=new A.aG("leis_penais",B.eA,B.cu)
D.dAa=new A.aG("sumulas",B.dq,B.cG)
D.dAz=new A.aG("oab",B.ck,B.h_)
D.dCR=new A.aG("ordinarias",B.ft,B.oD)
D.dC4=new A.aG("complementares",B.cW,B.f5)
D.dCo=new A.aG("decretos",B.Od,B.jG)
D.dzY=new A.aG("decretos_leis",B.kC,B.f6)
D.dzM=new A.aG("leis_especiais",B.dR,B.cm)
D.c12=w([D.dCz,D.dBy,D.dBN,D.dBP,D.dAa,D.dAz,D.dCR,D.dC4,D.dCo,D.dzY,D.dzM],A.K("q<+(c,af,F)>"))
D.dEc=new A.dC(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bS,B.fu])
D.dEk=new A.dC(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ai,A_.ji])
D.dEo=new A.dC(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bu,B.ib])
D.dEI=new A.dC(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cG,B.fM])
D.cbM=w([D.dEc,D.dEk,D.dEo,D.dEI],x.T)
D.Fk=w([B.bS,Bz.cp,B.ai,B.bu,B.h_,B.jG,B.f6,B.cG],x.W)
D.dwB=new A.Y("Direito Penal","Crime, pena, tipicidade")
D.dva=new A.Y("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dtT=new A.Y("Direito Constitucional","CF/88, direitos fundamentais")
D.dxv=new A.Y("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dv9=new A.Y("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.duc=new A.Y("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dyM=new A.Y("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dxG=new A.Y("Direito do Trabalho","CLT, contrato de trabalho")
D.dyr=new A.Y("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.duh=new A.Y("Direito do Consumidor","CDC, responsabilidade")
D.dtx=new A.Y("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dwF=new A.Y("Direito Ambiental","Licenciamento, crimes ambientais")
D.duY=new A.Y("Direito Eleitoral","Elegibilidade, propaganda")
D.duj=new A.Y("Direito Internacional","Tratados, migra\xe7\xe3o")
D.dts=new A.Y("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dzv=new A.Y("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cg0=w([D.dwB,D.dva,D.dtT,D.dxv,D.dv9,D.duc,D.dyM,D.dxG,D.dyr,D.duh,D.dtx,D.dwF,D.duY,D.duj,D.dts,D.dzv],x.J)
D.dAP=new A.aG("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dBD=new A.aG("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dBu=new A.aG("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dAH=new A.aG("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dB2=new A.aG("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dAQ=new A.aG("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dAq=new A.aG("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dBQ=new A.aG("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cj1=w([D.dAP,D.dBD,D.dBu,D.dAH,D.dB2,D.dAQ,D.dAq,D.dBQ],A.K("q<+(c,c,c)>"))
D.cmk=w([". ","; ",": "],x.s)
D.dEj=new A.dC(["JUSTI\xc7A",0.04,0,11,B.du])
D.dEq=new A.dC(["LEI",0.78,0.14,10,G.jH])
D.dE7=new A.dC(["ARTIGO",0.58,0.28,9.5,B.f])
D.dER=new A.dC(["DOUTRINA",0.1,0.42,9.5,B.du])
D.dEe=new A.dC(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dE6=new A.dC(["CONSTITUI\xc7\xc3O",0.06,0.7,9,G.jH])
D.dEp=new A.dC(["DIREITO",0.72,0.82,10.5,B.du])
D.dEH=new A.dC(["PROCESSO",0.34,0.92,9.5,B.f])
D.coc=w([D.dEj,D.dEq,D.dE7,D.dER,D.dEe,D.dE6,D.dEp,D.dEH],A.K("q<+(c,U,U,U,F)>"))
D.cqY=w([0,0.5],x.n)
D.vt=w([],x.I)
D.abE=w([],x.A)
D.yZ=w([],x.Z)
D.FE=w([],x._)
D.FG=w([],x.B)
D.cLF=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.d6b={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.arp=new A.d0(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.du,B.fu])
D.dDr=new A.d0(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bS,A_.ji])
D.dDJ=new A.d0(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.du,B.ib])
D.dE_=new A.d0(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bS,B.fM])
D.pq=new A.a3(D.d6b,[D.arp,D.dDr,D.dDJ,D.dE_],A.K("a3<c,+(c,c,F,af)>"))
D.d6J={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cUR=new A.a3(D.d6J,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.d6q={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.GE=new A.a3(D.d6q,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cYI=new A.a3(B.cO,[],A.K("a3<c,iS>"))
D.alC={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.cZq=new A.a3(D.alC,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.al8=new A.a3(D.alC,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.d7s={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.cZZ=new A.a3(D.d7s,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.dbP=new A.v(0,0.04)
D.bwh=new A.a4(Bf.yu,6,D.d3,null,null,null)
D.ddP=new A.C(A9.iH,D.bwh,null)
D.b2g=new A.O(0,70,0,70)
D.aQt=new A.hJ(null,null,null,null,null,B.bS,null,null,null,null)
D.Xz=new A.cV(B.x,null,null,D.aQt,null)
D.deb=new A.C(D.b2g,D.Xz,null)
D.bvb=new A.a4(Bn.qU,24,D.de,null,null,null)
D.RC=new A.C(AT.Mv,D.bvb,null)
D.b1R=new A.O(0,0,2,0)
D.bq5=new A.a4(A2.e8,20,B.du,null,null,null)
D.df7=new A.C(D.b1R,D.bq5,null)
D.b5z=new A.O(6,0,0,0)
D.dWe=new A.t(!0,W.bB,null,null,null,null,8.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awX=new A.E("PRONTO",null,D.dWe,null,null,null,null,null,null,null,null)
D.dfs=new A.C(D.b5z,D.awX,null)
D.bs9=new A.a4(B.ib,27,B.bS,null,null,null)
D.dfy=new A.C(A9.iH,D.bs9,null)
D.chG=w([B.qq,B.u4,B.K],x.W)
D.bYv=new A.aY(B.a8,B.aD,B.Q,D.chG,B.dF,null)
D.aJM=new A.u(null,null,null,null,null,D.bYv,B.k)
D.b_6=new A.co(D.aJM,B.aH,null,null)
D.dri=new A.e0(0,0,0,0,null,null,D.b_6,null)
D.fmF=new C.ane(null)
D.f9Y=new A.z("mapas-termos-juridicos-subindo",x.O)
D.drp=new A.e0(0,0,0,0,null,null,D.fmF,D.f9Y)
D.aLc=new A.pg(!1,!1,B.bS,!1,90,!0,!0,null)
D.dFJ=new A.dM(D.aLc,null)
D.drR=new A.e0(0,0,0,0,null,null,D.dFJ,null)
D.buL=new A.a4(G.bms,11,D.de,null,null,null)
D.e4d=new A.t(!0,D.de,null,null,null,null,10.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef5=new A.E("Aten\xe7\xe3o!",null,D.e4d,null,null,null,null,null,null,null,null)
D.ckB=w([D.buL,Bh.SW,D.ef5],x.p)
D.dHS=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.ckB,null)
D.d7b={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dK4=new A.c5(D.d7b,4,x.M)
D.d8L={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dKF=new A.c5(D.d8L,9,x.M)
D.d6p={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dLa=new A.c5(D.d6p,9,x.M)
D.SS=new A.ao(0,52)
D.dNj=new A.ao(76,48)
D.dfb=new A.C(AL.oS,D.Xz,null)
D.dOL=new F.da(D.dfb,null)
D.dOP=new F.da(AJ.A3,null)
D.ebr=new A.E("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dOZ=new A.eg(D.ebr,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eeX=new A.E("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dP3=new A.eg(D.eeX,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dUh=new A.t(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVF=new A.t(!0,B.f,null,null,null,null,13.5,B.p,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWl=new A.t(!0,B.eU,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWE=new A.t(!0,D.d3,null,null,null,null,22,B.an,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Li=new A.F(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.q)
D.avk=new A.t(!0,D.Li,null,null,null,null,13,B.p,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dX2=new A.t(!0,B.f,null,null,null,null,13.5,B.Y,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,Z.Ph,null,null,null)
D.dXv=new A.t(!0,B.y,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYk=new A.t(!0,D.de,null,null,null,null,13.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYY=new A.t(!0,D.de,null,null,null,null,16,B.an,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZU=new A.t(!0,B.y,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_u=new A.t(!0,D.de,null,null,null,null,19,B.an,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_C=new A.t(!0,B.f,null,null,null,null,17,B.an,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_U=new A.t(!0,D.de,null,null,null,null,14,B.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avR=new A.t(!0,D.d3,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0a=new A.t(!0,D.d3,null,null,null,null,13,B.p,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avZ=new A.t(!0,D.de,null,null,null,null,12,B.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1b=new A.t(!0,B.f,null,null,null,null,13.5,B.p,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1k=new A.t(!0,D.Li,null,null,null,null,13.5,B.p,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw7=new A.t(!0,B.j6,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1A=new A.t(!0,B.f,null,null,null,null,15,B.p,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1X=new A.t(!0,null,null,null,null,null,13.5,B.p,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e26=new A.t(!0,B.y,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e27=new A.t(!0,X.ou,null,null,null,null,10,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2z=new A.t(!0,B.du,null,null,null,null,12,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3p=new A.t(!0,B.j6,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3L=new A.t(!0,B.f,null,null,null,null,12.5,B.p,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4x=new A.t(!0,D.de,null,null,null,null,12.5,B.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4H=new A.t(!0,B.y,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e59=new A.t(!0,D.d3,null,null,null,null,26,B.e7,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awJ=new A.t(!0,D.de,null,null,null,null,11.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5p=new A.t(!0,D.de,null,null,null,null,11.5,B.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5t=new A.t(!0,X.ou,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5w=new A.t(!0,D.Li,null,null,null,null,12.5,B.p,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5E=new A.t(!0,B.y,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e64=new A.t(!0,B.f,null,null,null,null,16,B.p,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.vC,null,null,null)
D.e6e=new A.t(!0,D.de,null,null,null,null,13,null,B.bA,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6p=new A.t(!0,D.d3,null,null,null,null,26,B.e7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUw=new A.F(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.q)
D.e6A=new A.t(!0,D.aUw,null,null,null,null,9,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9W=new A.E("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,L.TY,null,null,null,null,null,null,null,null)
D.eef=new A.E("Mapas, em segundos",null,A0.U_,B.I,null,null,B.w,null,2,null,null)
D.eeD=new A.E("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,At.IS,B.I,null,null,null,null,null,null,null)
D.efO=new A.E("Sim",null,B.k1,null,null,null,null,null,null,null,null)
D.e_q=new A.t(!0,B.a2,null,null,null,null,12,B.Y,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg0=new A.E("Outros formatos",null,D.e_q,null,null,null,null,null,null,null,null)
D.e0I=new A.t(!0,B.a2,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehf=new A.E("QUANDO USAR",null,D.e0I,null,null,null,null,null,null,null,null)
D.ehU=new A.E("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dZO=new A.t(!0,W.bB,null,null,null,null,9,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiG=new A.E("PRONTO",null,D.dZO,null,null,null,null,null,null,null,null)
D.ejk=new A.E("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.e3Y=new A.t(!0,B.f,null,null,null,null,20,B.an,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekA=new A.E("Guia de Esbo\xe7os Visuais",null,D.e3Y,null,null,null,null,null,null,null,null)
D.em8=new A.E("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.aw7,null,null,null,null,null,null,null,null)
D.en5=new A.E("Mapas Mentais Premium",null,V.cI,null,null,null,null,null,null,null,null)
D.enI=new A.E("N\xe3o",null,B.bh,null,null,null,null,null,null,null,null)
D.f3T=new A.z("mapas-atalhos-fora-capa",x.O)
D.f3V=new A.z("mapas-artigos-mostrar-mais",x.O)
D.ayx=new A.z("player-narracao-alternar",x.O)
D.f5e=new A.z("moldura-foto-mapa",x.O)
D.f5u=new A.z("mapas-concluir",x.O)
D.f69=new A.z("selo-personagem-mapa",x.O)
D.f6e=new A.z("copiar-mapa-topo",x.O)
D.f6u=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.f6v=new A.z("mapas-capa",x.O)
D.f6U=new A.z("mapas-capa-quantidade",x.O)
D.ayD=new A.z("personagem-mapa-sem-imagem",x.O)
D.f7g=new A.z("mapas-lei-progresso-rotulo",x.O)
D.f80=new A.z("resumo-mapa-uma-linha",x.O)
D.f8Y=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.f94=new A.z("imagem-personagem-mapa",x.O)
D.f9Z=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fa8=new A.z("fechar-detalhe-ramo",x.O)
D.fbB=new A.z("player-narracao-mapa",x.O)
D.fcb=new A.z("mapas-explorar-fechar",x.O)
D.fcM=new A.z("folha-mapa-pdf-v2",x.O)
D.fcP=new A.z("menu-flutuante-mapa",x.O)
D.fdc=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.dTZ=A.H(x.N,x.Q)
$.dU6=A.H(x.N,A.K("a9<L<rq>>"))
$.dC_=null
$.e8N=A.H(x.N,A.K("a9<iS?>"))})()};
(a=>{a["+ssnK95k9i1O78U4w6Tht/D/Bps="]=a.current})($__dart_deferred_initializers__);