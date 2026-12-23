((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Aq,Ar,V,As,At,Au,Av,W,Aw,P,Ax,A0,Ay,Az,AA,AB,AC,AD,AE,AF,AG,AH,AI,AJ,Q,AK,AL,X,I,R,S,L,AM,AN,AO,AP,AQ,A1,AR,AS,G,AT,AU,A2,AV,T,AW,A3,AX,M,AY,AZ,Y,Z,A4,A5,B_,C={
Sk(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
aVE(d,e){var w,v=J.x(d,e)
if(!x.j.b(v))return K.bx
w=J.fO(v,x.f)
w=A.f4(w,new C.dmm(),w.$ti.i("M.E"),x.P)
w=A.G(w,A.N(w).i("M.E"))
return w},
dFx(d){var w
if(!x.j.b(d))return B.u
w=J.bC(d,C.exC(),x.N).bC(0,new C.do6())
w=A.G(w,w.$ti.i("M.E"))
return w},
dVr(d){var w,v,u,t,s=A.ay(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=B.b.u(d[v])
if(u.length===0)continue
t=A.W("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.u(A.aa(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
ao5(d,e,f){var w=x.N,v=x.z
return A.a4(["titulo",d,"palavra_chave",C.SB(A.a4(["titulo",d],w,v)),"resumo",f,"itens",C.dVr(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dEF(d){var w=C.Sk(J.x(d,"titulo")),v=A.W("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.u(A.aa(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
dW0(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aVE(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aT(c8,new C.dpv()))return c9
w=A.a0(c8)
v=new A.a8(c8,new C.dpw(),w.i("a8<1,c>")).bC(0,new C.dpx())
u=A.G(v,v.$ti.i("M.E"))
v=w.i("f_<1,c>")
t=v.i("Y<M.E>")
s=A.G(new A.Y(new A.f_(new A.Y(c8,new C.dpy(),w.i("Y<1>")),new C.dpz(),v),new C.dpA(),t),t.i("M.E"))
r=B.b.u(B.c.gP(C.Sk(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Sk(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.R(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aVE(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.J)(m),++k){j=m[k]
i=J.R(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.u(J.a7(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.u(J.a7(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.u(J.a7(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.W("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a3(h," \u2014 "))}if(n.length!==0)p.push(C.ao5("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.R(d)
a1=C.Sk(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aVE(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.J)(l),++k){a2=l[k]
h=J.R(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.u(J.a7(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.u(J.a7(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.u(J.a7(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.u(J.a7(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a3(h," "))}a8=C.Sk(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.ao5("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aVE(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.J)(t),++k){b1=t[k]
l=J.R(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.u(J.a7(i))
if(f==null)f=""
b2=C.dFx(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.u(J.a7(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a3(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a3(i," "))}if(b0.length!==0)p.push(C.ao5(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a3(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.ao5(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.J)(c8),++k){b7=c8[k]
m=J.R(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.u(J.a7(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.u(J.a7(l))
if(l==null)l=""
i=A.W("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.u(A.aa(l.toLowerCase(),i," "))
if(!A.fu(b8,"nao confunda",0))l=A.fu(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.dFx(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.J)(m),++b9){c0=m[b9]
c1=B.b.cD(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.u(B.b.Y(c0,0,c1)))}}t=C.dVr(b6)
c2=A.ce(t,0,A.cS(8,"count",x.S),A.a0(t).c).bu(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.J)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.ao5("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a3(s," \u2192 ")+".")
for(t=B.c.gR(c8),m=new A.jn(t,new C.dpB());m.q();){l=J.x(t.gC(0),c5)
l=l==null?c4:B.b.u(J.a7(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aT(u,new C.dpC()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aT(u,new C.dpD()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.mw(c8,C.exB())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.ao5("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.ca(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
eCf(d){var w,v,u,t,s,r
for(w=C.aVE(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=J.R(s)
u+=1+C.dFx(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.u(J.a7(r))
if((r==null?"":r).length!==0)++u}return u},
dmm:function dmm(){},
do6:function do6(){},
dpv:function dpv(){},
dpw:function dpw(){},
dpx:function dpx(){},
dpy:function dpy(){},
dpz:function dpz(){},
dpA:function dpA(){},
dpB:function dpB(){},
dpC:function dpC(){},
dpD:function dpD(){},
dFI(d,e){var w,v=B.b.cD(d,"#tema-")
if(v<0)return null
w=B.b.u(B.b.aK(d,v+6))
if(w.length===0)return null
return A.pE("mapas/narracao/"+w+"-b"+B.b.aR(B.m.n(e+1),2,"0")+".mp3")},
erS(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
dUc(d){var w=A.W("\\s+",!0,!1,!1,!1),v=B.b.u(A.aa(d,w," "))
if(v.length===0)return""
v=A.aa(v,"\xa7","par\xe1grafo ")
v=A.aa(v,"\u203a",", ")
w=A.W("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eri(d){var w=new A.jx(d)
return w.cq(w,0,new C.dnG())},
emu(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a2(Math.abs(f),8)]},
erQ(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a2(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a2(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a2(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a2(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a2(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a2(Math.abs(f+e*3),8)]},
epJ(d,e,f){var w,v,u=C.dUc(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a2(Math.abs(f+e*5),8)]
v=B.b.cR(w,":")?u:u[0].toLowerCase()+B.b.aK(u,1)
return w+" "+v},
eqG(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a2(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a2(Math.abs(f+e*13),5)]},
eok(d,e,f){var w=new A.Y(e,new C.dkS(),A.a0(e).i("Y<1>")).a3(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a2(Math.abs(f),4)]},
exW(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.u(B.b.cE(a9,A.W("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.a8(A.a(a6.split("\n"),a3),new C.dvl(),x.e).bC(0,new C.dvm()),a5=A.G(a4,a4.$ti.i("M.E"))
if(a5.length===0)w=""
else w=B.c.gP(a5)===a2&&a5.length>1?A.ce(a5,1,a0,A.a0(a5).c).a3(0,", "):B.c.gP(a5)
v=C.eri(a2)
C.emu(a2,w,v)
u=A.a([new C.G6(-1,"Abertura",C.dFI(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.z(J.x(a8[t],"narrar"),!1)&&!J.z(J.x(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.R(o)
m=n.h(o,a1)
l=m==null?a0:B.b.u(J.a7(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bC(k,C.exD(),q).bC(0,new C.dvn())
j=A.G(m,m.$ti.i("M.E"))}else j=B.u
n=n.h(o,"nota")
i=n==null?a0:B.b.u(J.a7(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.x(a8[a4[h]],a1)
n=n==null?a0:B.b.u(J.a7(n))
g=n==null?"":n}else g=a0
f=A.a([C.erQ(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.epJ(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a2(Math.abs(v+p*7),6)]+" "+C.dUc(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a2(Math.abs(v+p*11),8)])
f.push(C.eqG(g,p,v))
new A.Y(f,new C.dvo(),s).a3(0," ")
u.push(new C.G6(t,l,C.dFI(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.J)(a4),++d){q=J.x(a8[a4[d]],a1)
q=q==null?a0:B.b.u(J.a7(q))
a3.push(q==null?"":q)}C.eok(a2,a3,v)
u.push(new C.G6(s,"Fechamento",C.dFI(a7,a4.length)))
return u},
G6:function G6(d,e,f){this.a=d
this.b=e
this.d=f},
dnG:function dnG(){},
dkS:function dkS(){},
dvl:function dvl(){},
dvm:function dvm(){},
dvn:function dvn(){},
dvo:function dvo(){},
awn:function awn(d){this.a=d
this.b=0},
aqv:function aqv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dVH(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
dWn(d){var w=new A.a8(A.a(d.toLowerCase().split(""),x.s),new C.drE(),x.e).hV(0),v=A.W("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.u(A.aa(w,v," "))},
eqm(d,e){var w=new C.dnh(),v=x.s,u=new A.a8(A.a(e.split(" "),v),w,x.e).dc(0)
return B.c.cF(A.a(d.split(" "),v),new C.dng(u,w))},
SB(d){var w=J.R(d),v=C.dVH(w.h(d,"titulo")),u=A.W(", parte \\d+$",!0,!1,!1,!1),t=C.dWn(B.b.u(A.aa(v,u,""))),s=D.cXd.h(0,t),r=C.dVH(w.h(d,"palavra_chave")),q=C.dWn(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.eqm(q,t)
if(w)return r
if(s!=null)return s
return""},
drE:function drE(){},
dnh:function dnh(){},
dng:function dng(d,e){this.a=d
this.b=e},
etr(d){var w,v,u,t=D.cWF.h(0,d)
if(t!=null)return t
w=A.W("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bD(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.aa(v,"_","-")+".jpg"},
dyz(d){var w=C.etr(d)
return w==null?null:A.pE(w)},
eB6(d,e){var w,v,u=B.b.u(e)
if(u.length!==0)return u
w=D.ajx.h(0,d)
if(w!=null)return w
v=A.W("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bD(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.aa(u,"_","-").toUpperCase()},
euV(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aNi(r,q)}if(u===218)return p
w+=2+s}return p},
dF5(d){var w,v=A.aa(d,"\u203a",">")
v=A.aa(v,"\xb7","-")
v=A.aa(v,"\u2014","-")
v=A.aa(v,"\u2013","-")
v=A.aa(v,"\u2192","->")
v=A.aa(v,"\u201c",'"')
v=A.aa(v,"\u201d",'"')
v=A.aa(v,"\u2018","'")
v=A.aa(v,"\u2019","'")
w=A.W("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.aa(v,w,"")},
a1E(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dF5(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=B.b.e_(B.b.u(w[u]),A.W("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eoa(d){var w=C.dF5(d)
w=A.aa(w,"\\","\\\\")
w=A.aa(w,"(","\\(")
return A.aa(w,")","\\)")},
exm(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.duF(e),a0=new C.duM(),a1=new C.duH(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.at(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.aa(v,"\n"," - "),14,!0,14,64)
u=new C.duJ(a0,d,new C.duK(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a0(t).i("Y<1>")
q=A.G(new A.Y(t,new C.duG(a0),s),s.i("M.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.x(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.n(a0.$1(J.x(q[p],"titulo"))):t+". "+o+" - "+A.n(a0.$1(J.x(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.x(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.R(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.R(k)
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
ew3(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dFz.k(0,a7))return C.eoC(a5,a6,a7,a8,a9,b0)
w=C.exm(a5,a6,a7,a9,b0)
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
t.push(new A.d5([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.a8(s,new C.dtu(),x.cM).a3(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.er("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.J)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.l.aO(f,1)
d=C.dF5(o)
d=A.aa(d,"\\","\\\\")
d=A.aa(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.aa(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fd.bL(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.B4($.wr())
a1=new C.dtv(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.J)(a2),++q)a1.$1(B.b.aR(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.pO()},
eoC(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dlx(),g2=new C.dln(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.aj(g2.$1("cards")),u=new A.jn(v,new C.dlh(g1)),t=x.N,s=x.z,r=x.s;u.q();){q=v.gC(v)
p=J.R(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.at(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.n(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.a4(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.a4(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.at(g2.$1(f2));m=l){l=m+1
t.push(A.a4(["titulo","Decisao "+l+": "+A.n(g1.$1(J.x(J.x(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.n(g1.$1(J.x(J.x(g2.$1(f2),m),"seSim"))),"Se nao: "+A.n(g1.$1(J.x(J.x(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.x(J.x(g2.$1(f2),m),"base"))],v,u))}t.push(A.a4(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.at(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.at(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.euV(g6)
g=!v&&h!=null&&C.dyz(j)!=null
f=new C.dlp()
e=new C.dlv(f)
d=new C.dls(f)
a0=new C.dlg(f)
a1=new A.er("")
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
u=A.n(e.$6(B.c.gP(a2),64,487,24,!0,f4))+"\n"
t.a+=u
if(a2.length>1){u=g0.a
t=A.n(e.$6(A.ce(a2,1,null,x.N).a3(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.n(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dle(g0,a0,f)
a4=new C.dlt(g0,d,e)
a5=new C.dlu(g0,f,a4)
a6=new C.dlm(g0,f)
a7=new C.dlf(a6,648,445)
a8=new C.dlr(g0,a0,f,a6)
a9=new C.dlq(g0,a0,a6)
b0=new C.dlc(g0,f,a0)
b1=new C.dli(g0,f,a6)
b2=new C.dla(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.eB6(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dld(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dlw()
c3=new C.dlk(g1)
c4=new C.dlb(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.J)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aOa([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.R(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(f.$1(s))+" "+A.n(f.$1(d1-6))+" m "+A.n(f.$1(s))+" "+A.n(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.n(m))
s=J.R(d0)
d2=g1.$1(s.h(d0,"titulo"))
t=d2.length
if(t>34)d3=10
else d3=t>26?11:12
d4=B.l.Z(t*d3*0.62+28,90,319)
t=g0.a
r=A.n(d.$5(b8+30,d1-30,d4,26,f3))+"\n"
t.a+=r
r=g0.a
t=A.n(e.$6(d2,b8+44,d1-21,d3,!0,f4))+"\n"
r.a+=t
d5=d1-48
d6=C.SB(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a1E(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7)for(p=C.a1E("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.J)(p),++d9){e0=p[d9]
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
for(t=C.a1E(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.J)(t),++b7){e0=t[b7]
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
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fd.bL(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.jN.cI(0,g6)+"\nendstream")
e7=new A.B4($.wr())
e8=new C.dlj(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.J)(e9),++b7)e8.$1(B.b.aR(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.pO()},
duF:function duF(d){this.a=d},
duM:function duM(){},
duH:function duH(d){this.a=d},
duI:function duI(){},
duK:function duK(d){this.a=d},
duL:function duL(){},
duJ:function duJ(d,e,f){this.a=d
this.b=e
this.c=f},
duG:function duG(d){this.a=d},
dtu:function dtu(){},
dtv:function dtv(d){this.a=d},
dlx:function dlx(){},
dln:function dln(d){this.a=d},
dlo:function dlo(){},
dlh:function dlh(d){this.a=d},
dlp:function dlp(){},
dlv:function dlv(d){this.a=d},
dls:function dls(d){this.a=d},
dlg:function dlg(d){this.a=d},
dle:function dle(d,e,f){this.a=d
this.b=e
this.c=f},
dlt:function dlt(d,e,f){this.a=d
this.b=e
this.c=f},
dlu:function dlu(d,e,f){this.a=d
this.b=e
this.c=f},
dlm:function dlm(d,e){this.a=d
this.b=e},
dlf:function dlf(d,e,f){this.a=d
this.b=e
this.c=f},
dlr:function dlr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dlq:function dlq(d,e,f){this.a=d
this.b=e
this.c=f},
dlc:function dlc(d,e,f){this.a=d
this.b=e
this.c=f},
dli:function dli(d,e,f){this.a=d
this.b=e
this.c=f},
dla:function dla(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dld:function dld(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dlw:function dlw(){},
dlk:function dlk(d){this.a=d},
dll:function dll(){},
dlb:function dlb(d,e){this.a=d
this.b=e},
dlj:function dlj(d){this.a=d},
dH(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
dxc(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.R(d),l=C.dH(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dH(m.h(d,"titulo"))
v=A.W(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.u(A.aa(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.bC(u,C.dGF(),x.N).bC(0,new C.dxd())
t=A.G(m,m.$ti.i("M.E"))}else t=B.u
if(t.length===0)return n
m=B.c.gP(t)
w=A.W("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.aa(m,w,"")
w=A.W("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.u(A.aa(m,w,""))
for(r=0;r<3;++r){q=B.b.cD(s,D.cjZ[r])
if(q>=35&&q<=118){p=B.b.u(B.b.Y(s,0,q))
s=p
break}}if(s.length>118){m=B.b.e_(s,A.W("\\s+",!0,!1,!1,!1))
s=A.ce(m,0,A.cS(16,"count",x.S),A.a0(m).c).a3(0," ")
m=A.W("[,;:]+$",!0,!1,!1,!1)
s=A.aa(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aK(s,1)
return B.b.cR(o,".")?o:o+"."},
ei4(d){return C.dD9(d)},
dD9(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.I(l,k),i=J.R(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cY(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.X.bz(0,h,null)
if(g.b(w))j=J.cY(w,l,k)}catch(t){v=A.a1(t)
u=A.an(t)}l=C.dH(i.h(d,"id"))
k=C.dH(i.h(d,"tipo")).length===0?"mapa_mental":C.dH(i.h(d,"tipo"))
g=C.dH(i.h(d,"categoria"))
s=C.dH(i.h(d,"item_key"))
r=C.dH(i.h(d,"item_label"))
q=C.dH(i.h(d,n)).length===0?C.dH(J.x(j,n)):C.dH(i.h(d,n))
p=j
o=C.dH(i.h(d,m)).length===0?C.dH(J.x(j,m)):C.dH(i.h(d,m))
return new C.iD(l,k,g,s,r,q,p,o,N.a1U(i.h(d,"views")))},
aW5(d){var w,v,u,t,s,r=A.I(x.N,x.b)
for(w=J.cT(d),v=w.gR(d);v.q();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bq(r.bm(0,u.d,new C.dpF()),t,u.r)}v=A.a([],x.B)
for(w=w.gR(d);w.q();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aMV(C.dW0(t,s==null?U.vh:s)))}else v.push(u)}return v},
aW6(d){var w=0,v=A.l(x.v),u,t,s,r,q,p,o,n,m
var $async$aW6=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=A.I(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bq(m.bm(0,r.d,new C.dpE()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=U.vh
n=r.aMV(C.dW0(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fS(B.a5,null,q),$async$aW6)
case 8:o=0
case 7:case 4:d.length===t||(0,A.J)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aW6,v)},
dGA(d){var w=B.b.cE(B.b.u(d),A.W("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.u(B.b.cE(B.b.cE(B.b.cE(w,A.W("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.W("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.W("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
Ss(d,e,f){var w,v,u=B.b.cE(B.b.u(e),A.W("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.e0(u)
return d.a+"#"+w+"-"+A.aa(v," ","-")},
aWo(d){var w,v=B.b.e_(d.e,A.W("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.a8(v,new C.dqT(),A.a0(v).i("a8<1,c>")).bC(0,new C.dqU())
w=A.G(v,v.$ti.i("M.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a3(w," \u203a ")},
ey5(d,e){var w,v,u,t,s=new C.dvQ(),r=D.pc.h(0,B.b.u(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aWo(d)
v=s.$1(A.aa(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cR(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.L5(B.b.Y(v,0,180-t.length))+t}return v+".pdf"},
dW4(d){var w,v=B.b.u(d.b)
if(v.length!==0){w=A.W("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.W("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
dY5(d){var w=E.e0(B.b.u(d))
if(B.b.S(w,"parte"))return 0
if(B.b.S(w,"livro"))return 1
if(B.b.S(w,"titulo"))return 2
if(B.b.S(w,"capitulo"))return 3
if(B.b.S(w,"subsecao"))return 5
if(B.b.S(w,"secao"))return 4
if(B.b.S(w,"anexo"))return 0
return null},
eql(d,e){var w,v,u=d.toUpperCase()
if(D.dG6.k(0,u))return u
w=A.W("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dGC.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aK(v,1)},
dVI(d){var w,v=B.b.e_(B.b.u(d),A.W("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eql(v[w],w===0))
return B.c.a3(u," ")},
eB0(d){var w,v,u,t=d.b,s=C.dVI(B.b.u(t)),r=B.b.u(d.d)
if(r.length===0){w=new A.a8(A.a(d.c.split("\n"),x.s),new C.dxi(),x.e).bC(0,new C.dxj())
v=A.G(w,w.$ti.i("M.E"))
if(v.length>1)r=B.c.a3(B.c.fn(v,1)," ")}w=A.W("\\s+",!0,!1,!1,!1)
r=B.b.u(A.aa(r,w," "))
if(r.length===0||E.e0(r)===E.e0(t))return s
u=r===r.toUpperCase()?C.dVI(r):r
return s+" \xb7 "+u},
esM(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=s.b
q=C.dY5(r)
if(q!=null&&!C.dW4(s)){u&1&&A.bI(p,16)
B.c.agU(p,new C.dpV(q),!0)
p.push(new A.V(q,C.eB0(s)))
continue}if(!C.dW4(s))continue
o.push(s.f.length!==0?s:new C.qU(s.a,r,s.c,s.d,s.e,new A.a8(p,new C.dpW(),v).a3(0," \u203a "),s.r))}return o},
dX8(d,e){var w,v=E.e0(e)
if(v.length===0)return d
w=A.a0(d).i("Y<1>")
w=A.G(new A.Y(d,new C.dsI(v),w),w.i("M.E"))
return w},
eBO(d,e){var w=A.G(d,x.L)
B.c.by(w,new C.dyg(new C.dyh(A.ea(e))))
return A.ce(w,0,A.cS(15,"count",x.S),A.a0(w).c).bu(0)},
KL(){var w,v
try{w=$.bb().b
w===$&&A.f()
return w}catch(v){return null}},
dWm(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.S(f,"Estatuto"))return"estatutos"
if(B.QR.k(0,e))return"leis_penais"
w=A.W("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.S(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.S(d,"Decreto"))return"decretos"
if(B.QU.k(0,e))return"leis_especiais"
return"ordinarias"},
aWu(){var w=0,v=A.l(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aWu=A.h(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.Tw("mapas/leis_catalogo_reserva.json"),$async$aWu)
case 3:b2=b7
b3=b2==null||b2.length===0?K.bx:J.dp(x.j.a(B.X.bz(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.aj(b3);f.q();){e=f.gC(f)
d=J.R(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.u(J.a7(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.u(J.a7(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.u(J.a7(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.u(J.a7(a3))
a4=C.dWm(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.u(J.a7(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.u(J.a7(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.u(J.a7(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.u(J.a7(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.u(J.a7(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.u(J.a7(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.u(J.a7(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.u(J.a7(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.u(J.a7(e))
if(e==null)e=""
J.bc(b4,new C.j6("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.KL()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a1("vade_mecum_leis").aI(0,"id, nome, slug").cf(0,"nome",!0).bR(500).aJ(0,B.bk),$async$aWu)
case 10:q=b7
f=x.N
e=x.P
p=A.I(f,e)
o=A.I(f,e)
for(f=J.dp(q,e),d=A.N(f),f=new A.b_(f,f.gD(f),d.i("b_<aU.E>")),d=d.i("aU.E");f.q();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.x(n,"slug")
a0=a0==null?null:B.b.u(J.a7(a0))
J.bq(p,E.e0(a0==null?"":a0),n)
a0=J.x(n,"nome")
a0=a0==null?null:B.b.u(J.a7(a0))
J.bq(o,E.e0(a0==null?"":a0),n)}for(m=0;m<J.at(b4);++m){n=J.x(p,E.e0(J.x(b4,m).r))
l=n==null?J.x(o,E.e0(J.x(b4,m).b)):n
if(l!=null){f=m
d=J.x(b4,m)
a0=J.x(l,"id")
a0=a0==null?null:B.b.u(J.a7(a0))
if(a0==null)a0=""
J.bq(b4,f,new C.j6(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.a8(f,new C.dra(),A.a0(f).i("a8<1,c>")).dc(0)
f=b4
j=new A.a8(f,new C.drb(),A.a0(f).i("a8<1,c>")).dc(0)
for(f=J.dp(q,e),e=A.N(f),f=new A.b_(f,f.gD(f),e.i("b_<aU.E>")),e=e.i("aU.E");f.q();){d=f.d
i=d==null?e.a(d):d
d=J.x(i,"nome")
a9=d==null?null:B.b.u(J.a7(d))
h=a9==null?"":a9
d=J.x(i,"slug")
d=d==null?null:B.b.u(J.a7(d))
if((d==null?"":d).length===0){d=E.e0(h)
b0=A.aa(d," ","-")}else{d=J.x(i,"slug")
d=d==null?null:B.b.u(J.a7(d))
b0=d==null?"":d}g=b0
if(J.at(h)===0||J.lX(k,E.e0(h))||J.lX(j,E.e0(g)))continue
J.bc(k,E.e0(h))
J.bc(j,E.e0(g))
d=A.n(g)
a0=A.n(h)
a1=C.dWm("",g,h,"")
a2=J.x(i,"id")
a2=a2==null?null:B.b.u(J.a7(a2))
if(a2==null)a2=""
J.bc(b4,new C.j6("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.k($async$aWu,v)},
eCj(d){var w,v=A.W("\\s+",!0,!1,!1,!1),u=B.b.cE(B.b.u(A.aa(d,v," ")),A.W("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.W("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.u(B.b.cE(A.aa(u,v,""),A.W("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.W("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bD(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aWr(d){return C.etx(d)},
etx(d){var w=0,v=A.l(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aWr=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dEj.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dEq.bm(0,m,new C.dqZ(d))
t=3
w=6
return A.b(q,$async$aWr)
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
p=$.dEq.h(0,m)
o=q
if(p==null?o==null:p===o)$.dEq.H(0,m)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aWr,v)},
djQ(d){var w=0,v=A.l(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$djQ=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.u(g)
e=A.W("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.v6
w=1
break}w=3
return A.b(A9.a1O(d.b,f,d.w),$async$djQ)
case 3:t=a1
s=A.a([],x.I)
for(e=J.R(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.R(p)
n=o.h(p,"texto")
m=n==null?null:B.b.u(J.a7(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.u(J.a7(n))
l=C.ey8(n==null?"":n,m)
n=C.dY5(l)==null
k=A.W("^\\d",!0,!1,!1,!1)
if(!k.b.test(l)&&n||m.length===0)continue
n=o.h(p,"id")
n=n==null?null:B.b.u(J.a7(n))
if((n==null?"":n).length===0)n=r+l
else{n=o.h(p,"id")
n=n==null?null:B.b.u(J.a7(n))
if(n==null)n=""}k=o.h(p,"epigrafe")
k=k==null?null:B.b.u(J.a7(k))
if(k==null)k=""
j=N.a1U(o.h(p,"ordem"))===0?q:N.a1U(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.u(J.a7(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.u(J.a7(o))
if(o==null)o=""
s.push(new C.qU(n,l,m,k,j,i,E.e0("art "+l+" "+o+" "+m)))}h=C.esM(s)
if(h.length!==0)$.dEj.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$djQ,v)},
ey8(d,e){var w=A.W("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bD(B.b.u(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.G(new A.e_(A.a([u,v?null:w.b[3]],x.d4),t),t.i("M.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.a8(s,new C.dw4(),A.a0(s).i("a8<1,c>")).a3(0,"-")
return B.b.u(d)},
drx(d){return C.etL(d)},
etL(d){var w=0,v=A.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$drx=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.KL()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a1("vade_mecum_artigos").aI(0,"texto").ac("id",d).f9().aJ(0,B.ib),$async$drx)
case 7:r=f
o=r
o=C.dH(o==null?null:J.x(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.a1(l)
p=A.an(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$drx,v)},
dY9(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.R(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.X.bz(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.c5(e,v,u):A.I(v,u)
for(s=0;s<5;++s){r=D.cIW[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dH(f.h(d,h)).length!==0?C.dH(f.h(d,h)):C.dH(f.h(d,"chave"))
if(q.length===0){p=C.dH(f.h(d,"lei_slug"))
o=C.dH(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.e0(o)
q="lei:"+p+"#art-"+A.aa(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dH(f.h(d,"id"))
if(C.dH(f.h(d,"tipo")).length!==0)m=C.dH(f.h(d,"tipo"))
else m=C.dH(f.h(d,"formato")).length!==0?C.dH(f.h(d,"formato")):"mapa_mental"
l=C.dH(f.h(d,"categoria"))
k=C.dH(f.h(d,g)).length!==0?C.dH(f.h(d,g)):C.dH(f.h(d,"label"))
j=C.dH(f.h(d,"titulo"))
i=C.dH(f.h(d,"fonte"))
f=f.h(d,"views")
return A.a4(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dHx(d){var w,v,u=A.a([],x.B)
for(w=J.aj(d);w.q();){v=C.dY9(w.gC(w))
if(v!=null)u.push(C.dD9(v))}w=x.cb
u=A.G(new A.Y(u,new C.dyH(),w),w.i("M.E"))
return u},
aWz(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aWz=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.KL()
if(k==null){u=D.Et
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.at(r)<2e4)){w=8
break}w=9
return A.b(k.a1("visuais_juridicos").aI(0,y.o).cf(0,"created_at",!1).mC(J.at(r),J.at(r)+999).aJ(0,B.hg),$async$aWz)
case 9:q=e
p=J.dp(q,m)
if(J.at(p)===0){w=8
break}J.ev(r,p)
if(J.at(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.a8(m,C.dXT(),A.a0(m).i("a8<1,iD>")).bC(0,new C.drq())
m=A.G(m,m.$ti.i("M.E"))
w=10
return A.b(C.aW6(m),$async$aWz)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a1(j)
n=A.an(j)
u=D.Et
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aWz,v)},
dUT(d){var w=x.N,v=x.z
return x.f.b(d)?J.mB(d,new C.dn4(),w,v):A.I(w,v)},
dr4(){return C.etA()},
etA(){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dr4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p={}
o=C.KL()
if(o==null){u=D.bjE
w=1
break}t=o.gaL().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.I(x.N,x.P)
t=new C.dr9(p,s,o,q)
w=3
return A.b(A.ez(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dr7(o,r,q).$0(),new C.dr8(p,o).$0()],x.fG),!1,x.H),$async$dr4)
case 3:u=new C.a64(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dr4,v)},
aWS(d,e,f){return C.ewq(d,e,f)},
ewq(d,e,f){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$aWS=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.KL()
n=o
if(n==null)q=null
else{n=n.gaL().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a1("mapas_favoritos").hw(A.a4(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aQ(Date.now(),0,!1).dA().cc()],x.N,x.K),"user_id,chave").aJ(0,B.ib),$async$aWS)
case 10:w=8
break
case 9:w=11
return A.b(o.a1("mapas_favoritos").he(0).ac("user_id",r.a).ac("chave",d).aJ(0,B.ib),$async$aWS)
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
return A.k($async$aWS,v)},
dx2(d,e){return C.ezs(d,e)},
ezs(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dx2=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.KL()
n=o
if(n==null)q=null
else{n=n.gaL().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a1("mapas_recentes").hw(A.a4(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aQ(Date.now(),0,!1).dA().cc()],x.N,x.K),"user_id,chave").aJ(0,B.ib),$async$dx2)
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
return A.k($async$dx2,v)},
etH(){var w=$.dnq
return w==null?$.dnq=new C.drr().$0():w},
eud(d){var w=A.a0(d),v=w.i("f_<1,c>")
return A.cz(new A.f_(new A.Y(d,new C.drY(),w.i("Y<1>")),new C.drZ(),v),v.i("M.E")).a},
a1y(d,e){var w=0,v=A.l(x.v),u,t,s,r,q,p
var $async$a1y=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A6.LQ(r),$async$a1y)
case 3:q=g
if(x.j.b(q)&&J.ct(q)){r=J.fO(q,x.f)
u=C.dHx(A.f4(r,new C.dmW(),r.$ti.i("M.E"),x.P))
w=1
break}w=4
return A.b(C.a1P(d,"",50),$async$a1y)
case 4:t=g
w=J.bD(t)&&B.b.u(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a1P("",B.b.u(e).toLowerCase(),5000),$async$a1y)
case 7:s=p.cm(g,new C.dmX(d))
t=A.G(s,s.$ti.i("M.E"))
case 6:w=J.ct(t)?8:9
break
case 8:w=10
return A.b(A6.LP(r,t),$async$a1y)
case 10:case 9:u=C.dHx(t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a1y,v)},
aVl(d,e,f){return C.en9(d,e,f)},
en9(d,e,f){var w=0,v=A.l(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aVl=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a1y(d,e),$async$aVl)
case 3:h=a1
w=J.bD(h)?4:5
break
case 4:r=C.KL()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a1("visuais_juridicos").aI(0,y.o).ac("item_key",d).cf(0,"created_at",!1).aJ(0,B.ib),$async$aVl)
case 12:q=a1
n=J.dp(q,x.P)
n=new A.a8(n,C.dXT(),A.N(n).i("a8<aU.E,iD>")).bC(0,new C.djV())
m=A.G(n,n.$ti.i("M.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.a1(g)
o=A.an(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aW5(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aVl,v)},
etC(d,e){var w=C.Ss(new C.j6("lei:"+B.b.u(d),"","","","","","","",""),e,"artigo")
return $.dTp.bm(0,w,new C.dre(d,e,w))},
aW2(d,e,f){var w=0,v=A.l(x.cJ),u,t,s
var $async$aW2=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.etC(e,f),$async$aW2)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bs(new C.dp_(s),null,x.H)
w=4
return A.b(A.ai(d,!1).aq(t),$async$aW2)
case 4:u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aW2,v)},
dMa(d){return new C.zF(d)},
dtx(d,e,f,g,h){return C.ew5(d,e,f,g,h)},
ew5(d,e,a0,a1,a2){var w=0,v=A.l(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dtx=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.KL()
if(g==null)throw A.y(D.bjF)
r=g.gaL().e.a
if(r==null)throw A.y(D.bjI)
t=4
l=g.ax
l===$&&A.f()
k=x.N
j=A.a4(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.jK("visual-juridico-gerar",A.a4(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aJ(0,B.KS),$async$dtx)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.X.bz(0,p,null)
l=x.f
if(l.b(p)&&J.x(p,"error")!=null){l=C.dMa(C.dH(J.x(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.x(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bjG)
n=C.dD9(J.cY(o,k,x.z))
l=n.r
if(l.gae(l))throw A.y(D.bjH)
l=B.c.gP(C.aW5(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a1(f)
if(l instanceof C.zF)throw f
else{m=l
l=C.dMa("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dtx,v)},
egt(){return new C.J5(null)},
dxd:function dxd(){},
Z3:function Z3(d,e,f){this.c=d
this.d=e
this.a=f},
aSz:function aSz(d,e){var _=this
_.d=$
_.e=!1
_.ce$=d
_.au$=e
_.c=_.a=null},
dgL:function dgL(d,e){this.a=d
this.b=e},
aLh:function aLh(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
j6:function j6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
qU:function qU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
iD:function iD(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dpF:function dpF(){},
dpE:function dpE(){},
dqT:function dqT(){},
dqU:function dqU(){},
dvQ:function dvQ(){},
dxi:function dxi(){},
dxj:function dxj(){},
dpV:function dpV(d){this.a=d},
dpW:function dpW(){},
dsI:function dsI(d){this.a=d},
dyh:function dyh(d){this.a=d},
dyg:function dyg(d){this.a=d},
dra:function dra(){},
drb:function drb(){},
dqZ:function dqZ(d){this.a=d},
dw4:function dw4(){},
dyH:function dyH(){},
drq:function drq(){},
Cz:function Cz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a64:function a64(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dn4:function dn4(){},
dr9:function dr9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dr7:function dr7(d,e,f){this.a=d
this.b=e
this.c=f},
dr8:function dr8(d,e){this.a=d
this.b=e},
dr5:function dr5(){},
dr6:function dr6(){},
drr:function drr(){},
drY:function drY(){},
drZ:function drZ(){},
dmW:function dmW(){},
dmX:function dmX(d){this.a=d},
djV:function djV(){},
dre:function dre(d,e,f){this.a=d
this.b=e
this.c=f},
dp_:function dp_(d){this.a=d},
zF:function zF(d){this.a=d},
ad2:function ad2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEy:function aEy(d,e){var _=this
_.e=_.d=$
_.f=!1
_.ce$=d
_.au$=e
_.c=_.a=null},
bRa:function bRa(d,e){this.a=d
this.b=e},
al7:function al7(d){this.a=d},
aS_:function aS_(d,e){var _=this
_.d=$
_.e=!1
_.ce$=d
_.au$=e
_.c=_.a=null},
dfd:function dfd(d){this.a=d},
dfc:function dfc(d){this.a=d},
J5:function J5(d){this.a=d},
akA:function akA(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cYg:function cYg(d){this.a=d},
cXT:function cXT(){},
cXU:function cXU(){},
cXV:function cXV(){},
cXW:function cXW(){},
cXX:function cXX(){},
cXY:function cXY(d,e,f){this.a=d
this.b=e
this.c=f},
cXZ:function cXZ(d){this.a=d},
cY_:function cY_(){},
cY0:function cY0(){},
cXP:function cXP(d,e){this.a=d
this.b=e},
cXQ:function cXQ(d){this.a=d},
cYh:function cYh(){},
cXR:function cXR(){},
cXS:function cXS(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cXE:function cXE(d,e,f){this.a=d
this.b=e
this.c=f},
cXC:function cXC(d){this.a=d},
cXD:function cXD(d){this.a=d},
cYv:function cYv(d,e){this.a=d
this.b=e},
cYu:function cYu(d){this.a=d},
cXo:function cXo(d,e,f){this.a=d
this.b=e
this.c=f},
cXp:function cXp(d,e){this.a=d
this.b=e},
cXq:function cXq(d){this.a=d},
cXr:function cXr(){},
cXs:function cXs(d,e){this.a=d
this.b=e},
cXt:function cXt(d){this.a=d},
cXu:function cXu(d,e){this.a=d
this.b=e},
cXv:function cXv(d,e){this.a=d
this.b=e},
cXw:function cXw(d){this.a=d},
cZ4:function cZ4(d){this.a=d},
cZ5:function cZ5(d){this.a=d},
cZ6:function cZ6(d){this.a=d},
cYS:function cYS(d){this.a=d},
cYT:function cYT(d,e,f){this.a=d
this.b=e
this.c=f},
cYU:function cYU(d){this.a=d},
cXx:function cXx(d){this.a=d},
cXy:function cXy(d,e){this.a=d
this.b=e},
cY5:function cY5(){},
cY6:function cY6(){},
cY7:function cY7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cY4:function cY4(d){this.a=d},
cXO:function cXO(d,e){this.a=d
this.b=e},
cYB:function cYB(){},
cYA:function cYA(d){this.a=d},
cYV:function cYV(){},
cYW:function cYW(d,e){this.a=d
this.b=e},
cYC:function cYC(d){this.a=d},
cYD:function cYD(d,e){this.a=d
this.b=e},
cYf:function cYf(){},
cXF:function cXF(d){this.a=d},
cXG:function cXG(d){this.a=d},
cXH:function cXH(d){this.a=d},
cXI:function cXI(d){this.a=d},
cXK:function cXK(d){this.a=d},
cXJ:function cXJ(d,e){this.a=d
this.b=e},
cXL:function cXL(d,e){this.a=d
this.b=e},
cYF:function cYF(){},
cYE:function cYE(d,e){this.a=d
this.b=e},
cXN:function cXN(d,e){this.a=d
this.b=e},
cXM:function cXM(d,e){this.a=d
this.b=e},
cYa:function cYa(d){this.a=d},
cY9:function cY9(d){this.a=d},
cY8:function cY8(d,e){this.a=d
this.b=e},
cXl:function cXl(d,e){this.a=d
this.b=e},
cXm:function cXm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cXk:function cXk(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cXj:function cXj(d,e,f,g,h,i,j,k,l,m){var _=this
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
cXf:function cXf(d){this.a=d},
cXg:function cXg(d,e){this.a=d
this.b=e},
cXe:function cXe(d,e){this.a=d
this.b=e},
cXi:function cXi(){},
cXh:function cXh(d,e){this.a=d
this.b=e},
cYl:function cYl(d){this.a=d},
cYn:function cYn(d,e){this.a=d
this.b=e},
cYm:function cYm(d,e){this.a=d
this.b=e},
cYi:function cYi(d,e){this.a=d
this.b=e},
cYH:function cYH(d,e){this.a=d
this.b=e},
cYG:function cYG(d,e){this.a=d
this.b=e},
cYd:function cYd(d,e){this.a=d
this.b=e},
cYc:function cYc(d,e){this.a=d
this.b=e},
cYe:function cYe(d){this.a=d},
cYb:function cYb(d){this.a=d},
cY3:function cY3(d,e){this.a=d
this.b=e},
cY2:function cY2(d,e){this.a=d
this.b=e},
cZ_:function cZ_(d){this.a=d},
cZ0:function cZ0(d){this.a=d},
cZ1:function cZ1(d){this.a=d},
cZ2:function cZ2(d){this.a=d},
cZ3:function cZ3(d){this.a=d},
cYx:function cYx(d,e){this.a=d
this.b=e},
cYy:function cYy(d,e){this.a=d
this.b=e},
cYw:function cYw(d){this.a=d},
cYz:function cYz(d){this.a=d},
cY1:function cY1(d,e,f){this.a=d
this.b=e
this.c=f},
cXn:function cXn(d){this.a=d},
cYQ:function cYQ(){},
cYR:function cYR(){},
cYZ:function cYZ(d,e,f){this.a=d
this.b=e
this.c=f},
cYY:function cYY(d){this.a=d},
cYX:function cYX(d,e){this.a=d
this.b=e},
cYt:function cYt(){},
cYr:function cYr(d,e){this.a=d
this.b=e},
cYq:function cYq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cYs:function cYs(){},
cYo:function cYo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYp:function cYp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cXz:function cXz(d){this.a=d},
cXB:function cXB(d,e){this.a=d
this.b=e},
cXA:function cXA(d,e){this.a=d
this.b=e},
cYJ:function cYJ(d){this.a=d},
cYK:function cYK(d,e){this.a=d
this.b=e},
cYL:function cYL(d,e){this.a=d
this.b=e},
cYM:function cYM(d,e){this.a=d
this.b=e},
cYN:function cYN(){},
cYO:function cYO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cYP:function cYP(d){this.a=d},
cYI:function cYI(d){this.a=d},
cYj:function cYj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYk:function cYk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a_R:function a_R(d,e){this.c=d
this.a=e},
JR:function JR(d,e){this.c=d
this.a=e},
alV:function alV(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dhP:function dhP(d,e){this.a=d
this.b=e},
dhN:function dhN(d,e){this.a=d
this.b=e},
di7:function di7(d){this.a=d},
dib:function dib(d){this.a=d},
dic:function dic(d,e){this.a=d
this.b=e},
did:function did(d){this.a=d},
die:function die(d){this.a=d},
dhO:function dhO(d){this.a=d},
di0:function di0(d,e){this.a=d
this.b=e},
di2:function di2(d){this.a=d},
di1:function di1(){},
dia:function dia(){},
di9:function di9(d){this.a=d},
di6:function di6(d){this.a=d},
di3:function di3(d){this.a=d},
di4:function di4(d){this.a=d},
di5:function di5(d){this.a=d},
dif:function dif(d,e){this.a=d
this.b=e},
dig:function dig(d){this.a=d},
dih:function dih(d,e,f){this.a=d
this.b=e
this.c=f},
dii:function dii(d){this.a=d},
dij:function dij(d,e){this.a=d
this.b=e},
di_:function di_(d,e,f){this.a=d
this.b=e
this.c=f},
dhV:function dhV(d,e){this.a=d
this.b=e},
dhW:function dhW(d){this.a=d},
dhS:function dhS(){},
dhT:function dhT(d,e,f){this.a=d
this.b=e
this.c=f},
dhR:function dhR(d,e,f){this.a=d
this.b=e
this.c=f},
dhU:function dhU(d,e,f){this.a=d
this.b=e
this.c=f},
dhZ:function dhZ(){},
di8:function di8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dhY:function dhY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dhX:function dhX(d){this.a=d},
dhQ:function dhQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
agt:function agt(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ccW:function ccW(){},
ccZ:function ccZ(){},
ccY:function ccY(d,e,f){this.a=d
this.b=e
this.c=f},
ccX:function ccX(d,e,f){this.a=d
this.b=e
this.c=f},
ccV:function ccV(){},
cd_:function cd_(d,e,f){this.a=d
this.b=e
this.c=f},
aHB:function aHB(d){this.a=d},
aPV:function aPV(d){this.a=d},
aGH:function aGH(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXK:function bXK(d){this.a=d},
aT0:function aT0(d,e,f){this.b=d
this.c=e
this.a=f},
dh4:function dh4(d,e){this.a=d
this.b=e},
af8:function af8(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
af9:function af9(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
c2T:function c2T(d){this.a=d},
c2U:function c2U(d,e){this.a=d
this.b=e},
c2V:function c2V(d){this.a=d},
c2Y:function c2Y(){},
c2W:function c2W(d){this.a=d},
c2X:function c2X(d){this.a=d},
amf:function amf(){},
anx:function anx(){},
anD:function anD(){},
azf:function azf(d,e,f,g){var _=this
_.dm$=d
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
aOG:function aOG(){},
av0:function av0(d,e,f){this.e=d
this.c=e
this.a=f},
afS:function afS(d,e,f,g,h){var _=this
_.W=d
_.av=e
_.O$=f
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
aB2:function aB2(d,e){this.c=d
this.a=e},
aQg:function aQg(d,e,f){var _=this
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
a1P(d,e,f){return C.etd(d,e,f)},
etd(a3,a4,a5){var w=0,v=A.l(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a1P=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A9.dFU()
if(a0==null){u=K.bx
w=1
break}i=A.a([],x.J)
h=B.b.u(a3)
g=h.length!==0
if(g)i.push(new A.V("item_key",h))
if(g)i.push(new A.V("chave",h))
h=B.b.u(a4)
if(h.length!==0)i.push(new A.V("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
case 9:if(!(J.at(r)<a5)){w=10
break}w=11
return A.b(a0.a1("mapas_conteudo").ig(0).mC(J.at(r),J.at(r)+999).aJ(0,B.hg),$async$a1P)
case 11:q=a7
p=J.dp(q,i)
if(J.at(p)===0){w=10
break}J.ev(r,p)
if(J.at(p)<1000){w=10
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
o=A.a1(a1)
n=A.an(a1)
u=K.bx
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
return A.b(a0.a1("mapas_conteudo").ig(0).ac(m,l).bR(a5).aJ(0,B.bk),$async$a1P)
case 19:k=a7
j=J.dp(k,g)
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
case 18:case 13:i.length===h||(0,A.J)(i),++e
w=12
break
case 14:u=K.bx
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a1P,v)}},D,E,H,A6,A7,F,N,A8,A9,K,U,O,B0,B1,A_,B2,Aa,B3,B4,Ab,B5,B6,B7,Ac,Ad,B8,Ae,B9,Ba,Af,Bb,Ag,Ah,Bc,Bd,Ai,Be,Bf,Bg,Bh,Bi,Aj,Bj,Bk,Ak,Bl,Al,Bm,Bn,Bo,Bp,Bq,Br,Bs,Bt,Bu,Am,Bv,Bw,An,Ao,Ap,Bx,By,Bz,BA,BB,BC,BD,BE,BF,BG
J=c[1]
A=c[0]
B=c[2]
Aq=c[198]
Ar=c[207]
V=c[805]
As=c[220]
At=c[206]
Au=c[409]
Av=c[654]
W=c[660]
Aw=c[651]
P=c[791]
Ax=c[339]
A0=c[371]
Ay=c[789]
Az=c[606]
AA=c[555]
AB=c[809]
AC=c[758]
AD=c[254]
AE=c[550]
AF=c[290]
AG=c[460]
AH=c[690]
AI=c[566]
AJ=c[280]
Q=c[272]
AK=c[467]
AL=c[801]
X=c[415]
I=c[405]
R=c[479]
S=c[718]
L=c[715]
AM=c[348]
AN=c[548]
AO=c[323]
AP=c[488]
AQ=c[735]
A1=c[424]
AR=c[366]
AS=c[568]
G=c[233]
AT=c[395]
AU=c[696]
A2=c[446]
AV=c[282]
T=c[242]
AW=c[703]
A3=c[740]
AX=c[406]
M=c[433]
AY=c[390]
AZ=c[605]
Y=c[744]
Z=c[284]
A4=c[337]
A5=c[787]
B_=c[786]
C=a.updateHolder(c[7],C)
D=c[782]
E=c[127]
H=c[788]
A6=c[208]
A7=c[663]
F=c[790]
N=c[150]
A8=c[784]
A9=c[205]
K=c[243]
U=c[331]
O=c[174]
B0=c[785]
B1=c[795]
A_=c[612]
B2=c[173]
Aa=c[808]
B3=c[491]
B4=c[392]
Ab=c[393]
B5=c[783]
B6=c[764]
B7=c[793]
Ac=c[666]
Ad=c[752]
B8=c[252]
Ae=c[412]
B9=c[798]
Ba=c[281]
Af=c[256]
Bb=c[799]
Ag=c[803]
Ah=c[668]
Bc=c[294]
Bd=c[802]
Ai=c[800]
Be=c[512]
Bf=c[523]
Bg=c[797]
Bh=c[321]
Bi=c[804]
Aj=c[806]
Bj=c[810]
Bk=c[490]
Ak=c[610]
Bl=c[807]
Al=c[659]
Bm=c[336]
Bn=c[796]
Bo=c[711]
Bp=c[486]
Bq=c[408]
Br=c[524]
Bs=c[193]
Bt=c[235]
Bu=c[427]
Am=c[267]
Bv=c[792]
Bw=c[731]
An=c[374]
Ao=c[229]
Ap=c[239]
Bx=c[199]
By=c[444]
Bz=c[448]
BA=c[432]
BB=c[794]
BC=c[283]
BD=c[655]
BE=c[466]
BF=c[495]
BG=c[652]
C.G6.prototype={}
C.awn.prototype={
vS(d){return this.bWs(d)},
bWs(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$vS=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aT("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.b0(0),$async$vS)
case 7:if(!J.z(q,r.b)){w=1
break}w=8
return A.b(A.aqT(k),$async$vS)
case 8:p=f
if(!J.z(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.aXC(p),$async$vS)
case 12:w=10
break
case 11:w=13
return A.b(m.LN(k),$async$vS)
case 13:A.a3J(k,!1)
case 10:w=14
return A.b(m.hj(1),$async$vS)
case 14:if(!J.z(q,r.b)){w=1
break}w=15
return A.b(m.dX(0),$async$vS)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a1(j)
n=A.an(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$vS,v)},
hE(){var w=0,v=A.l(x.H),u=this
var $async$hE=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.b0(0),$async$hE)
case 2:return A.j(null,v)}})
return A.k($async$hE,v)},
lQ(){var w=0,v=A.l(x.H),u=this
var $async$lQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lQ)
case 2:return A.j(null,v)}})
return A.k($async$lQ,v)}}
C.aqv.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.p(999)
if(v){u=A.aW(B.f,D.IQ,B.BG,p,D.bvb,p,p,q.y,B.W,p,A.fA(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.j_,p),"Bloco anterior",B.ej)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.fA(p,D.cS,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.j_,p)
u=A.dF(B.x,A.K(A.a([u,A.aW(B.f,D.aFI,p,p,A.al(t?B4.Na:Ab.jx,p,p,p,p,22),p,D.ax_,q.x,B.W,p,r,s,B.ej),A.aW(B.f,D.IQ,B.BG,p,D.bu_,p,p,q.z,B.W,p,A.fA(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.j_,p),"Pr\xf3ximo bloco",B.ej),A.aW(B.f,D.IQ,B.BG,p,D.brG,p,p,q.Q,B.W,p,A.fA(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.j_,p),"Parar narra\xe7\xe3o",B.ej)],x.p),B.j,p,B.ak,B.J,0,p,p),B.h,B.b4)}else{u=A.bW(D.cS,p,p,p,p,B.f,p,B5.pl,B.Zj,p,new A.bh(A.p(12),B.z),p,p,p)
u=A.dF(B.x,T.d3(D.btf,D.ax_,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B6.hX,p,p,p),q.x,u),B.h,B.b4)}return A.aR(!1,B.D,!0,o,new A.ac(p,52,new A.aO(B.U,p,B.a1,B.r,A.a([A.cW(0,A.aZ(u,p,p,p),p),A.bj(0,A.cF(D.aEM,A.eI(D.aRs,p,p,p,3,p,p,B.l.Z(w,0,1),D.azg),B.V,p),p,p,0,0,p,p)],x.p),p),p),B.h,B.Xb,0,D.f5K,p,p,p,p,B.O)}}
C.Z3.prototype={
M(){return new C.aSz(null,null)}}
C.aSz.prototype={
a0(){var w,v=this
v.a6()
w=A.cp(null,D.b08,null,1,null,v)
v.d!==$&&A.bX()
v.d=w},
b7(){var w,v=this
v.bK()
w=v.c
w.toString
if(A.af(w,B.aV,x.w).w.ax){w=v.d
w===$&&A.f()
w.b0(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.f()
w.mu(0,0)},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b48()},
A(d){var w=null,v=A.af(d,B.aV,x.w).w,u=this.d
u===$&&A.f()
return new A.fb(!0,new A.dV(new A.ac(32,32,A.dq(u,new C.dgL(this,v.ax),w,w),w),w),w)}}
C.aLh.prototype={
aH(d,e){var w,v,u,t,s,r,q=this,p=new A.v(e.a/2,e.b/2)
if(q.e){$.aG()
w=A.b0()
w.r=q.d.j(0.32).gB(0)
w.b=B.bd
w.c=2
d.aZ(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a2(v+D.coy[t],1)
$.aG()
r=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.bd
r.c=1.7
d.aZ(p,5+10*s,r)}},
cT(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.t(0,w.d)||d.e!==w.e}}
C.j6.prototype={}
C.qU.prototype={}
C.iD.prototype={
aMV(d){var w=this
return new C.iD(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)}}
C.Cz.prototype={}
C.a64.prototype={}
C.zF.prototype={
n(d){return this.a},
$ibr:1}
C.ad2.prototype={
M(){return new C.aEy(null,null)}}
C.aEy.prototype={
a0(){var w,v,u=this,t=null
u.a6()
w=A.cp(t,D.b_D,t,1,t,u)
u.d!==$&&A.bX()
u.d=w
v=B.l.Z(u.a.e*0.16,0,0.55)
w=A.dr(new A.fm(v,v+0.42,B.h_),w,t)
u.e!==$&&A.bX()
u.e=w},
b7(){var w,v,u=this
u.bK()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.af(w,B.aV,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,1)}else{v===$&&A.f()
v.c9(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b2x()},
A(d){var w=this.a.c,v=this.e
v===$&&A.f()
return A.dq(v,new C.bRa(this,w),null,null)}}
C.al7.prototype={
M(){return new C.aS_(null,null)}}
C.aS_.prototype={
a0(){var w,v=this
v.a6()
w=A.cp(null,D.b_B,null,1,null,v)
v.d!==$&&A.bX()
v.d=w},
b7(){var w,v,u=this
u.bK()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.af(w,B.aV,x.w).w
v=u.d
if(w.ax){v===$&&A.f()
v.sB(0,0.35)}else{v===$&&A.f()
v.h4(0)}},
p(){var w=this.d
w===$&&A.f()
w.p()
this.b3Y()},
A(d){var w=null,v=this.d
v===$&&A.f()
return new A.ej(!0,new A.fb(!0,new A.dV(A.dq(v,new C.dfd(this),w,w),w),w),w)}}
C.J5.prototype={
M(){var w=$.aF()
return new C.akA(A8.Es,D.aa9,D.cVW,B.u,B.u,B.u,D.aaa,U.vh,D.Oq,D.Or,D.v6,new A.cR(B.bj,w),new A.cR(B.bj,w))}}
C.akA.prototype={
ga09(){var w=this.cy
return w==null?this.cy=B0.yW:w},
a0(){var w=this
w.a6()
w.a.toString
w.k3=null
w.He()},
p(){var w=this.ok,v=$.aF()
w.a5$=v
w.a_$=0
w=this.p1
w.a5$=v
w.a_$=0
this.a7()},
gBM(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bD(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cdN[v]
t=u.a
s=E.e0(t)
w.push(new C.j6("materia:"+A.aa(s," ","-"),t,n,u.b,p+t+o,"","","",t))}return w}w=A.a([],x.A)
for(t=J.aj(this.d);t.q();){s=t.gC(t)
r=s.a
q=E.e0(r)
w.push(new C.j6("materia:"+A.aa(q," ","-"),r,n,E.yC(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaIq(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cgN[w]
u=v.b
t=v.c
s.push(new C.j6("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a_O(d){var w
if(d==="materias")return this.gBM()
if(d==="sumulas")return this.gaIq()
w=J.cm(this.e,new C.cYg(d))
w=A.G(w,w.$ti.i("M.E"))
return w},
gaJ7(){var w=A.G(this.gBM(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaIq())
return w},
He(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$He=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.uJ(),$async$He)
case 3:t=5
r.a.toString
o=N.dFO().bZ(new C.cXT())
r.a.toString
n=C.aWu().bZ(new C.cXU())
m=C.etH().bZ(new C.cXV())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.ez(A.a([o,n,A.ez(A.a([m,C.aWz().bZ(new C.cXW())],x.cY),!1,l).b5(new C.cXX(),k)],x.G),!1,k),$async$He)
case 8:q=e
if(r.c==null){w=1
break}p=C.aW5(l.a(J.x(q,2)))
r.l(new C.cXY(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.cXZ(r))
w=7
break
case 4:w=2
break
case 7:i=A.h7(J.cm(r.e,new C.cY_()))
if(i!=null)C.aWr(i).bZ(new C.cY0())
r.Nn()
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$He,v)},
Nn(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Nn=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k3!=null){w=1
break}t=4
q=new Bs.Im()
w=7
return A.b(q.r4(),$async$Nn)
case 7:p=e
w=8
return A.b(q.RT(p),$async$Nn)
case 8:o=e
if(r.c!=null)r.l(new C.cXP(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.cXQ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Nn,v)},
Pz(d){return this.bvN(d)},
bvN(d){var w=0,v=A.l(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Pz=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bk(),$async$Pz)
case 7:r=f
q=A.bm(J.x(r.a,d))
if(q==null||q.length===0){u=B.u
w=1
break}p=J.bC(x.j.a(B.X.bz(0,q,null)),C.dGF(),x.N).bC(0,new C.cYh())
p=A.G(p,p.$ti.i("M.E"))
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Pz,v)},
uJ(){return this.be5()},
be5(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$uJ=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:i={}
w=3
return A.b(r.Pz("vj:favoritos"),$async$uJ)
case 3:h=a2
w=4
return A.b(r.Pz("vj:recentes"),$async$uJ)
case 4:g=a2
w=5
return A.b(Aq.Ft("mapas_mentais"),$async$uJ)
case 5:f=a2
e=x.N
d=x.P
i.a=A.I(e,d)
t=7
w=10
return A.b(A.bk(),$async$uJ)
case 10:q=a2
p=A.bm(J.x(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.X.bz(0,p,null)
if(x.f.b(o))i.a=J.mB(o,new C.cXR(),e,d)}t=2
w=9
break
case 7:t=6
a0=s.pop()
n=A.a1(a0)
m=A.an(a0)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dr4(),$async$uJ)
case 11:k=a2
w=12
return A.b(O.qo("resumo_mapas"),$async$uJ)
case 12:j=a2
if(r.c==null){w=1
break}r.l(new C.cXS(i,r,j,k,f,h,g))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$uJ,v)},
xT(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$xT=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bk(),$async$xT)
case 6:r=e
w=7
return A.b(r.aQ("String","vj:favoritos",B.X.bp(s.w,null)),$async$xT)
case 7:o=s.x
w=8
return A.b(r.aQ("String","vj:recentes",B.X.bp(A.ce(o,0,A.cS(60,"count",x.S),A.a0(o).c).bu(0),null)),$async$xT)
case 8:w=9
return A.b(r.aQ("String","vj:metadados",B.X.bp(s.Q,null)),$async$xT)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a1(m)
p=A.an(m)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$xT,v)},
aFr(d,e,f,g,h,i){var w=x.N,v=A.ca(this.Q,w,x.P)
v.m(0,d,A.a4(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
BL(d,e,f,g,h,i){return this.b8J(d,e,f,g,h,i)},
bwZ(d,e,f,g,h){return this.BL(d,e,f,g,h,"")},
bx_(d,e,f,g,h){return this.BL(d,"",e,f,g,h)},
bwY(d,e,f,g){return this.BL(d,"",e,f,"",g)},
afC(d,e,f){return this.BL(d,"",e,f,"","")},
b8J(d,e,f,g,h,i){var w=0,v=A.l(x.H),u=this,t,s
var $async$BL=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aFr(d,e,f,g,h,i)
u.l(new C.cXE(u,s,d))
w=2
return A.b(u.xT(),$async$BL)
case 2:O.ja("resumo_mapas",d,!1,null,s,null)
Ar.L3("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.aWS(d,t==null?B.c_:t,s)
return A.j(null,v)}})
return A.k($async$BL,v)},
a0b(d,e,f,g,h){return this.bx9(d,e,f,g,h)},
bx9(d,e,f,g,h){var w=0,v=A.l(x.H),u=this,t
var $async$a0b=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:u.aFr(d,"",e,f,g,h)
u.l(new C.cYv(u,d))
w=2
return A.b(u.xT(),$async$a0b)
case 2:O.ja("resumo_mapas",d,!0,null,null,null)
As.yG("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.dx2(d,t==null?B.c_:t)
At.SF(g,1,"mapas_mentais",e.b,1)
return A.j(null,v)}})
return A.k($async$a0b,v)},
AN(d,e){return this.b6t(d,e)},
asE(d){return this.AN(d,null)},
b6t(a0,a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$AN=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.p1.cA(0,B.ch)
r.l(new C.cXo(r,a0,a1))
t=4
j=a0.c
w=j==="materias"?7:9
break
case 7:i={}
j=r.d
h=a0.x
q=E.dpG(j,h.length===0?a0.b:h)
j=q
g=j==null?null:j.c
if(g==null)g=D.Oq
i.a=g
w=g.length===0&&C.KL()!=null?10:11
break
case 10:t=13
w=16
return A.b(E.aop(a0.b),$async$AN)
case 16:p=a3
o=A.a([],x._)
for(j=J.aj(p);j.q();){n=j.gC(j)
J.bc(o,new N.oq(n.a,n.c,D.Or))}i.a=o
t=4
w=15
break
case 13:t=12
e=s.pop()
m=A.a1(e)
l=A.an(e)
w=15
break
case 12:w=4
break
case 15:case 11:if(r.c!=null){o=r.dy
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cXp(i,r))
w=a1!=null?17:18
break
case 17:w=19
return A.b(r.Mo(a1),$async$AN)
case 19:case 18:w=8
break
case 9:w=j==="sumulas"||j==="jurisprudencia"?20:22
break
case 20:if(r.c!=null)r.l(new C.cXq(r))
w=21
break
case 22:r.a.toString
w=23
return A.b(C.aWr(a0).bZ(new C.cXr()),$async$AN)
case 23:k=a3
if(r.c!=null){o=r.dy
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cXs(r,k))
case 21:case 8:t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c!=null)r.l(new C.cXt(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$AN,v)},
Mo(d){return this.b72(d)},
b72(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Mo=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=r.dy
if(m==null){w=1
break}r.p1.cA(0,B.ch)
r.l(new C.cXu(r,d))
if(d.c.length!==0){w=1
break}t=4
p=d.a
w=7
return A.b(E.aWA(m.b,p),$async$Mo)
case 7:q=f
if(r.c!=null){o=r.fr
p=(o==null?null:o.a)!==p}else p=!0
if(p){w=1
break}r.l(new C.cXv(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.l(new C.cXw(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mo,v)},
bx6(){var w,v=this
if(v.fr!=null){v.l(new C.cZ4(v))
v.p1.cA(0,B.ch)
return}if(v.dy!=null){v.l(new C.cZ5(v))
v.p1.cA(0,B.ch)
return}if(v.at!=="todos"){v.l(new C.cZ6(v))
return}v.a.toString
w=v.c
w.toString
A.hi(w)},
t7(d,e,f,g,h){return this.bJn(d,e,f,g,h)},
bJm(d,e,f,g){return this.t7(d,e,f,g,"")},
aI1(d,e,f,g){return this.t7("",d,e,f,g)},
bJn(a4,a5,a6,a7,a8){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$t7=A.h(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.Ss(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cE(a7,A.W("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.ay(x.N)
for(g=J.aj(D.pc.gbT(D.pc));g.q();){f=g.gC(g)
if(q.f.U(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k3===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.PS(),$async$t7)
case 5:w=1
break
case 4:w=6
return A.b(q.bkt(h),$async$t7)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.xa(e,a1,a5,p,a7,a8),$async$t7)
case 9:w=1
break
case 8:h=q.k3===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.PS(),$async$t7)
case 12:w=1
break
case 11:q.l(new C.cYS(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bc(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bc(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bc(n,a4)
m=J.BB(n," ")
q.a.toString
w=17
return A.b(C.exE().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$t7)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.U(0,l.d+"|mapa_mental")
q.l(new C.cYT(q,l,k))
w=18
return A.b(q.xa(l,a1,a5,p,a7,a8),$async$t7)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.a1(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.X(x.q).f
n.ap(A.c6(null,null,null,null,null,B.r,null,A.d(j instanceof C.zF?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.kL,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.cYU(q))
w=r.pop()
break
case 16:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$t7,v)},
xa(d,e,f,g,h,i){return this.b7c(d,e,f,g,h,i)},
b7c(d,e,f,g,h,i){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$xa=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a0b(e,f,g,h,i),$async$xa)
case 3:s=t.c
if(s==null){w=1
break}r=A.bs(new C.cXx(d),null,x.H)
w=4
return A.b(A.ai(s,!1).aq(r),$async$xa)
case 4:w=5
return A.b(O.qo("resumo_mapas"),$async$xa)
case 5:q=k
if(t.c!=null)t.l(new C.cXy(t,q))
case 1:return A.j(u,v)}})
return A.k($async$xa,v)},
bkt(d){var w,v=null,u=D.pc.gbP(D.pc),t=u.h1(u,new C.cY5())
u=D.pc.gbP(D.pc)
w=u.er(u,new C.cY6()).bu(0)
u=this.c
u.toString
return A.d6(B.H,v,new C.cY7(this,t,d,w),v,u,!0,!0,!0,v,v,!1,!1,x.N)},
avK(d,e,f,g,h){var w,v,u,t=null,s=A.p(g?18:14),r=g?58:40,q=g?58:40,p=B.bS.j(g?0.3:0.14),o=g?A.ab(B.dj.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.q(t,A.al(m,l,t,t,t,g?32:23),B.h,t,t,new A.u(p,t,o,t,t,t,B.ad),t,q,t,t,t,t,t,r)
r=n[0]
r=A.dF(B.ac,A.d(r,t,1,t,t,!1,A.ad(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.I,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.b4)
q=g?5:4
p=x.p
q=A.a([r,new A.ac(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.v,t,t,A.ad(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.RT,t,!0,Az.we,t,t,t))
w=A.w(q,B.n,t,B.ak,B.e,0,B.i)
r=e.a
q=x.O
v=new C.ad2(g,h,f,new A.F("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bVf:t
m=g?t:D.aSV
l=g?B.bS:B.ci
l=A.ab(l,g?1.6:1)
u=g?A.a([new A.bx(0,B.at,B.bS.j(0.28),B.hT,18)],x.V):t
p=g?A.cF(s,new A.aO(B.U,t,B.a1,B.r,A.a([D.dnW,new A.B(B_.ZT,A.w(A.a([A.K(A.a([k,B.eg,A.Z(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.y,new A.c_(B.aP,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.V,t):new A.B(D.b1v,A.K(A.a([k,Ae.rA,A.Z(w,1),B.ai,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aR(!1,B.D,!0,s,A.au(!1,s,!0,A.q(t,p,B.h,t,new A.aB(0,1/0,o,1/0),new A.u(m,t,l,s,u,n,B.k),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cXO(d,e),t,t,t,t,t,t,t),B.h,B.H,0,new A.F("mapas-formato-"+r,q),t,t,t,t,B.O)},
PS(){var w=0,v=A.l(x.H),u=this,t
var $async$PS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.d6(B.H,null,new C.cYB(),null,t,!0,!0,!1,null,null,!1,!1,x.H),$async$PS)
case 2:return A.j(null,v)}})
return A.k($async$PS,v)},
A(d){var w,v,u=this,t=null,s=A.a([u.dy==null?u.bKo(d):u.bKp(d)],x.p)
if(u.k2){w=B.B.j(0.86)
v=A.p(22)
s.push(A.cW(0,new A.h3(w,!0,A.aZ(A.q(t,D.aWr,B.h,t,t,new A.u(B.w,t,A.ab(B.ci,1),v,t,t,B.k),t,t,t,t,Bu.qu,t,t,300),t,t,t),t),t))}return A.aR(!1,B.D,!0,t,new A.aO(B.U,t,B.a1,B.r,s,t),B.h,B.R,0,t,t,t,t,t,B.O)},
bKo(d){var w,v,u=this,t=null,s=A.af(d,B.Z,x.w).w.a.a>=1024,r=s?56:16,q=B.b.u(u.ax).length!==0,p=q?u.bFX():C.dX8(u.a_O(u.as),u.ax),o=new C.cYV(),n=u.atu(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.di(new A.aO(B.U,t,B.a1,B.h,A.a([new A.B(new A.O(0,m,0,0),u.bct(s),t),u.bx2(d)],l),t),t),new A.iT(new A.O(r,14,r,0),new G.di(o.$1(u.bag()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iT(new A.O(r,16,r,48),new G.di(o.$1(A.w(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,R.f3,t,t,t),B.y,new C.cYW(u,p).$0()],l),B.aC,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iT(new A.O(r,20,w,0),new G.di(o.$1(u.bHB()),t),t),new A.iT(new A.O(r,24,r,0),new G.di(o.$1(u.bl9()),t),t),new A.iT(new A.O(r,24,r,48),new G.di(o.$1(u.bHD()),t),t)],l))}return G.nW(t,B.r,t,B.E,B.bM,t,t,!1,t,t,B.C,m)},
bFX(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.e0(a0.ax),a3=A.a([],x.A),a4=A.ay(x.N)
for(w=a0.gaJ7(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=E.e0(t.b+" "+t.d)
if(A.fu(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.aj(a0.d);w.q();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.J)(s),++u){m=s[u]
l=m.a
k=E.e0(l)
if(A.fu(k,a2,0)){t=B.c.f1(a0.gBM(),new C.cYC(v),new C.cYD(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.j6(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.J)(k),++g){f=k[g]
e=f.b
d=E.e0(e)
if(!A.fu(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.j6(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.ce(a3,0,A.cS(100,"count",x.S),x.L).bu(0)},
bx2(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="PlayfairDisplay",a0=x.w,a1=A.af(a3,B.Z,a0).w.a.a>=1024,a2=a1?0:A.af(a3,B.bz,a0).w.r.b
a0=this.atu(a3,a1)
w=A.cW(0,new A.nE(A.dS("assets/images/praticar/mapas-mentais-hero.webp",D.Ua,e,e,e,e,new C.cYf(),!1,B.b_,B.b0,!0,e,e,e,e,e),D.Ua,e),e)
v=a1?56:16
u=a1?16:14+a2
t=a1?56:16
s=a1?14:18
r=B.B.j(0.42)
q=B.f.j(0.14)
q=A.aR(!1,B.D,!0,e,A.au(!1,e,!0,Bo.Rm,B.au,!0,e,e,e,e,e,e,e,e,e,e,e,this.gaCU(),e,e,e,e,e,e,e),B.h,r,0,e,e,new A.fE(0,new A.ar(q,1,B.A,-1)),e,e,B.O)
r=a1?8:14
p=a1?25:28
o=x.g5
p=A.d("Mapas",e,e,e,e,e,A.ad(e,e,B.f,e,e,e,e,e,d,e,e,p,e,e,B.aI,e,1.02,!0,e,e,e,e,e,A.a([new A.el(B.B,B.M,8)],o),e,e),e,e,e)
n=a1?27:30
o=A.d("Mentais",e,e,e,e,e,A.ad(e,e,A.d9(4290807036),e,e,e,e,e,d,e,e,n,B.bw,e,B.F,e,1.02,!0,e,e,e,e,e,A.a([new A.el(A.d9(2796049911),B.M,14)],o),e,e),e,e,e)
n=a1?5:8
m=x.p
l=A.K(A.a([A.q(e,e,B.h,e,e,new A.u(e,e,e,A.p(999),e,D.bWq,B.k),e,e,e,e,e,e,e,3),AX.j8,D.b5C],m),B.aC,e,B.d,B.e,0,e,e)
k=a1?8:9
j=this.r
if(j==null)i="Contando mapas mentais..."
else i=j===1?"1 mapa mental dispon\xedvel":E.yC(j)+" mapas mentais dispon\xedveis"
h=B.B.j(0.48)
g=A.p(999)
f=A.ab(B.dj.j(0.58),1)
return A.q(e,new A.aO(B.U,e,B.a1,B.r,A.a([w,D.dnJ,D.dnI,A.cW(0,new A.B(new A.O(v,u,t,s),A.w(A.a([q,new A.ac(e,r,e,e),p,o,new A.ac(e,n,e,e),new A.pY(l,e),new A.ac(e,k,e,e),A.bB(e,e,e,new A.fb(!0,new A.c_(B.ac,e,e,new A.bd(D.aG4,A.dF(B.ac,A.q(e,A.K(A.a([D.bsV,B.j7,A.d(i,e,1,e,e,e,D.dQ1,e,e,e)],m),B.j,e,B.d,B.J,0,e,e),B.h,e,e,new A.u(h,e,f,g,B.a6L,e,B.k),e,e,D.f1V,e,A5.oA,e,e,e),B.h,B.b4),e),e),e),!1,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,i,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.aa,e),B.bB],m),B.n,e,B.d,B.e,0,B.i),e),e)],m),e),B.V,e,e,D.aGw,e,a0,D.f1B,e,e,e,e,e)},
atu(d,e){var w,v,u=e?0:A.af(d,B.bz,x.w).w.r.b,t=A.cC(d,B.bL)
t=t==null?null:t.gc0()
w=(t==null?B.b2:t).aV(0,10)/10
v=w>1?B.l.Z((w-1)*160,0,110):0
return(e?225:250+u)+v},
bag(){var w=this,v=null,u=A.p(26),t=A.ab(B.ci,1)
return A.q(v,A.K(A.a([w.XI(B.cy,"Favoritos",new C.cXF(w)),w.XI(B.d0,"Recentes",new C.cXG(w)),w.XI(B.dw,"Sugeridos",new C.cXH(w)),w.XI(AF.hI,"Sobre",new C.cXI(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.w,v,t,u,v,v,B.k),v,v,D.f_F,v,D.b48,v,v,v)},
XI(d,e,f){var w=null
return A.Z(A.aR(!1,B.D,!0,A.p(18),A.au(!1,A.p(18),!0,new A.B(D.b3O,A.w(A.a([A.al(d,B.dj,w,w,w,22),Z.eO,A.d(e.toUpperCase(),w,1,B.v,w,w,D.e_K,w,w,w)],x.p),B.j,w,B.d,B.J,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.H,0,w,w,w,w,w,B.O),1)},
bct(d){var w=this,v=null,u=w.afD(w.ok,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.cXK(w),w.ax),t=d?B.cA:B.e4,s=d?B.qv:B.uf,r=x.p
return A.q(v,new A.aO(B.U,v,B.a1,B.r,A.a([Av.Qd,new A.B(s,d?A.K(A.a([D.b5u,B.eg,new A.ac(520,v,u,v)],r),B.j,v,B.d,B.e,0,v,v):A.w(A.a([D.eal,B.Y,u],r),B.j,v,B.d,B.e,0,B.i),v)],r),v),B.V,v,v,new A.u(v,v,v,t,v,B.uP,B.k),v,v,D.f1A,v,v,v,v,v)},
afD(d,e,f,g){var w=null,v=A.p(999),u=A.ab(B.f.j(0.15),1),t=A.ad(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.q(w,Aw.qU,B.h,w,w,D.V8,w,40,w,B.dG,w,w,w,40)
return A.q(w,A.cU(w,B.u,!1,w,!0,B.r,w,A.cX(),d,w,w,w,w,w,2,A.ef(w,B.mL,w,D.b0D,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.aW(w,w,w,w,A.al(B.cN,B.f.j(0.72),w,w,w,18),w,w,new C.cXL(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aL,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,B.ks,!0,B.ah,w,B.aU,w,w,w,w),B.h,w,w,new A.u(BG.oe,w,u,v,w,w,B.k),w,60,D.f3A,w,w,w,w,w)},
aiu(d){var w=null
return new A.B(B.cJ,A.K(A.a([A.q(w,w,B.h,w,w,new A.u(B.bS,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,4),B.Q,A.Z(A.d(d.toUpperCase(),w,1,B.v,w,w,B.S5,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bHB(){var w,v=this,u=null,t=v.gBM(),s=v.c
s.toString
s=A.af(s,B.Z,x.w).w
w=v.aiu("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.w(A.a([w,B.y,new A.ac(u,164,Ap.hh(!0,180,u,new C.cYE(v,t),t.length,u,new A.O(0,0,s,0),B.e5,u,B.G,new C.cYF(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
bds(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.E9[B.m.a2(e,8)],i=l.c
i.toString
i=A.af(i,B.Z,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.p(18)
i=i.a.a>=1024?176:148
t=A.p(18)
s=A.ab(j.j(0.42),1)
r=A.a([j.j(0.42),D.aV5,D.aUI],x.W)
q=A.bj(k,A.al(l.P7(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.p(12)
n=A.ab(j.j(0.45),1)
o=A.q(k,A.al(l.P7(d),j,k,k,k,21),B.h,k,k,new A.u(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?I.hH:B.cy
m=x.p
return A.aR(!1,B.D,!0,k,A.au(!1,u,!0,A.q(k,new A.aO(B.U,k,B.a1,B.r,A.a([q,new A.B(B.bc,A.w(A.a([A.K(A.a([o,B.bB,A.aW(k,k,k,k,A.al(n,v?B.dj:B.a0,k,k,k,18),k,k,new C.cXM(l,d),k,k,k,p,B.ej)],m),B.j,k,B.d,B.e,0,k,k),B.bB,A.d(C.dGA(d.b),k,2,B.v,k,k,D.e0s,k,k,k),B.af,A.d(d.d,k,2,B.v,k,k,L.A8,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.V,k,k,new A.u(k,k,s,t,H.a6I,new A.b1(B.aX,B.ba,B.T,r,B.dx,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.F("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.cXN(l,d),k,k,k,k,k,k,k),B.h,B.H,0,k,k,k,k,k,B.O)},
bl9(){return A.w(A.a([this.aiu("Explorar Cat\xe1logo"),B.y,A.dO(new C.cYa(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
X3(d){return this.b5U(d)},
b5U(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n
var $async$X3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.cXl(u,d))
t=d.a
s=u.a_O(t)
r=D.Fm.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aF()
p=new A.cR(B.bj,t)
o=u.c
o.toString
w=2
return A.b(A.d6(B.R,null,new C.cXm(n,u,s,d,r,q,p),Ac.tp,o,!0,!0,!0,AM.dp,null,!1,!0,x.H),$async$X3)
case 2:p.a5$=t
p.a_$=0
return A.j(null,v)}})
return A.k($async$X3,v)},
bwe(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.E9[B.m.a2(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.U(0,k),h=J.dj(n.ga09())
h=h.er(h,new C.cYl(d))
w=h.gD(h)
h=A.p(16)
v=x.O
u=A.p(16)
t=A.ab(B.ci,1)
s=A.al(n.P7(d),l,new A.F("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.v,m,m,BD.Si,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.v,m,m,S.hZ,m,m,m))}s=A.a([new A.ac(44,44,s,m),B.S,A.Z(A.w(q,B.n,m,B.ak,B.e,0,B.i),1)],r)
if(i)s.push(D.dbk)
r=j?"Remover dos favoritos":"Favoritar"
q=j?I.hH:B.cy
s.push(A.aW(m,m,m,m,A.al(q,j?B.dj:B.a0,m,m,m,18),m,m,new C.cYm(n,d),m,m,m,r,B.ej))
s.push(L.Dv)
return A.aR(!1,B.D,!0,h,A.au(!1,m,!0,A.q(m,A.K(s,B.j,m,B.d,B.e,0,m,m),B.h,m,BE.IV,new A.u(m,m,t,u,m,m,B.k),m,m,m,m,A0.Cr,m,m,m),m,!0,m,m,m,m,new A.F("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.cYn(n,d),m,m,m,m,m,m,m),B.V,B.w,0,m,m,m,m,m,B.O)},
aCw(d,e){var w=null,v=D.E9[B.m.a2(e,8)],u=x.p
return A.au(!1,w,!0,A.q(w,A.K(A.a([A.al(this.P7(d),v,w,w,w,24),B.ck,A.Z(A.w(A.a([A.d(C.dGA(d.b),w,1,B.v,w,w,Ay.H3,w,w,w),A.d(d.d,w,1,B.v,w,w,B.bt,w,w,w)],u),B.n,w,B.ak,B.e,0,B.i),1),B.S,A.al(B.c0,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.hy,w,w,w,w,w,D.b1N,w,w,w),w,!0,w,w,w,w,new A.F("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.cYi(this,d),w,w,w,w,w,w,w)},
bHD(){var w=this.gBM()
return A.w(A.a([this.aiu("\xc1reas do Direito"),B.y,A.dO(new C.cYH(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
aAq(d){var w,v,u,t=this,s=null
if(d.length===0)return t.Gy("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dO(new C.cYd(t,A.ce(d,0,A.cS(t.ch,"count",x.S),A.a0(d).c).bu(0)))],w)
if(d.length>t.ch){u=A.hJ(s,s,s,s,s,s,s,s,s,B.f,s,s,B.id,s,s,Ad.mR,s,s,s,s)
B.c.v(v,A.a([B.L,A.hz(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.cYe(t),u)],w))}return A.w(v,B.aC,s,B.d,B.e,0,B.i)},
P7(d){var w,v=E.e0(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.ct
if(B.b.k(v,"civil"))return BC.oI
if(B.b.k(v,"constitucional"))return B.c7
if(B.b.k(v,"trabalho"))return B.ij
if(B.b.k(v,"tribut"))return By.oL
if(B.b.k(v,"administr"))return B.er
if(B.b.k(v,"consumidor"))return AC.N1
if(B.b.k(v,"previd"))return B.eb
if(B.b.k(v,"ambiental"))return Bz.uD
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.ct
w=d.c
if(w==="materias")return B.b6
if(w==="constituicoes")return B.er
if(w==="leis_penais")return B.ct
if(w==="estatutos")return Am.il
return B.bX},
bep(d,e){var w,v=this,u=null,t=D.E9[B.m.a2(e,8)],s=d.a,r=B.c.k(v.w,s),q=v.f.U(0,s),p=A.p(16),o=A.q(u,u,B.h,u,u,new A.u(t.j(0.24),u,A.ab(B.ci,1),D.aEO,u,u,B.k),u,14,u,Ax.qo,u,u,u,64),n=A.ab(B.ci,1),m=x.p,l=A.a([A.al(v.P7(d),t,u,u,u,27),B.bB],m)
if(q){w=A.p(6)
l.push(A.q(u,D.e8u,B.h,u,u,new A.u(D.aR4,u,A.ab(H.Yd,1),w,u,u,B.k),u,u,u,u,B3.LC,u,u,u))}w=r?I.hH:B.cy
l.push(A.aW(u,u,u,u,A.al(w,r?B.dj:B.a0,u,u,u,18),u,u,new C.cY2(v,d),u,u,u,u,B.ej))
l=A.a([A.K(l,B.j,u,B.d,B.e,0,u,u),B.bB,A.d(C.dGA(d.b),u,2,B.v,u,u,D.e2D,u,u,u)],m)
w=d.d
if(w.length!==0)B.c.v(l,A.a([B.cd,A.d(w,u,1,B.v,u,u,L.A8,u,u,u)],m))
return A.aR(!1,B.D,!0,u,A.au(!1,p,!0,A.w(A.a([o,A.Z(A.q(u,A.w(l,B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.w,u,n,D.aEz,u,u,B.k),u,u,u,u,B.m2,u,u,1/0),1)],m),B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,new A.F("mapas-item-"+s,x.O),u,u,u,u,u,u,new C.cY3(v,d),u,u,u,u,u,u,u),B.h,B.H,0,u,u,u,u,u,B.O)},
vh(d){return this.bLj(d)},
bLj(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$vh=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.f1(t.gBM(),new C.cZ_(s),new C.cZ0(d))
q=E.dpG(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.h7(new A.Y(o,new C.cZ1(s),A.a0(o).i("Y<1>")))}w=5
return A.b(t.AN(r,p),$async$vh)
case 5:w=1
break
case 4:w=B.b.S(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aI1(B.c.f1(t.gBM(),new C.cZ2(d),new C.cZ3(d)),"tema",d.b,B.b.u(B.c.gal(d.d.split("\xb7")))),$async$vh)
case 8:w=1
break
case 7:w=9
return A.b(t.asE(d),$async$vh)
case 9:case 1:return A.j(u,v)}})
return A.k($async$vh,v)},
ayy(d,e){var w=null,v=A.p(16),u=x.p
v=A.a([A.q(w,D.boS,B.h,w,w,new A.u(B.w,w,A.ab(B.ci,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.ag,A.d(d,w,w,w,w,w,D.atV,B.K,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.L,A.hz(B.cV,w,e,w)],u))
return new A.B(H.Lx,A.w(v,B.j,w,B.d,B.e,0,B.i),w)},
Gy(d){return this.ayy(d,null)},
BN(d){return this.bxW(d)},
bxW(d){var w=0,v=A.l(x.H),u=this,t
var $async$BN=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.l(new C.cYx(u,d))
t=u.c
t.toString
w=2
return A.b(A.d6(B.H,null,new C.cYy(u,d),null,t,!0,!0,!0,null,null,!1,!1,x.H),$async$BN)
case 2:if(u.c!=null)u.l(new C.cYz(u))
return A.j(null,v)}})
return A.k($async$BN,v)},
bwp(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([q.avN(u[s],e),M.fB],w))
return A.w(v,B.aC,null,B.d,B.e,0,B.i)}return q.aAq(C.eBO(q.a_O(q.as),new A.aQ(Date.now(),0,!1)))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.Gy(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.J)(r),++s)B.c.v(v,A.a([q.avN(r[s],e),M.fB],w))
return A.w(v,B.aC,null,B.d,B.e,0,B.i)},
avN(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.c_
w=J.R(l)
v=C.dH(w.h(l,"label")).length===0?d:C.dH(w.h(l,"label"))
u=C.dH(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.p(16)
s=A.p(16)
r=A.p(16)
q=A.ab(B.ci,1)
p=A.d(v,m,2,B.v,m,m,B.ix,m,m,m)
o=D.Fm.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aR(!1,B.D,!0,w,A.au(!1,s,!0,A.q(m,A.K(A.a([D.bpp,B.S,A.Z(A.w(A.a([p,B.cd,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,S.hZ,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),AS.iQ],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(m,m,q,r,m,m,B.k),m,m,m,m,B.bc,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cY1(this,e,d),m,m,m,m,m,m,m),B.h,B.w,0,m,m,m,m,m,B.O)},
Mg(d){return this.b5V(d)},
b5V(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Mg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.c_
s=J.R(j)
r=C.dH(s.h(j,"item_key")).length===0?B.c.gP(d.split("#")):C.dH(s.h(j,"item_key"))
q=t.gaJ7()
p=A.h7(new A.Y(q,new C.cXn(r),A.a0(q).i("Y<1>")))
if(p==null){q=C.dH(s.h(j,"item_label")).length===0?C.dH(s.h(j,"label")):C.dH(s.h(j,"item_label"))
o=C.dH(s.h(j,"categoria")).length===0?"materias":C.dH(s.h(j,"categoria"))
n=C.dH(s.h(j,"area"))
m=C.dH(s.h(j,"slug"))
l=C.dH(s.h(j,"lei_id"))
p=new C.j6(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dH(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dH(s.h(j,"label"))
o=C.dH(s.h(j,"tema"))
w=5
return A.b(t.xa(k,d,p,q,C.dH(s.h(j,"subtema")),o),$async$Mg)
case 5:w=1
break
case 4:w=6
return A.b(t.asE(p),$async$Mg)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Mg,v)},
bJl(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.cYQ(),f=new C.cYR()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
w.push(new A.dW([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.c9y
w=x.p
v=A.a([D.e66,B.N,D.e6y,B.aG],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.J)(r),++t){q=new A.ao(18,18)
p=new A.ar(B.ci,1,B.A,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ao(14,14)
l=new A.ar(o[3].j(0.3),1,B.A,-1)
m=A.q(h,A.al(o[4],o[3],h,h,h,27),B.h,h,h,new A.u(n,h,new A.bi(l,l,l,l),new A.az(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,X.jJ,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.auq,h,h,h)
j=B.B.j(0.32)
i=new A.ao(10,10)
l=new A.ar(B.ci,1,B.A,-1)
B.c.v(v,A.a([A.q(h,new A.aV(B.G,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.ck,new A.aN(1,B.P,A.w(A.a([n,B.dW,k,F.arN,A.q(h,A.w(A.a([D.e9T,B.af,A.d(o[2],h,h,h,h,h,D.dS7,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(j,h,new A.bi(l,l,l,l),new A.az(i,i,i,i),h,h,B.k),h,h,h,h,D.b12,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(q,q,q,q),h,h,B.k),h,h,h,h,B.ea,h,h,h),B.ag],w))}return A.aZ(new A.bd(B.AS,A.w(v,B.aC,h,B.d,B.e,0,B.i),h),h,h,h)},
bKp(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.af(d,B.Z,x.w).w.a.a>=1024?56:16
v=B.f.j(0.08)
v=A.aR(!1,B.D,!0,o,A.au(!1,o,!0,D.dJ4,B.au,!0,o,o,o,o,o,o,o,o,o,o,o,p.gaCU(),o,o,o,o,o,o,o),B.h,v,0,o,o,B.au,o,o,B.O)
u=D.Fm.h(0,n.c)
if(u==null)u="Cat\xe1logo"
t=p.fr
s=t==null
r=s?"":" \u203a "+n.b
r=A.d("In\xedcio \u203a "+u+r,o,1,B.v,o,o,S.hZ,o,o,o)
u=s?o:t.a
t=x.p
u=A.a([v,B.ck,A.Z(A.w(A.a([r,B.cd,A.d(u==null?n.b:u,o,1,B.v,o,o,X.jJ,o,o,o)],t),B.n,o,B.d,B.e,0,B.i),1)],t)
v=n.d
if(B.b.k(v,"\xb7")){s=B.bS.j(0.18)
r=A.p(7)
q=A.ab(B.bS.j(0.35),1)
u.push(A.q(o,A.d(B.b.u(B.c.gP(v.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.dP1,o,o,o),B.h,o,o,new A.u(s,o,q,r,o,o,B.k),o,o,o,o,B.oE,o,o,o))}return A.w(A.a([A.q(o,A.aZ(new A.bd(D.UN,A.K(u,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,H.J_,o,o,o,o,new A.O(w,12,w,12),o,o,o),A.Z(A.dO(new C.cYZ(p,w,n)),1)],t),B.j,o,B.d,B.e,0,B.i)},
bwt(d){var w,v,u,t,s,r,q=this,p=E.e0(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.e0(u[v].a)
u=A.fu(u,p,0)}else u=!0
if(u)o.push(new A.V(v,q.fx[v]))}B.c.by(o,new C.cYt())
if(o.length===0)return q.Gy("Nenhum t\xf3pico encontrado.")
w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.J)(o),++s){r=o[s]
B.c.v(u,A.a([q.bwj(d,r.b,r.a),B.y],w))}return A.w(u,B.aC,null,B.d,B.e,0,B.i)},
bwj(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.Ss(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.U(0,q),n=A.p(18),m=A.p(18),l=A.ab(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.dYZ,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.bt,s,s,s)],u)
if(o)B.c.v(v,A.a([B.Q,D.avp],u))
r=A.Z(A.w(A.a([r,Z.eO,A.K(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?I.hH:B.cy
return A.aR(!1,B.D,!0,s,A.au(!1,n,!0,A.q(s,A.K(A.a([D.dbZ,B.eg,r,A.aW(s,s,s,s,A.al(v,p?B.dj:B.a0,s,s,s,19),s,s,new C.cYq(t,q,d,e),s,s,s,w,B.ej),AI.jz],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.u(D.aQP,s,l,m,s,s,B.k),s,s,s,s,D.b2v,s,s,s),s,!0,s,s,s,s,new A.F("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.cYr(t,e),s,s,s,s,s,s,s),B.h,B.H,0,s,s,s,s,s,B.O)},
bws(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.e0(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.e0(s[t].b)
s=A.fu(s,w,0)}else s=!0
if(s)v.push(new A.V(t,m.fy[t]))}if(v.length===0)return m.Gy("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.af(u,B.aV,x.w).w.ax?B.a5:B.YP
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,R.f3,l,l,l),B.y],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.J)(v),++o){n=v[o]
B.c.v(q,A.a([m.bwi(d,k,n.b,n.a),M.fB],r))}return A.n3(new C.cYs(),A.w(q,B.aC,l,B.d,B.e,0,B.i),B.aN,u,new A.F("mapas-subtemas-"+s,x.O),new A.b2(0,1,x.Y),x.i)},
bwi(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.Ss(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.p(14),l=A.ab(B.ci,1),k=B.bS.j(0.14),j=A.ab(B.bS.j(0.3),1)
j=A.q(r,A.aZ(A.d(""+(g+1),r,r,r,r,r,D.dSw,r,r,r),r,r,r),B.h,r,r,new A.u(k,r,j,r,r,r,B.ad),r,29,r,r,r,r,r,29)
q=B.b.u(q)
w=B.b.cE(q,A.W("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.Z(A.d(w.length===0?q:w,r,r,r,r,!0,D.dRg,r,r,r),1)
k=o?I.hH:B.cy
k=A.aW(r,r,r,r,A.al(k,o?B.dj:B.a0,r,r,r,19),r,r,new C.cYo(s,p,d,f,e),r,r,r,r,r)
v=n==null
u=v?P.iF.j(0.18):P.iF
t=v?B.dj:B.f
u=A.bW(u,r,r,r,r,t,r,B.lk,B.ue,r,r,v?D.UC:B.z,r,r)
return A.q(r,A.K(A.a([j,B.S,q,k,A.cr(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cYp(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.u(B.w,r,l,m,r,r,B.k),r,r,r,r,B.m2,r,r,r)},
b8j(d,e,f,g){var w=null,v=new C.cXz(this),u=A.p(999),t=A.ab(B.ci,1)
return A.q(w,A.K(A.a([v.$4("todos",D.bkG,"Todos",g),v.$4("capitulos",B.b6,"Cap\xedtulos",d),v.$4("favoritos",I.hH,"Favoritos",f),v.$4("concluidos",B.da,"Conclu\xeddos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.w,w,t,u,w,w,B.k),w,w,w,w,B.eX,w,w,w)},
bJh(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.e0(b4.ay),b8=J.cm(b4.go,new C.cYJ(b7)),b9=A.G(b8,b8.$ti.i("M.E"))
b8=A.a0(b9).i("Y<1>")
w=b8.i("M.E")
v=A.G(new A.Y(b9,new C.cYK(b4,c0),b8),w)
u=A.G(new A.Y(b9,new C.cYL(b4,c0),b8),w)
t=J.cm(b4.go,new C.cYM(b4,c0)).gD(0)
b8=x.N
w=A.ay(b8)
for(s=b9.length,r=0;q=b9.length,r<q;b9.length===s||(0,A.J)(b9),++r){q=b9[r].f
if(q.length!==0)w.E(0,q)}p=w.a
switch(b4.cx){case"favoritos":w=v
break
case"concluidos":w=u
break
default:w=b9
break}s=v.length
q=b4.b8j(p,u.length,s,q)
s=J.at(b4.go)
o=s===0?0:B.l.Z(t/s,0,1)
n=x.p
m=A.w(A.a([q,B.y,A.w(A.a([A.K(A.a([D.bqc,B.aQ,A.Z(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.f2d,b5,b5,b5,b5,R.f3,b5,b5,b5),1),A.d(""+B.l.ab(o*100)+"%",b5,b5,b5,b5,b5,AY.SW,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),B.al,A.cF(A.p(999),A.eI(B.f.j(0.08),b5,b5,D.f6S,6,b5,b5,o,D.azi),B.V,b5)],n),B.aC,b5,B.d,B.e,0,B.i)],n),B.aC,b5,B.d,B.e,0,B.i)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")b8="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else b8=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.di(A.w(A.a([m,b4.Gy(b8)],n),B.aC,b5,B.d,B.e,0,B.i),b5)}s=x.S
l=A.ce(w,0,A.cS(b4.CW,"count",s),A.a0(w).c).bu(0)
k=B.c.aT(l,new C.cYN())
q=b4.c
q.toString
q=A.cC(q,B.bL)
j=q==null?b5:q.gc0()
if(j==null)j=B.b2
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.l.ab(c1)+"|"+B.l.aO(j.aV(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gP(l).b+"|"+B.c.gal(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.l.Z(c1-28-48-76,80,1/0)
for(q=l.length,g=x.x,f=x.R,e=x.D,d=0,r=0;r<l.length;l.length===q||(0,A.J)(l),++r){a0=l[r]
a1=A.W("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h9(a0.b,a1,"",0)
a1=b4.c.X(e)
if(a1==null)a1=B.BY
a3=A.a([new A.bl("Art. "+a2,b5,b5,B.a6,b5,b5,b5,b5,b5,b5,D.e0i)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bl(" \xb7 "+a4,b5,b5,B.a6,b5,b5,b5,b5,b5,b5,D.dPQ))
a4=b4.c.X(g).w
a5=j.t(0,B.fY)?new A.l0(1):j
a6=new A.rL(new A.bl(b5,a3,b5,B.a6,b5,b5,b5,b5,b5,b5,a1.w),B.ah,a4,a5,b5,b5,b5,b5,B.bO,b5,B.cf)
a6.TZ(h)
a1=a6.b.a.c
if(a1.gbb(a1)>d){a1=a6.b.a.c
d=a1.gbb(a1)}a6.p()}a7=k?5+j.aV(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.u
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.J)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.V(b2,b5))
b1=b2}b0.push(new A.V(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.J)(l),++r)q.push(new A.V(b5,l[r]))
B.c.v(b0,q)}b3=A.I(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.J)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.m(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.yC(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.yC(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.yC(s)+" artigos em "+E.yC(p)+" cap\xedtulos"
break
default:b8=E.yC(s)+" artigos"
break}n=A.a([new G.di(A.w(A.a([m,B.ag,A.d(b8,b5,b5,b5,b5,b5,R.f3,b5,b5,b5),B.y],n),B.aC,b5,B.d,B.e,0,B.i),b5),new A.qq(new A.oj(new C.cYO(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.wo(),b5),b5)],n)
if(w.length>l.length){b8=A.hJ(b5,b5,b5,b5,b5,b5,b5,b5,b5,B.dj,b5,B.lk,b5,b5,b5,Ad.mR,b5,b5,b5,b5)
n.push(new G.di(new A.B(B.id,A.hz(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.f_G,new C.cYP(b4),b8),b5),b5))}return new C.aB2(n,b5)},
bx3(d,e,f,g){var w,v,u=this,t=null,s=B.b.cE(e.b,A.W("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.Ss(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.eCj(e.c),n=A.p(14),m=A.ab(B.ci,1),l=A.a([A.bu(t,t,t,t,t,t,t,t,t,D.e1D,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bu(t,t,t,t,t,t,t,t,t,D.e1N," \xb7 "+k))
k=x.p
l=A.a([A.eK(A.bu(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.cC(w,B.bL)
w=w==null?t:w.gc0()
w=(w==null?B.b2:w).aV(0,12)
v=o.length===0?t:new A.c_(B.aX,t,t,A.d(o,t,2,B.v,t,t,Bv.SM,t,t,t),t)
B.c.v(l,A.a([Z.eO,new A.ac(t,w*1.4*2,v,t)],k))}l=A.a([A.Z(A.w(l,B.n,t,B.d,B.e,0,B.i),1)],k)
k=J.x(u.ga09(),r)
if((k==null?t:k.b)===!0)l.push(D.dbw)
k=q?I.hH:B.cy
l.push(A.aW(t,t,t,t,A.al(k,q?B.dj:B.a0,t,t,t,19),t,t,new C.cYj(u,r,d,s,e),t,t,t,t,t))
k=p==null
w=k?P.iF.j(0.18):P.iF
v=k?B.dj:B.f
w=A.bW(w,t,t,t,t,v,t,D.dIK,D.b4j,t,t,k?D.UC:B.z,t,t)
l.push(new A.ac(76,t,A.cr(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.cYk(u,o,p,e,d,s),w),t))
return A.q(t,A.K(l,B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.w,t,m,n,t,t,B.k),t,f,new A.F("mapas-artigo-card-"+s,x.O),t,B.bc,t,t,t)}}
C.a_R.prototype={
A(d){var w=null
return new A.B(AD.bp,A.K(A.a([A.q(w,w,B.h,w,w,D.V8,w,8,w,w,w,w,w,8),B.ai,A.Z(A.d(this.c,w,w,w,w,w,D.e_N,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.JR.prototype={
M(){return new C.alV(new A.eF(0,!0,null,null,null,A.a([],x.fP),$.aF()),A.a([],x.o))}}
C.alV.prototype={
gHm(){var w,v=this.e
if(v===$){this.a.toString
w=A.oH()
v=new C.awn(w)
v=this.e=v}return v},
gYT(){var w=this.Q
return w==null?this.Q=!1:w},
a0(){this.a6()
this.Yp()},
Yp(){var w=0,v=A.l(x.H),u,t=this,s
var $async$Yp=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(O.qo("resumo_mapas"),$async$Yp)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dhP(t,s))
case 1:return A.j(u,v)}})
return A.k($async$Yp,v)},
Xw(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$Xw=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.gYT()
u.l(new C.dhN(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(O.ja("resumo_mapas",t.d,!1,r,null,s),$async$Xw)
case 2:return A.j(null,v)}})
return A.k($async$Xw,v)},
gen(){var w=this.as
return w===$?this.as=B.c.gP(C.aW5(A.a([this.a.c],x.B))):w},
gavV(){var w,v=this
if(C.dH(v.gen().r.h(0,"central")).length!==0)w=C.dH(v.gen().r.h(0,"central"))
else w=C.dH(v.gen().r.h(0,"raiz")).length!==0?C.dH(v.gen().r.h(0,"raiz")):v.gen().f
return w},
gagp(){var w=this,v=!1
if(w.gen().b==="mapa_mental")if(w.uV("ramos").length!==0)v=B.b.k(w.gen().d,"tema-concurso-de-crimes-")||B.b.k(w.gen().d,"tema-crimes-contra-a-vida-")
return v},
gY1(){var w=this,v=w.gen().f.length===0?w.gen().e:w.gen().f,u=w.gavV(),t=w.uV("ramos")
return C.exW(u,w.gen().d,t,v)},
azC(){var w,v,u,t=this.uV("ramos").length
if(this.f.length!==t){w=J.j7(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c1(null,v)
this.f=w}},
b1(d){var w,v,u=this
u.bd(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gP(C.aW5(A.a([v],x.B)));++u.z
u.gHm().hE()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gHm().lQ()
w.d.p()
w.a7()},
uP(d){return this.biw(d)},
biw(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$uP=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aM.gSZ(),$async$uP)
case 3:s=t.c
if(s==null){w=1
break}r=A.af(s,B.aV,x.w).w.ax
w=d<0||d>=t.uV("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.f8(0,B.lV,r?B.a5:B.KX),$async$uP)
case 8:case 7:w=1
break
case 5:t.azC()
s=t.f[d]
q=$.aM.aM$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.ub(q,0.14,B.jD,B.lV,r?B.a5:D.b06),$async$uP)
case 9:case 1:return A.j(u,v)}})
return A.k($async$uP,v)},
gagu(){var w=B.c.mw(this.gY1(),new C.di7(this))
return w<0?0:w},
yE(d){return this.bLm(d)},
bLm(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$yE=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gY1()
g=B.c.mw(h,new C.dib(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.z(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dic(r,m).$0()
r.c.eG()
w=5
return A.b(r.uP(m),$async$yE)
case 5:if(r.c==null||!J.z(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.oH()
l=new C.awn(k)
l=r.e=l}w=10
return A.b(l.vS(q),$async$yE)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a1(f)
o=A.an(f)
if(r.c!=null&&J.z(i,r.z)){new C.did(r).$0()
r.c.eG()
r.c.X(x.q).f.ap(D.dKk)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.z(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.fS(AT.e8,null,n),$async$yE)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.z(i,r.z)){w=1
break}r.l(new C.die(r))
w=14
return A.b(r.uP(-1),$async$yE)
case 14:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$yE,v)},
MD(){var w=0,v=A.l(x.H),u,t=this
var $async$MD=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gHm().hE(),$async$MD)
case 5:if(t.c==null){w=1
break}t.l(new C.dhO(t))
w=1
break
case 4:w=6
return A.b(t.yE(t.x&&t.r!==-2?t.r:-1),$async$MD)
case 6:case 1:return A.j(u,v)}})
return A.k($async$MD,v)},
xV(d){return this.buz(d)},
buz(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$xV=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.gY1()
q=r.length
if(q===0){w=1
break}s=r[B.m.Z(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gHm().hE(),$async$xV)
case 5:w=6
return A.b(t.yE(s),$async$xV)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gHm().hE(),$async$xV)
case 7:if(t.c==null){w=1
break}t.l(new C.di0(t,s))
w=8
return A.b(t.uP(s),$async$xV)
case 8:case 1:return A.j(u,v)}})
return A.k($async$xV,v)},
Q3(){var w=0,v=A.l(x.H),u,t=this
var $async$Q3=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gHm().hE(),$async$Q3)
case 3:if(t.c==null){w=1
break}t.l(new C.di2(t))
w=4
return A.b(t.uP(-1),$async$Q3)
case 4:case 1:return A.j(u,v)}})
return A.k($async$Q3,v)},
uV(d){var w,v=this.gen().r.h(0,d)
if(!x.j.b(v))return K.bx
w=J.fO(v,x.f)
w=A.f4(w,new C.di1(),w.$ti.i("M.E"),x.P)
w=A.G(w,A.N(w).i("M.E"))
return w},
aIY(d){var w
if(!x.j.b(d))return B.u
w=J.bC(d,C.dGF(),x.N).bC(0,new C.dia())
w=A.G(w,w.$ti.i("M.E"))
return w},
aIV(){var w=this,v=A.a([C.aWo(w.gen()),w.gen().f,""],x.s)
new C.di9(v).$1(w.gen().r)
if(w.gen().w.length!==0)v.push("Fonte: "+w.gen().w)
return B.c.a3(v,"\n")},
OA(d,e){return this.bla(d,e)},
bla(d,e){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$OA=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aWo(s.gen())
q=C.dH(s.gen().r.h(0,"imagem_url")).length!==0?A.pE(C.dH(s.gen().r.h(0,"imagem_url"))):C.dyz(C.dH(s.gen().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a3J(q,!0),$async$OA)
case 9:case 7:p=g
k=s.gen().f.length===0?s.gen().e:s.gen().f
o=C.ew3(s.gen().r,s.gen().w,e,p,r,k)
n=C.ey5(s.gen(),e)
k=$.qS()
j=A.a([B2.Qp(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hk(0,Ao.rG(A.a([n],x.s),j,J.dzs(n,0,J.at(n)-4),J.dzs(n,0,J.at(n)-4))),$async$OA)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a1(h)
l=A.an(h)
if(d.e!=null)d.X(x.q).f.ap(H.zE)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$OA,v)},
NZ(d){return this.bh8(d)},
bh8(d){var w=0,v=A.l(x.H),u=this
var $async$NZ=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.no(new A.m7(u.aIV())),$async$NZ)
case 2:if(d.e!=null)d.X(x.q).f.ap(D.dKo)
return A.j(null,v)}})
return A.k($async$NZ,v)},
bCT(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gagu()+1:0,p=w.gY1().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.di3(w):v
o=n&&o<w.uV("ramos").length?new C.di4(w):v
n=w.r!==-2?new C.di5(w):v
return new C.aqv(u,t,s,r,q,p,new C.di6(w),m,o,n,v)},
abL(d,e,f,g,h,i){var w=null,v=A.bW(f,w,w,w,w,g,w,D.Rf,L.a_q,w,new A.bh(A.p(999),new A.ar(e,1,B.A,-1)),w,w,w)
return T.d3(A.al(h,w,w,w,w,18),w,A.dF(B.x,A.d(i,w,1,w,w,w,B7.aua,w,w,w),B.h,B.b4),d,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.pc.h(0,n.gen().b)
if(l==null)l=D.apz
w=A.af(d,B.Z,x.w).w.a.a>=1024?56:16
v=A.p(999)
u=A.ab(B.f.j(0.14),1)
t=A.a([new A.bx(0,B.at,B.B.j(0.45),B.rm,24)],x.V)
s=x.p
t=A.cj(!0,new A.B(D.b1t,new A.c_(B.x,m,1,new A.bd(Ac.tp,A.q(m,A.K(A.a([A.Z(n.gagp()?n.bCT():n.abL(new C.dif(n,d),D.aTc,D.aQq,D.Xc,AN.kZ,"Copiar"),1),B.aQ,A.Z(n.abL(new C.dig(n),D.aQ3,D.aRQ,D.Xc,BF.m7,"Compartilhar"),1),B.aQ,A.Z(n.abL(new C.dih(n,d,l),D.aSN,D.aTP,B.f,AK.uG,"Exportar PDF"),1)],s),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.u(B.w,m,u,v,t,m,B.k),m,m,D.f6E,m,B.CA,m,m,m),m),m),m),B.W,!1)
v=B.f.j(0.08)
v=A.aR(!1,B.D,!0,m,A.au(!1,m,!0,BB.arM,B.au,!0,m,m,m,m,m,m,m,m,m,m,m,new C.dii(d),m,m,m,m,m,m,m),B.h,v,0,m,m,B.au,m,m,B.O)
u=l.a
r=A.d(u[0].toUpperCase(),m,m,m,m,m,A.ad(m,m,u[2],m,m,m,m,m,m,m,m,10,m,m,B.a4,m,m,!0,m,1,m,m,m,m,m,m),m,m,m)
r=A.Z(A.w(A.a([r,A.d(n.gen().f.length===0?n.gen().e:n.gen().f,m,1,B.v,m,m,X.jJ,m,m,m)],s),B.n,m,B.d,B.e,0,B.i),1)
q=n.gYT()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
p=n.gYT()?A2.bE:B.f
o=A.fA(m,B.f.j(0.08),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
v=A.a([v,Ae.rA,r,B.Q,A.aW(p,m,m,m,A.al(n.gYT()?B.e0:B.da,m,m,m,m,m),m,D.f0Q,n.gb8x(),m,m,o,q,m)],s)
if(n.gagp())B.c.v(v,A.a([B.Q,A.aW(B.f,m,m,m,AW.Ng,m,D.f1n,new C.dij(n,d),m,m,A.fA(m,B.f.j(0.08),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),"Copiar",m)],s))
return A.bP(m,B.R,A.cj(!0,A.w(A.a([A.q(m,A.aZ(new A.bd(B8.lB,A.K(v,B.j,m,B.d,B.e,0,m,m),m),m,m,m),B.h,m,m,H.J_,m,m,m,m,new A.O(w,12,w,12),m,m,m),A.Z(A.bv(!0,m,A.a([A.aZ(new A.bd(new A.aB(0,1/0,0,1/0),A.w(A.a([n.bx1(d,u[2])],s),B.aC,m,B.d,B.e,0,B.i),m),m,m,m)],s),n.d,m,B.W,m,m,B.C,!1),1)],s),B.j,m,B.d,B.e,0,B.i),B.W,!0),t,m,m)},
aAp(d,e,f){if(f===0)return B.bg
return A.dO(new C.di_(d,f,e))},
bx1(d,e){var w,v,u,t,s,r=this,q=r.gavV()
r.azC()
w=new C.dhV(r,q)
switch(r.gen().b){case"infografico":v=r.uV("cards")
u=A.a0(v).i("Y<1>")
t=A.G(new A.Y(v,new C.dhS(),u),u.i("M.E"))
return w.$1(A.dO(new C.dhT(r,t,e)))
case"fluxograma":return w.$1(new C.af8(C.dH(r.gen().r.h(0,"entrada")),r.uV("decisoes"),C.dH(r.gen().r.h(0,"resultado")),e,null))
case"diagrama":s=r.uV("grupos")
return w.$1(new C.aGH(C.dH(r.gen().r.h(0,"raiz")),s.length,e,r.gbo3(),new C.dhU(r,s,e),null))
default:return w.$1(B.bg)}},
ayu(d,e,f){if(A.af(d,B.aV,x.w).w.ax)return f
return A.n3(new C.dhZ(),f,B.aN,A.cJ(0,0,380+B.m.a2(e,6)*70,0,0),null,new A.b2(0,1,x.Y),x.i)},
bx5(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.p(14),s=A.p(14),r=A.ab(D.cS,1.2),q=A.q(B.x,A.d(""+e,v,v,v,v,v,D.dWS,v,v,v),B.h,v,v,F.tq,v,24,v,v,v,v,v,24),p=A.p(8),o=x.p
p=A.a([A.K(A.a([q,B.ai,new A.bQ(1,B.am,A.q(v,A.d(f,v,v,v,v,v,B1.Sm,v,v,v),B.h,v,v,new A.u(D.d_,v,v,p,v,v,B.k),v,v,v,v,B.eW,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.SB(A.a4(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.Y,A.d(C.SB(A.a4(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dRU,v,v,v)],o))
p.push(B.al)
p.push(A.d(C.dxc(A.a4(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dZp,v,v,v))
p.push(B.Y)
q=g.length
w=q===1?"item":"itens"
p.push(A.K(A.a([new C.Z3(u,D.cS,v),B.bG,A.Z(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.atH,v,v,v),1),D.a1J],o),B.j,v,B.d,B.e,0,v,v))
return this.ayu(d,u,A.aR(!1,B.D,!0,v,A.au(!1,t,!0,A.q(v,A.w(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.f,v,r,s,v,v,B.k),v,v,v,v,Al.qr,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.di8(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.H,0,v,v,v,v,v,B.O))},
ad0(d,e,f,g,h,i,j){var w=null
A.d6(B.H,w,new C.dhY(i,e,j,f,g),w,d,!0,!0,!0,w,w,!1,!1,x.H)},
biO(d,e,f,g,h){return this.ad0(d,e,f,g,h,"","")},
beo(d,e,f,g,h,i){var w,v=null,u=A.p(14),t=A.p(14),s=A.ab(D.cS,1.2),r=A.q(v,v,B.h,D.cS,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.q(B.x,A.d(""+e,v,v,v,v,v,D.dP7,v,v,v),B.h,v,v,F.tq,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.S,A.Z(A.d(i,v,v,v,v,v,D.e1v,v,v,v),1)],q))
p=A.K(p,B.n,v,B.d,B.e,0,v,v)
w=A.p(8)
return this.ayu(d,e-1,A.aR(!1,B.D,!0,v,A.au(!1,u,!0,A.q(v,A.w(A.a([r,new A.B(Al.qr,A.w(A.a([p,B.y,A.q(v,A.d(f,v,v,v,v,v,Bn.auc,v,v,v),B.h,v,v,new A.u(D.d_,v,v,w,v,v,B.k),v,v,v,v,Bm.k7,v,v,v),M.fB,A.d(g,v,v,v,v,v,D.e0W,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.V,v,v,new A.u(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dhQ(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.H,0,v,v,v,v,v,B.O))}}
C.agt.prototype={
a2F(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
bva(d){var w,v=J.x(d,"itens")
if(!x.j.b(v))return B.u
w=J.bC(v,this.gbM1(),x.N).bC(0,new C.ccW())
w=A.G(w,w.$ti.i("M.E"))
return w},
bG0(d,e){var w=null,v=new C.ccZ(),u=A.p(999),t=A.ab(D.cS.j(0.35),1)
return new A.c_(B.ac,w,w,A.dF(B.ac,A.q(w,A.K(A.a([v.$2(B.hK,"Mapa"),B.S,v.$2(B.h2,""+d+" ramos"),B.S,v.$2(Ah.ya,""+e+" elementos")],x.p),B.j,w,B.d,B.J,0,w,w),B.h,w,w,new A.u(D.aSi,w,t,u,w,w,B.k),w,w,D.f2R,w,A5.oA,w,w,w),B.h,B.b4),w)},
bty(d,e){var w,v=J.R(d)
if(!J.z(v.h(d,"aprofundamento"),!0))return F.aa2[B.m.a2(e,6)]
w=this.a2F(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Ah.ya
if(B.b.k(w,"rota"))return Bc.no
if(B.b.k(w,"palavras"))return B.a1A
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.cK
return B.h2},
bx4(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.R(j),h=l.a2F(i.h(j,"titulo")),g=C.SB(j),f=C.dxc(j),e=l.bva(j),d=l.a2F(i.h(j,"nota")),a0=J.z(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.p(12)
t=A.p(8)
t=A.q(k,A.d(h,k,k,k,k,k,Bg.atl,k,k,k),B.h,k,k,new A.u(D.d_,k,k,t,k,k,B.k),k,k,k,k,Bf.ud,k,k,k)
s=l.bty(j,a2)
r=x.p
s=A.a([A.K(A.a([new A.bQ(1,B.am,t,k),B.ai,new A.B(Bh.kN,A.al(s,a0?D.cS:D.d_,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([M.fB,A.d(g,new A.F("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ad(k,k,D.cS,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.a4,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.al)
s.push(A.d(f,k,k,k,k,k,D.dYJ,k,k,k))
s.push(B.Y)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.J)(e),++q){p=e[q]
o=B.b.cD(p,":")
if(o>2&&o<=34){n=B.b.Y(p,0,o)
m=B.b.u(B.b.aK(p,o+1))
n=A.a([new A.bl(n+": ",k,k,B.a6,k,k,k,k,k,k,D.e2U),new A.bl(m,k,k,B.a6,k,k,k,k,k,k,D.atD)],t)
n=A.eK(new A.bl(k,n,k,B.a6,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.atD,k,k,k)
i.push(new A.B(B9.L1,new A.aV(B.G,B.d,B.e,B.n,k,B.i,k,0,A.a([D.daj,B.Q,new A.aN(1,B.P,n,k)],r),k),k))}if(d.length!==0){w=A.p(8)
t=A.ab(D.cS,1.2)
i.push(A.q(k,new A.aO(B.U,k,B.a1,B.h,A.a([A.d(d,k,k,k,k,k,D.e1Q,k,k,k),A.bj(k,A.q(k,D.dDr,B.h,k,k,new A.u(F.jg,k,k,A.p(4),k,k,B.k),k,k,k,k,AG.fa,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.u(B.f,k,t,w,k,k,B.k),k,k,k,Af.jr,Bb.La,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.K(A.a([new C.Z3(a2,D.cS,k),B.bG,A.Z(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.atH,k,k,k),1),D.a1J],r),B.j,k,B.d,B.e,0,k,k))}return A.bB(k,!0,k,A.aR(!1,B.D,!0,k,A.au(!1,u,!0,new A.bd(Ai.AT,new A.B(Be.k6,A.w(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.ccX(l,a1,j),k,k,k,k,k,k,k),B.h,B.H,0,k,k,k,k,k,B.O),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.ccY(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.aa,k)},
bkd(d,e,f){if(A.af(d,B.aV,x.w).w.ax)return f
return A.n3(new C.ccV(),f,B.aN,A.cJ(0,0,380+B.m.a2(e,6)*70,0,0),null,new A.b2(0,1,x.Y),x.i)},
A(d){return A.dO(new C.cd_(this,A.a(this.e.split("\n"),x.s),d))}}
C.aHB.prototype={
aH(d,e){var w,v,u
$.aG()
w=A.b0()
w.r=D.d_.gB(0)
w.c=2
w.d=B.bN
for(v=e.b,u=0;u<v;){d.bI(new A.v(1,u),new A.v(1,u+3),w)
u+=8}},
cT(d){return!1}}
C.aPV.prototype={
aH(d,e){var w,v,u,t,s,r,q
$.aG()
w=A.b0()
w.r=D.d_.gB(0)
w.c=2
w.d=B.bN
w.b=B.bd
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bI(new A.v(r,s),new A.v(r+3,s),w)
r+=7}q=new A.bR($.aG().r,B.ao,null,null,A.a([],x.gr))
u=v-6
q.K(new A.cN(u,1))
q.K(new A.bf(v,s))
q.K(new A.bf(u,t-1))
d.br(q,w)},
cT(d){return!1}}
C.aGH.prototype={
A(d){return A.dO(new C.bXK(this))}}
C.aT0.prototype={
aH(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aG()
w=A.b0()
w.r=D.d_.gB(0)
w.b=B.bd
w.c=2
w.d=B.bN
v=new C.dh4(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.v(t,0),new A.v(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.v(B.c.gP(p),r),new A.v(B.c.gal(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.J)(p),++o){n=p[o]
v.$2(new A.v(n,r),new A.v(n,s))
m=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
m.r=F.jg.gB(0)
d.aZ(new A.v(n,q),6,m)
m=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
m.r=D.d_.gB(0)
m.c=1.4
m.b=B.bd
d.aZ(new A.v(n,q),6,m)}},
cT(d){return!d.b.t(0,this.b)||d.c!==this.c}}
C.af8.prototype={
M(){return new C.af9(A.a([],x.f7),new A.c1(null,x.C))}}
C.af9.prototype={
aaX(){$.aM.p1$.push(new C.c2T(this))},
aCT(d){this.l(new C.c2U(this,d))
this.aaX()},
bO7(){this.l(new C.c2V(this))
this.aaX()},
bEk(){this.l(B.c.gyV(this.d))
this.aaX()},
afV(d,e,f){var w=null,v=A.p(14),u=A.ab(D.cS,1.2)
return A.q(w,A.w(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.atL,w,w,w),B.dW,A.d(e,w,w,w,w,w,D.dW4,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.afV("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.x(o.a.d[w],m)
t=t==null?n:B.b.u(J.a7(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.x(r.d[w],"seSim")
s=s==null?n:B.b.u(J.a7(s))
if(s==null)s=""}else{s=J.x(r.d[w],"seNao")
s=s==null?n:B.b.u(J.a7(s))
if(s==null)s=""}r=J.x(o.a.d[w],"base")
r=r==null?n:B.b.u(J.a7(r))
if((r==null?"":r).length===0)r=""
else{r=J.x(o.a.d[w],"base")
r=r==null?n:B.b.u(J.a7(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.PY,o.afV("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.af(d,B.aV,x.w).w.ax?B.a5:B.hE
s=A.p(14)
r=A.ab(D.d_,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.atL,n,n,n)
p=A.p(999)
B.c.v(l,A.a([D.PY,new A.hI(new A.hQ(A.q(n,A.w(A.a([q,B.Y,A.cF(p,A.eI(D.aQg,n,n,n,7,n,n,k===0?0:i/k,D.azf),B.V,n),B.ag,A.d(C.dH(J.x(o.a.d[i],m)),n,n,n,n,n,D.e_X,n,n,n),B.L,A.K(A.a([A.Z(T.d3(AL.oT,n,D.ecS,new C.c2W(o),A.bW(D.cS,n,n,n,n,n,n,D.Rf,n,n,n,n,n,n)),1),B.S,A.Z(T.d3(B.hm,n,D.e4U,new C.c2X(o),A.bW(B.f,n,n,n,n,D.d_,n,D.Rf,n,n,n,D.aFc,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.aC,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.f,n,r,s,n,n,B.k),n,n,new A.F(i,x.ac),n,B.ea,n,n,n),t,n,B.aN,B.aJ,new C.c2Y(),A.k_(),n),u)],h))}else B.c.v(l,A.a([D.PY,new A.hI(o.afV("Resultado",o.a.e,D.cS),u),B.L,A.f7(D.btt,n,D.efj,o.gbEj(),A.hJ(n,n,n,n,n,n,n,n,n,D.cS,n,n,B.id,n,n,D.aFa,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.ag,A.or(D.btM,n,D.edX,o.gbO6(),A.iB(n,n,n,n,n,n,n,n,n,n,n,D.cS,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.w(l,B.aC,n,B.d,B.e,0,B.i)}}
C.amf.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
C.anx.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
C.anD.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
C.azf.prototype={
hI(d){if(!(d.b instanceof A.nC))d.b=new A.nC(null,null,B.M)},
a3X(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bxl(d)
switch(x.r.a(A.aw.prototype.gaj.call(r)).b.a){case 0:v=d.b
v.toString
u=A.N(r).i("by.1")
t=u.a(v).ei$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).ei$}return s-w
case 1:v=d.b
v.toString
u=A.N(r).i("by.1")
t=u.a(v).aY$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aY$}return s-w}},
bxl(d){var w,v,u,t=this
switch(x.r.a(A.aw.prototype.gaj.call(d)).b.a){case 0:w=t.aD$
for(v=A.N(t).i("by.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aY$}return 0
case 1:w=t.dv$
for(v=A.N(t).i("by.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).ei$}return 0}},
J_(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.wi(w.a(A.aw.prototype.gaj.call(d)).a,w.a(A.aw.prototype.gaj.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
ck(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.aw.prototype.gaj.call(a4)).f,a8=a6.a(A.aw.prototype.gaj.call(a4)).z,a9=a6.a(A.aw.prototype.gaj.call(a4)).Q
switch(a6.a(A.aw.prototype.gaj.call(a4)).b.a){case 0:w=new A.V(a4.aD$,a4.gtp())
break
case 1:w=new A.V(a4.dv$,a4.gvG())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.y(A.aT("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.vC(a6.a(A.aw.prototype.gaj.call(a4)),0,q)
m=Math.max(0,a6.a(A.aw.prototype.gaj.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.aw.prototype.gaj.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.aw.prototype.gaj.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.ds(t.bUg(l,j,q+a6.a(A.aw.prototype.gaj.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.ok(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dz(a6.a(A.aw.prototype.gaj.call(a4)).a).a){case 1:j=new A.v(0,e)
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
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.aw.prototype.gaj.call(a4)).d)
if(a7>d){a6.a(A.aw.prototype.gaj.call(a4))
a0=a7-d
r=a4.aD$
for(t=A.N(a4).i("by.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dz(a6.a(A.aw.prototype.gaj.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dz(a6.a(A.aw.prototype.gaj.call(a4)).a).a){case 1:j=new A.v(0,i.a.b-a0)
break
case 0:j=new A.v(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aY$}a7=d}a1=a4.yS(a6.a(A.aw.prototype.gaj.call(a4)),Math.min(a6.a(A.aw.prototype.gaj.call(a4)).d,0),q)
a2=A.aA(a7,0,a6.a(A.aw.prototype.gaj.call(a4)).r)
a4.dy=A.ok(a1,q>a6.a(A.aw.prototype.gaj.call(a4)).r||a6.a(A.aw.prototype.gaj.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.wi(a6.a(A.aw.prototype.gaj.call(a4)).a,a6.a(A.aw.prototype.gaj.call(a4)).b)
A:{if(B.fH===a3){j=new A.v(0,a2-t.a.b-r.dy.c)
break A}if(B.hd===a3){j=new A.v(a2-t.a.a-r.dy.c,0)
break A}if(B.ky===a3||B.fo===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aH(d,e){var w,v,u,t,s,r=this.dv$
for(w=A.N(this).i("by.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eX(r,new A.v(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).ei$}},
fD(d,e){var w=d.b
w.toString
x.g.a(w).a3x(e)},
TA(d,e,f){var w,v,u,t,s=this.aD$
for(w=A.N(this).i("by.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.J_(s)
if(d.aLi(0,e,s.gaPT(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aY$}return!1},
kT(d){var w,v,u=this.aD$
for(w=A.N(this).i("by.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aY$}}}
C.aOG.prototype={
ba(d){var w,v,u
this.fM(d)
w=this.aD$
for(v=x.y;w!=null;){w.ba(d)
u=w.b
u.toString
w=v.a(u).aY$}},
b2(d){var w,v,u
this.fw(0)
w=this.aD$
for(v=x.y;w!=null;){w.b2(0)
u=w.b
u.toString
w=v.a(u).aY$}}}
C.av0.prototype={
bj(d){var w=new C.afS(!0,this.e,null,new A.cI(),A.bJ())
w.bi()
w.sbX(null)
return w},
bw(d,e){var w
x.cQ.a(e)
e.stB(0,!0)
w=this.e
if(!w.t(0,e.av)){e.av=w
e.amP()}}}
C.afS.prototype={
stB(d,e){return},
gmn(){var w=this.O$
return w!=null},
gj1(){var w=this.O$
return w!=null},
EE(d){var w=d==null?A.dMp(null):d
w.sTE(this.av)
return w}}
C.aB2.prototype={
ev(d){return new C.aQg(A.j5(null,null,x.h),this,B.dM)},
bj(d){var w=new C.azf(0,null,null,A.bJ())
w.bi()
return w}}
C.aQg.prototype={}
var z=a.updateTypes(["A(j6)","A(qU)","A(iD)","c(P?)","~()","j6()","c(j6)","JR(E)","a9<~>()","L<iD>(@)","L<qU>(@)","A(G6)","t(j6)","t(j6,j6)","a9<L<qU>>()","Cz(U<c,@>)","A(Cz)","a9<L<iD>>()","c(iD)","a9<iD?>()","L<l8>(@)","L<j6>(@)","L<iD>(L<L<iD>>)","A(aX<c,fi>)","A(oq)","Mi(E,aB)","t(+(t,oq),+(t,oq))","m({colunas!t,construir!m(E,t),total!t})","A(U<c,@>)","iD(U<c,@>)","a9<iD>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})"])
C.dmm.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:49}
C.do6.prototype={
$1(d){return d.length!==0},
$S:1}
C.dpv.prototype={
$1(d){return J.z(J.x(d,"aprofundamento"),!0)},
$S:21}
C.dpw.prototype={
$1(d){return C.Sk(J.x(d,"titulo"))},
$S:61}
C.dpx.prototype={
$1(d){return d.length!==0},
$S:1}
C.dpy.prototype={
$1(d){return!C.dEF(d)},
$S:21}
C.dpz.prototype={
$1(d){return C.Sk(J.x(d,"titulo"))},
$S:61}
C.dpA.prototype={
$1(d){return d.length!==0},
$S:1}
C.dpB.prototype={
$1(d){return!C.dEF(d)},
$S:21}
C.dpC.prototype={
$1(d){var w=A.W("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.aa(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dpD.prototype={
$1(d){var w=A.W("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.aa(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dnG.prototype={
$2(d,e){return B.m.a2(d*17+e,1000003)},
$S:46}
C.dkS.prototype={
$1(d){return d.length!==0},
$S:1}
C.dvl.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.dvm.prototype={
$1(d){return d.length!==0},
$S:1}
C.dvn.prototype={
$1(d){return d.length!==0},
$S:1}
C.dvo.prototype={
$1(d){return d.length!==0},
$S:1}
C.drE.prototype={
$1(d){var w=D.cS6.h(0,d)
return w==null?d:w},
$S:7}
C.dnh.prototype={
$1(d){var w=d.length
return w>3&&B.b.cR(d,"s")?B.b.Y(d,0,w-1):d},
$S:7}
C.dng.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.duF.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a1E(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.d5([r,e,f,t?g:0]))}},
$S:1452}
C.duM.prototype={
$1(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
$S:94}
C.duH.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return K.bx
w=J.fO(v,x.f)
w=A.f4(w,new C.duI(),w.$ti.i("M.E"),x.P)
w=A.G(w,A.N(w).i("M.E"))
return w},
$S:577}
C.duI.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:49}
C.duK.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bC(d,this.a,x.N).bC(0,new C.duL())
w=A.G(w,w.$ti.i("M.E"))}else w=B.u
return w},
$S:329}
C.duL.prototype={
$1(d){return d.length!==0},
$S:1}
C.duJ.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.R(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:285}
C.duG.prototype={
$1(d){var w=A.W("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.x(d,"destaque"))
return!w.b.test(v)},
$S:21}
C.dtu.prototype={
$1(d){return""+d+" 0 R"},
$S:31}
C.dtv.prototype={
$1(d){return this.a.E(0,B.fd.bL(d))},
$S:2}
C.dlx.prototype={
$1(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
$S:94}
C.dln.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fO(v,x.f)
w=A.f4(w,new C.dlo(),w.$ti.i("M.E"),x.P)
w=A.G(w,A.N(w).i("M.E"))}else w=A.a([],x.t)
return w},
$S:577}
C.dlo.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:49}
C.dlh.prototype={
$1(d){var w=A.W("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.x(d,"destaque"))
return!w.b.test(v)},
$S:21}
C.dlp.prototype={
$1(d){return B.l.aO(d,1)},
$S:371}
C.dlv.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eoa(d)+") Tj ET"},
$S:1454}
C.dls.prototype={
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
$S:1455}
C.dlg.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1456}
C.dle.prototype={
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
$S:181}
C.dlt.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n="0.02 0.16 0.37",m=f.length
if(m===0)return
w=m>1?11:9
v=w*2
u=B.m.Z(m*7+14,v,92)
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
$S:1458}
C.dlu.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1459}
C.dlm.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1460}
C.dlf.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dlr.prototype={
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
$S:1461}
C.dlq.prototype={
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
$S:181}
C.dlc.prototype={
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
$S:181}
C.dli.prototype={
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
$S:1462}
C.dla.prototype={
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
$S:181}
C.dld.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.er("")
l="1 1 1 rg 0 0 "+A.n(t.$1(842))+" "+A.n(t.$1(595))+" re f\n"
m.a=l
l+=A.n(s.$5(44,543,118,20,j))+"\n"
m.a=l
l+=A.n(r.$6(q.toUpperCase(),56,550,10,!0,"1 1 1"))+"\n"
m.a=l
n=l+(A.n(r.$6("continuacao - pagina "+(n+1),648,550,11,!0,i))+"\n")
m.a=n
n+=A.n(r.$6(B.c.gP(p),48,519,16,!0,j))+"\n"
m.a=n
m.a=n+(A.n(r.$6(u?o:v,48,503,10,!0,i))+"\n")
w.push(m)}return w[d]},
$S:1463}
C.dlw.prototype={
$1(d){return d===0?399:483},
$S:211}
C.dlk.prototype={
$1(d){var w,v=J.x(d,"itens")
if(x.j.b(v)){w=J.bC(v,this.a,x.N).bC(0,new C.dll())
w=A.G(w,w.$ti.i("M.E"))}else w=A.a([],x.s)
return w},
$S:1464}
C.dll.prototype={
$1(d){return d.length!==0},
$S:1}
C.dlb.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t)u+=C.a1E("- "+w[t],56).length
w=this.b
v=J.R(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a1E(s,58).length
p=C.SB(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a1E(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:1465}
C.dlj.prototype={
$1(d){return this.a.E(0,B.fd.bL(d))},
$S:2}
C.dxd.prototype={
$1(d){return d.length!==0},
$S:1}
C.dgL.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=B.m.a2(r.a.c,8),p=r.d
p===$&&A.f()
p=p.x
p===$&&A.f()
w=B.l.Z((p-q*0.035)/0.72,0,1)
v=B.l.a2(w*4,1)
if(w<=0||w>=1)u=0
else u=w<0.85?1:(1-w)/0.15
if(v<0.34){q=v/0.34
t=q<0.5?q*2:(1-q)*2}else t=0
r=r.a.d
return new A.aO(B.x,s,B.a1,B.r,A.a([A.cW(0,A.eO(s,s,s,new C.aLh(v,u,r,this.b,s),B.aZ),s),A.hN(A.hM(B.x,A.al(Bd.MM,r,s,s,s,19),s,1-0.12*t,s,s),new A.v(0,1.6*t))],x.p),s)},
$S:85}
C.dpF.prototype={
$0(){return A.I(x.N,x.P)},
$S:578}
C.dpE.prototype={
$0(){return A.I(x.N,x.P)},
$S:578}
C.dqT.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.dqU.prototype={
$1(d){return d.length!==0},
$S:1}
C.dvQ.prototype={
$1(d){var w,v=A.W('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.aa(d,v," ")
w=A.W("\\s+",!0,!1,!1,!1)
v=A.aa(v,w," ")
w=A.W("\\s+-\\s+",!0,!1,!1,!1)
v=A.aa(v,w," - ")
w=A.W("( - )+",!0,!1,!1,!1)
v=B.b.u(A.aa(v,w," - "))
w=A.W("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.aa(v,w,"")},
$S:7}
C.dxi.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.dxj.prototype={
$1(d){return d.length!==0},
$S:1}
C.dpV.prototype={
$1(d){return d.a>=this.a},
$S:1467}
C.dpW.prototype={
$1(d){return d.b},
$S:1468}
C.dsI.prototype={
$1(d){return B.b.k(E.e0(d.b+" "+d.d),this.a)},
$S:z+0}
C.dyh.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a2((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+12}
C.dyg.prototype={
$2(d,e){var w=this.a
return J.wt(w.$1(d),w.$1(e))},
$S:z+13}
C.dra.prototype={
$1(d){return E.e0(d.b)},
$S:z+6}
C.drb.prototype={
$1(d){return E.e0(d.r)},
$S:z+6}
C.dqZ.prototype={
$0(){return C.djQ(this.a)},
$S:z+14}
C.dw4.prototype={
$1(d){return d.toUpperCase()},
$S:7}
C.dyH.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbt(w)}else w=!1
return w},
$S:z+2}
C.drq.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbt(w)}else w=!1
return w},
$S:z+2}
C.dn4.prototype={
$2(d,e){return new A.aX(J.a7(d),e,x.e1)},
$S:241}
C.dr9.prototype={
aVa(d,e,a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a1(d).aI(0,"chave, metadados").ac("user_id",g.a).cf(0,e,!1).bR(500).aJ(0,B.ib),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dp(q,x.P),l=A.N(g),g=new A.b_(g,g.gD(g),l.i("b_<aU.E>")),l=l.i("aU.E"),k=r.d;g.q();){j=g.d
o=j==null?l.a(j):j
j=J.x(o,"chave")
i=j==null?null:B.b.u(J.a7(j))
n=i==null?"":i
if(J.at(n)===0)continue
J.bc(p,n)
m=C.dUT(J.x(o,"metadados"))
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
$3(d,e,f){return this.aVa(d,e,f)},
$S:1469}
C.dr7.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.h(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a1("mapas_sugeridos").aI(0,"chave, titulo, subtitulo, categoria, metadados").ac("ativo",!0).cf(0,"ordem",!0).bR(60).aJ(0,B.ib),$async$$0)
case 6:r=a0
for(n=J.dp(r,x.P),m=A.N(n),n=new A.b_(n,n.gD(n),m.i("b_<aU.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("aU.E");n.q();){h=n.d
q=h==null?m.a(h):h
h=J.x(q,"chave")
g=h==null?null:B.b.u(J.a7(h))
p=g==null?"":g
if(J.at(p)===0)continue
l.push(p)
o=A.I(j,i)
h=J.x(q,"titulo")
h=h==null?null:B.b.u(J.a7(h))
if(h==null)h=""
J.bq(o,"label",h)
h=J.x(q,"categoria")
h=h==null?null:B.b.u(J.a7(h))
if(h==null)h=""
J.bq(o,"categoria",h)
J.ev(o,C.dUT(J.x(q,"metadados")))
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
C.dr8.prototype={
$0(){var w=0,v=A.l(x.d),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a1("mapas_sobre").aI(0,"titulo, descricao, quando_usar, cor, icone").ac("ativo",!0).cf(0,"ordem",!0).bR(20).aJ(0,B.ib),$async$$0)
case 6:r=e
q=J.dp(r,x.P)
q=new A.a8(q,new C.dr5(),A.N(q).i("a8<aU.E,Cz>")).bC(0,new C.dr6())
p=A.G(q,q.$ti.i("M.E"))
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
C.dr5.prototype={
$1(d){var w=J.R(d)
return new C.Cz(C.dH(w.h(d,"titulo")),C.dH(w.h(d,"descricao")),C.dH(w.h(d,"quando_usar")),C.dH(w.h(d,"cor")),C.dH(w.h(d,"icone")))},
$S:z+15}
C.dr6.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
C.drr.prototype={
$0(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a1P("","",2e4),$async$$0)
case 7:r=e
q=C.dHx(r)
if(J.at(q)===0)$.dnq=null
w=8
return A.b(C.aW6(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.dnq=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+17}
C.drY.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbt(w)}return w},
$S:z+2}
C.drZ.prototype={
$1(d){return d.d},
$S:z+18}
C.dmW.prototype={
$1(d){return A.c5(d,x.N,x.z)},
$S:49}
C.dmX.prototype={
$1(d){var w=C.dY9(d)
w=w==null?null:w.h(0,"item_key")
return J.z(w,this.a)},
$S:21}
C.djV.prototype={
$1(d){var w=d.r
return w.gbt(w)},
$S:z+2}
C.dre.prototype={
$0(){var w=0,v=A.l(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aVl(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.dTp.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+19}
C.dp_.prototype={
$1(d){return new C.JR(this.a,null)},
$S:z+7}
C.bRa.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.f()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.p(999)
t=A.a([new A.bx(0,B.at,F.jg.j(o.a.d?0.32:0.18),B.nw,12)],x.V)
s=A.p(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ad(p,p,D.d_,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.a4,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.q(p,A.cF(s,new A.aO(B.x,p,B.a1,B.r,A.a([new A.B(new A.O(o,0,o,0),A.K(A.a([r,A4.kj,A.al(B.a1l,D.d_,p,p,p,n?17:15)],q),B.j,p,B.d,B.J,0,p,p),p),A.bj(-12,A.mm(0.32,A.q(p,p,B.h,p,p,new A.u(p,p,p,p,p,new A.b1(B.ac,B.aP,B.T,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.V,p),B.h,p,p,new A.u(p,p,p,u,t,D.bVa,B.k),p,v,p,p,p,p,p,p)},
$S:279}
C.dfd.prototype={
$2(d,e){return A.dO(new C.dfc(this.a))},
$S:169}
C.dfc.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.clT[u].a
s=t[0]
r=t[1]
q=t[2]
p=t[3]
o=t[4]
t=v.d
t===$&&A.f()
t=t.x
t===$&&A.f()
n=B.l.a2(t+q,1)
if(n<0.18)m=n/0.18
else m=n>0.82?(1-n)/0.18:1
t=n<0.5?n:1-n
l=o.j(0.05+0.14*m)
l=A.d(s,k,1,k,k,!1,new A.o(!0,l,k,k,k,k,p,B.I,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dw(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.uj(A.dD4(-0.06+n*0.12),B.x,!0,k,l,k),k))}return new A.aO(B.U,k,B.a1,B.r,i,k)},
$S:93}
C.cYg.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cXT.prototype={
$1(d){return A8.Es},
$S:z+20}
C.cXU.prototype={
$1(d){return D.aa9},
$S:z+21}
C.cXV.prototype={
$1(d){return D.Et},
$S:z+9}
C.cXW.prototype={
$1(d){return D.Et},
$S:z+9}
C.cXX.prototype={
$1(d){var w=J.R(d),v=A.G(w.h(d,0),x.m),u=v
J.ev(u,w.h(d,1))
return u},
$S:z+22}
C.cXY.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.R(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.I(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.J)(q),++t){v=q[t]
J.bq(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.J)(q),++t){u=q[t]
J.bq(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.eud(q)
w=r.id=!1
r.k4=(J.bD(r.d)?J.bD(r.e):w)?y.f:null},
$S:0}
C.cXZ.prototype={
$0(){var w=this.a
w.id=!1
w.k4=y.f},
$S:0}
C.cY_.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.cY0.prototype={
$1(d){return D.v6},
$S:z+10}
C.cXP.prototype={
$0(){return this.a.k3=this.b.a},
$S:0}
C.cXQ.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.cYh.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXR.prototype={
$2(d,e){var w=J.a7(d),v=x.N,u=x.z
v=x.f.b(e)?J.cY(e,v,u):A.I(v,u)
return new A.aX(w,v,x.aw)},
$S:1470}
C.cXS.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.cz(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.dj(q),q=q.gR(q);q.q();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.G(u,A.N(u).c)
r.w=q
q=A.cz(w.b,v)
q.v(0,s.r)
q=A.k8(q,60,A.N(q).c)
q=A.G(q,A.N(q).i("M.E"))
r.x=q
q=A.ca(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.cXE.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.Y(v,new C.cXC(t),A.a0(v).i("Y<1>")))
t=w}else{w=u.w
v=A.a0(w).i("Y<1>")
t=A.G(new A.Y(w,new C.cXD(t),v),v.i("M.E"))}u.w=t},
$S:0}
C.cXC.prototype={
$1(d){return d!==this.a},
$S:1}
C.cXD.prototype={
$1(d){return d!==this.a},
$S:1}
C.cYv.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.Y(t,new C.cYu(v),A.a0(t).i("Y<1>")))
w.x=A.ce(u,0,A.cS(60,"count",x.S),x.N).bu(0)},
$S:0}
C.cYu.prototype={
$1(d){return d!==this.a},
$S:1}
C.cXo.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.Oq
w.fy=D.Or
if(u==="materias")v=D.v6
else{u=v.r
v=$.dEj.h(0,u.length!==0?u:v.a)
if(v==null)v=D.v6}w.go=v
w.k1=B.c.gae(v)
w.at="todos"},
$S:0}
C.cXp.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.cXq.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cXr.prototype={
$1(d){return D.v6},
$S:z+10}
C.cXs.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.cXt.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cXu.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.cXv.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.aj(this.b);v.q();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bc(p,new N.At(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.cXw.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cZ4.prototype={
$0(){var w=this.a
w.fr=null
w.ay=""},
$S:0}
C.cZ5.prototype={
$0(){var w=this.a
w.dy=null
w.ay=""},
$S:0}
C.cZ6.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cYS.prototype={
$0(){return this.a.k2=!0},
$S:0}
C.cYT.prototype={
$0(){var w=this.a,v=A.ca(w.f,x.N,x.m),u=this.b,t=u.d
J.bq(v,t,u)
J.bq(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.cYU.prototype={
$0(){return this.a.k2=!1},
$S:0}
C.cXx.prototype={
$1(d){return new C.JR(this.a,null)},
$S:z+7}
C.cXy.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.cY5.prototype={
$1(d){return d.a==="mapa_mental"},
$S:579}
C.cY6.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:579}
C.cY7.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aZ(A.q(q,q,B.h,q,q,new A.u(B.f.j(0.18),q,q,A.p(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.L,A.K(A.a([D.b64,A.aW(q,q,q,q,AU.Dw,q,q,new C.cY4(d),q,q,q,q,q)],p),B.j,q,B.d,B.e,0,q,q),B.ag,o.avK(d,n,0,!0,m.k(0,n.a)),B.L,D.egP,B.Y],p)
for(w=A.tK(r.d,0,x.dr),v=J.aj(w.a),w=w.b,u=new A.o4(v,w);u.q();){t=u.c
t=t>=0?new A.V(w+t,v.gC(v)):A.aE(A.eo())
s=t.b
B.c.v(n,A.a([o.avK(d,s,t.a+1,!1,m.k(0,s.a)),B.Y],p))}return A.cj(!0,A.q(q,A.dE(A.w(n,B.aC,q,B.d,B.e,0,B.i),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aHC,q,q,q,B.eK,Au.xV,q,q,q),B.W,!1)},
$S:39}
C.cY4.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.cXO.prototype={
$0(){A.ai(this.a,!1).aG(this.b.a)
return null},
$S:0}
C.cYB.prototype={
$1(d){var w=null
return A.cj(!0,A.q(w,A.w(A.a([A.q(w,D.bsu,B.h,w,w,new A.u(B.bS.j(0.16),w,A.ab(B.bS.j(0.4),1),w,w,w,B.ad),w,58,w,w,w,w,w,58),B.ag,D.e5r,B.N,D.eaK,Q.bH,A.cr(AA.avB,w,new C.cYA(d),A.bW(B.bS,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.J,0,B.i),B.h,w,w,D.aI0,w,w,w,B.eK,D.b3f,w,w,w),B.W,!1)},
$S:39}
C.cYA.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.cYV.prototype={
$1(d){var w=null
return A.aZ(new A.bd(D.UN,d,w),w,w,w)},
$S:311}
C.cYW.prototype={
$0(){var w,v=this.a
if(v.id)v=D.daF
else{w=v.k4
v=w!=null&&this.b.length===0?v.ayy(w,v.gbx0()):v.aAq(this.b)}return v},
$S:89}
C.cYC.prototype={
$1(d){return E.e0(d.x)===E.e0(this.a.a)},
$S:z+0}
C.cYD.prototype={
$0(){var w=this.a.a,v=E.e0(w)
return new C.j6("materia:"+A.aa(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+5}
C.cYf.prototype={
$3(d,e,f){return D.aVI},
$S:62}
C.cXF.prototype={
$0(){return this.a.BN("favoritos")},
$S:0}
C.cXG.prototype={
$0(){return this.a.BN("recentes")},
$S:0}
C.cXH.prototype={
$0(){return this.a.BN("sugeridos")},
$S:0}
C.cXI.prototype={
$0(){return this.a.BN("sobre")},
$S:0}
C.cXK.prototype={
$1(d){var w=this.a
return w.l(new C.cXJ(w,d))},
$S:2}
C.cXJ.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.cXL.prototype={
$0(){this.a.cA(0,B.ch)
this.b.$1("")},
$S:0}
C.cYF.prototype={
$2(d,e){return B.S},
$S:12}
C.cYE.prototype={
$2(d,e){return this.a.bds(this.b[e],e)},
$S:24}
C.cXN.prototype={
$0(){return this.a.vh(this.b)},
$S:0}
C.cXM.prototype={
$0(){var w=this.b
return this.a.afC(w.a,w,w.b)},
$S:0}
C.cYa.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cC(t,B.bL)
t=t==null?w:t.gc0()
return A.oW(w,B.E,new A.kW(v,10,10,1,68*(t==null?B.b2:t).aV(0,10)/10),new C.cY9(u),11,w,w,B.cX,!0)},
$S:125}
C.cY9.prototype={
$2(d,e){var w,v,u=null,t=D.bZT[e],s=this.a,r=t.a,q=s.a_O(r).length,p=A.p(16),o=A.p(16),n=A.ab(B.f.j(0.1),1),m=A.al(t.b,t.c,u,u,u,20),l=D.Fm.h(0,r)
l.toString
l=A.dF(B.ac,A.d(l,u,1,u,u,!1,D.dV8,u,u,u),B.h,B.b4)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aR(!1,B.D,!0,u,A.au(!1,p,!0,A.q(u,A.K(A.a([m,B.ai,A.Z(A.w(A.a([l,A.d(w,u,1,u,u,u,L.A8,u,u,u)],v),B.n,u,B.ak,B.e,0,B.i),1),A.al(B.c0,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(B.w,u,n,o,u,u,B.k),u,u,u,u,A0.Cr,u,u,u),u,!0,u,u,u,u,new A.F("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.cY8(s,t),u,u,u,u,u,u,u),B.h,B.H,0,u,u,u,u,u,B.O)},
$S:63}
C.cY8.prototype={
$0(){return this.a.X3(this.b)},
$S:0}
C.cXl.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cXm.prototype={
$1(d){var w=this
return new A.jV(new C.cXk(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:84}
C.cXk.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.Ce(new C.cXj(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.dX8(v,u.a)),!1,0.9,null,0.9,0.5)},
$S:1472}
C.cXj.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.Y,A.q(v,v,B.h,v,v,new A.u(B.f.j(0.28),v,v,A.p(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.B(D.b2r,A.K(A.a([new A.ac(42,42,A.al(u.b,u.c,D.f4p,v,v,28),v),B.S,A.Z(A.w(A.a([A.d(t,v,v,v,v,v,BA.nH,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bt,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.aW(v,v,v,v,AR.eM,v,D.f66,new C.cXf(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b2B,w.b.afD(w.w,"Pesquisar em "+t+"...",new C.cXg(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.Z(t===0?s.Gy("Nenhuma lei nesta categoria com esse termo."):Ap.hh(!0,v,e,new C.cXh(s,u),t,v,D.b2A,v,v,B.C,new C.cXi(),!1),1))
return A.w(r,B.j,v,B.d,B.e,0,B.i)},
$S:1473}
C.cXf.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.cXg.prototype={
$1(d){return this.b.$1(new C.cXe(this.a,d))},
$S:2}
C.cXe.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cXi.prototype={
$2(d,e){return M.fB},
$S:12}
C.cXh.prototype={
$2(d,e){return this.a.bwe(this.b[e],e)},
$S:24}
C.cYl.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.S(w,v+"#")}else w=!1
return w},
$S:z+23}
C.cYn.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ai(v,!1).aG(null)
w.vh(this.b)},
$S:0}
C.cYm.prototype={
$0(){var w=this.b
return this.a.afC(w.a,w,w.b)},
$S:0}
C.cYi.prototype={
$0(){return this.a.vh(this.b)},
$S:0}
C.cYH.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.oW(o,B.E,new A.kW(n>=1280?3:2,12,12,1,70),new C.cYG(p.a,w),v,o,o,B.cX,!0)}n=A.p(16)
w=A.ab(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.hu(1,1,o,o,B.f.j(0.1),o))
q.push(s.aCw(t[r],r))
B.c.v(u,q)}return A.q(o,A.aR(!1,B.D,!0,o,A.w(u,B.j,o,B.d,B.e,0,B.i),B.h,B.w,0,o,o,o,o,o,B.O),B.V,o,o,new A.u(B.w,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:1474}
C.cYG.prototype={
$2(d,e){var w=null
return A.aR(!1,B.D,!0,A.p(16),this.a.aCw(this.b[e],e),B.V,B.w,0,w,w,w,w,w,B.O)},
$S:63}
C.cYd.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.oW(null,B.E,new A.kW(w,11,11,1,132),new C.cYc(this.a,v),v.length,null,null,B.cX,!0)},
$S:125}
C.cYc.prototype={
$2(d,e){return this.a.bep(this.b[e],e)},
$S:24}
C.cYe.prototype={
$0(){var w=this.a
return w.l(new C.cYb(w))},
$S:0}
C.cYb.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.cY3.prototype={
$0(){return this.a.vh(this.b)},
$S:0}
C.cY2.prototype={
$0(){var w=this.b
return this.a.afC(w.a,w,w.b)},
$S:0}
C.cZ_.prototype={
$1(d){return d.a===B.c.gP(this.a)},
$S:z+0}
C.cZ0.prototype={
$0(){return this.a},
$S:z+5}
C.cZ1.prototype={
$1(d){return d.a===B.c.gal(this.a)},
$S:z+24}
C.cZ2.prototype={
$1(d){return E.e0(d.x)===E.e0(this.a.x)},
$S:z+0}
C.cZ3.prototype={
$0(){return this.a},
$S:z+5}
C.cYx.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cYy.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.b
switch(q){case"favoritos":w="Favoritos"
break
case"recentes":w="Recentes"
break
case"sugeridos":w="Sugeridos"
break
default:w="Sobre"
break}v=A.af(d,B.Z,x.w).w
u=B.B.j(0.6)
t=B.bS.j(0.3)
s=x.p
w=A.q(r,A.K(A.a([A.aR(!1,B.D,!0,r,A.au(!1,r,!0,D.dJS,B.au,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cYw(d),r,r,r,r,r,r,r),B.h,u,0,r,r,new A.fE(0,new A.ar(t,1,B.A,-1)),r,r,B.O),B.ck,A.d(w.toUpperCase(),r,r,r,r,r,D.dUx,r,r,r)],s),B.j,r,B.d,B.e,0,r,r),B.h,r,r,D.aHr,r,r,r,r,D.b1X,r,r,r)
u=this.a
return A.cj(!0,A.q(r,A.w(A.a([w,A.Z(A.dE(q==="sobre"?u.bJl():u.bwp(q,d),r,B.E,r,D.b1Z,r,r,!1,B.C),1)],s),B.j,r,B.d,B.e,0,B.i),B.h,r,r,D.aGE,r,v.a.b*0.92,r,B.eK,r,r,r,r),B.W,!1)},
$S:39}
C.cYw.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.cYz.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cY1.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ai(u.b,!1).aG(null)
w=2
return A.b(u.a.Mg(u.c),$async$$0)
case 2:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:4}
C.cXn.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.cYQ.prototype={
$1(d){var w
switch(d){case"ambar":w=B.an
break
case"verde":w=B.bA
break
case"violeta":w=B.cM
break
default:w=B.bS
break}return w},
$S:1475}
C.cYR.prototype={
$1(d){var w
switch(d){case"infografico":w=A_.hL
break
case"fluxograma":w=B.hK
break
case"diagrama":w=B.h2
break
default:w=B.fN
break}return w},
$S:1476}
C.cYZ.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.Z(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.w(A.a([q.afD(q.p1,t,new C.cYY(q),q.ay),B.L],s),B.aC,r,B.d,B.e,0,B.i)
if(q.k1)q=D.dK7
else if(u&&q.fr==null)q=new G.di(q.bwt(w),r)
else if(u)q=new G.di(q.bws(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.p(18)
v=A.ab(B.ci,1)
q=new G.di(A.q(r,A.w(A.a([D.bo0,B.y,A.d(w.b,r,r,r,r,r,An.dK,r,r,r),B.dW,A.d(w.d,r,r,r,r,r,D.atV,r,r,r),B.y,D.eif],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.u(B.w,r,v,q,r,r,B.k),r,r,r,r,B.ea,r,r,r),r)}else q=q.bJh(w,p)
return G.nW(r,B.r,r,B.E,B.bM,r,r,!1,r,r,B.C,A.a([new A.iT(new A.O(o,16,o,0),new G.di(t,r),r),new A.iT(new A.O(o,0,o,0),q,r),D.dKa],s))},
$S:z+25}
C.cYY.prototype={
$1(d){var w=this.a
return w.l(new C.cYX(w,d))},
$S:2}
C.cYX.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.cYt.prototype={
$2(d,e){return B.b.ag(d.b.a,e.b.a)},
$S:z+26}
C.cYr.prototype={
$0(){return this.a.Mo(this.b)},
$S:0}
C.cYq.prototype={
$0(){var w=this,v=w.d.a
return w.a.bwY(w.b,w.c,v,v)},
$S:0}
C.cYs.prototype={
$3(d,e,f){return A.hN(f,new A.v(72*(1-e),0))},
$S:240}
C.cYo.prototype={
$0(){var w=this,v=w.d.b
return w.a.bx_(w.b,w.c,v,v,w.e.a)},
$S:0}
C.cYp.prototype={
$0(){var w=this
return w.a.aI1(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.cXz.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bS:B.H,s=A.p(999),r=A.p(999),q=A.al(e,u?B.f:B.a0,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ad(w,w,u?B.f:B.a0,w,w,w,w,w,w,w,w,13,w,w,B.I,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.p(999),m=E.yC(g)
return A.Z(A.bB(w,!0,w,A.aR(!1,B.D,!0,s,A.au(!1,r,!0,A.q(B.x,A.dF(B.x,A.K(A.a([q,B.aQ,p,B.aQ,A.q(w,A.d(m,w,w,w,w,w,A.ad(w,w,u?B.f:B.a0,w,w,w,w,w,w,w,w,11,w,w,B.a4,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(o,w,w,n,w,w,B.k),w,w,w,w,D.b45,w,w,w)],x.p),B.j,w,B.d,B.J,0,w,w),B.h,B.b4),B.h,w,Ai.AT,w,w,w,w,w,Ag.LD,w,w,w),w,!0,w,w,w,w,new A.F("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.cXB(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.O),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.aa,w),1)},
$S:1477}
C.cXB.prototype={
$0(){var w=this.a
return w.l(new C.cXA(w,this.b))},
$S:0}
C.cXA.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.cYJ.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.e0("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+1}
C.cYK.prototype={
$1(d){return B.c.k(this.a.w,C.Ss(this.b,d.b,"artigo"))},
$S:z+1}
C.cYL.prototype={
$1(d){var w=J.x(this.a.ga09(),C.Ss(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.cYM.prototype={
$1(d){var w=J.x(this.a.ga09(),C.Ss(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.cYN.prototype={
$1(d){return B.b.u(d.c).length!==0},
$S:z+1}
C.cYO.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gal(t)
r=t.length
q=r>1?B.c.a3(B.c.dN(t,0,r-1)," \u203a "):""
r=B.bS.j(0.16)
p=A.p(10)
p=A.q(j,D.btJ,B.h,j,j,new A.u(r,j,A.ab(B.bS.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,S.hZ,j,j,j))
o.push(A.d(s,j,j,j,j,j,D.dVt,j,j,j))
o=A.Z(A.w(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.p(999)
l=A.ab(B.ci,1)
return new A.B(D.b3L,A.K(A.a([p,B.ai,o,B.Q,A.q(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,D.dQO,j,j,j),B.h,j,j,new A.u(n,j,l,m,j,j,B.k),j,j,j,j,AP.hi,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.F("mapas-capitulo-"+v,x.O))}return new A.B(D.b0r,k.b.bx3(k.e,g,k.a.a,k.f),j)},
$S:24}
C.cYP.prototype={
$0(){var w=this.a
return w.l(new C.cYI(w))},
$S:0}
C.cYI.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.cYj.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bwZ(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.cYk.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.drx(t.d.a),$async$$0)
case 5:s=e
r=A.W("\\s+",!0,!1,!1,!1)
q=B.b.u(A.aa(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Y(q,0,B.m.Z(r,0,1800))
w=6
return A.b(s.bJm(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:4}
C.dhP.prototype={
$0(){var w=this.a,v=J.x(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dhN.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.di7.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dib.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dic.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.did.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.die.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dhO.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.di0.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.di2.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.di1.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:49}
C.dia.prototype={
$1(d){return d.length!==0},
$S:1}
C.di9.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dj(d),w=w.gR(w),v=this.a;w.q();){u=w.gC(w)
t=u.a
s=J.ft(t)
if(s.t(t,"aprofundamento")||s.t(t,"aprofundado")||s.t(t,"narrar")||s.t(t,"palavra_chave")||s.t(t,"resumo")||s.t(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.u(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.n(t)
u=B.b.u(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.aj(d);w.q();)this.$1(w.gC(w))},
$S:18}
C.di6.prototype={
$0(){this.a.MD()
return null},
$S:0}
C.di3.prototype={
$0(){var w=this.a
w.xV(w.gagu()-1)
return null},
$S:0}
C.di4.prototype={
$0(){var w=this.a
w.xV(w.gagu()+1)
return null},
$S:0}
C.di5.prototype={
$0(){this.a.Q3()
return null},
$S:0}
C.dif.prototype={
$0(){this.a.NZ(this.b)
return null},
$S:0}
C.dig.prototype={
$0(){var w=$.qS(),v=this.a,u=v.aIV()
return w.hk(0,Ao.rG(null,null,C.aWo(v.gen()),u))},
$S:0}
C.dih.prototype={
$0(){return this.a.OA(this.b,this.c.a[0])},
$S:0}
C.dii.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.dij.prototype={
$0(){this.a.NZ(this.b)
return null},
$S:0}
C.di_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.y)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.S)
o=t+q
p.push(new A.aN(1,B.P,o<w?u.$2(d,o):B.bg,n))
B.c.v(r,p)}s.push(new A.pY(new A.aV(B.G,B.d,B.e,B.aC,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.w(l,B.aC,n,B.d,B.e,0,B.i)},
$S:131}
C.dhV.prototype={
$1(d){var w,v=this.a,u=v.gen(),t=C.aWo(v.gen()),s=v.uV("ramos"),r=C.dH(v.gen().r.h(0,"personagem")),q=C.dH(v.gen().r.h(0,"selo")),p=v.gagp()&&v.r!==-2?v.r:null,o=v.f
switch(v.gen().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.agt(u.f,t,this.b,s,r,q,new C.dhW(v),w,d,p,o,null)},
$S:311}
C.dhW.prototype={
$2(d,e){var w=this.a,v=J.R(e)
return w.ad0(d,C.dH(v.h(e,"titulo")),w.aIY(v.h(e,"itens")),C.dH(v.h(e,"nota")),D.cS,C.SB(e),C.dxc(e))},
$S:1478}
C.dhS.prototype={
$1(d){var w=A.W("^0(\\s|$)",!0,!1,!1,!1),v=C.dH(J.x(d,"destaque"))
return!w.b.test(v)},
$S:21}
C.dhT.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aAp(w,new C.dhR(u,v,this.c),v.length)},
$S:178}
C.dhR.prototype={
$2(d,e){var w=this.b
return this.a.beo(d,e+1,C.dH(J.x(w[e],"titulo")),C.dH(J.x(w[e],"texto")),this.c,C.dH(J.x(w[e],"destaque")))},
$S:24}
C.dhU.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bx5(d,e+1,C.dH(J.x(v[e],"titulo")),w.aIY(J.x(v[e],"itens")),C.dH(J.x(v[e],"nota")),this.c)},
$S:24}
C.dhZ.prototype={
$3(d,e,f){return A.fp(A.hN(f,new A.v(0,16*(1-e))),null,e)},
$S:99}
C.di8.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.ad0(w.b,v,u,w.e,w.f,C.SB(A.a4(["titulo",v,"itens",u],t,s)),C.dxc(A.a4(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dhY.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.af(d,B.Z,x.w).w,q=x.p,p=A.K(A.a([AO.mB,A.Z(A.aZ(A.q(s,s,B.h,s,s,new A.u(D.d_.j(0.25),s,s,A.p(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),Bx.x0(B.hx,B.hm,D.f4y,new C.dhX(d),A.fA(s,D.d_,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.e2P,s,s,s),B.N],q))
o.push(A.d(t.b,s,s,s,s,s,D.e_h,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.N,A.d(n,s,s,s,s,s,D.e21,s,s,s)],q))
o.push(B.L)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.J)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aV(B.G,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.B(Af.jr,A.q(s,s,B.h,s,s,new A.u(D.cS,s,s,s,s,s,B.ad),s,7,s,s,s,s,s,7),s),AZ.po,new A.aN(1,B.P,A.d(u,s,s,s,s,s,D.dTy,s,s,s),s)],q),s),B.Y],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b_g,B.al,A.d(n,s,s,s,s,s,D.e2F,s,s,s)],q))
return A.cj(!0,A.q(s,new A.bd(new A.aB(0,1/0,0,r.a.b*0.88),A.w(A.a([p,B.Y,new A.bQ(1,B.am,A.dE(A.w(o,B.aC,s,B.d,B.e,0,B.i),s,B.E,s,s,s,s,!1,B.C),s)],q),B.aC,s,B.d,B.J,0,B.i),s),B.h,s,s,D.aIn,s,s,s,B.eK,D.b3d,s,s,s),B.W,!1)},
$S:39}
C.dhX.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.dhQ.prototype={
$0(){var w=this
return w.a.biO(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0}
C.ccW.prototype={
$1(d){return d.length!==0},
$S:1}
C.ccZ.prototype={
$2(d,e){var w=null
return A.K(A.a([A.al(d,D.cS,w,w,w,15),A4.kj,A.d(e,w,1,w,w,!1,D.dTr,w,w,w)],x.p),B.j,w,B.d,B.J,0,w,w)},
$S:289}
C.ccY.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.ccX.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.ccV.prototype={
$3(d,e,f){return A.fp(A.hN(f,new A.v(0,16*(1-e))),null,e)},
$S:99}
C.cd_.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gP(w)
u=b8?30:18
t=b8?30:18
s=A.p(6)
r=this.a
s=A.dF(B.ac,A.q(b5,A.d(r.y,b5,1,b5,b5,!1,A.ad(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.I,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.u(D.d_,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.eV,b5,b5,b5),B.h,B.b4)
q=B.l.Z(b7-(b8?60:36),120,1e4)
p=A.p(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ad(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.a4,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.dF(B.ac,A.d(v,b5,1,b5,b5,!1,A.ad(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.a4,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.b4)
n=x.p
p=A.a([A.q(b5,o,B.h,b5,new A.aB(0,q,0,1/0),new A.u(D.cS,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,Bi.ZY,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.dW,new A.B(A3.Cz,A.d(A.ce(w,1,b5,A.a0(w).c).a3(0," \xb7 "),b5,b5,b5,b5,b5,D.e2q,b5,b5,b5),b5)],n))
p.push(B.N)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bub)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.cS:D.d_
j.push(A.d(i,b5,b5,b5,b5,b5,new A.o(!0,h,b5,b5,b5,b5,12.5,B.I,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(A3.Cz,A.bB(b5,b5,b5,A.cs(B.aA,m,B.ht,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.aa,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.p(24)
m=A.ab(D.cS.j(0.34),1.2)
l=A.a([new A.bx(0,B.at,D.d_.j(0.16),B.fQ,26)],x.V)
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
break}i=A.p(17)
if(C.dyz(w)!=null){h=C.dyz(w)
h.toString
h=new A.ns(h,B.cE,B.x,960,B.js,b5,b5,A.q(B.x,D.a2e,B.h,b5,b5,b5,b5,b5,D.ax4,b5,b5,b5,b5,b5),D.f3G)}else h=A.q(B.x,D.a2e,B.h,b5,b5,b5,b5,b5,D.ax4,b5,b5,b5,b5,b5)
h=A.cF(i,new Bt.iL(1.3333333333333333,new A.h3(B.f,!0,h,b5),b5),B.V,b5)
i=A.p(999)
g=A.ab(D.d_,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.ajx.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([Q.bH,new A.c_(B.x,b5,b5,new A.bd(new A.aB(0,q,0,1/0),A.q(b5,A.bB(b5,b5,b5,A.w(A.a([h,new A.B(F.a_t,A.K(A.a([D.bsM,B.j7,D.b5t,B.ai,A.q(B.x,A.d(w,b5,b5,b5,b5,b5,D.au6,b5,b5,b5),B.h,b5,D.aGm,new A.u(F.jg,b5,g,i,b5,b5,B.k),b5,b5,D.f1j,b5,D.b47,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.aC,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.aa,b5),B.h,b5,b5,new A.u(B.f,b5,m,o,l,b5,B.k),b5,b5,D.f0F,b5,B.dG,b5,b5,b5),b5),b5)],n))}w=A.a([new A.c_(B.ac,b5,b5,s,b5),Q.bH,A.w(p,B.aC,b5,B.d,B.e,0,B.i),AJ.cT],n)
s=r.z
q=s instanceof A.ac
if(q){p=r.f
B.c.v(w,A.a([r.bG0(p.length,C.eCf(A.a4(["ramos",p],x.N,x.z))),Q.bH],n))}if(!q)w.push(s)
else{s=A.bj(14,A.eO(b5,b5,b5,new C.aHB(b5),B.aZ),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aG)
a0=k+1
a1=new A.aO(B.U,b5,B.a1,B.h,A.a([new A.B(F.a_l,r.bkd(m,k,r.bx4(m,k)),b5),new A.dw(0,8,b5,b5,b5,b5,new A.aV(B.G,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.q(B.x,A.d(""+a0,b5,b5,b5,b5,b5,D.au6,b5,b5,b5),B.h,b5,b5,F.tq,b5,22,b5,b5,b5,b5,b5,22),new A.zj(new C.aPV(b5),b5,F.ars,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.af(m,B.aV,o).w.ax
if(a3)a1=new C.av0(new A.UD(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a5:B.xN
a5=a3?0.34:1
a6=a4?B.a5:B.lY
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a5:B.lY
b0=a3?B.jQ:B.H
b1=new A.ao(16,16)
if(a2){b2=new A.ar(D.aRF,3,B.A,-1)
b3=new A.bi(b2,b2,b2,b2)}else b3=b5
b4=a2?D.bZ9:b5
a7.push(new A.dw(0,0,0,0,b5,b5,new A.ej(!0,A.j_(b5,b5,b5,B.aJ,new A.u(b0,b5,b3,new A.az(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.F(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hI(new A.T3(new A.T2(new A.aO(B.U,b5,B.a1,B.h,a7,b5),a5,B.aN,a6,b5,b5),g,B.ac,B.aN,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aO(B.U,b5,B.a1,B.r,A.a([s,A.w(q,B.aC,b5,B.d,B.e,0,B.i)],n),b5))}return A.q(b5,A.w(w,B.aC,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aHy,b5,b5,D.f6B,b5,new A.O(u,20,t,24),b5,b5,1/0)},
$S:216}
C.bXK.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.p(12),t=this.a
return A.w(A.a([A.aZ(A.q(w,A.d(t.c,w,w,w,w,w,D.dUh,B.K,w,w),B.h,w,D.aFH,new A.u(D.cS,w,w,u,w,w,B.k),w,w,w,w,Br.iM,w,w,w),w,w,w),new A.ac(w,46,A.eO(w,w,w,new C.aT0(t.e,v,w),B.aZ),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.aC,w,B.d,B.e,0,B.i)},
$S:131}
C.dh4.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.am(0,d).geh()
if(n===0)return
w=e.am(0,d).fl(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bI(new A.v(s+u*p,r+t*p),new A.v(s+u*o,r+t*o),q)
p+=9}},
$S:1479}
C.c2T.prototype={
$1(d){var w=this.a,v=$.aM.aM$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.pU(x.w)
w=w==null?null:w.w.ax
A.ub(v,0.06,B.jD,B.lV,w===!0?B.a5:B.xN)},
$S:5}
C.c2U.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.c2V.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.c2Y.prototype={
$2(d,e){var w=x.dJ
return new A.ei(e,!1,A.ix(d,new A.b7(e,new A.b2(D.d8w,B.M,w),w.i("b7<bw.T>")),null,!0),null)},
$S:86}
C.c2W.prototype={
$0(){return this.a.aCT(!0)},
$S:0}
C.c2X.prototype={
$0(){return this.a.aCT(!1)},
$S:0};(function aliases(){var w=C.amf.prototype
w.b2x=w.p
w=C.anx.prototype
w.b3Y=w.p
w=C.anD.prototype
w.b48=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a.installInstanceTearOff,s=a._instance_1u
w(C,"exC","Sk",3)
w(C,"exB","dEF",28)
w(C,"exD","erS",3)
w(C,"dGF","dH",3)
w(C,"dXT","ei4",29)
v(C,"exE",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dtx"],30,0)
var r
u(r=C.akA.prototype,"gbx0","He",8)
u(r,"gaCU","bx6",4)
u(r=C.alV.prototype,"gb8x","Xw",8)
t(r,"gbo3",0,0,function(){return{colunas:B.VL,construir:B.VL,total:B.VL}},["$3$colunas$construir$total"],["aAp"],27,0,0)
s(C.agt.prototype,"gbM1","a2F",3)
u(r=C.af9.prototype,"gbO6","bO7",4)
u(r,"gbEj","bEk",4)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bV,[C.dmm,C.do6,C.dpv,C.dpw,C.dpx,C.dpy,C.dpz,C.dpA,C.dpB,C.dpC,C.dpD,C.dkS,C.dvl,C.dvm,C.dvn,C.dvo,C.drE,C.dnh,C.dng,C.duF,C.duM,C.duH,C.duI,C.duK,C.duL,C.duJ,C.duG,C.dtu,C.dtv,C.dlx,C.dln,C.dlo,C.dlh,C.dlp,C.dlv,C.dls,C.dlg,C.dle,C.dlt,C.dlu,C.dlm,C.dlr,C.dlq,C.dlc,C.dli,C.dla,C.dld,C.dlw,C.dlk,C.dll,C.dlb,C.dlj,C.dxd,C.dqT,C.dqU,C.dvQ,C.dxi,C.dxj,C.dpV,C.dpW,C.dsI,C.dyh,C.dra,C.drb,C.dw4,C.dyH,C.drq,C.dr9,C.dr5,C.dr6,C.drY,C.drZ,C.dmW,C.dmX,C.djV,C.dp_,C.cYg,C.cXT,C.cXU,C.cXV,C.cXW,C.cXX,C.cY_,C.cY0,C.cYh,C.cXC,C.cXD,C.cYu,C.cXr,C.cXx,C.cY5,C.cY6,C.cY7,C.cYB,C.cYV,C.cYC,C.cYf,C.cXK,C.cXm,C.cXg,C.cYl,C.cZ_,C.cZ1,C.cZ2,C.cYy,C.cXn,C.cYQ,C.cYR,C.cYY,C.cYs,C.cXz,C.cYJ,C.cYK,C.cYL,C.cYM,C.cYN,C.di7,C.dib,C.di1,C.dia,C.di9,C.dhV,C.dhS,C.dhZ,C.dhY,C.ccW,C.ccV,C.c2T])
v(A.P,[C.G6,C.awn,C.j6,C.qU,C.iD,C.Cz,C.a64,C.zF])
v(A.cG,[C.dnG,C.dgL,C.dyg,C.dn4,C.bRa,C.dfd,C.dfc,C.cXR,C.cYF,C.cYE,C.cYa,C.cY9,C.cXk,C.cXj,C.cXi,C.cXh,C.cYH,C.cYG,C.cYd,C.cYc,C.cYZ,C.cYt,C.cYO,C.di_,C.dhW,C.dhT,C.dhR,C.dhU,C.ccZ,C.cd_,C.bXK,C.dh4,C.c2Y])
v(A.a2,[C.aqv,C.a_R,C.agt,C.aGH])
v(A.cg,[C.dlf,C.dpF,C.dpE,C.dqZ,C.dr7,C.dr8,C.drr,C.dre,C.cXY,C.cXZ,C.cXP,C.cXQ,C.cXS,C.cXE,C.cYv,C.cXo,C.cXp,C.cXq,C.cXs,C.cXt,C.cXu,C.cXv,C.cXw,C.cZ4,C.cZ5,C.cZ6,C.cYS,C.cYT,C.cYU,C.cXy,C.cY4,C.cXO,C.cYA,C.cYW,C.cYD,C.cXF,C.cXG,C.cXH,C.cXI,C.cXJ,C.cXL,C.cXN,C.cXM,C.cY8,C.cXl,C.cXf,C.cXe,C.cYn,C.cYm,C.cYi,C.cYe,C.cYb,C.cY3,C.cY2,C.cZ0,C.cZ3,C.cYx,C.cYw,C.cYz,C.cY1,C.cYX,C.cYr,C.cYq,C.cYo,C.cYp,C.cXB,C.cXA,C.cYP,C.cYI,C.cYj,C.cYk,C.dhP,C.dhN,C.dic,C.did,C.die,C.dhO,C.di0,C.di2,C.di6,C.di3,C.di4,C.di5,C.dif,C.dig,C.dih,C.dii,C.dij,C.di8,C.dhX,C.dhQ,C.ccY,C.ccX,C.c2U,C.c2V,C.c2W,C.c2X])
v(A.X,[C.Z3,C.ad2,C.al7,C.J5,C.JR,C.af8])
v(A.a6,[C.anD,C.amf,C.anx,C.akA,C.alV,C.af9])
u(C.aSz,C.anD)
v(A.kr,[C.aLh,C.aHB,C.aPV,C.aT0])
u(C.aEy,C.amf)
u(C.aS_,C.anx)
u(C.aOG,A.fj)
u(C.azf,C.aOG)
u(C.av0,A.cD)
u(C.afS,A.u6)
u(C.aB2,A.jj)
u(C.aQg,A.q5)
w(C.amf,A.em)
w(C.anx,A.em)
w(C.anD,A.em)
w(C.aOG,A.by)})()
A.bH(b.typeUniverse,JSON.parse('{"aqv":{"a2":[],"m":[]},"Z3":{"X":[],"m":[]},"ad2":{"X":[],"m":[]},"al7":{"X":[],"m":[]},"JR":{"X":[],"m":[]},"af8":{"X":[],"m":[]},"aSz":{"a6":["Z3"]},"aLh":{"b3":[]},"zF":{"br":[]},"aEy":{"a6":["ad2"]},"aS_":{"a6":["al7"]},"J5":{"X":[],"m":[]},"akA":{"a6":["J5"]},"a_R":{"a2":[],"m":[]},"alV":{"a6":["JR"]},"agt":{"a2":[],"m":[]},"aHB":{"b3":[]},"aPV":{"b3":[]},"aGH":{"a2":[],"m":[]},"aT0":{"b3":[]},"af9":{"a6":["af8"]},"azf":{"fj":[],"by":["fj","nC"],"aw":[],"c0":[],"by.1":"nC","by.0":"fj"},"av0":{"cD":[],"bY":[],"m":[]},"afS":{"av":[],"cO":["av"],"aw":[],"c0":[]},"aB2":{"jj":[],"bY":[],"m":[]},"aQg":{"dC":[],"dl":[],"E":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.H
return{c:w("fx<C?>"),l:w("a_<c,c>"),M:w("c9<c>"),D:w("zm"),x:w("jO"),h:w("dl"),E:w("a64"),eS:w("ir<a6<X>>"),L:w("j6"),I:w("r<qU>"),gF:w("r<G6>"),V:w("r<bx>"),W:w("r<C>"),cY:w("r<a9<L<iD>>>"),G:w("r<a9<P?>>"),fG:w("r<a9<~>>"),o:w("r<ir<a6<X>>>"),R:w("r<fH>"),A:w("r<j6>"),F:w("r<Cz>"),ef:w("r<L<+(c,t,A,S)>>"),t:w("r<U<c,@>>"),gr:w("r<f0>"),J:w("r<+(c,c)>"),ek:w("r<+(t,c)>"),ar:w("r<+(t,At)>"),gP:w("r<+(t,oq)>"),u:w("r<+(c?,qU?)>"),cA:w("r<+(c,t,A,S)>"),dP:w("r<+(c,t,A,t)>"),T:w("r<+(c,c,c,C,ag)>"),hc:w("r<+altura,coluna,pagina,x,yTopo(S,t,t,S,S)>"),fP:w("r<fY>"),g5:w("r<el>"),s:w("r<c>"),fA:w("r<er>"),Z:w("r<At>"),_:w("r<oq>"),B:w("r<iD>"),p:w("r<m>"),fH:w("r<po>"),f7:w("r<A>"),n:w("r<S>"),X:w("r<t>"),d4:w("r<c?>"),C:w("c1<a6<X>>"),fj:w("L<l8>"),Q:w("L<qU>"),a:w("L<j6>"),fO:w("L<U<c,@>>"),dy:w("L<c>"),v:w("L<iD>"),j:w("L<@>"),e1:w("aX<c,@>"),aw:w("aX<c,U<c,@>>"),dr:w("aX<c,+(c,c,C,ag)>"),P:w("U<c,@>"),f:w("U<@,@>"),b:w("U<c,U<c,@>>"),e:w("a8<c,c>"),cM:w("a8<t,c>"),bY:w("a8<+(t,c),c>"),w:w("d7"),d:w("bL"),K:w("P"),fu:w("fj"),r:w("vK"),y:w("nC"),g:w("vL"),N:w("c"),dJ:w("b2<v>"),Y:w("b2<S>"),O:w("F<c>"),ac:w("F<t>"),m:w("iD"),cc:w("Y<c>"),cb:w("Y<iD>"),eJ:w("e_<c>"),cQ:w("afS"),q:w("f5"),cJ:w("A"),i:w("S"),z:w("@"),S:w("t"),cK:w("P?"),k:w("fj?(fj)"),U:w("iD?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Ua=new A.fw(0.5,0)
D.azf=new A.fx(F.jg,A.H("fx<C>"))
D.azg=new A.fx(F.jg,x.c)
D.azi=new A.fx(B.bS,x.c)
D.aEz=new A.az(B.ay,B.f2,B.f2,B.f2)
D.aEM=new A.az(B.ay,B.ay,B.pf,B.pf)
D.aEO=new A.az(B.j5,B.j5,B.ay,B.ay)
D.UC=new A.ar(P.iF,1,B.A,-1)
D.cS=new A.C(1,0,0.3568627450980392,1,B.p)
D.aFa=new A.ar(D.cS,1.4,B.A,-1)
D.d_=new A.C(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aFc=new A.ar(D.d_,1.4,B.A,-1)
D.IQ=new A.aB(26,26,36,36)
D.aFH=new A.aB(0,340,0,1/0)
D.aFI=new A.aB(36,36,36,36)
D.UN=new A.aB(0,1400,0,1/0)
D.aG4=new A.aB(0,360,0,1/0)
D.aGm=new A.aB(30,1/0,30,1/0)
D.aRS=new A.C(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aGw=new A.u(D.aRS,null,null,B.e4,null,null,B.k)
D.aGE=new A.u(Bw.WD,null,V.pN,B.tk,null,null,B.k)
D.aTV=new A.C(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aHr=new A.u(D.aTV,null,H.IO,B.tk,null,null,B.k)
D.aHy=new A.u(B.f,null,null,null,null,null,B.k)
D.aHC=new A.u(B.w,null,V.pN,B.jf,null,null,B.k)
D.V8=new A.u(B.bS,null,null,null,null,null,B.ad)
D.app=new A.ao(30,30)
D.aEH=new A.az(D.app,D.app,B.ay,B.ay)
D.aI0=new A.u(B.w,null,V.pN,D.aEH,null,null,B.k)
D.aFb=new A.ar(D.cS,2,B.A,-1)
D.aFz=new A.bi(D.aFb,B.z,B.z,B.z)
D.aIn=new A.u(B.f,null,D.aFz,B.jf,null,null,B.k)
D.aQ3=new A.C(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aQg=new A.C(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aQq=new A.C(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aQP=new A.C(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aR4=new A.C(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aRs=new A.C(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aRF=new A.C(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aRQ=new A.C(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aSi=new A.C(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.Xc=new A.C(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aSN=new A.C(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aSV=new A.C(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aTc=new A.C(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aTP=new A.C(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aUI=new A.C(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aV5=new A.C(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aQZ=new A.C(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aVI=new A.h3(D.aQZ,!0,null,null)
D.aP8=new A.ht(3,null,null,null,null,B.bS,null,null,null,null)
D.dJn=new A.ac(62,62,D.aP8,null)
D.fd9=new C.a_R("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fd8=new C.a_R("Estruturando t\xf3picos e conex\xf5es...",null)
D.fda=new C.a_R("Renderizando material visual...",null)
D.ceH=w([D.dJn,Q.bH,D.fd9,D.fd8,D.fda],x.p)
D.aWr=new A.e8(B.C,B.d,B.J,B.j,null,B.i,null,0,D.ceH,null)
D.aVa=new A.C(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b_g=new A.hu(null,null,null,null,D.aVa,null)
D.b_B=new A.b6(16e6)
D.b_D=new A.b6(175e4)
D.b06=new A.b6(68e4)
D.b08=new A.b6(76e5)
D.b0r=new A.O(0,0,0,9)
D.b0D=new A.O(0,17,0,17)
D.b12=new A.O(11,11,11,11)
D.b1t=new A.O(14,8,14,12)
D.b1v=new A.O(15,14,15,14)
D.b1N=new A.O(16,13,16,13)
D.b1X=new A.O(16,18,16,14)
D.b1Z=new A.O(16,18,16,40)
D.b2r=new A.O(18,14,10,6)
D.b2v=new A.O(18,16,10,16)
D.b2A=new A.O(18,4,18,32)
D.b2B=new A.O(18,6,18,10)
D.b3d=new A.O(22,10,22,26)
D.b3f=new A.O(22,14,22,26)
D.b3L=new A.O(2,14,2,10)
D.b3O=new A.O(2,7,2,7)
D.b45=new A.O(7,2,7,2)
D.b47=new A.O(7,5,7,5)
D.b48=new A.O(7,7,7,7)
D.b4j=new A.O(8,9,8,9)
D.e_U=new A.o(!0,D.d_,null,null,null,null,12.5,B.F,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4w=new A.D("Cena ilustrativa do mapa",null,D.e_U,null,null,null,null,null,null,null,null)
D.b5t=new A.aN(1,B.P,D.e4w,null)
D.edm=new A.D("Mapas, em segundos",null,W.Hh,null,null,null,B.v,null,2,null,null)
D.ecy=new A.D("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,W.Ho,null,null,null,B.v,null,2,null,null)
D.cAj=w([D.edm,B.aK,D.ecy],x.p)
D.aWb=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.cAj,null)
D.b5u=new A.aN(1,B.P,D.aWb,null)
D.e0d=new A.o(!0,B.dE,null,"PlayfairDisplay",null,null,12,null,B.bw,null,null,null,1.25,null,null,null,null,null,null,null,null,null,A7.NK,null,null,null)
D.eeM=new A.D("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.e0d,null,null,null,null,null,null,null,null)
D.b5C=new A.aN(1,B.P,D.eeM,null)
D.e6M=new A.D("Escolha o Formato Visual",null,Bq.rX,null,null,null,null,null,null,null,null)
D.b64=new A.aN(1,B.P,D.e6M,null)
D.aaa=w([],x.F)
D.bjE=new C.a64(B.u,B.u,U.vh,B.u,D.aaa)
D.bjF=new C.zF("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bjG=new C.zF("A fun\xe7\xe3o respondeu sem o mapa.")
D.bjH=new C.zF("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bjI=new C.zF("Entre na sua conta para gerar este mapa.")
D.bkG=new A.ag(58245,"MaterialIcons",!0)
D.a1J=new A.a3(B.c0,18,D.cS,null,null,null)
D.bo0=new A.a3(B.ct,34,B.dj,null,null,null)
D.blA=new A.ag(61585,"MaterialIcons",!1)
D.boS=new A.a3(D.blA,26,B.a0,null,null,null)
D.bpp=new A.a3(B.fN,27,B.dj,null,null,null)
D.bqc=new A.a3(B.da,16,B.dj,null,null,null)
D.aQF=new A.C(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a2e=new A.a3(Aj.m5,44,D.aQF,null,null,null)
D.bmO=new A.ag(983516,"MaterialIcons",!1)
D.brG=new A.a3(D.bmO,20,null,null,null,null)
D.bsu=new A.a3(Am.il,29,B.dj,null,null,null)
D.bsM=new A.a3(Aj.m5,17,D.cS,null,null,null)
D.bsV=new A.a3(B.hK,18,Y.oa,null,null,null)
D.btf=new A.a3(Ab.jx,20,null,null,null,null)
D.btt=new A.a3(Bl.a1c,null,null,null,null,null)
D.btJ=new A.a3(B.b6,18,B.dj,null,null,null)
D.bmo=new A.ag(62575,"MaterialIcons",!0)
D.btM=new A.a3(D.bmo,18,null,null,null,null)
D.bu_=new A.a3(Aa.a1v,20,null,null,null,null)
D.bub=new A.a3(B.c0,15,D.cS,null,null,null)
D.bvb=new A.a3(Aa.a1w,20,null,null,null,null)
D.aQr=new A.C(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.ckp=w([D.aQr,F.jg],x.W)
D.bVa=new A.b1(B.aX,B.ba,B.T,D.ckp,null,null)
D.aUP=new A.C(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aTa=new A.C(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.ccM=w([D.aUP,D.aTa],x.W)
D.bVf=new A.b1(B.aX,B.ba,B.T,D.ccM,null,null)
D.cDD=w([B.dj,B.Bn,AB.JZ],x.W)
D.bWq=new A.b1(B.aW,B.b8,B.T,D.cDD,null,null)
D.aQE=new A.C(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aJl=new A.bx(0,B.at,D.aQE,B.ho,20)
D.bZ9=w([D.aJl],x.V)
D.dyC=new A.aH("constituicoes",B.fb,B.ap)
D.dxF=new A.aH("codigos",B.kV,B.dt)
D.dxU=new A.aH("estatutos",B.bX,B.an)
D.dxX=new A.aH("leis_penais",B.eq,B.cx)
D.dwq=new A.aH("sumulas",B.dc,B.cM)
D.dwO=new A.aH("oab",B.cK,B.hB)
D.dyR=new A.aH("ordinarias",B.hl,B.lQ)
D.dy8=new A.aH("complementares",B.cy,B.fJ)
D.dyr=new A.aH("decretos",B.MP,B.jU)
D.dwd=new A.aH("decretos_leis",B.l_,B.eQ)
D.dw3=new A.aH("leis_especiais",B.dw,B.cq)
D.bZT=w([D.dyC,D.dxF,D.dxU,D.dxX,D.dwq,D.dwO,D.dyR,D.dy8,D.dyr,D.dwd,D.dw3],A.H("r<+(c,ag,C)>"))
D.dA1=new A.dW(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bS,B.fN])
D.dA8=new A.dW(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.an,A_.hL])
D.dAc=new A.dW(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bA,B.hK])
D.dAv=new A.dW(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cM,B.h2])
D.c9y=w([D.dA1,D.dA8,D.dAc,D.dAv],x.T)
D.E9=w([B.bS,AV.ds,B.an,B.bA,B.hB,B.jU,B.eQ,B.cM],x.W)
D.dt_=new A.V("Direito Penal","Crime, pena, tipicidade")
D.drD=new A.V("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dqp=new A.V("Direito Constitucional","CF/88, direitos fundamentais")
D.dtV=new A.V("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.drC=new A.V("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.dqJ=new A.V("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dv7=new A.V("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.du4=new A.V("Direito do Trabalho","CLT, contrato de trabalho")
D.duP=new A.V("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.dqN=new A.V("Direito do Consumidor","CDC, responsabilidade")
D.dq3=new A.V("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dt2=new A.V("Direito Ambiental","Licenciamento, crimes ambientais")
D.drr=new A.V("Direito Eleitoral","Elegibilidade, propaganda")
D.dqP=new A.V("Direito Internacional","Tratados, migra\xe7\xe3o")
D.dpZ=new A.V("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dvO=new A.V("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cdN=w([D.dt_,D.drD,D.dqp,D.dtV,D.drC,D.dqJ,D.dv7,D.du4,D.duP,D.dqN,D.dq3,D.dt2,D.drr,D.dqP,D.dpZ,D.dvO],x.J)
D.dx1=new A.aH("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dxK=new A.aH("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dxB=new A.aH("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dwV=new A.aH("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dxc=new A.aH("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dx2=new A.aH("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dwF=new A.aH("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dxY=new A.aH("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cgN=w([D.dx1,D.dxK,D.dxB,D.dwV,D.dxc,D.dx2,D.dwF,D.dxY],A.H("r<+(c,c,c)>"))
D.cjZ=w([". ","; ",": "],x.s)
D.dA7=new A.dW(["JUSTI\xc7A",0.04,0,11,B.dj])
D.dAe=new A.dW(["LEI",0.78,0.14,10,F.jg])
D.dzX=new A.dW(["ARTIGO",0.58,0.28,9.5,B.f])
D.dAE=new A.dW(["DOUTRINA",0.1,0.42,9.5,B.dj])
D.dA3=new A.dW(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dzU=new A.dW(["CONSTITUI\xc7\xc3O",0.06,0.7,9,F.jg])
D.dAd=new A.dW(["DIREITO",0.72,0.82,10.5,B.dj])
D.dAu=new A.dW(["PROCESSO",0.34,0.92,9.5,B.f])
D.clT=w([D.dA7,D.dAe,D.dzX,D.dAE,D.dA3,D.dzU,D.dAd,D.dAu],A.H("r<+(c,S,S,S,C)>"))
D.coy=w([0,0.5],x.n)
D.v6=w([],x.I)
D.aa9=w([],x.A)
D.Or=w([],x.Z)
D.Oq=w([],x._)
D.Et=w([],x.B)
D.cIW=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.d33={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.apz=new A.d5(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.dj,B.fN])
D.dzj=new A.d5(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bS,A_.hL])
D.dzA=new A.d5(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.dj,B.hK])
D.dzP=new A.d5(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bS,B.h2])
D.pc=new A.a_(D.d33,[D.apz,D.dzj,D.dzA,D.dzP],A.H("a_<c,+(c,c,C,ag)>"))
D.d3A={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cS6=new A.a_(D.d3A,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.d3i={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.Fm=new A.a_(D.d3i,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cVW=new A.a_(B.cB,[],A.H("a_<c,iD>"))
D.ajY={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.cWF=new A.a_(D.ajY,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.ajx=new A.a_(D.ajY,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.d4f={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.cXd=new A.a_(D.d4f,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.d8w=new A.v(0,0.04)
D.bum=new A.a3(Ba.uv,6,D.cS,null,null,null)
D.daj=new A.B(A1.iK,D.bum,null)
D.b0S=new A.O(0,70,0,70)
D.aOU=new A.ht(null,null,null,null,null,B.bS,null,null,null,null)
D.W9=new A.cP(B.x,null,null,D.aOU,null)
D.daF=new A.B(D.b0S,D.W9,null)
D.bth=new A.a3(Bk.qD,24,D.d_,null,null,null)
D.PY=new A.B(Bj.Ze,D.bth,null)
D.b4_=new A.O(6,0,0,0)
D.avp=new A.D("PRONTO",null,H.atQ,null,null,null,null,null,null,null,null)
D.dbk=new A.B(D.b4_,D.avp,null)
D.b0t=new A.O(0,0,2,0)
D.boq=new A.a3(B.e0,20,B.dj,null,null,null)
D.dbw=new A.B(D.b0t,D.boq,null)
D.bqj=new A.a3(B.hK,27,B.bS,null,null,null)
D.dbZ=new A.B(A1.iK,D.bqj,null)
D.aJN=new A.nm(!1,!1,B.bS,!1,90,null)
D.dBv=new A.dV(D.aJN,null)
D.dnI=new A.dw(0,0,0,0,null,null,D.dBv,null)
D.cfq=w([B.tN,B.tR,B.H],x.W)
D.bWl=new A.b1(B.ac,B.aP,B.T,D.cfq,B.dx,null)
D.aIm=new A.u(null,null,null,null,null,D.bWl,B.k)
D.aYR=new A.cM(D.aIm,B.aS,null,null)
D.dnJ=new A.dw(0,0,0,0,null,null,D.aYR,null)
D.ff1=new C.al7(null)
D.f4o=new A.F("mapas-termos-juridicos-subindo",x.O)
D.dnW=new A.dw(0,0,0,0,null,null,D.ff1,D.f4o)
D.bsT=new A.a3(F.bkM,11,D.d_,null,null,null)
D.dXV=new A.o(!0,D.d_,null,null,null,null,10.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiL=new A.D("Aten\xe7\xe3o!",null,D.dXV,null,null,null,null,null,null,null,null)
D.ces=w([D.bsT,Ag.arE,D.eiL],x.p)
D.dDr=new A.aV(B.G,B.d,B.J,B.j,null,B.i,null,0,D.ces,null)
D.d3Z={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dFz=new A.c9(D.d3Z,4,x.M)
D.d5s={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dG6=new A.c9(D.d5s,9,x.M)
D.d3h={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dGC=new A.c9(D.d3h,9,x.M)
D.Rf=new A.ap(0,52)
D.dIK=new A.ap(76,48)
D.dJ4=new A.ac(50,50,Bp.oQ,null)
D.dJS=new A.ac(48,48,B.ym,null)
D.dbC=new A.B(AE.m1,D.W9,null)
D.dK7=new G.di(D.dbC,null)
D.dKa=new G.di(AQ.zC,null)
D.e7U=new A.D("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dKk=new A.eh(D.e7U,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.eb5=new A.D("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dKo=new A.eh(D.eb5,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dP1=new A.o(!0,Y.oa,null,null,null,null,10,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dP7=new A.o(!0,D.d_,null,null,null,null,14,B.a4,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dPQ=new A.o(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQ1=new A.o(!0,B.f,null,null,null,null,13.5,B.F,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,A7.NK,null,null,null)
D.dQO=new A.o(!0,B.a0,null,null,null,null,11,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRg=new A.o(!0,B.f,null,null,null,null,13.5,B.a9,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRU=new A.o(!0,D.cS,null,null,null,null,22,B.a4,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dS7=new A.o(!0,B.em,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSw=new A.o(!0,B.dj,null,null,null,null,12,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.JU=new A.C(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.atD=new A.o(!0,D.JU,null,null,null,null,13,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atH=new A.o(!0,D.d_,null,null,null,null,11.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTr=new A.o(!0,D.d_,null,null,null,null,11.5,B.I,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTy=new A.o(!0,B.w,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atL=new A.o(!0,D.cS,null,null,null,null,10,B.a4,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUh=new A.o(!0,B.f,null,null,null,null,16,B.a4,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUx=new A.o(!0,B.f,null,null,null,null,17,B.a4,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV8=new A.o(!0,B.f,null,null,null,null,13.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atV=new A.o(!0,B.a0,null,null,null,null,13.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVt=new A.o(!0,B.f,null,null,null,null,14.5,B.I,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW4=new A.o(!0,B.w,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.au6=new A.o(!0,D.d_,null,null,null,null,12,B.a4,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWS=new A.o(!0,D.d_,null,null,null,null,12.5,B.a4,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYJ=new A.o(!0,D.JU,null,null,null,null,13.5,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.auq=new A.o(!0,B.i4,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYZ=new A.o(!0,B.f,null,null,null,null,15,B.a9,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZp=new A.o(!0,B.w,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_h=new A.o(!0,D.d_,null,null,null,null,19,B.a4,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aTg=new A.C(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.e_K=new A.o(!0,D.aTg,null,null,null,null,9,B.I,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_N=new A.o(!0,B.i4,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_X=new A.o(!0,D.d_,null,null,null,null,16,B.I,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0i=new A.o(!0,null,null,null,null,null,13.5,B.I,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0s=new A.o(!0,B.f,null,null,null,null,16,B.a4,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.vd,null,null,null)
D.e0W=new A.o(!0,B.w,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1v=new A.o(!0,D.cS,null,null,null,null,26,B.a4,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1D=new A.o(!0,B.f,null,null,null,null,13.5,B.I,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1N=new A.o(!0,Y.oa,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1Q=new A.o(!0,D.JU,null,null,null,null,12.5,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e21=new A.o(!0,B.w,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2q=new A.o(!0,D.d_,null,null,null,null,13.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2D=new A.o(!0,B.f,null,null,null,null,12.5,B.I,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2F=new A.o(!0,D.d_,null,null,null,null,13,null,B.bw,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2P=new A.o(!0,D.cS,null,null,null,null,26,B.a4,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2U=new A.o(!0,D.cS,null,null,null,null,13,B.F,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4U=new A.D("N\xe3o",null,Ak.dL,null,null,null,null,null,null,null,null)
D.e5r=new A.D("Mapas Mentais Premium",null,An.dK,null,null,null,null,null,null,null,null)
D.e__=new A.o(!0,B.f,null,null,null,null,20,B.a4,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e66=new A.D("Guia de Esbo\xe7os Visuais",null,D.e__,null,null,null,null,null,null,null,null)
D.e6y=new A.D("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,L.Sx,null,null,null,null,null,null,null,null)
D.dXp=new A.o(!0,A2.bE,null,null,null,null,9,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8u=new A.D("PRONTO",null,D.dXp,null,null,null,null,null,null,null,null)
D.dSe=new A.o(!0,B.a0,null,null,null,null,10,B.I,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9T=new A.D("QUANDO USAR",null,D.dSe,null,null,null,null,null,null,null,null)
D.eal=new A.D("Mapas, em segundos",null,W.Hk,B.K,null,null,B.v,null,2,null,null)
D.eaK=new A.D("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,AH.ST,B.K,null,null,null,null,null,null,null)
D.ecS=new A.D("Sim",null,Ak.dL,null,null,null,null,null,null,null,null)
D.edX=new A.D("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.efj=new A.D("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.dQd=new A.o(!0,B.a0,null,null,null,null,12,B.F,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egP=new A.D("Outros formatos",null,D.dQd,null,null,null,null,null,null,null,null)
D.eif=new A.D("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.auq,null,null,null,null,null,null,null,null)
D.f_F=new A.F("mapas-atalhos-fora-capa",x.O)
D.f_G=new A.F("mapas-artigos-mostrar-mais",x.O)
D.ax_=new A.F("player-narracao-alternar",x.O)
D.f0F=new A.F("moldura-foto-mapa",x.O)
D.f0Q=new A.F("mapas-concluir",x.O)
D.f1j=new A.F("selo-personagem-mapa",x.O)
D.f1n=new A.F("copiar-mapa-topo",x.O)
D.f1A=new A.F("mapas-busca-fundo-brilho-inicio",x.O)
D.f1B=new A.F("mapas-capa",x.O)
D.f1V=new A.F("mapas-capa-quantidade",x.O)
D.ax4=new A.F("personagem-mapa-sem-imagem",x.O)
D.f2d=new A.F("mapas-lei-progresso-rotulo",x.O)
D.f2R=new A.F("resumo-mapa-uma-linha",x.O)
D.f3A=new A.F("mapas-busca-padrao-preta-inicio",x.O)
D.f3G=new A.F("imagem-personagem-mapa",x.O)
D.f4p=new A.F("mapas-explorar-cabecalho-icone",x.O)
D.f4y=new A.F("fechar-detalhe-ramo",x.O)
D.f5K=new A.F("player-narracao-mapa",x.O)
D.f66=new A.F("mapas-explorar-fechar",x.O)
D.f6B=new A.F("folha-mapa-pdf-v2",x.O)
D.f6E=new A.F("menu-flutuante-mapa",x.O)
D.f6S=new A.F("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.dEj=A.I(x.N,x.Q)
$.dEq=A.I(x.N,A.H("a9<L<qU>>"))
$.dnq=null
$.dTp=A.I(x.N,A.H("a9<iD?>"))})()};
(a=>{a["nWkcaot/uD4oeYva8zPU5V6OVVk="]=a.current})($__dart_deferred_initializers__);