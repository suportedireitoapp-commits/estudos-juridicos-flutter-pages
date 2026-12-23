((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={
P4(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
aPK(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return B.bD
w=J.hy(v,x.f)
w=A.eN(w,new C.d4b(),w.$ti.i("D.E"),x.P)
w=A.B(w,A.G(w).i("D.E"))
return w},
dlR(d){var w
if(!x.j.b(d))return B.t
w=J.br(d,C.e9k(),x.N).bC(0,new C.d5W())
w=A.B(w,w.$ti.i("D.E"))
return w},
dAT(d){var w,v,u,t,s=A.ax(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.I)(d),++v){u=B.b.u(d[v])
if(u.length===0)continue
t=A.P("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.u(A.a6(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
ajt(d,e,f){var w=x.N,v=x.z
return A.W(["titulo",d,"palavra_chave",C.Ph(A.W(["titulo",d],w,v)),"resumo",f,"itens",C.dAT(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dl3(d){var w=C.P4(J.w(d,"titulo")),v=A.P("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.u(A.a6(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
dBr(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aPK(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aX(c8,new C.d74()))return c9
w=A.R(c8)
v=new A.a1(c8,new C.d75(),w.i("a1<1,e>")).bC(0,new C.d76())
u=A.B(v,v.$ti.i("D.E"))
v=w.i("et<1,e>")
t=v.i("T<D.E>")
s=A.B(new A.T(new A.et(new A.T(c8,new C.d77(),w.i("T<1>")),new C.d78(),v),new C.d79(),t),t.i("D.E"))
r=B.b.u(B.c.gN(C.P4(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.P4(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.O(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aPK(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.I)(m),++k){j=m[k]
i=J.O(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.u(J.a0(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.u(J.a0(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.u(J.a0(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.P("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a4(h," \u2014 "))}if(n.length!==0)p.push(C.ajt("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.O(d)
a1=C.P4(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aPK(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.I)(l),++k){a2=l[k]
h=J.O(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.u(J.a0(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.u(J.a0(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.u(J.a0(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.u(J.a0(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a4(h," "))}a8=C.P4(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.ajt("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aPK(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.I)(t),++k){b1=t[k]
l=J.O(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.u(J.a0(i))
if(f==null)f=""
b2=C.dlR(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.u(J.a0(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a4(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a4(i," "))}if(b0.length!==0)p.push(C.ajt(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a4(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.ajt(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.I)(c8),++k){b7=c8[k]
m=J.O(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.u(J.a0(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.u(J.a0(l))
if(l==null)l=""
i=A.P("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.u(A.a6(l.toLowerCase(),i," "))
if(!A.f4(b8,"nao confunda",0))l=A.f4(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.dlR(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.I)(m),++b9){c0=m[b9]
c1=B.b.cC(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.u(B.b.Y(c0,0,c1)))}}t=C.dAT(b6)
c2=A.c3(t,0,A.cF(8,"count",x.S),A.R(t).c).bz(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.I)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.ajt("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a4(s," \u2192 ")+".")
for(t=B.c.gP(c8),m=new A.jn(t,new C.d7a());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.u(J.a0(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aX(u,new C.d7b()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aX(u,new C.d7c()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.nX(c8,C.e9j())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.ajt("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c5(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
ecR(d){var w,v,u,t,s,r
for(w=C.aPK(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=J.O(s)
u+=1+C.dlR(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.u(J.a0(r))
if((r==null?"":r).length!==0)++u}return u},
d4b:function d4b(){},
d5W:function d5W(){},
d74:function d74(){},
d75:function d75(){},
d76:function d76(){},
d77:function d77(){},
d78:function d78(){},
d79:function d79(){},
d7a:function d7a(){},
d7b:function d7b(){},
d7c:function d7c(){},
dm1(d,e){var w,v=B.b.cC(d,"#tema-")
if(v<0)return null
w=B.b.u(B.b.aM(d,v+6))
if(w.length===0)return null
return A.pK("mapas/narracao/"+w+"-b"+B.b.aT(B.m.n(e+1),2,"0")+".mp3")},
e3y(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
dzL(d){var w=A.P("\\s+",!0,!1,!1,!1),v=B.b.u(A.a6(d,w," "))
if(v.length===0)return""
v=A.a6(v,"\xa7","par\xe1grafo ")
v=A.a6(v,"\u203a",", ")
w=A.P("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
e30(d){var w=new A.iP(d)
return w.cO(w,0,new C.d5w())},
dZp(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a_(Math.abs(f),8)]},
e3x(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a_(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a_(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a_(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a_(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a_(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a_(Math.abs(f+e*3),8)]},
e1v(d,e,f){var w,v,u=C.dzL(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a_(Math.abs(f+e*5),8)]
v=B.b.cU(w,":")?u:u[0].toLowerCase()+B.b.aM(u,1)
return w+" "+v},
e2q(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a_(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a_(Math.abs(f+e*13),5)]},
e0b(d,e,f){var w=new A.T(e,new C.d2J(),A.R(e).i("T<1>")).a4(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a_(Math.abs(f),4)]},
e9E(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.u(B.b.cF(a9,A.P("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.a1(A.a(a6.split("\n"),a3),new C.dch(),x.e).bC(0,new C.dci()),a5=A.B(a4,a4.$ti.i("D.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.c3(a5,1,a0,A.R(a5).c).a4(0,", "):B.c.gN(a5)
v=C.e30(a2)
C.dZp(a2,w,v)
u=A.a([new C.DW(-1,"Abertura",C.dm1(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.x(J.w(a8[t],"narrar"),!1)&&!J.x(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.O(o)
m=n.h(o,a1)
l=m==null?a0:B.b.u(J.a0(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.br(k,C.e9l(),q).bC(0,new C.dcj())
j=A.B(m,m.$ti.i("D.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.u(J.a0(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.u(J.a0(n))
g=n==null?"":n}else g=a0
f=A.a([C.e3x(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.e1v(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a_(Math.abs(v+p*7),6)]+" "+C.dzL(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a_(Math.abs(v+p*11),8)])
f.push(C.e2q(g,p,v))
new A.T(f,new C.dck(),s).a4(0," ")
u.push(new C.DW(t,l,C.dm1(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.I)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.u(J.a0(q))
a3.push(q==null?"":q)}C.e0b(a2,a3,v)
u.push(new C.DW(s,"Fechamento",C.dm1(a7,a4.length)))
return u},
DW:function DW(d,e,f){this.a=d
this.b=e
this.d=f},
d5w:function d5w(){},
d2J:function d2J(){},
dch:function dch(){},
dci:function dci(){},
dcj:function dcj(){},
dck:function dck(){},
arC:function arC(d){this.a=d
this.b=0},
alG:function alG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dB8(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
dBN(d){var w=new A.a1(A.a(d.toLowerCase().split(""),x.s),new C.d92(),x.e).hO(0),v=A.P("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.u(A.a6(w,v," "))},
e26(d,e){var w=new C.d57(),v=x.s,u=new A.a1(A.a(e.split(" "),v),w,x.e).ds(0)
return B.c.cB(A.a(d.split(" "),v),new C.d56(u,w))},
Ph(d){var w=J.O(d),v=C.dB8(w.h(d,"titulo")),u=A.P(", parte \\d+$",!0,!1,!1,!1),t=C.dBN(B.b.u(A.a6(v,u,""))),s=D.csY.h(0,t),r=C.dB8(w.h(d,"palavra_chave")),q=C.dBN(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.e26(q,t)
if(w)return r
if(s!=null)return s
return""},
d92:function d92(){},
d57:function d57(){},
d56:function d56(d,e){this.a=d
this.b=e},
e53(d){var w,v,u,t=D.csw.h(0,d)
if(t!=null)return t
w=A.P("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bJ(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a6(v,"_","-")+".jpg"},
dfj(d){var w=C.e53(d)
return w==null?null:A.pK(w)},
ebO(d,e){var w,v,u=B.b.u(e)
if(u.length!==0)return u
w=D.ag1.h(0,d)
if(w!=null)return w
v=A.P("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bJ(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a6(u,"_","-").toUpperCase()},
e6B(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aHB(r,q)}if(u===218)return p
w+=2+s}return p},
dlr(d){var w,v=A.a6(d,"\u203a",">")
v=A.a6(v,"\xb7","-")
v=A.a6(v,"\u2014","-")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u2192","->")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.P("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
YH(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dlr(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=B.b.ey(B.b.u(w[u]),A.P("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
e03(d){var w=C.dlr(d)
w=A.a6(w,"\\","\\\\")
w=A.a6(w,"(","\\(")
return A.a6(w,")","\\)")},
e8U(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dbJ(e),a0=new C.dbQ(),a1=new C.dbL(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.ap(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a6(v,"\n"," - "),14,!0,14,64)
u=new C.dbN(a0,d,new C.dbO(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.R(t).i("T<1>")
q=A.B(new A.T(t,new C.dbK(a0),s),s.i("D.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.w(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.l(a0.$1(J.w(q[p],"titulo"))):t+". "+o+" - "+A.l(a0.$1(J.w(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.w(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.O(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.O(k)
d.$5("Decisao "+p+": "+A.l(a0.$1(s.h(k,"pergunta"))),13,!0,14,70)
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
e7C(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.d72.k(0,a7))return C.e0s(a5,a6,a7,a8,a9,b0)
w=C.e8U(a5,a6,a7,a9,b0)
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
t.push(new A.dP([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.a1(s,new C.daF(),x.cM).a4(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.eg("")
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
d=C.dlr(o)
d=A.a6(d,"\\","\\\\")
d=A.a6(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a6(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.iT.bV(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.Wp($.Ih())
a1=new C.daG(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.I)(a2),++q)a1.$1(B.b.aT(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.z7()},
e0s(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.d3o(),g2=new C.d3e(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.ag(g2.$1("cards")),u=new A.jn(v,new C.d38(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.O(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.ap(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.l(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.W(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.W(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.ap(g2.$1(f2));m=l){l=m+1
t.push(A.W(["titulo","Decisao "+l+": "+A.l(g1.$1(J.w(J.w(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.l(g1.$1(J.w(J.w(g2.$1(f2),m),"seSim"))),"Se nao: "+A.l(g1.$1(J.w(J.w(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.w(J.w(g2.$1(f2),m),"base"))],v,u))}t.push(A.W(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.ap(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.ap(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.e6B(g6)
g=!v&&h!=null&&C.dfj(j)!=null
f=new C.d3g()
e=new C.d3m(f)
d=new C.d3j(f)
a0=new C.d37(f)
a1=new A.eg("")
v="1 1 1 rg 0 0 "+A.l(f.$1(842))+" "+A.l(f.$1(595))+" re f\n"
a1.a=v
v+=A.l(d.$5(44,543,118,20,f3))+"\n"
a1.a=v
a1.a=v+(A.l(e.$6(g5.toUpperCase(),56,550,10,!0,f4))+"\n")
g0.a=a1
v=x.s
a2=A.a(k.split("\n"),v)
u=g0.a
t=A.l(d.$5(44,473,330,46,f5))+"\n"
u.a+=t
t=g0.a
u=A.l(e.$6(B.c.gN(a2),64,487,24,!0,f4))+"\n"
t.a+=u
if(a2.length>1){u=g0.a
t=A.l(e.$6(A.c3(a2,1,null,x.N).a4(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.l(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.d35(g0,a0,f)
a4=new C.d3k(g0,d,e)
a5=new C.d3l(g0,f,a4)
a6=new C.d3d(g0,f)
a7=new C.d36(a6,648,445)
a8=new C.d3i(g0,a0,f,a6)
a9=new C.d3h(g0,a0,a6)
b0=new C.d33(g0,f,a0)
b1=new C.d39(g0,f,a6)
b2=new C.d31(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.l(f.$1(b4))+" 0 0 "+A.l(f.$1(t*b3))+" "+A.l(f.$1(736-b4/2))+" "+A.l(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.ebO(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
a5.$5$rotulo(720,497,780,523,"1")
a5.$5$rotulo(720,475,780,453,"2")
break
case"uma_conduta":a3.$3(682,485,1)
a5.$4(714,487,744,487)
u=g0.a
t=A.l(a0.$4(744,487,4,f3))+"\n"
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
t="0.89 0.94 1.00 rg 0.00 0.36 1.00 RG 3 w "+A.l(f.$1(702))+" "+A.l(f.$1(541))+" m "+A.l(f.$1(744))+" "+A.l(f.$1(529))+" l "+A.l(f.$1(744))+" "+A.l(f.$1(493))+" l "+A.l(f.$1(744))+" "+A.l(f.$1(467))+" "+A.l(f.$1(702))+" "+A.l(f.$1(451))+" "+A.l(f.$1(702))+" "+A.l(f.$1(451))+" c "+A.l(f.$1(660))+" "+A.l(f.$1(467))+" "+A.l(f.$1(660))+" "+A.l(f.$1(493))+" "+A.l(f.$1(660))+" "+A.l(f.$1(493))+" c "+A.l(f.$1(660))+" "+A.l(f.$1(529))+" l h B\n"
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
t=A.l(d.$5(652,469,78,22,f5))+"\n"
u.a+=t
t=g0.a
u="0.75 0.84 1.00 rg 0.02 0.16 0.37 RG 2 w "+A.l(f.$1(668))+" "+A.l(f.$1(491))+" m "+A.l(f.$1(682))+" "+A.l(f.$1(509))+" l "+A.l(f.$1(710))+" "+A.l(f.$1(509))+" l "+A.l(f.$1(724))+" "+A.l(f.$1(491))+" l h B\n"
t.a+=u
u=g0.a
t=A.l(a0.$4(696,499,7,f6))+"\n"
u.a+=t
t=g0.a
u=A.l(a0.$5$borda(696,499,7,f3,!0))+"\n"
t.a+=u
for(u=[670,714],t=u.length,b7=0;b7<t;++b7){b8=u[b7]
s=g0.a
r=A.l(a0.$4(b8,463,9,f3))+"\n"
s.a+=r
r=g0.a
s=A.l(a0.$4(b8,463,3.5,f4))+"\n"
r.a+=s}b2.$3(690,529,0.72)
a9.$3(742,467,0.78)
a4.$3(784,531,"3o")
break
case"inducao":a7.$0()
a8.$5$maoDireitaX$maoDireitaY(680,455,0.94,710,503)
u=g0.a
t=A.l(d.$5(700,521,52,24,f4))+"\n"
u.a+=t
for(m=0;m<3;++m){u=g0.a
t=A.l(a0.$4(714+m*12,533,2.6,f3))+"\n"
u.a+=t}a5.$4(746,517,762,501)
a8.$6$cor$sentada$triste(774,455,0.88,f3,!0,!0)
a4.$3(786,535,"122")
break
case"infanticidio":a7.$0()
a8.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(700,455,0.96,746,487,718,487,!0,!0)
u=g0.a
t=A.l(a0.$4(734,487,17,"1.00 0.89 0.93"))+"\n"
u.a+=t
t=g0.a
u=A.l(a0.$5$borda(734,487,17,f5,!0))+"\n"
t.a+=u
u=g0.a
t=A.l(a0.$4(726,493,8,f6))+"\n"
u.a+=t
t=g0.a
u=A.l(a0.$5$borda(726,493,8,f3,!0))+"\n"
t.a+=u
u=g0.a
t=A.l(a0.$4(752,527,18,f7))+"\n"
u.a+=t
t=g0.a
u=A.l(a0.$4(770,527,15,f7))+"\n"
t.a+=u
a4.$3(670,531,"123")
break
case"aborto":a7.$0()
a8.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(692,455,0.96,!0,710,483,668,485)
u=g0.a
t="1 1 1 rg 0.02 0.16 0.37 RG 2 w "+A.l(f.$1(740))+" "+A.l(f.$1(479))+" 46 48 re B\n"
u.a+=t
t=g0.a
u="0.84 0.10 0.25 rg "+A.l(f.$1(740))+" "+A.l(f.$1(515))+" 46 12 re f\n"
t.a+=u
b1.$3(763,497,0.62)
a4.$3(784,535,"124")
break
default:a3.$3(682,479,0.88)
a3.$3(754,479,0.88)
u=g0.a
t="0.02 0.16 0.37 RG 2 w "+A.l(f.$1(718))+" "+A.l(f.$1(537))+" m "+A.l(f.$1(718))+" "+A.l(f.$1(521))+" l "+A.l(f.$1(682))+" "+A.l(f.$1(531))+" m "+A.l(f.$1(754))+" "+A.l(f.$1(531))+" l S\n"
u.a+=t
a4.$3(718,443,"2+")}b9=g0.a
c0=A.a([b9],x.fA)
c1=new C.d34(c0,f,d,e,g5,a2,g7,g8)
c2=new C.d3n()
c3=new C.d3b(g1)
c4=new C.d32(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.I)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aIn([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.O(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.l(f.$1(s))+" "+A.l(f.$1(d1-6))+" m "+A.l(f.$1(s))+" "+A.l(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.n(m))
s=J.O(d0)
d2=g1.$1(s.h(d0,"titulo"))
t=d2.length
if(t>34)d3=10
else d3=t>26?11:12
d4=B.l.a0(t*d3*0.62+28,90,319)
t=g0.a
r=A.l(d.$5(b8+30,d1-30,d4,26,f3))+"\n"
t.a+=r
r=g0.a
t=A.l(e.$6(d2,b8+44,d1-21,d3,!0,f4))+"\n"
r.a+=t
d5=d1-48
d6=C.Ph(d0)
if(d6.length!==0){t=g0.a
r=A.l(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.YH(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7){d8=t[b7]
p=g0.a
o=A.l(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.I)(t),++b7)for(p=C.YH("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.I)(p),++d9){e0=p[d9]
n=g0.a
e1=A.l(e.$6(e0,q,d5,10,!1,f8))+"\n"
n.a+=e1
d5-=11.5}e2=g1.$1(s.h(d0,"nota"))
if(e2.length!==0){d5-=4
t=g0.a
s=A.l(d.$5(q,d5-4,64,15,"1.00 0.83 0.00"))+"\n"
t.a+=s
s=g0.a
t=A.l(e.$6("Atencao!",b8+42,d5,9,!0,f3))+"\n"
s.a+=t
d5-=16
for(t=C.YH(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.I)(t),++b7){e0=t[b7]
r=g0.a
p=A.l(e.$6(e0,q,d5,10,!1,f3))+"\n"
r.a+=p
d5-=11}}}e3=g4.length!==0?g4:g1.$1(g3.h(0,"fonte"))
e4=c0.length
for(w=""+e4,u=e3.length!==0,t="Fonte: "+e3,e5=0;e5<e4;){a1=c0[e5]
g0.a=a1
if(u){s=A.l(e.$6(t,44,38,8,!1,f9))+"\n"
a1.a+=s}s=g0.a;++e5
r=A.l(e.$6("Estudos Juridicos - Mapas Mentais - pagina "+e5+" de "+w,44,26,8,!1,f9))+"\n"
s.a+=r}g0.a=b9
e6=g?"/XObject << /Im1 "+(5+e4*2)+" 0 R >> ":""
u=A.a([],v)
for(m=0;m<e4;++m)u.push(""+(5+m*2)+" 0 R")
w=A.a(["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+B.c.a4(u," ")+"] /Count "+w+" >>",y.e,y.j],v)
for(u="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> "+e6+">> /Contents ",e5=0;e5<e4;++e5){t=c0[e5].a
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.iT.bV(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.j6.cD(0,g6)+"\nendstream")
e7=new A.Wp($.Ih())
e8=new C.d3a(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.I)(e9),++b7)e8.$1(B.b.aT(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.z7()},
dbJ:function dbJ(d){this.a=d},
dbQ:function dbQ(){},
dbL:function dbL(d){this.a=d},
dbM:function dbM(){},
dbO:function dbO(d){this.a=d},
dbP:function dbP(){},
dbN:function dbN(d,e,f){this.a=d
this.b=e
this.c=f},
dbK:function dbK(d){this.a=d},
daF:function daF(){},
daG:function daG(d){this.a=d},
d3o:function d3o(){},
d3e:function d3e(d){this.a=d},
d3f:function d3f(){},
d38:function d38(d){this.a=d},
d3g:function d3g(){},
d3m:function d3m(d){this.a=d},
d3j:function d3j(d){this.a=d},
d37:function d37(d){this.a=d},
d35:function d35(d,e,f){this.a=d
this.b=e
this.c=f},
d3k:function d3k(d,e,f){this.a=d
this.b=e
this.c=f},
d3l:function d3l(d,e,f){this.a=d
this.b=e
this.c=f},
d3d:function d3d(d,e){this.a=d
this.b=e},
d36:function d36(d,e,f){this.a=d
this.b=e
this.c=f},
d3i:function d3i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d3h:function d3h(d,e,f){this.a=d
this.b=e
this.c=f},
d33:function d33(d,e,f){this.a=d
this.b=e
this.c=f},
d39:function d39(d,e,f){this.a=d
this.b=e
this.c=f},
d31:function d31(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d34:function d34(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
d3n:function d3n(){},
d3b:function d3b(d){this.a=d},
d3c:function d3c(){},
d32:function d32(d,e){this.a=d
this.b=e},
d3a:function d3a(d){this.a=d},
dk(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
de3(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.O(d),l=C.dk(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dk(m.h(d,"titulo"))
v=A.P(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.u(A.a6(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.br(u,C.dmS(),x.N).bC(0,new C.de4())
t=A.B(m,m.$ti.i("D.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gN(t)
w=A.P("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a6(m,w,"")
w=A.P("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.u(A.a6(m,w,""))
for(r=0;r<3;++r){q=B.b.cC(s,D.bSF[r])
if(q>=35&&q<=118){p=B.b.u(B.b.Y(s,0,q))
s=p
break}}if(s.length>118){m=B.b.ey(s,A.P("\\s+",!0,!1,!1,!1))
s=A.c3(m,0,A.cF(16,"count",x.S),A.R(m).c).a4(0," ")
m=A.P("[,;:]+$",!0,!1,!1,!1)
s=A.a6(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aM(s,1)
return B.b.cU(o,".")?o:o+"."},
dWG(d){return C.djT(d)},
djT(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.C(l,k),i=J.O(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cD(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.Q.br(0,h,null)
if(g.b(w))j=J.cD(w,l,k)}catch(t){v=A.U(t)
u=A.aj(t)}l=C.dk(i.h(d,"id"))
k=C.dk(i.h(d,"tipo")).length===0?"mapa_mental":C.dk(i.h(d,"tipo"))
g=C.dk(i.h(d,"categoria"))
s=C.dk(i.h(d,"item_key"))
r=C.dk(i.h(d,"item_label"))
q=C.dk(i.h(d,n)).length===0?C.dk(J.w(j,n)):C.dk(i.h(d,n))
p=j
o=C.dk(i.h(d,m)).length===0?C.dk(J.w(j,m)):C.dk(i.h(d,m))
return new C.hZ(l,k,g,s,r,q,p,o,A.Z_(i.h(d,"views")))},
aQ6(d){var w,v,u,t,s,r=A.C(x.N,x.b)
for(w=J.cv(d),v=w.gP(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bo(r.bl(0,u.d,new C.d7e()),t,u.r)}v=A.a([],x.B)
for(w=w.gP(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aK7(C.dBr(t,s==null?B.ub:s)))}else v.push(u)}return v},
aQ7(d){var w=0,v=A.k(x.v),u,t,s,r,q,p,o,n,m
var $async$aQ7=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:m=A.C(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bo(m.bl(0,r.d,new C.d7d()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=B.ub
n=r.aK7(C.dBr(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fM(B.a4,null,q),$async$aQ7)
case 8:o=0
case 7:case 4:d.length===t||(0,A.I)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aQ7,v)},
dmP(d){var w=B.b.cF(B.b.u(d),A.P("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.u(B.b.cF(B.b.cF(B.b.cF(w,A.P("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.P("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.P("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
ajL(d,e,f){var w,v,u=B.b.cF(B.b.u(e),A.P("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=A.dD(u)
return d.a+"#"+w+"-"+A.a6(v," ","-")},
aQo(d){var w,v=B.b.ey(d.e,A.P("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.a1(v,new C.d8i(),A.R(v).i("a1<1,e>")).bC(0,new C.d8j())
w=A.B(v,v.$ti.i("D.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a4(w," \u203a ")},
e9R(d,e){var w,v,u,t,s=new C.dcM(),r=D.om.h(0,B.b.u(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aQo(d)
v=s.$1(A.a6(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cU(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.K3(B.b.Y(v,0,180-t.length))+t}return v+".pdf"},
dBv(d){var w,v=B.b.u(d.b)
if(v.length!==0){w=A.P("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.P("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
dDq(d){var w=A.dD(B.b.u(d))
if(B.b.R(w,"parte"))return 0
if(B.b.R(w,"livro"))return 1
if(B.b.R(w,"titulo"))return 2
if(B.b.R(w,"capitulo"))return 3
if(B.b.R(w,"subsecao"))return 5
if(B.b.R(w,"secao"))return 4
if(B.b.R(w,"anexo"))return 0
return null},
e25(d,e){var w,v,u=d.toUpperCase()
if(D.d7z.k(0,u))return u
w=A.P("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.d80.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aM(v,1)},
dB9(d){var w,v=B.b.ey(B.b.u(d),A.P("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.e25(v[w],w===0))
return B.c.a4(u," ")},
ebI(d){var w,v,u,t=d.b,s=C.dB9(B.b.u(t)),r=B.b.u(d.d)
if(r.length===0){w=new A.a1(A.a(d.c.split("\n"),x.s),new C.de8(),x.e).bC(0,new C.de9())
v=A.B(w,w.$ti.i("D.E"))
if(v.length>1)r=B.c.a4(B.c.fQ(v,1)," ")}w=A.P("\\s+",!0,!1,!1,!1)
r=B.b.u(A.a6(r,w," "))
if(r.length===0||A.dD(r)===A.dD(t))return s
u=r===r.toUpperCase()?C.dB9(r):r
return s+" \xb7 "+u},
e4o(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=s.b
q=C.dDq(r)
if(q!=null&&!C.dBv(s)){u&1&&A.bz(p,16)
B.c.afd(p,new C.d7p(q),!0)
p.push(new A.Y(q,C.ebI(s)))
continue}if(!C.dBv(s))continue
o.push(s.f.length!==0?s:new C.pN(s.a,r,s.c,s.d,s.e,new A.a1(p,new C.d7q(),v).a4(0," \u203a "),s.r))}return o},
dCA(d,e){var w,v=A.dD(e)
if(v.length===0)return d
w=A.R(d).i("T<1>")
w=A.B(new A.T(d,new C.da2(v),w),w.i("D.E"))
return w},
ecp(d,e){var w=A.B(d,x.L)
B.c.bG(w,new C.df1(new C.df2(A.dO(e))))
return A.c3(w,0,A.cF(15,"count",x.S),A.R(w).c).bz(0)},
HS(){var w,v
try{w=$.ba().b
w===$&&A.c()
return w}catch(v){return null}},
dBM(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.R(f,"Estatuto"))return"estatutos"
if(B.OD.k(0,e))return"leis_penais"
w=A.P("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.R(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.R(d,"Decreto"))return"decretos"
if(B.OF.k(0,e))return"leis_especiais"
return"ordinarias"},
aQs(){var w=0,v=A.k(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aQs=A.f(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.a_G("mapas/leis_catalogo_reserva.json"),$async$aQs)
case 3:b2=b7
b3=b2==null||b2.length===0?B.bD:J.dl(x.j.a(B.Q.br(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.ag(b3);f.t();){e=f.gC(f)
d=J.O(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.u(J.a0(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.u(J.a0(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.u(J.a0(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.u(J.a0(a3))
a4=C.dBM(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.u(J.a0(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.u(J.a0(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.u(J.a0(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.u(J.a0(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.u(J.a0(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.u(J.a0(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.u(J.a0(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.u(J.a0(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.u(J.a0(e))
if(e==null)e=""
J.bh(b4,new C.ip("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.HS()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a2("vade_mecum_leis").aQ(0,"id, nome, slug").cg(0,"nome",!0).bX(500).aV(0,B.bm),$async$aQs)
case 10:q=b7
f=x.N
e=x.P
p=A.C(f,e)
o=A.C(f,e)
for(f=J.dl(q,e),d=A.G(f),f=new A.aX(f,f.gD(f),d.i("aX<aL.E>")),d=d.i("aL.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.u(J.a0(a0))
J.bo(p,A.dD(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.u(J.a0(a0))
J.bo(o,A.dD(a0==null?"":a0),n)}for(m=0;m<J.ap(b4);++m){n=J.w(p,A.dD(J.w(b4,m).r))
l=n==null?J.w(o,A.dD(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.u(J.a0(a0))
if(a0==null)a0=""
J.bo(b4,f,new C.ip(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.a1(f,new C.d8A(),A.R(f).i("a1<1,e>")).ds(0)
f=b4
j=new A.a1(f,new C.d8B(),A.R(f).i("a1<1,e>")).ds(0)
for(f=J.dl(q,e),e=A.G(f),f=new A.aX(f,f.gD(f),e.i("aX<aL.E>")),e=e.i("aL.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.u(J.a0(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a0(d))
if((d==null?"":d).length===0){d=A.dD(h)
b0=A.a6(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a0(d))
b0=d==null?"":d}g=b0
if(J.ap(h)===0||J.lC(k,A.dD(h))||J.lC(j,A.dD(g)))continue
J.bh(k,A.dD(h))
J.bh(j,A.dD(g))
d=A.l(g)
a0=A.l(h)
a1=C.dBM("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.u(J.a0(a2))
if(a2==null)a2=""
J.bh(b4,new C.ip("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.j($async$aQs,v)},
ecU(d){var w,v=A.P("\\s+",!0,!1,!1,!1),u=B.b.cF(B.b.u(A.a6(d,v," ")),A.P("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.P("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.u(B.b.cF(A.a6(u,v,""),A.P("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.P("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bJ(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aQr(d){return C.e59(d)},
e59(d){var w=0,v=A.k(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aQr=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dkJ.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dkQ.bl(0,m,new C.d8o(d))
t=3
w=6
return A.b(q,$async$aQr)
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
p=$.dkQ.h(0,m)
o=q
if(p==null?o==null:p===o)$.dkQ.H(0,m)
w=r.pop()
break
case 5:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aQr,v)},
d1F(d){var w=0,v=A.k(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$d1F=A.f(function(a0,a1){if(a0===1)return A.h(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.u(g)
e=A.P("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.u0
w=1
break}w=3
return A.b(A.ajE(d.b,f,d.w),$async$d1F)
case 3:t=a1
s=A.a([],x.I)
for(e=J.O(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.O(p)
n=o.h(p,"texto")
m=n==null?null:B.b.u(J.a0(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.u(J.a0(n))
l=A.dDy(n==null?"":n,m)
n=C.dDq(l)==null
k=A.P("^\\d",!0,!1,!1,!1)
if(!k.b.test(l)&&n||m.length===0)continue
n=o.h(p,"id")
n=n==null?null:B.b.u(J.a0(n))
if((n==null?"":n).length===0)n=r+l
else{n=o.h(p,"id")
n=n==null?null:B.b.u(J.a0(n))
if(n==null)n=""}k=o.h(p,"epigrafe")
k=k==null?null:B.b.u(J.a0(k))
if(k==null)k=""
j=A.Z_(o.h(p,"ordem"))===0?q:A.Z_(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.u(J.a0(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.u(J.a0(o))
if(o==null)o=""
s.push(new C.pN(n,l,m,k,j,i,A.dD("art "+l+" "+o+" "+m)))}h=C.e4o(s)
if(h.length!==0)$.dkJ.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$d1F,v)},
d8W(d){return C.e5m(d)},
e5m(d){var w=0,v=A.k(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$d8W=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.HS()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a2("vade_mecum_artigos").aQ(0,"texto").ag("id",d).fm().aV(0,B.hC),$async$d8W)
case 7:r=f
o=r
o=C.dk(o==null?null:J.w(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.U(l)
p=A.aj(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$d8W,v)},
dDu(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.O(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.Q.br(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.c1(e,v,u):A.C(v,u)
for(s=0;s<5;++s){r=D.cfp[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dk(f.h(d,h)).length!==0?C.dk(f.h(d,h)):C.dk(f.h(d,"chave"))
if(q.length===0){p=C.dk(f.h(d,"lei_slug"))
o=C.dk(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=A.dD(o)
q="lei:"+p+"#art-"+A.a6(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dk(f.h(d,"id"))
if(C.dk(f.h(d,"tipo")).length!==0)m=C.dk(f.h(d,"tipo"))
else m=C.dk(f.h(d,"formato")).length!==0?C.dk(f.h(d,"formato")):"mapa_mental"
l=C.dk(f.h(d,"categoria"))
k=C.dk(f.h(d,g)).length!==0?C.dk(f.h(d,g)):C.dk(f.h(d,"label"))
j=C.dk(f.h(d,"titulo"))
i=C.dk(f.h(d,"fonte"))
f=f.h(d,"views")
return A.W(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dnx(d){var w,v,u=A.a([],x.B)
for(w=J.ag(d);w.t();){v=C.dDu(w.gC(w))
if(v!=null)u.push(C.djT(v))}w=x.cb
u=A.B(new A.T(u,new C.dfr(),w),w.i("D.E"))
return u},
aQx(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aQx=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.HS()
if(k==null){u=D.CJ
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.ap(r)<2e4)){w=8
break}w=9
return A.b(k.a2("visuais_juridicos").aQ(0,y.o).cg(0,"created_at",!1).vP(J.ap(r),J.ap(r)+999).aV(0,B.hB),$async$aQx)
case 9:q=e
p=J.dl(q,m)
if(J.ap(p)===0){w=8
break}J.ej(r,p)
if(J.ap(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.a1(m,C.dDg(),A.R(m).i("a1<1,hZ>")).bC(0,new C.d8P())
m=A.B(m,m.$ti.i("D.E"))
w=10
return A.b(C.aQ7(m),$async$aQx)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.U(j)
n=A.aj(j)
u=D.CJ
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aQx,v)},
dAn(d){var w=x.N,v=x.z
return x.f.b(d)?J.lD(d,new C.d4Y(),w,v):A.C(w,v)},
d8u(){return C.e5c()},
e5c(){var w=0,v=A.k(x.d),u,t,s,r,q,p,o
var $async$d8u=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:p={}
o=C.HS()
if(o==null){u=D.b2g
w=1
break}t=o.gaN().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.C(x.N,x.P)
t=new C.d8z(p,s,o,q)
w=3
return A.b(A.em(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.d8x(o,r,q).$0(),new C.d8y(p,o).$0()],x.fG),!1,x.H),$async$d8u)
case 3:u=new C.a1X(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$d8u,v)},
aQN(d,e,f){return C.e7Z(d,e,f)},
e7Z(d,e,f){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$aQN=A.f(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.HS()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a2("mapas_favoritos").jp(A.W(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aS(Date.now(),0,!1).e2().cv()],x.N,x.K),"user_id,chave").aV(0,B.hC),$async$aQN)
case 10:w=8
break
case 9:w=11
return A.b(o.a2("mapas_favoritos").h6(0).ag("user_id",r.a).ag("chave",d).aV(0,B.hC),$async$aQN)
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
return A.j($async$aQN,v)},
ddV(d,e){return C.ebf(d,e)},
ebf(d,e){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$ddV=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=C.HS()
l=m
if(l==null)o=null
else{l=l.gaN().e.a
o=l==null?null:l.r}r=o
if(m==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(m.a2("mapas_recentes").jp(A.W(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aS(Date.now(),0,!1).e2().cv()],x.N,x.K),"user_id,chave").aV(0,B.hC),$async$ddV)
case 7:t=2
w=6
break
case 4:t=3
k=s.pop()
q=A.U(k)
p=A.aj(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$ddV,v)},
e5i(){var w=$.d5g
return w==null?$.d5g=new C.d8Q().$0():w},
e5T(d){var w=A.R(d),v=w.i("et<1,e>")
return A.cu(new A.et(new A.T(d,new C.d9j(),w.i("T<1>")),new C.d9k(),v),v.i("D.E")).a},
Yz(d,e){var w=0,v=A.k(x.v),u,t,s,r,q,p
var $async$Yz=A.f(function(f,g){if(f===1)return A.h(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A.Qe(r),$async$Yz)
case 3:q=g
if(x.j.b(q)&&J.co(q)){r=J.hy(q,x.f)
u=C.dnx(A.eN(r,new C.d4P(),r.$ti.i("D.E"),x.P))
w=1
break}w=4
return A.b(C.YT(d,"",50),$async$Yz)
case 4:t=g
w=J.bE(t)&&B.b.u(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.YT("",B.b.u(e).toLowerCase(),5000),$async$Yz)
case 7:s=p.cw(g,new C.d4Q(d))
t=A.B(s,s.$ti.i("D.E"))
case 6:w=J.co(t)?8:9
break
case 8:w=10
return A.b(A.Qd(r,t),$async$Yz)
case 10:case 9:u=C.dnx(t)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$Yz,v)},
aPu(d,e,f){return C.e_4(d,e,f)},
e_4(d,e,f){var w=0,v=A.k(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aPu=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.Yz(d,e),$async$aPu)
case 3:h=a1
w=J.bE(h)?4:5
break
case 4:r=C.HS()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a2("visuais_juridicos").aQ(0,y.o).ag("item_key",d).cg(0,"created_at",!1).aV(0,B.hC),$async$aPu)
case 12:q=a1
n=J.dl(q,x.P)
n=new A.a1(n,C.dDg(),A.G(n).i("a1<aL.E,hZ>")).bC(0,new C.d1N())
m=A.B(n,n.$ti.i("D.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.U(g)
o=A.aj(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aQ6(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aPu,v)},
e5e(d,e){var w=C.ajL(new C.ip("lei:"+B.b.u(d),"","","","","","","",""),e,"artigo")
return $.dz1.bl(0,w,new C.d8E(d,e,w))},
aQ3(d,e,f){var w=0,v=A.k(x.cJ),u,t,s
var $async$aQ3=A.f(function(g,h){if(g===1)return A.h(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.e5e(e,f),$async$aQ3)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bJ(new C.d6F(s),null,x.H)
w=4
return A.b(A.ah(d,!1).aG(t),$async$aQ3)
case 4:u=!0
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aQ3,v)},
dsf(d){return new C.xX(d)},
daH(d,e,f,g,h){return C.e7E(d,e,f,g,h)},
e7E(d,e,a0,a1,a2){var w=0,v=A.k(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$daH=A.f(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.HS()
if(g==null)throw A.r(D.b2h)
r=g.gaN().e.a
if(r==null)throw A.r(D.b2k)
t=4
l=g.ax
l===$&&A.c()
k=x.N
j=A.W(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kw("visual-juridico-gerar",A.W(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aV(0,B.J6),$async$daH)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.Q.br(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.dsf(C.dk(J.w(p,"error")))
throw A.r(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.r(D.b2i)
n=C.djT(J.cD(o,k,x.z))
l=n.r
if(l.gaa(l))throw A.r(D.b2j)
l=B.c.gN(C.aQ6(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.U(f)
if(l instanceof C.xX)throw f
else{m=l
l=C.dsf("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.l(m))
throw A.r(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$daH,v)},
dVH(){return new C.GB(null)},
de4:function de4(){},
Vo:function Vo(d,e,f){this.c=d
this.d=e
this.a=f},
aMF:function aMF(d,e){var _=this
_.d=$
_.e=!1
_.ci$=d
_.aA$=e
_.c=_.a=null},
cZQ:function cZQ(d,e){this.a=d
this.b=e},
aFL:function aFL(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
ip:function ip(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
pN:function pN(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
hZ:function hZ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
d7e:function d7e(){},
d7d:function d7d(){},
d8i:function d8i(){},
d8j:function d8j(){},
dcM:function dcM(){},
de8:function de8(){},
de9:function de9(){},
d7p:function d7p(d){this.a=d},
d7q:function d7q(){},
da2:function da2(d){this.a=d},
df2:function df2(d){this.a=d},
df1:function df1(d){this.a=d},
d8A:function d8A(){},
d8B:function d8B(){},
d8o:function d8o(d){this.a=d},
dfr:function dfr(){},
d8P:function d8P(){},
Bb:function Bb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a1X:function a1X(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d4Y:function d4Y(){},
d8z:function d8z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d8x:function d8x(d,e,f){this.a=d
this.b=e
this.c=f},
d8y:function d8y(d,e){this.a=d
this.b=e},
d8v:function d8v(){},
d8w:function d8w(){},
d8Q:function d8Q(){},
d9j:function d9j(){},
d9k:function d9k(){},
d4P:function d4P(){},
d4Q:function d4Q(d){this.a=d},
d1N:function d1N(){},
d8E:function d8E(d,e,f){this.a=d
this.b=e
this.c=f},
d6F:function d6F(d){this.a=d},
xX:function xX(d){this.a=d},
a94:function a94(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
azp:function azp(d,e){var _=this
_.e=_.d=$
_.f=!1
_.ci$=d
_.aA$=e
_.c=_.a=null},
bHK:function bHK(d,e){this.a=d
this.b=e},
agF:function agF(d){this.a=d},
aM7:function aM7(d,e){var _=this
_.d=$
_.e=!1
_.ci$=d
_.aA$=e
_.c=_.a=null},
cYj:function cYj(d){this.a=d},
cYi:function cYi(d){this.a=d},
GB:function GB(d){this.a=d},
ag9:function ag9(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cI0:function cI0(d){this.a=d},
cHD:function cHD(){},
cHE:function cHE(){},
cHF:function cHF(){},
cHG:function cHG(){},
cHH:function cHH(){},
cHI:function cHI(d,e,f){this.a=d
this.b=e
this.c=f},
cHJ:function cHJ(d){this.a=d},
cHK:function cHK(){},
cHL:function cHL(){},
cHz:function cHz(d,e){this.a=d
this.b=e},
cHA:function cHA(d){this.a=d},
cI1:function cI1(){},
cHB:function cHB(){},
cHC:function cHC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cHo:function cHo(d,e,f){this.a=d
this.b=e
this.c=f},
cHm:function cHm(d){this.a=d},
cHn:function cHn(d){this.a=d},
cIe:function cIe(d,e){this.a=d
this.b=e},
cId:function cId(d){this.a=d},
cH9:function cH9(d,e,f){this.a=d
this.b=e
this.c=f},
cHa:function cHa(d,e){this.a=d
this.b=e},
cHb:function cHb(d){this.a=d},
cHc:function cHc(){},
cHd:function cHd(d,e){this.a=d
this.b=e},
cHe:function cHe(d){this.a=d},
cHf:function cHf(d,e){this.a=d
this.b=e},
cHg:function cHg(d,e){this.a=d
this.b=e},
cHh:function cHh(d){this.a=d},
cIM:function cIM(d){this.a=d},
cIN:function cIN(d){this.a=d},
cIO:function cIO(d){this.a=d},
cIz:function cIz(d){this.a=d},
cIA:function cIA(d,e,f){this.a=d
this.b=e
this.c=f},
cIB:function cIB(d){this.a=d},
cHi:function cHi(d){this.a=d},
cHQ:function cHQ(){},
cHR:function cHR(){},
cHS:function cHS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cHP:function cHP(d){this.a=d},
cHy:function cHy(d,e){this.a=d
this.b=e},
cIk:function cIk(){},
cIj:function cIj(d){this.a=d},
cIC:function cIC(){},
cID:function cID(d,e){this.a=d
this.b=e},
cIl:function cIl(d){this.a=d},
cIm:function cIm(d,e){this.a=d
this.b=e},
cI_:function cI_(){},
cHp:function cHp(d){this.a=d},
cHq:function cHq(d){this.a=d},
cHr:function cHr(d){this.a=d},
cHs:function cHs(d){this.a=d},
cHu:function cHu(d){this.a=d},
cHt:function cHt(d,e){this.a=d
this.b=e},
cHv:function cHv(d,e){this.a=d
this.b=e},
cIo:function cIo(){},
cIn:function cIn(d,e){this.a=d
this.b=e},
cHx:function cHx(d,e){this.a=d
this.b=e},
cHw:function cHw(d,e){this.a=d
this.b=e},
cHV:function cHV(d){this.a=d},
cHU:function cHU(d){this.a=d},
cHT:function cHT(d,e){this.a=d
this.b=e},
cH6:function cH6(d,e){this.a=d
this.b=e},
cH7:function cH7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cH5:function cH5(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cH4:function cH4(d,e,f,g,h,i,j,k,l,m){var _=this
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
cH0:function cH0(d){this.a=d},
cH1:function cH1(d,e){this.a=d
this.b=e},
cH_:function cH_(d,e){this.a=d
this.b=e},
cH3:function cH3(){},
cH2:function cH2(d,e){this.a=d
this.b=e},
cI6:function cI6(d,e){this.a=d
this.b=e},
cI5:function cI5(d,e){this.a=d
this.b=e},
cI2:function cI2(d,e){this.a=d
this.b=e},
cIq:function cIq(d,e){this.a=d
this.b=e},
cIp:function cIp(d,e){this.a=d
this.b=e},
cHY:function cHY(d,e){this.a=d
this.b=e},
cHX:function cHX(d,e){this.a=d
this.b=e},
cHZ:function cHZ(d){this.a=d},
cHW:function cHW(d){this.a=d},
cHO:function cHO(d,e){this.a=d
this.b=e},
cHN:function cHN(d,e){this.a=d
this.b=e},
cIH:function cIH(d){this.a=d},
cII:function cII(d){this.a=d},
cIJ:function cIJ(d){this.a=d},
cIK:function cIK(d){this.a=d},
cIL:function cIL(d){this.a=d},
cIg:function cIg(d,e){this.a=d
this.b=e},
cIh:function cIh(d,e){this.a=d
this.b=e},
cIf:function cIf(d){this.a=d},
cIi:function cIi(d){this.a=d},
cHM:function cHM(d,e,f){this.a=d
this.b=e
this.c=f},
cH8:function cH8(d){this.a=d},
cIx:function cIx(){},
cIy:function cIy(){},
cIG:function cIG(d,e,f){this.a=d
this.b=e
this.c=f},
cIF:function cIF(d){this.a=d},
cIE:function cIE(d,e){this.a=d
this.b=e},
cIc:function cIc(){},
cIa:function cIa(d,e){this.a=d
this.b=e},
cI9:function cI9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cIb:function cIb(){},
cI7:function cI7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cI8:function cI8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cHj:function cHj(d){this.a=d},
cHl:function cHl(d,e){this.a=d
this.b=e},
cHk:function cHk(d,e){this.a=d
this.b=e},
cIs:function cIs(d){this.a=d},
cIt:function cIt(d,e){this.a=d
this.b=e},
cIu:function cIu(){},
cIv:function cIv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cIw:function cIw(d){this.a=d},
cIr:function cIr(d){this.a=d},
cI3:function cI3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cI4:function cI4(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
X8:function X8(d,e){this.c=d
this.a=e},
GY:function GY(d,e){this.c=d
this.a=e},
ahq:function ahq(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=$
_.c=_.a=null},
d04:function d04(d){this.a=d},
d08:function d08(d){this.a=d},
d09:function d09(d,e){this.a=d
this.b=e},
d0a:function d0a(d){this.a=d},
d0b:function d0b(d){this.a=d},
d_M:function d_M(d){this.a=d},
d_Y:function d_Y(d,e){this.a=d
this.b=e},
d0_:function d0_(d){this.a=d},
d_Z:function d_Z(){},
d07:function d07(){},
d06:function d06(d){this.a=d},
d03:function d03(d){this.a=d},
d00:function d00(d){this.a=d},
d01:function d01(d){this.a=d},
d02:function d02(d){this.a=d},
d0c:function d0c(d,e){this.a=d
this.b=e},
d0d:function d0d(d){this.a=d},
d0e:function d0e(d,e,f){this.a=d
this.b=e
this.c=f},
d0f:function d0f(d){this.a=d},
d0g:function d0g(d,e){this.a=d
this.b=e},
d_X:function d_X(d,e,f){this.a=d
this.b=e
this.c=f},
d_S:function d_S(d,e){this.a=d
this.b=e},
d_T:function d_T(d){this.a=d},
d_P:function d_P(){},
d_Q:function d_Q(d,e,f){this.a=d
this.b=e
this.c=f},
d_O:function d_O(d,e,f){this.a=d
this.b=e
this.c=f},
d_R:function d_R(d,e,f){this.a=d
this.b=e
this.c=f},
d_W:function d_W(){},
d05:function d05(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
d_V:function d_V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d_U:function d_U(d){this.a=d},
d_N:function d_N(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
acb:function acb(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
c0T:function c0T(){},
c0W:function c0W(){},
c0V:function c0V(d,e,f){this.a=d
this.b=e
this.c=f},
c0U:function c0U(d,e,f){this.a=d
this.b=e
this.c=f},
c0S:function c0S(){},
c0X:function c0X(d,e,f){this.a=d
this.b=e
this.c=f},
aCn:function aCn(d){this.a=d},
aKb:function aKb(d){this.a=d},
aBu:function aBu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bNR:function bNR(d){this.a=d},
aN6:function aN6(d,e,f){this.b=d
this.c=e
this.a=f},
d_3:function d_3(d,e){this.a=d
this.b=e},
ab0:function ab0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ab1:function ab1(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
bTV:function bTV(d){this.a=d},
bTW:function bTW(d,e){this.a=d
this.b=e},
bTX:function bTX(d){this.a=d},
bU_:function bU_(){},
bTY:function bTY(d){this.a=d},
bTZ:function bTZ(d){this.a=d},
ahJ:function ahJ(){},
aiW:function aiW(){},
aj1:function aj1(){},
aui:function aui(d,e,f,g){var _=this
_.di$=d
_.aD$=e
_.dv$=f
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
aIS:function aIS(){},
aqd:function aqd(d,e,f){this.e=d
this.c=e
this.a=f},
abH:function abH(d,e,f,g,h){var _=this
_.T=d
_.an=e
_.M$=f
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
avX:function avX(d,e){this.c=d
this.a=e},
aKw:function aKw(d,e,f){var _=this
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
a_G(d){var w=0,v=A.k(x.dk),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$a_G=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=A.pK(d)
if(J.ap(l)===0){u=null
w=1
break}t=4
w=7
return A.b(A.Pc(A.cP(l,0,null),null).aV(0,B.hA),$async$a_G)
case 7:r=f
w=r.b>=200&&r.b<300?8:9
break
case 8:q=B.aJ.cD(0,r.w)
w=J.ap(q)!==0?10:11
break
case 10:w=12
return A.b(A.a_H(l,r.w,!0),$async$a_G)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.U(k)
o=A.aj(k)
w=6
break
case 3:w=2
break
case 6:w=13
return A.b(A.a_I(l),$async$a_G)
case 13:m=f
u=m==null?null:B.aJ.cD(0,m)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$a_G,v)},
YT(d,e,f){return C.e4Q(d,e,f)},
e4Q(a3,a4,a5){var w=0,v=A.k(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$YT=A.f(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A.dBS()
if(a0==null){u=B.bD
w=1
break}i=A.a([],x.J)
h=B.b.u(a3)
g=h.length!==0
if(g)i.push(new A.Y("item_key",h))
if(g)i.push(new A.Y("chave",h))
h=B.b.u(a4)
if(h.length!==0)i.push(new A.Y("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
case 9:if(!(J.ap(r)<a5)){w=10
break}w=11
return A.b(a0.a2("mapas_conteudo").iy(0).vP(J.ap(r),J.ap(r)+999).aV(0,B.hB),$async$YT)
case 11:q=a7
p=J.dl(q,i)
if(J.ap(p)===0){w=10
break}J.ej(r,p)
if(J.ap(p)<1000){w=10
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
o=A.U(a1)
n=A.aj(a1)
u=B.bD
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
return A.b(a0.a2("mapas_conteudo").iy(0).ag(m,l).bX(a5).aV(0,B.bm),$async$YT)
case 19:k=a7
j=J.dl(k,g)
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
case 14:u=B.bD
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$YT,v)}},D,E,G
J=c[1]
A=c[0]
B=c[2]
F=c[37]
C=a.updateHolder(c[7],C)
D=c[36]
E=c[35]
G=c[38]
C.DW.prototype={}
C.arC.prototype={
ve(d){return this.bS9(d)},
bS9(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$ve=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.r(A.aK("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.b2(0),$async$ve)
case 7:if(!J.x(q,r.b)){w=1
break}w=8
return A.b(A.am0(k),$async$ve)
case 8:p=f
if(!J.x(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.aUG(p),$async$ve)
case 12:w=10
break
case 11:w=13
return A.b(m.KI(k),$async$ve)
case 13:A.a_F(k,!1)
case 10:w=14
return A.b(m.he(1),$async$ve)
case 14:if(!J.x(q,r.b)){w=1
break}w=15
return A.b(m.dS(0),$async$ve)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.U(j)
n=A.aj(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$ve,v)},
hB(){var w=0,v=A.k(x.H),u=this
var $async$hB=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.b2(0),$async$hB)
case 2:return A.i(null,v)}})
return A.j($async$hB,v)},
lC(){var w=0,v=A.k(x.H),u=this
var $async$lC=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lC)
case 2:return A.i(null,v)}})
return A.j($async$lC,v)}}
C.alG.prototype={
B(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.p(999)
if(v){u=A.aT(B.f,D.H1,B.Ad,p,D.bdX,p,p,q.y,B.T,p,A.ff(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.ik,p),"Bloco anterior",B.dM)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.ff(p,D.cN,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.ik,p)
u=A.dF(B.v,A.H(A.a([u,A.aT(B.f,D.aAz,p,p,A.af(t?B.Ll:B.q0,p,p,p,p,22),p,D.at2,q.x,B.T,p,r,s,B.dM),A.aT(B.f,D.H1,B.Ad,p,D.bcM,p,p,q.z,B.T,p,A.ff(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.ik,p),"Pr\xf3ximo bloco",B.dM),A.aT(B.f,D.H1,B.Ad,p,D.bay,p,p,q.Q,B.T,p,A.ff(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.ik,p),"Parar narra\xe7\xe3o",B.dM)],x.p),B.j,p,B.al,B.H,0,p,p),B.h,B.b8)}else{u=A.bT(D.cN,p,p,p,p,B.f,p,B.ov,B.Jq,p,new A.bc(A.p(12),B.x),p,p,p)
u=A.dF(B.v,A.cZ(D.bc2,D.at2,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.fI,p,p,p),q.x,u),B.h,B.b8)}return A.aM(!1,B.B,!0,o,new A.a2(p,52,new A.aP(B.U,p,B.a1,B.r,A.a([A.cU(0,A.aW(u,p,p,p),p),A.b9(0,A.cI(D.azF,A.fg(D.aLY,p,p,p,3,p,p,B.l.a0(w,0,1),D.av5),B.X,p),p,p,0,0,p,p)],x.p),p),p),B.h,B.UC,0,D.dU1,p,p,p,p,B.N)}}
C.Vo.prototype={
O(){return new C.aMF(null,null)}}
C.aMF.prototype={
a1(){var w,v=this
v.a6()
w=A.cg(null,D.aVy,null,1,null,v)
v.d!==$&&A.bL()
v.d=w},
bf(){var w,v=this
v.bW()
w=v.c
w.toString
if(A.a7(w,B.aP,x.w).w.ax){w=v.d
w===$&&A.c()
w.b2(0)
w.sA(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.c()
w.ma(0,0)},
p(){var w=this.d
w===$&&A.c()
w.p()
this.b18()},
B(d){var w=null,v=A.a7(d,B.aP,x.w).w,u=this.d
u===$&&A.c()
return new A.eU(!0,new A.dA(new A.a2(32,32,A.dy(u,new C.cZQ(this,v.ax),w,w),w),w),w)}}
C.aFL.prototype={
aI(d,e){var w,v,u,t,s,r,q=this,p=new A.t(e.a/2,e.b/2)
if(q.e){$.aC()
w=A.aZ()
w.r=q.d.j(0.32).gA(0)
w.b=B.b6
w.c=2
d.bk(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a_(v+D.bX3[t],1)
$.aC()
r=new A.cW(B.aX,B.aN,B.b5,B.b7,B.b2)
r.r=u.j((1-s)*0.55*w).gA(0)
r.b=B.b6
r.c=1.7
d.bk(p,5+10*s,r)}},
cS(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.q(0,w.d)||d.e!==w.e}}
C.ip.prototype={}
C.pN.prototype={}
C.hZ.prototype={
aK7(d){var w=this
return new C.hZ(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)}}
C.Bb.prototype={}
C.a1X.prototype={}
C.xX.prototype={
n(d){return this.a},
$ibm:1}
C.a94.prototype={
O(){return new C.azp(null,null)}}
C.azp.prototype={
a1(){var w,v,u=this,t=null
u.a6()
w=A.cg(t,D.aV2,t,1,t,u)
u.d!==$&&A.bL()
u.d=w
v=B.l.a0(u.a.e*0.16,0,0.55)
w=A.d3(new A.eZ(v,v+0.42,B.fw),w,t)
u.e!==$&&A.bL()
u.e=w},
bf(){var w,v,u=this
u.bW()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.a7(w,B.aP,x.w).w
v=u.d
if(w.ax){v===$&&A.c()
v.sA(0,1)}else{v===$&&A.c()
v.ca(0)}},
p(){var w=this.d
w===$&&A.c()
w.p()
this.b_C()},
B(d){var w=this.a.c,v=this.e
v===$&&A.c()
return A.dy(v,new C.bHK(this,w),null,null)}}
C.agF.prototype={
O(){return new C.aM7(null,null)}}
C.aM7.prototype={
a1(){var w,v=this
v.a6()
w=A.cg(null,D.aV0,null,1,null,v)
v.d!==$&&A.bL()
v.d=w},
bf(){var w,v,u=this
u.bW()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.a7(w,B.aP,x.w).w
v=u.d
if(w.ax){v===$&&A.c()
v.sA(0,0.35)}else{v===$&&A.c()
v.i7(0)}},
p(){var w=this.d
w===$&&A.c()
w.p()
this.b0Y()},
B(d){var w=null,v=this.d
v===$&&A.c()
return new A.e8(!0,new A.eU(!0,new A.dA(A.dy(v,new C.cYj(this),w,w),w),w),w)}}
C.GB.prototype={
O(){var w=$.aE()
return new C.ag9(B.CI,D.a6S,D.crL,B.t,B.t,B.t,D.a6T,B.ub,D.Mt,D.Mu,D.u0,new A.cO(B.bs,w),new A.cO(B.bs,w))}}
C.ag9.prototype={
a1(){var w=this
w.a6()
w.a.toString
w.k2=null
w.Gi()},
p(){var w=this.k4,v=$.aE()
w.a5$=v
w.Z$=0
w=this.ok
w.a5$=v
w.Z$=0
this.a7()},
gB5(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bE(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.bN6[v]
t=u.a
s=A.dD(t)
w.push(new C.ip("materia:"+A.a6(s," ","-"),t,n,u.b,p+t+o,"","","",t))}return w}w=A.a([],x.A)
for(t=J.ag(this.d);t.t();){s=t.gC(t)
r=s.a
q=A.dD(r)
w.push(new C.ip("materia:"+A.a6(q," ","-"),r,n,A.A4(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaFz(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.bPI[w]
u=v.b
t=v.c
s.push(new C.ip("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
Zl(d){var w
if(d==="materias")return this.gB5()
if(d==="sumulas")return this.gaFz()
w=J.cw(this.e,new C.cI0(d))
w=A.B(w,w.$ti.i("D.E"))
return w},
gaGf(){var w=A.B(this.gB5(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaFz())
return w},
Gi(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Gi=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.wJ(),$async$Gi)
case 3:t=5
r.a.toString
o=A.dm7().bZ(new C.cHD())
r.a.toString
n=C.aQs().bZ(new C.cHE())
m=C.e5i().bZ(new C.cHF())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.em(A.a([o,n,A.em(A.a([m,C.aQx().bZ(new C.cHG())],x.cY),!1,l).b4(new C.cHH(),k)],x.G),!1,k),$async$Gi)
case 8:q=e
if(r.c==null){w=1
break}p=C.aQ6(l.a(J.w(q,2)))
r.l(new C.cHI(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.cHJ(r))
w=7
break
case 4:w=2
break
case 7:i=A.hJ(J.cw(r.e,new C.cHK()))
if(i!=null)C.aQr(i).bZ(new C.cHL())
r.M8()
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Gi,v)},
M8(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$M8=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k2!=null){w=1
break}t=4
q=new A.yM()
w=7
return A.b(q.pj(),$async$M8)
case 7:p=e
w=8
return A.b(q.HM(p),$async$M8)
case 8:o=e
if(r.c!=null)r.l(new C.cHz(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.cHA(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$M8,v)},
Og(d){return this.bs3(d)},
bs3(d){var w=0,v=A.k(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Og=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.be(),$async$Og)
case 7:r=f
q=A.bb(J.w(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.br(x.j.a(B.Q.br(0,q,null)),C.dmS(),x.N).bC(0,new C.cI1())
p=A.B(p,p.$ti.i("D.E"))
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
return A.j($async$Og,v)},
wJ(){return this.baL()},
baL(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$wJ=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:j={}
w=3
return A.b(r.Og("vj:favoritos"),$async$wJ)
case 3:i=a1
w=4
return A.b(r.Og("vj:recentes"),$async$wJ)
case 4:h=a1
w=5
return A.b(A.Dq("mapas_mentais"),$async$wJ)
case 5:g=a1
f=x.N
e=x.P
j.a=A.C(f,e)
t=7
w=10
return A.b(A.be(),$async$wJ)
case 10:q=a1
p=A.bb(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.Q.br(0,p,null)
if(x.f.b(o))j.a=J.lD(o,new C.cHB(),f,e)}t=2
w=9
break
case 7:t=6
d=s.pop()
n=A.U(d)
m=A.aj(d)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.d8u(),$async$wJ)
case 11:k=a1
if(r.c==null){w=1
break}r.l(new C.cHC(j,r,k,g,i,h))
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$wJ,v)},
x9(){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$x9=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.be(),$async$x9)
case 6:r=e
w=7
return A.b(r.aR("String","vj:favoritos",B.Q.bo(s.w,null)),$async$x9)
case 7:o=s.x
w=8
return A.b(r.aR("String","vj:recentes",B.Q.bo(A.c3(o,0,A.cF(60,"count",x.S),A.R(o).c).bz(0),null)),$async$x9)
case 8:w=9
return A.b(r.aR("String","vj:metadados",B.Q.bo(s.Q,null)),$async$x9)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.U(m)
p=A.aj(m)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$x9,v)},
aCI(d,e,f,g,h,i){var w=x.N,v=A.c5(this.Q,w,x.P)
v.m(0,d,A.W(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
B4(d,e,f,g,h,i){return this.b5r(d,e,f,g,h,i)},
btr(d,e,f,g,h){return this.B4(d,e,f,g,h,"")},
bts(d,e,f,g,h){return this.B4(d,"",e,f,g,h)},
btq(d,e,f,g){return this.B4(d,"",e,f,"",g)},
ae_(d,e,f){return this.B4(d,"",e,f,"","")},
b5r(d,e,f,g,h,i){var w=0,v=A.k(x.H),u=this,t,s
var $async$B4=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aCI(d,e,f,g,h,i)
u.l(new C.cHo(u,s,d))
w=2
return A.b(u.x9(),$async$B4)
case 2:A.I7("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.aQN(d,t==null?B.bU:t,s)
return A.i(null,v)}})
return A.j($async$B4,v)},
ZL(d,e,f,g,h){return this.btD(d,e,f,g,h)},
btD(d,e,f,g,h){var w=0,v=A.k(x.H),u=this,t
var $async$ZL=A.f(function(i,j){if(i===1)return A.h(j,v)
for(;;)switch(w){case 0:u.aCI(d,"",e,f,g,h)
u.l(new C.cIe(u,d))
w=2
return A.b(u.x9(),$async$ZL)
case 2:A.x3("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.ddV(d,t==null?B.bU:t)
A.Pm(g,1,"mapas_mentais",e.b,1)
return A.i(null,v)}})
return A.j($async$ZL,v)},
A0(d,e){return this.b3p(d,e)},
aqx(d){return this.A0(d,null)},
b3p(a0,a1){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$A0=A.f(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.ok.cL(0,B.co)
r.l(new C.cH9(r,a0,a1))
t=4
j=a0.c
w=j==="materias"?7:9
break
case 7:i={}
j=r.d
h=a0.x
q=A.aQ9(j,h.length===0?a0.b:h)
j=q
g=j==null?null:j.c
if(g==null)g=D.Mt
i.a=g
w=g.length===0&&C.HS()!=null?10:11
break
case 10:t=13
w=16
return A.b(A.YU(a0.b),$async$A0)
case 16:p=a3
o=A.a([],x._)
for(j=J.ag(p);j.t();){n=j.gC(j)
J.bh(o,new A.pq(n.a,n.c,D.Mu))}i.a=o
t=4
w=15
break
case 13:t=12
e=s.pop()
m=A.U(e)
l=A.aj(e)
w=15
break
case 12:w=4
break
case 15:case 11:if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cHa(i,r))
w=a1!=null?17:18
break
case 17:w=19
return A.b(r.Lh(a1),$async$A0)
case 19:case 18:w=8
break
case 9:w=j==="sumulas"||j==="jurisprudencia"?20:22
break
case 20:if(r.c!=null)r.l(new C.cHb(r))
w=21
break
case 22:r.a.toString
w=23
return A.b(C.aQr(a0).bZ(new C.cHc()),$async$A0)
case 23:k=a3
if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cHd(r,k))
case 21:case 8:t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c!=null)r.l(new C.cHe(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$A0,v)},
Lh(d){return this.b3X(d)},
b3X(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Lh=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=r.dx
if(m==null){w=1
break}r.ok.cL(0,B.co)
r.l(new C.cHf(r,d))
if(d.c.length!==0){w=1
break}t=4
p=d.a
w=7
return A.b(A.aQy(m.b,p),$async$Lh)
case 7:q=f
if(r.c!=null){o=r.dy
p=(o==null?null:o.a)!==p}else p=!0
if(p){w=1
break}r.l(new C.cHg(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.l(new C.cHh(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Lh,v)},
btz(){var w,v=this
if(v.dy!=null){v.l(new C.cIM(v))
v.ok.cL(0,B.co)
return}if(v.dx!=null){v.l(new C.cIN(v))
v.ok.cL(0,B.co)
return}if(v.at!=="todos"){v.l(new C.cIO(v))
return}v.a.toString
w=v.c
w.toString
A.fF(w)},
rw(d,e,f,g,h){return this.bFJ(d,e,f,g,h)},
bFI(d,e,f,g){return this.rw(d,e,f,g,"")},
aFc(d,e,f,g){return this.rw("",d,e,f,g)},
bFJ(a4,a5,a6,a7,a8){var w=0,v=A.k(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$rw=A.f(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.ajL(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cF(a7,A.P("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.ax(x.N)
for(g=J.ag(D.om.gbS(D.om));g.t();){f=g.gC(g)
if(q.f.U(0,A.l(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k2===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.OG(),$async$rw)
case 5:w=1
break
case 4:w=6
return A.b(q.bgU(h),$async$rw)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.l(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.A1(e,a1,a5,p,a7,a8),$async$rw)
case 9:w=1
break
case 8:h=q.k2===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.OG(),$async$rw)
case 12:w=1
break
case 11:q.l(new C.cIz(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bh(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bh(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bh(n,a4)
m=J.Af(n," ")
q.a.toString
w=17
return A.b(C.e9m().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$rw)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.U(0,l.d+"|mapa_mental")
q.l(new C.cIA(q,l,k))
w=18
return A.b(q.A1(l,a1,a5,p,a7,a8),$async$rw)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.U(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.W(x.q).f
n.aw(A.bQ(null,null,null,null,null,B.r,null,A.d(j instanceof C.xX?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.l9,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.cIB(q))
w=r.pop()
break
case 16:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$rw,v)},
A1(d,e,f,g,h,i){return this.b45(d,e,f,g,h,i)},
b45(d,e,f,g,h,i){var w=0,v=A.k(x.H),u,t=this,s,r
var $async$A1=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ZL(e,f,g,h,i),$async$A1)
case 3:s=t.c
if(s==null){w=1
break}r=A.bJ(new C.cHi(d),null,x.H)
w=4
return A.b(A.ah(s,!1).aG(r),$async$A1)
case 4:case 1:return A.i(u,v)}})
return A.j($async$A1,v)},
bgU(d){var w,v=null,u=D.om.gbO(D.om),t=u.hZ(u,new C.cHQ())
u=D.om.gbO(D.om)
w=u.eU(u,new C.cHR()).bz(0)
u=this.c
u.toString
return A.dj(B.F,v,new C.cHS(this,t,d,w),v,u,!0,!0,!0,v,v,!1,!1,x.N)},
atk(d,e,f,g,h){var w,v,u,t=null,s=A.p(g?18:14),r=g?58:40,q=g?58:40,p=B.bn.j(g?0.3:0.14),o=g?A.a3(B.cL.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.o(t,A.af(m,l,t,t,t,g?32:23),B.h,t,t,new A.q(p,t,o,t,t,t,B.ab),t,q,t,t,t,t,t,r)
r=n[0]
r=A.dF(B.a9,A.d(r,t,1,t,t,!1,A.ae(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.J,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.b8)
q=g?5:4
p=x.p
q=A.a([r,new A.a2(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.u,t,t,A.ae(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.PH,t,!0,B.Qs,t,t,t))
w=A.u(q,B.n,t,B.al,B.e,0,B.i)
r=e.a
q=x.O
v=new C.a94(g,h,f,new A.N("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bvU:t
m=g?t:D.aNp
l=g?B.bn:B.cA
l=A.a3(l,g?1.6:1)
u=g?A.a([new A.bI(0,B.ak,B.bn.j(0.28),B.kp,18)],x.V):t
p=g?A.cI(s,new A.aP(B.U,t,B.a1,B.r,A.a([D.cSX,new A.z(D.aXX,A.u(A.a([A.H(A.a([k,B.dU,A.Q(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.y,new A.bV(B.aQ,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.X,t):new A.z(D.aWU,A.H(A.a([k,B.oz,A.Q(w,1),B.ag,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aM(!1,B.B,!0,s,A.au(!1,s,!0,A.o(t,p,B.h,t,new A.az(0,1/0,o,1/0),new A.q(m,t,l,s,u,n,B.k),t,t,t,t,B.T,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cHy(d,e),t,t,t,t,t,t,t),B.h,B.F,0,new A.N("mapas-formato-"+r,q),t,t,t,t,B.N)},
OG(){var w=0,v=A.k(x.H),u=this,t
var $async$OG=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dj(B.F,null,new C.cIk(),null,t,!0,!0,!1,null,null,!1,!1,x.H),$async$OG)
case 2:return A.i(null,v)}})
return A.j($async$OG,v)},
B(d){var w,v,u=this,t=null,s=A.a([u.dx==null?u.bGD(d):u.bGE(d)],x.p)
if(u.k1){w=B.A.j(0.86)
v=A.p(22)
s.push(A.cU(0,new A.fq(w,!0,A.aW(A.o(t,D.aQY,B.h,t,t,new A.q(B.w,t,A.a3(B.cA,1),v,t,t,B.k),t,t,t,t,B.ww,t,t,300),t,t,t),t),t))}return A.aM(!1,B.B,!0,t,new A.aP(B.U,t,B.a1,B.r,s,t),B.h,B.S,0,t,t,t,t,t,B.N)},
bGD(d){var w,v,u=this,t=null,s=A.a7(d,B.Y,x.w).w.a.a>=1024,r=s?56:16,q=B.b.u(u.ax).length!==0,p=q?u.bCo():C.dCA(u.Zl(u.as),u.ax),o=new C.cIC(),n=u.arl(d,s),m=s?n:n-32,l=x.p
m=A.a([new A.d9(new A.aP(B.U,t,B.a1,B.h,A.a([new A.z(new A.L(0,m,0,0),u.b94(s),t),u.btv(d)],l),t),t),new A.jG(new A.L(r,14,r,0),new A.d9(o.$1(u.b6Q()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.jG(new A.L(r,16,r,48),new A.d9(o.$1(A.u(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,B.iv,t,t,t),B.y,new C.cID(u,p).$0()],l),B.aB,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.jG(new A.L(r,20,w,0),new A.d9(o.$1(u.bDY()),t),t),new A.jG(new A.L(r,24,r,0),new A.d9(o.$1(u.bhy()),t),t),new A.jG(new A.L(r,24,r,48),new A.d9(o.$1(u.bDZ()),t),t)],l))}return A.ra(t,B.r,t,B.E,B.bR,t,t,!1,t,t,B.C,m)},
bCo(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=A.dD(a0.ax),a3=A.a([],x.A),a4=A.ax(x.N)
for(w=a0.gaGf(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.dD(t.b+" "+t.d)
if(A.f4(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.ag(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.I)(s),++u){m=s[u]
l=m.a
k=A.dD(l)
if(A.f4(k,a2,0)){t=B.c.f3(a0.gB5(),new C.cIl(v),new C.cIm(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.ip(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.I)(k),++g){f=k[g]
e=f.b
d=A.dD(e)
if(!A.f4(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.ip(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c3(a3,0,A.cF(100,"count",x.S),x.L).bz(0)},
btv(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="PlayfairDisplay",a0=x.w,a1=A.a7(a3,B.Y,a0).w.a.a>=1024,a2=a1?0:A.a7(a3,B.bp,a0).w.r.b
a0=this.arl(a3,a1)
w=A.cU(0,new A.mM(A.dw("assets/images/praticar/mapas-mentais-hero.webp",D.RN,e,e,e,e,new C.cI_(),!1,B.b1,B.aY,!0,e,e,e,e,e),D.RN,e),e)
v=a1?56:16
u=a1?16:14+a2
t=a1?56:16
s=a1?14:18
r=B.A.j(0.42)
q=B.f.j(0.14)
q=A.aM(!1,B.B,!0,e,A.au(!1,e,!0,B.P9,B.an,!0,e,e,e,e,e,e,e,e,e,e,e,this.gaAa(),e,e,e,e,e,e,e),B.h,r,0,e,e,new A.fd(0,new A.an(q,1,B.z,-1)),e,e,B.N)
r=a1?8:14
p=a1?25:28
o=x.g5
p=A.d("Mapas",e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,d,e,e,p,e,e,B.aC,e,1.02,!0,e,e,e,e,e,A.a([new A.f1(B.A,B.I,8)],o),e,e),e,e,e)
n=a1?27:30
o=A.d("Mentais",e,e,e,e,e,A.ae(e,e,A.dc(4290807036),e,e,e,e,e,d,e,e,n,B.bk,e,B.D,e,1.02,!0,e,e,e,e,e,A.a([new A.f1(A.dc(2796049911),B.I,14)],o),e,e),e,e,e)
n=a1?5:8
m=x.p
l=A.H(A.a([A.o(e,e,B.h,e,e,new A.q(e,e,e,A.p(999),e,D.bx5,B.k),e,e,e,e,e,e,e,3),B.jz,D.b03],m),B.aB,e,B.d,B.e,0,e,e)
k=a1?8:9
j=this.r
if(j==null)i="Contando mapas mentais..."
else i=j===1?"1 mapa mental dispon\xedvel":A.A4(j)+" mapas mentais dispon\xedveis"
h=B.A.j(0.48)
g=A.p(999)
f=A.a3(B.cL.j(0.58),1)
return A.o(e,new A.aP(B.U,e,B.a1,B.r,A.a([w,D.cSH,D.cTj,A.cU(0,new A.z(new A.L(v,u,t,s),A.u(A.a([q,new A.a2(e,r,e,e),p,o,new A.a2(e,n,e,e),new A.nW(l,e),new A.a2(e,k,e,e),A.bu(e,e,e,new A.eU(!0,new A.bV(B.a9,e,e,new A.b8(D.aAW,A.dF(B.a9,A.o(e,A.H(A.a([D.bbI,B.kw,A.d(i,e,1,e,e,e,D.dgo,e,e,e)],m),B.j,e,B.d,B.H,0,e,e),B.h,e,e,new A.q(h,e,f,g,B.a3v,e,B.k),e,e,D.dQR,e,B.wp,e,e,e),B.h,B.b8),e),e),e),!1,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,i,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a6,e),B.bx],m),B.n,e,B.d,B.e,0,B.i),e),e)],m),e),B.X,e,e,D.aBn,e,a0,D.dQB,B.t8,e,e,e,e)},
arl(d,e){var w,v,u=e?0:A.a7(d,B.bp,x.w).w.r.b,t=A.cl(d,B.bB)
t=t==null?null:t.gbY()
w=(t==null?B.aZ:t).aY(0,10)/10
v=w>1?B.l.a0((w-1)*160,0,110):0
return(e?225:250+u)+v},
b6Q(){var w=this,v=null,u=A.p(26),t=A.a3(B.cA,1)
return A.o(v,A.H(A.a([w.Wp(B.dO,"Favoritos",new C.cHp(w)),w.Wp(B.f6,"Recentes",new C.cHq(w)),w.Wp(B.dl,"Sugeridos",new C.cHr(w)),w.Wp(B.hc,"Sobre",new C.cHs(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.q(B.w,v,t,u,v,v,B.k),v,v,D.dOZ,v,D.aZC,v,v,v)},
Wp(d,e,f){var w=null
return A.Q(A.aM(!1,B.B,!0,A.p(18),A.au(!1,A.p(18),!0,new A.z(D.aZj,A.u(A.a([A.af(d,B.cL,w,w,w,22),B.fd,A.d(e.toUpperCase(),w,1,B.u,w,w,D.dqJ,w,w,w)],x.p),B.j,w,B.d,B.H,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.F,0,w,w,w,w,w,B.N),1)},
b94(d){var w=this,v=null,u=w.ae0(w.k4,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.cHu(w),w.ax),t=d?B.td:B.wt,s=x.p
return A.o(v,new A.aP(B.U,v,B.a1,B.r,A.a([B.E5,new A.z(t,d?A.H(A.a([D.b_W,B.dU,new A.a2(520,v,u,v)],s),B.j,v,B.d,B.e,0,v,v):A.u(A.a([D.dBg,B.a2,u],s),B.j,v,B.d,B.e,0,B.i),v)],s),v),B.X,v,v,new A.q(v,v,v,B.cq,v,B.tK,B.k),v,v,D.dQA,v,v,v,v,v)},
ae0(d,e,f,g){var w=null,v=A.p(999),u=A.a3(B.f.j(0.15),1),t=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.o(w,B.mD,B.h,w,w,D.SN,w,40,w,B.du,w,w,w,40)
return A.o(w,A.cL(w,B.t,!1,w,!0,B.r,w,A.cN(),d,w,w,w,w,w,2,A.e9(w,B.kM,w,B.Jj,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.aT(w,w,w,w,A.af(B.cB,B.f.j(0.72),w,w,w,18),w,w,new C.cHv(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aI,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,B.ix,!0,B.ai,w,B.aV,w,w,w,w),B.h,w,w,new A.q(B.jd,w,u,v,w,w,B.k),w,60,D.dSe,w,w,w,w,w)},
agt(d){var w=null
return new A.z(B.cv,A.H(A.a([A.o(w,w,B.h,w,w,new A.q(B.bn,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,4),B.O,A.Q(A.d(d.toUpperCase(),w,1,B.u,w,w,B.PQ,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bDY(){var w,v=this,u=null,t=v.gB5(),s=v.c
s.toString
s=A.a7(s,B.Y,x.w).w
w=v.agt("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.u(A.a([w,B.y,new A.a2(u,164,A.fQ(!0,180,u,new C.cIn(v,t),t.length,u,new A.L(0,0,s,0),B.dY,u,B.G,new C.cIo(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
baa(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.Cs[B.m.a_(e,8)],i=l.c
i.toString
i=A.a7(i,B.Y,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.p(18)
i=i.a.a>=1024?176:148
t=A.p(18)
s=A.a3(j.j(0.42),1)
r=A.a([j.j(0.42),D.aPC,D.aPd],x.W)
q=A.b9(k,A.af(l.NT(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.p(12)
n=A.a3(j.j(0.45),1)
o=A.o(k,A.af(l.NT(d),j,k,k,k,21),B.h,k,k,new A.q(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?B.k5:B.dO
m=x.p
return A.aM(!1,B.B,!0,k,A.au(!1,u,!0,A.o(k,new A.aP(B.U,k,B.a1,B.r,A.a([q,new A.z(B.bK,A.u(A.a([A.H(A.a([o,B.bx,A.aT(k,k,k,k,A.af(n,v?B.cL:B.a0,k,k,k,18),k,k,new C.cHw(l,d),k,k,k,p,B.dM)],m),B.j,k,B.d,B.e,0,k,k),B.bx,A.d(C.dmP(d.b),k,2,B.u,k,k,D.drw,k,k,k),B.ad,A.d(d.d,k,2,B.u,k,k,E.yS,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.X,k,k,new A.q(k,k,s,t,D.bJA,new A.b1(B.aS,B.b3,B.R,r,B.dv,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.N("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.cHx(l,d),k,k,k,k,k,k,k),B.h,B.F,0,k,k,k,k,k,B.N)},
bhy(){return A.u(A.a([this.agt("Explorar Cat\xe1logo"),B.y,A.dt(new C.cHV(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
VR(d){return this.b2V(d)},
b2V(d){var w=0,v=A.k(x.H),u=this,t,s,r,q,p,o,n
var $async$VR=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.cH6(u,d))
t=d.a
s=u.Zl(t)
r=D.DB.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aE()
p=new A.cO(B.bs,t)
o=u.c
o.toString
w=2
return A.b(A.dj(B.S,null,new C.cH7(n,u,s,d,r,q,p),B.p_,o,!0,!0,!0,B.dK,null,!1,!0,x.H),$async$VR)
case 2:p.a5$=t
p.Z$=0
return A.i(null,v)}})
return A.j($async$VR,v)},
bsv(d,e){var w=this,v=null,u=D.Cs[B.m.a_(e,8)],t=d.a,s=B.c.k(w.w,t),r=w.f.U(0,t),q=A.p(16),p=x.O,o=A.p(16),n=A.a3(B.cA,1),m=A.af(w.NT(d),u,new A.N("mapas-explorar-icone-"+t,p),v,v,27),l=x.p,k=A.a([A.d(d.b,v,2,B.u,v,v,B.Q1,v,v,v)],l),j=d.d
if(j.length!==0)k.push(A.d(j,v,1,B.u,v,v,B.jG,v,v,v))
m=A.a([new A.a2(44,44,m,v),B.W,A.Q(A.u(k,B.n,v,B.al,B.e,0,B.i),1)],l)
if(r)m.push(D.cH4)
l=s?"Remover dos favoritos":"Favoritar"
k=s?B.k5:B.dO
m.push(A.aT(v,v,v,v,A.af(k,s?B.cL:B.a0,v,v,v,18),v,v,new C.cI5(w,d),v,v,v,l,B.dM))
m.push(E.BT)
return A.aM(!1,B.B,!0,q,A.au(!1,v,!0,A.o(v,A.H(m,B.j,v,B.d,B.e,0,v,v),B.h,v,B.H6,new A.q(v,v,n,o,v,v,B.k),v,v,v,v,B.wq,v,v,v),v,!0,v,v,v,v,new A.N("mapas-explorar-item-"+t,p),v,v,v,v,v,v,new C.cI6(w,d),v,v,v,v,v,v,v),B.X,B.w,0,v,v,v,v,v,B.N)},
azM(d,e){var w=null,v=D.Cs[B.m.a_(e,8)],u=x.p
return A.au(!1,w,!0,A.o(w,A.H(A.a([A.af(this.NT(d),v,w,w,w,24),B.c8,A.Q(A.u(A.a([A.d(C.dmP(d.b),w,1,B.u,w,w,B.Fd,w,w,w),A.d(d.d,w,1,B.u,w,w,B.bo,w,w,w)],u),B.n,w,B.al,B.e,0,B.i),1),B.W,A.af(B.c_,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.fO,w,w,w,w,w,D.aX9,w,w,w),w,!0,w,w,w,w,new A.N("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.cI2(this,d),w,w,w,w,w,w,w)},
bDZ(){var w=this.gB5()
return A.u(A.a([this.agt("\xc1reas do Direito"),B.y,A.dt(new C.cIq(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
axW(d){var w,v,u,t=this,s=null
if(d.length===0)return t.FH("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dt(new C.cHY(t,A.c3(d,0,A.cF(t.ch,"count",x.S),A.R(d).c).bz(0)))],w)
if(d.length>t.ch){u=A.h_(s,s,s,s,s,s,s,s,s,B.f,s,s,B.i5,s,s,B.rn,s,s,s,s)
B.c.v(v,A.a([B.K,A.fZ(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.cHZ(t),u)],w))}return A.u(v,B.aB,s,B.d,B.e,0,B.i)},
NT(d){var w,v=A.dD(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cI
if(B.b.k(v,"civil"))return B.mz
if(B.b.k(v,"constitucional"))return B.cc
if(B.b.k(v,"trabalho"))return B.k8
if(B.b.k(v,"tribut"))return B.tA
if(B.b.k(v,"administr"))return B.eJ
if(B.b.k(v,"consumidor"))return B.Zi
if(B.b.k(v,"previd"))return B.e2
if(B.b.k(v,"ambiental"))return B.tx
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cI
w=d.c
if(w==="materias")return B.bf
if(w==="constituicoes")return B.eJ
if(w==="leis_penais")return B.cI
if(w==="estatutos")return B.hJ
return B.bS},
bb0(d,e){var w,v=this,u=null,t=D.Cs[B.m.a_(e,8)],s=d.a,r=B.c.k(v.w,s),q=v.f.U(0,s),p=A.p(16),o=A.o(u,u,B.h,u,u,new A.q(t.j(0.24),u,A.a3(B.cA,1),D.azH,u,u,B.k),u,14,u,B.pE,u,u,u,64),n=A.a3(B.cA,1),m=x.p,l=A.a([A.af(v.NT(d),t,u,u,u,27),B.bx],m)
if(q){w=A.p(6)
l.push(A.o(u,D.dzt,B.h,u,u,new A.q(B.Ub,u,A.a3(B.Vz,1),w,u,u,B.k),u,u,u,u,B.JN,u,u,u))}w=r?B.k5:B.dO
l.push(A.aT(u,u,u,u,A.af(w,r?B.cL:B.a0,u,u,u,18),u,u,new C.cHN(v,d),u,u,u,u,B.dM))
l=A.a([A.H(l,B.j,u,B.d,B.e,0,u,u),B.bx,A.d(C.dmP(d.b),u,2,B.u,u,u,D.dtI,u,u,u)],m)
w=d.d
if(w.length!==0)B.c.v(l,A.a([B.ck,A.d(w,u,1,B.u,u,u,E.yS,u,u,u)],m))
return A.aM(!1,B.B,!0,u,A.au(!1,p,!0,A.u(A.a([o,A.Q(A.o(u,A.u(l,B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.q(B.w,u,n,D.azv,u,u,B.k),u,u,u,u,B.ms,u,u,1/0),1)],m),B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,new A.N("mapas-item-"+s,x.O),u,u,u,u,u,u,new C.cHO(v,d),u,u,u,u,u,u,u),B.h,B.F,0,u,u,u,u,u,B.N)},
uH(d){return this.bHo(d)},
bHo(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o
var $async$uH=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.f3(t.gB5(),new C.cIH(s),new C.cII(d))
q=A.aQ9(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.hJ(new A.T(o,new C.cIJ(s),A.R(o).i("T<1>")))}w=5
return A.b(t.A0(r,p),$async$uH)
case 5:w=1
break
case 4:w=B.b.R(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aFc(B.c.f3(t.gB5(),new C.cIK(d),new C.cIL(d)),"tema",d.b,B.b.u(B.c.gam(d.d.split("\xb7")))),$async$uH)
case 8:w=1
break
case 7:w=9
return A.b(t.aqx(d),$async$uH)
case 9:case 1:return A.i(u,v)}})
return A.j($async$uH,v)},
aw6(d,e){var w=null,v=A.p(16),u=x.p
v=A.a([A.o(w,D.b7O,B.h,w,w,new A.q(B.w,w,A.a3(B.cA,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.am,A.d(d,w,w,w,w,w,D.aq0,B.L,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.K,A.fZ(B.dx,w,e,w)],u))
return new A.z(B.Xs,A.u(v,B.j,w,B.d,B.e,0,B.i),w)},
FH(d){return this.aw6(d,null)},
B6(d){return this.buo(d)},
buo(d){var w=0,v=A.k(x.H),u=this,t
var $async$B6=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u.l(new C.cIg(u,d))
t=u.c
t.toString
w=2
return A.b(A.dj(B.F,null,new C.cIh(u,d),null,t,!0,!0,!0,null,null,!1,!1,x.H),$async$B6)
case 2:if(u.c!=null)u.l(new C.cIi(u))
return A.i(null,v)}})
return A.j($async$B6,v)},
bsG(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([q.atn(u[s],e),B.fq],w))
return A.u(v,B.aB,null,B.d,B.e,0,B.i)}return q.axW(C.ecp(q.Zl(q.as),new A.aS(Date.now(),0,!1)))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.FH(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.I)(r),++s)B.c.v(v,A.a([q.atn(r[s],e),B.fq],w))
return A.u(v,B.aB,null,B.d,B.e,0,B.i)},
atn(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bU
w=J.O(l)
v=C.dk(w.h(l,"label")).length===0?d:C.dk(w.h(l,"label"))
u=C.dk(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.p(16)
s=A.p(16)
r=A.p(16)
q=A.a3(B.cA,1)
p=A.d(v,m,2,B.u,m,m,B.iw,m,m,m)
o=D.DB.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aM(!1,B.B,!0,w,A.au(!1,s,!0,A.o(m,A.H(A.a([D.b8n,B.W,A.Q(A.u(A.a([p,B.ck,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,B.jG,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),B.q1],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.q(m,m,q,r,m,m,B.k),m,m,m,m,B.bK,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cHM(this,e,d),m,m,m,m,m,m,m),B.h,B.w,0,m,m,m,m,m,B.N)},
La(d){return this.b2W(d)},
b2W(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$La=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bU
s=J.O(j)
r=C.dk(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.dk(s.h(j,"item_key"))
q=t.gaGf()
p=A.hJ(new A.T(q,new C.cH8(r),A.R(q).i("T<1>")))
if(p==null){q=C.dk(s.h(j,"item_label")).length===0?C.dk(s.h(j,"label")):C.dk(s.h(j,"item_label"))
o=C.dk(s.h(j,"categoria")).length===0?"materias":C.dk(s.h(j,"categoria"))
n=C.dk(s.h(j,"area"))
m=C.dk(s.h(j,"slug"))
l=C.dk(s.h(j,"lei_id"))
p=new C.ip(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dk(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dk(s.h(j,"label"))
o=C.dk(s.h(j,"tema"))
w=5
return A.b(t.A1(k,d,p,q,C.dk(s.h(j,"subtema")),o),$async$La)
case 5:w=1
break
case 4:w=6
return A.b(t.aqx(p),$async$La)
case 6:case 1:return A.i(u,v)}})
return A.j($async$La,v)},
bFH(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.cIx(),f=new C.cIy()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
w.push(new A.e0([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.bJp
w=x.p
v=A.a([D.dx9,B.M,D.dxD,B.aD],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.I)(r),++t){q=new A.am(18,18)
p=new A.an(B.cA,1,B.z,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.am(14,14)
l=new A.an(o[3].j(0.3),1,B.z,-1)
m=A.o(h,A.af(o[4],o[3],h,h,h,27),B.h,h,h,new A.q(n,h,new A.bg(l,l,l,l),new A.aB(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,B.jH,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.aqz,h,h,h)
j=B.A.j(0.32)
i=new A.am(10,10)
l=new A.an(B.cA,1,B.z,-1)
B.c.v(v,A.a([A.o(h,new A.aV(B.G,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.c8,new A.aN(1,B.P,A.u(A.a([n,B.en,k,B.Pb,A.o(h,A.u(A.a([D.dAO,B.ad,A.d(o[2],h,h,h,h,h,D.dim,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.q(j,h,new A.bg(l,l,l,l),new A.aB(i,i,i,i),h,h,B.k),h,h,h,h,D.aWq,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.q(B.w,h,new A.bg(p,p,p,p),new A.aB(q,q,q,q),h,h,B.k),h,h,h,h,B.e1,h,h,h),B.am],w))}return A.aW(new A.b8(B.zw,A.u(v,B.aB,h,B.d,B.e,0,B.i),h),h,h,h)},
bGE(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dx
n.toString
w=A.a7(d,B.Y,x.w).w.a.a>=1024?56:16
v=B.f.j(0.08)
v=A.aM(!1,B.B,!0,o,A.au(!1,o,!0,D.das,B.an,!0,o,o,o,o,o,o,o,o,o,o,o,p.gaAa(),o,o,o,o,o,o,o),B.h,v,0,o,o,B.an,o,o,B.N)
u=D.DB.h(0,n.c)
if(u==null)u="Cat\xe1logo"
t=p.dy
s=t==null
r=s?"":" \u203a "+n.b
r=A.d("In\xedcio \u203a "+u+r,o,1,B.u,o,o,B.jG,o,o,o)
u=s?o:t.a
t=x.p
u=A.a([v,B.c8,A.Q(A.u(A.a([r,B.ck,A.d(u==null?n.b:u,o,1,B.u,o,o,B.jH,o,o,o)],t),B.n,o,B.d,B.e,0,B.i),1)],t)
v=n.d
if(B.b.k(v,"\xb7")){s=B.bn.j(0.18)
r=A.p(7)
q=A.a3(B.bn.j(0.35),1)
u.push(A.o(o,A.d(B.b.u(B.c.gN(v.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.dfo,o,o,o),B.h,o,o,new A.q(s,o,q,r,o,o,B.k),o,o,o,o,B.nP,o,o,o))}return A.u(A.a([A.o(o,A.aW(new A.b8(D.Sr,A.H(u,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,B.Ha,o,o,o,o,new A.L(w,12,w,12),o,o,o),A.Q(A.dt(new C.cIG(p,w,n)),1)],t),B.j,o,B.d,B.e,0,B.i)},
bsK(d){var w,v,u,t,s,r,q=this,p=A.dD(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fr,v<u.length;++v){if(w){u=A.dD(u[v].a)
u=A.f4(u,p,0)}else u=!0
if(u)o.push(new A.Y(v,q.fr[v]))}B.c.bG(o,new C.cIc())
if(o.length===0)return q.FH("Nenhum t\xf3pico encontrado.")
w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.I)(o),++s){r=o[s]
B.c.v(u,A.a([q.bsA(d,r.b,r.a),B.y],w))}return A.u(u,B.aB,null,B.d,B.e,0,B.i)},
bsA(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.ajL(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.U(0,q),n=A.p(18),m=A.p(18),l=A.a3(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.dp3,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.bo,s,s,s)],u)
if(o)B.c.v(v,A.a([B.O,D.ars],u))
r=A.Q(A.u(A.a([r,B.fd,A.H(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?B.k5:B.dO
return A.aM(!1,B.B,!0,s,A.au(!1,n,!0,A.o(s,A.H(A.a([D.cHA,B.dU,r,A.aT(s,s,s,s,A.af(v,p?B.cL:B.a0,s,s,s,19),s,s,new C.cI9(t,q,d,e),s,s,s,w,B.dM),B.kc],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.q(D.aLm,s,l,m,s,s,B.k),s,s,s,s,D.aXV,s,s,s),s,!0,s,s,s,s,new A.N("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.cIa(t,e),s,s,s,s,s,s,s),B.h,B.F,0,s,s,s,s,s,B.N)},
bsJ(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.dy
k.toString
w=A.dD(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fx,t<s.length;++t){if(u){s=A.dD(s[t].b)
s=A.f4(s,w,0)}else s=!0
if(s)v.push(new A.Y(t,m.fx[t]))}if(v.length===0)return m.FH("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.a7(u,B.aP,x.w).w.ax?B.a4:B.W6
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,B.iv,l,l,l),B.y],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.I)(v),++o){n=v[o]
B.c.v(q,A.a([m.bsz(d,k,n.b,n.a),B.fq],r))}return A.lm(new C.cIb(),A.u(q,B.aB,l,B.d,B.e,0,B.i),B.aM,u,new A.N("mapas-subtemas-"+s,x.O),new A.bf(0,1,x.Y),x.i)},
bsz(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.ajL(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.p(14),l=A.a3(B.cA,1),k=B.bn.j(0.14),j=A.a3(B.bn.j(0.3),1)
j=A.o(r,A.aW(A.d(""+(g+1),r,r,r,r,r,B.apE,r,r,r),r,r,r),B.h,r,r,new A.q(k,r,j,r,r,r,B.ab),r,29,r,r,r,r,r,29)
q=B.b.u(q)
w=B.b.cF(q,A.P("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.Q(A.d(w.length===0?q:w,r,r,r,r,!0,D.dhA,r,r,r),1)
k=o?B.k5:B.dO
k=A.aT(r,r,r,r,A.af(k,o?B.cL:B.a0,r,r,r,19),r,r,new C.cI7(s,p,d,f,e),r,r,r,r,r)
v=n==null
u=v?B.iE.j(0.18):B.iE
t=v?B.cL:B.f
u=A.bT(u,r,r,r,r,t,r,B.kv,B.wr,r,r,v?D.Sf:B.x,r,r)
return A.o(r,A.H(A.a([j,B.W,q,k,A.cp(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cI8(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.w,r,l,m,r,r,B.k),r,r,r,r,B.ms,r,r,r)},
b57(d,e,f){var w=null,v=new C.cHj(this),u=A.p(999),t=A.a3(B.cA,1)
return A.o(w,A.H(A.a([v.$4("todos",D.b3f,"Todos",f),v.$4("capitulos",B.bf,"Cap\xedtulos",d),v.$4("favoritos",B.k5,"Favoritos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.q(B.w,w,t,u,w,w,B.k),w,w,w,w,B.ek,w,w,w)},
bFD(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2={},b3=A.dD(b0.ay),b4=J.cw(b0.fy,new C.cIs(b3)),b5=A.B(b4,b4.$ti.i("D.E"))
b4=A.R(b5).i("T<1>")
w=A.B(new A.T(b5,new C.cIt(b0,b6),b4),b4.i("D.E"))
b4=x.N
v=A.ax(b4)
for(u=b5.length,t=0;s=b5.length,t<s;b5.length===u||(0,A.I)(b5),++t){s=b5[t].f
if(s.length!==0)v.E(0,s)}r=v.a
q=b0.cx==="favoritos"?w:b5
p=b0.b57(r,w.length,s)
if(q.length===0)return new A.d9(A.u(A.a([p,b0.FH(b0.cx==="favoritos"?"Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei.")],x.p),B.aB,b1,B.d,B.e,0,B.i),b1)
v=x.S
o=A.c3(q,0,A.cF(b0.CW,"count",v),A.R(q).c).bz(0)
n=B.c.aX(o,new C.cIu())
u=b0.c
u.toString
u=A.cl(u,B.bB)
m=u==null?b1:u.gbY()
if(m==null)m=B.aZ
l=b6.a+"|"+b0.cx+"|"+b0.ay+"|"+B.l.ac(b7)+"|"+B.l.aS(m.aY(0,10),2)+"|"+o.length+"|"+n+"|"+B.c.gN(o).b+"|"+B.c.gam(o).b
b2.a=null
if(b0.cy===l)b2.a=b0.db
else{k=B.l.a0(b7-28-48-76,80,1/0)
for(u=o.length,s=x.x,j=x.R,i=x.D,h=0,t=0;t<o.length;o.length===u||(0,A.I)(o),++t){g=o[t]
f=A.P("^art\\.?\\s*",!1,!1,!1,!1)
e=A.fI(g.b,f,"",0)
f=b0.c.W(i)
if(f==null)f=B.Av
d=A.a([new A.bj("Art. "+e,b1,b1,B.a5,b1,b1,b1,b1,b1,b1,D.drk)],j)
a0=g.d
if(a0.length!==0)d.push(new A.bj(" \xb7 "+a0,b1,b1,B.a5,b1,b1,b1,b1,b1,b1,D.dgc))
a0=b0.c.W(s).w
a1=m.q(0,B.ht)?new A.k5(1):m
a2=new A.rZ(new A.bj(b1,d,b1,B.a5,b1,b1,b1,b1,b1,b1,f.w),B.ai,a0,a1,b1,b1,b1,b1,B.bW,b1,B.cw)
a2.SH(k)
f=a2.b.a.c
if(f.gb9(f)>h){f=a2.b.a.c
h=f.gb9(f)}a2.p()}a3=n?5+m.aY(0,12)*1.4*2:0
a4=28+h+a3+2
a5=a4<76?76:a4
b2.a=a5
b0.cy=l
b0.db=a5}u=x.u
a6=A.a([],u)
if(b0.cx==="capitulos")for(u=o.length,a7=b1,t=0;t<o.length;o.length===u||(0,A.I)(o),++t){g=o[t]
a8=g.f
if(a8!==a7){a6.push(new A.Y(a8,b1))
a7=a8}a6.push(new A.Y(b1,g))}else{u=A.a([],u)
for(s=o.length,t=0;t<o.length;o.length===s||(0,A.I)(o),++t)u.push(new A.Y(b1,o[t]))
B.c.v(a6,u)}a9=A.C(b4,v)
for(b4=q.length,t=0;v=q.length,t<v;q.length===b4||(0,A.I)(q),++t){v=q[t].f
u=a9.h(0,v)
a9.m(0,v,(u==null?0:u)+1)}switch(b0.cx){case"favoritos":b4=v===1?"1 favorito nesta lei":A.A4(v)+" favoritos nesta lei"
break
case"capitulos":b4=A.A4(v)+" artigos em "+A.A4(r)+" cap\xedtulos"
break
default:b4=A.A4(v)+" artigos"
break}v=x.p
v=A.a([new A.d9(A.u(A.a([p,B.am,A.d(b4,b1,b1,b1,b1,b1,B.iv,b1,b1,b1),B.y],v),B.aB,b1,B.d,B.e,0,B.i),b1),new A.rT(new A.o8(new C.cIv(b2,b0,a6,a9,b6,n),a6.length,!0,!0,!0,0,A.x4(),b1),b1)],v)
if(q.length>o.length){b4=A.h_(b1,b1,b1,b1,b1,b1,b1,b1,b1,B.cL,b1,B.kv,b1,b1,b1,B.rn,b1,b1,b1,b1)
v.push(new A.d9(new A.z(B.i5,A.fZ(A.d("Mostrar mais artigos ("+(q.length-o.length)+" restantes)",b1,b1,b1,b1,b1,b1,b1,b1,b1),D.dP_,new C.cIw(b0),b4),b1),b1))}return new C.avX(v,b1)},
btw(d,e,f,g){var w,v,u,t,s=this,r=null,q=B.b.cF(e.b,A.P("^art\\.?\\s*",!1,!1,!1,!1),""),p=C.ajL(d,q,"artigo"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=C.ecU(e.c),l=A.p(14),k=A.a3(B.cA,1),j=A.a([A.bZ(r,r,r,r,r,r,r,r,r,D.dsH,"Art. "+q)],x.R),i=e.d
if(i.length!==0)j.push(A.bZ(r,r,r,r,r,r,r,r,r,D.dsR," \xb7 "+i))
i=x.p
j=A.a([A.f8(A.bZ(j,r,r,r,r,r,r,r,r,r,r),r,r,r,r,r)],i)
if(g){w=s.c
w.toString
w=A.cl(w,B.bB)
w=w==null?r:w.gbY()
w=(w==null?B.aZ:w).aY(0,12)
v=m.length===0?r:new A.bV(B.aS,r,r,A.d(m,r,2,B.u,r,r,B.Qq,r,r,r),r)
B.c.v(j,A.a([B.fd,new A.a2(r,w*1.4*2,v,r)],i))}j=A.Q(A.u(j,B.n,r,B.d,B.e,0,B.i),1)
w=o?B.k5:B.dO
w=A.aT(r,r,r,r,A.af(w,o?B.cL:B.a0,r,r,r,19),r,r,new C.cI3(s,p,d,q,e),r,r,r,r,r)
v=n==null
u=v?B.iE.j(0.18):B.iE
t=v?B.cL:B.f
u=A.bT(u,r,r,r,r,t,r,D.da5,D.aZN,r,r,v?D.Sf:B.x,r,r)
return A.o(r,A.H(A.a([j,w,new A.a2(76,r,A.cp(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cI4(s,m,n,e,d,q),u),r)],i),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.w,r,k,l,r,r,B.k),r,f,new A.N("mapas-artigo-card-"+q,x.O),r,B.bK,r,r,r)}}
C.X8.prototype={
B(d){var w=null
return new A.z(B.bt,A.H(A.a([A.o(w,w,B.h,w,w,D.SN,w,8,w,w,w,w,w,8),B.ag,A.Q(A.d(this.c,w,w,w,w,w,D.dqM,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.GY.prototype={
O(){return new C.ahq(new A.he(0,!0,null,null,null,A.a([],x.fP),$.aE()),A.a([],x.o))}}
C.ahq.prototype={
gGp(){var w,v=this.e
if(v===$){this.a.toString
w=A.nE()
v=new C.arC(w)
v=this.e=v}return v},
geh(){var w=this.Q
return w===$?this.Q=B.c.gN(C.aQ6(A.a([this.a.c],x.B))):w},
gatv(){var w,v=this
if(C.dk(v.geh().r.h(0,"central")).length!==0)w=C.dk(v.geh().r.h(0,"central"))
else w=C.dk(v.geh().r.h(0,"raiz")).length!==0?C.dk(v.geh().r.h(0,"raiz")):v.geh().f
return w},
gaeM(){var w=this,v=!1
if(w.geh().b==="mapa_mental")if(w.uf("ramos").length!==0)v=B.b.k(w.geh().d,"tema-concurso-de-crimes-")||B.b.k(w.geh().d,"tema-crimes-contra-a-vida-")
return v},
gWK(){var w=this,v=w.geh().f.length===0?w.geh().e:w.geh().f,u=w.gatv(),t=w.uf("ramos")
return C.e9E(u,w.geh().d,t,v)},
ax5(){var w,v,u,t=this.uf("ramos").length
if(this.f.length!==t){w=J.j1(t,x.E)
for(v=x.C,u=0;u<t;++u)w[u]=new A.ca(null,v)
this.f=w}},
aZ(d){var w,v,u=this
u.bb(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.Q=B.c.gN(C.aQ6(A.a([v],x.B)));++u.z
u.gGp().hB()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gGp().lC()
w.d.p()
w.a7()},
u7(d){return this.beX(d)},
beX(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$u7=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aJ.gRF(),$async$u7)
case 3:s=t.c
if(s==null){w=1
break}r=A.a7(s,B.aP,x.w).w.ax
w=d<0||d>=t.uf("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fK(0,B.l5,r?B.a4:B.Jc),$async$u7)
case 8:case 7:w=1
break
case 5:t.ax5()
s=t.f[d]
q=$.aJ.aH$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.yE(q,0.14,B.lM,B.l5,r?B.a4:D.aVw),$async$u7)
case 9:case 1:return A.i(u,v)}})
return A.j($async$u7,v)},
gaeQ(){var w=B.c.nX(this.gWK(),new C.d04(this))
return w<0?0:w},
xL(d){return this.bHr(d)},
bHr(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$xL=A.f(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gWK()
g=B.c.nX(h,new C.d08(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.x(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.d09(r,m).$0()
r.c.eB()
w=5
return A.b(r.u7(m),$async$xL)
case 5:if(r.c==null||!J.x(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.nE()
l=new C.arC(k)
l=r.e=l}w=10
return A.b(l.ve(q),$async$xL)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.U(f)
o=A.aj(f)
if(r.c!=null&&J.x(i,r.z)){new C.d0a(r).$0()
r.c.eB()
r.c.W(x.q).f.aw(D.dbD)}w=1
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
return A.b(A.fM(B.f1,null,n),$async$xL)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.x(i,r.z)){w=1
break}r.l(new C.d0b(r))
w=14
return A.b(r.u7(-1),$async$xL)
case 14:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$xL,v)},
Lu(){var w=0,v=A.k(x.H),u,t=this
var $async$Lu=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gGp().hB(),$async$Lu)
case 5:if(t.c==null){w=1
break}t.l(new C.d_M(t))
w=1
break
case 4:w=6
return A.b(t.xL(t.x&&t.r!==-2?t.r:-1),$async$Lu)
case 6:case 1:return A.i(u,v)}})
return A.j($async$Lu,v)},
xb(d){return this.br3(d)},
br3(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$xb=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:r=t.gWK()
q=r.length
if(q===0){w=1
break}s=r[B.m.a0(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gGp().hB(),$async$xb)
case 5:w=6
return A.b(t.xL(s),$async$xb)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gGp().hB(),$async$xb)
case 7:if(t.c==null){w=1
break}t.l(new C.d_Y(t,s))
w=8
return A.b(t.u7(s),$async$xb)
case 8:case 1:return A.i(u,v)}})
return A.j($async$xb,v)},
OU(){var w=0,v=A.k(x.H),u,t=this
var $async$OU=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gGp().hB(),$async$OU)
case 3:if(t.c==null){w=1
break}t.l(new C.d0_(t))
w=4
return A.b(t.u7(-1),$async$OU)
case 4:case 1:return A.i(u,v)}})
return A.j($async$OU,v)},
uf(d){var w,v=this.geh().r.h(0,d)
if(!x.j.b(v))return B.bD
w=J.hy(v,x.f)
w=A.eN(w,new C.d_Z(),w.$ti.i("D.E"),x.P)
w=A.B(w,A.G(w).i("D.E"))
return w},
aG5(d){var w
if(!x.j.b(d))return B.t
w=J.br(d,C.dmS(),x.N).bC(0,new C.d07())
w=A.B(w,w.$ti.i("D.E"))
return w},
aG4(){var w=this,v=A.a([C.aQo(w.geh()),w.geh().f,""],x.s)
new C.d06(v).$1(w.geh().r)
if(w.geh().w.length!==0)v.push("Fonte: "+w.geh().w)
return B.c.a4(v,"\n")},
Ni(d,e){return this.bhz(d,e)},
bhz(d,e){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Ni=A.f(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aQo(s.geh())
q=C.dk(s.geh().r.h(0,"imagem_url")).length!==0?A.pK(C.dk(s.geh().r.h(0,"imagem_url"))):C.dfj(C.dk(s.geh().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a_F(q,!0),$async$Ni)
case 9:case 7:p=g
k=s.geh().f.length===0?s.geh().e:s.geh().f
o=C.e7C(s.geh().r,s.geh().w,e,p,r,k)
n=C.e9R(s.geh(),e)
k=$.x9()
j=A.a([A.bFO(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.ic(0,A.yH(A.a([n],x.s),j,J.dpk(n,0,J.ap(n)-4),J.dpk(n,0,J.ap(n)-4))),$async$Ni)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.U(h)
l=A.aj(h)
if(d.e!=null)d.W(x.q).f.aw(D.dc0)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$Ni,v)},
MI(d){return this.bdv(d)},
bdv(d){var w=0,v=A.k(x.H),u=this
var $async$MI=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.mY(new A.lL(u.aG4())),$async$MI)
case 2:if(d.e!=null)d.W(x.q).f.aw(D.dbH)
return A.i(null,v)}})
return A.j($async$MI,v)},
bzr(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gaeQ()+1:0,p=w.gWK().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.d00(w):v
o=n&&o<w.uf("ramos").length?new C.d01(w):v
n=w.r!==-2?new C.d02(w):v
return new C.alG(u,t,s,r,q,p,new C.d03(w),m,o,n,v)},
a9Y(d,e,f,g,h,i){var w=null,v=A.bT(f,w,w,w,w,g,w,D.P0,E.XB,w,new A.bc(A.p(999),new A.an(e,1,B.z,-1)),w,w,w)
return A.cZ(A.af(h,w,w,w,w,18),w,A.dF(B.v,A.d(i,w,1,w,w,w,B.aqh,w,w,w),B.h,B.b8),d,v)},
B(d){var w,v,u,t,s,r,q=this,p=null,o=D.om.h(0,q.geh().b)
if(o==null)o=D.alX
w=A.a7(d,B.Y,x.w).w.a.a>=1024?56:16
v=A.p(999)
u=A.a3(B.f.j(0.14),1)
t=A.a([new A.bI(0,B.ak,B.A.j(0.45),B.oo,24)],x.V)
s=x.p
t=A.cm(!0,new A.z(D.aWR,new A.bV(B.v,p,1,new A.b8(B.p_,A.o(p,A.H(A.a([A.Q(q.gaeM()?q.bzr():q.a9Y(new C.d0c(q,d),D.aNE,D.aKR,D.UD,B.k9,"Copiar"),1),B.aO,A.Q(q.a9Y(new C.d0d(q),D.aKs,D.aMj,D.UD,B.lm,"Compartilhar"),1),B.aO,A.Q(q.a9Y(new C.d0e(q,d,o),D.aNk,D.aOg,B.f,B.wX,"Exportar PDF"),1)],s),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.q(B.w,p,u,v,t,p,B.k),p,p,D.dUR,p,B.B3,p,p,p),p),p),p),B.T,!1)
v=B.f.j(0.08)
v=A.aM(!1,B.B,!0,p,A.au(!1,p,!0,B.anZ,B.an,!0,p,p,p,p,p,p,p,p,p,p,p,new C.d0f(d),p,p,p,p,p,p,p),B.h,v,0,p,p,B.an,p,p,B.N)
u=o.a
r=A.d(u[0].toUpperCase(),p,p,p,p,p,A.ae(p,p,u[2],p,p,p,p,p,p,p,p,10,p,p,B.a7,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
v=A.a([v,B.oz,A.Q(A.u(A.a([r,A.d(q.geh().f.length===0?q.geh().e:q.geh().f,p,1,B.u,p,p,B.jH,p,p,p)],s),B.n,p,B.d,B.e,0,B.i),1)],s)
if(q.gaeM())B.c.v(v,A.a([B.O,A.aT(B.f,p,p,p,B.ZU,p,D.dQp,new C.d0g(q,d),p,p,A.ff(p,B.f.j(0.08),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),"Copiar",p)],s))
return A.bW(p,B.S,A.cm(!0,A.u(A.a([A.o(p,A.aW(new A.b8(B.kP,A.H(v,B.j,p,B.d,B.e,0,p,p),p),p,p,p),B.h,p,p,B.Ha,p,p,p,p,new A.L(w,12,w,12),p,p,p),A.Q(A.bv(!0,p,A.a([A.aW(new A.b8(new A.az(0,1/0,0,1/0),A.u(A.a([q.btu(d,u[2])],s),B.aB,p,B.d,B.e,0,B.i),p),p,p,p)],s),q.d,p,B.T,p,p,B.C,!1),1)],s),B.j,p,B.d,B.e,0,B.i),B.T,!0),t,p,p,p)},
axV(d,e,f){if(f===0)return B.bd
return A.dt(new C.d_X(d,f,e))},
btu(d,e){var w,v,u,t,s,r=this,q=r.gatv()
r.ax5()
w=new C.d_S(r,q)
switch(r.geh().b){case"infografico":v=r.uf("cards")
u=A.R(v).i("T<1>")
t=A.B(new A.T(v,new C.d_P(),u),u.i("D.E"))
return w.$1(A.dt(new C.d_Q(r,t,e)))
case"fluxograma":return w.$1(new C.ab0(C.dk(r.geh().r.h(0,"entrada")),r.uf("decisoes"),C.dk(r.geh().r.h(0,"resultado")),e,null))
case"diagrama":s=r.uf("grupos")
return w.$1(new C.aBu(C.dk(r.geh().r.h(0,"raiz")),s.length,e,r.gbkq(),new C.d_R(r,s,e),null))
default:return w.$1(B.bd)}},
aw2(d,e,f){if(A.a7(d,B.aP,x.w).w.ax)return f
return A.lm(new C.d_W(),f,B.aM,A.cz(0,0,380+B.m.a_(e,6)*70,0,0),null,new A.bf(0,1,x.Y),x.i)},
bty(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.p(14),s=A.p(14),r=A.a3(D.cN,1.2),q=A.o(B.v,A.d(""+e,v,v,v,v,v,D.dmV,v,v,v),B.h,v,v,B.rp,v,24,v,v,v,v,v,24),p=A.p(8),o=x.p
p=A.a([A.H(A.a([q,B.ag,new A.bX(1,B.ar,A.o(v,A.d(f,v,v,v,v,v,B.Q6,v,v,v),B.h,v,v,new A.q(D.cV,v,v,p,v,v,B.k),v,v,v,v,B.f4,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.Ph(A.W(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.a2,A.d(C.Ph(A.W(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.di9,v,v,v)],o))
p.push(B.au)
p.push(A.d(C.de3(A.W(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dpt,v,v,v))
p.push(B.a2)
q=g.length
w=q===1?"item":"itens"
p.push(A.H(A.a([new C.Vo(u,D.cN,v),B.bI,A.Q(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.apO,v,v,v),1),D.ZP],o),B.j,v,B.d,B.e,0,v,v))
return this.aw2(d,u,A.aM(!1,B.B,!0,v,A.au(!1,t,!0,A.o(v,A.u(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.q(B.f,v,r,s,v,v,B.k),v,v,v,v,B.pG,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d05(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.F,0,v,v,v,v,v,B.N))},
abj(d,e,f,g,h,i,j){var w=null
A.dj(B.F,w,new C.d_V(i,e,j,f,g),w,d,!0,!0,!0,w,w,!1,!1,x.H)},
bfe(d,e,f,g,h){return this.abj(d,e,f,g,h,"","")},
bb_(d,e,f,g,h,i){var w,v=null,u=A.p(14),t=A.p(14),s=A.a3(D.cN,1.2),r=A.o(v,v,B.h,D.cN,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.o(B.v,A.d(""+e,v,v,v,v,v,D.dfw,v,v,v),B.h,v,v,B.rp,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.W,A.Q(A.d(i,v,v,v,v,v,D.dsz,v,v,v),1)],q))
p=A.H(p,B.n,v,B.d,B.e,0,v,v)
w=A.p(8)
return this.aw2(d,e-1,A.aM(!1,B.B,!0,v,A.au(!1,u,!0,A.o(v,A.u(A.a([r,new A.z(B.pG,A.u(A.a([p,B.y,A.o(v,A.d(f,v,v,v,v,v,B.aqj,v,v,v),B.h,v,v,new A.q(D.cV,v,v,w,v,v,B.k),v,v,v,v,B.jl,v,v,v),B.fq,A.d(g,v,v,v,v,v,D.ds_,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.X,v,v,new A.q(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d_N(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.F,0,v,v,v,v,v,B.N))}}
C.acb.prototype={
a16(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
brG(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.t
w=J.br(v,this.gbI6(),x.N).bC(0,new C.c0T())
w=A.B(w,w.$ti.i("D.E"))
return w},
bCs(d,e){var w=null,v=new C.c0W(),u=A.p(999),t=A.a3(D.cN.j(0.35),1)
return new A.bV(B.a9,w,w,A.dF(B.a9,A.o(w,A.H(A.a([v.$2(B.hH,"Mapa"),B.W,v.$2(B.fU,""+d+" ramos"),B.W,v.$2(B.wP,""+e+" elementos")],x.p),B.j,w,B.d,B.H,0,w,w),B.h,w,w,new A.q(D.aMO,w,t,u,w,w,B.k),w,w,D.dRB,w,B.wp,w,w,w),B.h,B.b8),w)},
bq_(d,e){var w,v=J.O(d)
if(!J.x(v.h(d,"aprofundamento"),!0))return B.a6M[B.m.a_(e,6)]
w=this.a16(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return B.wP
if(B.b.k(w,"rota"))return B.mC
if(B.b.k(w,"palavras"))return B.ZI
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.cX
return B.fU},
btx(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.O(j),h=l.a16(i.h(j,"titulo")),g=C.Ph(j),f=C.de3(j),e=l.brG(j),d=l.a16(i.h(j,"nota")),a0=J.x(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.p(12)
t=A.p(8)
t=A.o(k,A.d(h,k,k,k,k,k,B.app,k,k,k),B.h,k,k,new A.q(D.cV,k,k,t,k,k,B.k),k,k,k,k,B.ta,k,k,k)
s=l.bq_(j,a2)
r=x.p
s=A.a([A.H(A.a([new A.bX(1,B.ar,t,k),B.ag,new A.z(B.lc,A.af(s,a0?D.cN:D.cV,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([B.fq,A.d(g,new A.N("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ae(k,k,D.cN,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.a7,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.au)
s.push(A.d(f,k,k,k,k,k,D.doM,k,k,k))
s.push(B.a2)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.I)(e),++q){p=e[q]
o=B.b.cC(p,":")
if(o>2&&o<=34){n=B.b.Y(p,0,o)
m=B.b.u(B.b.aM(p,o+1))
n=A.a([new A.bj(n+": ",k,k,B.a5,k,k,k,k,k,k,D.du0),new A.bj(m,k,k,B.a5,k,k,k,k,k,k,D.apI)],t)
n=A.f8(new A.bj(k,n,k,B.a5,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.apI,k,k,k)
i.push(new A.z(B.Jf,new A.aV(B.G,B.d,B.e,B.n,k,B.i,k,0,A.a([D.cG6,B.O,new A.aN(1,B.P,n,k)],r),k),k))}if(d.length!==0){w=A.p(8)
t=A.a3(D.cN,1.2)
i.push(A.o(k,new A.aP(B.U,k,B.a1,B.h,A.a([A.d(d,k,k,k,k,k,D.dsU,k,k,k),A.b9(k,A.o(k,D.d5c,B.h,k,k,new A.q(B.iC,k,k,A.p(4),k,k,B.k),k,k,k,k,B.es,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.q(B.f,k,t,w,k,k,B.k),k,k,k,B.iL,B.Jt,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.H(A.a([new C.Vo(a2,D.cN,k),B.bI,A.Q(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.apO,k,k,k),1),D.ZP],r),B.j,k,B.d,B.e,0,k,k))}return A.bu(k,!0,k,A.aM(!1,B.B,!0,k,A.au(!1,u,!0,new A.b8(B.zx,new A.z(B.k0,A.u(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.c0U(l,a1,j),k,k,k,k,k,k,k),B.h,B.F,0,k,k,k,k,k,B.N),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.c0V(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a6,k)},
bgF(d,e,f){if(A.a7(d,B.aP,x.w).w.ax)return f
return A.lm(new C.c0S(),f,B.aM,A.cz(0,0,380+B.m.a_(e,6)*70,0,0),null,new A.bf(0,1,x.Y),x.i)},
B(d){return A.dt(new C.c0X(this,A.a(this.e.split("\n"),x.s),d))}}
C.aCn.prototype={
aI(d,e){var w,v,u
$.aC()
w=A.aZ()
w.r=D.cV.gA(0)
w.c=2
w.d=B.bH
for(v=e.b,u=0;u<v;){d.c5(new A.t(1,u),new A.t(1,u+3),w)
u+=8}},
cS(d){return!1}}
C.aKb.prototype={
aI(d,e){var w,v,u,t,s,r,q
$.aC()
w=A.aZ()
w.r=D.cV.gA(0)
w.c=2
w.d=B.bH
w.b=B.b6
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.c5(new A.t(r,s),new A.t(r+3,s),w)
r+=7}q=new A.bY($.aC().r,B.at,null,null,A.a([],x.gr))
u=v-6
q.S(new A.cT(u,1))
q.S(new A.bn(v,s))
q.S(new A.bn(u,t-1))
d.bK(q,w)},
cS(d){return!1}}
C.aBu.prototype={
B(d){return A.dt(new C.bNR(this))}}
C.aN6.prototype={
aI(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aC()
w=A.aZ()
w.r=D.cV.gA(0)
w.b=B.b6
w.c=2
w.d=B.bH
v=new C.d_3(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.t(t,0),new A.t(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.t(B.c.gN(p),r),new A.t(B.c.gam(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.I)(p),++o){n=p[o]
v.$2(new A.t(n,r),new A.t(n,s))
m=new A.cW(B.aX,B.aN,B.b5,B.b7,B.b2)
m.r=B.iC.gA(0)
d.bk(new A.t(n,q),6,m)
m=new A.cW(B.aX,B.aN,B.b5,B.b7,B.b2)
m.r=D.cV.gA(0)
m.c=1.4
m.b=B.b6
d.bk(new A.t(n,q),6,m)}},
cS(d){return!d.b.q(0,this.b)||d.c!==this.c}}
C.ab0.prototype={
O(){return new C.ab1(A.a([],x.f7),new A.ca(null,x.C))}}
C.ab1.prototype={
a9a(){$.aJ.x1$.push(new C.bTV(this))},
aA9(d){this.l(new C.bTW(this,d))
this.a9a()},
bKd(){this.l(new C.bTX(this))
this.a9a()},
bAP(){this.l(B.c.gy4(this.d))
this.a9a()},
aeh(d,e,f){var w=null,v=A.p(14),u=A.a3(D.cN,1.2)
return A.o(w,A.u(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.apS,w,w,w),B.en,A.d(e,w,w,w,w,w,D.dm9,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.q(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,w)},
B(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.aeh("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.w(o.a.d[w],m)
t=t==null?n:B.b.u(J.a0(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.w(r.d[w],"seSim")
s=s==null?n:B.b.u(J.a0(s))
if(s==null)s=""}else{s=J.w(r.d[w],"seNao")
s=s==null?n:B.b.u(J.a0(s))
if(s==null)s=""}r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.u(J.a0(r))
if((r==null?"":r).length===0)r=""
else{r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.u(J.a0(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.NR,o.aeh("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.a7(d,B.aP,x.w).w.ax?B.a4:B.ha
s=A.p(14)
r=A.a3(D.cV,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.apS,n,n,n)
p=A.p(999)
B.c.v(l,A.a([D.NR,new A.iq(new A.ij(A.o(n,A.u(A.a([q,B.a2,A.cI(p,A.fg(D.aKJ,n,n,n,7,n,n,k===0?0:i/k,D.av4),B.X,n),B.am,A.d(C.dk(J.w(o.a.d[i],m)),n,n,n,n,n,D.dqX,n,n,n),B.K,A.H(A.a([A.Q(A.cZ(B.o2,n,D.dDK,new C.bTY(o),A.bT(D.cN,n,n,n,n,n,n,D.P0,n,n,n,n,n,n)),1),B.W,A.Q(A.cZ(B.fV,n,D.dvY,new C.bTZ(o),A.bT(B.f,n,n,n,n,D.cV,n,D.P0,n,n,n,D.aA4,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.aB,n,B.d,B.e,0,B.i),B.h,n,n,new A.q(B.f,n,r,s,n,n,B.k),n,n,new A.N(i,x.ac),n,B.e1,n,n,n),t,n,B.aM,B.b_,new C.bU_(),A.ky(),n),u)],h))}else B.c.v(l,A.a([D.NR,new A.iq(o.aeh("Resultado",o.a.e,D.cN),u),B.K,A.eJ(D.bcf,n,D.dG7,o.gbAO(),A.h_(n,n,n,n,n,n,n,n,n,D.cN,n,n,B.i5,n,n,D.aA2,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.am,A.og(D.bcz,n,D.dEO,o.gbKc(),A.hF(n,n,n,n,n,n,n,n,n,n,n,D.cN,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.u(l,B.aB,n,B.d,B.e,0,B.i)}}
C.ahJ.prototype={
p(){var w=this,v=w.aA$
if(v!=null)v.X(0,w.gd_())
w.aA$=null
w.a7()},
bi(){this.bU()
this.bQ()
this.d0()}}
C.aiW.prototype={
p(){var w=this,v=w.aA$
if(v!=null)v.X(0,w.gd_())
w.aA$=null
w.a7()},
bi(){this.bU()
this.bQ()
this.d0()}}
C.aj1.prototype={
p(){var w=this,v=w.aA$
if(v!=null)v.X(0,w.gd_())
w.aA$=null
w.a7()},
bi(){this.bU()
this.bQ()
this.d0()}}
C.aui.prototype={
hF(d){if(!(d.b instanceof A.mE))d.b=new A.mE(null,null,B.I)},
a2p(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.btO(d)
switch(x.r.a(A.ar.prototype.gaj.call(r)).b.a){case 0:v=d.b
v.toString
u=A.G(r).i("bs.1")
t=u.a(v).ec$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).ec$}return s-w
case 1:v=d.b
v.toString
u=A.G(r).i("bs.1")
t=u.a(v).aU$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aU$}return s-w}},
btO(d){var w,v,u,t=this
switch(x.r.a(A.ar.prototype.gaj.call(d)).b.a){case 0:w=t.aD$
for(v=A.G(t).i("bs.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aU$}return 0
case 1:w=t.dv$
for(v=A.G(t).i("bs.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).ec$}return 0}},
HX(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.v1(w.a(A.ar.prototype.gaj.call(d)).a,w.a(A.ar.prototype.gaj.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cl(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.ar.prototype.gaj.call(a4)).f,a8=a6.a(A.ar.prototype.gaj.call(a4)).z,a9=a6.a(A.ar.prototype.gaj.call(a4)).Q
switch(a6.a(A.ar.prototype.gaj.call(a4)).b.a){case 0:w=new A.Y(a4.aD$,a4.grQ())
break
case 1:w=new A.Y(a4.dv$,a4.gv3())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.r(A.aK("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.y_(a6.a(A.ar.prototype.gaj.call(a4)),0,q)
m=Math.max(0,a6.a(A.ar.prototype.gaj.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.ar.prototype.gaj.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.ar.prototype.gaj.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.dj(t.bQ1(l,j,q+a6.a(A.ar.prototype.gaj.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.o9(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.df(a6.a(A.ar.prototype.gaj.call(a4)).a).a){case 1:j=new A.t(0,e)
break
case 0:j=new A.t(e,0)
break
default:j=a5}t.a=j
q+=g.a
p+=g.d
o+=g.e
a7=Math.max(e+g.c,a7)
t=g.z
if(t!==0){a9=a9-t-k
if(Math.abs(a9)<1e-10)a9=0
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.ar.prototype.gaj.call(a4)).d)
if(a7>d){a6.a(A.ar.prototype.gaj.call(a4))
a0=a7-d
r=a4.aD$
for(t=A.G(a4).i("bs.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.df(a6.a(A.ar.prototype.gaj.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.df(a6.a(A.ar.prototype.gaj.call(a4)).a).a){case 1:j=new A.t(0,i.a.b-a0)
break
case 0:j=new A.t(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aU$}a7=d}a1=a4.C8(a6.a(A.ar.prototype.gaj.call(a4)),Math.min(a6.a(A.ar.prototype.gaj.call(a4)).d,0),q)
a2=A.at(a7,0,a6.a(A.ar.prototype.gaj.call(a4)).r)
a4.dy=A.o9(a1,q>a6.a(A.ar.prototype.gaj.call(a4)).r||a6.a(A.ar.prototype.gaj.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.v1(a6.a(A.ar.prototype.gaj.call(a4)).a,a6.a(A.ar.prototype.gaj.call(a4)).b)
A:{if(B.fi===a3){j=new A.t(0,a2-t.a.b-r.dy.c)
break A}if(B.fN===a3){j=new A.t(a2-t.a.a-r.dy.c,0)
break A}if(B.jP===a3||B.eR===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aI(d,e){var w,v,u,t,s,r=this.dv$
for(w=A.G(this).i("bs.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eR(r,new A.t(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).ec$}},
fv(d,e){var w=d.b
w.toString
x.g.a(w).a2_(e)},
Si(d,e,f){var w,v,u,t,s=this.aD$
for(w=A.G(this).i("bs.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.HX(s)
if(d.aIt(0,e,s.gaN0(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aU$}return!1},
kI(d){var w,v,u=this.aD$
for(w=A.G(this).i("bs.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aU$}}}
C.aIS.prototype={
b5(d){var w,v,u
this.fH(d)
w=this.aD$
for(v=x.y;w!=null;){w.b5(d)
u=w.b
u.toString
w=v.a(u).aU$}},
b_(d){var w,v,u
this.fp(0)
w=this.aD$
for(v=x.y;w!=null;){w.b_(0)
u=w.b
u.toString
w=v.a(u).aU$}}}
C.aqd.prototype={
bj(d){var w=new C.abH(!0,this.e,null,new A.cn(),A.bA())
w.bh()
w.sbR(null)
return w},
bs(d,e){var w
x.cQ.a(e)
e.st2(0,!0)
w=this.e
if(!w.q(0,e.an)){e.an=w
e.akI()}}}
C.abH.prototype={
st2(d,e){return},
gm6(){var w=this.M$
return w!=null},
gj_(){var w=this.M$
return w!=null},
DY(d){var w=d==null?A.dsu(null):d
w.sSm(this.an)
return w}}
C.avX.prototype={
en(d){return new C.aKw(A.io(null,null,x.h),this,B.dy)},
bj(d){var w=new C.aui(0,null,null,A.bA())
w.bh()
return w}}
C.aKw.prototype={}
var z=a.updateTypes(["E(ip)","E(hZ)","e(a_?)","~()","ip()","E(pN)","e(ip)","GY(F)","K<hZ>(@)","K<pN>(@)","E(DW)","v(ip)","v(ip,ip)","ac<K<pN>>()","Bb(a4<e,@>)","E(Bb)","ac<K<hZ>>()","e(hZ)","ac<hZ?>()","ac<~>()","K<ip>(@)","K<hZ>(K<K<hZ>>)","n({colunas!v,construir!n(F,v),total!v})","E(a4<e,@>)","hZ(a4<e,@>)","ac<hZ>({categoria!e,contexto!e,itemKey!e,itemLabel!e,tipo!e})"])
C.d4b.prototype={
$1(d){return J.cD(d,x.N,x.z)},
$S:51}
C.d5W.prototype={
$1(d){return d.length!==0},
$S:2}
C.d74.prototype={
$1(d){return J.x(J.w(d,"aprofundamento"),!0)},
$S:19}
C.d75.prototype={
$1(d){return C.P4(J.w(d,"titulo"))},
$S:55}
C.d76.prototype={
$1(d){return d.length!==0},
$S:2}
C.d77.prototype={
$1(d){return!C.dl3(d)},
$S:19}
C.d78.prototype={
$1(d){return C.P4(J.w(d,"titulo"))},
$S:55}
C.d79.prototype={
$1(d){return d.length!==0},
$S:2}
C.d7a.prototype={
$1(d){return!C.dl3(d)},
$S:19}
C.d7b.prototype={
$1(d){var w=A.P("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a6(d.toLowerCase(),w," ")),"nao confunda")},
$S:2}
C.d7c.prototype={
$1(d){var w=A.P("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a6(d.toLowerCase(),w," ")),"pegadinha")},
$S:2}
C.d5w.prototype={
$2(d,e){return B.m.a_(d*17+e,1000003)},
$S:64}
C.d2J.prototype={
$1(d){return d.length!==0},
$S:2}
C.dch.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dci.prototype={
$1(d){return d.length!==0},
$S:2}
C.dcj.prototype={
$1(d){return d.length!==0},
$S:2}
C.dck.prototype={
$1(d){return d.length!==0},
$S:2}
C.d92.prototype={
$1(d){var w=D.co3.h(0,d)
return w==null?d:w},
$S:6}
C.d57.prototype={
$1(d){var w=d.length
return w>3&&B.b.cU(d,"s")?B.b.Y(d,0,w-1):d},
$S:6}
C.d56.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:2}
C.dbJ.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.YH(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.dP([r,e,f,t?g:0]))}},
$S:1922}
C.dbQ.prototype={
$1(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
$S:57}
C.dbL.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return B.bD
w=J.hy(v,x.f)
w=A.eN(w,new C.dbM(),w.$ti.i("D.E"),x.P)
w=A.B(w,A.G(w).i("D.E"))
return w},
$S:709}
C.dbM.prototype={
$1(d){return J.cD(d,x.N,x.z)},
$S:51}
C.dbO.prototype={
$1(d){var w
if(x.j.b(d)){w=J.br(d,this.a,x.N).bC(0,new C.dbP())
w=A.B(w,w.$ti.i("D.E"))}else w=B.t
return w},
$S:707}
C.dbP.prototype={
$1(d){return d.length!==0},
$S:2}
C.dbN.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.O(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:371}
C.dbK.prototype={
$1(d){var w=A.P("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:19}
C.daF.prototype={
$1(d){return""+d+" 0 R"},
$S:39}
C.daG.prototype={
$1(d){return this.a.E(0,B.iT.bV(d))},
$S:4}
C.d3o.prototype={
$1(d){var w=d==null?null:B.b.u(J.a0(d))
return w==null?"":w},
$S:57}
C.d3e.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.hy(v,x.f)
w=A.eN(w,new C.d3f(),w.$ti.i("D.E"),x.P)
w=A.B(w,A.G(w).i("D.E"))}else w=A.a([],x.t)
return w},
$S:709}
C.d3f.prototype={
$1(d){return J.cD(d,x.N,x.z)},
$S:51}
C.d38.prototype={
$1(d){var w=A.P("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:19}
C.d3g.prototype={
$1(d){return B.l.aS(d,1)},
$S:570}
C.d3m.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.l(v.$1(e))+" "+A.l(v.$1(f))+" Td ("+C.e03(d)+") Tj ET"},
$S:1924}
C.d3j.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=g/2
if(p>12)p=12
w=this.a
v=d+p
u=d+f
t=u-p
s=e+p
r=e+g
q=r-p
return h+" rg "+(A.l(w.$1(v))+" "+A.l(w.$1(e))+" m "+A.l(w.$1(t))+" "+A.l(w.$1(e))+" l "+A.l(w.$1(u))+" "+A.l(w.$1(e))+" "+A.l(w.$1(u))+" "+A.l(w.$1(s))+" "+A.l(w.$1(u))+" "+A.l(w.$1(s))+" c "+A.l(w.$1(u))+" "+A.l(w.$1(q))+" l "+A.l(w.$1(u))+" "+A.l(w.$1(r))+" "+A.l(w.$1(t))+" "+A.l(w.$1(r))+" "+A.l(w.$1(t))+" "+A.l(w.$1(r))+" c "+A.l(w.$1(v))+" "+A.l(w.$1(r))+" l "+A.l(w.$1(d))+" "+A.l(w.$1(r))+" "+A.l(w.$1(d))+" "+A.l(w.$1(q))+" "+A.l(w.$1(d))+" "+A.l(w.$1(q))+" c "+A.l(w.$1(d))+" "+A.l(w.$1(s))+" l "+A.l(w.$1(d))+" "+A.l(w.$1(e))+" "+A.l(w.$1(v))+" "+A.l(w.$1(e))+" "+A.l(w.$1(v))+" "+A.l(w.$1(e))+" c h")+" f"},
$S:1925}
C.d37.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.l(v.$1(u))+" "+A.l(v.$1(e))+" m "+A.l(v.$1(u))+" "+A.l(v.$1(t))+" "+A.l(v.$1(s))+" "+A.l(v.$1(r))+" "+A.l(v.$1(d))+" "+A.l(v.$1(r))+" c "+A.l(v.$1(q))+" "+A.l(v.$1(r))+" "+A.l(v.$1(p))+" "+A.l(v.$1(t))+" "+A.l(v.$1(p))+" "+A.l(v.$1(e))+" c "+A.l(v.$1(p))+" "+A.l(v.$1(o))+" "+A.l(v.$1(q))+" "+A.l(v.$1(n))+" "+A.l(v.$1(d))+" "+A.l(v.$1(n))+" c "+A.l(v.$1(s))+" "+A.l(v.$1(n))+" "+A.l(v.$1(u))+" "+A.l(v.$1(o))+" "+A.l(v.$1(u))+" "+A.l(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1926}
C.d35.prototype={
$3(d,e,f){var w,v,u,t="0.02 0.16 0.37",s="0.00 0.36 1.00 RG 2 w ",r=this.a,q=r.a,p=this.b,o=21*f,n=A.l(p.$4(d,e,o,"0.86 0.91 1.00"))+"\n"
q.a+=n
n=r.a
o=A.l(p.$5$borda(d,e,o,"0.00 0.36 1.00",!0))+"\n"
n.a+=o
o=r.a
n=this.c
q=15*f
w=e+12*f
w=s+A.l(n.$1(d-q))+" "+A.l(n.$1(w))+" m "+A.l(n.$1(d))+" "+A.l(n.$1(e+30*f))+" "+A.l(n.$1(d+q))+" "+A.l(n.$1(w))+" v S\n"
o.a+=w
w=r.a
o=6*f
q=e+2*f
v=A.l(p.$4(d-o,q,1.8,t))+"\n"
w.a+=v
v=r.a
q=A.l(p.$4(d+o,q,1.8,t))+"\n"
v.a+=q
q=r.a
v=5*f
o=e-9*f
o=s+A.l(n.$1(d-v))+" "+A.l(n.$1(o))+" m "+A.l(n.$1(d))+" "+A.l(n.$1(e-13*f))+" "+A.l(n.$1(d+v))+" "+A.l(n.$1(o))+" v S\n"
q.a+=o
r=r.a
o=27*f
q=e-48*f
v=24*f
p=e-v
w=8*f
u=e-20*f
q="0.86 0.91 1.00 rg 0.00 0.36 1.00 RG 2 w "+A.l(n.$1(d-o))+" "+A.l(n.$1(q))+" m "+A.l(n.$1(d-v))+" "+A.l(n.$1(p))+" "+A.l(n.$1(d-w))+" "+A.l(n.$1(u))+" "+A.l(n.$1(d))+" "+A.l(n.$1(e-32*f))+" "+A.l(n.$1(d+w))+" "+A.l(n.$1(u))+" "+A.l(n.$1(d+v))+" "+A.l(n.$1(p))+" "+A.l(n.$1(d+o))+" "+A.l(n.$1(q))+" l h B\n"
r.a+=q},
$S:246}
C.d3k.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n="0.02 0.16 0.37",m=f.length
if(m===0)return
w=m>1?11:9
v=w*2
u=B.m.a0(m*7+14,v,92)
t=this.a
s=t.a
r=this.b
q=d-u/2
p=e-w
o=A.l(r.$5(q-1.5,p-1.5,u+3,v+3,n))+"\n"
s.a+=o
o=t.a
v=A.l(r.$5(q,p,u,v,"1.00 0.83 0.00"))+"\n"
o.a+=v
t=t.a
m=A.l(this.c.$6(f,d-m*3.2,e-4,11,!0,n))+"\n"
t.a+=m},
$S:1928}
C.d3l.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.l(v.$1(d))+" "+A.l(v.$1(e))+" m "+A.l(v.$1(f))+" "+A.l(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1929}
C.d3d.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.l(v.$1(i))+" w 1 J "+A.l(v.$1(d))+" "+A.l(v.$1(e))+" m "+A.l(v.$1(f))+" "+A.l(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1930}
C.d36.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.d3i.prototype={
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,a0,a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p=this,o="0.86 0.91 1.00",n="0.02 0.16 0.37",m=e+62*f,l=p.a,k=l.a,j=p.b,i=11*f,h=A.l(j.$4(d,m,i,o))+"\n"
k.a+=h
h=l.a
k=A.l(j.$5$borda(d,m,i,g,!0))+"\n"
h.a+=k
k=l.a
h=4*f
if(a5){w=p.c
w="0.02 0.16 0.37 rg "+A.l(w.$1(d-i))+" "+A.l(w.$1(m-h))+" "+A.l(w.$1(22*f))+" "+A.l(w.$1(9*f))+" re f\n"
k.a+=w}else{w=d-h
v=m+f
u=A.l(j.$4(w,v,1.4,n))+"\n"
k.a+=u
u=l.a
k=d+h
v=A.l(j.$4(k,v,1.4,n))+"\n"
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
q=A.l(j.$4(v,u,r,o))+"\n"
w.a+=q
l=l.a
r=A.l(j.$5$borda(v,u,r,g,!0))+"\n"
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
$S:1931}
C.d3h.prototype={
$3(d,e,f){var w,v,u="0.02 0.16 0.37",t=this.a,s=t.a,r=this.b,q=9*f,p=A.l(r.$4(d,e,q,"0.86 0.91 1.00"))+"\n"
s.a+=p
t=t.a
q=A.l(r.$5$borda(d,e,q,u,!0))+"\n"
t.a+=q
w=d+34*f
v=e-5*f
q=this.c
q.$6$cor$largura(d+8*f,e-3*f,w,v,u,6*f)
q.$6$cor$largura(d+14*f,v,d+25*f,e-13*f,u,3.5*f)
t=4*f
q.$6$cor$largura(w,v,d+54*f,e-f,u,t)
q.$6$cor$largura(w,v,d+55*f,e-12*f,u,t)},
$S:246}
C.d33.prototype={
$3(d,e,f){var w=this.a,v=w.a,u=this.b,t=d-3*f,s=5*f,r=8*f
u="0.02 0.16 0.37 rg "+A.l(u.$1(t))+" "+A.l(u.$1(e+s))+" m "+A.l(u.$1(d+25*f))+" "+A.l(u.$1(e+r))+" l "+A.l(u.$1(d+27*f))+" "+A.l(u.$1(e+2*f))+" l "+A.l(u.$1(d+r))+" "+A.l(u.$1(e))+" l "+A.l(u.$1(d+s))+" "+A.l(u.$1(e-13*f))+" l "+A.l(u.$1(t))+" "+A.l(u.$1(e-12*f))+" l h f\n"
v.a+=u
u=w.a
v=this.c
t=4*f
s=A.l(v.$4(d,e,t,"0.86 0.91 1.00"))+"\n"
u.a+=s
w=w.a
t=A.l(v.$5$borda(d,e,t,"0.00 0.36 1.00",!0))+"\n"
w.a+=t},
$S:246}
C.d39.prototype={
$4$partido(d,e,f,g){var w="1 1 1",v=this.a.a,u=this.b,t=e-13*f,s=20*f,r=14*f,q=e+16*f
t="0.84 0.10 0.25 rg "+A.l(u.$1(d))+" "+A.l(u.$1(t))+" m "+A.l(u.$1(d-s))+" "+A.l(u.$1(e))+" "+A.l(u.$1(d-r))+" "+A.l(u.$1(q))+" "+A.l(u.$1(d))+" "+A.l(u.$1(e+6*f))+" c "+A.l(u.$1(d+r))+" "+A.l(u.$1(q))+" "+A.l(u.$1(d+s))+" "+A.l(u.$1(e))+" "+A.l(u.$1(d))+" "+A.l(u.$1(t))+" c h f\n"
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
$S:1932}
C.d31.prototype={
$3(d,e,f){var w,v=this,u="0.02 0.16 0.37",t=v.a,s=t.a,r=v.b,q=e+15*f,p=16*f,o=d+p,n=e-12*f
p=d-p
w="1.00 0.83 0.00 rg "+A.l(r.$1(d))+" "+A.l(r.$1(q))+" m "+A.l(r.$1(o))+" "+A.l(r.$1(n))+" l "+A.l(r.$1(p))+" "+A.l(r.$1(n))+" l h f\n"
s.a+=w
w=t.a
n="0.02 0.16 0.37 RG 2 w "+A.l(r.$1(d))+" "+A.l(r.$1(q))+" m "+A.l(r.$1(o))+" "+A.l(r.$1(n))+" l "+A.l(r.$1(p))+" "+A.l(r.$1(n))+" l h S\n"
w.a+=n
v.c.$6$cor$largura(d,e+6*f,d,e-4*f,u,3)
t=t.a
n=A.l(v.d.$4(d,e-8*f,1.8,u))+"\n"
t.a+=n},
$S:246}
C.d34.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.eg("")
l="1 1 1 rg 0 0 "+A.l(t.$1(842))+" "+A.l(t.$1(595))+" re f\n"
m.a=l
l+=A.l(s.$5(44,543,118,20,j))+"\n"
m.a=l
l+=A.l(r.$6(q.toUpperCase(),56,550,10,!0,"1 1 1"))+"\n"
m.a=l
n=l+(A.l(r.$6("continuacao - pagina "+(n+1),648,550,11,!0,i))+"\n")
m.a=n
n+=A.l(r.$6(B.c.gN(p),48,519,16,!0,j))+"\n"
m.a=n
m.a=n+(A.l(r.$6(u?o:v,48,503,10,!0,i))+"\n")
w.push(m)}return w[d]},
$S:1933}
C.d3n.prototype={
$1(d){return d===0?399:483},
$S:255}
C.d3b.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.br(v,this.a,x.N).bC(0,new C.d3c())
w=A.B(w,w.$ti.i("D.E"))}else w=A.a([],x.s)
return w},
$S:1934}
C.d3c.prototype={
$1(d){return d.length!==0},
$S:2}
C.d32.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.I)(w),++t)u+=C.YH("- "+w[t],56).length
w=this.b
v=J.O(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.YH(s,58).length
p=C.Ph(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.YH(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:1935}
C.d3a.prototype={
$1(d){return this.a.E(0,B.iT.bV(d))},
$S:4}
C.de4.prototype={
$1(d){return d.length!==0},
$S:2}
C.cZQ.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=B.m.a_(r.a.c,8),p=r.d
p===$&&A.c()
p=p.x
p===$&&A.c()
w=B.l.a0((p-q*0.035)/0.72,0,1)
v=B.l.a_(w*4,1)
if(w<=0||w>=1)u=0
else u=w<0.85?1:(1-w)/0.15
if(v<0.34){q=v/0.34
t=q<0.5?q*2:(1-q)*2}else t=0
r=r.a.d
return new A.aP(B.v,s,B.a1,B.r,A.a([A.cU(0,A.eB(s,s,s,new C.aFL(v,u,r,this.b,s),B.aT),s),A.hg(A.hf(B.v,A.af(F.KY,r,s,s,s,19),s,1-0.12*t,s,s),new A.t(0,1.6*t))],x.p),s)},
$S:106}
C.d7e.prototype={
$0(){return A.C(x.N,x.P)},
$S:711}
C.d7d.prototype={
$0(){return A.C(x.N,x.P)},
$S:711}
C.d8i.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.d8j.prototype={
$1(d){return d.length!==0},
$S:2}
C.dcM.prototype={
$1(d){var w,v=A.P('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a6(d,v," ")
w=A.P("\\s+",!0,!1,!1,!1)
v=A.a6(v,w," ")
w=A.P("\\s+-\\s+",!0,!1,!1,!1)
v=A.a6(v,w," - ")
w=A.P("( - )+",!0,!1,!1,!1)
v=B.b.u(A.a6(v,w," - "))
w=A.P("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a6(v,w,"")},
$S:6}
C.de8.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.de9.prototype={
$1(d){return d.length!==0},
$S:2}
C.d7p.prototype={
$1(d){return d.a>=this.a},
$S:1937}
C.d7q.prototype={
$1(d){return d.b},
$S:1938}
C.da2.prototype={
$1(d){return B.b.k(A.dD(d.b+" "+d.d),this.a)},
$S:z+0}
C.df2.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a_((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+11}
C.df1.prototype={
$2(d,e){var w=this.a
return J.Ae(w.$1(d),w.$1(e))},
$S:z+12}
C.d8A.prototype={
$1(d){return A.dD(d.b)},
$S:z+6}
C.d8B.prototype={
$1(d){return A.dD(d.r)},
$S:z+6}
C.d8o.prototype={
$0(){return C.d1F(this.a)},
$S:z+13}
C.dfr.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbu(w)}else w=!1
return w},
$S:z+1}
C.d8P.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbu(w)}else w=!1
return w},
$S:z+1}
C.d4Y.prototype={
$2(d,e){return new A.aU(J.a0(d),e,x.e1)},
$S:265}
C.d8z.prototype={
aSg(d,e,a0){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a2(d).aQ(0,"chave, metadados").ag("user_id",g.a).cg(0,e,!1).bX(500).aV(0,B.hC),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dl(q,x.P),l=A.G(g),g=new A.aX(g,g.gD(g),l.i("aX<aL.E>")),l=l.i("aL.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.u(J.a0(j))
n=i==null?"":i
if(J.ap(n)===0)continue
J.bh(p,n)
m=C.dAn(J.w(o,"metadados"))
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
$3(d,e,f){return this.aSg(d,e,f)},
$S:1939}
C.d8x.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.f(function(a1,a2){if(a1===1){t.push(a2)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a2("mapas_sugeridos").aQ(0,"chave, titulo, subtitulo, categoria, metadados").ag("ativo",!0).cg(0,"ordem",!0).bX(60).aV(0,B.hC),$async$$0)
case 6:r=a2
for(l=J.dl(r,x.P),k=A.G(l),l=new A.aX(l,l.gD(l),k.i("aX<aL.E>")),j=s.b,i=s.c,h=x.N,g=x.z,k=k.i("aL.E");l.t();){f=l.d
q=f==null?k.a(f):f
f=J.w(q,"chave")
e=f==null?null:B.b.u(J.a0(f))
p=e==null?"":e
if(J.ap(p)===0)continue
j.push(p)
o=A.C(h,g)
f=J.w(q,"titulo")
f=f==null?null:B.b.u(J.a0(f))
if(f==null)f=""
J.bo(o,"label",f)
f=J.w(q,"categoria")
f=f==null?null:B.b.u(J.a0(f))
if(f==null)f=""
J.bo(o,"categoria",f)
J.ej(o,C.dAn(J.w(q,"metadados")))
i.m(0,p,o)}u=1
w=5
break
case 3:u=2
a0=t.pop()
n=A.U(a0)
m=A.aj(a0)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$$0,v)},
$S:35}
C.d8y.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a2("mapas_sobre").aQ(0,"titulo, descricao, quando_usar, cor, icone").ag("ativo",!0).cg(0,"ordem",!0).bX(20).aV(0,B.hC),$async$$0)
case 6:r=e
o=J.dl(r,x.P)
o=new A.a1(o,new C.d8v(),A.G(o).i("a1<aL.E,Bb>")).bC(0,new C.d8w())
n=A.B(o,o.$ti.i("D.E"))
s.a.c=n
u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.U(l)
p=A.aj(l)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$$0,v)},
$S:35}
C.d8v.prototype={
$1(d){var w=J.O(d)
return new C.Bb(C.dk(w.h(d,"titulo")),C.dk(w.h(d,"descricao")),C.dk(w.h(d,"quando_usar")),C.dk(w.h(d,"cor")),C.dk(w.h(d,"icone")))},
$S:z+14}
C.d8w.prototype={
$1(d){return d.a.length!==0},
$S:z+15}
C.d8Q.prototype={
$0(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.YT("","",2e4),$async$$0)
case 7:r=e
q=C.dnx(r)
if(J.ap(q)===0)$.d5g=null
w=8
return A.b(C.aQ7(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.d5g=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+16}
C.d9j.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbu(w)}return w},
$S:z+1}
C.d9k.prototype={
$1(d){return d.d},
$S:z+17}
C.d4P.prototype={
$1(d){return A.c1(d,x.N,x.z)},
$S:51}
C.d4Q.prototype={
$1(d){var w=C.dDu(d)
w=w==null?null:w.h(0,"item_key")
return J.x(w,this.a)},
$S:19}
C.d1N.prototype={
$1(d){var w=d.r
return w.gbu(w)},
$S:z+1}
C.d8E.prototype={
$0(){var w=0,v=A.k(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aPu(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.dz1.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+18}
C.d6F.prototype={
$1(d){return new C.GY(this.a,null)},
$S:z+7}
C.bHK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.c()
w=n.gA(0)
n=this.b
v=n?38:32
u=A.p(999)
t=A.a([new A.bI(0,B.ak,B.iC.j(o.a.d?0.32:0.18),B.qq,12)],x.V)
s=A.p(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ae(p,p,D.cV,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.a7,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.o(p,A.cI(s,new A.aP(B.v,p,B.a1,B.r,A.a([new A.z(new A.L(o,0,o,0),A.H(A.a([r,B.mW,A.af(B.Lj,D.cV,p,p,p,n?17:15)],q),B.j,p,B.d,B.H,0,p,p),p),A.b9(-12,A.m8(0.32,A.o(p,p,B.h,p,p,new A.q(p,p,p,p,p,new A.b1(B.a9,B.aQ,B.R,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.X,p),B.h,p,p,new A.q(p,p,p,u,t,D.bvP,B.k),p,v,p,p,p,p,p,p)},
$S:280}
C.cYj.prototype={
$2(d,e){return A.dt(new C.cYi(this.a))},
$S:186}
C.cYi.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.bUv[u].a
s=t[0]
r=t[1]
q=t[2]
p=t[3]
o=t[4]
t=v.d
t===$&&A.c()
t=t.x
t===$&&A.c()
n=B.l.a_(t+q,1)
if(n<0.18)m=n/0.18
else m=n>0.82?(1-n)/0.18:1
t=n<0.5?n:1-n
l=o.j(0.05+0.14*m)
l=A.d(s,k,1,k,k,!1,new A.m(!0,l,k,k,k,k,p,B.J,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.d7(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.t1(A.djO(-0.06+n*0.12),B.v,!0,k,l,k),k))}return new A.aP(B.U,k,B.a1,B.r,i,k)},
$S:111}
C.cI0.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cHD.prototype={
$1(d){return B.CI},
$S:559}
C.cHE.prototype={
$1(d){return D.a6S},
$S:z+20}
C.cHF.prototype={
$1(d){return D.CJ},
$S:z+8}
C.cHG.prototype={
$1(d){return D.CJ},
$S:z+8}
C.cHH.prototype={
$1(d){var w=J.O(d),v=A.B(w.h(d,0),x.m),u=v
J.ej(u,w.h(d,1))
return u},
$S:z+21}
C.cHI.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.O(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.C(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.I)(q),++t){v=q[t]
J.bo(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.I)(q),++t){u=q[t]
J.bo(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.e5T(q)
w=r.go=!1
r.k3=(J.bE(r.d)?J.bE(r.e):w)?y.f:null},
$S:0}
C.cHJ.prototype={
$0(){var w=this.a
w.go=!1
w.k3=y.f},
$S:0}
C.cHK.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.cHL.prototype={
$1(d){return D.u0},
$S:z+9}
C.cHz.prototype={
$0(){return this.a.k2=this.b.a},
$S:0}
C.cHA.prototype={
$0(){return this.a.k2=!1},
$S:0}
C.cI1.prototype={
$1(d){return d.length!==0},
$S:2}
C.cHB.prototype={
$2(d,e){var w=J.a0(d),v=x.N,u=x.z
v=x.f.b(e)?J.cD(e,v,u):A.C(v,u)
return new A.aU(w,v,x.aw)},
$S:1940}
C.cHC.prototype={
$0(){var w=this,v=w.b,u=w.c,t=x.N,s=A.cu(u.a,t)
s.v(0,w.d)
s.v(0,w.e)
s=A.B(s,A.G(s).c)
v.w=s
s=A.cu(u.b,t)
s.v(0,w.f)
s=A.j7(s,60,A.G(s).c)
s=A.B(s,A.G(s).i("D.E"))
v.x=s
t=A.c5(u.c,t,x.P)
t.v(0,w.a.a)
v.Q=t
v.y=u.d
v.z=u.e},
$S:0}
C.cHo.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.T(v,new C.cHm(t),A.R(v).i("T<1>")))
t=w}else{w=u.w
v=A.R(w).i("T<1>")
t=A.B(new A.T(w,new C.cHn(t),v),v.i("D.E"))}u.w=t},
$S:0}
C.cHm.prototype={
$1(d){return d!==this.a},
$S:2}
C.cHn.prototype={
$1(d){return d!==this.a},
$S:2}
C.cIe.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.T(t,new C.cId(v),A.R(t).i("T<1>")))
w.x=A.c3(u,0,A.cF(60,"count",x.S),x.N).bz(0)},
$S:0}
C.cId.prototype={
$1(d){return d!==this.a},
$S:2}
C.cH9.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dx=v
w.dy=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fr=D.Mt
w.fx=D.Mu
if(u==="materias")v=D.u0
else{u=v.r
v=$.dkJ.h(0,u.length!==0?u:v.a)
if(v==null)v=D.u0}w.fy=v
w.id=B.c.gaa(v)
w.at="todos"},
$S:0}
C.cHa.prototype={
$0(){var w=this.b
w.fr=this.a.a
w.id=!1},
$S:0}
C.cHb.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cHc.prototype={
$1(d){return D.u0},
$S:z+9}
C.cHd.prototype={
$0(){var w=this.a
w.fy=this.b
w.id=!1},
$S:0}
C.cHe.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cHf.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
w.ay=""
v=v.c
w.fx=v
w.id=v.length===0},
$S:0}
C.cHg.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.ag(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bh(p,new A.uw(u,t,A.l(s==null?"":s),r,r,r,r,r))}q.fx=p
q.id=!1},
$S:0}
C.cHh.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cIM.prototype={
$0(){var w=this.a
w.dy=null
w.ay=""},
$S:0}
C.cIN.prototype={
$0(){var w=this.a
w.dx=null
w.ay=""},
$S:0}
C.cIO.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cIz.prototype={
$0(){return this.a.k1=!0},
$S:0}
C.cIA.prototype={
$0(){var w=this.a,v=A.c5(w.f,x.N,x.m),u=this.b,t=u.d
J.bo(v,t,u)
J.bo(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.cIB.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cHi.prototype={
$1(d){return new C.GY(this.a,null)},
$S:z+7}
C.cHQ.prototype={
$1(d){return d.a==="mapa_mental"},
$S:712}
C.cHR.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:712}
C.cHS.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aW(A.o(q,q,B.h,q,q,new A.q(B.f.j(0.18),q,q,A.p(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.K,A.H(A.a([D.b0s,A.aT(q,q,q,q,B.a_s,q,q,new C.cHP(d),q,q,q,q,q)],p),B.j,q,B.d,B.e,0,q,q),B.am,o.atk(d,n,0,!0,m.k(0,n.a)),B.K,D.dHy,B.a2],p)
for(w=A.rt(r.d,0,x.dr),v=J.ag(w.a),w=w.b,u=new A.n7(v,w);u.t();){t=u.c
t=t>=0?new A.Y(w+t,v.gC(v)):A.aA(A.dR())
s=t.b
B.c.v(n,A.a([o.atk(d,s,t.a+1,!1,m.k(0,s.a)),B.a2],p))}return A.cm(!0,A.o(q,A.e_(A.u(n,B.aB,q,B.d,B.e,0,B.i),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aCt,q,q,q,B.el,B.wv,q,q,q),B.T,!1)},
$S:46}
C.cHP.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
C.cHy.prototype={
$0(){A.ah(this.a,!1).aF(this.b.a)
return null},
$S:0}
C.cIk.prototype={
$1(d){var w=null
return A.cm(!0,A.o(w,A.u(A.a([A.o(w,D.bbh,B.h,w,w,new A.q(B.bn.j(0.16),w,A.a3(B.bn.j(0.4),1),w,w,w,B.ab),w,58,w,w,w,w,w,58),B.am,D.dwu,B.M,D.dBE,B.bV,A.cp(B.arD,w,new C.cIj(d),A.bT(B.bn,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.H,0,B.i),B.h,w,w,D.aCS,w,w,w,B.el,D.aYL,w,w,w),B.T,!1)},
$S:46}
C.cIj.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
C.cIC.prototype={
$1(d){var w=null
return A.aW(new A.b8(D.Sr,d,w),w,w,w)},
$S:329}
C.cID.prototype={
$0(){var w,v=this.a
if(v.go)v=D.cGs
else{w=v.k3
v=w!=null&&this.b.length===0?v.aw6(w,v.gbtt()):v.axW(this.b)}return v},
$S:107}
C.cIl.prototype={
$1(d){return A.dD(d.x)===A.dD(this.a.a)},
$S:z+0}
C.cIm.prototype={
$0(){var w=this.a.a,v=A.dD(w)
return new C.ip("materia:"+A.a6(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.cI_.prototype={
$3(d,e,f){return D.aQh},
$S:60}
C.cHp.prototype={
$0(){return this.a.B6("favoritos")},
$S:0}
C.cHq.prototype={
$0(){return this.a.B6("recentes")},
$S:0}
C.cHr.prototype={
$0(){return this.a.B6("sugeridos")},
$S:0}
C.cHs.prototype={
$0(){return this.a.B6("sobre")},
$S:0}
C.cHu.prototype={
$1(d){var w=this.a
return w.l(new C.cHt(w,d))},
$S:4}
C.cHt.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.cHv.prototype={
$0(){this.a.cL(0,B.co)
this.b.$1("")},
$S:0}
C.cIo.prototype={
$2(d,e){return B.W},
$S:11}
C.cIn.prototype={
$2(d,e){return this.a.baa(this.b[e],e)},
$S:23}
C.cHx.prototype={
$0(){return this.a.uH(this.b)},
$S:0}
C.cHw.prototype={
$0(){var w=this.b
return this.a.ae_(w.a,w,w.b)},
$S:0}
C.cHV.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cl(t,B.bB)
t=t==null?w:t.gbY()
return A.n4(w,B.E,new A.jF(v,10,10,1,68*(t==null?B.aZ:t).aY(0,10)/10),new C.cHU(u),11,w,w,B.cK,!0)},
$S:149}
C.cHU.prototype={
$2(d,e){var w,v,u=null,t=D.bzT[e],s=this.a,r=t.a,q=s.Zl(r).length,p=A.p(16),o=A.p(16),n=A.a3(B.f.j(0.1),1),m=A.af(t.b,t.c,u,u,u,20),l=D.DB.h(0,r)
l.toString
l=A.dF(B.a9,A.d(l,u,1,u,u,!1,D.dlj,u,u,u),B.h,B.b8)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aM(!1,B.B,!0,u,A.au(!1,p,!0,A.o(u,A.H(A.a([m,B.ag,A.Q(A.u(A.a([l,A.d(w,u,1,u,u,u,E.yS,u,u,u)],v),B.n,u,B.al,B.e,0,B.i),1),A.af(B.c_,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.q(B.w,u,n,o,u,u,B.k),u,u,u,u,B.wq,u,u,u),u,!0,u,u,u,u,new A.N("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.cHT(s,t),u,u,u,u,u,u,u),B.h,B.F,0,u,u,u,u,u,B.N)},
$S:82}
C.cHT.prototype={
$0(){return this.a.VR(this.b)},
$S:0}
C.cH6.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cH7.prototype={
$1(d){var w=this
return new A.kQ(new C.cH5(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:102}
C.cH5.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.dho(new C.cH4(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.dCA(v,u.a)),!1,0.9,0.9,0.5)},
$S:1942}
C.cH4.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.a2,A.o(v,v,B.h,v,v,new A.q(B.f.j(0.28),v,v,A.p(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.z(D.aXR,A.H(A.a([new A.a2(42,42,A.af(u.b,u.c,D.dSS,v,v,28),v),B.W,A.Q(A.u(A.a([A.d(t,v,v,v,v,v,B.qO,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bo,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.aT(v,v,v,v,B.fl,v,D.dUl,new C.cH0(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.z(D.aY2,w.b.ae0(w.w,"Pesquisar em "+t+"...",new C.cH1(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.Q(t===0?s.FH("Nenhuma lei nesta categoria com esse termo."):A.fQ(!0,v,e,new C.cH2(s,u),t,v,D.aY1,v,v,B.C,new C.cH3(),!1),1))
return A.u(r,B.j,v,B.d,B.e,0,B.i)},
$S:1943}
C.cH0.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
C.cH1.prototype={
$1(d){return this.b.$1(new C.cH_(this.a,d))},
$S:4}
C.cH_.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cH3.prototype={
$2(d,e){return B.fq},
$S:11}
C.cH2.prototype={
$2(d,e){return this.a.bsv(this.b[e],e)},
$S:23}
C.cI6.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ah(v,!1).aF(null)
w.uH(this.b)},
$S:0}
C.cI5.prototype={
$0(){var w=this.b
return this.a.ae_(w.a,w,w.b)},
$S:0}
C.cI2.prototype={
$0(){return this.a.uH(this.b)},
$S:0}
C.cIq.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.n4(o,B.E,new A.jF(n>=1280?3:2,12,12,1,70),new C.cIp(p.a,w),v,o,o,B.cK,!0)}n=A.p(16)
w=A.a3(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.h3(1,1,o,o,B.f.j(0.1),o))
q.push(s.azM(t[r],r))
B.c.v(u,q)}return A.o(o,A.aM(!1,B.B,!0,o,A.u(u,B.j,o,B.d,B.e,0,B.i),B.h,B.w,0,o,o,o,o,o,B.N),B.X,o,o,new A.q(B.w,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:1944}
C.cIp.prototype={
$2(d,e){var w=null
return A.aM(!1,B.B,!0,A.p(16),this.a.azM(this.b[e],e),B.X,B.w,0,w,w,w,w,w,B.N)},
$S:82}
C.cHY.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.n4(null,B.E,new A.jF(w,11,11,1,132),new C.cHX(this.a,v),v.length,null,null,B.cK,!0)},
$S:149}
C.cHX.prototype={
$2(d,e){return this.a.bb0(this.b[e],e)},
$S:23}
C.cHZ.prototype={
$0(){var w=this.a
return w.l(new C.cHW(w))},
$S:0}
C.cHW.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.cHO.prototype={
$0(){return this.a.uH(this.b)},
$S:0}
C.cHN.prototype={
$0(){var w=this.b
return this.a.ae_(w.a,w,w.b)},
$S:0}
C.cIH.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+0}
C.cII.prototype={
$0(){return this.a},
$S:z+4}
C.cIJ.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:1945}
C.cIK.prototype={
$1(d){return A.dD(d.x)===A.dD(this.a.x)},
$S:z+0}
C.cIL.prototype={
$0(){return this.a},
$S:z+4}
C.cIg.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cIh.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.b
switch(q){case"favoritos":w="Favoritos"
break
case"recentes":w="Recentes"
break
case"sugeridos":w="Sugeridos"
break
default:w="Sobre"
break}v=A.a7(d,B.Y,x.w).w
u=B.A.j(0.6)
t=B.bn.j(0.3)
s=x.p
w=A.o(r,A.H(A.a([A.aM(!1,B.B,!0,r,A.au(!1,r,!0,D.dbd,B.an,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cIf(d),r,r,r,r,r,r,r),B.h,u,0,r,r,new A.fd(0,new A.an(t,1,B.z,-1)),r,r,B.N),B.c8,A.d(w.toUpperCase(),r,r,r,r,r,D.dkL,r,r,r)],s),B.j,r,B.d,B.e,0,r,r),B.h,r,r,D.aCg,r,r,r,r,D.aXh,r,r,r)
u=this.a
return A.cm(!0,A.o(r,A.u(A.a([w,A.Q(A.e_(q==="sobre"?u.bFH():u.bsG(q,d),r,B.E,r,D.aXj,r,r,!1,B.C),1)],s),B.j,r,B.d,B.e,0,B.i),B.h,r,r,D.aBu,r,v.a.b*0.92,r,B.el,r,r,r,r),B.T,!1)},
$S:46}
C.cIf.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
C.cIi.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cHM.prototype={
$0(){var w=0,v=A.k(x.H),u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:A.ah(u.b,!1).aF(null)
w=2
return A.b(u.a.La(u.c),$async$$0)
case 2:return A.i(null,v)}})
return A.j($async$$0,v)},
$S:1}
C.cH8.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.cIx.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ax
break
case"verde":w=B.bQ
break
case"violeta":w=B.cs
break
default:w=B.bn
break}return w},
$S:1946}
C.cIy.prototype={
$1(d){var w
switch(d){case"infografico":w=B.hI
break
case"fluxograma":w=B.hH
break
case"diagrama":w=B.fU
break
default:w=B.fT
break}return w},
$S:1947}
C.cIG.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.a0(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.dy
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.u(A.a([q.ae0(q.ok,t,new C.cIF(q),q.ay),B.K],s),B.aB,r,B.d,B.e,0,B.i)
if(q.id)q=D.dbq
else if(u&&q.dy==null)q=new A.d9(q.bsK(w),r)
else if(u)q=new A.d9(q.bsJ(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.p(18)
v=A.a3(B.cA,1)
q=new A.d9(A.o(r,A.u(A.a([D.b6X,B.y,A.d(w.b,r,r,r,r,r,B.dd,r,r,r),B.en,A.d(w.d,r,r,r,r,r,D.aq0,r,r,r),B.y,D.dIS],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.q(B.w,r,v,q,r,r,B.k),r,r,r,r,B.e1,r,r,r),r)}else q=q.bFD(w,p)
return A.ra(r,B.r,r,B.E,B.bR,r,r,!1,r,r,B.C,A.a([new A.jG(new A.L(o,16,o,0),new A.d9(t,r),r),new A.jG(new A.L(o,0,o,0),q,r),D.dbt],s))},
$S:1948}
C.cIF.prototype={
$1(d){var w=this.a
return w.l(new C.cIE(w,d))},
$S:4}
C.cIE.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.cIc.prototype={
$2(d,e){return B.b.af(d.b.a,e.b.a)},
$S:1949}
C.cIa.prototype={
$0(){return this.a.Lh(this.b)},
$S:0}
C.cI9.prototype={
$0(){var w=this,v=w.d.a
return w.a.btq(w.b,w.c,v,v)},
$S:0}
C.cIb.prototype={
$3(d,e,f){return A.hg(f,new A.t(72*(1-e),0))},
$S:242}
C.cI7.prototype={
$0(){var w=this,v=w.d.b
return w.a.bts(w.b,w.c,v,v,w.e.a)},
$S:0}
C.cI8.prototype={
$0(){var w=this
return w.a.aFc(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.cHj.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bn:B.F,s=A.p(999),r=A.p(999),q=A.af(e,u?B.f:B.a0,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ae(w,w,u?B.f:B.a0,w,w,w,w,w,w,w,w,13,w,w,B.J,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.p(999),m=A.A4(g)
return A.Q(A.bu(w,!0,w,A.aM(!1,B.B,!0,s,A.au(!1,r,!0,A.o(B.v,A.dF(B.v,A.H(A.a([q,B.aO,p,B.aO,A.o(w,A.d(m,w,w,w,w,w,A.ae(w,w,u?B.f:B.a0,w,w,w,w,w,w,w,w,11,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.q(o,w,w,n,w,w,B.k),w,w,w,w,D.aZz,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w),B.h,B.b8),B.h,w,B.zx,w,w,w,w,w,B.JO,w,w,w),w,!0,w,w,w,w,new A.N("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.cHl(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.N),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a6,w),1)},
$S:1950}
C.cHl.prototype={
$0(){var w=this.a
return w.l(new C.cHk(w,this.b))},
$S:0}
C.cHk.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.cIs.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:A.dD("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+5}
C.cIt.prototype={
$1(d){return B.c.k(this.a.w,C.ajL(this.b,d.b,"artigo"))},
$S:z+5}
C.cIu.prototype={
$1(d){return B.b.u(d.c).length!==0},
$S:z+5}
C.cIv.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gam(t)
r=t.length
q=r>1?B.c.a4(B.c.dE(t,0,r-1)," \u203a "):""
r=B.bn.j(0.16)
p=A.p(10)
p=A.o(j,D.bcw,B.h,j,j,new A.q(r,j,A.a3(B.bn.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,B.jG,j,j,j))
o.push(A.d(s,j,j,j,j,j,D.dlB,j,j,j))
o=A.Q(A.u(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.p(999)
l=A.a3(B.cA,1)
return new A.z(D.aZh,A.H(A.a([p,B.ag,o,B.O,A.o(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,D.dh7,j,j,j),B.h,j,j,new A.q(n,j,l,m,j,j,B.k),j,j,j,j,B.i8,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.N("mapas-capitulo-"+v,x.O))}return new A.z(B.Wk,k.b.btw(k.e,g,k.a.a,k.f),j)},
$S:23}
C.cIw.prototype={
$0(){var w=this.a
return w.l(new C.cIr(w))},
$S:0}
C.cIr.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.cI3.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.btr(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.cI4.prototype={
$0(){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.d8W(t.d.a),$async$$0)
case 5:s=e
r=A.P("\\s+",!0,!1,!1,!1)
q=B.b.u(A.a6(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Y(q,0,B.m.a0(r,0,1800))
w=6
return A.b(s.bFI(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.i(u,v)}})
return A.j($async$$0,v)},
$S:1}
C.d04.prototype={
$1(d){return d.a===this.a.r},
$S:z+10}
C.d08.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.d09.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.d0a.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.d0b.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.d_M.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.d_Y.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.d0_.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.d_Z.prototype={
$1(d){return J.cD(d,x.N,x.z)},
$S:51}
C.d07.prototype={
$1(d){return d.length!==0},
$S:2}
C.d06.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dE(d),w=w.gP(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.fi(t)
if(s.q(t,"aprofundamento")||s.q(t,"aprofundado")||s.q(t,"narrar")||s.q(t,"palavra_chave")||s.q(t,"resumo")||s.q(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.u(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.l(t)
u=B.b.u(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.ag(d);w.t();)this.$1(w.gC(w))},
$S:17}
C.d03.prototype={
$0(){this.a.Lu()
return null},
$S:0}
C.d00.prototype={
$0(){var w=this.a
w.xb(w.gaeQ()-1)
return null},
$S:0}
C.d01.prototype={
$0(){var w=this.a
w.xb(w.gaeQ()+1)
return null},
$S:0}
C.d02.prototype={
$0(){this.a.OU()
return null},
$S:0}
C.d0c.prototype={
$0(){this.a.MI(this.b)
return null},
$S:0}
C.d0d.prototype={
$0(){var w=$.x9(),v=this.a,u=v.aG4()
return w.ic(0,A.yH(null,null,C.aQo(v.geh()),u))},
$S:0}
C.d0e.prototype={
$0(){return this.a.Ni(this.b,this.c.a[0])},
$S:0}
C.d0f.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
C.d0g.prototype={
$0(){this.a.MI(this.b)
return null},
$S:0}
C.d_X.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.y)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.W)
o=t+q
p.push(new A.aN(1,B.P,o<w?u.$2(d,o):B.bd,n))
B.c.v(r,p)}s.push(new A.nW(new A.aV(B.G,B.d,B.e,B.aB,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.u(l,B.aB,n,B.d,B.e,0,B.i)},
$S:196}
C.d_S.prototype={
$1(d){var w,v=this.a,u=v.geh(),t=C.aQo(v.geh()),s=v.uf("ramos"),r=C.dk(v.geh().r.h(0,"personagem")),q=C.dk(v.geh().r.h(0,"selo")),p=v.gaeM()&&v.r!==-2?v.r:null,o=v.f
switch(v.geh().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.acb(u.f,t,this.b,s,r,q,new C.d_T(v),w,d,p,o,null)},
$S:329}
C.d_T.prototype={
$2(d,e){var w=this.a,v=J.O(e)
return w.abj(d,C.dk(v.h(e,"titulo")),w.aG5(v.h(e,"itens")),C.dk(v.h(e,"nota")),D.cN,C.Ph(e),C.de3(e))},
$S:1951}
C.d_P.prototype={
$1(d){var w=A.P("^0(\\s|$)",!0,!1,!1,!1),v=C.dk(J.w(d,"destaque"))
return!w.b.test(v)},
$S:19}
C.d_Q.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.axV(w,new C.d_O(u,v,this.c),v.length)},
$S:223}
C.d_O.prototype={
$2(d,e){var w=this.b
return this.a.bb_(d,e+1,C.dk(J.w(w[e],"titulo")),C.dk(J.w(w[e],"texto")),this.c,C.dk(J.w(w[e],"destaque")))},
$S:23}
C.d_R.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bty(d,e+1,C.dk(J.w(v[e],"titulo")),w.aG5(J.w(v[e],"itens")),C.dk(J.w(v[e],"nota")),this.c)},
$S:23}
C.d_W.prototype={
$3(d,e,f){return A.fu(A.hg(f,new A.t(0,16*(1-e))),null,e)},
$S:98}
C.d05.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.abj(w.b,v,u,w.e,w.f,C.Ph(A.W(["titulo",v,"itens",u],t,s)),C.de3(A.W(["titulo",v,"itens",u],t,s)))},
$S:0}
C.d_V.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.a7(d,B.Y,x.w).w,q=x.p,p=A.H(A.a([B.mV,A.Q(A.aW(A.o(s,s,B.h,s,s,new A.q(D.cV.j(0.25),s,s,A.p(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),A.vH(B.oY,B.fV,D.dT0,new C.d_U(d),A.ff(s,D.cV,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.dtW,s,s,s),B.M],q))
o.push(A.d(t.b,s,s,s,s,s,D.dqj,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.d(n,s,s,s,s,s,D.dt5,s,s,s)],q))
o.push(B.K)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.I)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aV(B.G,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.z(B.iL,A.o(s,s,B.h,s,s,new A.q(D.cN,s,s,s,s,s,B.ab),s,7,s,s,s,s,s,7),s),B.oy,new A.aN(1,B.P,A.d(u,s,s,s,s,s,D.djK,s,s,s),s)],q),s),B.a2],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.aUK,B.au,A.d(n,s,s,s,s,s,D.dtM,s,s,s)],q))
return A.cm(!0,A.o(s,new A.b8(new A.az(0,1/0,0,r.a.b*0.88),A.u(A.a([p,B.a2,new A.bX(1,B.ar,A.e_(A.u(o,B.aB,s,B.d,B.e,0,B.i),s,B.E,s,s,s,s,!1,B.C),s)],q),B.aB,s,B.d,B.H,0,B.i),s),B.h,s,s,D.aDf,s,s,s,B.el,D.aYJ,s,s,s),B.T,!1)},
$S:46}
C.d_U.prototype={
$0(){return A.ah(this.a,!1).cK()},
$S:0}
C.d_N.prototype={
$0(){var w=this
return w.a.bfe(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0}
C.c0T.prototype={
$1(d){return d.length!==0},
$S:2}
C.c0W.prototype={
$2(d,e){var w=null
return A.H(A.a([A.af(d,D.cN,w,w,w,15),B.mW,A.d(e,w,1,w,w,!1,D.djD,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w)},
$S:355}
C.c0V.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c0U.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c0S.prototype={
$3(d,e,f){return A.fu(A.hg(f,new A.t(0,16*(1-e))),null,e)},
$S:98}
C.c0X.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.p(6)
r=this.a
s=A.dF(B.a9,A.o(b5,A.d(r.y,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.J,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.q(D.cV,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.fx,b5,b5,b5),B.h,B.b8)
q=B.l.a0(b7-(b8?60:36),120,1e4)
p=A.p(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.a7,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.dF(B.a9,A.d(v,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.a7,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.b8)
n=x.p
p=A.a([A.o(b5,o,B.h,b5,new A.az(0,q,0,1/0),new A.q(D.cN,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,B.Xb,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.en,new A.z(B.JJ,A.d(A.c3(w,1,b5,A.R(w).c).a4(0," \xb7 "),b5,b5,b5,b5,b5,D.dtv,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bcY)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.cN:D.cV
j.push(A.d(i,b5,b5,b5,b5,b5,new A.m(!0,h,b5,b5,b5,b5,12.5,B.J,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.z(B.JJ,A.bu(b5,b5,b5,A.cA(B.aF,m,B.j2,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a6,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.p(24)
m=A.a3(D.cN.j(0.34),1.2)
l=A.a([new A.bI(0,B.ak,D.cV.j(0.16),B.kn,26)],x.V)
if(B.b.R(w,"cp_art_"))j=b6+r.w+" do Codigo Penal"
else if(B.b.R(w,"eoab_art_"))j=b6+r.w+" do Estatuto da OAB"
else if(B.b.R(w,"ei_art_"))j=b6+r.w+" do Estatuto da Pessoa Idosa"
else if(B.b.R(w,"cc_art_"))j=b6+r.w+" do Codigo Civil"
else if(B.b.R(w,"cpc_art_"))j=b6+r.w+" do Codigo de Processo Civil"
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
if(C.dfj(w)!=null){h=C.dfj(w)
h.toString
h=A.a2m(B.v,960,A.o(B.v,D.a_i,B.h,b5,b5,b5,b5,b5,D.at5,b5,b5,b5,b5,b5),B.iM,B.cz,D.dSj,b5,h)}else h=A.o(B.v,D.a_i,B.h,b5,b5,b5,b5,b5,D.at5,b5,b5,b5,b5,b5)
h=A.cI(i,new A.i5(1.3333333333333333,new A.fq(B.f,!0,h,b5),b5),B.X,b5)
i=A.p(999)
g=A.a3(D.cV,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.ag1.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bV,new A.bV(B.v,b5,b5,new A.b8(new A.az(0,q,0,1/0),A.o(b5,A.bu(b5,b5,b5,A.u(A.a([h,new A.z(B.XD,A.H(A.a([D.bbA,B.kw,D.b_V,B.ag,A.o(B.v,A.d(w,b5,b5,b5,b5,b5,D.aqc,b5,b5,b5),B.h,b5,D.aBf,new A.q(B.iC,b5,g,i,b5,b5,B.k),b5,b5,D.dQl,b5,D.aZB,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.aB,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a6,b5),B.h,b5,b5,new A.q(B.f,b5,m,o,l,b5,B.k),b5,b5,D.dPO,b5,B.du,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bV(B.a9,b5,b5,s,b5),B.bV,A.u(p,B.aB,b5,B.d,B.e,0,B.i),B.d1],n)
s=r.z
q=s instanceof A.a2
if(q){p=r.f
B.c.v(w,A.a([r.bCs(p.length,C.ecR(A.W(["ramos",p],x.N,x.z))),B.bV],n))}if(!q)w.push(s)
else{s=A.b9(14,A.eB(b5,b5,b5,new C.aCn(b5),B.aT),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aD)
a0=k+1
a1=new A.aP(B.U,b5,B.a1,B.h,A.a([new A.z(B.Xv,r.bgF(m,k,r.btx(m,k)),b5),new A.d7(0,8,b5,b5,b5,b5,new A.aV(B.G,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.o(B.v,A.d(""+a0,b5,b5,b5,b5,b5,D.aqc,b5,b5,b5),B.h,b5,b5,B.rp,b5,22,b5,b5,b5,b5,b5,22),new A.xC(new C.aKb(b5),b5,B.anJ,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.a7(m,B.aP,o).w.ax
if(a3)a1=new C.aqd(new A.Ro(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a4:B.wi
a5=a3?0.34:1
a6=a4?B.a4:B.l8
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a4:B.l8
b0=a3?B.kT:B.F
b1=new A.am(16,16)
if(a2){b2=new A.an(D.aM9,3,B.z,-1)
b3=new A.bg(b2,b2,b2,b2)}else b3=b5
b4=a2?D.bzf:b5
a7.push(new A.d7(0,0,0,0,b5,b5,new A.e8(!0,A.iy(b5,b5,b5,B.b_,new A.q(b0,b5,b3,new A.aB(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.N(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.iq(new A.PN(new A.PM(new A.aP(B.U,b5,B.a1,B.h,a7,b5),a5,B.aM,a6,b5,b5),g,B.a9,B.aM,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aP(B.U,b5,B.a1,B.r,A.a([s,A.u(q,B.aB,b5,B.d,B.e,0,B.i)],n),b5))}return A.o(b5,A.u(w,B.aB,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aCm,b5,b5,D.dUO,b5,new A.L(u,20,t,24),b5,b5,1/0)},
$S:356}
C.bNR.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.p(12),t=this.a
return A.u(A.a([A.aW(A.o(w,A.d(t.c,w,w,w,w,w,D.dku,B.L,w,w),B.h,w,D.aAy,new A.q(D.cN,w,w,u,w,w,B.k),w,w,w,w,B.i7,w,w,w),w,w,w),new A.a2(w,46,A.eB(w,w,w,new C.aN6(t.e,v,w),B.aT),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.aB,w,B.d,B.e,0,B.i)},
$S:196}
C.d_3.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.ah(0,d).gea()
if(n===0)return
w=e.ah(0,d).fe(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.c5(new A.t(s+u*p,r+t*p),new A.t(s+u*o,r+t*o),q)
p+=9}},
$S:1952}
C.bTV.prototype={
$1(d){var w=this.a,v=$.aJ.aH$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
A.yE(v,0.06,B.lM,B.l5,A.a7(w,B.aP,x.w).w.ax?B.a4:B.wi)},
$S:5}
C.bTW.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.bTX.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.bU_.prototype={
$2(d,e){var w=x.dJ
return new A.e3(e,!1,A.ie(d,new A.b4(e,new A.bf(D.cEx,B.I,w),w.i("b4<bq.T>")),null,!0),null)},
$S:89}
C.bTY.prototype={
$0(){return this.a.aA9(!0)},
$S:0}
C.bTZ.prototype={
$0(){return this.a.aA9(!1)},
$S:0};(function aliases(){var w=C.ahJ.prototype
w.b_C=w.p
w=C.aiW.prototype
w.b0Y=w.p
w=C.aj1.prototype
w.b18=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a.installInstanceTearOff,s=a._instance_1u
w(C,"e9k","P4",2)
w(C,"e9j","dl3",23)
w(C,"e9l","e3y",2)
w(C,"dmS","dk",2)
w(C,"dDg","dWG",24)
v(C,"e9m",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["daH"],25,0)
var r
u(r=C.ag9.prototype,"gbtt","Gi",19)
u(r,"gaAa","btz",3)
t(C.ahq.prototype,"gbkq",0,0,function(){return{colunas:B.Tn,construir:B.Tn,total:B.Tn}},["$3$colunas$construir$total"],["axV"],22,0,0)
s(C.acb.prototype,"gbI6","a16",2)
u(r=C.ab1.prototype,"gbKc","bKd",3)
u(r,"gbAO","bAP",3)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.kD,[C.d4b,C.d5W,C.d74,C.d75,C.d76,C.d77,C.d78,C.d79,C.d7a,C.d7b,C.d7c,C.d2J,C.dch,C.dci,C.dcj,C.dck,C.d92,C.d57,C.d56,C.dbJ,C.dbQ,C.dbL,C.dbM,C.dbO,C.dbP,C.dbN,C.dbK,C.daF,C.daG,C.d3o,C.d3e,C.d3f,C.d38,C.d3g,C.d3m,C.d3j,C.d37,C.d35,C.d3k,C.d3l,C.d3d,C.d3i,C.d3h,C.d33,C.d39,C.d31,C.d34,C.d3n,C.d3b,C.d3c,C.d32,C.d3a,C.de4,C.d8i,C.d8j,C.dcM,C.de8,C.de9,C.d7p,C.d7q,C.da2,C.df2,C.d8A,C.d8B,C.dfr,C.d8P,C.d8z,C.d8v,C.d8w,C.d9j,C.d9k,C.d4P,C.d4Q,C.d1N,C.d6F,C.cI0,C.cHD,C.cHE,C.cHF,C.cHG,C.cHH,C.cHK,C.cHL,C.cI1,C.cHm,C.cHn,C.cId,C.cHc,C.cHi,C.cHQ,C.cHR,C.cHS,C.cIk,C.cIC,C.cIl,C.cI_,C.cHu,C.cH7,C.cH1,C.cIH,C.cIJ,C.cIK,C.cIh,C.cH8,C.cIx,C.cIy,C.cIF,C.cIb,C.cHj,C.cIs,C.cIt,C.cIu,C.d04,C.d08,C.d_Z,C.d07,C.d06,C.d_S,C.d_P,C.d_W,C.d_V,C.c0T,C.c0S,C.bTV])
v(A.a_,[C.DW,C.arC,C.ip,C.pN,C.hZ,C.Bb,C.a1X,C.xX])
v(A.oI,[C.d5w,C.cZQ,C.df1,C.d4Y,C.bHK,C.cYj,C.cYi,C.cHB,C.cIo,C.cIn,C.cHV,C.cHU,C.cH5,C.cH4,C.cH3,C.cH2,C.cIq,C.cIp,C.cHY,C.cHX,C.cIG,C.cIc,C.cIv,C.d_X,C.d_T,C.d_Q,C.d_O,C.d_R,C.c0W,C.c0X,C.bNR,C.d_3,C.bU_])
v(A.ak,[C.alG,C.X8,C.acb,C.aBu])
v(A.nJ,[C.d36,C.d7e,C.d7d,C.d8o,C.d8x,C.d8y,C.d8Q,C.d8E,C.cHI,C.cHJ,C.cHz,C.cHA,C.cHC,C.cHo,C.cIe,C.cH9,C.cHa,C.cHb,C.cHd,C.cHe,C.cHf,C.cHg,C.cHh,C.cIM,C.cIN,C.cIO,C.cIz,C.cIA,C.cIB,C.cHP,C.cHy,C.cIj,C.cID,C.cIm,C.cHp,C.cHq,C.cHr,C.cHs,C.cHt,C.cHv,C.cHx,C.cHw,C.cHT,C.cH6,C.cH0,C.cH_,C.cI6,C.cI5,C.cI2,C.cHZ,C.cHW,C.cHO,C.cHN,C.cII,C.cIL,C.cIg,C.cIf,C.cIi,C.cHM,C.cIE,C.cIa,C.cI9,C.cI7,C.cI8,C.cHl,C.cHk,C.cIw,C.cIr,C.cI3,C.cI4,C.d09,C.d0a,C.d0b,C.d_M,C.d_Y,C.d0_,C.d03,C.d00,C.d01,C.d02,C.d0c,C.d0d,C.d0e,C.d0f,C.d0g,C.d05,C.d_U,C.d_N,C.c0V,C.c0U,C.bTW,C.bTX,C.bTY,C.bTZ])
v(A.a9,[C.Vo,C.a94,C.agF,C.GB,C.GY,C.ab0])
v(A.ad,[C.aj1,C.ahJ,C.aiW,C.ag9,C.ahq,C.ab1])
u(C.aMF,C.aj1)
v(A.Jj,[C.aFL,C.aCn,C.aKb,C.aN6])
u(C.azp,C.ahJ)
u(C.aM7,C.aiW)
u(C.aIS,A.f7)
u(C.aui,C.aIS)
u(C.aqd,A.cK)
u(C.abH,A.a5s)
u(C.avX,A.j2)
u(C.aKw,A.qk)
w(C.ahJ,A.eb)
w(C.aiW,A.eb)
w(C.aj1,A.eb)
w(C.aIS,A.bs)})()
A.qQ(b.typeUniverse,JSON.parse('{"alG":{"ak":[],"n":[]},"Vo":{"a9":[],"n":[]},"a94":{"a9":[],"n":[]},"agF":{"a9":[],"n":[]},"GY":{"a9":[],"n":[]},"ab0":{"a9":[],"n":[]},"aMF":{"ad":["Vo"]},"aFL":{"b6":[]},"xX":{"bm":[]},"azp":{"ad":["a94"]},"aM7":{"ad":["agF"]},"GB":{"a9":[],"n":[]},"ag9":{"ad":["GB"]},"X8":{"ak":[],"n":[]},"ahq":{"ad":["GY"]},"acb":{"ak":[],"n":[]},"aCn":{"b6":[]},"aKb":{"b6":[]},"aBu":{"ak":[],"n":[]},"aN6":{"b6":[]},"ab1":{"ad":["ab0"]},"aui":{"f7":[],"bs":["f7","mE"],"ar":[],"bO":[],"bs.1":"mE","bs.0":"f7"},"aqd":{"cK":[],"bM":[],"n":[]},"abH":{"as":[],"ct":["as"],"ar":[],"bO":[]},"avX":{"j2":[],"bM":[],"n":[]},"aKw":{"dh":[],"dd":[],"F":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.av
return{l:w("V<e,e>"),M:w("ck<e>"),D:w("AL"),x:w("oM"),h:w("dd"),d:w("a1X"),E:w("ld<ad<a9>>"),L:w("ip"),I:w("J<pN>"),gF:w("J<DW>"),V:w("J<bI>"),W:w("J<A>"),cY:w("J<ac<K<hZ>>>"),G:w("J<ac<a_?>>"),fG:w("J<ac<~>>"),o:w("J<ld<ad<a9>>>"),R:w("J<jE>"),A:w("J<ip>"),F:w("J<Bb>"),ef:w("J<K<+(e,v,E,Z)>>"),t:w("J<a4<e,@>>"),gr:w("J<hD>"),J:w("J<+(e,e)>"),ek:w("J<+(v,e)>"),ar:w("J<+(v,uw)>"),gP:w("J<+(v,pq)>"),u:w("J<+(e?,pN?)>"),cA:w("J<+(e,v,E,Z)>"),dP:w("J<+(e,v,E,v)>"),T:w("J<+(e,e,e,A,a5)>"),hc:w("J<+altura,coluna,pagina,x,yTopo(Z,v,v,Z,Z)>"),fP:w("J<ni>"),g5:w("J<f1>"),s:w("J<e>"),fA:w("J<eg>"),Z:w("J<uw>"),_:w("J<pq>"),B:w("J<hZ>"),p:w("J<n>"),fH:w("J<t9>"),f7:w("J<E>"),n:w("J<Z>"),X:w("J<v>"),C:w("ca<ad<a9>>"),fj:w("K<l5>"),Q:w("K<pN>"),a:w("K<ip>"),fO:w("K<a4<e,@>>"),dy:w("K<e>"),v:w("K<hZ>"),j:w("K<@>"),e1:w("aU<e,@>"),aw:w("aU<e,a4<e,@>>"),dr:w("aU<e,+(e,e,A,a5)>"),P:w("a4<e,@>"),f:w("a4<@,@>"),b:w("a4<e,a4<e,@>>"),e:w("a1<e,e>"),cM:w("a1<v,e>"),bY:w("a1<+(v,e),e>"),w:w("kl"),c:w("c0"),K:w("a_"),fu:w("f7"),r:w("yI"),y:w("mE"),g:w("wo"),N:w("e"),dJ:w("bf<t>"),Y:w("bf<Z>"),O:w("N<e>"),ac:w("N<v>"),m:w("hZ"),cc:w("T<e>"),cb:w("T<hZ>"),cQ:w("abH"),q:w("tf"),cJ:w("E"),i:w("Z"),z:w("@"),S:w("v"),cK:w("a_?"),k:w("f7?(f7)"),dk:w("e?"),U:w("hZ?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.RN=new A.eX(0.5,0)
D.av4=new A.jB(B.iC,A.av("jB<A>"))
D.av5=new A.jB(B.iC,A.av("jB<A?>"))
D.azv=new A.aB(B.aq,B.ez,B.ez,B.ez)
D.azF=new A.aB(B.aq,B.aq,B.qx,B.qx)
D.azH=new A.aB(B.ks,B.ks,B.aq,B.aq)
D.Sf=new A.an(B.iE,1,B.z,-1)
D.cN=new A.A(1,0,0.3568627450980392,1,B.p)
D.aA2=new A.an(D.cN,1.4,B.z,-1)
D.cV=new A.A(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aA4=new A.an(D.cV,1.4,B.z,-1)
D.H1=new A.az(26,26,36,36)
D.aAy=new A.az(0,340,0,1/0)
D.aAz=new A.az(36,36,36,36)
D.Sr=new A.az(0,1400,0,1/0)
D.aAW=new A.az(0,360,0,1/0)
D.aBf=new A.az(30,1/0,30,1/0)
D.aMl=new A.A(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aBn=new A.q(D.aMl,null,null,B.eq,null,null,B.k)
D.aLu=new A.A(1,0.0392156862745098,0.0392156862745098,0.0392156862745098,B.p)
D.aBu=new A.q(D.aLu,null,B.oW,B.rk,null,null,B.k)
D.aOq=new A.A(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aCg=new A.q(D.aOq,null,B.H_,B.rk,null,null,B.k)
D.aCm=new A.q(B.f,null,null,null,null,null,B.k)
D.aCt=new A.q(B.w,null,B.oW,B.j4,null,null,B.k)
D.SN=new A.q(B.bn,null,null,null,null,null,B.ab)
D.alN=new A.am(30,30)
D.azC=new A.aB(D.alN,D.alN,B.aq,B.aq)
D.aCS=new A.q(B.w,null,B.oW,D.azC,null,null,B.k)
D.aA3=new A.an(D.cN,2,B.z,-1)
D.aAq=new A.bg(D.aA3,B.x,B.x,B.x)
D.aDf=new A.q(B.f,null,D.aAq,B.j4,null,null,B.k)
D.aKs=new A.A(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aKJ=new A.A(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aKR=new A.A(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aLm=new A.A(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aLY=new A.A(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aM9=new A.A(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aMj=new A.A(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aMO=new A.A(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.UD=new A.A(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aNk=new A.A(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aNp=new A.A(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aNE=new A.A(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aOg=new A.A(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aPd=new A.A(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aPC=new A.A(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aLw=new A.A(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aQh=new A.fq(D.aLw,!0,null,null)
D.aJw=new A.hb(3,null,null,null,null,B.bn,null,null,null,null)
D.daM=new A.a2(62,62,D.aJw,null)
D.e0c=new C.X8("Analisando legisla\xe7\xe3o e doutrina...",null)
D.e0b=new C.X8("Estruturando t\xf3picos e conex\xf5es...",null)
D.e0d=new C.X8("Renderizando material visual...",null)
D.bNT=w([D.daM,B.bV,D.e0c,D.e0b,D.e0d],x.p)
D.aQY=new A.e1(B.C,B.d,B.H,B.j,null,B.i,null,0,D.bNT,null)
D.aPI=new A.A(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.aUK=new A.h3(null,null,null,null,D.aPI,null)
D.aV0=new A.b5(16e6)
D.aV2=new A.b5(175e4)
D.aVw=new A.b5(68e4)
D.aVy=new A.b5(76e5)
D.aWq=new A.L(11,11,11,11)
D.aWR=new A.L(14,8,14,12)
D.aWU=new A.L(15,14,15,14)
D.aX9=new A.L(16,13,16,13)
D.aXh=new A.L(16,18,16,14)
D.aXj=new A.L(16,18,16,40)
D.aXR=new A.L(18,14,10,6)
D.aXV=new A.L(18,16,10,16)
D.aXX=new A.L(18,16,18,16)
D.aY1=new A.L(18,4,18,32)
D.aY2=new A.L(18,6,18,10)
D.aYJ=new A.L(22,10,22,26)
D.aYL=new A.L(22,14,22,26)
D.aZh=new A.L(2,14,2,10)
D.aZj=new A.L(2,7,2,7)
D.aZz=new A.L(7,2,7,2)
D.aZB=new A.L(7,5,7,5)
D.aZC=new A.L(7,7,7,7)
D.aZN=new A.L(8,9,8,9)
D.dqU=new A.m(!0,D.cV,null,null,null,null,12.5,B.D,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvA=new A.y("Cena ilustrativa do mapa",null,D.dqU,null,null,null,null,null,null,null,null)
D.b_V=new A.aN(1,B.P,D.dvA,null)
D.dEc=new A.y("Mapas, em segundos",null,B.Fp,null,null,null,B.u,null,2,null,null)
D.dDp=new A.y("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,B.FB,null,null,null,B.u,null,2,null,null)
D.c77=w([D.dEc,B.aR,D.dDp],x.p)
D.aQJ=new A.e1(B.C,B.d,B.e,B.n,null,B.i,null,0,D.c77,null)
D.b_W=new A.aN(1,B.P,D.aQJ,null)
D.drf=new A.m(!0,B.eI,null,"PlayfairDisplay",null,null,12,null,B.bk,null,null,null,1.25,null,null,null,null,null,null,null,null,null,B.LU,null,null,null)
D.dFB=new A.y("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.drf,null,null,null,null,null,null,null,null)
D.b03=new A.aN(1,B.P,D.dFB,null)
D.dxQ=new A.y("Escolha o Formato Visual",null,B.qX,null,null,null,null,null,null,null,null)
D.b0s=new A.aN(1,B.P,D.dxQ,null)
D.a6T=w([],x.F)
D.b2g=new C.a1X(B.t,B.t,B.ub,B.t,D.a6T)
D.b2h=new C.xX("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.b2i=new C.xX("A fun\xe7\xe3o respondeu sem o mapa.")
D.b2j=new C.xX("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.b2k=new C.xX("Entre na sua conta para gerar este mapa.")
D.b3f=new A.a5(58245,"MaterialIcons",!0)
D.ZP=new A.S(B.c_,18,D.cN,null,null,null)
D.b6X=new A.S(B.cI,34,B.cL,null,null,null)
D.b49=new A.a5(61585,"MaterialIcons",!1)
D.b7O=new A.S(D.b49,26,B.a0,null,null,null)
D.b8n=new A.S(B.fT,27,B.cL,null,null,null)
D.aL9=new A.A(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a_i=new A.S(B.lk,44,D.aL9,null,null,null)
D.b5H=new A.a5(983516,"MaterialIcons",!1)
D.bay=new A.S(D.b5H,20,null,null,null,null)
D.bbh=new A.S(B.hJ,29,B.cL,null,null,null)
D.bbA=new A.S(B.lk,17,D.cN,null,null,null)
D.bbI=new A.S(B.hH,18,B.p7,null,null,null)
D.bc2=new A.S(B.q0,20,null,null,null,null)
D.b4L=new A.a5(62218,"MaterialIcons",!1)
D.bcf=new A.S(D.b4L,null,null,null,null,null)
D.bcw=new A.S(B.bf,18,B.cL,null,null,null)
D.b51=new A.a5(62575,"MaterialIcons",!0)
D.bcz=new A.S(D.b51,18,null,null,null,null)
D.bcM=new A.S(B.ZB,20,null,null,null,null)
D.bcY=new A.S(B.c_,15,D.cN,null,null,null)
D.bdX=new A.S(B.ZC,20,null,null,null,null)
D.aKT=new A.A(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.bT3=w([D.aKT,B.iC],x.W)
D.bvP=new A.b1(B.aS,B.b3,B.R,D.bT3,null,null)
D.aPk=new A.A(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aNC=new A.A(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.bMd=w([D.aPk,D.aNC],x.W)
D.bvU=new A.b1(B.aS,B.b3,B.R,D.bMd,null,null)
D.cak=w([B.cL,B.vT,B.I9],x.W)
D.bx5=new A.b1(B.aW,B.b9,B.R,D.cak,null,null)
D.aL8=new A.A(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aEc=new A.bI(0,B.ak,D.aL8,B.fG,20)
D.bzf=w([D.aEc],x.V)
D.d0C=new A.aO("constituicoes",B.eu,B.af)
D.d_O=new A.aO("codigos",B.k7,B.dh)
D.d00=new A.aO("estatutos",B.bS,B.ax)
D.d02=new A.aO("leis_penais",B.dP,B.cr)
D.cZJ=new A.aO("sumulas",B.cP,B.cs)
D.d_2=new A.aO("oab",B.cX,B.eZ)
D.d0O=new A.aO("ordinarias",B.hd,B.mg)
D.d0d=new A.aO("complementares",B.dO,B.hu)
D.d0t=new A.aO("decretos",B.YY,B.iB)
D.cZx=new A.aO("decretos_leis",B.nU,B.er)
D.cZm=new A.aO("leis_especiais",B.dl,B.cf)
D.bzT=w([D.d0C,D.d_O,D.d00,D.d02,D.cZJ,D.d_2,D.d0O,D.d0d,D.d0t,D.cZx,D.cZm],A.av("J<+(e,a5,A)>"))
D.d2_=new A.e0(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bn,B.fT])
D.d27=new A.e0(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ax,B.hI])
D.d2a=new A.e0(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bQ,B.hH])
D.d2x=new A.e0(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cs,B.fU])
D.bJp=w([D.d2_,D.d27,D.d2a,D.d2x],x.T)
D.aDP=new A.bI(0,B.ak,B.kT,B.fG,16)
D.bJA=w([D.aDP],x.V)
D.Cs=w([B.bn,B.ds,B.ax,B.bQ,B.eZ,B.iB,B.er,B.cs],x.W)
D.cX4=new A.Y("Direito Penal","Crime, pena, tipicidade")
D.cW3=new A.Y("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.cVi=new A.Y("Direito Constitucional","CF/88, direitos fundamentais")
D.cXR=new A.Y("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.cW2=new A.Y("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.cVu=new A.Y("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.cYB=new A.Y("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.cXW=new A.Y("Direito do Trabalho","CLT, contrato de trabalho")
D.cYo=new A.Y("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.cVv=new A.Y("Direito do Consumidor","CDC, responsabilidade")
D.cV2=new A.Y("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.cX7=new A.Y("Direito Ambiental","Licenciamento, crimes ambientais")
D.cVY=new A.Y("Direito Eleitoral","Elegibilidade, propaganda")
D.cVx=new A.Y("Direito Internacional","Tratados, migra\xe7\xe3o")
D.cV0=new A.Y("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.cZ9=new A.Y("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.bN6=w([D.cX4,D.cW3,D.cVi,D.cXR,D.cW2,D.cVu,D.cYB,D.cXW,D.cYo,D.cVv,D.cV2,D.cX7,D.cVY,D.cVx,D.cV0,D.cZ9],x.J)
D.d_d=new A.aO("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.d_S=new A.aO("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.d_K=new A.aO("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.d_8=new A.aO("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.d_m=new A.aO("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.d_e=new A.aO("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.cZV=new A.aO("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.d03=new A.aO("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.bPI=w([D.d_d,D.d_S,D.d_K,D.d_8,D.d_m,D.d_e,D.cZV,D.d03],A.av("J<+(e,e,e)>"))
D.bSF=w([". ","; ",": "],x.s)
D.d25=new A.e0(["JUSTI\xc7A",0.04,0,11,B.cL])
D.d2c=new A.e0(["LEI",0.78,0.14,10,B.iC])
D.d1V=new A.e0(["ARTIGO",0.58,0.28,9.5,B.f])
D.d2H=new A.e0(["DOUTRINA",0.1,0.42,9.5,B.cL])
D.d21=new A.e0(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.d1S=new A.e0(["CONSTITUI\xc7\xc3O",0.06,0.7,9,B.iC])
D.d2b=new A.e0(["DIREITO",0.72,0.82,10.5,B.cL])
D.d2w=new A.e0(["PROCESSO",0.34,0.92,9.5,B.f])
D.bUv=w([D.d25,D.d2c,D.d1V,D.d2H,D.d21,D.d1S,D.d2b,D.d2w],A.av("J<+(e,Z,Z,Z,A)>"))
D.bX3=w([0,0.5],x.n)
D.u0=w([],x.I)
D.a6S=w([],x.A)
D.Mu=w([],x.Z)
D.Mt=w([],x._)
D.CJ=w([],x.B)
D.cfp=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.czG={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.alX=new A.dP(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.cL,B.fT])
D.d1f=new A.dP(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bn,B.hI])
D.d1x=new A.dP(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.cL,B.hH])
D.d1N=new A.dP(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bn,B.fU])
D.om=new A.V(D.czG,[D.alX,D.d1f,D.d1x,D.d1N],A.av("V<e,+(e,e,A,a5)>"))
D.cAc={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.co3=new A.V(D.cAc,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.czV={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.DB=new A.V(D.czV,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.crL=new A.V(B.cR,[],A.av("V<e,hZ>"))
D.ags={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.csw=new A.V(D.ags,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.ag1=new A.V(D.ags,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.cAR={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.csY=new A.V(D.cAR,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.cEx=new A.t(0,0.04)
D.bd8=new A.S(B.tr,6,D.cN,null,null,null)
D.cG6=new A.z(B.iK,D.bd8,null)
D.aWf=new A.L(0,70,0,70)
D.aJj=new A.hb(null,null,null,null,null,B.bn,null,null,null,null)
D.TH=new A.cH(B.v,null,null,D.aJj,null)
D.cGs=new A.z(D.aWf,D.TH,null)
D.bc4=new A.S(B.wI,24,D.cV,null,null,null)
D.NR=new A.z(G.Wy,D.bc4,null)
D.aZv=new A.L(6,0,0,0)
D.ars=new A.y("PRONTO",null,B.Q4,null,null,null,null,null,null,null,null)
D.cH4=new A.z(D.aZv,D.ars,null)
D.b9g=new A.S(B.hH,27,B.bn,null,null,null)
D.cHA=new A.z(B.iK,D.b9g,null)
D.bOv=w([B.rM,B.pi,B.F],x.W)
D.bx0=new A.b1(B.a9,B.aQ,B.R,D.bOv,B.dv,null)
D.aDe=new A.q(null,null,null,null,null,D.bx0,B.k)
D.aTm=new A.cE(D.aDe,B.b0,null,null)
D.cSH=new A.d7(0,0,0,0,null,null,D.aTm,null)
D.e1M=new C.agF(null)
D.dSR=new A.N("mapas-termos-juridicos-subindo",x.O)
D.cSX=new A.d7(0,0,0,0,null,null,D.e1M,D.dSR)
D.aEF=new A.mq(!1,B.bn,!1,90,null)
D.d3j=new A.dA(D.aEF,null)
D.cTj=new A.d7(0,0,0,0,null,null,D.d3j,null)
D.bbG=new A.S(B.b3l,11,D.cV,null,null,null)
D.dnX=new A.m(!0,D.cV,null,null,null,null,10.5,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJm=new A.y("Aten\xe7\xe3o!",null,D.dnX,null,null,null,null,null,null,null,null)
D.bNI=w([D.bbG,B.anU,D.dJm],x.p)
D.d5c=new A.aV(B.G,B.d,B.H,B.j,null,B.i,null,0,D.bNI,null)
D.cAC={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.d72=new A.ck(D.cAC,4,x.M)
D.cBV={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.d7z=new A.ck(D.cBV,9,x.M)
D.czU={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.d80=new A.ck(D.czU,9,x.M)
D.P0=new A.ai(0,52)
D.da5=new A.ai(76,48)
D.das=new A.a2(50,50,B.tH,null)
D.dbd=new A.a2(48,48,B.x0,null)
D.cHg=new A.z(B.ld,D.TH,null)
D.dbq=new A.d9(D.cHg,null)
D.dbt=new A.d9(B.ao0,null)
D.dyV=new A.y("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dbD=new A.ee(D.dyV,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.r,null)
D.dC0=new A.y("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dbH=new A.ee(D.dC0,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.r,null)
D.dIQ=new A.y("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.dc0=new A.ee(D.dIQ,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.r,null)
D.dfo=new A.m(!0,B.p7,null,null,null,null,10,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dfw=new A.m(!0,D.cV,null,null,null,null,14,B.a7,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dgc=new A.m(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dgo=new A.m(!0,B.f,null,null,null,null,13.5,B.D,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,B.LU,null,null,null)
D.dh7=new A.m(!0,B.a0,null,null,null,null,11,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dhA=new A.m(!0,B.f,null,null,null,null,13.5,B.av,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.di9=new A.m(!0,D.cN,null,null,null,null,22,B.a7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dim=new A.m(!0,B.eY,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.I7=new A.A(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.apI=new A.m(!0,D.I7,null,null,null,null,13,B.av,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.apO=new A.m(!0,D.cV,null,null,null,null,11.5,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.djD=new A.m(!0,D.cV,null,null,null,null,11.5,B.J,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.djK=new A.m(!0,B.w,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.apS=new A.m(!0,D.cN,null,null,null,null,10,B.a7,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dku=new A.m(!0,B.f,null,null,null,null,16,B.a7,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dkL=new A.m(!0,B.f,null,null,null,null,17,B.a7,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dlj=new A.m(!0,B.f,null,null,null,null,13.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aq0=new A.m(!0,B.a0,null,null,null,null,13.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dlB=new A.m(!0,B.f,null,null,null,null,14.5,B.J,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dm9=new A.m(!0,B.w,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aqc=new A.m(!0,D.cV,null,null,null,null,12,B.a7,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dmV=new A.m(!0,D.cV,null,null,null,null,12.5,B.a7,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.doM=new A.m(!0,D.I7,null,null,null,null,13.5,B.av,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aqz=new A.m(!0,B.hv,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dp3=new A.m(!0,B.f,null,null,null,null,15,B.av,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpt=new A.m(!0,B.w,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqj=new A.m(!0,D.cV,null,null,null,null,19,B.a7,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNJ=new A.A(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.dqJ=new A.m(!0,D.aNJ,null,null,null,null,9,B.J,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqM=new A.m(!0,B.hv,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqX=new A.m(!0,D.cV,null,null,null,null,16,B.J,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drk=new A.m(!0,null,null,null,null,null,13.5,B.J,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drw=new A.m(!0,B.f,null,null,null,null,16,B.a7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.xl,null,null,null)
D.ds_=new A.m(!0,B.w,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsz=new A.m(!0,D.cN,null,null,null,null,26,B.a7,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsH=new A.m(!0,B.f,null,null,null,null,13.5,B.J,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsR=new A.m(!0,B.p7,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsU=new A.m(!0,D.I7,null,null,null,null,12.5,B.av,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dt5=new A.m(!0,B.w,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtv=new A.m(!0,D.cV,null,null,null,null,13.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtI=new A.m(!0,B.f,null,null,null,null,12.5,B.J,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtM=new A.m(!0,D.cV,null,null,null,null,13,null,B.bk,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtW=new A.m(!0,D.cN,null,null,null,null,26,B.a7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.du0=new A.m(!0,D.cN,null,null,null,null,13,B.D,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvY=new A.y("N\xe3o",null,B.df,null,null,null,null,null,null,null,null)
D.dwu=new A.y("Mapas Mentais Premium",null,B.dd,null,null,null,null,null,null,null,null)
D.dq1=new A.m(!0,B.f,null,null,null,null,20,B.a7,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dx9=new A.y("Guia de Esbo\xe7os Visuais",null,D.dq1,null,null,null,null,null,null,null,null)
D.dxD=new A.y("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,E.Qf,null,null,null,null,null,null,null,null)
D.dns=new A.m(!0,B.br,null,null,null,null,9,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzt=new A.y("PRONTO",null,D.dns,null,null,null,null,null,null,null,null)
D.dit=new A.m(!0,B.a0,null,null,null,null,10,B.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAO=new A.y("QUANDO USAR",null,D.dit,null,null,null,null,null,null,null,null)
D.dBg=new A.y("Mapas, em segundos",null,B.Ft,B.L,null,null,B.u,null,2,null,null)
D.dBE=new A.y("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,B.Qw,B.L,null,null,null,null,null,null,null)
D.dDK=new A.y("Sim",null,B.df,null,null,null,null,null,null,null,null)
D.dEO=new A.y("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dG7=new A.y("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.dgA=new A.m(!0,B.a0,null,null,null,null,12,B.D,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dHy=new A.y("Outros formatos",null,D.dgA,null,null,null,null,null,null,null,null)
D.dIS=new A.y("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.aqz,null,null,null,null,null,null,null,null)
D.dOZ=new A.N("mapas-atalhos-fora-capa",x.O)
D.dP_=new A.N("mapas-artigos-mostrar-mais",x.O)
D.at2=new A.N("player-narracao-alternar",x.O)
D.dPO=new A.N("moldura-foto-mapa",x.O)
D.dQl=new A.N("selo-personagem-mapa",x.O)
D.dQp=new A.N("copiar-mapa-topo",x.O)
D.dQA=new A.N("mapas-busca-fundo-brilho-inicio",x.O)
D.dQB=new A.N("mapas-capa",x.O)
D.dQR=new A.N("mapas-capa-quantidade",x.O)
D.at5=new A.N("personagem-mapa-sem-imagem",x.O)
D.dRB=new A.N("resumo-mapa-uma-linha",x.O)
D.dSe=new A.N("mapas-busca-padrao-preta-inicio",x.O)
D.dSj=new A.N("imagem-personagem-mapa",x.O)
D.dSS=new A.N("mapas-explorar-cabecalho-icone",x.O)
D.dT0=new A.N("fechar-detalhe-ramo",x.O)
D.dU1=new A.N("player-narracao-mapa",x.O)
D.dUl=new A.N("mapas-explorar-fechar",x.O)
D.dUO=new A.N("folha-mapa-pdf-v2",x.O)
D.dUR=new A.N("menu-flutuante-mapa",x.O)})();(function staticFields(){$.dkJ=A.C(x.N,x.Q)
$.dkQ=A.C(x.N,A.av("ac<K<pN>>"))
$.d5g=null
$.dz1=A.C(x.N,A.av("ac<hZ?>"))})()};
(a=>{a["XCBvqnJhhQCiJJ0sC5qU9aeBcUM="]=a.current})($__dart_deferred_initializers__);