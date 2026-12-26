((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Aq,Ar,As,At,Au,Av,Aw,R,A3,Ax,A4,Ay,Az,AA,AB,AC,AD,AE,L,AF,AG,AH,AI,AJ,A5,S,AK,AL,A6,AM,A7,AN,A8,AO,A9,AP,AQ,AR,AS,AT,AU,Aa,Y,Z,T,AV,AW,Ab,AX,AY,Ac,AZ,U,B_,A_,B0,B1,V,N,B2,B3,Ad,B4,G,B5,B6,Ae,O,B7,B8,A0,Af,B9,Ba,C={
Va(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
b5c(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return K.bi
w=J.fx(v,x.f)
w=A.eU(w,new C.dPG(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.N(w).i("L.E"))
return w},
e9u(d){var w
if(!x.j.b(d))return B.u
w=J.bI(d,C.f4w(),x.N).bK(0,new C.dRz())
w=A.I(w,w.$ti.i("L.E"))
return w},
equ(d){var w,v,u,t,s=A.as(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=B.b.q(d[v])
if(u.length===0)continue
t=A.U("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.q(A.a5(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
aus(d,e,f){var w=x.N,v=x.z
return A.a6(["titulo",d,"palavra_chave",C.Vr(A.a6(["titulo",d],w,v)),"resumo",f,"itens",C.equ(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
e8z(d){var w=C.Va(J.w(d,"titulo")),v=A.U("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.q(A.a5(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
er5(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.b5c(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aN(c8,new C.dT1()))return c9
w=A.a2(c8)
v=new A.ab(c8,new C.dT2(),w.i("ab<1,c>")).bK(0,new C.dT3())
u=A.I(v,v.$ti.i("L.E"))
v=w.i("eT<1,c>")
t=v.i("V<L.E>")
s=A.I(new A.V(new A.eT(new A.V(c8,new C.dT4(),w.i("V<1>")),new C.dT5(),v),new C.dT6(),t),t.i("L.E"))
r=B.b.q(B.c.gN(C.Va(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Va(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.S(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.b5c(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.J)(m),++k){j=m[k]
i=J.S(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.q(J.a0(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.q(J.a0(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.q(J.a0(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.U("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a5(h," \u2014 "))}if(n.length!==0)p.push(C.aus("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.S(d)
a1=C.Va(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.b5c(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.J)(l),++k){a2=l[k]
h=J.S(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.q(J.a0(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.q(J.a0(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.q(J.a0(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.q(J.a0(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a5(h," "))}a8=C.Va(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.aus("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.b5c(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.J)(t),++k){b1=t[k]
l=J.S(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.q(J.a0(i))
if(f==null)f=""
b2=C.e9u(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.q(J.a0(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a5(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a5(i," "))}if(b0.length!==0)p.push(C.aus(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a5(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.aus(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.J)(c8),++k){b7=c8[k]
m=J.S(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.q(J.a0(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.q(J.a0(l))
if(l==null)l=""
i=A.U("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.q(A.a5(l.toLowerCase(),i," "))
if(!A.dn(b8,"nao confunda",0))l=A.dn(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.e9u(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.J)(m),++b9){c0=m[b9]
c1=B.b.cc(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.q(B.b.a_(c0,0,c1)))}}t=C.equ(b6)
c2=A.bV(t,0,A.cu(8,"count",x.S),A.a2(t).c).bv(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.J)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.aus("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a5(s," \u2192 ")+".")
for(t=B.c.gU(c8),m=new A.jw(t,new C.dT7());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.q(J.a0(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aN(u,new C.dT8()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aN(u,new C.dT9()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kv(c8,C.f4v())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.aus("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.ci(c9,x.N,x.z)
w.n(0,"ramos",t)
w.n(0,"aprofundado",!0)
return w},
f9o(d){var w,v,u,t,s,r
for(w=C.b5c(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=J.S(s)
u+=1+C.e9u(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.q(J.a0(r))
if((r==null?"":r).length!==0)++u}return u},
dPG:function dPG(){},
dRz:function dRz(){},
dT1:function dT1(){},
dT2:function dT2(){},
dT3:function dT3(){},
dT4:function dT4(){},
dT5:function dT5(){},
dT6:function dT6(){},
dT7:function dT7(){},
dT8:function dT8(){},
dT9:function dT9(){},
e9K(d,e){var w,v=B.b.cc(d,"#tema-")
if(v<0)return null
w=B.b.q(B.b.aC(d,v+6))
if(w.length===0)return null
return A.nZ("mapas/narracao/"+w+"-b"+B.b.aP(B.m.p(e+1),2,"0")+".mp3")},
eZ4(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
epa(d){var w=A.U("\\s+",!0,!1,!1,!1),v=B.b.q(A.a5(d,w," "))
if(v.length===0)return""
v=A.a5(v,"\xa7","par\xe1grafo ")
v=A.a5(v,"\u203a",", ")
w=A.U("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eYu(d){var w=new A.k0(d)
return w.c1(w,0,new C.dR9())},
eTp(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a2(Math.abs(f),8)]},
eZ2(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a2(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a2(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a2(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a2(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a2(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a2(Math.abs(f+e*3),8)]},
eWN(d,e,f){var w,v,u=C.epa(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a2(Math.abs(f+e*5),8)]
v=B.b.cS(w,":")?u:u[0].toLowerCase()+B.b.aC(u,1)
return w+" "+v},
eXO(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a2(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a2(Math.abs(f+e*13),5)]},
eVl(d,e,f){var w=new A.V(e,new C.dO5(),A.a2(e).i("V<1>")).a5(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a2(Math.abs(f),4)]},
f4P(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.q(B.b.cD(a9,A.U("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.ab(A.a(a6.split("\n"),a3),new C.dZE(),x.e).bK(0,new C.dZF()),a5=A.I(a4,a4.$ti.i("L.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.bV(a5,1,a0,A.a2(a5).c).a5(0,", "):B.c.gN(a5)
v=C.eYu(a2)
C.eTp(a2,w,v)
u=A.a([new C.Ie(-1,"Abertura",C.e9K(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.D(J.w(a8[t],"narrar"),!1)&&!J.D(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.S(o)
m=n.h(o,a1)
l=m==null?a0:B.b.q(J.a0(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bI(k,C.f4x(),q).bK(0,new C.dZG())
j=A.I(m,m.$ti.i("L.E"))}else j=B.u
n=n.h(o,"nota")
i=n==null?a0:B.b.q(J.a0(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.q(J.a0(n))
g=n==null?"":n}else g=a0
f=A.a([C.eZ2(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.eWN(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a2(Math.abs(v+p*7),6)]+" "+C.epa(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a2(Math.abs(v+p*11),8)])
f.push(C.eXO(g,p,v))
new A.V(f,new C.dZH(),s).a5(0," ")
u.push(new C.Ie(t,l,C.e9K(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.J)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.q(J.a0(q))
a3.push(q==null?"":q)}C.eVl(a2,a3,v)
u.push(new C.Ie(s,"Fechamento",C.e9K(a7,a4.length)))
return u},
Ie:function Ie(d,e,f){this.a=d
this.b=e
this.d=f},
dR9:function dR9(){},
dO5:function dO5(){},
dZE:function dZE(){},
dZF:function dZF(){},
dZG:function dZG(){},
dZH:function dZH(){},
aDU:function aDU(d){this.a=d
this.b=0},
awS:function awS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eqN(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
erv(d){var w=new A.ab(A.a(d.toLowerCase().split(""),x.s),new C.dVt(),x.e).hy(0),v=A.U("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.q(A.a5(w,v," "))},
eXt(d,e){var w=new C.dQF(),v=x.s,u=new A.ab(A.a(e.split(" "),v),w,x.e).di(0)
return B.c.cK(A.a(d.split(" "),v),new C.dQE(u,w))},
Vr(d){var w=J.S(d),v=C.eqN(w.h(d,"titulo")),u=A.U(", parte \\d+$",!0,!1,!1,!1),t=C.erv(B.b.q(A.a5(v,u,""))),s=D.d7w.h(0,t),r=C.eqN(w.h(d,"palavra_chave")),q=C.erv(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.eXt(q,t)
if(w)return r
if(s!=null)return s
return""},
dVt:function dVt(){},
dQF:function dQF(){},
dQE:function dQE(d,e){this.a=d
this.b=e},
f_Q(d){var w,v,u,t=D.d6Y.h(0,d)
if(t!=null)return t
w=A.U("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).br(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a5(v,"_","-")+".jpg"},
e2c(d){var w=C.f_Q(d)
return w==null?null:A.nZ(w)},
f8a(d,e){var w,v,u=B.b.q(e)
if(u.length!==0)return u
w=D.amE.h(0,d)
if(w!=null)return w
v=A.U("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).br(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a5(u,"_","-").toUpperCase()},
f1z(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aWU(r,q)}if(u===218)return p
w+=2+s}return p},
e90(d){var w,v=A.a5(d,"\u203a",">")
v=A.a5(v,"\xb7","-")
v=A.a5(v,"\u2014","-")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u2192","->")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.U("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
a4D(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e90(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=B.b.dv(B.b.q(w[u]),A.U("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eV8(d){var w=C.e90(d)
w=A.a5(w,"\\","\\\\")
w=A.a5(w,"(","\\(")
return A.a5(w,")","\\)")},
f4g(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dYX(e),a0=new C.dZ3(),a1=new C.dYZ(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.aq(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a5(v,"\n"," - "),14,!0,14,64)
u=new C.dZ0(a0,d,new C.dZ1(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a2(t).i("V<1>")
q=A.I(new A.V(t,new C.dYY(a0),s),s.i("L.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.w(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.n(a0.$1(J.w(q[p],"titulo"))):t+". "+o+" - "+A.n(a0.$1(J.w(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.w(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.S(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.S(k)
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
f2Q(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dSY.k(0,a7))return C.eVE(a5,a6,a7,a8,a9,b0)
w=C.f4g(a5,a6,a7,a9,b0)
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
t.push(new A.ct([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.ab(s,new C.dXw(),x.cM).a5(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.ez("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.J)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.k.aZ(f,1)
d=C.e90(o)
d=A.a5(d,"\\","\\\\")
d=A.a5(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a5(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fz.bL(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.p(0)+"endstream")}a0=new A.CT($.xK())
a1=new C.dXx(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.J)(a2),++q)a1.$1(B.b.aP(B.m.p(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.qd()},
eVE(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dOL(),g2=new C.dOB(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.ag(g2.$1("cards")),u=new A.jw(v,new C.dOv(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.S(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.aq(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.n(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.a6(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.a6(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.aq(g2.$1(f2));m=l){l=m+1
t.push(A.a6(["titulo","Decisao "+l+": "+A.n(g1.$1(J.w(J.w(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.n(g1.$1(J.w(J.w(g2.$1(f2),m),"seSim"))),"Se nao: "+A.n(g1.$1(J.w(J.w(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.w(J.w(g2.$1(f2),m),"base"))],v,u))}t.push(A.a6(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.aq(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.aq(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.f1z(g6)
g=!v&&h!=null&&C.e2c(j)!=null
f=new C.dOD()
e=new C.dOJ(f)
d=new C.dOG(f)
a0=new C.dOu(f)
a1=new A.ez("")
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
t=A.n(e.$6(A.bV(a2,1,null,x.N).a5(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.n(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dOs(g0,a0,f)
a4=new C.dOH(g0,d,e)
a5=new C.dOI(g0,f,a4)
a6=new C.dOA(g0,f)
a7=new C.dOt(a6,648,445)
a8=new C.dOF(g0,a0,f,a6)
a9=new C.dOE(g0,a0,a6)
b0=new C.dOq(g0,f,a0)
b1=new C.dOw(g0,f,a6)
b2=new C.dOo(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.f8a(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dOr(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dOK()
c3=new C.dOy(g1)
c4=new C.dOp(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.J)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aXM([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.S(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(f.$1(s))+" "+A.n(f.$1(d1-6))+" m "+A.n(f.$1(s))+" "+A.n(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.p(m))
s=J.S(d0)
d2=g1.$1(s.h(d0,"titulo"))
t=d2.length
if(t>34)d3=10
else d3=t>26?11:12
d4=B.k.K(t*d3*0.62+28,90,319)
t=g0.a
r=A.n(d.$5(b8+30,d1-30,d4,26,f3))+"\n"
t.a+=r
r=g0.a
t=A.n(e.$6(d2,b8+44,d1-21,d3,!0,f4))+"\n"
r.a+=t
d5=d1-48
d6=C.Vr(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a4D(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7)for(p=C.a4D("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.J)(p),++d9){e0=p[d9]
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
for(t=C.a4D(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.J)(t),++b7){e0=t[b7]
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
w=A.a(["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+B.c.a5(u," ")+"] /Count "+w+" >>",y.e,y.j],v)
for(u="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> "+e6+">> /Contents ",e5=0;e5<e4;++e5){t=c0[e5].a
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fz.bL(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].p(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.kr.cu(0,g6)+"\nendstream")
e7=new A.CT($.xK())
e8=new C.dOx(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.J)(e9),++b7)e8.$1(B.b.aP(B.m.p(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.qd()},
dYX:function dYX(d){this.a=d},
dZ3:function dZ3(){},
dYZ:function dYZ(d){this.a=d},
dZ_:function dZ_(){},
dZ1:function dZ1(d){this.a=d},
dZ2:function dZ2(){},
dZ0:function dZ0(d,e,f){this.a=d
this.b=e
this.c=f},
dYY:function dYY(d){this.a=d},
dXw:function dXw(){},
dXx:function dXx(d){this.a=d},
dOL:function dOL(){},
dOB:function dOB(d){this.a=d},
dOC:function dOC(){},
dOv:function dOv(d){this.a=d},
dOD:function dOD(){},
dOJ:function dOJ(d){this.a=d},
dOG:function dOG(d){this.a=d},
dOu:function dOu(d){this.a=d},
dOs:function dOs(d,e,f){this.a=d
this.b=e
this.c=f},
dOH:function dOH(d,e,f){this.a=d
this.b=e
this.c=f},
dOI:function dOI(d,e,f){this.a=d
this.b=e
this.c=f},
dOA:function dOA(d,e){this.a=d
this.b=e},
dOt:function dOt(d,e,f){this.a=d
this.b=e
this.c=f},
dOF:function dOF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dOE:function dOE(d,e,f){this.a=d
this.b=e
this.c=f},
dOq:function dOq(d,e,f){this.a=d
this.b=e
this.c=f},
dOw:function dOw(d,e,f){this.a=d
this.b=e
this.c=f},
dOo:function dOo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dOr:function dOr(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dOK:function dOK(){},
dOy:function dOy(d){this.a=d},
dOz:function dOz(){},
dOp:function dOp(d,e){this.a=d
this.b=e},
dOx:function dOx(d){this.a=d},
e2(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
e0G(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.S(d),l=C.e2(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.e2(m.h(d,"titulo"))
v=A.U(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.q(A.a5(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.bI(u,C.eaL(),x.N).bK(0,new C.e0H())
t=A.I(m,m.$ti.i("L.E"))}else t=B.u
if(t.length===0)return n
m=B.c.gN(t)
w=A.U("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a5(m,w,"")
w=A.U("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.q(A.a5(m,w,""))
for(r=0;r<3;++r){q=B.b.cc(s,D.ctY[r])
if(q>=35&&q<=118){p=B.b.q(B.b.a_(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dv(s,A.U("\\s+",!0,!1,!1,!1))
s=A.bV(m,0,A.cu(16,"count",x.S),A.a2(m).c).a5(0," ")
m=A.U("[,;:]+$",!0,!1,!1,!1)
s=A.a5(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aC(s,1)
return B.b.cS(o,".")?o:o+"."},
eOQ(d){return C.e6W(d)},
e6W(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.K(l,k),i=J.S(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cL(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.R.bx(0,h,null)
if(g.b(w))j=J.cL(w,l,k)}catch(t){v=A.a3(t)
u=A.al(t)}l=C.e2(i.h(d,"id"))
k=C.e2(i.h(d,"tipo")).length===0?"mapa_mental":C.e2(i.h(d,"tipo"))
g=C.e2(i.h(d,"categoria"))
s=C.e2(i.h(d,"item_key"))
r=C.e2(i.h(d,"item_label"))
q=C.e2(i.h(d,n)).length===0?C.e2(J.w(j,n)):C.e2(i.h(d,n))
p=j
o=C.e2(i.h(d,m)).length===0?C.e2(J.w(j,m)):C.e2(i.h(d,m))
return new C.j8(l,k,g,s,r,q,p,o,M.a51(i.h(d,"views")))},
b5M(d){var w,v,u,t,s,r=A.K(x.N,x.b)
for(w=J.d3(d),v=w.gU(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bv(r.bu(0,u.d,new C.dTb()),t,u.r)}v=A.a([],x.B)
for(w=w.gU(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aSp(C.er5(t,s==null?W.vN:s)))}else v.push(u)}return v},
b5N(d){var w=0,v=A.m(x.v),u,t,s,r,q,p,o,n,m
var $async$b5N=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=A.K(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bv(m.bu(0,r.d,new C.dTa()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=W.vN
n=r.aSp(C.er5(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fO(B.Z,null,q),$async$b5N)
case 8:o=0
case 7:case 4:d.length===t||(0,A.J)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$b5N,v)},
eaG(d){var w=B.b.cD(B.b.q(d),A.U("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.q(B.b.cD(B.b.cD(B.b.cD(w,A.U("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.U("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.U("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
Vj(d,e,f){var w,v,u=B.b.cD(B.b.q(e),A.U("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.dD(u)
return d.a+"#"+w+"-"+A.a5(v," ","-")},
b69(d){var w,v=B.b.dv(d.e,A.U("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.ab(v,new C.dUA(),A.a2(v).i("ab<1,c>")).bK(0,new C.dUB())
w=A.I(v,v.$ti.i("L.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a5(w," \u203a ")},
f50(d,e){var w,v,u,t,s=new C.e_a(),r=D.pM.h(0,B.b.q(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.b69(d)
v=s.$1(A.a5(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cS(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.G_(B.b.a_(v,0,180-t.length))+t}return v+".pdf"},
er9(d){var w,v=B.b.q(d.b)
if(v.length!==0){w=A.U("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.U("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
etd(d){var w=E.dD(B.b.q(d))
if(B.b.S(w,"parte"))return 0
if(B.b.S(w,"livro"))return 1
if(B.b.S(w,"titulo"))return 2
if(B.b.S(w,"capitulo"))return 3
if(B.b.S(w,"subsecao"))return 5
if(B.b.S(w,"secao"))return 4
if(B.b.S(w,"anexo"))return 0
return null},
eXs(d,e){var w,v,u=d.toUpperCase()
if(D.dTy.k(0,u))return u
w=A.U("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dU4.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aC(v,1)},
eqO(d){var w,v=B.b.dv(B.b.q(d),A.U("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eXs(v[w],w===0))
return B.c.a5(u," ")},
f83(d){var w,v,u,t=d.b,s=C.eqO(B.b.q(t)),r=B.b.q(d.d)
if(r.length===0){w=new A.ab(A.a(d.c.split("\n"),x.s),new C.e0N(),x.e).bK(0,new C.e0O())
v=A.I(w,w.$ti.i("L.E"))
if(v.length>1)r=B.c.a5(B.c.ft(v,1)," ")}w=A.U("\\s+",!0,!1,!1,!1)
r=B.b.q(A.a5(r,w," "))
if(r.length===0||E.dD(r)===E.dD(t))return s
u=r===r.toUpperCase()?C.eqO(r):r
return s+" \xb7 "+u},
f_5(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=s.b
q=C.etd(r)
if(q!=null&&!C.er9(s)){u&1&&A.bq(p,16)
B.c.al3(p,new C.dTq(q),!0)
p.push(new A.W(q,C.f83(s)))
continue}if(!C.er9(s))continue
o.push(s.f.length!==0?s:new C.t_(s.a,r,s.c,s.d,s.e,new A.ab(p,new C.dTr(),v).a5(0," \u203a "),s.r))}return o},
esf(d,e){var w,v=E.dD(e)
if(v.length===0)return d
w=A.a2(d).i("V<1>")
w=A.I(new A.V(d,new C.dWI(v),w),w.i("L.E"))
return w},
f8S(d,e){var w=A.I(d,x.L)
B.c.bh(w,new C.e1P(new C.e1Q(A.dk(e))))
return A.bV(w,0,A.cu(15,"count",x.S),A.a2(w).c).bv(0)},
e9G(d){var w,v=E.dD(d)
A:{if("teoria geral do direito"===v||"teoria e filosofia do direito"===v||"filosofia do direito"===v){w="Teoria E Filosofia Do Direito"
break A}if("direito internacional"===v){w="Direito Internacional Privado"
break A}w=d
break A}return w},
Nj(){var w,v
try{w=$.b5().b
w===$&&A.e()
return w}catch(v){return null}},
ert(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.S(f,"Estatuto"))return"estatutos"
if(B.Ti.k(0,e))return"leis_penais"
w=A.U("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.S(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.S(d,"Decreto"))return"decretos"
if(B.Tk.k(0,e))return"leis_especiais"
return"ordinarias"},
b6h(){var w=0,v=A.m(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$b6h=A.i(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.Wq("mapas/leis_catalogo_reserva.json"),$async$b6h)
case 3:b2=b7
b3=b2==null||b2.length===0?K.bi:J.dB(x.j.a(B.R.bx(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.ag(b3);f.t();){e=f.gC(f)
d=J.S(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a0(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a0(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.q(J.a0(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.q(J.a0(a3))
a4=C.ert(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.q(J.a0(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.q(J.a0(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.q(J.a0(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.q(J.a0(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.q(J.a0(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.q(J.a0(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.q(J.a0(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.q(J.a0(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.q(J.a0(e))
if(e==null)e=""
J.bf(b4,new C.iF("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Nj()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a3("vade_mecum_leis").aB(0,"id, nome, slug").cl(0,"nome",!0).bH(500).aH(0,B.bf),$async$b6h)
case 10:q=b7
f=x.N
e=x.P
p=A.K(f,e)
o=A.K(f,e)
for(f=J.dB(q,e),d=A.N(f),f=new A.b9(f,f.gD(f),d.i("b9<b7.E>")),d=d.i("b7.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.q(J.a0(a0))
J.bv(p,E.dD(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.q(J.a0(a0))
J.bv(o,E.dD(a0==null?"":a0),n)}for(m=0;m<J.aq(b4);++m){n=J.w(p,E.dD(J.w(b4,m).r))
l=n==null?J.w(o,E.dD(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.q(J.a0(a0))
if(a0==null)a0=""
J.bv(b4,f,new C.iF(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.ab(f,new C.dUZ(),A.a2(f).i("ab<1,c>")).di(0)
f=b4
j=new A.ab(f,new C.dV_(),A.a2(f).i("ab<1,c>")).di(0)
for(f=J.dB(q,e),e=A.N(f),f=new A.b9(f,f.gD(f),e.i("b9<b7.E>")),e=e.i("b7.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.q(J.a0(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a0(d))
if((d==null?"":d).length===0){d=E.dD(h)
b0=A.a5(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.q(J.a0(d))
b0=d==null?"":d}g=b0
if(J.aq(h)===0||J.mb(k,E.dD(h))||J.mb(j,E.dD(g)))continue
J.bf(k,E.dD(h))
J.bf(j,E.dD(g))
d=A.n(g)
a0=A.n(h)
a1=C.ert("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.q(J.a0(a2))
if(a2==null)a2=""
J.bf(b4,new C.iF("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6h,v)},
f9s(d){var w,v=A.U("\\s+",!0,!1,!1,!1),u=B.b.cD(B.b.q(A.a5(d,v," ")),A.U("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.U("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.q(B.b.cD(A.a5(u,v,""),A.U("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.U("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).br(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
b6e(d){return C.f_Z(d)},
f_Z(d){var w=0,v=A.m(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$b6e=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.e8b.h(0,m)
if(l!=null){u=l
w=1
break}q=$.e8j.bu(0,m,new C.dUK(d))
t=3
w=6
return A.b(q,$async$b6e)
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
p=$.e8j.h(0,m)
o=q
if(p==null?o==null:p===o)$.e8j.I(0,m)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6e,v)},
b4T(a4){var w=0,v=A.m(x.Q),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$b4T=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=a4.r
a1=B.b.q(a0)
a2=A.U("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!a2.b.test(a1)){u=D.vz
w=1
break}w=3
return A.b(Av.Hv(a4.b,a1,a4.w),$async$b4T)
case 3:r=a6
w=J.bG(r)?4:5
break
case 4:t=7
w=10
return A.b($.oJ().uw("assets/leis/"+A.n(a1)+".json"),$async$b4T)
case 10:q=a6
p=B.R.bx(0,q,null)
o=x.f.b(p)?J.w(p,"artigos"):null
a2=x.j
if(a2.b(o)){n=A.a([],x.t)
for(m=0,l=x.N,k=x.z;m<J.aq(o);++m)if(a2.b(J.w(o,m))&&J.aq(a2.a(J.w(o,m)))>=3)J.bf(n,A.a6(["id",A.n(a1)+"-"+A.n(m),"numero",A.n(J.w(a2.a(J.w(o,m)),0)),"epigrafe",A.n(J.w(a2.a(J.w(o,m)),1)),"texto",A.n(J.w(a2.a(J.w(o,m)),2)),"ordem",m,"capitulo",""],l,k))
r=n}t=2
w=9
break
case 7:t=6
a3=s.pop()
r=K.bi
w=9
break
case 6:w=2
break
case 9:case 5:i=A.a([],x.I)
for(m=0;m<J.aq(r);++m){h=J.w(r,m)
n=J.S(h)
a2=n.h(h,"texto")
g=a2==null?null:B.b.q(J.a0(a2))
if(g==null)g=""
a2=n.h(h,"numero")
a2=a2==null?null:B.b.q(J.a0(a2))
f=C.f54(a2==null?"":a2,g)
a2=C.etd(f)==null
l=A.U("^\\d",!0,!1,!1,!1)
if(!l.b.test(f)&&a2||g.length===0)continue
a2=n.h(h,"id")
a2=a2==null?null:B.b.q(J.a0(a2))
if((a2==null?"":a2).length===0)a2=A.n(a1)+"-"+f
else{a2=n.h(h,"id")
a2=a2==null?null:B.b.q(J.a0(a2))
if(a2==null)a2=""}l=n.h(h,"epigrafe")
l=l==null?null:B.b.q(J.a0(l))
if(l==null)l=""
k=M.a51(n.h(h,"ordem"))===0?m:M.a51(n.h(h,"ordem"))
e=n.h(h,"capitulo")
e=e==null?null:B.b.q(J.a0(e))
if(e==null)e=""
n=n.h(h,"epigrafe")
n=n==null?null:B.b.q(J.a0(n))
if(n==null)n=""
i.push(new C.t_(a2,f,g,l,k,e,E.dD("art "+f+" "+n+" "+g)))}d=C.f_5(i)
if(d.length!==0)$.e8b.n(0,a0.length!==0?a0:a4.a,d)
u=d
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b4T,v)},
f54(d,e){var w=A.U("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).br(B.b.q(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.I(new A.ed(A.a([u,v?null:w.b[3]],x.d4),t),t.i("L.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.ab(s,new C.e_q(),A.a2(s).i("ab<1,c>")).a5(0,"-")
return B.b.q(d)},
dVl(d){return C.f0d(d)},
f0d(d){var w=0,v=A.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dVl=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Nj()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a3("vade_mecum_artigos").aB(0,"texto").ab("id",d).ev().aH(0,B.fg),$async$dVl)
case 7:r=f
o=r
o=C.e2(o==null?null:J.w(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.a3(l)
p=A.al(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dVl,v)},
eti(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.S(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.R.bx(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bX(e,v,u):A.K(v,u)
for(s=0;s<5;++s){r=D.cUa[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.n(0,r,f.h(d,r))}q=C.e2(f.h(d,h)).length!==0?C.e2(f.h(d,h)):C.e2(f.h(d,"chave"))
if(q.length===0){p=C.e2(f.h(d,"lei_slug"))
o=C.e2(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.dD(o)
q="lei:"+p+"#art-"+A.a5(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.e2(f.h(d,"id"))
if(C.e2(f.h(d,"tipo")).length!==0)m=C.e2(f.h(d,"tipo"))
else m=C.e2(f.h(d,"formato")).length!==0?C.e2(f.h(d,"formato")):"mapa_mental"
l=C.e2(f.h(d,"categoria"))
k=C.e2(f.h(d,g)).length!==0?C.e2(f.h(d,g)):C.e2(f.h(d,"label"))
j=C.e2(f.h(d,"titulo"))
i=C.e2(f.h(d,"fonte"))
f=f.h(d,"views")
return A.a6(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
ebI(d){var w,v,u=A.a([],x.B)
for(w=J.ag(d);w.t();){v=C.eti(w.gC(w))
if(v!=null)u.push(C.e6W(v))}w=x.cb
u=A.I(new A.V(u,new C.e2k(),w),w.i("L.E"))
return u},
b6n(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b6n=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.Nj()
if(k==null){u=D.FY
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.aq(r)<2e4)){w=8
break}w=9
return A.b(k.a3("visuais_juridicos").aB(0,y.o).cl(0,"created_at",!1).iV(J.aq(r),J.aq(r)+999).aH(0,B.f1),$async$b6n)
case 9:q=e
p=J.dB(q,m)
if(J.aq(p)===0){w=8
break}J.em(r,p)
if(J.aq(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.ab(m,C.et0(),A.a2(m).i("ab<1,j8>")).bK(0,new C.dVe())
m=A.I(m,m.$ti.i("L.E"))
w=10
return A.b(C.b5N(m),$async$b6n)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a3(j)
n=A.al(j)
u=D.FY
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6n,v)},
epQ(d){var w=x.N,v=x.z
return x.f.b(d)?J.mD(d,new C.dQr(),w,v):A.K(w,v)},
dUT(){return C.f01()},
f01(){var w=0,v=A.m(x.E),u,t,s,r,q,p,o
var $async$dUT=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p={}
o=C.Nj()
if(o==null){u=D.bps
w=1
break}t=o.gaO().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.K(x.N,x.P)
t=new C.dUY(p,s,o,q)
w=3
return A.b(A.eG(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dUW(o,r,q).$0(),new C.dUX(p,o).$0()],x.fG),!1,x.H),$async$dUT)
case 3:u=new C.a9R(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dUT,v)},
b6J(d,e,f){return C.f3e(d,e,f)},
f3e(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b6J=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Nj()
n=o
if(n==null)q=null
else{n=n.gaO().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a3("mapas_favoritos").hC(A.a6(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aN(Date.now(),0,!1).d4().cd()],x.N,x.K),"user_id,chave").aH(0,B.fg),$async$b6J)
case 10:w=8
break
case 9:w=11
return A.b(o.a3("mapas_favoritos").hv(0).ab("user_id",r.a).ab("chave",d).aH(0,B.fg),$async$b6J)
case 11:case 8:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6J,v)},
e0v(d,e){return C.f6r(d,e)},
f6r(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e0v=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Nj()
n=o
if(n==null)q=null
else{n=n.gaO().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a3("mapas_recentes").hC(A.a6(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aN(Date.now(),0,!1).d4().cd()],x.N,x.K),"user_id,chave").aH(0,B.fg),$async$e0v)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e0v,v)},
f08(){var w=$.dQR
return w==null?$.dQR=new C.dVf().$0():w},
f0N(d){var w=A.a2(d),v=w.i("eT<1,c>")
return A.cw(new A.eT(new A.V(d,new C.dVQ(),w.i("V<1>")),new C.dVR(),v),v.i("L.E")).a},
a4x(d,e){var w=0,v=A.m(x.v),u,t,s,r,q,p
var $async$a4x=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(Ag.DW(r),$async$a4x)
case 3:q=g
if(x.j.b(q)&&J.ch(q)){r=J.fx(q,x.f)
u=C.ebI(A.eU(r,new C.dQi(),r.$ti.i("L.E"),x.P))
w=1
break}w=4
return A.b(C.a4U(d,"",50),$async$a4x)
case 4:t=g
w=J.bG(t)&&B.b.q(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a4U("",B.b.q(e).toLowerCase(),5000),$async$a4x)
case 7:s=p.bM(g,new C.dQj(d))
t=A.I(s,s.$ti.i("L.E"))
case 6:w=J.ch(t)?8:9
break
case 8:w=10
return A.b(Ag.DV(r,t),$async$a4x)
case 10:case 9:u=C.ebI(t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a4x,v)},
b4U(d,e,f){return C.eU6(d,e,f)},
eU6(d,e,f){var w=0,v=A.m(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$b4U=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a4x(d,e),$async$b4U)
case 3:h=a1
w=J.bG(h)?4:5
break
case 4:r=C.Nj()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a3("visuais_juridicos").aB(0,y.o).ab("item_key",d).cl(0,"created_at",!1).aH(0,B.fg),$async$b4U)
case 12:q=a1
n=J.dB(q,x.P)
n=new A.ab(n,C.et0(),A.N(n).i("ab<b7.E,j8>")).bK(0,new C.dN6())
m=A.I(n,n.$ti.i("L.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.a3(g)
o=A.al(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.b5M(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b4U,v)},
f03(d,e){var w=C.Vj(new C.iF("lei:"+B.b.q(d),"","","","","","","",""),e,"artigo")
return $.eoj.bu(0,w,new C.dV2(d,e,w))},
b5K(d,e,f){var w=0,v=A.m(x.cJ),u,t,s
var $async$b5K=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.f03(e,f),$async$b5K)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bn(new C.dSs(s),null,x.H)
w=4
return A.b(A.af(d,!1).al(t),$async$b5K)
case 4:u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$b5K,v)},
egy(d){return new C.Bh(d)},
dXD(d,e,f,g,h){return C.f2T(d,e,f,g,h)},
f2T(d,e,a0,a1,a2){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dXD=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Nj()
if(g==null)throw A.y(D.bpt)
r=g.gaO().e.a
if(r==null)throw A.y(D.bpw)
t=4
l=g.ax
l===$&&A.e()
k=x.N
j=A.a6(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kw("visual-juridico-gerar",A.a6(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aH(0,B.ML),$async$dXD)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.R.bx(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.egy(C.e2(J.w(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bpu)
n=C.e6W(J.cL(o,k,x.z))
l=n.r
if(l.gae(l))throw A.y(D.bpv)
l=B.c.gN(C.b5M(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a3(f)
if(l instanceof C.Bh)throw f
else{m=l
l=C.egy("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dXD,v)},
eNc(){return new C.Lz(null)},
ai0:function ai0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aMN:function aMN(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cr$=d
_.az$=e
_.c=_.a=null},
c45:function c45(d,e){this.a=d
this.b=e},
aqt:function aqt(d){this.a=d},
b1d:function b1d(d,e){var _=this
_.d=$
_.e=!1
_.cr$=d
_.az$=e
_.c=_.a=null},
dHg:function dHg(d){this.a=d},
dHf:function dHf(d){this.a=d},
e0H:function e0H(){},
a0Y:function a0Y(d,e,f){this.c=d
this.d=e
this.a=f},
b1P:function b1P(d,e){var _=this
_.d=$
_.e=!1
_.cr$=d
_.az$=e
_.c=_.a=null},
dIU:function dIU(d,e){this.a=d
this.b=e},
aUF:function aUF(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
iF:function iF(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
t_:function t_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
j8:function j8(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dTb:function dTb(){},
dTa:function dTa(){},
dUA:function dUA(){},
dUB:function dUB(){},
e_a:function e_a(){},
e0N:function e0N(){},
e0O:function e0O(){},
dTq:function dTq(d){this.a=d},
dTr:function dTr(){},
dWI:function dWI(d){this.a=d},
e1Q:function e1Q(d){this.a=d},
e1P:function e1P(d){this.a=d},
dUZ:function dUZ(){},
dV_:function dV_(){},
dUK:function dUK(d){this.a=d},
e_q:function e_q(){},
e2k:function e2k(){},
dVe:function dVe(){},
aQi:function aQi(d){this.a=d},
aZF:function aZF(d){this.a=d},
aPg:function aPg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cbt:function cbt(d){this.a=d},
b2k:function b2k(d,e,f){this.b=d
this.c=e
this.a=f},
dJC:function dJC(d,e){this.a=d
this.b=e},
akb:function akb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akc:function akc(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
chL:function chL(d){this.a=d},
chM:function chM(d,e){this.a=d
this.b=e},
chN:function chN(d){this.a=d},
chQ:function chQ(){},
chO:function chO(d){this.a=d},
chP:function chP(d){this.a=d},
alE:function alE(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cua:function cua(){},
cud:function cud(){},
cuc:function cuc(d,e,f){this.a=d
this.b=e
this.c=f},
cub:function cub(d,e,f){this.a=d
this.b=e
this.c=f},
cu9:function cu9(){},
cue:function cue(d,e,f){this.a=d
this.b=e
this.c=f},
EB:function EB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a9R:function a9R(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dQr:function dQr(){},
dUY:function dUY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dUW:function dUW(d,e,f){this.a=d
this.b=e
this.c=f},
dUX:function dUX(d,e){this.a=d
this.b=e},
dUU:function dUU(){},
dUV:function dUV(){},
dVf:function dVf(){},
dVQ:function dVQ(){},
dVR:function dVR(){},
dQi:function dQi(){},
dQj:function dQj(d){this.a=d},
dN6:function dN6(){},
dV2:function dV2(d,e,f){this.a=d
this.b=e
this.c=f},
dSs:function dSs(d){this.a=d},
Bh:function Bh(d){this.a=d},
Lz:function Lz(d){this.a=d},
apT:function apT(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dn6:function dn6(d){this.a=d},
dmJ:function dmJ(){},
dmK:function dmK(){},
dmL:function dmL(){},
dmM:function dmM(){},
dmN:function dmN(){},
dmO:function dmO(d,e,f){this.a=d
this.b=e
this.c=f},
dmP:function dmP(d){this.a=d},
dmQ:function dmQ(){},
dmR:function dmR(){},
dmF:function dmF(d,e){this.a=d
this.b=e},
dmG:function dmG(d){this.a=d},
dn7:function dn7(){},
dmH:function dmH(){},
dmI:function dmI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dmu:function dmu(d,e,f){this.a=d
this.b=e
this.c=f},
dms:function dms(d){this.a=d},
dmt:function dmt(d){this.a=d},
dnn:function dnn(d,e){this.a=d
this.b=e},
dnm:function dnm(d){this.a=d},
dmd:function dmd(d,e,f){this.a=d
this.b=e
this.c=f},
dme:function dme(d,e){this.a=d
this.b=e},
dmf:function dmf(d,e){this.a=d
this.b=e},
dmg:function dmg(d){this.a=d},
dmh:function dmh(){},
dmi:function dmi(d,e){this.a=d
this.b=e},
dmj:function dmj(d){this.a=d},
dmk:function dmk(d,e){this.a=d
this.b=e},
dml:function dml(d,e){this.a=d
this.b=e},
dmm:function dmm(d){this.a=d},
dnU:function dnU(d){this.a=d},
dnV:function dnV(d){this.a=d},
dnW:function dnW(d){this.a=d},
dnH:function dnH(d){this.a=d},
dnI:function dnI(d,e,f){this.a=d
this.b=e
this.c=f},
dnJ:function dnJ(d){this.a=d},
dmn:function dmn(d){this.a=d},
dmo:function dmo(d,e){this.a=d
this.b=e},
dmW:function dmW(){},
dmX:function dmX(){},
dmY:function dmY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dmV:function dmV(d){this.a=d},
dmE:function dmE(d,e){this.a=d
this.b=e},
dnp:function dnp(){},
dno:function dno(d){this.a=d},
dnX:function dnX(d){this.a=d},
dnK:function dnK(){},
dnL:function dnL(d,e){this.a=d
this.b=e},
dnq:function dnq(d){this.a=d},
dnr:function dnr(d,e){this.a=d
this.b=e},
dn5:function dn5(){},
dmv:function dmv(d){this.a=d},
dmw:function dmw(d){this.a=d},
dmx:function dmx(d){this.a=d},
dmy:function dmy(d){this.a=d},
dmA:function dmA(d){this.a=d},
dmz:function dmz(d,e){this.a=d
this.b=e},
dmB:function dmB(d,e){this.a=d
this.b=e},
dnt:function dnt(){},
dns:function dns(d,e){this.a=d
this.b=e},
dmD:function dmD(d,e){this.a=d
this.b=e},
dmC:function dmC(d,e){this.a=d
this.b=e},
dn0:function dn0(d){this.a=d},
dn_:function dn_(d){this.a=d},
dmZ:function dmZ(d,e){this.a=d
this.b=e},
dma:function dma(d,e){this.a=d
this.b=e},
dmb:function dmb(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dm9:function dm9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dm8:function dm8(d,e,f,g,h,i,j,k,l,m){var _=this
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
dm4:function dm4(d){this.a=d},
dm5:function dm5(d,e){this.a=d
this.b=e},
dm3:function dm3(d,e){this.a=d
this.b=e},
dm7:function dm7(){},
dm6:function dm6(d,e){this.a=d
this.b=e},
dnb:function dnb(d){this.a=d},
dnd:function dnd(d,e){this.a=d
this.b=e},
dnc:function dnc(d,e){this.a=d
this.b=e},
dn8:function dn8(d,e){this.a=d
this.b=e},
dnv:function dnv(d,e){this.a=d
this.b=e},
dnu:function dnu(d,e){this.a=d
this.b=e},
dn3:function dn3(d,e,f){this.a=d
this.b=e
this.c=f},
dn2:function dn2(d,e,f){this.a=d
this.b=e
this.c=f},
dn4:function dn4(d){this.a=d},
dn1:function dn1(d){this.a=d},
dmU:function dmU(d,e,f){this.a=d
this.b=e
this.c=f},
dmT:function dmT(d,e){this.a=d
this.b=e},
dnP:function dnP(d){this.a=d},
dnQ:function dnQ(d){this.a=d},
dnR:function dnR(d){this.a=d},
dnS:function dnS(d){this.a=d},
dnT:function dnT(d){this.a=d},
dm0:function dm0(d,e){this.a=d
this.b=e},
dm1:function dm1(d,e,f){this.a=d
this.b=e
this.c=f},
dm_:function dm_(d){this.a=d},
dm2:function dm2(d){this.a=d},
dni:function dni(d,e){this.a=d
this.b=e},
dmS:function dmS(d,e,f){this.a=d
this.b=e
this.c=f},
dmc:function dmc(d){this.a=d},
dnF:function dnF(){},
dnG:function dnG(){},
dnO:function dnO(d,e,f){this.a=d
this.b=e
this.c=f},
dnN:function dnN(d){this.a=d},
dnM:function dnM(d,e){this.a=d
this.b=e},
dnk:function dnk(){},
dnl:function dnl(d,e){this.a=d
this.b=e},
dnh:function dnh(d,e){this.a=d
this.b=e},
dng:function dng(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnj:function dnj(){},
dne:function dne(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dnf:function dnf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dmp:function dmp(d){this.a=d},
dmr:function dmr(d,e){this.a=d
this.b=e},
dmq:function dmq(d,e){this.a=d
this.b=e},
dnx:function dnx(d){this.a=d},
dny:function dny(d,e){this.a=d
this.b=e},
dnz:function dnz(d,e){this.a=d
this.b=e},
dnA:function dnA(d,e){this.a=d
this.b=e},
dnB:function dnB(d,e){this.a=d
this.b=e},
dnC:function dnC(){},
dnD:function dnD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dnE:function dnE(d){this.a=d},
dnw:function dnw(d){this.a=d},
dn9:function dn9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dna:function dna(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a2N:function a2N(d,e){this.c=d
this.a=e},
Mm:function Mm(d,e){this.c=d
this.a=e},
ark:function ark(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dKD:function dKD(d,e){this.a=d
this.b=e},
dKB:function dKB(d,e){this.a=d
this.b=e},
dKW:function dKW(d){this.a=d},
dL_:function dL_(d){this.a=d},
dL0:function dL0(d,e){this.a=d
this.b=e},
dL1:function dL1(d){this.a=d},
dL2:function dL2(d){this.a=d},
dKC:function dKC(d){this.a=d},
dKP:function dKP(d,e){this.a=d
this.b=e},
dKR:function dKR(d){this.a=d},
dKQ:function dKQ(){},
dKZ:function dKZ(){},
dKY:function dKY(d){this.a=d},
dKV:function dKV(d){this.a=d},
dKS:function dKS(d){this.a=d},
dKT:function dKT(d){this.a=d},
dKU:function dKU(d){this.a=d},
dL3:function dL3(d,e){this.a=d
this.b=e},
dL4:function dL4(d){this.a=d},
dL5:function dL5(d,e,f){this.a=d
this.b=e
this.c=f},
dL6:function dL6(d){this.a=d},
dL7:function dL7(d,e){this.a=d
this.b=e},
dKO:function dKO(d,e,f){this.a=d
this.b=e
this.c=f},
dKJ:function dKJ(d,e){this.a=d
this.b=e},
dKK:function dKK(d){this.a=d},
dKG:function dKG(){},
dKH:function dKH(d,e,f){this.a=d
this.b=e
this.c=f},
dKF:function dKF(d,e,f){this.a=d
this.b=e
this.c=f},
dKI:function dKI(d,e,f){this.a=d
this.b=e
this.c=f},
dKN:function dKN(){},
dKX:function dKX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dKM:function dKM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dKL:function dKL(d){this.a=d},
dKE:function dKE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
arP:function arP(){},
atH:function atH(){},
atO:function atO(){},
aGT:function aGT(d,e,f,g){var _=this
_.dK$=d
_.aL$=e
_.e0$=f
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
aYi:function aYi(){},
aCh:function aCh(d,e,f){this.e=d
this.c=e
this.a=f},
al_:function al_(d,e,f,g,h){var _=this
_.X=d
_.aD=e
_.R$=f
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
aIN:function aIN(d,e){this.c=d
this.a=e},
b_5:function b_5(d,e,f){var _=this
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
a4U(d,e,f){return C.f_B(d,e,f)},
f_B(a3,a4,a5){var w=0,v=A.m(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a4U=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=Bc.e9Y()
if(a0==null){u=K.bi
w=1
break}i=A.a([],x.J)
h=B.b.q(a3)
g=h.length!==0
if(g)i.push(new A.W("item_key",h))
if(g)i.push(new A.W("chave",h))
h=B.b.q(a4)
if(h.length!==0)i.push(new A.W("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
case 9:if(!(J.aq(r)<a5)){w=10
break}w=11
return A.b(a0.a3("mapas_conteudo").iY(0).iV(J.aq(r),J.aq(r)+999).aH(0,B.f1),$async$a4U)
case 11:q=a7
p=J.dB(q,i)
if(J.aq(p)===0){w=10
break}J.em(r,p)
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
o=A.a3(a1)
n=A.al(a1)
u=K.bi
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
return A.b(a0.a3("mapas_conteudo").iY(0).ab(m,l).bH(a5).aH(0,B.bf),$async$a4U)
case 19:k=a7
j=J.dB(k,g)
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
case 14:u=K.bi
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4U,v)}},D,E,I,Bb,Ag,A1,M,Ah,Bc,W,P,H,Bd,F,A2,Q,Be,Ai,Bf,Bg,Bh,Bi,Bj,X,Bk,Aj,Bl,Bm,Ak,Bn,Bo,Al,Bp,Bq,Am,Br,Bs,An,Bt,Bu,Bv,Bw,Bx,By,Bz,BA,Ao,BB,BC,K,Ap,BD,BE,BF,BG
J=c[1]
A=c[0]
B=c[2]
Aq=c[468]
Ar=c[913]
As=c[921]
At=c[780]
Au=c[781]
Av=c[267]
Aw=c[926]
R=c[912]
A3=c[698]
Ax=c[699]
A4=c[792]
Ay=c[354]
Az=c[588]
AA=c[909]
AB=c[876]
AC=c[553]
AD=c[905]
AE=c[533]
L=c[868]
AF=c[922]
AG=c[585]
AH=c[420]
AI=c[737]
AJ=c[683]
A5=c[871]
S=c[310]
AK=c[506]
AL=c[914]
A6=c[490]
AM=c[546]
A7=c[306]
AN=c[918]
A8=c[284]
AO=c[247]
A9=c[590]
AP=c[594]
AQ=c[388]
AR=c[858]
AS=c[675]
AT=c[353]
AU=c[694]
Aa=c[725]
Y=c[444]
Z=c[343]
T=c[489]
AV=c[436]
AW=c[808]
Ab=c[862]
AX=c[920]
AY=c[405]
Ac=c[406]
AZ=c[579]
U=c[842]
B_=c[927]
A_=c[866]
B0=c[554]
B1=c[901]
V=c[578]
N=c[840]
B2=c[488]
B3=c[674]
Ad=c[498]
B4=c[696]
G=c[280]
B5=c[823]
B6=c[831]
Ae=c[788]
O=c[516]
B7=c[911]
B8=c[736]
A0=c[347]
Af=c[497]
B9=c[617]
Ba=c[906]
C=a.updateHolder(c[7],C)
D=c[897]
E=c[150]
I=c[907]
Bb=c[899]
Ag=c[281]
A1=c[783]
M=c[173]
Ah=c[904]
Bc=c[275]
W=c[400]
P=c[220]
H=c[900]
Bd=c[928]
F=c[532]
A2=c[565]
Q=c[599]
Be=c[217]
Ai=c[925]
Bf=c[591]
Bg=c[465]
Bh=c[466]
Bi=c[898]
Bj=c[915]
X=c[910]
Bk=c[319]
Aj=c[485]
Bl=c[902]
Bm=c[341]
Ak=c[322]
Bn=c[903]
Bo=c[349]
Al=c[797]
Bp=c[358]
Bq=c[917]
Am=c[392]
Br=c[627]
Bs=c[387]
An=c[923]
Bt=c[502]
Bu=c[924]
Bv=c[577]
Bw=c[574]
Bx=c[916]
By=c[636]
Bz=c[292]
BA=c[236]
Ao=c[259]
BB=c[264]
BC=c[272]
K=c[311]
Ap=c[908]
BD=c[919]
BE=c[408]
BF=c[536]
BG=c[570]
C.Ie.prototype={
gaq(){return this.b}}
C.aDU.prototype={
wF(d){return this.c6y(d)},
c6y(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wF=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aX("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.aR(0),$async$wF)
case 7:if(!J.D(q,r.b)){w=1
break}w=8
return A.b(A.axo(k),$async$wF)
case 8:p=f
if(!J.D(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b2k(p),$async$wF)
case 12:w=10
break
case 11:w=13
return A.b(m.Nm(k),$async$wF)
case 13:A.a7b(k,!1)
case 10:w=14
return A.b(m.hD(1),$async$wF)
case 14:if(!J.D(q,r.b)){w=1
break}w=15
return A.b(m.ej(0),$async$wF)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a3(j)
n=A.al(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$wF,v)},
i1(){var w=0,v=A.m(x.H),u=this
var $async$i1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.aR(0),$async$i1)
case 2:return A.k(null,v)}})
return A.l($async$i1,v)},
m8(){var w=0,v=A.m(x.H),u=this
var $async$m8=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.m(),$async$m8)
case 2:return A.k(null,v)}})
return A.l($async$m8,v)}}
C.awS.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.r(999)
if(v){u=A.bd(B.f,D.KF,B.CU,p,D.bBe,p,p,q.y,B.W,p,A.ig(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p),"Bloco anterior",B.dO)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.ig(p,D.d2,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p)
u=new A.cM(B.aV,B.v,B.h,A.F(A.a([u,A.bd(B.f,D.aJ2,p,p,A.am(t?Bg.Pe:Bh.mt,p,p,p,p,22),p,D.aA3,q.x,B.W,p,r,s,B.dO),A.bd(B.f,D.KF,B.CU,p,D.bzZ,p,p,q.z,B.W,p,A.ig(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p),"Pr\xf3ximo bloco",B.dO),A.bd(B.f,D.KF,B.CU,p,D.bxx,p,p,q.Q,B.W,p,A.ig(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p),"Parar narra\xe7\xe3o",B.dO)],x.p),B.i,p,B.aq,B.F,0,p),p)}else{u=A.c_(D.d2,p,p,p,p,B.f,p,Bi.oc,B.a0W,p,new A.bl(A.r(12),B.A),p,p,p)
u=new A.cM(B.aV,B.v,B.h,S.dd(Bb.a57,D.aA3,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.bj,p,p,p),q.x,u),p)}return A.b3(!1,B.H,!0,o,new A.a9(p,52,new A.aK(B.Q,p,B.Y,B.t,A.a([A.cN(0,A.aP(u,p,p,p),p,0,0,0),A.b8(0,A.fW(D.aVb,D.aIa,p,p,3,B.k.K(w,0,1),D.aCE),p,p,0,0,p,p)],x.p),p),p),B.h,B.ZL,0,D.flp,p,p,p,p,B.T)}}
C.ai0.prototype={
J(){return new C.aMN(null,null)}}
C.aMN.prototype={
a1(){var w,v,u=this,t=null
u.a7()
w=A.bH(t,D.b4E,t,1,t,u)
u.d!==$&&A.bQ()
u.d=w
v=B.k.K(u.a.e*0.16,0,0.55)
w=A.dr(new A.cy(v,v+0.42,B.dA),w,t)
u.e!==$&&A.bQ()
u.e=w},
ah(){var w,v,u=this
u.b5()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ad(w,B.ak,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,1)}else{v===$&&A.e()
v.c9(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.b8s()},
A(d){var w=this.a.c,v=this.e
v===$&&A.e()
return A.cS(v,new C.c45(this,w),null,null)}}
C.aqt.prototype={
J(){return new C.b1d(null,null)}}
C.b1d.prototype={
a1(){var w,v=this
v.a7()
w=A.bH(null,D.b4B,null,1,null,v)
v.d!==$&&A.bQ()
v.d=w},
ah(){var w,v,u=this
u.b5()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ad(w,B.ak,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,0.35)}else{v===$&&A.e()
v.hB(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.baL()},
A(d){var w=null,v=this.d
v===$&&A.e()
return new A.dL(!0,new A.ew(!0,new A.da(A.cS(v,new C.dHg(this),w,w),w),w),w)}}
C.a0Y.prototype={
J(){return new C.b1P(null,null)}}
C.b1P.prototype={
a1(){var w,v=this
v.a7()
w=A.bH(null,D.b54,null,1,null,v)
v.d!==$&&A.bQ()
v.d=w},
ah(){var w,v=this
v.b5()
w=v.c
w.toString
if(A.ad(w,B.ak,x.w).w.ax){w=v.d
w===$&&A.e()
w.aR(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.e()
w.k8(0,0)},
m(){var w=this.d
w===$&&A.e()
w.m()
this.baX()},
A(d){var w=null,v=A.ad(d,B.ak,x.w).w,u=this.d
u===$&&A.e()
return new A.ew(!0,new A.da(new A.a9(32,32,A.cS(u,new C.dIU(this,v.ax),w,w),w),w),w)}}
C.aUF.prototype={
ag(d,e){var w,v,u,t,s,r,q=this,p=new A.q(e.a/2,e.b/2)
if(q.e){$.ar()
w=A.aC()
w.r=q.d.j(0.32).gB(0)
w.b=B.aB
w.c=2
d.aX(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.k.a2(v+D.cyL[t],1)
$.ar()
r=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.aB
r.c=1.7
d.aX(p,5+10*s,r)}},
bj(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.iF.prototype={}
C.t_.prototype={}
C.j8.prototype={
aSp(d){var w=this
return new C.j8(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)},
gaq(){return this.f}}
C.aQi.prototype={
ag(d,e){var w,v,u
$.ar()
w=A.aC()
w.r=D.de.gB(0)
w.c=2
w.d=B.b7
for(v=e.b,u=0;u<v;){d.bQ(new A.q(1,u),new A.q(1,u+3),w)
u+=8}},
bj(d){return!1}}
C.aZF.prototype={
ag(d,e){var w,v,u,t,s,r,q
$.ar()
w=A.aC()
w.r=D.de.gB(0)
w.c=2
w.d=B.b7
w.b=B.aB
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bQ(new A.q(r,s),new A.q(r+3,s),w)
r+=7}q=new A.bi($.ar().r,B.a7,null,null,A.a([],x.gr))
u=v-6
q.H(new A.c3(u,1))
q.H(new A.aY(v,s))
q.H(new A.aY(u,t-1))
d.b0(q,w)},
bj(d){return!1}}
C.aPg.prototype={
A(d){return A.d9(new C.cbt(this))}}
C.b2k.prototype={
ag(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.ar()
w=A.aC()
w.r=D.de.gB(0)
w.b=B.aB
w.c=2
w.d=B.b7
v=new C.dJC(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.q(t,0),new A.q(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.q(B.c.gN(p),r),new A.q(B.c.gam(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.J)(p),++o){n=p[o]
v.$2(new A.q(n,r),new A.q(n,s))
m=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
m.r=H.jk.gB(0)
d.aX(new A.q(n,q),6,m)
m=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
m.r=D.de.gB(0)
m.c=1.4
m.b=B.aB
d.aX(new A.q(n,q),6,m)}},
bj(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.akb.prototype={
J(){return new C.akc(A.a([],x.f7),new A.cg(null,x.C))}}
C.akc.prototype={
aeC(){$.aM.p1$.push(new C.chL(this))},
aHD(d){this.l(new C.chM(this,d))
this.aeC()},
bYK(){this.l(new C.chN(this))
this.aeC()},
bO4(){this.l(B.c.gzO(this.d))
this.aeC()},
ajZ(d,e,f){var w=null,v=A.r(14),u=A.ai(D.d2,1.2)
return A.v(w,A.x(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.axk,w,w,w),B.dM,A.d(e,w,w,w,w,w,D.e89,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(B.f,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.ajZ("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.w(o.a.d[w],m)
t=t==null?n:B.b.q(J.a0(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.w(r.d[w],"seSim")
s=s==null?n:B.b.q(J.a0(s))
if(s==null)s=""}else{s=J.w(r.d[w],"seNao")
s=s==null?n:B.b.q(J.a0(s))
if(s==null)s=""}r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a0(r))
if((r==null?"":r).length===0)r=""
else{r=J.w(o.a.d[w],"base")
r=r==null?n:B.b.q(J.a0(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Si,o.ajZ("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ad(d,B.ak,x.w).w.ax?B.Z:B.eG
s=A.r(14)
r=A.ai(D.de,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.axk,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.Si,new A.hh(new A.fb(A.v(n,A.x(A.a([q,B.a_,A.fW(D.aTS,A.r(999),n,n,7,p,D.aCD),B.a8,A.d(C.e2(J.w(o.a.d[i],m)),n,n,n,n,n,D.e7c,n,n,n),B.J,A.F(A.a([A.a1(S.dd(B1.pr,n,D.ep6,new C.chO(o),A.c_(D.d2,n,n,n,n,n,n,D.TG,n,n,n,n,n,n)),1),B.U,A.a1(S.dd(B.hW,n,D.ex7,new C.chP(o),A.c_(B.f,n,n,n,n,D.de,n,D.TG,n,n,n,D.aIA,n,n)),1)],h),B.i,n,B.d,B.e,0,n)],h),B.as,n,B.d,B.e,0,B.j),B.h,n,n,new A.t(B.f,n,r,s,n,n,B.l),n,n,new A.z(i,x.ac),n,B.ee,n,n,n),t,n,B.aw,B.ac,new C.chQ(),A.hW(),n),u)],h))}else B.c.v(l,A.a([D.Si,new A.hh(o.ajZ("Resultado",o.a.e,D.d2),u),B.J,A.fA(D.bzq,n,D.esH,o.gbO3(),A.hi(n,n,n,n,n,n,n,n,n,D.d2,n,n,B.jt,n,n,D.aIy,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.a8,A.nM(D.bzM,n,D.erf,o.gbYJ(),A.hU(n,n,n,n,n,n,n,n,n,n,n,D.d2,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.x(l,B.as,n,B.d,B.e,0,B.j)}}
C.alE.prototype={
a5X(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
bE_(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.u
w=J.bI(v,this.gbWy(),x.N).bK(0,new C.cua())
w=A.I(w,w.$ti.i("L.E"))
return w},
bPQ(d,e){var w=null,v=new C.cud(),u=A.r(999),t=A.ai(D.d2.j(0.35),1)
return new A.bK(B.a2,w,w,new A.cM(B.aV,B.a2,B.h,A.v(w,A.F(A.a([v.$2(Q.im,"Mapa"),B.U,v.$2(B.fX,""+d+" ramos"),B.U,v.$2(Al.yQ,""+e+" elementos")],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.t(D.aW8,w,t,u,w,w,B.l),w,w,D.fhP,w,Af.nH,w,w,w),w),w)},
bCi(d,e){var w,v=J.S(d)
if(!J.D(v.h(d,"aprofundamento"),!0))return H.acZ[B.m.a2(e,6)]
w=this.a5X(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Al.yQ
if(B.b.k(w,"rota"))return Bp.lw
if(B.b.k(w,"palavras"))return B.a4g
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.co
return B.fX},
bGf(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.S(j),h=l.a5X(i.h(j,"titulo")),g=C.Vr(j),f=C.e0G(j),e=l.bE_(j),d=l.a5X(i.h(j,"nota")),a0=J.D(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.r(12)
t=A.r(8)
t=A.v(k,A.d(h,k,k,k,k,k,AZ.IY,k,k,k),B.h,k,k,new A.t(D.de,k,k,t,k,k,B.l),k,k,k,k,AW.yn,k,k,k)
s=l.bCi(j,a2)
r=x.p
s=A.a([A.F(A.a([new A.bR(1,B.ap,t,k),B.ah,new A.B(Bs.mh,A.am(s,a0?D.d2:D.de,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k)],r)
if(!w)B.c.v(s,A.a([O.f9,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ae(k,k,D.d2,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.q,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ai)
s.push(A.d(f,k,k,k,k,k,D.eaz,k,k,k))
s.push(B.a_)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.J)(e),++q){p=e[q]
o=B.b.cc(p,":")
if(o>2&&o<=34){n=B.b.a_(p,0,o)
m=B.b.q(B.b.aC(p,o+1))
n=A.a([new A.bo(n+": ",k,k,B.a3,k,k,k,k,k,k,D.e9p),new A.bo(m,k,k,B.a3,k,k,k,k,k,k,D.awN)],t)
n=A.eO(new A.bo(k,n,k,B.a3,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.awN,k,k,k)
i.push(new A.B(Bl.MY,A.F(A.a([D.dm7,B.N,new A.aQ(1,B.P,n,k)],r),B.n,k,B.d,B.e,0,k),k))}if(d.length!==0){w=A.r(8)
t=A.ai(D.d2,1.2)
i.push(A.v(k,new A.aK(B.Q,k,B.Y,B.h,A.a([A.d(d,k,k,k,k,k,D.eeR,k,k,k),A.b8(k,A.v(k,D.dQJ,B.h,k,k,new A.t(H.jk,k,k,A.r(4),k,k,B.l),k,k,k,k,AM.f5,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.t(B.f,k,t,w,k,k,B.l),k,k,k,Ak.jv,Bn.DI,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.F(A.a([new C.a0Y(a2,D.d2,k),B.bC,A.a1(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.ayd,k,k,k),1),D.a4q],r),B.i,k,B.d,B.e,0,k))}return A.b4(k,!0,k,A.b3(!1,B.H,!0,k,A.aG(!1,u,!0,new A.b6(Am.oB,new A.B(Br.kI,A.x(s,B.n,k,B.d,B.e,0,B.j),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.cub(l,a1,j),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.T),!1,k,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cuc(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,k,B.S,k)},
bsA(d,e,f){if(A.ad(d,B.ak,x.w).w.ax)return f
return A.fp(new C.cu9(),f,B.aw,A.cI(0,0,380+B.m.a2(e,6)*70,0,0),null,null,new A.aL(0,1,x.Y),x.i)},
A(d){return A.d9(new C.cue(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.EB.prototype={
gaq(){return this.a}}
C.a9R.prototype={}
C.Bh.prototype={
p(d){return this.a},
$ibE:1}
C.Lz.prototype={
J(){var w=$.aA()
return new C.apT(Ah.FV,D.ad7,D.d6f,B.u,B.u,B.u,D.ad8,W.vN,D.FW,D.zf,D.vz,new A.cq(B.aX,w),new A.cq(B.aX,w))}}
C.apT.prototype={
ga3d(){var w=this.cy
return w==null?this.cy=AD.Rx:w},
a1(){var w=this
w.a7()
w.a.toString
w.k4=null
w.IP()},
m(){var w=this.p1,v=$.aA()
w.a4$=v
w.Y$=0
w=this.p2
w.a4$=v
w.Y$=0
this.Z()},
gCU(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bG(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cnv[v]
t=u.a
s=E.dD(t)
w.push(new C.iF("materia:"+A.a5(s," ","-"),t,n,u.b,p+t+o,"","","",C.e9G(t)))}return w}w=A.a([],x.A)
for(t=J.ag(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.dD(r)
w.push(new C.iF("materia:"+A.a5(q," ","-"),r,n,E.vP(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaNK(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cqC[w]
u=v.b
t=v.c
s.push(new C.iF("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a2J(d){var w
if(d==="materias")return this.gCU()
if(d==="sumulas")return this.gaNK()
w=J.bM(this.e,new C.dn6(d))
w=A.I(w,w.$ti.i("L.E"))
return w},
gaOx(){var w=A.I(this.gCU(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaNK())
return w},
IP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$IP=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.vv(),$async$IP)
case 3:t=5
r.a.toString
o=M.dUO().c4(new C.dmJ())
r.a.toString
n=C.b6h().c4(new C.dmK())
m=C.f08().c4(new C.dmL())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.eG(A.a([o,n,A.eG(A.a([m,C.b6n().c4(new C.dmM())],x.cY),!1,l).b9(new C.dmN(),k)],x.G),!1,k),$async$IP)
case 8:q=e
if(r.c==null){w=1
break}p=C.b5M(l.a(J.w(q,2)))
r.l(new C.dmO(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.dmP(r))
w=7
break
case 4:w=2
break
case 7:i=A.eW(J.bM(r.e,new C.dmQ()))
if(i!=null)C.b6e(i).c4(new C.dmR())
r.P6()
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IP,v)},
P6(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$P6=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k4!=null){w=1
break}t=4
q=new BA.KR()
w=7
return A.b(q.rz(),$async$P6)
case 7:p=e
w=8
return A.b(q.Uf(p),$async$P6)
case 8:o=e
if(r.c!=null)r.l(new C.dmF(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.dmG(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P6,v)},
Ro(d){return this.bEK(d)},
bEK(d){var w=0,v=A.m(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Ro=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$Ro)
case 7:r=f
q=A.bh(J.w(r.a,d))
if(q==null||q.length===0){u=B.u
w=1
break}p=J.bI(x.j.a(B.R.bx(0,q,null)),C.eaL(),x.N).bK(0,new C.dn7())
p=A.I(p,p.$ti.i("L.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.u
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ro,v)},
vv(){return this.bma()},
bma(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$vv=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:i={}
w=3
return A.b(r.Ro("vj:favoritos"),$async$vv)
case 3:h=a2
w=4
return A.b(r.Ro("vj:recentes"),$async$vv)
case 4:g=a2
w=5
return A.b(Ao.HB("mapas_mentais"),$async$vv)
case 5:f=a2
e=x.N
d=x.P
i.a=A.K(e,d)
t=7
w=10
return A.b(A.bj(),$async$vv)
case 10:q=a2
p=A.bh(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.R.bx(0,p,null)
if(x.f.b(o))i.a=J.mD(o,new C.dmH(),e,d)}t=2
w=9
break
case 7:t=6
a0=s.pop()
n=A.a3(a0)
m=A.al(a0)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dUT(),$async$vv)
case 11:k=a2
w=12
return A.b(P.rw("resumo_mapas"),$async$vv)
case 12:j=a2
if(r.c==null){w=1
break}r.l(new C.dmI(i,r,j,k,f,h,g))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vv,v)},
yK(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yK=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$yK)
case 6:r=e
w=7
return A.b(r.aW("String","vj:favoritos",B.R.bn(s.w,null)),$async$yK)
case 7:o=s.x
w=8
return A.b(r.aW("String","vj:recentes",B.R.bn(A.bV(o,0,A.cu(60,"count",x.S),A.a2(o).c).bv(0),null)),$async$yK)
case 8:w=9
return A.b(r.aW("String","vj:metadados",B.R.bn(s.Q,null)),$async$yK)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a3(m)
p=A.al(m)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$yK,v)},
aKr(d,e,f,g,h,i){var w=x.N,v=A.ci(this.Q,w,x.P)
v.n(0,d,A.a6(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
CT(d,e,f,g,h,i){return this.bg6(d,e,f,g,h,i)},
bG9(d,e,f,g,h){return this.CT(d,e,f,g,h,"")},
bGa(d,e,f,g,h){return this.CT(d,"",e,f,g,h)},
bG8(d,e,f,g){return this.CT(d,"",e,f,"",g)},
ajC(d,e,f){return this.CT(d,"",e,f,"","")},
bg6(d,e,f,g,h,i){var w=0,v=A.m(x.H),u=this,t,s
var $async$CT=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aKr(d,e,f,g,h,i)
u.l(new C.dmu(u,s,d))
w=2
return A.b(u.yK(),$async$CT)
case 2:P.jv("resumo_mapas",d,!1,null,s,null)
BB.Ny("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b6J(d,t==null?B.bN:t,s)
return A.k(null,v)}})
return A.l($async$CT,v)},
a3e(d,e,f,g,h){return this.bGk(d,e,f,g,h)},
bGk(d,e,f,g,h){var w=0,v=A.m(x.H),u=this,t
var $async$a3e=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:u.aKr(d,"",e,f,g,h)
u.l(new C.dnn(u,d))
w=2
return A.b(u.yK(),$async$a3e)
case 2:P.jv("resumo_mapas",d,!0,null,null,null)
BC.Ab("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.e0v(d,t==null?B.bN:t)
Ao.Vv(g,1,"mapas_mentais",e.b,1)
return A.k(null,v)}})
return A.l($async$a3e,v)},
xW(d,e){return this.bdN(d,e)},
ZA(d){return this.xW(d,null)},
bdN(a3,a4){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xW=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=++r.k2
r.p2.cm(0,B.bO)
r.l(new C.dmd(r,a3,a4))
t=4
h=a3.c
w=h==="materias"?7:9
break
case 7:g={}
h=a3.x
q=C.e9G(h.length===0?a3.b:h)
p=E.b5P(r.d,q)
w=p==null&&J.bG(r.d)?10:11
break
case 10:t=13
r.a.toString
w=16
return A.b(J.a5C(M.dUO(),B.bf),$async$xW)
case 16:o=a6
if(r.c==null||!J.D(d,r.k2)){w=1
break}if(J.ch(o)){r.l(new C.dme(r,o))
p=E.b5P(r.d,q)}t=4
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
if(e==null)e=D.FW
g.a=e
w=e.length===0&&C.Nj()!=null?17:18
break
case 17:t=20
w=23
return A.b(E.auJ(q).aH(0,B.bf),$async$xW)
case 23:n=a6
m=A.a([],x._)
for(h=J.ag(n);h.t();){l=h.gC(h)
J.bf(m,new M.pv(l.a,l.c,D.zf))}g.a=m
t=4
w=22
break
case 20:t=19
a1=s.pop()
k=A.a3(a1)
j=A.al(a1)
w=22
break
case 19:w=4
break
case 22:case 18:m=!0
if(r.c!=null)if(J.D(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.dmf(g,r))
w=a4!=null?24:25
break
case 24:w=26
return A.b(r.O2(a4),$async$xW)
case 26:case 25:w=8
break
case 9:w=h==="sumulas"||h==="jurisprudencia"?27:29
break
case 27:if(r.c!=null)r.l(new C.dmg(r))
w=28
break
case 29:r.a.toString
w=30
return A.b(C.b6e(a3).c4(new C.dmh()),$async$xW)
case 30:i=a6
m=!0
if(r.c!=null)if(J.D(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.dmi(r,i))
case 28:case 8:t=2
w=6
break
case 4:t=3
a2=s.pop()
if(r.c!=null&&J.D(d,r.k2))r.l(new C.dmj(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$xW,v)},
O2(d){return this.bew(d)},
bew(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$O2=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=r.dy
if(l==null){w=1
break}q=++r.k2
r.p2.cm(0,B.bO)
r.l(new C.dmk(r,d))
if(d.c.length!==0){w=1
break}t=4
o=d.a
w=7
return A.b(E.b6o(C.e9G(l.x.length===0?l.b:l.x),o).aH(0,B.bf),$async$O2)
case 7:p=f
n=!0
if(r.c!=null)if(J.D(q,r.k2)){n=r.fr
o=(n==null?null:n.a)!==o}else o=n
else o=n
if(o){w=1
break}r.l(new C.dml(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null&&J.D(q,r.k2))r.l(new C.dmm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$O2,v)},
aHF(){var w,v=this;++v.k2
if(v.fr!=null){v.l(new C.dnU(v))
v.p2.cm(0,B.bO)
return}if(v.dy!=null){v.l(new C.dnV(v))
v.p2.cm(0,B.bO)
return}if(v.at!=="todos"){v.l(new C.dnW(v))
return}v.a.toString
w=v.c
w.toString
A.dy(w)},
tK(d,e,f,g,h){return this.bTt(d,e,f,g,h)},
bTs(d,e,f,g){return this.tK(d,e,f,g,"")},
aNc(d,e,f,g){return this.tK("",d,e,f,g)},
bTt(a4,a5,a6,a7,a8){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tK=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.Vj(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cD(a7,A.U("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.as(x.N)
for(g=J.ag(D.pM.gc2(D.pM));g.t();){f=g.gC(g)
if(q.f.W(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k4===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.RP(),$async$tK)
case 5:w=1
break
case 4:w=6
return A.b(q.bsS(h),$async$tK)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.y0(e,a1,a5,p,a7,a8),$async$tK)
case 9:w=1
break
case 8:h=q.k4===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.RP(),$async$tK)
case 12:w=1
break
case 11:q.l(new C.dnH(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bf(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bf(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bf(n,a4)
m=J.NI(n," ")
q.a.toString
w=17
return A.b(C.f4y().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tK)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.W(0,l.d+"|mapa_mental")
q.l(new C.dnI(q,l,k))
w=18
return A.b(q.y0(l,a1,a5,p,a7,a8),$async$tK)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.a3(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.a0(x.q).f
n.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d(j instanceof C.Bh?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.ln,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.dnJ(q))
w=r.pop()
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$tK,v)},
y0(d,e,f,g,h,i){return this.beH(d,e,f,g,h,i)},
beH(d,e,f,g,h,i){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$y0=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a3e(e,f,g,h,i),$async$y0)
case 3:s=t.c
if(s==null){w=1
break}r=A.bn(new C.dmn(d),null,x.H)
w=4
return A.b(A.af(s,!1).al(r),$async$y0)
case 4:w=5
return A.b(P.rw("resumo_mapas"),$async$y0)
case 5:q=k
if(t.c!=null)t.l(new C.dmo(t,q))
case 1:return A.k(u,v)}})
return A.l($async$y0,v)},
bsS(d){var w,v=null,u=D.pM.gc0(D.pM),t=u.hi(u,new C.dmW())
u=D.pM.gc0(D.pM)
w=u.eo(u,new C.dmX()).bv(0)
u=this.c
u.toString
return A.dI(B.K,v,new C.dmY(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
aA_(d,e,f,g,h){var w,v,u,t=null,s=A.r(g?18:14),r=g?58:40,q=g?58:40,p=B.bU.j(g?0.3:0.14),o=g?A.ai(F.e3.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.v(t,A.am(m,l,t,t,t,g?32:23),B.h,t,t,new A.t(p,t,o,t,t,t,B.af),t,q,t,t,t,t,t,r)
r=n[0]
r=A.d(r,t,1,t,t,!1,A.ae(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
q=g?5:4
p=x.p
q=A.a([new A.cM(B.aV,B.a2,B.h,r,t),new A.a9(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.x,t,t,A.ae(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.IM,t,!0,AI.B4,t,t,t))
w=A.x(q,B.n,t,B.aq,B.e,0,B.j)
r=e.a
q=x.O
v=new C.ai0(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.c3o:t
m=g?t:D.aWO
l=g?B.bU:B.d_
l=A.ai(l,g?1.6:1)
u=g?A.a([new A.bt(0,B.am,B.bU.j(0.28),B.iv,18)],x.V):t
p=g?A.dO(s,new A.aK(B.Q,t,B.Y,B.t,A.a([D.dzR,new A.B(Ba.a1u,A.x(A.a([A.F(A.a([k,B.ew,A.a1(w,1)],p),B.i,t,B.d,B.e,0,t),B.z,new A.bK(B.aE,t,t,v,t)],p),B.i,t,B.d,B.e,0,B.j),t)],p),t),B.a0,t):new A.B(D.b6z,A.F(A.a([k,Aj.wm,A.a1(w,1),B.ah,v],p),B.i,t,B.d,B.e,0,t),t)
return A.b3(!1,B.H,!0,s,A.aG(!1,s,!0,A.v(t,p,B.h,t,new A.aE(0,1/0,o,1/0),new A.t(m,t,l,s,u,n,B.l),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dmE(d,e),t,t,t,t,t,t,t),B.h,B.K,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.T)},
RP(){var w=0,v=A.m(x.H),u=this,t
var $async$RP=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dI(B.K,null,new C.dnp(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$RP)
case 2:return A.k(null,v)}})
return A.l($async$RP,v)},
A(d){var w,v=this,u=null,t=v.dy==null,s=t&&v.fr==null&&v.at==="todos",r=A.a([t?v.bUI(d):v.bUJ(d)],x.p)
if(v.k3){t=B.C.j(0.86)
w=A.r(22)
r.push(A.cN(0,new A.fr(t,!0,A.aP(A.v(u,D.b00,B.h,u,u,new A.t(B.y,u,A.ai(B.d_,1),w,u,u,B.l),u,u,u,u,AK.r2,u,u,300),u,u,u),u),u,0,0,0))}return A.bDI(s,A.b3(!1,B.H,!0,u,new A.aK(B.Q,u,B.Y,B.t,r,u),B.h,B.L,0,u,u,u,u,u,B.T),new C.dnX(v),x.K)},
bUI(d){var w,v,u=this,t=null,s=A.ad(d,B.X,x.w).w.a.a>=1024,r=s?56:16,q=B.b.q(u.ax).length!==0,p=q?u.bPM():C.esf(u.a2J(u.as),u.ax),o=new C.dnK(),n=u.axJ(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.dm(new A.aK(B.Q,t,B.Y,B.h,A.a([new A.B(new A.P(0,m,0,0),u.bkj(s),t),u.bGd(d)],l),t),t),new A.iJ(new A.P(r,14,r,0),new G.dm(o.$1(u.bhY()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iJ(new A.P(r,16,r,48),new G.dm(o.$1(A.x(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,V.fa,t,t,t),B.z,new C.dnL(u,p).$0()],l),B.as,t,B.d,B.e,0,B.j)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iJ(new A.P(r,20,w,0),new G.dm(o.$1(u.bRE()),t),t),new A.iJ(new A.P(r,24,r,0),new G.dm(o.$1(u.bty()),t),t),new A.iJ(new A.P(r,24,r,48),new G.dm(o.$1(u.bRG()),t),t)],l))}return G.oc(t,t,t,t,m)},
bPM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.dD(a0.ax),a3=A.a([],x.A),a4=A.as(x.N)
for(w=a0.gaOx(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=E.dD(t.b+" "+t.d)
if(A.dn(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.ag(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.J)(s),++u){m=s[u]
l=m.a
k=E.dD(l)
if(A.dn(k,a2,0)){t=B.c.eT(a0.gCU(),new C.dnq(v),new C.dnr(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iF(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.J)(k),++g){f=k[g]
e=f.b
d=E.dD(e)
if(!A.dn(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iF(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.bV(a3,0,A.cu(100,"count",x.S),x.L).bv(0)},
bGd(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ad(a2,B.X,d).w.a.a>=1024,a1=a0?0:A.ad(a2,B.bw,d).w.r.b
d=this.axJ(a2,a0)
w=A.cN(0,new A.qx(A.dY("assets/images/praticar/mapas-mentais-hero.webp",D.WI,f,f,f,f,new C.dn5(),!1,B.b5,B.b3,!0,f,f,f,f,f),D.WI,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.ae(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eX(B.C,B.G,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.ae(f,f,A.dA(4290807036),f,f,f,f,f,e,f,f,o,B.bG,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eX(A.dA(2796049911),B.G,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.F(A.a([A.v(f,f,B.h,f,f,new A.t(f,f,f,A.r(999),f,D.c4E,B.l),f,f,f,f,f,f,f,3),Ax.j3,D.bbc],n),B.as,f,B.d,B.e,0,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vP(k)+" mapas mentais dispon\xedveis"
i=B.C.j(0.48)
h=A.r(999)
g=A.ai(F.e3.j(0.58),1)
return A.v(f,new A.aK(B.Q,f,B.Y,B.t,A.a([w,D.dzK,D.dAj,A.cN(0,new A.B(new A.P(v,u,t,s),A.x(A.a([new A.dV(this.gaHE(),"Voltar",f),new A.a9(f,r,f,f),q,p,new A.a9(f,o,f,f),new A.q0(m,f),new A.a9(f,l,f,f),A.b4(f,f,f,new A.ew(!0,new A.bK(B.a2,f,f,new A.b6(B.Xy,new A.cM(B.aV,B.a2,B.h,A.v(f,A.F(A.a([D.byP,B.iz,A.d(j,f,1,f,f,f,D.e5i,f,f,f)],n),B.i,f,B.d,B.F,0,f),B.h,f,f,new A.t(i,f,g,h,B.a9A,f,B.l),f,f,D.fgE,f,Af.nH,f,f,f),f),f),f),f),!1,f,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.S,f),B.bJ],n),B.n,f,B.d,B.e,0,B.j),f),f,0,0,0)],n),f),B.a0,f,f,D.aJQ,f,d,D.fgf,f,f,f,f,f)},
axJ(d,e){var w,v,u=e?0:A.ad(d,B.bw,x.w).w.r.b,t=A.bO(d,B.bq)
t=t==null?null:t.gbU()
w=(t==null?B.aM:t).b1(0,10)/10
v=w>1?B.k.K((w-1)*160,0,110):0
return(e?225:250+u)+v},
bhY(){var w=this,v=null,u=A.r(26),t=A.ai(B.d_,1)
return A.v(v,A.F(A.a([w.a_e(B.d8,"Favoritos",new C.dmv(w)),w.a_e(B.e7,"Recentes",new C.dmw(w)),w.a_e(B.dX,"Sugeridos",new C.dmx(w)),w.a_e(AT.ik,"Sobre",new C.dmy(w))],x.p),B.i,v,B.d,B.e,0,v),B.h,v,v,new A.t(B.y,v,t,u,v,v,B.l),v,v,D.fdA,v,D.b9k,v,v,v)},
a_e(d,e,f){var w=null
return A.a1(A.b3(!1,B.H,!0,A.r(18),A.aG(!1,A.r(18),!0,new A.B(D.b91,A.x(A.a([A.am(d,F.e3,w,w,w,22),A0.fk,A.d(e.toUpperCase(),w,1,B.x,w,w,D.efV,w,w,w)],x.p),B.i,w,B.d,B.F,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.K,0,w,w,w,w,w,B.T),1)},
bkj(d){var w=this,v=null,u=w.ajD(w.p1,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.dmA(w),w.ax),t=d?B.cK:B.fd,s=d?B.uI:B.ys,r=x.p
return A.v(v,new A.aK(B.Q,v,B.Y,B.t,A.a([A1.arX,new A.B(s,d?A.F(A.a([D.bbO,B.ew,new A.a9(520,v,u,v)],r),B.i,v,B.d,B.e,0,v):A.x(A.a([D.enz,B.a_,u],r),B.i,v,B.d,B.e,0,B.j),v)],r),v),B.a0,v,v,new A.t(v,v,v,t,v,B.z3,B.l),v,v,D.fge,v,v,v,v,v)},
ajD(d,e,f,g){var w=null,v=A.r(999),u=A.ai(B.f.j(0.15),1),t=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.v(w,At.ve,B.h,w,w,D.XO,w,40,w,B.dV,w,w,w,40)
return A.v(w,A.d5(w,B.u,!1,w,!0,B.t,w,A.d7(),d,w,w,w,w,w,2,A.en(w,B.jV,w,D.b5A,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.bd(w,w,w,w,A.am(B.cP,B.f.j(0.72),w,w,w,18),w,w,new C.dmB(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,B.l5,!0,B.ag,w,B.b0,w,w,w,w),B.h,w,w,new A.t(Au.qB,w,u,v,w,w,B.l),w,60,D.fiN,w,w,w,w,w)},
amN(d){var w=null
return new A.B(B.cO,A.F(A.a([A.v(w,w,B.h,w,w,new A.t(B.bU,w,w,A.r(999),w,w,B.l),w,20,w,w,w,w,w,4),B.N,A.a1(A.d(d.toUpperCase(),w,1,B.x,w,w,B.UA,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)},
bRE(){var w,v=this,u=null,t=v.gCU(),s=v.c
s.toString
s=A.ad(s,B.X,x.w).w
w=v.amN("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.x(A.a([w,B.z,new A.a9(u,164,A7.h2(!0,180,u,new C.dns(v,t),t.length,u,new A.P(0,0,s,0),B.ep,u,B.a9,new C.dnt(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.j)},
blp(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.FB[B.m.a2(e,8)],i=l.c
i.toString
i=A.ad(i,B.X,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.r(18)
i=i.a.a>=1024?176:148
t=A.r(18)
s=A.ai(j.j(0.42),1)
r=A.a([j.j(0.42),D.aZy,D.aZ3],x.W)
q=A.b8(k,A.am(l.QY(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.r(12)
n=A.ai(j.j(0.45),1)
o=A.v(k,A.am(l.QY(d),j,k,k,k,21),B.h,k,k,new A.t(p,k,n,o,k,k,B.l),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?L.mk:B.d8
m=x.p
return A.b3(!1,B.H,!0,k,A.aG(!1,u,!0,A.v(k,new A.aK(B.Q,k,B.Y,B.t,A.a([q,new A.B(B.bb,A.x(A.a([A.F(A.a([o,B.bJ,A.bd(k,k,k,k,A.am(n,v?F.e3:B.a4,k,k,k,18),k,k,new C.dmC(l,d),k,k,k,p,B.dO)],m),B.i,k,B.d,B.e,0,k),B.bJ,A.d(C.eaG(d.b),k,2,B.x,k,k,D.efn,k,k,k),B.aa,A.d(d.d,k,2,B.x,k,k,N.AY,k,k,k)],m),B.n,k,B.d,B.e,0,B.j),k)],m),k),B.a0,k,k,new A.t(k,k,s,t,I.a9x,new A.aZ(B.aI,B.b2,B.O,r,B.dJ,k),B.l),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.dmD(l,d),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.T)},
bty(){return A.x(A.a([this.amN("Explorar Cat\xe1logo"),B.z,A.d9(new C.dn0(this))],x.p),B.n,null,B.d,B.e,0,B.j)},
Zw(d){return this.bd7(d)},
bd7(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n
var $async$Zw=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.dma(u,d))
t=d.a
s=u.a2J(t)
r=D.GX.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aA()
p=new A.cq(B.aX,t)
o=u.c
o.toString
w=2
return A.b(A.dI(B.L,null,new C.dmb(n,u,s,d,r,q,p),Aa.qp,o,!0,!0,!0,AH.dL,null,null,!1,!0,x.H),$async$Zw)
case 2:p.a4$=t
p.Y$=0
return A.k(null,v)}})
return A.l($async$Zw,v)},
bFj(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.FB[B.m.a2(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.W(0,k),h=J.dw(n.ga3d())
h=h.eo(h,new C.dnb(d))
w=h.gD(h)
h=A.r(16)
v=x.O
u=A.r(16)
t=A.ai(B.d_,1)
s=A.am(n.QY(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.x,m,m,BG.B1,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.x,m,m,U.mY,m,m,m))}s=A.a([new A.a9(44,44,s,m),B.U,A.a1(A.x(q,B.n,m,B.aq,B.e,0,B.j),1)],r)
if(i)s.push(D.dnQ)
r=j?"Remover dos favoritos":"Favoritar"
q=j?L.mk:B.d8
s.push(A.bd(m,m,m,m,A.am(q,j?F.e3:B.a4,m,m,m,18),m,m,new C.dnc(n,d),m,m,m,r,B.dO))
s.push(N.EU)
return A.b3(!1,B.H,!0,h,A.aG(!1,m,!0,A.v(m,A.F(s,B.i,m,B.d,B.e,0,m),B.h,m,AC.KK,new A.t(m,m,t,u,m,m,B.l),m,m,m,m,Ap.N8,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.dnd(n,d),m,m,m,m,m,m,m),B.a0,B.y,0,m,m,m,m,m,B.T)},
aHg(d,e){var w=null,v=D.FB[B.m.a2(e,8)],u=x.p
return A.aG(!1,w,!0,A.v(w,A.F(A.a([A.am(this.QY(d),v,w,w,w,24),B.cd,A.a1(A.x(A.a([A.d(C.eaG(d.b),w,1,B.x,w,w,B2.ex,w,w,w),A.d(d.d,w,1,B.x,w,w,B.bz,w,w,w)],u),B.n,w,B.aq,B.e,0,B.j),1),B.U,A.am(B.c1,B.f.j(0.42),w,w,w,16)],u),B.i,w,B.d,B.e,0,w),B.h,w,B.i7,w,w,w,w,w,AA.a1g,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.dn8(this,d),w,w,w,w,w,w,w)},
bRG(){var w=this.gCU()
return A.x(A.a([this.amN("\xc1reas do Direito"),B.z,A.d9(new C.dnv(this,w))],x.p),B.n,null,B.d,B.e,0,B.j)},
aEX(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.a1c("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.d9(new C.dn3(t,A.bV(d,0,A.cu(t.ch,"count",x.S),A.a2(d).c).bv(0),e))],w)
if(d.length>t.ch){u=A.hi(s,s,s,s,s,s,s,s,s,B.f,s,s,B.jt,s,s,X.oz,s,s,s,s)
B.c.v(v,A.a([B.J,A.fu(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.dn4(t),u)],w))}return A.x(v,B.as,s,B.d,B.e,0,B.j)},
bwC(d){return this.aEX(d,null)},
QY(d){var w,v=E.dD(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.ck
if(B.b.k(v,"civil"))return Ay.rf
if(B.b.k(v,"constitucional"))return B.c8
if(B.b.k(v,"trabalho"))return B.il
if(B.b.k(v,"tribut"))return AE.pm
if(B.b.k(v,"administr"))return B.eg
if(B.b.k(v,"consumidor"))return AB.P3
if(B.b.k(v,"previd"))return B.er
if(B.b.k(v,"ambiental"))return BF.v5
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.ck
w=d.c
if(w==="materias")return B.aU
if(w==="constituicoes")return B.eg
if(w==="leis_penais")return B.ck
if(w==="estatutos")return B.hg
return B.bW},
bmw(d,e,f){var w,v,u=this,t=null,s=D.FB[B.m.a2(e,8)],r=d.a,q=B.c.k(u.w,r),p=u.f.W(0,r),o=A.r(16),n=A.v(t,t,B.h,t,t,new A.t(s.j(0.24),t,A.ai(B.d_,1),D.aIc,t,t,B.l),t,14,t,BE.uC,t,t,t,64),m=A.ai(B.d_,1),l=x.p,k=A.a([A.am(u.QY(d),s,t,t,t,27),B.bJ],l)
if(p){w=A.r(6)
k.push(A.v(t,D.es1,B.h,t,t,new A.t(D.aUI,t,A.ai(I.a_X,1),w,t,t,B.l),t,t,t,t,Bf.NB,t,t,t))}w=q?"Remover dos favoritos":"Salvar nos favoritos"
v=q?L.mk:B.d8
k.push(A.bd(t,t,t,t,A.am(v,q?F.e3:B.a4,t,t,t,18),t,t,new C.dmT(u,d),t,t,t,w,B.dO))
k=A.a([A.F(k,B.i,t,B.d,B.e,0,t),B.bJ,A.d(C.eaG(d.b),t,2,B.x,t,t,D.ed1,t,t,t)],l)
w=d.d
if(w.length!==0)B.c.v(k,A.a([B.cz,A.d(w,t,1,B.x,t,t,N.AY,t,t,t)],l))
return A.b3(!1,B.H,!0,t,A.aG(!1,o,!0,A.x(A.a([n,A.a1(A.v(t,A.x(k,B.n,t,B.d,B.e,0,B.j),B.h,t,t,new A.t(B.y,t,m,D.aHZ,t,t,B.l),t,t,t,t,B.uD,t,t,1/0),1)],l),B.n,t,B.d,B.e,0,B.j),t,!0,t,t,t,t,new A.z("mapas-item-"+r,x.O),t,t,t,t,t,t,new C.dmU(u,f,d),t,t,t,t,t,t,t),B.h,B.K,0,t,t,t,t,t,B.T)},
tO(d){return this.bVD(d)},
bVD(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$tO=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eT(t.gCU(),new C.dnP(s),new C.dnQ(d))
q=E.b5P(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.eW(new A.V(o,new C.dnR(s),A.a2(o).i("V<1>")))}w=5
return A.b(t.xW(r,p),$async$tO)
case 5:w=1
break
case 4:w=B.b.S(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aNc(B.c.eT(t.gCU(),new C.dnS(d),new C.dnT(d)),"tema",d.b,B.b.q(B.c.gam(d.d.split("\xb7")))),$async$tO)
case 8:w=1
break
case 7:w=9
return A.b(t.ZA(d),$async$tO)
case 9:case 1:return A.k(u,v)}})
return A.l($async$tO,v)},
a1d(d,e){var w=null,v=A.r(16),u=x.p
v=A.a([A.v(w,D.buK,B.h,w,w,new A.t(B.y,w,A.ai(B.d_,1),v,w,w,B.l),w,52,w,w,w,w,w,52),B.a8,A.d(d,w,w,w,w,w,A5.AP,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.fu(B.cM,w,e,w)],u))
return new A.B(I.Ny,A.x(v,B.i,w,B.d,B.e,0,B.j),w)},
a1c(d){return this.a1d(d,null)},
BG(d){return this.bcV(d)},
bcV(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.l(new C.dm0(u,d))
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
return A.b(A.af(s,!1).al(A.bn(new C.dm1(u,d,t),new A.fB("/mapas-mentais/"+d,null),x.z)),$async$BG)
case 2:if(u.c!=null)u.l(new C.dm2(u))
return A.k(null,v)}})
return A.l($async$BG,v)},
bFw(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([q.aA2(u[s],e),O.f9],w))
return A.x(v,B.as,null,B.d,B.e,0,B.j)}return q.aEX(C.f8S(q.a2J(q.as),new A.aN(Date.now(),0,!1)),new C.dni(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.a1c(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.J)(r),++s)B.c.v(v,A.a([q.aA2(r[s],e),O.f9],w))
return A.x(v,B.as,null,B.d,B.e,0,B.j)},
aA2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bN
w=J.S(l)
v=C.e2(w.h(l,"label")).length===0?d:C.e2(w.h(l,"label"))
u=C.e2(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.r(16)
s=A.r(16)
r=A.r(16)
q=A.ai(B.d_,1)
p=A.d(v,m,2,B.x,m,m,B.h5,m,m,m)
o=D.GX.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.b3(!1,B.H,!0,w,A.aG(!1,s,!0,A.v(m,A.F(A.a([D.bvm,B.U,A.a1(A.x(A.a([p,B.cz,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,U.mY,m,m,m)],n),B.n,m,B.d,B.e,0,B.j),1),B4.iT],n),B.i,m,B.d,B.e,0,m),B.h,m,m,new A.t(m,m,q,r,m,m,B.l),m,m,m,m,B.bb,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.dmS(this,e,d),m,m,m,m,m,m,m),B.h,B.y,0,m,m,m,m,m,B.T)},
NS(d){return this.bd8(d)},
bd8(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$NS=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bN
s=J.S(j)
r=C.e2(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.e2(s.h(j,"item_key"))
q=t.gaOx()
p=A.eW(new A.V(q,new C.dmc(r),A.a2(q).i("V<1>")))
if(p==null){q=C.e2(s.h(j,"item_label")).length===0?C.e2(s.h(j,"label")):C.e2(s.h(j,"item_label"))
o=C.e2(s.h(j,"categoria")).length===0?"materias":C.e2(s.h(j,"categoria"))
n=C.e2(s.h(j,"area"))
m=C.e2(s.h(j,"slug"))
l=C.e2(s.h(j,"lei_id"))
p=new C.iF(r,q,o,"","Tema jur\xeddico brasileiro: "+C.e2(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.e2(s.h(j,"label"))
o=C.e2(s.h(j,"tema"))
w=5
return A.b(t.y0(k,d,p,q,C.e2(s.h(j,"subtema")),o),$async$NS)
case 5:w=1
break
case 4:w=6
return A.b(t.ZA(p),$async$NS)
case 6:case 1:return A.k(u,v)}})
return A.l($async$NS,v)},
bTr(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.dnF(),f=new C.dnG()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
w.push(new A.ea([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.cj8
w=x.p
v=A.a([D.etZ,B.M,D.ejj,B.aR],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.J)(r),++t){q=new A.ao(18,18)
p=new A.av(B.d_,1,B.D,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ao(14,14)
l=new A.av(o[3].j(0.3),1,B.D,-1)
m=A.v(h,A.am(o[4],o[3],h,h,h,27),B.h,h,h,new A.t(n,h,new A.br(l,l,l,l),new A.aD(m,m,m,m),h,h,B.l),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,T.dN,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.axD,h,h,h)
j=B.C.j(0.32)
i=new A.ao(10,10)
l=new A.av(B.d_,1,B.D,-1)
B.c.v(v,A.a([A.v(h,A.F(A.a([m,B.cd,new A.aQ(1,B.P,A.x(A.a([n,B.dM,k,B7.Im,A.v(h,A.x(A.a([D.eqA,B.aa,A.d(o[2],h,h,h,h,h,D.e4A,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),B.h,h,h,new A.t(j,h,new A.br(l,l,l,l),new A.aD(i,i,i,i),h,h,B.l),h,h,h,h,B.a10,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),h)],w),B.n,h,B.d,B.e,0,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(q,q,q,q),h,h,B.l),h,h,h,h,B.ee,h,h,h),B.a8],w))}return A.aP(new A.b6(B.BP,A.x(v,B.as,h,B.d,B.e,0,B.j),h),h,h,h)},
bUJ(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ad(d,B.X,x.w).w.a.a>=1024?56:16
v=D.GX.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.x,o,o,U.mY,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dV(p.gaHE(),"Voltar",o),B.cd,A.a1(A.x(A.a([s,B.cz,A.d(v==null?n.b:v,o,1,B.x,o,o,T.dN,o,o,o)],u),B.n,o,B.d,B.e,0,B.j),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bU.j(0.18)
r=A.r(7)
q=A.ai(B.bU.j(0.35),1)
v.push(A.v(o,A.d(B.b.q(B.c.gN(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.ebo,o,o,o),B.h,o,o,new A.t(s,o,q,r,o,o,B.l),o,o,o,o,B.nL,o,o,o))}return A.x(A.a([A.v(o,A.aP(new A.b6(D.Xq,A.F(v,B.i,o,B.d,B.e,0,o),o),o,o,o),B.h,o,o,I.KN,o,o,o,o,new A.P(w,12,w,12),o,o,o),A.a1(A.d9(new C.dnO(p,w,n)),1)],u),B.i,o,B.d,B.e,0,B.j)},
bFC(d){var w,v,u,t,s,r,q=this,p=E.dD(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.dD(u[v].a)
u=A.dn(u,p,0)}else u=!0
if(u)o.push(new A.W(v,q.fx[v]))}B.c.bh(o,new C.dnk())
if(o.length===0){o=B.b.q(q.ay).length===0
w=o?"Nenhum t\xf3pico de mapa mental em "+d.b+" ainda. Toque em tentar de novo ou volte para outra mat\xe9ria.":"Nenhum t\xf3pico encontrado para esse termo."
return q.a1d(w,o?new C.dnl(q,d):null)}w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.J)(o),++s){r=o[s]
B.c.v(u,A.a([q.bFq(d,r.b,r.a),B.z],w))}return A.x(u,B.as,null,B.d,B.e,0,B.j)},
bFq(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.Vj(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.W(0,q),n=A.r(18),m=A.r(18),l=A.ai(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.eaP,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.bz,s,s,s)],u)
if(o)B.c.v(v,A.a([B.N,D.ayt],u))
r=A.a1(A.x(A.a([r,A0.fk,A.F(v,B.i,s,B.d,B.e,0,s)],u),B.n,s,B.d,B.e,0,B.j),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?L.mk:B.d8
return A.b3(!1,B.H,!0,s,A.aG(!1,n,!0,A.v(s,A.F(A.a([D.dnW,B.ew,r,A.bd(s,s,s,s,A.am(v,p?F.e3:B.a4,s,s,s,19),s,s,new C.dng(t,q,d,e),s,s,s,w,B.dO),AU.pp],u),B.n,s,B.d,B.e,0,s),B.h,s,s,new A.t(D.aUp,s,l,m,s,s,B.l),s,s,s,s,D.b7F,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.dnh(t,e),s,s,s,s,s,s,s),B.h,B.K,0,s,s,s,s,s,B.T)},
bFA(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.dD(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.dD(s[t].b)
s=A.dn(s,w,0)}else s=!0
if(s)v.push(new A.W(t,m.fy[t]))}if(v.length===0)return m.a1c("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ad(u,B.ak,x.w).w.ax?B.Z:B.Dk
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,V.fa,l,l,l),B.z],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.J)(v),++o){n=v[o]
B.c.v(q,A.a([m.bFp(d,k,n.b,n.a),O.f9],r))}return A.fp(new C.dnj(),A.x(q,B.as,l,B.d,B.e,0,B.j),B.aw,u,new A.z("mapas-subtemas-"+s,x.O),l,new A.aL(0,1,x.Y),x.i)},
bFp(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.Vj(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.r(14),l=A.ai(B.d_,1),k=B.bU.j(0.14),j=A.ai(B.bU.j(0.3),1)
j=A.v(r,A.aP(A.d(""+(g+1),r,r,r,r,r,D.ebN,r,r,r),r,r,r),B.h,r,r,new A.t(k,r,j,r,r,r,B.af),r,29,r,r,r,r,r,29)
q=B.b.q(q)
w=B.b.cD(q,A.U("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.a1(A.d(w.length===0?q:w,r,r,r,r,!0,D.e3U,r,r,r),1)
k=o?"Remover dos favoritos":"Salvar nos favoritos"
v=o?L.mk:B.d8
k=A.bd(r,r,r,r,A.am(v,o?F.e3:B.a4,r,r,r,19),r,r,new C.dne(s,p,d,f,e),r,r,r,k,r)
v=n==null
u=v?R.jl.j(0.18):R.jl
t=v?F.e3:B.f
u=A.c_(u,r,r,r,r,t,r,B.hY,Az.yo,r,r,v?D.Xc:B.A,r,r)
return A.v(r,A.F(A.a([j,B.U,q,k,A.cK(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.dnf(s,d,f,e),u)],x.p),B.i,r,B.d,B.e,0,r),B.h,r,r,new A.t(B.y,r,l,m,r,r,B.l),r,r,r,r,B.uD,r,r,r)},
bfH(d,e,f,g){var w=null,v=new C.dmp(this),u=A.r(999),t=A.ai(B.d_,1)
return A.v(w,A.F(A.a([v.$4("todos",D.bqt,"Todos",g),v.$4("capitulos",B.aU,"Cap\xedtulos",d),v.$4("favoritos",L.mk,"Favoritos",f),v.$4("concluidos",B.d0,"Conclu\xeddos",e)],x.p),B.i,w,B.d,B.e,0,w),B.h,w,w,new A.t(B.y,w,t,u,w,w,B.l),w,w,w,w,B.f3,w,w,w)},
bTn(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.dD(b4.ay),b8=J.bM(b4.go,new C.dnx(b7)),b9=A.I(b8,b8.$ti.i("L.E"))
b8=A.a2(b9).i("V<1>")
w=b8.i("L.E")
v=A.I(new A.V(b9,new C.dny(b4,c0),b8),w)
u=A.I(new A.V(b9,new C.dnz(b4,c0),b8),w)
t=J.bM(b4.go,new C.dnA(b4,c0)).gD(0)
b8=x.N
w=A.as(b8)
for(s=b9.length,r=0;q=b9.length,r<q;b9.length===s||(0,A.J)(b9),++r){q=b9[r].f
if(q.length!==0)w.E(0,q)}p=w.a
switch(b4.cx){case"favoritos":w=v
break
case"concluidos":w=u
break
default:w=b9
break}s=v.length
q=b4.bfH(p,u.length,s,q)
s=J.aq(b4.go)
o=s===0?0:B.k.K(t/s,0,1)
n=x.p
m=A.x(A.a([q,B.z,A.x(A.a([A.F(A.a([D.bw4,B.b_,A.a1(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.fh1,b5,b5,b5,b5,V.fa,b5,b5,b5),1),A.d(""+B.k.a6(o*100)+"%",b5,b5,b5,b5,b5,Ar.Vj,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),B.ai,A.fW(B.f.j(0.08),A.r(999),b5,D.fn2,6,o,D.aCG)],n),B.as,b5,B.d,B.e,0,B.j)],n),B.as,b5,B.d,B.e,0,B.j)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")w="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else w=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.dm(A.x(A.a([m,b4.a1d(w,b8==="todos"&&J.bG(b4.go)&&B.b.q(b4.ay).length===0?new C.dnB(b4,c0):b5)],n),B.as,b5,B.d,B.e,0,B.j),b5)}s=x.S
l=A.bV(w,0,A.cu(b4.CW,"count",s),A.a2(w).c).bv(0)
k=B.c.aN(l,new C.dnC())
q=b4.c
q.toString
q=A.bO(q,B.bq)
j=q==null?b5:q.gbU()
if(j==null)j=B.aM
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.k.a6(c1)+"|"+B.k.aZ(j.b1(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gN(l).b+"|"+B.c.gam(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.k.K(c1-28-48-76,80,1/0)
for(q=l.length,g=x.x,f=x.R,e=x.D,d=0,r=0;r<l.length;l.length===q||(0,A.J)(l),++r){a0=l[r]
a1=A.U("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h6(a0.b,a1,"",0)
a1=b4.c.a0(e)
if(a1==null)a1=B.hS
a3=A.a([new A.bo("Art. "+a2,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.ebc)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bo(" \xb7 "+a4,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.e2t))
a4=b4.c.a0(g).w
a5=j.u(0,B.hP)?new A.la(1):j
a6=new A.n4(new A.bo(b5,a3,b5,B.a3,b5,b5,b5,b5,b5,b5,a1.w),B.ag,a4,a5,b5,b5,b5,b5,B.bE,b5,B.c3)
a6.Fk(h)
a1=a6.b.a.c
if(a1.gbf(a1)>d){a1=a6.b.a.c
d=a1.gbf(a1)}a6.m()}a7=k?5+j.b1(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.u
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.J)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.W(b2,b5))
b1=b2}b0.push(new A.W(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.J)(l),++r)q.push(new A.W(b5,l[r]))
B.c.v(b0,q)}b3=A.K(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.J)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.n(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vP(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vP(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vP(s)+" artigos em "+E.vP(p)+" cap\xedtulos"
break
default:b8=E.vP(s)+" artigos"
break}n=A.a([new G.dm(A.x(A.a([m,B.a8,A.d(b8,b5,b5,b5,b5,b5,V.fa,b5,b5,b5),B.z],n),B.as,b5,B.d,B.e,0,B.j),b5),new A.ry(new A.po(new C.dnD(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.xI(),b5),b5)],n)
if(w.length>l.length){b8=A.hi(b5,b5,b5,b5,b5,b5,b5,b5,b5,F.e3,b5,B.hY,b5,b5,b5,X.oz,b5,b5,b5,b5)
n.push(new G.dm(new A.B(B.jt,A.fu(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.fdC,new C.dnE(b4),b8),b5),b5))}return new C.aIN(n,b5)},
bGe(d,e,f,g){var w,v,u=this,t=null,s=B.b.cD(e.b,A.U("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.Vj(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.f9s(e.c),n=A.r(14),m=A.ai(B.d_,1),l=A.a([A.bB(t,t,t,t,t,t,t,t,t,D.eaq,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bB(t,t,t,t,t,t,t,t,t,D.eeO," \xb7 "+k))
k=x.p
l=A.a([A.eO(A.bB(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.bO(w,B.bq)
w=w==null?t:w.gbU()
w=(w==null?B.aM:w).b1(0,12)
v=o.length===0?t:new A.bK(B.aI,t,t,A.d(o,t,2,B.x,t,t,AL.V8,t,t,t),t)
B.c.v(l,A.a([A0.fk,new A.a9(t,w*1.4*2,v,t)],k))}l=A.a([A.a1(A.x(l,B.n,t,B.d,B.e,0,B.j),1)],k)
k=J.w(u.ga3d(),r)
if((k==null?t:k.b)===!0)l.push(D.dnt)
k=q?"Remover dos favoritos":"Salvar nos favoritos"
w=q?L.mk:B.d8
l.push(A.bd(t,t,t,t,A.am(w,q?F.e3:B.a4,t,t,t,19),t,t,new C.dn9(u,r,d,s,e),t,t,t,k,t))
k=p==null
w=k?R.jl.j(0.18):R.jl
v=k?F.e3:B.f
w=A.c_(w,t,t,t,t,v,t,D.dWj,D.b9x,t,t,k?D.Xc:B.A,t,t)
l.push(new A.a9(76,t,A.cK(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.dna(u,o,p,e,d,s),w),t))
return A.v(t,A.F(l,B.i,t,B.d,B.e,0,t),B.h,t,t,new A.t(B.y,t,m,n,t,t,B.l),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.bb,t,t,t)}}
C.a2N.prototype={
A(d){var w=null
return new A.B(B.bm,A.F(A.a([A.v(w,w,B.h,w,w,D.XO,w,8,w,w,w,w,w,8),B.ah,A.a1(A.d(this.c,w,w,w,w,w,D.ecF,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)}}
C.Mm.prototype={
J(){return new C.ark(A.ix(0,!0,null,null),A.a([],x.o))}}
C.ark.prototype={
gIV(){var w,v=this.e
if(v===$){this.a.toString
w=A.pM()
v=new C.aDU(w)
v=this.e=v}return v},
ga0w(){var w=this.Q
return w==null?this.Q=!1:w},
a1(){this.a7()
this.a_Y()},
a_Y(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a_Y=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(P.rw("resumo_mapas"),$async$a_Y)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dKD(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a_Y,v)},
a_1(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$a_1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.ga0w()
u.l(new C.dKB(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(P.jv("resumo_mapas",t.d,!1,r,null,s),$async$a_1)
case 2:return A.k(null,v)}})
return A.l($async$a_1,v)},
geK(){var w=this.as
return w===$?this.as=B.c.gN(C.b5M(A.a([this.a.c],x.B))):w},
gaAa(){var w,v=this
if(C.e2(v.geK().r.h(0,"central")).length!==0)w=C.e2(v.geK().r.h(0,"central"))
else w=C.e2(v.geK().r.h(0,"raiz")).length!==0?C.e2(v.geK().r.h(0,"raiz")):v.geK().f
return w},
gakv(){var w=this,v=!1
if(w.geK().b==="mapa_mental")if(w.vG("ramos").length!==0)v=B.b.k(w.geK().d,"tema-concurso-de-crimes-")||B.b.k(w.geK().d,"tema-crimes-contra-a-vida-")
return v},
ga_A(){var w=this,v=w.geK().f.length===0?w.geK().e:w.geK().f,u=w.gaAa(),t=w.vG("ramos")
return C.f4P(u,w.geK().d,t,v)},
aEa(){var w,v,u,t=this.vG("ramos").length
if(this.f.length!==t){w=J.ir(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.cg(null,v)
this.f=w}},
aI(d){var w,v,u=this
u.aS(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gN(C.b5M(A.a([v],x.B)));++u.z
u.gIV().i1()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
m(){var w=this;++w.z
w.gIV().m8()
w.d.m()
w.Z()},
vy(d){return this.bqN(d)},
bqN(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$vy=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aM.gVr(),$async$vy)
case 3:s=t.c
if(s==null){w=1
break}r=A.ad(s,B.ak,x.w).w.ax
w=d<0||d>=t.vG("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fl(0,B.ff,r?B.Z:B.p7),$async$vy)
case 8:case 7:w=1
break
case 5:t.aEa()
s=t.f[d]
q=$.aM.b_$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.tF(q,0.14,B.iy,B.ff,r?B.Z:D.b52),$async$vy)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vy,v)},
gakz(){var w=B.c.kv(this.ga_A(),new C.dKW(this))
return w<0?0:w},
zw(d){return this.bVG(d)},
bVG(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zw=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.ga_A()
g=B.c.kv(h,new C.dL_(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.D(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dL0(r,m).$0()
r.c.f1()
w=5
return A.b(r.vy(m),$async$zw)
case 5:if(r.c==null||!J.D(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pM()
l=new C.aDU(k)
l=r.e=l}w=10
return A.b(l.wF(q),$async$zw)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a3(f)
o=A.al(f)
if(r.c!=null&&J.D(i,r.z)){new C.dL1(r).$0()
r.c.f1()
r.c.a0(x.q).f.aQ(D.dY3)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.D(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.fO(Aq.dU,null,n),$async$zw)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.D(i,r.z)){w=1
break}r.l(new C.dL2(r))
w=14
return A.b(r.vy(-1),$async$zw)
case 14:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zw,v)},
Oi(){var w=0,v=A.m(x.H),u,t=this
var $async$Oi=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gIV().i1(),$async$Oi)
case 5:if(t.c==null){w=1
break}t.l(new C.dKC(t))
w=1
break
case 4:w=6
return A.b(t.zw(t.x&&t.r!==-2?t.r:-1),$async$Oi)
case 6:case 1:return A.k(u,v)}})
return A.l($async$Oi,v)},
yM(d){return this.bDn(d)},
bDn(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$yM=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.ga_A()
q=r.length
if(q===0){w=1
break}s=r[B.m.K(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gIV().i1(),$async$yM)
case 5:w=6
return A.b(t.zw(s),$async$yM)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gIV().i1(),$async$yM)
case 7:if(t.c==null){w=1
break}t.l(new C.dKP(t,s))
w=8
return A.b(t.vy(s),$async$yM)
case 8:case 1:return A.k(u,v)}})
return A.l($async$yM,v)},
S4(){var w=0,v=A.m(x.H),u,t=this
var $async$S4=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gIV().i1(),$async$S4)
case 3:if(t.c==null){w=1
break}t.l(new C.dKR(t))
w=4
return A.b(t.vy(-1),$async$S4)
case 4:case 1:return A.k(u,v)}})
return A.l($async$S4,v)},
vG(d){var w,v=this.geK().r.h(0,d)
if(!x.j.b(v))return K.bi
w=J.fx(v,x.f)
w=A.eU(w,new C.dKQ(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.N(w).i("L.E"))
return w},
aOl(d){var w
if(!x.j.b(d))return B.u
w=J.bI(d,C.eaL(),x.N).bK(0,new C.dKZ())
w=A.I(w,w.$ti.i("L.E"))
return w},
aOi(){var w=this,v=A.a([C.b69(w.geK()),w.geK().f,""],x.s)
new C.dKY(v).$1(w.geK().r)
if(w.geK().w.length!==0)v.push("Fonte: "+w.geK().w)
return B.c.a5(v,"\n")},
Qi(d,e){return this.btz(d,e)},
btz(d,e){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Qi=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.b69(s.geK())
q=C.e2(s.geK().r.h(0,"imagem_url")).length!==0?A.nZ(C.e2(s.geK().r.h(0,"imagem_url"))):C.e2c(C.e2(s.geK().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a7b(q,!0),$async$Qi)
case 9:case 7:p=g
k=s.geK().f.length===0?s.geK().e:s.geK().f
o=C.f2Q(s.geK().r,s.geK().w,e,p,r,k)
n=C.f50(s.geK(),e)
k=$.rY()
j=A.a([Be.T3(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hE(0,A8.tJ(A.a([n],x.s),j,J.e3a(n,0,J.aq(n)-4),J.e3a(n,0,J.aq(n)-4))),$async$Qi)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a3(h)
l=A.al(h)
if(d.e!=null)d.a0(x.q).f.aQ(I.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Qi,v)},
PJ(d){return this.bpp(d)},
bpp(d){var w=0,v=A.m(x.H),u=this
var $async$PJ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oa(new A.mP(u.aOi())),$async$PJ)
case 2:if(d.e!=null)d.a0(x.q).f.aQ(D.dY8)
return A.k(null,v)}})
return A.l($async$PJ,v)},
bMo(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gakz()+1:0,p=w.ga_A().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.dKS(w):v
o=n&&o<w.vG("ramos").length?new C.dKT(w):v
n=w.r!==-2?new C.dKU(w):v
return new C.awS(u,t,s,r,q,p,new C.dKV(w),m,o,n,v)},
afz(d,e,f,g,h,i){var w=null,v=A.c_(f,w,w,w,w,g,w,D.TG,N.a1X,w,new A.bl(A.r(999),new A.av(e,1,B.D,-1)),w,w,w)
return S.dd(A.am(h,w,w,w,w,18),w,new A.cM(B.aV,B.v,B.h,A.d(i,w,1,w,w,w,B.lP,w,w,w),w),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pM.h(0,o.geK().b)
if(m==null)m=D.asW
w=A.ad(d,B.X,x.w).w.a.a>=1024?56:16
v=A.r(999)
u=A.ai(B.f.j(0.14),1)
t=A.a([new A.bt(0,B.am,B.C.j(0.45),B.rZ,24)],x.V)
s=x.p
t=A.cp(!0,new A.B(Bj.a1b,new A.bK(B.v,n,1,new A.b6(Aa.qp,A.v(n,A.F(A.a([A.a1(o.gakv()?o.bMo():o.afz(new C.dL3(o,d),D.aX7,D.aU1,D.ZM,B3.mn,"Copiar"),1),B.b_,A.a1(o.afz(new C.dL4(o),D.aTC,D.aVB,D.ZM,AP.mr,"Compartilhar"),1),B.b_,A.a1(o.afz(new C.dL5(o,d,m),D.aWG,D.aXS,B.f,B0.v9,"Exportar PDF"),1)],s),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(B.y,n,u,v,t,n,B.l),n,n,D.fmF,n,B.DY,n,n,n),n),n),n),B.W,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.ae(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.V,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.a1(A.x(A.a([u,A.d(o.geK().f.length===0?o.geK().e:o.geK().f,n,1,B.x,n,n,T.dN,n,n,n)],s),B.n,n,B.d,B.e,0,B.j),1)
r=o.ga0w()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga0w()?Z.bF:B.f
p=A.ig(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dV(new C.dL6(d),"Voltar",n),Aj.wm,u,B.N,A.bd(q,n,n,n,A.am(o.ga0w()?A6.ef:B.d0,n,n,n,n,n),n,D.ffd,o.gbfV(),n,n,p,r,n)],s)
if(o.gakv())B.c.v(u,A.a([B.N,A.bd(B.f,n,n,n,B6.Pm,n,D.ffZ,new C.dL7(o,d),n,n,A.ig(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.bD(n,B.L,A.cp(!0,A.x(A.a([A.v(n,A.aP(new A.b6(Bk.kq,A.F(u,B.i,n,B.d,B.e,0,n),n),n,n,n),B.h,n,n,I.KN,n,n,n,n,new A.P(w,12,w,12),n,n,n),A.a1(A.bu(!0,n,A.a([A.aP(new A.b6(new A.aE(0,1/0,0,1/0),A.x(A.a([o.bGc(d,v[2])],s),B.as,n,B.d,B.e,0,B.j),n),n,n,n)],s),o.d,n,B.W,n,n,B.B,!1),1)],s),B.i,n,B.d,B.e,0,B.j),B.W,!0),t,n,n)},
aEW(d,e,f){if(f===0)return B.ba
return A.d9(new C.dKO(d,f,e))},
bGc(d,e){var w,v,u,t,s,r=this,q=r.gaAa()
r.aEa()
w=new C.dKJ(r,q)
switch(r.geK().b){case"infografico":v=r.vG("cards")
u=A.a2(v).i("V<1>")
t=A.I(new A.V(v,new C.dKG(),u),u.i("L.E"))
return w.$1(A.d9(new C.dKH(r,t,e)))
case"fluxograma":return w.$1(new C.akb(C.e2(r.geK().r.h(0,"entrada")),r.vG("decisoes"),C.e2(r.geK().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vG("grupos")
return w.$1(new C.aPg(C.e2(r.geK().r.h(0,"raiz")),s.length,e,r.gbwA(),new C.dKI(r,s,e),null))
default:return w.$1(B.ba)}},
aD4(d,e,f){if(A.ad(d,B.ak,x.w).w.ax)return f
return A.fp(new C.dKN(),f,B.aw,A.cI(0,0,380+B.m.a2(e,6)*70,0,0),null,null,new A.aL(0,1,x.Y),x.i)},
bGg(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.r(14),s=A.r(14),r=A.ai(D.d2,1.2),q=A.v(B.v,A.d(""+e,v,v,v,v,v,D.edR,v,v,v),B.h,v,v,H.tX,v,24,v,v,v,v,v,24),p=A.r(8),o=x.p
p=A.a([A.F(A.a([q,B.ah,new A.bR(1,B.ap,A.v(v,A.d(f,v,v,v,v,v,Bw.Ji,v,v,v),B.h,v,v,new A.t(D.de,v,v,p,v,v,B.l),v,v,v,v,B.fh,v,v,v),v)],o),B.n,v,B.d,B.e,0,v)],o)
q=x.N
w=x.z
if(C.Vr(A.a6(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.a_,A.d(C.Vr(A.a6(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e4V,v,v,v)],o))
p.push(B.ai)
p.push(A.d(C.e0G(A.a6(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.ebn,v,v,v))
p.push(B.a_)
q=g.length
w=q===1?"item":"itens"
p.push(A.F(A.a([new C.a0Y(u,D.d2,v),B.bC,A.a1(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.ayd,v,v,v),1),D.a4q],o),B.i,v,B.d,B.e,0,v))
return this.aD4(d,u,A.b3(!1,B.H,!0,v,A.aG(!1,t,!0,A.v(v,A.x(p,B.n,v,B.d,B.e,0,B.j),B.h,v,v,new A.t(B.f,v,r,s,v,v,B.l),v,v,v,v,Ae.pc,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dKX(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.T))},
agQ(d,e,f,g,h,i,j){var w=null
A.dI(B.K,w,new C.dKM(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
br7(d,e,f,g,h){return this.agQ(d,e,f,g,h,"","")},
bmu(d,e,f,g,h,i){var w,v=null,u=A.r(14),t=A.r(14),s=A.ai(D.d2,1.2),r=A.v(v,v,B.h,D.d2,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.v(B.v,A.d(""+e,v,v,v,v,v,D.e96,v,v,v),B.h,v,v,H.tX,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.U,A.a1(A.d(i,v,v,v,v,v,D.eet,v,v,v),1)],q))
p=A.F(p,B.n,v,B.d,B.e,0,v)
w=A.r(8)
return this.aD4(d,e-1,A.b3(!1,B.H,!0,v,A.aG(!1,u,!0,A.v(v,A.x(A.a([r,new A.B(Ae.pc,A.x(A.a([p,B.z,A.v(v,A.d(f,v,v,v,v,v,Bx.V4,v,v,v),B.h,v,v,new A.t(D.de,v,v,w,v,v,B.l),v,v,v,v,AY.kJ,v,v,v),O.f9,A.d(g,v,v,v,v,v,D.ee0,v,v,v)],q),B.n,v,B.d,B.e,0,B.j),v)],q),B.n,v,B.d,B.e,0,B.j),B.a0,v,v,new A.t(B.f,v,s,t,v,v,B.l),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dKE(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.T))}}
C.arP.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.atH.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.atO.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.aGT.prototype={
i6(d){if(!(d.b instanceof A.tL))d.b=new A.tL(null,null,B.G)},
a7q(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bGw(d)
switch(x.r.a(A.ay.prototype.gap.call(r)).b.a){case 0:v=d.b
v.toString
u=A.N(r).i("bL.1")
t=u.a(v).eE$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).eE$}return s-w
case 1:v=d.b
v.toString
u=A.N(r).i("bL.1")
t=u.a(v).bb$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).bb$}return s-w}},
bGw(d){var w,v,u,t=this
switch(x.r.a(A.ay.prototype.gap.call(d)).b.a){case 0:w=t.aL$
for(v=A.N(t).i("bL.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).bb$}return 0
case 1:w=t.e0$
for(v=A.N(t).i("bL.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).eE$}return 0}},
KB(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.xB(w.a(A.ay.prototype.gap.call(d)).a,w.a(A.ay.prototype.gap.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cA(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.ay.prototype.gap.call(a4)).f,a8=a6.a(A.ay.prototype.gap.call(a4)).z,a9=a6.a(A.ay.prototype.gap.call(a4)).Q
switch(a6.a(A.ay.prototype.gap.call(a4)).b.a){case 0:w=new A.W(a4.aL$,a4.gu0())
break
case 1:w=new A.W(a4.e0$,a4.gws())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.y(A.aX("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.zN(a6.a(A.ay.prototype.gap.call(a4)),0,q)
m=Math.max(0,a6.a(A.ay.prototype.gap.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.ay.prototype.gap.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.ay.prototype.gap.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.dA(t.c4i(l,j,q+a6.a(A.ay.prototype.gap.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.ql(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dS(a6.a(A.ay.prototype.gap.call(a4)).a).a){case 1:j=new A.q(0,e)
break
case 0:j=new A.q(e,0)
break
default:j=a5}t.a=j
q+=g.a
p+=g.d
o+=g.e
a7=Math.max(e+g.c,a7)
t=g.z
if(t!==0){a9=a9-t-k
if(Math.abs(a9)<1e-10)a9=0
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.ay.prototype.gap.call(a4)).d)
if(a7>d){a6.a(A.ay.prototype.gap.call(a4))
a0=a7-d
r=a4.aL$
for(t=A.N(a4).i("bL.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dS(a6.a(A.ay.prototype.gap.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dS(a6.a(A.ay.prototype.gap.call(a4)).a).a){case 1:j=new A.q(0,i.a.b-a0)
break
case 0:j=new A.q(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).bb$}a7=d}a1=a4.E8(a6.a(A.ay.prototype.gap.call(a4)),Math.min(a6.a(A.ay.prototype.gap.call(a4)).d,0),q)
a2=A.aF(a7,0,a6.a(A.ay.prototype.gap.call(a4)).r)
a4.dy=A.ql(a1,q>a6.a(A.ay.prototype.gap.call(a4)).r||a6.a(A.ay.prototype.gap.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.xB(a6.a(A.ay.prototype.gap.call(a4)).a,a6.a(A.ay.prototype.gap.call(a4)).b)
A:{if(B.h8===a3){j=new A.q(0,a2-t.a.b-r.dy.c)
break A}if(B.hO===a3){j=new A.q(a2-t.a.a-r.dy.c,0)
break A}if(B.l9===a3||B.fI===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
ag(d,e){var w,v,u,t,s,r=this.e0$
for(w=A.N(this).i("bL.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.f2(r,new A.q(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).eE$}},
fE(d,e){var w=d.b
w.toString
x.g.a(w).a6U(e)},
W1(d,e,f){var w,v,u,t,s=this.aL$
for(w=A.N(this).i("bL.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.KB(s)
if(d.aQQ(0,e,s.gaVm(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).bb$}return!1},
ld(d){var w,v,u=this.aL$
for(w=A.N(this).i("bL.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).bb$}}}
C.aYi.prototype={
bk(d){var w,v,u
this.fL(d)
w=this.aL$
for(v=x.y;w!=null;){w.bk(d)
u=w.b
u.toString
w=v.a(u).bb$}},
be(d){var w,v,u
this.fB(0)
w=this.aL$
for(v=x.y;w!=null;){w.be(0)
u=w.b
u.toString
w=v.a(u).bb$}}}
C.aCh.prototype={
bB(d){var w=new C.al_(!0,this.e,null,new A.d1(),A.bT())
w.bA()
w.sc8(null)
return w},
bM(d,e){var w
x.cQ.a(e)
e.sue(0,!0)
w=this.e
if(!w.u(0,e.aD)){e.aD=w
e.ar6()}}}
C.al_.prototype={
sue(d,e){return},
gmI(){var w=this.R$
return w!=null},
gjo(){var w=this.R$
return w!=null},
G0(d){var w=d==null?A.egQ(null):d
w.sW5(this.aD)
return w}}
C.aIN.prototype={
eQ(d){return new C.b_5(A.jF(null,null,x.h),this,B.e0)},
bB(d){var w=new C.aGT(0,null,null,A.bT())
w.bA()
return w}}
C.b_5.prototype={}
var z=a.updateTypes(["C(iF)","C(t_)","C(j8)","c(T?)","~()","iF()","c(iF)","Mm(A)","aa<~>()","O<j8>(@)","O<t_>(@)","C(Ie)","p(iF)","p(iF,iF)","aa<O<t_>>()","EB(X<c,@>)","C(EB)","aa<O<j8>>()","c(j8)","aa<j8?>()","aa<~>(iF)","O<lL>(@)","O<iF>(@)","O<j8>(O<O<j8>>)","C(b2<c,fF>)","C(pv)","~(iF)","IB(A,aE)","p(+(p,pv),+(p,pv))","h({colunas!p,construir!h(A,p),total!p})","C(X<c,@>)","j8(X<c,@>)","aa<j8>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})"])
C.dPG.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:47}
C.dRz.prototype={
$1(d){return d.length!==0},
$S:1}
C.dT1.prototype={
$1(d){return J.D(J.w(d,"aprofundamento"),!0)},
$S:16}
C.dT2.prototype={
$1(d){return C.Va(J.w(d,"titulo"))},
$S:73}
C.dT3.prototype={
$1(d){return d.length!==0},
$S:1}
C.dT4.prototype={
$1(d){return!C.e8z(d)},
$S:16}
C.dT5.prototype={
$1(d){return C.Va(J.w(d,"titulo"))},
$S:73}
C.dT6.prototype={
$1(d){return d.length!==0},
$S:1}
C.dT7.prototype={
$1(d){return!C.e8z(d)},
$S:16}
C.dT8.prototype={
$1(d){var w=A.U("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a5(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dT9.prototype={
$1(d){var w=A.U("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.q(A.a5(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dR9.prototype={
$2(d,e){return B.m.a2(d*17+e,1000003)},
$S:43}
C.dO5.prototype={
$1(d){return d.length!==0},
$S:1}
C.dZE.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dZF.prototype={
$1(d){return d.length!==0},
$S:1}
C.dZG.prototype={
$1(d){return d.length!==0},
$S:1}
C.dZH.prototype={
$1(d){return d.length!==0},
$S:1}
C.dVt.prototype={
$1(d){var w=D.d2n.h(0,d)
return w==null?d:w},
$S:7}
C.dQF.prototype={
$1(d){var w=d.length
return w>3&&B.b.cS(d,"s")?B.b.a_(d,0,w-1):d},
$S:7}
C.dQE.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.dYX.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a4D(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.ct([r,e,f,t?g:0]))}},
$S:1543}
C.dZ3.prototype={
$1(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
$S:104}
C.dYZ.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return K.bi
w=J.fx(v,x.f)
w=A.eU(w,new C.dZ_(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.N(w).i("L.E"))
return w},
$S:632}
C.dZ_.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:47}
C.dZ1.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bI(d,this.a,x.N).bK(0,new C.dZ2())
w=A.I(w,w.$ti.i("L.E"))}else w=B.u
return w},
$S:365}
C.dZ2.prototype={
$1(d){return d.length!==0},
$S:1}
C.dZ0.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.S(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:244}
C.dYY.prototype={
$1(d){var w=A.U("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dXw.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dXx.prototype={
$1(d){return this.a.E(0,B.fz.bL(d))},
$S:2}
C.dOL.prototype={
$1(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
$S:104}
C.dOB.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fx(v,x.f)
w=A.eU(w,new C.dOC(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.N(w).i("L.E"))}else w=A.a([],x.t)
return w},
$S:632}
C.dOC.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:47}
C.dOv.prototype={
$1(d){var w=A.U("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dOD.prototype={
$1(d){return B.k.aZ(d,1)},
$S:133}
C.dOJ.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eV8(d)+") Tj ET"},
$S:1545}
C.dOG.prototype={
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
$S:1546}
C.dOu.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1547}
C.dOs.prototype={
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
$S:198}
C.dOH.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n="0.02 0.16 0.37",m=f.length
if(m===0)return
w=m>1?11:9
v=w*2
u=B.m.K(m*7+14,v,92)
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
$S:1548}
C.dOI.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1549}
C.dOA.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1550}
C.dOt.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dOF.prototype={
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
$S:1551}
C.dOE.prototype={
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
$S:198}
C.dOq.prototype={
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
$S:198}
C.dOw.prototype={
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
$S:1552}
C.dOo.prototype={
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
$S:198}
C.dOr.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.ez("")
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
$S:1553}
C.dOK.prototype={
$1(d){return d===0?399:483},
$S:141}
C.dOy.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.bI(v,this.a,x.N).bK(0,new C.dOz())
w=A.I(w,w.$ti.i("L.E"))}else w=A.a([],x.s)
return w},
$S:1554}
C.dOz.prototype={
$1(d){return d.length!==0},
$S:1}
C.dOp.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t)u+=C.a4D("- "+w[t],56).length
w=this.b
v=J.S(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a4D(s,58).length
p=C.Vr(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a4D(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:633}
C.dOx.prototype={
$1(d){return this.a.E(0,B.fz.bL(d))},
$S:2}
C.c45.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.e()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.r(999)
t=A.a([new A.bt(0,B.am,H.jk.j(o.a.d?0.32:0.18),B.mO,12)],x.V)
s=A.r(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ae(p,p,D.de,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.V,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.v(p,A.dO(s,new A.aK(B.v,p,B.Y,B.t,A.a([new A.B(new A.P(o,0,o,0),A.F(A.a([r,Ac.j2,A.am(B.EN,D.de,p,p,p,n?17:15)],q),B.i,p,B.d,B.F,0,p),p),A.b8(-12,A.lC(B.v,0.32,A.v(p,p,B.h,p,p,new A.t(p,p,p,p,p,new A.aZ(B.a2,B.aE,B.O,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.l),p,p,p,p,p,p,p,34),p),p,p,-56+w*190,p,-12,p)],q),p),B.a0,p),B.h,p,p,new A.t(p,p,p,u,t,D.c3i,B.l),p,v,p,p,p,p,p,p)},
$S:254}
C.dHg.prototype={
$2(d,e){return A.d9(new C.dHf(this.a))},
$S:263}
C.dHf.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.cvU[u].a
s=t[0]
r=t[1]
q=t[2]
p=t[3]
o=t[4]
t=v.d
t===$&&A.e()
t=t.x
t===$&&A.e()
n=B.k.a2(t+q,1)
if(n<0.18)m=n/0.18
else m=n>0.82?(1-n)/0.18:1
t=n<0.5?n:1-n
l=o.j(0.05+0.14*m)
l=A.d(s,k,1,k,k,!1,new A.u(!0,l,k,k,k,k,p,B.V,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dz(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.nO(A.agQ(-0.06+n*0.12),k,B.v,!0,k,l,k),k))}return new A.aK(B.Q,k,B.Y,B.t,i,k)},
$S:95}
C.e0H.prototype={
$1(d){return d.length!==0},
$S:1}
C.dIU.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=B.m.a2(r.a.c,8),p=r.d
p===$&&A.e()
p=p.x
p===$&&A.e()
w=B.k.K((p-q*0.035)/0.72,0,1)
v=B.k.a2(w*4,1)
if(w<=0||w>=1)u=0
else u=w<0.85?1:(1-w)/0.15
if(v<0.34){q=v/0.34
t=q<0.5?q*2:(1-q)*2}else t=0
r=r.a.d
return new A.aK(B.v,s,B.Y,B.t,A.a([A.cN(0,A.cB(s,s,s,new C.aUF(v,u,r,this.b,s),B.ay),s,0,0,0),A.f_(A.eP(B.v,A.am(Bq.OK,r,s,s,s,19),s,1-0.12*t,s,s),new A.q(0,1.6*t))],x.p),s)},
$S:54}
C.dTb.prototype={
$0(){return A.K(x.N,x.P)},
$S:634}
C.dTa.prototype={
$0(){return A.K(x.N,x.P)},
$S:634}
C.dUA.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.dUB.prototype={
$1(d){return d.length!==0},
$S:1}
C.e_a.prototype={
$1(d){var w,v=A.U('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a5(d,v," ")
w=A.U("\\s+",!0,!1,!1,!1)
v=A.a5(v,w," ")
w=A.U("\\s+-\\s+",!0,!1,!1,!1)
v=A.a5(v,w," - ")
w=A.U("( - )+",!0,!1,!1,!1)
v=B.b.q(A.a5(v,w," - "))
w=A.U("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a5(v,w,"")},
$S:7}
C.e0N.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.e0O.prototype={
$1(d){return d.length!==0},
$S:1}
C.dTq.prototype={
$1(d){return d.a>=this.a},
$S:1557}
C.dTr.prototype={
$1(d){return d.b},
$S:1558}
C.dWI.prototype={
$1(d){return B.b.k(E.dD(d.b+" "+d.d),this.a)},
$S:z+0}
C.e1Q.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a2((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+12}
C.e1P.prototype={
$2(d,e){var w=this.a
return J.qN(w.$1(d),w.$1(e))},
$S:z+13}
C.dUZ.prototype={
$1(d){return E.dD(d.b)},
$S:z+6}
C.dV_.prototype={
$1(d){return E.dD(d.r)},
$S:z+6}
C.dUK.prototype={
$0(){return C.b4T(this.a)},
$S:z+14}
C.e_q.prototype={
$1(d){return d.toUpperCase()},
$S:7}
C.e2k.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbE(w)}else w=!1
return w},
$S:z+2}
C.dVe.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbE(w)}else w=!1
return w},
$S:z+2}
C.cbt.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.r(12),t=this.a
return A.x(A.a([A.aP(A.v(w,A.d(t.c,w,w,w,w,w,Bv.J0,B.I,w,w),B.h,w,D.aJ1,new A.t(D.d2,w,w,u,w,w,B.l),w,w,w,w,By.jw,w,w,w),w,w,w),new A.a9(w,46,A.cB(w,w,w,new C.b2k(t.e,v,w),B.ay),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.as,w,B.d,B.e,0,B.j)},
$S:105}
C.dJC.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.an(0,d).gdw()
if(n===0)return
w=e.an(0,d).fA(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bQ(new A.q(s+u*p,r+t*p),new A.q(s+u*o,r+t*o),q)
p+=9}},
$S:1559}
C.chL.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.qk(x.w)
w=w==null?null:w.w.ax
A.tF(v,0.06,B.iy,B.ff,w===!0?B.Z:A3.me)},
$S:4}
C.chM.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.chN.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.chQ.prototype={
$2(d,e){var w=x.dJ
return new A.dK(e,!1,A.hd(d,new A.b_(e,new A.aL(D.dka,B.G,w),w.i("b_<bp.T>")),null,!0),null)},
$S:67}
C.chO.prototype={
$0(){return this.a.aHD(!0)},
$S:0}
C.chP.prototype={
$0(){return this.a.aHD(!1)},
$S:0}
C.cua.prototype={
$1(d){return d.length!==0},
$S:1}
C.cud.prototype={
$2(d,e){var w=null
return A.F(A.a([A.am(d,D.d2,w,w,w,15),Ac.j2,A.d(e,w,1,w,w,!1,D.eeK,w,w,w)],x.p),B.i,w,B.d,B.F,0,w)},
$S:317}
C.cuc.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cub.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cu9.prototype={
$3(d,e,f){return A.fj(A.f_(f,new A.q(0,16*(1-e))),null,e)},
$S:86}
C.cue.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.r(6)
r=this.a
s=A.v(b5,A.d(r.y,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.V,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.t(D.de,b5,b5,s,b5,b5,B.l),b5,b5,b5,b5,B.fS,b5,b5,b5)
q=B.k.K(b7-(b8?60:36),120,1e4)
p=A.r(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=new A.cM(B.aV,B.a2,B.h,A.d(v,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),b5)
n=x.p
p=A.a([A.v(b5,o,B.h,b5,new A.aE(0,q,0,1/0),new A.t(D.d2,b5,b5,p,b5,b5,B.l),b5,b5,b5,b5,AN.a1x,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.dM,new A.B(Ab.DV,A.d(A.bV(w,1,b5,A.a2(w).c).a5(0," \xb7 "),b5,b5,b5,b5,b5,D.e6A,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bAa)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d2:D.de
j.push(A.d(i,b5,b5,b5,b5,b5,new A.u(!0,h,b5,b5,b5,b5,12.5,B.q,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(Ab.DV,A.b4(b5,b5,b5,A.cH(B.aH,m,B.fo,b5,2,2),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.r(24)
m=A.ai(D.d2.j(0.34),1.2)
l=A.a([new A.bt(0,B.am,D.de.j(0.16),B.hI,26)],x.V)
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
break}i=A.r(17)
if(C.e2c(w)!=null){h=C.e2c(w)
h.toString
h=new A.oj(h,B.cT,B.v,960,B.jy,b5,b5,A.v(B.v,D.a4T,B.h,b5,b5,b5,b5,b5,D.aA9,b5,b5,b5,b5,b5),D.fiU)}else h=A.v(B.v,D.a4T,B.h,b5,b5,b5,b5,b5,D.aA9,b5,b5,b5,b5,b5)
h=A.dO(i,new Bz.jj(1.3333333333333333,new A.fr(B.f,!0,h,b5),b5),B.a0,b5)
i=A.r(999)
g=A.ai(D.de,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.amE.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.by,new A.bK(B.v,b5,b5,new A.b6(new A.aE(0,q,0,1/0),A.v(b5,A.b4(b5,b5,b5,A.x(A.a([h,new A.B(H.a1Z,A.F(A.a([D.byG,B.iz,D.bac,B.ah,A.v(B.v,A.d(w,b5,b5,b5,b5,b5,D.axu,b5,b5,b5),B.h,b5,D.aJJ,new A.t(H.jk,b5,g,i,b5,b5,B.l),b5,b5,D.ffU,b5,D.b9j,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),B.as,b5,B.d,B.e,0,B.j),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),B.h,b5,b5,new A.t(B.f,b5,m,o,l,b5,B.l),b5,b5,D.feX,b5,B.dV,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bK(B.a2,b5,b5,new A.cM(B.aV,B.a2,B.h,s,b5),b5),B.by,A.x(p,B.as,b5,B.d,B.e,0,B.j),B.cS],n)
s=r.z
q=s instanceof A.a9
if(q){p=r.f
B.c.v(w,A.a([r.bPQ(p.length,C.f9o(A.a6(["ramos",p],x.N,x.z))),B.by],n))}if(!q)w.push(s)
else{s=A.b8(14,A.cB(b5,b5,b5,new C.aQi(b5),B.ay),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aR)
a0=k+1
a1=new A.aK(B.Q,b5,B.Y,B.h,A.a([new A.B(H.a1T,r.bsA(m,k,r.bGf(m,k)),b5),new A.dz(0,8,b5,b5,b5,b5,A.F(A.a([A.v(B.v,A.d(""+a0,b5,b5,b5,b5,b5,D.axu,b5,b5,b5),B.h,b5,b5,H.tX,b5,22,b5,b5,b5,b5,b5,22),new A.lP(new C.aZF(b5),b5,H.auN,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ad(m,B.ak,o).w.ax
if(a3)a1=new C.aCh(new A.Xz(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.Z:A3.me
a5=a3?0.34:1
a6=a4?B.Z:A9.fQ
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.Z:A9.fQ
b0=a3?B.kt:B.K
b1=new A.ao(16,16)
if(a2){b2=new A.av(D.aVs,3,B.D,-1)
b3=new A.br(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c7p:b5
a7.push(new A.dz(0,0,0,0,b5,b5,new A.dL(!0,A.i2(b5,b5,B.h,b5,B.ac,new A.t(b0,b5,b3,new A.aD(b1,b1,b1,b1),b4,b5,B.l),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hh(new A.W_(new A.VY(new A.aK(B.Q,b5,B.Y,B.h,a7,b5),a5,B.aw,a6,b5,b5),g,B.a2,B.aw,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aK(B.Q,b5,B.Y,B.t,A.a([s,A.x(q,B.as,b5,B.d,B.e,0,B.j)],n),b5))}return A.v(b5,A.x(w,B.as,b5,B.d,B.e,0,B.j),B.h,b5,b5,D.aKQ,b5,b5,D.fmC,b5,new A.P(u,20,t,24),b5,b5,1/0)},
$S:214}
C.dQr.prototype={
$2(d,e){return new A.b2(J.a0(d),e,x.e1)},
$S:230}
C.dUY.prototype={
b_O(d,e,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a3(d).aB(0,"chave, metadados").ab("user_id",g.a).cl(0,e,!1).bH(500).aH(0,B.fg),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dB(q,x.P),l=A.N(g),g=new A.b9(g,g.gD(g),l.i("b9<b7.E>")),l=l.i("b7.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.q(J.a0(j))
n=i==null?"":i
if(J.aq(n)===0)continue
J.bf(p,n)
m=C.epQ(J.w(o,"metadados"))
if(m.a!==0)k.n(0,n,m)}g=r.a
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$3,v)},
$3(d,e,f){return this.b_O(d,e,f)},
$S:1560}
C.dUW.prototype={
$0(){var w=0,v=A.m(x.d),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.i(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a3("mapas_sugeridos").aB(0,"chave, titulo, subtitulo, categoria, metadados").ab("ativo",!0).cl(0,"ordem",!0).bH(60).aH(0,B.fg),$async$$0)
case 6:r=a0
for(n=J.dB(r,x.P),m=A.N(n),n=new A.b9(n,n.gD(n),m.i("b9<b7.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("b7.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.q(J.a0(h))
p=g==null?"":g
if(J.aq(p)===0)continue
l.push(p)
o=A.K(j,i)
h=J.w(q,"titulo")
h=h==null?null:B.b.q(J.a0(h))
if(h==null)h=""
J.bv(o,"label",h)
h=J.w(q,"categoria")
h=h==null?null:B.b.q(J.a0(h))
if(h==null)h=""
J.bv(o,"categoria",h)
J.em(o,C.epQ(J.w(q,"metadados")))
k.n(0,p,o)}u=1
w=5
break
case 3:u=2
e=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:28}
C.dUX.prototype={
$0(){var w=0,v=A.m(x.d),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a3("mapas_sobre").aB(0,"titulo, descricao, quando_usar, cor, icone").ab("ativo",!0).cl(0,"ordem",!0).bH(20).aH(0,B.fg),$async$$0)
case 6:r=e
q=J.dB(r,x.P)
q=new A.ab(q,new C.dUU(),A.N(q).i("ab<b7.E,EB>")).bK(0,new C.dUV())
p=A.I(q,q.$ti.i("L.E"))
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
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:28}
C.dUU.prototype={
$1(d){var w=J.S(d)
return new C.EB(C.e2(w.h(d,"titulo")),C.e2(w.h(d,"descricao")),C.e2(w.h(d,"quando_usar")),C.e2(w.h(d,"cor")),C.e2(w.h(d,"icone")))},
$S:z+15}
C.dUV.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
C.dVf.prototype={
$0(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a4U("","",2e4),$async$$0)
case 7:r=e
q=C.ebI(r)
if(J.aq(q)===0)$.dQR=null
w=8
return A.b(C.b5N(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.dQR=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+17}
C.dVQ.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbE(w)}return w},
$S:z+2}
C.dVR.prototype={
$1(d){return d.d},
$S:z+18}
C.dQi.prototype={
$1(d){return A.bX(d,x.N,x.z)},
$S:47}
C.dQj.prototype={
$1(d){var w=C.eti(d)
w=w==null?null:w.h(0,"item_key")
return J.D(w,this.a)},
$S:16}
C.dN6.prototype={
$1(d){var w=d.r
return w.gbE(w)},
$S:z+2}
C.dV2.prototype={
$0(){var w=0,v=A.m(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.b4U(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.eoj.I(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+19}
C.dSs.prototype={
$1(d){return new C.Mm(this.a,null)},
$S:z+7}
C.dn6.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dmJ.prototype={
$1(d){return Ah.FV},
$S:z+21}
C.dmK.prototype={
$1(d){return D.ad7},
$S:z+22}
C.dmL.prototype={
$1(d){return D.FY},
$S:z+9}
C.dmM.prototype={
$1(d){return D.FY},
$S:z+9}
C.dmN.prototype={
$1(d){var w=J.S(d),v=A.I(w.h(d,0),x.m),u=v
J.em(u,w.h(d,1))
return u},
$S:z+23}
C.dmO.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.S(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.K(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.J)(q),++t){v=q[t]
J.bv(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.J)(q),++t){u=q[t]
J.bv(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.f0N(q)
w=r.id=!1
r.ok=(J.bG(r.d)?J.bG(r.e):w)?y.f:null},
$S:0}
C.dmP.prototype={
$0(){var w=this.a
w.id=!1
w.ok=y.f},
$S:0}
C.dmQ.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.dmR.prototype={
$1(d){return D.vz},
$S:z+10}
C.dmF.prototype={
$0(){return this.a.k4=this.b.a},
$S:0}
C.dmG.prototype={
$0(){return this.a.k4=!1},
$S:0}
C.dn7.prototype={
$1(d){return d.length!==0},
$S:1}
C.dmH.prototype={
$2(d,e){var w=J.a0(d),v=x.N,u=x.z
v=x.f.b(e)?J.cL(e,v,u):A.K(v,u)
return new A.b2(w,v,x.aw)},
$S:1561}
C.dmI.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.cw(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.dw(q),q=q.gU(q);q.t();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.I(u,A.N(u).c)
r.w=q
q=A.cw(w.b,v)
q.v(0,s.r)
q=A.k8(q,60,A.N(q).c)
q=A.I(q,A.N(q).i("L.E"))
r.x=q
q=A.ci(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.dmu.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.V(v,new C.dms(t),A.a2(v).i("V<1>")))
t=w}else{w=u.w
v=A.a2(w).i("V<1>")
t=A.I(new A.V(w,new C.dmt(t),v),v.i("L.E"))}u.w=t},
$S:0}
C.dms.prototype={
$1(d){return d!==this.a},
$S:1}
C.dmt.prototype={
$1(d){return d!==this.a},
$S:1}
C.dnn.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.V(t,new C.dnm(v),A.a2(t).i("V<1>")))
w.x=A.bV(u,0,A.cu(60,"count",x.S),x.N).bv(0)},
$S:0}
C.dnm.prototype={
$1(d){return d!==this.a},
$S:1}
C.dmd.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.FW
w.fy=D.zf
if(u==="materias")v=D.vz
else{u=v.r
v=$.e8b.h(0,u.length!==0?u:v.a)
if(v==null)v=D.vz}w.go=v
w.k1=B.c.gae(v)
w.at="todos"},
$S:0}
C.dme.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dmf.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.dmg.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dmh.prototype={
$1(d){return D.vz},
$S:z+10}
C.dmi.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.dmj.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dmk.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.dml.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.ag(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bf(p,new M.Cg(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.dmm.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dnU.prototype={
$0(){var w=this.a
w.fr=null
w.fy=D.zf
w.k1=!1
w.ay=""},
$S:0}
C.dnV.prototype={
$0(){var w=this.a
w.dy=null
w.fx=D.FW
w.fy=D.zf
w.k1=!1
w.ay=""},
$S:0}
C.dnW.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.dnH.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.dnI.prototype={
$0(){var w=this.a,v=A.ci(w.f,x.N,x.m),u=this.b,t=u.d
J.bv(v,t,u)
J.bv(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.dnJ.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.dmn.prototype={
$1(d){return new C.Mm(this.a,null)},
$S:z+7}
C.dmo.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dmW.prototype={
$1(d){return d.a==="mapa_mental"},
$S:635}
C.dmX.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:635}
C.dmY.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aP(A.v(q,q,B.h,q,q,new A.t(B.f.j(0.18),q,q,A.r(999),q,q,B.l),q,6,q,q,q,q,q,48),q,q,q),B.J,A.F(A.a([D.bb_,A.bd(q,q,q,q,B5.EW,q,q,new C.dmV(d),q,q,q,"Fechar",q)],p),B.i,q,B.d,B.e,0,q),B.a8,o.aA_(d,n,0,!0,m.k(0,n.a)),B.J,D.epl,B.a_],p)
for(w=A.h1(r.d,0,x.dr),v=J.ag(w.a),w=w.b,u=new A.fP(v,w);u.t();){t=u.c
t=t>=0?new A.W(w+t,v.gC(v)):A.az(A.de())
s=t.b
B.c.v(n,A.a([o.aA_(d,s,t.a+1,!1,m.k(0,s.a)),B.a_],p))}return A.cp(!0,A.v(q,A.dp(A.x(n,B.as,q,B.d,B.e,0,B.j),q,B.E,q,q,q,q,!1,B.B),B.h,q,q,D.aKU,q,q,q,B.f4,BD.DT,q,q,q),B.W,!1)},
$S:51}
C.dmV.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dmE.prototype={
$0(){A.af(this.a,!1).aK(this.b.a)
return null},
$S:0}
C.dnp.prototype={
$1(d){var w=null
return A.cp(!0,A.v(w,A.x(A.a([A.v(w,D.byj,B.h,w,w,new A.t(B.bU.j(0.16),w,A.ai(B.bU.j(0.4),1),w,w,w,B.af),w,58,w,w,w,w,w,58),B.a8,D.ewu,B.M,D.enX,B.by,A.cK(AJ.ayC,w,new C.dno(d),A.c_(B.bU,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.i,w,B.d,B.F,0,B.j),B.h,w,w,D.aLe,w,w,w,B.f4,D.b8q,w,w,w),B.W,!1)},
$S:51}
C.dno.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dnX.prototype={
$2(d,e){if(!d)this.a.aHF()},
$S:261}
C.dnK.prototype={
$1(d){var w=null
return A.aP(new A.b6(D.Xq,d,w),w,w,w)},
$S:337}
C.dnL.prototype={
$0(){var w,v=this.a
if(v.id)v=D.dmx
else{w=v.ok
v=w!=null&&this.b.length===0?v.a1d(w,v.gbGb()):v.bwC(this.b)}return v},
$S:122}
C.dnq.prototype={
$1(d){return E.dD(d.x)===E.dD(this.a.a)},
$S:z+0}
C.dnr.prototype={
$0(){var w=this.a.a,v=E.dD(w)
return new C.iF("materia:"+A.a5(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+5}
C.dn5.prototype={
$3(d,e,f){return D.b_f},
$S:71}
C.dmv.prototype={
$0(){return this.a.BG("favoritos")},
$S:0}
C.dmw.prototype={
$0(){return this.a.BG("recentes")},
$S:0}
C.dmx.prototype={
$0(){return this.a.BG("sugeridos")},
$S:0}
C.dmy.prototype={
$0(){return this.a.BG("sobre")},
$S:0}
C.dmA.prototype={
$1(d){var w=this.a
return w.l(new C.dmz(w,d))},
$S:2}
C.dmz.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.dmB.prototype={
$0(){this.a.cm(0,B.bO)
this.b.$1("")},
$S:0}
C.dnt.prototype={
$2(d,e){return B.U},
$S:11}
C.dns.prototype={
$2(d,e){return this.a.blp(this.b[e],e)},
$S:27}
C.dmD.prototype={
$0(){return this.a.tO(this.b)},
$S:0}
C.dmC.prototype={
$0(){var w=this.b
return this.a.ajC(w.a,w,w.b)},
$S:0}
C.dn0.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.bO(t,B.bq)
t=t==null?w:t.gbU()
return A.og(w,B.E,new A.kT(v,10,10,1,68*(t==null?B.aM:t).b1(0,10)/10),new C.dn_(u),11,w,w,B.d6,!0)},
$S:148}
C.dn_.prototype={
$2(d,e){var w,v,u=null,t=D.c89[e],s=this.a,r=t.a,q=s.a2J(r).length,p=A.r(16),o=A.r(16),n=A.ai(B.f.j(0.1),1),m=A.am(t.b,t.c,u,u,u,20),l=D.GX.h(0,r)
l.toString
l=A.d(l,u,1,u,u,!1,B9.ww,u,u,u)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.b3(!1,B.H,!0,u,A.aG(!1,p,!0,A.v(u,A.F(A.a([m,B.ah,A.a1(A.x(A.a([new A.cM(B.aV,B.a2,B.h,l,u),A.d(w,u,1,u,u,u,N.AY,u,u,u)],v),B.n,u,B.aq,B.e,0,B.j),1),A.am(B.c1,B.f.j(0.42),u,u,u,15)],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.t(B.y,u,n,o,u,u,B.l),u,u,u,u,Ap.N8,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.dmZ(s,t),u,u,u,u,u,u,u),B.h,B.K,0,u,u,u,u,u,B.T)},
$S:76}
C.dmZ.prototype={
$0(){return this.a.Zw(this.b)},
$S:0}
C.dma.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.dmb.prototype={
$1(d){var w=this
return new A.lB(new C.dm9(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:78}
C.dm9.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.Xs(new C.dm8(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.esf(v,u.a)),!1,0.9,null,0.9,0.5)},
$S:1563}
C.dm8.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.a_,A.v(v,v,B.h,v,v,new A.t(B.f.j(0.28),v,v,A.r(999),v,v,B.l),v,5,v,v,v,v,v,44),new A.B(D.b7B,A.F(A.a([new A.a9(42,42,A.am(u.b,u.c,D.fjL,v,v,28),v),B.U,A.a1(A.x(A.a([A.d(t,v,v,v,v,v,Y.cJ,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bz,v,v,v)],r),B.n,v,B.d,B.e,0,B.j),1),A.bd(v,v,v,v,AV.eK,v,D.fm_,new C.dm4(w.r),v,v,v,"Fechar",v)],r),B.i,v,B.d,B.e,0,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b7M,w.b.ajD(w.w,"Pesquisar em "+t+"...",new C.dm5(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.a1(t===0?s.a1c("Nenhuma lei nesta categoria com esse termo."):A7.h2(!0,v,e,new C.dm6(s,u),t,v,D.b7L,v,v,B.B,new C.dm7(),!1),1))
return A.x(r,B.i,v,B.d,B.e,0,B.j)},
$S:1564}
C.dm4.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dm5.prototype={
$1(d){return this.b.$1(new C.dm3(this.a,d))},
$S:2}
C.dm3.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.dm7.prototype={
$2(d,e){return O.f9},
$S:11}
C.dm6.prototype={
$2(d,e){return this.a.bFj(this.b[e],e)},
$S:27}
C.dnb.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.S(w,v+"#")}else w=!1
return w},
$S:z+24}
C.dnd.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.af(v,!1).aK(null)
w.tO(this.b)},
$S:0}
C.dnc.prototype={
$0(){var w=this.b
return this.a.ajC(w.a,w,w.b)},
$S:0}
C.dn8.prototype={
$0(){return this.a.tO(this.b)},
$S:0}
C.dnv.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.og(o,B.E,new A.kT(n>=1280?3:2,12,12,1,70),new C.dnu(p.a,w),v,o,o,B.d6,!0)}n=A.r(16)
w=A.ai(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.ip(1,1,o,o,B.f.j(0.1),o))
q.push(s.aHg(t[r],r))
B.c.v(u,q)}return A.v(o,A.b3(!1,B.H,!0,o,A.x(u,B.i,o,B.d,B.e,0,B.j),B.h,B.y,0,o,o,o,o,o,B.T),B.a0,o,o,new A.t(B.y,o,w,n,o,o,B.l),o,o,o,o,o,o,o,o)},
$S:1565}
C.dnu.prototype={
$2(d,e){var w=null
return A.b3(!1,B.H,!0,A.r(16),this.a.aHg(this.b[e],e),B.a0,B.y,0,w,w,w,w,w,B.T)},
$S:76}
C.dn3.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.og(null,B.E,new A.kT(w,11,11,1,132),new C.dn2(this.a,v,this.c),v.length,null,null,B.d6,!0)},
$S:148}
C.dn2.prototype={
$2(d,e){return this.a.bmw(this.b[e],e,this.c)},
$S:27}
C.dn4.prototype={
$0(){var w=this.a
return w.l(new C.dn1(w))},
$S:0}
C.dn1.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.dmU.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbVB()
return w.$1(this.c)},
$S:0}
C.dmT.prototype={
$0(){var w=this.b
return this.a.ajC(w.a,w,w.b)},
$S:0}
C.dnP.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+0}
C.dnQ.prototype={
$0(){return this.a},
$S:z+5}
C.dnR.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:z+25}
C.dnS.prototype={
$1(d){return E.dD(d.x)===E.dD(this.a.x)},
$S:z+0}
C.dnT.prototype={
$0(){return this.a},
$S:z+5}
C.dm0.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.dm1.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.v(w,A.F(A.a([new A.dV(new C.dm_(d),"Voltar",w),B.cd,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e8Q,w,w,w)],u),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKH,w,w,w,w,D.b72,w,w,w),s=this.a
return A.bD(w,B.L,A.cp(!0,A.x(A.a([t,A.a1(A.dp(v==="sobre"?s.bTr():s.bFw(v,d),w,B.E,w,D.b74,w,w,!1,B.B),1)],u),B.i,w,B.d,B.e,0,B.j),B.W,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:196}
C.dm_.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dm2.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.dni.prototype={
$1(d){A.af(this.b,!1).aK(null)
this.a.tO(d)},
$S:z+26}
C.dmS.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.af(u.b,!1).aK(null)
w=2
return A.b(u.a.NS(u.c),$async$$0)
case 2:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.dmc.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.dnF.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ar
break
case"verde":w=B.bx
break
case"violeta":w=B.cF
break
default:w=B.bU
break}return w},
$S:1566}
C.dnG.prototype={
$1(d){var w
switch(d){case"infografico":w=A2.jD
break
case"fluxograma":w=Q.im
break
case"diagrama":w=B.fX
break
default:w=B.fW
break}return w},
$S:1567}
C.dnO.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.k.K(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.x(A.a([q.ajD(q.p2,t,new C.dnN(q),q.ay),B.J],s),B.as,r,B.d,B.e,0,B.j)
if(q.k1)q=D.dXR
else if(u&&q.fr==null)q=new G.dm(q.bFC(w),r)
else if(u)q=new G.dm(q.bFA(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.r(18)
v=A.ai(B.d_,1)
q=new G.dm(A.v(r,A.x(A.a([D.btS,B.z,A.d(w.b,r,r,r,r,r,Y.cJ,r,r,r),B.dM,A.d(w.d,r,r,r,r,r,A5.AP,r,r,r),B.z,D.evv],s),B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.t(B.y,r,v,q,r,r,B.l),r,r,r,r,B.ee,r,r,r),r)}else q=q.bTn(w,p)
return G.oc(r,r,r,r,A.a([new A.iJ(new A.P(o,16,o,0),new G.dm(t,r),r),new A.iJ(new A.P(o,0,o,0),q,r),D.dXV],s))},
$S:z+27}
C.dnN.prototype={
$1(d){var w=this.a
return w.l(new C.dnM(w,d))},
$S:2}
C.dnM.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.dnk.prototype={
$2(d,e){return B.b.ad(d.b.a,e.b.a)},
$S:z+28}
C.dnl.prototype={
$0(){return this.a.ZA(this.b)},
$S:0}
C.dnh.prototype={
$0(){return this.a.O2(this.b)},
$S:0}
C.dng.prototype={
$0(){var w=this,v=w.d.a
return w.a.bG8(w.b,w.c,v,v)},
$S:0}
C.dnj.prototype={
$3(d,e,f){return A.f_(f,new A.q(72*(1-e),0))},
$S:52}
C.dne.prototype={
$0(){var w=this,v=w.d.b
return w.a.bGa(w.b,w.c,v,v,w.e.a)},
$S:0}
C.dnf.prototype={
$0(){var w=this
return w.a.aNc(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.dmp.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bU:B.K,s=A.r(999),r=A.r(999),q=A.am(e,u?B.f:B.a4,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ae(w,w,u?B.f:B.a4,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.r(999),m=E.vP(g)
return A.a1(A.b4(w,!0,w,A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(B.v,new A.cM(B.aV,B.v,B.h,A.F(A.a([q,B.b_,p,B.b_,A.v(w,A.d(m,w,w,w,w,w,A.ae(w,w,u?B.f:B.a4,w,w,w,w,w,w,w,w,11,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.t(o,w,w,n,w,w,B.l),w,w,w,w,AX.yz,w,w,w)],x.p),B.i,w,B.d,B.F,0,w),w),B.h,w,Am.oB,w,w,w,w,w,As.NC,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.dmr(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,B.S,w),1)},
$S:1568}
C.dmr.prototype={
$0(){var w=this.a
return w.l(new C.dmq(w,this.b))},
$S:0}
C.dmq.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.dnx.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.dD("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+1}
C.dny.prototype={
$1(d){return B.c.k(this.a.w,C.Vj(this.b,d.b,"artigo"))},
$S:z+1}
C.dnz.prototype={
$1(d){var w=J.w(this.a.ga3d(),C.Vj(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dnA.prototype={
$1(d){var w=J.w(this.a.ga3d(),C.Vj(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dnB.prototype={
$0(){return this.a.ZA(this.b)},
$S:0}
C.dnC.prototype={
$1(d){return B.b.q(d.c).length!==0},
$S:z+1}
C.dnD.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gam(t)
r=t.length
q=r>1?B.c.a5(B.c.dY(t,0,r-1)," \u203a "):""
r=B.bU.j(0.16)
p=A.r(10)
p=A.v(j,D.bzJ,B.h,j,j,new A.t(r,j,A.ai(B.bU.j(0.35),1),p,j,j,B.l),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,U.mY,j,j,j))
o.push(A.d(s,j,j,j,j,j,B.awV,j,j,j))
o=A.a1(A.x(o,B.n,j,B.d,B.e,0,B.j),1)
n=B.f.j(0.07)
m=A.r(999)
l=A.ai(B.d_,1)
return new A.B(D.b9_,A.F(A.a([p,B.ah,o,B.N,A.v(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,AF.ay7,j,j,j),B.h,j,j,new A.t(n,j,l,m,j,j,B.l),j,j,j,j,B.he,j,j,j)],r),B.n,j,B.d,B.e,0,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.B(I.MZ,k.b.bGe(k.e,g,k.a.a,k.f),j)},
$S:27}
C.dnE.prototype={
$0(){var w=this.a
return w.l(new C.dnw(w))},
$S:0}
C.dnw.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.dn9.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bG9(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.dna.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dVl(t.d.a),$async$$0)
case 5:s=e
r=A.U("\\s+",!0,!1,!1,!1)
q=B.b.q(A.a5(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.a_(q,0,B.m.K(r,0,1800))
w=6
return A.b(s.bTs(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.dKD.prototype={
$0(){var w=this.a,v=J.w(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dKB.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dKW.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dL_.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dL0.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dL1.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dL2.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dKC.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dKP.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dKR.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dKQ.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:47}
C.dKZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKY.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dw(d),w=w.gU(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.fT(t)
if(s.u(t,"aprofundamento")||s.u(t,"aprofundado")||s.u(t,"narrar")||s.u(t,"palavra_chave")||s.u(t,"resumo")||s.u(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.q(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.n(t)
u=B.b.q(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.ag(d);w.t();)this.$1(w.gC(w))},
$S:20}
C.dKV.prototype={
$0(){this.a.Oi()
return null},
$S:0}
C.dKS.prototype={
$0(){var w=this.a
w.yM(w.gakz()-1)
return null},
$S:0}
C.dKT.prototype={
$0(){var w=this.a
w.yM(w.gakz()+1)
return null},
$S:0}
C.dKU.prototype={
$0(){this.a.S4()
return null},
$S:0}
C.dL3.prototype={
$0(){this.a.PJ(this.b)
return null},
$S:0}
C.dL4.prototype={
$0(){var w=$.rY(),v=this.a,u=v.aOi()
return w.hE(0,A8.tJ(null,null,C.b69(v.geK()),u))},
$S:0}
C.dL5.prototype={
$0(){return this.a.Qi(this.b,this.c.a[0])},
$S:0}
C.dL6.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dL7.prototype={
$0(){this.a.PJ(this.b)
return null},
$S:0}
C.dKO.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.z)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.U)
o=t+q
p.push(new A.aQ(1,B.P,o<w?u.$2(d,o):B.ba,n))
B.c.v(r,p)}s.push(new A.q0(A.F(r,B.as,n,B.d,B.e,0,n),n))
B.c.v(l,s)}return A.x(l,B.as,n,B.d,B.e,0,B.j)},
$S:105}
C.dKJ.prototype={
$1(d){var w,v=this.a,u=v.geK(),t=C.b69(v.geK()),s=v.vG("ramos"),r=C.e2(v.geK().r.h(0,"personagem")),q=C.e2(v.geK().r.h(0,"selo")),p=v.gakv()&&v.r!==-2?v.r:null,o=v.f
switch(v.geK().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.alE(u.f,t,this.b,s,r,q,new C.dKK(v),w,d,p,o,null)},
$S:337}
C.dKK.prototype={
$2(d,e){var w=this.a,v=J.S(e)
return w.agQ(d,C.e2(v.h(e,"titulo")),w.aOl(v.h(e,"itens")),C.e2(v.h(e,"nota")),D.d2,C.Vr(e),C.e0G(e))},
$S:1569}
C.dKG.prototype={
$1(d){var w=A.U("^0(\\s|$)",!0,!1,!1,!1),v=C.e2(J.w(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dKH.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aEW(w,new C.dKF(u,v,this.c),v.length)},
$S:108}
C.dKF.prototype={
$2(d,e){var w=this.b
return this.a.bmu(d,e+1,C.e2(J.w(w[e],"titulo")),C.e2(J.w(w[e],"texto")),this.c,C.e2(J.w(w[e],"destaque")))},
$S:27}
C.dKI.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bGg(d,e+1,C.e2(J.w(v[e],"titulo")),w.aOl(J.w(v[e],"itens")),C.e2(J.w(v[e],"nota")),this.c)},
$S:27}
C.dKN.prototype={
$3(d,e,f){return A.fj(A.f_(f,new A.q(0,16*(1-e))),null,e)},
$S:86}
C.dKX.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.agQ(w.b,v,u,w.e,w.f,C.Vr(A.a6(["titulo",v,"itens",u],t,s)),C.e0G(A.a6(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dKM.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ad(d,B.X,x.w).w,q=x.p,p=A.F(A.a([AQ.od,A.a1(A.aP(A.v(s,s,B.h,s,s,new A.t(D.de.j(0.25),s,s,A.r(999),s,s,B.l),s,6,s,s,s,s,s,48),s,s,s),1),AO.yk(B.la,B.hW,D.fjV,new C.dKL(d),A.ig(s,D.de,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.i,s,B.d,B.e,0,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.efJ,s,s,s),B.M],q))
o.push(A.d(t.b,s,s,s,s,s,D.e8L,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.d(n,s,s,s,s,s,D.eeY,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.J)(n),++v){u=n[v]
B.c.v(o,A.a([A.F(A.a([new A.B(Ak.jv,A.v(s,s,B.h,s,s,new A.t(D.d2,s,s,s,s,s,B.af),s,7,s,s,s,s,s,7),s),B8.q_,new A.aQ(1,B.P,A.d(u,s,s,s,s,s,D.e5L,s,s,s),s)],q),B.n,s,B.d,B.e,0,s),B.a_],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b40,B.ai,A.d(n,s,s,s,s,s,D.efy,s,s,s)],q))
return A.cp(!0,A.v(s,new A.b6(new A.aE(0,1/0,0,r.a.b*0.88),A.x(A.a([p,B.a_,new A.bR(1,B.ap,A.dp(A.x(o,B.as,s,B.d,B.e,0,B.j),s,B.E,s,s,s,s,!1,B.B),s)],q),B.as,s,B.d,B.F,0,B.j),s),B.h,s,s,D.aLz,s,s,s,B.f4,D.b8o,s,s,s),B.W,!1)},
$S:51}
C.dKL.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.dKE.prototype={
$0(){var w=this
return w.a.br7(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0};(function aliases(){var w=C.arP.prototype
w.b8s=w.m
w=C.atH.prototype
w.baL=w.m
w=C.atO.prototype
w.baX=w.m})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"f4w","Va",3)
w(C,"f4v","e8z",30)
w(C,"f4x","eZ4",3)
w(C,"eaL","e2",3)
w(C,"et0","eOQ",31)
v(C,"f4y",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dXD"],32,0)
var r
u(r=C.akc.prototype,"gbYJ","bYK",4)
u(r,"gbO3","bO4",4)
t(C.alE.prototype,"gbWy","a5X",3)
u(r=C.apT.prototype,"gbGb","IP",8)
u(r,"gaHE","aHF",4)
t(r,"gbVB","tO",20)
u(r=C.ark.prototype,"gbfV","a_1",8)
s(r,"gbwA",0,0,function(){return{colunas:B.Yr,construir:B.Yr,total:B.Yr}},["$3$colunas$construir$total"],["aEW"],29,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.dPG,C.dRz,C.dT1,C.dT2,C.dT3,C.dT4,C.dT5,C.dT6,C.dT7,C.dT8,C.dT9,C.dO5,C.dZE,C.dZF,C.dZG,C.dZH,C.dVt,C.dQF,C.dQE,C.dYX,C.dZ3,C.dYZ,C.dZ_,C.dZ1,C.dZ2,C.dZ0,C.dYY,C.dXw,C.dXx,C.dOL,C.dOB,C.dOC,C.dOv,C.dOD,C.dOJ,C.dOG,C.dOu,C.dOs,C.dOH,C.dOI,C.dOA,C.dOF,C.dOE,C.dOq,C.dOw,C.dOo,C.dOr,C.dOK,C.dOy,C.dOz,C.dOp,C.dOx,C.e0H,C.dUA,C.dUB,C.e_a,C.e0N,C.e0O,C.dTq,C.dTr,C.dWI,C.e1Q,C.dUZ,C.dV_,C.e_q,C.e2k,C.dVe,C.chL,C.cua,C.cu9,C.dUY,C.dUU,C.dUV,C.dVQ,C.dVR,C.dQi,C.dQj,C.dN6,C.dSs,C.dn6,C.dmJ,C.dmK,C.dmL,C.dmM,C.dmN,C.dmQ,C.dmR,C.dn7,C.dms,C.dmt,C.dnm,C.dmh,C.dmn,C.dmW,C.dmX,C.dmY,C.dnp,C.dnK,C.dnq,C.dn5,C.dmA,C.dmb,C.dm5,C.dnb,C.dnP,C.dnR,C.dnS,C.dm1,C.dni,C.dmc,C.dnF,C.dnG,C.dnN,C.dnj,C.dmp,C.dnx,C.dny,C.dnz,C.dnA,C.dnC,C.dKW,C.dL_,C.dKQ,C.dKZ,C.dKY,C.dKJ,C.dKG,C.dKN,C.dKM])
v(A.T,[C.Ie,C.aDU,C.iF,C.t_,C.j8,C.EB,C.a9R,C.Bh])
v(A.co,[C.dR9,C.c45,C.dHg,C.dHf,C.dIU,C.e1P,C.cbt,C.dJC,C.chQ,C.cud,C.cue,C.dQr,C.dmH,C.dnX,C.dnt,C.dns,C.dn0,C.dn_,C.dm9,C.dm8,C.dm7,C.dm6,C.dnv,C.dnu,C.dn3,C.dn2,C.dnO,C.dnk,C.dnD,C.dKO,C.dKK,C.dKH,C.dKF,C.dKI])
v(A.R,[C.awS,C.aPg,C.alE,C.a2N])
v(A.c7,[C.dOt,C.dTb,C.dTa,C.dUK,C.chM,C.chN,C.chO,C.chP,C.cuc,C.cub,C.dUW,C.dUX,C.dVf,C.dV2,C.dmO,C.dmP,C.dmF,C.dmG,C.dmI,C.dmu,C.dnn,C.dmd,C.dme,C.dmf,C.dmg,C.dmi,C.dmj,C.dmk,C.dml,C.dmm,C.dnU,C.dnV,C.dnW,C.dnH,C.dnI,C.dnJ,C.dmo,C.dmV,C.dmE,C.dno,C.dnL,C.dnr,C.dmv,C.dmw,C.dmx,C.dmy,C.dmz,C.dmB,C.dmD,C.dmC,C.dmZ,C.dma,C.dm4,C.dm3,C.dnd,C.dnc,C.dn8,C.dn4,C.dn1,C.dmU,C.dmT,C.dnQ,C.dnT,C.dm0,C.dm_,C.dm2,C.dmS,C.dnM,C.dnl,C.dnh,C.dng,C.dne,C.dnf,C.dmr,C.dmq,C.dnB,C.dnE,C.dnw,C.dn9,C.dna,C.dKD,C.dKB,C.dL0,C.dL1,C.dL2,C.dKC,C.dKP,C.dKR,C.dKV,C.dKS,C.dKT,C.dKU,C.dL3,C.dL4,C.dL5,C.dL6,C.dL7,C.dKX,C.dKL,C.dKE])
v(A.Q,[C.ai0,C.aqt,C.a0Y,C.akb,C.Lz,C.Mm])
v(A.Z,[C.arP,C.atH,C.atO,C.akc,C.apT,C.ark])
u(C.aMN,C.arP)
u(C.b1d,C.atH)
u(C.b1P,C.atO)
v(A.bw,[C.aUF,C.aQi,C.aZF,C.b2k])
u(C.aYi,A.h4)
u(C.aGT,C.aYi)
u(C.aCh,A.cY)
u(C.al_,A.yU)
u(C.aIN,A.k5)
u(C.b_5,A.rh)
w(C.arP,A.es)
w(C.atH,A.es)
w(C.atO,A.es)
w(C.aYi,A.bL)})()
A.bm(b.typeUniverse,JSON.parse('{"awS":{"R":[],"h":[]},"ai0":{"Q":[],"h":[]},"aqt":{"Q":[],"h":[]},"a0Y":{"Q":[],"h":[]},"akb":{"Q":[],"h":[]},"Mm":{"Q":[],"h":[]},"aMN":{"Z":["ai0"]},"b1d":{"Z":["aqt"]},"b1P":{"Z":["a0Y"]},"aUF":{"bw":[],"aO":[]},"aQi":{"bw":[],"aO":[]},"aZF":{"bw":[],"aO":[]},"aPg":{"R":[],"h":[]},"b2k":{"bw":[],"aO":[]},"akc":{"Z":["akb"]},"alE":{"R":[],"h":[]},"Bh":{"bE":[]},"Lz":{"Q":[],"h":[]},"apT":{"Z":["Lz"]},"a2N":{"R":[],"h":[]},"ark":{"Z":["Mm"]},"aGT":{"h4":[],"bL":["h4","tL"],"ay":[],"cf":[],"bL.1":"tL","bL.0":"h4"},"aCh":{"cY":[],"c4":[],"h":[]},"al_":{"ax":[],"d2":["ax"],"ay":[],"cf":[]},"aIN":{"k5":[],"c4":[],"h":[]},"b_5":{"dX":[],"dJ":[],"A":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.G
return{c:w("fl<E?>"),l:w("a4<c,c>"),M:w("c5<c>"),D:w("mh"),x:w("k2"),h:w("dJ"),E:w("a9R"),eS:w("iR<Z<Q>>"),L:w("iF"),I:w("o<t_>"),gF:w("o<Ie>"),V:w("o<bt>"),W:w("o<E>"),cY:w("o<aa<O<j8>>>"),G:w("o<aa<T?>>"),fG:w("o<aa<~>>"),o:w("o<iR<Z<Q>>>"),R:w("o<fQ>"),A:w("o<iF>"),F:w("o<EB>"),ef:w("o<O<+(c,p,C,M)>>"),t:w("o<X<c,@>>"),gr:w("o<dG>"),J:w("o<+(c,c)>"),ek:w("o<+(p,c)>"),ar:w("o<+(p,Cg)>"),gP:w("o<+(p,pv)>"),u:w("o<+(c?,t_?)>"),cA:w("o<+(c,p,C,M)>"),dP:w("o<+(c,p,C,p)>"),T:w("o<+(c,c,c,E,ah)>"),hc:w("o<+altura,coluna,pagina,x,yTopo(M,p,p,M,M)>"),g5:w("o<eX>"),s:w("o<c>"),fA:w("o<ez>"),Z:w("o<Cg>"),_:w("o<pv>"),B:w("o<j8>"),p:w("o<h>"),fH:w("o<qw>"),f7:w("o<C>"),n:w("o<M>"),X:w("o<p>"),d4:w("o<c?>"),C:w("cg<Z<Q>>"),fj:w("O<lL>"),Q:w("O<t_>"),a:w("O<iF>"),fO:w("O<X<c,@>>"),dy:w("O<c>"),v:w("O<j8>"),j:w("O<@>"),e1:w("b2<c,@>"),aw:w("b2<c,X<c,@>>"),dr:w("b2<c,+(c,c,E,ah)>"),P:w("X<c,@>"),f:w("X<@,@>"),b:w("X<c,X<c,@>>"),e:w("ab<c,c>"),cM:w("ab<p,c>"),bY:w("ab<+(p,c),c>"),w:w("dc"),d:w("bN"),K:w("T"),fu:w("h4"),r:w("wY"),y:w("tL"),g:w("wZ"),N:w("c"),dJ:w("aL<q>"),Y:w("aL<M>"),O:w("z<c>"),ac:w("z<p>"),m:w("j8"),cc:w("V<c>"),cb:w("V<j8>"),eJ:w("ed<c>"),cQ:w("al_"),q:w("fC"),cJ:w("C"),i:w("M"),z:w("@"),S:w("p"),cK:w("T?"),k:w("h4?(h4)"),U:w("j8?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WI=new A.ep(0.5,0)
D.aCD=new A.fl(H.jk,A.G("fl<E>"))
D.aCE=new A.fl(H.jk,x.c)
D.aCG=new A.fl(B.bU,x.c)
D.aHZ=new A.aD(B.aD,B.eR,B.eR,B.eR)
D.aIa=new A.aD(B.aD,B.aD,B.pQ,B.pQ)
D.aIc=new A.aD(B.l0,B.l0,B.aD,B.aD)
D.Xc=new A.av(R.jl,1,B.D,-1)
D.d2=new A.E(1,0,0.3568627450980392,1,B.p)
D.aIy=new A.av(D.d2,1.4,B.D,-1)
D.de=new A.E(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aIA=new A.av(D.de,1.4,B.D,-1)
D.KF=new A.aE(26,26,36,36)
D.aJ1=new A.aE(0,340,0,1/0)
D.aJ2=new A.aE(36,36,36,36)
D.Xq=new A.aE(0,1400,0,1/0)
D.aJJ=new A.aE(30,1/0,30,1/0)
D.aVE=new A.E(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aJQ=new A.t(D.aVE,null,null,B.fd,null,null,B.l)
D.aY_=new A.E(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aKH=new A.t(D.aY_,null,I.Xl,null,null,null,B.l)
D.aKQ=new A.t(B.f,null,null,null,null,null,B.l)
D.aKU=new A.t(B.y,null,X.tS,B.jW,null,null,B.l)
D.XO=new A.t(B.bU,null,null,null,null,null,B.af)
D.asH=new A.ao(30,30)
D.aI5=new A.aD(D.asH,D.asH,B.aD,B.aD)
D.aLe=new A.t(B.y,null,X.tS,D.aI5,null,null,B.l)
D.aIz=new A.av(D.d2,2,B.D,-1)
D.aIT=new A.br(D.aIz,B.A,B.A,B.A)
D.aLz=new A.t(B.f,null,D.aIT,B.jW,null,null,B.l)
D.aTC=new A.E(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aTS=new A.E(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aU1=new A.E(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aUp=new A.E(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aUI=new A.E(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aVb=new A.E(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aVs=new A.E(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aVB=new A.E(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aW8=new A.E(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.ZM=new A.E(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aWG=new A.E(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aWO=new A.E(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aX7=new A.E(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aXS=new A.E(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aZ3=new A.E(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aZy=new A.E(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aUD=new A.E(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.b_f=new A.fr(D.aUD,!0,null,null)
D.aSG=new A.i3(3,null,null,null,null,B.bU,null,null,null,null)
D.dWX=new A.a9(62,62,D.aSG,null)
D.fuG=new C.a2N("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fuF=new C.a2N("Estruturando t\xf3picos e conex\xf5es...",null)
D.fuH=new C.a2N("Renderizando material visual...",null)
D.cot=w([D.dWX,B.by,D.fuG,D.fuF,D.fuH],x.p)
D.b00=new A.ee(B.B,B.d,B.F,B.i,null,B.j,null,0,D.cot,null)
D.aZF=new A.E(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b40=new A.ip(null,null,null,null,D.aZF,null)
D.b4B=new A.aS(16e6)
D.b4E=new A.aS(175e4)
D.b52=new A.aS(68e4)
D.b54=new A.aS(76e5)
D.b5A=new A.P(0,17,0,17)
D.b6z=new A.P(15,14,15,14)
D.b72=new A.P(16,18,16,14)
D.b74=new A.P(16,18,16,40)
D.b7B=new A.P(18,14,10,6)
D.b7F=new A.P(18,16,10,16)
D.b7L=new A.P(18,4,18,32)
D.b7M=new A.P(18,6,18,10)
D.b8o=new A.P(22,10,22,26)
D.b8q=new A.P(22,14,22,26)
D.b9_=new A.P(2,14,2,10)
D.b91=new A.P(2,7,2,7)
D.b9j=new A.P(7,5,7,5)
D.b9k=new A.P(7,7,7,7)
D.b9x=new A.P(8,9,8,9)
D.e5R=new A.u(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.evI=new A.H("Cena ilustrativa do mapa",null,D.e5R,null,null,null,null,null,null,null,null)
D.bac=new A.aQ(1,B.P,D.evI,null)
D.ehu=new A.H("Escolha o Formato Visual",null,B.iE,null,null,null,null,null,null,null,null)
D.bb_=new A.aQ(1,B.P,D.ehu,null)
D.edj=new A.u(!0,B.eF,null,"PlayfairDisplay",null,null,12,null,B.bG,null,null,null,1.25,null,null,null,null,null,null,null,null,null,A1.PY,null,null,null)
D.es6=new A.H("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.edj,null,null,null,null,null,null,null,null)
D.bbc=new A.aQ(1,B.P,D.es6,null)
D.evb=new A.H("Mapas, em segundos",null,T.dN,null,null,null,B.x,null,2,null,null)
D.epT=new A.H("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,A4.Vk,null,null,null,B.x,null,2,null,null)
D.ci7=w([D.evb,B.aO,D.epT],x.p)
D.b06=new A.ee(B.B,B.d,B.e,B.n,null,B.j,null,0,D.ci7,null)
D.bbO=new A.aQ(1,B.P,D.b06,null)
D.ad8=w([],x.F)
D.bps=new C.a9R(B.u,B.u,W.vN,B.u,D.ad8)
D.bpt=new C.Bh("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bpu=new C.Bh("A fun\xe7\xe3o respondeu sem o mapa.")
D.bpv=new C.Bh("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bpw=new C.Bh("Entre na sua conta para gerar este mapa.")
D.bqt=new A.ah(58245,"MaterialIcons",!0)
D.a4q=new A.a7(B.c1,18,D.d2,null,null,null)
D.btS=new A.a7(B.ck,34,F.e3,null,null,null)
D.brp=new A.ah(61585,"MaterialIcons",!1)
D.buK=new A.a7(D.brp,26,B.a4,null,null,null)
D.bvm=new A.a7(B.fW,27,F.e3,null,null,null)
D.bw4=new A.a7(B.d0,16,F.e3,null,null,null)
D.aUe=new A.E(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a4T=new A.a7(An.mo,44,D.aUe,null,null,null)
D.bsJ=new A.ah(983516,"MaterialIcons",!1)
D.bxx=new A.a7(D.bsJ,20,null,null,null,null)
D.byj=new A.a7(B.hg,29,F.e3,null,null,null)
D.byG=new A.a7(An.mo,17,D.d2,null,null,null)
D.byP=new A.a7(Q.im,18,A_.nd,null,null,null)
D.bzq=new A.a7(Bu.yU,null,null,null,null,null)
D.bzJ=new A.a7(B.aU,18,F.e3,null,null,null)
D.bsk=new A.ah(62575,"MaterialIcons",!0)
D.bzM=new A.a7(D.bsk,18,null,null,null,null)
D.bzZ=new A.a7(Ai.a4b,20,null,null,null,null)
D.bAa=new A.a7(B.c1,15,D.d2,null,null,null)
D.bBe=new A.a7(Ai.a4c,20,null,null,null,null)
D.aU2=new A.E(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.cup=w([D.aU2,H.jk],x.W)
D.c3i=new A.aZ(B.aI,B.b2,B.O,D.cup,null,null)
D.aZc=new A.E(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aX5=new A.E(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.cmu=w([D.aZc,D.aX5],x.W)
D.c3o=new A.aZ(B.aI,B.b2,B.O,D.cmu,null,null)
D.cOC=w([F.e3,B.CD,Aw.LO],x.W)
D.c4E=new A.aZ(B.aQ,B.aW,B.O,D.cOC,null,null)
D.aUc=new A.E(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aMD=new A.bt(0,B.am,D.aUc,B.fC,20)
D.c7p=w([D.aMD],x.V)
D.dLh=new A.aJ("constituicoes",B.fx,B.an)
D.dKg=new A.aJ("codigos",B.k6,B.df)
D.dKv=new A.aJ("estatutos",B.bW,B.ar)
D.dKx=new A.aJ("leis_penais",B.eI,B.cw)
D.dIS=new A.aJ("sumulas",B.dh,B.cF)
D.dJg=new A.aJ("oab",B.co,B.ha)
D.dLA=new A.aJ("ordinarias",B.fy,B.oX)
D.dKN=new A.aJ("complementares",B.d8,B.hs)
D.dL6=new A.aJ("decretos",B.OO,B.jY)
D.dIF=new A.aJ("decretos_leis",B.k8,B.fe)
D.dIs=new A.aJ("leis_especiais",B.dX,B.cr)
D.c89=w([D.dLh,D.dKg,D.dKv,D.dKx,D.dIS,D.dJg,D.dLA,D.dKN,D.dL6,D.dIF,D.dIs],A.G("o<+(c,ah,E)>"))
D.dNa=new A.ea(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bU,B.fW])
D.dNi=new A.ea(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ar,A2.jD])
D.dNm=new A.ea(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bx,Q.im])
D.dNG=new A.ea(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cF,B.fX])
D.cj8=w([D.dNa,D.dNi,D.dNm,D.dNG],x.T)
D.FB=w([B.bU,B.cq,B.ar,B.bx,B.ha,B.jY,B.fe,B.cF],x.W)
D.dFd=new A.W("Direito Penal","Crime, pena, tipicidade")
D.dDL=new A.W("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dCr=new A.W("Direito Constitucional","CF/88, direitos fundamentais")
D.dG8=new A.W("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dDK=new A.W("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.dCL=new A.W("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dHp=new A.W("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dGj=new A.W("Direito do Trabalho","CLT, contrato de trabalho")
D.dH4=new A.W("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.dCQ=new A.W("Direito do Consumidor","CDC, responsabilidade")
D.dC4=new A.W("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dFh=new A.W("Direito Ambiental","Licenciamento, crimes ambientais")
D.dDy=new A.W("Direito Eleitoral","Elegibilidade, propaganda")
D.dCS=new A.W("Direito Internacional","Tratados, migra\xe7\xe3o")
D.dC_=new A.W("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dI9=new A.W("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cnv=w([D.dFd,D.dDL,D.dCr,D.dG8,D.dDK,D.dCL,D.dHp,D.dGj,D.dH4,D.dCQ,D.dC4,D.dFh,D.dDy,D.dCS,D.dC_,D.dI9],x.J)
D.dJx=new A.aJ("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dKm=new A.aJ("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dKc=new A.aJ("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dJp=new A.aJ("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dJL=new A.aJ("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dJy=new A.aJ("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dJ7=new A.aJ("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dKy=new A.aJ("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cqC=w([D.dJx,D.dKm,D.dKc,D.dJp,D.dJL,D.dJy,D.dJ7,D.dKy],A.G("o<+(c,c,c)>"))
D.ctY=w([". ","; ",": "],x.s)
D.dNh=new A.ea(["JUSTI\xc7A",0.04,0,11,F.e3])
D.dNo=new A.ea(["LEI",0.78,0.14,10,H.jk])
D.dN5=new A.ea(["ARTIGO",0.58,0.28,9.5,B.f])
D.dNP=new A.ea(["DOUTRINA",0.1,0.42,9.5,F.e3])
D.dNc=new A.ea(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dN4=new A.ea(["CONSTITUI\xc7\xc3O",0.06,0.7,9,H.jk])
D.dNn=new A.ea(["DIREITO",0.72,0.82,10.5,F.e3])
D.dNF=new A.ea(["PROCESSO",0.34,0.92,9.5,B.f])
D.cvU=w([D.dNh,D.dNo,D.dN5,D.dNP,D.dNc,D.dN4,D.dNn,D.dNF],A.G("o<+(c,M,M,M,E)>"))
D.cyL=w([0,0.5],x.n)
D.vz=w([],x.I)
D.ad7=w([],x.A)
D.zf=w([],x.Z)
D.FW=w([],x._)
D.FY=w([],x.B)
D.cUa=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.deU={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.asW=new A.ct(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",F.e3,B.fW])
D.dMg=new A.ct(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bU,A2.jD])
D.dMC=new A.ct(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",F.e3,Q.im])
D.dMX=new A.ct(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bU,B.fX])
D.pM=new A.a4(D.deU,[D.asW,D.dMg,D.dMC,D.dMX],A.G("a4<c,+(c,c,E,ah)>"))
D.dfr={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.d2n=new A.a4(D.dfr,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.df8={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.GX=new A.a4(D.df8,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.d6f=new A.a4(B.cQ,[],A.G("a4<c,j8>"))
D.an9={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.d6Y=new A.a4(D.an9,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.amE=new A.a4(D.an9,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.dgb={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.d7w=new A.a4(D.dgb,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.dka=new A.q(0,0.04)
D.bAk=new A.a7(Bm.yJ,6,D.d2,null,null,null)
D.dm7=new A.B(Ad.iP,D.bAk,null)
D.b5O=new A.P(0,70,0,70)
D.aSu=new A.i3(null,null,null,null,null,B.bU,null,null,null,null)
D.YM=new A.cV(B.v,null,null,D.aSu,null)
D.dmx=new A.B(D.b5O,D.YM,null)
D.bze=new A.a7(Bt.pf,24,D.de,null,null,null)
D.Si=new A.B(B_.N4,D.bze,null)
D.b5q=new A.P(0,0,2,0)
D.buc=new A.a7(A6.ef,20,F.e3,null,null,null)
D.dnt=new A.B(D.b5q,D.buc,null)
D.e4s=new A.u(!0,Z.bF,null,null,null,null,8.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayt=new A.H("PRONTO",null,D.e4s,null,null,null,null,null,null,null,null)
D.dnQ=new A.B(Bd.a1W,D.ayt,null)
D.bwb=new A.a7(Q.im,27,B.bU,null,null,null)
D.dnW=new A.B(Ad.iP,D.bwb,null)
D.cpe=w([B.qF,B.um,B.K],x.W)
D.c4z=new A.aZ(B.a2,B.aE,B.O,D.cpe,B.dJ,null)
D.aLy=new A.t(null,null,null,null,null,D.c4z,B.l)
D.b2z=new A.c8(D.aLy,B.ax,null,null)
D.dzK=new A.dz(0,0,0,0,null,null,D.b2z,null)
D.fwz=new C.aqt(null)
D.fjK=new A.z("mapas-termos-juridicos-subindo",x.O)
D.dzR=new A.dz(0,0,0,0,null,null,D.fwz,D.fjK)
D.aN3=new A.pO(!1,!1,B.bU,!1,90,!0,!0,null)
D.dOy=new A.da(D.aN3,null)
D.dAj=new A.dz(0,0,0,0,null,null,D.dOy,null)
D.byN=new A.a7(H.a3n,11,D.de,null,null,null)
D.edw=new A.u(!0,D.de,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoq=new A.H("Aten\xe7\xe3o!",null,D.edw,null,null,null,null,null,null,null,null)
D.cse=w([D.byN,Bo.Ij,D.eoq],x.p)
D.dQJ=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cse,null)
D.dfV={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dSY=new A.c5(D.dfV,4,x.M)
D.dhu={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dTy=new A.c5(D.dhu,9,x.M)
D.df7={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dU4=new A.c5(D.df7,9,x.M)
D.TG=new A.ak(0,52)
D.dWj=new A.ak(76,48)
D.dnw=new A.B(AS.qY,D.YM,null)
D.dXR=new G.dm(D.dnw,null)
D.dXV=new G.dm(AR.Ai,null)
D.ekO=new A.H("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dY3=new A.et(D.ekO,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.eoh=new A.H("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dY8=new A.et(D.eoh,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.e2t=new A.u(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3U=new A.u(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4A=new A.u(!0,B.f_,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4V=new A.u(!0,D.d2,null,null,null,null,22,B.al,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LL=new A.E(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.awN=new A.u(!0,D.LL,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5i=new A.u(!0,B.f,null,null,null,null,13.5,B.V,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,A1.PY,null,null,null)
D.e5L=new A.u(!0,B.y,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6A=new A.u(!0,D.de,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7c=new A.u(!0,D.de,null,null,null,null,16,B.al,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e89=new A.u(!0,B.y,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8L=new A.u(!0,D.de,null,null,null,null,19,B.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8Q=new A.u(!0,B.f,null,null,null,null,17,B.al,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e96=new A.u(!0,D.de,null,null,null,null,14,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axk=new A.u(!0,D.d2,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9p=new A.u(!0,D.d2,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axu=new A.u(!0,D.de,null,null,null,null,12,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaq=new A.u(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaz=new A.u(!0,D.LL,null,null,null,null,13.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axD=new A.u(!0,B.jj,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaP=new A.u(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebc=new A.u(!0,null,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebn=new A.u(!0,B.y,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebo=new A.u(!0,A_.nd,null,null,null,null,10,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebN=new A.u(!0,F.e3,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecF=new A.u(!0,B.jj,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed1=new A.u(!0,B.f,null,null,null,null,12.5,B.q,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edR=new A.u(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee0=new A.u(!0,B.y,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eet=new A.u(!0,D.d2,null,null,null,null,26,B.e6,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayd=new A.u(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeK=new A.u(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeO=new A.u(!0,A_.nd,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeR=new A.u(!0,D.LL,null,null,null,null,12.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeY=new A.u(!0,B.y,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efn=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.vI,null,null,null)
D.efy=new A.u(!0,D.de,null,null,null,null,13,null,B.bG,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efJ=new A.u(!0,D.d2,null,null,null,null,26,B.e6,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXc=new A.E(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.efV=new A.u(!0,D.aXc,null,null,null,null,9,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejj=new A.H("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,N.UY,null,null,null,null,null,null,null,null)
D.enz=new A.H("Mapas, em segundos",null,A4.V_,B.I,null,null,B.x,null,2,null,null)
D.enX=new A.H("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,AG.Jk,B.I,null,null,null,null,null,null,null)
D.ep6=new A.H("Sim",null,B.kl,null,null,null,null,null,null,null,null)
D.e8H=new A.u(!0,B.a4,null,null,null,null,12,B.V,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epl=new A.H("Outros formatos",null,D.e8H,null,null,null,null,null,null,null,null)
D.e9W=new A.u(!0,B.a4,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqA=new A.H("QUANDO USAR",null,D.e9W,null,null,null,null,null,null,null,null)
D.erf=new A.H("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.e83=new A.u(!0,Z.bF,null,null,null,null,9,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.es1=new A.H("PRONTO",null,D.e83,null,null,null,null,null,null,null,null)
D.esH=new A.H("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.edf=new A.u(!0,B.f,null,null,null,null,20,B.al,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.etZ=new A.H("Guia de Esbo\xe7os Visuais",null,D.edf,null,null,null,null,null,null,null,null)
D.evv=new A.H("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.axD,null,null,null,null,null,null,null,null)
D.ewu=new A.H("Mapas Mentais Premium",null,Y.cJ,null,null,null,null,null,null,null,null)
D.ex7=new A.H("N\xe3o",null,B.bj,null,null,null,null,null,null,null,null)
D.fdA=new A.z("mapas-atalhos-fora-capa",x.O)
D.fdC=new A.z("mapas-artigos-mostrar-mais",x.O)
D.aA3=new A.z("player-narracao-alternar",x.O)
D.feX=new A.z("moldura-foto-mapa",x.O)
D.ffd=new A.z("mapas-concluir",x.O)
D.ffU=new A.z("selo-personagem-mapa",x.O)
D.ffZ=new A.z("copiar-mapa-topo",x.O)
D.fge=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.fgf=new A.z("mapas-capa",x.O)
D.fgE=new A.z("mapas-capa-quantidade",x.O)
D.aA9=new A.z("personagem-mapa-sem-imagem",x.O)
D.fh1=new A.z("mapas-lei-progresso-rotulo",x.O)
D.fhP=new A.z("resumo-mapa-uma-linha",x.O)
D.fiN=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.fiU=new A.z("imagem-personagem-mapa",x.O)
D.fjL=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fjV=new A.z("fechar-detalhe-ramo",x.O)
D.flp=new A.z("player-narracao-mapa",x.O)
D.fm_=new A.z("mapas-explorar-fechar",x.O)
D.fmC=new A.z("folha-mapa-pdf-v2",x.O)
D.fmF=new A.z("menu-flutuante-mapa",x.O)
D.fn2=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.e8b=A.K(x.N,x.Q)
$.e8j=A.K(x.N,A.G("aa<O<t_>>"))
$.dQR=null
$.eoj=A.K(x.N,A.G("aa<j8?>"))})()};
(a=>{a["uyES9q+ZHVGJ6ST9qz1+JkgYtyQ="]=a.current})($__dart_deferred_initializers__);