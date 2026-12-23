((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
Qo(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
aTb(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return B.bI
w=J.hA(v,x.f)
w=A.eR(w,new C.deA(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.I(w).i("G.E"))
return w},
dxa(d){var w
if(!x.j.b(d))return B.t
w=J.by(d,C.emq(),x.N).bH(0,new C.dgo())
w=A.B(w,w.$ti.i("G.E"))
return w},
dMH(d){var w,v,u,t,s=A.aw(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=B.b.u(d[v])
if(u.length===0)continue
t=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.u(A.a4(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
alJ(d,e,f){var w=x.N,v=x.z
return A.Z(["titulo",d,"palavra_chave",C.QC(A.Z(["titulo",d],w,v)),"resumo",f,"itens",C.dMH(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dwk(d){var w=C.Qo(J.w(d,"titulo")),v=A.Q("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.u(A.a4(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
dNg(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aTb(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aU(c8,new C.dhE()))return c9
w=A.T(c8)
v=new A.a2(c8,new C.dhF(),w.i("a2<1,e>")).bH(0,new C.dhG())
u=A.B(v,v.$ti.i("G.E"))
v=w.i("eA<1,e>")
t=v.i("S<G.E>")
s=A.B(new A.S(new A.eA(new A.S(c8,new C.dhH(),w.i("S<1>")),new C.dhI(),v),new C.dhJ(),t),t.i("G.E"))
r=B.b.u(B.c.gP(C.Qo(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Qo(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.O(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aTb(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.J)(m),++k){j=m[k]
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
n.push(B.c.a4(h," \u2014 "))}if(n.length!==0)p.push(C.alJ("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.O(d)
a1=C.Qo(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aTb(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.J)(l),++k){a2=l[k]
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
a0.push(B.c.a4(h," "))}a8=C.Qo(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.alJ("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aTb(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.J)(t),++k){b1=t[k]
l=J.O(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.u(J.a1(i))
if(f==null)f=""
b2=C.dxa(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.u(J.a1(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a4(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a4(i," "))}if(b0.length!==0)p.push(C.alJ(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a4(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.alJ(c6,t,c7))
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
b8=B.b.u(A.a4(l.toLowerCase(),i," "))
if(!A.fd(b8,"nao confunda",0))l=A.fd(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.dxa(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.J)(m),++b9){c0=m[b9]
c1=B.b.cG(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.u(B.b.Y(c0,0,c1)))}}t=C.dMH(b6)
c2=A.c5(t,0,A.cG(8,"count",x.S),A.T(t).c).bA(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.J)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.alJ("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a4(s," \u2192 ")+".")
for(t=B.c.gR(c8),m=new A.j7(t,new C.dhK());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.u(J.a1(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aU(u,new C.dhL()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aU(u,new C.dhM()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.ob(c8,C.emp())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.alJ("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c8(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
eq8(d){var w,v,u,t,s,r
for(w=C.aTb(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=J.O(s)
u+=1+C.dxa(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.u(J.a1(r))
if((r==null?"":r).length!==0)++u}return u},
deA:function deA(){},
dgo:function dgo(){},
dhE:function dhE(){},
dhF:function dhF(){},
dhG:function dhG(){},
dhH:function dhH(){},
dhI:function dhI(){},
dhJ:function dhJ(){},
dhK:function dhK(){},
dhL:function dhL(){},
dhM:function dhM(){},
dxk(d,e){var w,v=B.b.cG(d,"#tema-")
if(v<0)return null
w=B.b.u(B.b.aM(d,v+6))
if(w.length===0)return null
return A.qj("mapas/narracao/"+w+"-b"+B.b.aS(B.m.n(e+1),2,"0")+".mp3")},
egu(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dLv(d){var w=A.Q("\\s+",!0,!1,!1,!1),v=B.b.u(A.a4(d,w," "))
if(v.length===0)return""
v=A.a4(v,"\xa7","par\xe1grafo ")
v=A.a4(v,"\u203a",", ")
w=A.Q("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
efW(d){var w=new A.iZ(d)
return w.cO(w,0,new C.dfY())},
ebb(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a1(Math.abs(f),8)]},
egt(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a1(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a1(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a1(Math.abs(f+e*3),8)]},
een(d,e,f){var w,v,u=C.dLv(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a1(Math.abs(f+e*5),8)]
v=B.b.cV(w,":")?u:u[0].toLowerCase()+B.b.aM(u,1)
return w+" "+v},
efj(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a1(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a1(Math.abs(f+e*13),5)]},
ed0(d,e,f){var w=new A.S(e,new C.dd4(),A.T(e).i("S<1>")).a4(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a1(Math.abs(f),4)]},
emK(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.u(B.b.cH(a9,A.Q("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.a2(A.a(a6.split("\n"),a3),new C.dn9(),x.e).bH(0,new C.dna()),a5=A.B(a4,a4.$ti.i("G.E"))
if(a5.length===0)w=""
else w=B.c.gP(a5)===a2&&a5.length>1?A.c5(a5,1,a0,A.T(a5).c).a4(0,", "):B.c.gP(a5)
v=C.efW(a2)
C.ebb(a2,w,v)
u=A.a([new C.ET(-1,"Abertura",C.dxk(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.x(J.w(a8[t],"narrar"),!1)&&!J.x(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.O(o)
m=n.h(o,a1)
l=m==null?a0:B.b.u(J.a1(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.by(k,C.emr(),q).bH(0,new C.dnb())
j=A.B(m,m.$ti.i("G.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.u(J.a1(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.u(J.a1(n))
g=n==null?"":n}else g=a0
f=A.a([C.egt(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.een(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a1(Math.abs(v+p*7),6)]+" "+C.dLv(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a1(Math.abs(v+p*11),8)])
f.push(C.efj(g,p,v))
new A.S(f,new C.dnc(),s).a4(0," ")
u.push(new C.ET(t,l,C.dxk(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.J)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.u(J.a1(q))
a3.push(q==null?"":q)}C.ed0(a2,a3,v)
u.push(new C.ET(s,"Fechamento",C.dxk(a7,a4.length)))
return u},
ET:function ET(d,e,f){this.a=d
this.b=e
this.d=f},
dfY:function dfY(){},
dd4:function dd4(){},
dn9:function dn9(){},
dna:function dna(){},
dnb:function dnb(){},
dnc:function dnc(){},
atZ:function atZ(d){this.a=d
this.b=0},
ao0:function ao0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dMX(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dNC(d){var w=new A.a2(A.a(d.toLowerCase().split(""),x.s),new C.djH(),x.e).hS(0),v=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.u(A.a4(w,v," "))},
ef_(d,e){var w=new C.dfy(),v=x.s,u=new A.a2(A.a(e.split(" "),v),w,x.e).dA(0)
return B.c.cF(A.a(d.split(" "),v),new C.dfx(u,w))},
QC(d){var w=J.O(d),v=C.dMX(w.h(d,"titulo")),u=A.Q(", parte \\d+$",!0,!1,!1,!1),t=C.dNC(B.b.u(A.a4(v,u,""))),s=D.cC8.h(0,t),r=C.dMX(w.h(d,"palavra_chave")),q=C.dNC(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.ef_(q,t)
if(w)return r
if(s!=null)return s
return""},
djH:function djH(){},
dfy:function dfy(){},
dfx:function dfx(d,e){this.a=d
this.b=e},
ei2(d){var w,v,u,t=D.cBG.h(0,d)
if(t!=null)return t
w=A.Q("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bI(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a4(v,"_","-")+".jpg"},
dqd(d){var w=C.ei2(d)
return w==null?null:A.qj(w)},
ep2(d,e){var w,v,u=B.b.u(e)
if(u.length!==0)return u
w=D.aif.h(0,d)
if(w!=null)return w
v=A.Q("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bI(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a4(u,"_","-").toUpperCase()},
ejA(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aKW(r,q)}if(u===218)return p
w+=2+s}return p},
dwK(d){var w,v=A.a4(d,"\u203a",">")
v=A.a4(v,"\xb7","-")
v=A.a4(v,"\u2014","-")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u2192","->")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.Q("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
a_n(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dwK(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=B.b.ek(B.b.u(w[u]),A.Q("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ecS(d){var w=C.dwK(d)
w=A.a4(w,"\\","\\\\")
w=A.a4(w,"(","\\(")
return A.a4(w,")","\\)")},
em_(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dmy(e),a0=new C.dmF(),a1=new C.dmA(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.ap(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a4(v,"\n"," - "),14,!0,14,64)
u=new C.dmC(a0,d,new C.dmD(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.T(t).i("S<1>")
q=A.B(new A.S(t,new C.dmz(a0),s),s.i("G.E"))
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
ekI(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.djV.k(0,a7))return C.edi(a5,a6,a7,a8,a9,b0)
w=C.em_(a5,a6,a7,a9,b0)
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
t.push(new A.dg([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.a2(s,new C.dlu(),x.cM).a4(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.eg("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.J)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.l.aN(f,1)
d=C.dwK(o)
d=A.a4(d,"\\","\\\\")
d=A.a4(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a4(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fA.bR(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.DD($.xP())
a1=new C.dlv(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.J)(a2),++q)a1.$1(B.b.aS(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.qZ()},
edi(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.ddK(),g2=new C.ddA(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.ai(g2.$1("cards")),u=new A.j7(v,new C.ddu(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.O(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.ap(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.m(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.Z(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.Z(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.ap(g2.$1(f2));m=l){l=m+1
t.push(A.Z(["titulo","Decisao "+l+": "+A.m(g1.$1(J.w(J.w(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.m(g1.$1(J.w(J.w(g2.$1(f2),m),"seSim"))),"Se nao: "+A.m(g1.$1(J.w(J.w(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.w(J.w(g2.$1(f2),m),"base"))],v,u))}t.push(A.Z(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.ap(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.ap(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.ejA(g6)
g=!v&&h!=null&&C.dqd(j)!=null
f=new C.ddC()
e=new C.ddI(f)
d=new C.ddF(f)
a0=new C.ddt(f)
a1=new A.eg("")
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
t=A.m(e.$6(A.c5(a2,1,null,x.N).a4(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.m(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.ddr(g0,a0,f)
a4=new C.ddG(g0,d,e)
a5=new C.ddH(g0,f,a4)
a6=new C.ddz(g0,f)
a7=new C.dds(a6,648,445)
a8=new C.ddE(g0,a0,f,a6)
a9=new C.ddD(g0,a0,a6)
b0=new C.ddp(g0,f,a0)
b1=new C.ddv(g0,f,a6)
b2=new C.ddn(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.m(f.$1(b4))+" 0 0 "+A.m(f.$1(t*b3))+" "+A.m(f.$1(736-b4/2))+" "+A.m(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.ep2(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.ddq(c0,f,d,e,g5,a2,g7,g8)
c2=new C.ddJ()
c3=new C.ddx(g1)
c4=new C.ddo(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.J)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aLK([c9,c8,c7,44+c8*391,c6]))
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
d6=C.QC(d0)
if(d6.length!==0){t=g0.a
r=A.m(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a_n(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7){d8=t[b7]
p=g0.a
o=A.m(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7)for(p=C.a_n("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.J)(p),++d9){e0=p[d9]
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
for(t=C.a_n(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.J)(t),++b7){e0=t[b7]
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
w=A.a(["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+B.c.a4(u," ")+"] /Count "+w+" >>",y.e,y.j],v)
for(u="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> "+e6+">> /Contents ",e5=0;e5<e4;++e5){t=c0[e5].a
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fA.bR(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.jC.cL(0,g6)+"\nendstream")
e7=new A.DD($.xP())
e8=new C.ddw(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.J)(e9),++b7)e8.$1(B.b.aS(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.qZ()},
dmy:function dmy(d){this.a=d},
dmF:function dmF(){},
dmA:function dmA(d){this.a=d},
dmB:function dmB(){},
dmD:function dmD(d){this.a=d},
dmE:function dmE(){},
dmC:function dmC(d,e,f){this.a=d
this.b=e
this.c=f},
dmz:function dmz(d){this.a=d},
dlu:function dlu(){},
dlv:function dlv(d){this.a=d},
ddK:function ddK(){},
ddA:function ddA(d){this.a=d},
ddB:function ddB(){},
ddu:function ddu(d){this.a=d},
ddC:function ddC(){},
ddI:function ddI(d){this.a=d},
ddF:function ddF(d){this.a=d},
ddt:function ddt(d){this.a=d},
ddr:function ddr(d,e,f){this.a=d
this.b=e
this.c=f},
ddG:function ddG(d,e,f){this.a=d
this.b=e
this.c=f},
ddH:function ddH(d,e,f){this.a=d
this.b=e
this.c=f},
ddz:function ddz(d,e){this.a=d
this.b=e},
dds:function dds(d,e,f){this.a=d
this.b=e
this.c=f},
ddE:function ddE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddD:function ddD(d,e,f){this.a=d
this.b=e
this.c=f},
ddp:function ddp(d,e,f){this.a=d
this.b=e
this.c=f},
ddv:function ddv(d,e,f){this.a=d
this.b=e
this.c=f},
ddn:function ddn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddq:function ddq(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ddJ:function ddJ(){},
ddx:function ddx(d){this.a=d},
ddy:function ddy(){},
ddo:function ddo(d,e){this.a=d
this.b=e},
ddw:function ddw(d){this.a=d},
ds(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
doX(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.O(d),l=C.ds(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.ds(m.h(d,"titulo"))
v=A.Q(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.u(A.a4(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.by(u,C.dyd(),x.N).bH(0,new C.doY())
t=A.B(m,m.$ti.i("G.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gP(t)
w=A.Q("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a4(m,w,"")
w=A.Q("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.u(A.a4(m,w,""))
for(r=0;r<3;++r){q=B.b.cG(s,D.c0e[r])
if(q>=35&&q<=118){p=B.b.u(B.b.Y(s,0,q))
s=p
break}}if(s.length>118){m=B.b.ek(s,A.Q("\\s+",!0,!1,!1,!1))
s=A.c5(m,0,A.cG(16,"count",x.S),A.T(m).c).a4(0," ")
m=A.Q("[,;:]+$",!0,!1,!1,!1)
s=A.a4(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aM(s,1)
return B.b.cV(o,".")?o:o+"."},
e7z(d){return C.duR(d)},
duR(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.D(l,k),i=J.O(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cK(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.V.bB(0,h,null)
if(g.b(w))j=J.cK(w,l,k)}catch(t){v=A.W(t)
u=A.al(t)}l=C.ds(i.h(d,"id"))
k=C.ds(i.h(d,"tipo")).length===0?"mapa_mental":C.ds(i.h(d,"tipo"))
g=C.ds(i.h(d,"categoria"))
s=C.ds(i.h(d,"item_key"))
r=C.ds(i.h(d,"item_label"))
q=C.ds(i.h(d,n)).length===0?C.ds(J.w(j,n)):C.ds(i.h(d,n))
p=j
o=C.ds(i.h(d,m)).length===0?C.ds(J.w(j,m)):C.ds(i.h(d,m))
return new C.i5(l,k,g,s,r,q,p,o,A.a_G(i.h(d,"views")))},
aTy(d){var w,v,u,t,s,r=A.D(x.N,x.b)
for(w=J.cE(d),v=w.gR(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.br(r.bn(0,u.d,new C.dhO()),t,u.r)}v=A.a([],x.B)
for(w=w.gR(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aKt(C.dNg(t,s==null?B.v5:s)))}else v.push(u)}return v},
aTz(d){var w=0,v=A.k(x.v),u,t,s,r,q,p,o,n,m
var $async$aTz=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:m=A.D(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.br(m.bn(0,r.d,new C.dhN()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=B.v5
n=r.aKt(C.dNg(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fx(B.a7,null,q),$async$aTz)
case 8:o=0
case 7:case 4:d.length===t||(0,A.J)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aTz,v)},
dy9(d){var w=B.b.cH(B.b.u(d),A.Q("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.u(B.b.cH(B.b.cH(B.b.cH(w,A.Q("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.Q("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.Q("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
am1(d,e,f){var w,v,u=B.b.cH(B.b.u(e),A.Q("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=A.dL(u)
return d.a+"#"+w+"-"+A.a4(v," ","-")},
aTP(d){var w,v=B.b.ek(d.e,A.Q("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.a2(v,new C.diX(),A.T(v).i("a2<1,e>")).bH(0,new C.diY())
w=A.B(v,v.$ti.i("G.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a4(w," \u203a ")},
emW(d,e){var w,v,u,t,s=new C.dnD(),r=D.p1.h(0,B.b.u(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aTP(d)
v=s.$1(A.a4(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cV(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.Km(B.b.Y(v,0,180-t.length))+t}return v+".pdf"},
dNk(d){var w,v=B.b.u(d.b)
if(v.length!==0){w=A.Q("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.Q("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
dPh(d){var w=A.dL(B.b.u(d))
if(B.b.S(w,"parte"))return 0
if(B.b.S(w,"livro"))return 1
if(B.b.S(w,"titulo"))return 2
if(B.b.S(w,"capitulo"))return 3
if(B.b.S(w,"subsecao"))return 5
if(B.b.S(w,"secao"))return 4
if(B.b.S(w,"anexo"))return 0
return null},
eeZ(d,e){var w,v,u=d.toUpperCase()
if(D.dkr.k(0,u))return u
w=A.Q("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dkW.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aM(v,1)},
dMY(d){var w,v=B.b.ek(B.b.u(d),A.Q("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eeZ(v[w],w===0))
return B.c.a4(u," ")},
eoX(d){var w,v,u,t=d.b,s=C.dMY(B.b.u(t)),r=B.b.u(d.d)
if(r.length===0){w=new A.a2(A.a(d.c.split("\n"),x.s),new C.dp1(),x.e).bH(0,new C.dp2())
v=A.B(w,w.$ti.i("G.E"))
if(v.length>1)r=B.c.a4(B.c.h8(v,1)," ")}w=A.Q("\\s+",!0,!1,!1,!1)
r=B.b.u(A.a4(r,w," "))
if(r.length===0||A.dL(r)===A.dL(t))return s
u=r===r.toUpperCase()?C.dMY(r):r
return s+" \xb7 "+u},
ehn(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=s.b
q=C.dPh(r)
if(q!=null&&!C.dNk(s)){u&1&&A.bC(p,16)
B.c.afc(p,new C.di3(q),!0)
p.push(new A.P(q,C.eoX(s)))
continue}if(!C.dNk(s))continue
o.push(s.f.length!==0?s:new C.qn(s.a,r,s.c,s.d,s.e,new A.a2(p,new C.di4(),v).a4(0," \u203a "),s.r))}return o},
dOo(d,e){var w,v=A.dL(e)
if(v.length===0)return d
w=A.T(d).i("S<1>")
w=A.B(new A.S(d,new C.dkI(v),w),w.i("G.E"))
return w},
epF(d,e){var w=A.B(d,x.L)
B.c.bG(w,new C.dpW(new C.dpX(A.dX(e))))
return A.c5(w,0,A.cG(15,"count",x.S),A.T(w).c).bA(0)},
J_(){var w,v
try{w=$.be().b
w===$&&A.d()
return w}catch(v){return null}},
dNB(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.S(f,"Estatuto"))return"estatutos"
if(B.Qe.k(0,e))return"leis_penais"
w=A.Q("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.S(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.S(d,"Decreto"))return"decretos"
if(B.Qg.k(0,e))return"leis_especiais"
return"ordinarias"},
aTT(){var w=0,v=A.k(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aTT=A.f(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.a1r("mapas/leis_catalogo_reserva.json"),$async$aTT)
case 3:b2=b7
b3=b2==null||b2.length===0?B.bI:J.dh(x.j.a(B.V.bB(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.ai(b3);f.t();){e=f.gC(f)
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
a4=C.dNB(a2,a0,a1,a3==null?"":a3)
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
J.bm(b4,new C.iy("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.J_()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a7("vade_mecum_leis").aQ(0,"id, nome, slug").cr(0,"nome",!0).cb(500).aT(0,B.bx),$async$aTT)
case 10:q=b7
f=x.N
e=x.P
p=A.D(f,e)
o=A.D(f,e)
for(f=J.dh(q,e),d=A.I(f),f=new A.b_(f,f.gD(f),d.i("b_<aP.E>")),d=d.i("aP.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.u(J.a1(a0))
J.br(p,A.dL(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.u(J.a1(a0))
J.br(o,A.dL(a0==null?"":a0),n)}for(m=0;m<J.ap(b4);++m){n=J.w(p,A.dL(J.w(b4,m).r))
l=n==null?J.w(o,A.dL(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.u(J.a1(a0))
if(a0==null)a0=""
J.br(b4,f,new C.iy(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.a2(f,new C.dje(),A.T(f).i("a2<1,e>")).dA(0)
f=b4
j=new A.a2(f,new C.djf(),A.T(f).i("a2<1,e>")).dA(0)
for(f=J.dh(q,e),e=A.I(f),f=new A.b_(f,f.gD(f),e.i("b_<aP.E>")),e=e.i("aP.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.u(J.a1(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a1(d))
if((d==null?"":d).length===0){d=A.dL(h)
b0=A.a4(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a1(d))
b0=d==null?"":d}g=b0
if(J.ap(h)===0||J.m5(k,A.dL(h))||J.m5(j,A.dL(g)))continue
J.bm(k,A.dL(h))
J.bm(j,A.dL(g))
d=A.m(g)
a0=A.m(h)
a1=C.dNB("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.u(J.a1(a2))
if(a2==null)a2=""
J.bm(b4,new C.iy("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.j($async$aTT,v)},
eqb(d){var w,v=A.Q("\\s+",!0,!1,!1,!1),u=B.b.cH(B.b.u(A.a4(d,v," ")),A.Q("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.Q("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.u(B.b.cH(A.a4(u,v,""),A.Q("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.Q("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bI(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aTS(d){return C.ei8(d)},
ei8(d){var w=0,v=A.k(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aTS=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dw_.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dw6.bn(0,m,new C.dj2(d))
t=3
w=6
return A.b(q,$async$aTS)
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
p=$.dw6.h(0,m)
o=q
if(p==null?o==null:p===o)$.dw6.H(0,m)
w=r.pop()
break
case 5:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aTS,v)},
dc1(d){var w=0,v=A.k(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dc1=A.f(function(a0,a1){if(a0===1)return A.h(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.u(g)
e=A.Q("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.uS
w=1
break}w=3
return A.b(A.a_z(d.b,f,d.w),$async$dc1)
case 3:t=a1
s=A.a([],x.I)
for(e=J.O(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.O(p)
n=o.h(p,"texto")
m=n==null?null:B.b.u(J.a1(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.u(J.a1(n))
l=C.en_(n==null?"":n,m)
n=C.dPh(l)==null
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
j=A.a_G(o.h(p,"ordem"))===0?q:A.a_G(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.u(J.a1(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.u(J.a1(o))
if(o==null)o=""
s.push(new C.qn(n,l,m,k,j,i,A.dL("art "+l+" "+o+" "+m)))}h=C.ehn(s)
if(h.length!==0)$.dw_.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dc1,v)},
en_(d,e){var w=A.Q("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bI(B.b.u(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.B(new A.ei(A.a([u,v?null:w.b[3]],x.d4),t),t.i("G.E"))
if(!v&&s.length!==0)return A.m(w.b[1])+"-"+new A.a2(s,new C.dnS(),A.T(s).i("a2<1,e>")).a4(0,"-")
return B.b.u(d)},
djA(d){return C.eil(d)},
eil(d){var w=0,v=A.k(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$djA=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.J_()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a7("vade_mecum_artigos").aQ(0,"texto").ah("id",d).fp().aT(0,B.i4),$async$djA)
case 7:r=f
o=r
o=C.ds(o==null?null:J.w(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.W(l)
p=A.al(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$djA,v)},
dPl(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.O(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.V.bB(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.c4(e,v,u):A.D(v,u)
for(s=0;s<5;++s){r=D.cot[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.ds(f.h(d,h)).length!==0?C.ds(f.h(d,h)):C.ds(f.h(d,"chave"))
if(q.length===0){p=C.ds(f.h(d,"lei_slug"))
o=C.ds(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=A.dL(o)
q="lei:"+p+"#art-"+A.a4(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.ds(f.h(d,"id"))
if(C.ds(f.h(d,"tipo")).length!==0)m=C.ds(f.h(d,"tipo"))
else m=C.ds(f.h(d,"formato")).length!==0?C.ds(f.h(d,"formato")):"mapa_mental"
l=C.ds(f.h(d,"categoria"))
k=C.ds(f.h(d,g)).length!==0?C.ds(f.h(d,g)):C.ds(f.h(d,"label"))
j=C.ds(f.h(d,"titulo"))
i=C.ds(f.h(d,"fonte"))
f=f.h(d,"views")
return A.Z(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dyV(d){var w,v,u=A.a([],x.B)
for(w=J.ai(d);w.t();){v=C.dPl(w.gC(w))
if(v!=null)u.push(C.duR(v))}w=x.cb
u=A.B(new A.S(u,new C.dql(),w),w.i("G.E"))
return u},
aTY(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aTY=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.J_()
if(k==null){u=D.E1
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.ap(r)<2e4)){w=8
break}w=9
return A.b(k.a7("visuais_juridicos").aQ(0,y.o).cr(0,"created_at",!1).np(J.ap(r),J.ap(r)+999).aT(0,B.i3),$async$aTY)
case 9:q=e
p=J.dh(q,m)
if(J.ap(p)===0){w=8
break}J.em(r,p)
if(J.ap(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.a2(m,C.dP6(),A.T(m).i("a2<1,i5>")).bH(0,new C.djt())
m=A.B(m,m.$ti.i("G.E"))
w=10
return A.b(C.aTz(m),$async$aTY)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.W(j)
n=A.al(j)
u=D.E1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aTY,v)},
dMa(d){var w=x.N,v=x.z
return x.f.b(d)?J.m6(d,new C.dfo(),w,v):A.D(w,v)},
dj8(){return C.eib()},
eib(){var w=0,v=A.k(x.d),u,t,s,r,q,p,o
var $async$dj8=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:p={}
o=C.J_()
if(o==null){u=D.b9E
w=1
break}t=o.gaO().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.D(x.N,x.P)
t=new C.djd(p,s,o,q)
w=3
return A.b(A.ep(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.djb(o,r,q).$0(),new C.djc(p,o).$0()],x.fG),!1,x.H),$async$dj8)
case 3:u=new C.a3J(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dj8,v)},
aUf(d,e,f){return C.el4(d,e,f)},
el4(d,e,f){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$aUf=A.f(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.J_()
n=o
if(n==null)q=null
else{n=n.gaO().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a7("mapas_favoritos").js(A.Z(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aU(Date.now(),0,!1).e8().cB()],x.N,x.K),"user_id,chave").aT(0,B.i4),$async$aUf)
case 10:w=8
break
case 9:w=11
return A.b(o.a7("mapas_favoritos").hc(0).ah("user_id",r.a).ah("chave",d).aT(0,B.i4),$async$aUf)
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
return A.j($async$aUf,v)},
doO(d,e){return C.eom(d,e)},
eom(d,e){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$doO=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.J_()
n=o
if(n==null)q=null
else{n=n.gaO().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a7("mapas_recentes").js(A.Z(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aU(Date.now(),0,!1).e8().cB()],x.N,x.K),"user_id,chave").aT(0,B.i4),$async$doO)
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
return A.j($async$doO,v)},
eih(){var w=$.dfH
return w==null?$.dfH=new C.dju().$0():w},
eiS(d){var w=A.T(d),v=w.i("eA<1,e>")
return A.cw(new A.eA(new A.S(d,new C.djY(),w.i("S<1>")),new C.djZ(),v),v.i("G.E")).a},
a_f(d,e){var w=0,v=A.k(x.v),u,t,s,r,q,p
var $async$a_f=A.f(function(f,g){if(f===1)return A.h(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A.Rz(r),$async$a_f)
case 3:q=g
if(x.j.b(q)&&J.cq(q)){r=J.hA(q,x.f)
u=C.dyV(A.eR(r,new C.dff(),r.$ti.i("G.E"),x.P))
w=1
break}w=4
return A.b(C.a_A(d,"",50),$async$a_f)
case 4:t=g
w=J.bK(t)&&B.b.u(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a_A("",B.b.u(e).toLowerCase(),5000),$async$a_f)
case 7:s=p.cC(g,new C.dfg(d))
t=A.B(s,s.$ti.i("G.E"))
case 6:w=J.cq(t)?8:9
break
case 8:w=10
return A.b(A.Ry(r,t),$async$a_f)
case 10:case 9:u=C.dyV(t)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$a_f,v)},
aSW(d,e,f){return C.ebR(d,e,f)},
ebR(d,e,f){var w=0,v=A.k(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aSW=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a_f(d,e),$async$aSW)
case 3:h=a1
w=J.bK(h)?4:5
break
case 4:r=C.J_()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a7("visuais_juridicos").aQ(0,y.o).ah("item_key",d).cr(0,"created_at",!1).aT(0,B.i4),$async$aSW)
case 12:q=a1
n=J.dh(q,x.P)
n=new A.a2(n,C.dP6(),A.I(n).i("a2<aP.E,i5>")).bH(0,new C.dc6())
m=A.B(n,n.$ti.i("G.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.W(g)
o=A.al(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aTy(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aSW,v)},
eid(d,e){var w=C.am1(new C.iy("lei:"+B.b.u(d),"","","","","","","",""),e,"artigo")
return $.dKK.bn(0,w,new C.dji(d,e,w))},
aTv(d,e,f){var w=0,v=A.k(x.cJ),u,t,s
var $async$aTv=A.f(function(g,h){if(g===1)return A.h(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.eid(e,f),$async$aTv)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bx(new C.dh9(s),null,x.H)
w=4
return A.b(A.ag(d,!1).aB(t),$async$aTv)
case 4:u=!0
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aTv,v)},
dDE(d){return new C.yF(d)},
dlw(d,e,f,g,h){return C.ekK(d,e,f,g,h)},
ekK(d,e,a0,a1,a2){var w=0,v=A.k(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dlw=A.f(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.J_()
if(g==null)throw A.t(D.b9F)
r=g.gaO().e.a
if(r==null)throw A.t(D.b9I)
t=4
l=g.ax
l===$&&A.d()
k=x.N
j=A.Z(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kz("visual-juridico-gerar",A.Z(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aT(0,B.Ko),$async$dlw)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.V.bB(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.dDE(C.ds(J.w(p,"error")))
throw A.t(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.t(D.b9G)
n=C.duR(J.cK(o,k,x.z))
l=n.r
if(l.gac(l))throw A.t(D.b9H)
l=B.c.gP(C.aTy(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.W(f)
if(l instanceof C.yF)throw f
else{m=l
l=C.dDE("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.m(m))
throw A.t(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$dlw,v)},
e6z(){return new C.HB(null)},
doY:function doY(){},
WO:function WO(d,e,f){this.c=d
this.d=e
this.a=f},
aQ9:function aQ9(d,e){var _=this
_.d=$
_.e=!1
_.c9$=d
_.ao$=e
_.c=_.a=null},
d8U:function d8U(d,e){this.a=d
this.b=e},
aIU:function aIU(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
iy:function iy(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
qn:function qn(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
i5:function i5(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dhO:function dhO(){},
dhN:function dhN(){},
diX:function diX(){},
diY:function diY(){},
dnD:function dnD(){},
dp1:function dp1(){},
dp2:function dp2(){},
di3:function di3(d){this.a=d},
di4:function di4(){},
dkI:function dkI(d){this.a=d},
dpX:function dpX(d){this.a=d},
dpW:function dpW(d){this.a=d},
dje:function dje(){},
djf:function djf(){},
dj2:function dj2(d){this.a=d},
dnS:function dnS(){},
dql:function dql(){},
djt:function djt(){},
BQ:function BQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a3J:function a3J(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dfo:function dfo(){},
djd:function djd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
djb:function djb(d,e,f){this.a=d
this.b=e
this.c=f},
djc:function djc(d,e){this.a=d
this.b=e},
dj9:function dj9(){},
dja:function dja(){},
dju:function dju(){},
djY:function djY(){},
djZ:function djZ(){},
dff:function dff(){},
dfg:function dfg(d){this.a=d},
dc6:function dc6(){},
dji:function dji(d,e,f){this.a=d
this.b=e
this.c=f},
dh9:function dh9(d){this.a=d},
yF:function yF(d){this.a=d},
aaO:function aaO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aC9:function aC9(d,e){var _=this
_.e=_.d=$
_.f=!1
_.c9$=d
_.ao$=e
_.c=_.a=null},
bMz:function bMz(d,e){this.a=d
this.b=e},
aiM:function aiM(d){this.a=d},
aPA:function aPA(d,e){var _=this
_.d=$
_.e=!1
_.c9$=d
_.ao$=e
_.c=_.a=null},
d7m:function d7m(d){this.a=d},
d7l:function d7l(d){this.a=d},
HB:function HB(d){this.a=d},
aig:function aig(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cRp:function cRp(d){this.a=d},
cR1:function cR1(){},
cR2:function cR2(){},
cR3:function cR3(){},
cR4:function cR4(){},
cR5:function cR5(){},
cR6:function cR6(d,e,f){this.a=d
this.b=e
this.c=f},
cR7:function cR7(d){this.a=d},
cR8:function cR8(){},
cR9:function cR9(){},
cQY:function cQY(d,e){this.a=d
this.b=e},
cQZ:function cQZ(d){this.a=d},
cRq:function cRq(){},
cR_:function cR_(){},
cR0:function cR0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cQN:function cQN(d,e,f){this.a=d
this.b=e
this.c=f},
cQL:function cQL(d){this.a=d},
cQM:function cQM(d){this.a=d},
cRD:function cRD(d,e){this.a=d
this.b=e},
cRC:function cRC(d){this.a=d},
cQy:function cQy(d,e,f){this.a=d
this.b=e
this.c=f},
cQz:function cQz(d,e){this.a=d
this.b=e},
cQA:function cQA(d){this.a=d},
cQB:function cQB(){},
cQC:function cQC(d,e){this.a=d
this.b=e},
cQD:function cQD(d){this.a=d},
cQE:function cQE(d,e){this.a=d
this.b=e},
cQF:function cQF(d,e){this.a=d
this.b=e},
cQG:function cQG(d){this.a=d},
cSa:function cSa(d){this.a=d},
cSb:function cSb(d){this.a=d},
cSc:function cSc(d){this.a=d},
cRY:function cRY(d){this.a=d},
cRZ:function cRZ(d,e,f){this.a=d
this.b=e
this.c=f},
cS_:function cS_(d){this.a=d},
cQH:function cQH(d){this.a=d},
cRe:function cRe(){},
cRf:function cRf(){},
cRg:function cRg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRd:function cRd(d){this.a=d},
cQX:function cQX(d,e){this.a=d
this.b=e},
cRJ:function cRJ(){},
cRI:function cRI(d){this.a=d},
cS0:function cS0(){},
cS1:function cS1(d,e){this.a=d
this.b=e},
cRK:function cRK(d){this.a=d},
cRL:function cRL(d,e){this.a=d
this.b=e},
cRo:function cRo(){},
cQO:function cQO(d){this.a=d},
cQP:function cQP(d){this.a=d},
cQQ:function cQQ(d){this.a=d},
cQR:function cQR(d){this.a=d},
cQT:function cQT(d){this.a=d},
cQS:function cQS(d,e){this.a=d
this.b=e},
cQU:function cQU(d,e){this.a=d
this.b=e},
cRN:function cRN(){},
cRM:function cRM(d,e){this.a=d
this.b=e},
cQW:function cQW(d,e){this.a=d
this.b=e},
cQV:function cQV(d,e){this.a=d
this.b=e},
cRj:function cRj(d){this.a=d},
cRi:function cRi(d){this.a=d},
cRh:function cRh(d,e){this.a=d
this.b=e},
cQv:function cQv(d,e){this.a=d
this.b=e},
cQw:function cQw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cQu:function cQu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cQt:function cQt(d,e,f,g,h,i,j,k,l,m){var _=this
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
cQp:function cQp(d){this.a=d},
cQq:function cQq(d,e){this.a=d
this.b=e},
cQo:function cQo(d,e){this.a=d
this.b=e},
cQs:function cQs(){},
cQr:function cQr(d,e){this.a=d
this.b=e},
cRv:function cRv(d,e){this.a=d
this.b=e},
cRu:function cRu(d,e){this.a=d
this.b=e},
cRr:function cRr(d,e){this.a=d
this.b=e},
cRP:function cRP(d,e){this.a=d
this.b=e},
cRO:function cRO(d,e){this.a=d
this.b=e},
cRm:function cRm(d,e){this.a=d
this.b=e},
cRl:function cRl(d,e){this.a=d
this.b=e},
cRn:function cRn(d){this.a=d},
cRk:function cRk(d){this.a=d},
cRc:function cRc(d,e){this.a=d
this.b=e},
cRb:function cRb(d,e){this.a=d
this.b=e},
cS5:function cS5(d){this.a=d},
cS6:function cS6(d){this.a=d},
cS7:function cS7(d){this.a=d},
cS8:function cS8(d){this.a=d},
cS9:function cS9(d){this.a=d},
cRF:function cRF(d,e){this.a=d
this.b=e},
cRG:function cRG(d,e){this.a=d
this.b=e},
cRE:function cRE(d){this.a=d},
cRH:function cRH(d){this.a=d},
cRa:function cRa(d,e,f){this.a=d
this.b=e
this.c=f},
cQx:function cQx(d){this.a=d},
cRW:function cRW(){},
cRX:function cRX(){},
cS4:function cS4(d,e,f){this.a=d
this.b=e
this.c=f},
cS3:function cS3(d){this.a=d},
cS2:function cS2(d,e){this.a=d
this.b=e},
cRB:function cRB(){},
cRz:function cRz(d,e){this.a=d
this.b=e},
cRy:function cRy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRA:function cRA(){},
cRw:function cRw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cRx:function cRx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQI:function cQI(d){this.a=d},
cQK:function cQK(d,e){this.a=d
this.b=e},
cQJ:function cQJ(d,e){this.a=d
this.b=e},
cRR:function cRR(d){this.a=d},
cRS:function cRS(d,e){this.a=d
this.b=e},
cRT:function cRT(){},
cRU:function cRU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cRV:function cRV(d){this.a=d},
cRQ:function cRQ(d){this.a=d},
cRs:function cRs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cRt:function cRt(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
YB:function YB(d,e){this.c=d
this.a=e},
I2:function I2(d,e){this.c=d
this.a=e},
ajx:function ajx(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=$
_.c=_.a=null},
daj:function daj(d){this.a=d},
dan:function dan(d){this.a=d},
dao:function dao(d,e){this.a=d
this.b=e},
dap:function dap(d){this.a=d},
daq:function daq(d){this.a=d},
da0:function da0(d){this.a=d},
dac:function dac(d,e){this.a=d
this.b=e},
dae:function dae(d){this.a=d},
dad:function dad(){},
dam:function dam(){},
dal:function dal(d){this.a=d},
dai:function dai(d){this.a=d},
daf:function daf(d){this.a=d},
dag:function dag(d){this.a=d},
dah:function dah(d){this.a=d},
dar:function dar(d,e){this.a=d
this.b=e},
das:function das(d){this.a=d},
dat:function dat(d,e,f){this.a=d
this.b=e
this.c=f},
dau:function dau(d){this.a=d},
dav:function dav(d,e){this.a=d
this.b=e},
dab:function dab(d,e,f){this.a=d
this.b=e
this.c=f},
da6:function da6(d,e){this.a=d
this.b=e},
da7:function da7(d){this.a=d},
da3:function da3(){},
da4:function da4(d,e,f){this.a=d
this.b=e
this.c=f},
da2:function da2(d,e,f){this.a=d
this.b=e
this.c=f},
da5:function da5(d,e,f){this.a=d
this.b=e
this.c=f},
daa:function daa(){},
dak:function dak(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
da9:function da9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
da8:function da8(d){this.a=d},
da1:function da1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aeb:function aeb(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
c7E:function c7E(){},
c7H:function c7H(){},
c7G:function c7G(d,e,f){this.a=d
this.b=e
this.c=f},
c7F:function c7F(d,e,f){this.a=d
this.b=e
this.c=f},
c7D:function c7D(){},
c7I:function c7I(d,e,f){this.a=d
this.b=e
this.c=f},
aFc:function aFc(d){this.a=d},
aNt:function aNt(d){this.a=d},
aEi:function aEi(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bTe:function bTe(d){this.a=d},
aQB:function aQB(d,e,f){this.b=d
this.c=e
this.a=f},
d9i:function d9i(d,e){this.a=d
this.b=e},
acV:function acV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
acW:function acW(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
bZo:function bZo(d){this.a=d},
bZp:function bZp(d,e){this.a=d
this.b=e},
bZq:function bZq(d){this.a=d},
bZt:function bZt(){},
bZr:function bZr(d){this.a=d},
bZs:function bZs(d){this.a=d},
ajS:function ajS(){},
ala:function ala(){},
alg:function alg(){},
awU:function awU(d,e,f,g){var _=this
_.dm$=d
_.aD$=e
_.dw$=f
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
aMe:function aMe(){},
ayE:function ayE(d,e){this.c=d
this.a=e},
aNP:function aNP(d,e,f){var _=this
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
a1r(d){var w=0,v=A.k(x.dk),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$a1r=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=A.qj(d)
if(J.ap(l)===0){u=null
w=1
break}t=4
w=7
return A.b(A.Qx(A.cX(l,0,null),null).aT(0,B.eY),$async$a1r)
case 7:r=f
w=r.b>=200&&r.b<300?8:9
break
case 8:q=B.aT.cL(0,r.w)
w=J.ap(q)!==0?10:11
break
case 10:w=12
return A.b(A.a1s(l,r.w,!0),$async$a1r)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.W(k)
o=A.al(k)
w=6
break
case 3:w=2
break
case 6:w=13
return A.b(A.a1t(l),$async$a1r)
case 13:m=f
u=m==null?null:B.aT.cL(0,m)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$a1r,v)},
a_A(d,e,f){return C.ehP(d,e,f)},
ehP(a3,a4,a5){var w=0,v=A.k(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a_A=A.f(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A.dNH()
if(a0==null){u=B.bI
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
case 9:if(!(J.ap(r)<a5)){w=10
break}w=11
return A.b(a0.a7("mapas_conteudo").ix(0).np(J.ap(r),J.ap(r)+999).aT(0,B.i3),$async$a_A)
case 11:q=a7
p=J.dh(q,i)
if(J.ap(p)===0){w=10
break}J.em(r,p)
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
o=A.W(a1)
n=A.al(a1)
u=B.bI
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
return A.b(a0.a7("mapas_conteudo").ix(0).ah(m,l).cb(a5).aT(0,B.bx),$async$a_A)
case 19:k=a7
j=J.dh(k,g)
if(!J.bK(j)){d=j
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
case 14:u=B.bI
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$a_A,v)}},D,F,G,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[8],C)
D=c[60]
F=c[61]
G=c[62]
E=c[55]
C.ET.prototype={}
C.atZ.prototype={
vv(d){return this.bTl(d)},
bTl(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$vv=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.t(A.aO("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.b_(0),$async$vv)
case 7:if(!J.x(q,r.b)){w=1
break}w=8
return A.b(A.aon(k),$async$vv)
case 8:p=f
if(!J.x(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.aVc(p),$async$vv)
case 12:w=10
break
case 11:w=13
return A.b(m.L2(k),$async$vv)
case 13:A.a1q(k,!1)
case 10:w=14
return A.b(m.hh(1),$async$vv)
case 14:if(!J.x(q,r.b)){w=1
break}w=15
return A.b(m.dV(0),$async$vv)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.W(j)
n=A.al(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$vv,v)},
hD(){var w=0,v=A.k(x.H),u=this
var $async$hD=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.b_(0),$async$hD)
case 2:return A.i(null,v)}})
return A.j($async$hD,v)},
lJ(){var w=0,v=A.k(x.H),u=this
var $async$lJ=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lJ)
case 2:return A.i(null,v)}})
return A.j($async$lJ,v)}}
C.ao0.prototype={
B(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.o(999)
if(v){u=A.aQ(B.f,D.Ip,B.Bm,p,D.bl2,p,p,q.y,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iU,p),"Bloco anterior",B.eH)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.fk(p,D.cQ,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iU,p)
u=A.du(B.w,A.F(A.a([u,A.aQ(B.f,D.aE6,p,p,A.ae(t?B.MI:B.k2,p,p,p,p,22),p,D.avF,q.x,B.U,p,r,s,B.eH),A.aQ(B.f,D.Ip,B.Bm,p,D.bjP,p,p,q.z,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iU,p),"Pr\xf3ximo bloco",B.eH),A.aQ(B.f,D.Ip,B.Bm,p,D.bhz,p,p,q.Q,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iU,p),"Parar narra\xe7\xe3o",B.eH)],x.p),B.j,p,B.aj,B.H,0,p,p),B.h,B.b3)}else{u=A.bR(D.cQ,p,p,p,p,B.f,p,B.pb,B.YA,p,new A.bc(A.o(12),B.x),p,p,p)
u=A.du(B.w,A.cW(D.bj3,D.avF,A.c(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.hn,p,p,p),q.x,u),B.h,B.b3)}return A.aL(!1,B.B,!0,o,new A.a0(p,52,new A.aH(B.R,p,B.Z,B.r,A.a([A.cF(0,A.aT(u,p,p,p),p),A.b9(0,A.cM(D.aD9,A.fl(D.aPS,p,p,p,3,p,p,B.l.a_(w,0,1),D.axS),B.W,p),p,p,0,0,p,p)],x.p),p),p),B.h,B.Wt,0,D.e78,p,p,p,p,B.N)}}
C.WO.prototype={
M(){return new C.aQ9(null,null)}}
C.aQ9.prototype={
a0(){var w,v=this
v.a5()
w=A.ce(null,D.aZy,null,1,null,v)
v.d!==$&&A.bQ()
v.d=w},
b8(){var w,v=this
v.bM()
w=v.c
w.toString
if(A.a6(w,B.aV,x.w).w.ax){w=v.d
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
this.b1L()},
B(d){var w=null,v=A.a6(d,B.aV,x.w).w,u=this.d
u===$&&A.d()
return new A.eQ(!0,new A.dD(new A.a0(32,32,A.d8(u,new C.d8U(this,v.ax),w,w),w),w),w)}}
C.aIU.prototype={
aF(d,e){var w,v,u,t,s,r,q=this,p=new A.r(e.a/2,e.b/2)
if(q.e){$.aC()
w=A.aY()
w.r=q.d.j(0.32).gA(0)
w.b=B.ba
w.c=2
d.aX(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a1(v+D.c4I[t],1)
$.aC()
r=new A.cV(B.aZ,B.aQ,B.b4,B.b6,B.b2)
r.r=u.j((1-s)*0.55*w).gA(0)
r.b=B.ba
r.c=1.7
d.aX(p,5+10*s,r)}},
cS(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.q(0,w.d)||d.e!==w.e}}
C.iy.prototype={}
C.qn.prototype={}
C.i5.prototype={
aKt(d){var w=this
return new C.i5(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)}}
C.BQ.prototype={}
C.a3J.prototype={}
C.yF.prototype={
n(d){return this.a},
$ibo:1}
C.aaO.prototype={
M(){return new C.aC9(null,null)}}
C.aC9.prototype={
a0(){var w,v,u=this,t=null
u.a5()
w=A.ce(t,D.aZ5,t,1,t,u)
u.d!==$&&A.bQ()
u.d=w
v=B.l.a_(u.a.e*0.16,0,0.55)
w=A.dc(new A.f4(v,v+0.42,B.fy),w,t)
u.e!==$&&A.bQ()
u.e=w},
b8(){var w,v,u=this
u.bM()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.a6(w,B.aV,x.w).w
v=u.d
if(w.ax){v===$&&A.d()
v.sA(0,1)}else{v===$&&A.d()
v.ca(0)}},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b08()},
B(d){var w=this.a.c,v=this.e
v===$&&A.d()
return A.d8(v,new C.bMz(this,w),null,null)}}
C.aiM.prototype={
M(){return new C.aPA(null,null)}}
C.aPA.prototype={
a0(){var w,v=this
v.a5()
w=A.ce(null,D.aZ3,null,1,null,v)
v.d!==$&&A.bQ()
v.d=w},
b8(){var w,v,u=this
u.bM()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.a6(w,B.aV,x.w).w
v=u.d
if(w.ax){v===$&&A.d()
v.sA(0,0.35)}else{v===$&&A.d()
v.fT(0)}},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b1A()},
B(d){var w=null,v=this.d
v===$&&A.d()
return new A.ea(!0,new A.eQ(!0,new A.dD(A.d8(v,new C.d7m(this),w,w),w),w),w)}}
C.HB.prototype={
M(){var w=$.aD()
return new C.aig(B.E0,D.a91,D.cAZ,B.t,B.t,B.t,D.a92,B.v5,D.NW,D.NX,D.uS,new A.cJ(B.bl,w),new A.cJ(B.bl,w))}}
C.aig.prototype={
a0(){var w=this
w.a5()
w.a.toString
w.k2=null
w.GB()},
p(){var w=this.k4,v=$.aD()
w.a3$=v
w.Z$=0
w=this.ok
w.a3$=v
w.Z$=0
this.a6()},
gBo(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bK(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.bVo[v]
t=u.a
s=A.dL(t)
w.push(new C.iy("materia:"+A.a4(s," ","-"),t,n,u.b,p+t+o,"","","",t))}return w}w=A.a([],x.A)
for(t=J.ai(this.d);t.t();){s=t.gC(t)
r=s.a
q=A.dL(r)
w.push(new C.iy("materia:"+A.a4(q," ","-"),r,n,A.AJ(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaG_(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.bYb[w]
u=v.b
t=v.c
s.push(new C.iy("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
Zv(d){var w
if(d==="materias")return this.gBo()
if(d==="sumulas")return this.gaG_()
w=J.cC(this.e,new C.cRp(d))
w=A.B(w,w.$ti.i("G.E"))
return w},
gaGJ(){var w=A.B(this.gBo(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaG_())
return w},
GB(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$GB=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.wZ(),$async$GB)
case 3:t=5
r.a.toString
o=A.dxq().c_(new C.cR1())
r.a.toString
n=C.aTT().c_(new C.cR2())
m=C.eih().c_(new C.cR3())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.ep(A.a([o,n,A.ep(A.a([m,C.aTY().c_(new C.cR4())],x.cY),!1,l).b5(new C.cR5(),k)],x.G),!1,k),$async$GB)
case 8:q=e
if(r.c==null){w=1
break}p=C.aTy(l.a(J.w(q,2)))
r.l(new C.cR6(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.cR7(r))
w=7
break
case 4:w=2
break
case 7:i=A.h5(J.cC(r.e,new C.cR8()))
if(i!=null)C.aTS(i).c_(new C.cR9())
r.Mr()
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$GB,v)},
Mr(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Mr=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k2!=null){w=1
break}t=4
q=new A.zs()
w=7
return A.b(q.pz(),$async$Mr)
case 7:p=e
w=8
return A.b(q.I5(p),$async$Mr)
case 8:o=e
if(r.c!=null)r.l(new C.cQY(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.cQZ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Mr,v)},
Oy(d){return this.bsY(d)},
bsY(d){var w=0,v=A.k(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Oy=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bh(),$async$Oy)
case 7:r=f
q=A.bf(J.w(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.by(x.j.a(B.V.bB(0,q,null)),C.dyd(),x.N).bH(0,new C.cRq())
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
return A.j($async$Oy,v)},
wZ(){return this.bbt()},
bbt(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$wZ=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:j={}
w=3
return A.b(r.Oy("vj:favoritos"),$async$wZ)
case 3:i=a1
w=4
return A.b(r.Oy("vj:recentes"),$async$wZ)
case 4:h=a1
w=5
return A.b(A.Ej("mapas_mentais"),$async$wZ)
case 5:g=a1
f=x.N
e=x.P
j.a=A.D(f,e)
t=7
w=10
return A.b(A.bh(),$async$wZ)
case 10:q=a1
p=A.bf(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.V.bB(0,p,null)
if(x.f.b(o))j.a=J.m6(o,new C.cR_(),f,e)}t=2
w=9
break
case 7:t=6
d=s.pop()
n=A.W(d)
m=A.al(d)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dj8(),$async$wZ)
case 11:k=a1
if(r.c==null){w=1
break}r.l(new C.cR0(j,r,k,g,i,h))
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$wZ,v)},
xt(){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$xt=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bh(),$async$xt)
case 6:r=e
w=7
return A.b(r.aR("String","vj:favoritos",B.V.bt(s.w,null)),$async$xt)
case 7:o=s.x
w=8
return A.b(r.aR("String","vj:recentes",B.V.bt(A.c5(o,0,A.cG(60,"count",x.S),A.T(o).c).bA(0),null)),$async$xt)
case 8:w=9
return A.b(r.aR("String","vj:metadados",B.V.bt(s.Q,null)),$async$xt)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.W(m)
p=A.al(m)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$xt,v)},
aD6(d,e,f,g,h,i){var w=x.N,v=A.c8(this.Q,w,x.P)
v.m(0,d,A.Z(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
Bn(d,e,f,g,h,i){return this.b67(d,e,f,g,h,i)},
buk(d,e,f,g,h){return this.Bn(d,e,f,g,h,"")},
bul(d,e,f,g,h){return this.Bn(d,"",e,f,g,h)},
buj(d,e,f,g){return this.Bn(d,"",e,f,"",g)},
ae0(d,e,f){return this.Bn(d,"",e,f,"","")},
b67(d,e,f,g,h,i){var w=0,v=A.k(x.H),u=this,t,s
var $async$Bn=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aD6(d,e,f,g,h,i)
u.l(new C.cQN(u,s,d))
w=2
return A.b(u.xt(),$async$Bn)
case 2:A.Jf("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.aUf(d,t==null?B.bX:t,s)
return A.i(null,v)}})
return A.j($async$Bn,v)},
ZX(d,e,f,g,h){return this.buw(d,e,f,g,h)},
buw(d,e,f,g,h){var w=0,v=A.k(x.H),u=this,t
var $async$ZX=A.f(function(i,j){if(i===1)return A.h(j,v)
for(;;)switch(w){case 0:u.aD6(d,"",e,f,g,h)
u.l(new C.cRD(u,d))
w=2
return A.b(u.xt(),$async$ZX)
case 2:A.xH("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.doO(d,t==null?B.bX:t)
A.QG(g,1,"mapas_mentais",e.b,1)
return A.i(null,v)}})
return A.j($async$ZX,v)},
Aq(d,e){return this.b41(d,e)},
aqI(d){return this.Aq(d,null)},
b41(a0,a1){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Aq=A.f(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.ok.cC(0,B.ch)
r.l(new C.cQy(r,a0,a1))
t=4
j=a0.c
w=j==="materias"?7:9
break
case 7:i={}
j=r.d
h=a0.x
q=A.dhP(j,h.length===0?a0.b:h)
j=q
g=j==null?null:j.c
if(g==null)g=D.NW
i.a=g
w=g.length===0&&C.J_()!=null?10:11
break
case 10:t=13
w=16
return A.b(A.alY(a0.b),$async$Aq)
case 16:p=a3
o=A.a([],x._)
for(j=J.ai(p);j.t();){n=j.gC(j)
J.bm(o,new A.pY(n.a,n.c,D.NX))}i.a=o
t=4
w=15
break
case 13:t=12
e=s.pop()
m=A.W(e)
l=A.al(e)
w=15
break
case 12:w=4
break
case 15:case 11:if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cQz(i,r))
w=a1!=null?17:18
break
case 17:w=19
return A.b(r.LC(a1),$async$Aq)
case 19:case 18:w=8
break
case 9:w=j==="sumulas"||j==="jurisprudencia"?20:22
break
case 20:if(r.c!=null)r.l(new C.cQA(r))
w=21
break
case 22:r.a.toString
w=23
return A.b(C.aTS(a0).c_(new C.cQB()),$async$Aq)
case 23:k=a3
if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cQC(r,k))
case 21:case 8:t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c!=null)r.l(new C.cQD(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Aq,v)},
LC(d){return this.b4z(d)},
b4z(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$LC=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=r.dx
if(m==null){w=1
break}r.ok.cC(0,B.ch)
r.l(new C.cQE(r,d))
if(d.c.length!==0){w=1
break}t=4
p=d.a
w=7
return A.b(A.aTZ(m.b,p),$async$LC)
case 7:q=f
if(r.c!=null){o=r.dy
p=(o==null?null:o.a)!==p}else p=!0
if(p){w=1
break}r.l(new C.cQF(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.l(new C.cQG(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$LC,v)},
bus(){var w,v=this
if(v.dy!=null){v.l(new C.cSa(v))
v.ok.cC(0,B.ch)
return}if(v.dx!=null){v.l(new C.cSb(v))
v.ok.cC(0,B.ch)
return}if(v.at!=="todos"){v.l(new C.cSc(v))
return}v.a.toString
w=v.c
w.toString
A.fT(w)},
rK(d,e,f,g,h){return this.bGH(d,e,f,g,h)},
bGG(d,e,f,g){return this.rK(d,e,f,g,"")},
aFC(d,e,f,g){return this.rK("",d,e,f,g)},
bGH(a4,a5,a6,a7,a8){var w=0,v=A.k(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$rK=A.f(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.am1(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cH(a7,A.Q("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.aw(x.N)
for(g=J.ai(D.p1.gbX(D.p1));g.t();){f=g.gC(g)
if(q.f.U(0,A.m(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k2===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.OX(),$async$rK)
case 5:w=1
break
case 4:w=6
return A.b(q.bhO(h),$async$rK)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.m(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.Ar(e,a1,a5,p,a7,a8),$async$rK)
case 9:w=1
break
case 8:h=q.k2===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.OX(),$async$rK)
case 12:w=1
break
case 11:q.l(new C.cRY(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bm(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bm(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bm(n,a4)
m=J.AR(n," ")
q.a.toString
w=17
return A.b(C.ems().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$rK)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.U(0,l.d+"|mapa_mental")
q.l(new C.cRZ(q,l,k))
w=18
return A.b(q.Ar(l,a1,a5,p,a7,a8),$async$rK)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.W(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.X(x.q).f
n.ar(A.bW(null,null,null,null,null,B.r,null,A.c(j instanceof C.yF?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.kB,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.cS_(q))
w=r.pop()
break
case 16:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$rK,v)},
Ar(d,e,f,g,h,i){return this.b4I(d,e,f,g,h,i)},
b4I(d,e,f,g,h,i){var w=0,v=A.k(x.H),u,t=this,s,r
var $async$Ar=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ZX(e,f,g,h,i),$async$Ar)
case 3:s=t.c
if(s==null){w=1
break}r=A.bx(new C.cQH(d),null,x.H)
w=4
return A.b(A.ag(s,!1).aB(r),$async$Ar)
case 4:case 1:return A.i(u,v)}})
return A.j($async$Ar,v)},
bhO(d){var w,v=null,u=D.p1.gbW(D.p1),t=u.hz(u,new C.cRe())
u=D.p1.gbW(D.p1)
w=u.eY(u,new C.cRf()).bA(0)
u=this.c
u.toString
return A.d1(B.G,v,new C.cRg(this,t,d,w),v,u,!0,!0,!0,v,v,!1,!1,x.N)},
atB(d,e,f,g,h){var w,v,u,t=null,s=A.o(g?18:14),r=g?58:40,q=g?58:40,p=B.bR.j(g?0.3:0.14),o=g?A.a3(B.dB.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.p(t,A.ae(m,l,t,t,t,g?32:23),B.h,t,t,new A.q(p,t,o,t,t,t,B.ac),t,q,t,t,t,t,t,r)
r=n[0]
r=A.du(B.ad,A.c(r,t,1,t,t,!1,A.a5(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.J,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.b3)
q=g?5:4
p=x.p
q=A.a([r,new A.a0(t,q,t,t)],p)
if(g)q.push(A.c(n[1],t,2,B.u,t,t,A.a5(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.c(n[1],t,3,B.Rf,t,!0,B.vX,t,t,t))
w=A.u(q,B.n,t,B.aj,B.e,0,B.i)
r=e.a
q=x.O
v=new C.aaO(g,h,f,new A.K("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bDb:t
m=g?t:D.aRj
l=g?B.bR:B.cp
l=A.a3(l,g?1.6:1)
u=g?A.a([new A.bO(0,B.at,B.bR.j(0.28),B.hj,18)],x.V):t
p=g?A.cM(s,new A.aH(B.R,t,B.Z,B.r,A.a([D.d2u,new A.y(B.Z9,A.u(A.a([A.F(A.a([k,B.du,A.R(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.y,new A.bZ(B.aL,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.W,t):new A.y(D.b_U,A.F(A.a([k,B.rx,A.R(w,1),B.ag,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aL(!1,B.B,!0,s,A.ar(!1,s,!0,A.p(t,p,B.h,t,new A.aA(0,1/0,o,1/0),new A.q(m,t,l,s,u,n,B.k),t,t,t,t,B.U,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cQX(d,e),t,t,t,t,t,t,t),B.h,B.G,0,new A.K("mapas-formato-"+r,q),t,t,t,t,B.N)},
OX(){var w=0,v=A.k(x.H),u=this,t
var $async$OX=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.d1(B.G,null,new C.cRJ(),null,t,!0,!0,!1,null,null,!1,!1,x.H),$async$OX)
case 2:return A.i(null,v)}})
return A.j($async$OX,v)},
B(d){var w,v,u=this,t=null,s=A.a([u.dx==null?u.bHE(d):u.bHF(d)],x.p)
if(u.k1){w=B.A.j(0.86)
v=A.o(22)
s.push(A.cF(0,new A.fn(w,!0,A.aT(A.p(t,D.aUW,B.h,t,t,new A.q(B.v,t,A.a3(B.cp,1),v,t,t,B.k),t,t,t,t,B.Cb,t,t,300),t,t,t),t),t))}return A.aL(!1,B.B,!0,t,new A.aH(B.R,t,B.Z,B.r,s,t),B.h,B.Q,0,t,t,t,t,t,B.N)},
bHE(d){var w,v,u=this,t=null,s=A.a6(d,B.X,x.w).w.a.a>=1024,r=s?56:16,q=B.b.u(u.ax).length!==0,p=q?u.bDj():C.dOo(u.Zv(u.as),u.ax),o=new C.cS0(),n=u.arx(d,s),m=s?n:n-32,l=x.p
m=A.a([new A.d4(new A.aH(B.R,t,B.Z,B.h,A.a([new A.y(new A.M(0,m,0,0),u.b9P(s),t),u.buo(d)],l),t),t),new A.iC(new A.M(r,14,r,0),new A.d4(o.$1(u.b7B()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iC(new A.M(r,16,r,48),new A.d4(o.$1(A.u(A.a([A.c(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,B.hm,t,t,t),B.y,new C.cS1(u,p).$0()],l),B.aE,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iC(new A.M(r,20,w,0),new A.d4(o.$1(u.bET()),t),t),new A.iC(new A.M(r,24,r,0),new A.d4(o.$1(u.biu()),t),t),new A.iC(new A.M(r,24,r,48),new A.d4(o.$1(u.bEV()),t),t)],l))}return A.nr(t,B.r,t,B.D,B.bP,t,t,!1,t,t,B.C,m)},
bDj(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=A.dL(a0.ax),a3=A.a([],x.A),a4=A.aw(x.N)
for(w=a0.gaGJ(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=A.dL(t.b+" "+t.d)
if(A.fd(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.ai(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.J)(s),++u){m=s[u]
l=m.a
k=A.dL(l)
if(A.fd(k,a2,0)){t=B.c.f8(a0.gBo(),new C.cRK(v),new C.cRL(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iy(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.J)(k),++g){f=k[g]
e=f.b
d=A.dL(e)
if(!A.fd(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iy(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c5(a3,0,A.cG(100,"count",x.S),x.L).bA(0)},
buo(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="PlayfairDisplay",a0=x.w,a1=A.a6(a3,B.X,a0).w.a.a>=1024,a2=a1?0:A.a6(a3,B.bm,a0).w.r.b
a0=this.arx(a3,a1)
w=A.cF(0,new A.mB(A.dp("assets/images/praticar/mapas-mentais-hero.webp",D.Ty,e,e,e,e,new C.cRo(),!1,B.b_,B.b0,!0,e,e,e,e,e),D.Ty,e),e)
v=a1?56:16
u=a1?16:14+a2
t=a1?56:16
s=a1?14:18
r=B.A.j(0.42)
q=B.f.j(0.14)
q=A.aL(!1,B.B,!0,e,A.ar(!1,e,!0,B.QJ,B.au,!0,e,e,e,e,e,e,e,e,e,e,e,this.gaAz(),e,e,e,e,e,e,e),B.h,r,0,e,e,new A.fa(0,new A.an(q,1,B.z,-1)),e,e,B.N)
r=a1?8:14
p=a1?25:28
o=x.g5
p=A.c("Mapas",e,e,e,e,e,A.a5(e,e,B.f,e,e,e,e,e,d,e,e,p,e,e,B.aD,e,1.02,!0,e,e,e,e,e,A.a([new A.eO(B.A,B.L,8)],o),e,e),e,e,e)
n=a1?27:30
o=A.c("Mentais",e,e,e,e,e,A.a5(e,e,A.cY(4290807036),e,e,e,e,e,d,e,e,n,B.bj,e,B.E,e,1.02,!0,e,e,e,e,e,A.a([new A.eO(A.cY(2796049911),B.L,14)],o),e,e),e,e,e)
n=a1?5:8
m=x.p
l=A.F(A.a([A.p(e,e,B.h,e,e,new A.q(e,e,e,A.o(999),e,D.bEp,B.k),e,e,e,e,e,e,e,3),B.j1,D.b3S],m),B.aE,e,B.d,B.e,0,e,e)
k=a1?8:9
j=this.r
if(j==null)i="Contando mapas mentais..."
else i=j===1?"1 mapa mental dispon\xedvel":A.AJ(j)+" mapas mentais dispon\xedveis"
h=B.A.j(0.48)
g=A.o(999)
f=A.a3(B.dB.j(0.58),1)
return A.p(e,new A.aH(B.R,e,B.Z,B.r,A.a([w,D.d2g,D.d2Q,A.cF(0,new A.y(new A.M(v,u,t,s),A.u(A.a([q,new A.a0(e,r,e,e),p,o,new A.a0(e,n,e,e),new A.ny(l,e),new A.a0(e,k,e,e),A.bv(e,e,e,new A.eQ(!0,new A.bZ(B.ad,e,e,new A.b8(D.aEs,A.du(B.ad,A.p(e,A.F(A.a([D.biJ,B.mr,A.c(i,e,1,e,e,e,D.dtz,e,e,e)],m),B.j,e,B.d,B.H,0,e,e),B.h,e,e,new A.q(h,e,f,g,B.a5E,e,B.k),e,e,D.e3A,e,B.or,e,e,e),B.h,B.b3),e),e),e),!1,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,i,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a9,e),B.bv],m),B.n,e,B.d,B.e,0,B.i),e),e)],m),e),B.W,e,e,D.aET,e,a0,D.e3i,B.tY,e,e,e,e)},
arx(d,e){var w,v,u=e?0:A.a6(d,B.bm,x.w).w.r.b,t=A.cr(d,B.bG)
t=t==null?null:t.gbZ()
w=(t==null?B.aU:t).aP(0,10)/10
v=w>1?B.l.a_((w-1)*160,0,110):0
return(e?225:250+u)+v},
b7B(){var w=this,v=null,u=A.o(26),t=A.a3(B.cp,1)
return A.p(v,A.F(A.a([w.Wv(B.d7,"Favoritos",new C.cQO(w)),w.Wv(B.ef,"Recentes",new C.cQP(w)),w.Wv(B.ds,"Sugeridos",new C.cQQ(w)),w.Wv(B.hG,"Sobre",new C.cQR(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.q(B.v,v,t,u,v,v,B.k),v,v,D.e1s,v,D.b2s,v,v,v)},
Wv(d,e,f){var w=null
return A.R(A.aL(!1,B.B,!0,A.o(18),A.ar(!1,A.o(18),!0,new A.y(D.b27,A.u(A.a([A.ae(d,B.dB,w,w,w,22),B.eR,A.c(e.toUpperCase(),w,1,B.u,w,w,D.dE4,w,w,w)],x.p),B.j,w,B.d,B.H,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.G,0,w,w,w,w,w,B.N),1)},
b9P(d){var w=this,v=null,u=w.ae1(w.k4,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.cQT(w),w.ax),t=d?B.qv:B.u3,s=x.p
return A.p(v,new A.aH(B.R,v,B.Z,B.r,A.a([B.yW,new A.y(t,d?A.F(A.a([D.b3K,B.du,new A.a0(520,v,u,v)],s),B.j,v,B.d,B.e,0,v,v):A.u(A.a([D.dOy,B.a0,u],s),B.j,v,B.d,B.e,0,B.i),v)],s),v),B.W,v,v,new A.q(v,v,v,B.cx,v,B.uC,B.k),v,v,D.e3h,v,v,v,v,v)},
ae1(d,e,f,g){var w=null,v=A.o(999),u=A.a3(B.f.j(0.15),1),t=A.a5(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.p(w,B.ne,B.h,w,w,D.Ux,w,40,w,B.dp,w,w,w,40)
return A.p(w,A.cL(w,B.t,!1,w,!0,B.r,w,A.cP(),d,w,w,w,w,w,2,A.e7(w,B.mB,w,D.b__,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.aQ(w,w,w,w,A.ae(B.cF,B.f.j(0.72),w,w,w,18),w,w,new C.cQU(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.D,!0,w,w,!0,w,!1,w,B.aN,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.as,w,w,w,w,w,w,w,w,w,w,w,B.im,!0,B.ah,w,B.aY,w,w,w,w),B.h,w,w,new A.q(B.o7,w,u,v,w,w,B.k),w,60,D.e58,w,w,w,w,w)},
agC(d){var w=null
return new A.y(B.cB,A.F(A.a([A.p(w,w,B.h,w,w,new A.q(B.bR,w,w,A.o(999),w,w,B.k),w,20,w,w,w,w,w,4),B.O,A.R(A.c(d.toUpperCase(),w,1,B.u,w,w,B.Rt,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bET(){var w,v=this,u=null,t=v.gBo(),s=v.c
s.toString
s=A.a6(s,B.X,x.w).w
w=v.agC("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.u(A.a([w,B.y,new A.a0(u,164,A.fS(!0,180,u,new C.cRM(v,t),t.length,u,new A.M(0,0,s,0),B.dY,u,B.F,new C.cRN(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
baP(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.DK[B.m.a1(e,8)],i=l.c
i.toString
i=A.a6(i,B.X,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.o(18)
i=i.a.a>=1024?176:148
t=A.o(18)
s=A.a3(j.j(0.42),1)
r=A.a([j.j(0.42),D.aTz,D.aTb],x.W)
q=A.b9(k,A.ae(l.O9(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.o(12)
n=A.a3(j.j(0.45),1)
o=A.p(k,A.ae(l.O9(d),j,k,k,k,21),B.h,k,k,new A.q(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?B.k_:B.d7
m=x.p
return A.aL(!1,B.B,!0,k,A.ar(!1,u,!0,A.p(k,new A.aH(B.R,k,B.Z,B.r,A.a([q,new A.y(B.bu,A.u(A.a([A.F(A.a([o,B.bv,A.aQ(k,k,k,k,A.ae(n,v?B.dB:B.a_,k,k,k,18),k,k,new C.cQV(l,d),k,k,k,p,B.eH)],m),B.j,k,B.d,B.e,0,k,k),B.bv,A.c(C.dy9(d.b),k,2,B.u,k,k,D.dEN,k,k,k),B.af,A.c(d.d,k,2,B.u,k,k,E.zW,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.W,k,k,new A.q(k,k,s,t,B.a5B,new A.aZ(B.b1,B.b9,B.S,r,B.dh,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.K("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.cQW(l,d),k,k,k,k,k,k,k),B.h,B.G,0,k,k,k,k,k,B.N)},
biu(){return A.u(A.a([this.agC("Explorar Cat\xe1logo"),B.y,A.dB(new C.cRj(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
VW(d){return this.b3v(d)},
b3v(d){var w=0,v=A.k(x.H),u=this,t,s,r,q,p,o,n
var $async$VW=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.cQv(u,d))
t=d.a
s=u.Zv(t)
r=D.EU.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aD()
p=new A.cJ(B.bl,t)
o=u.c
o.toString
w=2
return A.b(A.d1(B.Q,null,new C.cQw(n,u,s,d,r,q,p),B.tk,o,!0,!0,!0,B.d4,null,!1,!0,x.H),$async$VW)
case 2:p.a3$=t
p.Z$=0
return A.i(null,v)}})
return A.j($async$VW,v)},
btp(d,e){var w=this,v=null,u=D.DK[B.m.a1(e,8)],t=d.a,s=B.c.k(w.w,t),r=w.f.U(0,t),q=A.o(16),p=x.O,o=A.o(16),n=A.a3(B.cp,1),m=A.ae(w.O9(d),u,new A.K("mapas-explorar-icone-"+t,p),v,v,27),l=x.p,k=A.a([A.c(d.b,v,2,B.u,v,v,B.RG,v,v,v)],l),j=d.d
if(j.length!==0)k.push(A.c(j,v,1,B.u,v,v,B.kj,v,v,v))
m=A.a([new A.a0(44,44,m,v),B.T,A.R(A.u(k,B.n,v,B.aj,B.e,0,B.i),1)],l)
if(r)m.push(D.cR_)
l=s?"Remover dos favoritos":"Favoritar"
k=s?B.k_:B.d7
m.push(A.aQ(v,v,v,v,A.ae(k,s?B.dB:B.a_,v,v,v,18),v,v,new C.cRu(w,d),v,v,v,l,B.eH))
m.push(E.D9)
return A.aL(!1,B.B,!0,q,A.ar(!1,v,!0,A.p(v,A.F(m,B.j,v,B.d,B.e,0,v,v),B.h,v,B.Is,new A.q(v,v,n,o,v,v,B.k),v,v,v,v,B.C4,v,v,v),v,!0,v,v,v,v,new A.K("mapas-explorar-item-"+t,p),v,v,v,v,v,v,new C.cRv(w,d),v,v,v,v,v,v,v),B.W,B.v,0,v,v,v,v,v,B.N)},
aA9(d,e){var w=null,v=D.DK[B.m.a1(e,8)],u=x.p
return A.ar(!1,w,!0,A.p(w,A.F(A.a([A.ae(this.O9(d),v,w,w,w,24),B.cc,A.R(A.u(A.a([A.c(C.dy9(d.b),w,1,B.u,w,w,B.GE,w,w,w),A.c(d.d,w,1,B.u,w,w,B.bw,w,w,w)],u),B.n,w,B.aj,B.e,0,B.i),1),B.T,A.ae(B.bZ,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.h7,w,w,w,w,w,D.b0a,w,w,w),w,!0,w,w,w,w,new A.K("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.cRr(this,d),w,w,w,w,w,w,w)},
bEV(){var w=this.gBo()
return A.u(A.a([this.agC("\xc1reas do Direito"),B.y,A.dB(new C.cRP(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
ayb(d){var w,v,u,t=this,s=null
if(d.length===0)return t.FZ("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dB(new C.cRm(t,A.c5(d,0,A.cG(t.ch,"count",x.S),A.T(d).c).bA(0)))],w)
if(d.length>t.ch){u=A.hb(s,s,s,s,s,s,s,s,s,B.f,s,s,B.iD,s,s,B.nT,s,s,s,s)
B.c.v(v,A.a([B.K,A.ha(A.c("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.cRn(t),u)],w))}return A.u(v,B.aE,s,B.d,B.e,0,B.i)},
O9(d){var w,v=A.dL(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cq
if(B.b.k(v,"civil"))return B.n9
if(B.b.k(v,"constitucional"))return B.c7
if(B.b.k(v,"trabalho"))return B.hI
if(B.b.k(v,"tribut"))return B.nb
if(B.b.k(v,"administr"))return B.e2
if(B.b.k(v,"consumidor"))return B.My
if(B.b.k(v,"previd"))return B.dS
if(B.b.k(v,"ambiental"))return B.qH
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cq
w=d.c
if(w==="materias")return B.bb
if(w==="constituicoes")return B.e2
if(w==="leis_penais")return B.cq
if(w==="estatutos")return B.i9
return B.bU},
bbM(d,e){var w,v=this,u=null,t=D.DK[B.m.a1(e,8)],s=d.a,r=B.c.k(v.w,s),q=v.f.U(0,s),p=A.o(16),o=A.p(u,u,B.h,u,u,new A.q(t.j(0.24),u,A.a3(B.cp,1),D.aDb,u,u,B.k),u,14,u,B.qo,u,u,u,64),n=A.a3(B.cp,1),m=x.p,l=A.a([A.ae(v.O9(d),t,u,u,u,27),B.bv],m)
if(q){w=A.o(6)
l.push(A.p(u,D.dMJ,B.h,u,u,new A.q(D.aPr,u,A.a3(B.Xu,1),w,u,u,B.k),u,u,u,u,B.L6,u,u,u))}w=r?B.k_:B.d7
l.push(A.aQ(u,u,u,u,A.ae(w,r?B.dB:B.a_,u,u,u,18),u,u,new C.cRb(v,d),u,u,u,u,B.eH))
l=A.a([A.F(l,B.j,u,B.d,B.e,0,u,u),B.bv,A.c(C.dy9(d.b),u,2,B.u,u,u,D.dGZ,u,u,u)],m)
w=d.d
if(w.length!==0)B.c.v(l,A.a([B.cm,A.c(w,u,1,B.u,u,u,E.zW,u,u,u)],m))
return A.aL(!1,B.B,!0,u,A.ar(!1,p,!0,A.u(A.a([o,A.R(A.p(u,A.u(l,B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.q(B.v,u,n,D.aCY,u,u,B.k),u,u,u,u,B.n1,u,u,1/0),1)],m),B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,new A.K("mapas-item-"+s,x.O),u,u,u,u,u,u,new C.cRc(v,d),u,u,u,u,u,u,u),B.h,B.G,0,u,u,u,u,u,B.N)},
uT(d){return this.bIp(d)},
bIp(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o
var $async$uT=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.f8(t.gBo(),new C.cS5(s),new C.cS6(d))
q=A.dhP(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.h5(new A.S(o,new C.cS7(s),A.T(o).i("S<1>")))}w=5
return A.b(t.Aq(r,p),$async$uT)
case 5:w=1
break
case 4:w=B.b.S(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aFC(B.c.f8(t.gBo(),new C.cS8(d),new C.cS9(d)),"tema",d.b,B.b.u(B.c.gan(d.d.split("\xb7")))),$async$uT)
case 8:w=1
break
case 7:w=9
return A.b(t.aqI(d),$async$uT)
case 9:case 1:return A.i(u,v)}})
return A.j($async$uT,v)},
awn(d,e){var w=null,v=A.o(16),u=x.p
v=A.a([A.p(w,D.beN,B.h,w,w,new A.q(B.v,w,A.a3(B.cp,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.ak,A.c(d,w,w,w,w,w,D.asF,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.K,A.ha(B.cX,w,e,w)],u))
return new A.y(B.Zw,A.u(v,B.j,w,B.d,B.e,0,B.i),w)},
FZ(d){return this.awn(d,null)},
Bp(d){return this.bvk(d)},
bvk(d){var w=0,v=A.k(x.H),u=this,t
var $async$Bp=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u.l(new C.cRF(u,d))
t=u.c
t.toString
w=2
return A.b(A.d1(B.G,null,new C.cRG(u,d),null,t,!0,!0,!0,null,null,!1,!1,x.H),$async$Bp)
case 2:if(u.c!=null)u.l(new C.cRH(u))
return A.i(null,v)}})
return A.j($async$Bp,v)},
btA(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([q.atE(u[s],e),B.hl],w))
return A.u(v,B.aE,null,B.d,B.e,0,B.i)}return q.ayb(C.epF(q.Zv(q.as),new A.aU(Date.now(),0,!1)))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.FZ(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.J)(r),++s)B.c.v(v,A.a([q.atE(r[s],e),B.hl],w))
return A.u(v,B.aE,null,B.d,B.e,0,B.i)},
atE(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bX
w=J.O(l)
v=C.ds(w.h(l,"label")).length===0?d:C.ds(w.h(l,"label"))
u=C.ds(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.o(16)
s=A.o(16)
r=A.o(16)
q=A.a3(B.cp,1)
p=A.c(v,m,2,B.u,m,m,B.j3,m,m,m)
o=D.EU.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aL(!1,B.B,!0,w,A.ar(!1,s,!0,A.p(m,A.F(A.a([D.bfi,B.T,A.R(A.u(A.a([p,B.cm,A.c(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,B.kj,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),B.kO],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.q(m,m,q,r,m,m,B.k),m,m,m,m,B.bu,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cRa(this,e,d),m,m,m,m,m,m,m),B.h,B.v,0,m,m,m,m,m,B.N)},
Lv(d){return this.b3w(d)},
b3w(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Lv=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bX
s=J.O(j)
r=C.ds(s.h(j,"item_key")).length===0?B.c.gP(d.split("#")):C.ds(s.h(j,"item_key"))
q=t.gaGJ()
p=A.h5(new A.S(q,new C.cQx(r),A.T(q).i("S<1>")))
if(p==null){q=C.ds(s.h(j,"item_label")).length===0?C.ds(s.h(j,"label")):C.ds(s.h(j,"item_label"))
o=C.ds(s.h(j,"categoria")).length===0?"materias":C.ds(s.h(j,"categoria"))
n=C.ds(s.h(j,"area"))
m=C.ds(s.h(j,"slug"))
l=C.ds(s.h(j,"lei_id"))
p=new C.iy(r,q,o,"","Tema jur\xeddico brasileiro: "+C.ds(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.ds(s.h(j,"label"))
o=C.ds(s.h(j,"tema"))
w=5
return A.b(t.Ar(k,d,p,q,C.ds(s.h(j,"subtema")),o),$async$Lv)
case 5:w=1
break
case 4:w=6
return A.b(t.aqI(p),$async$Lv)
case 6:case 1:return A.i(u,v)}})
return A.j($async$Lv,v)},
bGF(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.cRW(),f=new C.cRX()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
w.push(new A.e_([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.bRr
w=x.p
v=A.a([D.dKr,B.M,D.dKT,B.aG],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.J)(r),++t){q=new A.ak(18,18)
p=new A.an(B.cp,1,B.z,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ak(14,14)
l=new A.an(o[3].j(0.3),1,B.z,-1)
m=A.p(h,A.ae(o[4],o[3],h,h,h,27),B.h,h,h,new A.q(n,h,new A.bd(l,l,l,l),new A.ax(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.c(o[0],h,h,h,h,h,B.j4,h,h,h)
k=A.c(o[1],h,h,h,h,h,D.atc,h,h,h)
j=B.A.j(0.32)
i=new A.ak(10,10)
l=new A.an(B.cp,1,B.z,-1)
B.c.v(v,A.a([A.p(h,new A.aW(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.cc,new A.aM(1,B.P,A.u(A.a([n,B.eF,k,B.aqu,A.p(h,A.u(A.a([D.dO6,B.af,A.c(o[2],h,h,h,h,h,D.dvz,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.q(j,h,new A.bd(l,l,l,l),new A.ax(i,i,i,i),h,h,B.k),h,h,h,h,D.b_s,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.q(B.v,h,new A.bd(p,p,p,p),new A.ax(q,q,q,q),h,h,B.k),h,h,h,h,B.e1,h,h,h),B.ak],w))}return A.aT(new A.b8(B.AC,A.u(v,B.aE,h,B.d,B.e,0,B.i),h),h,h,h)},
bHF(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dx
n.toString
w=A.a6(d,B.X,x.w).w.a.a>=1024?56:16
v=B.f.j(0.08)
v=A.aL(!1,B.B,!0,o,A.ar(!1,o,!0,D.dnl,B.au,!0,o,o,o,o,o,o,o,o,o,o,o,p.gaAz(),o,o,o,o,o,o,o),B.h,v,0,o,o,B.au,o,o,B.N)
u=D.EU.h(0,n.c)
if(u==null)u="Cat\xe1logo"
t=p.dy
s=t==null
r=s?"":" \u203a "+n.b
r=A.c("In\xedcio \u203a "+u+r,o,1,B.u,o,o,B.kj,o,o,o)
u=s?o:t.a
t=x.p
u=A.a([v,B.cc,A.R(A.u(A.a([r,B.cm,A.c(u==null?n.b:u,o,1,B.u,o,o,B.j4,o,o,o)],t),B.n,o,B.d,B.e,0,B.i),1)],t)
v=n.d
if(B.b.k(v,"\xb7")){s=B.bR.j(0.18)
r=A.o(7)
q=A.a3(B.bR.j(0.35),1)
u.push(A.p(o,A.c(B.b.u(B.c.gP(v.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.dsx,o,o,o),B.h,o,o,new A.q(s,o,q,r,o,o,B.k),o,o,o,o,B.ov,o,o,o))}return A.u(A.a([A.p(o,A.aT(new A.b8(D.Ua,A.F(u,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,B.Ix,o,o,o,o,new A.M(w,12,w,12),o,o,o),A.R(A.dB(new C.cS4(p,w,n)),1)],t),B.j,o,B.d,B.e,0,B.i)},
btE(d){var w,v,u,t,s,r,q=this,p=A.dL(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fr,v<u.length;++v){if(w){u=A.dL(u[v].a)
u=A.fd(u,p,0)}else u=!0
if(u)o.push(new A.P(v,q.fr[v]))}B.c.bG(o,new C.cRB())
if(o.length===0)return q.FZ("Nenhum t\xf3pico encontrado.")
w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.J)(o),++s){r=o[s]
B.c.v(u,A.a([q.btu(d,r.b,r.a),B.y],w))}return A.u(u,B.aE,null,B.d,B.e,0,B.i)},
btu(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.am1(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.U(0,q),n=A.o(18),m=A.o(18),l=A.a3(B.f.j(0.08),1)
r=A.c(r,s,s,s,s,!0,D.dCk,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.c(""+w+" "+v,s,s,s,s,s,B.bw,s,s,s)],u)
if(o)B.c.v(v,A.a([B.O,D.au4],u))
r=A.R(A.u(A.a([r,B.eR,A.F(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?B.k_:B.d7
return A.aL(!1,B.B,!0,s,A.ar(!1,n,!0,A.p(s,A.F(A.a([D.cRz,B.du,r,A.aQ(s,s,s,s,A.ae(v,p?B.dB:B.a_,s,s,s,19),s,s,new C.cRy(t,q,d,e),s,s,s,w,B.eH),B.kR],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.q(D.aPb,s,l,m,s,s,B.k),s,s,s,s,D.b0S,s,s,s),s,!0,s,s,s,s,new A.K("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.cRz(t,e),s,s,s,s,s,s,s),B.h,B.G,0,s,s,s,s,s,B.N)},
btD(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.dy
k.toString
w=A.dL(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fx,t<s.length;++t){if(u){s=A.dL(s[t].b)
s=A.fd(s,w,0)}else s=!0
if(s)v.push(new A.P(t,m.fx[t]))}if(v.length===0)return m.FZ("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.a6(u,B.aV,x.w).w.ax?B.a7:B.Y4
r=x.p
q=A.a([A.c("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,B.hm,l,l,l),B.y],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.J)(v),++o){n=v[o]
B.c.v(q,A.a([m.btt(d,k,n.b,n.a),B.hl],r))}return A.my(new C.cRA(),A.u(q,B.aE,l,B.d,B.e,0,B.i),B.aP,u,new A.K("mapas-subtemas-"+s,x.O),new A.bj(0,1,x.Y),x.i)},
btt(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.am1(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.o(14),l=A.a3(B.cp,1),k=B.bR.j(0.14),j=A.a3(B.bR.j(0.3),1)
j=A.p(r,A.aT(A.c(""+(g+1),r,r,r,r,r,D.dvY,r,r,r),r,r,r),B.h,r,r,new A.q(k,r,j,r,r,r,B.ac),r,29,r,r,r,r,r,29)
q=B.b.u(q)
w=B.b.cH(q,A.Q("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.R(A.c(w.length===0?q:w,r,r,r,r,!0,D.duJ,r,r,r),1)
k=o?B.k_:B.d7
k=A.aQ(r,r,r,r,A.ae(k,o?B.dB:B.a_,r,r,r,19),r,r,new C.cRw(s,p,d,f,e),r,r,r,r,r)
v=n==null
u=v?B.iv.j(0.18):B.iv
t=v?B.dB:B.f
u=A.bR(u,r,r,r,r,t,r,B.l8,B.u1,r,r,v?D.U_:B.x,r,r)
return A.p(r,A.F(A.a([j,B.T,q,k,A.cj(A.c(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cRx(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.v,r,l,m,r,r,B.k),r,r,r,r,B.n1,r,r,r)},
b5L(d,e,f){var w=null,v=new C.cQI(this),u=A.o(999),t=A.a3(B.cp,1)
return A.p(w,A.F(A.a([v.$4("todos",D.baF,"Todos",f),v.$4("capitulos",B.bb,"Cap\xedtulos",d),v.$4("favoritos",B.k_,"Favoritos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.q(B.v,w,t,u,w,w,B.k),w,w,w,w,B.ee,w,w,w)},
bGB(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2={},b3=A.dL(b0.ay),b4=J.cC(b0.fy,new C.cRR(b3)),b5=A.B(b4,b4.$ti.i("G.E"))
b4=A.T(b5).i("S<1>")
w=A.B(new A.S(b5,new C.cRS(b0,b6),b4),b4.i("G.E"))
b4=x.N
v=A.aw(b4)
for(u=b5.length,t=0;s=b5.length,t<s;b5.length===u||(0,A.J)(b5),++t){s=b5[t].f
if(s.length!==0)v.E(0,s)}r=v.a
q=b0.cx==="favoritos"?w:b5
p=b0.b5L(r,w.length,s)
if(q.length===0)return new A.d4(A.u(A.a([p,b0.FZ(b0.cx==="favoritos"?"Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei.")],x.p),B.aE,b1,B.d,B.e,0,B.i),b1)
v=x.S
o=A.c5(q,0,A.cG(b0.CW,"count",v),A.T(q).c).bA(0)
n=B.c.aU(o,new C.cRT())
u=b0.c
u.toString
u=A.cr(u,B.bG)
m=u==null?b1:u.gbZ()
if(m==null)m=B.aU
l=b6.a+"|"+b0.cx+"|"+b0.ay+"|"+B.l.ad(b7)+"|"+B.l.aN(m.aP(0,10),2)+"|"+o.length+"|"+n+"|"+B.c.gP(o).b+"|"+B.c.gan(o).b
b2.a=null
if(b0.cy===l)b2.a=b0.db
else{k=B.l.a_(b7-28-48-76,80,1/0)
for(u=o.length,s=x.x,j=x.R,i=x.D,h=0,t=0;t<o.length;o.length===u||(0,A.J)(o),++t){g=o[t]
f=A.Q("^art\\.?\\s*",!1,!1,!1,!1)
e=A.h0(g.b,f,"",0)
f=b0.c.X(i)
if(f==null)f=B.BD
d=A.a([new A.bi("Art. "+e,b1,b1,B.a4,b1,b1,b1,b1,b1,b1,D.dED)],j)
a0=g.d
if(a0.length!==0)d.push(new A.bi(" \xb7 "+a0,b1,b1,B.a4,b1,b1,b1,b1,b1,b1,D.dtn))
a0=b0.c.X(s).w
a1=m.q(0,B.fv)?new A.k3(1):m
a2=new A.r6(new A.bi(b1,d,b1,B.a4,b1,b1,b1,b1,b1,b1,f.w),B.ah,a0,a1,b1,b1,b1,b1,B.bz,b1,B.c1)
a2.SR(k)
f=a2.b.a.c
if(f.gbb(f)>h){f=a2.b.a.c
h=f.gbb(f)}a2.p()}a3=n?5+m.aP(0,12)*1.4*2:0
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
B.c.v(a6,u)}a9=A.D(b4,v)
for(b4=q.length,t=0;v=q.length,t<v;q.length===b4||(0,A.J)(q),++t){v=q[t].f
u=a9.h(0,v)
a9.m(0,v,(u==null?0:u)+1)}switch(b0.cx){case"favoritos":b4=v===1?"1 favorito nesta lei":A.AJ(v)+" favoritos nesta lei"
break
case"capitulos":b4=A.AJ(v)+" artigos em "+A.AJ(r)+" cap\xedtulos"
break
default:b4=A.AJ(v)+" artigos"
break}v=x.p
v=A.a([new A.d4(A.u(A.a([p,B.ak,A.c(b4,b1,b1,b1,b1,b1,B.hm,b1,b1,b1),B.y],v),B.aE,b1,B.d,B.e,0,B.i),b1),new A.pR(new A.nK(new C.cRU(b2,b0,a6,a9,b6,n),a6.length,!0,!0,!0,0,A.vK(),b1),b1)],v)
if(q.length>o.length){b4=A.hb(b1,b1,b1,b1,b1,b1,b1,b1,b1,B.dB,b1,B.l8,b1,b1,b1,B.nT,b1,b1,b1,b1)
v.push(new A.d4(new A.y(B.iD,A.ha(A.c("Mostrar mais artigos ("+(q.length-o.length)+" restantes)",b1,b1,b1,b1,b1,b1,b1,b1,b1),D.e1t,new C.cRV(b0),b4),b1),b1))}return new C.ayE(v,b1)},
bup(d,e,f,g){var w,v,u,t,s=this,r=null,q=B.b.cH(e.b,A.Q("^art\\.?\\s*",!1,!1,!1,!1),""),p=C.am1(d,q,"artigo"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=C.eqb(e.c),l=A.o(14),k=A.a3(B.cp,1),j=A.a([A.bt(r,r,r,r,r,r,r,r,r,D.dFY,"Art. "+q)],x.R),i=e.d
if(i.length!==0)j.push(A.bt(r,r,r,r,r,r,r,r,r,D.dG7," \xb7 "+i))
i=x.p
j=A.a([A.ey(A.bt(j,r,r,r,r,r,r,r,r,r,r),r,r,r,r,r)],i)
if(g){w=s.c
w.toString
w=A.cr(w,B.bG)
w=w==null?r:w.gbZ()
w=(w==null?B.aU:w).aP(0,12)
v=m.length===0?r:new A.bZ(B.b1,r,r,A.c(m,r,2,B.u,r,r,B.Sa,r,r,r),r)
B.c.v(j,A.a([B.eR,new A.a0(r,w*1.4*2,v,r)],i))}j=A.R(A.u(j,B.n,r,B.d,B.e,0,B.i),1)
w=o?B.k_:B.d7
w=A.aQ(r,r,r,r,A.ae(w,o?B.dB:B.a_,r,r,r,19),r,r,new C.cRs(s,p,d,q,e),r,r,r,r,r)
v=n==null
u=v?B.iv.j(0.18):B.iv
t=v?B.dB:B.f
u=A.bR(u,r,r,r,r,t,r,D.dn0,D.b2D,r,r,v?D.U_:B.x,r,r)
return A.p(r,A.F(A.a([j,w,new A.a0(76,r,A.cj(A.c(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cRt(s,m,n,e,d,q),u),r)],i),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.v,r,k,l,r,r,B.k),r,f,new A.K("mapas-artigo-card-"+q,x.O),r,B.bu,r,r,r)}}
C.YB.prototype={
B(d){var w=null
return new A.y(B.bs,A.F(A.a([A.p(w,w,B.h,w,w,D.Ux,w,8,w,w,w,w,w,8),B.ag,A.R(A.c(this.c,w,w,w,w,w,D.dE7,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.I2.prototype={
M(){return new C.ajx(new A.eT(0,!0,null,null,null,A.a([],x.fP),$.aD()),A.a([],x.o))}}
C.ajx.prototype={
gGI(){var w,v=this.e
if(v===$){this.a.toString
w=A.o3()
v=new C.atZ(w)
v=this.e=v}return v},
gem(){var w=this.Q
return w===$?this.Q=B.c.gP(C.aTy(A.a([this.a.c],x.B))):w},
gatN(){var w,v=this
if(C.ds(v.gem().r.h(0,"central")).length!==0)w=C.ds(v.gem().r.h(0,"central"))
else w=C.ds(v.gem().r.h(0,"raiz")).length!==0?C.ds(v.gem().r.h(0,"raiz")):v.gem().f
return w},
gaeK(){var w=this,v=!1
if(w.gem().b==="mapa_mental")if(w.ut("ramos").length!==0)v=B.b.k(w.gem().d,"tema-concurso-de-crimes-")||B.b.k(w.gem().d,"tema-crimes-contra-a-vida-")
return v},
gWQ(){var w=this,v=w.gem().f.length===0?w.gem().e:w.gem().f,u=w.gatN(),t=w.ut("ramos")
return C.emK(u,w.gem().d,t,v)},
axn(){var w,v,u,t=this.ut("ramos").length
if(this.f.length!==t){w=J.iM(t,x.E)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c6(null,v)
this.f=w}},
b1(d){var w,v,u=this
u.bc(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.Q=B.c.gP(C.aTy(A.a([v],x.B)));++u.z
u.gGI().hD()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gGI().lJ()
w.d.p()
w.a6()},
un(d){return this.bfO(d)},
bfO(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$un=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aK.gRR(),$async$un)
case 3:s=t.c
if(s==null){w=1
break}r=A.a6(s,B.aV,x.w).w.ax
w=d<0||d>=t.ut("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fm(0,B.lN,r?B.a7:B.Kv),$async$un)
case 8:case 7:w=1
break
case 5:t.axn()
s=t.f[d]
q=$.aK.aI$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.wX(q,0.14,B.l6,B.lN,r?B.a7:D.aZv),$async$un)
case 9:case 1:return A.i(u,v)}})
return A.j($async$un,v)},
gaeP(){var w=B.c.ob(this.gWQ(),new C.daj(this))
return w<0?0:w},
yb(d){return this.bIs(d)},
bIs(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$yb=A.f(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gWQ()
g=B.c.ob(h,new C.dan(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.x(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dao(r,m).$0()
r.c.eG()
w=5
return A.b(r.un(m),$async$yb)
case 5:if(r.c==null||!J.x(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.o3()
l=new C.atZ(k)
l=r.e=l}w=10
return A.b(l.vv(q),$async$yb)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.W(f)
o=A.al(f)
if(r.c!=null&&J.x(i,r.z)){new C.dap(r).$0()
r.c.eG()
r.c.X(x.q).f.ar(D.doz)}w=1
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
return A.b(A.fx(B.eL,null,n),$async$yb)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.x(i,r.z)){w=1
break}r.l(new C.daq(r))
w=14
return A.b(r.un(-1),$async$yb)
case 14:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$yb,v)},
LP(){var w=0,v=A.k(x.H),u,t=this
var $async$LP=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gGI().hD(),$async$LP)
case 5:if(t.c==null){w=1
break}t.l(new C.da0(t))
w=1
break
case 4:w=6
return A.b(t.yb(t.x&&t.r!==-2?t.r:-1),$async$LP)
case 6:case 1:return A.i(u,v)}})
return A.j($async$LP,v)},
xv(d){return this.brS(d)},
brS(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$xv=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:r=t.gWQ()
q=r.length
if(q===0){w=1
break}s=r[B.m.a_(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gGI().hD(),$async$xv)
case 5:w=6
return A.b(t.yb(s),$async$xv)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gGI().hD(),$async$xv)
case 7:if(t.c==null){w=1
break}t.l(new C.dac(t,s))
w=8
return A.b(t.un(s),$async$xv)
case 8:case 1:return A.i(u,v)}})
return A.j($async$xv,v)},
Pa(){var w=0,v=A.k(x.H),u,t=this
var $async$Pa=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gGI().hD(),$async$Pa)
case 3:if(t.c==null){w=1
break}t.l(new C.dae(t))
w=4
return A.b(t.un(-1),$async$Pa)
case 4:case 1:return A.i(u,v)}})
return A.j($async$Pa,v)},
ut(d){var w,v=this.gem().r.h(0,d)
if(!x.j.b(v))return B.bI
w=J.hA(v,x.f)
w=A.eR(w,new C.dad(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.I(w).i("G.E"))
return w},
aGz(d){var w
if(!x.j.b(d))return B.t
w=J.by(d,C.dyd(),x.N).bH(0,new C.dam())
w=A.B(w,w.$ti.i("G.E"))
return w},
aGx(){var w=this,v=A.a([C.aTP(w.gem()),w.gem().f,""],x.s)
new C.dal(v).$1(w.gem().r)
if(w.gem().w.length!==0)v.push("Fonte: "+w.gem().w)
return B.c.a4(v,"\n")},
NC(d,e){return this.biv(d,e)},
biv(d,e){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$NC=A.f(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aTP(s.gem())
q=C.ds(s.gem().r.h(0,"imagem_url")).length!==0?A.qj(C.ds(s.gem().r.h(0,"imagem_url"))):C.dqd(C.ds(s.gem().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a1q(q,!0),$async$NC)
case 9:case 7:p=g
k=s.gem().f.length===0?s.gem().e:s.gem().f
o=C.ekI(s.gem().r,s.gem().w,e,p,r,k)
n=C.emW(s.gem(),e)
k=$.rw()
j=A.a([A.Xl(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hu(0,A.tq(A.a([n],x.s),j,J.dAI(n,0,J.ap(n)-4),J.dAI(n,0,J.ap(n)-4))),$async$NC)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.W(h)
l=A.al(h)
if(d.e!=null)d.X(x.q).f.ar(B.Gf)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$NC,v)},
N2(d){return this.bem(d)},
bem(d){var w=0,v=A.k(x.H),u=this
var $async$N2=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.mT(new A.lz(u.aGx())),$async$N2)
case 2:if(d.e!=null)d.X(x.q).f.ar(D.doD)
return A.i(null,v)}})
return A.j($async$N2,v)},
bA9(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gaeP()+1:0,p=w.gWQ().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.daf(w):v
o=n&&o<w.ut("ramos").length?new C.dag(w):v
n=w.r!==-2?new C.dah(w):v
return new C.ao0(u,t,s,r,q,p,new C.dai(w),m,o,n,v)},
aae(d,e,f,g,h,i){var w=null,v=A.bR(f,w,w,w,w,g,w,D.QC,E.ZH,w,new A.bc(A.o(999),new A.an(e,1,B.z,-1)),w,w,w)
return A.cW(A.ae(h,w,w,w,w,18),w,A.du(B.w,A.c(i,w,1,w,w,w,B.asV,w,w,w),B.h,B.b3),d,v)},
B(d){var w,v,u,t,s,r,q=this,p=null,o=D.p1.h(0,q.gem().b)
if(o==null)o=D.aoc
w=A.a6(d,B.X,x.w).w.a.a>=1024?56:16
v=A.o(999)
u=A.a3(B.f.j(0.14),1)
t=A.a([new A.bO(0,B.at,B.A.j(0.45),B.rh,24)],x.V)
s=x.p
t=A.cc(!0,new A.y(D.b_S,new A.bZ(B.w,p,1,new A.b8(B.tk,A.p(p,A.F(A.a([A.R(q.gaeK()?q.bA9():q.aae(new C.dar(q,d),D.aRB,D.aON,D.Wu,B.kL,"Copiar"),1),B.aS,A.R(q.aae(new C.das(q),D.aOq,D.aQd,D.Wu,B.lZ,"Compartilhar"),1),B.aS,A.R(q.aae(new C.dat(q,d,o),D.aRb,D.aSe,B.f,B.us,"Exportar PDF"),1)],s),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.q(B.v,p,u,v,t,p,B.k),p,p,D.e7Z,p,B.Cf,p,p,p),p),p),p),B.U,!1)
v=B.f.j(0.08)
v=A.aL(!1,B.B,!0,p,A.ar(!1,p,!0,B.aqt,B.au,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dau(d),p,p,p,p,p,p,p),B.h,v,0,p,p,B.au,p,p,B.N)
u=o.a
r=A.c(u[0].toUpperCase(),p,p,p,p,p,A.a5(p,p,u[2],p,p,p,p,p,p,p,p,10,p,p,B.a1,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
v=A.a([v,B.rx,A.R(A.u(A.a([r,A.c(q.gem().f.length===0?q.gem().e:q.gem().f,p,1,B.u,p,p,B.j4,p,p,p)],s),B.n,p,B.d,B.e,0,B.i),1)],s)
if(q.gaeK())B.c.v(v,A.a([B.O,A.aQ(B.f,p,p,p,B.MN,p,D.e35,new C.dav(q,d),p,p,A.fk(p,B.f.j(0.08),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),"Copiar",p)],s))
return A.bM(p,B.Q,A.cc(!0,A.u(A.a([A.p(p,A.aT(new A.b8(B.lt,A.F(v,B.j,p,B.d,B.e,0,p,p),p),p,p,p),B.h,p,p,B.Ix,p,p,p,p,new A.M(w,12,w,12),p,p,p),A.R(A.bw(!0,p,A.a([A.aT(new A.b8(new A.aA(0,1/0,0,1/0),A.u(A.a([q.bun(d,u[2])],s),B.aE,p,B.d,B.e,0,B.i),p),p,p,p)],s),q.d,p,B.U,p,p,B.C,!1),1)],s),B.j,p,B.d,B.e,0,B.i),B.U,!0),t,p,p,p)},
aya(d,e,f){if(f===0)return B.bh
return A.dB(new C.dab(d,f,e))},
bun(d,e){var w,v,u,t,s,r=this,q=r.gatN()
r.axn()
w=new C.da6(r,q)
switch(r.gem().b){case"infografico":v=r.ut("cards")
u=A.T(v).i("S<1>")
t=A.B(new A.S(v,new C.da3(),u),u.i("G.E"))
return w.$1(A.dB(new C.da4(r,t,e)))
case"fluxograma":return w.$1(new C.acV(C.ds(r.gem().r.h(0,"entrada")),r.ut("decisoes"),C.ds(r.gem().r.h(0,"resultado")),e,null))
case"diagrama":s=r.ut("grupos")
return w.$1(new C.aEi(C.ds(r.gem().r.h(0,"raiz")),s.length,e,r.gblg(),new C.da5(r,s,e),null))
default:return w.$1(B.bh)}},
awj(d,e,f){if(A.a6(d,B.aV,x.w).w.ax)return f
return A.my(new C.daa(),f,B.aP,A.cB(0,0,380+B.m.a1(e,6)*70,0,0),null,new A.bj(0,1,x.Y),x.i)},
bur(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.o(14),s=A.o(14),r=A.a3(D.cQ,1.2),q=A.p(B.w,A.c(""+e,v,v,v,v,v,D.dAh,v,v,v),B.h,v,v,B.tl,v,24,v,v,v,v,v,24),p=A.o(8),o=x.p
p=A.a([A.F(A.a([q,B.ag,new A.bL(1,B.am,A.p(v,A.c(f,v,v,v,v,v,B.RK,v,v,v),B.h,v,v,new A.q(D.cZ,v,v,p,v,v,B.k),v,v,v,v,B.f_,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.QC(A.Z(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.a0,A.c(C.QC(A.Z(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dvk,v,v,v)],o))
p.push(B.ap)
p.push(A.c(C.doX(A.Z(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dCL,v,v,v))
p.push(B.a0)
q=g.length
w=q===1?"item":"itens"
p.push(A.F(A.a([new C.WO(u,D.cQ,v),B.bM,A.R(A.c("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.asr,v,v,v),1),D.a0Q],o),B.j,v,B.d,B.e,0,v,v))
return this.awj(d,u,A.aL(!1,B.B,!0,v,A.ar(!1,t,!0,A.p(v,A.u(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.q(B.f,v,r,s,v,v,B.k),v,v,v,v,B.qs,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dak(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.G,0,v,v,v,v,v,B.N))},
abu(d,e,f,g,h,i,j){var w=null
A.d1(B.G,w,new C.da9(i,e,j,f,g),w,d,!0,!0,!0,w,w,!1,!1,x.H)},
bg6(d,e,f,g,h){return this.abu(d,e,f,g,h,"","")},
bbL(d,e,f,g,h,i){var w,v=null,u=A.o(14),t=A.o(14),s=A.a3(D.cQ,1.2),r=A.p(v,v,B.h,D.cQ,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.p(B.w,A.c(""+e,v,v,v,v,v,D.dsF,v,v,v),B.h,v,v,B.tl,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.T,A.R(A.c(i,v,v,v,v,v,D.dFQ,v,v,v),1)],q))
p=A.F(p,B.n,v,B.d,B.e,0,v,v)
w=A.o(8)
return this.awj(d,e-1,A.aL(!1,B.B,!0,v,A.ar(!1,u,!0,A.p(v,A.u(A.a([r,new A.y(B.qs,A.u(A.a([p,B.y,A.p(v,A.c(f,v,v,v,v,v,B.asX,v,v,v),B.h,v,v,new A.q(D.cZ,v,v,w,v,v,B.k),v,v,v,v,B.jW,v,v,v),B.hl,A.c(g,v,v,v,v,v,D.dFf,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.W,v,v,new A.q(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.da1(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.G,0,v,v,v,v,v,B.N))}}
C.aeb.prototype={
a1o(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
bsu(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.t
w=J.by(v,this.gbJ_(),x.N).bH(0,new C.c7E())
w=A.B(w,w.$ti.i("G.E"))
return w},
bDn(d,e){var w=null,v=new C.c7H(),u=A.o(999),t=A.a3(D.cQ.j(0.35),1)
return new A.bZ(B.ad,w,w,A.du(B.ad,A.p(w,A.F(A.a([v.$2(B.hJ,"Mapa"),B.T,v.$2(B.fV,""+d+" ramos"),B.T,v.$2(B.xY,""+e+" elementos")],x.p),B.j,w,B.d,B.H,0,w,w),B.h,w,w,new A.q(D.aQG,w,t,u,w,w,B.k),w,w,D.e4s,w,B.or,w,w,w),B.h,B.b3),w)},
bqR(d,e){var w,v=J.O(d)
if(!J.x(v.h(d,"aprofundamento"),!0))return B.a8V[B.m.a1(e,6)]
w=this.a1o(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return B.xY
if(B.b.k(w,"rota"))return B.nd
if(B.b.k(w,"palavras"))return B.a0I
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.cR
return B.fV},
buq(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.O(j),h=l.a1o(i.h(j,"titulo")),g=C.QC(j),f=C.doX(j),e=l.bsu(j),d=l.a1o(i.h(j,"nota")),a0=J.x(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.o(12)
t=A.o(8)
t=A.p(k,A.c(h,k,k,k,k,k,B.as3,k,k,k),B.h,k,k,new A.q(D.cZ,k,k,t,k,k,B.k),k,k,k,k,B.u0,k,k,k)
s=l.bqR(j,a2)
r=x.p
s=A.a([A.F(A.a([new A.bL(1,B.am,t,k),B.ag,new A.y(B.kC,A.ae(s,a0?D.cQ:D.cZ,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([B.hl,A.c(g,new A.K("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.a5(k,k,D.cQ,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.a1,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ap)
s.push(A.c(f,k,k,k,k,k,D.dC3,k,k,k))
s.push(B.a0)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.J)(e),++q){p=e[q]
o=B.b.cG(p,":")
if(o>2&&o<=34){n=B.b.Y(p,0,o)
m=B.b.u(B.b.aM(p,o+1))
n=A.a([new A.bi(n+": ",k,k,B.a4,k,k,k,k,k,k,D.dHg),new A.bi(m,k,k,B.a4,k,k,k,k,k,k,D.asm)],t)
n=A.ey(new A.bi(k,n,k,B.a4,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.c(p,k,k,k,k,k,D.asm,k,k,k)
i.push(new A.y(B.KA,new A.aW(B.F,B.d,B.e,B.n,k,B.i,k,0,A.a([D.cQ1,B.O,new A.aM(1,B.P,n,k)],r),k),k))}if(d.length!==0){w=A.o(8)
t=A.a3(D.cQ,1.2)
i.push(A.p(k,new A.aH(B.R,k,B.Z,B.h,A.a([A.c(d,k,k,k,k,k,D.dGa,k,k,k),A.b9(k,A.p(k,D.dhQ,B.h,k,k,new A.q(B.j9,k,k,A.o(4),k,k,B.k),k,k,k,k,B.f0,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.q(B.f,k,t,w,k,k,B.k),k,k,k,B.jk,B.KI,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.F(A.a([new C.WO(a2,D.cQ,k),B.bM,A.R(A.c("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.asr,k,k,k),1),D.a0Q],r),B.j,k,B.d,B.e,0,k,k))}return A.bv(k,!0,k,A.aL(!1,B.B,!0,k,A.ar(!1,u,!0,new A.b8(B.wr,new A.y(B.jV,A.u(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.c7F(l,a1,j),k,k,k,k,k,k,k),B.h,B.G,0,k,k,k,k,k,B.N),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.c7G(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a9,k)},
bhz(d,e,f){if(A.a6(d,B.aV,x.w).w.ax)return f
return A.my(new C.c7D(),f,B.aP,A.cB(0,0,380+B.m.a1(e,6)*70,0,0),null,new A.bj(0,1,x.Y),x.i)},
B(d){return A.dB(new C.c7I(this,A.a(this.e.split("\n"),x.s),d))}}
C.aFc.prototype={
aF(d,e){var w,v,u
$.aC()
w=A.aY()
w.r=D.cZ.gA(0)
w.c=2
w.d=B.bD
for(v=e.b,u=0;u<v;){d.bD(new A.r(1,u),new A.r(1,u+3),w)
u+=8}},
cS(d){return!1}}
C.aNt.prototype={
aF(d,e){var w,v,u,t,s,r,q
$.aC()
w=A.aY()
w.r=D.cZ.gA(0)
w.c=2
w.d=B.bD
w.b=B.ba
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bD(new A.r(r,s),new A.r(r+3,s),w)
r+=7}q=new A.bF($.aC().r,B.al,null,null,A.a([],x.gr))
u=v-6
q.K(new A.cs(u,1))
q.K(new A.ba(v,s))
q.K(new A.ba(u,t-1))
d.bo(q,w)},
cS(d){return!1}}
C.aEi.prototype={
B(d){return A.dB(new C.bTe(this))}}
C.aQB.prototype={
aF(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aC()
w=A.aY()
w.r=D.cZ.gA(0)
w.b=B.ba
w.c=2
w.d=B.bD
v=new C.d9i(d,w)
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
m=new A.cV(B.aZ,B.aQ,B.b4,B.b6,B.b2)
m.r=B.j9.gA(0)
d.aX(new A.r(n,q),6,m)
m=new A.cV(B.aZ,B.aQ,B.b4,B.b6,B.b2)
m.r=D.cZ.gA(0)
m.c=1.4
m.b=B.ba
d.aX(new A.r(n,q),6,m)}},
cS(d){return!d.b.q(0,this.b)||d.c!==this.c}}
C.acV.prototype={
M(){return new C.acW(A.a([],x.f7),new A.c6(null,x.C))}}
C.acW.prototype={
a9p(){$.aK.p1$.push(new C.bZo(this))},
aAy(d){this.l(new C.bZp(this,d))
this.a9p()},
bL9(){this.l(new C.bZq(this))
this.a9p()},
bBI(){this.l(B.c.gyt(this.d))
this.a9p()},
aeh(d,e,f){var w=null,v=A.o(14),u=A.a3(D.cQ,1.2)
return A.p(w,A.u(A.a([A.c(d.toUpperCase(),w,w,w,w,w,D.asv,w,w,w),B.eF,A.c(e,w,w,w,w,w,D.dzv,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.q(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,w)},
B(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.aeh("Entrada",l.c,l.f)],h)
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
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Po,o.aeh("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.a6(d,B.aV,x.w).w.ax?B.a7:B.hC
s=A.o(14)
r=A.a3(D.cZ,1.6)
q=A.c("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.asv,n,n,n)
p=A.o(999)
B.c.v(l,A.a([D.Po,new A.hP(new A.hL(A.p(n,A.u(A.a([q,B.a0,A.cM(p,A.fl(D.aOD,n,n,n,7,n,n,k===0?0:i/k,D.axR),B.W,n),B.ak,A.c(C.ds(J.w(o.a.d[i],m)),n,n,n,n,n,D.dEh,n,n,n),B.K,A.F(A.a([A.R(A.cW(B.oK,n,D.dR0,new C.bZr(o),A.bR(D.cQ,n,n,n,n,n,n,D.QC,n,n,n,n,n,n)),1),B.T,A.R(A.cW(B.hg,n,D.dJe,new C.bZs(o),A.bR(B.f,n,n,n,n,D.cZ,n,D.QC,n,n,n,D.aDA,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.aE,n,B.d,B.e,0,B.i),B.h,n,n,new A.q(B.f,n,r,s,n,n,B.k),n,n,new A.K(i,x.ac),n,B.e1,n,n,n),t,n,B.aP,B.aO,new C.bZt(),A.jU(),n),u)],h))}else B.c.v(l,A.a([D.Po,new A.hP(o.aeh("Resultado",o.a.e,D.cQ),u),B.K,A.eN(D.bjh,n,D.dTp,o.gbBH(),A.hb(n,n,n,n,n,n,n,n,n,D.cQ,n,n,B.iD,n,n,D.aDy,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.ak,A.oG(D.bjB,n,D.dS5,o.gbL8(),A.il(n,n,n,n,n,n,n,n,n,n,n,D.cQ,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.u(l,B.aE,n,B.d,B.e,0,B.i)}}
C.ajS.prototype={
p(){var w=this,v=w.ao$
if(v!=null)v.W(0,w.gcI())
w.ao$=null
w.a6()},
be(){this.bQ()
this.bO()
this.cJ()}}
C.ala.prototype={
p(){var w=this,v=w.ao$
if(v!=null)v.W(0,w.gcI())
w.ao$=null
w.a6()},
be(){this.bQ()
this.bO()
this.cJ()}}
C.alg.prototype={
p(){var w=this,v=w.ao$
if(v!=null)v.W(0,w.gcI())
w.ao$=null
w.a6()},
be(){this.bQ()
this.bO()
this.cJ()}}
C.awU.prototype={
hH(d){if(!(d.b instanceof A.n7))d.b=new A.n7(null,null,B.L)},
a2H(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.buI(d)
switch(x.r.a(A.as.prototype.gaj.call(r)).b.a){case 0:v=d.b
v.toString
u=A.I(r).i("bs.1")
t=u.a(v).eg$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).eg$}return s-w
case 1:v=d.b
v.toString
u=A.I(r).i("bs.1")
t=u.a(v).aY$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aY$}return s-w}},
buI(d){var w,v,u,t=this
switch(x.r.a(A.as.prototype.gaj.call(d)).b.a){case 0:w=t.aD$
for(v=A.I(t).i("bs.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aY$}return 0
case 1:w=t.dw$
for(v=A.I(t).i("bs.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).eg$}return 0}},
Ig(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.vD(w.a(A.as.prototype.gaj.call(d)).a,w.a(A.as.prototype.gaj.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
ci(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.as.prototype.gaj.call(a4)).f,a8=a6.a(A.as.prototype.gaj.call(a4)).z,a9=a6.a(A.as.prototype.gaj.call(a4)).Q
switch(a6.a(A.as.prototype.gaj.call(a4)).b.a){case 0:w=new A.P(a4.aD$,a4.gt1())
break
case 1:w=new A.P(a4.dw$,a4.gvi())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.t(A.aO("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.ve(a6.a(A.as.prototype.gaj.call(a4)),0,q)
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
r.du(t.bRd(l,j,q+a6.a(A.as.prototype.gaj.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.nL(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dj(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:j=new A.r(0,e)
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
r=a4.aD$
for(t=A.I(a4).i("bs.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dj(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dj(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:j=new A.r(0,i.a.b-a0)
break
case 0:j=new A.r(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aY$}a7=d}a1=a4.yq(a6.a(A.as.prototype.gaj.call(a4)),Math.min(a6.a(A.as.prototype.gaj.call(a4)).d,0),q)
a2=A.av(a7,0,a6.a(A.as.prototype.gaj.call(a4)).r)
a4.dy=A.nL(a1,q>a6.a(A.as.prototype.gaj.call(a4)).r||a6.a(A.as.prototype.gaj.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.vD(a6.a(A.as.prototype.gaj.call(a4)).a,a6.a(A.as.prototype.gaj.call(a4)).b)
A:{if(B.fu===a3){j=new A.r(0,a2-t.a.b-r.dy.c)
break A}if(B.h6===a3){j=new A.r(a2-t.a.a-r.dy.c,0)
break A}if(B.kp===a3||B.fd===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aF(d,e){var w,v,u,t,s,r=this.dw$
for(w=A.I(this).i("bs.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eX(r,new A.r(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).eg$}},
fA(d,e){var w=d.b
w.toString
x.g.a(w).a2h(e)},
Ss(d,e,f){var w,v,u,t,s=this.aD$
for(w=A.I(this).i("bs.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.Ig(s)
if(d.aIS(0,e,s.gaNs(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aY$}return!1},
kN(d){var w,v,u=this.aD$
for(w=A.I(this).i("bs.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aY$}}}
C.aMe.prototype={
ba(d){var w,v,u
this.fK(d)
w=this.aD$
for(v=x.y;w!=null;){w.ba(d)
u=w.b
u.toString
w=v.a(u).aY$}},
b2(d){var w,v,u
this.fu(0)
w=this.aD$
for(v=x.y;w!=null;){w.b2(0)
u=w.b
u.toString
w=v.a(u).aY$}}}
C.ayE.prototype={
er(d){return new C.aNP(A.ix(null,null,x.h),this,B.dJ)},
bk(d){var w=new C.awU(0,null,null,A.bE())
w.bj()
return w}}
C.aNP.prototype={}
var z=a.updateTypes(["C(iy)","C(i5)","e(a_?)","~()","iy()","C(qn)","e(iy)","I2(E)","L<i5>(@)","L<qn>(@)","C(ET)","v(iy)","v(iy,iy)","ac<L<qn>>()","BQ(a8<e,@>)","C(BQ)","ac<L<i5>>()","e(i5)","ac<i5?>()","ac<~>()","L<iy>(@)","L<i5>(L<L<i5>>)","l({colunas!v,construir!l(E,v),total!v})","C(a8<e,@>)","i5(a8<e,@>)","ac<i5>({categoria!e,contexto!e,itemKey!e,itemLabel!e,tipo!e})"])
C.deA.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:53}
C.dgo.prototype={
$1(d){return d.length!==0},
$S:2}
C.dhE.prototype={
$1(d){return J.x(J.w(d,"aprofundamento"),!0)},
$S:20}
C.dhF.prototype={
$1(d){return C.Qo(J.w(d,"titulo"))},
$S:60}
C.dhG.prototype={
$1(d){return d.length!==0},
$S:2}
C.dhH.prototype={
$1(d){return!C.dwk(d)},
$S:20}
C.dhI.prototype={
$1(d){return C.Qo(J.w(d,"titulo"))},
$S:60}
C.dhJ.prototype={
$1(d){return d.length!==0},
$S:2}
C.dhK.prototype={
$1(d){return!C.dwk(d)},
$S:20}
C.dhL.prototype={
$1(d){var w=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a4(d.toLowerCase(),w," ")),"nao confunda")},
$S:2}
C.dhM.prototype={
$1(d){var w=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a4(d.toLowerCase(),w," ")),"pegadinha")},
$S:2}
C.dfY.prototype={
$2(d,e){return B.m.a1(d*17+e,1000003)},
$S:71}
C.dd4.prototype={
$1(d){return d.length!==0},
$S:2}
C.dn9.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dna.prototype={
$1(d){return d.length!==0},
$S:2}
C.dnb.prototype={
$1(d){return d.length!==0},
$S:2}
C.dnc.prototype={
$1(d){return d.length!==0},
$S:2}
C.djH.prototype={
$1(d){var w=D.cxg.h(0,d)
return w==null?d:w},
$S:6}
C.dfy.prototype={
$1(d){var w=d.length
return w>3&&B.b.cV(d,"s")?B.b.Y(d,0,w-1):d},
$S:6}
C.dfx.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:2}
C.dmy.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a_n(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.dg([r,e,f,t?g:0]))}},
$S:1990}
C.dmF.prototype={
$1(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
$S:63}
C.dmA.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return B.bI
w=J.hA(v,x.f)
w=A.eR(w,new C.dmB(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.I(w).i("G.E"))
return w},
$S:718}
C.dmB.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:53}
C.dmD.prototype={
$1(d){var w
if(x.j.b(d)){w=J.by(d,this.a,x.N).bH(0,new C.dmE())
w=A.B(w,w.$ti.i("G.E"))}else w=B.t
return w},
$S:330}
C.dmE.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmC.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.O(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:376}
C.dmz.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.dlu.prototype={
$1(d){return""+d+" 0 R"},
$S:33}
C.dlv.prototype={
$1(d){return this.a.E(0,B.fA.bR(d))},
$S:4}
C.ddK.prototype={
$1(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
$S:63}
C.ddA.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.hA(v,x.f)
w=A.eR(w,new C.ddB(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.I(w).i("G.E"))}else w=A.a([],x.t)
return w},
$S:718}
C.ddB.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:53}
C.ddu.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.ddC.prototype={
$1(d){return B.l.aN(d,1)},
$S:500}
C.ddI.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.m(v.$1(e))+" "+A.m(v.$1(f))+" Td ("+C.ecS(d)+") Tj ET"},
$S:1992}
C.ddF.prototype={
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
$S:1993}
C.ddt.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.m(v.$1(u))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(u))+" "+A.m(v.$1(t))+" "+A.m(v.$1(s))+" "+A.m(v.$1(r))+" "+A.m(v.$1(d))+" "+A.m(v.$1(r))+" c "+A.m(v.$1(q))+" "+A.m(v.$1(r))+" "+A.m(v.$1(p))+" "+A.m(v.$1(t))+" "+A.m(v.$1(p))+" "+A.m(v.$1(e))+" c "+A.m(v.$1(p))+" "+A.m(v.$1(o))+" "+A.m(v.$1(q))+" "+A.m(v.$1(n))+" "+A.m(v.$1(d))+" "+A.m(v.$1(n))+" c "+A.m(v.$1(s))+" "+A.m(v.$1(n))+" "+A.m(v.$1(u))+" "+A.m(v.$1(o))+" "+A.m(v.$1(u))+" "+A.m(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1994}
C.ddr.prototype={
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
$S:275}
C.ddG.prototype={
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
$S:1996}
C.ddH.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.m(v.$1(d))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(f))+" "+A.m(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1997}
C.ddz.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.m(v.$1(i))+" w 1 J "+A.m(v.$1(d))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(f))+" "+A.m(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1998}
C.dds.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.ddE.prototype={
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
$S:1999}
C.ddD.prototype={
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
$S:275}
C.ddp.prototype={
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
$S:275}
C.ddv.prototype={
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
$S:2000}
C.ddn.prototype={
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
$S:275}
C.ddq.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.eg("")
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
$S:2001}
C.ddJ.prototype={
$1(d){return d===0?399:483},
$S:269}
C.ddx.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.by(v,this.a,x.N).bH(0,new C.ddy())
w=A.B(w,w.$ti.i("G.E"))}else w=A.a([],x.s)
return w},
$S:2002}
C.ddy.prototype={
$1(d){return d.length!==0},
$S:2}
C.ddo.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t)u+=C.a_n("- "+w[t],56).length
w=this.b
v=J.O(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a_n(s,58).length
p=C.QC(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a_n(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:2003}
C.ddw.prototype={
$1(d){return this.a.E(0,B.fA.bR(d))},
$S:4}
C.doY.prototype={
$1(d){return d.length!==0},
$S:2}
C.d8U.prototype={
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
return new A.aH(B.w,s,B.Z,B.r,A.a([A.cF(0,A.ex(s,s,s,new C.aIU(v,u,r,this.b,s),B.aX),s),A.hm(A.hd(B.w,A.ae(F.Mi,r,s,s,s,19),s,1-0.12*t,s,s),new A.r(0,1.6*t))],x.p),s)},
$S:92}
C.dhO.prototype={
$0(){return A.D(x.N,x.P)},
$S:720}
C.dhN.prototype={
$0(){return A.D(x.N,x.P)},
$S:720}
C.diX.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.diY.prototype={
$1(d){return d.length!==0},
$S:2}
C.dnD.prototype={
$1(d){var w,v=A.Q('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a4(d,v," ")
w=A.Q("\\s+",!0,!1,!1,!1)
v=A.a4(v,w," ")
w=A.Q("\\s+-\\s+",!0,!1,!1,!1)
v=A.a4(v,w," - ")
w=A.Q("( - )+",!0,!1,!1,!1)
v=B.b.u(A.a4(v,w," - "))
w=A.Q("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a4(v,w,"")},
$S:6}
C.dp1.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dp2.prototype={
$1(d){return d.length!==0},
$S:2}
C.di3.prototype={
$1(d){return d.a>=this.a},
$S:2005}
C.di4.prototype={
$1(d){return d.b},
$S:2006}
C.dkI.prototype={
$1(d){return B.b.k(A.dL(d.b+" "+d.d),this.a)},
$S:z+0}
C.dpX.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a1((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+11}
C.dpW.prototype={
$2(d,e){var w=this.a
return J.vO(w.$1(d),w.$1(e))},
$S:z+12}
C.dje.prototype={
$1(d){return A.dL(d.b)},
$S:z+6}
C.djf.prototype={
$1(d){return A.dL(d.r)},
$S:z+6}
C.dj2.prototype={
$0(){return C.dc1(this.a)},
$S:z+13}
C.dnS.prototype={
$1(d){return d.toUpperCase()},
$S:6}
C.dql.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbx(w)}else w=!1
return w},
$S:z+1}
C.djt.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbx(w)}else w=!1
return w},
$S:z+1}
C.dfo.prototype={
$2(d,e){return new A.aX(J.a1(d),e,x.e1)},
$S:273}
C.djd.prototype={
aSN(d,e,a0){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a7(d).aQ(0,"chave, metadados").ah("user_id",g.a).cr(0,e,!1).cb(500).aT(0,B.i4),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dh(q,x.P),l=A.I(g),g=new A.b_(g,g.gD(g),l.i("b_<aP.E>")),l=l.i("aP.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.u(J.a1(j))
n=i==null?"":i
if(J.ap(n)===0)continue
J.bm(p,n)
m=C.dMa(J.w(o,"metadados"))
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
$3(d,e,f){return this.aSN(d,e,f)},
$S:2007}
C.djb.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.f(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a7("mapas_sugeridos").aQ(0,"chave, titulo, subtitulo, categoria, metadados").ah("ativo",!0).cr(0,"ordem",!0).cb(60).aT(0,B.i4),$async$$0)
case 6:r=a0
for(n=J.dh(r,x.P),m=A.I(n),n=new A.b_(n,n.gD(n),m.i("b_<aP.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("aP.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.u(J.a1(h))
p=g==null?"":g
if(J.ap(p)===0)continue
l.push(p)
o=A.D(j,i)
h=J.w(q,"titulo")
h=h==null?null:B.b.u(J.a1(h))
if(h==null)h=""
J.br(o,"label",h)
h=J.w(q,"categoria")
h=h==null?null:B.b.u(J.a1(h))
if(h==null)h=""
J.br(o,"categoria",h)
J.em(o,C.dMa(J.w(q,"metadados")))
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
C.djc.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a7("mapas_sobre").aQ(0,"titulo, descricao, quando_usar, cor, icone").ah("ativo",!0).cr(0,"ordem",!0).cb(20).aT(0,B.i4),$async$$0)
case 6:r=e
q=J.dh(r,x.P)
q=new A.a2(q,new C.dj9(),A.I(q).i("a2<aP.E,BQ>")).bH(0,new C.dja())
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
C.dj9.prototype={
$1(d){var w=J.O(d)
return new C.BQ(C.ds(w.h(d,"titulo")),C.ds(w.h(d,"descricao")),C.ds(w.h(d,"quando_usar")),C.ds(w.h(d,"cor")),C.ds(w.h(d,"icone")))},
$S:z+14}
C.dja.prototype={
$1(d){return d.a.length!==0},
$S:z+15}
C.dju.prototype={
$0(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a_A("","",2e4),$async$$0)
case 7:r=e
q=C.dyV(r)
if(J.ap(q)===0)$.dfH=null
w=8
return A.b(C.aTz(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.dfH=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+16}
C.djY.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbx(w)}return w},
$S:z+1}
C.djZ.prototype={
$1(d){return d.d},
$S:z+17}
C.dff.prototype={
$1(d){return A.c4(d,x.N,x.z)},
$S:53}
C.dfg.prototype={
$1(d){var w=C.dPl(d)
w=w==null?null:w.h(0,"item_key")
return J.x(w,this.a)},
$S:20}
C.dc6.prototype={
$1(d){var w=d.r
return w.gbx(w)},
$S:z+1}
C.dji.prototype={
$0(){var w=0,v=A.k(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aSW(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.dKK.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+18}
C.dh9.prototype={
$1(d){return new C.I2(this.a,null)},
$S:z+7}
C.bMz.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.d()
w=n.gA(0)
n=this.b
v=n?38:32
u=A.o(999)
t=A.a([new A.bO(0,B.at,B.j9.j(o.a.d?0.32:0.18),B.no,12)],x.V)
s=A.o(999)
o=n?16:12
r=A.c("Acessar",p,p,p,p,p,A.a5(p,p,D.cZ,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.a1,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.p(p,A.cM(s,new A.aH(B.w,p,B.Z,B.r,A.a([new A.y(new A.M(o,0,o,0),A.F(A.a([r,B.mq,A.ae(B.a0x,D.cZ,p,p,p,n?17:15)],q),B.j,p,B.d,B.H,0,p,p),p),A.b9(-12,A.lQ(0.32,A.p(p,p,B.h,p,p,new A.q(p,p,p,p,p,new A.aZ(B.ad,B.aL,B.S,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.W,p),B.h,p,p,new A.q(p,p,p,u,t,D.bD6,B.k),p,v,p,p,p,p,p,p)},
$S:400}
C.d7m.prototype={
$2(d,e){return A.dB(new C.d7l(this.a))},
$S:193}
C.d7l.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.c27[u].a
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
l=A.c(s,k,1,k,k,!1,new A.n(!0,l,k,k,k,k,p,B.J,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.d9(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.tz(A.duM(-0.06+n*0.12),B.w,!0,k,l,k),k))}return new A.aH(B.R,k,B.Z,B.r,i,k)},
$S:103}
C.cRp.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cR1.prototype={
$1(d){return B.E0},
$S:480}
C.cR2.prototype={
$1(d){return D.a91},
$S:z+20}
C.cR3.prototype={
$1(d){return D.E1},
$S:z+8}
C.cR4.prototype={
$1(d){return D.E1},
$S:z+8}
C.cR5.prototype={
$1(d){var w=J.O(d),v=A.B(w.h(d,0),x.m),u=v
J.em(u,w.h(d,1))
return u},
$S:z+21}
C.cR6.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.O(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.D(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.J)(q),++t){v=q[t]
J.br(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.J)(q),++t){u=q[t]
J.br(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.eiS(q)
w=r.go=!1
r.k3=(J.bK(r.d)?J.bK(r.e):w)?y.f:null},
$S:0}
C.cR7.prototype={
$0(){var w=this.a
w.go=!1
w.k3=y.f},
$S:0}
C.cR8.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.cR9.prototype={
$1(d){return D.uS},
$S:z+9}
C.cQY.prototype={
$0(){return this.a.k2=this.b.a},
$S:0}
C.cQZ.prototype={
$0(){return this.a.k2=!1},
$S:0}
C.cRq.prototype={
$1(d){return d.length!==0},
$S:2}
C.cR_.prototype={
$2(d,e){var w=J.a1(d),v=x.N,u=x.z
v=x.f.b(e)?J.cK(e,v,u):A.D(v,u)
return new A.aX(w,v,x.aw)},
$S:2008}
C.cR0.prototype={
$0(){var w=this,v=w.b,u=w.c,t=x.N,s=A.cw(u.a,t)
s.v(0,w.d)
s.v(0,w.e)
s=A.B(s,A.I(s).c)
v.w=s
s=A.cw(u.b,t)
s.v(0,w.f)
s=A.jl(s,60,A.I(s).c)
s=A.B(s,A.I(s).i("G.E"))
v.x=s
t=A.c8(u.c,t,x.P)
t.v(0,w.a.a)
v.Q=t
v.y=u.d
v.z=u.e},
$S:0}
C.cQN.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.S(v,new C.cQL(t),A.T(v).i("S<1>")))
t=w}else{w=u.w
v=A.T(w).i("S<1>")
t=A.B(new A.S(w,new C.cQM(t),v),v.i("G.E"))}u.w=t},
$S:0}
C.cQL.prototype={
$1(d){return d!==this.a},
$S:2}
C.cQM.prototype={
$1(d){return d!==this.a},
$S:2}
C.cRD.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.S(t,new C.cRC(v),A.T(t).i("S<1>")))
w.x=A.c5(u,0,A.cG(60,"count",x.S),x.N).bA(0)},
$S:0}
C.cRC.prototype={
$1(d){return d!==this.a},
$S:2}
C.cQy.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dx=v
w.dy=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fr=D.NW
w.fx=D.NX
if(u==="materias")v=D.uS
else{u=v.r
v=$.dw_.h(0,u.length!==0?u:v.a)
if(v==null)v=D.uS}w.fy=v
w.id=B.c.gac(v)
w.at="todos"},
$S:0}
C.cQz.prototype={
$0(){var w=this.b
w.fr=this.a.a
w.id=!1},
$S:0}
C.cQA.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cQB.prototype={
$1(d){return D.uS},
$S:z+9}
C.cQC.prototype={
$0(){var w=this.a
w.fy=this.b
w.id=!1},
$S:0}
C.cQD.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cQE.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
w.ay=""
v=v.c
w.fx=v
w.id=v.length===0},
$S:0}
C.cQF.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.ai(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bm(p,new A.v5(u,t,A.m(s==null?"":s),r,r,r,r,r))}q.fx=p
q.id=!1},
$S:0}
C.cQG.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cSa.prototype={
$0(){var w=this.a
w.dy=null
w.ay=""},
$S:0}
C.cSb.prototype={
$0(){var w=this.a
w.dx=null
w.ay=""},
$S:0}
C.cSc.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cRY.prototype={
$0(){return this.a.k1=!0},
$S:0}
C.cRZ.prototype={
$0(){var w=this.a,v=A.c8(w.f,x.N,x.m),u=this.b,t=u.d
J.br(v,t,u)
J.br(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.cS_.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cQH.prototype={
$1(d){return new C.I2(this.a,null)},
$S:z+7}
C.cRe.prototype={
$1(d){return d.a==="mapa_mental"},
$S:721}
C.cRf.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:721}
C.cRg.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aT(A.p(q,q,B.h,q,q,new A.q(B.f.j(0.18),q,q,A.o(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.K,A.F(A.a([D.b4k,A.aQ(q,q,q,q,B.N1,q,q,new C.cRd(d),q,q,q,q,q)],p),B.j,q,B.d,B.e,0,q,q),B.ak,o.atB(d,n,0,!0,m.k(0,n.a)),B.K,D.dUS,B.a0],p)
for(w=A.t_(r.d,0,x.dr),v=J.ai(w.a),w=w.b,u=new A.nx(v,w);u.t();){t=u.c
t=t>=0?new A.P(w+t,v.gC(v)):A.aB(A.dW())
s=t.b
B.c.v(n,A.a([o.atB(d,s,t.a+1,!1,m.k(0,s.a)),B.a0],p))}return A.cc(!0,A.p(q,A.dy(A.u(n,B.aE,q,B.d,B.e,0,B.i),q,B.D,q,q,q,q,!1,B.C),B.h,q,q,D.aG_,q,q,q,B.eC,B.xI,q,q,q),B.U,!1)},
$S:39}
C.cRd.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cQX.prototype={
$0(){A.ag(this.a,!1).aH(this.b.a)
return null},
$S:0}
C.cRJ.prototype={
$1(d){var w=null
return A.cc(!0,A.p(w,A.u(A.a([A.p(w,D.bij,B.h,w,w,new A.q(B.bR.j(0.16),w,A.a3(B.bR.j(0.4),1),w,w,w,B.ac),w,58,w,w,w,w,w,58),B.ak,D.dJM,B.M,D.dOW,B.bN,A.cj(B.aug,w,new C.cRI(d),A.bR(B.bR,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.H,0,B.i),B.h,w,w,D.aGo,w,w,w,B.eC,D.b1D,w,w,w),B.U,!1)},
$S:39}
C.cRI.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cS0.prototype={
$1(d){var w=null
return A.aT(new A.b8(D.Ua,d,w),w,w,w)},
$S:349}
C.cS1.prototype={
$0(){var w,v=this.a
if(v.go)v=D.cQm
else{w=v.k3
v=w!=null&&this.b.length===0?v.awn(w,v.gbum()):v.ayb(this.b)}return v},
$S:97}
C.cRK.prototype={
$1(d){return A.dL(d.x)===A.dL(this.a.a)},
$S:z+0}
C.cRL.prototype={
$0(){var w=this.a.a,v=A.dL(w)
return new C.iy("materia:"+A.a4(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.cRo.prototype={
$3(d,e,f){return D.aUb},
$S:69}
C.cQO.prototype={
$0(){return this.a.Bp("favoritos")},
$S:0}
C.cQP.prototype={
$0(){return this.a.Bp("recentes")},
$S:0}
C.cQQ.prototype={
$0(){return this.a.Bp("sugeridos")},
$S:0}
C.cQR.prototype={
$0(){return this.a.Bp("sobre")},
$S:0}
C.cQT.prototype={
$1(d){var w=this.a
return w.l(new C.cQS(w,d))},
$S:4}
C.cQS.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.cQU.prototype={
$0(){this.a.cC(0,B.ch)
this.b.$1("")},
$S:0}
C.cRN.prototype={
$2(d,e){return B.T},
$S:11}
C.cRM.prototype={
$2(d,e){return this.a.baP(this.b[e],e)},
$S:22}
C.cQW.prototype={
$0(){return this.a.uT(this.b)},
$S:0}
C.cQV.prototype={
$0(){var w=this.b
return this.a.ae0(w.a,w,w.b)},
$S:0}
C.cRj.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cr(t,B.bG)
t=t==null?w:t.gbZ()
return A.mW(w,B.D,new A.jQ(v,10,10,1,68*(t==null?B.aU:t).aP(0,10)/10),new C.cRi(u),11,w,w,B.cP,!0)},
$S:147}
C.cRi.prototype={
$2(d,e){var w,v,u=null,t=D.bHl[e],s=this.a,r=t.a,q=s.Zv(r).length,p=A.o(16),o=A.o(16),n=A.a3(B.f.j(0.1),1),m=A.ae(t.b,t.c,u,u,u,20),l=D.EU.h(0,r)
l.toString
l=A.du(B.ad,A.c(l,u,1,u,u,!1,D.dyA,u,u,u),B.h,B.b3)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aL(!1,B.B,!0,u,A.ar(!1,p,!0,A.p(u,A.F(A.a([m,B.ag,A.R(A.u(A.a([l,A.c(w,u,1,u,u,u,E.zW,u,u,u)],v),B.n,u,B.aj,B.e,0,B.i),1),A.ae(B.bZ,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.q(B.v,u,n,o,u,u,B.k),u,u,u,u,B.C4,u,u,u),u,!0,u,u,u,u,new A.K("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.cRh(s,t),u,u,u,u,u,u,u),B.h,B.G,0,u,u,u,u,u,B.N)},
$S:70}
C.cRh.prototype={
$0(){return this.a.VW(this.b)},
$S:0}
C.cQv.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cQw.prototype={
$1(d){var w=this
return new A.kL(new C.cQu(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:104}
C.cQu.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.aqf(new C.cQt(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.dOo(v,u.a)),!1,0.9,0.9,0.5)},
$S:2010}
C.cQt.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.a0,A.p(v,v,B.h,v,v,new A.q(B.f.j(0.28),v,v,A.o(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.y(D.b0O,A.F(A.a([new A.a0(42,42,A.ae(u.b,u.c,D.e5V,v,v,28),v),B.T,A.R(A.u(A.a([A.c(t,v,v,v,v,v,B.nA,v,v,v),A.c(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bw,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.aQ(v,v,v,v,B.eP,v,D.e7u,new C.cQp(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.y(D.b0Y,w.b.ae1(w.w,"Pesquisar em "+t+"...",new C.cQq(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.R(t===0?s.FZ("Nenhuma lei nesta categoria com esse termo."):A.fS(!0,v,e,new C.cQr(s,u),t,v,D.b0X,v,v,B.C,new C.cQs(),!1),1))
return A.u(r,B.j,v,B.d,B.e,0,B.i)},
$S:2011}
C.cQp.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cQq.prototype={
$1(d){return this.b.$1(new C.cQo(this.a,d))},
$S:4}
C.cQo.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cQs.prototype={
$2(d,e){return B.hl},
$S:11}
C.cQr.prototype={
$2(d,e){return this.a.btp(this.b[e],e)},
$S:22}
C.cRv.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ag(v,!1).aH(null)
w.uT(this.b)},
$S:0}
C.cRu.prototype={
$0(){var w=this.b
return this.a.ae0(w.a,w,w.b)},
$S:0}
C.cRr.prototype={
$0(){return this.a.uT(this.b)},
$S:0}
C.cRP.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.mW(o,B.D,new A.jQ(n>=1280?3:2,12,12,1,70),new C.cRO(p.a,w),v,o,o,B.cP,!0)}n=A.o(16)
w=A.a3(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.h7(1,1,o,o,B.f.j(0.1),o))
q.push(s.aA9(t[r],r))
B.c.v(u,q)}return A.p(o,A.aL(!1,B.B,!0,o,A.u(u,B.j,o,B.d,B.e,0,B.i),B.h,B.v,0,o,o,o,o,o,B.N),B.W,o,o,new A.q(B.v,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:2012}
C.cRO.prototype={
$2(d,e){var w=null
return A.aL(!1,B.B,!0,A.o(16),this.a.aA9(this.b[e],e),B.W,B.v,0,w,w,w,w,w,B.N)},
$S:70}
C.cRm.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.mW(null,B.D,new A.jQ(w,11,11,1,132),new C.cRl(this.a,v),v.length,null,null,B.cP,!0)},
$S:147}
C.cRl.prototype={
$2(d,e){return this.a.bbM(this.b[e],e)},
$S:22}
C.cRn.prototype={
$0(){var w=this.a
return w.l(new C.cRk(w))},
$S:0}
C.cRk.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.cRc.prototype={
$0(){return this.a.uT(this.b)},
$S:0}
C.cRb.prototype={
$0(){var w=this.b
return this.a.ae0(w.a,w,w.b)},
$S:0}
C.cS5.prototype={
$1(d){return d.a===B.c.gP(this.a)},
$S:z+0}
C.cS6.prototype={
$0(){return this.a},
$S:z+4}
C.cS7.prototype={
$1(d){return d.a===B.c.gan(this.a)},
$S:2013}
C.cS8.prototype={
$1(d){return A.dL(d.x)===A.dL(this.a.x)},
$S:z+0}
C.cS9.prototype={
$0(){return this.a},
$S:z+4}
C.cRF.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cRG.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.b
switch(q){case"favoritos":w="Favoritos"
break
case"recentes":w="Recentes"
break
case"sugeridos":w="Sugeridos"
break
default:w="Sobre"
break}v=A.a6(d,B.X,x.w).w
u=B.A.j(0.6)
t=B.bR.j(0.3)
s=x.p
w=A.p(r,A.F(A.a([A.aL(!1,B.B,!0,r,A.ar(!1,r,!0,D.do8,B.au,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cRE(d),r,r,r,r,r,r,r),B.h,u,0,r,r,new A.fa(0,new A.an(t,1,B.z,-1)),r,r,B.N),B.cc,A.c(w.toUpperCase(),r,r,r,r,r,D.dy_,r,r,r)],s),B.j,r,B.d,B.e,0,r,r),B.h,r,r,D.aFQ,r,r,r,r,D.b0i,r,r,r)
u=this.a
return A.cc(!0,A.p(r,A.u(A.a([w,A.R(A.dy(q==="sobre"?u.bGF():u.btA(q,d),r,B.D,r,D.b0k,r,r,!1,B.C),1)],s),B.j,r,B.d,B.e,0,B.i),B.h,r,r,D.aF1,r,v.a.b*0.92,r,B.eC,r,r,r,r),B.U,!1)},
$S:39}
C.cRE.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cRH.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cRa.prototype={
$0(){var w=0,v=A.k(x.H),u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aH(null)
w=2
return A.b(u.a.Lv(u.c),$async$$0)
case 2:return A.i(null,v)}})
return A.j($async$$0,v)},
$S:1}
C.cQx.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.cRW.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ao
break
case"verde":w=B.bS
break
case"violeta":w=B.cH
break
default:w=B.bR
break}return w},
$S:2014}
C.cRX.prototype={
$1(d){var w
switch(d){case"infografico":w=B.i8
break
case"fluxograma":w=B.hJ
break
case"diagrama":w=B.fV
break
default:w=B.fz
break}return w},
$S:2015}
C.cS4.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.a_(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.dy
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.u(A.a([q.ae1(q.ok,t,new C.cS3(q),q.ay),B.K],s),B.aE,r,B.d,B.e,0,B.i)
if(q.id)q=D.dom
else if(u&&q.dy==null)q=new A.d4(q.btE(w),r)
else if(u)q=new A.d4(q.btD(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.o(18)
v=A.a3(B.cp,1)
q=new A.d4(A.p(r,A.u(A.a([D.bdY,B.y,A.c(w.b,r,r,r,r,r,B.dw,r,r,r),B.eF,A.c(w.d,r,r,r,r,r,D.asF,r,r,r),B.y,D.dWg],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.q(B.v,r,v,q,r,r,B.k),r,r,r,r,B.e1,r,r,r),r)}else q=q.bGB(w,p)
return A.nr(r,B.r,r,B.D,B.bP,r,r,!1,r,r,B.C,A.a([new A.iC(new A.M(o,16,o,0),new A.d4(t,r),r),new A.iC(new A.M(o,0,o,0),q,r),D.dop],s))},
$S:2016}
C.cS3.prototype={
$1(d){var w=this.a
return w.l(new C.cS2(w,d))},
$S:4}
C.cS2.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.cRB.prototype={
$2(d,e){return B.b.ae(d.b.a,e.b.a)},
$S:2017}
C.cRz.prototype={
$0(){return this.a.LC(this.b)},
$S:0}
C.cRy.prototype={
$0(){var w=this,v=w.d.a
return w.a.buj(w.b,w.c,v,v)},
$S:0}
C.cRA.prototype={
$3(d,e,f){return A.hm(f,new A.r(72*(1-e),0))},
$S:217}
C.cRw.prototype={
$0(){var w=this,v=w.d.b
return w.a.bul(w.b,w.c,v,v,w.e.a)},
$S:0}
C.cRx.prototype={
$0(){var w=this
return w.a.aFC(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.cQI.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bR:B.G,s=A.o(999),r=A.o(999),q=A.ae(e,u?B.f:B.a_,w,w,w,16),p=A.c(f,w,1,w,w,w,A.a5(w,w,u?B.f:B.a_,w,w,w,w,w,w,w,w,13,w,w,B.J,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.o(999),m=A.AJ(g)
return A.R(A.bv(w,!0,w,A.aL(!1,B.B,!0,s,A.ar(!1,r,!0,A.p(B.w,A.du(B.w,A.F(A.a([q,B.aS,p,B.aS,A.p(w,A.c(m,w,w,w,w,w,A.a5(w,w,u?B.f:B.a_,w,w,w,w,w,w,w,w,11,w,w,B.a1,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.q(o,w,w,n,w,w,B.k),w,w,w,w,D.b2p,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w),B.h,B.b3),B.h,w,B.wr,w,w,w,w,w,B.L7,w,w,w),w,!0,w,w,w,w,new A.K("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.cQK(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.N),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a9,w),1)},
$S:2018}
C.cQK.prototype={
$0(){var w=this.a
return w.l(new C.cQJ(w,this.b))},
$S:0}
C.cQJ.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.cRR.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:A.dL("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+5}
C.cRS.prototype={
$1(d){return B.c.k(this.a.w,C.am1(this.b,d.b,"artigo"))},
$S:z+5}
C.cRT.prototype={
$1(d){return B.b.u(d.c).length!==0},
$S:z+5}
C.cRU.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gan(t)
r=t.length
q=r>1?B.c.a4(B.c.dP(t,0,r-1)," \u203a "):""
r=B.bR.j(0.16)
p=A.o(10)
p=A.p(j,D.bjy,B.h,j,j,new A.q(r,j,A.a3(B.bR.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.c(q,j,j,j,j,j,B.kj,j,j,j))
o.push(A.c(s,j,j,j,j,j,D.dyU,j,j,j))
o=A.R(A.u(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.o(999)
l=A.a3(B.cp,1)
return new A.y(D.b25,A.F(A.a([p,B.ag,o,B.O,A.p(j,A.c(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,D.dui,j,j,j),B.h,j,j,new A.q(n,j,l,m,j,j,B.k),j,j,j,j,B.hc,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.K("mapas-capitulo-"+v,x.O))}return new A.y(D.aZP,k.b.bup(k.e,g,k.a.a,k.f),j)},
$S:22}
C.cRV.prototype={
$0(){var w=this.a
return w.l(new C.cRQ(w))},
$S:0}
C.cRQ.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.cRs.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.buk(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.cRt.prototype={
$0(){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.djA(t.d.a),$async$$0)
case 5:s=e
r=A.Q("\\s+",!0,!1,!1,!1)
q=B.b.u(A.a4(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Y(q,0,B.m.a_(r,0,1800))
w=6
return A.b(s.bGG(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.i(u,v)}})
return A.j($async$$0,v)},
$S:1}
C.daj.prototype={
$1(d){return d.a===this.a.r},
$S:z+10}
C.dan.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.dao.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dap.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.daq.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.da0.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dac.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dae.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dad.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:53}
C.dam.prototype={
$1(d){return d.length!==0},
$S:2}
C.dal.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dM(d),w=w.gR(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.f9(t)
if(s.q(t,"aprofundamento")||s.q(t,"aprofundado")||s.q(t,"narrar")||s.q(t,"palavra_chave")||s.q(t,"resumo")||s.q(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.u(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.m(t)
u=B.b.u(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.ai(d);w.t();)this.$1(w.gC(w))},
$S:17}
C.dai.prototype={
$0(){this.a.LP()
return null},
$S:0}
C.daf.prototype={
$0(){var w=this.a
w.xv(w.gaeP()-1)
return null},
$S:0}
C.dag.prototype={
$0(){var w=this.a
w.xv(w.gaeP()+1)
return null},
$S:0}
C.dah.prototype={
$0(){this.a.Pa()
return null},
$S:0}
C.dar.prototype={
$0(){this.a.N2(this.b)
return null},
$S:0}
C.das.prototype={
$0(){var w=$.rw(),v=this.a,u=v.aGx()
return w.hu(0,A.tq(null,null,C.aTP(v.gem()),u))},
$S:0}
C.dat.prototype={
$0(){return this.a.NC(this.b,this.c.a[0])},
$S:0}
C.dau.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.dav.prototype={
$0(){this.a.N2(this.b)
return null},
$S:0}
C.dab.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.y)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.T)
o=t+q
p.push(new A.aM(1,B.P,o<w?u.$2(d,o):B.bh,n))
B.c.v(r,p)}s.push(new A.ny(new A.aW(B.F,B.d,B.e,B.aE,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.u(l,B.aE,n,B.d,B.e,0,B.i)},
$S:197}
C.da6.prototype={
$1(d){var w,v=this.a,u=v.gem(),t=C.aTP(v.gem()),s=v.ut("ramos"),r=C.ds(v.gem().r.h(0,"personagem")),q=C.ds(v.gem().r.h(0,"selo")),p=v.gaeK()&&v.r!==-2?v.r:null,o=v.f
switch(v.gem().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.aeb(u.f,t,this.b,s,r,q,new C.da7(v),w,d,p,o,null)},
$S:349}
C.da7.prototype={
$2(d,e){var w=this.a,v=J.O(e)
return w.abu(d,C.ds(v.h(e,"titulo")),w.aGz(v.h(e,"itens")),C.ds(v.h(e,"nota")),D.cQ,C.QC(e),C.doX(e))},
$S:2019}
C.da3.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=C.ds(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.da4.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aya(w,new C.da2(u,v,this.c),v.length)},
$S:222}
C.da2.prototype={
$2(d,e){var w=this.b
return this.a.bbL(d,e+1,C.ds(J.w(w[e],"titulo")),C.ds(J.w(w[e],"texto")),this.c,C.ds(J.w(w[e],"destaque")))},
$S:22}
C.da5.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bur(d,e+1,C.ds(J.w(v[e],"titulo")),w.aGz(J.w(v[e],"itens")),C.ds(J.w(v[e],"nota")),this.c)},
$S:22}
C.daa.prototype={
$3(d,e,f){return A.f1(A.hm(f,new A.r(0,16*(1-e))),null,e)},
$S:110}
C.dak.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.abu(w.b,v,u,w.e,w.f,C.QC(A.Z(["titulo",v,"itens",u],t,s)),C.doX(A.Z(["titulo",v,"itens",u],t,s)))},
$S:0}
C.da9.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.a6(d,B.X,x.w).w,q=x.p,p=A.F(A.a([B.mp,A.R(A.aT(A.p(s,s,B.h,s,s,new A.q(D.cZ.j(0.25),s,s,A.o(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),A.wh(B.ls,B.hg,D.e63,new C.da8(d),A.fk(s,D.cZ,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.c(n,s,s,s,s,s,D.dHb,s,s,s),B.M],q))
o.push(A.c(t.b,s,s,s,s,s,D.dDC,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.c(n,s,s,s,s,s,D.dGm,s,s,s)],q))
o.push(B.K)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.J)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aW(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.y(B.jk,A.p(s,s,B.h,s,s,new A.q(D.cQ,s,s,s,s,s,B.ac),s,7,s,s,s,s,s,7),s),B.rw,new A.aM(1,B.P,A.c(u,s,s,s,s,s,D.dwZ,s,s,s),s)],q),s),B.a0],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.aYN,B.ap,A.c(n,s,s,s,s,s,D.dH1,s,s,s)],q))
return A.cc(!0,A.p(s,new A.b8(new A.aA(0,1/0,0,r.a.b*0.88),A.u(A.a([p,B.a0,new A.bL(1,B.am,A.dy(A.u(o,B.aE,s,B.d,B.e,0,B.i),s,B.D,s,s,s,s,!1,B.C),s)],q),B.aE,s,B.d,B.H,0,B.i),s),B.h,s,s,D.aGN,s,s,s,B.eC,D.b1B,s,s,s),B.U,!1)},
$S:39}
C.da8.prototype={
$0(){return A.ag(this.a,!1).cn()},
$S:0}
C.da1.prototype={
$0(){var w=this
return w.a.bg6(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0}
C.c7E.prototype={
$1(d){return d.length!==0},
$S:2}
C.c7H.prototype={
$2(d,e){var w=null
return A.F(A.a([A.ae(d,D.cQ,w,w,w,15),B.mq,A.c(e,w,1,w,w,!1,D.dwS,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w)},
$S:289}
C.c7G.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c7F.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c7D.prototype={
$3(d,e,f){return A.f1(A.hm(f,new A.r(0,16*(1-e))),null,e)},
$S:110}
C.c7I.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gP(w)
u=b8?30:18
t=b8?30:18
s=A.o(6)
r=this.a
s=A.du(B.ad,A.p(b5,A.c(r.y,b5,1,b5,b5,!1,A.a5(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.J,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.q(D.cZ,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.eM,b5,b5,b5),B.h,B.b3)
q=B.l.a_(b7-(b8?60:36),120,1e4)
p=A.o(12)
if(v.length>42)o=A.c(v,b5,b5,b5,b5,b5,A.a5(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.a1,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.du(B.ad,A.c(v,b5,1,b5,b5,!1,A.a5(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.a1,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.b3)
n=x.p
p=A.a([A.p(b5,o,B.h,b5,new A.aA(0,q,0,1/0),new A.q(D.cQ,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,B.Zd,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.eF,new A.y(B.Ce,A.c(A.c5(w,1,b5,A.T(w).c).a4(0," \xb7 "),b5,b5,b5,b5,b5,D.dGM,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bk0)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.cQ:D.cZ
j.push(A.c(i,b5,b5,b5,b5,b5,new A.n(!0,h,b5,b5,b5,b5,12.5,B.J,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.y(B.Ce,A.bv(b5,b5,b5,A.cm(B.aB,m,B.hW,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a9,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.o(24)
m=A.a3(D.cQ.j(0.34),1.2)
l=A.a([new A.bO(0,B.at,D.cZ.j(0.16),B.fE,26)],x.V)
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
if(C.dqd(w)!=null){h=C.dqd(w)
h.toString
h=A.a4a(B.w,960,A.p(B.w,D.a1j,B.h,b5,b5,b5,b5,b5,D.avK,b5,b5,b5,b5,b5),B.jl,B.cz,D.e5e,b5,h)}else h=A.p(B.w,D.a1j,B.h,b5,b5,b5,b5,b5,D.avK,b5,b5,b5,b5,b5)
h=A.cM(i,new A.is(1.3333333333333333,new A.fn(B.f,!0,h,b5),b5),B.W,b5)
i=A.o(999)
g=A.a3(D.cZ,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.aif.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bN,new A.bZ(B.w,b5,b5,new A.b8(new A.aA(0,q,0,1/0),A.p(b5,A.bv(b5,b5,b5,A.u(A.a([h,new A.y(B.ZJ,A.F(A.a([D.biB,B.mr,D.b3J,B.ag,A.p(B.w,A.c(w,b5,b5,b5,b5,b5,D.asQ,b5,b5,b5),B.h,b5,D.aEK,new A.q(B.j9,b5,g,i,b5,b5,B.k),b5,b5,D.e31,b5,D.b2r,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.aE,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a9,b5),B.h,b5,b5,new A.q(B.f,b5,m,o,l,b5,B.k),b5,b5,D.e2p,b5,B.dp,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bZ(B.ad,b5,b5,s,b5),B.bN,A.u(p,B.aE,b5,B.d,B.e,0,B.i),B.cV],n)
s=r.z
q=s instanceof A.a0
if(q){p=r.f
B.c.v(w,A.a([r.bDn(p.length,C.eq8(A.Z(["ramos",p],x.N,x.z))),B.bN],n))}if(!q)w.push(s)
else{s=A.b9(14,A.ex(b5,b5,b5,new C.aFc(b5),B.aX),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aG)
a0=k+1
a1=new A.aH(B.R,b5,B.Z,B.h,A.a([new A.y(B.ZB,r.bhz(m,k,r.buq(m,k)),b5),new A.d9(0,8,b5,b5,b5,b5,new A.aW(B.F,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.p(B.w,A.c(""+a0,b5,b5,b5,b5,b5,D.asQ,b5,b5,b5),B.h,b5,b5,B.tl,b5,22,b5,b5,b5,b5,b5,22),new A.yk(new C.aNt(b5),b5,B.aq9,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.a6(m,B.aV,o).w.ax
if(a3)a1=new A.a48(new A.KK(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a7:B.xz
a5=a3?0.34:1
a6=a4?B.a7:B.lQ
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a7:B.lQ
b0=a3?B.kt:B.G
b1=new A.ak(16,16)
if(a2){b2=new A.an(D.aQ4,3,B.z,-1)
b3=new A.bd(b2,b2,b2,b2)}else b3=b5
b4=a2?D.bGF:b5
a7.push(new A.d9(0,0,0,0,b5,b5,new A.ea(!0,A.iq(b5,b5,b5,B.aO,new A.q(b0,b5,b3,new A.ax(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.K(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hP(new A.R4(new A.R3(new A.aH(B.R,b5,B.Z,B.h,a7,b5),a5,B.aP,a6,b5,b5),g,B.ad,B.aP,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aH(B.R,b5,B.Z,B.r,A.a([s,A.u(q,B.aE,b5,B.d,B.e,0,B.i)],n),b5))}return A.p(b5,A.u(w,B.aE,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aFW,b5,b5,D.e7W,b5,new A.M(u,20,t,24),b5,b5,1/0)},
$S:220}
C.bTe.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.o(12),t=this.a
return A.u(A.a([A.aT(A.p(w,A.c(t.c,w,w,w,w,w,D.dxJ,B.I,w,w),B.h,w,D.aE5,new A.q(D.cQ,w,w,u,w,w,B.k),w,w,w,w,B.i5,w,w,w),w,w,w),new A.a0(w,46,A.ex(w,w,w,new C.aQB(t.e,v,w),B.aX),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.aE,w,B.d,B.e,0,B.i)},
$S:197}
C.d9i.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.ai(0,d).gef()
if(n===0)return
w=e.ai(0,d).fk(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bD(new A.r(s+u*p,r+t*p),new A.r(s+u*o,r+t*o),q)
p+=9}},
$S:2020}
C.bZo.prototype={
$1(d){var w=this.a,v=$.aK.aI$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.ow(x.w)
w=w==null?null:w.w.ax
A.wX(v,0.06,B.l6,B.lN,w===!0?B.a7:B.xz)},
$S:5}
C.bZp.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.bZq.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.bZt.prototype={
$2(d,e){var w=x.dJ
return new A.e6(e,!1,A.i1(d,new A.b3(e,new A.bj(D.cOe,B.L,w),w.i("b3<bq.T>")),null,!0),null)},
$S:91}
C.bZr.prototype={
$0(){return this.a.aAy(!0)},
$S:0}
C.bZs.prototype={
$0(){return this.a.aAy(!1)},
$S:0};(function aliases(){var w=C.ajS.prototype
w.b08=w.p
w=C.ala.prototype
w.b1A=w.p
w=C.alg.prototype
w.b1L=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a.installInstanceTearOff,s=a._instance_1u
w(C,"emq","Qo",2)
w(C,"emp","dwk",23)
w(C,"emr","egu",2)
w(C,"dyd","ds",2)
w(C,"dP6","e7z",24)
v(C,"ems",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dlw"],25,0)
var r
u(r=C.aig.prototype,"gbum","GB",19)
u(r,"gaAz","bus",3)
t(C.ajx.prototype,"gblg",0,0,function(){return{colunas:B.V9,construir:B.V9,total:B.V9}},["$3$colunas$construir$total"],["aya"],22,0,0)
s(C.aeb.prototype,"gbJ_","a1o",2)
u(r=C.acW.prototype,"gbL8","bL9",3)
u(r,"gbBH","bBI",3)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.iY,[C.deA,C.dgo,C.dhE,C.dhF,C.dhG,C.dhH,C.dhI,C.dhJ,C.dhK,C.dhL,C.dhM,C.dd4,C.dn9,C.dna,C.dnb,C.dnc,C.djH,C.dfy,C.dfx,C.dmy,C.dmF,C.dmA,C.dmB,C.dmD,C.dmE,C.dmC,C.dmz,C.dlu,C.dlv,C.ddK,C.ddA,C.ddB,C.ddu,C.ddC,C.ddI,C.ddF,C.ddt,C.ddr,C.ddG,C.ddH,C.ddz,C.ddE,C.ddD,C.ddp,C.ddv,C.ddn,C.ddq,C.ddJ,C.ddx,C.ddy,C.ddo,C.ddw,C.doY,C.diX,C.diY,C.dnD,C.dp1,C.dp2,C.di3,C.di4,C.dkI,C.dpX,C.dje,C.djf,C.dnS,C.dql,C.djt,C.djd,C.dj9,C.dja,C.djY,C.djZ,C.dff,C.dfg,C.dc6,C.dh9,C.cRp,C.cR1,C.cR2,C.cR3,C.cR4,C.cR5,C.cR8,C.cR9,C.cRq,C.cQL,C.cQM,C.cRC,C.cQB,C.cQH,C.cRe,C.cRf,C.cRg,C.cRJ,C.cS0,C.cRK,C.cRo,C.cQT,C.cQw,C.cQq,C.cS5,C.cS7,C.cS8,C.cRG,C.cQx,C.cRW,C.cRX,C.cS3,C.cRA,C.cQI,C.cRR,C.cRS,C.cRT,C.daj,C.dan,C.dad,C.dam,C.dal,C.da6,C.da3,C.daa,C.da9,C.c7E,C.c7D,C.bZo])
v(A.a_,[C.ET,C.atZ,C.iy,C.qn,C.i5,C.BQ,C.a3J,C.yF])
v(A.lA,[C.dfY,C.d8U,C.dpW,C.dfo,C.bMz,C.d7m,C.d7l,C.cR_,C.cRN,C.cRM,C.cRj,C.cRi,C.cQu,C.cQt,C.cQs,C.cQr,C.cRP,C.cRO,C.cRm,C.cRl,C.cS4,C.cRB,C.cRU,C.dab,C.da7,C.da4,C.da2,C.da5,C.c7H,C.c7I,C.bTe,C.d9i,C.bZt])
v(A.ah,[C.ao0,C.YB,C.aeb,C.aEi])
v(A.jF,[C.dds,C.dhO,C.dhN,C.dj2,C.djb,C.djc,C.dju,C.dji,C.cR6,C.cR7,C.cQY,C.cQZ,C.cR0,C.cQN,C.cRD,C.cQy,C.cQz,C.cQA,C.cQC,C.cQD,C.cQE,C.cQF,C.cQG,C.cSa,C.cSb,C.cSc,C.cRY,C.cRZ,C.cS_,C.cRd,C.cQX,C.cRI,C.cS1,C.cRL,C.cQO,C.cQP,C.cQQ,C.cQR,C.cQS,C.cQU,C.cQW,C.cQV,C.cRh,C.cQv,C.cQp,C.cQo,C.cRv,C.cRu,C.cRr,C.cRn,C.cRk,C.cRc,C.cRb,C.cS6,C.cS9,C.cRF,C.cRE,C.cRH,C.cRa,C.cS2,C.cRz,C.cRy,C.cRw,C.cRx,C.cQK,C.cQJ,C.cRV,C.cRQ,C.cRs,C.cRt,C.dao,C.dap,C.daq,C.da0,C.dac,C.dae,C.dai,C.daf,C.dag,C.dah,C.dar,C.das,C.dat,C.dau,C.dav,C.dak,C.da8,C.da1,C.c7G,C.c7F,C.bZp,C.bZq,C.bZr,C.bZs])
v(A.a9,[C.WO,C.aaO,C.aiM,C.HB,C.I2,C.acV])
v(A.ab,[C.alg,C.ajS,C.ala,C.aig,C.ajx,C.acW])
u(C.aQ9,C.alg)
v(A.Kt,[C.aIU,C.aFc,C.aNt,C.aQB])
u(C.aC9,C.ajS)
u(C.aPA,C.ala)
u(C.aMe,A.f7)
u(C.awU,C.aMe)
u(C.ayE,A.jg)
u(C.aNP,A.qT)
w(C.ajS,A.dY)
w(C.ala,A.dY)
w(C.alg,A.dY)
w(C.aMe,A.bs)})()
A.k4(b.typeUniverse,JSON.parse('{"ao0":{"ah":[],"l":[]},"WO":{"a9":[],"l":[]},"aaO":{"a9":[],"l":[]},"aiM":{"a9":[],"l":[]},"I2":{"a9":[],"l":[]},"acV":{"a9":[],"l":[]},"aQ9":{"ab":["WO"]},"aIU":{"b1":[]},"yF":{"bo":[]},"aC9":{"ab":["aaO"]},"aPA":{"ab":["aiM"]},"HB":{"a9":[],"l":[]},"aig":{"ab":["HB"]},"YB":{"ah":[],"l":[]},"ajx":{"ab":["I2"]},"aeb":{"ah":[],"l":[]},"aFc":{"b1":[]},"aNt":{"b1":[]},"aEi":{"ah":[],"l":[]},"aQB":{"b1":[]},"acW":{"ab":["acV"]},"awU":{"f7":[],"bs":["f7","n7"],"as":[],"bT":[],"bs.1":"n7","bs.0":"f7"},"ayE":{"jg":[],"bS":[],"l":[]},"aNP":{"dq":[],"dk":[],"E":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.ao
return{l:w("X<e,e>"),M:w("cf<e>"),D:w("Bp"),x:w("pb"),h:w("dk"),d:w("a3J"),E:w("jI<ab<a9>>"),L:w("iy"),I:w("H<qn>"),gF:w("H<ET>"),V:w("H<bO>"),W:w("H<A>"),cY:w("H<ac<L<i5>>>"),G:w("H<ac<a_?>>"),fG:w("H<ac<~>>"),o:w("H<jI<ab<a9>>>"),R:w("H<jL>"),A:w("H<iy>"),F:w("H<BQ>"),ef:w("H<L<+(e,v,C,V)>>"),t:w("H<a8<e,@>>"),gr:w("H<hH>"),J:w("H<+(e,e)>"),ek:w("H<+(v,e)>"),ar:w("H<+(v,v5)>"),gP:w("H<+(v,pY)>"),u:w("H<+(e?,qn?)>"),cA:w("H<+(e,v,C,V)>"),dP:w("H<+(e,v,C,v)>"),T:w("H<+(e,e,e,A,aa)>"),hc:w("H<+altura,coluna,pagina,x,yTopo(V,v,v,V,V)>"),fP:w("H<la>"),g5:w("H<eO>"),s:w("H<e>"),fA:w("H<eg>"),Z:w("H<v5>"),_:w("H<pY>"),B:w("H<i5>"),p:w("H<l>"),fH:w("H<tF>"),f7:w("H<C>"),n:w("H<V>"),X:w("H<v>"),d4:w("H<e?>"),C:w("c6<ab<a9>>"),fj:w("L<lt>"),Q:w("L<qn>"),a:w("L<iy>"),fO:w("L<a8<e,@>>"),dy:w("L<e>"),v:w("L<i5>"),j:w("L<@>"),e1:w("aX<e,@>"),aw:w("aX<e,a8<e,@>>"),dr:w("aX<e,+(e,e,A,aa)>"),P:w("a8<e,@>"),f:w("a8<@,@>"),b:w("a8<e,a8<e,@>>"),e:w("a2<e,e>"),cM:w("a2<v,e>"),bY:w("a2<+(v,e),e>"),w:w("j2"),c:w("c0"),K:w("a_"),fu:w("f7"),r:w("zo"),y:w("n7"),g:w("x_"),N:w("e"),dJ:w("bj<r>"),Y:w("bj<V>"),O:w("K<e>"),ac:w("K<v>"),m:w("i5"),cc:w("S<e>"),cb:w("S<i5>"),eJ:w("ei<e>"),q:w("q9"),cJ:w("C"),i:w("V"),z:w("@"),S:w("v"),cK:w("a_?"),k:w("f7?(f7)"),dk:w("e?"),U:w("i5?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Ty=new A.fe(0.5,0)
D.axR=new A.jC(B.j9,A.ao("jC<A>"))
D.axS=new A.jC(B.j9,A.ao("jC<A?>"))
D.aCY=new A.ax(B.av,B.dW,B.dW,B.dW)
D.aD9=new A.ax(B.av,B.av,B.p4,B.p4)
D.aDb=new A.ax(B.j_,B.j_,B.av,B.av)
D.U_=new A.an(B.iv,1,B.z,-1)
D.cQ=new A.A(1,0,0.3568627450980392,1,B.p)
D.aDy=new A.an(D.cQ,1.4,B.z,-1)
D.cZ=new A.A(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aDA=new A.an(D.cZ,1.4,B.z,-1)
D.Ip=new A.aA(26,26,36,36)
D.aE5=new A.aA(0,340,0,1/0)
D.aE6=new A.aA(36,36,36,36)
D.Ua=new A.aA(0,1400,0,1/0)
D.aEs=new A.aA(0,360,0,1/0)
D.aEK=new A.aA(30,1/0,30,1/0)
D.aQf=new A.A(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aET=new A.q(D.aQf,null,null,B.ew,null,null,B.k)
D.aF1=new A.q(B.VX,null,B.pG,B.tf,null,null,B.k)
D.aSk=new A.A(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aFQ=new A.q(D.aSk,null,B.In,B.tf,null,null,B.k)
D.aFW=new A.q(B.f,null,null,null,null,null,B.k)
D.aG_=new A.q(B.v,null,B.pG,B.jB,null,null,B.k)
D.Ux=new A.q(B.bR,null,null,null,null,null,B.ac)
D.ao2=new A.ak(30,30)
D.aD5=new A.ax(D.ao2,D.ao2,B.av,B.av)
D.aGo=new A.q(B.v,null,B.pG,D.aD5,null,null,B.k)
D.aDz=new A.an(D.cQ,2,B.z,-1)
D.aDX=new A.bd(D.aDz,B.x,B.x,B.x)
D.aGN=new A.q(B.f,null,D.aDX,B.jB,null,null,B.k)
D.aOq=new A.A(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aOD=new A.A(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aON=new A.A(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aPb=new A.A(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aPr=new A.A(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aPS=new A.A(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aQ4=new A.A(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aQd=new A.A(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aQG=new A.A(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.Wu=new A.A(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aRb=new A.A(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aRj=new A.A(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aRB=new A.A(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aSe=new A.A(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aTb=new A.A(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aTz=new A.A(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aPl=new A.A(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aUb=new A.fn(D.aPl,!0,null,null)
D.aNu=new A.hi(3,null,null,null,null,B.bR,null,null,null,null)
D.dnE=new A.a0(62,62,D.aNu,null)
D.eeh=new C.YB("Analisando legisla\xe7\xe3o e doutrina...",null)
D.eeg=new C.YB("Estruturando t\xf3picos e conex\xf5es...",null)
D.eei=new C.YB("Renderizando material visual...",null)
D.bWd=w([D.dnE,B.bN,D.eeh,D.eeg,D.eei],x.p)
D.aUW=new A.e4(B.C,B.d,B.H,B.j,null,B.i,null,0,D.bWd,null)
D.aTE=new A.A(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.aYN=new A.h7(null,null,null,null,D.aTE,null)
D.aZ3=new A.b7(16e6)
D.aZ5=new A.b7(175e4)
D.aZv=new A.b7(68e4)
D.aZy=new A.b7(76e5)
D.aZP=new A.M(0,0,0,9)
D.b__=new A.M(0,17,0,17)
D.b_s=new A.M(11,11,11,11)
D.b_S=new A.M(14,8,14,12)
D.b_U=new A.M(15,14,15,14)
D.b0a=new A.M(16,13,16,13)
D.b0i=new A.M(16,18,16,14)
D.b0k=new A.M(16,18,16,40)
D.b0O=new A.M(18,14,10,6)
D.b0S=new A.M(18,16,10,16)
D.b0X=new A.M(18,4,18,32)
D.b0Y=new A.M(18,6,18,10)
D.b1B=new A.M(22,10,22,26)
D.b1D=new A.M(22,14,22,26)
D.b25=new A.M(2,14,2,10)
D.b27=new A.M(2,7,2,7)
D.b2p=new A.M(7,2,7,2)
D.b2r=new A.M(7,5,7,5)
D.b2s=new A.M(7,7,7,7)
D.b2D=new A.M(8,9,8,9)
D.dEe=new A.n(!0,D.cZ,null,null,null,null,12.5,B.E,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dIR=new A.z("Cena ilustrativa do mapa",null,D.dEe,null,null,null,null,null,null,null,null)
D.b3J=new A.aM(1,B.P,D.dIR,null)
D.dRv=new A.z("Mapas, em segundos",null,B.GP,null,null,null,B.u,null,2,null,null)
D.dQG=new A.z("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,B.H_,null,null,null,B.u,null,2,null,null)
D.cg1=w([D.dRv,B.aI,D.dQG],x.p)
D.aUH=new A.e4(B.C,B.d,B.e,B.n,null,B.i,null,0,D.cg1,null)
D.b3K=new A.aM(1,B.P,D.aUH,null)
D.dEy=new A.n(!0,B.dC,null,"PlayfairDisplay",null,null,12,null,B.bj,null,null,null,1.25,null,null,null,null,null,null,null,null,null,B.Nj,null,null,null)
D.dSS=new A.z("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.dEy,null,null,null,null,null,null,null,null)
D.b3S=new A.aM(1,B.P,D.dSS,null)
D.dL6=new A.z("Escolha o Formato Visual",null,B.rR,null,null,null,null,null,null,null,null)
D.b4k=new A.aM(1,B.P,D.dL6,null)
D.a92=w([],x.F)
D.b9E=new C.a3J(B.t,B.t,B.v5,B.t,D.a92)
D.b9F=new C.yF("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.b9G=new C.yF("A fun\xe7\xe3o respondeu sem o mapa.")
D.b9H=new C.yF("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.b9I=new C.yF("Entre na sua conta para gerar este mapa.")
D.baF=new A.aa(58245,"MaterialIcons",!0)
D.a0Q=new A.U(B.bZ,18,D.cQ,null,null,null)
D.bdY=new A.U(B.cq,34,B.dB,null,null,null)
D.bbz=new A.aa(61585,"MaterialIcons",!1)
D.beN=new A.U(D.bbz,26,B.a_,null,null,null)
D.bfi=new A.U(B.fz,27,B.dB,null,null,null)
D.aP1=new A.A(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a1j=new A.U(B.lX,44,D.aP1,null,null,null)
D.bcO=new A.aa(983516,"MaterialIcons",!1)
D.bhz=new A.U(D.bcO,20,null,null,null,null)
D.bij=new A.U(B.i9,29,B.dB,null,null,null)
D.biB=new A.U(B.lX,17,D.cQ,null,null,null)
D.biJ=new A.U(B.hJ,18,B.o2,null,null,null)
D.bj3=new A.U(B.k2,20,null,null,null,null)
D.bc8=new A.aa(62218,"MaterialIcons",!1)
D.bjh=new A.U(D.bc8,null,null,null,null,null)
D.bjy=new A.U(B.bb,18,B.dB,null,null,null)
D.bco=new A.aa(62575,"MaterialIcons",!0)
D.bjB=new A.U(D.bco,18,null,null,null,null)
D.bjP=new A.U(B.a0E,20,null,null,null,null)
D.bk0=new A.U(B.bZ,15,D.cQ,null,null,null)
D.bl2=new A.U(B.a0F,20,null,null,null,null)
D.aOO=new A.A(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.c0F=w([D.aOO,B.j9],x.W)
D.bD6=new A.aZ(B.b1,B.b9,B.S,D.c0F,null,null)
D.aTj=new A.A(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aRz=new A.A(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.bUs=w([D.aTj,D.aRz],x.W)
D.bDb=new A.aZ(B.b1,B.b9,B.S,D.bUs,null,null)
D.cjj=w([B.dB,B.B4,B.Jv],x.W)
D.bEp=new A.aZ(B.aW,B.b7,B.S,D.cjj,null,null)
D.aP0=new A.A(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aHM=new A.bO(0,B.at,D.aP0,B.h1,20)
D.bGF=w([D.aHM],x.V)
D.dd4=new A.aJ("constituicoes",B.eD,B.an)
D.dc9=new A.aJ("codigos",B.k1,B.df)
D.dcn=new A.aJ("estatutos",B.bU,B.ao)
D.dcq=new A.aJ("leis_penais",B.dR,B.cv)
D.daX=new A.aJ("sumulas",B.cS,B.cH)
D.dbj=new A.aJ("oab",B.cR,B.hz)
D.ddj=new A.aJ("ordinarias",B.hK,B.lG)
D.dcB=new A.aJ("complementares",B.d7,B.fw)
D.dcU=new A.aJ("decretos",B.a00,B.jI)
D.daK=new A.aJ("decretos_leis",B.kM,B.ey)
D.daA=new A.aJ("leis_especiais",B.ds,B.cj)
D.bHl=w([D.dd4,D.dc9,D.dcn,D.dcq,D.daX,D.dbj,D.ddj,D.dcB,D.dcU,D.daK,D.daA],A.ao("H<+(e,aa,A)>"))
D.des=new A.e_(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bR,B.fz])
D.dez=new A.e_(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ao,B.i8])
D.deD=new A.e_(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bS,B.hJ])
D.deW=new A.e_(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cH,B.fV])
D.bRr=w([D.des,D.dez,D.deD,D.deW],x.T)
D.DK=w([B.bR,B.de,B.ao,B.bS,B.hz,B.jI,B.ey,B.cH],x.W)
D.d7z=new A.P("Direito Penal","Crime, pena, tipicidade")
D.d6c=new A.P("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.d4Z=new A.P("Direito Constitucional","CF/88, direitos fundamentais")
D.d8s=new A.P("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.d6b=new A.P("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.d5i=new A.P("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.d9E=new A.P("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.d8C=new A.P("Direito do Trabalho","CLT, contrato de trabalho")
D.d9l=new A.P("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.d5m=new A.P("Direito do Consumidor","CDC, responsabilidade")
D.d4D=new A.P("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.d7C=new A.P("Direito Ambiental","Licenciamento, crimes ambientais")
D.d60=new A.P("Direito Eleitoral","Elegibilidade, propaganda")
D.d5o=new A.P("Direito Internacional","Tratados, migra\xe7\xe3o")
D.d4y=new A.P("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dak=new A.P("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.bVo=w([D.d7z,D.d6c,D.d4Z,D.d8s,D.d6b,D.d5i,D.d9E,D.d8C,D.d9l,D.d5m,D.d4D,D.d7C,D.d60,D.d5o,D.d4y,D.dak],x.J)
D.dbw=new A.aJ("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dcd=new A.aJ("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dc5=new A.aJ("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dbq=new A.aJ("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dbH=new A.aJ("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dbx=new A.aJ("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dba=new A.aJ("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dcr=new A.aJ("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.bYb=w([D.dbw,D.dcd,D.dc5,D.dbq,D.dbH,D.dbx,D.dba,D.dcr],A.ao("H<+(e,e,e)>"))
D.c0e=w([". ","; ",": "],x.s)
D.dey=new A.e_(["JUSTI\xc7A",0.04,0,11,B.dB])
D.deF=new A.e_(["LEI",0.78,0.14,10,B.j9])
D.den=new A.e_(["ARTIGO",0.58,0.28,9.5,B.f])
D.df4=new A.e_(["DOUTRINA",0.1,0.42,9.5,B.dB])
D.deu=new A.e_(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dek=new A.e_(["CONSTITUI\xc7\xc3O",0.06,0.7,9,B.j9])
D.deE=new A.e_(["DIREITO",0.72,0.82,10.5,B.dB])
D.deV=new A.e_(["PROCESSO",0.34,0.92,9.5,B.f])
D.c27=w([D.dey,D.deF,D.den,D.df4,D.deu,D.dek,D.deE,D.deV],A.ao("H<+(e,V,V,V,A)>"))
D.c4I=w([0,0.5],x.n)
D.uS=w([],x.I)
D.a91=w([],x.A)
D.NX=w([],x.Z)
D.NW=w([],x._)
D.E1=w([],x.B)
D.cot=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.cIX={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.aoc=new A.dg(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.dB,B.fz])
D.ddK=new A.dg(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bR,B.i8])
D.de0=new A.dg(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.dB,B.hJ])
D.def=new A.dg(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bR,B.fV])
D.p1=new A.X(D.cIX,[D.aoc,D.ddK,D.de0,D.def],A.ao("X<e,+(e,e,A,aa)>"))
D.cJt={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cxg=new A.X(D.cJt,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.cJb={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.EU=new A.X(D.cJb,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cAZ=new A.X(B.cK,[],A.ao("X<e,i5>"))
D.aiF={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.cBG=new A.X(D.aiF,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.aif=new A.X(D.aiF,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.cK7={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.cC8=new A.X(D.cK7,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.cOe=new A.r(0,0.04)
D.bkb=new A.U(B.ui,6,D.cQ,null,null,null)
D.cQ1=new A.y(B.ji,D.bkb,null)
D.b_h=new A.M(0,70,0,70)
D.aNg=new A.hi(null,null,null,null,null,B.bR,null,null,null,null)
D.Vt=new A.cI(B.w,null,null,D.aNg,null)
D.cQm=new A.y(D.b_h,D.Vt,null)
D.bj5=new A.U(B.qB,24,D.cZ,null,null,null)
D.Po=new A.y(G.Yv,D.bj5,null)
D.b2j=new A.M(6,0,0,0)
D.au4=new A.z("PRONTO",null,B.asz,null,null,null,null,null,null,null,null)
D.cR_=new A.y(D.b2j,D.au4,null)
D.bgc=new A.U(B.hJ,27,B.bR,null,null,null)
D.cRz=new A.y(B.ji,D.bgc,null)
D.bWT=w([B.tF,B.q4,B.G],x.W)
D.bEk=new A.aZ(B.ad,B.aL,B.S,D.bWT,B.dh,null)
D.aGM=new A.q(null,null,null,null,null,D.bEk,B.k)
D.aXm=new A.cu(D.aGM,B.aR,null,null)
D.d2g=new A.d9(0,0,0,0,null,null,D.aXm,null)
D.eg9=new C.aiM(null)
D.e5U=new A.K("mapas-termos-juridicos-subindo",x.O)
D.d2u=new A.d9(0,0,0,0,null,null,D.eg9,D.e5U)
D.aIe=new A.nn(!1,B.bR,!1,90,null)
D.dfY=new A.dD(D.aIe,null)
D.d2Q=new A.d9(0,0,0,0,null,null,D.dfY,null)
D.biH=new A.U(B.baL,11,D.cZ,null,null,null)
D.dBh=new A.n(!0,D.cZ,null,null,null,null,10.5,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWN=new A.z("Aten\xe7\xe3o!",null,D.dBh,null,null,null,null,null,null,null,null)
D.bW0=w([D.biH,B.aql,D.dWN],x.p)
D.dhQ=new A.aW(B.F,B.d,B.H,B.j,null,B.i,null,0,D.bW0,null)
D.cJT={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.djV=new A.cf(D.cJT,4,x.M)
D.cLb={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dkr=new A.cf(D.cLb,9,x.M)
D.cJa={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dkW=new A.cf(D.cJa,9,x.M)
D.QC=new A.aj(0,52)
D.dn0=new A.aj(76,48)
D.dnl=new A.a0(50,50,B.oI,null)
D.do8=new A.a0(48,48,B.yc,null)
D.cRd=new A.y(B.kD,D.Vt,null)
D.dom=new A.d4(D.cRd,null)
D.dop=new A.d4(B.zn,null)
D.dM9=new A.z("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.doz=new A.el(D.dM9,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dPi=new A.z("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.doD=new A.el(D.dPi,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dsx=new A.n(!0,B.o2,null,null,null,null,10,B.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsF=new A.n(!0,D.cZ,null,null,null,null,14,B.a1,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtn=new A.n(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtz=new A.n(!0,B.f,null,null,null,null,13.5,B.E,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,B.Nj,null,null,null)
D.dui=new A.n(!0,B.a_,null,null,null,null,11,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duJ=new A.n(!0,B.f,null,null,null,null,13.5,B.a8,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvk=new A.n(!0,D.cQ,null,null,null,null,22,B.a1,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvz=new A.n(!0,B.eb,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvY=new A.n(!0,B.dB,null,null,null,null,12,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Jr=new A.A(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.asm=new A.n(!0,D.Jr,null,null,null,null,13,B.a8,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asr=new A.n(!0,D.cZ,null,null,null,null,11.5,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwS=new A.n(!0,D.cZ,null,null,null,null,11.5,B.J,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwZ=new A.n(!0,B.v,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asv=new A.n(!0,D.cQ,null,null,null,null,10,B.a1,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxJ=new A.n(!0,B.f,null,null,null,null,16,B.a1,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dy_=new A.n(!0,B.f,null,null,null,null,17,B.a1,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyA=new A.n(!0,B.f,null,null,null,null,13.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asF=new A.n(!0,B.a_,null,null,null,null,13.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyU=new A.n(!0,B.f,null,null,null,null,14.5,B.J,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzv=new A.n(!0,B.v,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asQ=new A.n(!0,D.cZ,null,null,null,null,12,B.a1,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAh=new A.n(!0,D.cZ,null,null,null,null,12.5,B.a1,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dC3=new A.n(!0,D.Jr,null,null,null,null,13.5,B.a8,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atc=new A.n(!0,B.hw,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCk=new A.n(!0,B.f,null,null,null,null,15,B.a8,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCL=new A.n(!0,B.v,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDC=new A.n(!0,D.cZ,null,null,null,null,19,B.a1,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aRE=new A.A(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.dE4=new A.n(!0,D.aRE,null,null,null,null,9,B.J,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dE7=new A.n(!0,B.hw,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEh=new A.n(!0,D.cZ,null,null,null,null,16,B.J,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dED=new A.n(!0,null,null,null,null,null,13.5,B.J,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEN=new A.n(!0,B.f,null,null,null,null,16,B.a1,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.v_,null,null,null)
D.dFf=new A.n(!0,B.v,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dFQ=new A.n(!0,D.cQ,null,null,null,null,26,B.a1,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dFY=new A.n(!0,B.f,null,null,null,null,13.5,B.J,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dG7=new A.n(!0,B.o2,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGa=new A.n(!0,D.Jr,null,null,null,null,12.5,B.a8,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGm=new A.n(!0,B.v,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGM=new A.n(!0,D.cZ,null,null,null,null,13.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGZ=new A.n(!0,B.f,null,null,null,null,12.5,B.J,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dH1=new A.n(!0,D.cZ,null,null,null,null,13,null,B.bj,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dHb=new A.n(!0,D.cQ,null,null,null,null,26,B.a1,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dHg=new A.n(!0,D.cQ,null,null,null,null,13,B.E,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJe=new A.z("N\xe3o",null,B.dI,null,null,null,null,null,null,null,null)
D.dJM=new A.z("Mapas Mentais Premium",null,B.dw,null,null,null,null,null,null,null,null)
D.dDk=new A.n(!0,B.f,null,null,null,null,20,B.a1,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dKr=new A.z("Guia de Esbo\xe7os Visuais",null,D.dDk,null,null,null,null,null,null,null,null)
D.dKT=new A.z("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,E.RW,null,null,null,null,null,null,null,null)
D.dAN=new A.n(!0,B.bA,null,null,null,null,9,B.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dMJ=new A.z("PRONTO",null,D.dAN,null,null,null,null,null,null,null,null)
D.dvH=new A.n(!0,B.a_,null,null,null,null,10,B.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dO6=new A.z("QUANDO USAR",null,D.dvH,null,null,null,null,null,null,null,null)
D.dOy=new A.z("Mapas, em segundos",null,B.GT,B.I,null,null,B.u,null,2,null,null)
D.dOW=new A.z("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,B.Sg,B.I,null,null,null,null,null,null,null)
D.dR0=new A.z("Sim",null,B.dI,null,null,null,null,null,null,null,null)
D.dS5=new A.z("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dTp=new A.z("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.dtL=new A.n(!0,B.a_,null,null,null,null,12,B.E,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUS=new A.z("Outros formatos",null,D.dtL,null,null,null,null,null,null,null,null)
D.dWg=new A.z("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.atc,null,null,null,null,null,null,null,null)
D.e1s=new A.K("mapas-atalhos-fora-capa",x.O)
D.e1t=new A.K("mapas-artigos-mostrar-mais",x.O)
D.avF=new A.K("player-narracao-alternar",x.O)
D.e2p=new A.K("moldura-foto-mapa",x.O)
D.e31=new A.K("selo-personagem-mapa",x.O)
D.e35=new A.K("copiar-mapa-topo",x.O)
D.e3h=new A.K("mapas-busca-fundo-brilho-inicio",x.O)
D.e3i=new A.K("mapas-capa",x.O)
D.e3A=new A.K("mapas-capa-quantidade",x.O)
D.avK=new A.K("personagem-mapa-sem-imagem",x.O)
D.e4s=new A.K("resumo-mapa-uma-linha",x.O)
D.e58=new A.K("mapas-busca-padrao-preta-inicio",x.O)
D.e5e=new A.K("imagem-personagem-mapa",x.O)
D.e5V=new A.K("mapas-explorar-cabecalho-icone",x.O)
D.e63=new A.K("fechar-detalhe-ramo",x.O)
D.e78=new A.K("player-narracao-mapa",x.O)
D.e7u=new A.K("mapas-explorar-fechar",x.O)
D.e7W=new A.K("folha-mapa-pdf-v2",x.O)
D.e7Z=new A.K("menu-flutuante-mapa",x.O)})();(function staticFields(){$.dw_=A.D(x.N,x.Q)
$.dw6=A.D(x.N,A.ao("ac<L<qn>>"))
$.dfH=null
$.dKK=A.D(x.N,A.ao("ac<i5?>"))})()};
(a=>{a["14qUSd5tevgQbd/E+HfsIHPoHnA="]=a.current})($__dart_deferred_initializers__);