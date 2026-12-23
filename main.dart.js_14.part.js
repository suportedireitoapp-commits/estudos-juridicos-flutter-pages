((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
Qc(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
aSU(d,e){var w,v=J.w(d,e)
if(!x.j.b(v))return B.bH
w=J.hA(v,x.f)
w=A.eV(w,new C.ddT(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))
return w},
dwg(d){var w
if(!x.j.b(d))return B.t
w=J.bv(d,C.elj(),x.N).bG(0,new C.dfH())
w=A.B(w,w.$ti.i("G.E"))
return w},
dLI(d){var w,v,u,t,s=A.aw(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=B.b.u(d[v])
if(u.length===0)continue
t=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.u(A.a8(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
alv(d,e,f){var w=x.N,v=x.z
return A.Z(["titulo",d,"palavra_chave",C.Qq(A.Z(["titulo",d],w,v)),"resumo",f,"itens",C.dLI(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
dvr(d){var w=C.Qc(J.w(d,"titulo")),v=A.Q("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.u(A.a8(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
dMh(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.aSU(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aT(c8,new C.dgY()))return c9
w=A.T(c8)
v=new A.a2(c8,new C.dgZ(),w.i("a2<1,e>")).bG(0,new C.dh_())
u=A.B(v,v.$ti.i("G.E"))
v=w.i("ez<1,e>")
t=v.i("S<G.E>")
s=A.B(new A.S(new A.ez(new A.S(c8,new C.dh0(),w.i("S<1>")),new C.dh1(),v),new C.dh2(),t),t.i("G.E"))
r=B.b.u(B.c.gP(C.Qc(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Qc(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.O(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.aSU(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.J)(m),++k){j=m[k]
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
n.push(B.c.a5(h," \u2014 "))}if(n.length!==0)p.push(C.alv("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.O(d)
a1=C.Qc(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.aSU(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.J)(l),++k){a2=l[k]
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
a0.push(B.c.a5(h," "))}a8=C.Qc(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.alv("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.aSU(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.J)(t),++k){b1=t[k]
l=J.O(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.u(J.a1(i))
if(f==null)f=""
b2=C.dwg(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.u(J.a1(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a5(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a5(i," "))}if(b0.length!==0)p.push(C.alv(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a5(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.alv(c6,t,c7))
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
for(m=C.dwg(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.J)(m),++b9){c0=m[b9]
c1=B.b.cG(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.u(B.b.Y(c0,0,c1)))}}t=C.dLI(b6)
c2=A.c3(t,0,A.cG(8,"count",x.S),A.T(t).c).bA(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.J)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.alv("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a5(s," \u2192 ")+".")
for(t=B.c.gR(c8),m=new A.j7(t,new C.dh3());m.t();){l=J.w(t.gC(0),c5)
l=l==null?c4:B.b.u(J.a1(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aT(u,new C.dh4()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aT(u,new C.dh5()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.oa(c8,C.eli())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.alv("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c6(c9,x.N,x.z)
w.m(0,"ramos",t)
w.m(0,"aprofundado",!0)
return w},
ep2(d){var w,v,u,t,s,r
for(w=C.aSU(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=J.O(s)
u+=1+C.dwg(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.u(J.a1(r))
if((r==null?"":r).length!==0)++u}return u},
ddT:function ddT(){},
dfH:function dfH(){},
dgY:function dgY(){},
dgZ:function dgZ(){},
dh_:function dh_(){},
dh0:function dh0(){},
dh1:function dh1(){},
dh2:function dh2(){},
dh3:function dh3(){},
dh4:function dh4(){},
dh5:function dh5(){},
dwq(d,e){var w,v=B.b.cG(d,"#tema-")
if(v<0)return null
w=B.b.u(B.b.aM(d,v+6))
if(w.length===0)return null
return A.qf("mapas/narracao/"+w+"-b"+B.b.aX(B.m.n(e+1),2,"0")+".mp3")},
eft(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dKz(d){var w=A.Q("\\s+",!0,!1,!1,!1),v=B.b.u(A.a8(d,w," "))
if(v.length===0)return""
v=A.a8(v,"\xa7","par\xe1grafo ")
v=A.a8(v,"\u203a",", ")
w=A.Q("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
eeV(d){var w=new A.j_(d)
return w.cL(w,0,new C.dfg())},
eae(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a1(Math.abs(f),8)]},
efs(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a1(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a1(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a1(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a1(Math.abs(f+e*3),8)]},
edp(d,e,f){var w,v,u=C.dKz(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a1(Math.abs(f+e*5),8)]
v=B.b.cU(w,":")?u:u[0].toLowerCase()+B.b.aM(u,1)
return w+" "+v},
eel(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a1(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a1(Math.abs(f+e*13),5)]},
ec2(d,e,f){var w=new A.S(e,new C.dcn(),A.T(e).i("S<1>")).a5(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a1(Math.abs(f),4)]},
elD(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.u(B.b.cO(a9,A.Q("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.a2(A.a(a6.split("\n"),a3),new C.dmg(),x.e).bG(0,new C.dmh()),a5=A.B(a4,a4.$ti.i("G.E"))
if(a5.length===0)w=""
else w=B.c.gP(a5)===a2&&a5.length>1?A.c3(a5,1,a0,A.T(a5).c).a5(0,", "):B.c.gP(a5)
v=C.eeV(a2)
C.eae(a2,w,v)
u=A.a([new C.EM(-1,"Abertura",C.dwq(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.x(J.w(a8[t],"narrar"),!1)&&!J.x(J.w(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.O(o)
m=n.h(o,a1)
l=m==null?a0:B.b.u(J.a1(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bv(k,C.elk(),q).bG(0,new C.dmi())
j=A.B(m,m.$ti.i("G.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.u(J.a1(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.w(a8[a4[h]],a1)
n=n==null?a0:B.b.u(J.a1(n))
g=n==null?"":n}else g=a0
f=A.a([C.efs(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.edp(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a1(Math.abs(v+p*7),6)]+" "+C.dKz(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a1(Math.abs(v+p*11),8)])
f.push(C.eel(g,p,v))
new A.S(f,new C.dmj(),s).a5(0," ")
u.push(new C.EM(t,l,C.dwq(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.J)(a4),++d){q=J.w(a8[a4[d]],a1)
q=q==null?a0:B.b.u(J.a1(q))
a3.push(q==null?"":q)}C.ec2(a2,a3,v)
u.push(new C.EM(s,"Fechamento",C.dwq(a7,a4.length)))
return u},
EM:function EM(d,e,f){this.a=d
this.b=e
this.d=f},
dfg:function dfg(){},
dcn:function dcn(){},
dmg:function dmg(){},
dmh:function dmh(){},
dmi:function dmi(){},
dmj:function dmj(){},
atN:function atN(d){this.a=d
this.b=0},
anQ:function anQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dLY(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
dMD(d){var w=new A.a2(A.a(d.toLowerCase().split(""),x.s),new C.diX(),x.e).hS(0),v=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.u(A.a8(w,v," "))},
ee1(d,e){var w=new C.deR(),v=x.s,u=new A.a2(A.a(e.split(" "),v),w,x.e).dA(0)
return B.c.cF(A.a(d.split(" "),v),new C.deQ(u,w))},
Qq(d){var w=J.O(d),v=C.dLY(w.h(d,"titulo")),u=A.Q(", parte \\d+$",!0,!1,!1,!1),t=C.dMD(B.b.u(A.a8(v,u,""))),s=D.cyj.h(0,t),r=C.dLY(w.h(d,"palavra_chave")),q=C.dMD(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.ee1(q,t)
if(w)return r
if(s!=null)return s
return""},
diX:function diX(){},
deR:function deR(){},
deQ:function deQ(d,e){this.a=d
this.b=e},
eh0(d){var w,v,u,t=D.cxS.h(0,d)
if(t!=null)return t
w=A.Q("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bJ(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a8(v,"_","-")+".jpg"},
dpk(d){var w=C.eh0(d)
return w==null?null:A.qf(w)},
enX(d,e){var w,v,u=B.b.u(e)
if(u.length!==0)return u
w=D.ahJ.h(0,d)
if(w!=null)return w
v=A.Q("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bJ(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a8(u,"_","-").toUpperCase()},
eiy(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aKF(r,q)}if(u===218)return p
w+=2+s}return p},
dvR(d){var w,v=A.a8(d,"\u203a",">")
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
a_d(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.dvR(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=B.b.eC(B.b.u(w[u]),A.Q("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ebV(d){var w=C.dvR(d)
w=A.a8(w,"\\","\\\\")
w=A.a8(w,"(","\\(")
return A.a8(w,")","\\)")},
ekT(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.dlF(e),a0=new C.dlM(),a1=new C.dlH(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.ap(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a8(v,"\n"," - "),14,!0,14,64)
u=new C.dlJ(a0,d,new C.dlK(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.T(t).i("S<1>")
q=A.B(new A.S(t,new C.dlG(a0),s),s.i("G.E"))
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
ejA(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dfZ.k(0,a7))return C.eck(a5,a6,a7,a8,a9,b0)
w=C.ekT(a5,a6,a7,a9,b0)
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
k.push("<< /Type /Pages /Kids ["+new A.a2(s,new C.dkB(),x.cM).a5(0," ")+"] /Count "+v.length+" >>")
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
e=B.l.aV(f,1)
d=C.dvR(o)
d=A.a8(d,"\\","\\\\")
d=A.a8(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a8(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.jm.bY(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.n(0)+"endstream")}a0=new A.XE($.Jg())
a1=new C.dkC(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.J)(a2),++q)a1.$1(B.b.aX(B.m.n(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.zx()},
eck(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dd2(),g2=new C.dcT(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.ai(g2.$1("cards")),u=new A.j7(v,new C.dcN(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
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
h=v?null:C.eiy(g6)
g=!v&&h!=null&&C.dpk(j)!=null
f=new C.dcV()
e=new C.dd0(f)
d=new C.dcY(f)
a0=new C.dcM(f)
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
a3=new C.dcK(g0,a0,f)
a4=new C.dcZ(g0,d,e)
a5=new C.dd_(g0,f,a4)
a6=new C.dcS(g0,f)
a7=new C.dcL(a6,648,445)
a8=new C.dcX(g0,a0,f,a6)
a9=new C.dcW(g0,a0,a6)
b0=new C.dcI(g0,f,a0)
b1=new C.dcO(g0,f,a6)
b2=new C.dcG(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.m(f.$1(b4))+" 0 0 "+A.m(f.$1(t*b3))+" "+A.m(f.$1(736-b4/2))+" "+A.m(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.enX(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dcJ(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dd1()
c3=new C.dcQ(g1)
c4=new C.dcH(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.J)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aLt([c9,c8,c7,44+c8*391,c6]))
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
d6=C.Qq(d0)
if(d6.length!==0){t=g0.a
r=A.m(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a_d(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7){d8=t[b7]
p=g0.a
o=A.m(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7)for(p=C.a_d("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.J)(p),++d9){e0=p[d9]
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
for(t=C.a_d(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.J)(t),++b7){e0=t[b7]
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
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.jm.bY(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].n(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.jA.cI(0,g6)+"\nendstream")
e7=new A.XE($.Jg())
e8=new C.dcP(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.J)(e9),++b7)e8.$1(B.b.aX(B.m.n(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.zx()},
dlF:function dlF(d){this.a=d},
dlM:function dlM(){},
dlH:function dlH(d){this.a=d},
dlI:function dlI(){},
dlK:function dlK(d){this.a=d},
dlL:function dlL(){},
dlJ:function dlJ(d,e,f){this.a=d
this.b=e
this.c=f},
dlG:function dlG(d){this.a=d},
dkB:function dkB(){},
dkC:function dkC(d){this.a=d},
dd2:function dd2(){},
dcT:function dcT(d){this.a=d},
dcU:function dcU(){},
dcN:function dcN(d){this.a=d},
dcV:function dcV(){},
dd0:function dd0(d){this.a=d},
dcY:function dcY(d){this.a=d},
dcM:function dcM(d){this.a=d},
dcK:function dcK(d,e,f){this.a=d
this.b=e
this.c=f},
dcZ:function dcZ(d,e,f){this.a=d
this.b=e
this.c=f},
dd_:function dd_(d,e,f){this.a=d
this.b=e
this.c=f},
dcS:function dcS(d,e){this.a=d
this.b=e},
dcL:function dcL(d,e,f){this.a=d
this.b=e
this.c=f},
dcX:function dcX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcW:function dcW(d,e,f){this.a=d
this.b=e
this.c=f},
dcI:function dcI(d,e,f){this.a=d
this.b=e
this.c=f},
dcO:function dcO(d,e,f){this.a=d
this.b=e
this.c=f},
dcG:function dcG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcJ:function dcJ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dd1:function dd1(){},
dcQ:function dcQ(d){this.a=d},
dcR:function dcR(){},
dcH:function dcH(d,e){this.a=d
this.b=e},
dcP:function dcP(d){this.a=d},
dt(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
do3(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.O(d),l=C.dt(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.dt(m.h(d,"titulo"))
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
if(x.j.b(u)){m=J.bv(u,C.dxj(),x.N).bG(0,new C.do4())
t=A.B(m,m.$ti.i("G.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gP(t)
w=A.Q("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a8(m,w,"")
w=A.Q("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.u(A.a8(m,w,""))
for(r=0;r<3;++r){q=B.b.cG(s,D.bXC[r])
if(q>=35&&q<=118){p=B.b.u(B.b.Y(s,0,q))
s=p
break}}if(s.length>118){m=B.b.eC(s,A.Q("\\s+",!0,!1,!1,!1))
s=A.c3(m,0,A.cG(16,"count",x.S),A.T(m).c).a5(0," ")
m=A.Q("[,;:]+$",!0,!1,!1,!1)
s=A.a8(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aM(s,1)
return B.b.cU(o,".")?o:o+"."},
e6B(d){return C.dtY(d)},
dtY(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.C(l,k),i=J.O(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cJ(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.T.bB(0,h,null)
if(g.b(w))j=J.cJ(w,l,k)}catch(t){v=A.W(t)
u=A.ak(t)}l=C.dt(i.h(d,"id"))
k=C.dt(i.h(d,"tipo")).length===0?"mapa_mental":C.dt(i.h(d,"tipo"))
g=C.dt(i.h(d,"categoria"))
s=C.dt(i.h(d,"item_key"))
r=C.dt(i.h(d,"item_label"))
q=C.dt(i.h(d,n)).length===0?C.dt(J.w(j,n)):C.dt(i.h(d,n))
p=j
o=C.dt(i.h(d,m)).length===0?C.dt(J.w(j,m)):C.dt(i.h(d,m))
return new C.i5(l,k,g,s,r,q,p,o,A.a_v(i.h(d,"views")))},
aTg(d){var w,v,u,t,s,r=A.C(x.N,x.b)
for(w=J.cF(d),v=w.gR(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bq(r.bp(0,u.d,new C.dh7()),t,u.r)}v=A.a([],x.B)
for(w=w.gR(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aKe(C.dMh(t,s==null?B.uY:s)))}else v.push(u)}return v},
aTh(d){var w=0,v=A.k(x.v),u,t,s,r,q,p,o,n,m
var $async$aTh=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:m=A.C(x.N,x.b)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bq(m.bp(0,r.d,new C.dh6()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=B.uY
n=r.aKe(C.dMh(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fw(B.a6,null,q),$async$aTh)
case 8:o=0
case 7:case 4:d.length===t||(0,A.J)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aTh,v)},
dxf(d){var w=B.b.cO(B.b.u(d),A.Q("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.u(B.b.cO(B.b.cO(B.b.cO(w,A.Q("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.Q("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.Q("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
alP(d,e,f){var w,v,u=B.b.cO(B.b.u(e),A.Q("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=A.dL(u)
return d.a+"#"+w+"-"+A.a8(v," ","-")},
aTx(d){var w,v=B.b.eC(d.e,A.Q("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.a2(v,new C.dic(),A.T(v).i("a2<1,e>")).bG(0,new C.did())
w=A.B(v,v.$ti.i("G.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a5(w," \u203a ")},
elP(d,e){var w,v,u,t,s=new C.dmK(),r=D.oZ.h(0,B.b.u(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.aTx(d)
v=s.$1(A.a8(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cU(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.Kl(B.b.Y(v,0,180-t.length))+t}return v+".pdf"},
dMl(d){var w,v=B.b.u(d.b)
if(v.length!==0){w=A.Q("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.Q("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
dOi(d){var w=A.dL(B.b.u(d))
if(B.b.S(w,"parte"))return 0
if(B.b.S(w,"livro"))return 1
if(B.b.S(w,"titulo"))return 2
if(B.b.S(w,"capitulo"))return 3
if(B.b.S(w,"subsecao"))return 5
if(B.b.S(w,"secao"))return 4
if(B.b.S(w,"anexo"))return 0
return null},
ee0(d,e){var w,v,u=d.toUpperCase()
if(D.dgv.k(0,u))return u
w=A.Q("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dh_.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aM(v,1)},
dLZ(d){var w,v=B.b.eC(B.b.u(d),A.Q("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.ee0(v[w],w===0))
return B.c.a5(u," ")},
enR(d){var w,v,u,t=d.b,s=C.dLZ(B.b.u(t)),r=B.b.u(d.d)
if(r.length===0){w=new A.a2(A.a(d.c.split("\n"),x.s),new C.do8(),x.e).bG(0,new C.do9())
v=A.B(w,w.$ti.i("G.E"))
if(v.length>1)r=B.c.a5(B.c.h8(v,1)," ")}w=A.Q("\\s+",!0,!1,!1,!1)
r=B.b.u(A.a8(r,w," "))
if(r.length===0||A.dL(r)===A.dL(t))return s
u=r===r.toUpperCase()?C.dLZ(r):r
return s+" \xb7 "+u},
egl(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=s.b
q=C.dOi(r)
if(q!=null&&!C.dMl(s)){u&1&&A.bB(p,16)
B.c.af7(p,new C.dhj(q),!0)
p.push(new A.P(q,C.enR(s)))
continue}if(!C.dMl(s))continue
o.push(s.f.length!==0?s:new C.qj(s.a,r,s.c,s.d,s.e,new A.a2(p,new C.dhk(),v).a5(0," \u203a "),s.r))}return o},
dNp(d,e){var w,v=A.dL(e)
if(v.length===0)return d
w=A.T(d).i("S<1>")
w=A.B(new A.S(d,new C.djY(v),w),w.i("G.E"))
return w},
eoz(d,e){var w=A.B(d,x.L)
B.c.bF(w,new C.dp2(new C.dp3(A.dX(e))))
return A.c3(w,0,A.cG(15,"count",x.S),A.T(w).c).bA(0)},
IS(){var w,v
try{w=$.bb().b
w===$&&A.d()
return w}catch(v){return null}},
dMC(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.S(f,"Estatuto"))return"estatutos"
if(B.PR.k(0,e))return"leis_penais"
w=A.Q("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.S(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.S(d,"Decreto"))return"decretos"
if(B.PT.k(0,e))return"leis_especiais"
return"ordinarias"},
aTB(){var w=0,v=A.k(x.a),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$aTB=A.f(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.a1f("mapas/leis_catalogo_reserva.json"),$async$aTB)
case 3:b2=b7
b3=b2==null||b2.length===0?B.bH:J.dh(x.j.a(B.T.bB(0,b2,null)),x.P)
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
a4=C.dMC(a2,a0,a1,a3==null?"":a3)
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
J.bl(b4,new C.iy("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.IS()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a6("vade_mecum_leis").aQ(0,"id, nome, slug").cr(0,"nome",!0).ca(500).aS(0,B.bt),$async$aTB)
case 10:q=b7
f=x.N
e=x.P
p=A.C(f,e)
o=A.C(f,e)
for(f=J.dh(q,e),d=A.H(f),f=new A.aZ(f,f.gD(f),d.i("aZ<aO.E>")),d=d.i("aO.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.w(n,"slug")
a0=a0==null?null:B.b.u(J.a1(a0))
J.bq(p,A.dL(a0==null?"":a0),n)
a0=J.w(n,"nome")
a0=a0==null?null:B.b.u(J.a1(a0))
J.bq(o,A.dL(a0==null?"":a0),n)}for(m=0;m<J.ap(b4);++m){n=J.w(p,A.dL(J.w(b4,m).r))
l=n==null?J.w(o,A.dL(J.w(b4,m).b)):n
if(l!=null){f=m
d=J.w(b4,m)
a0=J.w(l,"id")
a0=a0==null?null:B.b.u(J.a1(a0))
if(a0==null)a0=""
J.bq(b4,f,new C.iy(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.a2(f,new C.diu(),A.T(f).i("a2<1,e>")).dA(0)
f=b4
j=new A.a2(f,new C.div(),A.T(f).i("a2<1,e>")).dA(0)
for(f=J.dh(q,e),e=A.H(f),f=new A.aZ(f,f.gD(f),e.i("aZ<aO.E>")),e=e.i("aO.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.w(i,"nome")
a9=d==null?null:B.b.u(J.a1(d))
h=a9==null?"":a9
d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a1(d))
if((d==null?"":d).length===0){d=A.dL(h)
b0=A.a8(d," ","-")}else{d=J.w(i,"slug")
d=d==null?null:B.b.u(J.a1(d))
b0=d==null?"":d}g=b0
if(J.ap(h)===0||J.m3(k,A.dL(h))||J.m3(j,A.dL(g)))continue
J.bl(k,A.dL(h))
J.bl(j,A.dL(g))
d=A.m(g)
a0=A.m(h)
a1=C.dMC("",g,h,"")
a2=J.w(i,"id")
a2=a2==null?null:B.b.u(J.a1(a2))
if(a2==null)a2=""
J.bl(b4,new C.iy("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.j($async$aTB,v)},
ep5(d){var w,v=A.Q("\\s+",!0,!1,!1,!1),u=B.b.cO(B.b.u(A.a8(d,v," ")),A.Q("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.Q("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.u(B.b.cO(A.a8(u,v,""),A.Q("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.Q("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bJ(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
aTA(d){return C.eh6(d)},
eh6(d){var w=0,v=A.k(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aTA=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.r
m=n.length!==0?n:d.a
l=$.dv6.h(0,m)
if(l!=null){u=l
w=1
break}q=$.dvd.bp(0,m,new C.dii(d))
t=3
w=6
return A.b(q,$async$aTA)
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
p=$.dvd.h(0,m)
o=q
if(p==null?o==null:p===o)$.dvd.H(0,m)
w=r.pop()
break
case 5:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aTA,v)},
dbk(d){var w=0,v=A.k(x.Q),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dbk=A.f(function(a0,a1){if(a0===1)return A.h(a1,v)
for(;;)switch(w){case 0:g=d.r
f=B.b.u(g)
e=A.Q("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!e.b.test(f)){u=D.uK
w=1
break}w=3
return A.b(A.a_o(d.b,f,d.w),$async$dbk)
case 3:t=a1
s=A.a([],x.I)
for(e=J.O(t),r=f+"-",q=0;q<e.gD(t);++q){p=e.h(t,q)
o=J.O(p)
n=o.h(p,"texto")
m=n==null?null:B.b.u(J.a1(n))
if(m==null)m=""
n=o.h(p,"numero")
n=n==null?null:B.b.u(J.a1(n))
l=C.elU(n==null?"":n,m)
n=C.dOi(l)==null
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
j=A.a_v(o.h(p,"ordem"))===0?q:A.a_v(o.h(p,"ordem"))
i=o.h(p,"capitulo")
i=i==null?null:B.b.u(J.a1(i))
if(i==null)i=""
o=o.h(p,"epigrafe")
o=o==null?null:B.b.u(J.a1(o))
if(o==null)o=""
s.push(new C.qj(n,l,m,k,j,i,A.dL("art "+l+" "+o+" "+m)))}h=C.egl(s)
if(h.length!==0)$.dv6.m(0,g.length!==0?g:d.a,h)
u=h
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dbk,v)},
elU(d,e){var w=A.Q("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bJ(B.b.u(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.B(new A.eh(A.a([u,v?null:w.b[3]],x.d4),t),t.i("G.E"))
if(!v&&s.length!==0)return A.m(w.b[1])+"-"+new A.a2(s,new C.dmZ(),A.T(s).i("a2<1,e>")).a5(0,"-")
return B.b.u(d)},
diQ(d){return C.ehj(d)},
ehj(d){var w=0,v=A.k(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$diQ=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.IS()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a6("vade_mecum_artigos").aQ(0,"texto").ah("id",d).fq().aS(0,B.i0),$async$diQ)
case 7:r=f
o=r
o=C.dt(o==null?null:J.w(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.W(l)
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
return A.j($async$diQ,v)},
dOm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.O(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.T.bB(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.c4(e,v,u):A.C(v,u)
for(s=0;s<5;++s){r=D.ckH[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.m(0,r,f.h(d,r))}q=C.dt(f.h(d,h)).length!==0?C.dt(f.h(d,h)):C.dt(f.h(d,"chave"))
if(q.length===0){p=C.dt(f.h(d,"lei_slug"))
o=C.dt(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=A.dL(o)
q="lei:"+p+"#art-"+A.a8(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.dt(f.h(d,"id"))
if(C.dt(f.h(d,"tipo")).length!==0)m=C.dt(f.h(d,"tipo"))
else m=C.dt(f.h(d,"formato")).length!==0?C.dt(f.h(d,"formato")):"mapa_mental"
l=C.dt(f.h(d,"categoria"))
k=C.dt(f.h(d,g)).length!==0?C.dt(f.h(d,g)):C.dt(f.h(d,"label"))
j=C.dt(f.h(d,"titulo"))
i=C.dt(f.h(d,"fonte"))
f=f.h(d,"views")
return A.Z(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
dxZ(d){var w,v,u=A.a([],x.B)
for(w=J.ai(d);w.t();){v=C.dOm(w.gC(w))
if(v!=null)u.push(C.dtY(v))}w=x.cb
u=A.B(new A.S(u,new C.dps(),w),w.i("G.E"))
return u},
aTG(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aTG=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.IS()
if(k==null){u=D.DQ
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:if(!(J.ap(r)<2e4)){w=8
break}w=9
return A.b(k.a6("visuais_juridicos").aQ(0,y.o).cr(0,"created_at",!1).np(J.ap(r),J.ap(r)+999).aS(0,B.i_),$async$aTG)
case 9:q=e
p=J.dh(q,m)
if(J.ap(p)===0){w=8
break}J.em(r,p)
if(J.ap(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.a2(m,C.dO7(),A.T(m).i("a2<1,i5>")).bG(0,new C.diJ())
m=A.B(m,m.$ti.i("G.E"))
w=10
return A.b(C.aTh(m),$async$aTG)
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
n=A.ak(j)
u=D.DQ
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aTG,v)},
dLb(d){var w=x.N,v=x.z
return x.f.b(d)?J.m4(d,new C.deH(),w,v):A.C(w,v)},
dio(){return C.eh9()},
eh9(){var w=0,v=A.k(x.d),u,t,s,r,q,p,o
var $async$dio=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:p={}
o=C.IS()
if(o==null){u=D.b6B
w=1
break}t=o.gaN().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.C(x.N,x.P)
t=new C.dit(p,s,o,q)
w=3
return A.b(A.ep(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dir(o,r,q).$0(),new C.dis(p,o).$0()],x.fG),!1,x.H),$async$dio)
case 3:u=new C.a3x(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dio,v)},
aTV(d,e,f){return C.ejX(d,e,f)},
ejX(d,e,f){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$aTV=A.f(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.IS()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a6("mapas_favoritos").js(A.Z(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aU(Date.now(),0,!1).e8().cC()],x.N,x.K),"user_id,chave").aS(0,B.i0),$async$aTV)
case 10:w=8
break
case 9:w=11
return A.b(o.a6("mapas_favoritos").hc(0).ah("user_id",r.a).ah("chave",d).aS(0,B.i0),$async$aTV)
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
return A.j($async$aTV,v)},
dnV(d,e){return C.eng(d,e)},
eng(d,e){var w=0,v=A.k(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dnV=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.IS()
n=o
if(n==null)q=null
else{n=n.gaN().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a6("mapas_recentes").js(A.Z(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aU(Date.now(),0,!1).e8().cC()],x.N,x.K),"user_id,chave").aS(0,B.i0),$async$dnV)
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
return A.j($async$dnV,v)},
ehf(){var w=$.df_
return w==null?$.df_=new C.diK().$0():w},
ehQ(d){var w=A.T(d),v=w.i("ez<1,e>")
return A.cw(new A.ez(new A.S(d,new C.djd(),w.i("S<1>")),new C.dje(),v),v.i("G.E")).a},
a_5(d,e){var w=0,v=A.k(x.v),u,t,s,r,q,p
var $async$a_5=A.f(function(f,g){if(f===1)return A.h(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A.Rn(r),$async$a_5)
case 3:q=g
if(x.j.b(q)&&J.cq(q)){r=J.hA(q,x.f)
u=C.dxZ(A.eV(r,new C.dey(),r.$ti.i("G.E"),x.P))
w=1
break}w=4
return A.b(C.a_p(d,"",50),$async$a_5)
case 4:t=g
w=J.bJ(t)&&B.b.u(e).length!==0?5:6
break
case 5:p=J
w=7
return A.b(C.a_p("",B.b.u(e).toLowerCase(),5000),$async$a_5)
case 7:s=p.cC(g,new C.dez(d))
t=A.B(s,s.$ti.i("G.E"))
case 6:w=J.cq(t)?8:9
break
case 8:w=10
return A.b(A.Rm(r,t),$async$a_5)
case 10:case 9:u=C.dxZ(t)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$a_5,v)},
aSE(d,e,f){return C.eaU(d,e,f)},
eaU(d,e,f){var w=0,v=A.k(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aSE=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.a_5(d,e),$async$aSE)
case 3:h=a1
w=J.bJ(h)?4:5
break
case 4:r=C.IS()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a6("visuais_juridicos").aQ(0,y.o).ah("item_key",d).cr(0,"created_at",!1).aS(0,B.i0),$async$aSE)
case 12:q=a1
n=J.dh(q,x.P)
n=new A.a2(n,C.dO7(),A.H(n).i("a2<aO.E,i5>")).bG(0,new C.dbp())
m=A.B(n,n.$ti.i("G.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.W(g)
o=A.ak(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.aTg(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aSE,v)},
ehb(d,e){var w=C.alP(new C.iy("lei:"+B.b.u(d),"","","","","","","",""),e,"artigo")
return $.dJO.bp(0,w,new C.diy(d,e,w))},
aTd(d,e,f){var w=0,v=A.k(x.cJ),u,t,s
var $async$aTd=A.f(function(g,h){if(g===1)return A.h(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.ehb(e,f),$async$aTd)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bx(new C.dgt(s),null,x.H)
w=4
return A.b(A.ag(d,!1).aD(t),$async$aTd)
case 4:u=!0
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aTd,v)},
dCI(d){return new C.yy(d)},
dkD(d,e,f,g,h){return C.ejC(d,e,f,g,h)},
ejC(d,e,a0,a1,a2){var w=0,v=A.k(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dkD=A.f(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.IS()
if(g==null)throw A.t(D.b6C)
r=g.gaN().e.a
if(r==null)throw A.t(D.b6F)
t=4
l=g.ax
l===$&&A.d()
k=x.N
j=A.Z(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kz("visual-juridico-gerar",A.Z(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aS(0,B.JY),$async$dkD)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.T.bB(0,p,null)
l=x.f
if(l.b(p)&&J.w(p,"error")!=null){l=C.dCI(C.dt(J.w(p,"error")))
throw A.t(l)}if(l.b(p)){j=J.w(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.t(D.b6D)
n=C.dtY(J.cJ(o,k,x.z))
l=n.r
if(l.gac(l))throw A.t(D.b6E)
l=B.c.gP(C.aTg(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.W(f)
if(l instanceof C.yy)throw f
else{m=l
l=C.dCI("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.m(m))
throw A.t(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$dkD,v)},
e5B(){return new C.Hu(null)},
do4:function do4(){},
WC:function WC(d,e,f){this.c=d
this.d=e
this.a=f},
aPS:function aPS(d,e){var _=this
_.d=$
_.e=!1
_.cc$=d
_.ap$=e
_.c=_.a=null},
d8c:function d8c(d,e){this.a=d
this.b=e},
aIE:function aIE(d,e,f,g,h){var _=this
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
qj:function qj(d,e,f,g,h,i,j){var _=this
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
dh7:function dh7(){},
dh6:function dh6(){},
dic:function dic(){},
did:function did(){},
dmK:function dmK(){},
do8:function do8(){},
do9:function do9(){},
dhj:function dhj(d){this.a=d},
dhk:function dhk(){},
djY:function djY(d){this.a=d},
dp3:function dp3(d){this.a=d},
dp2:function dp2(d){this.a=d},
diu:function diu(){},
div:function div(){},
dii:function dii(d){this.a=d},
dmZ:function dmZ(){},
dps:function dps(){},
diJ:function diJ(){},
BL:function BL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a3x:function a3x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
deH:function deH(){},
dit:function dit(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dir:function dir(d,e,f){this.a=d
this.b=e
this.c=f},
dis:function dis(d,e){this.a=d
this.b=e},
dip:function dip(){},
diq:function diq(){},
diK:function diK(){},
djd:function djd(){},
dje:function dje(){},
dey:function dey(){},
dez:function dez(d){this.a=d},
dbp:function dbp(){},
diy:function diy(d,e,f){this.a=d
this.b=e
this.c=f},
dgt:function dgt(d){this.a=d},
yy:function yy(d){this.a=d},
aaC:function aaC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aBW:function aBW(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cc$=d
_.ap$=e
_.c=_.a=null},
bM8:function bM8(d,e){this.a=d
this.b=e},
aiz:function aiz(d){this.a=d},
aPi:function aPi(d,e){var _=this
_.d=$
_.e=!1
_.cc$=d
_.ap$=e
_.c=_.a=null},
d6F:function d6F(d){this.a=d},
d6E:function d6E(d){this.a=d},
Hu:function Hu(d){this.a=d},
ai3:function ai3(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cQI:function cQI(d){this.a=d},
cQk:function cQk(){},
cQl:function cQl(){},
cQm:function cQm(){},
cQn:function cQn(){},
cQo:function cQo(){},
cQp:function cQp(d,e,f){this.a=d
this.b=e
this.c=f},
cQq:function cQq(d){this.a=d},
cQr:function cQr(){},
cQs:function cQs(){},
cQg:function cQg(d,e){this.a=d
this.b=e},
cQh:function cQh(d){this.a=d},
cQJ:function cQJ(){},
cQi:function cQi(){},
cQj:function cQj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cQ5:function cQ5(d,e,f){this.a=d
this.b=e
this.c=f},
cQ3:function cQ3(d){this.a=d},
cQ4:function cQ4(d){this.a=d},
cQW:function cQW(d,e){this.a=d
this.b=e},
cQV:function cQV(d){this.a=d},
cPR:function cPR(d,e,f){this.a=d
this.b=e
this.c=f},
cPS:function cPS(d,e){this.a=d
this.b=e},
cPT:function cPT(d){this.a=d},
cPU:function cPU(){},
cPV:function cPV(d,e){this.a=d
this.b=e},
cPW:function cPW(d){this.a=d},
cPX:function cPX(d,e){this.a=d
this.b=e},
cPY:function cPY(d,e){this.a=d
this.b=e},
cPZ:function cPZ(d){this.a=d},
cRt:function cRt(d){this.a=d},
cRu:function cRu(d){this.a=d},
cRv:function cRv(d){this.a=d},
cRg:function cRg(d){this.a=d},
cRh:function cRh(d,e,f){this.a=d
this.b=e
this.c=f},
cRi:function cRi(d){this.a=d},
cQ_:function cQ_(d){this.a=d},
cQx:function cQx(){},
cQy:function cQy(){},
cQz:function cQz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQw:function cQw(d){this.a=d},
cQf:function cQf(d,e){this.a=d
this.b=e},
cR1:function cR1(){},
cR0:function cR0(d){this.a=d},
cRj:function cRj(){},
cRk:function cRk(d,e){this.a=d
this.b=e},
cR2:function cR2(d){this.a=d},
cR3:function cR3(d,e){this.a=d
this.b=e},
cQH:function cQH(){},
cQ6:function cQ6(d){this.a=d},
cQ7:function cQ7(d){this.a=d},
cQ8:function cQ8(d){this.a=d},
cQ9:function cQ9(d){this.a=d},
cQb:function cQb(d){this.a=d},
cQa:function cQa(d,e){this.a=d
this.b=e},
cQc:function cQc(d,e){this.a=d
this.b=e},
cR5:function cR5(){},
cR4:function cR4(d,e){this.a=d
this.b=e},
cQe:function cQe(d,e){this.a=d
this.b=e},
cQd:function cQd(d,e){this.a=d
this.b=e},
cQC:function cQC(d){this.a=d},
cQB:function cQB(d){this.a=d},
cQA:function cQA(d,e){this.a=d
this.b=e},
cPO:function cPO(d,e){this.a=d
this.b=e},
cPP:function cPP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cPN:function cPN(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cPM:function cPM(d,e,f,g,h,i,j,k,l,m){var _=this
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
cPI:function cPI(d){this.a=d},
cPJ:function cPJ(d,e){this.a=d
this.b=e},
cPH:function cPH(d,e){this.a=d
this.b=e},
cPL:function cPL(){},
cPK:function cPK(d,e){this.a=d
this.b=e},
cQO:function cQO(d,e){this.a=d
this.b=e},
cQN:function cQN(d,e){this.a=d
this.b=e},
cQK:function cQK(d,e){this.a=d
this.b=e},
cR7:function cR7(d,e){this.a=d
this.b=e},
cR6:function cR6(d,e){this.a=d
this.b=e},
cQF:function cQF(d,e){this.a=d
this.b=e},
cQE:function cQE(d,e){this.a=d
this.b=e},
cQG:function cQG(d){this.a=d},
cQD:function cQD(d){this.a=d},
cQv:function cQv(d,e){this.a=d
this.b=e},
cQu:function cQu(d,e){this.a=d
this.b=e},
cRo:function cRo(d){this.a=d},
cRp:function cRp(d){this.a=d},
cRq:function cRq(d){this.a=d},
cRr:function cRr(d){this.a=d},
cRs:function cRs(d){this.a=d},
cQY:function cQY(d,e){this.a=d
this.b=e},
cQZ:function cQZ(d,e){this.a=d
this.b=e},
cQX:function cQX(d){this.a=d},
cR_:function cR_(d){this.a=d},
cQt:function cQt(d,e,f){this.a=d
this.b=e
this.c=f},
cPQ:function cPQ(d){this.a=d},
cRe:function cRe(){},
cRf:function cRf(){},
cRn:function cRn(d,e,f){this.a=d
this.b=e
this.c=f},
cRm:function cRm(d){this.a=d},
cRl:function cRl(d,e){this.a=d
this.b=e},
cQU:function cQU(){},
cQS:function cQS(d,e){this.a=d
this.b=e},
cQR:function cQR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQT:function cQT(){},
cQP:function cQP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cQQ:function cQQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQ0:function cQ0(d){this.a=d},
cQ2:function cQ2(d,e){this.a=d
this.b=e},
cQ1:function cQ1(d,e){this.a=d
this.b=e},
cR9:function cR9(d){this.a=d},
cRa:function cRa(d,e){this.a=d
this.b=e},
cRb:function cRb(){},
cRc:function cRc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cRd:function cRd(d){this.a=d},
cR8:function cR8(d){this.a=d},
cQL:function cQL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cQM:function cQM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Yq:function Yq(d,e){this.c=d
this.a=e},
HW:function HW(d,e){this.c=d
this.a=e},
ajk:function ajk(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=$
_.c=_.a=null},
d9C:function d9C(d){this.a=d},
d9G:function d9G(d){this.a=d},
d9H:function d9H(d,e){this.a=d
this.b=e},
d9I:function d9I(d){this.a=d},
d9J:function d9J(d){this.a=d},
d9j:function d9j(d){this.a=d},
d9v:function d9v(d,e){this.a=d
this.b=e},
d9x:function d9x(d){this.a=d},
d9w:function d9w(){},
d9F:function d9F(){},
d9E:function d9E(d){this.a=d},
d9B:function d9B(d){this.a=d},
d9y:function d9y(d){this.a=d},
d9z:function d9z(d){this.a=d},
d9A:function d9A(d){this.a=d},
d9K:function d9K(d,e){this.a=d
this.b=e},
d9L:function d9L(d){this.a=d},
d9M:function d9M(d,e,f){this.a=d
this.b=e
this.c=f},
d9N:function d9N(d){this.a=d},
d9O:function d9O(d,e){this.a=d
this.b=e},
d9u:function d9u(d,e,f){this.a=d
this.b=e
this.c=f},
d9p:function d9p(d,e){this.a=d
this.b=e},
d9q:function d9q(d){this.a=d},
d9m:function d9m(){},
d9n:function d9n(d,e,f){this.a=d
this.b=e
this.c=f},
d9l:function d9l(d,e,f){this.a=d
this.b=e
this.c=f},
d9o:function d9o(d,e,f){this.a=d
this.b=e
this.c=f},
d9t:function d9t(){},
d9D:function d9D(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
d9s:function d9s(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d9r:function d9r(d){this.a=d},
d9k:function d9k(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
adZ:function adZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
c6X:function c6X(){},
c7_:function c7_(){},
c6Z:function c6Z(d,e,f){this.a=d
this.b=e
this.c=f},
c6Y:function c6Y(d,e,f){this.a=d
this.b=e
this.c=f},
c6W:function c6W(){},
c70:function c70(d,e,f){this.a=d
this.b=e
this.c=f},
aEZ:function aEZ(d){this.a=d},
aNb:function aNb(d){this.a=d},
aE4:function aE4(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bSO:function bSO(d){this.a=d},
aQj:function aQj(d,e,f){this.b=d
this.c=e
this.a=f},
d8B:function d8B(d,e){this.a=d
this.b=e},
acJ:function acJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
acK:function acK(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
bYY:function bYY(d){this.a=d},
bYZ:function bYZ(d,e){this.a=d
this.b=e},
bZ_:function bZ_(d){this.a=d},
bZ2:function bZ2(){},
bZ0:function bZ0(d){this.a=d},
bZ1:function bZ1(d){this.a=d},
ajF:function ajF(){},
akX:function akX(){},
al2:function al2(){},
awJ:function awJ(d,e,f,g){var _=this
_.dn$=d
_.aC$=e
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
aLY:function aLY(){},
ayq:function ayq(d,e){this.c=d
this.a=e},
aNx:function aNx(d,e,f){var _=this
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
a1f(d){var w=0,v=A.k(x.dk),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$a1f=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=A.qf(d)
if(J.ap(l)===0){u=null
w=1
break}t=4
w=7
return A.b(A.Ql(A.cX(l,0,null),null).aS(0,B.eV),$async$a1f)
case 7:r=f
w=r.b>=200&&r.b<300?8:9
break
case 8:q=B.aS.cI(0,r.w)
w=J.ap(q)!==0?10:11
break
case 10:w=12
return A.b(A.a1g(l,r.w,!0),$async$a1f)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.W(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:w=13
return A.b(A.a1h(l),$async$a1f)
case 13:m=f
u=m==null?null:B.aS.cI(0,m)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$a1f,v)},
a_p(d,e,f){return C.egN(d,e,f)},
egN(a3,a4,a5){var w=0,v=A.k(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a_p=A.f(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=A.dMI()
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
case 9:if(!(J.ap(r)<a5)){w=10
break}w=11
return A.b(a0.a6("mapas_conteudo").ix(0).np(J.ap(r),J.ap(r)+999).aS(0,B.i_),$async$a_p)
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
return A.b(a0.a6("mapas_conteudo").ix(0).ah(m,l).ca(a5).aS(0,B.bt),$async$a_p)
case 19:k=a7
j=J.dh(k,g)
if(!J.bJ(j)){d=j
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
return A.j($async$a_p,v)}},D,F,G,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[8],C)
D=c[60]
F=c[61]
G=c[62]
E=c[55]
C.EM.prototype={}
C.atN.prototype={
vu(d){return this.bSZ(d)},
bSZ(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$vu=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.t(A.aN("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.b1(0),$async$vu)
case 7:if(!J.x(q,r.b)){w=1
break}w=8
return A.b(A.aoc(k),$async$vu)
case 8:p=f
if(!J.x(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.aUY(p),$async$vu)
case 12:w=10
break
case 11:w=13
return A.b(m.L1(k),$async$vu)
case 13:A.a1e(k,!1)
case 10:w=14
return A.b(m.hh(1),$async$vu)
case 14:if(!J.x(q,r.b)){w=1
break}w=15
return A.b(m.dV(0),$async$vu)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.W(j)
n=A.ak(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$vu,v)},
hD(){var w=0,v=A.k(x.H),u=this
var $async$hD=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.b1(0),$async$hD)
case 2:return A.i(null,v)}})
return A.j($async$hD,v)},
lJ(){var w=0,v=A.k(x.H),u=this
var $async$lJ=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.p(),$async$lJ)
case 2:return A.i(null,v)}})
return A.j($async$lJ,v)}}
C.anQ.prototype={
B(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.o(999)
if(v){u=A.aS(B.f,D.I9,B.Bb,p,D.bhW,p,p,q.y,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iQ,p),"Bloco anterior",B.eF)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.fk(p,D.cQ,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iQ,p)
u=A.ds(B.w,A.F(A.a([u,A.aS(B.f,D.aD7,p,p,A.ae(t?B.Mj:B.kJ,p,p,p,p,22),p,D.av3,q.x,B.U,p,r,s,B.eF),A.aS(B.f,D.I9,B.Bb,p,D.bgK,p,p,q.z,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iQ,p),"Pr\xf3ximo bloco",B.eF),A.aS(B.f,D.I9,B.Bb,p,D.beu,p,p,q.Q,B.U,p,A.fk(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.iQ,p),"Parar narra\xe7\xe3o",B.eF)],x.p),B.j,p,B.ah,B.G,0,p,p),B.h,B.b2)}else{u=A.bY(D.cQ,p,p,p,p,B.f,p,B.p8,B.Y6,p,new A.bc(A.o(12),B.x),p,p,p)
u=A.ds(B.w,A.d4(D.bfZ,D.av3,A.c(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.hR,p,p,p),q.x,u),B.h,B.b2)}return A.aL(!1,B.B,!0,o,new A.a0(p,52,new A.aH(B.R,p,B.Z,B.r,A.a([A.cE(0,A.aT(u,p,p,p),p),A.b7(0,A.cM(D.aCa,A.fl(D.aOT,p,p,p,3,p,p,B.l.a_(w,0,1),D.axh),B.Y,p),p,p,0,0,p,p)],x.p),p),p),B.h,B.W1,0,D.e2r,p,p,p,p,B.N)}}
C.WC.prototype={
M(){return new C.aPS(null,null)}}
C.aPS.prototype={
a0(){var w,v=this
v.a4()
w=A.cc(null,D.aYA,null,1,null,v)
v.d!==$&&A.bP()
v.d=w},
ba(){var w,v=this
v.bM()
w=v.c
w.toString
if(A.a5(w,B.aX,x.w).w.ax){w=v.d
w===$&&A.d()
w.b1(0)
w.sA(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.d()
w.mn(0,0)},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b1v()},
B(d){var w=null,v=A.a5(d,B.aX,x.w).w,u=this.d
u===$&&A.d()
return new A.eP(!0,new A.dH(new A.a0(32,32,A.db(u,new C.d8c(this,v.ax),w,w),w),w),w)}}
C.aIE.prototype={
aF(d,e){var w,v,u,t,s,r,q=this,p=new A.r(e.a/2,e.b/2)
if(q.e){$.aC()
w=A.aY()
w.r=q.d.j(0.32).gA(0)
w.b=B.ba
w.c=2
d.aO(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.l.a1(v+D.c11[t],1)
$.aC()
r=new A.cV(B.aZ,B.aO,B.b3,B.b5,B.b1)
r.r=u.j((1-s)*0.55*w).gA(0)
r.b=B.ba
r.c=1.7
d.aO(p,5+10*s,r)}},
cW(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.q(0,w.d)||d.e!==w.e}}
C.iy.prototype={}
C.qj.prototype={}
C.i5.prototype={
aKe(d){var w=this
return new C.i5(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)}}
C.BL.prototype={}
C.a3x.prototype={}
C.yy.prototype={
n(d){return this.a},
$ibn:1}
C.aaC.prototype={
M(){return new C.aBW(null,null)}}
C.aBW.prototype={
a0(){var w,v,u=this,t=null
u.a4()
w=A.cc(t,D.aY6,t,1,t,u)
u.d!==$&&A.bP()
u.d=w
v=B.l.a_(u.a.e*0.16,0,0.55)
w=A.dc(new A.f3(v,v+0.42,B.fu),w,t)
u.e!==$&&A.bP()
u.e=w},
ba(){var w,v,u=this
u.bM()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.a5(w,B.aX,x.w).w
v=u.d
if(w.ax){v===$&&A.d()
v.sA(0,1)}else{v===$&&A.d()
v.c9(0)}},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b_U()},
B(d){var w=this.a.c,v=this.e
v===$&&A.d()
return A.db(v,new C.bM8(this,w),null,null)}}
C.aiz.prototype={
M(){return new C.aPi(null,null)}}
C.aPi.prototype={
a0(){var w,v=this
v.a4()
w=A.cc(null,D.aY4,null,1,null,v)
v.d!==$&&A.bP()
v.d=w},
ba(){var w,v,u=this
u.bM()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.a5(w,B.aX,x.w).w
v=u.d
if(w.ax){v===$&&A.d()
v.sA(0,0.35)}else{v===$&&A.d()
v.h2(0)}},
p(){var w=this.d
w===$&&A.d()
w.p()
this.b1k()},
B(d){var w=null,v=this.d
v===$&&A.d()
return new A.ea(!0,new A.eP(!0,new A.dH(A.db(v,new C.d6F(this),w,w),w),w),w)}}
C.Hu.prototype={
M(){var w=$.aD()
return new C.ai3(B.DP,D.a8w,D.cxa,B.t,B.t,B.t,D.a8x,B.uY,D.Nw,D.Nx,D.uK,new A.cI(B.bm,w),new A.cI(B.bm,w))}}
C.ai3.prototype={
a0(){var w=this
w.a4()
w.a.toString
w.k2=null
w.GA()},
p(){var w=this.k4,v=$.aD()
w.a3$=v
w.Z$=0
w=this.ok
w.a3$=v
w.Z$=0
this.a7()},
gBp(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bJ(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.bRU[v]
t=u.a
s=A.dL(t)
w.push(new C.iy("materia:"+A.a8(s," ","-"),t,n,u.b,p+t+o,"","","",t))}return w}w=A.a([],x.A)
for(t=J.ai(this.d);t.t();){s=t.gC(t)
r=s.a
q=A.dL(r)
w.push(new C.iy("materia:"+A.a8(q," ","-"),r,n,A.AD(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaFM(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.bUC[w]
u=v.b
t=v.c
s.push(new C.iy("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
Zt(d){var w
if(d==="materias")return this.gBp()
if(d==="sumulas")return this.gaFM()
w=J.cC(this.e,new C.cQI(d))
w=A.B(w,w.$ti.i("G.E"))
return w},
gaGu(){var w=A.B(this.gBp(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaFM())
return w},
GA(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$GA=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.x_(),$async$GA)
case 3:t=5
r.a.toString
o=A.dww().c_(new C.cQk())
r.a.toString
n=C.aTB().c_(new C.cQl())
m=C.ehf().c_(new C.cQm())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.ep(A.a([o,n,A.ep(A.a([m,C.aTG().c_(new C.cQn())],x.cY),!1,l).b5(new C.cQo(),k)],x.G),!1,k),$async$GA)
case 8:q=e
if(r.c==null){w=1
break}p=C.aTg(l.a(J.w(q,2)))
r.l(new C.cQp(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.cQq(r))
w=7
break
case 4:w=2
break
case 7:i=A.h4(J.cC(r.e,new C.cQr()))
if(i!=null)C.aTA(i).c_(new C.cQs())
r.Mq()
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$GA,v)},
Mq(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Mq=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k2!=null){w=1
break}t=4
q=new A.zm()
w=7
return A.b(q.pA(),$async$Mq)
case 7:p=e
w=8
return A.b(q.I4(p),$async$Mq)
case 8:o=e
if(r.c!=null)r.l(new C.cQg(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.cQh(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Mq,v)},
Ow(d){return this.bsD(d)},
bsD(d){var w=0,v=A.k(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Ow=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bf(),$async$Ow)
case 7:r=f
q=A.bd(J.w(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bv(x.j.a(B.T.bB(0,q,null)),C.dxj(),x.N).bG(0,new C.cQJ())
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
return A.j($async$Ow,v)},
x_(){return this.bbc()},
bbc(){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$x_=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:j={}
w=3
return A.b(r.Ow("vj:favoritos"),$async$x_)
case 3:i=a1
w=4
return A.b(r.Ow("vj:recentes"),$async$x_)
case 4:h=a1
w=5
return A.b(A.Ef("mapas_mentais"),$async$x_)
case 5:g=a1
f=x.N
e=x.P
j.a=A.C(f,e)
t=7
w=10
return A.b(A.bf(),$async$x_)
case 10:q=a1
p=A.bd(J.w(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.T.bB(0,p,null)
if(x.f.b(o))j.a=J.m4(o,new C.cQi(),f,e)}t=2
w=9
break
case 7:t=6
d=s.pop()
n=A.W(d)
m=A.ak(d)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dio(),$async$x_)
case 11:k=a1
if(r.c==null){w=1
break}r.l(new C.cQj(j,r,k,g,i,h))
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$x_,v)},
xu(){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$xu=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bf(),$async$xu)
case 6:r=e
w=7
return A.b(r.aR("String","vj:favoritos",B.T.bu(s.w,null)),$async$xu)
case 7:o=s.x
w=8
return A.b(r.aR("String","vj:recentes",B.T.bu(A.c3(o,0,A.cG(60,"count",x.S),A.T(o).c).bA(0),null)),$async$xu)
case 8:w=9
return A.b(r.aR("String","vj:metadados",B.T.bu(s.Q,null)),$async$xu)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.W(m)
p=A.ak(m)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$xu,v)},
aCV(d,e,f,g,h,i){var w=x.N,v=A.c6(this.Q,w,x.P)
v.m(0,d,A.Z(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
Bo(d,e,f,g,h,i){return this.b5S(d,e,f,g,h,i)},
bu_(d,e,f,g,h){return this.Bo(d,e,f,g,h,"")},
bu0(d,e,f,g,h){return this.Bo(d,"",e,f,g,h)},
btZ(d,e,f,g){return this.Bo(d,"",e,f,"",g)},
adW(d,e,f){return this.Bo(d,"",e,f,"","")},
b5S(d,e,f,g,h,i){var w=0,v=A.k(x.H),u=this,t,s
var $async$Bo=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aCV(d,e,f,g,h,i)
u.l(new C.cQ5(u,s,d))
w=2
return A.b(u.xu(),$async$Bo)
case 2:A.J7("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.aTV(d,t==null?B.c1:t,s)
return A.i(null,v)}})
return A.j($async$Bo,v)},
ZV(d,e,f,g,h){return this.bub(d,e,f,g,h)},
bub(d,e,f,g,h){var w=0,v=A.k(x.H),u=this,t
var $async$ZV=A.f(function(i,j){if(i===1)return A.h(j,v)
for(;;)switch(w){case 0:u.aCV(d,"",e,f,g,h)
u.l(new C.cQW(u,d))
w=2
return A.b(u.xu(),$async$ZV)
case 2:A.xA("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.dnV(d,t==null?B.c1:t)
A.Qu(g,1,"mapas_mentais",e.b,1)
return A.i(null,v)}})
return A.j($async$ZV,v)},
Aq(d,e){return this.b3M(d,e)},
aqB(d){return this.Aq(d,null)},
b3M(a0,a1){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Aq=A.f(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.ok.cD(0,B.ci)
r.l(new C.cPR(r,a0,a1))
t=4
j=a0.c
w=j==="materias"?7:9
break
case 7:i={}
j=r.d
h=a0.x
q=A.dh8(j,h.length===0?a0.b:h)
j=q
g=j==null?null:j.c
if(g==null)g=D.Nw
i.a=g
w=g.length===0&&C.IS()!=null?10:11
break
case 10:t=13
w=16
return A.b(A.alL(a0.b),$async$Aq)
case 16:p=a3
o=A.a([],x._)
for(j=J.ai(p);j.t();){n=j.gC(j)
J.bl(o,new A.pV(n.a,n.c,D.Nx))}i.a=o
t=4
w=15
break
case 13:t=12
e=s.pop()
m=A.W(e)
l=A.ak(e)
w=15
break
case 12:w=4
break
case 15:case 11:if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cPS(i,r))
w=a1!=null?17:18
break
case 17:w=19
return A.b(r.LB(a1),$async$Aq)
case 19:case 18:w=8
break
case 9:w=j==="sumulas"||j==="jurisprudencia"?20:22
break
case 20:if(r.c!=null)r.l(new C.cPT(r))
w=21
break
case 22:r.a.toString
w=23
return A.b(C.aTA(a0).c_(new C.cPU()),$async$Aq)
case 23:k=a3
if(r.c!=null){o=r.dx
o=o==null?null:o.a
o=o!==a0.a}else o=!0
if(o){w=1
break}r.l(new C.cPV(r,k))
case 21:case 8:t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c!=null)r.l(new C.cPW(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$Aq,v)},
LB(d){return this.b4j(d)},
b4j(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$LB=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=r.dx
if(m==null){w=1
break}r.ok.cD(0,B.ci)
r.l(new C.cPX(r,d))
if(d.c.length!==0){w=1
break}t=4
p=d.a
w=7
return A.b(A.aTH(m.b,p),$async$LB)
case 7:q=f
if(r.c!=null){o=r.dy
p=(o==null?null:o.a)!==p}else p=!0
if(p){w=1
break}r.l(new C.cPY(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.l(new C.cPZ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$LB,v)},
bu7(){var w,v=this
if(v.dy!=null){v.l(new C.cRt(v))
v.ok.cD(0,B.ci)
return}if(v.dx!=null){v.l(new C.cRu(v))
v.ok.cD(0,B.ci)
return}if(v.at!=="todos"){v.l(new C.cRv(v))
return}v.a.toString
w=v.c
w.toString
A.fR(w)},
rJ(d,e,f,g,h){return this.bGj(d,e,f,g,h)},
bGi(d,e,f,g){return this.rJ(d,e,f,g,"")},
aFo(d,e,f,g){return this.rJ("",d,e,f,g)},
bGj(a4,a5,a6,a7,a8){var w=0,v=A.k(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$rJ=A.f(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.alP(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cO(a7,A.Q("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.aw(x.N)
for(g=J.ai(D.oZ.gbW(D.oZ));g.t();){f=g.gC(g)
if(q.f.U(0,A.m(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k2===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.OV(),$async$rJ)
case 5:w=1
break
case 4:w=6
return A.b(q.bht(h),$async$rJ)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.m(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.Ar(e,a1,a5,p,a7,a8),$async$rJ)
case 9:w=1
break
case 8:h=q.k2===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.OV(),$async$rJ)
case 12:w=1
break
case 11:q.l(new C.cRg(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.bl(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.bl(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.bl(n,a4)
m=J.AM(n," ")
q.a.toString
w=17
return A.b(C.ell().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$rJ)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.U(0,l.d+"|mapa_mental")
q.l(new C.cRh(q,l,k))
w=18
return A.b(q.Ar(l,a1,a5,p,a7,a8),$async$rJ)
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
n.aA(A.bU(null,null,null,null,null,B.r,null,A.c(j instanceof C.yy?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.kw,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.cRi(q))
w=r.pop()
break
case 16:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$rJ,v)},
Ar(d,e,f,g,h,i){return this.b4s(d,e,f,g,h,i)},
b4s(d,e,f,g,h,i){var w=0,v=A.k(x.H),u,t=this,s,r
var $async$Ar=A.f(function(j,k){if(j===1)return A.h(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ZV(e,f,g,h,i),$async$Ar)
case 3:s=t.c
if(s==null){w=1
break}r=A.bx(new C.cQ_(d),null,x.H)
w=4
return A.b(A.ag(s,!1).aD(r),$async$Ar)
case 4:case 1:return A.i(u,v)}})
return A.j($async$Ar,v)},
bht(d){var w,v=null,u=D.oZ.gbV(D.oZ),t=u.hz(u,new C.cQx())
u=D.oZ.gbV(D.oZ)
w=u.eX(u,new C.cQy()).bA(0)
u=this.c
u.toString
return A.d0(B.F,v,new C.cQz(this,t,d,w),v,u,!0,!0,!0,v,v,!1,!1,x.N)},
atr(d,e,f,g,h){var w,v,u,t=null,s=A.o(g?18:14),r=g?58:40,q=g?58:40,p=B.bQ.j(g?0.3:0.14),o=g?A.a3(B.dB.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.p(t,A.ae(m,l,t,t,t,g?32:23),B.h,t,t,new A.q(p,t,o,t,t,t,B.ac),t,q,t,t,t,t,t,r)
r=n[0]
r=A.ds(B.ab,A.c(r,t,1,t,t,!1,A.a7(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.K,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.b2)
q=g?5:4
p=x.p
q=A.a([r,new A.a0(t,q,t,t)],p)
if(g)q.push(A.c(n[1],t,2,B.u,t,t,A.a7(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.c(n[1],t,3,B.QS,t,!0,B.vQ,t,t,t))
w=A.u(q,B.n,t,B.ah,B.e,0,B.i)
r=e.a
q=x.O
v=new C.aaC(g,h,f,new A.K("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.bA4:t
m=g?t:D.aQj
l=g?B.bQ:B.cr
l=A.a3(l,g?1.6:1)
u=g?A.a([new A.bM(0,B.as,B.bQ.j(0.28),B.hN,18)],x.V):t
p=g?A.cM(s,new A.aH(B.R,t,B.Z,B.r,A.a([D.cZz,new A.y(B.YG,A.u(A.a([A.F(A.a([k,B.du,A.R(w,1)],p),B.j,t,B.d,B.e,0,t,t),B.y,new A.bX(B.aH,t,t,v,t)],p),B.j,t,B.d,B.e,0,B.i),t)],p),t),B.Y,t):new A.y(D.aZW,A.F(A.a([k,B.rp,A.R(w,1),B.ai,v],p),B.j,t,B.d,B.e,0,t,t),t)
return A.aL(!1,B.B,!0,s,A.ar(!1,s,!0,A.p(t,p,B.h,t,new A.aA(0,1/0,o,1/0),new A.q(m,t,l,s,u,n,B.k),t,t,t,t,B.U,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cQf(d,e),t,t,t,t,t,t,t),B.h,B.F,0,new A.K("mapas-formato-"+r,q),t,t,t,t,B.N)},
OV(){var w=0,v=A.k(x.H),u=this,t
var $async$OV=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.d0(B.F,null,new C.cR1(),null,t,!0,!0,!1,null,null,!1,!1,x.H),$async$OV)
case 2:return A.i(null,v)}})
return A.j($async$OV,v)},
B(d){var w,v,u=this,t=null,s=A.a([u.dx==null?u.bHg(d):u.bHh(d)],x.p)
if(u.k1){w=B.z.j(0.86)
v=A.o(22)
s.push(A.cE(0,new A.fn(w,!0,A.aT(A.p(t,D.aTY,B.h,t,t,new A.q(B.v,t,A.a3(B.cr,1),v,t,t,B.k),t,t,t,t,B.C0,t,t,300),t,t,t),t),t))}return A.aL(!1,B.B,!0,t,new A.aH(B.R,t,B.Z,B.r,s,t),B.h,B.P,0,t,t,t,t,t,B.N)},
bHg(d){var w,v,u=this,t=null,s=A.a5(d,B.X,x.w).w.a.a>=1024,r=s?56:16,q=B.b.u(u.ax).length!==0,p=q?u.bCY():C.dNp(u.Zt(u.as),u.ax),o=new C.cRj(),n=u.arq(d,s),m=s?n:n-32,l=x.p
m=A.a([new A.d3(new A.aH(B.R,t,B.Z,B.h,A.a([new A.y(new A.M(0,m,0,0),u.b9z(s),t),u.bu3(d)],l),t),t),new A.iD(new A.M(r,14,r,0),new A.d3(o.$1(u.b7l()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iD(new A.M(r,16,r,48),new A.d3(o.$1(A.u(A.a([A.c(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,B.hg,t,t,t),B.y,new C.cRk(u,p).$0()],l),B.aD,t,B.d,B.e,0,B.i)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iD(new A.M(r,20,w,0),new A.d3(o.$1(u.bEv()),t),t),new A.iD(new A.M(r,24,r,0),new A.d3(o.$1(u.bi8()),t),t),new A.iD(new A.M(r,24,r,48),new A.d3(o.$1(u.bEx()),t),t)],l))}return A.nq(t,B.r,t,B.E,B.bO,t,t,!1,t,t,B.C,m)},
bCY(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=A.dL(a0.ax),a3=A.a([],x.A),a4=A.aw(x.N)
for(w=a0.gaGu(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=A.dL(t.b+" "+t.d)
if(A.fd(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.ai(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.J)(s),++u){m=s[u]
l=m.a
k=A.dL(l)
if(A.fd(k,a2,0)){t=B.c.f7(a0.gBp(),new C.cR2(v),new C.cR3(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iy(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.J)(k),++g){f=k[g]
e=f.b
d=A.dL(e)
if(!A.fd(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iy(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.c3(a3,0,A.cG(100,"count",x.S),x.L).bA(0)},
bu3(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="PlayfairDisplay",a0=x.w,a1=A.a5(a3,B.X,a0).w.a.a>=1024,a2=a1?0:A.a5(a3,B.bi,a0).w.r.b
a0=this.arq(a3,a1)
w=A.cE(0,new A.mA(A.dq("assets/images/praticar/mapas-mentais-hero.webp",D.T5,e,e,e,e,new C.cQH(),!1,B.b_,B.b0,!0,e,e,e,e,e),D.T5,e),e)
v=a1?56:16
u=a1?16:14+a2
t=a1?56:16
s=a1?14:18
r=B.z.j(0.42)
q=B.f.j(0.14)
q=A.aL(!1,B.B,!0,e,A.ar(!1,e,!0,B.Ql,B.ap,!0,e,e,e,e,e,e,e,e,e,e,e,this.gaAo(),e,e,e,e,e,e,e),B.h,r,0,e,e,new A.f9(0,new A.an(q,1,B.A,-1)),e,e,B.N)
r=a1?8:14
p=a1?25:28
o=x.g5
p=A.c("Mapas",e,e,e,e,e,A.a7(e,e,B.f,e,e,e,e,e,d,e,e,p,e,e,B.aC,e,1.02,!0,e,e,e,e,e,A.a([new A.eN(B.z,B.L,8)],o),e,e),e,e,e)
n=a1?27:30
o=A.c("Mentais",e,e,e,e,e,A.a7(e,e,A.cW(4290807036),e,e,e,e,e,d,e,e,n,B.bk,e,B.D,e,1.02,!0,e,e,e,e,e,A.a([new A.eN(A.cW(2796049911),B.L,14)],o),e,e),e,e,e)
n=a1?5:8
m=x.p
l=A.F(A.a([A.p(e,e,B.h,e,e,new A.q(e,e,e,A.o(999),e,D.bBi,B.k),e,e,e,e,e,e,e,3),B.jr,D.b2T],m),B.aD,e,B.d,B.e,0,e,e)
k=a1?8:9
j=this.r
if(j==null)i="Contando mapas mentais..."
else i=j===1?"1 mapa mental dispon\xedvel":A.AD(j)+" mapas mentais dispon\xedveis"
h=B.z.j(0.48)
g=A.o(999)
f=A.a3(B.dB.j(0.58),1)
return A.p(e,new A.aH(B.R,e,B.Z,B.r,A.a([w,D.cZl,D.cZV,A.cE(0,new A.y(new A.M(v,u,t,s),A.u(A.a([q,new A.a0(e,r,e,e),p,o,new A.a0(e,n,e,e),new A.ol(l,e),new A.a0(e,k,e,e),A.bu(e,e,e,new A.eP(!0,new A.bX(B.ab,e,e,new A.b9(D.aDt,A.ds(B.ab,A.p(e,A.F(A.a([D.bfE,B.mk,A.c(i,e,1,e,e,e,D.dpw,e,e,e)],m),B.j,e,B.d,B.G,0,e,e),B.h,e,e,new A.q(h,e,f,g,B.a58,e,B.k),e,e,D.e_6,e,B.on,e,e,e),B.h,B.b2),e),e),e),!1,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,i,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a8,e),B.br],m),B.n,e,B.d,B.e,0,B.i),e),e)],m),e),B.Y,e,e,D.aDU,e,a0,D.dZR,B.tR,e,e,e,e)},
arq(d,e){var w,v,u=e?0:A.a5(d,B.bi,x.w).w.r.b,t=A.cr(d,B.bF)
t=t==null?null:t.gbZ()
w=(t==null?B.aT:t).aP(0,10)/10
v=w>1?B.l.a_((w-1)*160,0,110):0
return(e?225:250+u)+v},
b7l(){var w=this,v=null,u=A.o(26),t=A.a3(B.cr,1)
return A.p(v,A.F(A.a([w.Wt(B.d6,"Favoritos",new C.cQ6(w)),w.Wt(B.ee,"Recentes",new C.cQ7(w)),w.Wt(B.ds,"Sugeridos",new C.cQ8(w)),w.Wt(B.hB,"Sobre",new C.cQ9(w))],x.p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.q(B.v,v,t,u,v,v,B.k),v,v,D.dY3,v,D.b1v,v,v,v)},
Wt(d,e,f){var w=null
return A.R(A.aL(!1,B.B,!0,A.o(18),A.ar(!1,A.o(18),!0,new A.y(D.b1a,A.u(A.a([A.ae(d,B.dB,w,w,w,22),B.eP,A.c(e.toUpperCase(),w,1,B.u,w,w,D.dzT,w,w,w)],x.p),B.j,w,B.d,B.G,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.F,0,w,w,w,w,w,B.N),1)},
b9z(d){var w=this,v=null,u=w.adX(w.k4,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.cQb(w),w.ax),t=d?B.qp:B.tX,s=x.p
return A.p(v,new A.aH(B.R,v,B.Z,B.r,A.a([B.yK,new A.y(t,d?A.F(A.a([D.b2L,B.du,new A.a0(520,v,u,v)],s),B.j,v,B.d,B.e,0,v,v):A.u(A.a([D.dKh,B.a1,u],s),B.j,v,B.d,B.e,0,B.i),v)],s),v),B.Y,v,v,new A.q(v,v,v,B.cy,v,B.uu,B.k),v,v,D.dZQ,v,v,v,v,v)},
adX(d,e,f,g){var w=null,v=A.o(999),u=A.a3(B.f.j(0.15),1),t=A.a7(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.p(w,B.n8,B.h,w,w,D.U4,w,40,w,B.dp,w,w,w,40)
return A.p(w,A.cL(w,B.t,!1,w,!0,B.r,w,A.cP(),d,w,w,w,w,w,2,A.e7(w,B.mt,w,D.aZ1,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.aS(w,w,w,w,A.ae(B.cE,B.f.j(0.72),w,w,w,18),w,w,new C.cQc(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aJ,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.au,w,w,w,w,w,w,w,w,w,w,w,B.ih,!0,B.af,w,B.aW,w,w,w,w),B.h,w,w,new A.q(B.o3,w,u,v,w,w,B.k),w,60,D.e0w,w,w,w,w,w)},
agu(d){var w=null
return new A.y(B.cB,A.F(A.a([A.p(w,w,B.h,w,w,new A.q(B.bQ,w,w,A.o(999),w,w,B.k),w,20,w,w,w,w,w,4),B.O,A.R(A.c(d.toUpperCase(),w,1,B.u,w,w,B.R3,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)},
bEv(){var w,v=this,u=null,t=v.gBp(),s=v.c
s.toString
s=A.a5(s,B.X,x.w).w
w=v.agu("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.u(A.a([w,B.y,new A.a0(u,164,A.fQ(!0,180,u,new C.cR4(v,t),t.length,u,new A.M(0,0,s,0),B.dY,u,B.I,new C.cR5(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.i)},
bay(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.Dy[B.m.a1(e,8)],i=l.c
i.toString
i=A.a5(i,B.X,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.o(18)
i=i.a.a>=1024?176:148
t=A.o(18)
s=A.a3(j.j(0.42),1)
r=A.a([j.j(0.42),D.aSA,D.aSc],x.W)
q=A.b7(k,A.ae(l.O7(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.o(12)
n=A.a3(j.j(0.45),1)
o=A.p(k,A.ae(l.O7(d),j,k,k,k,21),B.h,k,k,new A.q(p,k,n,o,k,k,B.k),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?B.jW:B.d6
m=x.p
return A.aL(!1,B.B,!0,k,A.ar(!1,u,!0,A.p(k,new A.aH(B.R,k,B.Z,B.r,A.a([q,new A.y(B.bA,A.u(A.a([A.F(A.a([o,B.br,A.aS(k,k,k,k,A.ae(n,v?B.dB:B.a_,k,k,k,18),k,k,new C.cQd(l,d),k,k,k,p,B.eF)],m),B.j,k,B.d,B.e,0,k,k),B.br,A.c(C.dxf(d.b),k,2,B.u,k,k,D.dAC,k,k,k),B.ad,A.c(d.d,k,2,B.u,k,k,E.zK,k,k,k)],m),B.n,k,B.d,B.e,0,B.i),k)],m),k),B.Y,k,k,new A.q(k,k,s,t,B.a55,new A.aX(B.aY,B.b7,B.S,r,B.dg,k),B.k),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.K("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.cQe(l,d),k,k,k,k,k,k,k),B.h,B.F,0,k,k,k,k,k,B.N)},
bi8(){return A.u(A.a([this.agu("Explorar Cat\xe1logo"),B.y,A.dA(new C.cQC(this))],x.p),B.n,null,B.d,B.e,0,B.i)},
VU(d){return this.b3f(d)},
b3f(d){var w=0,v=A.k(x.H),u=this,t,s,r,q,p,o,n
var $async$VU=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.cPO(u,d))
t=d.a
s=u.Zt(t)
r=D.EI.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aD()
p=new A.cI(B.bm,t)
o=u.c
o.toString
w=2
return A.b(A.d0(B.P,null,new C.cPP(n,u,s,d,r,q,p),B.tc,o,!0,!0,!0,B.d3,null,!1,!0,x.H),$async$VU)
case 2:p.a3$=t
p.Z$=0
return A.i(null,v)}})
return A.j($async$VU,v)},
bt4(d,e){var w=this,v=null,u=D.Dy[B.m.a1(e,8)],t=d.a,s=B.c.k(w.w,t),r=w.f.U(0,t),q=A.o(16),p=x.O,o=A.o(16),n=A.a3(B.cr,1),m=A.ae(w.O7(d),u,new A.K("mapas-explorar-icone-"+t,p),v,v,27),l=x.p,k=A.a([A.c(d.b,v,2,B.u,v,v,B.Rf,v,v,v)],l),j=d.d
if(j.length!==0)k.push(A.c(j,v,1,B.u,v,v,B.ke,v,v,v))
m=A.a([new A.a0(44,44,m,v),B.V,A.R(A.u(k,B.n,v,B.ah,B.e,0,B.i),1)],l)
if(r)m.push(D.cNi)
l=s?"Remover dos favoritos":"Favoritar"
k=s?B.jW:B.d6
m.push(A.aS(v,v,v,v,A.ae(k,s?B.dB:B.a_,v,v,v,18),v,v,new C.cQN(w,d),v,v,v,l,B.eF))
m.push(E.CY)
return A.aL(!1,B.B,!0,q,A.ar(!1,v,!0,A.p(v,A.F(m,B.j,v,B.d,B.e,0,v,v),B.h,v,B.Ic,new A.q(v,v,n,o,v,v,B.k),v,v,v,v,B.BU,v,v,v),v,!0,v,v,v,v,new A.K("mapas-explorar-item-"+t,p),v,v,v,v,v,v,new C.cQO(w,d),v,v,v,v,v,v,v),B.Y,B.v,0,v,v,v,v,v,B.N)},
azZ(d,e){var w=null,v=D.Dy[B.m.a1(e,8)],u=x.p
return A.ar(!1,w,!0,A.p(w,A.F(A.a([A.ae(this.O7(d),v,w,w,w,24),B.cc,A.R(A.u(A.a([A.c(C.dxf(d.b),w,1,B.u,w,w,B.Gq,w,w,w),A.c(d.d,w,1,B.u,w,w,B.bs,w,w,w)],u),B.n,w,B.ah,B.e,0,B.i),1),B.V,A.ae(B.c0,B.f.j(0.42),w,w,w,16)],u),B.j,w,B.d,B.e,0,w,w),B.h,w,B.h4,w,w,w,w,w,D.b_c,w,w,w),w,!0,w,w,w,w,new A.K("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.cQK(this,d),w,w,w,w,w,w,w)},
bEx(){var w=this.gBp()
return A.u(A.a([this.agu("\xc1reas do Direito"),B.y,A.dA(new C.cR7(this,w))],x.p),B.n,null,B.d,B.e,0,B.i)},
ay0(d){var w,v,u,t=this,s=null
if(d.length===0)return t.FY("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.dA(new C.cQF(t,A.c3(d,0,A.cG(t.ch,"count",x.S),A.T(d).c).bA(0)))],w)
if(d.length>t.ch){u=A.hl(s,s,s,s,s,s,s,s,s,B.f,s,s,B.ix,s,s,B.nP,s,s,s,s)
B.c.v(v,A.a([B.J,A.h8(A.c("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.cQG(t),u)],w))}return A.u(v,B.aD,s,B.d,B.e,0,B.i)},
O7(d){var w,v=A.dL(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cn
if(B.b.k(v,"civil"))return B.n3
if(B.b.k(v,"constitucional"))return B.c5
if(B.b.k(v,"trabalho"))return B.hD
if(B.b.k(v,"tribut"))return B.n5
if(B.b.k(v,"administr"))return B.e2
if(B.b.k(v,"consumidor"))return B.M7
if(B.b.k(v,"previd"))return B.dS
if(B.b.k(v,"ambiental"))return B.qA
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cn
w=d.c
if(w==="materias")return B.bc
if(w==="constituicoes")return B.e2
if(w==="leis_penais")return B.cn
if(w==="estatutos")return B.i5
return B.bT},
bbs(d,e){var w,v=this,u=null,t=D.Dy[B.m.a1(e,8)],s=d.a,r=B.c.k(v.w,s),q=v.f.U(0,s),p=A.o(16),o=A.p(u,u,B.h,u,u,new A.q(t.j(0.24),u,A.a3(B.cr,1),D.aCc,u,u,B.k),u,14,u,B.qi,u,u,u,64),n=A.a3(B.cr,1),m=x.p,l=A.a([A.ae(v.O7(d),t,u,u,u,27),B.br],m)
if(q){w=A.o(6)
l.push(A.p(u,D.dIs,B.h,u,u,new A.q(D.aOt,u,A.a3(B.X0,1),w,u,u,B.k),u,u,u,u,B.KH,u,u,u))}w=r?B.jW:B.d6
l.push(A.aS(u,u,u,u,A.ae(w,r?B.dB:B.a_,u,u,u,18),u,u,new C.cQu(v,d),u,u,u,u,B.eF))
l=A.a([A.F(l,B.j,u,B.d,B.e,0,u,u),B.br,A.c(C.dxf(d.b),u,2,B.u,u,u,D.dCL,u,u,u)],m)
w=d.d
if(w.length!==0)B.c.v(l,A.a([B.co,A.c(w,u,1,B.u,u,u,E.zK,u,u,u)],m))
return A.aL(!1,B.B,!0,u,A.ar(!1,p,!0,A.u(A.a([o,A.R(A.p(u,A.u(l,B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.q(B.v,u,n,D.aBZ,u,u,B.k),u,u,u,u,B.mV,u,u,1/0),1)],m),B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,new A.K("mapas-item-"+s,x.O),u,u,u,u,u,u,new C.cQv(v,d),u,u,u,u,u,u,u),B.h,B.F,0,u,u,u,u,u,B.N)},
uS(d){return this.bI1(d)},
bI1(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o
var $async$uS=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.f7(t.gBp(),new C.cRo(s),new C.cRp(d))
q=A.dh8(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.h4(new A.S(o,new C.cRq(s),A.T(o).i("S<1>")))}w=5
return A.b(t.Aq(r,p),$async$uS)
case 5:w=1
break
case 4:w=B.b.S(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aFo(B.c.f7(t.gBp(),new C.cRr(d),new C.cRs(d)),"tema",d.b,B.b.u(B.c.gan(d.d.split("\xb7")))),$async$uS)
case 8:w=1
break
case 7:w=9
return A.b(t.aqB(d),$async$uS)
case 9:case 1:return A.i(u,v)}})
return A.j($async$uS,v)},
awc(d,e){var w=null,v=A.o(16),u=x.p
v=A.a([A.p(w,D.bbJ,B.h,w,w,new A.q(B.v,w,A.a3(B.cr,1),v,w,w,B.k),w,52,w,w,w,w,w,52),B.ar,A.c(d,w,w,w,w,w,D.as5,B.H,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.h8(B.cW,w,e,w)],u))
return new A.y(B.Z1,A.u(v,B.j,w,B.d,B.e,0,B.i),w)},
FY(d){return this.awc(d,null)},
Bq(d){return this.bv_(d)},
bv_(d){var w=0,v=A.k(x.H),u=this,t
var $async$Bq=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u.l(new C.cQY(u,d))
t=u.c
t.toString
w=2
return A.b(A.d0(B.F,null,new C.cQZ(u,d),null,t,!0,!0,!0,null,null,!1,!1,x.H),$async$Bq)
case 2:if(u.c!=null)u.l(new C.cR_(u))
return A.i(null,v)}})
return A.j($async$Bq,v)},
btf(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([q.atu(u[s],e),B.hf],w))
return A.u(v,B.aD,null,B.d,B.e,0,B.i)}return q.ay0(C.eoz(q.Zt(q.as),new A.aU(Date.now(),0,!1)))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.FY(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.J)(r),++s)B.c.v(v,A.a([q.atu(r[s],e),B.hf],w))
return A.u(v,B.aD,null,B.d,B.e,0,B.i)},
atu(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.c1
w=J.O(l)
v=C.dt(w.h(l,"label")).length===0?d:C.dt(w.h(l,"label"))
u=C.dt(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.o(16)
s=A.o(16)
r=A.o(16)
q=A.a3(B.cr,1)
p=A.c(v,m,2,B.u,m,m,B.iY,m,m,m)
o=D.EI.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.aL(!1,B.B,!0,w,A.ar(!1,s,!0,A.p(m,A.F(A.a([D.bce,B.V,A.R(A.u(A.a([p,B.co,A.c(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,B.ke,m,m,m)],n),B.n,m,B.d,B.e,0,B.i),1),B.kK],n),B.j,m,B.d,B.e,0,m,m),B.h,m,m,new A.q(m,m,q,r,m,m,B.k),m,m,m,m,B.bA,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cQt(this,e,d),m,m,m,m,m,m,m),B.h,B.v,0,m,m,m,m,m,B.N)},
Lu(d){return this.b3g(d)},
b3g(d){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Lu=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.c1
s=J.O(j)
r=C.dt(s.h(j,"item_key")).length===0?B.c.gP(d.split("#")):C.dt(s.h(j,"item_key"))
q=t.gaGu()
p=A.h4(new A.S(q,new C.cPQ(r),A.T(q).i("S<1>")))
if(p==null){q=C.dt(s.h(j,"item_label")).length===0?C.dt(s.h(j,"label")):C.dt(s.h(j,"item_label"))
o=C.dt(s.h(j,"categoria")).length===0?"materias":C.dt(s.h(j,"categoria"))
n=C.dt(s.h(j,"area"))
m=C.dt(s.h(j,"slug"))
l=C.dt(s.h(j,"lei_id"))
p=new C.iy(r,q,o,"","Tema jur\xeddico brasileiro: "+C.dt(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.dt(s.h(j,"label"))
o=C.dt(s.h(j,"tema"))
w=5
return A.b(t.Ar(k,d,p,q,C.dt(s.h(j,"subtema")),o),$async$Lu)
case 5:w=1
break
case 4:w=6
return A.b(t.aqB(p),$async$Lu)
case 6:case 1:return A.i(u,v)}})
return A.j($async$Lu,v)},
bGh(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.cRe(),f=new C.cRf()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
w.push(new A.dZ([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.bO1
w=x.p
v=A.a([D.dGa,B.M,D.dGC,B.aF],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.J)(r),++t){q=new A.am(18,18)
p=new A.an(B.cr,1,B.A,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.am(14,14)
l=new A.an(o[3].j(0.3),1,B.A,-1)
m=A.p(h,A.ae(o[4],o[3],h,h,h,27),B.h,h,h,new A.q(n,h,new A.be(l,l,l,l),new A.az(m,m,m,m),h,h,B.k),h,50,h,h,h,h,h,50)
n=A.c(o[0],h,h,h,h,h,B.jv,h,h,h)
k=A.c(o[1],h,h,h,h,h,D.asC,h,h,h)
j=B.z.j(0.32)
i=new A.am(10,10)
l=new A.an(B.cr,1,B.A,-1)
B.c.v(v,A.a([A.p(h,new A.aW(B.I,B.d,B.e,B.n,h,B.i,h,0,A.a([m,B.cc,new A.aP(1,B.Q,A.u(A.a([n,B.eo,k,B.apX,A.p(h,A.u(A.a([D.dJQ,B.ad,A.c(o[2],h,h,h,h,h,D.drt,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.q(j,h,new A.be(l,l,l,l),new A.az(i,i,i,i),h,h,B.k),h,h,h,h,D.aZu,h,h,h)],w),B.n,h,B.d,B.e,0,B.i),h)],w),h),B.h,h,h,new A.q(B.v,h,new A.be(p,p,p,p),new A.az(q,q,q,q),h,h,B.k),h,h,h,h,B.e1,h,h,h),B.ar],w))}return A.aT(new A.b9(B.Ap,A.u(v,B.aD,h,B.d,B.e,0,B.i),h),h,h,h)},
bHh(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dx
n.toString
w=A.a5(d,B.X,x.w).w.a.a>=1024?56:16
v=B.f.j(0.08)
v=A.aL(!1,B.B,!0,o,A.ar(!1,o,!0,D.djp,B.ap,!0,o,o,o,o,o,o,o,o,o,o,o,p.gaAo(),o,o,o,o,o,o,o),B.h,v,0,o,o,B.ap,o,o,B.N)
u=D.EI.h(0,n.c)
if(u==null)u="Cat\xe1logo"
t=p.dy
s=t==null
r=s?"":" \u203a "+n.b
r=A.c("In\xedcio \u203a "+u+r,o,1,B.u,o,o,B.ke,o,o,o)
u=s?o:t.a
t=x.p
u=A.a([v,B.cc,A.R(A.u(A.a([r,B.co,A.c(u==null?n.b:u,o,1,B.u,o,o,B.jv,o,o,o)],t),B.n,o,B.d,B.e,0,B.i),1)],t)
v=n.d
if(B.b.k(v,"\xb7")){s=B.bQ.j(0.18)
r=A.o(7)
q=A.a3(B.bQ.j(0.35),1)
u.push(A.p(o,A.c(B.b.u(B.c.gP(v.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.dov,o,o,o),B.h,o,o,new A.q(s,o,q,r,o,o,B.k),o,o,o,o,B.or,o,o,o))}return A.u(A.a([A.p(o,A.aT(new A.b9(D.TI,A.F(u,B.j,o,B.d,B.e,0,o,o),o),o,o,o),B.h,o,o,B.Ig,o,o,o,o,new A.M(w,12,w,12),o,o,o),A.R(A.dA(new C.cRn(p,w,n)),1)],t),B.j,o,B.d,B.e,0,B.i)},
btj(d){var w,v,u,t,s,r,q=this,p=A.dL(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fr,v<u.length;++v){if(w){u=A.dL(u[v].a)
u=A.fd(u,p,0)}else u=!0
if(u)o.push(new A.P(v,q.fr[v]))}B.c.bF(o,new C.cQU())
if(o.length===0)return q.FY("Nenhum t\xf3pico encontrado.")
w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.J)(o),++s){r=o[s]
B.c.v(u,A.a([q.bt9(d,r.b,r.a),B.y],w))}return A.u(u,B.aD,null,B.d,B.e,0,B.i)},
bt9(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.alP(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.U(0,q),n=A.o(18),m=A.o(18),l=A.a3(B.f.j(0.08),1)
r=A.c(r,s,s,s,s,!0,D.dy9,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.c(""+w+" "+v,s,s,s,s,s,B.bs,s,s,s)],u)
if(o)B.c.v(v,A.a([B.O,D.att],u))
r=A.R(A.u(A.a([r,B.eP,A.F(v,B.j,s,B.d,B.e,0,s,s)],u),B.n,s,B.d,B.e,0,B.i),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?B.jW:B.d6
return A.aL(!1,B.B,!0,s,A.ar(!1,n,!0,A.p(s,A.F(A.a([D.cNQ,B.du,r,A.aS(s,s,s,s,A.ae(v,p?B.dB:B.a_,s,s,s,19),s,s,new C.cQR(t,q,d,e),s,s,s,w,B.eF),B.kN],u),B.n,s,B.d,B.e,0,s,s),B.h,s,s,new A.q(D.aOd,s,l,m,s,s,B.k),s,s,s,s,D.b_U,s,s,s),s,!0,s,s,s,s,new A.K("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.cQS(t,e),s,s,s,s,s,s,s),B.h,B.F,0,s,s,s,s,s,B.N)},
bti(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.dy
k.toString
w=A.dL(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fx,t<s.length;++t){if(u){s=A.dL(s[t].b)
s=A.fd(s,w,0)}else s=!0
if(s)v.push(new A.P(t,m.fx[t]))}if(v.length===0)return m.FY("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.a5(u,B.aX,x.w).w.ax?B.a6:B.XA
r=x.p
q=A.a([A.c("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,B.hg,l,l,l),B.y],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.J)(v),++o){n=v[o]
B.c.v(q,A.a([m.bt8(d,k,n.b,n.a),B.hf],r))}return A.mx(new C.cQT(),A.u(q,B.aD,l,B.d,B.e,0,B.i),B.aN,u,new A.K("mapas-subtemas-"+s,x.O),new A.bh(0,1,x.Y),x.i)},
bt8(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.alP(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.o(14),l=A.a3(B.cr,1),k=B.bQ.j(0.14),j=A.a3(B.bQ.j(0.3),1)
j=A.p(r,A.aT(A.c(""+(g+1),r,r,r,r,r,D.drS,r,r,r),r,r,r),B.h,r,r,new A.q(k,r,j,r,r,r,B.ac),r,29,r,r,r,r,r,29)
q=B.b.u(q)
w=B.b.cO(q,A.Q("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.R(A.c(w.length===0?q:w,r,r,r,r,!0,D.dqF,r,r,r),1)
k=o?B.jW:B.d6
k=A.aS(r,r,r,r,A.ae(k,o?B.dB:B.a_,r,r,r,19),r,r,new C.cQP(s,p,d,f,e),r,r,r,r,r)
v=n==null
u=v?B.ip.j(0.18):B.ip
t=v?B.dB:B.f
u=A.bY(u,r,r,r,r,t,r,B.l4,B.tV,r,r,v?D.Tx:B.x,r,r)
return A.p(r,A.F(A.a([j,B.V,q,k,A.cm(A.c(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cQQ(s,d,f,e),u)],x.p),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.v,r,l,m,r,r,B.k),r,r,r,r,B.mV,r,r,r)},
b5v(d,e,f){var w=null,v=new C.cQ0(this),u=A.o(999),t=A.a3(B.cr,1)
return A.p(w,A.F(A.a([v.$4("todos",D.b7C,"Todos",f),v.$4("capitulos",B.bc,"Cap\xedtulos",d),v.$4("favoritos",B.jW,"Favoritos",e)],x.p),B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.q(B.v,w,t,u,w,w,B.k),w,w,w,w,B.ed,w,w,w)},
bGd(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2={},b3=A.dL(b0.ay),b4=J.cC(b0.fy,new C.cR9(b3)),b5=A.B(b4,b4.$ti.i("G.E"))
b4=A.T(b5).i("S<1>")
w=A.B(new A.S(b5,new C.cRa(b0,b6),b4),b4.i("G.E"))
b4=x.N
v=A.aw(b4)
for(u=b5.length,t=0;s=b5.length,t<s;b5.length===u||(0,A.J)(b5),++t){s=b5[t].f
if(s.length!==0)v.E(0,s)}r=v.a
q=b0.cx==="favoritos"?w:b5
p=b0.b5v(r,w.length,s)
if(q.length===0)return new A.d3(A.u(A.a([p,b0.FY(b0.cx==="favoritos"?"Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei.")],x.p),B.aD,b1,B.d,B.e,0,B.i),b1)
v=x.S
o=A.c3(q,0,A.cG(b0.CW,"count",v),A.T(q).c).bA(0)
n=B.c.aT(o,new C.cRb())
u=b0.c
u.toString
u=A.cr(u,B.bF)
m=u==null?b1:u.gbZ()
if(m==null)m=B.aT
l=b6.a+"|"+b0.cx+"|"+b0.ay+"|"+B.l.ad(b7)+"|"+B.l.aV(m.aP(0,10),2)+"|"+o.length+"|"+n+"|"+B.c.gP(o).b+"|"+B.c.gan(o).b
b2.a=null
if(b0.cy===l)b2.a=b0.db
else{k=B.l.a_(b7-28-48-76,80,1/0)
for(u=o.length,s=x.x,j=x.R,i=x.D,h=0,t=0;t<o.length;o.length===u||(0,A.J)(o),++t){g=o[t]
f=A.Q("^art\\.?\\s*",!1,!1,!1,!1)
e=A.fZ(g.b,f,"",0)
f=b0.c.X(i)
if(f==null)f=B.Bt
d=A.a([new A.bg("Art. "+e,b1,b1,B.a3,b1,b1,b1,b1,b1,b1,D.dAs)],j)
a0=g.d
if(a0.length!==0)d.push(new A.bg(" \xb7 "+a0,b1,b1,B.a3,b1,b1,b1,b1,b1,b1,D.dpk))
a0=b0.c.X(s).w
a1=m.q(0,B.fr)?new A.k3(1):m
a2=new A.r4(new A.bg(b1,d,b1,B.a3,b1,b1,b1,b1,b1,b1,f.w),B.af,a0,a1,b1,b1,b1,b1,B.by,b1,B.c_)
a2.SP(k)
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
B.c.v(a6,u)}a9=A.C(b4,v)
for(b4=q.length,t=0;v=q.length,t<v;q.length===b4||(0,A.J)(q),++t){v=q[t].f
u=a9.h(0,v)
a9.m(0,v,(u==null?0:u)+1)}switch(b0.cx){case"favoritos":b4=v===1?"1 favorito nesta lei":A.AD(v)+" favoritos nesta lei"
break
case"capitulos":b4=A.AD(v)+" artigos em "+A.AD(r)+" cap\xedtulos"
break
default:b4=A.AD(v)+" artigos"
break}v=x.p
v=A.a([new A.d3(A.u(A.a([p,B.ar,A.c(b4,b1,b1,b1,b1,b1,B.hg,b1,b1,b1),B.y],v),B.aD,b1,B.d,B.e,0,B.i),b1),new A.pO(new A.nJ(new C.cRc(b2,b0,a6,a9,b6,n),a6.length,!0,!0,!0,0,A.vF(),b1),b1)],v)
if(q.length>o.length){b4=A.hl(b1,b1,b1,b1,b1,b1,b1,b1,b1,B.dB,b1,B.l4,b1,b1,b1,B.nP,b1,b1,b1,b1)
v.push(new A.d3(new A.y(B.ix,A.h8(A.c("Mostrar mais artigos ("+(q.length-o.length)+" restantes)",b1,b1,b1,b1,b1,b1,b1,b1,b1),D.dY4,new C.cRd(b0),b4),b1),b1))}return new C.ayq(v,b1)},
bu4(d,e,f,g){var w,v,u,t,s=this,r=null,q=B.b.cO(e.b,A.Q("^art\\.?\\s*",!1,!1,!1,!1),""),p=C.alP(d,q,"artigo"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=C.ep5(e.c),l=A.o(14),k=A.a3(B.cr,1),j=A.a([A.bs(r,r,r,r,r,r,r,r,r,D.dBL,"Art. "+q)],x.R),i=e.d
if(i.length!==0)j.push(A.bs(r,r,r,r,r,r,r,r,r,D.dBV," \xb7 "+i))
i=x.p
j=A.a([A.eA(A.bs(j,r,r,r,r,r,r,r,r,r,r),r,r,r,r,r)],i)
if(g){w=s.c
w.toString
w=A.cr(w,B.bF)
w=w==null?r:w.gbZ()
w=(w==null?B.aT:w).aP(0,12)
v=m.length===0?r:new A.bX(B.aY,r,r,A.c(m,r,2,B.u,r,r,B.RJ,r,r,r),r)
B.c.v(j,A.a([B.eP,new A.a0(r,w*1.4*2,v,r)],i))}j=A.R(A.u(j,B.n,r,B.d,B.e,0,B.i),1)
w=o?B.jW:B.d6
w=A.aS(r,r,r,r,A.ae(w,o?B.dB:B.a_,r,r,r,19),r,r,new C.cQL(s,p,d,q,e),r,r,r,r,r)
v=n==null
u=v?B.ip.j(0.18):B.ip
t=v?B.dB:B.f
u=A.bY(u,r,r,r,r,t,r,D.dj4,D.b1G,r,r,v?D.Tx:B.x,r,r)
return A.p(r,A.F(A.a([j,w,new A.a0(76,r,A.cm(A.c(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.cQM(s,m,n,e,d,q),u),r)],i),B.j,r,B.d,B.e,0,r,r),B.h,r,r,new A.q(B.v,r,k,l,r,r,B.k),r,f,new A.K("mapas-artigo-card-"+q,x.O),r,B.bA,r,r,r)}}
C.Yq.prototype={
B(d){var w=null
return new A.y(B.bw,A.F(A.a([A.p(w,w,B.h,w,w,D.U4,w,8,w,w,w,w,w,8),B.ai,A.R(A.c(this.c,w,w,w,w,w,D.dzW,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w),w)}}
C.HW.prototype={
M(){return new C.ajk(new A.eS(0,!0,null,null,null,A.a([],x.fP),$.aD()),A.a([],x.o))}}
C.ajk.prototype={
gGH(){var w,v=this.e
if(v===$){this.a.toString
w=A.o2()
v=new C.atN(w)
v=this.e=v}return v},
gel(){var w=this.Q
return w===$?this.Q=B.c.gP(C.aTg(A.a([this.a.c],x.B))):w},
gatC(){var w,v=this
if(C.dt(v.gel().r.h(0,"central")).length!==0)w=C.dt(v.gel().r.h(0,"central"))
else w=C.dt(v.gel().r.h(0,"raiz")).length!==0?C.dt(v.gel().r.h(0,"raiz")):v.gel().f
return w},
gaeF(){var w=this,v=!1
if(w.gel().b==="mapa_mental")if(w.us("ramos").length!==0)v=B.b.k(w.gel().d,"tema-concurso-de-crimes-")||B.b.k(w.gel().d,"tema-crimes-contra-a-vida-")
return v},
gWO(){var w=this,v=w.gel().f.length===0?w.gel().e:w.gel().f,u=w.gatC(),t=w.us("ramos")
return C.elD(u,w.gel().d,t,v)},
axc(){var w,v,u,t=this.us("ramos").length
if(this.f.length!==t){w=J.iN(t,x.E)
for(v=x.C,u=0;u<t;++u)w[u]=new A.c5(null,v)
this.f=w}},
b2(d){var w,v,u=this
u.bd(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.Q=B.c.gP(C.aTg(A.a([v],x.B)));++u.z
u.gGH().hD()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
p(){var w=this;++w.z
w.gGH().lJ()
w.d.p()
w.a7()},
um(d){return this.bft(d)},
bft(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$um=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aJ.gRP(),$async$um)
case 3:s=t.c
if(s==null){w=1
break}r=A.a5(s,B.aX,x.w).w.ax
w=d<0||d>=t.us("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fn(0,B.lF,r?B.a6:B.K4),$async$um)
case 8:case 7:w=1
break
case 5:t.axc()
s=t.f[d]
q=$.aJ.aI$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.wR(q,0.14,B.l2,B.lF,r?B.a6:D.aYx),$async$um)
case 9:case 1:return A.i(u,v)}})
return A.j($async$um,v)},
gaeK(){var w=B.c.oa(this.gWO(),new C.d9C(this))
return w<0?0:w},
yc(d){return this.bI4(d)},
bI4(d){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$yc=A.f(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.gWO()
g=B.c.oa(h,new C.d9G(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.x(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.d9H(r,m).$0()
r.c.eF()
w=5
return A.b(r.um(m),$async$yc)
case 5:if(r.c==null||!J.x(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.o2()
l=new C.atN(k)
l=r.e=l}w=10
return A.b(l.vu(q),$async$yc)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.W(f)
o=A.ak(f)
if(r.c!=null&&J.x(i,r.z)){new C.d9I(r).$0()
r.c.eF()
r.c.X(x.q).f.aA(D.dkD)}w=1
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
return A.b(A.fw(B.eJ,null,n),$async$yc)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.x(i,r.z)){w=1
break}r.l(new C.d9J(r))
w=14
return A.b(r.um(-1),$async$yc)
case 14:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$yc,v)},
LO(){var w=0,v=A.k(x.H),u,t=this
var $async$LO=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gGH().hD(),$async$LO)
case 5:if(t.c==null){w=1
break}t.l(new C.d9j(t))
w=1
break
case 4:w=6
return A.b(t.yc(t.x&&t.r!==-2?t.r:-1),$async$LO)
case 6:case 1:return A.i(u,v)}})
return A.j($async$LO,v)},
xw(d){return this.brx(d)},
brx(d){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$xw=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:r=t.gWO()
q=r.length
if(q===0){w=1
break}s=r[B.m.a_(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gGH().hD(),$async$xw)
case 5:w=6
return A.b(t.yc(s),$async$xw)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gGH().hD(),$async$xw)
case 7:if(t.c==null){w=1
break}t.l(new C.d9v(t,s))
w=8
return A.b(t.um(s),$async$xw)
case 8:case 1:return A.i(u,v)}})
return A.j($async$xw,v)},
P8(){var w=0,v=A.k(x.H),u,t=this
var $async$P8=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gGH().hD(),$async$P8)
case 3:if(t.c==null){w=1
break}t.l(new C.d9x(t))
w=4
return A.b(t.um(-1),$async$P8)
case 4:case 1:return A.i(u,v)}})
return A.j($async$P8,v)},
us(d){var w,v=this.gel().r.h(0,d)
if(!x.j.b(v))return B.bH
w=J.hA(v,x.f)
w=A.eV(w,new C.d9w(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))
return w},
aGk(d){var w
if(!x.j.b(d))return B.t
w=J.bv(d,C.dxj(),x.N).bG(0,new C.d9F())
w=A.B(w,w.$ti.i("G.E"))
return w},
aGj(){var w=this,v=A.a([C.aTx(w.gel()),w.gel().f,""],x.s)
new C.d9E(v).$1(w.gel().r)
if(w.gel().w.length!==0)v.push("Fonte: "+w.gel().w)
return B.c.a5(v,"\n")},
NA(d,e){return this.bi9(d,e)},
bi9(d,e){var w=0,v=A.k(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$NA=A.f(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.aTx(s.gel())
q=C.dt(s.gel().r.h(0,"imagem_url")).length!==0?A.qf(C.dt(s.gel().r.h(0,"imagem_url"))):C.dpk(C.dt(s.gel().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.a1e(q,!0),$async$NA)
case 9:case 7:p=g
k=s.gel().f.length===0?s.gel().e:s.gel().f
o=C.ejA(s.gel().r,s.gel().w,e,p,r,k)
n=C.elP(s.gel(),e)
k=$.xH()
j=A.a([A.bK8(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.ii(0,A.zh(A.a([n],x.s),j,J.dzM(n,0,J.ap(n)-4),J.dzM(n,0,J.ap(n)-4))),$async$NA)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.W(h)
l=A.ak(h)
if(d.e!=null)d.X(x.q).f.aA(D.dl0)
w=5
break
case 2:w=1
break
case 5:return A.i(null,v)
case 1:return A.h(t.at(-1),v)}})
return A.j($async$NA,v)},
N0(d){return this.be1(d)},
be1(d){var w=0,v=A.k(x.H),u=this
var $async$N0=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.mT(new A.lx(u.aGj())),$async$N0)
case 2:if(d.e!=null)d.X(x.q).f.aA(D.dkH)
return A.i(null,v)}})
return A.j($async$N0,v)},
bzO(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gaeK()+1:0,p=w.gWO().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.d9y(w):v
o=n&&o<w.us("ramos").length?new C.d9z(w):v
n=w.r!==-2?new C.d9A(w):v
return new C.anQ(u,t,s,r,q,p,new C.d9B(w),m,o,n,v)},
aab(d,e,f,g,h,i){var w=null,v=A.bY(f,w,w,w,w,g,w,D.Qe,E.Zc,w,new A.bc(A.o(999),new A.an(e,1,B.A,-1)),w,w,w)
return A.d4(A.ae(h,w,w,w,w,18),w,A.ds(B.w,A.c(i,w,1,w,w,w,B.asl,w,w,w),B.h,B.b2),d,v)},
B(d){var w,v,u,t,s,r,q=this,p=null,o=D.oZ.h(0,q.gel().b)
if(o==null)o=D.anE
w=A.a5(d,B.X,x.w).w.a.a>=1024?56:16
v=A.o(999)
u=A.a3(B.f.j(0.14),1)
t=A.a([new A.bM(0,B.as,B.z.j(0.45),B.ra,24)],x.V)
s=x.p
t=A.cg(!0,new A.y(D.aZU,new A.bX(B.w,p,1,new A.b9(B.tc,A.p(p,A.F(A.a([A.R(q.gaeF()?q.bzO():q.aab(new C.d9K(q,d),D.aQB,D.aNO,D.W2,B.kG,"Copiar"),1),B.aR,A.R(q.aab(new C.d9L(q),D.aNr,D.aPe,D.W2,B.lT,"Compartilhar"),1),B.aR,A.R(q.aab(new C.d9M(q,d,o),D.aQb,D.aRf,B.f,B.xW,"Exportar PDF"),1)],s),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.q(B.v,p,u,v,t,p,B.k),p,p,D.e3h,p,B.C4,p,p,p),p),p),p),B.U,!1)
v=B.f.j(0.08)
v=A.aL(!1,B.B,!0,p,A.ar(!1,p,!0,B.apW,B.ap,!0,p,p,p,p,p,p,p,p,p,p,p,new C.d9N(d),p,p,p,p,p,p,p),B.h,v,0,p,p,B.ap,p,p,B.N)
u=o.a
r=A.c(u[0].toUpperCase(),p,p,p,p,p,A.a7(p,p,u[2],p,p,p,p,p,p,p,p,10,p,p,B.a7,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
v=A.a([v,B.rp,A.R(A.u(A.a([r,A.c(q.gel().f.length===0?q.gel().e:q.gel().f,p,1,B.u,p,p,B.jv,p,p,p)],s),B.n,p,B.d,B.e,0,B.i),1)],s)
if(q.gaeF())B.c.v(v,A.a([B.O,A.aS(B.f,p,p,p,B.Mo,p,D.dZE,new C.d9O(q,d),p,p,A.fk(p,B.f.j(0.08),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),"Copiar",p)],s))
return A.bO(p,B.P,A.cg(!0,A.u(A.a([A.p(p,A.aT(new A.b9(B.ln,A.F(v,B.j,p,B.d,B.e,0,p,p),p),p,p,p),B.h,p,p,B.Ig,p,p,p,p,new A.M(w,12,w,12),p,p,p),A.R(A.bw(!0,p,A.a([A.aT(new A.b9(new A.aA(0,1/0,0,1/0),A.u(A.a([q.bu2(d,u[2])],s),B.aD,p,B.d,B.e,0,B.i),p),p,p,p)],s),q.d,p,B.U,p,p,B.C,!1),1)],s),B.j,p,B.d,B.e,0,B.i),B.U,!0),t,p,p,p)},
ay_(d,e,f){if(f===0)return B.bg
return A.dA(new C.d9u(d,f,e))},
bu2(d,e){var w,v,u,t,s,r=this,q=r.gatC()
r.axc()
w=new C.d9p(r,q)
switch(r.gel().b){case"infografico":v=r.us("cards")
u=A.T(v).i("S<1>")
t=A.B(new A.S(v,new C.d9m(),u),u.i("G.E"))
return w.$1(A.dA(new C.d9n(r,t,e)))
case"fluxograma":return w.$1(new C.acJ(C.dt(r.gel().r.h(0,"entrada")),r.us("decisoes"),C.dt(r.gel().r.h(0,"resultado")),e,null))
case"diagrama":s=r.us("grupos")
return w.$1(new C.aE4(C.dt(r.gel().r.h(0,"raiz")),s.length,e,r.gbkW(),new C.d9o(r,s,e),null))
default:return w.$1(B.bg)}},
aw8(d,e,f){if(A.a5(d,B.aX,x.w).w.ax)return f
return A.mx(new C.d9t(),f,B.aN,A.cB(0,0,380+B.m.a1(e,6)*70,0,0),null,new A.bh(0,1,x.Y),x.i)},
bu6(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.o(14),s=A.o(14),r=A.a3(D.cQ,1.2),q=A.p(B.w,A.c(""+e,v,v,v,v,v,D.dw6,v,v,v),B.h,v,v,B.td,v,24,v,v,v,v,v,24),p=A.o(8),o=x.p
p=A.a([A.F(A.a([q,B.ai,new A.bK(1,B.ak,A.p(v,A.c(f,v,v,v,v,v,B.Rj,v,v,v),B.h,v,v,new A.q(D.cY,v,v,p,v,v,B.k),v,v,v,v,B.eX,v,v,v),v)],o),B.n,v,B.d,B.e,0,v,v)],o)
q=x.N
w=x.z
if(C.Qq(A.Z(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.a1,A.c(C.Qq(A.Z(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.drf,v,v,v)],o))
p.push(B.at)
p.push(A.c(C.do3(A.Z(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.dyA,v,v,v))
p.push(B.a1)
q=g.length
w=q===1?"item":"itens"
p.push(A.F(A.a([new C.WC(u,D.cQ,v),B.bM,A.R(A.c("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.arT,v,v,v),1),D.a0l],o),B.j,v,B.d,B.e,0,v,v))
return this.aw8(d,u,A.aL(!1,B.B,!0,v,A.ar(!1,t,!0,A.p(v,A.u(p,B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.q(B.f,v,r,s,v,v,B.k),v,v,v,v,B.qm,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d9D(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.F,0,v,v,v,v,v,B.N))},
abp(d,e,f,g,h,i,j){var w=null
A.d0(B.F,w,new C.d9s(i,e,j,f,g),w,d,!0,!0,!0,w,w,!1,!1,x.H)},
bfM(d,e,f,g,h){return this.abp(d,e,f,g,h,"","")},
bbr(d,e,f,g,h,i){var w,v=null,u=A.o(14),t=A.o(14),s=A.a3(D.cQ,1.2),r=A.p(v,v,B.h,D.cQ,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.p(B.w,A.c(""+e,v,v,v,v,v,D.doD,v,v,v),B.h,v,v,B.td,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.V,A.R(A.c(i,v,v,v,v,v,D.dBE,v,v,v),1)],q))
p=A.F(p,B.n,v,B.d,B.e,0,v,v)
w=A.o(8)
return this.aw8(d,e-1,A.aL(!1,B.B,!0,v,A.ar(!1,u,!0,A.p(v,A.u(A.a([r,new A.y(B.qm,A.u(A.a([p,B.y,A.p(v,A.c(f,v,v,v,v,v,B.asn,v,v,v),B.h,v,v,new A.q(D.cY,v,v,w,v,v,B.k),v,v,v,v,B.jT,v,v,v),B.hf,A.c(g,v,v,v,v,v,D.dB4,v,v,v)],q),B.n,v,B.d,B.e,0,B.i),v)],q),B.n,v,B.d,B.e,0,B.i),B.Y,v,v,new A.q(B.f,v,s,t,v,v,B.k),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d9k(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.F,0,v,v,v,v,v,B.N))}}
C.adZ.prototype={
a1l(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
bs9(d){var w,v=J.w(d,"itens")
if(!x.j.b(v))return B.t
w=J.bv(v,this.gbIC(),x.N).bG(0,new C.c6X())
w=A.B(w,w.$ti.i("G.E"))
return w},
bD1(d,e){var w=null,v=new C.c7_(),u=A.o(999),t=A.a3(D.cQ.j(0.35),1)
return new A.bX(B.ab,w,w,A.ds(B.ab,A.p(w,A.F(A.a([v.$2(B.hE,"Mapa"),B.V,v.$2(B.fP,""+d+" ramos"),B.V,v.$2(B.xO,""+e+" elementos")],x.p),B.j,w,B.d,B.G,0,w,w),B.h,w,w,new A.q(D.aPG,w,t,u,w,w,B.k),w,w,D.e_R,w,B.on,w,w,w),B.h,B.b2),w)},
bqw(d,e){var w,v=J.O(d)
if(!J.x(v.h(d,"aprofundamento"),!0))return B.a8p[B.m.a1(e,6)]
w=this.a1l(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return B.xO
if(B.b.k(w,"rota"))return B.n7
if(B.b.k(w,"palavras"))return B.a0d
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.cO
return B.fP},
bu5(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.O(j),h=l.a1l(i.h(j,"titulo")),g=C.Qq(j),f=C.do3(j),e=l.bs9(j),d=l.a1l(i.h(j,"nota")),a0=J.x(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.o(12)
t=A.o(8)
t=A.p(k,A.c(h,k,k,k,k,k,B.arv,k,k,k),B.h,k,k,new A.q(D.cY,k,k,t,k,k,B.k),k,k,k,k,B.tU,k,k,k)
s=l.bqw(j,a2)
r=x.p
s=A.a([A.F(A.a([new A.bK(1,B.ak,t,k),B.ai,new A.y(B.lM,A.ae(s,a0?D.cQ:D.cY,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k,k)],r)
if(!w)B.c.v(s,A.a([B.hf,A.c(g,new A.K("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.a7(k,k,D.cQ,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.a7,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.at)
s.push(A.c(f,k,k,k,k,k,D.dxT,k,k,k))
s.push(B.a1)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.J)(e),++q){p=e[q]
o=B.b.cG(p,":")
if(o>2&&o<=34){n=B.b.Y(p,0,o)
m=B.b.u(B.b.aM(p,o+1))
n=A.a([new A.bg(n+": ",k,k,B.a3,k,k,k,k,k,k,D.dD2),new A.bg(m,k,k,B.a3,k,k,k,k,k,k,D.arO)],t)
n=A.eA(new A.bg(k,n,k,B.a3,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.c(p,k,k,k,k,k,D.arO,k,k,k)
i.push(new A.y(B.K9,new A.aW(B.I,B.d,B.e,B.n,k,B.i,k,0,A.a([D.cMl,B.O,new A.aP(1,B.Q,n,k)],r),k),k))}if(d.length!==0){w=A.o(8)
t=A.a3(D.cQ,1.2)
i.push(A.p(k,new A.aH(B.R,k,B.Z,B.h,A.a([A.c(d,k,k,k,k,k,D.dBZ,k,k,k),A.b7(k,A.p(k,D.ddX,B.h,k,k,new A.q(B.j3,k,k,A.o(4),k,k,B.k),k,k,k,k,B.eY,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.q(B.f,k,t,w,k,k,B.k),k,k,k,B.jf,B.Ki,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.F(A.a([new C.WC(a2,D.cQ,k),B.bM,A.R(A.c("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.arT,k,k,k),1),D.a0l],r),B.j,k,B.d,B.e,0,k,k))}return A.bu(k,!0,k,A.aL(!1,B.B,!0,k,A.ar(!1,u,!0,new A.b9(B.wj,new A.y(B.jS,A.u(s,B.n,k,B.d,B.e,0,B.i),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.c6Y(l,a1,j),k,k,k,k,k,k,k),B.h,B.F,0,k,k,k,k,k,B.N),!1,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.c6Z(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,B.a8,k)},
bhe(d,e,f){if(A.a5(d,B.aX,x.w).w.ax)return f
return A.mx(new C.c6W(),f,B.aN,A.cB(0,0,380+B.m.a1(e,6)*70,0,0),null,new A.bh(0,1,x.Y),x.i)},
B(d){return A.dA(new C.c70(this,A.a(this.e.split("\n"),x.s),d))}}
C.aEZ.prototype={
aF(d,e){var w,v,u
$.aC()
w=A.aY()
w.r=D.cY.gA(0)
w.c=2
w.d=B.bJ
for(v=e.b,u=0;u<v;){d.bH(new A.r(1,u),new A.r(1,u+3),w)
u+=8}},
cW(d){return!1}}
C.aNb.prototype={
aF(d,e){var w,v,u,t,s,r,q
$.aC()
w=A.aY()
w.r=D.cY.gA(0)
w.c=2
w.d=B.bJ
w.b=B.ba
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bH(new A.r(r,s),new A.r(r+3,s),w)
r+=7}q=new A.bD($.aC().r,B.aj,null,null,A.a([],x.gr))
u=v-6
q.J(new A.cn(u,1))
q.J(new A.b6(v,s))
q.J(new A.b6(u,t-1))
d.bo(q,w)},
cW(d){return!1}}
C.aE4.prototype={
B(d){return A.dA(new C.bSO(this))}}
C.aQj.prototype={
aF(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.aC()
w=A.aY()
w.r=D.cY.gA(0)
w.b=B.ba
w.c=2
w.d=B.bJ
v=new C.d8B(d,w)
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
m=new A.cV(B.aZ,B.aO,B.b3,B.b5,B.b1)
m.r=B.j3.gA(0)
d.aO(new A.r(n,q),6,m)
m=new A.cV(B.aZ,B.aO,B.b3,B.b5,B.b1)
m.r=D.cY.gA(0)
m.c=1.4
m.b=B.ba
d.aO(new A.r(n,q),6,m)}},
cW(d){return!d.b.q(0,this.b)||d.c!==this.c}}
C.acJ.prototype={
M(){return new C.acK(A.a([],x.f7),new A.c5(null,x.C))}}
C.acK.prototype={
a9n(){$.aJ.p1$.push(new C.bYY(this))},
aAn(d){this.l(new C.bYZ(this,d))
this.a9n()},
bKN(){this.l(new C.bZ_(this))
this.a9n()},
bBm(){this.l(B.c.gyu(this.d))
this.a9n()},
aec(d,e,f){var w=null,v=A.o(14),u=A.a3(D.cQ,1.2)
return A.p(w,A.u(A.a([A.c(d.toUpperCase(),w,w,w,w,w,D.arX,w,w,w),B.eo,A.c(e,w,w,w,w,w,D.dvl,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.q(B.f,w,u,v,w,w,B.k),w,w,w,w,B.ae,w,w,w)},
B(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.aec("Entrada",l.c,l.f)],h)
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
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.P_,o.aec("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.a5(d,B.aX,x.w).w.ax?B.a6:B.hx
s=A.o(14)
r=A.a3(D.cY,1.6)
q=A.c("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.arX,n,n,n)
p=A.o(999)
B.c.v(l,A.a([D.P_,new A.hP(new A.hL(A.p(n,A.u(A.a([q,B.a1,A.cM(p,A.fl(D.aNE,n,n,n,7,n,n,k===0?0:i/k,D.axg),B.Y,n),B.ar,A.c(C.dt(J.w(o.a.d[i],m)),n,n,n,n,n,D.dA6,n,n,n),B.J,A.F(A.a([A.R(A.d4(B.oH,n,D.dMH,new C.bZ0(o),A.bY(D.cQ,n,n,n,n,n,n,D.Qe,n,n,n,n,n,n)),1),B.V,A.R(A.d4(B.hc,n,D.dF_,new C.bZ1(o),A.bY(B.f,n,n,n,n,D.cY,n,D.Qe,n,n,n,D.aCB,n,n)),1)],h),B.j,n,B.d,B.e,0,n,n)],h),B.aD,n,B.d,B.e,0,B.i),B.h,n,n,new A.q(B.f,n,r,s,n,n,B.k),n,n,new A.K(i,x.ac),n,B.e1,n,n,n),t,n,B.aN,B.aK,new C.bZ2(),A.jU(),n),u)],h))}else B.c.v(l,A.a([D.P_,new A.hP(o.aec("Resultado",o.a.e,D.cQ),u),B.J,A.eQ(D.bgc,n,D.dP3,o.gbBl(),A.hl(n,n,n,n,n,n,n,n,n,D.cQ,n,n,B.ix,n,n,D.aCz,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.ar,A.oG(D.bgw,n,D.dNM,o.gbKM(),A.il(n,n,n,n,n,n,n,n,n,n,n,D.cQ,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.u(l,B.aD,n,B.d,B.e,0,B.i)}}
C.ajF.prototype={
p(){var w=this,v=w.ap$
if(v!=null)v.W(0,w.gcR())
w.ap$=null
w.a7()},
bf(){this.bQ()
this.bP()
this.cS()}}
C.akX.prototype={
p(){var w=this,v=w.ap$
if(v!=null)v.W(0,w.gcR())
w.ap$=null
w.a7()},
bf(){this.bQ()
this.bP()
this.cS()}}
C.al2.prototype={
p(){var w=this,v=w.ap$
if(v!=null)v.W(0,w.gcR())
w.ap$=null
w.a7()},
bf(){this.bQ()
this.bP()
this.cS()}}
C.awJ.prototype={
hI(d){if(!(d.b instanceof A.n7))d.b=new A.n7(null,null,B.L)},
a2E(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bun(d)
switch(x.r.a(A.as.prototype.gaj.call(r)).b.a){case 0:v=d.b
v.toString
u=A.H(r).i("br.1")
t=u.a(v).eg$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).eg$}return s-w
case 1:v=d.b
v.toString
u=A.H(r).i("br.1")
t=u.a(v).aY$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).aY$}return s-w}},
bun(d){var w,v,u,t=this
switch(x.r.a(A.as.prototype.gaj.call(d)).b.a){case 0:w=t.aC$
for(v=A.H(t).i("br.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).aY$}return 0
case 1:w=t.dw$
for(v=A.H(t).i("br.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).eg$}return 0}},
If(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.vy(w.a(A.as.prototype.gaj.call(d)).a,w.a(A.as.prototype.gaj.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
ci(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.as.prototype.gaj.call(a4)).f,a8=a6.a(A.as.prototype.gaj.call(a4)).z,a9=a6.a(A.as.prototype.gaj.call(a4)).Q
switch(a6.a(A.as.prototype.gaj.call(a4)).b.a){case 0:w=new A.P(a4.aC$,a4.gt0())
break
case 1:w=new A.P(a4.dw$,a4.gvh())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.t(A.aN("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.vd(a6.a(A.as.prototype.gaj.call(a4)),0,q)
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
r.du(t.bQR(l,j,q+a6.a(A.as.prototype.gaj.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.nK(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dk(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:j=new A.r(0,e)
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
switch(A.dk(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dk(a6.a(A.as.prototype.gaj.call(a4)).a).a){case 1:j=new A.r(0,i.a.b-a0)
break
case 0:j=new A.r(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).aY$}a7=d}a1=a4.yr(a6.a(A.as.prototype.gaj.call(a4)),Math.min(a6.a(A.as.prototype.gaj.call(a4)).d,0),q)
a2=A.av(a7,0,a6.a(A.as.prototype.gaj.call(a4)).r)
a4.dy=A.nK(a1,q>a6.a(A.as.prototype.gaj.call(a4)).r||a6.a(A.as.prototype.gaj.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.vy(a6.a(A.as.prototype.gaj.call(a4)).a,a6.a(A.as.prototype.gaj.call(a4)).b)
A:{if(B.fq===a3){j=new A.r(0,a2-t.a.b-r.dy.c)
break A}if(B.h3===a3){j=new A.r(a2-t.a.a-r.dy.c,0)
break A}if(B.kk===a3||B.f9===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aF(d,e){var w,v,u,t,s,r=this.dw$
for(w=A.H(this).i("br.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.eW(r,new A.r(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).eg$}},
fB(d,e){var w=d.b
w.toString
x.g.a(w).a2e(e)},
Sq(d,e,f){var w,v,u,t,s=this.aC$
for(w=A.H(this).i("br.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.If(s)
if(d.aID(0,e,s.gaNd(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).aY$}return!1},
kN(d){var w,v,u=this.aC$
for(w=A.H(this).i("br.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).aY$}}}
C.aLY.prototype={
b9(d){var w,v,u
this.fK(d)
w=this.aC$
for(v=x.y;w!=null;){w.b9(d)
u=w.b
u.toString
w=v.a(u).aY$}},
b3(d){var w,v,u
this.fu(0)
w=this.aC$
for(v=x.y;w!=null;){w.b3(0)
u=w.b
u.toString
w=v.a(u).aY$}}}
C.ayq.prototype={
eq(d){return new C.aNx(A.ix(null,null,x.h),this,B.dI)},
bl(d){var w=new C.awJ(0,null,null,A.bE())
w.bk()
return w}}
C.aNx.prototype={}
var z=a.updateTypes(["D(iy)","D(i5)","e(a_?)","~()","iy()","D(qj)","e(iy)","HW(E)","L<i5>(@)","L<qj>(@)","D(EM)","v(iy)","v(iy,iy)","ac<L<qj>>()","BL(a6<e,@>)","D(BL)","ac<L<i5>>()","e(i5)","ac<i5?>()","ac<~>()","L<iy>(@)","L<i5>(L<L<i5>>)","l({colunas!v,construir!l(E,v),total!v})","D(a6<e,@>)","i5(a6<e,@>)","ac<i5>({categoria!e,contexto!e,itemKey!e,itemLabel!e,tipo!e})"])
C.ddT.prototype={
$1(d){return J.cJ(d,x.N,x.z)},
$S:56}
C.dfH.prototype={
$1(d){return d.length!==0},
$S:2}
C.dgY.prototype={
$1(d){return J.x(J.w(d,"aprofundamento"),!0)},
$S:20}
C.dgZ.prototype={
$1(d){return C.Qc(J.w(d,"titulo"))},
$S:60}
C.dh_.prototype={
$1(d){return d.length!==0},
$S:2}
C.dh0.prototype={
$1(d){return!C.dvr(d)},
$S:20}
C.dh1.prototype={
$1(d){return C.Qc(J.w(d,"titulo"))},
$S:60}
C.dh2.prototype={
$1(d){return d.length!==0},
$S:2}
C.dh3.prototype={
$1(d){return!C.dvr(d)},
$S:20}
C.dh4.prototype={
$1(d){var w=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a8(d.toLowerCase(),w," ")),"nao confunda")},
$S:2}
C.dh5.prototype={
$1(d){var w=A.Q("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.u(A.a8(d.toLowerCase(),w," ")),"pegadinha")},
$S:2}
C.dfg.prototype={
$2(d,e){return B.m.a1(d*17+e,1000003)},
$S:75}
C.dcn.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmg.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.dmh.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmi.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmj.prototype={
$1(d){return d.length!==0},
$S:2}
C.diX.prototype={
$1(d){var w=D.cts.h(0,d)
return w==null?d:w},
$S:6}
C.deR.prototype={
$1(d){var w=d.length
return w>3&&B.b.cU(d,"s")?B.b.Y(d,0,w-1):d},
$S:6}
C.deQ.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:2}
C.dlF.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a_d(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.dg([r,e,f,t?g:0]))}},
$S:1987}
C.dlM.prototype={
$1(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
$S:58}
C.dlH.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return B.bH
w=J.hA(v,x.f)
w=A.eV(w,new C.dlI(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))
return w},
$S:717}
C.dlI.prototype={
$1(d){return J.cJ(d,x.N,x.z)},
$S:56}
C.dlK.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bv(d,this.a,x.N).bG(0,new C.dlL())
w=A.B(w,w.$ti.i("G.E"))}else w=B.t
return w},
$S:405}
C.dlL.prototype={
$1(d){return d.length!==0},
$S:2}
C.dlJ.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.O(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:315}
C.dlG.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.dkB.prototype={
$1(d){return""+d+" 0 R"},
$S:40}
C.dkC.prototype={
$1(d){return this.a.E(0,B.jm.bY(d))},
$S:4}
C.dd2.prototype={
$1(d){var w=d==null?null:B.b.u(J.a1(d))
return w==null?"":w},
$S:58}
C.dcT.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.hA(v,x.f)
w=A.eV(w,new C.dcU(),w.$ti.i("G.E"),x.P)
w=A.B(w,A.H(w).i("G.E"))}else w=A.a([],x.t)
return w},
$S:717}
C.dcU.prototype={
$1(d){return J.cJ(d,x.N,x.z)},
$S:56}
C.dcN.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.dcV.prototype={
$1(d){return B.l.aV(d,1)},
$S:499}
C.dd0.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.m(v.$1(e))+" "+A.m(v.$1(f))+" Td ("+C.ebV(d)+") Tj ET"},
$S:1989}
C.dcY.prototype={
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
$S:1990}
C.dcM.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.m(v.$1(u))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(u))+" "+A.m(v.$1(t))+" "+A.m(v.$1(s))+" "+A.m(v.$1(r))+" "+A.m(v.$1(d))+" "+A.m(v.$1(r))+" c "+A.m(v.$1(q))+" "+A.m(v.$1(r))+" "+A.m(v.$1(p))+" "+A.m(v.$1(t))+" "+A.m(v.$1(p))+" "+A.m(v.$1(e))+" c "+A.m(v.$1(p))+" "+A.m(v.$1(o))+" "+A.m(v.$1(q))+" "+A.m(v.$1(n))+" "+A.m(v.$1(d))+" "+A.m(v.$1(n))+" c "+A.m(v.$1(s))+" "+A.m(v.$1(n))+" "+A.m(v.$1(u))+" "+A.m(v.$1(o))+" "+A.m(v.$1(u))+" "+A.m(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1991}
C.dcK.prototype={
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
$S:274}
C.dcZ.prototype={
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
$S:1993}
C.dd_.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.m(v.$1(d))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(f))+" "+A.m(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1994}
C.dcS.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.m(v.$1(i))+" w 1 J "+A.m(v.$1(d))+" "+A.m(v.$1(e))+" m "+A.m(v.$1(f))+" "+A.m(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1995}
C.dcL.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dcX.prototype={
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
$S:1996}
C.dcW.prototype={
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
$S:274}
C.dcI.prototype={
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
$S:274}
C.dcO.prototype={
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
$S:1997}
C.dcG.prototype={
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
$S:274}
C.dcJ.prototype={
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
$S:1998}
C.dd1.prototype={
$1(d){return d===0?399:483},
$S:267}
C.dcQ.prototype={
$1(d){var w,v=J.w(d,"itens")
if(x.j.b(v)){w=J.bv(v,this.a,x.N).bG(0,new C.dcR())
w=A.B(w,w.$ti.i("G.E"))}else w=A.a([],x.s)
return w},
$S:1999}
C.dcR.prototype={
$1(d){return d.length!==0},
$S:2}
C.dcH.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t)u+=C.a_d("- "+w[t],56).length
w=this.b
v=J.O(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a_d(s,58).length
p=C.Qq(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a_d(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:2000}
C.dcP.prototype={
$1(d){return this.a.E(0,B.jm.bY(d))},
$S:4}
C.do4.prototype={
$1(d){return d.length!==0},
$S:2}
C.d8c.prototype={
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
return new A.aH(B.w,s,B.Z,B.r,A.a([A.cE(0,A.ey(s,s,s,new C.aIE(v,u,r,this.b,s),B.aV),s),A.hm(A.ha(B.w,A.ae(F.LS,r,s,s,s,19),s,1-0.12*t,s,s),new A.r(0,1.6*t))],x.p),s)},
$S:90}
C.dh7.prototype={
$0(){return A.C(x.N,x.P)},
$S:719}
C.dh6.prototype={
$0(){return A.C(x.N,x.P)},
$S:719}
C.dic.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.did.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmK.prototype={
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
C.do8.prototype={
$1(d){return B.b.u(d)},
$S:6}
C.do9.prototype={
$1(d){return d.length!==0},
$S:2}
C.dhj.prototype={
$1(d){return d.a>=this.a},
$S:2002}
C.dhk.prototype={
$1(d){return d.b},
$S:2003}
C.djY.prototype={
$1(d){return B.b.k(A.dL(d.b+" "+d.d),this.a)},
$S:z+0}
C.dp3.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a1((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+11}
C.dp2.prototype={
$2(d,e){var w=this.a
return J.AL(w.$1(d),w.$1(e))},
$S:z+12}
C.diu.prototype={
$1(d){return A.dL(d.b)},
$S:z+6}
C.div.prototype={
$1(d){return A.dL(d.r)},
$S:z+6}
C.dii.prototype={
$0(){return C.dbk(this.a)},
$S:z+13}
C.dmZ.prototype={
$1(d){return d.toUpperCase()},
$S:6}
C.dps.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbx(w)}else w=!1
return w},
$S:z+1}
C.diJ.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbx(w)}else w=!1
return w},
$S:z+1}
C.deH.prototype={
$2(d,e){return new A.aV(J.a1(d),e,x.e1)},
$S:272}
C.dit.prototype={
aSy(d,e,a0){var w=0,v=A.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a6(d).aQ(0,"chave, metadados").ah("user_id",g.a).cr(0,e,!1).ca(500).aS(0,B.i0),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dh(q,x.P),l=A.H(g),g=new A.aZ(g,g.gD(g),l.i("aZ<aO.E>")),l=l.i("aO.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.w(o,"chave")
i=j==null?null:B.b.u(J.a1(j))
n=i==null?"":i
if(J.ap(n)===0)continue
J.bl(p,n)
m=C.dLb(J.w(o,"metadados"))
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
$3(d,e,f){return this.aSy(d,e,f)},
$S:2004}
C.dir.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.f(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a6("mapas_sugeridos").aQ(0,"chave, titulo, subtitulo, categoria, metadados").ah("ativo",!0).cr(0,"ordem",!0).ca(60).aS(0,B.i0),$async$$0)
case 6:r=a0
for(n=J.dh(r,x.P),m=A.H(n),n=new A.aZ(n,n.gD(n),m.i("aZ<aO.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("aO.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.w(q,"chave")
g=h==null?null:B.b.u(J.a1(h))
p=g==null?"":g
if(J.ap(p)===0)continue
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
J.em(o,C.dLb(J.w(q,"metadados")))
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
C.dis.prototype={
$0(){var w=0,v=A.k(x.c),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a6("mapas_sobre").aQ(0,"titulo, descricao, quando_usar, cor, icone").ah("ativo",!0).cr(0,"ordem",!0).ca(20).aS(0,B.i0),$async$$0)
case 6:r=e
q=J.dh(r,x.P)
q=new A.a2(q,new C.dip(),A.H(q).i("a2<aO.E,BL>")).bG(0,new C.diq())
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
C.dip.prototype={
$1(d){var w=J.O(d)
return new C.BL(C.dt(w.h(d,"titulo")),C.dt(w.h(d,"descricao")),C.dt(w.h(d,"quando_usar")),C.dt(w.h(d,"cor")),C.dt(w.h(d,"icone")))},
$S:z+14}
C.diq.prototype={
$1(d){return d.a.length!==0},
$S:z+15}
C.diK.prototype={
$0(){var w=0,v=A.k(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.a_p("","",2e4),$async$$0)
case 7:r=e
q=C.dxZ(r)
if(J.ap(q)===0)$.df_=null
w=8
return A.b(C.aTh(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.df_=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+16}
C.djd.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbx(w)}return w},
$S:z+1}
C.dje.prototype={
$1(d){return d.d},
$S:z+17}
C.dey.prototype={
$1(d){return A.c4(d,x.N,x.z)},
$S:56}
C.dez.prototype={
$1(d){var w=C.dOm(d)
w=w==null?null:w.h(0,"item_key")
return J.x(w,this.a)},
$S:20}
C.dbp.prototype={
$1(d){var w=d.r
return w.gbx(w)},
$S:z+1}
C.diy.prototype={
$0(){var w=0,v=A.k(x.U),u,t=2,s=[],r=this,q,p,o
var $async$$0=A.f(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.aSE(r.c,r.a,r.b),$async$$0)
case 7:q=e
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
$.dJO.H(0,r.c)
throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$$0,v)},
$S:z+18}
C.dgt.prototype={
$1(d){return new C.HW(this.a,null)},
$S:z+7}
C.bM8.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.d()
w=n.gA(0)
n=this.b
v=n?38:32
u=A.o(999)
t=A.a([new A.bM(0,B.as,B.j3.j(o.a.d?0.32:0.18),B.ni,12)],x.V)
s=A.o(999)
o=n?16:12
r=A.c("Acessar",p,p,p,p,p,A.a7(p,p,D.cY,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.a7,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.p(p,A.cM(s,new A.aH(B.w,p,B.Z,B.r,A.a([new A.y(new A.M(o,0,o,0),A.F(A.a([r,B.mj,A.ae(B.a04,D.cY,p,p,p,n?17:15)],q),B.j,p,B.d,B.G,0,p,p),p),A.b7(-12,A.lO(0.32,A.p(p,p,B.h,p,p,new A.q(p,p,p,p,p,new A.aX(B.ab,B.aH,B.S,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.k),p,p,p,p,p,p,p,34)),p,p,-56+w*190,p,-12,p)],q),p),B.Y,p),B.h,p,p,new A.q(p,p,p,u,t,D.bA_,B.k),p,v,p,p,p,p,p,p)},
$S:323}
C.d6F.prototype={
$2(d,e){return A.dA(new C.d6E(this.a))},
$S:195}
C.d6E.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.bZu[u].a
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
i.push(new A.d8(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.tt(A.dtT(-0.06+n*0.12),B.w,!0,k,l,k),k))}return new A.aH(B.R,k,B.Z,B.r,i,k)},
$S:95}
C.cQI.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cQk.prototype={
$1(d){return B.DP},
$S:480}
C.cQl.prototype={
$1(d){return D.a8w},
$S:z+20}
C.cQm.prototype={
$1(d){return D.DQ},
$S:z+8}
C.cQn.prototype={
$1(d){return D.DQ},
$S:z+8}
C.cQo.prototype={
$1(d){var w=J.O(d),v=A.B(w.h(d,0),x.m),u=v
J.em(u,w.h(d,1))
return u},
$S:z+21}
C.cQp.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.O(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.a.a(p.h(q,1))
w=A.C(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.J)(q),++t){v=q[t]
J.bq(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.J)(q),++t){u=q[t]
J.bq(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.ehQ(q)
w=r.go=!1
r.k3=(J.bJ(r.d)?J.bJ(r.e):w)?y.f:null},
$S:0}
C.cQq.prototype={
$0(){var w=this.a
w.go=!1
w.k3=y.f},
$S:0}
C.cQr.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.cQs.prototype={
$1(d){return D.uK},
$S:z+9}
C.cQg.prototype={
$0(){return this.a.k2=this.b.a},
$S:0}
C.cQh.prototype={
$0(){return this.a.k2=!1},
$S:0}
C.cQJ.prototype={
$1(d){return d.length!==0},
$S:2}
C.cQi.prototype={
$2(d,e){var w=J.a1(d),v=x.N,u=x.z
v=x.f.b(e)?J.cJ(e,v,u):A.C(v,u)
return new A.aV(w,v,x.aw)},
$S:2005}
C.cQj.prototype={
$0(){var w=this,v=w.b,u=w.c,t=x.N,s=A.cw(u.a,t)
s.v(0,w.d)
s.v(0,w.e)
s=A.B(s,A.H(s).c)
v.w=s
s=A.cw(u.b,t)
s.v(0,w.f)
s=A.jl(s,60,A.H(s).c)
s=A.B(s,A.H(s).i("G.E"))
v.x=s
t=A.c6(u.c,t,x.P)
t.v(0,w.a.a)
v.Q=t
v.y=u.d
v.z=u.e},
$S:0}
C.cQ5.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.S(v,new C.cQ3(t),A.T(v).i("S<1>")))
t=w}else{w=u.w
v=A.T(w).i("S<1>")
t=A.B(new A.S(w,new C.cQ4(t),v),v.i("G.E"))}u.w=t},
$S:0}
C.cQ3.prototype={
$1(d){return d!==this.a},
$S:2}
C.cQ4.prototype={
$1(d){return d!==this.a},
$S:2}
C.cQW.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.S(t,new C.cQV(v),A.T(t).i("S<1>")))
w.x=A.c3(u,0,A.cG(60,"count",x.S),x.N).bA(0)},
$S:0}
C.cQV.prototype={
$1(d){return d!==this.a},
$S:2}
C.cPR.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dx=v
w.dy=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fr=D.Nw
w.fx=D.Nx
if(u==="materias")v=D.uK
else{u=v.r
v=$.dv6.h(0,u.length!==0?u:v.a)
if(v==null)v=D.uK}w.fy=v
w.id=B.c.gac(v)
w.at="todos"},
$S:0}
C.cPS.prototype={
$0(){var w=this.b
w.fr=this.a.a
w.id=!1},
$S:0}
C.cPT.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cPU.prototype={
$1(d){return D.uK},
$S:z+9}
C.cPV.prototype={
$0(){var w=this.a
w.fy=this.b
w.id=!1},
$S:0}
C.cPW.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cPX.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
w.ay=""
v=v.c
w.fx=v
w.id=v.length===0},
$S:0}
C.cPY.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.ai(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.bl(p,new A.v0(u,t,A.m(s==null?"":s),r,r,r,r,r))}q.fx=p
q.id=!1},
$S:0}
C.cPZ.prototype={
$0(){return this.a.id=!1},
$S:0}
C.cRt.prototype={
$0(){var w=this.a
w.dy=null
w.ay=""},
$S:0}
C.cRu.prototype={
$0(){var w=this.a
w.dx=null
w.ay=""},
$S:0}
C.cRv.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cRg.prototype={
$0(){return this.a.k1=!0},
$S:0}
C.cRh.prototype={
$0(){var w=this.a,v=A.c6(w.f,x.N,x.m),u=this.b,t=u.d
J.bq(v,t,u)
J.bq(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.cRi.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.cQ_.prototype={
$1(d){return new C.HW(this.a,null)},
$S:z+7}
C.cQx.prototype={
$1(d){return d.a==="mapa_mental"},
$S:720}
C.cQy.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:720}
C.cQz.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aT(A.p(q,q,B.h,q,q,new A.q(B.f.j(0.18),q,q,A.o(999),q,q,B.k),q,6,q,q,q,q,q,48),q,q,q),B.J,A.F(A.a([D.b3l,A.aS(q,q,q,q,B.MC,q,q,new C.cQw(d),q,q,q,q,q)],p),B.j,q,B.d,B.e,0,q,q),B.ar,o.atr(d,n,0,!0,m.k(0,n.a)),B.J,D.dQw,B.a1],p)
for(w=A.rV(r.d,0,x.dr),v=J.ai(w.a),w=w.b,u=new A.nw(v,w);u.t();){t=u.c
t=t>=0?new A.P(w+t,v.gC(v)):A.aB(A.dW())
s=t.b
B.c.v(n,A.a([o.atr(d,s,t.a+1,!1,m.k(0,s.a)),B.a1],p))}return A.cg(!0,A.p(q,A.dI(A.u(n,B.aD,q,B.d,B.e,0,B.i),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aF0,q,q,q,B.eB,B.xy,q,q,q),B.U,!1)},
$S:38}
C.cQw.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cQf.prototype={
$0(){A.ag(this.a,!1).aH(this.b.a)
return null},
$S:0}
C.cR1.prototype={
$1(d){var w=null
return A.cg(!0,A.p(w,A.u(A.a([A.p(w,D.bfe,B.h,w,w,new A.q(B.bQ.j(0.16),w,A.a3(B.bQ.j(0.4),1),w,w,w,B.ac),w,58,w,w,w,w,w,58),B.ar,D.dFv,B.M,D.dKF,B.bU,A.cm(B.atF,w,new C.cR0(d),A.bY(B.bQ,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.j,w,B.d,B.G,0,B.i),B.h,w,w,D.aFp,w,w,w,B.eB,D.b0G,w,w,w),B.U,!1)},
$S:38}
C.cR0.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cRj.prototype={
$1(d){var w=null
return A.aT(new A.b9(D.TI,d,w),w,w,w)},
$S:375}
C.cRk.prototype={
$0(){var w,v=this.a
if(v.go)v=D.cMG
else{w=v.k3
v=w!=null&&this.b.length===0?v.awc(w,v.gbu1()):v.ay0(this.b)}return v},
$S:102}
C.cR2.prototype={
$1(d){return A.dL(d.x)===A.dL(this.a.a)},
$S:z+0}
C.cR3.prototype={
$0(){var w=this.a.a,v=A.dL(w)
return new C.iy("materia:"+A.a8(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.cQH.prototype={
$3(d,e,f){return D.aTd},
$S:76}
C.cQ6.prototype={
$0(){return this.a.Bq("favoritos")},
$S:0}
C.cQ7.prototype={
$0(){return this.a.Bq("recentes")},
$S:0}
C.cQ8.prototype={
$0(){return this.a.Bq("sugeridos")},
$S:0}
C.cQ9.prototype={
$0(){return this.a.Bq("sobre")},
$S:0}
C.cQb.prototype={
$1(d){var w=this.a
return w.l(new C.cQa(w,d))},
$S:4}
C.cQa.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.cQc.prototype={
$0(){this.a.cD(0,B.ci)
this.b.$1("")},
$S:0}
C.cR5.prototype={
$2(d,e){return B.V},
$S:11}
C.cR4.prototype={
$2(d,e){return this.a.bay(this.b[e],e)},
$S:22}
C.cQe.prototype={
$0(){return this.a.uS(this.b)},
$S:0}
C.cQd.prototype={
$0(){var w=this.b
return this.a.adW(w.a,w,w.b)},
$S:0}
C.cQC.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.cr(t,B.bF)
t=t==null?w:t.gbZ()
return A.mW(w,B.E,new A.jQ(v,10,10,1,68*(t==null?B.aT:t).aP(0,10)/10),new C.cQB(u),11,w,w,B.cP,!0)},
$S:158}
C.cQB.prototype={
$2(d,e){var w,v,u=null,t=D.bEb[e],s=this.a,r=t.a,q=s.Zt(r).length,p=A.o(16),o=A.o(16),n=A.a3(B.f.j(0.1),1),m=A.ae(t.b,t.c,u,u,u,20),l=D.EI.h(0,r)
l.toString
l=A.ds(B.ab,A.c(l,u,1,u,u,!1,D.dur,u,u,u),B.h,B.b2)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.aL(!1,B.B,!0,u,A.ar(!1,p,!0,A.p(u,A.F(A.a([m,B.ai,A.R(A.u(A.a([l,A.c(w,u,1,u,u,u,E.zK,u,u,u)],v),B.n,u,B.ah,B.e,0,B.i),1),A.ae(B.c0,B.f.j(0.42),u,u,u,15)],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.q(B.v,u,n,o,u,u,B.k),u,u,u,u,B.BU,u,u,u),u,!0,u,u,u,u,new A.K("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.cQA(s,t),u,u,u,u,u,u,u),B.h,B.F,0,u,u,u,u,u,B.N)},
$S:74}
C.cQA.prototype={
$0(){return this.a.VU(this.b)},
$S:0}
C.cPO.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cPP.prototype={
$1(d){var w=this
return new A.kL(new C.cPN(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:103}
C.cPN.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.aq4(new C.cPM(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.dNp(v,u.a)),!1,0.9,0.9,0.5)},
$S:2007}
C.cPM.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.a1,A.p(v,v,B.h,v,v,new A.q(B.f.j(0.28),v,v,A.o(999),v,v,B.k),v,5,v,v,v,v,v,44),new A.y(D.b_Q,A.F(A.a([new A.a0(42,42,A.ae(u.b,u.c,D.e1e,v,v,28),v),B.V,A.R(A.u(A.a([A.c(t,v,v,v,v,v,B.nv,v,v,v),A.c(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bs,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1),A.aS(v,v,v,v,B.eN,v,D.e2N,new C.cPI(w.r),v,v,v,"Fechar",v)],r),B.j,v,B.d,B.e,0,v,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.y(D.b00,w.b.adX(w.w,"Pesquisar em "+t+"...",new C.cPJ(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.R(t===0?s.FY("Nenhuma lei nesta categoria com esse termo."):A.fQ(!0,v,e,new C.cPK(s,u),t,v,D.b0_,v,v,B.C,new C.cPL(),!1),1))
return A.u(r,B.j,v,B.d,B.e,0,B.i)},
$S:2008}
C.cPI.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cPJ.prototype={
$1(d){return this.b.$1(new C.cPH(this.a,d))},
$S:4}
C.cPH.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cPL.prototype={
$2(d,e){return B.hf},
$S:11}
C.cPK.prototype={
$2(d,e){return this.a.bt4(this.b[e],e)},
$S:22}
C.cQO.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ag(v,!1).aH(null)
w.uS(this.b)},
$S:0}
C.cQN.prototype={
$0(){var w=this.b
return this.a.adW(w.a,w,w.b)},
$S:0}
C.cQK.prototype={
$0(){return this.a.uS(this.b)},
$S:0}
C.cR7.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.mW(o,B.E,new A.jQ(n>=1280?3:2,12,12,1,70),new C.cR6(p.a,w),v,o,o,B.cP,!0)}n=A.o(16)
w=A.a3(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.hg(1,1,o,o,B.f.j(0.1),o))
q.push(s.azZ(t[r],r))
B.c.v(u,q)}return A.p(o,A.aL(!1,B.B,!0,o,A.u(u,B.j,o,B.d,B.e,0,B.i),B.h,B.v,0,o,o,o,o,o,B.N),B.Y,o,o,new A.q(B.v,o,w,n,o,o,B.k),o,o,o,o,o,o,o,o)},
$S:2009}
C.cR6.prototype={
$2(d,e){var w=null
return A.aL(!1,B.B,!0,A.o(16),this.a.azZ(this.b[e],e),B.Y,B.v,0,w,w,w,w,w,B.N)},
$S:74}
C.cQF.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.mW(null,B.E,new A.jQ(w,11,11,1,132),new C.cQE(this.a,v),v.length,null,null,B.cP,!0)},
$S:158}
C.cQE.prototype={
$2(d,e){return this.a.bbs(this.b[e],e)},
$S:22}
C.cQG.prototype={
$0(){var w=this.a
return w.l(new C.cQD(w))},
$S:0}
C.cQD.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.cQv.prototype={
$0(){return this.a.uS(this.b)},
$S:0}
C.cQu.prototype={
$0(){var w=this.b
return this.a.adW(w.a,w,w.b)},
$S:0}
C.cRo.prototype={
$1(d){return d.a===B.c.gP(this.a)},
$S:z+0}
C.cRp.prototype={
$0(){return this.a},
$S:z+4}
C.cRq.prototype={
$1(d){return d.a===B.c.gan(this.a)},
$S:2010}
C.cRr.prototype={
$1(d){return A.dL(d.x)===A.dL(this.a.x)},
$S:z+0}
C.cRs.prototype={
$0(){return this.a},
$S:z+4}
C.cQY.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cQZ.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.b
switch(q){case"favoritos":w="Favoritos"
break
case"recentes":w="Recentes"
break
case"sugeridos":w="Sugeridos"
break
default:w="Sobre"
break}v=A.a5(d,B.X,x.w).w
u=B.z.j(0.6)
t=B.bQ.j(0.3)
s=x.p
w=A.p(r,A.F(A.a([A.aL(!1,B.B,!0,r,A.ar(!1,r,!0,D.dkc,B.ap,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cQX(d),r,r,r,r,r,r,r),B.h,u,0,r,r,new A.f9(0,new A.an(t,1,B.A,-1)),r,r,B.N),B.cc,A.c(w.toUpperCase(),r,r,r,r,r,D.dtS,r,r,r)],s),B.j,r,B.d,B.e,0,r,r),B.h,r,r,D.aER,r,r,r,r,D.b_k,r,r,r)
u=this.a
return A.cg(!0,A.p(r,A.u(A.a([w,A.R(A.dI(q==="sobre"?u.bGh():u.btf(q,d),r,B.E,r,D.b_m,r,r,!1,B.C),1)],s),B.j,r,B.d,B.e,0,B.i),B.h,r,r,D.aE2,r,v.a.b*0.92,r,B.eB,r,r,r,r),B.U,!1)},
$S:38}
C.cQX.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cR_.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.cQt.prototype={
$0(){var w=0,v=A.k(x.H),u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aH(null)
w=2
return A.b(u.a.Lu(u.c),$async$$0)
case 2:return A.i(null,v)}})
return A.j($async$$0,v)},
$S:1}
C.cPQ.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.cRe.prototype={
$1(d){var w
switch(d){case"ambar":w=B.aq
break
case"verde":w=B.bR
break
case"violeta":w=B.cD
break
default:w=B.bQ
break}return w},
$S:2011}
C.cRf.prototype={
$1(d){var w
switch(d){case"infografico":w=B.i4
break
case"fluxograma":w=B.hE
break
case"diagrama":w=B.fP
break
default:w=B.fv
break}return w},
$S:2012}
C.cRn.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.l.a_(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.dy
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.u(A.a([q.adX(q.ok,t,new C.cRm(q),q.ay),B.J],s),B.aD,r,B.d,B.e,0,B.i)
if(q.id)q=D.dkq
else if(u&&q.dy==null)q=new A.d3(q.btj(w),r)
else if(u)q=new A.d3(q.bti(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.o(18)
v=A.a3(B.cr,1)
q=new A.d3(A.p(r,A.u(A.a([D.baU,B.y,A.c(w.b,r,r,r,r,r,B.dw,r,r,r),B.eo,A.c(w.d,r,r,r,r,r,D.as5,r,r,r),B.y,D.dRU],s),B.n,r,B.d,B.e,0,B.i),B.h,r,r,new A.q(B.v,r,v,q,r,r,B.k),r,r,r,r,B.e1,r,r,r),r)}else q=q.bGd(w,p)
return A.nq(r,B.r,r,B.E,B.bO,r,r,!1,r,r,B.C,A.a([new A.iD(new A.M(o,16,o,0),new A.d3(t,r),r),new A.iD(new A.M(o,0,o,0),q,r),D.dkt],s))},
$S:2013}
C.cRm.prototype={
$1(d){var w=this.a
return w.l(new C.cRl(w,d))},
$S:4}
C.cRl.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.cQU.prototype={
$2(d,e){return B.b.ae(d.b.a,e.b.a)},
$S:2014}
C.cQS.prototype={
$0(){return this.a.LB(this.b)},
$S:0}
C.cQR.prototype={
$0(){var w=this,v=w.d.a
return w.a.btZ(w.b,w.c,v,v)},
$S:0}
C.cQT.prototype={
$3(d,e,f){return A.hm(f,new A.r(72*(1-e),0))},
$S:229}
C.cQP.prototype={
$0(){var w=this,v=w.d.b
return w.a.bu0(w.b,w.c,v,v,w.e.a)},
$S:0}
C.cQQ.prototype={
$0(){var w=this
return w.a.aFo(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.cQ0.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bQ:B.F,s=A.o(999),r=A.o(999),q=A.ae(e,u?B.f:B.a_,w,w,w,16),p=A.c(f,w,1,w,w,w,A.a7(w,w,u?B.f:B.a_,w,w,w,w,w,w,w,w,13,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.o(999),m=A.AD(g)
return A.R(A.bu(w,!0,w,A.aL(!1,B.B,!0,s,A.ar(!1,r,!0,A.p(B.w,A.ds(B.w,A.F(A.a([q,B.aR,p,B.aR,A.p(w,A.c(m,w,w,w,w,w,A.a7(w,w,u?B.f:B.a_,w,w,w,w,w,w,w,w,11,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.q(o,w,w,n,w,w,B.k),w,w,w,w,D.b1s,w,w,w)],x.p),B.j,w,B.d,B.G,0,w,w),B.h,B.b2),B.h,w,B.wj,w,w,w,w,w,B.KI,w,w,w),w,!0,w,w,w,w,new A.K("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.cQ2(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.N),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,B.a8,w),1)},
$S:2015}
C.cQ2.prototype={
$0(){var w=this.a
return w.l(new C.cQ1(w,this.b))},
$S:0}
C.cQ1.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.cR9.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:A.dL("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+5}
C.cRa.prototype={
$1(d){return B.c.k(this.a.w,C.alP(this.b,d.b,"artigo"))},
$S:z+5}
C.cRb.prototype={
$1(d){return B.b.u(d.c).length!==0},
$S:z+5}
C.cRc.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gan(t)
r=t.length
q=r>1?B.c.a5(B.c.dP(t,0,r-1)," \u203a "):""
r=B.bQ.j(0.16)
p=A.o(10)
p=A.p(j,D.bgt,B.h,j,j,new A.q(r,j,A.a3(B.bQ.j(0.35),1),p,j,j,B.k),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.c(q,j,j,j,j,j,B.ke,j,j,j))
o.push(A.c(s,j,j,j,j,j,D.duL,j,j,j))
o=A.R(A.u(o,B.n,j,B.d,B.e,0,B.i),1)
n=B.f.j(0.07)
m=A.o(999)
l=A.a3(B.cr,1)
return new A.y(D.b18,A.F(A.a([p,B.ai,o,B.O,A.p(j,A.c(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,D.dqf,j,j,j),B.h,j,j,new A.q(n,j,l,m,j,j,B.k),j,j,j,j,B.h8,j,j,j)],r),B.n,j,B.d,B.e,0,j,j),new A.K("mapas-capitulo-"+v,x.O))}return new A.y(D.aYR,k.b.bu4(k.e,g,k.a.a,k.f),j)},
$S:22}
C.cRd.prototype={
$0(){var w=this.a
return w.l(new C.cR8(w))},
$S:0}
C.cR8.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.cQL.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bu_(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.cQM.prototype={
$0(){var w=0,v=A.k(x.H),u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.diQ(t.d.a),$async$$0)
case 5:s=e
r=A.Q("\\s+",!0,!1,!1,!1)
q=B.b.u(A.a8(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Y(q,0,B.m.a_(r,0,1800))
w=6
return A.b(s.bGi(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.i(u,v)}})
return A.j($async$$0,v)},
$S:1}
C.d9C.prototype={
$1(d){return d.a===this.a.r},
$S:z+10}
C.d9G.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.d9H.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.d9I.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.d9J.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.d9j.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.d9v.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.d9x.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.d9w.prototype={
$1(d){return J.cJ(d,x.N,x.z)},
$S:56}
C.d9F.prototype={
$1(d){return d.length!==0},
$S:2}
C.d9E.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dM(d),w=w.gR(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.f8(t)
if(s.q(t,"aprofundamento")||s.q(t,"aprofundado")||s.q(t,"narrar")||s.q(t,"palavra_chave")||s.q(t,"resumo")||s.q(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.u(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.m(t)
u=B.b.u(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.ai(d);w.t();)this.$1(w.gC(w))},
$S:17}
C.d9B.prototype={
$0(){this.a.LO()
return null},
$S:0}
C.d9y.prototype={
$0(){var w=this.a
w.xw(w.gaeK()-1)
return null},
$S:0}
C.d9z.prototype={
$0(){var w=this.a
w.xw(w.gaeK()+1)
return null},
$S:0}
C.d9A.prototype={
$0(){this.a.P8()
return null},
$S:0}
C.d9K.prototype={
$0(){this.a.N0(this.b)
return null},
$S:0}
C.d9L.prototype={
$0(){var w=$.xH(),v=this.a,u=v.aGj()
return w.ii(0,A.zh(null,null,C.aTx(v.gel()),u))},
$S:0}
C.d9M.prototype={
$0(){return this.a.NA(this.b,this.c.a[0])},
$S:0}
C.d9N.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
C.d9O.prototype={
$0(){this.a.N0(this.b)
return null},
$S:0}
C.d9u.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.y)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.V)
o=t+q
p.push(new A.aP(1,B.Q,o<w?u.$2(d,o):B.bg,n))
B.c.v(r,p)}s.push(new A.ol(new A.aW(B.I,B.d,B.e,B.aD,n,B.i,n,0,r,n),n))
B.c.v(l,s)}return A.u(l,B.aD,n,B.d,B.e,0,B.i)},
$S:192}
C.d9p.prototype={
$1(d){var w,v=this.a,u=v.gel(),t=C.aTx(v.gel()),s=v.us("ramos"),r=C.dt(v.gel().r.h(0,"personagem")),q=C.dt(v.gel().r.h(0,"selo")),p=v.gaeF()&&v.r!==-2?v.r:null,o=v.f
switch(v.gel().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.adZ(u.f,t,this.b,s,r,q,new C.d9q(v),w,d,p,o,null)},
$S:375}
C.d9q.prototype={
$2(d,e){var w=this.a,v=J.O(e)
return w.abp(d,C.dt(v.h(e,"titulo")),w.aGk(v.h(e,"itens")),C.dt(v.h(e,"nota")),D.cQ,C.Qq(e),C.do3(e))},
$S:2016}
C.d9m.prototype={
$1(d){var w=A.Q("^0(\\s|$)",!0,!1,!1,!1),v=C.dt(J.w(d,"destaque"))
return!w.b.test(v)},
$S:20}
C.d9n.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.ay_(w,new C.d9l(u,v,this.c),v.length)},
$S:249}
C.d9l.prototype={
$2(d,e){var w=this.b
return this.a.bbr(d,e+1,C.dt(J.w(w[e],"titulo")),C.dt(J.w(w[e],"texto")),this.c,C.dt(J.w(w[e],"destaque")))},
$S:22}
C.d9o.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bu6(d,e+1,C.dt(J.w(v[e],"titulo")),w.aGk(J.w(v[e],"itens")),C.dt(J.w(v[e],"nota")),this.c)},
$S:22}
C.d9t.prototype={
$3(d,e,f){return A.fb(A.hm(f,new A.r(0,16*(1-e))),null,e)},
$S:114}
C.d9D.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.abp(w.b,v,u,w.e,w.f,C.Qq(A.Z(["titulo",v,"itens",u],t,s)),C.do3(A.Z(["titulo",v,"itens",u],t,s)))},
$S:0}
C.d9s.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.a5(d,B.X,x.w).w,q=x.p,p=A.F(A.a([B.mi,A.R(A.aT(A.p(s,s,B.h,s,s,new A.q(D.cY.j(0.25),s,s,A.o(999),s,s,B.k),s,6,s,s,s,s,s,48),s,s,s),1),A.wb(B.j1,B.hc,D.e1n,new C.d9r(d),A.fk(s,D.cY,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.j,s,B.d,B.e,0,s,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.c(n,s,s,s,s,s,D.dCY,s,s,s),B.M],q))
o.push(A.c(t.b,s,s,s,s,s,D.dzr,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.c(n,s,s,s,s,s,D.dCa,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.J)(n),++v){u=n[v]
B.c.v(o,A.a([new A.aW(B.I,B.d,B.e,B.n,s,B.i,s,0,A.a([new A.y(B.jf,A.p(s,s,B.h,s,s,new A.q(D.cQ,s,s,s,s,s,B.ac),s,7,s,s,s,s,s,7),s),B.ro,new A.aP(1,B.Q,A.c(u,s,s,s,s,s,D.dsR,s,s,s),s)],q),s),B.a1],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.aXO,B.at,A.c(n,s,s,s,s,s,D.dCO,s,s,s)],q))
return A.cg(!0,A.p(s,new A.b9(new A.aA(0,1/0,0,r.a.b*0.88),A.u(A.a([p,B.a1,new A.bK(1,B.ak,A.dI(A.u(o,B.aD,s,B.d,B.e,0,B.i),s,B.E,s,s,s,s,!1,B.C),s)],q),B.aD,s,B.d,B.G,0,B.i),s),B.h,s,s,D.aFO,s,s,s,B.eB,D.b0E,s,s,s),B.U,!1)},
$S:38}
C.d9r.prototype={
$0(){return A.ag(this.a,!1).cp()},
$S:0}
C.d9k.prototype={
$0(){var w=this
return w.a.bfM(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0}
C.c6X.prototype={
$1(d){return d.length!==0},
$S:2}
C.c7_.prototype={
$2(d,e){var w=null
return A.F(A.a([A.ae(d,D.cQ,w,w,w,15),B.mj,A.c(e,w,1,w,w,!1,D.dsK,w,w,w)],x.p),B.j,w,B.d,B.G,0,w,w)},
$S:281}
C.c6Z.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c6Y.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.c6W.prototype={
$3(d,e,f){return A.fb(A.hm(f,new A.r(0,16*(1-e))),null,e)},
$S:114}
C.c70.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gP(w)
u=b8?30:18
t=b8?30:18
s=A.o(6)
r=this.a
s=A.ds(B.ab,A.p(b5,A.c(r.y,b5,1,b5,b5,!1,A.a7(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.K,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.q(D.cY,b5,b5,s,b5,b5,B.k),b5,b5,b5,b5,B.eK,b5,b5,b5),B.h,B.b2)
q=B.l.a_(b7-(b8?60:36),120,1e4)
p=A.o(12)
if(v.length>42)o=A.c(v,b5,b5,b5,b5,b5,A.a7(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.a7,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=A.ds(B.ab,A.c(v,b5,1,b5,b5,!1,A.a7(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.a7,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,B.b2)
n=x.p
p=A.a([A.p(b5,o,B.h,b5,new A.aA(0,q,0,1/0),new A.q(D.cQ,b5,b5,p,b5,b5,B.k),b5,b5,b5,b5,B.YJ,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.eo,new A.y(B.C3,A.c(A.c3(w,1,b5,A.T(w).c).a5(0," \xb7 "),b5,b5,b5,b5,b5,D.dCA,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bgW)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.cQ:D.cY
j.push(A.c(i,b5,b5,b5,b5,b5,new A.n(!0,h,b5,b5,b5,b5,12.5,B.K,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.y(B.C3,A.bu(b5,b5,b5,A.ck(B.aB,m,B.hk,b5,2,2),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a8,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.o(24)
m=A.a3(D.cQ.j(0.34),1.2)
l=A.a([new A.bM(0,B.as,D.cY.j(0.16),B.fz,26)],x.V)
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
if(C.dpk(w)!=null){h=C.dpk(w)
h.toString
h=A.a3Z(B.w,960,A.p(B.w,D.a0P,B.h,b5,b5,b5,b5,b5,D.av8,b5,b5,b5,b5,b5),B.jg,B.cz,D.e0B,b5,h)}else h=A.p(B.w,D.a0P,B.h,b5,b5,b5,b5,b5,D.av8,b5,b5,b5,b5,b5)
h=A.cM(i,new A.is(1.3333333333333333,new A.fn(B.f,!0,h,b5),b5),B.Y,b5)
i=A.o(999)
g=A.a3(D.cY,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.ahJ.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bU,new A.bX(B.w,b5,b5,new A.b9(new A.aA(0,q,0,1/0),A.p(b5,A.bu(b5,b5,b5,A.u(A.a([h,new A.y(B.Ze,A.F(A.a([D.bfw,B.mk,D.b2K,B.ai,A.p(B.w,A.c(w,b5,b5,b5,b5,b5,D.asg,b5,b5,b5),B.h,b5,D.aDL,new A.q(B.j3,b5,g,i,b5,b5,B.k),b5,b5,D.dZA,b5,D.b1u,b5,b5,b5)],n),B.j,b5,B.d,B.e,0,b5,b5),b5)],n),B.aD,b5,B.d,B.e,0,B.i),!1,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.a8,b5),B.h,b5,b5,new A.q(B.f,b5,m,o,l,b5,B.k),b5,b5,D.dYZ,b5,B.dp,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bX(B.ab,b5,b5,s,b5),B.bU,A.u(p,B.aD,b5,B.d,B.e,0,B.i),B.cU],n)
s=r.z
q=s instanceof A.a0
if(q){p=r.f
B.c.v(w,A.a([r.bD1(p.length,C.ep2(A.Z(["ramos",p],x.N,x.z))),B.bU],n))}if(!q)w.push(s)
else{s=A.b7(14,A.ey(b5,b5,b5,new C.aEZ(b5),B.aV),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aF)
a0=k+1
a1=new A.aH(B.R,b5,B.Z,B.h,A.a([new A.y(B.Z6,r.bhe(m,k,r.bu5(m,k)),b5),new A.d8(0,8,b5,b5,b5,b5,new A.aW(B.I,B.d,B.e,B.j,b5,B.i,b5,0,A.a([A.p(B.w,A.c(""+a0,b5,b5,b5,b5,b5,D.asg,b5,b5,b5),B.h,b5,b5,B.td,b5,22,b5,b5,b5,b5,b5,22),new A.yd(new C.aNb(b5),b5,B.apC,b5,b5)],n),b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.a5(m,B.aX,o).w.ax
if(a3)a1=new A.a3X(new A.KD(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a6:B.xp
a5=a3?0.34:1
a6=a4?B.a6:B.lI
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a6:B.lI
b0=a3?B.ko:B.F
b1=new A.am(16,16)
if(a2){b2=new A.an(D.aP5,3,B.A,-1)
b3=new A.be(b2,b2,b2,b2)}else b3=b5
b4=a2?D.bDv:b5
a7.push(new A.d8(0,0,0,0,b5,b5,new A.ea(!0,A.iq(b5,b5,b5,B.aK,new A.q(b0,b5,b3,new A.az(b1,b1,b1,b1),b4,b5,B.k),a9,b5,b5,new A.K(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hP(new A.QT(new A.QS(new A.aH(B.R,b5,B.Z,B.h,a7,b5),a5,B.aN,a6,b5,b5),g,B.ab,B.aN,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aH(B.R,b5,B.Z,B.r,A.a([s,A.u(q,B.aD,b5,B.d,B.e,0,B.i)],n),b5))}return A.p(b5,A.u(w,B.aD,b5,B.d,B.e,0,B.i),B.h,b5,b5,D.aEX,b5,b5,D.e3e,b5,new A.M(u,20,t,24),b5,b5,1/0)},
$S:320}
C.bSO.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.o(12),t=this.a
return A.u(A.a([A.aT(A.p(w,A.c(t.c,w,w,w,w,w,D.dtB,B.H,w,w),B.h,w,D.aD6,new A.q(D.cQ,w,w,u,w,w,B.k),w,w,w,w,B.i1,w,w,w),w,w,w),new A.a0(w,46,A.ey(w,w,w,new C.aQj(t.e,v,w),B.aV),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.aD,w,B.d,B.e,0,B.i)},
$S:192}
C.d8B.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.ai(0,d).gef()
if(n===0)return
w=e.ai(0,d).fl(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bH(new A.r(s+u*p,r+t*p),new A.r(s+u*o,r+t*o),q)
p+=9}},
$S:2017}
C.bYY.prototype={
$1(d){var w=this.a,v=$.aJ.aI$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.ow(x.w)
w=w==null?null:w.w.ax
A.wR(v,0.06,B.l2,B.lF,w===!0?B.a6:B.xp)},
$S:5}
C.bYZ.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.bZ_.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.bZ2.prototype={
$2(d,e){var w=x.dJ
return new A.e6(e,!1,A.i1(d,new A.b2(e,new A.bh(D.cKx,B.L,w),w.i("b2<bp.T>")),null,!0),null)},
$S:93}
C.bZ0.prototype={
$0(){return this.a.aAn(!0)},
$S:0}
C.bZ1.prototype={
$0(){return this.a.aAn(!1)},
$S:0};(function aliases(){var w=C.ajF.prototype
w.b_U=w.p
w=C.akX.prototype
w.b1k=w.p
w=C.al2.prototype
w.b1v=w.p})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a.installInstanceTearOff,s=a._instance_1u
w(C,"elj","Qc",2)
w(C,"eli","dvr",23)
w(C,"elk","eft",2)
w(C,"dxj","dt",2)
w(C,"dO7","e6B",24)
v(C,"ell",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dkD"],25,0)
var r
u(r=C.ai3.prototype,"gbu1","GA",19)
u(r,"gaAo","bu7",3)
t(C.ajk.prototype,"gbkW",0,0,function(){return{colunas:B.UH,construir:B.UH,total:B.UH}},["$3$colunas$construir$total"],["ay_"],22,0,0)
s(C.adZ.prototype,"gbIC","a1l",2)
u(r=C.acK.prototype,"gbKM","bKN",3)
u(r,"gbBl","bBm",3)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.iZ,[C.ddT,C.dfH,C.dgY,C.dgZ,C.dh_,C.dh0,C.dh1,C.dh2,C.dh3,C.dh4,C.dh5,C.dcn,C.dmg,C.dmh,C.dmi,C.dmj,C.diX,C.deR,C.deQ,C.dlF,C.dlM,C.dlH,C.dlI,C.dlK,C.dlL,C.dlJ,C.dlG,C.dkB,C.dkC,C.dd2,C.dcT,C.dcU,C.dcN,C.dcV,C.dd0,C.dcY,C.dcM,C.dcK,C.dcZ,C.dd_,C.dcS,C.dcX,C.dcW,C.dcI,C.dcO,C.dcG,C.dcJ,C.dd1,C.dcQ,C.dcR,C.dcH,C.dcP,C.do4,C.dic,C.did,C.dmK,C.do8,C.do9,C.dhj,C.dhk,C.djY,C.dp3,C.diu,C.div,C.dmZ,C.dps,C.diJ,C.dit,C.dip,C.diq,C.djd,C.dje,C.dey,C.dez,C.dbp,C.dgt,C.cQI,C.cQk,C.cQl,C.cQm,C.cQn,C.cQo,C.cQr,C.cQs,C.cQJ,C.cQ3,C.cQ4,C.cQV,C.cPU,C.cQ_,C.cQx,C.cQy,C.cQz,C.cR1,C.cRj,C.cR2,C.cQH,C.cQb,C.cPP,C.cPJ,C.cRo,C.cRq,C.cRr,C.cQZ,C.cPQ,C.cRe,C.cRf,C.cRm,C.cQT,C.cQ0,C.cR9,C.cRa,C.cRb,C.d9C,C.d9G,C.d9w,C.d9F,C.d9E,C.d9p,C.d9m,C.d9t,C.d9s,C.c6X,C.c6W,C.bYY])
v(A.a_,[C.EM,C.atN,C.iy,C.qj,C.i5,C.BL,C.a3x,C.yy])
v(A.ly,[C.dfg,C.d8c,C.dp2,C.deH,C.bM8,C.d6F,C.d6E,C.cQi,C.cR5,C.cR4,C.cQC,C.cQB,C.cPN,C.cPM,C.cPL,C.cPK,C.cR7,C.cR6,C.cQF,C.cQE,C.cRn,C.cQU,C.cRc,C.d9u,C.d9q,C.d9n,C.d9l,C.d9o,C.c7_,C.c70,C.bSO,C.d8B,C.bZ2])
v(A.ah,[C.anQ,C.Yq,C.adZ,C.aE4])
v(A.jF,[C.dcL,C.dh7,C.dh6,C.dii,C.dir,C.dis,C.diK,C.diy,C.cQp,C.cQq,C.cQg,C.cQh,C.cQj,C.cQ5,C.cQW,C.cPR,C.cPS,C.cPT,C.cPV,C.cPW,C.cPX,C.cPY,C.cPZ,C.cRt,C.cRu,C.cRv,C.cRg,C.cRh,C.cRi,C.cQw,C.cQf,C.cR0,C.cRk,C.cR3,C.cQ6,C.cQ7,C.cQ8,C.cQ9,C.cQa,C.cQc,C.cQe,C.cQd,C.cQA,C.cPO,C.cPI,C.cPH,C.cQO,C.cQN,C.cQK,C.cQG,C.cQD,C.cQv,C.cQu,C.cRp,C.cRs,C.cQY,C.cQX,C.cR_,C.cQt,C.cRl,C.cQS,C.cQR,C.cQP,C.cQQ,C.cQ2,C.cQ1,C.cRd,C.cR8,C.cQL,C.cQM,C.d9H,C.d9I,C.d9J,C.d9j,C.d9v,C.d9x,C.d9B,C.d9y,C.d9z,C.d9A,C.d9K,C.d9L,C.d9M,C.d9N,C.d9O,C.d9D,C.d9r,C.d9k,C.c6Z,C.c6Y,C.bYZ,C.bZ_,C.bZ0,C.bZ1])
v(A.a9,[C.WC,C.aaC,C.aiz,C.Hu,C.HW,C.acJ])
v(A.ab,[C.al2,C.ajF,C.akX,C.ai3,C.ajk,C.acK])
u(C.aPS,C.al2)
v(A.Km,[C.aIE,C.aEZ,C.aNb,C.aQj])
u(C.aBW,C.ajF)
u(C.aPi,C.akX)
u(C.aLY,A.f6)
u(C.awJ,C.aLY)
u(C.ayq,A.jg)
u(C.aNx,A.qR)
w(C.ajF,A.e2)
w(C.akX,A.e2)
w(C.al2,A.e2)
w(C.aLY,A.br)})()
A.k4(b.typeUniverse,JSON.parse('{"anQ":{"ah":[],"l":[]},"WC":{"a9":[],"l":[]},"aaC":{"a9":[],"l":[]},"aiz":{"a9":[],"l":[]},"HW":{"a9":[],"l":[]},"acJ":{"a9":[],"l":[]},"aPS":{"ab":["WC"]},"aIE":{"b0":[]},"yy":{"bn":[]},"aBW":{"ab":["aaC"]},"aPi":{"ab":["aiz"]},"Hu":{"a9":[],"l":[]},"ai3":{"ab":["Hu"]},"Yq":{"ah":[],"l":[]},"ajk":{"ab":["HW"]},"adZ":{"ah":[],"l":[]},"aEZ":{"b0":[]},"aNb":{"b0":[]},"aE4":{"ah":[],"l":[]},"aQj":{"b0":[]},"acK":{"ab":["acJ"]},"awJ":{"f6":[],"br":["f6","n7"],"as":[],"bR":[],"br.1":"n7","br.0":"f6"},"ayq":{"jg":[],"bQ":[],"l":[]},"aNx":{"dr":[],"dl":[],"E":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.ao
return{l:w("X<e,e>"),M:w("cd<e>"),D:w("Bk"),x:w("pb"),h:w("dl"),d:w("a3x"),E:w("jI<ab<a9>>"),L:w("iy"),I:w("I<qj>"),gF:w("I<EM>"),V:w("I<bM>"),W:w("I<A>"),cY:w("I<ac<L<i5>>>"),G:w("I<ac<a_?>>"),fG:w("I<ac<~>>"),o:w("I<jI<ab<a9>>>"),R:w("I<jL>"),A:w("I<iy>"),F:w("I<BL>"),ef:w("I<L<+(e,v,D,V)>>"),t:w("I<a6<e,@>>"),gr:w("I<hH>"),J:w("I<+(e,e)>"),ek:w("I<+(v,e)>"),ar:w("I<+(v,v0)>"),gP:w("I<+(v,pV)>"),u:w("I<+(e?,qj?)>"),cA:w("I<+(e,v,D,V)>"),dP:w("I<+(e,v,D,v)>"),T:w("I<+(e,e,e,A,aa)>"),hc:w("I<+altura,coluna,pagina,x,yTopo(V,v,v,V,V)>"),fP:w("I<l9>"),g5:w("I<eN>"),s:w("I<e>"),fA:w("I<el>"),Z:w("I<v0>"),_:w("I<pV>"),B:w("I<i5>"),p:w("I<l>"),fH:w("I<tz>"),f7:w("I<D>"),n:w("I<V>"),X:w("I<v>"),d4:w("I<e?>"),C:w("c5<ab<a9>>"),fj:w("L<lr>"),Q:w("L<qj>"),a:w("L<iy>"),fO:w("L<a6<e,@>>"),dy:w("L<e>"),v:w("L<i5>"),j:w("L<@>"),e1:w("aV<e,@>"),aw:w("aV<e,a6<e,@>>"),dr:w("aV<e,+(e,e,A,aa)>"),P:w("a6<e,@>"),f:w("a6<@,@>"),b:w("a6<e,a6<e,@>>"),e:w("a2<e,e>"),cM:w("a2<v,e>"),bY:w("a2<+(v,e),e>"),w:w("iA"),c:w("c_"),K:w("a_"),fu:w("f6"),r:w("zi"),y:w("n7"),g:w("wU"),N:w("e"),dJ:w("bh<r>"),Y:w("bh<V>"),O:w("K<e>"),ac:w("K<v>"),m:w("i5"),cc:w("S<e>"),cb:w("S<i5>"),eJ:w("eh<e>"),q:w("q6"),cJ:w("D"),i:w("V"),z:w("@"),S:w("v"),cK:w("a_?"),k:w("f6?(f6)"),dk:w("e?"),U:w("i5?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.T5=new A.fe(0.5,0)
D.axg=new A.jC(B.j3,A.ao("jC<A>"))
D.axh=new A.jC(B.j3,A.ao("jC<A?>"))
D.aBZ=new A.az(B.al,B.dW,B.dW,B.dW)
D.aCa=new A.az(B.al,B.al,B.p1,B.p1)
D.aCc=new A.az(B.fY,B.fY,B.al,B.al)
D.Tx=new A.an(B.ip,1,B.A,-1)
D.cQ=new A.A(1,0,0.3568627450980392,1,B.p)
D.aCz=new A.an(D.cQ,1.4,B.A,-1)
D.cY=new A.A(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aCB=new A.an(D.cY,1.4,B.A,-1)
D.I9=new A.aA(26,26,36,36)
D.aD6=new A.aA(0,340,0,1/0)
D.aD7=new A.aA(36,36,36,36)
D.TI=new A.aA(0,1400,0,1/0)
D.aDt=new A.aA(0,360,0,1/0)
D.aDL=new A.aA(30,1/0,30,1/0)
D.aPg=new A.A(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aDU=new A.q(D.aPg,null,null,B.ew,null,null,B.k)
D.aE2=new A.q(B.Vv,null,B.pC,B.t7,null,null,B.k)
D.aRl=new A.A(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aER=new A.q(D.aRl,null,B.I7,B.t7,null,null,B.k)
D.aEX=new A.q(B.f,null,null,null,null,null,B.k)
D.aF0=new A.q(B.v,null,B.pC,B.jz,null,null,B.k)
D.U4=new A.q(B.bQ,null,null,null,null,null,B.ac)
D.anu=new A.am(30,30)
D.aC6=new A.az(D.anu,D.anu,B.al,B.al)
D.aFp=new A.q(B.v,null,B.pC,D.aC6,null,null,B.k)
D.aCA=new A.an(D.cQ,2,B.A,-1)
D.aCY=new A.be(D.aCA,B.x,B.x,B.x)
D.aFO=new A.q(B.f,null,D.aCY,B.jz,null,null,B.k)
D.aNr=new A.A(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aNE=new A.A(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aNO=new A.A(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aOd=new A.A(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aOt=new A.A(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aOT=new A.A(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aP5=new A.A(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aPe=new A.A(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aPG=new A.A(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.W2=new A.A(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aQb=new A.A(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aQj=new A.A(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aQB=new A.A(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aRf=new A.A(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aSc=new A.A(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aSA=new A.A(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aOn=new A.A(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.aTd=new A.fn(D.aOn,!0,null,null)
D.aMw=new A.hf(3,null,null,null,null,B.bQ,null,null,null,null)
D.djI=new A.a0(62,62,D.aMw,null)
D.e9x=new C.Yq("Analisando legisla\xe7\xe3o e doutrina...",null)
D.e9w=new C.Yq("Estruturando t\xf3picos e conex\xf5es...",null)
D.e9y=new C.Yq("Renderizando material visual...",null)
D.bSI=w([D.djI,B.bU,D.e9x,D.e9w,D.e9y],x.p)
D.aTY=new A.e4(B.C,B.d,B.G,B.j,null,B.i,null,0,D.bSI,null)
D.aSG=new A.A(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.aXO=new A.hg(null,null,null,null,D.aSG,null)
D.aY4=new A.b8(16e6)
D.aY6=new A.b8(175e4)
D.aYx=new A.b8(68e4)
D.aYA=new A.b8(76e5)
D.aYR=new A.M(0,0,0,9)
D.aZ1=new A.M(0,17,0,17)
D.aZu=new A.M(11,11,11,11)
D.aZU=new A.M(14,8,14,12)
D.aZW=new A.M(15,14,15,14)
D.b_c=new A.M(16,13,16,13)
D.b_k=new A.M(16,18,16,14)
D.b_m=new A.M(16,18,16,40)
D.b_Q=new A.M(18,14,10,6)
D.b_U=new A.M(18,16,10,16)
D.b0_=new A.M(18,4,18,32)
D.b00=new A.M(18,6,18,10)
D.b0E=new A.M(22,10,22,26)
D.b0G=new A.M(22,14,22,26)
D.b18=new A.M(2,14,2,10)
D.b1a=new A.M(2,7,2,7)
D.b1s=new A.M(7,2,7,2)
D.b1u=new A.M(7,5,7,5)
D.b1v=new A.M(7,7,7,7)
D.b1G=new A.M(8,9,8,9)
D.dA3=new A.n(!0,D.cY,null,null,null,null,12.5,B.D,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEC=new A.z("Cena ilustrativa do mapa",null,D.dA3,null,null,null,null,null,null,null,null)
D.b2K=new A.aP(1,B.Q,D.dEC,null)
D.dNb=new A.z("Mapas, em segundos",null,B.GB,null,null,null,B.u,null,2,null,null)
D.dMn=new A.z("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,B.GK,null,null,null,B.u,null,2,null,null)
D.cch=w([D.dNb,B.aM,D.dMn],x.p)
D.aTJ=new A.e4(B.C,B.d,B.e,B.n,null,B.i,null,0,D.cch,null)
D.b2L=new A.aP(1,B.Q,D.aTJ,null)
D.dAn=new A.n(!0,B.dm,null,"PlayfairDisplay",null,null,12,null,B.bk,null,null,null,1.25,null,null,null,null,null,null,null,null,null,B.MU,null,null,null)
D.dOx=new A.z("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.dAn,null,null,null,null,null,null,null,null)
D.b2T=new A.aP(1,B.Q,D.dOx,null)
D.dGQ=new A.z("Escolha o Formato Visual",null,B.rJ,null,null,null,null,null,null,null,null)
D.b3l=new A.aP(1,B.Q,D.dGQ,null)
D.a8x=w([],x.F)
D.b6B=new C.a3x(B.t,B.t,B.uY,B.t,D.a8x)
D.b6C=new C.yy("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.b6D=new C.yy("A fun\xe7\xe3o respondeu sem o mapa.")
D.b6E=new C.yy("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.b6F=new C.yy("Entre na sua conta para gerar este mapa.")
D.b7C=new A.aa(58245,"MaterialIcons",!0)
D.a0l=new A.U(B.c0,18,D.cQ,null,null,null)
D.baU=new A.U(B.cn,34,B.dB,null,null,null)
D.b8v=new A.aa(61585,"MaterialIcons",!1)
D.bbJ=new A.U(D.b8v,26,B.a_,null,null,null)
D.bce=new A.U(B.fv,27,B.dB,null,null,null)
D.aO2=new A.A(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a0P=new A.U(B.lR,44,D.aO2,null,null,null)
D.b9K=new A.aa(983516,"MaterialIcons",!1)
D.beu=new A.U(D.b9K,20,null,null,null,null)
D.bfe=new A.U(B.i5,29,B.dB,null,null,null)
D.bfw=new A.U(B.lR,17,D.cQ,null,null,null)
D.bfE=new A.U(B.hE,18,B.nZ,null,null,null)
D.bfZ=new A.U(B.kJ,20,null,null,null,null)
D.b94=new A.aa(62218,"MaterialIcons",!1)
D.bgc=new A.U(D.b94,null,null,null,null,null)
D.bgt=new A.U(B.bc,18,B.dB,null,null,null)
D.b9k=new A.aa(62575,"MaterialIcons",!0)
D.bgw=new A.U(D.b9k,18,null,null,null,null)
D.bgK=new A.U(B.a09,20,null,null,null,null)
D.bgW=new A.U(B.c0,15,D.cQ,null,null,null)
D.bhW=new A.U(B.a0a,20,null,null,null,null)
D.aNP=new A.A(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.bY2=w([D.aNP,B.j3],x.W)
D.bA_=new A.aX(B.aY,B.b7,B.S,D.bY2,null,null)
D.aSk=new A.A(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aQz=new A.A(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.bQZ=w([D.aSk,D.aQz],x.W)
D.bA4=new A.aX(B.aY,B.b7,B.S,D.bQZ,null,null)
D.cfy=w([B.dB,B.AT,B.J6],x.W)
D.bBi=new A.aX(B.aU,B.b6,B.S,D.cfy,null,null)
D.aO1=new A.A(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aGO=new A.bM(0,B.as,D.aO1,B.fX,20)
D.bDv=w([D.aGO],x.V)
D.d9d=new A.aK("constituicoes",B.eC,B.am)
D.d8j=new A.aK("codigos",B.jY,B.de)
D.d8x=new A.aK("estatutos",B.bT,B.aq)
D.d8A=new A.aK("leis_penais",B.dR,B.cw)
D.d77=new A.aK("sumulas",B.cR,B.cD)
D.d7t=new A.aK("oab",B.cO,B.hu)
D.d9q=new A.aK("ordinarias",B.hF,B.lA)
D.d8L=new A.aK("complementares",B.d6,B.fs)
D.d93=new A.aK("decretos",B.a_x,B.jG)
D.d6U=new A.aK("decretos_leis",B.kH,B.ey)
D.d6J=new A.aK("leis_especiais",B.ds,B.ck)
D.bEb=w([D.d9d,D.d8j,D.d8x,D.d8A,D.d77,D.d7t,D.d9q,D.d8L,D.d93,D.d6U,D.d6J],A.ao("I<+(e,aa,A)>"))
D.daz=new A.dZ(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bQ,B.fv])
D.daG=new A.dZ(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.aq,B.i4])
D.daK=new A.dZ(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bR,B.hE])
D.db2=new A.dZ(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cD,B.fP])
D.bO1=w([D.daz,D.daG,D.daK,D.db2],x.T)
D.Dy=w([B.bQ,B.dd,B.aq,B.bR,B.hu,B.jG,B.ey,B.cD],x.W)
D.d3H=new A.P("Direito Penal","Crime, pena, tipicidade")
D.d2k=new A.P("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.d15=new A.P("Direito Constitucional","CF/88, direitos fundamentais")
D.d4A=new A.P("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.d2j=new A.P("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.d1q=new A.P("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.d5O=new A.P("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.d4L=new A.P("Direito do Trabalho","CLT, contrato de trabalho")
D.d5v=new A.P("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.d1u=new A.P("Direito do Consumidor","CDC, responsabilidade")
D.d0J=new A.P("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.d3K=new A.P("Direito Ambiental","Licenciamento, crimes ambientais")
D.d28=new A.P("Direito Eleitoral","Elegibilidade, propaganda")
D.d1w=new A.P("Direito Internacional","Tratados, migra\xe7\xe3o")
D.d0E=new A.P("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.d6u=new A.P("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.bRU=w([D.d3H,D.d2k,D.d15,D.d4A,D.d2j,D.d1q,D.d5O,D.d4L,D.d5v,D.d1u,D.d0J,D.d3K,D.d28,D.d1w,D.d0E,D.d6u],x.J)
D.d7G=new A.aK("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.d8n=new A.aK("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.d8f=new A.aK("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.d7A=new A.aK("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.d7R=new A.aK("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.d7H=new A.aK("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.d7l=new A.aK("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.d8B=new A.aK("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.bUC=w([D.d7G,D.d8n,D.d8f,D.d7A,D.d7R,D.d7H,D.d7l,D.d8B],A.ao("I<+(e,e,e)>"))
D.bXC=w([". ","; ",": "],x.s)
D.daF=new A.dZ(["JUSTI\xc7A",0.04,0,11,B.dB])
D.daM=new A.dZ(["LEI",0.78,0.14,10,B.j3])
D.dau=new A.dZ(["ARTIGO",0.58,0.28,9.5,B.f])
D.dbb=new A.dZ(["DOUTRINA",0.1,0.42,9.5,B.dB])
D.daB=new A.dZ(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dar=new A.dZ(["CONSTITUI\xc7\xc3O",0.06,0.7,9,B.j3])
D.daL=new A.dZ(["DIREITO",0.72,0.82,10.5,B.dB])
D.db1=new A.dZ(["PROCESSO",0.34,0.92,9.5,B.f])
D.bZu=w([D.daF,D.daM,D.dau,D.dbb,D.daB,D.dar,D.daL,D.db1],A.ao("I<+(e,V,V,V,A)>"))
D.c11=w([0,0.5],x.n)
D.uK=w([],x.I)
D.a8w=w([],x.A)
D.Nx=w([],x.Z)
D.Nw=w([],x._)
D.DQ=w([],x.B)
D.ckH=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.cF7={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.anE=new A.dg(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",B.dB,B.fv])
D.d9R=new A.dg(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bQ,B.i4])
D.da7=new A.dg(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",B.dB,B.hE])
D.dam=new A.dg(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bQ,B.fP])
D.oZ=new A.X(D.cF7,[D.anE,D.d9R,D.da7,D.dam],A.ao("X<e,+(e,e,A,aa)>"))
D.cFE={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.cts=new A.X(D.cFE,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.cFm={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.EI=new A.X(D.cFm,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.cxa=new A.X(B.cJ,[],A.ao("X<e,i5>"))
D.ai8={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.cxS=new A.X(D.ai8,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.ahJ=new A.X(D.ai8,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.cGi={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.cyj=new A.X(D.cGi,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.cKx=new A.r(0,0.04)
D.bh5=new A.U(B.uc,6,D.cQ,null,null,null)
D.cMl=new A.y(B.jd,D.bh5,null)
D.aZj=new A.M(0,70,0,70)
D.aMi=new A.hf(null,null,null,null,null,B.bQ,null,null,null,null)
D.V0=new A.cK(B.w,null,null,D.aMi,null)
D.cMG=new A.y(D.aZj,D.V0,null)
D.bg0=new A.U(B.ua,24,D.cY,null,null,null)
D.P_=new A.y(G.Y1,D.bg0,null)
D.b1m=new A.M(6,0,0,0)
D.att=new A.z("PRONTO",null,B.as0,null,null,null,null,null,null,null,null)
D.cNi=new A.y(D.b1m,D.att,null)
D.bd7=new A.U(B.hE,27,B.bQ,null,null,null)
D.cNQ=new A.y(B.jd,D.bd7,null)
D.bTl=w([B.tx,B.q0,B.F],x.W)
D.bBd=new A.aX(B.ab,B.aH,B.S,D.bTl,B.dg,null)
D.aFN=new A.q(null,null,null,null,null,D.bBd,B.k)
D.aWo=new A.ct(D.aFN,B.aQ,null,null)
D.cZl=new A.d8(0,0,0,0,null,null,D.aWo,null)
D.ebp=new C.aiz(null)
D.e1d=new A.K("mapas-termos-juridicos-subindo",x.O)
D.cZz=new A.d8(0,0,0,0,null,null,D.ebp,D.e1d)
D.aHf=new A.nm(!1,B.bQ,!1,90,null)
D.dc4=new A.dH(D.aHf,null)
D.cZV=new A.d8(0,0,0,0,null,null,D.dc4,null)
D.bfC=new A.U(B.b7I,11,D.cY,null,null,null)
D.dx7=new A.n(!0,D.cY,null,null,null,null,10.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSq=new A.z("Aten\xe7\xe3o!",null,D.dx7,null,null,null,null,null,null,null,null)
D.bSw=w([D.bfC,B.apO,D.dSq],x.p)
D.ddX=new A.aW(B.I,B.d,B.G,B.j,null,B.i,null,0,D.bSw,null)
D.cG3={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dfZ=new A.cd(D.cG3,4,x.M)
D.cHm={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dgv=new A.cd(D.cHm,9,x.M)
D.cFl={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dh_=new A.cd(D.cFl,9,x.M)
D.Qe=new A.aj(0,52)
D.dj4=new A.aj(76,48)
D.djp=new A.a0(50,50,B.oF,null)
D.dkc=new A.a0(48,48,B.y0,null)
D.cNv=new A.y(B.ky,D.V0,null)
D.dkq=new A.d3(D.cNv,null)
D.dkt=new A.d3(B.zb,null)
D.dHT=new A.z("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dkD=new A.ek(D.dHT,null,null,null,null,null,null,null,null,null,null,null,null,B.a2,!1,null,null,null,B.r,null)
D.dL0=new A.z("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dkH=new A.ek(D.dL0,null,null,null,null,null,null,null,null,null,null,null,null,B.a2,!1,null,null,null,B.r,null)
D.dRS=new A.z("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.dl0=new A.ek(D.dRS,null,null,null,null,null,null,null,null,null,null,null,null,B.a2,!1,null,null,null,B.r,null)
D.dov=new A.n(!0,B.nZ,null,null,null,null,10,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.doD=new A.n(!0,D.cY,null,null,null,null,14,B.a7,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpk=new A.n(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpw=new A.n(!0,B.f,null,null,null,null,13.5,B.D,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,B.MU,null,null,null)
D.dqf=new A.n(!0,B.a_,null,null,null,null,11,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqF=new A.n(!0,B.f,null,null,null,null,13.5,B.a9,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drf=new A.n(!0,D.cQ,null,null,null,null,22,B.a7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drt=new A.n(!0,B.ea,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drS=new A.n(!0,B.dB,null,null,null,null,12,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.J2=new A.A(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.arO=new A.n(!0,D.J2,null,null,null,null,13,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arT=new A.n(!0,D.cY,null,null,null,null,11.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsK=new A.n(!0,D.cY,null,null,null,null,11.5,B.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsR=new A.n(!0,B.v,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arX=new A.n(!0,D.cQ,null,null,null,null,10,B.a7,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtB=new A.n(!0,B.f,null,null,null,null,16,B.a7,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtS=new A.n(!0,B.f,null,null,null,null,17,B.a7,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dur=new A.n(!0,B.f,null,null,null,null,13.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.as5=new A.n(!0,B.a_,null,null,null,null,13.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duL=new A.n(!0,B.f,null,null,null,null,14.5,B.K,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvl=new A.n(!0,B.v,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asg=new A.n(!0,D.cY,null,null,null,null,12,B.a7,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dw6=new A.n(!0,D.cY,null,null,null,null,12.5,B.a7,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxT=new A.n(!0,D.J2,null,null,null,null,13.5,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asC=new A.n(!0,B.hq,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dy9=new A.n(!0,B.f,null,null,null,null,15,B.a9,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyA=new A.n(!0,B.v,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzr=new A.n(!0,D.cY,null,null,null,null,19,B.a7,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aQE=new A.A(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.dzT=new A.n(!0,D.aQE,null,null,null,null,9,B.K,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzW=new A.n(!0,B.hq,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dA6=new A.n(!0,D.cY,null,null,null,null,16,B.K,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAs=new A.n(!0,null,null,null,null,null,13.5,B.K,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAC=new A.n(!0,B.f,null,null,null,null,16,B.a7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.uS,null,null,null)
D.dB4=new A.n(!0,B.v,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBE=new A.n(!0,D.cQ,null,null,null,null,26,B.a7,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBL=new A.n(!0,B.f,null,null,null,null,13.5,B.K,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBV=new A.n(!0,B.nZ,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBZ=new A.n(!0,D.J2,null,null,null,null,12.5,B.a9,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCa=new A.n(!0,B.v,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCA=new A.n(!0,D.cY,null,null,null,null,13.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCL=new A.n(!0,B.f,null,null,null,null,12.5,B.K,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCO=new A.n(!0,D.cY,null,null,null,null,13,null,B.bk,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCY=new A.n(!0,D.cQ,null,null,null,null,26,B.a7,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dD2=new A.n(!0,D.cQ,null,null,null,null,13,B.D,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dF_=new A.z("N\xe3o",null,B.dH,null,null,null,null,null,null,null,null)
D.dFv=new A.z("Mapas Mentais Premium",null,B.dw,null,null,null,null,null,null,null,null)
D.dz9=new A.n(!0,B.f,null,null,null,null,20,B.a7,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGa=new A.z("Guia de Esbo\xe7os Visuais",null,D.dz9,null,null,null,null,null,null,null,null)
D.dGC=new A.z("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,E.Ru,null,null,null,null,null,null,null,null)
D.dwD=new A.n(!0,B.bz,null,null,null,null,9,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dIs=new A.z("PRONTO",null,D.dwD,null,null,null,null,null,null,null,null)
D.drB=new A.n(!0,B.a_,null,null,null,null,10,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJQ=new A.z("QUANDO USAR",null,D.drB,null,null,null,null,null,null,null,null)
D.dKh=new A.z("Mapas, em segundos",null,B.GF,B.H,null,null,B.u,null,2,null,null)
D.dKF=new A.z("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,B.RP,B.H,null,null,null,null,null,null,null)
D.dMH=new A.z("Sim",null,B.dH,null,null,null,null,null,null,null,null)
D.dNM=new A.z("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dP3=new A.z("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.dpI=new A.n(!0,B.a_,null,null,null,null,12,B.D,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQw=new A.z("Outros formatos",null,D.dpI,null,null,null,null,null,null,null,null)
D.dRU=new A.z("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.asC,null,null,null,null,null,null,null,null)
D.dY3=new A.K("mapas-atalhos-fora-capa",x.O)
D.dY4=new A.K("mapas-artigos-mostrar-mais",x.O)
D.av3=new A.K("player-narracao-alternar",x.O)
D.dYZ=new A.K("moldura-foto-mapa",x.O)
D.dZA=new A.K("selo-personagem-mapa",x.O)
D.dZE=new A.K("copiar-mapa-topo",x.O)
D.dZQ=new A.K("mapas-busca-fundo-brilho-inicio",x.O)
D.dZR=new A.K("mapas-capa",x.O)
D.e_6=new A.K("mapas-capa-quantidade",x.O)
D.av8=new A.K("personagem-mapa-sem-imagem",x.O)
D.e_R=new A.K("resumo-mapa-uma-linha",x.O)
D.e0w=new A.K("mapas-busca-padrao-preta-inicio",x.O)
D.e0B=new A.K("imagem-personagem-mapa",x.O)
D.e1e=new A.K("mapas-explorar-cabecalho-icone",x.O)
D.e1n=new A.K("fechar-detalhe-ramo",x.O)
D.e2r=new A.K("player-narracao-mapa",x.O)
D.e2N=new A.K("mapas-explorar-fechar",x.O)
D.e3e=new A.K("folha-mapa-pdf-v2",x.O)
D.e3h=new A.K("menu-flutuante-mapa",x.O)})();(function staticFields(){$.dv6=A.C(x.N,x.Q)
$.dvd=A.C(x.N,A.ao("ac<L<qj>>"))
$.df_=null
$.dJO=A.C(x.N,A.ao("ac<i5?>"))})()};
(a=>{a["yF4fMK9zjCSIRkCJRQzcjtoj0Z0="]=a.current})($__dart_deferred_initializers__);