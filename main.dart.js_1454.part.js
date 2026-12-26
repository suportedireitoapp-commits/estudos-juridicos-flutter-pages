((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,Ac,S,Ad,T,F,E,Ae,Af,M,Ag,Ah,U,Ai,Aj,Ak,Al,Am,An,A_,Q,Ao,Ap,Aq,A0,O,Ar,A1,P,As,V,At,G,N,A={
ezF(d,e){var w,v,u=$.vk(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aV(0,$.dY9()).ag(0,A.a0g(w))
w=0
s=0}}if(e)return u.mU(0)
return u},
e6F(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
ezG(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.l.f9(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.e6F(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.e6F(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.vk()
p=A.tj(n,m)
return new A.mH(p===0?!1:f,m,p)},
ezI(d,e){var w,v,u,t,s
if(d==="")return null
w=$.ehZ().bo(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.ezF(t,u)
if(s!=null)return A.ezG(s,2,u)
return null},
tj(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
dT_(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
e6E(d){var w
if(d===0)return $.vk()
if(d===1)return $.Ul()
if(d===2)return $.ei_()
if(Math.abs(d)<4294967296)return A.a0g(D.m.a8(d))
w=A.ezC(d)
return w},
a0g(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.tj(4,w)
return new A.mH(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.tj(1,w)
return new A.mH(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.hZ(d,16)
v=A.tj(2,w)
return new A.mH(v===0?!1:s,w,v)}v=D.m.ah(D.m.gDs(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ah(d,65536)}v=A.tj(v,w)
return new A.mH(v===0?!1:s,w,v)},
ezC(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d1("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.vk()
w=$.ehY()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bM(w)
w[u]=0}v=J.oc(D.bo.gd4(w))
v.$flags&2&&C.bM(v,13)
v.setFloat64(0,d,!0)
v=w[7]
t=w[6]
s=(v<<4>>>0)+(t>>>4)-1075
r=new Uint16Array(4)
r[0]=(w[1]<<8>>>0)+w[0]
r[1]=(w[3]<<8>>>0)+w[2]
r[2]=(w[5]<<8>>>0)+w[4]
r[3]=t&15|16
q=new A.mH(!1,r,4)
if(s<0)p=q.XJ(0,-s)
else p=s>0?q.oI(0,s):q
return p},
dT0(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bM(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bM(g)
g[w]=0}return e+f},
e6L(d,e,f,g){var w,v,u,t,s,r=D.m.ah(f,16),q=D.m.a4(f,16),p=16-q,o=D.m.oI(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a3v(t,p)
v&2&&C.bM(g)
g[w+r+1]=(s|u)>>>0
u=D.m.oI(t&o,q)}v&2&&C.bM(g)
g[r]=u},
e6G(d,e,f,g){var w,v,u,t,s=D.m.ah(f,16)
if(D.m.a4(f,16)===0)return A.dT0(d,e,s,g)
w=e+s+1
A.e6L(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bM(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
ezH(d,e,f,g){var w,v,u,t,s=D.m.ah(f,16),r=D.m.a4(f,16),q=16-r,p=D.m.oI(1,r)-1,o=D.m.a3v(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.oI(u&p,q)
w&2&&C.bM(g)
g[v]=(t|o)>>>0
o=D.m.a3v(u,r)}w&2&&C.bM(g)
g[n]=o},
bWE(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
ezD(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bM(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bM(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bM(h)
h[e]=v},
aH0(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bM(h)
h[u]=v&65535
v=0-(D.m.hZ(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bM(h)
h[u]=v&65535
v=0-(D.m.hZ(v,16)&1)}},
e6M(d,e,f,g,h,i){var w,v,u,t,s,r
if(d===0)return
for(w=g.$flags|0,v=0;--i,i>=0;h=s,f=u){u=f+1
t=d*e[f]+g[h]+v
s=h+1
w&2&&C.bM(g)
g[h]=t&65535
v=D.m.ah(t,65536)}for(;v!==0;h=s){r=g[h]+v
s=h+1
w&2&&C.bM(g)
g[h]=r&65535
v=D.m.ah(r,65536)}},
ezE(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.jZ((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
epq(d,e){var w,v,u=C.H(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.m(0,v.b,v)}return u},
ePZ(d){var w=D.b.q(d),v=C.b8(w,null)
if(v==null)v=C.uA(w)
if(v!=null)return v
throw C.y(C.eD(d,null,null))},
mH:function mH(d,e,f){this.a=d
this.b=e
this.c=f},
bWF:function bWF(){},
bWG:function bWG(){},
bWH:function bWH(d,e){this.a=d
this.b=e},
bWI:function bWI(d){this.a=d},
epA(d,e){var w=C.oV()
return d.apP(null).a7m(new A.bd9(e,w))},
bd9:function bd9(d,e){this.a=d
this.b=e},
bkb:function bkb(){},
bka:function bka(){},
ebs(d,e){var w=A.dVJ(e)
if(w.length!==0)d.push(new A.FD(w))},
eUm(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Z(a0,a1,a2),e=$.art()
if(!e.b.test(f))return g
e=$.dYB().hL(0,f)
w=C.G(e,C.N(e).i("J.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcO(u)
t=new A.V0(e,e).pZ(f).a
if(t==null)continue
s=D.b.Z(f,u.gcO(u),t)
e=$.eiL()
r=C.h2(s,e,"",0)
e=$.dYB()
if(e.b.test(r))continue
e=D.b.q(r)
q=$.dON()
e=C.h2(e,q,"",0)
p=$.dOT()
o=D.b.q(C.h2(e,p,"",0))
e=$.dP_().b
n=e.test(o)?"":o
m=$.arp()
l=D.b.q(C.a6(n,m,""))
if(l.length===0)continue
n=D.b.q(D.b.Z(f,0,u.gdB(u)))
q=C.h2(n,q,"",0)
o=D.b.q(C.h2(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.FD(o))
d.push(new A.Jb(l,!0))
e=$.art()
if(t<0||t>f.length)C.aF(C.fy(t,0,f.length,g,g))
e=e.a_O(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcO(e)
if(new A.V0(i,i).pZ(f).a==null)break
j+=2}h=C.eP($.ejf().Dm(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.V0(e,e).pZ(f).a
if(t==null)return g
q=A.dVJ(D.b.Z(f,e,t))
p=$.arp()
l=D.b.q(C.a6(q,p,""))
if(l.length===0)return g
A.ebs(d,D.b.Z(f,0,e))
d.push(new A.Jb(l,!0))
return a1+$.art().wx(0,f,t).gcO(0)},
dVJ(d){var w=D.b.q(D.b.cI(D.b.cI(D.b.q(d),$.dON(),""),$.dOT(),"")),v=$.dP_()
return v.b.test(w)?"":w},
a5f:function a5f(d){this.a=d},
V0:function V0(d,e){this.a=d
this.b=e
this.c=!1},
bah:function bah(){},
bag:function bag(d,e,f){this.a=d
this.b=e
this.c=f},
eRa(d){var w,v,u
try{v=A.e7T(d,null).aQo(0)
return v}catch(u){if(x.lW.b(C.a0(u))){v=C.a6(d,"\u201c",'"')
v=C.a6(v,"\u201d",'"')
v=C.a6(v,"\u2018","'")
w=C.a6(v,"\u2019","'")
if(J.B(w,d))throw u
return A.e7T(w,null).aQo(0)}else throw u}},
e7T(d,e){return new A.cxU(d,e,d.length)},
eGs(d){return D.b.ac(d,"0")>=0&&D.b.ac(d,"9")<=0},
dvk:function dvk(){},
cxU:function cxU(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cxW:function cxW(d,e){this.a=d
this.b=e},
cxV:function cxV(d,e,f){this.a=d
this.b=e
this.c=f},
cxX:function cxX(d,e,f){this.a=d
this.b=e
this.c=f},
bpg:function bpg(d){this.a=d},
bai:function bai(d){this.a=d
this.d=$},
eIo(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a3(w,"\n\n")},
eFj(d){var w,v,u,t,s,r,q="createSurface",p=d.aE()
if(d instanceof A.pn&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.c9(p,v,u)
s=C.H(v,u)
for(v=J.cZ(w,v,u),v=v.gbW(v),v=v.gS(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.m(0,r,u.b)}t.m(0,q,s)
return t}}return p},
dyA(d){var w,v,u,t=C.au(x.N)
if(x.f.b(d))for(w=J.dj(d),w=w.gS(w);w.t();){v=w.gC(w)
u=J.B(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.bf(v))}else t.v(0,A.dyA(v))}else if(x.j.b(d))for(w=J.aj(d);w.t();)t.v(0,A.dyA(w.gC(w)))
return t},
eI2(d,e){var w,v,u,t,s,r=x.N,q=C.au(r),p=C.vY(null,r)
p.v(0,e)
for(w=J.P(d);!p.gad(0);){v=p.ui()
if(w.V(d,v)&&q.E(0,v))for(u=A.dyA(w.h(d,v)),t=C.N(u),s=new C.q2(u,u.r,t.i("q2<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.O(u,"#/$defs/"))p.iL(0,D.b.aA(u,8))}}r=C.H(r,x.X)
for(w=w.gbW(d),w=w.gS(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.m(0,t,u.b)}return r},
eHS(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.w(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.au(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.I)(e),++t)for(s=A.dyA(e[t]),r=C.N(s),q=new C.q2(s,s.r,r.i("q2<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.dD(s,"common_types.json#/$defs/",0)||D.b.O(s,p))v.E(0,D.c.gam(s.split(p)))}u=x.X
s=C.c9(d,w,u)
s.m(0,"$defs",A.eI2(J.cZ(o,w,u),v))
return s},
baj:function baj(d,e,f){this.a=d
this.b=e
this.c=f},
bdo:function bdo(){},
bt2:function bt2(){},
bt4:function bt4(d,e,f){this.a=d
this.b=e
this.c=f},
bt3:function bt3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bI9:function bI9(){},
El:function El(){},
PT:function PT(){},
FD:function FD(d){this.a=d},
Jb:function Jb(d,e){this.a=d
this.b=e},
a48:function a48(d){this.a=d},
Hw:function Hw(d){this.a=d},
b6x:function b6x(){},
b0r:function b0r(d,e){this.a=d
this.c=e},
b0s:function b0s(){},
b0t:function b0t(d){this.a=d},
b0u:function b0u(d,e){this.a=d
this.b=e},
b0A:function b0A(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
ebF(d){var w,v,u,t=d.gtB(),s=A.eIk(t,t),r=C.a([d.arh()],x.s),q=C.au(x.N)
if(s){r.push(d.ari())
q.E(0,d.arj())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.WB(u))
q.E(0,d.WC(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a3(0,"\n\n"))
return new C.R(r,new A.dEv(),x.cF).a3(0,"\n\n")},
eIk(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bwB:function bwB(){},
dEv:function dEv(){},
eRt(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eE4(d),k=x.s,j=C.a([],k)
for(w=new C.bt(l,C.N(l).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c0K(s)
if(r==null)continue
q=A.eDA(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.aj(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gbX(0).dK(0,new A.dMB(),x.N).a3(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cG("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aC,m,m,m))}throw C.y(A.kH("The renderer supports none of the catalogs registered with this agent. "+D.c.a3(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eE4(d){var w,v,u,t,s,r,q,p,o=new A.dy5(),n=new A.dy4(),m=C.a([],x.mu),l=new C.ab(d,o,C.a2(d).i("ab<1,jY>")).dd(0)
l=C.G(l,C.N(l).c)
D.c.eg(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.I)(l),++v){u=l[v]
if(!D.c.aO(m,new A.dy3(n,u)))m.push(u)}l=C.H(x.e,x.ew)
for(w=x.av,t=new C.ef(m,w),t=new C.bk(t,t.gD(0),w.i("bk<at.E>")),s=x.fO,w=w.i("at.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.m(0,r,q)}return l},
eDA(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pi(t.gBN())
s.toString
v.a(s)
A.eUv(s,t.a,t.f)}w=x.a4
v=C.H(x.N,w)
for(s=J.aj(d);s.t();){r=s.gC(s)
v.m(0,r.a.a,r)}s=C.a([],x.Q)
w=C.au(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.I)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.dd(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gcb0())}return s},
dMB:function dMB(){},
dy5:function dy5(){},
dy4:function dy4(){},
dy3:function dy3(d,e){this.a=d
this.b=e},
aqA(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.kH("No catalog states a protocol version.",r,r,q,r,r))
w=C.au(x.e)
for(v=0;v<d.length;d.length===p||(0,C.I)(d),++v){u=d[v]
w.E(0,u.f)}t=C.G(w,w.$ti.c)
D.c.eg(t)
s=D.c.gN(t)
if(!D.c.cG(t,new A.dGu(s)))throw C.y(A.kH("The catalogs target different protocol versions: "+C.n(D.c.dK(t,new A.dGv(),x.N).bp(0))+".",r,r,q,r,r))
return s},
eLj(d){var w,v,u,t=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.kH("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eFu(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.I)(e),++s){r=e[s]
if(u.b(t)&&J.eH(t,r))t=J.w(t,r)
else{if(v.b(t)){q=$.eiz()
q=q.b.test(r)}else q=!1
if(q){p=C.b8(r,null)
if(p==null||p<0||p>=J.aq(t))return null
t=J.w(t,p)}else return null}}return t},
eGG(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.O(e,"#/"))return!1
w=x.s
v=C.a(D.b.aA(e,2).split("/"),w)
if(D.c.aO(v,$.eja().gc21()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.I)(v),++t){s=v[t]
r=C.a6(s,"~1","/")
w.push(C.a6(r,"~0","~"))}if(x.f.b(A.eFu(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
eGt(d){var w,v=J.P(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aO(B.cnj,v.gjm(d))},
eGH(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dKT.k(0,f))return!0
return d===e&&f==="theme"&&A.eGt(g)},
eFb(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kb(J.hn(d)),v=C.a2(w).i("ef<1>"),w=new C.ef(w,v),w=new C.bk(w,w.gD(0),v.i("bk<at.E>")),v=v.i("at.E");w.t();){u=w.d
g.push(new C.Y(u==null?v.a(u):u,!1))}return}for(w=J.dj(d),w=w.bp(w),v=C.a2(w).i("ef<1>"),w=new C.ef(w,v),w=new C.bk(w,w.gD(0),v.i("bk<at.E>")),v=v.i("at.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dKY.k(0,s)){t=t.b
g.push(new C.Y(t,A.eGH(d,e,s,t)))}}},
eUv(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ac(0,B.bR),l=m>=0?B.dL2:B.dJW,k=C.a([new C.Y(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.dP3(u),q=r.$ti,r=new C.bk(r,r.gD(0),q.i("bk<at.E>")),q=q.i("at.E");r.t();){p=r.d
k.push(new C.Y(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.w(u,"$ref")
if(typeof o=="string"&&D.b.O(o,"#")&&!A.eGG(d,o,l))throw C.y(A.kH("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eFb(u,d,t,k)}},
dGu:function dGu(d){this.a=d},
dGv:function dGv(){},
e3K(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fH(d,x.e_),q=C.jZ(D.cw,t,t)
if(d.length===0)C.aF(A.kH("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.aqA(d)
s=new A.abG(r,w,e,q,!1,u,C.au(t),C.au(t),C.H(t,x.C),C.H(t,x.gd),s,new C.v2(x.b0))
u=A.esa(r,w,B.ay8,x.mc)
s.e=u
return s},
euS(d,e){var w,v,u="@catalogId",t="catalogId",s=J.P(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.B(r,e.b))return!0
if(!s.V(d,u)&&s.V(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.B(v,e.c)},
dTX(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a0(u)
if(v instanceof A.lW)throw u
else if(v instanceof A.hT){w=v
throw C.y(A.cG(w.a,w,"VALIDATION_FAILED",B.aC,null,null,null))}else throw u}},
ebl(d){var w
try{d.$0()}catch(w){}},
dCE(d){var w,v,u,t
A:{w=d instanceof A.pn
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.C0){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Li){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Ah){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
e93(d){var w,v,u,t
A:{w=d instanceof A.C0
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.pn
if(w)v=d.f
if(w){t=v==null?B.FA:v
break A}t=B.FA
break A}return t},
e90(d){var w,v,u,t,s=C.au(x.N)
for(w=A.e93(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=J.w(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
eIL(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.c3(e,f,null,C.a2(e).c),v=w.$ti,w=new C.bk(w,w.gD(0),v.i("bk<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dCE(u)!==d)continue
if(s.length!==0)t=u instanceof A.pn||u instanceof A.Ah
else t=!1
if(t)break
s.push(u)}return s},
eEz(d){var w,v,u,t,s,r,q,p,o=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)for(u=A.e93(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
q=J.d3(r)
if(!q.V(r,"@catalogId")&&!q.V(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
eHM(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a6(t,"~1","/")
r.push(C.a6(s,"~0","~"))}}return r},
ebi(d){return d.length===0?"/":"/"+new C.ab(d,new A.dCN(),C.a2(d).i("ab<1,c>")).a3(0,"/")},
eEq(d,e){var w,v
if(x.j.b(d)){w=$.ej6()
if(!w.b.test(e))return D.Hm
v=C.b8(e,null)
if(v==null||v>=J.aq(d))return D.Hm
return new C.Y(!0,J.w(d,v))}if(x.G.b(d)&&J.eH(d,e))return new C.Y(!0,J.w(d,e))
return D.Hm},
eHh(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.d3(d),v=J.CK(w.gbX(d),f),v=v.gS(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.I)(r),++t){s=r[t]
w.m(d,s,w.H(d,s))}},
a2Z(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.zE(J.iD(d),new A.dz2())
u=d}else{u=null
v=!1}if(v){w=C.H(x.N,x.z)
for(v=J.dj(u),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.bf(s),A.a2Z(t.b))}break A}if(w){w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){t=v.gC(v)
w.m(0,t.a,A.a2Z(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.a2Z(v.gC(v)))
break A}w=d
break A}return w},
ea0(d){var w
if(x.f.b(d)){w=J.P(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
eb5(d,e){return new C.jb(A.eIG(d,e),x.E)},
eIG(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$eb5(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.dj(w),r=r.gS(r)
case 2:if(!r.t()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.uD?6:7
break
case 6:u=8
return f.vF(A.eb7(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
eb4(d){return new C.jb(A.eIF(d),x.E)},
eIF(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$eb4(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.ea0(w)||!x.j.b(w)){v=1
break}s=J.aj(w)
case 6:if(!s.t()){v=7
break}q=s.gC(s)
if(typeof q=="string"){p=q.length!==0
r=q}else{r=null
p=!1}v=p?8:9
break
case 8:v=10
return e.b=r,1
case 10:case 9:v=6
break
case 7:case 1:return 0
case 2:return e.c=t.at(-1),3}}}},
eb6(d,e,f){return new C.jb(A.eIH(d,e,f),x.E)},
eIH(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$eb6(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.ea0(w)||!x.j.b(w)){t=1
break}q=J.aj(w),p=x.f
case 3:if(!q.t()){t=4
break}o=q.gC(q)
t=u&&typeof o=="string"&&o.length!==0?5:7
break
case 5:t=8
return g.b=o,1
case 8:t=6
break
case 7:n=p.b(o)
if(n){m=J.P(o)
m=typeof m.h(o,"componentId")=="string"&&typeof m.h(o,"path")=="string"}else m=!1
t=!m&&n?9:10
break
case 9:t=11
return g.vF(A.eb5(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
eb7(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.wo){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.t
break A}v=e instanceof A.vZ
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.t
break A}if(v)w=!1===u
else w=!1
if(w){w=A.eb4(d)
break A}t=e instanceof A.DS
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.eb6(d,r,s)
break A}w=p}return w},
eb3(d,e){return new C.jb(A.eIE(d,e),x.E)},
eIE(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$eb3(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.rf(v.c)}catch(k){if(C.a0(k) instanceof A.hT){u=1
break}else throw k}q=l.gapW().aR4(v.b)
p=J.P(q)
if(p.gad(q)){u=1
break}o=v.e,o=new C.bt(o,C.N(o).i("bt<1,2>")).gS(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.uD?5:6
break
case 5:u=7
return f.vF(A.eb7(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
e95(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.iX(d,A.eej())
break A}v=x.f.b(d)
if(v)u=J.eH(d,"@path")
else u=!1
if(u)break A
if(v)u=J.B(J.w(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.iX(J.hn(d),A.eej())
break A}break A}return w},
eEo(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.dP7(d.x)
if((n==null?e:n).ac(0,B.bR)<0)return
w=C.au(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.e95(s.e))throw C.y(A.cG("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aC,o,o,o))
r=A.eb3(d,s)
q=C.G(r,r.$ti.i("J.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
abG:function abG(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=0},
bAJ:function bAJ(d,e,f){this.a=d
this.b=e
this.c=f},
bAK:function bAK(d,e){this.a=d
this.b=e},
bAL:function bAL(d){this.a=d},
bAn:function bAn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bAo:function bAo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bAE:function bAE(d,e){this.a=d
this.b=e},
bAF:function bAF(d,e){this.a=d
this.b=e},
bAG:function bAG(d,e){this.a=d
this.b=e},
bAH:function bAH(d,e){this.a=d
this.b=e},
bAz:function bAz(d,e){this.a=d
this.b=e},
bAA:function bAA(d,e){this.a=d
this.b=e},
bAB:function bAB(d,e){this.a=d
this.b=e},
bAC:function bAC(d,e){this.a=d
this.b=e},
bAx:function bAx(d,e,f){this.a=d
this.b=e
this.c=f},
bAy:function bAy(d,e,f){this.a=d
this.b=e
this.c=f},
bAD:function bAD(d,e){this.a=d
this.b=e},
bAI:function bAI(d,e){this.a=d
this.b=e},
bAt:function bAt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bAs:function bAs(){},
bAu:function bAu(d,e,f){this.a=d
this.b=e
this.c=f},
bAv:function bAv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bAw:function bAw(d,e,f){this.a=d
this.b=e
this.c=f},
bAp:function bAp(d){this.a=d},
bAq:function bAq(){},
bAm:function bAm(d){this.a=d},
bAr:function bAr(){},
aIc:function aIc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dCN:function dCN(){},
dz2:function dz2(){},
dJv(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
eOR(d){return A.dVM(d)},
ME(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hB(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.eHy(d)
break A}w=0/0
break A}return w},
eHy(d){var w=D.b.q(d),v=$.eiT()
if(!v.b.test(w))return 0/0
v=C.uA(w)
return v==null?0/0:v},
x0(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.eHq(d)
if(x.f.b(d)||x.j.b(d))return D.R.bh(A.dUV(d),new A.dGD())
return J.a1(d)},
eHq(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.n(D.l.a8(d))
w=D.l.n(d)
return D.b.cJ(w,".0")?D.b.Z(w,0,w.length-2):w},
dUV(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bJ(v)
break A}if(x.f.b(d)){w=C.H(x.N,x.X)
for(u=J.dj(d),u=u.gS(u);u.t();){t=u.gC(u)
w.m(0,J.a1(t.a),A.dUV(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.aj(d);u.t();)w.push(A.dUV(u.gC(u)))
break A}w=d
break A}return w},
eUz(d,e){var w=null,v="Value does not match required pattern.",u=A.eLv(A.x0(e)),t=A.x0(d)
if(new C.t2(t).gD(0)>4096)return new A.ib(!1,v,w,w)
return u.b.test(t)?B.wJ:new A.ib(!1,v,w,w)},
eUw(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.aq(d)
break A}w=0
break A}v=A.ME(e)
u=A.ME(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.ib(!1,"Minimum length is "+A.x0(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.ib(!1,"Maximum length is "+A.x0(u)+".",t,t)
return B.wJ},
eUx(d,e,f){var w,v,u=null,t=A.ME(d)
if(!isFinite(t))return new A.ib(!1,"Value must be a valid number.",u,u)
w=A.ME(e)
v=A.ME(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.ib(!1,"Minimum value is "+A.x0(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.ib(!1,"Maximum value is "+A.x0(v)+".",u,u)
return B.wJ},
ead(d,e){var w=null
if(x.j.b(e)&&J.aq(e)>=2)return e
throw C.y(A.iY(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
eNh(d,e){var w,v,u,t,s,r,q,p=new A.bdp().apm(0,A.x0(d))
if(!D.c.aO(p,new A.dIa()))return new C.ab(p,A.eNv(),C.a2(p).i("ab<1,c>")).hR(0)
w=x.N
v=A.a6y(e.a,e.b,e.x,new A.aeN(256,null,C.H(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.I)(p),++r){q=p[r]
if(s.b(q))u.push(v.a2X(v.SE(q),0))
else u.push(q)}return A.zm(new A.dIb(u),w)},
eQ6(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.q(d).length===0)return t
w=C.jA(D.b.q(d))
if(w==null)throw C.y(A.iY("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.gee().toLowerCase()
if(!B.dJX.k(0,v))throw C.y(A.iY(D.b.gad(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.iY("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
eK5(d,e,f,g,h,i,j){var w=new A.dEW(j),v=new A.dEU()
return C.a5(["required",w.$1(new A.dEK()),"regex",w.$1(new A.dEL()),"length",w.$1(new A.dEM()),"numeric",w.$1(new A.dEN()),"email",w.$1(new A.dEO()),"formatString",new A.dEP(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dEQ(g),"and",new A.dER(i),"or",new A.dES(i),"not",new A.dET(i)],x.N,x.jZ)},
asH:function asH(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dGD:function dGD(){},
dIa:function dIa(){},
dIb:function dIb(d){this.a=d},
dI9:function dI9(){},
dEW:function dEW(d){this.a=d},
dEX:function dEX(d,e){this.a=d
this.b=e},
dEU:function dEU(){},
dEV:function dEV(d){this.a=d},
dEK:function dEK(){},
dEL:function dEL(){},
dEM:function dEM(){},
dEN:function dEN(){},
dEO:function dEO(){},
dEP:function dEP(){},
dEQ:function dEQ(d){this.a=d},
dER:function dER(d){this.a=d},
dES:function dES(d){this.a=d},
dET:function dET(d){this.a=d},
eRu(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.dXt(A.dVD(d),A.edK(),new A.dMC())
if(w==null)w=u
return w}catch(v){return u}},
e9o(d){var w
if(d==null)return null
w=A.ME(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.U(D.l.a8(w),0,20)},
eNg(d,e,f,g){var w,v,u=A.ME(d)
if(!isFinite(u))return""
w=A.esR(g)
v=A.e9o(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.dJv(f))w.f=w.e=0
return w.Ej(u)},
eNe(d,e,f,g,h){var w,v,u,t=A.ME(d)
if(!isFinite(t))return""
w=A.x0(e)
v=A.e9o(f)
if(v==null)v=2
u=A.esS(v,h,w.toUpperCase())
if(g!=null&&!A.dJv(g))u.f=u.e=0
return u.Ej(t)},
eHH(d){var w=A.eHD(d)
if(w==null||!A.eFt(d,w.b))return null
return w},
eFt(d,e){var w,v,u,t=$.ekA().bo(d)
if(t==null)return!1
w=new A.dzj(t)
v=!1
if(J.B(w.$1(1),C.cH(e)))if(J.B(w.$1(2),C.cB(e)))if(J.B(w.$1(3),C.d8(e))){u=w.$1(4)
if(u==null)u=C.j5(e)
if(J.B(u,C.j5(e))){u=w.$1(5)
if(u==null)u=C.kw(e)
if(J.B(u,C.kw(e))){w=w.$1(6)
if(w==null)w=C.Bd(e)
w=J.B(w,C.Bd(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
eHD(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.e6(d)
if(l==null)return m
w=$.ekp().bo(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.b9M(C.cH(l),C.cB(l),C.d8(l),C.j5(l),C.kw(l),C.Bd(l),C.aAC(l),l.b)
return new C.ak_(t,t)}s=l.cK()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eT(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eT(v,m,m)}n=q*(p*60+o)}else n=0
return new C.ak_(s,s.er(C.cy(0,0,0,n,0).a))},
eIU(d){var w=new A.dCM()
return C.n(w.$2(C.cH(d),4))+"-"+C.n(w.$1(C.cB(d)))+"-"+C.n(w.$1(C.d8(d)))+"T"+C.n(w.$1(C.j5(d)))+":"+C.n(w.$1(C.kw(d)))+":"+C.n(w.$1(C.Bd(d)))+"."+C.n(w.$2(C.aAC(d),3))+"Z"},
eNf(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.dJv(d))return""
w=A.eHH(A.x0(d))
if(w==null)return""
v=A.dJv(f)?A.x0(f):""
if(v==="ISO")return A.eIU(w.a)
u=w.b
t=$.e9e
if(t==null)t=$.e9e=C.a5(["en_ISO",A.cn(B.dg,B.chD,B.c9P,B.jp,B.fw,0,3,D.ed,"en_ISO",B.br,D.dj,B.kK,D.ml,B.dh,B.eD,D.ed,B.br,D.dj,D.ml,B.eD,B.eC,B.cur,B.eC,B.aO,o),"af",A.cn(B.cew,B.cqF,B.cl,B.c3G,B.cfX,6,5,B.ae9,"af",B.br,B.a8H,B.cfL,B.a5R,B.lv,B.adB,B.ae9,B.br,B.a8H,B.a5R,B.adB,B.a9R,B.c5,B.a9R,B.aO,o),"am",A.cn(B.cgd,B.Fs,B.cl,B.c_n,B.cvD,6,5,B.ack,"am",B.acI,B.a5i,B.c42,B.a7t,B.ccL,B.acM,B.ack,B.acI,B.a5i,B.a7t,B.acM,B.a56,B.jo,B.a56,B.aO,o),"ar",A.cn(B.Pv,B.PR,B.Ps,B.Pq,B.PJ,5,4,B.pm,"ar",B.FU,B.vf,B.vc,B.pm,B.vc,B.kI,B.pm,B.FU,B.vf,B.pm,B.kI,B.kI,B.jo,B.kI,B.yP,o),"ar_DZ",A.cn(B.Pv,B.PR,B.Ps,B.Pq,B.PJ,5,4,B.FW,"ar_DZ",B.ab5,B.vf,B.vc,B.FW,B.vc,B.kI,B.FW,B.ab5,B.vf,B.FW,B.kI,B.kI,B.jo,B.kI,B.yP,o),"ar_EG",A.cn(B.Pv,B.PR,B.Ps,B.Pq,B.PJ,5,4,B.pm,"ar_EG",B.FU,B.vf,B.vc,B.pm,B.vc,B.kI,B.pm,B.FU,B.vf,B.pm,B.kI,B.kI,B.jo,B.kI,B.yP,"\u0660"),"as",A.cn(B.cyv,B.cwC,B.cl,B.cow,B.cxt,6,5,B.a6A,"as",B.a4O,B.aad,B.cQf,B.abc,B.cKo,B.a9o,B.a6A,B.a4O,B.aad,B.abc,B.a9o,B.aaO,B.c16,B.aaO,B.lu,"\u09e6"),"az",A.cn(B.mp,B.cAx,B.cl,B.cK4,B.cO4,0,6,B.a8g,"az",B.eE,B.acE,B.clo,B.ad0,B.ceD,B.c5T,B.a8g,B.eE,B.acE,B.ad0,B.cOw,B.acJ,B.c5,B.acJ,B.aO,o),"be",A.cn(B.jn,B.cBp,B.ce,B.caK,B.cc6,0,6,B.cO_,"be",B.aeu,B.a5Q,B.cf4,B.cjM,B.cAI,B.a6J,B.cl5,B.aeu,B.a5Q,B.c37,B.a6J,B.aap,B.cdm,B.aap,B.aO,o),"bg",A.cn(B.jn,B.c35,B.ce,B.cIS,B.cnV,0,3,B.a7d,"bg",B.acz,B.G_,B.cB6,B.aaU,B.ccw,B.Gd,B.a7d,B.acz,B.G_,B.aaU,B.Gd,B.aaN,B.clV,B.aaN,B.aO,o),"bm",A.cn(B.dg,B.c7J,B.cl,B.c5J,B.cd4,0,6,B.ae6,"bm",B.a7q,B.af4,B.cHZ,B.a8k,B.cbS,B.acq,B.ae6,B.a7q,B.af4,B.a8k,B.acq,B.a8y,B.c5,B.a8y,B.aO,o),"bn",A.cn(B.dg,B.z4,B.cl,B.cwy,B.c0o,6,5,B.acV,"bn",B.acC,B.a7b,B.aeT,B.cGU,B.aeT,B.a6Y,B.acV,B.acC,B.a7b,B.c2A,B.a6Y,B.acB,B.jo,B.acB,B.aO,"\u09e6"),"br",A.cn(B.c51,B.Fs,B.vm,B.ck1,B.cxo,0,6,B.a8L,"br",B.a6S,B.a6I,B.c3i,B.a7Y,B.ckq,B.a8u,B.a8L,B.a6S,B.a6I,B.a7Y,B.a8u,B.ae1,B.c5,B.ae1,B.aO,o),"bs",A.cn(B.yS,B.cqw,B.ad4,B.c4w,B.a6x,0,6,B.afd,"bs",B.cmz,B.a4M,B.cPq,B.acS,B.cbU,B.ER,B.afd,B.rd,B.Fd,B.acS,B.ER,B.Ff,B.c5,B.Ff,B.aO,o),"ca",A.cn(B.yS,B.c6v,B.vm,B.cAz,B.cmG,0,3,B.c32,"ca",B.aaI,B.F9,B.cym,B.bZc,B.cvg,B.F9,B.czm,B.aaI,B.F9,B.c6P,B.F9,B.acd,B.Qh,B.acd,B.aO,o),"chr",A.cn(B.cK8,B.rs,B.ce,B.bZH,B.fw,0,6,B.a6_,"chr",B.aas,B.a4X,B.clr,B.a93,B.dh,B.afD,B.a6_,B.aas,B.a4X,B.a93,B.afD,B.aci,B.jo,B.aci,B.aO,o),"cs",A.cn(B.cvM,B.cfw,B.cl,B.caE,B.cAs,0,3,B.cGv,"cs",B.eE,B.adt,B.c9o,B.aee,B.dh,B.a4U,B.c4G,B.eE,B.adt,B.aee,B.a4U,B.abr,B.c2o,B.abr,B.aO,o),"cy",A.cn(B.cob,B.a9M,B.ad4,B.czi,B.c6y,0,3,B.a8x,"cy",B.acy,B.ada,B.cw9,B.c1O,B.c6N,B.clc,B.a8x,B.acy,B.ada,B.c9j,B.cra,B.a5A,B.c5,B.a5A,B.aO,o),"da",A.cn(B.mp,B.c79,B.cl,B.c4M,B.vd,0,3,B.a5P,"da",B.br,B.mm,B.vi,B.a9N,B.cm_,B.a7S,B.a5P,B.br,B.mm,B.a9N,B.a7S,B.pb,B.FV,B.pb,B.aO,o),"de",A.cn(B.dg,B.Fn,B.ce,B.ph,B.ph,0,3,B.EX,"de",B.br,B.pf,B.Ga,B.acX,B.dh,B.P9,B.EX,B.br,B.pf,B.F4,B.Qi,B.vA,B.c5,B.vA,B.aO,o),"de_AT",A.cn(B.dg,B.Fn,B.ce,B.ph,B.ph,0,3,B.afb,"de_AT",B.br,B.pf,B.Ga,B.cg7,B.dh,B.P9,B.afb,B.br,B.pf,B.c2Y,B.Qi,B.vA,B.c5,B.vA,B.aO,o),"de_CH",A.cn(B.dg,B.Fn,B.ce,B.ph,B.ph,0,3,B.EX,"de_CH",B.br,B.pf,B.Ga,B.acX,B.dh,B.P9,B.EX,B.br,B.pf,B.F4,B.Qi,B.vA,B.c5,B.vA,B.aO,o),"el",A.cn(B.cmD,B.Pt,B.cui,B.cFF,B.cjy,0,3,B.cm5,"el",B.afo,B.abn,B.cwi,B.c_P,B.cM9,B.a6a,B.cDQ,B.afo,B.abn,B.ck9,B.a6a,B.a5m,B.ih,B.a5m,B.aO,o),"en",A.cn(B.dg,B.rs,B.ce,B.jp,B.fw,6,5,D.ed,"en",B.br,D.dj,B.kK,D.ml,B.dh,B.eD,D.ed,B.br,D.dj,D.ml,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_AU",A.cn(B.jn,B.z9,B.ce,B.jp,B.fw,0,6,D.ed,"en_AU",B.br,B.cl4,B.kK,B.ccS,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_CA",A.cn(B.kH,B.cfT,B.ce,B.jp,B.fw,6,5,D.ed,"en_CA",B.br,D.dj,B.kK,D.ml,B.dh,B.eD,D.ed,B.br,D.dj,D.ml,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_GB",A.cn(B.jn,B.yV,B.ce,B.jp,B.fw,0,3,D.ed,"en_GB",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.c5,B.eC,B.aO,o),"en_IE",A.cn(B.kH,B.Fs,B.ce,B.jp,B.fw,0,3,D.ed,"en_IE",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.c5,B.eC,B.aO,o),"en_IN",A.cn(B.jn,B.a9M,B.ce,B.jp,B.fw,6,5,D.ed,"en_IN",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.ih,B.eC,B.lu,o),"en_MY",A.cn(B.jn,B.yV,B.ce,B.jp,B.fw,0,6,D.ed,"en_MY",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_NZ",A.cn(B.jn,B.yV,B.ce,B.jp,B.fw,0,6,D.ed,"en_NZ",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_SG",A.cn(B.jn,B.z9,B.ce,B.jp,B.fw,6,5,D.ed,"en_SG",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_US",A.cn(B.dg,B.rs,B.ce,B.jp,B.fw,6,5,D.ed,"en_US",B.br,D.dj,B.kK,D.ml,B.dh,B.eD,D.ed,B.br,D.dj,D.ml,B.eD,B.eC,B.ih,B.eC,B.aO,o),"en_ZA",A.cn(B.jn,B.c9u,B.ce,B.jp,B.fw,6,5,D.ed,"en_ZA",B.br,D.dj,B.kK,B.iP,B.dh,B.eD,D.ed,B.br,D.dj,B.iP,B.eD,B.eC,B.c5,B.eC,B.aO,o),"es",A.cn(B.yS,B.PE,B.ce,B.z8,B.aaD,0,3,B.mw,"es",B.mn,B.G2,B.a7C,B.pj,B.ig,B.mq,B.mw,B.mn,B.G2,B.pj,B.mq,B.mu,B.Qh,B.mu,B.aO,o),"es_419",A.cn(B.kH,B.PE,B.ce,B.z8,B.nG,0,3,B.mw,"es_419",B.mn,B.ie,B.F7,B.pj,B.ig,B.mq,B.mw,B.mn,B.ie,B.pj,B.mq,B.mu,B.ih,B.mu,B.aO,o),"es_ES",A.cn(B.yS,B.PE,B.ce,B.z8,B.aaD,0,3,B.mw,"es_ES",B.mn,B.G2,B.a7C,B.pj,B.ig,B.mq,B.mw,B.mn,B.G2,B.pj,B.mq,B.mu,B.Qh,B.mu,B.aO,o),"es_MX",A.cn(B.yS,B.c85,B.ce,B.z8,B.nG,6,5,B.mw,"es_MX",B.mn,B.ie,B.F7,B.a8j,B.ig,B.mq,B.mw,B.mn,B.ie,B.a8j,B.mq,B.mu,B.ih,B.mu,B.aO,o),"es_US",A.cn(B.kH,B.cs9,B.ce,B.z8,B.nG,6,5,B.mw,"es_US",B.mn,B.ie,B.cGc,B.pj,B.ig,B.mq,B.mw,B.mn,B.ie,B.pj,B.mq,B.mu,B.ih,B.mu,B.aO,o),"et",A.cn(B.dg,B.css,B.cl,B.coT,B.cs7,0,3,B.a6N,"et",B.a9t,B.Gm,B.vi,B.aft,B.lv,B.Gm,B.a6N,B.a9t,B.Gm,B.aft,B.Gm,B.a4Q,B.c5,B.a4Q,B.aO,o),"eu",A.cn(B.cvm,B.c_6,B.c3U,B.cL9,B.cb_,0,3,B.a6G,"eu",B.a9a,B.afj,B.c7r,B.a7h,B.cc3,B.a7Q,B.a6G,B.a9a,B.afj,B.a7h,B.a7Q,B.a9Z,B.a9I,B.a9Z,B.aO,o),"fa",A.cn(B.cuP,B.cEZ,B.cay,B.c44,B.cjB,5,4,B.cf7,"fa",B.aaG,B.a4J,B.cxg,B.Pl,B.cMk,B.Fy,B.Pl,B.aaG,B.a4J,B.Pl,B.Fy,B.Fy,B.adH,B.Fy,B.c1i,"\u06f0"),"fi",A.cn(B.c7e,B.cKj,B.cl,B.cP9,B.cp1,0,3,B.caO,"fi",B.a53,B.adz,B.cfO,B.a5o,B.cjK,B.a5l,B.c6p,B.a53,B.adz,B.a5o,B.a5l,B.csd,B.c9B,B.cCR,B.aO,o),"fil",A.cn(B.jn,B.rs,B.ce,B.jp,B.fw,6,5,B.Gn,"fil",B.vl,B.pg,B.a7r,B.vl,B.dh,B.pg,B.Gn,B.aew,B.pg,B.vl,B.pg,B.Fj,B.ih,B.Fj,B.aO,o),"fr",A.cn(B.dg,B.Fs,B.vm,B.Qg,B.Pr,0,3,B.vj,"fr",B.br,B.ie,B.Qm,B.F6,B.ig,B.vw,B.vj,B.br,B.ie,B.F6,B.vw,B.vn,B.c5,B.vn,B.aO,o),"fr_CA",A.cn(B.kH,B.acm,B.vm,B.Qg,B.Pr,6,5,B.vj,"fr_CA",B.br,B.ie,B.Qm,B.a6M,B.ig,B.vw,B.vj,B.br,B.ie,B.a6M,B.vw,B.vn,B.c1h,B.vn,B.aO,o),"fr_CH",A.cn(B.dg,B.a65,B.vm,B.Qg,B.Pr,0,3,B.vj,"fr_CH",B.br,B.ie,B.Qm,B.F6,B.ig,B.vw,B.vj,B.br,B.ie,B.F6,B.vw,B.vn,B.ca5,B.vn,B.aO,o),"fur",A.cn(B.c6e,B.ca7,B.cl,B.adY,B.adY,0,6,B.a8c,"fur",B.a6u,B.ie,B.c0q,B.a9s,B.ig,B.aah,B.a8c,B.a6u,B.ie,B.a9s,B.aah,B.aeg,B.c5,B.aeg,B.aO,o),"ga",A.cn(B.cf6,B.Pt,B.cl,B.cEM,B.cgF,0,3,B.a7B,"ga",B.afr,B.afc,B.c14,B.a6s,B.cgy,B.afv,B.a7B,B.afr,B.afc,B.a6s,B.afv,B.ads,B.c5,B.ads,B.aO,o),"gl",A.cn(B.kH,B.c2Q,B.ce,B.ceJ,B.nG,0,3,B.a5t,"gl",B.ckY,B.cLf,B.F7,B.a8C,B.ig,B.aal,B.a5t,B.caF,B.cfj,B.a8C,B.aal,B.ae2,B.c5,B.ae2,B.aO,o),"gsw",A.cn(B.c3x,B.Fn,B.cl,B.ph,B.ph,0,3,B.ach,"gsw",B.br,B.pf,B.Ga,B.F4,B.dh,B.a5T,B.ach,B.br,B.pf,B.F4,B.a5T,B.acY,B.c5,B.acY,B.aO,o),"gu",A.cn(B.dg,B.z4,B.cl,B.ci4,B.clF,6,5,B.a7s,"gu",B.a7U,B.adD,B.cb1,B.adk,B.dh,B.acH,B.a7s,B.a7U,B.adD,B.adk,B.acH,B.a6F,B.aaP,B.a6F,B.lu,o),"haw",A.cn(B.dg,B.z9,B.cl,B.a6H,B.a6H,6,5,B.a6Q,"haw",B.eE,D.dj,B.dh,B.abw,B.dh,B.aa1,B.a6Q,B.eE,D.dj,B.abw,B.aa1,B.aez,B.ih,B.aez,B.aO,o),"he",A.cn(B.dg,B.ade,B.ce,B.a7n,B.a90,6,5,B.Fx,"he",B.eE,B.F2,B.a5W,B.Fh,B.dh,B.FZ,B.Fx,B.eE,B.F2,B.Fh,B.FZ,B.Ft,B.Gi,B.Ft,B.yP,o),"hi",A.cn(B.jn,B.z9,B.ce,B.cF1,B.c2c,6,5,B.a5D,"hi",B.a9j,B.Fu,B.czy,B.a7M,B.cyF,B.a6U,B.a5D,B.a9j,B.Fu,B.a7M,B.a6U,B.a7R,B.jo,B.a7R,B.lu,o),"hr",A.cn(B.dg,B.c5Z,B.cl,B.c1p,B.clb,0,6,B.cCM,"hr",B.a5X,B.a4M,B.vi,B.adU,B.cLl,B.ER,B.cyJ,B.a5X,B.Fd,B.adU,B.ER,B.Ff,B.cog,B.Ff,B.aO,o),"hu",A.cn(B.cbf,B.ch8,B.cl,B.cEE,B.cbj,0,3,B.a4V,"hu",B.aaL,B.a50,B.c0F,B.a8f,B.c1J,B.a9w,B.a4V,B.aaL,B.a50,B.a8f,B.a9w,B.aeX,B.Gi,B.aeX,B.aO,o),"hy",A.cn(B.c4e,B.cyZ,B.ce,B.cf1,B.ced,0,6,B.c6H,"hy",B.a95,B.a75,B.c3b,B.a9L,B.cfm,B.aac,B.cwF,B.a95,B.a75,B.a9L,B.aac,B.a7a,B.c5,B.a7a,B.aO,o),"id",A.cn(B.dg,B.adQ,B.cl,B.af9,B.a9F,6,5,B.G1,"id",B.br,B.F8,B.aao,B.EZ,B.lv,B.Gg,B.G1,B.br,B.F8,B.EZ,B.Gg,B.Fp,B.FV,B.Fp,B.aO,o),"in",A.cn(B.dg,B.adQ,B.cl,B.af9,B.a9F,6,5,B.G1,"in",B.br,B.F8,B.aao,B.EZ,B.lv,B.Gg,B.G1,B.br,B.F8,B.EZ,B.Gg,B.Fp,B.FV,B.Fp,B.aO,o),"is",A.cn(B.caj,B.czN,B.ce,B.cg_,B.vd,0,3,B.ad5,"is",B.a9H,B.abx,B.cPh,B.afE,B.c8m,B.acl,B.ad5,B.a9H,B.abx,B.afE,B.acl,B.a7W,B.c5,B.a7W,B.aO,o),"it",A.cn(B.a86,B.cec,B.rn,B.a6X,B.nG,0,3,B.Gk,"it",B.Fc,B.G7,B.Gj,B.F1,B.ig,B.EW,B.Gk,B.Fc,B.G7,B.F1,B.EW,B.Fq,B.c5,B.Fq,B.aO,o),"it_CH",A.cn(B.a86,B.a65,B.rn,B.a6X,B.nG,0,3,B.Gk,"it_CH",B.Fc,B.G7,B.Gj,B.F1,B.ig,B.EW,B.Gk,B.Fc,B.G7,B.F1,B.EW,B.Fq,B.c5,B.Fq,B.aO,o),"iw",A.cn(B.dg,B.ade,B.ce,B.a7n,B.a90,6,5,B.Fx,"iw",B.eE,B.F2,B.a5W,B.Fh,B.dh,B.FZ,B.Fx,B.eE,B.F2,B.Fh,B.FZ,B.Ft,B.Gi,B.Ft,B.yP,o),"ja",A.cn(B.bZX,B.cwB,B.cl,B.a7T,B.a7T,6,5,B.ii,"ja",B.eE,B.Fz,B.ckb,B.ii,B.dh,B.Fz,B.ii,B.eE,B.Fz,B.ii,B.Fz,B.a7E,B.cok,B.a7E,B.aO,o),"ka",A.cn(B.mp,B.cgO,B.ce,B.cCA,B.cwv,0,6,B.a6t,"ka",B.ab1,B.a5n,B.c4s,B.a9f,B.c99,B.adj,B.a6t,B.ab1,B.a5n,B.a9f,B.adj,B.afh,B.c5,B.afh,B.aO,o),"kk",A.cn(B.dg,B.c0e,B.ce,B.c5G,B.c0B,0,6,B.ccR,"kk",B.adE,B.a4E,B.cB_,B.a4Z,B.ctW,B.a78,B.c_i,B.adE,B.a4E,B.a4Z,B.a78,B.a7J,B.c5,B.a7J,B.aO,o),"km",A.cn(B.mp,B.Pt,B.ce,B.c4Z,B.cjS,6,5,B.F5,"km",B.afs,B.a73,B.a5f,B.F5,B.a5f,B.a88,B.F5,B.afs,B.a73,B.F5,B.a88,B.cau,B.jo,B.cy5,B.aO,o),"kn",A.cn(B.mp,B.cCQ,B.cl,B.cKF,B.caW,6,5,B.aav,"kn",B.a64,B.a6k,B.c9e,B.acf,B.caA,B.acF,B.aav,B.a64,B.a6k,B.acf,B.acF,B.a8F,B.aaP,B.a8F,B.lu,o),"ko",A.cn(B.c4B,B.cKd,B.cl,B.cyW,B.fw,6,5,B.vr,"ko",B.vr,B.Ge,B.c2g,B.vr,B.cMr,B.Ge,B.vr,B.vr,B.Ge,B.vr,B.Ge,B.a92,B.ckV,B.a92,B.aO,o),"ky",A.cn(B.cgh,B.cw2,B.cl,B.cyt,B.cdA,0,6,B.a7F,"ky",B.Fl,B.a66,B.cz2,B.c83,B.cjh,B.af1,B.cDU,B.Fl,B.a66,B.cco,B.af1,B.a9C,B.c5,B.a9C,B.aO,o),"ln",A.cn(B.bZV,B.cu0,B.cl,B.cb7,B.ciJ,0,6,B.a7L,"ln",B.afe,B.aa4,B.cAj,B.acj,B.chx,B.a6i,B.a7L,B.afe,B.aa4,B.acj,B.a6i,B.a6d,B.c5,B.a6d,B.aO,o),"lo",A.cn(B.ccO,B.cmC,B.ce,B.cwu,B.c7U,6,5,B.a5B,"lo",B.eE,B.a6C,B.cMP,B.a4P,B.ch1,B.a7K,B.a5B,B.eE,B.a6C,B.a4P,B.a7K,B.a5F,B.cyi,B.a5F,B.aO,o),"lt",A.cn(B.caY,B.c_K,B.cl,B.c6f,B.a6g,0,3,B.cGm,"lt",B.ae8,B.a5G,B.c8s,B.ad3,B.cwn,B.afA,B.cfg,B.ae8,B.a5G,B.ad3,B.afA,B.acn,B.c5,B.acn,B.aO,o),"lv",A.cn(B.cgL,B.cdq,B.cl,B.cu5,B.cCP,0,6,B.a5v,"lv",B.br,B.a9q,B.c6r,B.adq,B.cMW,B.cdy,B.a5v,B.br,B.a9q,B.adq,B.c8S,B.cyM,B.c5,B.c5O,B.aO,o),"mg",A.cn(B.dg,B.c1Y,B.cl,B.cg1,B.fw,0,6,B.a7o,"mg",B.br,B.adc,B.cek,B.a9G,B.ig,B.adF,B.a7o,B.br,B.adc,B.a9G,B.adF,B.aea,B.c5,B.aea,B.aO,o),"mk",A.cn(B.cyx,B.c75,B.ce,B.c5z,B.cPT,0,6,B.aa2,"mk",B.Fo,B.G_,B.c0x,B.a4D,B.c_s,B.a7I,B.aa2,B.Fo,B.G_,B.a4D,B.a7I,B.a9D,B.c5,B.a9D,B.aO,o),"ml",A.cn(B.dg,B.cMz,B.ce,B.coG,B.ceP,6,5,B.ae4,"ml",B.ab8,B.ccK,B.ad7,B.a97,B.ad7,B.a8t,B.ae4,B.ab8,B.c7K,B.a97,B.a8t,B.cnb,B.cwE,B.cPJ,B.lu,o),"mn",A.cn(B.cCX,B.ci7,B.cl,B.cmT,B.c3d,0,6,B.c9E,"mn",B.a6f,B.Fi,B.c9G,B.a7j,B.c65,B.Fi,B.cBH,B.a6f,B.Fi,B.a7j,B.Fi,B.cPt,B.a9I,B.cFu,B.aO,o),"mr",A.cn(B.mp,B.z4,B.ce,B.cM6,B.c97,6,5,B.aeS,"mr",B.a9y,B.Fu,B.cwo,B.acU,B.c_G,B.acg,B.aeS,B.a9y,B.Fu,B.acU,B.acg,B.a9O,B.jo,B.a9O,B.lu,"\u0966"),"ms",A.cn(B.cff,B.clw,B.rn,B.af5,B.af5,0,6,B.aau,"ms",B.a6B,B.aeW,B.c9n,B.a6Z,B.chg,B.abq,B.aau,B.a6B,B.aeW,B.a6Z,B.abq,B.a7V,B.ih,B.a7V,B.aO,o),"mt",A.cn(B.jn,B.c4n,B.cl,B.c1S,B.cgb,6,5,B.adX,"mt",B.cjk,B.cbr,B.chS,B.ae_,B.lv,B.aeN,B.adX,B.cl7,B.cCh,B.ae_,B.aeN,B.a7z,B.c5,B.a7z,B.aO,o),"my",A.cn(B.ciI,B.cxe,B.cl,B.c3v,B.cC3,6,5,B.a7Z,"my",B.aa9,B.a9g,B.cgw,B.a6b,B.dh,B.G8,B.a7Z,B.aa9,B.a9g,B.a6b,B.G8,B.G8,B.c1y,B.G8,B.aO,"\u1040"),"nb",A.cn(B.kH,B.P7,B.ce,B.Px,B.vd,0,3,B.vp,"nb",B.br,B.mm,B.vi,B.Qf,B.lv,B.vo,B.vp,B.br,B.mm,B.Pa,B.vo,B.pb,B.c5,B.pb,B.aO,o),"ne",A.cn(B.cQr,B.c1d,B.rn,B.ab_,B.ab_,6,5,B.Gl,"ne",B.ckk,B.af8,B.aaA,B.Gl,B.aaA,B.a4N,B.Gl,B.c2l,B.af8,B.Gl,B.a4N,B.a5j,B.c5,B.a5j,B.aO,"\u0966"),"nl",A.cn(B.kH,B.cfG,B.ce,B.cCW,B.c4V,0,3,B.aeD,"nl",B.br,B.aaJ,B.cbc,B.a9K,B.lv,B.a77,B.aeD,B.br,B.aaJ,B.a9K,B.a77,B.aam,B.c5,B.aam,B.aO,o),"no",A.cn(B.kH,B.P7,B.ce,B.Px,B.vd,0,3,B.vp,"no",B.br,B.mm,B.vi,B.Qf,B.lv,B.vo,B.vp,B.br,B.mm,B.Pa,B.vo,B.pb,B.c5,B.pb,B.aO,o),"no_NO",A.cn(B.kH,B.P7,B.ce,B.Px,B.vd,0,3,B.vp,"no_NO",B.br,B.mm,B.vi,B.Qf,B.lv,B.vo,B.vp,B.br,B.mm,B.Pa,B.vo,B.pb,B.c5,B.pb,B.aO,o),"nyn",A.cn(B.dg,B.yV,B.cl,B.cbo,B.fw,0,6,B.aen,"nyn",B.br,B.ae0,B.cpM,B.a91,B.lv,B.adI,B.aen,B.br,B.ae0,B.a91,B.adI,B.aaM,B.c5,B.aaM,B.aO,o),"or",A.cn(B.dg,B.rs,B.ce,B.crt,B.fw,6,5,B.FT,"or",B.a7x,B.a61,B.ccV,B.FT,B.dh,B.abd,B.FT,B.a7x,B.a61,B.FT,B.abd,B.adJ,B.jo,B.adJ,B.lu,o),"pa",A.cn(B.dg,B.z9,B.rn,B.c40,B.cnS,6,5,B.aaf,"pa",B.acP,B.a8J,B.cej,B.aak,B.cLt,B.a6r,B.aaf,B.acP,B.a8J,B.aak,B.a6r,B.abj,B.jo,B.abj,B.lu,o),"pl",A.cn(B.mp,B.cqy,B.rn,B.ctV,B.cwr,0,3,B.c4H,"pl",B.cyT,B.cMh,B.cyq,B.a9n,B.ck8,B.adp,B.ckN,B.c6B,B.cfl,B.a9n,B.adp,B.a6L,B.c5,B.a6L,B.aO,o),"ps",A.cn(B.cF5,B.cf2,B.cl,B.clv,B.ck4,5,4,B.a5H,"ps",B.c4F,D.dj,B.aaV,B.a5H,B.aaV,B.EQ,B.chb,B.c2E,D.dj,B.c45,B.EQ,B.EQ,B.adH,B.EQ,B.c0m,"\u06f0"),"pt",A.cn(B.dg,B.a5I,B.cl,B.Qo,B.nG,6,5,D.jm,"pt",B.br,P.pi,B.Gj,N.rp,B.ig,M.z6,D.jm,B.br,P.pi,N.rp,M.z6,O.rr,B.c5,O.rr,B.aO,o),"pt_BR",A.cn(B.dg,B.a5I,B.cl,B.Qo,B.nG,6,5,D.jm,"pt_BR",B.br,P.pi,B.Gj,N.rp,B.ig,M.z6,D.jm,B.br,P.pi,N.rp,M.z6,O.rr,B.c5,O.rr,B.aO,o),"pt_PT",A.cn(B.kH,B.cO8,B.ce,B.Qo,B.nG,6,2,D.jm,"pt_PT",B.br,P.pi,B.F7,N.rp,B.ig,B.aaB,D.jm,B.br,P.pi,N.rp,B.aaB,O.rr,B.c5,O.rr,B.aO,o),"ro",A.cn(B.kH,B.cjc,B.ce,B.cc8,B.c5k,0,6,B.acZ,"ro",B.a8R,B.ie,B.cAJ,B.a6l,B.cHd,B.a9c,B.acZ,B.a8R,B.ie,B.a6l,B.a9c,B.aaS,B.c5,B.aaS,B.aO,o),"ru",A.cn(B.dg,B.cig,B.ce,B.cNo,B.bZn,0,3,B.cPi,"ru",B.Fl,B.ab6,B.a8B,B.cLr,B.aeJ,B.aar,B.a7F,B.Fl,B.ab6,B.cOe,B.aar,B.adC,B.c5,B.adC,B.aO,o),"si",A.cn(B.cK_,B.cH0,B.cl,B.bZw,B.cEX,0,6,B.G0,"si",B.a9l,B.aex,B.cBk,B.G0,B.cjm,B.a7c,B.G0,B.a9l,B.aex,B.G0,B.a7c,B.a9Y,B.FV,B.a9Y,B.aO,o),"sk",A.cn(B.dg,B.cmt,B.vm,B.c7Q,B.c6k,0,3,B.cFk,"sk",B.rd,B.a6w,B.cLg,B.afl,B.dh,B.adK,B.c5S,B.rd,B.a6w,B.afl,B.adK,B.abp,B.Gi,B.abp,B.aO,o),"sl",A.cn(B.cjJ,B.c2y,B.rn,B.cxC,B.a6g,0,6,B.afB,"sl",B.rd,B.ady,B.c8n,B.a7u,B.cdU,B.adl,B.afB,B.rd,B.ady,B.a7u,B.adl,B.aay,B.c5,B.aay,B.aO,o),"sq",A.cn(B.caH,B.cxx,B.ce,B.cfe,B.ce3,0,6,B.aeR,"sq",B.acL,B.a5c,B.cef,B.aeA,B.cl0,B.ace,B.aeR,B.acL,B.a5c,B.aeA,B.ace,B.a7f,B.cuS,B.a7f,B.aO,o),"sr",A.cn(B.dg,B.a8O,B.cl,B.cPS,B.cu7,0,6,B.acp,"sr",B.Fo,B.adT,B.c7m,B.adL,B.c3V,B.aeL,B.acp,B.Fo,B.adT,B.adL,B.aeL,B.acv,B.c5,B.acv,B.aO,o),"sr_Latn",A.cn(B.dg,B.a8O,B.cl,B.cdE,B.a6x,0,6,B.a74,"sr_Latn",B.rd,B.Fd,B.cyn,B.a6h,B.cjb,B.a5V,B.a74,B.rd,B.Fd,B.a6h,B.a5V,B.aa_,B.c5,B.aa_,B.aO,o),"sv",A.cn(B.cuA,B.acm,B.cl,B.cFs,B.vd,0,3,B.ab2,"sv",B.br,B.mm,B.c8u,B.ado,B.lv,B.a8e,B.ab2,B.br,B.mm,B.ado,B.a8e,B.afm,B.c5,B.afm,B.aO,o),"sw",A.cn(B.jn,B.yV,B.cl,B.cJY,B.cbO,0,6,B.a8w,"sw",B.br,D.dj,B.a8X,B.a8N,B.a8X,B.ES,B.a8w,B.br,D.dj,B.a8N,B.ES,B.ES,B.c5,B.ES,B.aO,o),"ta",A.cn(B.dg,B.z4,B.ce,B.c_d,B.c4X,6,5,B.a89,"ta",B.a9X,B.a62,B.cPH,B.a6V,B.c0p,B.ad2,B.a89,B.a9X,B.a62,B.a6V,B.ad2,B.a8W,B.jo,B.a8W,B.lu,o),"te",A.cn(B.dg,B.c_5,B.cl,B.c5q,B.c_9,6,5,B.acK,"te",B.a9J,B.adR,B.ccU,B.aep,B.ceC,B.a96,B.acK,B.a9J,B.adR,B.aep,B.a96,B.a9v,B.jo,B.a9v,B.lu,o),"th",A.cn(B.mp,B.caX,B.cl,B.ca1,B.cKa,6,5,B.a7m,"th",B.G9,B.a98,B.a6D,B.G9,B.a6D,B.a6E,B.a7m,B.G9,B.a98,B.G9,B.a6E,B.a6P,B.ctG,B.a6P,B.aO,o),"tl",A.cn(B.jn,B.rs,B.ce,B.jp,B.fw,6,5,B.Gn,"tl",B.vl,B.pg,B.a7r,B.vl,B.dh,B.pg,B.Gn,B.aew,B.pg,B.vl,B.pg,B.Fj,B.ih,B.Fj,B.aO,o),"tr",A.cn(B.caV,B.cfu,B.cl,B.c_M,B.cjW,0,6,B.aeo,"tr",B.aaT,B.a9m,B.c27,B.a7l,B.c6J,B.a5C,B.aeo,B.aaT,B.a9m,B.a7l,B.a5C,B.ab4,B.c5,B.ab4,B.aO,o),"uk",A.cn(B.co3,B.cMf,B.ce,B.cC2,B.c6s,0,6,B.c8R,"uk",B.clh,B.adf,B.a8B,B.a8d,B.aeJ,B.Gd,B.c25,B.ce0,B.adf,B.a8d,B.Gd,B.acO,B.c5,B.acO,B.aO,o),"ur",A.cn(B.mp,B.c4U,B.cl,B.a9r,B.a9r,6,5,B.ET,"ur",B.br,D.dj,B.aaw,B.ET,B.aaw,B.Fg,B.ET,B.br,D.dj,B.ET,B.Fg,B.Fg,B.jo,B.Fg,B.aO,o),"uz",A.cn(B.cia,B.ckp,B.ce,B.cGs,B.ccn,0,6,B.cx3,"uz",B.a8Z,B.abi,B.c9Z,B.cO7,B.cOd,B.a8D,B.cHf,B.a8Z,B.abi,B.ckK,B.a8D,B.aeV,B.cs1,B.aeV,B.aO,o),"vi",A.cn(B.chn,B.z4,B.bZj,B.cwg,B.ci0,0,6,B.ceM,"vi",B.eE,B.a9b,B.cPm,B.cdD,B.dh,B.a8_,B.afq,B.eE,B.a9b,B.afq,B.a8_,B.a6c,B.c5,B.a6c,B.aO,o),"zh",A.cn(B.Gh,B.a4I,B.cl,B.vx,B.vx,0,6,B.Gb,"zh",B.eE,B.pl,B.abl,B.ii,B.a57,B.Fm,B.Gb,B.eE,B.pl,B.ii,B.Fm,B.pd,B.a8A,B.pd,B.aO,o),"zh_CN",A.cn(B.Gh,B.a4I,B.cl,B.vx,B.vx,0,6,B.Gb,"zh_CN",B.eE,B.pl,B.abl,B.ii,B.a57,B.Fm,B.Gb,B.eE,B.pl,B.ii,B.Fm,B.pd,B.a8A,B.pd,B.aO,o),"zh_HK",A.cn(B.Gh,B.ceH,B.a8v,B.vx,B.vx,6,5,B.ii,"zh_HK",B.eE,B.pl,B.Po,B.ii,B.dh,B.Fb,B.ii,B.eE,B.pl,B.ii,B.Fb,B.pd,B.cPj,B.pd,B.aO,o),"zh_TW",A.cn(B.Gh,B.cF2,B.a8v,B.a9z,B.a9z,6,5,B.ii,"zh_TW",B.eE,B.pl,B.Po,B.ii,B.Po,B.Fb,B.ii,B.eE,B.pl,B.ii,B.Fb,B.pd,B.ckT,B.pd,B.aO,o),"zu",A.cn(B.mp,B.rs,B.cl,B.fw,B.fw,6,5,B.a5z,"zu",B.cf0,B.aeH,B.caJ,B.a5h,B.dh,B.acQ,B.a5z,B.br,B.aeH,B.a5h,B.acQ,B.aa7,B.c5,B.aa7,B.aO,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gN(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a4(C.nf(u),7)
p=D.m.a4(C.j5(u),12)===0?12:D.m.a4(C.j5(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.fW(s,$.eiS(),new A.dI7(u,new A.dI8(),r,q,p),o)},
dMC:function dMC(){},
dzj:function dzj(d){this.a=d},
dCM:function dCM(){},
dI8:function dI8(){},
dI7:function dI7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eK6(d,e){var w=A.eRu(d)
return A.eK5(new A.dEF(w),new A.dEG(w),new A.dEH(w),e,new A.dEI(w),A.eNw(),new A.dEJ())},
dEJ:function dEJ(){},
dEH:function dEH(d){this.a=d},
dEF:function dEF(d){this.a=d},
dEG:function dEG(d){this.a=d},
dEI:function dEI(d){this.a=d},
om(d,e,f,g){return new A.l5(f,g,e,d)},
elC(d){var w,v
if(d==="void")return B.of
for(w=0;w<8;++w){v=B.cfF[w]
if(v.b===d)return v}return B.Vq},
ub(d,e,f,g,h,i,j){return new A.lB(h,j,e,g,d,i,f)},
e_e(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gXg(),u=A.en2(h,j,null),t=A.e_i(h,d,m),s=A.e_j(h,g,j,e,n),r=A.aq3(e)
r.toString
w=x.G
w.a(r)
u=A.aq3(u)
u.toString
return new A.i4(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aNf,new C.qC(x.kz),m.i("@<0>").cp(n).i("i4<1,2>"))},
en2(d,e,f){return B.mz},
emU(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.e_i(i,d,r),t=A.e_j(i,h,m,f,a0),s=A.aq3(f)
s.toString
w=x.G
w.a(s)
v=A.aq3(l)
v.toString
return new A.i4(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.qC(x.kz),r.i("@<0>").cp(a0).i("i4<1,2>"))},
e_i(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.H(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.I)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.kH(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.V(0,r))C.aF(A.kH(u+r+"'.",d,q,p,q,q))
n.m(0,r,s)}return C.jZ(n,o,f)},
e_j(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ac(0,B.bR),n=x.N,m=C.H(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.I)(e),++s){w=e[s]
if(D.b.O(w.a,"@"))throw C.y(A.kH(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.q_){o=w.a
n=f.gXg()
throw C.y(A.kH("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.V(0,r))C.aF(A.kH(t+r+"'.",d,q,p,q,q))
m.m(0,r,w)}return C.jZ(m,n,h)},
en4(d,e){var w={},v=x.N,u=C.au(v)
w.a=!1
new A.b6I(w,C.au(v),e,u).$1(d)
return new C.aQd(u,w.a)},
en6(d,e,f){var w,v,u,t,s
if(D.b.O(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.P(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.B(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cJ(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cJ(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.B(v.h(e,"type"),"object"))if(w.b(t)){w=J.P(t)
w=w.gD(t)===1&&w.V(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.en5(e,u)
return!1},
en5(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cJ(e,"/Checkable/properties/checks")||D.b.cJ(e,s)
else w=!1
if(w)return!0
v=J.w(d,"items")
if(!x.f.b(v))return!1
w=J.P(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cJ(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.d3(t)
return w.V(t,"condition")&&w.V(t,"message")}return!1},
b6J(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.au(x.N)
for(v=J.aj(J.iD(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.asN.k(0,u)&&!B.HD.k(0,u))w.E(0,u)}t=w}else t=D.r
s=i.b(d)?J.w(d,k):null
i=i.b(s)
r=i?J.fm(J.iD(s),x.N).dd(0):D.r
if(i){w=x.N
v=x.X
q=C.c9(e,w,v)
p=C.H(w,v)
if(h)p.v(0,J.cZ(j,w,v))
p.v(0,J.cZ(s,w,v))
q.m(0,k,p)
o=q}else o=e
n=new A.b6K(r,t,o).$2(d,D.r)
if(i&&x.G.b(n)){i=x.N
m=C.c9(n,i,x.X)
m.H(0,k)
l=C.au(i)
A.a5O(m,l)
if(!r.aO(0,l.gdN(l))){i=$.zz()
C.h4(n)
h=i.a.get(n)
if(h==null?!1:h)i.m(0,m,!0)
return m}}return n},
b6B(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.d3(a9),a8=a7.V(a9,a1)||a7.V(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.aj(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.t();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.d3(k)
if(J.iX(i.gbX(k),new A.b6C()))throw C.y(A.kH("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mt(k,s,r)}h=J.w(j,"$ref")
if(typeof h=="string"){if(D.b.cJ(h,"/ComponentCommon")){i=C.H(s,q)
i.m(0,"id",C.a5(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.m(0,g,C.a5(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.m(0,"@metadata",A.en0())
t.push(C.a5(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cJ(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.w($.dXA(),"Checkable")
g.toString
g=J.w(p.a(g),a1)
g.toString
p.a(g)
f=J.P(g)
e=f.h(g,"@checks")
g=e==null?f.h(g,"checks"):e
g.toString
g=J.w(p.a(g),a2)
g.toString
C.bf(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a5(["properties",C.a5([i,C.a5(["type","array","description",g,"items",C.a5(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.O(h,"#/")){d=A.e_k(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cZ(d,s,r)
A.b6B(a0,b0,b4?v:u,b2,b3,b4,b5)
A.dPJ(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.dPJ(j,b5)
continue}A.b6B(j,b0,v,b2,b3,b4,b5)
A.dPJ(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
dPJ(d,e){var w,v,u,t
if(e==null)return
w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
if(B.dKt.k(0,t))w.m(0,t,u.b)}if(w.a!==0)e.push(w)},
en0(){var w,v,u=J.w($.dXA(),"ComponentCommon")
u.toString
w=x.f
u=J.w(w.a(u),"properties")
u.toString
w.a(u)
w=J.P(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.b6D().$1(v)
u.toString
return x.G.a(u)},
e_k(d,e){var w,v,u,t,s,r
if(!D.b.O(e,"#/"))return null
w=x.gQ
v=new C.ab(C.a(D.b.aA(e,2).split("/"),x.s),new A.b6N(),w)
for(u=new C.bk(v,v.gD(0),w.i("bk<at.E>")),t=x.f,w=w.i("at.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eH(s,r))s=J.w(s,r)
else return null}return s},
dPK(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dPK(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,q)=="string"){v=$.zz()
C.h4(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.H(x.N,x.X)
for(t=J.dj(d),t=t.gS(t);t.t();){s=t.gC(t)
if(!(u&&J.B(s.a,q))){r=s.a
r.toString
C.bf(r)
s=s.b
v.m(0,r,A.dPK(s,!0,w&&r==="properties"))}}return v},
atg(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.atg(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,i)=="string"){if(g){v=$.zz()
C.h4(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cZ(d,x.N,x.X)
t=x.N
s=x.X
r=C.bR(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.atf(C.bf(v),e,null)
if(q!=null){v=C.H(t,s)
for(p=q.gbW(q),p=p.gS(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.m(0,n,A.pi(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.dPI(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.m(0,"commonTypesRef",l)
r.m(0,"$ref",l)}}k=C.H(t,s)
for(v=new C.bt(r,C.N(r).i("bt<1,2>")).gS(0);v.t();){j=v.d
t=j.a
s=j.b
k.m(0,t,A.atg(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.zz()
C.h4(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.zz().m(0,k,!0)
return k},
atf(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.O(d,l))return k
w=D.b.aA(d,8)
if(D.b.k(w,"/"))return k
v=C.a6(w,"~1","/")
u=C.a6(v,"~0","~")
t=f==null?C.au(x.N):f
if(!t.E(0,u))return k
s=J.w(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cZ(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.O(p,l)){o=A.atf(p,e,t)
if(o!=null){v=C.H(v,r)
for(r=o.gbW(o),r=r.gS(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}for(r=q.gbW(q),r=r.gS(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}return v}}return q},
dPI(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.aA(d,D.b.cd(d,u)+8)
else if(D.b.O(d,u))w=D.b.aA(d,8)
else return v
if(w.length===0)return v
return B.HD.k(0,D.c.gN(w.split("/")))?w:v},
en1(d){var w,v,u,t=J.P(d)
if(t.gad(d)){t=x.N
w=x.X
w=C.a5(["not",C.H(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gS(d),v=x.N;t.t();){u=t.gC(t)
u=C.a6(u,"~","~0")
w.push(C.a5(["$ref","#/components/"+C.a6(u,"/","~1")],v,v))}t=C.a5(["oneOf",w,"discriminator",C.a5(["propertyName","component"],v,v)],v,x.X)}return t},
en3(d){var w,v,u,t=J.P(d)
if(t.gad(d)){t=x.N
w=x.X
w=C.a5(["not",C.H(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gS(d),v=x.N;t.t();){u=t.gC(t)
u=C.a6(u,"~","~0")
w.push(C.a5(["$ref","#/functions/"+C.a6(u,"/","~1")],v,v))}t=C.a5(["oneOf",w],v,x.X)}return t},
dPH(d){var w=C.H(x.N,x.X),v=d.f
if(C.hB(v))w.m(0,"requiresUserActivation",v)
return w},
a5O(d,e){var w,v,u
if(x.j.b(d))for(w=J.aj(d);w.t();)A.a5O(w.gC(w),e)
else if(x.f.b(d)){w=J.P(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.O(v,"#/$defs/")){u=D.c.gN(D.b.aA(v,8).split("/"))
u=C.a6(u,"~1","/")
e.E(0,C.a6(u,"~0","~"))}for(w=J.aj(w.gey(d));w.t();)A.a5O(w.gC(w),e)}},
en7(d){var w={}
w.a=!1
new A.b6L(w).$1(d)
return w.a},
e_h(d,e){var w=x.N,v=x.X,u=C.c9(e,w,v),t=J.P(d),s=t.h(d,"$defs")
if(s==null)t=t.V(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cZ(s,w,v))
return new A.b6H(C.au(w),u).$1(d)},
pi(d){var w,v,u,t
if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.bf(t),A.pi(u.b))}v=$.zz()
C.h4(d)
u=v.a.get(d)
if(u==null?!1:u)v.m(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.pi(v.gC(v)))
return w}return d},
ate(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.P(d)
w=J.P(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gbW(d),s=s.gS(s);s.t();){v=s.gC(s)
u=v.a
if(!w.V(e,u)||!A.ate(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.P(d)
w=J.P(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.ate(s.h(d,t),w.h(e,t)))return!1
return!0}return J.B(d,e)},
aq3(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.bf(t),A.aq3(u.b))}s=C.jZ(w,x.N,x.X)
w=$.zz()
C.h4(d)
v=w.a.get(d)
if(v==null?!1:v)w.m(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.aq3(v.gC(v)))
return C.fH(w,x.X)}return d},
l5:function l5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xa:function xa(d,e){this.a=d
this.b=e},
arR:function arR(d,e,f){this.c=d
this.a=e
this.b=f},
lB:function lB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
j1:function j1(){},
i4:function i4(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
_.at=o
_.ax=p
_.ay=q
_.CW=_.ch=$
_.cx=r
_.cy=null
_.db=$
_.$ti=s},
b6F:function b6F(){},
b6G:function b6G(d){this.a=d},
b6I:function b6I(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6K:function b6K(d,e,f){this.a=d
this.b=e
this.c=f},
b6C:function b6C(){},
b6D:function b6D(){},
b6N:function b6N(){},
b6M:function b6M(){},
b6L:function b6L(d){this.a=d},
b6O:function b6O(){},
b6P:function b6P(d){this.a=d},
b6E:function b6E(d){this.a=d},
b6H:function b6H(d,e){this.a=d
this.b=e},
aL3:function aL3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c3h:function c3h(){},
dQ0(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.d3(d),r=s.V(d,"@path"),q=s.V(d,"path")
if(!r&&!q)throw C.y(A.cG('DataBinding is missing a "path" or "@path" field.',u,t,B.aC,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cG('DataBinding "'+w+'" must be a String, got '+J.b6(v).n(0)+".",u,t,B.aC,u,u,u))
return new A.b8X(v,r)},
WF(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.d3(d),m=n.V(d,"@call"),l=n.V(d,"call")
if(!m&&!l)throw C.y(A.cG('FunctionCall is missing a "call" or "@call" field.',p,o,B.aC,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cG('FunctionCall "'+w+'" must be a String, got '+J.b6(v).n(0)+".",p,o,B.aC,p,p,p))
if(n.V(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.iX(J.iD(u),new A.bgv()))throw C.y(A.cG('FunctionCall "args" must be a string-keyed Map, got '+J.b6(u).n(0)+".",p,o,B.aC,p,p,p))
t=C.bR(u,x.N,x.z)}else t=C.H(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cG('FunctionCall "returnType" must be a String, got '+J.b6(s).n(0)+".",p,o,B.aC,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cG('FunctionCall "catalogId" must be a String, got '+J.b6(q).n(0)+".",p,o,B.aC,p,p,p))
C.bg(s)
n=A.elC(r?"any":s)
return new A.Oo(v,t,n,m?C.bg(q):p,m)},
b8X:function b8X(d,e){this.a=d
this.b=e},
Oo:function Oo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bgv:function bgv(){},
b75:function b75(d,e){this.a=d
this.b=e},
enC(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.H(d,x.bF),a1=x.S,a2=C.H(d,a1)
a1=C.H(d,a1)
w=new A.atK(a0,C.H(d,x.C),C.H(d,x.dV),a2,a1,C.H(d,x.mw))
for(d=new C.bt(a3,C.N(a3).i("bt<1,2>")).gS(0);d.t();){v=d.d
u=v.a
t=e
s=e
r=!1
q=v.b
p=q.a
v=p
v=typeof v=="string"
if(v){s=q.b
t=p}o=u
if(!v)throw C.y(C.aS("Pattern matching error"))
w.aJE(o,t,s,a4)}for(d=new C.ik(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.V(0,r))continue
n=C.a([new C.a20([0,1,0,r])],v)
while(n.length!==0){r=D.c.gam(n).a
m=a0.h(0,r[3])
if(m==null)m=D.t
l=r[0]
k=r[2]
j=r[1]
for(;;){if(!(l<m.length)){i=!0
break}A:{h=m[l];++l
if(!a3.V(0,h)){if(j>=9007199254740991)w.w=!0
else ++j
break A}g=a2.h(0,h)
if(g==null){n[n.length-1]=new C.a20([l-1,j,k,r[3]])
n.push(new C.a20([0,1,0,h]))
i=!1
break}if(g>=k)k=g+1
f=a1.h(0,h)
if(f==null)f=1
if(f>9007199254740991-j){w.w=!0
j=9007199254740991}else j+=f}}if(!i)continue
a2.m(0,r[3],k)
if(k>w.e)w.e=k
a1.m(0,r[3],j)
if(j>w.r)w.r=j
n.pop()}}return w},
atK:function atK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
b7N:function b7N(d,e){this.a=d
this.b=e},
b7L:function b7L(d){this.a=d},
b7M:function b7M(d){this.a=d},
e_G(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.pm(d,e,g,C.bR(f,x.N,x.z),new A.lz(w,x.iT),new A.lz(v,x.oO))
A.Uj(h)
v.d=A.qZ(A.aZZ(h),null,x.b)
return v},
pm:function pm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bBB:function bBB(d){this.a=d},
aEd:function aEd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bKv:function bKv(d){this.a=d},
bKw:function bKw(d,e){this.a=d
this.b=e},
e_X(){var w=x.N,v=A.aug(null)
if(v==null)v=C.H(w,x.X)
return new A.b9C(v,C.H(w,x.cG),C.H(x.d6,x.he),C.au(x.aV))},
aug(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.zE(J.iD(d),new A.b9E())){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.bf(u.a),A.aug(u.b))}return w}w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.aug(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.aug(v.gC(v)))
return w}return d},
b9F(d){var w,v,u,t=null,s="DATA_ERROR",r=$.efY()
if(r.b.test(d))throw C.y(A.Ur("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.t
r=x.ca
r=C.G(new C.eL(new C.R(C.a(d.split("/"),x.s),new A.b9G(),x.cF),new A.b9H(),r),r.i("J.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.I)(w),++v){u=w[v]
if(B.dL7.k(0,u))throw C.y(A.Ur("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
e_Y(d){if(d.length===0)return"/"
return"/"+new C.ab(d,new A.b9D(),C.a2(d).i("ab<1,c>")).a3(0,"/")},
e_Z(d,e){var w=null,v="DATA_ERROR",u=$.a3U(),t=u.b.test(d)?C.b8(d,w):w
if(t==null)throw C.y(A.Ur("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.Ur("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
eo8(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.Ur(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a3U()
p=(q.b.test(r)?C.b8(r,l):l)!=null
if(v.b(u)){u=J.w(u,s)
if(u==null)u=p?D.kJ:B.mz}else if(w.b(u)){o=A.e_Z(s,f)
q=J.P(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kJ:B.mz
else u=n}else throw C.y(A.Ur(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gam(e)
if(v.b(u))return
if(w.b(u)){A.e_Z(m,f)
return}throw C.y(A.Ur(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
b9C:function b9C(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9E:function b9E(){},
b9G:function b9G(){},
b9H:function b9H(){},
b9D:function b9D(){},
b9K:function b9K(d,e,f){this.a=d
this.b=e
this.c=f},
b9L:function b9L(d,e){this.a=d
this.b=e},
b9I:function b9I(){},
b9J:function b9J(){},
elJ(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.aj(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a49(J.w(s,"version")).c
if(!A.GG(r,t))C.aF(A.cG("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aC,q,q,q))
p.push(A.dZo(C.bR(s,v,u)))}return new A.a4j(C.fH(p,x.i))},
dZo(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.eI4(d,B.dKR,B.dKZ),i=j.c,h=i.c,g=i.ac(0,B.bR)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.TM(f,g?B.dKg:B.dLp,e)
i=x.N
w=A.Cs(f,o,e,i)
i=g?A.dBM(f,n,e,i):A.Cs(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a38(f,"theme",e)
u=A.dBM(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.e92(f,e)
s=f.h(0,m)==null?p:A.a38(f,m,e)
return new A.pn(w,i,v,u,t,s,A.eHd(f,e),h)
case"updateComponents":A.TM(f,B.dKk,e)
return new A.C0(A.Cs(f,o,e,x.N),A.e92(f,e),h)
case"updateDataModel":A.TM(f,B.dKh,e)
if(g&&!f.V(0,l))throw C.y(A.cG("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aC,p,p,p))
i=x.N
w=A.Cs(f,o,e,i)
i=A.dBM(f,"path",e,i)
v=f.h(0,l)
u=f.V(0,l)
if(!u&&v!=null)C.aF(A.cG("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aC,p,p,p))
return new A.Li(w,i,v,u,h)
case"deleteSurface":A.TM(f,B.dL6,e)
return new A.Ah(A.Cs(f,o,e,x.N),h)
case"callRendererFunction":A.TM(f,B.dKp,e)
i=x.N
w=A.dBM(f,o,e,i)
v=A.Cs(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a38(f,"callFunction",e)
A.Cs(q,"@call",r,i)
A.Cs(q,n,r,i)
if(q.h(0,"args")!=null)A.a38(q,"args",r)
return new A.zZ(w,v,q,h)
default:return new A.MQ(A.eFA(f,e),h)}},
elK(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.R.bu(0,w,null))},
eI4(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a49(d.h(0,"version")),o=p.ac(0,B.bR),n=x.N,m=C.cl(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.ik(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cG("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aC,s,s,s))
else if(v==="beginRendering")throw C.y(A.cG("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aC,s,s,s))
else throw C.y(A.cG("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a3(0,q)+".",s,r,B.aC,s,"/"+D.b.aVq(D.b.aVq(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cG("Unknown A2UI message type. Expected one of: "+m.a3(0,q)+".",s,r,B.aC,s,s,s))
if(o>1)throw C.y(A.cG("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a3(0,q)+"; got "+D.c.a3(w,q)+".",s,r,B.aC,s,s,s))
u=D.c.gd3(w)
t=d.h(0,u)
if(!x.f.b(t))C.aF(A.cG("Message body '"+u+"' must be an object.",s,r,B.aC,s,s,s))
return new C.aQD(J.cZ(t,n,x.z),u,p)},
TM(d,e,f){var w,v,u=null
for(w=J.aj(d.gbX(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cG("Unknown field '"+f+"."+v+"'. Expected only: "+e.a3(0,", ")+".",u,"VALIDATION_FAILED",B.aC,u,u,u))}},
Cs(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cG("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aC,v,v,v))
if(!g.b(t)){w=C.eA(g)===D.UM?" ("+e+" must be a string)":""
throw C.y(A.cG("Field '"+f+"."+e+"' must be a "+C.eA(g).n(0)+", got "+J.b6(t).n(0)+w+".",v,u,B.aC,v,v,v))}return t},
dBM(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eA(g)===D.UM?" ("+e+" must be a string)":""
throw C.y(A.cG("Field '"+f+"."+e+"' must be a "+C.eA(g).n(0)+", got "+J.b6(u).n(0)+w+".",v,"VALIDATION_FAILED",B.aC,v,v,v))}return u},
a38(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cG("Field '"+f+"."+e+"' must be an object, got "+J.b6(t).n(0)+".",v,u,B.aC,v,v,v))
w=J.d3(t)
if(J.iX(w.gbX(t),new A.dBL()))throw C.y(A.cG("Field '"+f+"."+e+"' must have string keys.",v,u,B.aC,v,v,v))
return w.mt(t,x.N,x.z)},
eHd(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a38(d,t,e)
if(q==null)return s
w=e+".metadata"
A.TM(q,B.dKC,w)
v=q.h(0,r)==null?s:A.a38(q,r,w)
if(v!=null)for(w=J.aj(v.gbX(v));w.t();){u=w.gC(w)
if(!A.x2(u,!1))throw C.y(A.cG("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aC,s,s,s))}return q},
e92(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cG("Field '"+e+".components' must be a list.",p,o,B.aC,p,p,p))
w=J.P(n)
if(w.gad(n))throw C.y(A.cG("Field '"+e+".components' must hold at least one component.",p,o,B.aC,p,p,p))
v=C.a([],x.bV)
for(w=w.gS(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.zE(J.iD(q),new A.dyG()))v.push(J.cZ(q,s,r))
else v.push(C.aF(A.cG(u+J.b6(q).n(0)+".",p,o,B.aC,p,p,p)))}return v},
eFA(d,e){var w,v,u,t,s,r=null
A.TM(d,B.dKa,e)
w=x.N
v=A.Cs(d,"functionCallId",e,w)
u=d.V(0,"value")
if(u===d.V(0,"error"))throw C.y(A.cG("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aC,r,r,r))
if(u)return new A.H0(v,d.h(0,"value"),r)
t=e+".error"
s=A.a38(d,"error",e)
A.TM(s,B.dKr,t)
return new A.H0(v,r,new A.Us(A.Cs(s,"code",t,w),A.Cs(s,"message",t,w)))},
CM(d,e,f,g,h,i){var w=new A.a4c(d,i,g,h,f,e,C.jZ(B.mz,x.N,x.X))
w.b6Q(null,d,e,f,g,h,i)
return w},
ml:function ml(){},
dBL:function dBL(){},
dyG:function dyG(){},
pn:function pn(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
C0:function C0(d,e,f){this.b=d
this.c=e
this.a=f},
Li:function Li(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
Ah:function Ah(d,e){this.b=d
this.a=e},
zZ:function zZ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
MQ:function MQ(d,e){this.b=d
this.a=e},
H0:function H0(d,e,f){this.a=d
this.b=e
this.c=f},
Us:function Us(d,e){this.a=d
this.b=e},
a4j:function a4j(d){this.a=d},
a4b:function a4b(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a4c:function a4c(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bAM:function bAM(){},
Wj:function Wj(d,e){this.b=d
this.a=e},
aBF:function aBF(d,e){this.b=d
this.a=e},
Uj(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cG("Invalid metadata: expected a JSON object.",r,q,B.aC,r,r,r))
for(v=J.d3(d),u=J.aj(v.gbX(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cG("Invalid metadata: expected string keys, got "+J.b6(t).n(0)+".",r,q,B.aC,r,r,r))
if(t!=="extensions")throw C.y(A.cG("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aC,r,r,r))}if(!v.V(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cG("Invalid metadata.extensions: expected a JSON object.",r,q,B.aC,r,r,r))
for(w=J.aj(J.iD(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.x2(t,!1))throw C.y(A.cG("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aC,r,r,r))}},
aZZ(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.P(d)
if(v.gad(d))return s
if(v.gD(d)===1&&v.V(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bD(u)
else w=!0
if(w)return s}}t=A.dzy(d)
return x.G.b(t)?t:s},
ePE(d,e){var w
A.Uj(d)
A.Uj(e)
if(d==null)return null
w=A.aZZ(d)
return w},
dzy(d){var w,v,u
if(x.f.b(d)){w=J.d3(d)
if(J.zE(w.gbX(d),new A.dzz())){v=x.z
v=C.H(v,v)
for(w=w.gbW(d),w=w.gS(w);w.t();){u=w.gC(w)
v.m(0,C.bf(u.a),A.dzy(u.b))}return C.jZ(v,x.N,x.X)}v=x.z
v=C.H(v,v)
for(w=w.gbW(d),w=w.gS(w);w.t();){u=w.gC(w)
v.m(0,u.a,A.dzy(u.b))}w=x.X
return C.jZ(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dzy(v.gC(v)))
return C.fH(w,x.X)}return d},
dzz:function dzz(){},
arB:function arB(d,e){this.a=d
this.b=e},
b0z:function b0z(d){this.a=d},
aEe:function aEe(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
ewj(d,e,f,g){var w,v,u=C.H(x.N,g.i("i4<0,j1>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.I)(f),++v)A.ewk(u,d,e,f[v])
return u},
ewk(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.kH("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.GG(w,f)
if(!v)throw C.y(A.kH("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.m(0,s,g)},
aYA(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.zE(J.iD(d),new A.dz7())){w=C.H(x.N,x.z)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.bf(u.a),A.aYA(u.b))}break A}if(w){w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.aYA(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.aYA(v.gC(v)))
break A}w=d
break A}return w},
Uv:function Uv(d,e,f){this.a=d
this.b=e
this.c=f},
tb:function tb(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.e=$
_.f=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.ch=p
_.CW=!1
_.$ti=q},
bKx:function bKx(d,e){this.a=d
this.b=e},
bKy:function bKy(d,e){this.a=d
this.b=e},
bKz:function bKz(d,e){this.a=d
this.b=e},
bKA:function bKA(d){this.a=d},
dz7:function dz7(){},
aFv(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.ib
v=r
if(w){v=d.a
u=v
u=C.hB(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eH(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.B(J.w(s,"valid"),!0)
break A}u=r
break A}return u},
ez_(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.ib){w=A.aFv(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.ib(w,t,d.c,s)}if(x.f.b(d)&&J.eH(d,"valid")){w=A.aFv(d)
w.toString
v=J.P(d)
r=v.h(d,"message")
q=r==null?l:J.a1(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.bf(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.fF(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.bf(n)
s=n}else s=w?l:k
return new A.ib(w,t,o,s)}m=J.B(d,!0)
if(m)w=l
else w=j?e:f
return new A.ib(m,w,l,m?l:k)},
dVM(d){var w,v,u,t,s
A:{if(C.hB(d)){w=d
break A}v=d instanceof A.ib
u=null
if(v){u=d.a
w=u
w=C.hB(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.hB(J.w(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.w(s,"valid")
w.toString
C.kl(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
ib:function ib(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dUJ(d){var w
if(new C.t2(d).gD(0)!==1)return!1
w=$.ekB()
return w.b.test(d)},
bdp:function bdp(){},
bdq:function bdq(){},
aSa:function aSa(d){this.a=d
this.b=0},
ML(d,e,f,g){return new A.l3(f,d,e,g)},
cG(d,e,f,g,h,i,j){return new A.lW(i,C.fH(g,x.v),d,f,e,j,h)},
Ur(d,e,f,g,h,i){return new A.Uq(h,d,f,e,i,g)},
iY(d,e,f,g,h,i,j){return new A.mk(h,g,d,f,e,j,i)},
b0B(d,e,f,g,h){return new A.Uu(d,f,e,h,g)},
dZj(d,e,f,g,h,i){return new A.a47(h,d,f,e,i,g)},
kH(d,e,f,g,h,i){return new A.zG(e,d,g,f,i,h)},
ary(d,e,f,g,h,i,j){return new A.H_(i,e,d,g,f,j,h)},
ev0(d){var w,v
for(w=0;w<10;++w){v=B.cHJ[w]
if(v.c===d)return v}return null},
pb(d,e,f,g,h,i,j){return new A.pa(e,h,d,g==null?e.c:g,f,j,i)},
CL(d,e,f,g,h,i,j,k){return new A.Ut(C.fH(g,x.N),j,C.fH(h,x.v),d,f,e,k,i)},
arA(d,e,f,g,h,i,j,k){return new A.a4a(C.fH(g,x.N),j,C.fH(h,x.v),d,f,e,k,i)},
l3:function l3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hT:function hT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
lW:function lW(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
b0C:function b0C(d){this.a=d},
Uq:function Uq(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
mk:function mk(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
Uu:function Uu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a47:function a47(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
zG:function zG(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
H_:function H_(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
uH:function uH(d,e,f){this.c=d
this.a=e
this.b=f},
pa:function pa(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
Ut:function Ut(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b0v:function b0v(d){this.a=d},
a4a:function a4a(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b0y:function b0y(d){this.a=d},
rc:function rc(d,e,f){this.a=d
this.b=e
this.$ti=f},
lz:function lz(d,e){this.a=d
this.b=!1
this.$ti=e},
a49(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cG("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.dZk()+".",w,v,B.aC,w,w,w))
if(typeof d!="string")throw C.y(A.cG("A2UI payloads must have a string 'version' field (got "+J.b6(d).n(0)+").",w,v,B.aC,w,w,w))
return A.elB(d)},
elB(d){var w=null,v=A.dP7(d)
if(v!=null)return v
throw C.y(A.cG("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.dZk()+".",w,"VALIDATION_FAILED",B.aC,w,w,w))},
dP7(d){var w,v
for(w=0;w<3;++w){v=B.Pb[w]
if(v.c===d)return v}return null},
b0x(d){var w,v,u,t,s,r,q,p,o=null,n=A.eRp(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.Pb[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
dZk(){return new C.ab(B.Pb,new A.b0w(),x.hV).a3(0,", ")},
jY:function jY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b0w:function b0w(){},
enJ(d,e,f){var w,v,u,t,s=x.z
s=C.H(s,s)
for(w=new C.bt(d,C.N(d).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,new A.aAZ(t,f,e).c0v())}return new A.b7O(C.jZ(s,x.N,x.pk))},
euD(d,e,f){return new A.aAZ(d,f,e)},
q9(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v]
t=J.P(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cJ(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.O(r,"REF:"))if(D.b.cJ(D.c.gN(D.b.aA(r,4).split("|")),e))return!0}return!1},
eEw(d){var w,v,u=D.b.cd(d,"#")
if(u<=0)return null
w=D.b.Z(d,0,u)
v=D.b.aA(d,u)
if(!D.b.cJ(w,"common_types.json"))return null
if(v!=="#"&&!D.b.O(v,"#/"))return null
return v},
eGp(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.P(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
eGq(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.P(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dzo(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.O(e,"#/"))return m
for(w=D.b.aA(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a6(q,"~1","/")
o=C.a6(p,"~0","~")
if(t.b(s)){p=J.d3(s)
if(!p.V(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.b8(o,m)
if(n==null||n<0||n>=J.aq(s)||D.m.n(n)!==o)return m
s=J.w(s,n)}else return m}return s},
uD:function uD(){},
wo:function wo(){},
vZ:function vZ(d){this.a=d},
DS:function DS(d,e){this.a=d
this.b=e},
b7O:function b7O(d){this.a=d},
aAZ:function aAZ(d,e,f){this.a=d
this.b=e
this.c=f},
byK:function byK(d,e,f){this.a=d
this.b=e
this.c=f},
hx(d,e){return new A.aba(d,e)},
dUq(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mr
if(u<55296||v>57343)return C.a([new A.fJ(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.fJ(v,55295))
if(u>57343)w.push(new A.fJ(57344,u))
return w},
a37(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)D.c.v(p,A.dUq(d[v]))
if(p.length===0)return B.mr
D.c.b9(p,new A.dBK())
u=C.a([D.c.gN(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gam(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.fJ(r.a,w)}else u.push(s)}return u},
dyE(d){var w,v,u,t,s,r,q=C.G(d,x.T)
q.push(B.aQT)
w=A.a37(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.I)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.dUq(new A.fJ(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.dUq(new A.fJ(u,1114111)))
return v},
dCV(d,e){var w
if(J.bD(d))return e
if(J.bD(e))return d
w=C.G(d,x.T)
D.c.v(w,e)
return A.a37(w)},
eaE(d,e){var w,v,u,t=J.P(d),s=J.P(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
e9X(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
eGn(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
eAn(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)u.push(C.fb(d[v]))
return new A.cqo(u)},
b_n(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xw||d instanceof A.qg||d instanceof A.w2){w=!0
break A}if(d instanceof A.qk){w=!1
break A}v=d instanceof A.ud
u=m
if(v){u=d.b
w=u
w=w instanceof A.j6}else w=!1
if(w){w=A.b_n(v?u:d.b)
break A}t=d instanceof A.xq
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cG(t?s:d.a,A.eei())
break A}r=d instanceof A.vp
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.eei())
break A}p=m
w=!1
if(d instanceof A.uE){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.j6
p=o}if(w){n=v?u:d.a
w=p===0||A.b_n(n)
break A}w=m}return w},
b_d(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.xw||d instanceof A.qg||d instanceof A.w2){w=B.mr
break A}v=d instanceof A.qk
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.ud
r=i
if(s){r=d.b
w=r
w=w instanceof A.j6}else w=!1
if(w){w=A.b_d(s?r:d.b)
break A}q=d instanceof A.vp
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.ca(o,B.mr,new A.dI5())
break A}w=!1
if(d instanceof A.uE){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.j6
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mr:A.b_d(l)
break A}k=d instanceof A.xq
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eEH(k?j:d.a)
break A}w=i}return w},
eEH(d){var w,v,u,t
for(w=d.length,v=B.mr,u=0;u<w;++u){t=d[u]
v=A.dCV(v,A.b_d(t))
if(!A.b_n(t))break}return v},
aqB(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.xw||d instanceof A.qg||d instanceof A.w2){w=B.mr
break A}v=d instanceof A.qk
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.ud
r=h
if(s){r=d.b
w=r
w=w instanceof A.j6}else w=!1
if(w){w=A.aqB(s?r:d.b)
break A}q=d instanceof A.xq
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.ca(o,B.mr,new A.dGw())
break A}n=d instanceof A.vp
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.ca(l,B.mr,new A.dGx())
break A}w=!1
if(d instanceof A.uE){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.j6
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mr:A.aqB(i)
break A}w=h}return w},
dAm(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xw||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.w2
if(v){t=d.b
w=t
w=w instanceof A.j6
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dAm(u)
break A}s=d instanceof A.xq
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.eeh())
break A}q=d instanceof A.vp
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.eeh())
break A}w=!1
if(d instanceof A.uE){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j6
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dAm(u)
break A}w=m}return w},
dAj(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.xw||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.w2
if(v){t=d.b
w=t
w=w instanceof A.j6
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dAj(u)
break A}s=d instanceof A.xq
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.eef())
break A}q=d instanceof A.vp
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.eef())
break A}if(d instanceof A.uE){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j6}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dAm(u)||A.dAj(u)
break A}w=o}return w},
dCW(d){var w
for(w=d;w instanceof A.ud;)w=w.b
return w},
eDX(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.b_d(A.dCW(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.eaE(r[u],r[s]))return!0
return!1},
dAk(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xw||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.w2
if(v){t=d.b
w=t
w=w instanceof A.j6
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dAk(u)
break A}s=d instanceof A.xq
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.eeg())
break A}q=d instanceof A.vp
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.eeg())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.uE){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.j6}if(n){w.a=v?t:d.a
w=new A.dAl(w).$0()
break A}w=o}return w},
eEI(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dCW(d[v])
if(!(u instanceof A.uE)||u.c!=null)continue
t=A.aqB(u.a)
for(s=v+1;s<w;++s){r=A.dCW(d[s])
if(r instanceof A.uE&&r.c==null)if(A.eaE(t,A.aqB(r.a)))return!0
if(!A.b_n(d[s]))break}}return!1},
dUz(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xw||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.w2
if(v){t=d.b
s=t
s=s instanceof A.j6
if(s)u=t}else s=!1
if(!s)if(d instanceof A.uE){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j6
if(w)u=v?t:d.a}else w=!1}if(w){w=A.dUz(u)
break A}r=d instanceof A.vp
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.eee())
break A}p=d instanceof A.xq
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eEI(n)||D.c.aO(n,A.eee())
break A}w=m}return w},
eLm(d,e){if(new C.t2(d).gD(0)>256)return B.arF
if(A.dAj(e))return B.dFy
if(A.dAk(e))return B.dFv
if(A.dUz(e))return B.dFx
return null},
eJD(d){var w,v,u,t,s,r,q
if(new C.t2(d).gD(0)>256)return new A.YH(!1,B.arF,"Pattern length ("+new C.t2(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.G(new C.t2(d),x.mO.i("J.E"))
t=A.eAn(u)
s=t.a23()
if(t.b<t.a.length)C.aF(A.hx("Unexpected token '"+C.n(t.cm())+"'",t.b))
w=s}catch(r){u=C.a0(r)
if(u instanceof A.aba){v=u
return new A.YH(!1,B.dFw,v.a)}else throw r}q=A.eLm(d,w)
if(q!=null)return new A.YH(!1,q,null)
return new A.YH(!0,null,null)},
eLv(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.eiP(),m=n.H(0,d)
if(m!=null){n.m(0,d,m)
return m}u=A.eJD(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.iY("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.S(d,!0,!1,!1,!0)}catch(q){n=C.a0(q)
if(x.lW.b(n)){v=n
throw C.y(A.iY("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.Uo(v),p,o,J.Uo(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bs(n,C.N(n).i("bs<1>")).gN(0))
n.m(0,d,w)
return w},
fJ:function fJ(d,e){this.a=d
this.b=e},
UB:function UB(d,e){this.a=d
this.b=e},
j6:function j6(){},
xw:function xw(){},
qk:function qk(d){this.a=d},
ud:function ud(d){this.b=d},
w2:function w2(d){this.b=d},
qg:function qg(){},
xq:function xq(d){this.a=d},
vp:function vp(d){this.a=d},
uE:function uE(d,e,f){this.a=d
this.b=e
this.c=f},
PX:function PX(d,e,f){this.c=d
this.a=e
this.b=f},
YH:function YH(d,e,f){this.a=d
this.c=e
this.d=f},
aba:function aba(d,e){this.a=d
this.b=e},
dBK:function dBK(){},
cqo:function cqo(d){this.a=d
this.b=0},
dI5:function dI5(){},
dGw:function dGw(){},
dGx:function dGx(){},
dAl:function dAl(d){this.a=d},
dUU(d){var w=D.b.cI(D.b.q(d),C.S("^[vV]",!0,!1,!1,!1),""),v=D.b.cd(w,C.S("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Z(w,0,u)
return C.a6(t,"_",".")+D.b.aA(w,u)},
a39(d){var w,v,u,t,s,r=null,q=$.ek6().bo(A.dUU(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eT(v,r,r)
u=w[2]
u.toString
u=C.eT(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eT(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.t
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cBe(v,u,t,s,w==null?D.t:w)},
e8T(d){var w,v,u,t,s=A.a39(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a3(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a3(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
GG(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a39(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.e8T(d)
u=A.e8T(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.cT8.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a39(d)
t.toString
s=A.a39(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.dUU(d)
return r.length!==0&&r===A.dUU(e)},
dVQ(d,e){var w,v,u=A.a39(d),t=A.a39(e)
if(u==null)return t==null?0:-1
if(t==null)return 1
w=u.a
v=t.a
if(w!==v)return w-v
w=u.b
v=t.b
if(w!==v)return w-v
w=u.c
v=t.c
if(w!==v)return w-v
return A.eEx(u.d,t.d)},
eRp(d){var w=A.a39(d)
if(w==null)return null
return new C.aG(w.a,w.b,w.c)},
eEx(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eEy(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eEy(d,e){var w,v=$.ejU().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ac(d,e)}if(u)return-1
if(t)return 1
return D.b.ac(d,e)},
cBe:function cBe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFq:function aFq(){},
aFr:function aFr(){},
ez0(d){var w,v,u,t,s=C.H(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gaqS(),u=u.gS(u);u.t();){t=u.gC(u)
if(s.V(0,t))throw C.y(C.he(v,"adapters","More than one adapter serves "+t.c+"."))
s.m(0,t,v)}}return s},
RJ:function RJ(){},
bTm:function bTm(d){this.a=d},
bTn:function bTn(){},
xK:function xK(){},
VR:function VR(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a_L:function a_L(d,e,f){this.b=d
this.c=e
this.a=f},
a_M:function a_M(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
W1:function W1(d,e){this.b=d
this.a=e},
Va:function Va(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a4i:function a4i(d,e){this.b=d
this.a=e},
e2n(d,e,f,g,h,i,j,k){var w=x.N,v=C.G(e,k.i("i4<0,j1>")),u=A.ez0(B.cjx),t=x.it,s=C.a([],k.i("q<rc<tb<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.ayy(new A.aEe(C.H(w,k.i("tb<0>")),C.H(w,t),C.H(w,t),new A.lz(s,k.i("lz<tb<0>>")),new A.lz(r,x.cj),new A.lz(q,x.aK),new A.lz(p,x.bo),k.i("aEe<0>")),v,f,new A.bTm(u),j,C.H(x.gA,k.i("XZ<0,j1>")),C.H(w,x.au),C.H(w,x.co),h,!1,k.i("ayy<0>"))},
esa(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("q<i4<0,j1>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bB(s.gey(s),A.eQU(),v).bp(0)
s=t.x
q=t.z
p.push(A.emU(J.kb(s.gey(s)),t.r,t.blV(s.gey(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.e2n(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
e2o(d,e,f){var w,v,u,t,s=A.bp1(e,"surfaceId"),r=A.bp1(e,"functionCallId")
if(!(d instanceof A.lW))return d.jU(r,s)
w=null
v=null
if(d.r.length===0){u=A.ese(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.pV(w,r,t==null?v:t,s)},
ese(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.O(m,"/")&&!D.b.k(D.b.aA(m,1),"/")){w=D.b.aA(m,1)
w=C.a6(w,"~1","/")
v=C.a6(w,"~0","~")
if(J.eH(e,v))return new C.Y(new A.l3("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eH(e,"version")?o:n
return new C.Y(new A.l3("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.eh0().bo(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.Y(new A.l3("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a6(t,".","/"))}s=$.eh_().bo(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.c3(q,1,null,x.N).a3(0,"/"):"/"+r
return new C.Y(new A.l3("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
bp1(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.aj(J.hn(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.w(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
e2q(d){var w,v=null
A:{if(d instanceof A.a4j){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.aF(A.cG("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.b6(d).n(0)+".",v,"VALIDATION_FAILED",B.aC,v,v,v))}return w},
e2r(d,e,f){var w,v,u,t=A.esc(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].aaX(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.l3(r,"invalid_value",d.a,f)],x.w)}return d.ar8(u,s+t,f)},
esc(d){var w,v,u,t,s,r=C.au(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.O(t,"/"))r.E(0,t)}if(r.a===1)return r.gd3(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.O(s,"/"))return s
return""},
esd(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.d3(d)
w=w.V(d,u)&&w.V(d,v)}else w=!1
if(w)throw C.y(A.cG("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aC,null,"/@metadata",null))
w=J.d3(d)
if(w.V(d,u))return new C.Y(u,w.h(d,u))
if(t&&w.V(d,v))return new C.Y(v,w.h(d,v))
return D.arm},
esf(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.d3(d)
if(k.V(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.V(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.dU(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.H(u,x.X)
for(k=k.gbW(d),k=k.gS(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.m(0,r,s.b)}u.m(0,"component",i)
if(f!=null)u.m(0,"@catalogId",f)
if(g!=null)u.m(0,"@metadata",g)
if(w!=null)u.m(0,q,w)
if(v!=null)u.m(0,o,v)
return u},
esb(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.P(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cG(v+e+" has a non-string '@path'.",u,t,B.aC,u,f+"/@path",u))
for(s=J.aj(s.gbX(d));s.t();){w=s.gC(s)
if(J.B(w,"@path"))continue
s=C.n(w)
throw C.y(A.cG(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aC,u,f+"/"+C.n(typeof w=="string"?A.e2p(w):w),u))}},
e2p(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
esg(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cG(g+y.u,u,t,B.aC,u,h,u))
if(J.eH(f,"catalogId"))throw C.y(A.cG(g+y.N,u,t,B.aC,u,h+"/catalogId",u))
for(w=J.aj(e.gbX(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.e2p(v)
throw C.y(A.cG(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aC,u,h+"/args/"+w,u))}}},
eA_(d){return new A.a18(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
ayy:function ayy(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=$
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null
_.x=i
_.y=j
_.z=k
_.Q=$
_.as=l
_.ax=!1
_.ch=m
_.cx=!1
_.$ti=n},
bpf:function bpf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpc:function bpc(d){this.a=d},
bpe:function bpe(d,e,f){this.a=d
this.b=e
this.c=f},
bpd:function bpd(d,e,f){this.a=d
this.b=e
this.c=f},
bp2:function bp2(d){this.a=d},
bp0:function bp0(){},
bp8:function bp8(){},
bpb:function bpb(){},
boU:function boU(d,e){this.a=d
this.b=e},
boW:function boW(d,e){this.a=d
this.b=e},
boX:function boX(d,e,f){this.a=d
this.b=e
this.c=f},
boV:function boV(d){this.a=d},
bp4:function bp4(d){this.a=d},
bp5:function bp5(d){this.a=d},
bp3:function bp3(d){this.a=d},
bp_:function bp_(d){this.a=d},
boZ:function boZ(d){this.a=d},
bp9:function bp9(d){this.a=d},
boR:function boR(d,e){this.a=d
this.b=e},
boS:function boS(d,e){this.a=d
this.b=e},
boT:function boT(d){this.a=d},
boQ:function boQ(d,e,f){this.a=d
this.b=e
this.c=f},
boP:function boP(d,e,f){this.a=d
this.b=e
this.c=f},
bp6:function bp6(){},
bp7:function bp7(d,e){this.a=d
this.b=e},
bpa:function bpa(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
boY:function boY(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.at=q},
a18:function a18(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
enB(d){return new A.b7I(d)},
e_F(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.pa){w=t.e
v=w==null?d.a:u
v=A.CM(s,e.r,w,e.a,u,v)
s=v}else s=A.CM(s,e.r,u,e.a,u,d.a)
return s},
b7H:function b7H(d,e,f){this.a=d
this.b=e
this.c=f},
b7I:function b7I(d){this.a=d},
e2A(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.qZ(h,null,x.G),t=k==null?A.qZ(null,null,x.b):k
return new A.j3(d,e,f,g,i,j,u,t,new A.c0O(w),v,l.i("j3<0>"))},
dMY(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hB(d)&&C.hB(e))return!1
if(d instanceof A.lG&&e instanceof A.lG)return d.u(0,e)
if(d instanceof A.nJ&&e instanceof A.nJ)return d.u(0,e)
return!1},
dCm(d){var w,v,u
if(d instanceof A.j3)return d.aE()
if(d instanceof A.nJ)return d.aE()
if(d instanceof A.lG)return A.dCm(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bB(d,A.eLx(),x.X)
w=C.G(w,w.$ti.i("at.E"))
return w}if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.bf(u.a),A.dCm(u.b))}return w}return d},
eIv(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.P(d)
v=e.a
u=J.P(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gbW(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!u.V(v,s)||!A.dMY(t.b,u.h(v,s)))return!1}return!0},
XI:function XI(d,e,f){this.c=d
this.a=e
this.b=f},
j3:function j3(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=null
_.z=m
_.Q=!1
_.$ti=n},
c0O:function c0O(d){this.a=d},
e_T(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.l7(d,e,g,i,w,C.au(v),w,new A.aeN(256,w,C.H(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a6y(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
if(a0==null)w=q==null?r:q.CW
else w=a0
v=i==="\x00inherit"
if(v)u=q==null?r:q.as
else u=i
if(v)if(j==null)v=q==null?r:q.at
else v=j
else v=j
if(p==null)t=q==null?r:q.e
else t=p
if(a2==null)s=q==null?r:q.f
else s=a2
return new A.l7(d,e,l,o,t,s==null?C.au(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
rD(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.H(x.N,x.z)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cG("Dynamic map keys must be Strings, got "+J.b6(t).n(0)+".",s,"VALIDATION_FAILED",B.aC,s,s,s))
w.m(0,t,u.b)}return w},
e_U(d,e){var w=d.d,v=w.lJ()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.e)return e?B.ob:null
if(d.f)return e?B.fn:null
w=d.c
v=w.lJ()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return w},
e_W(d,e,f){var w=d.b,v=w.lJ()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.c)return f?B.ob:null
if(d.d)return e?B.fn:null
w=d.a
v=w.lJ()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
if(x.a.b(w))return w.gB(w)
return w},
dQ2(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dQ2(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbW(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!v.V(e,s)||!A.dQ2(t.b,v.h(e,s)))return!1}return!0}return J.B(d,e)},
dQ3(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.d3(d)
v=x.N
u=J.bB(w.gbX(d),new A.b92(),v).bp(0)
D.c.eg(u)
v=C.H(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
v.m(0,r,A.dQ3(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dQ3(v.gC(v)))
return w}return d},
dQ1(d,e,f){return D.R.bh(C.a5(["name",d,"catalogId",e,"args",A.dQ3(f)],x.N,x.X),null)},
e_V(d,e){var w=null
if(A.dQ4(e))return
throw C.y(A.iY("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
dQ4(d){var w
try{D.R.bh(d,null)
return!0}catch(w){if(C.a0(w) instanceof C.X3)return!1
else throw w}},
auf(d){var w,v
A:{if(x.j.b(d)){w=C.fH(J.bB(d,A.eMb(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.jZ(J.mj(d,new A.b96(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.jZ(J.mj(d,new A.b97(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eEJ(d){return A.zd(d,B.fn)},
zd(d,e){if(d===e)return!0
if(x.j.b(d))return J.iX(d,new A.dyO(e))
if(x.f.b(d))return J.iX(J.hn(d),new A.dyP(e))
return!1},
dD5(d){var w,v,u
if(d===B.fn||d===B.ob)return null
if(!A.zd(d,B.fn)&&!A.zd(d,B.ob))return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dD5(v.gC(v)))
return w}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dD5(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dD5(u.b))}return w}return d},
ezR(d,e){return new A.a0T(d,e)},
dXq(d){var w=d
for(;;){if(!(w instanceof A.Qr))break
w=w.a}return w},
dJu(d){var w=A.dXq(d)
return w instanceof A.mk&&w.r===B.QT},
eM5(d,e,f,g,h,i,j){var w,v=null,u=A.b0x(d.x),t=j==null?v:j.ch,s=d.gbVo(),r=$.dYL()
C.h4(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.aeN(d.at,w,C.H(x.N,x.dI))
r.m(0,d,w)
r=w}else r=w
return A.a6y(d.z,new A.dHd(d),e,r,s,"\x00inherit",v,g,new A.dHe(d),t===!0,!1,h,i,j,v,u,v)},
ebG(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.O(e,"@"))if(f.ch){w=A.iY("Function '"+e+y.Y,v,u,B.QT,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.QT:v
throw C.y(A.iY("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
Vm(d){return new A.b6z(d)},
dPG(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.ary("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.ebG(m,e,g)
s=A.dVN(m.c,f)
w=x.G.b(s)&&s!==f?C.bR(s,x.N,x.z):f
r=A.e_f(d,m,w)
q=J.P(r)
if(q.gby(r))throw C.y(A.iY("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.dK(r,new A.b6A(),x.N).a3(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ac(0,B.bR)>=0&&!D.b.O(e,"@")?g.Sz(d.a,A.Vm(d)):g
if(!p)return m.a6T(w,v)
try{q=m.a6T(w,v)
return q}catch(o){u=C.a0(o)
t=C.ak(o)
q=A.ezR(u,t)
throw C.y(q)}},
emZ(d,e){var w,v,u=$.ek1()
C.h4(d)
w=u.a.get(d)
if(w==null){w=new C.qC(x.gq)
u.m(0,d,w)}u=J.P(w)
v=u.h(w,e)
if(v==null){v=A.emY(d,e)
u.m(w,e,v)
u=v}else u=v
return u},
emW(d,e){var w,v,u=$.eiy()
C.h4(d)
w=u.a.get(d)
if(w==null){w=new C.qC(x.gq)
u.m(0,d,w)}u=J.P(w)
v=u.h(w,e)
if(v==null){v=A.dMF(e.c,d.gaaS(),d.gJS(),null)
u.m(w,e,v)
u=v}else u=v
return u},
emY(d,e){var w,v=A.emW(d,e),u=$.dYK()
C.h4(e)
w=u.a.get(e)
if(w!=null&&w.gby(w))v=A.en_(v,w)
u=d.f.ac(0,B.bR)
if(u<0)return v
return x.G.a(A.dPF(v))},
en_(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.w(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.c9(d,w,v)
t=C.H(w,v)
for(s=J.dj(n),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.m(0,q,p?C.a5(["anyOf",[r,B.QQ]],w,v):r)}u.m(0,o,t)
return u},
e_f(d,e,f){var w,v,u=C.H(x.N,x.X)
for(w=J.dj(f),w=w.gS(w);w.t();){v=w.gC(w)
u.m(0,v.a,A.dPE(v.b))}return A.emX(d,e,u)},
emX(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.au(m)
for(w=C.N(f).i("bt<1,2>"),v=new C.bt(f,w).gS(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.emZ(d,e)
if(l.a===0)return A.aC4(t,f,!1)
s=J.w(t,n)
v=x.X
r=C.c9(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.aj(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.m(0,n,q)}m=C.H(m,v)
for(l=new C.bt(f,w).gS(0);l.t();){u=l.d
w=u.b
if(w!=null)m.m(0,u.a,w)}return A.aC4(r,m,!1)},
dPE(d){var w,v,u
A:{if(d instanceof A.ib){w=d.aE()
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dPE(v.gC(v)))
break A}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dPE(u.b))}break A}w=d
break A}return w},
dPF(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.P(d)
u=v.h(d,"type")
if(u==null)v=v.V(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a5(["anyOf",C.a([d,B.cU1],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.emV(q)}else q=!1
s=s.b
w.m(0,r,q?s:A.dPF(s))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dPF(v.gC(v)))
break A}w=d
break A}return w},
emV(d){return J.iX(d,new A.b6y())},
l7:function l7(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.ax=!1
_.ay=r
_.ch=s
_.CW=t},
b9y:function b9y(){},
b9z:function b9z(){},
b93:function b93(d,e){this.a=d
this.b=e},
b94:function b94(){},
b95:function b95(d,e){this.a=d
this.b=e},
b9q:function b9q(d,e,f){this.a=d
this.b=e
this.c=f},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9p:function b9p(d){this.a=d},
b9o:function b9o(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b9m:function b9m(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9w:function b9w(d){this.a=d},
b9v:function b9v(d,e){this.a=d
this.b=e},
b9x:function b9x(d,e,f){this.a=d
this.b=e
this.c=f},
b9u:function b9u(d){this.a=d},
b91:function b91(d,e,f){this.a=d
this.b=e
this.c=f},
b9_:function b9_(d,e,f){this.a=d
this.b=e
this.c=f},
b8Z:function b8Z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b90:function b90(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8Y:function b8Y(d,e){this.a=d
this.b=e},
b92:function b92(){},
b96:function b96(){},
b97:function b97(){},
b9B:function b9B(d){this.a=d},
b98:function b98(){},
b9a:function b9a(d,e){this.a=d
this.b=e},
b9l:function b9l(d,e,f){this.a=d
this.b=e
this.c=f},
b9h:function b9h(d,e){this.a=d
this.b=e},
b9i:function b9i(d,e){this.a=d
this.b=e},
b9j:function b9j(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9b:function b9b(d,e){this.a=d
this.b=e},
b9d:function b9d(d,e,f){this.a=d
this.b=e
this.c=f},
b9e:function b9e(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9f:function b9f(){},
b9g:function b9g(d,e){this.a=d
this.b=e},
b9c:function b9c(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9A:function b9A(d){this.a=d},
b99:function b99(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aNp:function aNp(d){this.a=d},
dyO:function dyO(d){this.a=d},
dyP:function dyP(d){this.a=d},
a0T:function a0T(d,e){this.a=d
this.b=e},
bUF:function bUF(d){this.a=d
this.b=!1},
cjs:function cjs(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
a04:function a04(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
aeN:function aeN(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dHd:function dHd(d){this.a=d},
dHe:function dHe(d){this.a=d},
aSb:function aSb(){},
b6z:function b6z(d){this.a=d},
b6A:function b6A(){},
b6y:function b6y(){},
eEu(d){var w,v,u
if(C.hB(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.l.n(d)
return D.b.cJ(w,".0")?D.b.Z(w,0,w.length-2):w}if(typeof d=="number")return D.l.n(d)
if(x.f.b(d)||x.j.b(d))try{v=D.R.bh(d,null)
return v}catch(u){return d}return d},
eqA(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.Bt||o==null)return d
w=x.N
v=x.o
u=new A.ko(B.Bt,C.a5(["label",new A.ko(B.lX,r,r,!1,!0),"description",new A.ko(B.lX,r,r,!1,!0),"hidden",new A.ko(B.lX,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.tw){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.tw
t=s}}w=C.c9(o,w,v)
w.m(0,"@accessibility",u)
if(!o.V(0,p))w.m(0,p,u)
if(t)w.m(0,"@checks",new A.ko(B.tw,r,r,!1,!1))
if(t&&!o.V(0,q))w.m(0,q,new A.ko(B.tw,r,r,!1,!1))
return new A.ko(B.Bt,w,r,!1,!1)},
dCr(d){if(x.j.b(d))return C.fH(J.bB(d,A.eNE(),x.z),x.X)
if(x.G.b(d))return new C.m8(J.mj(d,new A.dCs(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.m8(J.mj(d,new A.dCt(),x.z,x.X),x.cq)
return d},
eGB(d){var w=J.w(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
eGK(d){var w=J.w(d,"type"),v=J.fF(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
eGC(d){var w=J.w(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.iX(w,new A.dAz())
return!1},
eGw(d){var w,v=J.w(d,"properties"),u=!1
if(x.f.b(v)){w=J.P(v)
if(w.gD(v)===1)u=w.V(v,"event")||w.V(v,"functionCall")}return u},
CY:function CY(d,e){this.a=d
this.b=e},
ko:function ko(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
nJ:function nJ(d,e,f){this.a=d
this.b=e
this.c=f},
awq:function awq(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
bgR:function bgR(d){this.a=d},
bhk:function bhk(d,e,f){this.a=d
this.b=e
this.c=f},
bh8:function bh8(d,e,f){this.a=d
this.b=e
this.c=f},
bgU:function bgU(d,e,f){this.a=d
this.b=e
this.c=f},
bgV:function bgV(d,e){this.a=d
this.b=e},
bh2:function bh2(d){this.a=d},
bgW:function bgW(){},
bh3:function bh3(d,e){this.a=d
this.b=e},
bgX:function bgX(d,e,f){this.a=d
this.b=e
this.c=f},
bgY:function bgY(d){this.a=d},
bgS:function bgS(d){this.a=d},
bgT:function bgT(){},
bh5:function bh5(d,e,f){this.a=d
this.b=e
this.c=f},
bh7:function bh7(d,e,f){this.a=d
this.b=e
this.c=f},
bh6:function bh6(d,e){this.a=d
this.b=e},
bgZ:function bgZ(){},
bh4:function bh4(d,e){this.a=d
this.b=e},
bh_:function bh_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bh0:function bh0(d){this.a=d},
bh1:function bh1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bha:function bha(d){this.a=d},
bhb:function bhb(d,e){this.a=d
this.b=e},
bhc:function bhc(d,e){this.a=d
this.b=e},
bhd:function bhd(d,e){this.a=d
this.b=e},
bhe:function bhe(d,e){this.a=d
this.b=e},
bhf:function bhf(d,e){this.a=d
this.b=e},
bh9:function bh9(){},
bhg:function bhg(d,e){this.a=d
this.b=e},
bhh:function bhh(d,e){this.a=d
this.b=e},
bhi:function bhi(d,e){this.a=d
this.b=e},
bhj:function bhj(){},
bgQ:function bgQ(d,e,f){this.a=d
this.b=e
this.c=f},
bgP:function bgP(d,e,f){this.a=d
this.b=e
this.c=f},
dCs:function dCs(){},
dCt:function dCt(){},
dAz:function dAz(){},
esL(d,e){var w=null,v=A.qZ(w,w,e.i("mX<0>?")),u=e.i("j3<0>"),t=x.N,s=e.i("cj<j3<0>>")
v=new A.a9S(d,1e4,v,C.H(u,e.i("aiU<0>")),C.H(x.U,u),C.H(t,s),C.au(u),C.H(t,s),C.au(u),C.H(x.ot,x.C),C.au(t),C.au(t),e.i("a9S<0>"))
v.b7g(d,w,w,e)
return v},
dUo(d){return C.fW(d,C.S("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dzb(),null)},
e9R(d,e,f){var w,v=C.S("/+$",!0,!1,!1,!1),u=C.a6(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.dUo(d):A.dUo(d)+"-["+A.dUo(u)+"]"
return f>1?w+"#"+f:w},
dVb(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.dMY(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.aq(u)===J.aq(e)
t=C.a93(J.aq(e),new A.dCw(v,u,e),!0,x.X)
return v.a?d:new I.lK(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.aq(u)===J.aq(e)
t=C.H(x.N,x.X)
for(r=J.dj(e),r=r.gS(r);r.t();){q=r.gC(r)
p=C.bf(q.a)
o=w?null:J.w(u,p)
n=A.dVb(o,q.b)
t.m(0,p,n)
if(!v||!J.eH(u,p)||!A.dMY(n,o))s=!1}return s?d:new C.m8(t,x.bj)}return e},
aiU:function aiU(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.y=_.x=null
_.z=l
_.Q=m
_.$ti=n},
a9S:function a9S(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=_.y=$
_.Q=null
_.ay=_.ax=_.at=_.as=!1
_.CW=_.ch=0
_.cx=m
_.cy=n
_.db=o
_.$ti=p},
brr:function brr(d){this.a=d},
bra:function bra(d,e){this.a=d
this.b=e},
brs:function brs(d){this.a=d},
br9:function br9(d,e){this.a=d
this.b=e},
brt:function brt(d){this.a=d},
brp:function brp(){},
brq:function brq(d){this.a=d},
bru:function bru(d){this.a=d},
brn:function brn(d){this.a=d},
brd:function brd(d){this.a=d},
bre:function bre(d){this.a=d},
brf:function brf(d){this.a=d},
brg:function brg(d){this.a=d},
brh:function brh(d,e){this.a=d
this.b=e},
brc:function brc(d,e){this.a=d
this.b=e},
bro:function bro(d){this.a=d},
br6:function br6(d){this.a=d},
br7:function br7(d){this.a=d},
br8:function br8(d){this.a=d},
brb:function brb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
brk:function brk(d,e,f){this.a=d
this.b=e
this.c=f},
brm:function brm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
brl:function brl(d,e){this.a=d
this.b=e},
brj:function brj(d){this.a=d},
bri:function bri(d,e){this.a=d
this.b=e},
dzb:function dzb(){},
dCw:function dCw(d,e,f){this.a=d
this.b=e
this.c=f},
dVm(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dVm(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbW(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!v.V(e,s)||!A.dVm(t.b,v.h(e,s)))return!1}return!0}return J.B(d,e)},
dVn(d){var w
if(x.j.b(d))return C.e1(J.bB(d,A.eRv(),x.X))
if(x.f.b(d)){w=J.dj(d)
return C.e2K(w.dK(w,new A.dCZ(),x.X))}return J.aL(d)},
lG:function lG(d){this.a=d},
a02:function a02(d,e){this.c=d
this.a=e},
dCZ:function dCZ(){},
bdd:function bdd(d){this.a=d},
bBn:function bBn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bBr:function bBr(d){this.a=d},
bBw:function bBw(d,e){this.a=d
this.b=e},
bBt:function bBt(d){this.a=d},
bBs:function bBs(d){this.a=d},
bBu:function bBu(){},
bBv:function bBv(d){this.a=d},
bBo:function bBo(d){this.a=d},
bBp:function bBp(d,e){this.a=d
this.b=e},
bBq:function bBq(d){this.a=d},
eMR(d){var w
for(w=d.x,w=w.gbW(w),w=w.gS(w);w.t();)w.gC(w)
return C.H(x.N,x.dx)},
eRd(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.fW(d,C.S("\\[(\\d+)\\]",!0,!1,!1,!1),new A.dMv(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a6(t,"~","~0")
r.push("/"+C.a6(s,"/","~1"))}}return D.c.hR(r)},
eLi(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.H(w,w)
for(u=C.dQN(d,g,C.a2(d).c),u=new C.Wz(J.aj(u.a),u.b);u.t();){t=u.a
t=t.gC(t)
s=J.P(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.m(0,o,C.bf(p?n:q))}w=C.H(w,w)
for(m=0;m<d.length;++m){l=J.w(d[m],"id")
if(typeof l=="string")w.m(0,l,"/components/"+m)}k=new A.dGz(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.I)(g),++i)k.$2(g[i],null)},
eLz(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bD(f))return!0
w=C.au(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.I)(d),++u){s=J.w(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.I)(d),++u)if(A.e91(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.dd(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.aj(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.e9r(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
dVj(d){return"["+J.bB(d,new A.dCT(),x.N).a3(0,", ")+"]"},
e91(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.P(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.w(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.mi(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.dVj(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.l3(i,m,v,a1))
return new A.lW(i,C.fH(l,x.v),v,m,n,a1,n)}for(l=J.aj(A.eI7(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.eRd(s.b)
o=A.e9r(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.lW)return o}return n},
e9r(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.P(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.mi(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.dVj(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.l3(j,s,w,k))
return new A.lW(j,C.fH(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.mi(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.dVj(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.l3(u,r,w,k))
return new A.lW(u,C.fH(q,x.v),w,r,t,k,t)}return t},
eLk(d){var w,v,u,t=null,s=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=J.w(d[v],"id")
if(typeof u!="string")continue
if(D.r.k(0,u)||!s.E(0,u))throw C.y(A.CL("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aC,t,t,t))}},
eco(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.N(d),v=C.dd(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.aj(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.CL("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aC,k,k,k))}}v=x.N
q=C.au(v)
p=new A.dHr(50,C.au(v),q,e,d)
o=C.G(d,w.c)
D.c.eg(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.I)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cl(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.I)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
ebY(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.CL("Missing root component: No component has id='"+w+"'",k,j,D.t,B.aC,k,k,k))
if(!f.b){t=C.G(d,C.N(d).c)
D.c.eg(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.I)(t),++r){q=t[r]
for(p=J.aj(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.CL("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aC,k,k,k))}}}m=A.eco(d,e,v,k,w)
if(!f.a&&u){u=d.cX(m)
l=C.G(u,C.N(u).c)
D.c.eg(l)
if(l.length!==0)throw C.y(A.CL("Component '"+D.c.gN(l)+"' is not reachable from '"+w+"'",k,j,l,B.aC,k,k,k))}A.eEn(d,e,v,1e4,w)},
eEn(d,e,f,g,h){var w,v,u,t=new A.dyu(C.H(x.N,x.S),e,d,g)
if(f)for(w=C.dd(d,d.r,C.N(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
ebZ(d){var w=A.eGe(d)
new A.dGC(w).$4$inDataValue(d,null,0,!1)},
eGe(d){var w
A:{w=J.w(d,"version")
break A}if(typeof w!="string")return!1
w=A.b0x(w)
w=w==null?null:w.ac(0,B.bR)>=0
return w===!0},
eI7(d,e){var w=J.w(d,"component")
if(typeof w!="string")return B.abA
return A.aqC(d,e.h(0,w))},
dMv:function dMv(){},
dGz:function dGz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dGA:function dGA(d){this.a=d},
dGB:function dGB(d){this.a=d},
dCT:function dCT(){},
dHr:function dHr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dyu:function dyu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dGC:function dGC(d){this.a=d},
dW4(d){var w,v=d.gapW(),u=$.ekx()
C.h4(v)
w=u.a.get(v)
if(w==null){w=A.eJ8(v)
u.m(0,v,w)
u=w}else u=w
return u},
eJ8(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.H(h,g)
for(w=d.a,w=w.gbW(w),w=w.gS(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.H(h,u)
for(r=J.dj(t.b),r=r.gS(r);r.t();){q=r.gC(r)
p=q.b
if(A.dUa(p))s.m(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.au(h)
for(q=s.$ti.i("pz<1,2>"),p=new C.pz(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.wo)r.E(0,o.a)}p=C.au(h)
for(n=new C.pz(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.wo))p.E(0,o.a)}n=C.H(h,v)
for(s=new C.pz(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.DS){l=m.a
q=o.a
k=C.au(h)
for(j=l.gbW(l),j=j.gS(j);j.t();){i=j.gC(j)
if(A.dUa(i.b))k.E(0,i.a)}n.m(0,q,k)}}f.m(0,t,new A.tX(r,p,n))}return C.jZ(f,h,g)},
dUa(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.vZ
v=q
if(w){v=d.a
u=v
u=C.hB(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.DS
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.iX(r.gey(r),A.eLy())
break A}if(d instanceof A.wo){u=!0
break A}u=q}return u},
aqC(d,e){return new C.jb(A.eLw(d,e),x.gN)},
eLw(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$aqC(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dj(w),r=r.gS(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.vF(A.dBR(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dBR(d,e,f){return new C.jb(A.eHN(d,e,f),x.gN)},
eHN(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dBR(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.De(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.P(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.vF(A.dBR(q.h(w,o),p+o+"]",u))
case 11:case 9:++o
t=8
break
case 10:t=1
break
case 7:t=x.f.b(w)?12:13
break
case 12:n=J.cZ(w,x.N,x.X)
m=n.h(0,"componentId")
if(typeof m=="string"){q=typeof n.h(0,"path")=="string"
l=m}else{l=null
q=!1}t=q?14:15
break
case 14:t=16
return g.b=new A.De(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gN(D.c.gN(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gbW(n),q=q.gS(q),p=v+"."
case 19:if(!q.t()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.vF(A.dBR(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
tX:function tX(d,e,f){this.a=d
this.b=e
this.c=f},
De:function De(d,e){this.a=d
this.b=e},
dMF(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.w(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.c9(e,w,v)
t=C.H(w,v)
s=J.w(e,p)
if(n.b(s))t.v(0,J.cZ(s,w,v))
t.v(0,J.cZ(o,w,v))
u.m(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.H(n,w)
q=x.G.a(new A.cy6(r,f,g,v,C.H(n,n)).a4o(d,new A.Se(r,"catalog")))
if(v.a===0)return q
u=C.c9(q,n,w)
w=C.H(n,w)
n=x.b.a(J.w(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.m(0,p,w)
return u},
b_l(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.au(x.N):f
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.b_l(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cZ(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.O(s,"#/")){r=D.b.O(s,"#/$defs/")
if(r&&B.HD.k(0,D.c.gN(D.b.aA(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a3s(e,D.b.aA(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.kH("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cZ(q,v,u)
p=C.cl(m,v)
p.E(0,s)
o=A.b_l(r,e,p)
if(!w.b(o))return t
w=C.c9(J.cZ(o,v,u),v,u)
for(v=t.gbW(t),v=v.gS(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.m(0,r,A.b_l(u.b,e,m))}return w}w=C.H(v,u)
for(v=t.gbW(t),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.b_l(u.b,e,m))}return w},
a3s(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.O(e,"/"))return o
for(w=C.c3(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.bk(w,w.gD(0),v.i("bk<at.E>")),u=x.j,t=x.f,v=v.i("at.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a6(r,"~1","/")
q=C.a6(r,"~0","~")
if(t.b(s)){r=J.d3(s)
if(!r.V(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.b8(q,o)
if(p==null||p<0||p>=J.aq(s))return o
s=J.w(s,p)}else return o}return s},
Se:function Se(d,e){this.a=d
this.b=e},
cy6:function cy6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e6k(d,e,f){return new A.a_O(d,!1,!1,e,f)},
a_O:function a_O(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
et6(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ac(0,B.bR),u=(w?d.f:g).ac(0,B.bR),t=A.b_1(u>=0?B.tm:B.bR)
u=t
t=A.b_1(w?d.f:g)
w=t
return new A.XZ(d,w,f,v>=0,u,h.i("@<0>").cp(i).i("XZ<1,2>"))},
etb(d,e,f){var w,v,u,t,s,r,q
for(w=J.d3(d),v=0;v<4;++v){u=B.cf3[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.V(d,q)&&w.V(d,s)){u=C.n(q)
A.B1("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
et8(d,e,f){var w,v,u,t
for(w=J.dj(d),w=w.gS(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a6(u,"~","~0")
A.dRE(v,f,"/"+C.a6(u,"/","~1"))}},
etg(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.P(d)
v=w.h(d,s)
if(v==null)w=w.V(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.w(d,s)
for(r=J.aj(J.iD(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.x2(u,!1))throw C.y(A.cG("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aC,t,"/"+e+"/extensions/"+A.azI(C.n(u)),t))}}},
B1(d,e,f){var w=null
return C.aF(A.cG(f,w,"VALIDATION_FAILED",C.a([A.ML(e,f,d,w)],x.w),w,d,w))},
dRE(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.P(d),v=f+"/",u=0;u<w.gD(d);++u)A.dRE(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.P(d)
t=w.h(d,"@call")
if(typeof t=="string")A.et9(d,t,e,f)
for(w=w.gbW(d),w=w.gS(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a6(r,"~","~0")
q=v+C.a6(r,"/","~1")}else q=f
A.dRE(s.b,e,q)}},
et9(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.P(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cG(r+" has non-object 'args'.",u,t,B.aC,u,A.Y_(g,"/args"),u))
if(D.b.O(e,"@")){A.eta(d,e,w,r,g)
return}if(!A.x2(e,!1))throw C.y(A.cG(r+" does not name a valid UAX #31 identifier.",u,t,B.aC,u,A.Y_(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cG(r+" has a non-string 'catalogId'.",u,t,B.aC,u,A.Y_(g,"/catalogId"),u))
if(x.f.b(w))A.et7(w,r,g)},
et7(d,e,f){var w,v
for(w=J.aj(J.iD(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.x2(v,!1))throw C.y(A.cG(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aC,null,A.Y_(f,"/args/"+A.azI(C.n(v))),null))}},
eta(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cG(g+y.u,u,t,B.aC,u,A.Y_(h,""),u))
if(J.eH(d,"catalogId"))throw C.y(A.cG(g+y.N,u,t,B.aC,u,A.Y_(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.aj(J.iD(f));w.t();){v=w.gC(w)
if(!J.B(v,"offset"))throw C.y(A.cG(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aC,u,A.Y_(h,"/args/"+A.azI(C.n(v))),u))}},
Y_(d,e){return d.length===0?null:d+e},
ete(d,e){var w,v,u=A.e6l(d),t=e+new C.ab(u,new A.btb(),C.N(u).i("ab<b0.E,c>")).hR(0)
if(A.aFt(d)===B.J9){u=$.eh7()
w=C.bg(J.w(d,"details"))
v=u.bo(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a6(u,"~","~0")
return t+"/"+C.a6(u,"/","~1")}}return t.length===0?"/":t},
e2Y(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.cU(d),v=w.gS(d);v.t();){u=v.gC(v)
t=A.aFt(u)
if(!(t===B.Jb||t===B.Ja||t===B.US))q.push(u)}for(w=w.gS(d);w.t();){v=w.gC(w)
u=A.aFt(v)
if(u===B.Jb||u===B.Ja||u===B.US)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.I)(q),++s){r=q[s]
u=A.ete(r,e)
t=A.aFt(r)===B.J9?"missing_field":"invalid_value"
w.push(new A.l3(u,t,A.aFu(r),null))}return w},
e2Z(d,e,f){var w,v,u,t,s,r,q,p=J.P(d)
if(p.gad(d))return
w=A.e2Y(d,f)
v=x.N
u=C.au(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.I)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gd3(0)
else q=f.length===0?"/":f
throw C.y(A.cG(e+": "+p.dK(d,new A.bte(),v).a3(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
azI(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
etd(d){var w=x.N,v=C.au(w),u=J.w(d,"$defs")
A:{if(x.f.b(u)){w=J.cZ(u,w,x.X)
break A}w=B.mz
break A}new A.bta(C.au(x.X),v,w).$1(d)
return v},
etj(d,e,f){var w,v,u,t,s=x.N,r=C.au(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=e[v]
if(!f.V(0,u))r.E(0,u)}t=J.w(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.c9(J.cZ(t,s,w),s,w)
break A}w=C.H(s,x.X)
break A}r=new A.btf(C.au(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.c9(r,s,x.X)
s.m(0,"$defs",w)
return s},
etc(d){var w,v,u,t="unevaluatedProperties"
if(!J.B(J.w(d,"type"),"object"))return d
w=C.c9(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.m(0,t,u==null?!1:u)
return w},
eti(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.P(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.c9(w.mt(d,u,t),u,t)
u=[]
for(w=J.aj(v);w.t();){s=w.gC(w)
r=A.etf(s,e)
r=A.eth(r==null?s:r)
u.push(r==null?s:r)}t.m(0,"oneOf",u)
return t},
eth(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.P(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.w(v,"args")))return null
s=x.N
u=x.X
w=C.c9(w.mt(d,s,u),s,u)
u=C.c9(J.cZ(v,s,u),s,u)
u.m(0,"args",C.a5(["type","object"],s,s))
w.m(0,t,u)
return w},
etf(d,e){var w
if(!x.f.b(d)||J.aq(d)!==1)return null
w=J.w(d,"$ref")
if(typeof w!="string"||!D.b.O(w,"#/"))return null
return A.a3s(e,D.b.aA(w,1))},
azH(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.d3(d),u=v.gbW(d),u=u.gS(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.B(s,r)&&J.B(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.m(0,C.n(s),A.azH(t.b))}if(J.B(v.h(d,"format"),"uri")&&!v.V(d,r))w.m(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.azH(v.gC(v)))
break A}w=d
break A}return w},
btc(d){var w,v,u
A:{if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.n(u.a),A.btc(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.btc(v.gC(v)))
break A}w=d
break A}return w},
XZ:function XZ(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bt9:function bt9(){},
btb:function btb(){},
bte:function bte(){},
bta:function bta(d,e,f){this.a=d
this.b=e
this.c=f},
btf:function btf(d,e,f){this.a=d
this.b=e
this.c=f},
btd:function btd(d){this.a=d},
a4d:function a4d(d,e){this.c=d
this.a=e},
aFX:function aFX(){var _=this
_.e=_.d=$
_.c=_.a=null},
bUw:function bUw(d){this.a=d},
aRZ:function aRZ(d,e){this.c=d
this.a=e},
aWK:function aWK(){},
eJA(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.j
break
case"end":w=D.d8
break
default:w=D.av
break}return w},
ecJ(d,e){var w=J.P(e),v=A.Nz(w.h(e,"justify"))
v=A.epq(B.c8O,x.b7).h(0,v)
if(v==null)v=D.d
return new A.ah7(d,v,A.eJA(A.Nz(w.h(e,"align"))),A.enH(e,"children"),null)},
eHs(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dJT.k(0,A.Nz(J.w(e,"variant")))
break A}w=!1
break A}return w},
eIA(d){var w,v,u
if(d.f!==B.nL)return B.dt2
w=d.r.cm()
v=A.enG(J.w(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.l.ab(Math.min(v,1e4)*100)):0
return new C.Y(u,A.eHs(d.c,w))},
ah7:function ah7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aL4:function aL4(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
c8Q:function c8Q(d){this.a=d},
c8S:function c8S(){},
c8R:function c8R(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c8T:function c8T(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aWZ:function aWZ(){},
eTw(d,e,f){var w,v,u,t,s,r,q=A.eHa(C.fW(A.eFh(d),$.ejB(),new A.dNC(),null),e)
for(w=$.ej8(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.fW(q,r,new A.dND(u),null)}return A.eIB(q,f)},
eHa(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.ejX()
t=C.h2(v,u,"",0)
s=$.ej2().bo(t)
if(s instanceof C.SR){v=s.b
r=A.eJf(D.b.aA(t,v.index+v[0].length))
q=v[1].length
t=e?C.fb(57360+q)+r+C.fb(57360):r}else if(e){v=$.ejA()
t=C.dXe(t,v,new A.dBu(),0)}o[w]=t}if(!e)return D.c.a3(o,"\n")
p=D.c.kK(o,new A.dBv())
if(p<0)return""
return D.c.a3(D.c.dW(o,p,D.c.aTf(o,new A.dBw())+1),"\n")},
eJf(d){var w,v=D.b.Fi(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.q(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.q(D.b.Z(v,0,t)):D.b.q(v)},
eIB(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.es("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dCu(j,k,new A.dCv(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.fb(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.fb(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.dSv)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.fb(t)
j.a+=s}}}}}w.$0()
v=k.length
q=v===1
p=m
o=!1
s=!1
if(q){n=k[0]
if(n.a==null){o=n.w==null
if(o){p=n.b
s=p
s=typeof s=="string"}}}else n=m
if(s){if(o)d=p
else{p=(q?n:k[0]).b
d=p}return C.bA(m,m,m,m,m,m,m,m,m,m,d==null?C.bf(d):d)}return v===0?B.dSy:C.bA(k,m,m,m,m,m,m,m,m,m,m)},
aZa(d,e){return new C.Y(C.fb(d),C.fb(e))},
eG2(d){return C.fW(d,$.ejW(),new A.dAn(),null)},
eFh(d){return C.fW(d,$.ejI(),new A.dzc(),null)},
dNC:function dNC(){},
dND:function dND(d){this.a=d},
dBu:function dBu(){},
dBv:function dBv(){},
dBw:function dBw(){},
dCv:function dCv(d,e){this.a=d
this.b=e},
dCu:function dCu(d,e,f){this.a=d
this.b=e
this.c=f},
dAn:function dAn(){},
dzc:function dzc(){},
eKn(d,e,f,g){var w,v,u,t,s=null,r=J.P(f),q=A.Nz(r.h(f,"text"))
if(q==null)q=""
w=new A.dF8(C.aA(d).ok)
v=new A.dF7()
u=w.$1(A.Nz(r.h(f,"variant")))
r=u==null
if(r)d.a_(x.bI)
t=A.eTw(q,r,new A.dF6(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eF(t,s,s,s,v.$1(u),s)
return r},
dF8:function dF8(d){this.a=d},
dF7:function dF7(){},
dF6:function dF6(d,e){this.a=d
this.b=e},
Vt:function Vt(d,e,f){this.f=d
this.b=e
this.a=f},
a9Q:function a9Q(d){this.a=d},
jJ:function jJ(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
arz:function arz(d,e){this.a=d
this.b=e},
e0I(d){var w=d.a_(x.oP)
return w==null?null:w.f},
a7w:function a7w(d,e,f){this.f=d
this.b=e
this.a=f},
dRw(d,e,f){return new A.Pg(d,f,e,new A.a9Q(d.a))},
ebN(d,e,f){A.e0I(d)
return null},
eDZ(d,e,f){if(e.f===B.nL)return A.dRw(e,null,f)
A.ebN(d,e,f)
return null},
eT9(d,e,f){return null},
eE0(d,e){var w,v,u,t=null,s=e.r.cm(),r=d.a_(x.lY),q=A.eaF(e,s,r==null?t:r.f),p=A.dV4(e,q,"label"),o=A.dV4(e,q,"description"),n=A.dV4(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.eI3(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.fr(w,C.by(t,t,t,new C.h5(new A.Vt(new A.dxW(e),new A.afR(e,s,t),t),new A.IN(e.e)),v,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.a6,t),t)},
eGo(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.dVQ(u,"1.0")
return w>=0}return!1},
eaF(d,e,f){var w=J.P(e),v=w.h(e,"@accessibility")
if(v instanceof A.lG)v=v.a
if(v!=null)return v
if(A.eGo(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.lG?w.a:w},
eaJ(d,e){var w=e instanceof A.lG?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.RD(w,0)
return w},
dV4(d,e,f){var w
if(!x.f.b(e))return null
w=A.Nz(A.eaJ(d,J.w(e,f)))
return w==null||w.length===0?null:w},
eI3(d,e,f){var w
if(!x.f.b(e))return!1
w=A.enF(A.eaJ(d,J.w(e,f)))
return w===!0},
Pg:function Pg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNY:function aNY(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cl0:function cl0(d){this.a=d},
cl_:function cl_(d){this.a=d},
dxW:function dxW(d){this.a=d},
afR:function afR(d,e,f){this.c=d
this.d=e
this.a=f},
aIb:function aIb(){this.c=this.a=this.d=null},
c_d:function c_d(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c_c:function c_c(d){this.a=d},
aWQ:function aWQ(){},
aXa:function aXa(){},
dK7(d,e,f){var w,v={}
v.a=!1
w=d.kZ(0,new A.dK8(v,e,f))
v.a=!0
return w},
dK8:function dK8(d,e,f){this.a=d
this.b=e
this.c=f},
Qs:function Qs(){},
bH7:function bH7(d){this.a=d},
bH6:function bH6(){},
bH8:function bH8(){},
adb:function adb(d,e,f){this.f=d
this.b=e
this.a=f},
eog(d,e){return new A.po(d,e)},
e02(d){var w,v,u,t,s,r,q=null,p=$.eg_().bo(d)
if(p==null)throw C.y(C.eD(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.ezI(w,q)
if(s==null)C.aF(C.eD("Could not parse BigInt",w,q))
r=t==null?0:-C.eT(t,q,q)
return new A.po(s,r+u.length)},
dQ6(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.Y(d,new A.po(e.a.aV(0,$.dOK().aUA(v-u)),v))
break A}if(v<u){w=new C.Y(new A.po(d.a.aV(0,$.dOK().aUA(u-v)),u),e)
break A}w=new C.Y(d,e)
break A}return w},
po:function po(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
b9U:function b9U(d){this.a=d},
e0v(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
dQp(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
epd(d,e){if(d.charCodeAt(0)<128){if(A.dQp(d)||d==="-"){$.NW=B.I3
return!0}if(A.e0v(d)){$.NW=B.T6
return!0}return!1}$.NW=B.I3
return!0},
epe(d,e){if(d.charCodeAt(0)<128){if(A.dQp(d)){$.NW=B.I3
return!0}if(A.e0v(d)){$.NW=B.T6
return!0}$.NW=B.atS
return!1}$.NW=B.I3
return!0},
e0w(d,e){var w,v,u=$.hW,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.dQp(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.dD("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.hW+1
$.hW=s}return $.hW>u},
e0y(d,e){var w,v,u=$.hW
if(!A.epe(d[u],!0))return!1
w=$.hW=$.hW+1
v=d.length
for(;;){if(!(w<v&&A.epd(d[w],!0)))break
w=$.hW+1
$.hW=w}w=$.hW
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
epf(d,e,f){var w,v
if(!A.e0y(d,!0))return!1
w=$.hW
v=d.length
if(w<v&&d[w]==="."){do{++w
$.hW=w
if(w===v)return!1
if(!A.e0y(d,!0))return!1
w=$.hW}while(w<v&&d[w]===".")}else return!1
if($.NW===B.T6)return!1
return!0},
eph(d,e){var w,v,u,t=$.hW=$.hW+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.hW=t}if(t>=w||d[t]!=='"')return!1
$.hW=t+1
return!0},
e0x(d){var w,v,u,t,s,r=d.length,q=0
for(;;){w=$.hW
if(!(w<r&&q<4))break
v=w
u=0
for(;;){t=v<r
if(t){s=d[v]
s=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57}else s=!1
if(!s)break
u=u*10+(d[v].charCodeAt(0)-48);++v
$.hW=v}if(v===w||v-w>3||u>255)return!1;++q
if(q<4&&t&&d[v]===".")$.hW=v+1}return q===4},
epg(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.hW,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.hW=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.hW=t
if(!A.e0x(d))return!1
return v?u<6:u===6}if(s-t>4)return!1
if(d[s]!==":")break
t=s
for(;;){if(!(t<w&&d[t]===":"))break;++t
$.hW=t}p=t-s
if(p>2)return!1
if(p===2){if(v)return!1
u+=2
v=!0}else ++u}if(u<2)return!1
return v?u<7:u===7},
dQq(d,e,f){var w,v,u,t
$.hW=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.eph(d,!0)||$.hW>=w)return!1}else{if(!A.e0w(d,!0)||$.hW>=w)return!1
while(v=$.hW,d[v]==="."){++v
$.hW=v
if(v>=w)return!1
if(!A.e0w(d,!0))return!1
if($.hW>=w)return!1}}v=$.hW
u=v+1
t=!0
if(u<w)if(v<=64){$.hW=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.epf(d,!1,!0))return!1
return $.hW===w}v=$.hW=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.aA(d,v-1).toLowerCase(),"ipv6:")){$.hW=v+5
if(!A.epg(d))return!1}else if(!A.e0x(d))return!1
v=$.hW
if(v<w){u=$.hW=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
ad7:function ad7(d,e){this.a=d
this.b=e},
enQ(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
if(!n.b(d))return o
w=C.a([],x.oW)
v=J.P(d)
u=v.h(d,"falas")
if(x.j.b(u))for(t=J.aj(u);t.t();){s=t.gC(t)
if(n.b(s)){r=J.w(s,"texto")
r=D.b.q(C.n(r==null?"":r)).length!==0}else r=!1
if(r){r=J.P(s)
q=r.h(s,"quem")
q=C.n(q==null?"professor":q)
p=C.n(r.h(s,"texto"))
r=C.c7(r.h(s,"em"))
r=r==null?o:D.l.a8(r)
w.push(new F.kO(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c7(v.h(d,"atualizadaEm"))
v=v==null?o:D.l.a8(v)
return new A.rA(n,t,w,v==null?0:v)},
ePC(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
dLx(){var w=0,v=C.l(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dLx=C.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b_().b
f===$&&C.f()
r=f
q=r.gaL().e.a
if(q==null)throw C.y(B.ds6)
t=4
f=r.ax
f===$&&C.f()
j=x.N
i=C.a5(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.kd("me-explique-token",C.a5(["acao","token"],j,j),i).aF(0,D.lg),$async$dLx)
case 7:p=a0
o=F.e62(p.a)
if(!A.eTr(o.c))throw C.y(B.ds7)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a0(e)
if(f instanceof C.vM){n=f
m=C.ak(e)
l=n.b
if(x.f.b(l)){f=J.w(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bwx(A.ePC(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dLx,v)},
exP(d,e,f,g){return new A.KU(g,f,e,d,null)},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
KU:function KU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
an1:function an1(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.r=_.f=null
_.w=!0
_.z=_.y=_.x=!1
_.at=_.as=_.Q=null
_.ax=300
_.ay=e
_.ch=f
_.CW=g
_.cx=h
_.cy=null
_.db=i
_.dx=null
_.dy=!1
_.fr=j
_.fx="5\xba"
_.fy="Todos s\xe3o iguais perante a lei, sem distin\xe7\xe3o de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no Pa\xeds a inviolabilidade do direito \xe0 vida, \xe0 liberdade, \xe0 igualdade, \xe0 seguran\xe7a e \xe0 propriedade..."
_.go=null
_.k2=_.k1=_.id=!1
_.ok=_.k4=_.k3=1
_.p2=_.p1=null
_.p3=!1
_.c=_.a=null},
dlV:function dlV(d){this.a=d},
dlA:function dlA(d,e,f){this.a=d
this.b=e
this.c=f},
dkX:function dkX(){},
dkY:function dkY(d,e){this.a=d
this.b=e},
dlv:function dlv(){},
dlw:function dlw(d){this.a=d},
dlx:function dlx(){},
dly:function dly(){},
dlu:function dlu(d){this.a=d},
dkn:function dkn(d,e){this.a=d
this.b=e},
dl5:function dl5(d,e){this.a=d
this.b=e},
dl4:function dl4(d){this.a=d},
dl6:function dl6(){},
dls:function dls(d,e){this.a=d
this.b=e},
dlt:function dlt(d,e){this.a=d
this.b=e},
dlr:function dlr(d,e){this.a=d
this.b=e},
dlq:function dlq(d,e,f){this.a=d
this.b=e
this.c=f},
dkt:function dkt(){},
dks:function dks(d){this.a=d},
dkr:function dkr(d){this.a=d},
dle:function dle(d){this.a=d},
dld:function dld(d){this.a=d},
dl0:function dl0(d){this.a=d},
dkC:function dkC(d,e){this.a=d
this.b=e},
dl2:function dl2(d,e){this.a=d
this.b=e},
dl3:function dl3(d){this.a=d},
dku:function dku(){},
dkv:function dkv(d){this.a=d},
dkw:function dkw(d){this.a=d},
dkx:function dkx(d,e){this.a=d
this.b=e},
dky:function dky(d,e){this.a=d
this.b=e},
dlQ:function dlQ(d,e){this.a=d
this.b=e},
dlR:function dlR(d){this.a=d},
dl1:function dl1(d){this.a=d},
dlz:function dlz(d){this.a=d},
dlh:function dlh(d,e){this.a=d
this.b=e},
dli:function dli(d,e){this.a=d
this.b=e},
dlj:function dlj(d){this.a=d},
dll:function dll(d){this.a=d},
dlf:function dlf(d,e){this.a=d
this.b=e},
dlm:function dlm(d){this.a=d},
dlk:function dlk(d){this.a=d},
dlg:function dlg(d,e){this.a=d
this.b=e},
dln:function dln(d){this.a=d},
dlo:function dlo(d,e,f){this.a=d
this.b=e
this.c=f},
dlp:function dlp(d){this.a=d},
dlc:function dlc(d){this.a=d},
dkz:function dkz(d){this.a=d},
dkA:function dkA(d,e){this.a=d
this.b=e},
dkq:function dkq(d){this.a=d},
dko:function dko(d,e){this.a=d
this.b=e},
dkp:function dkp(d){this.a=d},
dkB:function dkB(d){this.a=d},
dlU:function dlU(d){this.a=d},
dlT:function dlT(d){this.a=d},
dlS:function dlS(d){this.a=d},
dlF:function dlF(){},
dlG:function dlG(d,e){this.a=d
this.b=e},
dlH:function dlH(d){this.a=d},
dlJ:function dlJ(){},
dlI:function dlI(d){this.a=d},
dlK:function dlK(d){this.a=d},
dla:function dla(d,e){this.a=d
this.b=e},
dl8:function dl8(d){this.a=d},
dl9:function dl9(d,e){this.a=d
this.b=e},
dl7:function dl7(){},
dlb:function dlb(){},
dlM:function dlM(d,e){this.a=d
this.b=e},
dlN:function dlN(){},
dlO:function dlO(){},
dlP:function dlP(d){this.a=d},
dlL:function dlL(d){this.a=d},
dkQ:function dkQ(d){this.a=d},
dkR:function dkR(d){this.a=d},
dkS:function dkS(d,e){this.a=d
this.b=e},
dkT:function dkT(d){this.a=d},
dkP:function dkP(d){this.a=d},
dkU:function dkU(d){this.a=d},
dkV:function dkV(d){this.a=d},
dkN:function dkN(d){this.a=d},
dkO:function dkO(d){this.a=d},
dkW:function dkW(d){this.a=d},
dl_:function dl_(d){this.a=d},
dkZ:function dkZ(d){this.a=d},
dkG:function dkG(d){this.a=d},
dkH:function dkH(d){this.a=d},
dkF:function dkF(d){this.a=d},
dkI:function dkI(d){this.a=d},
dkJ:function dkJ(d){this.a=d},
dkK:function dkK(d){this.a=d},
dkE:function dkE(d){this.a=d},
dkM:function dkM(){},
dkL:function dkL(d,e){this.a=d
this.b=e},
dkD:function dkD(d,e,f){this.a=d
this.b=e
this.c=f},
dlC:function dlC(d){this.a=d},
dlB:function dlB(d,e){this.a=d
this.b=e},
dlD:function dlD(d){this.a=d},
dlE:function dlE(d){this.a=d},
af5:function af5(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a1P:function a1P(d,e){this.c=d
this.a=e},
aPC:function aPC(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
a1C:function a1C(d,e){this.c=d
this.a=e},
aO9:function aO9(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
clf:function clf(d,e){this.a=d
this.b=e},
Tb:function Tb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aSB:function aSB(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cB0:function cB0(d){this.a=d},
cB1:function cB1(d,e){this.a=d
this.b=e},
cB3:function cB3(d){this.a=d},
cB2:function cB2(d){this.a=d},
cB8:function cB8(d){this.a=d},
cB9:function cB9(d){this.a=d},
cB7:function cB7(){},
cBa:function cBa(d,e){this.a=d
this.b=e},
cB6:function cB6(d,e){this.a=d
this.b=e},
cBb:function cBb(d){this.a=d},
cB5:function cB5(){},
cBc:function cBc(d,e){this.a=d
this.b=e},
cB4:function cB4(d,e){this.a=d
this.b=e},
cBd:function cBd(d,e){this.a=d
this.b=e},
a13:function a13(d,e){this.c=d
this.a=e},
ceA:function ceA(){},
ceB:function ceB(d){this.a=d},
ceD:function ceD(){},
ceC:function ceC(d){this.a=d},
ceE:function ceE(d,e){this.a=d
this.b=e},
ceF:function ceF(d,e){this.a=d
this.b=e},
ceG:function ceG(d,e){this.a=d
this.b=e},
apb:function apb(){},
apj:function apj(){},
aXV:function aXV(){},
dUO(d,e){var w=C.S("\\s+",!0,!1,!1,!1),v=D.b.q(C.a6(d,w," "))
if(v.length<=e)return v
return D.b.q(D.b.Z(v,0,e-1))+"\u2026"},
ePD(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.dUO(D.b.q(a2).length===0?"Tema do Professor":a2,90),g=A.dUO(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.dKB(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a5(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.bf(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a5(["id",o,"component","Card","child",k],v,u),C.a5(["id",k,"component","Column","children",l],v,u),C.a5(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a5(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a5(["id",o+"Botao","component","Button","child",n,"action",C.a5(["event",C.a5(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a5(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a5(["version","1.0","createSurface",C.a5(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a5(["version","1.0","updateComponents",C.a5(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
eKe(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
aZY(d){var w=0,v=C.l(x.S),u,t,s,r,q
var $async$aZY=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bj(),$async$aZY)
case 3:s=f
r=Date.now()
q=A.e9n(new C.aK(r,0,!1))
r=s.a
t=J.P(r)
if(C.bg(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.ew(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aZY,v)},
a3K(){var w=0,v=C.l(x.H),u,t,s,r
var $async$a3K=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bj(),$async$a3K)
case 2:u=e
t=Date.now()
s=A.e9n(new C.aK(t,0,!1))
w=3
return C.b(A.aZY(null),$async$a3K)
case 3:r=e
w=4
return C.b(u.aP("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a3K)
case 4:w=5
return C.b(u.aP("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a3K)
case 5:return C.j(null,v)}})
return C.k($async$a3K,v)},
e9n(d){return""+C.cH(d)+"-"+D.b.aN(D.m.n(C.cB(d)),2,"0")+"-"+D.b.aN(D.m.n(C.d8(d)),2,"0")},
eJn(d,e,f){var w=null
return C.dp(D.L,w,new A.dDA(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
dKB:function dKB(){},
aa6:function aa6(d,e,f){this.c=d
this.d=e
this.a=f},
aje:function aje(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cqf:function cqf(d){this.a=d},
cqe:function cqe(d,e){this.a=d
this.b=e},
cqc:function cqc(d){this.a=d},
cqg:function cqg(d){this.a=d},
cqd:function cqd(d,e){this.a=d
this.b=e},
cqb:function cqb(d){this.a=d},
cq1:function cq1(d,e){this.a=d
this.b=e},
cq0:function cq0(d,e){this.a=d
this.b=e},
cq4:function cq4(d,e){this.a=d
this.b=e},
cq5:function cq5(d,e,f){this.a=d
this.b=e
this.c=f},
cq2:function cq2(d){this.a=d},
cq3:function cq3(d){this.a=d},
cq6:function cq6(d){this.a=d},
cq7:function cq7(d,e,f){this.a=d
this.b=e
this.c=f},
cq8:function cq8(d,e){this.a=d
this.b=e},
cq9:function cq9(d){this.a=d},
cqa:function cqa(d){this.a=d},
dDA:function dDA(d,e){this.a=d
this.b=e},
dFv(d,e){return A.eKE(d,e)},
eKE(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dFv=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b_().b
m===$&&C.f()
w=7
return C.b(m.a0(k).az(0,"*").bA(400).aF(0,D.dY),$async$dFv)
case 7:r=g
k=C.S("[^0-9]",!0,!1,!1,!1)
q=C.a6(e,k,"")
for(k=J.aj(r);k.t();){p=k.gC(k)
m=J.w(p,"numero")
if(m==null)m=J.w(p,"artigo")
if(m==null)m=J.w(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.S("[^0-9]",!0,!1,!1,!1)
if(C.a6(o,m,"")!==q)continue
m=J.w(p,"caput")
if(m==null)m=J.w(p,"texto")
if(m==null)m=J.w(p,"conteudo")
n=D.b.q(C.n(m==null?"":m))
if(J.aq(n)!==0&&!J.B(n,"null")){u=n
w=1
break A}}t=2
w=6
break
case 4:t=3
j=s.pop()
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:u=""
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dFv,v)},
edz(d){var w=new C.ab(d,new A.dL3(new A.dL4()),C.a2(d).i("ab<1,c>")).a3(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aK(Date.now(),0,!1).hF().n(0)+"\n\n"+w+"\n"},
eQp(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aK(Date.now(),0,!1),a4=new A.dLU(),a5=new A.dLX(a4),a6=new A.dM0(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.dLZ(a2,a8)
v=new A.dLY(a2,a8,new A.dLV())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.d8(a3)))+"/"+C.n(a4.$1(C.cB(a3)))+"/"+C.cH(a3)+", "+C.n(a4.$1(C.j5(a3)))+":"+C.n(a4.$1(C.kw(a3))),120,10)
u=a2.a+=26
for(t=a9.length,s=0;s<a9.length;a9.length===t||(0,C.I)(a9),++s){r=a9[s]
q=r.a==="professor"
if(u>754)w.$0()
u=q?"PROFESSOR":"VOC\xca"
p=C.n(a5.$1(r.c))
o=q?130:40
v.$4$cinza$negrito$tamanho(u+" - "+p,o,!0,10)
a2.a+=14
for(u=a6.$2(r.b,88),p=u.length,n=0;n<u.length;u.length===p||(0,C.I)(u),++n){m=u[n]
if(a2.a>794)w.$0()
v.$1(m)
a2.a+=16}u=a2.a+=12}l=C.a([],x.fC)
k=new A.dM_(l)
j=a8.length
a7=C.a([],a7)
for(i=0;i<j;++i)a7.push(""+(5+i*2)+" 0 R")
h=D.c.a3(a7," ")
k.$1("<< /Type /Catalog /Pages 2 0 R >>")
k.$1("<< /Type /Pages /Kids ["+h+"] /Count "+j+" >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
for(i=0;i<j;++i){g=D.c.a3(a8[i],"\n")
k.$1("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(6+i*2)+" 0 R >>")
k.$1("<< /Length "+D.fv.bF(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.Cb($.x7())
e=new A.dLW(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.I)(d),++s)e.$1(D.b.aN(D.m.n(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aVQ()},
aCA:function aCA(d,e,f){this.a=d
this.b=e
this.c=f},
dL4:function dL4(){},
dL3:function dL3(d){this.a=d},
dLU:function dLU(){},
dLX:function dLX(d){this.a=d},
dLV:function dLV(){},
dM0:function dM0(){},
dLZ:function dLZ(d,e){this.a=d
this.b=e},
dLY:function dLY(d,e,f){this.a=d
this.b=e
this.c=f},
dM_:function dM_(d){this.a=d},
dLW:function dLW(d){this.a=d},
eyW(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.ay7
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.f3r
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.f3u
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.f3s
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.f3t
break
default:w=B.ay7
break}return w},
emo(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.W1
break
case"SAFETY":w=B.aFH
break
case"BLOCKLIST":w=B.aFE
break
case"PROHIBITED_CONTENT":w=B.aFI
break
case"IMAGE_SAFETY":w=B.aFF
break
case"OTHER":w=B.aFG
break
default:w=B.W1
break}return w},
epU(d){var w
switch(d){case"UNSPECIFIED":w=B.NO
break
case"STOP":w=B.b8E
break
case"MAX_TOKENS":w=B.b8A
break
case"SAFETY":w=B.a1o
break
case"RECITATION":w=B.a1n
break
case"OTHER":w=B.b8C
break
case"MALFORMED_FUNCTION_CALL":w=B.b8F
break
case"BLOCKLIST":w=B.b8u
break
case"PROHIBITED_CONTENT":w=B.b8K
break
case"SPII":w=B.b8D
break
case"IMAGE_SAFETY":w=B.b8x
break
case"IMAGE_PROHIBITED_CONTENT":w=B.b8G
break
case"IMAGE_OTHER":w=B.b8w
break
case"NO_IMAGE":w=B.b8B
break
case"IMAGE_RECITATION":w=B.b8I
break
case"LANGUAGE":w=B.b8z
break
case"UNEXPECTED_TOOL_CALL":w=B.b8y
break
case"TOO_MANY_TOOL_CALLS":w=B.b8v
break
case"MISSING_THOUGHT_SIGNATURE":w=B.b8J
break
case"MALFORMED_RESPONSE":w=B.b8H
break
case"UNKNOWN":w=B.NO
break
default:w=B.NO
break}return w},
enM(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.ZD
break
case"TEXT":w=B.aZ6
break
case"IMAGE":w=B.aZ5
break
case"VIDEO":w=B.aZ7
break
case"AUDIO":w=B.aZ3
break
case"DOCUMENT":w=B.aZ4
break
default:w=B.ZD
break}return w},
es1(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.d4j
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.d4k
break
case"MEDIA_RESOLUTION_HIGH":w=B.d4i
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.d4l
break
default:w=B.d4h
break}return w},
eQm(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.l0("UsageMetadata",a7))
A:{w=J.P(a7)
v=w.h(a7,h)
if(v==null)w.V(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.V(a7,g)
else t=!0
if(t)t=C.kZ(u)
else t=!1
if(!t){s=w.h(a7,f)
if(s==null)w.V(a7,f)}break B}C:{r=w.h(a7,e)
if(r==null)w.V(a7,e)
break C}D:{q=w.h(a7,d)
if(q==null)w.V(a7,d)
break D}E:{p=w.h(a7,a0)
if(p==null)w.V(a7,a0)
break E}F:{o=w.h(a7,a1)
if(o==null)t=w.V(a7,a1)
else t=!0
if(t)t=x.j.b(o)
else t=!1
if(t){t=J.bB(o,A.dE4(),x.D)
C.G(t,t.$ti.i("at.E"))
break F}break F}G:{n=w.h(a7,a2)
if(n==null)t=w.V(a7,a2)
else t=!0
m=null
if(t){t=x.j.b(n)
if(t)m=n}else t=!1
if(!t){l=w.h(a7,a3)
if(l==null)t=w.V(a7,a3)
else t=!0
if(t){t=x.j.b(l)
if(t)m=l}else t=!1}else t=!0
if(t){t=J.bB(m,A.dE4(),x.D)
C.G(t,t.$ti.i("at.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.V(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bB(k,A.dE4(),x.D)
C.G(t,t.$ti.i("at.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.V(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.V(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bB(i,A.dE4(),x.D)
C.G(w,w.$ti.i("at.E"))
break J}break J}return new A.bT3()},
eHE(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.l0("ModalityTokenCount",d))
w=J.P(d)
A.enM(w.h(d,"modality"))
if(w.V(d,v)){C.e9(w.h(d,v))
return new A.Pa()}else return new A.Pa()},
eQg(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.P(d)
t=u.h(d,r)
if(t==null)u=u.V(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.w(d,r)
v=J.bB(x.W.a(v),A.ebw(),x.hm)
C.G(v,v.$ti.i("at.E"))
v=new A.atk()
break A}v=!1
if(w){u=J.P(d)
s=u.h(d,q)
if(s==null)u=u.V(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.w(d,q)
v=J.bB(x.W.a(v),A.ebw(),x.hm)
C.G(v,v.$ti.i("at.E"))
v=new A.atk()
break A}v=C.aF(A.l0("CitationMetadata",d))}return v},
eHx(d){var w,v
if(!x.f.b(d))throw C.y(A.l0("CitationSource",d))
w=J.P(d)
v=C.bg(w.h(d,"uri"))
C.ew(w.h(d,"startIndex"))
C.ew(w.h(d,"endIndex"))
if(v!=null)C.d6(v,0,null)
C.bg(w.h(d,"license"))
return new A.Vw()},
eQj(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.l0("GroundingMetadata",d))
A:{w=J.P(d)
v=w.h(d,q)
if(v==null)u=w.V(d,q)
else u=!0
if(u){if(!l.b(v))C.aF(A.l0(p,v))
if(C.bg(J.w(v,"renderedContent"))==null)C.aF(A.l0(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.V(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bB(t,A.eJG(),x.kh)
C.G(l,l.$ti.i("at.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.V(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.G(new C.e2(J.bB(s,A.eJH(),x.dN),l),l.i("J.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.V(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fm(r,x.N)
C.G(l,l.$ti.i("J.E"))
break D}break D}return new A.bir()},
eHz(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.l0("GroundingChunk",d))
w=J.P(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.aF(A.l0("WebGroundingChunk",v))
u=J.P(v)
C.bg(u.h(v,"uri"))
C.bg(u.h(v,"title"))
C.bg(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.aF(A.l0("GoogleMapsGroundingChunk",w))
t=J.P(w)
C.bg(t.h(w,"uri"))
C.bg(t.h(w,"title"))
C.bg(t.h(w,"placeId"))}return new A.WK()},
eHA(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.l0("GroundingSupport",d))
A:{w=J.P(d)
v=w.h(d,"segment")
if(v==null)u=w.V(d,"segment")
else u=!0
if(u){if(!t.b(v))C.aF(A.l0("Segment",v))
t=J.P(v)
C.ew(t.h(v,"partIndex"))
C.ew(t.h(v,"startIndex"))
C.ew(t.h(v,"endIndex"))
C.bg(t.h(v,"text"))
t=new A.bDz()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dv(t,x.S)
return new A.Ow()},
eHI(d){var w,v
if(!x.f.b(d))throw C.y(A.l0("UrlMetadata",d))
w=J.P(d)
v=C.bg(w.h(d,"retrievedUrl"))
if(v!=null)C.d6(v,0,null)
A.eyW(w.h(d,"urlRetrievalStatus"))
return new A.a_N()},
eQl(d){var w
if(!x.f.b(d))throw C.y(A.l0("UrlContextMetadata",d))
w=x.A.a(J.w(d,"urlMetadata"))
if(w==null)w=[]
w=J.bB(w,A.eJI(),x.j2)
C.G(w,w.$ti.i("at.E"))
return new A.bSZ()},
ens(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.XH
break
case"PYTHON":w=B.aQM
break
default:w=B.XH
break}return w},
et_(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.amu
break
case"OUTCOME_OK":w=B.ddB
break
case"OUTCOME_FAILED":w=B.ddA
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.ddz
break
default:w=B.amu
break}return w},
WG:function WG(d,e){this.a=d
this.b=e},
bgL:function bgL(){},
bgM:function bgM(){},
bgN:function bgN(){},
aaP:function aaP(d,e){this.a=d
this.b=e},
bT3:function bT3(){},
Ni:function Ni(d,e,f){this.a=d
this.d=e
this.e=f},
bDz:function bDz(){},
WK:function WK(){},
Ow:function Ow(){},
bir:function bir(){},
RI:function RI(d,e,f){this.c=d
this.a=e
this.b=f},
a_N:function a_N(){},
bSZ:function bSZ(){},
Qa:function Qa(){},
Hm:function Hm(d,e,f){this.c=d
this.a=e
this.b=f},
xG:function xG(d,e,f){this.c=d
this.a=e
this.b=f},
Ox:function Ox(d,e,f){this.c=d
this.a=e
this.b=f},
atk:function atk(){},
Vw:function Vw(){},
lA:function lA(d,e,f){this.c=d
this.a=e
this.b=f},
Pa:function Pa(){},
HD:function HD(d,e,f){this.c=d
this.a=e
this.b=f},
P5:function P5(d,e,f){this.c=d
this.a=e
this.b=f},
asE:function asE(){},
bgO:function bgO(d,e,f,g,h,i,j,k,l,m){var _=this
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
atG:function atG(d,e,f){this.c=d
this.a=e
this.b=f},
XM:function XM(d,e,f){this.c=d
this.a=e
this.b=f},
eA1(d){var w,v
if(!D.b.k(d,"/"))return new C.ak2(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gN(w)
return new C.ak2(C.c3(w,1,null,x.N).a3(0,"/"),v)},
emi(d,e,f,g){return new A.b4a(d,f,e,g)},
bLd:function bLd(d,e){this.a=d
this.b=e},
dST:function dST(d,e){this.a=d
this.b=e},
cfW:function cfW(d,e){this.a=d
this.b=e},
b49:function b49(){},
b4a:function b4a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b47:function b47(){},
dQV:function dQV(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
bjt:function bjt(d,e,f){this.a=d
this.b=e
this.c=f},
eQh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
A:{w=x.f.b(d)
v=j
u=j
t=!1
s=j
r=!1
q=j
p=!1
if(w){o=J.P(d)
n=o.h(d,i)
m=n==null
if(m){v=o.V(d,i)
l=v}else l=!0
if(l){t=typeof n=="string"
if(t){u=o.h(d,h)
r=u==null
if(r){s=o.V(d,h)
o=s}else o=!0
if(o)p=x.j.b(u)
q=n}}}else{n=j
m=!1}if(p){p=t?u:J.w(d,h)
p=J.bB(x.W.a(p),A.ec3(),x.j9)
p=C.G(p,p.$ti.i("at.E"))
p=new A.xr(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eH(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.xr(C.bf(w?n:J.w(d,i)),C.a([],x.ce))
break A}p=!1
if(w){k=!0
if(t)o=u
else{u=J.w(d,h)
o=u
t=k}if(o==null)o=r?s:J.eH(d,h)
else o=!0
if(o){if(t)p=u
else{u=J.w(d,h)
p=u
t=k}p=x.j.b(p)}}if(p){p=t?u:J.w(d,h)
p=J.bB(x.W.a(p),A.ec3(),x.j9)
p=C.G(p,p.$ti.i("at.E"))
p=new A.xr(j,p)
break A}p=C.aF(A.l0("Content",d))}return p},
eQk(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.RF(C.a5(["unhandled",b9],x.N,x.X),!1,a5)}w=J.d3(b9)
if(w.V(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kl(v)
u=v}else u=!1
if(w.V(b9,a6)){v=w.h(b9,a6)
v.toString
C.bf(v)
t=v}else t=a5
s=w.h(b9,"mediaResolution")
A:{v=x.f
r=v.b(s)
q=!1
if(r){p=J.P(s)
o=p.h(s,a7)
if(o==null)p=p.V(s,a7)
else p=!0
if(p)q=typeof o=="string"}else o=a5
if(q){q=A.es1(C.bf(r?o:J.w(s,a7)))
break A}q=a5
break A}if(w.V(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eH(n,"name")){w=J.P(n)
v=C.bf(w.h(n,"name"))
b8=w.V(n,"args")?b8.a(w.h(n,"args")):C.H(x.N,x.X)
return new A.awl(v,b8,C.bg(w.h(n,"id")),u,t)}else throw C.y(A.l0(a8,n))}if(w.V(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.d3(m)
b8=b8.V(m,b0)&&b8.V(m,"code")}else b8=!1
if(b8){b8=J.P(m)
return new A.avo(A.ens(C.bf(b8.h(m,b0))),C.bf(b8.h(m,"code")),u,t)}else throw C.y(A.l0(a9,m))}if(w.V(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.P(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.et_(k)
return new A.atF(b8,j==null?"":j,u,t)}}throw C.y(A.l0(b1,l))}if(w.V(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.d3(i)
b8=b8.V(i,b3)&&b8.V(i,"data")}else b8=!1
if(b8){b8=J.P(i)
return new A.axp(C.bf(b8.h(i,b3)),D.n0.bF(C.bf(b8.h(i,"data"))),C.iU(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.l0(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.V(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.P(g)
b8=new A.bHJ(C.bg(b8.h(g,"speaker")),C.bg(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.uQ(h,b8,u,t)
break B}f=w.h(b9,b4)
if(f==null)b8=w.V(b9,b4)
else b8=!0
e=a5
d=a5
p=!1
if(b8)if(v.b(f)){a0=J.w(f,"fileUri")
b8=a0
if(b8==null)b8=J.eH(f,"fileUri")
else b8=!0
if(b8)if(typeof a0=="string"){a1=J.w(f,b3)
b8=a1
if(b8==null)b8=J.eH(f,b3)
else b8=!0
if(b8){b8=typeof a1=="string"
if(b8)d=a1}else b8=p
e=a0}else b8=p
else b8=p}else b8=p
else b8=p
if(!b8){a2=w.h(b9,b5)
b8=!1
if(a2==null)w=w.V(b9,b5)
else w=!0
if(w)if(v.b(a2)){a3=J.w(a2,b6)
w=a3
if(w==null)w=J.eH(a2,b6)
else w=!0
if(w)if(typeof a3=="string"){a4=J.w(a2,b7)
w=a4
if(w==null)w=J.eH(a2,b7)
else w=!0
if(w){b8=typeof a4=="string"
if(b8)d=a4}e=a3}}}else b8=!0
if(b8){b8=new A.avA(d,e,q,u,t)
break B}b8=new A.dLN(b9).$0()
break B}return b8},
e5U(d){return new A.uQ(d,null,null,null)},
xr:function xr(d,e){this.a=d
this.b=e},
b8f:function b8f(){},
dLN:function dLN(d){this.a=d},
nc:function nc(){},
RF:function RF(d,e,f){this.c=d
this.a=e
this.b=f},
uQ:function uQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
axp:function axp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
awl:function awl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
avA:function avA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
avo:function avo(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
atF:function atF(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
eHw(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.l0("Candidate",d))
w=J.d3(d)
if(w.V(d,"content")){v=w.h(d,"content")
v=A.eQh(v==null?C.TJ(v):v)}else v=new A.xr(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.V(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bB(u,A.ebx(),x.ev)
C.G(t,t.$ti.i("at.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.V(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.eQg(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.V(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.epU(r)
break C}t=null
break C}D:{q=w.h(d,i)
if(q==null)p=w.V(d,i)
else p=!0
if(p)p=typeof q=="string"
else p=!1
if(p){p=q
break D}p=null
break D}E:{o=w.h(d,h)
if(o==null)n=w.V(d,h)
else n=!0
if(n)n=o!=null
else n=!1
if(n){A.eQj(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.V(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.eQl(m)
break F}break F}return new A.Ni(v,t,p)},
eHF(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.l0(r,d))
w=J.P(d)
if(w.gad(d))return new A.aaP(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.l0(r,d))
if(x.W.b(v)){u=J.bB(v,A.ebx(),x.ev)
C.G(u,u.$ti.i("at.E"))}A:{t=w.h(d,p)
if(t==null)u=w.V(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.emo(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.V(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.aaP(u,w)},
eHG(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.l0(s,d))
w=J.P(d)
if(w.gad(d))return new A.Qa()
v=w.h(d,"blocked")
if(v!=null&&!C.hB(v))throw C.y(A.l0(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.eHB(u)
if(t!=null)A.eHC(t)
C.iU(v)
return new A.Qa()},
eHC(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a1G
break A}if("NEGLIGIBLE"===d){w=B.blI
break A}if("LOW"===d){w=B.blG
break A}if("MEDIUM"===d){w=B.blH
break A}if("HIGH"===d){w=B.blF
break A}w=B.a1G
break A}return w},
eHB(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a1F
break
case"HARM_CATEGORY_HARASSMENT":w=B.blA
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bly
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.blD
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.blC
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.blz
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.blB
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.blx
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.blE
break
default:w=B.a1F
break}return w},
auC:function auC(){},
bac:function bac(){},
dQC(d){return new A.avJ(d)},
eQi(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
A:{w=x.f
v=w.b(b5)
u=b0
t=b0
s=!1
r=b0
q=!1
p=b0
o=!1
n=b0
m=!1
l=b0
k=!1
if(v){j=J.P(b5)
i=j.h(b5,b1)
h=i==null
if(h){u=j.V(b5,b1)
g=u}else g=!0
if(g){s=typeof i=="string"
if(s){t=j.h(b5,b2)
q=t==null
if(q){r=j.V(b5,b2)
j=r}else j=!0
if(j){o=x.j.b(t)
if(o){n=J.aq(t)
j=n
p=j>=1
j=p
if(j){f=J.w(t,0)
j=f
if(w.b(j)){x.F.a(f)
e=J.w(f,"reason")
j=e
if(j==null)j=J.eH(x.F.a(f),"reason")
else j=!0
if(j)k="API_KEY_INVALID"===e}}}m=o}l=i}}}else{i=b0
h=!1}if(k){w=new A.axx(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aFc()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.bf(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aAK(l)
break A}d=b0
a0=!1
a1=b0
a2=!1
a3=b0
a4=!1
k=!1
if(v){a5=!0
a6=!0
if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){j=J.P(b5)
a7=j.h(b5,"status")
if(a7==null)g=j.V(b5,"status")
else g=!0
if(g)if("PERMISSION_DENIED"===a7){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(g==null)g=q?r:j.V(b5,b2)
else g=!0
if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(x.j.b(g)){if(o)g=p
else{if(m)g=n
else{if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}n=J.aq(x.W.a(g))
g=n
m=a6}p=g>=1
g=p}if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}a8=x.W
a8.a(g)
if(m)j=n
else{if(s)j=t
else{t=j.h(b5,b2)
j=t
s=a5}n=J.aq(a8.a(j))
j=n
m=a6}d=J.w(g,j-1)
j=d
a2=w.b(j)
if(a2){x.F.a(d)
a1=J.w(d,b3)
j=a1
if(j==null){x.F.a(d)
j=J.eH(d,b3)}else j=!0
if(j)if(w.b(a1)){a9=J.w(a1,"service")
w=a9
if(w==null)w=J.eH(a1,"service")
else w=!0
if(w){a4="firebasevertexai.googleapis.com"===a9
if(a4){a3=J.w(a1,b4)
w=a3
if(w==null)w=J.eH(a1,b4)
else w=!0
if(w)w=typeof a3=="string"
else w=k}else w=k}else w=k}else w=k
else w=k}else w=k
a0=!0}else w=k}else w=k}else w=k}else w=k
else w=k}else w=k
else w=k}else w=k
if(w){if(a4)w=a3
else{if(a2)w=a1
else{if(a0)w=d
else{if(s)w=t
else{t=J.w(b5,b2)
w=t
s=!0}k=x.W
k.a(w)
if(m)k=n
else{n=J.aq(k.a(s?t:J.w(b5,b2)))
k=n}d=J.w(w,k-1)
w=d}a1=J.w(x.F.a(w),b3)
w=a1}a3=J.w(x.F.a(w),b4)
w=a3}w=new A.aCY(C.bf(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eH(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aCX(C.bf(v?i:J.w(b5,b1)))
break A}w=C.aF(A.l0("server error",b5))}return w},
l0(d,e){return new A.avK("Unhandled format for "+d+": "+C.n(e))},
avJ:function avJ(d){this.a=d},
axx:function axx(d){this.a=d},
aFc:function aFc(){},
aCY:function aCY(d){this.a=d},
aAK:function aAK(d){this.a=d},
aCX:function aCX(d){this.a=d},
avK:function avK(d){this.a=d},
epV(d){var w,v,u=$.or,t=(u==null?$.or=$.GR():u).tt("[DEFAULT]"),s=new C.u6(t)
C.iA(t,$.GQ(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.dQD.V(0,w)){u=$.dQD.h(0,w)
u.toString
return u}v=new A.avI(t,t.WU(x.r),t.WU(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.eRh("flutter-fire-ai","5.3.0")
$.dQD.m(0,w,v)
return v},
avI:function avI(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bHJ:function bHJ(d,e){this.a=d
this.b=e},
e0T(d){return $.e0S.bm(0,d.a.a,new A.bet(d))},
HZ:function HZ(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
bet:function bet(d){this.a=d},
bes:function bes(){},
b19:function b19(){},
b1e:function b1e(){},
b1D:function b1D(){},
b1E:function b1E(){},
esi(d){var w=$.b_X(),v=new A.P7(new A.avM(""),d)
$.lV().m(0,v,w)
v.b7c(d)
return v},
eFP(d,e,f){var w=null
switch(C.ch().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eFW(d,e){switch(C.ch().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a2U:function a2U(d){this.a=d},
P7:function P7(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
bpw:function bpw(d){this.a=d},
bpv:function bpv(d,e){this.a=d
this.b=e},
bpx:function bpx(d){this.a=d},
dzf(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.jO("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.P(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.bf(v)
u=C.bg(w.h(d,1))
throw C.y(C.jO(v,w.h(d,2),u,t))}else if(!f&&w.gby(d)&&w.h(d,0)==null)throw C.y(C.jO("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.eP(d)},
dXv(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dz3(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.B(d,e)},
aYz(d){var w,v,u
if(x.j.b(d))return C.e1(J.bB(d,A.ePI(),x.X))
if(x.f.b(d)){for(w=J.dj(d),w=w.gS(w),v=0;w.t();){u=w.gC(w)
v+=(A.aYz(u.a)*31^A.aYz(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aL(d)},
e0Q(d,e){var w=new C.lY("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.xg,null,x.q)
if(d==null)w.FK(null)
else w.FK(new A.bek(d))},
a8C:function a8C(d,e){this.a=d
this.b=e},
VX:function VX(d,e){this.a=d
this.b=e},
ctk:function ctk(){},
avM:function avM(d){this.b=d},
bej:function bej(){},
bek:function bek(d){this.a=d},
bU4:function bU4(){},
bU5:function bU5(){},
IN:function IN(d){this.a=d},
cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.auk(l,s,v,a0,w)},
auk:function auk(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
erb(d,e,f,g,h,i,j,k,l){var w
C.xf(i,"other")
C.xf(d,"howMany")
w=D.l.a8(d)
if(w===d)d=w
switch(A.era(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
era(d,e,f){var w,v,u,t,s
$.jC=e
w=$.eHP=f
$.k6=D.l.ab(e)
v=C.n(e)
u=D.b.cd(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.l_=w
t=C.e9(Math.pow(10,w))
w=D.m.a4(D.l.eL(e*t),t)
$.Gv=w
A.eJ5($.l_,w)
s=A.dXt(d,A.eQJ(),new A.bkt())
if($.e1z==s){w=$.e1A
w.toString
return w}else{w=$.dYX().h(0,s)
$.e1A=w
$.e1z=s
w.toString
return w}},
bkt:function bkt(){},
cq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.XJ(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
XJ:function XJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ax=p
_.ay=q},
esR(d){return A.e2H(d,new A.brC(),null,!1,!1,null)},
esS(d,e,f){return A.e2H(e,new A.brD(),d,!0,!0,f)},
e2H(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.dXt(a2,A.edK(),null)
a1.toString
w=$.dYW().h(0,a1)
v=w.e
u=$.dYQ()
if(a7==null)a7=w.ay
t=a6?$.ekO().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.ayW(r,a4)
else{r=new A.ayW(r,a4)
new A.brB(w,new A.bIK(s),a5,t,a7,r).bFN()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.l.ab(Math.log(m)/$.ejC())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.brA(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.es(""),v.charCodeAt(0)-u)},
esT(d){return $.dYW().V(0,d)},
e2I(d){var w
d.toString
w=Math.abs(d)
if(w<10)return 1
if(w<100)return 2
if(w<1000)return 3
if(w<1e4)return 4
if(w<1e5)return 5
if(w<1e6)return 6
if(w<1e7)return 7
if(w<1e8)return 8
if(w<1e9)return 9
if(w<1e10)return 10
if(w<1e11)return 11
if(w<1e12)return 12
if(w<1e13)return 13
if(w<1e14)return 14
if(w<1e15)return 15
if(w<1e16)return 16
if(w<1e17)return 17
if(w<1e18)return 18
return 19},
brA:function brA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
_.as=!1
_.at=p
_.ax=!1
_.ay=q
_.ch=r
_.db=!1
_.dx=s
_.dy=t
_.fr=u
_.fx=v
_.fy=w
_.k1=a0
_.k2=a1
_.k4=a2},
brC:function brC(){},
brD:function brD(){},
brE:function brE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ayW:function ayW(d,e){var _=this
_.a=d
_.d=_.c=_.b=""
_.e=1
_.f=0
_.r=40
_.w=1
_.x=3
_.y=0
_.Q=_.z=3
_.ax=_.at=_.as=!1
_.ay=e},
brB:function brB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=_.r=!1
_.x=-1
_.Q=_.z=_.y=0
_.as=-1},
bIK:function bIK(d){this.a=d
this.b=0},
dUL(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
eIp(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
dVD(d){var w,v,u,t
if(d==null){if(A.ecm()==null)$.e9l="en_US"
w=A.ecm()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.dUL(d)
if(v===-1)return d
u=D.b.Z(d,0,v)
t=D.b.aA(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
dXt(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.eOE(),A.eOH(),A.eOG(),A.eOF(),new A.dOh(),new A.dOi(),new A.dOj()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.eOD():f).$1(d)},
eIS(d){throw C.y(C.d1('Invalid locale "'+d+'"',null))},
dVZ(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
edl(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.dUL(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Z(d,0,v).toLowerCase()},
eOZ(d){var w,v,u,t
if(d.length<10)return d
w=A.dUL(d)
if(w===-1)return d
v=D.b.Z(d,0,w)
u=D.b.aA(d,w+1)
t=D.b.aA(u,A.eIp(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
dOh:function dOh(){},
dOi:function dOi(){},
dOj:function dOj(){},
eF2(){return B.dz},
eJ5(d,e){if(e===0){$.dCC=0
return}while(D.m.a4(e,10)===0){e=D.l.eL(e/10);--d}$.dCC=e},
eDK(){if($.k6===1&&$.l_===0)return B.dG
return B.dz},
eDC(){if($.jC===1)return B.dG
return B.dz},
eDF(){if($.k6===0||$.jC===1)return B.dG
return B.dz},
eDG(){var w,v,u=$.jC
if(u===0)return B.RP
if(u===1)return B.dG
if(u===2)return B.rL
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a4($.jC,100)))return B.jU
w=J.iw(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.l.a4($.jC,100)))return B.ju
return B.dz},
eDQ(){var w,v=$.jC,u=D.l.a4(v,10)
if(u===1&&D.l.a4(v,100)!==11)return B.dG
if(u===2||u===3||u===4){w=D.l.a4(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.jU
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.l.a4(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.ju
return B.dz},
eDW(){var w,v=$.jC,u=D.l.a4(v,10)
if(u===1){w=D.l.a4(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dG
if(u===2){v=D.l.a4(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.rL
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.l.a4($.jC,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.l.a4($.jC,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.l.a4($.jC,100)))}else v=!1
if(v)return B.jU
v=$.jC
if(v!==0&&D.l.a4(v,1e6)===0)return B.ju
return B.dz},
eDY(){var w,v,u=$.l_===0
if(u){w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w){w=$.Gv
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!0
if(w)return B.dG
w=!1
if(u){u=$.k6
v=D.m.a4(u,10)
if(v===2||v===3||v===4){u=D.m.a4(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Gv
w=D.m.a4(u,10)
if(w===2||w===3||w===4){u=D.m.a4(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.jU
return B.dz},
eE5(){var w=$.k6
if(w===1&&$.l_===0)return B.dG
if(w!==0&&D.m.a4(w,1e6)===0&&$.l_===0)return B.ju
return B.dz},
eEP(){var w=$.k6
if(w===1&&$.l_===0)return B.dG
if((w===2||w===3||w===4)&&$.l_===0)return B.jU
if($.l_!==0)return B.ju
return B.dz},
eEQ(){var w=$.jC
if(w===0)return B.RP
if(w===1)return B.dG
if(w===2)return B.rL
if(w===3)return B.jU
if(w===6)return B.ju
return B.dz},
eER(){if($.jC!==1)if($.dCC!==0){var w=$.k6
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dG
return B.dz},
eFf(){if($.jC===1)return B.dG
var w=$.k6
if(w!==0&&D.m.a4(w,1e6)===0&&$.l_===0)return B.ju
return B.dz},
eEk(){var w,v,u=$.l_===0
if(u){w=$.k6
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a4($.k6,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a4($.Gv,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dG
return B.dz},
eFy(){var w=$.k6,v=w!==0
if(!v||w===1)return B.dG
if(v&&D.m.a4(w,1e6)===0&&$.l_===0)return B.ju
return B.dz},
eFB(){var w=$.jC
if(w===1)return B.dG
if(w===2)return B.rL
if(w===3||w===4||w===5||w===6)return B.jU
if(w===7||w===8||w===9||w===10)return B.ju
return B.dz},
eG1(){var w,v=$.k6
if(!(v===1&&$.l_===0))w=v===0&&$.l_!==0
else w=!0
if(w)return B.dG
if(v===2&&$.l_===0)return B.rL
return B.dz},
eFs(){var w=$.k6
if(w===0||w===1)return B.dG
return B.dz},
eGP(){var w,v=$.dCC
if(v===0){w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w)v=D.m.a4(v,10)===1&&D.m.a4(v,100)!==11
else v=!0
if(v)return B.dG
return B.dz},
eDD(){var w=$.jC
if(w===0||w===1)return B.dG
return B.dz},
eH6(){if(D.l.a4($.jC,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a4($.jC,100)))return B.dG
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.l.a4($.jC,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a4($.jC,100)))return B.jU
if($.Gv!==0)return B.ju
return B.dz},
eH7(){var w,v,u=!0
if(D.l.a4($.jC,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a4($.jC,100)))u=$.l_===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a4($.Gv,100))}if(u)return B.RP
u=$.jC
w=!0
if(!(D.l.a4(u,10)===1&&D.l.a4(u,100)!==11)){u=$.l_===2
if(u){v=$.Gv
v=D.m.a4(v,10)===1&&D.m.a4(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a4($.Gv,10)===1
else u=w}else u=w
if(u)return B.dG
return B.dz},
eHf(){if($.l_===0){var w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w){w=$.Gv
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!0
if(w)return B.dG
return B.dz},
eHj(){var w=$.jC
if(w===1)return B.dG
if(w===2)return B.rL
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a4($.jC,100)))return B.jU
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a4($.jC,100)))return B.ju
return B.dz},
eHK(){var w,v,u,t=$.k6,s=t===1
if(s&&$.l_===0)return B.dG
w=$.l_===0
v=!1
if(w){u=D.m.a4(t,10)
if(u===2||u===3||u===4){v=D.m.a4(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.jU
v=!1
if(w)if(!s){s=D.m.a4(t,10)
s=s===0||s===1}else s=v
else s=v
v=!0
if(!s){if(w){s=D.m.a4(t,10)
s=s===5||s===6||s===7||s===8||s===9}else s=!1
if(!s)if(w){t=D.m.a4(t,100)
t=t===12||t===13||t===14}else t=!1
else t=v}else t=v
if(t)return B.ju
return B.dz},
eHT(){var w=$.k6,v=w!==0
if(!v||w===1)return B.dG
if(v&&D.m.a4(w,1e6)===0&&$.l_===0)return B.ju
return B.dz},
eHg(){var w,v,u,t,s
if($.k6===1&&$.l_===0)return B.dG
w=!0
if($.l_===0){v=$.jC
if(v!==0)if(v!==1){u=J.iw(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.l.a4($.jC,100))}else w=!1}if(w)return B.jU
return B.dz},
eIg(){var w,v,u,t=$.l_===0
if(t){w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(w)return B.dG
w=!1
if(t){v=$.k6
u=D.m.a4(v,10)
if(u===2||u===3||u===4){w=D.m.a4(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.jU
w=!0
if(!(t&&D.m.a4($.k6,10)===0)){if(t){v=D.m.a4($.k6,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a4($.k6,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.ju
return B.dz},
eIx(){var w=$.jC,v=!0
if(w!==0)if(w!==1)w=$.k6===0&&$.Gv===1
else w=v
else w=v
if(w)return B.dG
return B.dz},
eIz(){var w,v=$.l_===0
if(v&&D.m.a4($.k6,100)===1)return B.dG
if(v&&D.m.a4($.k6,100)===2)return B.rL
if(v){w=D.m.a4($.k6,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.jU
return B.dz},
ePf(d){return $.dYX().V(0,d)},
y5:function y5(d,e){this.a=d
this.b=e},
aC3:function aC3(d){this.a=d},
eGM(d){return C.e6("0000-01-01T"+d)!=null},
eGr(d){return C.e6(d+"T00:00:00Z")!=null},
dId:function dId(){},
dIe:function dIe(){},
dIc:function dIc(){},
dIf:function dIf(){},
oB:function oB(d,e,f){this.c=d
this.a=e
this.b=f},
e22(d){var w,v=x.g.a(J.w(d,"prefixItems"))
if(v==null)return null
w=J.bB(v,new A.bls(),x.X)
w=C.G(w,w.$ti.i("at.E"))
return w},
dRh(d){var w=C.c7(J.w(d,"minContains"))
return w==null?null:D.l.a8(w)},
bls:function bls(){},
esU(d){var w=J.w(d,"dependentRequired")
if(x.f.b(w))return J.mj(w,new A.brH(),x.N,x.bF)
return null},
brH:function brH(){},
j7(d){return d},
bCf(d,e){var w,v,u,t=J.w(d,e)
if(t==null)return null
if(C.hB(t)){w=x.N
v=x.X
if(t)d=C.H(w,v)
else{u=x.z
d=C.a5(["not",C.H(u,u)],w,v)}return d}return x.G.a(t)},
dS1(d,e){var w=J.w(d,e)
if(x.f.b(w))return J.mj(w,new A.bCe(),x.N,x.G)
return null},
bCe:function bCe(){},
bC3:function bC3(d,e){this.c=d
this.e=e},
bC4:function bC4(){},
ebo(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.P(d),k=C.bg(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cJ(k,"/")&&D.b.cJ(e.geH(e),"/"+k))){w=e.aj(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dD4(m,f)
t=new A.dD3(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.con[s])
if(r!=null&&v.b(r))for(q=J.aj(J.hn(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c_1[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.cnk[s])
if(v.b(n))t.$1(n)}},
bC5:function bC5(d,e){this.a=d
this.b=e},
bC7:function bC7(d){this.a=d},
bC6:function bC6(d,e,f){this.a=d
this.b=e
this.c=f},
dD4:function dD4(d,e){this.a=d
this.b=e},
dD3:function dD3(d){this.a=d},
wW(d,e,f,g,h){if(C.hB(d)){if(!d)return new A.ti(!1,new I.lK(C.a([A.jQ(B.ay9,"Schema is false",f)],x.d),x.Y),new A.mn(C.au(x.N),C.au(x.S)))
return new A.ti(!0,B.FA,new A.mn(C.au(x.N),C.au(x.S)))}if(x.f.b(d))return A.Eq(J.cZ(d,x.N,x.X),e,f,g,h,null)
return new A.ti(!0,B.FA,new A.mn(C.au(x.N),C.au(x.S)))},
aC4(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bC5(new A.bC3(C.H(x.N,u),new A.bC4()),C.H(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.d6("local://schema",0,null)
s=t.F_()
u.b.m(0,s,d)
u.bJ4(d,s)
v=new A.aeh(d,f,t,u,B.akQ,r,C.H(x.jJ,x.l7))
u=A.Eq(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Eq(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.P(c6)
if(C.bg(c5.h(c6,c2))!=null){s=C.bg(c5.h(c6,c2))
s.toString
if(D.b.cJ(s,"/")){s=c9.c
s=D.b.cJ(s.geH(s),"/"+C.n(C.bg(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bg(c5.h(c6,c2))
s.toString
c4=c9.alc(c9.c.aj(s))}}s=x.G
r=C.G(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mn(C.au(x.N),C.au(x.S)):d1
if(C.bg(c5.h(c6,"$schema"))!=null)try{o=C.bg(c5.h(c6,"$schema"))
o.toString
v=C.d6(o,0,c1)
u=c4.aIj(v)
if(u!=null){t=J.w(u,"$vocabulary")
if(x.f.b(t))c4=c4.aNg(J.cZ(t,x.N,x.y))
else c4=c4.aNg(B.akQ)}}catch(n){throw n}m=C.bg(c5.h(c6,c3))
if(m!=null){l=A.ev7(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Eq(k,c7,c8,c4.alc(j),r,c1)
J.ej(w,i.b)
p=p.cj(i.c)
c5=C.c9(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Eq(c5,c7,c8,c4,r,p)
J.ej(w,h.b)
p=p.cj(h.c)}c5=w
return new A.ti(J.aq(c5)===0,new I.lK(c5,x.Y),p)}else return new A.ti(!1,new I.lK(C.a([A.jQ(B.UR,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mn(C.au(c5),C.au(x.S)))}g=C.bg(c5.h(c6,"$ref"))
if(g!=null){l=A.e3Q(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Eq(k,c7,c8,c4.alc(j),r,c1)
J.ej(w,i.b)
p=p.cj(i.c)
c5=C.c9(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Eq(c5,c7,c8,c4,r,p)
J.ej(w,h.b)
p=p.cj(h.c)}c5=w
return new A.ti(J.aq(c5)===0,new I.lK(c5,x.Y),p)}else return new A.ti(!1,new I.lK(C.a([A.jQ(B.UR,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mn(C.au(x.N),C.au(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.wW(f,c7,c8,c4,r)
if(e.a){p=p.cj(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.wW(d,c7,c8,c4,r)
J.ej(w,a0.b)
if(a0.a)p=p.cj(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.wW(a1,c7,c8,c4,r)
J.ej(w,a2.b)
if(a2.a)p=p.cj(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dv(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.N(a3),a3=new C.bk(a3,a3.gD(a3),a6.i("bk<b0.E>")),a6=a6.i("b0.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.wW(a7,c7,c8,c4,r)
J.ej(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aTF(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dv(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.N(a3),a3=new C.bk(a3,a3.gD(a3),q.i("bk<b0.E>")),q=q.i("b0.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.wW(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.bh(w,A.jQ(B.Ja,c1,c8))
p=p.aTF(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dv(q,x.X)
if(a4.b(q)){for(a3=C.N(q),q=new C.bk(q,q.gD(q),a3.i("bk<b0.E>")),a3=a3.i("b0.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.wW(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.bh(w,A.jQ(B.Jb,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.cj(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.wW(b3,c7,c8,c4,r).a)J.bh(w,A.jQ(B.ayw,c1,c8))
if(c5.V(c6,"const")){b4=c5.h(c6,"const")
if(!$.b0h().$2(c7,b4))J.bh(w,A.jQ(B.ayg,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dv(q,x.X)
if(q!=null)if(!q.aO(q,new A.bC9(c7)))J.bh(w,A.jQ(B.ayo,"Value is not one of the allowed enum values",c8))
b5=A.eva(c6,c7,c8,c4,r)
J.ej(w,b5.b)
p=p.cj(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.au(c5)
for(s=J.d3(c7),q=J.aj(s.gbX(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.G(c8,c5)
a4.push(o)
a8=A.wW(b6,s.h(c7,o),a4,c4,r)
J.ej(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.kR(a4.a)
a4=p.b.kR(a4.b)
p=new A.mn(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.au(x.S)
for(c5=J.P(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.G(c8,s)
o.push(D.m.n(c0))
a8=A.wW(b8,c5.h(c7,c0),o,c4,r)
J.ej(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.kR(o.a)
o=q.kR(o.b)
p=new A.mn(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.ti(J.aq(c5)===0,new I.lK(c5,x.Y),p)},
eva(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.evb(a8,a9),a5=C.a([],x.d),a6=J.P(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.h9(B.af6,new A.bCb(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bB(a7,new A.bCc(),x.h1).bp(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.P1)&&a4===B.EL))if(!D.c.k(w,a4)){a6=new C.ab(w,new A.bCd(),C.a2(w).i("ab<1,c>")).a3(0," or ")
a5.push(A.jQ(B.aya,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.ti(!1,new I.lK(a5,x.Y),new A.mn(C.au(x.N),C.au(x.S)))}}switch(a4.a){case 0:return A.ev9(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.ev8(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c7(a6.h(a8,"maxLength"))
v=w==null?a1:D.l.a8(w)
w=!1
if(v!=null){C.bf(a9)
w=(a9.length===0?D.hb:new C.jz(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.jQ(B.ayn,"String length "+(a9.length===0?D.hb:new C.jz(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c7(a6.h(a8,"minLength"))
t=w==null?a1:D.l.a8(w)
w=!1
if(t!=null){C.bf(a9)
w=(a9.length===0?D.hb:new C.jz(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.jQ(B.aym,"String length "+(a9.length===0?D.hb:new C.jz(a9)).gD(0)+a3+C.n(s),b0))
r=C.bg(a6.h(a8,"pattern"))
if(r!=null){w=C.S(r,!0,!1,!1,!1)
C.bf(a9)
if(!w.b.test(a9))a5.push(A.jQ(B.ayp,'String does not match pattern "'+r+'"',b0))}}q=C.bg(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.ekG().h(0,p)
if(o!=null&&!o.$1(C.bf(a9)))a5.push(A.jQ(B.ayv,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.hI(a9)
n=C.c7(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.dQ6(A.e02(D.l.n(a9)),A.e02(D.l.n(n)))
l=m.a
k=l.a.a4(0,m.b.a)
j=$.dXC()
w=new A.po(k,l.b).ac(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.jQ(B.ayu,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c7(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.jQ(B.ayr,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c7(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.jQ(B.ayt,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c7(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.jQ(B.ayq,C.n(a9)+a3+C.n(s),b0))
d=C.c7(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.jQ(B.ays,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.ti(a5.length===0,new I.lK(a5,x.Y),new A.mn(C.au(x.N),C.au(x.S)))},
ev9(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mn(C.au(a3),C.au(x.S))
if(a8.e.h(0,y.H)===!0){w=J.P(a5)
v=C.c7(w.h(a5,"minProperties"))
u=v==null?a1:D.l.a8(v)
if(u!=null){v=J.aq(J.iD(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.jQ(B.ayd,"There should be at least "+C.n(t)+" properties. Only "+J.aq(J.iD(a6))+" were found",a7))
v=C.c7(w.h(a5,"maxProperties"))
s=v==null?a1:D.l.a8(v)
if(s!=null){v=J.aq(J.iD(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.jQ(B.aye,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.aq(J.iD(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dv(w,a3)
w=J.aj(w==null?D.t:w)
v=J.d3(a6)
while(w.t()){q=w.gC(w)
if(!v.V(a6,q))a2.push(A.jQ(B.J9,'Required property "'+q+'" is missing',a7))}p=A.esU(a5)
if(p!=null)for(w=new C.bt(p,C.N(p).i("bt<1,2>")).gS(0);w.t();){o=w.d
q=o.a
if(v.V(a6,q))for(n=J.aj(o.b);n.t();){m=n.gC(n)
if(!v.V(a6,m))a2.push(A.jQ(B.ayb,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.dS1(a5,"dependentSchemas")
if(l!=null)for(w=new C.bt(l,C.N(l).i("bt<1,2>")).gS(0),v=J.d3(a6);w.t();){o=w.d
if(v.V(a6,o.a)){k=A.wW(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kR(q.a)
q=a4.b.kR(q.b)
a4=new A.mn(n,q)}}j=C.au(a3)
i=A.dS1(a5,"properties")
if(i!=null)for(w=new C.bt(i,C.N(i).i("bt<1,2>")).gS(0),v=J.d3(a6);w.t();){o=w.d
q=o.a
if(v.V(a6,q)){n=C.G(a7,a3)
n.push(q)
j.E(0,q)
k=A.Eq(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kR(q.a)
q=a4.b.kR(q.b)
a4=new A.mn(n,q)}}h=A.dS1(a5,"patternProperties")
if(h!=null)for(w=new C.bt(h,C.N(h).i("bt<1,2>")).gS(0),v=J.d3(a6);w.t();){o=w.d
g=C.S(o.a,!0,!1,!1,!1)
for(q=J.aj(v.gbX(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.G(a7,a3)
e.push(f)
j.E(0,f)
k=A.Eq(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.kR(f.a)
f=a4.b.kR(f.b)
a4=new A.mn(e,f)}}}d=A.bCf(a5,"propertyNames")
if(d!=null)for(w=J.aj(J.iD(a6));w.t();){k=A.Eq(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.kR(v.a)
v=a4.b.kR(v.b)
a4=new A.mn(q,v)}for(w=J.d3(a6),v=J.aj(w.gbX(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bCf(a5,"additionalProperties")
if(a0!=null){n=C.G(a7,a3)
n.push(q)
k=A.Eq(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.jQ(B.ayc,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.kR(n.a)
n=a4.b.kR(n.b)
a4=new A.mn(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.ti(a2.length===0,new I.lK(a2,x.Y),a4)},
ev8(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.au(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.P(a3)
v=C.c7(w.h(a3,"minItems"))
u=v==null?e:D.l.a8(v)
if(u!=null){v=J.aq(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.jQ(B.ayf,"List has "+J.aq(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c7(w.h(a3,"maxItems"))
s=v==null?e:D.l.a8(v)
if(s!=null){v=J.aq(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.jQ(B.ayh,"List has "+J.aq(a4)+" items, but must have less than "+C.n(r),a5))
if(C.iU(w.h(a3,"uniqueItems"))===!0){q=C.jl($.b0h(),$.ekE(),x.X)
for(w=J.aj(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.jQ(B.ayi,"List contains duplicate items",a5))
break}}}p=A.bCf(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.P(a4),n=0;n<w.gD(a4);++n)if(A.wW(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.I)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.dRh(a3)!=null){a2=A.dRh(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.jQ(B.ayj,"Array does not contain a valid item",a5))
k=A.dRh(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.jQ(B.ayk,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c7(J.w(a3,"maxContains"))
j=a2==null?e:D.l.a8(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.jQ(B.ayl,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.e22(a3)
if(i!=null){a2=J.P(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wW(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bCf(a3,"items")
if(h!=null){a2=A.e22(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.P(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wW(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.dPg(a1,e)
return new A.ti(a0.length===0,new I.lK(a0,x.Y),a2)},
evb(d,e){if(x.f.b(e))return B.a4k
if(x.j.b(e))return B.a4h
if(typeof e=="string")return B.a4l
if(C.kZ(e))return B.EL
if(typeof e=="number"){if(e%1===0)return B.EL
return B.P1}if(C.hB(e))return B.a4i
if(e==null)return B.a4j
throw C.y(C.aS("Unknown JSON type for value: "+C.n(e)))},
e3Q(d,e,f,g){var w,v,u=g.c.aj(e)
try{w=g.aIj(u)
if(w==null)return null
return new C.Y(w,u)}catch(v){throw v}},
ev7(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.e3Q(d,e,D.c.gam(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aS("Pattern matching error"))
r=u.glh()
if(r.length===0||D.b.O(r,"/"))return l
if(C.bg(J.w(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.I)(f),++p){o=f[p]
if(C.bg(J.w(o,"$id"))!=null){n=A.ev6(d,r,o)
if(n!=null){m=q.aYE(o)
if(m!=null)return new C.Y(n,m.aVn(0,r))}}}return l},
ev6(d,e,f){var w={}
w.a=null
new A.bC8(w,C.au(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
aeh:function aeh(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bC9:function bC9(d){this.a=d},
bCb:function bCb(d){this.a=d},
bCc:function bCc(){},
bCa:function bCa(d){this.a=d},
bCd:function bCd(){},
bC8:function bC8(d,e,f){this.a=d
this.b=e
this.c=f},
jQ(d,e,f){var w,v=C.H(x.N,x.X)
v.m(0,"error",d.b)
w=C.a(f.slice(0),C.a2(f))
v.m(0,"path",w)
if(e!=null)v.m(0,"details",e)
return v},
aFt(d){return D.c.h9(B.c2K,new A.bTi(d))},
e6l(d){return J.dv(x.j.a(J.w(d,"path")),x.N)},
aFu(d){var w,v=J.P(d)
v=C.bg(v.h(d,"details"))!=null?C.n(C.bg(v.h(d,"details"))):A.aFt(d).b
w=A.e6l(d)
return v+" at path #root"+new C.ab(w,new A.bTj(),C.N(w).i("ab<b0.E,c>")).a3(0,"")},
hb:function hb(d,e){this.a=d
this.b=e},
bTi:function bTi(d){this.a=d},
bTj:function bTj(){},
dPg(d,e){var w=e==null?C.au(x.N):e
return new A.mn(w,d)},
mn:function mn(d,e){this.a=d
this.b=e},
ti:function ti(d,e,f){this.a=d
this.b=e
this.c=f},
eRc(d){var w,v
if($.wZ===0||$.aZq!==0)return
w=d.r
v=$.ech
if(w!==v){d.r=v
w=d.w
w===$&&C.f()
$.dEY=new A.b4n(d,w,d.x,$.dEY)}},
eRb(){var w,v,u=$.dEY
$.dEY=null
while(u!=null){w=u.a
v=w.w
v===$&&C.f()
if(J.B(v,u.b))w.x=u.c
u=u.d}},
dHD(){var w,v,u,t,s,r,q,p=$.wZ
if(p>1){$.wZ=p-1
return}w=null
v=!1
A.eRb()
while(p=$.dEZ,p!=null){u=p
$.dEZ=null
$.aZq=$.aZq+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aTO())try{u.alN()}catch(q){t=C.a0(q)
s=C.ak(q)
if(!v){w=new A.Qr(t,s)
v=!0}}u=r}}$.aZq=0
$.wZ=$.wZ-1
if(v){p=w
p.toString
A.dXi(p)}},
Cv(d){var w=$.wZ
if(w>0)return d.$0()
$.ech=$.ebK=$.ebK+1
$.wZ=w+1
try{w=d.$0()
return w}finally{A.dHD()}},
Qr:function Qr(d,e){this.a=d
this.b=e},
zm(d,e){var w=null,v=$.dIS
$.aqN=$.aqN+1
return new A.a6c(d,w,w,w,v-1,w,w,B.atX,w,e.i("a6c<0>"))},
a6c:function a6c(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=4
_.w=null
_.x=!1
_.y=$
_.z=0
_.Ku$=i
_.tS$=j
_.c0u$=k
_.np$=l
_.$ti=m},
aIe:function aIe(){},
afV:function afV(){},
e0t(d,e){$.aqN=$.aqN+1
return new A.av0(d,null,null)},
av0:function av0(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.np$=f},
bc8:function bc8(d,e){this.a=d
this.b=e},
aK6:function aK6(){},
aD9:function aD9(){},
aDa:function aDa(){},
dO3(){throw C.y(C.hX("Cycle detected"))},
eU4(){throw C.y(C.hX("Out-of-order effect"))},
dXi(d){throw C.y(d)},
b4n:function b4n(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ay8:function ay8(){},
br5:function br5(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
qU:function qU(){},
bxd:function bxd(d){this.a=d},
bxe:function bxe(d,e){this.a=d
this.b=e},
bxf:function bxf(d){this.a=d},
qZ(d,e,f){var w=null
$.aqN=$.aqN+1
return new A.Ex(w,w,w,B.aMP,d,w,w,B.atX,f.i("Ex<0>"))},
Ex:function Ex(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.Ku$=i
_.tS$=j
_.c0u$=k
_.$ti=l},
alr:function alr(){},
eUy(d,e){var w=A.e3K(d,!0)
try{w.aOI(w.cW(e))}finally{w.p()}},
emj(d,e,f){var w,v,u,t,s,r,q,p=C.au(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.N(f).i("bs<1>")
u=v.i("J.E")
t=p.cX(C.cl(new C.bs(f,v),u))
s=C.cl(new C.bs(f,v),u).cX(p)
if(t.gby(t)||s.gby(s))throw C.y(C.aS("Basic catalog "+d+": functions without an implementation "+t.n(0)+", implementations the document does not declare "+s.n(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.asH(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dLq.k(0,v)){v=$.dYK()
v.a.set(q,B.dKX)}p.push(q)}return p},
b_1(d){var w=d.ac(0,B.bR)
return x.G.a(D.R.bu(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
x2(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.O(d,"@")?D.b.aA(d,1):d
if(w.length===0)return!1
v=$.eku()
return v.b.test(w)},
es9(d,e){var w
if(x.f.b(d)){w=J.w(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dKx.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
e2m(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.P(d),v=0;v<6;++v){u=w.h(d,B.cc0[v])
if(s.b(u)){t=J.w(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
es6(d,e,f){var w
if(f)return d instanceof A.pa?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.zG)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a4a))if(d instanceof A.Ut){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.Ut)return"INTEGRITY_ERROR"
if(d instanceof A.Uu)return"STATE_ERROR"
if(d instanceof A.mk)return"EXECUTION_ERROR"
if(d instanceof A.lW)return A.es7(d,e)
return d.b},
es7(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.dVQ(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
es8(d,e){var w
if(!B.dKe.k(0,e))return null
if(d instanceof A.lW){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.Uq){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
eOL(d){var w=J.w(d,"$ref")
return typeof w=="string"&&D.b.cJ(w,"/$defs/DynamicBoolean")},
dVN(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.eOL(d))return A.dVM(e)
if(e==null)return e
w=J.P(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.aj(e),t=!1;m.t();){s=m.gC(m)
r=A.dVN(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.H(x.N,x.X)
for(m=J.dj(e),m=m.gS(m),w=J.P(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.dVN(n,p)
if(r==null?p!=null:r!==p)t=!0
u.m(0,J.a1(o),r)}return t?u:e}return e},
edC(d,e,f){if(d==null)return f
return J.B(d,e)},
a5d(d,e){var w=$.dXy().x.h(0,d)
return new A.jJ(e,d,w.b,w.c,w.d)},
eKi(d,e,f,g){var w,v,u=null,t=A.e_H(f,"child"),s=t==null?D.b5:g.$1(t),r=J.P(f),q=!J.B(r.h(f,"isValid"),!1)?A.enE(f,"action"):u
switch(A.Nz(r.h(f,"variant"))){case"primary":w=C.cp(s,u,q,u)
break
case"borderless":w=C.dk(s,u,u,u,q,u,u)
break
default:w=C.fo(s,u,q,u)
break}v=!J.B(r.h(f,"isValid"),!1)?u:C.eP(A.enI(f))
return v==null?w:C.o3(w,v)},
eKj(d,e,f,g){var w=null,v=A.e_H(f,"child")
return C.qj(new C.C(D.dQ,v==null?w:g.$1(v),w),w,w,w,w)},
eKk(d,e,f,g){return A.ecJ(D.B,f)},
eKl(d,e,f,g){return A.Nz(J.w(f,"axis"))==="vertical"?B.bXd:N.Me},
eKm(d,e,f,g){return A.ecJ(D.F,f)},
Nz(d){var w,v=d instanceof A.lG?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.enD(v)
break A}if(C.hB(v)){w=C.n(v)
break A}w=null
break A}return w},
enG(d){var w,v=d instanceof A.lG?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
enF(d){var w,v=d instanceof A.lG?d.a:d
A:{if(C.hB(v)){w=v
break A}w=A.aFv(v)
break A}return w},
enD(d){var w
if(C.kZ(d))return C.n(d)
if(d===0)return"0"
w=D.l.n(d)
return D.b.cJ(w,".0")?D.b.Z(w,0,w.length-2):w},
enE(d,e){var w,v=J.w(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
e_H(d,e){var w,v=J.w(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
enH(d,e){var w,v=J.w(d,e)
A:{if(x.j.b(v)){w=J.fm(v,x.jn)
w=C.G(w,w.$ti.i("J.E"))
w.$flags=1
w=w
break A}w=B.abB
break A}return w},
enI(d){var w,v=J.w(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fm(v,x.N)
w=C.G(w,w.$ti.i("J.E"))
w.$flags=1
w=w
break A}w=D.t
break A}return w},
eUp(d,e){var w,v,u=C.jA(e),t=u==null,s=t?null:u.geH(u)
if(s==null)s=D.c.gN(e.split("?"))
if(!B.dLd.k(0,s))return null
w=d.aj(s)
v=C.H(x.N,x.z)
t=t?null:u.giV()
if(t!=null)v.v(0,t)
v.m(0,"janela","1")
return w.uk(0,v)},
dVp(d){var w=0,v=C.l(x.y),u,t
var $async$dVp=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=A.eUp(C.FM(),d)
if(t==null){u=!1
w=1
break}u=C.iW(t,D.ec,null)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dVp,v)},
eTr(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.B(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
v=J.P(w)
u=v.h(w,"speechConfig")
t=x.f
s=t.b(u)
r=s?J.w(u,"voiceConfig"):null
q=t.b(r)?J.w(r,"prebuiltVoiceConfig"):null
p=v.h(w,"thinkingConfig")
o=d.h(0,"realtimeInputConfig")
n=d.h(0,"contextWindowCompression")
m=d.h(0,"systemInstruction")
l=x.j
return l.b(v.h(w,k))&&J.mi(l.a(v.h(w,k)),"AUDIO")&&s&&J.B(J.w(u,"languageCode"),"pt-BR")&&t.b(q)&&J.B(J.w(q,"voiceName"),"Charon")&&t.b(p)&&J.B(J.w(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.B(J.w(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
b_T(){var w=0,v=C.l(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b_T=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.by.hJ(D.by,C.dWV(),x.B),$async$b_T)
case 7:C.cm("chat_juridico")
w=8
return C.b(AO.MF(),$async$b_T)
case 8:r=e
q=r.a
p=r.b
u=new C.ak1(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dy_
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_T,v)},
dWd(){var w=0,v=C.l(x.R),u
var $async$dWd=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:u=D.cw
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dWd,v)},
eRh(d,e){var w,v,u,t,s
if($.eaH)return
try{t=b.G
w=C.aYm(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.aYm(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.axC(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.axC(t,"setItem",u,e,x.X)
C.axC(w,"registerVersion",d,e,x.X)}$.eaH=!0}}catch(s){}},
dH2(d,e){C.dVT(d,e,"firebase_app_check")},
ecm(){var w=C.bg($.b9.h(0,B.dQl))
return w==null?$.e9l:w},
efj(d){var w,v=$.nv
$.nv=null
try{w=d.$0()
return w}finally{$.nv=v}}},B,Au,W,Av,A2,A3,Aw,Ax,Ay,A4,Az,A5,AA,A6,AB,A7,AC,AD,AE,I,AF,AG,H,AH,AI,AJ,AK,AL,A8,X,AM,A9,AN,AO,AP,Y,Z,Aa,AQ,AR,R,AS,Ab,AT,AU,AV,AW,AX,AY,AZ,B_,B0,K,L,B1
J=c[1]
C=c[0]
D=c[2]
Ac=c[581]
S=c[679]
Ad=c[237]
T=c[753]
F=c[122]
E=c[875]
Ae=c[849]
Af=c[644]
M=c[783]
Ag=c[356]
Ah=c[367]
U=c[683]
Ai=c[602]
Aj=c[358]
Ak=c[540]
Al=c[500]
Am=c[792]
An=c[145]
A_=c[326]
Q=c[246]
Ao=c[390]
Ap=c[475]
Aq=c[143]
A0=c[882]
O=c[657]
Ar=c[855]
A1=c[876]
P=c[641]
As=c[550]
V=c[850]
At=c[571]
G=c[611]
N=c[857]
A=a.updateHolder(c[33],A)
B=c[874]
Au=c[270]
W=c[880]
Av=c[459]
A2=c[245]
A3=c[386]
Aw=c[497]
Ax=c[515]
Ay=c[569]
A4=c[742]
Az=c[230]
A5=c[712]
AA=c[576]
A6=c[715]
AB=c[373]
A7=c[279]
AC=c[416]
AD=c[366]
AE=c[835]
I=c[105]
AF=c[881]
AG=c[477]
H=c[201]
AH=c[684]
AI=c[572]
AJ=c[423]
AK=c[233]
AL=c[415]
A8=c[689]
X=c[228]
AM=c[545]
A9=c[309]
AN=c[178]
AO=c[28]
AP=c[202]
Y=c[87]
Z=c[539]
Aa=c[385]
AQ=c[156]
AR=c[575]
R=c[508]
AS=c[220]
Ab=c[549]
AT=c[749]
AU=c[352]
AV=c[785]
AW=c[878]
AX=c[167]
AY=c[183]
AZ=c[877]
B_=c[174]
B0=c[883]
K=c[348]
L=c[879]
B1=c[320]
A.mH.prototype={
mU(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.tj(t,v)
return new A.mH(t===0?!1:w,v,t)},
bmY(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.vk()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.tj(w,u)
return new A.mH(r===0?!1:s,u,r)},
bna(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.vk()
w=o-d
if(w<=0)return p.a?$.dYa():$.vk()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.tj(w,u)
q=new A.mH(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.al(0,$.Ul())
return q},
oI(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d1("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ah(e,16)
if(D.m.a4(e,16)===0)return r.bmY(v)
u=w+v+1
t=new Uint16Array(u)
A.e6L(r.b,w,e,t)
w=r.a
s=A.tj(u,t)
return new A.mH(s===0?!1:w,t,s)},
XJ(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d1("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ah(e,16)
u=D.m.a4(e,16)
if(u===0)return n.bna(v)
t=w-v
if(t<=0)return n.a?$.dYa():$.vk()
s=n.b
r=new Uint16Array(t)
A.ezH(s,w,e,r)
w=n.a
q=A.tj(t,r)
p=new A.mH(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.oI(1,u)-1)!==0)return p.al(0,$.Ul())
for(o=0;o<v;++o)if(s[o]!==0)return p.al(0,$.Ul())}return p},
ac(d,e){var w,v=this.a
if(v===e.a){w=A.bWE(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
acy(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.acy(t,e)
if(s===0)return $.vk()
if(r===0)return t.a===e?t:t.mU(0)
w=s+1
v=new Uint16Array(w)
A.ezD(t.b,s,d.b,r,v)
u=A.tj(w,v)
return new A.mH(u===0?!1:e,v,u)},
Yn(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.vk()
w=d.c
if(w===0)return t.a===e?t:t.mU(0)
v=new Uint16Array(s)
A.aH0(t.b,s,d.b,w,v)
u=A.tj(s,v)
return new A.mH(u===0?!1:e,v,u)},
ag(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.acy(e,v)
if(A.bWE(u.b,t,e.b,w)>=0)return u.Yn(e,v)
return e.Yn(u,!v)},
al(d,e){var w,v,u=this,t=u.c
if(t===0)return e.mU(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.acy(e,v)
if(A.bWE(u.b,t,e.b,w)>=0)return u.Yn(e,v)
return e.Yn(u,!v)},
aV(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.vk()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.e6M(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.tj(w,t)
return new A.mH(q===0?!1:r,t,q)},
aA6(d){var w,v,u,t
if(this.c<d.c)return $.vk()
this.aA7(d)
w=$.dSY.bS()-$.af_.bS()
v=A.dT_($.dSX.bS(),$.af_.bS(),$.dSY.bS(),w)
u=A.tj(w,v)
t=new A.mH(!1,v,u)
return this.a!==d.a&&u>0?t.mU(0):t},
aHP(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aA7(d)
w=A.dT_($.dSX.bS(),0,$.af_.bS(),$.af_.bS())
v=A.tj($.af_.bS(),w)
u=new A.mH(!1,w,v)
if($.dSZ.bS()>0)u=u.XJ(0,$.dSZ.bS())
return t.a&&u.c>0?u.mU(0):u},
aA7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.e6I&&d.c===$.e6K&&g.b===$.e6H&&d.b===$.e6J)return
w=d.b
v=d.c
u=16-D.m.gDs(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.e6G(w,v,u,t)
r=new Uint16Array(f+5)
q=A.e6G(g.b,f,u,r)}else{r=A.dT_(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.dT0(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.bWE(r,q,n,m)>=0){k&2&&C.bM(r)
r[q]=1
A.aH0(r,l,n,m,r)}else{k&2&&C.bM(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aH0(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.ezE(p,r,i);--o
A.e6M(h,j,0,r,o,s)
if(r[i]<h){m=A.dT0(j,s,o,n)
A.aH0(r,l,n,m,r)
while(--h,r[i]<h)A.aH0(r,l,n,m,r)}--i}$.e6H=g.b
$.e6I=f
$.e6J=w
$.e6K=v
$.dSX.b=r
$.dSY.b=l
$.af_.b=s
$.dSZ.b=u},
gG(d){var w,v,u,t=new A.bWF(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.bWG().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.mH&&this.ac(0,e)===0},
gDs(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gDs(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a4(d,e){var w
if(e.c===0)throw C.y(B.Kq)
w=this.aHP(e)
if(w.a)w=e.a?w.al(0,e):w.ag(0,e)
return w},
aUA(d){var w,v
if(d<0)throw C.y(C.d1("Exponent must not be negative: "+d,null))
if(d===0)return $.Ul()
w=$.Ul()
for(v=this;d!==0;){if((d&1)===1)w=w.aV(0,v)
d=D.m.hZ(d,1)
if(d!==0)v=v.aV(0,v)}return w},
gc3C(){var w,v
if(this.c<=3)return!0
w=this.a8(0)
if(!isFinite(w))return!1
v=this.ac(0,A.a0g(w))
return v===0},
a8(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
Fb(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gDs(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.hZ(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.bWH(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.bWI(w)
if(J.B(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.oc(D.bo.gd4(w)).getFloat64(0,!0)},
n(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.n(-r.b[0])
return D.m.n(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.mU(0):r
while(v.c>1){u=$.dY9()
if(u.c===0)C.aF(B.Kq)
t=v.aHP(u).n(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aA6(u)}w.push(D.m.n(v.b[0]))
if(q)w.push("-")
return new C.ef(w,x.hF).hR(0)},
$if9:1}
A.bkb.prototype={}
A.bka.prototype={}
A.a5f.prototype={}
A.V0.prototype={
pZ(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.art()
if(v<0||v>w)C.aF(C.fy(v,0,w,q,q))
if(t.a_O(d,v)!=null)return new A.a5f(r.b)
s=D.b.aA(d,r.b).toLowerCase()
if(!D.b.O("</a2ui-json>",s)){v=$.eiK()
v=v.b.test(s)}else v=!0
if(v)return new A.a5f(q)}++r.b}return new A.a5f(q)}}
A.bah.prototype={}
A.bag.prototype={}
A.dvk.prototype={}
A.cxU.prototype={
aQo(d){var w,v=this
v.yX()
w=v.bz5(!1)
v.yX()
if(v.e<v.f)v.ql("unexpected text after the JSON value")
return w},
a1b(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.HX()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bCI()
if(u==="[")return o.bcX()
if(u==='"')return o.aKF(!1,e)
if(u==="-"||A.eGs(u))return o.bCG()
for(t=0;t<3;++t){s=B.cjG[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.e0(w,r,v)){o.e=s
return q}}o.ql("unexpected character '"+u+"'")},
bz5(d){return this.a1b(d,!1)},
aFD(d){return this.ayx(new A.cxW(this,d),x.G)},
bCI(){return this.aFD(null)},
ayx(d,e){var w=d.$0()
return w},
bIu(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.H(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.yX()
p=m.e
if(p>=s){m.HX()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.ql("expected a key")
v=m.aKF(!1,!m.w)
m.yX()
if(m.e>=s)m.HX()
if(t[m.e]!==":")m.ql("expected ':' after key '"+C.n(v)+"'");++m.e
m.yX()
if(!m.w)if(!(r&&J.B(v,"value"))){p=q&&J.B(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.avV(J.B(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aFD(v)
else p=m.a1b(!1,B.dKO.k(0,v)&&!m.w)
J.bn(w,v,p)}finally{if(u)m.w=!1}m.yX()
p=m.e
if(p>=s){m.HX()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.ql("expected ',' or '}'")}},
avV(d,e){return this.ayx(new A.cxV(this,e,d),x.W)},
bcX(){return this.avV(!1,!1)},
bIt(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cxX(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.yX()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.ql("expected ',' or ']'")}o.yX()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a1b(!1,d)}catch(p){if(C.a0(p) instanceof A.dvk)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a1b(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bx2(d){this.HX()
this.r=!0
return d},
bx1(d){return this.bx2(d,x.z)},
aKF(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.es("")
for(w=q.f,v=q.a;p<w;){u=v[p]
if(u==='"'){q.e=p+1
p=o.a
return p.charCodeAt(0)==0?p:p}if(u!=="\\"){if(e)t=u==="\r"||u==="\n"
else t=!1
if(t){++p
q.e=p
continue}o.a+=u;++p
q.e=p
continue}t=p+1
if(t>=w){q.e=w
break}s=v[t]
A:{if('"'===s||"\\"===s||"/"===s){o.a+=s
break A}if("b"===s){o.a+="\b"
break A}if("f"===s){o.a+="\f"
break A}if("n"===s){o.a+="\n"
break A}if("r"===s){o.a+="\r"
break A}if("t"===s){o.a+="\t"
break A}if("u"===s){t=p+6
if(t>w){q.e=w
p=w
continue}r=C.b8(D.b.Z(v,p+2,t),16)
if(r==null)q.ql("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.eid()
t=D.b.Z(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.fb(r)
o.a+=p
q.e+=4
break A}q.ql("invalid escape '\\"+s+"'")}p=q.e+=2}q.HX()},
bCG(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.dD("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Z(p,q,r.e)
s=C.b8(t,null)
if(s==null)s=C.uA(t)
if(s!=null){p=$.ejR()
p=!p.b.test(t)}else p=!0
if(p)r.ql("invalid number '"+t+"'")
if(!isFinite(s))r.ql("number '"+t+"' is out of range")
return s},
yX(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.dD(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
HX(){this.ql("unexpected end of the JSON text")},
ql(d){return C.aF(C.eD("Invalid JSON: "+d,this.a,this.e))}}
A.bpg.prototype={}
A.bai.prototype={
cb8(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.eP($.ekL().Dm(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.eUm(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Z(d,v,p)
if(D.b.cJ(o,"`")){n=C.S("`+$",!0,!1,!1,!1)
o=C.a6(o,n,"")}n=D.b.q(o)
m=$.dON()
n=C.h2(n,m,"",0)
l=$.dOT()
k=D.b.q(C.h2(n,l,"",0))
n=$.dP_().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.FD(k))
s=p+s[0].length
j=new A.V0(s,s).pZ(d).a
if(j==null){s=D.b.q(D.b.aA(d,s))
s=C.h2(s,m,"",0)
k=D.b.q(C.h2(s,l,"",0))
s=n.test(k)?"":k
p=$.arp()
i.push(new A.Jb(D.b.q(C.a6(s,p,"")),!1))
return i}s=D.b.q(D.b.Z(d,s,j))
s=C.h2(s,m,"",0)
k=D.b.q(C.h2(s,l,"",0))
s=n.test(k)?"":k
p=$.arp()
i.push(new A.Jb(D.b.q(C.a6(s,p,"")),!0))
s=$.art()
if(j<0||j>w)C.aF(C.fy(j,0,w,null,null))
s=s.a_O(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.ebs(i,D.b.aA(d,v))
return i},
bWi(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.dVJ(d),k=$.arp(),j=D.b.q(C.a6(l,k,""))
if(J.aq(j)===0)throw C.y(A.dZj("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.eRa(j)}catch(u){l=C.a0(u)
if(x.lW.b(l)){v=l
throw C.y(A.dZj("The direct JSON block is not JSON: "+J.Uo(v)+" at offset "+C.n(J.dZ7(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.aF(A.kH("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.aqA(l)
o.d!==$&&C.ba()
t=o.d=new A.bpg(l)}l=C.a([],x.k)
k=J.aj(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.aF(A.cG("A direct JSON payload must be a list of message objects, got "+J.b6(p).n(0)+".",n,"VALIDATION_FAILED",B.aC,n,n,n))
l.push(D.c.gd3(A.elJ(C.a([p],s),r).a))}return l},
gtB(){return this.a}}
A.baj.prototype={
arh(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.kH("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.aqA(k)
v=A.elK(w)
u=A.b_1(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pi(k[r].gBN())
q.toString
t.push(s.a(q))}t.push(v)
p=A.eHS(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.R.bh(v,l)],x.s)
n=J.w(p,"$defs")
if(x.f.b(n)&&J.cf(n))o.push("### Common Types Schema:\n"+D.R.bh(p,l))
m=w.ac(0,B.bR)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.eIo(o)},
WB(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.I)(s),++p){w=A.pi(s[p].gBN())
w.toString
w=C.a(["### Catalog Schema:\n"+D.R.bh(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a3(v,"\n\n"))}return D.c.a3(t,"\n\n")},
ari(){return this.WB(null)},
WC(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bB(w[t],A.eQW(),u)
s=C.G(s,s.$ti.i("at.E"))
r=new C.es("")
q=new C.aMG("  ",0,r,[],C.b_2())
q.x4(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a3(p,"\n\n")},
arj(){return this.WC(null)},
gtB(){return this.a}}
A.bdo.prototype={}
A.bt2.prototype={
c7c(d,e,f){var w,v,u={}
u.a=null
w=new A.bt3(this,!0,d,new A.bt4(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.p()}}}
A.bI9.prototype={}
A.El.prototype={}
A.PT.prototype={}
A.FD.prototype={$iPT:1}
A.Jb.prototype={}
A.a48.prototype={}
A.Hw.prototype={
gcb0(){var w,v=this,u=$.eks()
C.h4(v)
w=u.a.get(v)
if(w==null){w=D.c.ca(B.csJ,v.a,new A.b6x())
u.m(0,v,w)
u=w}else u=w
return u}}
A.b0r.prototype={
boq(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b0s(),j=C.au(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.aqA(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.qx(B.csI,0,x.lj),v=J.aj(w.a),w=w.b,s=new C.n5(v,w);s.t();){r={}
q=s.c
q=q>=0?new C.Y(w+q,v.gC(v)):C.aF(C.eu())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aO(0,new A.b0u(r,k))){j=C.au(x.N)
for(w=J.aj(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cG(j.a===1?"Example turn "+(m+1)+" is written in "+j.gd3(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a3(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aC,l,l,l))}}return t}}
A.b0A.prototype={
b6R(d,e,f,g){var w,v,u,t,s,r=this
r.bHD(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.I)(w),++t)A.eUy(u,w[t])
if(s!==0)r.f=A.ebF(r.e.c)},
bK0(d){return this.d},
bHD(d){return}}
A.bwB.prototype={
arh(){return""},
WB(d){return""},
ari(){return this.WB(null)},
WC(d){return""},
arj(){return this.WC(null)}}
A.abG.prototype={
cW(d){var w,v,u,t,s,r,q,p,o,n=J.kb(d)
if(n.length===0)return C.a([],x.s)
for(w=C.qx(n,0,x.i),v=J.aj(w.a),w=w.b,u=new C.n5(v,w);u.t();){t=u.c
t=t>=0?new C.Y(w+t,v.gC(v)):C.aF(C.eu())
s=t.a
r=null
q=t.b
r=q
p=s
this.biz(r,p)}o=C.au(x.N)
this.bqq(new A.bAJ(this,n,o))
w=C.G(o,o.$ti.c)
return w},
aOI(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cl(d,x.N),f=C.G(g,C.N(g).c)
for(g=f.length,w=i.b,v=i.y,u=x.s,t=i.w,s=0;s<f.length;f.length===g||(0,C.I)(f),++s){r=f[s]
if(t.k(0,r))continue
q=i.e
q===$&&C.f()
p=q.a.a.h(0,r)
if(p==null)continue
o=p.Q
q=o.a
if(q.a===0)continue
n=p.y
m=A.dTX(new A.bAK(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.r
k=k.gS(k)
while(k.t()){j=k.gC(k)
if(q.V(0,j)&&!m.k(0,j))l.push(j)}D.c.eg(l)
if(l.length!==0)throw C.y(A.CL("Component '"+D.c.gN(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aC,h,h,h))
A.eEo(p,w,n)}i.aTA(new C.R(f,new A.bAL(i),C.a2(f).i("R<1>")))},
aTA(d){var w,v,u
for(w=C.cl(d,x.N),w=C.dd(w,w.r,C.N(w).c),v=w.$ti.c;w.t();){u=w.d
this.aBu(u==null?v.a(u):u)}},
p(){if(!this.f){var w=this.e
w===$&&C.f()
w.a.p()}this.aA3()},
bqr(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bKB(s)
throw v}finally{if(--u.at===0){D.c.a6(t)
u.aA3()}}if(u.at===0)u.bL7()
return w},
bqq(d){return this.bqr(d,x.z)},
bL7(){var w,v=this.r
if(v.length===0)return
w=C.G(v,x.m4)
D.c.a6(v)
v=this.e
v===$&&C.f()
v.c8c(w)},
axW(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.f()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cG("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aC,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aCm(q):r
w=new A.bAn(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.f()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a2s(C.a([new A.pn(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.f()
p.a.a6g(q)}},
bij(d){return this.axW(d,!1)},
bda(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.f()
w=w.a.a.h(0,v)==null&&this.aw0(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bKB(d){var w
for(w=this.Q;w.length>d;)A.ebl(w.pop())},
o_(d){if(this.at>0)this.Q.push(d)},
aJD(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.o_(new A.bAE(w,d))}else{v.H(0,d)
w.o_(new A.bAF(w,d))}},
aJG(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.o_(new A.bAG(v,d))}else{w.H(0,d)
v.o_(new A.bAH(v,d))}},
bCl(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.G(a5,C.N(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.H(x.N,x.c1)
w.m(0,a4,v)
a1.o_(new A.bAz(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.cU(v),s=0;s<a3.length;a3.length===u||(0,C.I)(a3),++s){r=a3[s]
if(!t.V(v,r))w.push(r)}if(w.length===0)return
if(a1.w.k(0,a4))q=a2
else{u=a1.e
u===$&&C.f()
q=u.a.a.h(0,a4)}p=q==null?a2:q.Q
u=x.N
o=C.H(u,x.S)
n=p==null
if(!n){m=C.au(u)
for(l=w.length,k=p.a,s=0;s<w.length;w.length===l||(0,C.I)(w),++s){r=w[s]
if(k.V(0,r))m.E(0,r)}if(m.a!==0)for(u=C.qx(new C.bs(k,C.N(k).i("bs<1>")),0,u),l=J.aj(u.a),u=u.b,k=new C.n5(l,u);k.t();){j=k.c
j=j>=0?new C.Y(u+j,l.gC(l)):C.aF(C.eu())
i=j.a
r=a2
h=j.b
r=h
g=i
if(!m.k(0,r))continue
o.m(0,r,g)
if(o.a===m.a)break}}for(u=w.length,m=x.P,l=x.b,s=0;s<w.length;w.length===u||(0,C.I)(w),++s){r=w[s]
f=n?a2:p.a.h(0,r)
if(f==null)t.m(v,r,a2)
else{k=o.h(0,r)
if(k==null)k=p.a.a
j=f.b
e=A.a2Z(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.f()
t.m(v,r,new C.aR2([d,l.a(A.a2Z(a0.cm())),k,e,j]))}}a1.o_(new A.bAA(w,v))},
bCm(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.au(x.N)
s.m(0,d,r)
t.o_(new A.bAB(t,d))}s=C.a([],x.s)
for(w=C.dd(e,e.r,C.N(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.o_(new A.bAC(r,s))},
aBu(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.o_(new A.bAx(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.o_(new A.bAy(v,d,w))},
RA(d){var w,v=this,u=v.at>0?v.bQG(d):null
try{v.a2s(C.a([d],x.k))}catch(w){if(u!=null)A.ebl(u)
throw w}if(u!=null)v.o_(u)},
a2s(d){return A.dTX(new A.bAD(this,d))},
bQG(d){var w,v,u,t,s=this.e
s===$&&C.f()
w=s.a
s={}
s.a=null
v=d instanceof A.pn
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bAI(s,w)}if(d instanceof A.C0)return this.bjz(d)
if(d instanceof A.Li)return this.blr(d)
return null},
bjz(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
a3===$&&C.f()
w=a3.a.a.h(0,a2)
if(w==null)return a1
v=w.Q
u=C.a([],x.l4)
a3=x.N
t=C.au(a3)
for(s=a4.c,r=s.length,q=x.b,p=x.P,o=v.a,n=0;n<s.length;s.length===r||(0,C.I)(s),++n){m=s[n]
l=J.w(m,"id")
if(typeof l=="string"){k=o.h(0,l)
j=k==null
if(!j&&A.euS(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bI
else{h=A.a2Z(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.f()
j=j.cm()}u.push(new A.aIc(l,k,i,h,q.a(A.a2Z(j))))}}if(u.length===0)return a1
s=v.y
g=C.H(a3,x.S)
if(t.a!==0)for(a3=C.qx(new C.bs(o,C.N(o).i("bs<1>")),0,a3),r=J.aj(a3.a),a3=a3.b,q=new C.n5(r,a3);q.t();){p=q.c
p=p>=0?new C.Y(a3+p,r.gC(r)):C.aF(C.eu())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.m(0,e,a0)
if(g.a===t.a)break}return new A.bAt(this,a2,u,g,new A.bBB(s))},
blr(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.f()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.eHM(a3==null?"/":a3)
u=w.z.fR(0,"/")
if(v.length===0)return new A.bAu(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eEq(s,o)
m=a0
l=q.b=n.a
k=n.b
q.a=k
m=k
j=m
m=l
l=!1
if(m)if(r<v.length-1)l=a3.b(j)||t.b(j)
if(l)continue
i=D.c.dW(v,0,r)
h=t.b(s)?J.aq(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.qx(J.iD(s),0,x.N),t=J.aj(a3.a),a3=a3.b,p=new C.n5(t,a3);p.t();){m=p.c
m=m>=0?new C.Y(a3+m,t.gC(t)):C.aF(C.eu())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bAv(q,this,a2,i,o,h)}return a0},
blX(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.f()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.ekX(q,u)
if(t!=null)q.e.lQ(u)}else t=null
v=t
try{r.a2s(C.a([d],x.k))}catch(s){if(v!=null)w.alo(v)
throw s}if(v==null)return
r.as.E(0,v)
r.o_(new A.bAw(r,w,v))},
aA3(){var w,v,u,t
for(w=this.as,v=C.dd(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).p()}w.a6(0)},
bcM(d,e){var w,v=this,u=d[e],t=A.dCE(u)
if(t==null){w=u instanceof A.zZ
if(w&&v.f){v.bij(u)
w=v.r
w.push(u)
v.o_(D.c.gc9p(w))}else if(w&&v.bda(u,d,e))v.axW(u,!0)
else v.RA(u)
return null}w=u instanceof A.Ah
if(!w)v.bCl(t,A.e90(u))
A:{if(u instanceof A.pn){v.bil(u)
v.RA(u)
v.aJG(t,!1)
break A}if(w){v.blX(u)
v.aJD(t,!1)
v.aJG(t,!0)
v.aBu(t)
return t}w=v.e
w===$&&C.f()
w=w.a.a.h(0,t)==null&&v.aw0(t,d,e)
if(w){v.bd9(t,d,e)
break A}v.RA(u)}v.bCm(t,A.e90(u))
return t},
bil(d){var w=null,v=d.c
if(v==null||D.c.aO(this.a,new A.bAp(v)))return
throw C.y(A.cG("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.dK(this.a,new A.bAq(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aC,w,w,w))},
aw0(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a2(e).c
if(C.c3(e,0,C.cw(f,"count",x.S),w).aO(0,new A.bAm(d)))return!1
for(w=C.c3(e,f+1,null,w),v=w.$ti,w=new C.bk(w,w.gD(0),v.i("bk<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dCE(u)!==d)continue
if(u instanceof A.pn)return!1
if(u instanceof A.Ah)break}return!0},
bd9(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.eIL(a0,a1,a2),f=A.eEz(g),e=j.aCm(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cG(0,m.gjm(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gN(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.I)(d),++o){v=new A.pn(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.ej(u,g)
j.a2s(u)}catch(l){m=C.a0(l)
if(m instanceof A.lW){t=m
J.bh(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.f()
u=u.a
k=u.a3L(0,a0)
if(k!=null){k.p()
u.e.lQ(a0)}}j.RA(v)
j.RA(h)
j.aJD(a0,!0)
return}throw C.y(J.eK(w))},
aCm(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cG("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aC,s,s,s))},
biz(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.cT0.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cG("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.dK(0,new A.bAr(),x.N).a3(0," or ")+".",w,v,B.aC,w,w,w))
if(d instanceof A.pn){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cG("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aC,w,w,w))
if(d instanceof A.C0&&d.c.length===0)throw C.y(A.cG("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aC,w,w,w))}}
A.aIc.prototype={}
A.asH.prototype={
a6T(d,e){return this.ax.$2(d,e)}}
A.l5.prototype={
gbK(d){return this.a}}
A.xa.prototype={
R(){return"A2uiReturnType."+this.b}}
A.arR.prototype={
R(){return"AllowedCallers."+this.b}}
A.lB.prototype={
gbK(d){return this.a}}
A.j1.prototype={}
A.i4.prototype={
gJS(){var w,v=this,u=v.ch
if(u===$){w=A.b_1(v.f)
v.ch!==$&&C.ba()
v.ch=w
u=w}return u},
gapW(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.H(x.N,x.G)
for(v=s.x,v=v.gbW(v),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,s.HA(u.b).a)}v=s.gaaS()
t=A.enJ(w,s.gJS(),v)
s.CW!==$&&C.ba()
s.CW=t
r=t}return r},
gca2(){var w,v,u=x.z
u=C.H(u,u)
for(w=this.x,w=w.gbW(w),w=w.gS(w);w.t();){v=w.gC(w)
u.m(0,v.a,this.HA(v.b).a)}return C.jZ(u,x.N,x.G)},
ca1(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.HA(v).a
break A}if(v==null)break A}return w},
a69(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.HA(v).c
break A}if(v==null){w=D.r
break A}w=null}return w},
aom(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.HA(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
HA(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.bq2(d.a,d.b)
w.m(0,d,v)
w=v}else w=v
return w},
bq2(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gBN(),b8=a9.grX(),b9=A.en4(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.b6B(c4,b7,u,C.au(s),b8,!1,t)
r=x.X
q=C.H(s,r)
p=C.au(s)
o=J.P(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.kH("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.I)(u),++g){f=u[g]
e=J.P(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.kH("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.bf(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.d3(a1)
if(J.iX(a0.gbX(a1),new A.b6F()))throw C.y(A.kH("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mt(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.aj(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.b6B(c4,b7,a4,C.au(s),b8,!0,b0)
v=C.H(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.I)(a4),++g){a5=J.w(a4[g],b4)
if(j.b(a5))for(k=J.fm(J.iD(a5),s),k=k.gS(k);k.t();){i=k.gC(k)
if(q.V(0,i))v.m(0,i,q.h(0,i))}}C.bg(n)
a6=m?h:n
m=C.dU(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cZ(v,new A.b6G(m))
p.jR(m)
m=$.b_U()
C.h4(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.H(s,r)
for(o=o.gbW(c4),o=o.gS(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dKv.k(0,k))m.m(0,k,l.b)}if(a6!=null)m.m(0,b1,a6)
o=C.H(s,r)
for(l=v.$ti.i("bt<1,2>"),k=new C.bt(v,l).gS(0),j=a9.at;k.t();){a8=k.d
o.m(0,a8.a,A.atg(A.b_l(A.atg(A.dPK(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.m(0,b4,o)
if(p.a!==0){o=C.G(p,p.$ti.c)
D.c.eg(o)
m.m(0,b5,o)}if(t.length!==0)m.m(0,"allOf",t)
r=C.H(s,r)
for(v=new C.bt(v,l).gS(0);v.t();){a8=v.d
r.m(0,a8.a,A.atg(A.b6J(a8.b,b7),j,!1,a7,!1))}return new A.aL3(m,r,C.aD4(w,s),c1)},
gaaS(){var w=this.cy
return w==null?this.cy=this.bfo():w},
grX(){var w=this.f.ac(0,B.bR)
return w>=0},
gBN(){var w,v=this,u=v.db
if(u===$){w=v.beV()
v.db!==$&&C.ba()
v.db=w
u=w}return u},
aE(){var w=A.pi(this.gBN())
w.toString
return x.G.a(w)},
beV(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.grX()
w=x.N
v=x.X
u=C.H(w,v)
for(t=l.at,s=J.d3(t),r=s.gbW(t),r=r.gS(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ac(0,B.bR)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.m(0,o,A.pi(p.b))}r=l.x
u.m(0,"anyComponent",A.en1(r.gbX(r)))
if(s.V(t,k))u.m(0,k,A.pi(s.h(t,k)))
t=l.y
t=t.gby(t)||l.grX()
if(t){t=l.y
u.m(0,k,A.en3(t.gbX(t)))}t=C.H(w,v)
t.m(0,"$schema",l.b)
t.m(0,"$id",l.c)
s=l.r
if(s!=null)t.m(0,"protocolVersion",s)
t.m(0,"title",l.d)
t.m(0,"description",l.e)
t.m(0,"catalogId",l.a)
t.m(0,"instructions",l.w)
s=C.H(w,v)
for(r=r.gbW(r),r=r.gS(r),p=x.G;r.t();){o=r.gC(r)
n=o.a
o=l.adf(o.b.b)
o.toString
p.a(o)
m=C.um(null,null,w,v)
m.v(0,o)
s.m(0,n,m)}t.m(0,"components",s)
s=l.y
r=s.gby(s)
if(r){w=C.H(w,v)
for(v=s.gbW(s),v=v.gS(v);v.t();){s=v.gC(v)
r=s.a
w.m(0,r,l.bqu(r,s.b))}t.m(0,"functions",w)}w=u.a
if(w!==0)t.m(0,"$defs",u)
for(w=J.dj(l.ax),w=w.gS(w);w.t();){v=w.gC(w)
u=q.ac(0,B.bR)
if(!(u>=0&&B.dLg.k(0,v.a)))t.m(0,v.a,A.pi(v.b))}return t},
bqu(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.grX()?"@call":"call"
o.grX()
w=e.c
v=$.b_U()
C.h4(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eH(w,"$defs")?o.adf(A.b6J(w,C.a5(["$defs",o.at],x.N,x.X))):o.adf(w)
v=C.a([k],x.s)
if(A.e_h(w,o.at))v.push("args")
if(o.grX()){t=x.N
s=x.X
r=C.H(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
q=e.b
r.m(0,"returnType",q===B.of?"void":q.b)
r.v(0,A.dPH(e))
r.m(0,n,C.a5([k,C.a5(["const",d],t,s),"args",u],t,s))
r.m(0,l,v)
return r}t=x.N
s=x.X
r=C.H(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
r.v(0,A.dPH(e))
q=C.a5(["const",d],t,s)
p=e.b
r.m(0,n,C.a5([k,q,"args",u,"returnType",C.a5(["const",p===B.of?"void":p.b],t,s)],t,s))
r.m(0,l,v)
r.m(0,"unevaluatedProperties",!1)
return r},
adf(d){var w
if(x.f.b(d)){w=$.b_U()
C.h4(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.akA(d):this.aLL(d)},
akA(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.akA(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.zz()
C.h4(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.w(d,p)=="string"){w=J.P(d)
v=w.h(d,p)
v.toString
C.bf(v)
u=A.atf(v,this.at,null)
t=C.H(x.N,x.X)
t.m(0,"$ref",v)
for(w=w.gbW(d),w=w.gS(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.zR.k(0,r))q=!v||!A.ate(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.m(0,C.bf(r),A.pi(s.b))}}return t}w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.bf(s),this.akA(t.b))}return w},
aLM(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.aLL(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.P(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.H(x.N,x.X)
t=D.b.cd(u,"#")
w.m(0,"$ref",t===-1?u:"common_types.json"+D.b.aA(u,t))
for(v=v.gbW(d),v=v.gS(v);v.t();){s=v.gC(v)
r=s.a
if(B.zR.k(0,r)){r.toString
w.m(0,C.bf(r),A.pi(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.atf(q,this.at,null)
w=C.H(x.N,x.X)
w.m(0,"$ref",q)
for(v=v.gbW(d),v=v.gS(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.zR.k(0,o))n=!s||!A.ate(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.m(0,C.bf(o),A.pi(r.b))}}return w}}v=C.H(x.N,x.X)
for(s=J.dj(d),s=s.gS(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.bf(o)
r=r.b
v.m(0,o,this.aLM(r,w&&o==="properties"))}return v},
aLL(d){return this.aLM(d,!1)},
bfo(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.H(h,g)
for(w=j.x,v=w.gbW(w),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
f.m(0,t,j.bMT(t,u.b))}v=C.H(h,g)
for(u=j.y,t=u.gbW(u),t=t.gS(t);t.t();){s=t.gC(t)
r=s.a
v.m(0,r,j.bMV(r,s.b))}t=C.H(h,g)
j.grX()
s=x.hq
r=C.a([],s)
for(w=J.aj(w.gbX(w));w.t();)r.push(C.a5(["$ref","#/components/"+w.gC(w)],h,h))
t.m(0,"anyComponent",C.a5(["oneOf",r,"discriminator",C.a5(["propertyName","component"],h,h)],h,x.K))
if(u.gby(u)){w=C.a([],s)
for(u=J.aj(u.gbX(u));u.t();)w.push(C.a5(["$ref","#/functions/"+u.gC(u)],h,h))
t.m(0,i,C.a5(["oneOf",w],h,x.l_))}w=J.w(j.gJS(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gXg()
p=j.at
u=J.d3(p)
s=J.d3(w)
do{o=t.a
n=C.au(h)
A.a5O(f,n)
A.a5O(v,n)
A.a5O(t,n)
for(r=C.dd(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.V(0,l))continue
if(s.V(w,l))t.m(0,l,A.pi(s.h(w,l)))
else if(u.V(p,l)&&!B.asN.k(0,l)){k=A.pi(A.b6J(u.h(p,l),j.gBN()))
j.aIn(k)
t.m(0,l,k)}}}while(t.a>o)
if(A.en7(t)&&!t.V(0,i))t.m(0,i,C.a5(["not",C.H(h,g)],h,g))
h=C.H(h,g)
h.m(0,"$schema",y.l)
if(q!=null)h.m(0,"protocolVersion",q)
h.m(0,"catalogId",j.a)
h.m(0,"instructions",j.w)
h.m(0,"components",f)
if(v.a!==0)h.m(0,"functions",v)
h.m(0,"$defs",t)
return h},
bMV(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.grX()?"@call":"call",i=e.c,h=A.pi(A.b6J(i,q.gBN()))
q.aIn(h)
if(x.G.b(h)&&J.B(J.w(h,p),o)){w=J.cU(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.m(h,n,u==null?!1:u)}w=[j]
if(A.e_h(i,q.at))w.push("args")
if(q.grX()){i=x.N
u=x.X
t=C.H(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=e.b
t.m(0,"returnType",s===B.of?"void":s.b)
t.v(0,A.dPH(e))
t.m(0,l,C.a5([j,C.a5(["const",d],i,u),"args",h],i,u))
t.m(0,k,w)
return t}i=x.N
u=x.X
t=C.H(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=C.a5(["const",d],i,u)
r=e.b
t.m(0,l,C.a5([j,s,"args",h,"returnType",C.a5(["const",r===B.of?"void":r.b],i,u)],i,u))
t.m(0,k,w)
t.m(0,n,!1)
return t},
bMT(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.HA(e),i=j.a,h=$.b_U(),g=e.b
C.h4(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pi(j.b)
h.toString
x.G.a(h)
o.a3_(h,!0,w)
g=J.cU(h)
g.H(h,"id")
g.H(h,n)
g=x.N
v=x.X
u=C.H(g,v)
o.ahi(u,"ComponentId")
t=J.P(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.H(g,v)
r.m(0,"id",u)
r.m(0,n,C.a5(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.aj(q==null?D.kJ:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.H(g,v)
g.m(0,"type","object")
if(t.V(i,k))g.m(0,k,t.h(i,k))
g.m(0,"properties",r)
g.m(0,l,h)
h=s==null
if(!h||!o.grX())g.m(0,m,h?!1:s)
return g},
a3_(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.aj(d);w.t();)q.bKf(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.P(d)
if(typeof v.h(d,p)=="string"){u=C.bf(v.h(d,p))
v.cZ(d,new A.b6O())
w=A.dPI(u)
q.ahi(d,w==null?D.c.gam(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.zz()
C.h4(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.bf(v.h(d,o))
v.cZ(d,new A.b6P(A.atf(u,q.at,null)))
v.m(d,"$ref",u)
return}s=A.dPI(v.h(d,"$ref"))
if(s!=null){v=J.w(q.gJS(),"$defs")
v.toString
v=J.eH(x.G.a(v),D.c.gN(s.split("/")))}else v=!1
if(v)q.ahi(d,s)}for(v=J.dj(d),v=v.gS(v);v.t();){t=v.gC(v)
r=t.b
q.a3_(r,w&&J.B(t.a,"properties"),f)}}},
aIn(d){return this.a3_(d,!1,!1)},
bKf(d,e){return this.a3_(d,!1,e)},
ahi(d,e){var w,v,u="description",t=J.cU(d)
t.m(d,"$ref","#/$defs/"+e)
if(t.V(d,u)||D.b.k(e,"/"))return
w=J.w(this.gJS(),"$defs")
w.toString
v=J.w(x.G.a(w),e)
if(x.f.b(v)&&typeof J.w(v,u)=="string")t.m(d,u,J.w(v,u))},
blV(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.P(q)
if(p.gad(q))return q
w=new A.b6E(r)
v=r.x
u=r.y
t=w.$3(v.gey(v),u.gey(u),r.z)
s=w.$3(d,e,f)
u=C.H(x.N,x.X)
for(q=p.gbW(q),q=q.gS(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.m(0,v,p.b)}return u},
bIW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.au(x.N),i=C.G(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.P(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.P(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.O(o,"#/"))n=o
else{m=D.b.O(o,u)
n=m?D.b.aA(o,t):null}if(n!=null&&D.b.O(n,"#/$defs/")){m=D.c.gN(D.b.aA(n,8).split("/"))
m=C.a6(m,"~1","/")
l=C.a6(m,"~0","~")
if(j.E(0,l)&&r.V(s,l))i.push(r.h(s,l))}}D.c.v(i,p.gey(q))}}return j}}
A.aL3.prototype={}
A.c3h.prototype={}
A.b8X.prototype={
aE(){var w=this.b?"@path":"path"
return C.a5([w,this.a],x.N,x.z)}}
A.Oo.prototype={
caI(d){var w=this,v=d==null?w.e:d,u=C.H(x.N,x.z),t=v?"@call":"call"
u.m(0,t,w.a)
u.m(0,"args",w.b)
if(!v){t=w.c
u.m(0,"returnType",t===B.of?"void":t.b)}if(v&&w.d!=null)u.m(0,"catalogId",w.d)
return u},
aE(){return this.caI(null)},
$0(){return this.a.$0()},
$1(d){return this.a.$1(d)},
$2(d,e){return this.a.$2(d,e)},
$3$4(d,e,f,g,h,i,j){return this.a.$3$4(d,e,f,g,h,i,j)},
$1$2$onError(d,e,f){return this.a.$1$2$onError(d,e,f)},
$4(d,e,f,g){return this.a.$4(d,e,f,g)},
$3(d,e,f){return this.a.$3(d,e,f)},
$1$4(d,e,f,g,h){return this.a.$1$4(d,e,f,g,h)},
$5(d,e,f,g,h){return this.a.$5(d,e,f,g,h)},
$2$5(d,e,f,g,h,i,j){return this.a.$2$5(d,e,f,g,h,i,j)},
$3$6(d,e,f,g,h,i,j,k,l){return this.a.$3$6(d,e,f,g,h,i,j,k,l)},
$2$4(d,e,f,g,h,i){return this.a.$2$4(d,e,f,g,h,i)},
$4$cancelOnError$onDone$onError(d,e,f,g){return this.a.$4$cancelOnError$onDone$onError(d,e,f,g)},
$1$growable(d){return this.a.$1$growable(d)},
$1$highContrast(d){return this.a.$1$highContrast(d)},
$1$accessibilityFeatures(d){return this.a.$1$accessibilityFeatures(d)},
$2$disableAnimations$reduceMotion(d,e){return this.a.$2$disableAnimations$reduceMotion(d,e)},
$1$platformBrightness(d){return this.a.$1$platformBrightness(d)},
$1$1(d,e){return this.a.$1$1(d,e)},
$1$locales(d){return this.a.$1$locales(d)},
$1$paragraphSpacingOverride(d){return this.a.$1$paragraphSpacingOverride(d)},
$1$wordSpacingOverride(d){return this.a.$1$wordSpacingOverride(d)},
$1$letterSpacingOverride(d){return this.a.$1$letterSpacingOverride(d)},
$1$lineHeightScaleFactorOverride(d){return this.a.$1$lineHeightScaleFactorOverride(d)},
$1$textScaleFactor(d){return this.a.$1$textScaleFactor(d)},
$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$scale$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$scale$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$15$buttons$change$device$kind$onRespond$physicalX$physicalY$pressure$pressureMax$scrollDeltaX$scrollDeltaY$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){return this.a.$15$buttons$change$device$kind$onRespond$physicalX$physicalY$pressure$pressureMax$scrollDeltaX$scrollDeltaY$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r)},
$26$buttons$change$device$distance$distanceMax$kind$obscured$orientation$physicalX$physicalY$platformData$pressure$pressureMax$pressureMin$radiusMajor$radiusMax$radiusMin$radiusMinor$scale$scrollDeltaX$scrollDeltaY$signalKind$size$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){return this.a.$26$buttons$change$device$distance$distanceMax$kind$obscured$orientation$physicalX$physicalY$platformData$pressure$pressureMax$pressureMin$radiusMajor$radiusMax$radiusMin$radiusMinor$scale$scrollDeltaX$scrollDeltaY$signalKind$size$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5)},
$1$accessibleNavigation(d){return this.a.$1$accessibleNavigation(d)},
$1$semanticsEnabled(d){return this.a.$1$semanticsEnabled(d)},
$6$device$pressureMax$signalKind$timeStamp$viewId(d,e,f,g,h,i){return this.a.$6$device$pressureMax$signalKind$timeStamp$viewId(d,e,f,g,h,i)},
$3$data$details$event(d,e,f){return this.a.$3$data$details$event(d,e,f)},
$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$signalKind$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$signalKind$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$style(d){return this.a.$1$style(d)},
$2$priority$scheduler(d,e){return this.a.$2$priority$scheduler(d,e)},
$1$allowPlatformDefault(d){return this.a.$1$allowPlatformDefault(d)},
$2$position(d,e){return this.a.$2$position(d,e)},
$1$debugBuildRoot(d){return this.a.$1$debugBuildRoot(d)},
$2$aspect(d,e){return this.a.$2$aspect(d,e)},
$2$arguments(d,e){return this.a.$2$arguments(d,e)},
$3$imperativeRemoval$isReplaced(d,e,f){return this.a.$3$imperativeRemoval$isReplaced(d,e,f)},
$3$forgottenChildren(d,e,f){return this.a.$3$forgottenChildren(d,e,f)},
$2$after(d,e){return this.a.$2$after(d,e)},
$2$bottom$top(d,e){return this.a.$2$bottom$top(d,e)},
$2$left$right(d,e){return this.a.$2$left$right(d,e)},
$1$padding(d){return this.a.$1$padding(d)},
$2$hitTest$paintTransform(d,e){return this.a.$2$hitTest$paintTransform(d,e)},
$3$crossAxisPosition$mainAxisPosition(d,e,f){return this.a.$3$crossAxisPosition$mainAxisPosition(d,e,f)},
$2$hitTest$paintOffset(d,e){return this.a.$2$hitTest$paintOffset(d,e)},
$2$primaryTextTheme$textTheme(d,e){return this.a.$2$primaryTextTheme$textTheme(d,e)},
$1$brightness(d){return this.a.$1$brightness(d)},
$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return this.a.$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4)},
$1$isLiveRegion(d){return this.a.$1$isLiveRegion(d)},
$1$namesRoute(d){return this.a.$1$namesRoute(d)},
$1$scopesRoute(d){return this.a.$1$scopesRoute(d)},
$1$isImage(d){return this.a.$1$isImage(d)},
$1$isHidden(d){return this.a.$1$isHidden(d)},
$1$isInMutuallyExclusiveGroup(d){return this.a.$1$isInMutuallyExclusiveGroup(d)},
$1$isAccessibilityFocusBlocked(d){return this.a.$1$isAccessibilityFocusBlocked(d)},
$1$isFocused(d){return this.a.$1$isFocused(d)},
$1$isReadOnly(d){return this.a.$1$isReadOnly(d)},
$1$isHeader(d){return this.a.$1$isHeader(d)},
$1$isLink(d){return this.a.$1$isLink(d)},
$1$isExpanded(d){return this.a.$1$isExpanded(d)},
$1$isButton(d){return this.a.$1$isButton(d)},
$1$isSelected(d){return this.a.$1$isSelected(d)},
$1$isToggled(d){return this.a.$1$isToggled(d)},
$1$isChecked(d){return this.a.$1$isChecked(d)},
$1$isEnabled(d){return this.a.$1$isEnabled(d)},
$1$range(d){return this.a.$1$range(d)},
$4$boxHeightStyle$boxWidthStyle(d,e,f,g){return this.a.$4$boxHeightStyle$boxWidthStyle(d,e,f,g)},
$1$scheme(d){return this.a.$1$scheme(d)},
$1$0(d){return this.a.$1$0(d)},
$3$dimensions$textScaler(d,e,f){return this.a.$3$dimensions$textScaler(d,e,f)},
$1$defaultBlurTileMode(d){return this.a.$1$defaultBlurTileMode(d)},
$3$boxHeightStyle(d,e,f){return this.a.$3$boxHeightStyle(d,e,f)},
$3$includePlaceholders$includeSemanticsLabels(d,e,f){return this.a.$3$includePlaceholders$includeSemanticsLabels(d,e,f)},
$9$applyTextScaling$color$fill$grade$opacity$opticalSize$shadows$size$weight(d,e,f,g,h,i,j,k,l){return this.a.$9$applyTextScaling$color$fill$grade$opacity$opticalSize$shadows$size$weight(d,e,f,g,h,i,j,k,l)},
$3$bodyColor$decorationColor$displayColor(d,e,f){return this.a.$3$bodyColor$decorationColor$displayColor(d,e,f)},
$1$fontFamily(d){return this.a.$1$fontFamily(d)},
$1$fontFamilyFallback(d){return this.a.$1$fontFamilyFallback(d)},
$2$maxScaleFactor$minScaleFactor(d,e){return this.a.$2$maxScaleFactor$minScaleFactor(d,e)},
$4$boldText$padding$textScaler$viewPadding(d,e,f,g){return this.a.$4$boldText$padding$textScaler$viewPadding(d,e,f,g)},
$1$alpha(d){return this.a.$1$alpha(d)},
$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$minimum(d){return this.a.$1$minimum(d)},
$3$textDirection(d,e,f){return this.a.$3$textDirection(d,e,f)},
$1$playing(d){return this.a.$1$playing(d)},
$2$updatePosition$updateTime(d,e){return this.a.$2$updatePosition$updateTime(d,e)},
$2$playCompleter(d,e){return this.a.$2$playCompleter(d,e)},
$2$0(d,e){return this.a.$2$0(d,e)},
$1$2(d,e,f){return this.a.$1$2(d,e,f)},
$3$code$details$message(d,e,f){return this.a.$3$code$details$message(d,e,f)},
$2$code$message(d,e){return this.a.$2$code$message(d,e)},
$3$onDone$onError(d,e,f){return this.a.$3$onDone$onError(d,e,f)},
$1$playbackEvent(d){return this.a.$1$playbackEvent(d)},
$2$sequence$shuffleIndices(d,e){return this.a.$2$sequence$shuffleIndices(d,e)},
$1$initialIndex(d){return this.a.$1$initialIndex(d)},
$3$replace$state(d,e,f){return this.a.$3$replace$state(d,e,f)},
$2$params(d,e){return this.a.$2$params(d,e)},
$3$onAction$onChange(d,e,f){return this.a.$3$onAction$onChange(d,e,f)},
$2$composingBaseOffset$composingExtentOffset(d,e){return this.a.$2$composingBaseOffset$composingExtentOffset(d,e)},
$2$baseOffset$extentOffset(d,e){return this.a.$2$baseOffset$extentOffset(d,e)},
$1$end(d){return this.a.$1$end(d)},
$1$text(d){return this.a.$1$text(d)},
$1$line(d){return this.a.$1$line(d)},
$2$color(d,e){return this.a.$2$color(d,e)},
$2$withDrive(d,e){return this.a.$2$withDrive(d,e)},
$2$1(d,e,f){return this.a.$2$1(d,e,f)},
$1$pathSegments(d){return this.a.$1$pathSegments(d)},
$2$processingState$updatePosition(d,e){return this.a.$2$processingState$updatePosition(d,e)},
$2$onDone(d,e){return this.a.$2$onDone(d,e)},
$2$onError(d,e){return this.a.$2$onError(d,e)},
$3$cancelOnError$onDone(d,e,f){return this.a.$3$cancelOnError$onDone(d,e,f)},
$1$loopMode(d){return this.a.$1$loopMode(d)},
$1$shuffleModeEnabled(d){return this.a.$1$shuffleModeEnabled(d)},
$2$force(d,e){return this.a.$2$force(d,e)},
$1$currentIndex(d){return this.a.$1$currentIndex(d)},
$2$padding$viewPadding(d,e){return this.a.$2$padding$viewPadding(d,e)},
$2$cabecalho(d,e){return this.a.$2$cabecalho(d,e)},
$5$pesoBase$tamanho(d,e,f,g,h){return this.a.$5$pesoBase$tamanho(d,e,f,g,h)},
$4$italico(d,e,f,g){return this.a.$4$italico(d,e,f,g)},
$4$destaque(d,e,f,g){return this.a.$4$destaque(d,e,f,g)},
$3$cancel$down$reason(d,e,f){return this.a.$3$cancel$down$reason(d,e,f)},
$1$move(d){return this.a.$1$move(d)},
$2$down$up(d,e){return this.a.$2$down$up(d,e)},
$1$down(d){return this.a.$1$down(d)},
$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i){return this.a.$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i)},
$2$tamanho(d,e){return this.a.$2$tamanho(d,e)},
$2$reversed(d,e){return this.a.$2$reversed(d,e)},
$2$reverse(d,e){return this.a.$2$reverse(d,e)},
$2$textDirection(d,e){return this.a.$2$textDirection(d,e)},
$1$iconColor(d){return this.a.$1$iconColor(d)},
$2$maxWidth$minWidth(d,e){return this.a.$2$maxWidth$minWidth(d,e)},
$2$maxHeight$minHeight(d,e){return this.a.$2$maxHeight$minHeight(d,e)},
$1$iconTheme(d){return this.a.$1$iconTheme(d)},
$1$side(d){return this.a.$1$side(d)},
$1$color(d){return this.a.$1$color(d)},
$4$borderRadius$circularity$eccentricity$side(d,e,f,g){return this.a.$4$borderRadius$circularity$eccentricity$side(d,e,f,g)},
$1$colorSpace(d){return this.a.$1$colorSpace(d)},
$5$alpha$blue$colorSpace$green$red(d,e,f,g,h){return this.a.$5$alpha$blue$colorSpace$green$red(d,e,f,g,h)},
$1$textTheme(d){return this.a.$1$textTheme(d)},
$2$minHeight$minWidth(d,e){return this.a.$2$minHeight$minWidth(d,e)},
$3$debugReport(d,e,f){return this.a.$3$debugReport(d,e,f)},
$2$color$size(d,e){return this.a.$2$color$size(d,e)},
$1$findFirstFocus(d){return this.a.$1$findFirstFocus(d)},
$1$task(d){return this.a.$1$task(d)},
$1$oldWidget(d){return this.a.$1$oldWidget(d)},
$1$selection(d){return this.a.$1$selection(d)},
$1$rect(d){return this.a.$1$rect(d)},
$4$curve$descendant$duration$rect(d,e,f,g){return this.a.$4$curve$descendant$duration$rect(d,e,f,g)},
$3$rect(d,e,f){return this.a.$3$rect(d,e,f)},
$2$cause$from(d,e){return this.a.$2$cause$from(d,e)},
$1$composing(d){return this.a.$1$composing(d)},
$2$ignoreCurrentFocus(d,e){return this.a.$2$ignoreCurrentFocus(d,e)},
$3$alignmentPolicy$forward(d,e,f){return this.a.$3$alignmentPolicy$forward(d,e,f)},
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){return this.a.$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h)},
$1$affinity(d){return this.a.$1$affinity(d)},
$3$context$style$withComposing(d,e,f){return this.a.$3$context$style$withComposing(d,e,f)},
$5$baseline$baselineOffset(d,e,f,g,h){return this.a.$5$baseline$baselineOffset(d,e,f,g,h)},
$2$above(d,e){return this.a.$2$above(d,e)},
$2$below(d,e){return this.a.$2$below(d,e)},
$1$bottom(d){return this.a.$1$bottom(d)},
$3$curve$duration$rect(d,e,f){return this.a.$3$curve$duration$rect(d,e,f)},
$2$affinity$extentOffset(d,e){return this.a.$2$affinity$extentOffset(d,e)},
$2$overscroll$scrollbars(d,e){return this.a.$2$overscroll$scrollbars(d,e)},
$1$isTextField(d){return this.a.$1$isTextField(d)},
$1$isMultiline(d){return this.a.$1$isMultiline(d)},
$1$isObscured(d){return this.a.$1$isObscured(d)},
$1$spellCheckService(d){return this.a.$1$spellCheckService(d)},
$2$composing$selection(d,e){return this.a.$2$composing$selection(d,e)},
$1$extentOffset(d){return this.a.$1$extentOffset(d)},
$1$boldText(d){return this.a.$1$boldText(d)},
$1$fontWeight(d){return this.a.$1$fontWeight(d)},
$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g){return this.a.$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g)},
$3$icone$onPressed$tooltip(d,e,f){return this.a.$3$icone$onPressed$tooltip(d,e,f)},
$1$maxScaleFactor(d){return this.a.$1$maxScaleFactor(d)},
$3$padding$viewInsets$viewPadding(d,e,f){return this.a.$3$padding$viewInsets$viewPadding(d,e,f)},
$1$isSlider(d){return this.a.$1$isSlider(d)},
$3$isDiscrete$parentBox$sliderTheme(d,e,f){return this.a.$3$isDiscrete$parentBox$sliderTheme(d,e,f)},
$1$maxWidth(d){return this.a.$1$maxWidth(d)},
$2$onTimeout(d,e){return this.a.$2$onTimeout(d,e)},
$2$test(d,e){return this.a.$2$test(d,e)},
$3$3$body$method$url(d,e,f,g,h,i){return this.a.$3$3$body$method$url(d,e,f,g,h,i)},
$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l){return this.a.$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l)},
$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k){return this.a.$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k)},
$1$app(d){return this.a.$1$app(d)},
$1$remoteConfigValues(d){return this.a.$1$remoteConfigValues(d)},
$3$boldText$disableAnimations$textScaler(d,e,f){return this.a.$3$boldText$disableAnimations$textScaler(d,e,f)},
$1$baseUrl(d){return this.a.$1$baseUrl(d)},
$3$context$exception$stack(d,e,f){return this.a.$3$context$exception$stack(d,e,f)},
$2$defaultColor(d,e){return this.a.$2$defaultColor(d,e)},
$2$child$context(d,e){return this.a.$2$child$context(d,e)},
$1$queryParameters(d){return this.a.$1$queryParameters(d)},
$1$url(d){return this.a.$1$url(d)},
$2$headers$method(d,e){return this.a.$2$headers$method(d,e)},
$1$height(d){return this.a.$1$height(d)},
$1$borderSide(d){return this.a.$1$borderSide(d)},
$36$alignLabelWithHint$border$constraints$contentPadding$counterStyle$disabledBorder$enabledBorder$errorBorder$errorMaxLines$errorStyle$fillColor$filled$floatingLabelAlignment$floatingLabelBehavior$floatingLabelStyle$focusColor$focusedBorder$focusedErrorBorder$helperMaxLines$helperStyle$hintFadeDuration$hintMaxLines$hintStyle$hoverColor$iconColor$isCollapsed$isDense$labelStyle$prefixIconColor$prefixIconConstraints$prefixStyle$suffixIconColor$suffixIconConstraints$suffixStyle$supportingTextPadding$visualDensity(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){return this.a.$36$alignLabelWithHint$border$constraints$contentPadding$counterStyle$disabledBorder$enabledBorder$errorBorder$errorMaxLines$errorStyle$fillColor$filled$floatingLabelAlignment$floatingLabelBehavior$floatingLabelStyle$focusColor$focusedBorder$focusedErrorBorder$helperMaxLines$helperStyle$hintFadeDuration$hintMaxLines$hintStyle$hoverColor$iconColor$isCollapsed$isDense$labelStyle$prefixIconColor$prefixIconConstraints$prefixStyle$suffixIconColor$suffixIconConstraints$suffixStyle$supportingTextPadding$visualDensity(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5)},
$2$enabled$hintMaxLines(d,e){return this.a.$2$enabled$hintMaxLines(d,e)},
$4$counterStyle$counterText$errorText$semanticCounterText(d,e,f,g){return this.a.$4$counterStyle$counterText$errorText$semanticCounterText(d,e,f,g)},
$2$counterText$semanticCounterText(d,e){return this.a.$2$counterText$semanticCounterText(d,e)},
$3$1$headers(d,e,f,g){return this.a.$3$1$headers(d,e,f,g)},
$3$2$headers$url(d,e,f,g,h){return this.a.$3$2$headers$url(d,e,f,g,h)},
$2$exception$stack(d,e){return this.a.$2$exception$stack(d,e)},
$2$getTargetSize(d,e){return this.a.$2$getTargetSize(d,e)},
$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g){return this.a.$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g)},
$4$initialIndex$initialPosition$preload(d,e,f,g){return this.a.$4$initialIndex$initialPosition$preload(d,e,f,g)},
$2$ascending(d,e){return this.a.$2$ascending(d,e)},
$3$2$count$method(d,e,f,g,h){return this.a.$3$2$count$method(d,e,f,g,h)},
$3$2$headers$maybeSingle(d,e,f,g,h){return this.a.$3$2$headers$maybeSingle(d,e,f,g,h)},
$3$2$method$url(d,e,f,g,h){return this.a.$3$2$method$url(d,e,f,g,h)},
$1$textScaler(d){return this.a.$1$textScaler(d)},
$1$scrollbars(d){return this.a.$1$scrollbars(d)},
$2$value(d,e){return this.a.$2$value(d,e)},
$1$details(d){return this.a.$1$details(d)},
$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n)},
$1$context(d){return this.a.$1$context(d)},
$2$color$fontSize(d,e){return this.a.$2$color$fontSize(d,e)},
$1$withDelay(d){return this.a.$1$withDelay(d)},
$1$selectable(d){return this.a.$1$selectable(d)},
$1$inherit(d){return this.a.$1$inherit(d)},
$2$initialRestore(d,e){return this.a.$2$initialRestore(d,e)},
$1$hasImplicitScrolling(d){return this.a.$1$hasImplicitScrolling(d)},
$4$axis$rect(d,e,f,g){return this.a.$4$axis$rect(d,e,f,g)},
$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j){return this.a.$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j)},
$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$1$floatingActionButtonScale(d){return this.a.$1$floatingActionButtonScale(d)},
$1$removeBottom(d){return this.a.$1$removeBottom(d)},
$3$foregroundColor$iconSize$overlayColor(d,e,f){return this.a.$3$foregroundColor$iconSize$overlayColor(d,e,f)},
$2$body(d,e){return this.a.$2$body(d,e)},
$6$aoEnviar$autofill$controller$hint$icone$teclado(d,e,f,g,h,i){return this.a.$6$aoEnviar$autofill$controller$hint$icone$teclado(d,e,f,g,h,i)},
$8$aoEnviar$autofill$controller$hint$icone$maxLength$somenteNumeros$teclado(d,e,f,g,h,i,j,k){return this.a.$8$aoEnviar$autofill$controller$hint$icone$maxLength$somenteNumeros$teclado(d,e,f,g,h,i,j,k)},
$6$autofill$controller$hint$icone$obscure$sufixo(d,e,f,g,h,i){return this.a.$6$autofill$controller$hint$icone$obscure$sufixo(d,e,f,g,h,i)},
$6$aoEnviar$autofill$controller$hint$icone$obscure(d,e,f,g,h,i){return this.a.$6$aoEnviar$autofill$controller$hint$icone$obscure(d,e,f,g,h,i)},
$5$autofill$controller$hint$icone$teclado(d,e,f,g,h){return this.a.$5$autofill$controller$hint$icone$teclado(d,e,f,g,h)},
$7$aoEnviar$autofill$controller$hint$icone$obscure$sufixo(d,e,f,g,h,i,j){return this.a.$7$aoEnviar$autofill$controller$hint$icone$obscure$sufixo(d,e,f,g,h,i,j)},
$2$headers(d,e){return this.a.$2$headers(d,e)},
$3$body$headers(d,e,f){return this.a.$3$body$headers(d,e,f)},
$2$signOutReason(d,e){return this.a.$2$signOutReason(d,e)},
$1$compacto(d){return this.a.$1$compacto(d)},
$1$foregroundColor(d){return this.a.$1$foregroundColor(d)},
$4$backgroundColor$color$fontSize$fontStyle(d,e,f,g){return this.a.$4$backgroundColor$color$fontSize$fontStyle(d,e,f,g)},
$2$localeId$options(d,e){return this.a.$2$localeId$options(d,e)},
$2$debugLogging$options(d,e){return this.a.$2$debugLogging$options(d,e)},
$3$color$defaultColor$disabledColor(d,e,f){return this.a.$3$color$defaultColor$disabledColor(d,e,f)},
$3$backgroundColor$color$defaultColor(d,e,f){return this.a.$3$backgroundColor$color$defaultColor(d,e,f)},
$3$color$defaultColor$selectedColor(d,e,f){return this.a.$3$color$defaultColor$selectedColor(d,e,f)},
$10$borderRadius$color$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m){return this.a.$10$borderRadius$color$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m)},
$2$onConflict(d,e){return this.a.$2$onConflict(d,e)},
$2$anotacao$tags(d,e){return this.a.$2$anotacao$tags(d,e)},
$2$newRoute$oldRoute(d,e){return this.a.$2$newRoute$oldRoute(d,e)},
$1$5(d,e,f,g,h,i){return this.a.$1$5(d,e,f,g,h,i)},
$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g){return this.a.$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g)},
$2$isClosing(d,e){return this.a.$2$isClosing(d,e)},
$1$reversed(d){return this.a.$1$reversed(d)},
$2$imperativeRemoval(d,e){return this.a.$2$imperativeRemoval(d,e)},
$2$viewInsets$viewPadding(d,e){return this.a.$2$viewInsets$viewPadding(d,e)},
$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j)},
$4$opcoes$selecionados$titulo$unica(d,e,f,g){return this.a.$4$opcoes$selecionados$titulo$unica(d,e,f,g)},
$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i){return this.a.$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i)},
$3$area$materia$segmento(d,e,f){return this.a.$3$area$materia$segmento(d,e,f)},
$1$materia(d){return this.a.$1$materia(d)},
$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i){return this.a.$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i)},
$1$aoAtualizar(d){return this.a.$1$aoAtualizar(d)},
$2$rotulo(d,e){return this.a.$2$rotulo(d,e)},
$6(d,e,f,g,h,i){return this.a.$6(d,e,f,g,h,i)},
$3$error$errorText$hintText(d,e,f){return this.a.$3$error$errorText$hintText(d,e,f)},
$3$enabled$suffixIcon$suffixIconConstraints(d,e,f){return this.a.$3$enabled$suffixIcon$suffixIconConstraints(d,e,f)},
$1$fillColor(d){return this.a.$1$fillColor(d)},
$4$overscroll$physics$platform$scrollbars(d,e,f,g){return this.a.$4$overscroll$physics$platform$scrollbars(d,e,f,g)},
$1$acertou(d){return this.a.$1$acertou(d)},
$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j)},
$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k){return this.a.$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k)},
$3$backgroundColor$foregroundColor$overlayColor(d,e,f){return this.a.$3$backgroundColor$foregroundColor$overlayColor(d,e,f)},
$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h){return this.a.$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h)},
$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g){return this.a.$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g)},
$4$cor(d,e,f,g){return this.a.$4$cor(d,e,f,g)},
$3$body$headers$method(d,e,f){return this.a.$3$body$headers$method(d,e,f)},
$1$borderRadius(d){return this.a.$1$borderRadius(d)},
$1$hour(d){return this.a.$1$hour(d)},
$2$color$height(d,e){return this.a.$2$color$height(d,e)},
$2$fillColor$hintText(d,e){return this.a.$2$fillColor$hintText(d,e)},
$1$errorText(d){return this.a.$1$errorText(d)},
$1$minute(d){return this.a.$1$minute(d)},
$6$animation$controller$max$min$target$tween(d,e,f,g,h,i){return this.a.$6$animation$controller$max$min$target$tween(d,e,f,g,h,i)},
$2$orElse(d,e){return this.a.$2$orElse(d,e)},
$3$composing$selection$text(d,e,f){return this.a.$3$composing$selection$text(d,e,f)},
$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n)},
$1$isTakingPicture(d){return this.a.$1$isTakingPicture(d)},
$2$imageFormatGroup(d,e){return this.a.$2$imageFormatGroup(d,e)},
$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j){return this.a.$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j)},
$1$errorDescription(d){return this.a.$1$errorDescription(d)},
$1$deviceOrientation(d){return this.a.$1$deviceOrientation(d)},
$4$color$fontFamily$fontSize$fontWeight(d,e,f,g){return this.a.$4$color$fontFamily$fontSize$fontWeight(d,e,f,g)},
$2$fontSize$fontWeight(d,e){return this.a.$2$fontSize$fontWeight(d,e)},
$3$color$fontSize$fontWeight(d,e,f){return this.a.$3$color$fontSize$fontWeight(d,e,f)},
$1$fontStyle(d){return this.a.$1$fontStyle(d)},
$2$color$decoration(d,e){return this.a.$2$color$decoration(d,e)},
$1$decoration(d){return this.a.$1$decoration(d)},
$5$backgroundColor$color$fontFamily$fontSize$fontWeight(d,e,f,g,h){return this.a.$5$backgroundColor$color$fontFamily$fontSize$fontWeight(d,e,f,g,h)},
$5$dificuldade$flashcards$quantidade$questoes$tema(d,e,f,g,h){return this.a.$5$dificuldade$flashcards$quantidade$questoes$tema(d,e,f,g,h)},
$3$1$count(d,e,f,g){return this.a.$3$1$count(d,e,f,g)},
$4$metodo$ocorridoEm$plano(d,e,f,g){return this.a.$4$metodo$ocorridoEm$plano(d,e,f,g)},
$1$2$params(d,e,f){return this.a.$1$2$params(d,e,f)},
$5$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h){return this.a.$5$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h)},
$6$autofill$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h,i){return this.a.$6$autofill$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h,i)},
$5$autofill$controller$maiusculas$placeholder$rotulo(d,e,f,g,h){return this.a.$5$autofill$controller$maiusculas$placeholder$rotulo(d,e,f,g,h)},
$7$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado(d,e,f,g,h,i,j){return this.a.$7$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado(d,e,f,g,h,i,j)},
$3$controller$placeholder$rotulo(d,e,f){return this.a.$3$controller$placeholder$rotulo(d,e,f)},
$3$colunas$construir$total(d,e,f){return this.a.$3$colunas$construir$total(d,e,f)},
$5$rotulo(d,e,f,g,h){return this.a.$5$rotulo(d,e,f,g,h)},
$5$maoDireitaX$maoDireitaY(d,e,f,g,h){return this.a.$5$maoDireitaX$maoDireitaY(d,e,f,g,h)},
$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i){return this.a.$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i)},
$4$partido(d,e,f,g){return this.a.$4$partido(d,e,f,g)},
$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i){return this.a.$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i)},
$5$borda(d,e,f,g,h){return this.a.$5$borda(d,e,f,g,h)},
$6$cor$sentada$triste(d,e,f,g,h,i){return this.a.$6$cor$sentada$triste(d,e,f,g,h,i)},
$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l){return this.a.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l)},
$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k){return this.a.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k)},
$6$cor$largura(d,e,f,g,h,i){return this.a.$6$cor$largura(d,e,f,g,h,i)},
$1$loadError(d){return this.a.$1$loadError(d)},
$1$videoId(d){return this.a.$1$videoId(d)},
$1$isFullScreen(d){return this.a.$1$isFullScreen(d)},
$1$isReady(d){return this.a.$1$isReady(d)},
$3$author$title$videoId(d,e,f){return this.a.$3$author$title$videoId(d,e,f)},
$1$duration(d){return this.a.$1$duration(d)},
$5$error$isAutoplayBlocked$metaData$playbackRate$playerState(d,e,f,g,h){return this.a.$5$error$isAutoplayBlocked$metaData$playbackRate$playerState(d,e,f,g,h)},
$1$playbackRate(d){return this.a.$1$playbackRate(d)},
$1$playbackQuality(d){return this.a.$1$playbackQuality(d)},
$1$error(d){return this.a.$1$error(d)},
$1$isAutoplayBlocked(d){return this.a.$1$isAutoplayBlocked(d)},
$3$isMuted$metaData$volume(d,e,f){return this.a.$3$isMuted$metaData$volume(d,e,f)},
$3$callOptions$name$parameters(d,e,f){return this.a.$3$callOptions$name$parameters(d,e,f)},
$2$app$webOptions(d,e){return this.a.$2$app$webOptions(d,e)},
$2$backgroundColor$foregroundColor(d,e){return this.a.$2$backgroundColor$foregroundColor(d,e)},
$1$gestureSettings(d){return this.a.$1$gestureSettings(d)},
$1$locationSettings(d){return this.a.$1$locationSettings(d)},
$1$minhaNota(d){return this.a.$1$minhaNota(d)},
$1$progresso(d){return this.a.$1$progresso(d)},
$1$episodio(d){return this.a.$1$episodio(d)},
$1$temporada(d){return this.a.$1$temporada(d)},
$2$progresso$status(d,e){return this.a.$2$progresso$status(d,e)},
$2$preload(d,e){return this.a.$2$preload(d,e)},
$2$fontSize$height(d,e){return this.a.$2$fontSize$height(d,e)},
$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j){return this.a.$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j)},
$2$color$fontWeight(d,e){return this.a.$2$color$fontWeight(d,e)},
$3$color$fontSize$fontStyle(d,e,f){return this.a.$3$color$fontSize$fontStyle(d,e,f)},
$3$backgroundColor$color$shadows(d,e,f){return this.a.$3$backgroundColor$color$shadows(d,e,f)},
$3$backgroundColor$fontFamily$fontSize(d,e,f){return this.a.$3$backgroundColor$fontFamily$fontSize(d,e,f)},
$3$fontSize$fontWeight$height(d,e,f){return this.a.$3$fontSize$fontWeight$height(d,e,f)},
$1$textoCompleto(d){return this.a.$1$textoCompleto(d)},
$5$cor$fundo$onTap$rotulo(d,e,f,g,h){return this.a.$5$cor$fundo$onTap$rotulo(d,e,f,g,h)},
$3$onTap$rotulo(d,e,f){return this.a.$3$onTap$rotulo(d,e,f)},
$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h){return this.a.$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h)},
$3$isVisible(d,e,f){return this.a.$3$isVisible(d,e,f)},
$1$offset(d){return this.a.$1$offset(d)},
$2$offset$textGranularity(d,e){return this.a.$2$offset$textGranularity(d,e)},
$2$continuous$offset(d,e){return this.a.$2$continuous$offset(d,e)},
$3$color$decoration$fontWeight(d,e,f){return this.a.$3$color$decoration$fontWeight(d,e,f)},
$1$admin(d){return this.a.$1$admin(d)},
$4$callback$event$schema$table(d,e,f,g){return this.a.$4$callback$event$schema$table(d,e,f,g)},
$5$corIcone$estrela(d,e,f,g,h){return this.a.$5$corIcone$estrela(d,e,f,g,h)},
$5$corIcone$subtitulo(d,e,f,g,h){return this.a.$5$corIcone$subtitulo(d,e,f,g,h)},
$4$perigo(d,e,f,g){return this.a.$4$perigo(d,e,f,g)},
$2$result(d,e){return this.a.$2$result(d,e)},
$6$compacto$cor$icone$tipo$titulo$valor(d,e,f,g,h,i){return this.a.$6$compacto$cor$icone$tipo$titulo$valor(d,e,f,g,h,i)},
$3$cards$chave$titulo(d,e,f){return this.a.$3$cards$chave$titulo(d,e,f)},
$5$abrir(d,e,f,g,h){return this.a.$5$abrir(d,e,f,g,h)},
$6$abrir$oculta(d,e,f,g,h,i){return this.a.$6$abrir$oculta(d,e,f,g,h,i)},
$6$dinamica$oculta(d,e,f,g,h,i){return this.a.$6$dinamica$oculta(d,e,f,g,h,i)},
$7$dinamica$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$dinamica$oculta$seguro(d,e,f,g,h,i,j)},
$6$abrir$seguro(d,e,f,g,h,i){return this.a.$6$abrir$seguro(d,e,f,g,h,i)},
$7$obs$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$obs$oculta$seguro(d,e,f,g,h,i,j)},
$7$abrir$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$abrir$oculta$seguro(d,e,f,g,h,i,j)},
$5$dinamica(d,e,f,g,h){return this.a.$5$dinamica(d,e,f,g,h)},
$6$dinamica$seguro(d,e,f,g,h,i){return this.a.$6$dinamica$seguro(d,e,f,g,h,i)},
$8$abrir$obs$oculta$seguro(d,e,f,g,h,i,j,k){return this.a.$8$abrir$obs$oculta$seguro(d,e,f,g,h,i,j,k)},
$6$obs$oculta(d,e,f,g,h,i){return this.a.$6$obs$oculta(d,e,f,g,h,i)},
$2$cancelOnError(d,e){return this.a.$2$cancelOnError(d,e)},
$4$filtros$limite$select(d,e,f,g){return this.a.$4$filtros$limite$select(d,e,f,g)},
$4$ordem$paginar$select(d,e,f,g){return this.a.$4$ordem$paginar$select(d,e,f,g)},
$5$filtros$limite$ordem$select(d,e,f,g,h){return this.a.$5$filtros$limite$ordem$select(d,e,f,g,h)},
$5$filtros$ordem$paginar$select(d,e,f,g,h){return this.a.$5$filtros$ordem$paginar$select(d,e,f,g,h)},
$1$timezone(d){return this.a.$1$timezone(d)},
$1$failureAlerts(d){return this.a.$1$failureAlerts(d)},
$1$horusEnabled(d){return this.a.$1$horusEnabled(d)},
$1$pushEnabled(d){return this.a.$1$pushEnabled(d)},
$1$defaultTime(d){return this.a.$1$defaultTime(d)},
$1$ativo(d){return this.a.$1$ativo(d)},
$1$id(d){return this.a.$1$id(d)},
$1$mensagemTipo(d){return this.a.$1$mensagemTipo(d)},
$1$dias(d){return this.a.$1$dias(d)},
$1$horario(d){return this.a.$1$horario(d)},
$5$autofocus$focusNode$mouseCursor$painter$size(d,e,f,g,h){return this.a.$5$autofocus$focusNode$mouseCursor$painter$size(d,e,f,g,h)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.a.$5$campoEq$ordem$valorEq(d,e,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.a.$4$ascendente$ordem(d,e,f,g)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.a.$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i)},
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){return this.a.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k)},
$7(d,e,f,g,h,i,j){return this.a.$7(d,e,f,g,h,i,j)},
$1$2$timeout(d,e,f){return this.a.$1$2$timeout(d,e,f)},
$3$newLineEnd(d,e,f){return this.a.$3$newLineEnd(d,e,f)},
$5$isNewLine(d,e,f,g,h){return this.a.$5$isNewLine(d,e,f,g,h)},
$5$isSpace(d,e,f,g,h){return this.a.$5$isSpace(d,e,f,g,h)},
$1$isNeeded(d){return this.a.$1$isNeeded(d)},
$12$annotationRenderingMode$backgroundColor$cancellationToken$flags$fullHeight$fullWidth$height$priority$rotationOverride$width$x$y(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$annotationRenderingMode$backgroundColor$cancellationToken$flags$fullHeight$fullWidth$height$priority$rotationOverride$width$x$y(d,e,f,g,h,i,j,k,l,m,n,o)},
$2$allowOverBudget(d,e){return this.a.$2$allowOverBudget(d,e)},
$3$margin(d,e,f){return this.a.$3$margin(d,e,f)},
$2$viewSize(d,e){return this.a.$2$viewSize(d,e)},
$9$firstAttemptByEmptyPassword$headers$passwordProvider$preferRangeAccess$progressCallback$timeout$useProgressiveLoading$withCredentials(d,e,f,g,h,i,j,k,l){return this.a.$9$firstAttemptByEmptyPassword$headers$passwordProvider$preferRangeAccess$progressCallback$timeout$useProgressiveLoading$withCredentials(d,e,f,g,h,i,j,k,l)},
$4$firstAttemptByEmptyPassword$passwordProvider$useProgressiveLoading(d,e,f,g){return this.a.$4$firstAttemptByEmptyPassword$passwordProvider$useProgressiveLoading(d,e,f,g)},
$3$data$onPageLoadProgress$startPageNumber(d,e,f){return this.a.$3$data$onPageLoadProgress$startPageNumber(d,e,f)},
$1$notify(d){return this.a.$1$notify(d)},
$1$keepPending(d){return this.a.$1$keepPending(d)},
$2$startPageNumber(d,e){return this.a.$2$startPageNumber(d,e)},
$4$artigos(d,e,f,g){return this.a.$4$artigos(d,e,f,g)},
$3$rotulo(d,e,f){return this.a.$3$rotulo(d,e,f)},
$1$border(d){return this.a.$1$border(d)},
$1$enabled(d){return this.a.$1$enabled(d)},
$4$daysOfWeek$preset$timeOfDay$title(d,e,f,g){return this.a.$4$daysOfWeek$preset$timeOfDay$title(d,e,f,g)},
$2$contentPadding$counterText(d,e){return this.a.$2$contentPadding$counterText(d,e)},
$1$counterText(d){return this.a.$1$counterText(d)},
$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i){return this.a.$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
$2$request(d,e){return this.a.$2$request(d,e)},
$4$body$id$notificationDetails$title(d,e,f,g){return this.a.$4$body$id$notificationDetails$title(d,e,f,g)},
$1$2$retryIf(d,e,f){return this.a.$1$2$retryIf(d,e,f)},
$4$ativa$icone$secundaria(d,e,f,g){return this.a.$4$ativa$icone$secundaria(d,e,f,g)},
$4$ativo$email$id$preferencias(d,e,f,g){return this.a.$4$ativo$email$id$preferencias(d,e,f,g)},
$1$leisMonitoradas(d){return this.a.$1$leisMonitoradas(d)},
$1$radarLegislativo(d){return this.a.$1$radarLegislativo(d)},
$1$leisDoDia(d){return this.a.$1$leisDoDia(d)},
$1$noticias(d){return this.a.$1$noticias(d)},
$1$serverClientId(d){return this.a.$1$serverClientId(d)},
$1$scopeHint(d){return this.a.$1$scopeHint(d)},
$1$modo(d){return this.a.$1$modo(d)},
$7$aoTocar$borda$corIcone$fundo$icone$rotulo$tamanho(d,e,f,g,h,i,j){return this.a.$7$aoTocar$borda$corIcone$fundo$icone$rotulo$tamanho(d,e,f,g,h,i,j)},
$2$modo$perguntaInicial(d,e){return this.a.$2$modo$perguntaInicial(d,e)},
$2$modo$selecao(d,e){return this.a.$2$modo$selecao(d,e)},
$2$dica$icone(d,e){return this.a.$2$dica$icone(d,e)},
$3$altura$dica$prefixo(d,e,f){return this.a.$3$altura$dica$prefixo(d,e,f)},
$4$cinza$negrito$tamanho(d,e,f,g){return this.a.$4$cinza$negrito$tamanho(d,e,f,g)},
$3$cinza$tamanho(d,e,f){return this.a.$3$cinza$tamanho(d,e,f)},
$5$aoTocar$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h){return this.a.$5$aoTocar$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h)},
$3$aoTocar$icone$rotulo(d,e,f){return this.a.$3$aoTocar$icone$rotulo(d,e,f)},
$3$aoTocar$icone$texto(d,e,f){return this.a.$3$aoTocar$icone$texto(d,e,f)},
$7$aoTocar$corIcone$fundo$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h,i,j){return this.a.$7$aoTocar$corIcone$fundo$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h,i,j)},
$1$flashMode(d){return this.a.$1$flashMode(d)},
$2$bodyColor$displayColor(d,e){return this.a.$2$bodyColor$displayColor(d,e)},
$3$brightness$cardTheme$textTheme(d,e,f){return this.a.$3$brightness$cardTheme$textTheme(d,e,f)},
$4$occurrence(d,e,f,g){return this.a.$4$occurrence(d,e,f,g)},
$5$edgeKey$occurrence$parent$refFields(d,e,f,g,h){return this.a.$5$edgeKey$occurrence$parent$refFields(d,e,f,g,h)},
$6$componentModel$edgeKey$occurrence$parent$refFields(d,e,f,g,h,i){return this.a.$6$componentModel$edgeKey$occurrence$parent$refFields(d,e,f,g,h,i)},
$4$index(d,e,f,g){return this.a.$4$index(d,e,f,g)},
$3$keepFailed(d,e,f){return this.a.$3$keepFailed(d,e,f)},
$3$keepPending(d,e,f){return this.a.$3$keepPending(d,e,f)},
$4$keepFailed$unescapeKeys(d,e,f,g){return this.a.$4$keepFailed$unescapeKeys(d,e,f,g)},
$3$reportTopLevelAgentError(d,e,f){return this.a.$3$reportTopLevelAgentError(d,e,f)},
$2$isReadSchema(d,e){return this.a.$2$isReadSchema(d,e)},
$2$isRootOfResource(d,e){return this.a.$2$isRootOfResource(d,e)},
$1$fragment(d){return this.a.$1$fragment(d)},
$2$instrucaoSistema$pedido(d,e){return this.a.$2$instrucaoSistema$pedido(d,e)},
$4$providerAndroid$providerApple$providerWeb$providerWindows(d,e,f,g){return this.a.$4$providerAndroid$providerApple$providerWeb$providerWindows(d,e,f,g)},
$1$healable(d){return this.a.$1$healable(d)},
$2$functionCallId$surfaceId(d,e){return this.a.$2$functionCallId$surfaceId(d,e)},
$2$error(d,e){return this.a.$2$error(d,e)},
$1$surfaceId(d){return this.a.$1$surfaceId(d)},
$7$componentId$home$homeIsDefault$resolve$version$where(d,e,f,g,h,i,j){return this.a.$7$componentId$home$homeIsDefault$resolve$version$where(d,e,f,g,h,i,j)},
$3$errors$path$surfaceId(d,e,f){return this.a.$3$errors$path$surfaceId(d,e,f)},
$4$inDataValue(d,e,f,g){return this.a.$4$inDataValue(d,e,f,g)},
$4$errors$functionCallId$path$surfaceId(d,e,f,g){return this.a.$4$errors$functionCallId$path$surfaceId(d,e,f,g)},
$1$catalog(d){return this.a.$1$catalog(d)},
$5$acao$rotuloAcao(d,e,f,g,h){return this.a.$5$acao$rotuloAcao(d,e,f,g,h)},
$5$aoTocar$borda$fundo$icone$rotulo(d,e,f,g,h){return this.a.$5$aoTocar$borda$fundo$icone$rotulo(d,e,f,g,h)},
$2$indice(d,e){return this.a.$2$indice(d,e)},
$6$chave$cor$descricao$icone$itens$titulo(d,e,f,g,h,i){return this.a.$6$chave$cor$descricao$icone$itens$titulo(d,e,f,g,h,i)},
$6$chave$cor$descricao$icone$textoVazio$titulo(d,e,f,g,h,i){return this.a.$6$chave$cor$descricao$icone$textoVazio$titulo(d,e,f,g,h,i)},
$3$ascending$nullsFirst(d,e,f){return this.a.$3$ascending$nullsFirst(d,e,f)},
$2$subtitulo(d,e){return this.a.$2$subtitulo(d,e)},
$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h){return this.a.$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h)},
$2$icone(d,e){return this.a.$2$icone(d,e)},
$3$icone$subtitulo(d,e,f){return this.a.$3$icone$subtitulo(d,e,f)},
$3$acao$subtitulo(d,e,f){return this.a.$3$acao$subtitulo(d,e,f)},
$2$acao(d,e){return this.a.$2$acao(d,e)},
$4$chave$icone$onTap$rotulo(d,e,f,g){return this.a.$4$chave$icone$onTap$rotulo(d,e,f,g)},
$4$contextoExtra$item$kind$sub(d,e,f,g){return this.a.$4$contextoExtra$item$kind$sub(d,e,f,g)},
$5$categoria$contexto$itemKey$itemLabel$tipo(d,e,f,g,h){return this.a.$5$categoria$contexto$itemKey$itemLabel$tipo(d,e,f,g,h)},
$5$artigo$item$label$subtema(d,e,f,g,h){return this.a.$5$artigo$item$label$subtema(d,e,f,g,h)},
$4$item$kind$sub$temaPai(d,e,f,g){return this.a.$4$item$kind$sub$temaPai(d,e,f,g)},
$5$item$label$subtema$tema(d,e,f,g,h){return this.a.$5$item$label$subtema$tema(d,e,f,g,h)},
$4$item$label$tema(d,e,f,g){return this.a.$4$item$label$tema(d,e,f,g)},
$3$item$label(d,e,f){return this.a.$3$item$label(d,e,f)},
$2$color$fontFamily(d,e){return this.a.$2$color$fontFamily(d,e)},
$2$color$fontStyle(d,e){return this.a.$2$color$fontStyle(d,e)},
$4$area$id$subtema$tema(d,e,f,g){return this.a.$4$area$id$subtema$tema(d,e,f,g)},
$4$cabecalho$corTexto$fundo(d,e,f,g){return this.a.$4$cabecalho$corTexto$fundo(d,e,f,g)},
$3$cabecalho$fundo(d,e,f){return this.a.$3$cabecalho$fundo(d,e,f)},
$2$fundo(d,e){return this.a.$2$fundo(d,e)},
$4$numerado(d,e,f,g){return this.a.$4$numerado(d,e,f,g)},
$2$aceso(d,e){return this.a.$2$aceso(d,e)},
$2$decisao(d,e){return this.a.$2$decisao(d,e)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.a.$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i)},
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){return this.a.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j)},
$2$aberturas$ultimoAcesso(d,e){return this.a.$2$aberturas$ultimoAcesso(d,e)},
$2$etapasFeitas$ultimoAcesso(d,e){return this.a.$2$etapasFeitas$ultimoAcesso(d,e)},
$1$favorito(d){return this.a.$1$favorito(d)},
$2$etapasFeitas$favorito(d,e){return this.a.$2$etapasFeitas$favorito(d,e)},
$1$prova(d){return this.a.$1$prova(d)},
$3$bloco$fim$inicio(d,e,f){return this.a.$3$bloco$fim$inicio(d,e,f)},
$1$texto(d){return this.a.$1$texto(d)},
$4$limparEpigrafe$numero$ordem$texto(d,e,f,g){return this.a.$4$limparEpigrafe$numero$ordem$texto(d,e,f,g)},
$2$feitas$leiAtual(d,e){return this.a.$2$feitas$leiAtual(d,e)},
$1$erros(d){return this.a.$1$erros(d)},
$2$progressoLei$totalLei(d,e){return this.a.$2$progressoLei$totalLei(d,e)},
$2$artigoAtual$progressoLei(d,e){return this.a.$2$artigoAtual$progressoLei(d,e)},
$1$existentes(d){return this.a.$1$existentes(d)},
$1$modoAtual(d){return this.a.$1$modoAtual(d)},
$1$gerados(d){return this.a.$1$gerados(d)},
$2$feitas$rodando(d,e){return this.a.$2$feitas$rodando(d,e)},
$1$logs(d){return this.a.$1$logs(d)},
$1$rodando(d){return this.a.$1$rodando(d)},
$4$descricao$onTap$selecionada$titulo(d,e,f,g){return this.a.$4$descricao$onTap$selecionada$titulo(d,e,f,g)},
$5$codigo$detalhe$periodo$preco$titulo(d,e,f,g,h){return this.a.$5$codigo$detalhe$periodo$preco$titulo(d,e,f,g,h)},
$1$letterSpacing(d){return this.a.$1$letterSpacing(d)},
$3$decoration$decorationColor$decorationThickness(d,e,f){return this.a.$3$decoration$decorationColor$decorationThickness(d,e,f)},
$1$backgroundColor(d){return this.a.$1$backgroundColor(d)},
$2$color$shadows(d,e){return this.a.$2$color$shadows(d,e)},
$3$quantidade(d,e,f){return this.a.$3$quantidade(d,e,f)},
$6$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i){return this.a.$6$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i)},
$7$chave$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i,j){return this.a.$7$chave$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i,j)},
$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j){return this.a.$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j)},
$2$posicaoInicial(d,e){return this.a.$2$posicaoInicial(d,e)},
$1$animado(d){return this.a.$1$animado(d)},
$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i){return this.a.$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i)},
$4$heroTagCapa(d,e,f,g){return this.a.$4$heroTagCapa(d,e,f,g)},
$4$disableAnimations$padding$size$viewPadding(d,e,f,g){return this.a.$4$disableAnimations$padding$size$viewPadding(d,e,f,g)},
$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j){return this.a.$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j)},
$2$heroTagCapa(d,e){return this.a.$2$heroTagCapa(d,e)},
$2$mostrarDisciplina(d,e){return this.a.$2$mostrarDisciplina(d,e)},
$1$includeChildren(d){return this.a.$1$includeChildren(d)},
$1$pkceAsyncStorage(d){return this.a.$1$pkceAsyncStorage(d)},
$1$localStorage(d){return this.a.$1$localStorage(d)},
$3$broadcast$session(d,e,f){return this.a.$3$broadcast$session(d,e,f)},
$3$eTag$relativePath$validTill(d,e,f){return this.a.$3$eTag$relativePath$validTill(d,e,f)},
$1$length(d){return this.a.$1$length(d)},
$1$tailVisitor(d){return this.a.$1$tailVisitor(d)},
$2$createChild$followTailLink(d,e){return this.a.$2$createChild$followTailLink(d,e)},
$1$recursive(d){return this.a.$1$recursive(d)},
$1$extras(d){return this.a.$1$extras(d)},
$1$processingState(d){return this.a.$1$processingState(d)},
$1$disposing(d){return this.a.$1$disposing(d)},
$1$onlyDirtyChildren(d){return this.a.$1$onlyDirtyChildren(d)},
$1$usedSemanticsIds(d){return this.a.$1$usedSemanticsIds(d)},
$1$config(d){return this.a.$1$config(d)},
$2$descendant$rect(d,e){return this.a.$2$descendant$rect(d,e)},
$1$isRequired(d){return this.a.$1$isRequired(d)},
$1$isKeyboardKey(d){return this.a.$1$isKeyboardKey(d)},
$1$3$onlyFirst(d,e,f,g){return this.a.$1$3$onlyFirst(d,e,f,g)},
$1$oldLayer(d){return this.a.$1$oldLayer(d)},
$1$strokeAlign(d){return this.a.$1$strokeAlign(d)},
$5$borderRadius$shape$textDirection(d,e,f,g,h){return this.a.$5$borderRadius$shape$textDirection(d,e,f,g,h)},
$6$blend$blendMode(d,e,f,g,h,i){return this.a.$6$blend$blendMode(d,e,f,g,h,i)},
$4$textDirection(d,e,f,g){return this.a.$4$textDirection(d,e,f,g)},
$1$maximum(d){return this.a.$1$maximum(d)},
$4$isDiscrete$offset$parentBox$sliderTheme(d,e,f,g){return this.a.$4$isDiscrete$offset$parentBox$sliderTheme(d,e,f,g)},
$1$trackGap(d){return this.a.$1$trackGap(d)},
$10$enableAnimation$isDiscrete$isEnabled$parentBox$secondaryOffset$sliderTheme$textDirection$thumbCenter(d,e,f,g,h,i,j,k,l,m){return this.a.$10$enableAnimation$isDiscrete$isEnabled$parentBox$secondaryOffset$sliderTheme$textDirection$thumbCenter(d,e,f,g,h,i,j,k,l,m)},
$1$thumbSize(d){return this.a.$1$thumbSize(d)},
$12$activationAnimation$enableAnimation$isDiscrete$labelPainter$parentBox$sizeWithOverflow$sliderTheme$textDirection$textScaleFactor$value(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$activationAnimation$enableAnimation$isDiscrete$labelPainter$parentBox$sizeWithOverflow$sliderTheme$textDirection$textScaleFactor$value(d,e,f,g,h,i,j,k,l,m,n,o)},
$5$olhosFechados(d,e,f,g,h){return this.a.$5$olhosFechados(d,e,f,g,h)},
$5$barba(d,e,f,g,h){return this.a.$5$barba(d,e,f,g,h)},
$6$escalaX$frente$verso(d,e,f,g,h,i){return this.a.$6$escalaX$frente$verso(d,e,f,g,h,i)},
$2$radius(d,e){return this.a.$2$radius(d,e)},
$2$fechar(d,e){return this.a.$2$fechar(d,e)},
$3$fechar(d,e,f){return this.a.$3$fechar(d,e,f)},
$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i){return this.a.$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i)},
$3$color$endFraction$startFraction(d,e,f){return this.a.$3$color$endFraction$startFraction(d,e,f)},
$6$oldLayer(d,e,f,g,h,i){return this.a.$6$oldLayer(d,e,f,g,h,i)},
$2$parentUsesSize(d,e){return this.a.$2$parentUsesSize(d,e)},
$1$width(d){return this.a.$1$width(d)},
$1$maxHeight(d){return this.a.$1$maxHeight(d)},
$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i){return this.a.$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i)},
$2$maxExtent$minExtent(d,e){return this.a.$2$maxExtent$minExtent(d,e)},
$2$bottomNavigationBarTop$floatingActionButtonArea(d,e){return this.a.$2$bottomNavigationBarTop$floatingActionButtonArea(d,e)},
$2$scheduleNewFrame(d,e){return this.a.$2$scheduleNewFrame(d,e)},
$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g){return this.a.$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g)},
$2$from$to(d,e){return this.a.$2$from$to(d,e)},
$5$autoGain$echoCancel$noiseSuppress$numChannels$sampleRate(d,e,f,g,h){return this.a.$5$autoGain$echoCancel$noiseSuppress$numChannels$sampleRate(d,e,f,g,h)},
$1$device(d){return this.a.$1$device(d)},
$1$query(d){return this.a.$1$query(d)},
$1$path(d){return this.a.$1$path(d)},
$2$pathSegments$query(d,e){return this.a.$2$pathSegments$query(d,e)},
$1$file(d){return this.a.$1$file(d)},
$2$bytes$file(d,e){return this.a.$2$bytes$file(d,e)},
$1$providerWeb(d){return this.a.$1$providerWeb(d)},
$1$relayout(d){return this.a.$1$relayout(d)},
$6$isNewLine$isSpace(d,e,f,g,h,i){return this.a.$6$isNewLine$isSpace(d,e,f,g,h,i)},
$9$abrir$dinamica$obs$oculta$seguro(d,e,f,g,h,i,j,k,l){return this.a.$9$abrir$dinamica$obs$oculta$seguro(d,e,f,g,h,i,j,k,l)},
$7$corIcone$estrela$perigo$subtitulo(d,e,f,g,h,i,j){return this.a.$7$corIcone$estrela$perigo$subtitulo(d,e,f,g,h,i,j)},
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o)}}
A.b75.prototype={
aE(){return C.a5(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.atK.prototype={
c74(d){var w=this.b.h(0,d)
return w==null?D.r:w},
aJE(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.t
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.I)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.H(0,d)
r=v.h(0,s)
if(r!=null)r.H(0,d)}q=C.a([],x.s)
for(l=new C.o8(A.aqC(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.au(w)
u.m(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.H(w,r)
v.m(0,s,o)}p=o.h(0,d)
o.m(0,d,(p==null?0:p)+1)}m.m(0,d,q)
n.x.m(0,e,g.h(0,e))},
bTS(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.b7N(a4,a7)
for(w=new C.bt(a4,C.N(a4).i("bt<1,2>")).gS(0),v=a1.a;w.t();){p=w.d
o=p.a
r=a2
n=a2
m=!1
l=p.b
k=l.a
p=k
p=typeof p=="string"
if(p){n=l.b
r=k}j=o
if(!p)throw C.y(C.aS(a3))
a1.aJE(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.t:p,j))return!1}i=C.vY(a2,x.N)
for(w=new C.ik(a4,a4.r,a4.e),p=a1.d;w.t();){m=w.d
h=v.h(0,m)
if(h==null)h=D.t
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.I)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.m(0,m,f)
i.iL(0,m)}for(w=a1.b;!i.gad(0);){j=i.ui()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.r
v=v.gS(v)
m=f+1
while(v.t()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.m(0,h,m)
i.iL(0,h)}}}return a1.baO(a4,q,a8)},
auS(d,e,f,g,h){var w,v
if(f>D.m.jZ(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.m(0,e,v+w)
return!0},
baO(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.N(b4).i("bs<1>")
v=C.G(new C.bs(b4,w),w.i("J.E"))
D.c.b9(v,new A.b7L(b1))
w=x.N
u=C.H(w,x.S)
for(t=v.length,s=b1.f,r=b1.a,q=b1.c,p=0;p<v.length;v.length===t||(0,C.I)(v),++p){o=v[p]
n=s.h(0,o)
if(n==null)n=1
m=r.h(0,o)
if(m==null)m=D.t
l=m.length
k=1
j=0
for(;j<m.length;m.length===l||(0,C.I)(m),++j){i=m[j]
if(b5.$1(i)){h=s.h(0,i)
g=h==null?1:h}else g=1
if(g>b6-k)return!1
k+=g}s.m(0,o,k)
if(k>b1.r)b1.r=k
f=k-n
if(f>0){e=q.h(0,o)
if(e!=null)for(m=new C.pz(e,e.r,e.e,C.N(e).i("pz<1,2>"));m.t();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.V(0,a2)&&!b1.auS(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bs<1>")
a3=C.cl(new C.bs(u,t),w)
a4=C.G(new C.bs(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.r
t=t.gS(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.G(a3,C.N(a3).c)
D.c.b9(a6,new A.b7M(b1))
for(w=a6.length,p=0;p<a6.length;a6.length===w||(0,C.I)(a6),++p){o=a6[p]
f=u.h(0,o)
if(f==null)f=0
if(f<=0)continue
a7=s.h(0,o)
if(a7==null)a7=1
if(f>b6-a7)return!1
a8=a7+f
s.m(0,o,a8)
if(a8>b1.r)b1.r=a8
e=q.h(0,o)
if(e!=null)for(t=new C.pz(e,e.r,e.e,C.N(e).i("pz<1,2>"));t.t();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.auS(u,a2,f,a0,b6))return!1}}return!0}}
A.pm.prototype={
sc4T(d,e){var w,v
A.Uj(e)
w=A.aZZ(e)
v=this.d
v===$&&C.f()
if(D.km.jn(v.cm(),w))return
v.ma(0,w)
this.r.lQ(w)},
aE(){var w,v=this,u=C.c9(v.e,x.N,x.z)
u.m(0,"id",v.a)
u.m(0,"component",v.b)
w=v.c
if(w!=null)u.m(0,"@catalogId",w)
w=v.d
w===$&&C.f()
if(w.cm()!=null)u.m(0,"@metadata",w.cm())
return u}}
A.bBB.prototype={}
A.aEd.prototype={
ca5(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c1Y(d,e){return this.a.V(0,e)},
gbVH(){var w,v=this.w
if(v==null){v=C.au(x.x)
for(w=this.a,w=new C.fa(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.G(v,v.$ti.c)
this.w=v}return v},
aNw(d){var w,v,u,t=this
t.biC(d)
t.a.m(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.auW(d)},
c2U(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a2(b1))
if(b0.length===0)return
w=C.au(x.N)
for(v=C.qx(b0,0,x.eq),u=J.aj(v.a),v=v.b,t=new C.n5(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.Y(v+q,u.gC(u)):C.aF(C.eu())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.kZ(q)){j=l.b
q=j
q=q instanceof A.pm
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aS(a7))
q=n.a
if(s.V(0,q))C.aF(A.b0B(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b0B(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.aF(C.fy(o,q,m,"index",a6))}h=D.c.gN(b0).a
v=C.N(s).i("bt<1,2>")
v=C.dSh(new C.bt(s,v),h,v.i("J.E"))
g=C.G(v,C.N(v).i("J.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.I)(g),++f)s.H(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.I)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.m(0,a3.a,a3.b);++e}s.m(0,n.a,n);++e}s.SF(s,C.c3(g,d,a6,C.a2(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.I)(b0),++f){a4=b0[f].b
a5=a4
this.auW(a5)}},
biC(d){var w=d.a
if(this.a.V(0,w))throw C.y(A.b0B("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
auW(d){++this.d
d.f.kZ(0,new A.bKv(this))
this.b.lQ(d)},
aab(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.p()
v.r.p()
w.c.lQ(d)}},
bIY(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.abA
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.cYG
else v=A.dW4(v)
v=u.y=v}return A.aqC(w,J.w(v,t.b))},
bVM(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.eLk(a0)
w=x.N
v=x.hN
u=C.H(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.I)(a0),++r){q=a0[r]
p=J.P(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cG("Component missing an 'id'.",e,d,B.aC,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.m(0,o,new C.Y(n,q))
else if(m!=null)u.m(0,o,new C.Y(m.b,q))
else throw C.y(A.cG("Cannot create component "+o+" without a 'component' type.",e,d,B.aC,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.V(0,h?a3:i))p=s.V(0,h?a3:i)}if(p)t=k.bTS(u,a2,50,f.gc1X(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.H(w,v)
for(v=new C.bt(s,C.N(s).i("bt<1,2>")).gS(0);v.t();){g=v.d
t=g.a
s=g.b
w.m(0,t,new C.Y(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bs<1>")
A.ebY(C.cl(new C.bs(w,v),v.i("J.E")),new A.bKw(w,a2),a1,a3)
if(l){f.e=A.enC(w,a2)
f.r=a0}return e},
p(){var w,v=this,u=v.a,t=C.N(u).i("bs<1>")
u=C.G(new C.bs(u,t),t.i("J.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.I)(u),++w)v.aab(u[w])
v.e=null
v.b.p()
v.c.p()}}
A.b9C.prototype={
fR(d,e){var w,v,u,t,s,r,q,p=null,o=A.b9F(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.I)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.w(w,s)
else if(v.b(w)){r=$.a3U()
q=r.b.test(s)?C.b8(s,p):p
if(q==null||q<0||q>=J.aq(w))return p
w=J.w(w,q)}else return p}return w},
aDk(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.I)(d),++t){s=d[t]
if(u.b(w)){r=J.d3(w)
if(!r.V(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a3U()
q=r.b.test(s)?C.b8(s,null):null
if(q==null||q<0||q>=J.aq(w))return!1
w=J.w(w,q)}else return!1}return!0},
AQ(d,e,f){var w=A.b9F(e)
if(w.length!==0&&f==null&&!this.aDk(w))return
if(w.length!==0)A.eo8(this.a,w,e)
A.Cv(new A.b9K(this,w,f==null?null:A.aug(f)))},
cbF(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.e_Y(A.b9F(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.qZ(o.fR(0,m),null,x.X)
w.m(0,m,new C.o9(new ($.GT())(u),x.oZ))
o.bHR()
w=u}else w=t
if(C.eA(e)===D.axW||C.eA(e)===B.f3a||e.i("L<0>").b([]))return e.i("qU<0?>").a(w)
s=new C.Y(m,C.eA(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("qU<0?>").a(q)}p=A.zm(new A.b9L(n,e),e.i("0?"))
w.m(0,s,new C.o9(new ($.GT())(p),x.nR))
return p},
bCu(d){var w,v,u,t=A.e_Y(d),s=t==="/"?"/":t+"/",r=this.b,q=C.N(r).i("bs<1>")
r=C.G(new C.bs(r,q),q.i("J.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.I)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.O(v,s))u=D.b.O(t,v==="/"?"/":v+"/")
if(u)this.bqQ(v)}},
bqQ(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.H(0,d)
return}v=this.fR(0,d)
A:{if(x.G.b(v)){u=C.c9(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.c9(v,u,u)
break A}if(x.j.b(v)){u=C.G(v,x.X)
break A}u=v
break A}w.ma(0,u)},
bHR(){var w=this.b
w.cZ(w,new A.b9I())
w=this.c
w.cZ(w,new A.b9J())},
p(){var w=this.d,v=C.G(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.I)(v),++t)v[t].uu(0)
w.a6(0)
this.b.a6(0)
this.c.a6(0)}}
A.ml.prototype={}
A.pn.prototype={
aE(){var w,v=this,u=x.N,t=C.H(u,x.X)
t.m(0,"surfaceId",v.b)
w=v.c
if(w!=null)t.m(0,"catalogId",w)
w=v.d
if(w!=null)t.m(0,"theme",w)
t.m(0,"sendDataModel",v.e)
w=v.f
if(w!=null)t.m(0,"components",w)
w=v.r
if(w!=null)t.m(0,"dataModel",w)
w=v.w
if(w!=null)t.m(0,"metadata",w)
return C.a5(["version",v.a,"createSurface",t],u,x.z)}}
A.C0.prototype={
aE(){var w=x.N
return C.a5(["version",this.a,"updateComponents",C.a5(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.Li.prototype={
aE(){var w,v=this,u=v.a,t=x.N,s=C.H(t,x.X)
s.m(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.m(0,"path",w)
if(v.e||A.dVQ(u,"v1.0")>=0)s.m(0,"value",v.d)
return C.a5(["version",u,"updateDataModel",s],t,x.z)}}
A.Ah.prototype={
aE(){var w=x.N
return C.a5(["version",this.a,"deleteSurface",C.a5(["surfaceId",this.b],w,w)],w,x.z)}}
A.zZ.prototype={
aE(){var w=this,v=x.N,u=C.H(v,x.X),t=w.b
if(t!=null)u.m(0,"surfaceId",t)
u.m(0,"functionCallId",w.c)
u.m(0,"callFunction",w.d)
return C.a5(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.MQ.prototype={
aE(){return C.a5(["version",this.a,"agentFunctionResponse",this.b.aE()],x.N,x.z)}}
A.H0.prototype={
aE(){var w,v=C.H(x.N,x.X)
v.m(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.Us)v.m(0,"error",w.aE())
else v.m(0,"value",this.b)
return v}}
A.Us.prototype={
aE(){return C.a5(["code",this.a,"message",this.b],x.N,x.X)}}
A.a4j.prototype={
aE(){return C.a5(["messages",this.caK()],x.N,x.X)},
caK(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aE())
return t}}
A.a4b.prototype={
aE(){var w,v=this,u=C.H(x.N,x.z)
u.m(0,"name",v.a)
u.m(0,"surfaceId",v.b)
u.m(0,"sourceComponentId",v.c)
u.m(0,"timestamp",v.d.cK().c4())
u.m(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.m(0,"userMessage",w)
w=v.r
if(w!=null)u.m(0,"catalogId",w)
w=v.w
if(w!=null)u.m(0,"metadata",w)
return u},
gbK(d){return this.a}}
A.a4c.prototype={
b6Q(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cG("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aC,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gby(w)}if(w)throw C.y(A.cG("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aC,t,t,t))},
aE(){var w,v=this,u=C.c9(v.r,x.N,x.z)
u.m(0,"code",v.a)
w=v.b
if(w!=null)u.m(0,"surfaceId",w)
w=v.e
if(w!=null)u.m(0,"functionCallId",w)
u.m(0,"message",v.c)
w=v.d
if(w!=null)u.m(0,"path",w)
w=v.f
if(w!=null)u.m(0,"details",w)
return u}}
A.bAM.prototype={}
A.Wj.prototype={
aE(){return C.a5(["version",this.a,"error",this.b.aE()],x.N,x.z)}}
A.aBF.prototype={
aE(){return C.a5(["version",this.a,"rendererFunctionResponse",this.b.aE()],x.N,x.z)}}
A.arB.prototype={
caJ(d){var w=C.H(x.N,x.X)
w.m(0,"supportedCatalogIds",this.a)
return w}}
A.b0z.prototype={
c0K(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bt(u,C.N(u).i("bt<1,2>")).gS(0),w=d.c;u.t();){v=u.d
if(A.GG(v.a.c,w))return v.b}return null},
aE(){var w,v,u,t=C.H(x.N,x.X)
for(w=this.a,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t.m(0,u.c,v.b.caJ(u))}return t}}
A.aEe.prototype={
alo(d){var w=this,v=w.a,u=d.a
if(v.V(0,u))throw C.y(A.b0B("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.m(0,u,d)
w.b.m(0,u,d.ax.kZ(0,w.f.gaQA()))
w.c.m(0,u,d.ay.kZ(0,w.r.gaQA()))
w.d.lQ(d)},
a6g(d){var w=this.a3L(0,d)
if(w!=null){w.p()
this.e.lQ(d)}},
a3L(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.uu(0)
w=this.c.H(0,e)
if(w!=null)w.uu(0)}return v},
p(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.iK(new C.bs(w,C.N(w).i("bs<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a3L(0,s)
if(r!=null){r.p()
u.lQ(s)}}q.d.p()
u.p()
q.f.p()
q.r.p()}}
A.Uv.prototype={
n(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.tb.prototype={
gbUO(){return new C.m8(this.c,x.mr.cp(this.$ti.i("i4<1,j1>")).i("m8<1,2>"))},
gbVo(){var w=this.as
if(w==null)return null
return new A.bKx(this,w)},
LC(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.aF(A.ary("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.MJ(v.gbUO().gbX(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.aF(A.ary(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
rf(d){return this.LC(d,"Item")},
TY(d,e,f,g){return this.c_b(d,e,f,g)},
c_b(d,e,f,g){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$TY=C.h(function(h,a0){if(h===1)return C.i(a0,v)
for(;;)switch(w){case 0:A.Uj(f)
w=d.V(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bR(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.V(0,"name")?6:7
break
case 6:w=8
return C.b(t.pw(A.CM("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$TY)
case 8:w=1
break
case 7:s=d
case 4:r=A.ePE(s.V(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pw(A.CM("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$TY)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.aYA(p)
if(x.P.b(o))n=o
else{m=C.H(x.N,x.z)
for(l=J.dj(p),l=l.gS(l);l.t();){k=l.gC(l)
m.m(0,J.a1(k.a),A.aYA(k.b))}n=m}}else n=D.bI
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aK(Date.now(),0,!1).cK()
l=typeof s.h(0,"userMessage")=="string"?C.bf(s.h(0,"userMessage")):null
t.ax.lQ(new A.a4b(q,t.a,e,m,n,l,i,r))
case 1:return C.j(u,v)}})
return C.k($async$TY,v)},
pw(d){return this.c_c(d)},
c_c(d){var w=0,v=C.l(x.H),u,t=this
var $async$pw=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jF(new A.bKy(t,d))
case 1:return C.j(u,v)}})
return C.k($async$pw,v)},
an6(d){return this.c_h(d)},
c_h(d){var w=0,v=C.l(x.H),u,t=this
var $async$an6=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jF(new A.bKz(t,new A.Uv(d.a,d.b,d.c)))
case 1:return C.j(u,v)}})
return C.k($async$an6,v)},
p(){var w,v,u=this
u.CW=!0
w=$.dYL()
C.h4(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a6(0)}w.m(0,u,null)
u.z.p()
u.Q.p()
u.f.p()
u.ax.p()
C.jF(new A.bKA(u))}}
A.ib.prototype={
aE(){var w,v=this,u=C.H(x.N,x.X)
u.m(0,"valid",v.a)
w=v.b
if(w!=null)u.m(0,"message",w)
w=v.c
if(w!=null)u.m(0,"code",w)
w=v.d
if(w!=null)u.m(0,"severity",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.ib&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aP(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.bdp.prototype={
apm(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.iY("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aSa(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.iY("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.e0(e,"${",u)){v.Dl(0,2)
t=this.aUo(this.aAO(v),1)
if(t!=null)w.push(t)}else if(D.b.e0(e,"\\${",u)){v.Dl(0,1)
s=v.b
v.Dl(0,2)
r=D.b.Z(e,s,v.b)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bf(D.c.gam(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.e0(e,"${",q)||D.b.e0(e,"\\${",q))break
v.jL(0)}r=D.b.Z(e,u,q)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bf(D.c.gam(w))+r
else w.push(r)}}n=C.a2(w).i("R<1>")
n=C.G(new C.R(w,new A.bdq(),n),n.i("J.E"))
return n},
aAO(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.jL(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.jL(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.iY("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.jL(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.iY("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.iY("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Z(p,q,w-1)},
aUo(d,e){var w,v,u,t=null,s=D.b.q(d),r=s.length
if(r===0)return""
w=new A.aSa(s)
v=this.aGt(w,e)
w.xn()
u=w.b
if(u<r)throw C.y(A.iY("Unexpected characters at end of expression: '"+D.b.aA(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aGt(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.iY("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xn()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.e0(v,"${",w)){d.Dl(0,2)
return t.aUo(t.aAO(d),e+1)}if(d.cm()==="'"||d.cm()==='"')return t.bFX(d)
if(t.byJ(d))return t.bFT(d)
if(d.aoM("true"))return!0
if(d.aoM("false"))return!1
if(d.aoM("null"))return s
u=t.bLC(d)
d.xn()
if(d.cm()==="(")return t.bFR(u,d,e)
else{if(D.b.O(u,"@"))throw C.y(A.iY("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a5(["path",u],w,w)}},
bLC(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cm()==="@"){w=d.ln(1)
if(!this.byw(w)&&w!=="_")throw C.y(A.iY("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.jL(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cm()
if(this.byv(t)||t==="_")d.jL(0)
else break}return D.b.Z(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cm()
if(A.dUJ(t)||t==="/"||t==="."||t==="-")d.jL(0)
else if(t==="~"){w=d.ln(1)
if(w!=="0"&&w!=="1")throw C.y(A.iY("Invalid escape sequence '~"+(D.b.gad(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.Dl(0,2)}else break}return D.b.Z(v,q,d.b)},
bFR(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.O(d,"@")&&!A.x2(d,!1))throw C.y(A.iY("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.aoK(0,"(")
e.xn()
w=x.N
v=C.H(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cm()!==")"))break
s=this.bLB(e)
e.xn()
if(!e.aoK(0,":"))throw C.y(A.iY("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.iY("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xn()
v.m(0,s,this.aGt(e,u))
e.xn()
if(e.cm()===","){e.jL(0)
e.xn()}}if(!e.aoK(0,")"))throw C.y(A.iY("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a5(["call",d,"args",v,"returnType","any"],w,x.K)},
bLB(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.x2(d.cm(),!1))return""
w=d.b
d.jL(0)
for(;;){if(!(d.b<u&&A.dUJ(d.cm())))break
d.jL(0)}return D.b.Z(v,w,d.b)},
bFX(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.jL(0)
for(w=d.a.length,v="";d.b<w;){u=d.jL(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.iY("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.jL(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.iY("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
byJ(d){var w=d.cm(),v=w==="-"||w==="+"?1:0
if(this.a14(d.ln(v)))return!0
return d.ln(v)==="."&&this.a14(d.ln(v+1))},
bFT(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cm()==="-"||d.cm()==="+")d.jL(0)
for(;;){if(!(this.a14(d.cm())||d.cm()==="."))break
d.jL(0)}this.bNw(d)
w=D.b.Z(d.a,r,d.b)
v=$.ejQ()
if(!v.b.test(w))throw C.y(A.iY("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.ePZ(w)
if(!isFinite(u))throw C.y(A.iY("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bNw(d){if(d.cm()!=="e"&&d.cm()!=="E")return
d.jL(0)
if(d.cm()==="+"||d.cm()==="-")d.jL(0)
while(this.a14(d.cm()))d.jL(0)},
byw(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
byv(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a14(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aSa.prototype={
ln(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.fb(new C.t2(D.b.Z(u,v,w<=t?w:t)).gN(0))},
cm(){return this.ln(0)},
Dl(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cm().length===0?1:q.cm().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Z(u,s,r)},
jL(d){return this.Dl(0,null)},
aoK(d,e){if(this.cm()===e){this.jL(0)
return!0}return!1},
aoM(d){var w,v,u=this
if(D.b.e0(u.a,d,u.b)){w=d.length
v=u.ln(w)
if(v.length===0||!A.dUJ(v)){u.Dl(0,w)
return!0}}return!1},
xn(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cm().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.jL(0)}}}
A.l3.prototype={
aaX(d){var w=this
if(w.d!=null||d==null)return w
return new A.l3(w.a,w.b,w.c,d)},
aE(){var w,v=this,u=C.H(x.N,x.X)
u.m(0,"path",v.a)
u.m(0,"code",v.b)
u.m(0,"message",v.c)
w=v.d
if(w!=null)u.m(0,"surfaceId",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.l3&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aP(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.hT.prototype={
jU(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.hT(w.a,w.b,w.c,u,s)},
rl(d){return this.jU(null,d)},
n(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.ax(w).n(0)+" ["+w.b+"]: "+w.a+u},
$ibw:1}
A.lW.prototype={
pV(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a2(u).i("ab<1,l3>")
s=C.G(new C.ab(u,new A.b0C(q),t),t.i("at.E"))
return new A.lW(v,C.fH(s,x.v),r.a,r.b,r.c,q,w)},
jU(d,e){return this.pV(null,d,null,e)},
rl(d){return this.pV(null,null,null,d)},
ar8(d,e,f){return this.pV(d,null,e,f)},
n(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.Uq.prototype={
jU(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Uq(v.f,v.a,v.b,v.c,u,w)},
rl(d){return this.jU(null,d)},
n(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mk.prototype={
jU(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mk(v.f,v.r,v.a,v.b,v.c,u,w)},
rl(d){return this.jU(null,d)}}
A.Uu.prototype={
jU(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Uu(v.a,v.b,v.c,u,w)},
rl(d){return this.jU(null,d)}}
A.a47.prototype={
jU(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a47(v.f,v.a,v.b,v.c,u,w)},
rl(d){return this.jU(null,d)}}
A.zG.prototype={
jU(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.zG(v.f,v.a,v.b,v.c,u,w)},
rl(d){return this.jU(null,d)}}
A.H_.prototype={
jU(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.ary(v.a,v.f,v.c,v.b,w,v.Q,u)},
rl(d){return this.jU(null,d)}}
A.uH.prototype={
R(){return"RpcErrorCode."+this.b}}
A.pa.prototype={
jU(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.pb(v.a,v.f,v.c,v.b,v.r,u,w)},
rl(d){return this.jU(null,d)},
n(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.Ut.prototype={
pV(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a2(u).i("ab<1,l3>")
u=C.G(new C.ab(u,new A.b0v(r),t),t.i("at.E"))
return A.CL(s.a,s.c,s.b,s.as,u,w,v,r)},
jU(d,e){return this.pV(null,d,null,e)},
rl(d){return this.pV(null,null,null,d)},
ar8(d,e,f){return this.pV(d,null,e,f)}}
A.a4a.prototype={
pV(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a2(u).i("ab<1,l3>")
u=C.G(new C.ab(u,new A.b0y(r),t),t.i("at.E"))
return A.arA(s.a,s.c,s.b,s.as,u,w,v,r)},
jU(d,e){return this.pV(null,d,null,e)},
rl(d){return this.pV(null,null,null,d)},
ar8(d,e,f){return this.pV(d,null,e,f)}}
A.rc.prototype={
uu(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibIO:1}
A.lz.prototype={
lQ(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.G(o,this.$ti.i("rc<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.I)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a0(q)
t=C.ak(q)
p=$.ejF()
p.co(D.P4,"Error in EventNotifier listener",u,t)}}},
kZ(d,e){var w,v=this
if(v.b)return new A.rc(v,null,v.$ti.i("rc<1>"))
w=new A.rc(v,e,v.$ti.i("rc<1>"))
v.a.push(w)
return w},
p(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a6(w)}}
A.jY.prototype={
R(){return"A2uiProtocolVersion."+this.b},
gXg(){var w=this.c
return D.b.O(w,"v")?D.b.aA(w,1):w},
ac(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$if9:1}
A.uD.prototype={}
A.wo.prototype={}
A.vZ.prototype={}
A.DS.prototype={
gbX(d){var w,v,u=C.au(x.N)
for(w=this.a,w=w.gbW(w),w=w.gS(w);w.t();){v=w.gC(w)
if(v.b instanceof A.wo)u.E(0,v.a)}return u}}
A.b7O.prototype={
aR4(d){var w=this.a.h(0,d)
return w==null?B.zn:w}}
A.aAZ.prototype={
kV(d){var w=C.a([],x.d)
new A.byK(this,new C.wH(x.bX),w).$1(d)
return w},
Lm(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.H(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.I)(d),++u){t=J.w(d[u],"properties")
if(!v.b(t))continue
for(s=J.dj(t),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.bf(q)
p=m.V(0,q)
r=r.b
m.m(0,q,p?C.a5(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
a87(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.I)(e),++u){t=e[u]
s=J.P(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gd3(r)
break
default:r=C.a5(["allOf",r],x.N,x.X)
break}return r},
c3m(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.q9(d,t))return!0
if(A.q9(d,"/$defs/Checkable")&&!u.Lm(d).V(0,"@checks")&&!u.Lm(d).V(0,"checks"))return!0
w=u.a87(0,d)
if(w==null)return!1
v=u.kV(w)
return A.q9(v,t)||D.c.aO(v,A.eRe())},
aa2(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.q9(d,"/$defs/ChildList"))return B.a4x
w=D.c.aO(d,A.eRf())
if(w){v=this.kV(this.a87(0,d))
return new A.vZ(!A.q9(v,u)&&!A.q9(v,t))}if(A.q9(d,u)||A.q9(d,t))return B.X6
return null},
c0v(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.H(k,j)
for(w=l.Lm(l.kV(l.a)),w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.kV(v.b)
s=l.aa2(t)
if(s!=null){i.m(0,u,s)
continue}r=l.kV(l.a87(0,t))
q=l.aa2(r)
p=C.H(k,j)
for(o=l.Lm(r),o=new C.pz(o,o.r,o.e,C.N(o).i("pz<1,2>"));o.t();){n=o.d
m=l.aa2(l.kV(n.b))
if(m!=null)p.m(0,n.a,m)}if(p.a!==0)i.m(0,u,new A.DS(C.jZ(p,k,j),q instanceof A.wo))
else if(q!=null)i.m(0,u,new A.vZ(q instanceof A.vZ&&q.a))}l.bar(i)
return C.jZ(i,k,j)},
bar(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.kV(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=J.w(w[t],"properties")
if(!u.b(s))continue
r=J.P(s)
q=n.ak8(r.h(s,m))
if(!d.V(0,m))p=J.B(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.m(0,m,B.X6)
o=n.ak8(r.h(s,j))
r=!1
if(!d.V(0,j)){p=o==null
if(J.B(p?l:o.h(0,k),"array")){r=n.ak8(p?l:o.h(0,"items"))
r=J.B(r==null?l:r.h(0,k),"string")}}if(r)d.m(0,j,B.a4x)}},
ak8(d){var w,v,u,t=new C.wH(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.P(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mt(q,s,x.X)
u=this.kV(C.a5(["$ref",v],s,s))
if(u.length<2)return w.mt(q,s,x.X)
q=u[1]}return null}}
A.fJ.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.fJ&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.UB.prototype={
R(){return"AnchorKind."+this.b}}
A.j6.prototype={}
A.xw.prototype={}
A.qk.prototype={}
A.ud.prototype={}
A.w2.prototype={}
A.qg.prototype={}
A.xq.prototype={}
A.vp.prototype={}
A.uE.prototype={}
A.PX.prototype={
R(){return"RegexRejection."+this.b}}
A.YH.prototype={}
A.aba.prototype={
n(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibw:1}
A.cqo.prototype={
ln(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cm(){return this.ln(0)},
hn(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hx("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a23(){var w=this,v=C.a([w.aGq()],x.n6)
while(w.cm()==="|"){w.hn(0)
v.push(w.aGq())}return v.length===1?D.c.gN(v):new A.vp(C.fH(v,x.iW))},
aGq(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cm()
if(v==="|"||v===")")break
t.push(u.bFU())}w=t.length
if(w===0)return B.aM_
if(w===1)return D.c.gN(t)
return new A.xq(C.fH(t,x.iW))},
bFU(){var w,v,u,t,s,r,q=this,p=q.bFO(),o=q.cm()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qg||p instanceof A.w2)throw C.y(A.hx("Zero-width assertion cannot be quantified",q.b))
w=q.bFV()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cm()==="?")q.hn(0)
r=q.cm()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hx("Possessive or chained quantifiers are not supported",q.b))
return new A.uE(p,s,u)}return p},
bFV(){var w,v,u,t,s=this,r=s.hn(0)
if(r==="*")return new C.T2(null,0)
if(r==="+")return new C.T2(null,1)
if(r==="?")return new C.T2(1,0)
w=s.b-1
v=s.aHk()
if(v==null)throw C.y(A.hx("Malformed quantifier: expected digits after '{'",w))
if(s.cm()===","){s.hn(0)
if(s.cm()==="}")u=null
else{t=s.aHk()
if(t==null)throw C.y(A.hx("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cm()!=="}")throw C.y(A.hx("Unclosed or malformed '{m,n}' quantifier",w))
s.hn(0)
if(v>65535)throw C.y(A.hx("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hx("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hx("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.T2(u,v)},
aHk(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cm()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hn(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hx("Quantifier bound overflow",t))}return u.b===t?null:r},
bFO(){var w,v=this,u=v.cm()
if(u==null)throw C.y(A.hx("Unexpected end of pattern",v.b))
switch(u){case"^":v.hn(0)
return B.aLB
case"$":v.hn(0)
return B.aLC
case".":v.hn(0)
return new A.qk(C.fH($.eiV(),x.T))
case"(":return v.bFS()
case"[":return v.bFQ()
case"\\":return v.bFP()
case"*":case"+":case"?":case"{":throw C.y(A.hx("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hx("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hx("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hx("Unmatched ')'",v.b))
default:v.hn(0)
w=new C.t2(u).gN(0)
return new A.qk(C.fH(C.a([new A.fJ(w,w)],x.I),x.T))}},
bFS(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hn(0)
if(u.cm()==="?"){u.hn(0)
w=u.cm()
if(w===":"){u.hn(0)
v=u.a23()
if(u.cm()!==")")throw C.y(A.hx(t,s))
u.hn(0)
return new A.ud(v)}if(w==="="||w==="!"){u.hn(0)
v=u.a23()
if(u.cm()!==")")throw C.y(A.hx("Unclosed lookahead '('",s))
u.hn(0)
return new A.w2(v)}throw C.y(A.hx("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a23()
if(u.cm()!==")")throw C.y(A.hx(t,s))
u.hn(0)
return new A.ud(v)},
bFP(){var w,v,u,t=this,s=t.b
t.hn(0)
if(t.b>=t.a.length)throw C.y(A.hx("Trailing '\\' at end of pattern",s))
w=t.hn(0)
if(w==="b")return B.aLD
if(w==="B")return B.aLE
v=$.dYk().h(0,w)
if(v!=null)return new A.qk(C.fH(v,x.T))
u=t.aGy(w,s)
if(u!=null)return new A.qk(C.fH(C.a([new A.fJ(u,u)],x.I),x.T))
throw C.y(A.hx("Unsupported escape sequence '\\"+w+"'",s))},
aGy(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d_O.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cm()!=null){w=s.cm()
w.toString
w=A.eGn(w)}else w=!1
if(w)throw C.y(A.hx("Octal escape sequences are not supported",e))
return 0}if(B.dLj.k(0,d))return new C.t2(d).gN(0)
if(d==="x")return s.aHl(2,e,"\\xHH")
if(d==="u"){if(s.cm()==="{"){s.hn(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cm()!=="}"))break
t=s.hn(0)
if(!A.e9X(t))throw C.y(A.hx("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eT(t,null,16))>>>0
if(u>1114111)throw C.y(A.hx(r+D.m.mN(u,16),e))}if(s.cm()!=="}"||v===0)throw C.y(A.hx("Malformed '\\u{...}' Unicode escape",e))
s.hn(0)
if(u>=55296&&u<=57343)throw C.y(A.hx(r+D.m.mN(u,16),e))
return u}u=s.aHl(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hx("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aHl(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cm()
if(u==null||!A.e9X(u))throw C.y(A.hx("Malformed '"+f+"' escape",e))
w+=this.hn(0)}return C.eT(w,null,16)},
bFQ(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hn(0)
w=n.cm()==="^"
if(w)n.hn(0)
if(n.cm()==="]")throw C.y(A.hx("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cm()!=="]"))break
if(n.cm()==="[")t=n.ln(1)===":"||n.ln(1)==="."||n.ln(1)==="="
else t=!1
if(t)throw C.y(A.hx("POSIX character classes are not supported",n.b))
s=n.aGp()
if(n.cm()==="-"&&n.ln(1)!=="]"){r=n.b
n.hn(0)
if(n.cm()==="-")throw C.y(A.hx("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hx(m,l))
q=n.aGp()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hx("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hx("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.fJ(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.fJ(t,t))}}}if(n.cm()!=="]")throw C.y(A.hx(m,l))
n.hn(0)
o=w?A.dyE(v):A.a37(v)
return new A.qk(C.fH(o,x.T))},
aGp(){var w,v,u,t=this,s=t.b,r=t.hn(0)
if(r==="[")throw C.y(A.hx("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cm()==="&")throw C.y(A.hx("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hx("Trailing '\\' inside character class",s))
w=t.hn(0)
if(w==="b")return new C.LV([8,!1,s,null])
if(w==="-")return new C.LV([45,!1,s,null])
v=$.dYk().h(0,w)
if(v!=null)return new C.LV([null,!0,s,v])
u=t.aGy(w,s)
if(u!=null)return new C.LV([u,!1,s,null])
throw C.y(A.hx("Unsupported escape '\\"+w+"' inside character class",s))}return new C.LV([new C.t2(r).gN(0),!1,s,null])}}
A.cBe.prototype={}
A.aFq.prototype={
gx0(d){return B.tm},
gaqS(){return B.dKu},
apf(d){var w,v,u,t,s,r,q=this,p=null,o=q.asc(d)
A:{if(d instanceof A.pn){w=C.a([new A.VR(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.C0){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.I)(v),++r)w.push(J.cZ(v[r],t,s))
w=C.a([new A.a_L(d.b,w,o)],x.L)
break A}if(d instanceof A.Li){w=C.a([new A.a_M(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.Ah){w=C.a([new A.W1(d.b,o)],x.L)
break A}if(d instanceof A.zZ)q.aa7("callRendererFunction")
if(d instanceof A.MQ)q.aa7("agentFunctionResponse")
w=q.aa7(C.rk(C.ax(d).a,p))}return w}}
A.aFr.prototype={
gx0(d){return B.bR},
apf(d){var w,v,u,t,s,r,q=this.asc(d)
A:{if(d instanceof A.pn){w=C.a([new A.VR(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.C0){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.I)(v),++r)w.push(J.cZ(v[r],t,s))
w=C.a([new A.a_L(d.b,w,q)],x.L)
break A}if(d instanceof A.Li){w=C.a([new A.a_M(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.Ah){w=C.a([new A.W1(d.b,q)],x.L)
break A}if(d instanceof A.zZ){w=C.a([new A.Va(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.MQ){w=C.a([new A.a4i(d.b,q)],x.L)
break A}w=this.aa7(C.rk(C.ax(d).a,null))}return w}}
A.RJ.prototype={
gaqS(){return C.dU([this.gx0(this)],x.e)},
aOH(d){var w=null
if(this.gaqS().k(0,d))return
throw C.y(A.cG("Invalid "+this.gx0(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aC,w,w,w))},
asc(d){var w=A.a49(d.a)
this.aOH(w)
return w},
aa7(d){var w=null
return C.aF(A.cG("Invalid "+this.gx0(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aC,w,w,w))}}
A.bTm.prototype={
aNv(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.aF(A.cG("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gbX(0).dK(0,new A.bTn(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aC,w,w,w)):u}}
A.xK.prototype={}
A.VR.prototype={}
A.a_L.prototype={}
A.a_M.prototype={}
A.W1.prototype={}
A.Va.prototype={}
A.a4i.prototype={}
A.ayy.prototype={
gtB(){var w=this,v=w.b
return v===$?w.b=new I.lK(w.c,w.$ti.i("lK<i4<1,j1>>")):v},
gaap(){var w,v=this,u=v.Q
if(u===$){w=v.gtB()
v.Q!==$&&C.ba()
u=v.Q=new A.bBn(w,D.lg,v.as,C.H(x.N,x.eu),D.eS)}return u},
Wr(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bm(0,new C.aG(d.a,e,u),new A.bpf(w,d,e,u))},
cbx(d){return this.Wr(d,B.tm)},
bVG(d){var w,v,u,t
for(w=this.gtB(),v=w.$ti,u=new C.bk(w,w.gD(0),v.i("bk<b0.E>")),v=v.i("b0.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.kH("Catalog '"+d+"' is not supported by this processor. Supported: "+w.dK(w,new A.bpc(this),x.N).a3(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aUI(d,e){this.aNf(e,new A.bpe(this,d,!1))},
aUH(d){return this.aUI(d,null)},
c8d(d,e,f){return this.aNf(f,new A.bpd(this,d,!1))},
c8c(d){return this.c8d(d,!1,null)},
bT_(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aNf(d,e){return this.bT_(d,e,x.z)},
bQS(d){var w,v,u
try{v=A.e2q(d)
return v}catch(u){v=C.a0(u)
if(v instanceof A.hT){w=v
this.P6(w,d)
throw u}else throw u}},
bL1(d,e){var w,v,u,t
try{u=this.ajd(d)
return u}catch(t){u=C.a0(t)
if(u instanceof A.hT){w=u
v=A.e2o(w,d,e)
this.P6(v,d)
throw C.y(v)}else throw t}},
bcO(d,e){var w,v,u,t,s
try{u=this.avQ(d,!1)
return u}catch(t){u=C.a0(t)
if(u instanceof A.hT){w=u
u=d.a
s=A.bp1(u,"surfaceId")
v=w.jU(A.bp1(u,"functionCallId"),s)
this.P6(v,u)
throw C.y(v)}else throw t}},
boU(){var w,v=this.d.c
if(v!=null)return v
w=this.gtB()
return!w.gad(w)&&w.cG(w,new A.bp2(this))?"1.0":"v0.9"},
P6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.es9(e,k.boU()),h=x.f.b(e)&&J.eH(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.e2m(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.e2m(e,"functionCallId")
r=A.es6(d,i,h)
q=A.es8(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.Wj(A.CM(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pw(w.b)
else k.a.r.lQ(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bU(new A.bp0())}catch(l){}return w},
ajd(d){var w,v,u,t=null,s=d instanceof A.ml,r=s?d:t
if(s)return new C.ak0(r.aE(),this.e.aNv(A.a49(r.a)).apf(r))
if(x.f.b(d)){s=J.zE(J.iD(d),new A.bp8())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bT0(J.cZ(w,s,x.X))
u=this.e.aNv(A.a49(v.h(0,"version")))
u.aOH(A.a49(v.h(0,"version")))
return new C.ak0(v,u.apf(A.dZo(C.bR(v,s,x.z))))}throw C.y(A.cG("Invalid JSON: Each message must be a JSON object with string keys; got "+J.b6(d).n(0)+".",t,"VALIDATION_FAILED",B.aC,t,t,t))},
bT0(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.d3(w)
q=!q.V(w,"theme")||!J.zE(q.gbX(w),new A.bpb())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.dP7(v):null
if(u==null||u.ac(0,B.bR)<0)return d
q=x.N
t=x.X
s=C.c9(d,q,t)
t=C.bR(w,q,t)
t.H(0,"theme")
s.m(0,r,t)
return s},
avQ(d,e){var w,v
A.ebZ(d.a)
w=C.a([],x.o0)
for(v=J.aj(d.b);v.t();)w.push(this.bHC(v.gC(v),!1))
return w},
bHC(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.VR){r.ble(d)
break A}if(d instanceof A.a_L){w=r.aKM(d.b)
r.avR(w,r.axY(w,d.c,d.a))
break A}if(d instanceof A.a_M){v=d.b
w=r.aKM(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.O(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cG(t,q,"VALIDATION_FAILED",C.a([A.ML("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.AQ(0,v,d.d)
break A}if(d instanceof A.W1){v=d.b
r.a.a6g(v)
r.gaap().bVv(v)
break A}if(d instanceof A.Va){if(r.cx){r.ay9(d,!1)
return q}r.ay9(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gaap().Up(new A.zZ(v,d.c,d.d,d.a.c),new A.bdd(!1),s)}if(d instanceof A.a4i)r.gaap().c0Q(new A.MQ(d.b,d.a.c))}return q},
bVN(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.ajd(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
if(r instanceof A.Va)this.ay5(r,!1,w)}},
ay9(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.aF(A.cG("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aC,v,v,v))}else w=v
this.ay5(d,!1,w)},
ay5(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.WF(d.d),r=s.a,q=s.d
if(q==null)q=C.aF(A.cG(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aC,v,v,v))
if(new A.boU(this,d).$2(q,t).y.h(0,r)==null)C.aF(A.cG(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aC,v,v,v))
w=A.cG(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aC,v,v,v)
throw C.y(w)},
ble(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bOB(a6),a5=a4!=null
if(a5)a2.bim(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.CL("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.t,B.aC,a3,a3,a3))
if(a5&&a6.a.ac(0,B.bR)<0)a2.cbx(a4).cbv(a6.d)
w=C.ee()
m=a2.$ti
l=m.i("q<i4<1,j1>>")
k=C.a([],l)
for(j=a2.gtB(),i=j.$ti,j=new C.bk(j,j.gD(0),i.i("bk<b0.E>")),h=a6.a,g=h.c,i=i.i("b0.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.GG(e.c,g))k.push(f)}j=a2.r
j=(j==null?a2.f:j).r
if(j==null)j="root"
i=a6.w
f=C.a([],x.dz)
e=C.a([],x.ow)
d=C.a([],x.ec)
a0=C.a([],x.il)
l=C.a([],l)
if(a5)l.push(a4)
D.c.v(l,k)
a5=x.N
m=new A.tb(n,a4,A.ewj(n,g,l,m.c),new A.lz(f,x.oO),g,j,A.e_X(),new A.aEd(C.H(a5,x.fQ),new A.lz(C.a([],x.mD),x.iT),new A.lz(C.a([],x.eE),x.cj),a4),a3,256,new A.lz(e,x.aK),new A.lz(d,x.bo),new A.lz(a0,x.du),m.i("tb<1>"))
A.Uj(i)
m.e=A.qZ(A.aZZ(i),a3,x.b)
w.sf1(m)
v=null
u=a6.f
if(u!=null&&J.aq(u)!==0)try{v=a2.axY(w.bj(),u,h)}catch(a1){w.bj().p()
throw a1}o.alo(w.bj())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dj(s),m=m.gS(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
j=k.a(i.z.fR(0,"/"))
j=j==null?a3:J.cZ(j,a5,l)
q=C.bR(j==null?D.zm:j,a5,l)
if(r.b==null)J.l2(q,"")
else J.bn(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
i.z.AQ(0,"/",q)}else{j=r.a
j=C.a6(j,"~","~0")
p=C.a6(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
i.z.AQ(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.avR(w.bj(),v)}catch(a1){o.a6g(n)
throw a1}},
bOB(d){var w=null,v=d.c
if(typeof v=="string")return this.bVG(v)
if(d.a.ac(0,B.bR)<0)throw C.y(A.cG("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aC,w,w,w))
return w},
bim(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.GG(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.kH("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bIT(d,e){var w,v,u,t,s,r=x.N,q=C.au(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cp(this.$ti.i("i4<1,j1>")).i("ks<1,2>")
t=C.H(r,x.ht)
for(r=new C.AR(q.gS(0),d.gaVy(),w.i("AR<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.ka(q.bm(0,s.a,new A.bp4(s)),new A.bp5(t))}return t},
bjD(d,e){var w,v,u,t,s=x.N,r=C.au(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=J.w(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cp(this.$ti.i("i4<1,j1>")).i("ks<1,2>")
t=C.H(s,x.dx)
for(s=new C.AR(r.gS(0),d.gaVy(),w.i("AR<1,2>")),w=w.y[1];s.t();){r=s.a
J.ka(this.ajg(r==null?w.a(r):r),new A.bp_(t))}return t},
ajg(d){return this.z.bm(0,d.a,new A.bp9(d))},
aKM(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.CL("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.t,B.aC,null,null,d))
return w},
axY(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ac(0,B.bR)>=0)for(w=0;w<a8.length;++w){v=J.w(a8[w],"id")
if(typeof v=="string"&&!A.x2(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.e2r(A.cG(u,a4,"VALIDATION_FAILED",C.a([A.ML("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bJT(a8[w],w,a7,a9))
r=C.G(a6.gbVH(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p)r.push(C.bg(J.w(s[p],a5)))
o=a3.bIT(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.bVM(s,n,o,q)
l=a7.b
k=x.N
j=C.au(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.I)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("R<1>")
g=C.cl(new C.R(j,new A.boR(a3,a7),r),r.i("J.E"))
r=g.a
if(r===0)return new C.a1Z(o,s,a9)
if(m!=null&&i&&r===1&&g.gd3(0)===l.a){r=C.H(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.I)(s),++p){f=s[p]
i=J.P(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.m(0,v,C.bf(a0?a1:d))}if(A.eLz(s,o,a3.ajg(l),m.gc73(),q,new A.boS(r,a6)))return new C.a1Z(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.fa(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aO(s,new A.boT(i))){h=i.aE()
a2=C.um(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.m(0,a5,i)
t.push(a2)}}r=C.G(s,x.G)
D.c.v(r,t)
A.eLi(s,o,a3.bjD(a7,r),t,q,a7.a)
return new C.a1Z(o,s,a9)},
avR(d,e){var w
A.Cv(new A.boQ(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bcJ(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ac(0,B.bR)>=0
v=w?B.dK_:B.dK5
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.I)(u),++n){m=u[n]
l=J.P(m)
k=l.h(m,"id")
k.toString
C.bf(k)
j=l.h(m,"component")
j.toString
C.bf(j)
i=w?C.bg(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bR(g,r,o)
break A}f=h
break A}h=f}f=C.H(r,q)
for(l=l.gbW(m),l=l.gS(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.m(0,d,e.b)}a0=a3.LC(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.rf(a1.c)===a0){A.Cv(new A.boP(a1,f,h))
continue}if(l)a2.aab(k)
a2.aNw(A.e_G(k,j,f,i,h))}},
bJT(d,e,f,g){var w,v,u,t
try{u=this.bJS(d,f,g)
return u}catch(t){u=C.a0(t)
if(u instanceof A.lW){w=u
throw C.y(A.e2r(w,e,f.a))}else if(u instanceof A.hT){v=u
throw C.y(v.rl(f.a))}else throw t}},
bJS(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.P(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cG("Component missing an 'id'.",s,r,B.aC,s,"/id",s))
w=o.h(d,q)
v=f.ac(0,B.bR)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cG("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aC,s,p,s))
u=e.Q.a.h(0,n)
C.bg(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cG("Cannot create component "+n+" without a 'component' type.",s,r,B.aC,s,p,s))
if(v&&o)throw C.y(A.cG("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aC,s,p,s))
if(!v){o=C.c9(d,x.N,x.X)
o.m(0,q,t)
this.Wr(e.LC(s,"Component '"+n+"'"),f).aWr(o)
return o}return this.bK1(d,n,t,e,f)},
bK1(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.boN(d,e,f,g),j="Component '"+e,i=g.LC(k,j+"'"),h=i.a69(f)
if(k!=null&&!J.eH(d,"@catalogId")&&h.k(0,m)){w=C.cl(h,x.N)
w.H(0,m)
h=w}v=i.aom(f)
u=A.esd(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.iX(J.iD(t),new A.bp6())){w=C.n(u.a)
throw C.y(A.cG(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aC,n,"/"+w,n))}A.Uj(t)}o.Wr(i,a0).aWr(o.bjy(d,i,g,h))
j=x.N
w=C.dU(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.H(j,x.X)
for(r=J.dj(d),r=r.gS(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.m(0,p,q.b)}o.bS8(j,e,i,i===g.b,new A.bp7(o,g),a0,"in component '"+e+"'")
return A.esf(d,h,k,t,v,f)},
boN(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.d3(d)
if(q.V(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cG("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aC,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a69(f).k(0,r)
if(v!==!0&&q.V(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cG("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aC,t,"/catalogId",t))
return w}return t},
bjy(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.d3(d)
v=w.V(d,n)&&w.V(d,o)}else v=!1
u=g.k(0,o)||v
w=C.H(x.N,x.X)
for(t=J.d3(d),s=t.gbW(d),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.m(0,q,r.b)}if(v)w.m(0,n,t.h(d,n))
else if(e!==f.b)w.m(0,n,e.a)
return w},
aMW(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.bpa(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.P(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eH(d,"@path"))A.esb(d,p+" at "+l,l)
t=l.length===0?null:J.w(d,"@call")
if(typeof t=="string")this.biB(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dj(d),w=w.gS(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a6(s,"~","~0")
s=v+C.a6(s,"/","~1")}else s=l
q.$2(r,s)}},
bS8(d,e,f,g,h,i,j){return this.aMW(d,B.ct2,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bCa(d,e,f,g){var w,v,u
A:{w=d instanceof A.j1
if(w){v=f
u=B.VD}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.VC===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
biB(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.P(d),e=f.h(d,j)
if(f.V(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cG(f,i,h,B.aC,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.V(d,"args")){f=B.mz
break A}if(x.f.b(s)){f=J.cZ(s,x.N,x.X)
break A}if(r)C.aF(A.cG(g+" has null 'args', and 'args' must be an object.",i,h,B.aC,i,a8+"/args",i))
f=C.aF(A.cG(g+" has non-object 'args'.",i,h,B.aC,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cG(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aC,i,a8,i))
if(D.b.O(a0,"@")){A.esg(a0,f,d,g,a8)
if(a3)this.Wr(a6,b1).aWs(d)
return}w=new A.boY(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bg(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("q<i4<1,j1>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.I)(a1),++o){n=a1[o]
if(n.y.V(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cG(m,i,h,C.a([A.ML("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.I)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a0(l)
if(k instanceof A.lW){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a18.prototype={
a6T(d,e){return C.aF(C.bP("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.b7H.prototype={}
A.XI.prototype={
R(){return"NodeState."+this.b}}
A.j3.prototype={
b_l(d){var w
if(this.Q)return
w=this.r
if(!A.eIv(w.cm(),d))w.ma(0,d)},
p(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bL8(w[v])
u.z=null
u.x.wC(u.a)},
bL8(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a0(u)
v=C.ak(u)
t=$.dYy()
t.co(D.P4,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aE(){var w,v,u,t=this,s=t.f
if(s!==B.nL)return C.a5(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a5(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cm()
if(v!=null)w.m(0,"metadata",v)
for(s=J.dj(t.r.cm()),s=s.gS(s);s.t();){u=s.gC(s)
w.m(0,u.a,A.dCm(u.b))}return w},
$imX:1}
A.c0O.prototype={
wC(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.G(o,x.kH)
D.c.a6(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.I)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a0(q)
u=C.ak(q)
p=$.dYy()
p.co(D.P4,t,v,u)}}}}}
A.l7.prototype={
auM(d){return this.as===d?this.at:null},
gwl(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.V2(C.a(v.x.split("/"),w),new A.b9y(),new A.b9z())
s=$.efX()
r=s.b.test(t)?C.b8(t,null):null
if(r!=null)return r}return null},
aOi(d){var w,v,u=this.y
u=u!=null&&u.ac(0,B.bR)>=0
w=x.N
v=x.X
return u?C.a5(["@path",d],w,v):C.a5(["path",d],w,v)},
UT(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ac(0,B.bR)>=0)w=typeof J.w(d,"@path")=="string"
else{w=J.P(d)
w=typeof w.h(d,"path")=="string"&&!w.V(d,"componentId")}return w},
UU(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ac(0,B.bR)>=0
v=J.P(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
SE(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ac(0,B.bR)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.aj(d);w.t();)i.push(l.SE(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.P(d)
if(typeof w.h(d,"path")=="string"&&!w.V(d,"componentId")&&!w.V(d,"@path"))return l.aOi(C.bf(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.H(v,t)
for(w=w.gbW(d),w=w.gS(w);w.t();){r=w.gC(w)
q=r.a
p=J.fF(q)
if(!p.u(q,k))s.m(0,p.n(q),r.b)}w=C.H(v,t)
if(i.b(u))for(i=J.dj(u),i=i.gS(i);i.t();){v=i.gC(i)
w.m(0,J.a1(v.a),l.SE(v.b))}s.m(0,k,w)
return s}if(typeof v=="string"){o=C.bf(w.h(d,"call"))
u=w.h(d,k)
n=w.h(d,j)
m=!D.b.O(o,"@")?l.as:null
w=x.N
v=x.X
t=C.H(w,v)
t.m(0,"@call",o)
if(n!=null)t.m(0,j,n)
else if(m!=null)t.m(0,j,m)
w=C.H(w,v)
if(i.b(u))for(i=J.dj(u),i=i.gS(i);i.t();){v=i.gC(i)
w.m(0,J.a1(v.a),l.SE(v.b))}t.m(0,k,w)
return t}i=C.H(x.N,x.X)
for(w=w.gbW(d),w=w.gS(w);w.t();){v=w.gC(w)
i.m(0,J.a1(v.a),l.SE(v.b))}return i},
al1(d){var w,v,u,t=null
for(w=J.aj(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.O(v,"@")&&!D.b.O(v,"@@")&&!B.HE.k(0,v)
else u=!1
if(u)throw C.y(A.cG(y.J+v+y.R+B.HE.a3(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aC,t,t,t))}},
Af(d){var w,v,u
if(D.b.O(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cJ(w,"/"))u=D.b.Z(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a2W(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a2R()
return f?B.fn:k}w=l.y
if(w!=null&&w.ac(0,B.bR)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path")){w=l.Af(A.dQ0(A.rD(d)).a)
l.On(w)
return l.a.fR(0,w)}if(w&&J.eH(d,"@call")){v=l.ak6(d)
if(v instanceof A.mk){l.aiR(v)
return f?B.fn:k}u=A.WF(A.rD(d))
if(l.ch&&!D.b.O(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.H(x.N,x.z)
for(w=u.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0),t=e+1;w.t();){r=w.d
s.m(0,r.a,l.a2W(r.b,t,!0))}if(A.zd(s,B.fn))return f?B.fn:k
if(A.zd(s,B.ob))return f?B.ob:k
q=l.boo(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.rD(d)
w=J.d3(p)
l.al1(w.gbX(p))
if(!l.qb(d,e))return d
q=C.H(x.N,x.z)
for(w=w.gbW(p),w=w.gS(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.O(n,"@@")?D.b.aA(n,1):n
q.m(0,m,l.a2W(o.b,t,f))}return q}}else{if(l.UT(d)){w=l.Af(C.bf(J.w(x.f.a(d),"path")))
l.On(w)
return l.a.fR(0,w)}if(l.UU(d)){u=A.WF(A.rD(x.f.a(d)))
s=C.H(x.N,x.z)
for(w=u.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0),t=e+1;w.t();){r=w.d
s.m(0,r.a,l.RD(r.b,t))}q=l.aAK(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.rD(d)
if(!l.qb(d,e))return d
q=C.H(x.N,x.z)
for(w=J.dj(p),w=w.gS(w),t=e+1;w.t();){o=w.gC(w)
q.m(0,o.a,l.RD(o.b,t))}return q}}if(x.j.b(d)){if(!l.qb(d,e))return d
w=[]
for(t=J.aj(d),o=e+1;t.t();)w.push(l.a2W(t.gC(t),o,f))
return w}return d},
RD(d,e){return this.a2W(d,e,!1)},
qb(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.iX(d,new A.b93(v,e))
if(x.f.b(d)){if(v.UT(d)||v.UU(d))return!0
w=v.y
if(w!=null&&w.ac(0,B.bR)>=0&&J.iX(J.iD(d),new A.b94()))return!0
return J.iX(J.hn(d),new A.b95(v,e))}return!1},
IU(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a2R()
w=f?B.fn:o
return A.qZ(w,o,x.X)}w=p.y
if(w!=null&&w.ac(0,B.bR)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path"))return p.aNb(p.Af(A.dQ0(A.rD(d)).a))
if(w&&J.eH(d,"@call")){v=p.ak6(d)
w={}
w.a=null
if(v instanceof A.mk){w.a=v
return A.zm(new A.b9q(w,p,f),x.X)}return p.aIf(A.WF(A.rD(d)),e,f,n)}if(w){u=A.rD(d)
w=J.d3(u)
p.al1(w.gbX(u))
if(!p.qb(d,e))return A.qZ(d,o,x.X)
t=C.H(x.N,x.kr)
for(w=w.gbW(u),w=w.gS(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.O(q,"@@"))q=D.b.aA(q,1)
t.m(0,q,p.IU(r.b,s,f,n))}return A.zm(new A.b9r(t),x.X)}}else{if(p.UT(d))return p.aNb(p.Af(C.bf(J.w(x.f.a(d),"path"))))
if(p.UU(d))return p.aIf(A.WF(A.rD(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.rD(d)
if(!p.qb(d,e))return A.qZ(d,o,x.X)
w=C.H(x.N,x.kr)
for(t=J.dj(u),t=t.gS(t),s=e+1;t.t();){r=t.gC(t)
w.m(0,r.a,p.bK_(r.b,s,n))}return A.zm(new A.b9s(w),x.X)}}if(x.j.b(d)){if(!p.qb(d,e))return A.qZ(d,o,x.X)
w=C.a([],x.j4)
for(t=J.aj(d),s=e+1;t.t();)w.push(p.IU(t.gC(t),s,f,n))
return A.zm(new A.b9t(w),x.X)}return A.qZ(d,o,x.X)},
a2X(d,e){return this.IU(d,e,!1,!1)},
bJZ(d,e,f){return this.IU(d,e,f,!1)},
bK_(d,e,f){return this.IU(d,e,!1,f)},
aIf(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.H(x.N,x.kr)
for(w=d.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.m(0,r,this.IU(q,t,u&&v.ac(0,B.bR)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.zm(new A.b9n(A.zm(new A.b9o(p,this,d,o,new A.b9p(p),f,g),w)),w)},
ak6(d){var w=null,v=J.P(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ac(0,B.bR)>=0)||typeof u!="string"||!D.b.O(u,"@")||!v.V(d,"catalogId"))return w
return new A.mk(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
aiR(d){this.d.$1(d)
return null},
afh(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ac(0,B.bR)>=0&&J.zF(f,"@")&&!J.B(f,"@index")){o=A.iY("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aDW(d,e)
return m}catch(l){m=C.a0(l)
if(m instanceof A.H_){w=m
v=i.aIJ(w,f)
if(v==null)throw l
if(a0)k=n&&o.ac(0,B.bR)>=0?i.r:h
else k=h
u=k
if(!A.dQ4(e)){if(u==null)throw l
A.e_V(g,e)}t=A.dQ1(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aTv(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.e_U(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aSb?o.cx:e
q=i.baV(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.e_U(q,a1)
return o}else throw l}}catch(l){p=C.a0(l)
if(i.ch&&A.dJu(p))throw l
i.IR(p,g)
o=a1?B.fn:h
return o}},
aAK(d,e){return this.afh(d,e,!1,!1,null,null,null)},
boo(d,e,f){return this.afh(d,e,!1,f,null,null,null)},
bOb(d,e){var w=new A.cjs(A.qZ(null,null,x.X),A.qZ(0,null,x.S))
d.d_(new A.b9w(w),new A.b9x(this,w,e),x.H)
return w},
a2R(){var w=null,v=new A.mk(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aNb(d){this.On(d)
return this.a.cbF(d,x.K)},
On(d){var w=this.e
if(w==null||this.a.aDk(A.b9F(d))||!this.f.E(0,d))return
w.$1(d)},
aDW(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ac(0,B.bR)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.aF(A.iY("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwl(0)
if(v==null)C.aF(A.cG("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aC,p,p,p))
return m?v:v+C.hI(w)}if(e.a>1000)throw C.y(A.iY("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ac(0,B.bR)>=0?d.d:p
if(u==null){if(l&&m.ac(0,B.bR)>=0&&q.as!=null){t=q.bSZ(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.auM(u)
if(s!=null){t=q.Sz(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.Sz(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aIJ(d,e){var w=this.y
if(!(w!=null&&w.ac(0,B.bR)>=0)||D.b.O(e,"@"))return null
if(d.Q!==e)return null
return d.f},
IR(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a0T
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mk(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.hT?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mk){u=d
break A}if(d instanceof A.zG){u=d instanceof A.H_&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mk(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.hT){u=new A.mk(e,s,d.a,r,d,s,s)
break A}u=new A.mk(e,s,J.a1(d),r,d,s,s)
break A}this.d.$1(u)},
baV(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aTv(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.dQ1(s,e,f)
q=new A.a04(s,A.qZ(null,null,x.X),A.qZ(0,null,x.S))
m.d.m(0,r,q)
w=new A.Oo(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a0(p)
t=C.ak(p)
m=C.zg(u,t)
o=new C.aT($.b9,x.ny)
o.n2(m)
v=o}v.d_(new A.b9_(n,q,r),new A.b90(n,new A.b91(n,r,q),q,d),x.H)
return q},
ca_(d){return A.zm(new A.b9B(this.bJZ(d,0,!0)),x.i2)},
BW(d,e,f,g){return this.bom(d,e,f,g)},
bol(d,e,f){return this.BW(d,e,null,f)},
bom(b6,b7,b8,b9){var w=0,v=C.l(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$BW=C.h(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fn:null
if(b7>1000){q.a2R()
u=b3
w=1
break}a4=q.ak6(b6)
if(a4 instanceof A.mk){q.aiR(a4)
u=b3
w=1
break}p=A.WF(A.rD(b6))
a5=p.b
a6=C.N(a5).i("bt<1,2>")
a7=C.G(new C.bt(a5,a6),a6.i("J.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.I)(a5),++a8){l=a5[a8]
J.bh(m,l.b)}a5=q.y
a5=a5!=null&&a5.ac(0,B.bR)>=0
k=q.aiZ(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$BW)
case 10:w=8
break
case 9:c2=k
case 8:n=c2
t=2
w=6
break
case 4:t=3
b4=s.pop()
j=C.a0(b4)
q.IR(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ac(0,B.bR)>=0)if(!J.iX(n,A.eci())){a6=b8==null?null:b8.ga4y()
a6=a6===!0}else a6=!0
else a6=!1
if(a6){u=b3
w=1
break}a6=C.H(x.N,x.z)
for(b0=0;b0<J.aq(o);++b0)a6.m(0,J.w(o,b0).a,J.w(n,b0))
i=a6
h=null
g=null
f=null
e=i
try{if(a5&&m.ac(0,B.bR)>=0&&D.b.O(p.a,"@")&&p.a!=="@index"){m=A.iY("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aDW(p,i)}catch(c0){a6=C.a0(c0)
if(a6 instanceof A.H_){d=a6
f=q.aIJ(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ac(0,B.bR)>=0?q.r:null
g=b1
if(g==null)throw c0
A.e_V(p.a,i)
m=d
b2=i
e=m instanceof A.aSb?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a0(c0)
a1=C.ak(c0)
q.IR(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.Oo(p.a,e,p.c,f,!0)),$async$BW)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$BW)
case 21:h=c2
case 20:case 16:t=2
w=14
break
case 12:t=11
b5=s.pop()
a2=C.a0(b5)
a3=C.ak(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.pa&&m.f===B.rQ)){m=b8==null?null:b8.ga4y()
m=m===!0}else m=!0
if(m){u=B.fn
w=1
break}m=g!=null?a2:new A.a0T(a2,a3)
q.IR(m,p.a)
u=B.fn
w=1
break
w=14
break
case 11:w=2
break
case 14:if(x.a.b(h)){m=h
h=m.gB(m)}u=h
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$BW,v)},
aI9(d,e,f,g){var w,v,u=this
if(e>1000){u.a2R()
return g?B.fn:null}w=u.y
if(w!=null&&w.ac(0,B.bR)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path")){w=u.Af(A.dQ0(A.rD(d)).a)
u.On(w)
return u.a.fR(0,w)}if(w&&J.eH(d,"@call"))return u.aI6(d,e,f,g)
if(w){v=A.rD(d)
u.al1(J.iD(v))
if(!u.qb(d,e))return d
return u.aI8(v,e,f,g,!0)}}else{if(u.UT(d)){w=u.Af(C.bf(J.w(x.f.a(d),"path")))
u.On(w)
return u.a.fR(0,w)}if(u.UU(d))return u.bJL(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.rD(d)
if(!u.qb(d,e))return d
return u.bJM(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qb(d,e))return d
return u.aiZ(d,e+1,f,g)}return d},
bJN(d,e,f){return this.aI9(d,e,null,f)},
aI6(d,e,f,g){var w=this.BW(A.rD(d),e,f,!0)
if(g)return w
return w.b3(new A.b98(),x.X)},
bJL(d,e,f){return this.aI6(d,e,null,f)},
aI8(d,e,f,g,h){var w=J.d3(d),v=new A.b9a(h,J.kb(w.gbX(d))),u=this.aiZ(J.kb(w.gey(d)),e+1,f,g)
return x.e7.b(u)?u.b3(v,x.P):v.$1(u)},
bJM(d,e,f,g){return this.aI8(d,e,null,f,g)},
aiZ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.bUF(f),m=J.P(d),l=C.dh(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.b9l(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga4y()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aI9(m.h(d,w),e,n,g)}catch(p){u=C.a0(p)
t=C.ak(p)
n.b=!0
if(J.aq(k)===0)throw p
return C.ey(k,!1,r).b3(new A.b9h(u,t),x.W)}if(s.b(v)){o=w
J.bh(k,v.d_(new A.b9i(j,o),new A.b9j(n),r))}else j.$2(w,v)}if(J.aq(k)===0)return l
return C.ey(k,!1,r).b3(new A.b9k(l),x.W)},
bJO(d,e,f,g){var w,v,u,t=[],s=new A.b9b(t,f),r=new A.b9e(this,d,e,f,new A.b9d(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.b9c(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
aWz(){var w=this
return A.a6y(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
Sz(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.auM(d):null
else w=e
return A.a6y(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bSZ(d){return this.Sz(d,null)},
aVx(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a5(["event",C.a5(["name",d,"context",C.H(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bR(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.w(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aI7(C.bR(s,v,u),e)
if(x.c4.b(q))return q.b3(new A.b9A(t),x.dZ)
if(q==null)return p
w=C.c9(t,v,u)
w.m(0,"event",q)
return w}if(t.V(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aI7(t,e)}return p},
aI7(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bR(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.aj(J.iD(m));v.t();)w.push(J.a1(v.gC(v)))
u=w}else u=D.t
t=n.V(0,o)
s=new A.b99(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.hn(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ac(0,B.bR)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.I)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bJO(w,0,l,v)
return x.e7.b(p)?p.b3(s,x.dZ):s.$1(p)}}
A.aNp.prototype={
n(d){return"<"+this.a+">"},
gbK(d){return this.a}}
A.a0T.prototype={$ibw:1}
A.bUF.prototype={
ga4y(){if(!this.b){var w=this.a
w=w==null?null:w.ga4y()
w=w===!0}else w=!0
return w}}
A.cjs.prototype={}
A.a04.prototype={}
A.aeN.prototype={
aTv(d,e,f){var w
if(!A.dQ4(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.dQ1(d.a,w,f))},
b_T(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.H(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.H(0,d)
w.m(0,d,e)
for(v=new C.fa(w,w.r,w.e),u=0;v.t();)if(!v.d.e)++u
v=C.N(w).i("bs<1>")
v=C.G(new C.bs(w,v),v.i("J.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.I)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.H(0,q);--u}}}}
A.aSb.prototype={}
A.CY.prototype={
R(){return"Behavior."+this.b}}
A.ko.prototype={}
A.nJ.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.nJ&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aP(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aE(){return C.a5(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.awq.prototype={
w1(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.kZ(0,w.gbCY())
w.aHp()},
bCZ(d){return this.aHp()},
aHp(){if(this.x)return
A.Cv(new A.bgR(this))},
aA5(){var w,v=this.f,u=C.G(v,x.lD)
D.c.a6(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.I)(u),++w)u[w].$0()},
afP(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.kZ(0,new A.bhk(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aIb(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.lX&&c7.d)
else w=!1
if(w)return c7.a===B.lX?B.arJ:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ac(0,B.bR)>=0
t=w.a2X(c6,0)
if(x.f.b(c6))if(u)w=J.eH(c6,c1)
else{w=J.d3(c6)
w=w.V(c6,c2)&&!w.V(c6,c3)}else w=!1
if(w)s=C.bf(J.w(c6,u?c1:c2))
else s=c0
w=new A.bh8(b9,c7,s)
r=b9.afP(t,new A.bgU(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a3(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.km.jn(p.b,c6))return p.a
v=new A.bgV(b9,c6)
w.m(0,q,new C.aQc(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.P(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.zE(w.gbX(c6),new A.bgW())}else w=!1
if(w){w=C.bR(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.aF(A.cG('ChildListTemplate "componentId" must be a String, got '+J.b6(o).n(0)+".",c0,c4,B.aC,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.aF(A.cG('ChildListTemplate "path" must be a String, got '+J.b6(n).n(0)+".",c0,c4,B.aC,c0,c0,c0))
w=b9.a.c
v=new A.bh3(b9,new A.b75(o,n))
r=b9.afP(w.a2X(w.aOi(n),0),new A.bgX(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.oe(c6,1e4)
v=w.$ti.i("ab<at.E,nJ>")
w=C.G(new C.ab(w,new A.bgY(b9),v),v.i("at.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dv(c6,x.X):D.kJ
l=C.a([],x.kc)
k=new A.bgS(l)
j=new A.bh5(b9,c8,k)
for(w=J.P(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.iX(J.iD(a1),new A.bgZ())){a2=C.G(c8,d)
a2.push(D.m.n(a0))
a2=D.c.a3(a2,"/")
i.pw(A.CM(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.b6(a1).n(0)+".","/"+a2,e))
continue}a2=J.d3(a1)
a3=a2.V(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.d3(a3)
if(!(a4.V(a3,c1)&&!a4.V(a3,"@call"))){a4=a4.V(a3,c2)&&!a4.V(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a1(a6).length!==0?J.a1(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wJ)
a2=new A.bh4(a9,a8)
b1=b9.afP(h.ca_(a3),new A.bh_(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bh0(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.H(w,x.z)
b3=c7.b
if(b3==null)b3=C.H(w,x.o)
for(v=J.dj(c6),v=v.gS(v);v.t();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.ko(B.x2,c0,c0,!1,!1)
i=i.b
h=C.G(c8,w)
h.push(b4)
b6=b9.aIb(i,b5,h,!1,b2)
if(b5.a!==B.tw)b2.m(0,b4,b6)}for(w=new C.bt(b3,C.N(b3).i("bt<1,2>")).gS(0);w.t();){b7=w.d
if(b7.b.a===B.lX&&!b2.V(0,b7.a))b2.m(0,b7.a,B.arJ)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.ko(B.x2,c0,c0,!1,!1)
w=J.el1(c6)
return w.gbW(w).dK(0,new A.bh1(b9,b8,c8,!1),x.X).bp(0)
case 4:return c6}},
aIa(d,e,f,g){return this.aIb(d,e,f,g,null)},
akG(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.f()
v=w.lJ()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.ma(0,this.bj7(u,d,e))},
bj7(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bR(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.P(p)
if(s.b(m.h(p,n)))l=C.bR(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.iK(r.a(m.h(p,n)),!0,q):C.H(w,v)
m.m(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eT(n,i,i)
m=J.P(p)
if(s.b(m.h(p,k)))l=C.bR(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.iK(r.a(m.h(p,k)),!0,q):C.H(w,v)
m.m(p,k,l)
p=m.h(p,k)}}j=D.c.gam(e)
if(s.b(p))J.bn(p,j,f)
else if(t.b(p))J.bn(p,C.eT(j,i,i),f)
return u},
a3f(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.v2(x.gF),g=f==null
h.v(0,g?C.au(x.K):f)
if(d==null||!h.E(0,d))return new A.ko(B.x2,i,i,!1,!1)
w=j.d
w===$&&C.f()
v=w.kV(d)
if(w.aa2(v) instanceof A.vZ)return new A.ko(B.aFy,i,i,!1,!1)
if(D.c.aO(v,new A.bha(f)))return new A.ko(B.x2,i,i,!1,!1)
h.v(0,v)
if(w.c3m(v))return new A.ko(B.tw,i,i,!1,!1)
if(A.q9(v,"/$defs/Action"))return new A.ko(B.VZ,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ac(0,B.bR)>=0
s=j.bjf(d)
if(A.q9(v,"/$defs/DynamicBoolean"))return new A.ko(B.lX,i,i,!0,!1)
if(A.q9(v,"/$defs/DynamicString")&&!D.c.aO(B.a60,new A.bhb(j,v))&&!D.c.aO(s,new A.bhc(j,t)))return new A.ko(B.lX,i,i,!1,!0)
if(D.c.aO(B.a60,new A.bhd(j,v)))return new A.ko(B.lX,i,i,!1,j.byu(d,e,f))
if(!g&&D.c.aO(v,A.eNB()))return new A.ko(B.VZ,i,i,!1,!1)
if(D.c.aO(s,new A.bhe(j,t))){r=D.c.aO(s,new A.bhf(j,t))
q=D.c.aO(s,new A.bhg(j,t))
p=D.c.aO(s,new A.bhh(j,t))
o=D.c.aO(s,new A.bhi(j,t))
g=r&&!q
return new A.ko(B.lX,i,i,g,!r&&p&&!o)}n=w.Lm(v)
if(D.c.aO(v,new A.bhj())||n.a!==0){m=C.H(x.N,x.o)
for(g=new C.bt(n,C.N(n).i("bt<1,2>")).gS(0);g.t();){l=g.d
w=l.a
m.m(0,w,j.a3f(l.b,w,h))}return new A.ko(B.Bt,m,i,!1,!1)}k=w.a87(0,v)
if(k!=null)return new A.ko(B.aFz,i,j.a3f(k,i,h),!1,!1)
return new A.ko(B.x2,i,i,!1,!1)},
bLP(d){return this.a3f(d,null,null)},
byu(d,e,f){var w,v,u,t,s,r,q,p,o=new C.v2(x.gF)
o.v(0,f==null?B.dKM:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.P(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.iX(r,new A.bgQ(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.f()
p=s.kV(C.a5(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
HU(d,e){var w,v,u,t,s=this.d
s===$&&C.f()
w=s.kV(d)
if(A.q9(w,"/$defs/DataBinding")||A.q9(w,"/$defs/FunctionCall"))return!0
v=s.Lm(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
bjf(d){var w=C.a([],x.d)
new A.bgP(this,new C.v2(x.gF),w).$1(d)
return w},
bQL(d){var w,v,u=J.P(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bK7(d){var w,v,u,t,s=J.w(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.f()
v=x.N
u=w.kV(C.a5(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.P(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
RL(d){return this.bLa(d)},
bLa(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$RL=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.aWz().bol(d,0,!1),$async$RL)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a0(h)
if(q instanceof A.pa&&q.f===B.rQ){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.pa?q.e:null
l=r.a
k=l.a
j=q instanceof A.pa?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pw(A.CM(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$RL)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$RL,v)},
bJU(d,e,f){var w=d.aVx(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.UT(e))return d.aVx(d.RD(e,0),f)
return null},
p(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.uu(0)
v.r=null
v.aA5()}}
A.aiU.prototype={}
A.a9S.prototype={
b7g(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.YB(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.kZ(0,new A.brr(v))
v.y!==$&&C.c0()
v.y=w
u=u.c.kZ(0,new A.brs(v))
v.z!==$&&C.c0()
v.z=u
v.a3c(new A.brt(v))},
a3c(d){var w=this
if(w.as)return;++w.CW
try{A.Cv(d)}finally{if(--w.CW===0&&w.at)w.p()}},
aiQ(d,e,f,g){var w
if(!this.cx.bm(0,new C.Y(e,f),new A.brp()).E(0,d))return
w=this.a
w.pw(A.CM(d,null,null,g,null,w.a))},
bJx(d){var w
if(this.as)return
w=this.a
w.pw(A.e_F(w,d))},
bJz(d){if(this.as||!this.db.E(0,d))return
this.a.an6(new A.Uv("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bJA(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pw(A.CM("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
afw(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bIN()
w.bOK()},
bIN(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("j3<1>")
for(;;){if(!(h.a!==0&&q.a<p&&!i.as&&!i.at))break
w=q.a
n=C.G(h,o)
v=n
u=!1
for(m=v,l=m.length,k=0;k<m.length;m.length===l||(0,C.I)(m),++k){t=m[k]
if(i.as||i.at)break
s=q.h(0,t)
if(s==null||t.Q){h.H(0,t)
u=!0
continue}j=q.a
if(j>=p)break
r=j
i.a1E(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bOK(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.Hx(new A.brq(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bJA()},
ZV(d){var w,v,u,t=this.$ti.i("q<j3<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bp(u,C.N(u).i("bp<2>")))}return s},
p(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.Cv(new A.bru(w))},
adC(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bCh(v.a.y,"/",B.dDw,null)
if(w.Q||!v.d.V(0,w))return
v.Q=v.d.h(0,w)
v.c.ma(0,w)},
bCW(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.adC()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gS(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a1E(u)}}finally{--r.ch
r.afw()}},
bCX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cZ(q,new A.brn(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("j3<1>")
w=C.au(q)
v=!1
q=C.G(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.I)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.bh(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.ma(0,null)
j.P_(t)
if(o.h(0,q.y)!=null)j.adC()}}for(q=w,q=C.dd(q,q.r,C.N(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a1E(r)}}finally{--j.ch
j.afw()}},
aFq(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aHG(j.aGK(d,e,B.Rg,a1),f,a1,g,B.zn)
if(g!=null){j.w.bm(0,d,new A.brd(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.rf(h.c)}catch(p){i=C.a0(p)
if(i instanceof A.zG){v=i
j.aiQ("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aHH(j.aij(d,e,B.Rh,A.zm(new A.bre(h),x.b),a1,i),h,f,a1,g,B.zn).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.aiQ("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aHH(j.aij(d,e,B.Rh,A.zm(new A.brf(h),x.b),a1,i),h,f,a1,g,B.zn).a}j.cx.H(0,new C.Y(d,e))
n=w.ca1(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.b7H(i,h,A.eM5(i,e,A.enB(i),a0,j.gbJw(),j.gbJy(),n))
n=A.e2A(A.e9R(d,e,a1),d,h.b,e,B.mz,o,B.nL,A.zm(new A.brg(h),x.b),j.$ti.c)
n.y=t
s=j.aiF(n,h,f,a0,a1,g,w.gapW().aR4(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.awq(i,n,C.a([],x.u),C.H(m,x.lQ))
k=i.a
i=i.b
w=k.rf(i.c)
k=w.gaaS()
l.d=A.euD(n,w.gJS(),k)
i=A.eqA(l.bLP(n),w.aom(i.b))
l.c!==$&&C.c0()
l.c=i
m=A.qZ(C.H(m,x.z),null,x.P)
l.e!==$&&C.c0()
l.e=m
l.w1()
r=l}catch(p){j.P_(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.p()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.f()
q=i.abN(new A.brh(j,s))}catch(p){r.p()
j.P_(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.p()}else s.y=q
return s.a},
bCh(d,e,f,g){return this.aFq(d,e,f,g,null,1)},
bjx(d){var w,v
try{w=this.a.rf(d.c).x.h(0,d.b)
return w}catch(v){if(C.a0(v) instanceof A.zG)return null
else throw v}},
aij(d,e,f,g,h,i){return A.e2A(A.e9R(d,e,h),d,i,e,B.mz,null,f,g,this.$ti.c)},
aGK(d,e,f,g){return this.aij(d,e,f,null,g,"Placeholder")},
aiF(d,e,f,g,h,i,j){var w=this,v=d.f===B.GS?w.cx.h(0,new C.Y(d.b,d.d)):null,u=w.$ti,t=new A.aiU(d,f,h,i,j,e,g,v,C.H(x.U,u.i("j3<1>")),C.au(x.N),u.i("aiU<1>"))
w.d.m(0,d,t)
w.e.m(0,f,d)
w.f.bm(0,d.b,new A.bro(w)).E(0,d)
return t},
aHG(d,e,f,g,h){return this.aiF(d,null,e,null,f,g,h)},
aHH(d,e,f,g,h,i){return this.aiF(d,e,f,null,g,h,i)},
biJ(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.byy(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.nL){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.ZV(e):B.abz
r=new C.R(s,new A.br6(g),C.a2(s).i("R<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("q<j3<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.aiQ("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aHG(g.aGK(d,a0,B.GS,a3),a1,a3,a2,B.zn)
return t.a}catch(n){u.jR(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bjx(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.nL
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.Rg))if(!t)if(l==null)if(j===B.Rh){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.Rg){g.w.bm(0,d,new A.br7(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.ZV(e):B.abz
r=new C.R(s,new A.br8(g),C.a2(s).i("R<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("q<j3<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aFq(d,a0,a1,a2,a4,a3)
return t}catch(n){u.jR(v)
throw n}},
byy(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
bje(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.au(x.U)
if(a3===0)return a4
w=new A.brb(C.H(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dj(a5.e),v=v.gS(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.wo){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aG(q,a1,a1),p,u))return a4
continue}if(o instanceof A.vZ){if(!s.b(p))continue
r=J.P(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.nJ){if(w.$3(new C.aG(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aG(q,a1,a1),l,u))return a4}continue}r=o instanceof A.DS
k=a1
j=a1
if(r){i=o.gbX(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.P(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aG(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.N(k),f=new C.q2(k,k.r,g.i("q2<1>")),f.c=k.e,e=J.P(l),g=g.c;f.t();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aG(q,m,d),a0,u))return a4}}}}return a4},
a1E(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bBg(d)}finally{--w.ch
w.afw()}},
bBg(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.f()
c7=c7.cm()
w=c7}if(w==null)w=B.mz
c7=x.N
v=x.X
u=C.bR(w,c7,v)
t=C.au(c7)
s=c4.$ti
r=s.i("q<j3<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.bje(c8,u)
o=C.H(c7,x.S)
for(n=c8.z,n=new C.bt(n,C.N(n).i("bt<1,2>")).gS(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.m(0,j,(k==null?0:k)+1)}else for(k=c4.ZV(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.I)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.H(x.U,s.i("j3<1>"))
s=x.S
e=C.H(c7,s)
c6.b=!1
d=new A.brk(c6,c8,e)
a0=new A.brm(c6,c4,C.H(x.ot,s),c8,f,q,e)
for(s=J.dj(c8.e),s=s.gS(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.wo){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aG(a2,c5,c5),a3,m)
if(a5!=null)u.m(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.vZ){if(!i.b(a3))continue
a1=J.P(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.nJ){b0=a9.c
a5=a0.$4$index(new C.aG(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aG(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.m(0,a2,a7)
continue}a1=a4 instanceof A.DS
b1=c5
if(a1){b2=a4.gbX(0)
b3=a4.b
b1=b3
b4=b2}else b4=c5
if(a1){if(!i.b(a3))continue
a1=J.P(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
b5=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aG(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.N(b4),b6=new C.q2(b4,b4.r,b0.i("q2<1>")),b6.c=b4.e,b7=J.P(a9),b0=b0.c,a7=c5;b6.t();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bR(a9,c7,v)
a5=a0.$3(new C.aG(a2,a8,b8),b9,m)
if(a5!=null)a7.m(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.m(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.jR(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bt(v,C.N(v).i("bt<1,2>")).gS(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.nL)t.E(0,r.b)}for(v=C.dd(t,t.r,t.$ti.c),s=f.$ti.i("bp<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bp(f,s).aO(0,new A.brl(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gad(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cm()
c7=C.G(new C.bs(u,C.N(u).i("bs<1>")),c7)
v=c7.length
s=J.P(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.I)(c7),++h){a2=c7[h]
u.m(0,a2,A.dVb(s.h(c3,a2),u.h(0,a2)))}n.b_l(new C.m8(u,x.bj))
if(!n.Q)c4.bAI(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.I)(c0),++h)c4.P_(c0[h])},
bAI(d){new A.brj(this).$2(d,"")},
aeU(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.G(new C.bp(v,C.N(v).i("bp<2>")),l.$ti.i("j3<1>"))
w.z.a6(0)
v=w.y
if(v!=null)v.$0()
w.y=null
v=w.x
if(v!=null)v.p()
v=l.e
t=w.b
if(v.h(0,t)===d)v.H(0,t)
v=l.f
t=d.b
s=v.h(0,t)
r=s!=null
if(r){s.H(0,d)
if(s.gad(s))v.H(0,t)}for(v=w.Q,v=C.dd(v,v.r,C.N(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gad(n))q.H(0,o)}}if(e&&d.f===B.GS)if(!(r&&s.aO(0,new A.bri(l,d)))&&l.cx.h(0,new C.Y(t,d.d))==w.w)l.cx.H(0,new C.Y(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.I)(u),++m)l.aeU(u[m],e)
d.p()},
P_(d){return this.aeU(d,!0)}}
A.lG.prototype={
ga_H(){return B.f2Q},
u(d,e){if(e==null)return!1
if(!(e instanceof A.lG))return!1
if(this.ga_H()!==e.ga_H())return!1
return A.dVm(this.a,e.a)},
gG(d){return C.aP(this.ga_H(),A.dVn(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a02.prototype={
ga_H(){return B.f33},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a02))return!1
if(this.c!==e.c)return!1
return this.b2G(0,e)},
gG(d){return C.aP(A.lG.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.bdd.prototype={}
A.bBn.prototype={
c0Q(d){var w,v,u,t=d.b,s=t.a
if(!this.d.V(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.ev0(w.a)
if(u==null)u=B.arT
this.ajf(s,A.pb(v,u,null,null,w.aE(),s,null))
return}this.bL5(s,t.b)},
Up(d,e,f){return this.c0T(d,e,f)},
c0T(d,e,f){var w=0,v=C.l(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Up=C.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.aje(d,f,k),$async$Up)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a0(h)
if(m instanceof A.pa){q=m
i=new A.H0(j,null,new A.Us(q.f.c,q.a))}else{p=m
o=p instanceof A.hT?p.a:J.a1(p)
m=J.aq(o)===0?y.X:o
i=new A.H0(j,null,new A.Us("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aBF(i,d.a)
w=8
return C.b(r.a_D(l),$async$Up)
case 8:u=l
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Up,v)},
aje(d,e,f){return this.boA(d,e,f)},
boA(d,e,f){var w=0,v=C.l(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aje=C.h(function(a0,a1){if(a0===1)return C.i(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.pb("RpcHandler is disposed.",B.arS,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.pb("Surface not found: "+q,B.jV,null,null,null,null,null))
s=null
try{s=A.WF(d.d)}catch(g){h=C.a0(g)
if(h instanceof A.hT){r=h
throw C.y(A.pb(r.a,B.jV,null,null,null,null,null))}else throw g}n=s.a
m=t.bJR(s.d,n,e)
q=m.f.c
p=d.a
if(!A.GG(q,p)){h=q
throw C.y(A.pb("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.jV,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.pb("Function not found: "+n,B.jV,null,null,null,null,null))
t.ay3(l,n,f)
t.biA(s.b,e,m,f)
h.a=h.b=null
q=t.bln(e,m,p,f,new A.bBr(h))
k=A.a6y(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bBw(m,e),q.y,q.f).Sz(m.a,A.Vm(m))
j=t.bJQ(s.b,k,new A.bBs(h),new A.bBt(h))
i=A.e_f(m,l,j)
q=J.P(i)
if(q.gby(i))throw C.y(A.pb("Invalid function arguments for '"+n+"': "+q.dK(i,new A.bBu(),x.N).a3(0,"; "),B.jV,null,null,null,null,null))
h.a=h.b=null
u=t.a11(d.c,l,j,k,new A.bBv(h))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aje,v)},
ay3(d,e,f){var w=null,v=A.pb("Function '"+e+y.Y,B.jV,w,w,w,w,w)
throw C.y(v)},
biA(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.N(d).i("bp<2>")
o=C.G(new C.bp(d,o),o.i("J.E"))
w=C.a2(o).i("ef<1>")
o=new C.ef(o,w)
o=new C.bk(o,o.gD(0),w.i("bk<at.E>"))
w=w.i("at.E")
while(o.t()){v=o.d
p.push(new C.ajU(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.by4(t.b,e,f,g)
for(w=J.P(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.ajU(o,w.h(s,r)))}if(u)throw C.y(A.pb(y.o,B.zG,q,q,q,q,q))},
by4(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kJ
v=J.P(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.O(u,"@")){t=this.bJY(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.ay3(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kb(J.hn(r))
return r!=null?[r]:D.kJ}return J.kb(v.gey(d))},
bJY(d,e,f){var w,v="catalogId",u=null,t=J.P(d),s=t.h(d,v)
if(t.V(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bJQ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.H(x.N,x.z)
for(p=new C.bt(d,C.N(d).i("bt<1,2>")).gS(0);p.t();){o=p.d
o.toString
v=o
J.bn(w,v.a,e.RD(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bD(t)?j:t
o=g.$0()!=null?B.jV:B.zG
o=A.pb(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a0(m)
if(p instanceof A.pa)throw m
else{s=p
l=g.$0()
r=l==null?A.dXq(s):l
q=r instanceof A.hT?r.a:J.a1(r)
p=J.bD(q)?j:q
o=A.dJu(r)?B.jV:B.zG
throw C.y(A.pb(p,o,r,k,k,k,k))}}},
a11(d,e,f,g,h){return this.byn(d,e,f,g,h)},
byn(d,e,f,g,a0){var w=0,v=C.l(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a11=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a6T(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a11)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bD(p)?y.X:p
l=A.pb(l,B.jV,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.H0(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a0(h)
if(l instanceof A.pa)throw h
else{o=l
j=a0.$0()
n=j==null?A.dXq(o):j
m=n instanceof A.hT?n.a:J.a1(n)
l=J.bD(m)?y.X:m
i=A.dJu(n)?B.jV:B.zG
throw C.y(A.pb(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a11,v)},
bJR(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.bk(t,t.gD(0),s.i("bk<b0.E>")),s=s.i("b0.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.pb("Catalog not found: "+d,B.jV,q,q,q,q,q))}throw C.y(A.pb("No catalog available for function resolution.",B.jV,q,q,q,q,q))},
bln(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b0x(d.x)
return A.e_T(w,new A.bBo(d),"/",new A.bBp(e,d),!1,h,v)}w=A.e_X()
v=A.Vm(e)
u=A.b0x(f)
if(u==null)u=B.bR
return A.e_T(w,v,"/",new A.bBq(e),!1,h,u)},
a_D(d){return this.bnA(d)},
bnA(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a_D=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.dc(q,x.H),$async$a_D)
case 7:t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a_D,v)},
bVv(d){var w,v,u=null,t=this.d,s=C.G(new C.bs(t,C.N(t).i("bs<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.I)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.ajf(w,new A.pa(B.rQ,u,q,"CANCELLED",u,u,w))}},
fn(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.G(new C.bs(w,C.N(w).i("bs<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
s.ajf(t,new A.pa(B.rQ,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
p(){return this.fn(null)},
aIN(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.T(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.iN(e,f)
else w.cM(0,g)},
ajf(d,e){return this.aIN(d,e,null,null)},
bL5(d,e){return this.aIN(d,null,null,e)}}
A.tX.prototype={}
A.De.prototype={}
A.Se.prototype={
gbK(d){return this.b}}
A.cy6.prototype={
a4o(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.a4o(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cZ(d,w,v)
t=C.H(w,v)
for(s=u.gbW(u),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.m(0,q,this.a4o(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bxb(p,e)
if(o==null)return t
w=C.H(w,v)
w.m(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bxb(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.cd(d,"#"),h=i<0,g=h?d:D.b.Z(d,0,i),f=h?"":D.b.aA(d,i+1),e=m.bn4(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.kH(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a3s(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.O(f,"/$defs/")){r=m.b
h=J.bD(r)
if(h)return l
q=new A.Se(r,"commonTypes")
t=A.a3s(r,f)}else q=e
h=!s.b(t)
if(h&&B.dLn.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.Se(p,"fallbackCommonTypes")
t=A.a3s(p,f)}if(!s.b(t))throw C.y(A.kH(k+d+"'",l,l,j,l,l))
o=m.blL(w)
v.m(0,w,o)
h=m.d
h.m(0,o,l)
v=x.N
s=x.X
n=C.c9(J.cZ(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.m(0,o,m.a4o(n,q))
return o},
bn4(d,e){var w,v
if(d.length===0)return e
if(D.b.cJ(d,"common_types.json")){w=this.b
v=J.bD(w)
return v?null:new A.Se(w,"commonTypes")}if(D.b.cJ(d,"catalog.json"))return new A.Se(this.a,"catalog")
return null},
blL(d){var w,v,u=C.S("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a6(d,u,"_")
u=this.d
if(!u.V(0,t))return t
for(w=2;;++w){v=t+w
if(!u.V(0,v))return v}}}
A.a_O.prototype={
n(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.XZ.prototype={
aWr(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.btc(a6)
a5.toString
x.G.a(a5)
w=J.P(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.x2(v,!1))A.B1("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.B1(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.x2(t,!1))A.B1(a0,e,"Component type '"+t+d)
if(u){if(w.V(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.B1("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a69(t).k(0,a2)&&w.V(a5,a2)&&typeof w.h(a5,a2)!="string")A.B1("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a69(t):D.r
q=u&&f.a.aom(t)
if(u){A.etb(a5,r,v)
A.et8(a5,r,v)}p=f.gbK4().h(0,t)
o=p==null
if(o&&!f.d.d)A.B1(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.V(a5,"@checks"))A.B1("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.r:A.etd(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cxI
l=C.H(x.N,x.X)
for(j=w.gbW(a5),j=j.gS(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.m(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.Ss(l,"",g,v,!0)
if(o){if(u)f.aMX(a5,r,v,!0,g)
return}w=f.a
A.e2Z(A.aC4(A.etj(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.biF(l,n,p,v,t)
if(u){for(w=new C.o8(A.aqC(a5,J.w(A.dW4(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.x2(o,!1)){u=u.b
l=C.a6(u,"~","~0")
A.B1("/"+C.a6(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aMX(a5,r,v,q,g)}},
biF(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.ik(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dLc.k(0,u)&&!e.k(0,u)){t=C.a6(u,"~","~0")
A.B1("/"+C.a6(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gad(e)||J.B(J.w(f,"additionalProperties"),!0))return
for(w=new C.ik(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a6(u,"~","~0")
A.B1("/"+C.a6(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aMX(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.are],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dwu)
m.push(B.arg)
if(!e.k(0,"metadata"))m.push(B.dy7)
if(g)m.push(B.arf)
if(g&&!e.k(0,"checks"))m.push(B.dwT)
for(w=m.length,v=J.d3(d),u=0;u<m.length;m.length===w||(0,C.I)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.V(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.Ss(o,"/"+C.n(p),h,f,!0)
t=this.gbK5().h(0,r)
t.toString
n=C.n(p)
A.e2Z(A.aC4(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.etg(o,p,f)}},
cbu(d,e,f,g){var w=A.btc(e)
w.toString
return this.ae3(d,x.G.a(w),f,g,f!=null)},
aWs(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.P(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cG("A function call has no string '@call'.",u,t,B.aC,u,u,u))
this.a.y.h(0,r)
for(s=J.aj(s.gbX(d));s.t();){w=s.gC(s)
v=B.asG.k(0,w)
if(v)continue
throw C.y(A.cG("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.asG.a3(0,", ")+".",u,t,B.aC,u,u,u))}},
ae3(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbK6().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gby(g))v.push(A.ML("unrecognized_function",w,g,r))
throw C.y(A.cG(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.VD
v=v===B.VC}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gby(g))v.push(A.ML("invalid_function_call",w,g,r))
throw C.y(A.cG(w,r,q,v,r,g,r))}u=A.aC4(o,e,!0)
v=J.P(u)
if(v.gby(u)){t=A.e2Y(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cG(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.dK(u,new A.bt9(),x.N).a3(0,"; "),r,q,t,r,g,r))}},
cbv(d){return},
bik(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.P(e)
if(s.gD(e)>1000)throw C.y(A.cG("Function call '"+d+y.W,v,u,B.aC,v,f,v))
if(!this.e)return
if(!A.x2(d,!0))throw C.y(A.cG("Function name '"+d+t,v,u,B.aC,v,f,v))
for(s=J.aj(s.gbX(e));s.t();){w=s.gC(s)
if(!A.x2(w,!0))throw C.y(A.cG("Function argument '"+w+"' in function '"+d+t,v,u,B.aC,v,f+"/args/"+A.azI(w),v))}},
Ss(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.P(d),v=e+"/",u=0;u<w.gD(d);++u)j.Ss(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cZ(d,v,t)
r=j.e
if(r)for(q=J.aj(s.gbX(s));q.t();){p=q.gC(q)
o=$.ek0()
if(o.b.test(p)&&!B.HE.k(0,p))throw C.y(A.cG(y.J+p+y.R+B.HE.a3(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aC,i,e+"/"+A.azI(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mz
break A}if(w.b(m)){w=J.cZ(m,v,t)
break A}w=C.aF(A.cG("Call to '"+n+"' passes 'args' that is not an object (got "+J.b6(m).n(0)+").",i,"VALIDATION_FAILED",B.aC,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.edC(l,j.a.a,f==null)
j.bik(n,w,e)
for(v=w.gbW(w),v=v.gS(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a6(q,"~","~0")
j.Ss(p,t+C.a6(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.O(n,"@"))j.ae3(n,w,g,e,h)}else j.ae3(n,w,g,e,h)
return}for(w=s.gbW(s),w=w.gS(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a6(t,"~","~0")
j.Ss(r,v+C.a6(t,"/","~1"),f,g,h)}},
gbK4(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.H(x.N,p)
for(v=q.a.gca2(),v=v.gbW(v),v=v.gS(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.azH(A.dMF(s.b,q.gaiX(),u,t))
s.toString
w.m(0,r,p.a(s))}q.r=w
p=w}return p},
gbK6(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.H(x.N,o)
for(v=p.a.y,v=v.gbW(v),v=v.gS(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.etc(r)
r=A.azH(A.dMF(r,p.gaiX(),u,t))
r.toString
w.m(0,q,o.a(r))}p.w=w
o=w}return o},
gbK5(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.H(x.N,p)
for(v=B.akH.gbW(B.akH),v=v.gS(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.azH(A.dMF(s.b,q.gaiX(),u,t))
s.toString
w.m(0,r,p.a(s))}q.x=w
p=w}return p},
gaiX(){var w,v=this,u=v.y
if(u===$){w=new A.btd(v).$0()
v.y!==$&&C.ba()
v.y=w
u=w}return u}}
A.a4d.prototype={
K(){return new A.aFX()}}
A.aFX.prototype={
gb7R(){var w=this.e
w===$&&C.f()
return w},
auc(){var w=this,v=A.esL(w.a.c,x.bL)
w.d=v
w.e=A.dK7(v.c,new A.bUw(w),x.a7)},
a2(){this.a7()
this.auc()},
b2(d){var w,v=this
v.be(d)
if(d.c!==v.a.c){v.aud()
w=v.d
w===$&&C.f()
w.p()
v.auc()}},
p(){this.aud()
var w=this.d
w===$&&C.f()
w.p()
this.a5()},
A(d){var w,v,u=null,t=this.d
t===$&&C.f()
w=t.c.cm()
t=this.a.c
v=w==null?new A.aRZ(t,u):A.dRw(w,u,u)
return new A.adb(t,new A.a7w(u,new C.h5(v,new A.IN(t)),u),u)},
aud(){return this.gb7R().$0()}}
A.aRZ.prototype={
A(d){A.e0I(d)
A.eT9(d,null,new A.arz(this.c.y,null))
return D.b5}}
A.aWK.prototype={}
A.ah7.prototype={
K(){return new A.aL4(B.csL,B.abB,B.csM)}}
A.aL4.prototype={
aEi(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.I)(w),++t)s.push(A.dK7(w[t].r,new A.c8Q(this),u))
this.d=s},
aEj(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u)w[u].$0()},
a2(){this.a7()
this.aEi()},
b2(d){var w=this
w.be(d)
if(!C.fq(d.f,w.a.f)){w.aEj()
w.aEi()}},
p(){this.aEj()
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.I)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eA(t)
q=q.a
q=q==null?null:q.mS(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.aF(C.ot("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.m){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.G(new C.ab(l,A.edm(),w),w.i("at.E"))
n.f=o
return C.dn(new A.c8R(n,m===D.F,l,o,D.c.aO(o,new A.c8S()),k))}}
A.aWZ.prototype={}
A.Vt.prototype={
dG(d){return!1}}
A.a9Q.prototype={}
A.jJ.prototype={}
A.arz.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.arz&&e.a===this.a&&e.b==this.b},
gG(d){return C.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a7w.prototype={
dG(d){return!1}}
A.Pg.prototype={
K(){return new A.aNY(C.a([],x.u))}}
A.aNY.prototype={
gbQR(){var w=this.d
w===$&&C.f()
return w},
aFr(){var w=this
w.d=A.dK7(w.a.c.r,new A.cl0(w),x.G)
w.aKH()},
aKH(){var w,v,u,t,s,r,q,p,o,n,m=this
m.akD()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cm()
t=A.eaF(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.aj(J.hn(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.lG?o.a:o
if(w.b(n))r.push(A.dK7(q.a2X(n,0),new A.cl_(m),p))}},
akD(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u)w[u].$0()
D.c.a6(w)},
a2(){this.a7()
this.aFr()},
b2(d){var w=this
w.be(d)
if(d.c!==w.a.c){w.akD()
w.aLR()
w.aFr()}},
p(){this.akD()
this.aLR()
this.a5()},
A(d){var w=this.a,v=w.c
if(v.f!==B.nL){A.ebN(d,v,w.d)
return D.b5}return A.eE0(d,v)},
aLR(){return this.gbQR().$0()}}
A.afR.prototype={
K(){return new A.aIb()}}
A.aIb.prototype={
p(){var w=this.d
if(w!=null)w.$0()
this.a5()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.ee()
t.a=!0
u.d=A.e0t(new A.c_d(t,u,v,w,d),null).$0()
return v.bj()}}
A.aWQ.prototype={}
A.aXa.prototype={}
A.Qs.prototype={
MG(){if(this.c==null)return
var w=$.ez
if(w.p4$===D.mH)w.p1$.push(new A.bH7(this))
else this.l(new A.bH8())}}
A.adb.prototype={
dG(d){return this.f!==d.f}}
A.po.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.po&&this.ac(0,e)===0},
gG(d){var w=this.gaI2()
return C.aP(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.gaI2(),v=w.a,u=(v.a?v.mU(0):v).n(0),t=w.b
if(t<=0)u+=D.b.aV("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aV("0",t-v)+u
else{v-=t
u=D.b.Z(u,0,v)+"."+D.b.aA(u,v)}}return this.a.a?"-"+u:u},
aE(){return this.n(0)},
ac(d,e){var w=A.dQ6(this,e)
return w.a.a.ac(0,w.b.a)},
ag(d,e){var w=A.dQ6(this,e),v=w.a
return new A.po(v.a.ag(0,w.b.a),v.b)},
al(d,e){return this.ag(0,new A.po(e.a.mU(0),e.b))},
aV(d,e){return new A.po(this.a.aV(0,e.gcbZ()),D.m.ag(this.b,e.gcc4()))},
Fb(d){var w,v=this.a
if(v.gDs(0)<=53){w=this.b
if(w>=0&&w<=22)return v.Fb(0)/B.a5E[w]
if(w<0&&w>=-22)return v.Fb(0)*B.a5E[-w]}return C.dHx((v.gc3C()?D.m.n(v.a8(0)):v.n(0))+"e"+-this.b)},
gaI2(){var w,v=this,u=v.d
if(u===$){w=new A.b9U(v).$0()
v.d!==$&&C.ba()
v.d=w
u=w}return u},
$if9:1}
A.ad7.prototype={
R(){return"SubdomainType."+this.b}}
A.rA.prototype={
aE(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.I)(w),++s){r=w[s]
p.push(C.a5(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a5(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.KU.prototype={
K(){var w,v,u=x.oW,t=C.a([],u)
u=C.a([],u)
w=C.a([],x.kC)
v=Date.now()
return new A.an1(E.Aa,t,u,w,""+v,new C.ci(D.aQ,$.aD()),D.c.gN(B.a6W))},
cbz(){return A.eSX().$0()},
c5k(){return A.eQV().$0()},
amH(d,e,f,g,h,i){return F.ee9().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
alM(d,e){return A.eea().$2(d,e)}}
A.an1.prototype={
ghY(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.GL?D.fN:w}return w},
gGt(){var w=this.e
return w===E.kU||w===E.jZ||w===E.pG},
a2(){var w=this
w.a7()
$.aJ.dn$.push(w)
w.ZB()
$.aJ.p1$.push(new A.dlV(w))},
oc(d){var w=this
if(d===D.Bp||d===D.x_||d===D.oh){w.y0()
w.a_V()}else if(d===D.fp&&w.ghY()===B.iQ)w.t7()},
p(){var w,v=this
v.dy=!0
$.aJ.jS(v)
w=v.p2
if(w!=null)w.T(0)
w=v.at
if(w!=null)w.T(0)
w=v.cy
if(w!=null)w.T(0)
w=v.dx
if(w!=null)w.lc()
w=v.go
if(w!=null)w.p()
w=v.db
w.a1$=$.aD()
w.Y$=0
v.a5()},
a2u(d){var w,v=this
v.l(new A.dlA(v,d,Date.now()))
w=v.cy
if(w!=null)w.T(0)
v.cy=C.cx(B.b1x,v.gbGG())},
ZB(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$ZB=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bj(),$async$ZB)
case 7:q=e
p=C.bg(J.w(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.R.bu(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.aj(o);i.t();){m=i.gC(i)
l=A.enQ(m)
if(l!=null)J.bh(n,l)}J.tJ(n,new A.dkX())
if(r.c!=null)r.l(new A.dkY(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a0(g)
j=C.ak(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$ZB,v)},
QY(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$QY=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.eP(new C.R(i,new A.dlv(),C.a2(i).i("R<1>")))
m=D.b.q((n==null?D.c.gN(i):n).b)
l=r.cx
k=m.length>60?D.b.Z(m,0,60):m
i=C.G(i,x.at)
i=C.a([new A.rA(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.R(l,new A.dlw(r),C.a2(l).i("R<1>")))
r.CW=C.c3(i,0,C.cw(100,"count",x.S),x.dB).bp(0)
if(r.c!=null)r.l(new A.dlx())
t=4
w=7
return C.b(C.bj(),$async$QY)
case 7:q=e
i=r.CW
l=C.a2(i).i("ab<1,V<c,@>>")
i=C.G(new C.ab(i,new A.dly(),l),l.i("at.E"))
w=8
return C.b(q.aP("String","professor_conversas_v1",D.R.bh(i,null)),$async$QY)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a0(h)
o=C.ak(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$QY,v)},
bCy(){this.y0()
this.l(new A.dlu(this))},
b8E(d){this.y0()
this.l(new A.dkn(this,d))},
Pf(d){return this.box(d)},
box(d){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Pf=C.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.dl5(s,d))
u=3
w=6
return C.b(C.bj(),$async$Pf)
case 6:r=f
o=s.CW
n=C.a2(o).i("ab<1,V<c,@>>")
o=C.G(new C.ab(o,new A.dl6(),n),n.i("at.E"))
w=7
return C.b(r.aP("String","professor_conversas_v1",D.R.bh(o,null)),$async$Pf)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a0(l)
p=C.ak(l)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$Pf,v)},
aFf(d){var w,v,u=null,t=x.p,s=C.a([B.b7x],t)
if(d!=null)s.push(C.b5(u,u,u,u,B.brl,u,u,d,u,u,u,"Fechar conversas",u))
s=C.M(s,D.j,u,D.d,D.e,0,u,u)
w=Q.d_(B.brX,B.f4A,Z.ax8,new A.dls(this,d),C.bN(D.o,u,u,u,u,u,u,Ak.jW,u,u,new C.bd(C.p(12),D.A),u,u,u))
v=this.CW.length
return C.r(u,C.cg(!0,C.x(C.a([new C.C(Au.a02,s,u),new C.C(D.dP,w,u),B.ddU,C.Z(v===0?B.dez:C.j2(!0,u,u,new A.dlt(this,d),v,u,u,u,D.fc,u,u,D.B),1)],t),D.av,u,D.d,D.e,0,D.i),D.W,!0),D.h,u,u,B.aJf,u,u,B.fcc,u,u,u,u,288)},
bBx(){return this.aFf(null)},
b9p(){var w=this.c
w.toString
AS.GN(D.C.j(0.5),!0,"Fechar conversas",w,new A.dks(this),new A.dkt(),D.cM,x.H)},
gbCi(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b_().b
q===$&&C.f()
q=q.gaL().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bI:p
q=J.w(v,"full_name")
if(q==null)q=J.w(v,"name")
u=D.b.q(C.n(q==null?"":q))
if(J.aq(u)!==0){q=D.c.gN(J.MK(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.mi(t,"@")){q=D.c.gN(J.MK(t,"@"))
return q}}catch(n){s=C.a0(n)
r=C.ak(n)}return"aluno"},
bxE(d){var w=this,v=w.at
if(v!=null)v.T(0)
w.ax=D.m.U(d,30,300)
w.at=C.mE(D.i6,new A.dle(w))},
a_p(d){return this.bmc(d)},
azF(){return this.a_p(!1)},
bmc(d){var w=0,v=C.l(x.H),u,t=this
var $async$a_p=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.y0()
t.l(new A.dl0(t))
t.a.c.$0()
case 1:return C.j(u,v)}})
return C.k($async$a_p,v)},
bbB(){var w,v=this,u=v.dx
if(u==null)return
H.ps()
w=!v.y
v.l(new A.dkC(v,w))
u.TN(w)},
BS(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$BS=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AQ.be6(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.NL),$async$BS)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.dl2(t,n))
w=4
return C.b(C.fK(Aa.iF,null,x.H),$async$BS)
case 4:if(t.c==null){w=1
break}t.l(new A.dl3(t))
s=n.gaQS()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gGt()?5:7
break
case 5:t.a2u(new F.kO("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aH8(D.fN,q),$async$BS)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaQS()
switch(p==null?null:p.toLowerCase()){case"png":p="image/png"
break
case"webp":p="image/webp"
break
default:p="image/jpeg"
break}o=t.dx
w=o!=null?11:12
break
case 11:m=o
w=13
return C.b(n.mG(),$async$BS)
case 13:m.aQH(e,p)
case 12:case 10:t.a2u(new F.kO("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aQI(q)
case 6:case 1:return C.j(u,v)}})
return C.k($async$BS,v)},
t7(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$t7=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ghY()!==B.iQ||r.id){w=1
break}t=4
w=7
return C.b(Y.dEE(),$async$t7)
case 7:q=e
if(J.bD(q))throw C.y(B.ds9)
p=J.arw(q,new A.dku(),new A.dkv(q))
o=Y.e_9(p,D.dFN,!1)
r.go=o
l=o
w=8
return C.b(l.Cc(l.a.CW),$async$t7)
case 8:t=10
w=13
return C.b(o.aYd(),$async$t7)
case 13:r.k4=e
t=4
w=12
break
case 10:t=9
j=s.pop()
r.k4=1
w=12
break
case 9:w=4
break
case 12:r.k2=!0
if(r.c==null){w=1
break}r.l(new A.dkw(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a0(i)
if(l instanceof C.Vc){n=l
if(r.c==null){w=1
break}r.l(new A.dkx(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dky(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$t7,v)},
a_V(){var w,v=this,u=v.p2
if(u!=null)u.T(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.p()},
a2v(d){var w=this,v=d===B.GL?D.fN:d
w.y0()
w.l(new A.dlQ(w,v))
if(v===B.iQ)w.t7()
else{w.a_V()
w.l(new A.dlR(w))
if(v===D.fN)w.IH(D.fN)}},
y0(){var w,v,u=this,t=u.at
if(t!=null)t.T(0)
t=u.y=!1
w=u.p2
if(w!=null)w.T(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lc()
if(u.c!=null?!u.dy:t)u.l(new A.dl1(u))},
a2j(){var w=0,v=C.l(x.y),u,t=this,s
var $async$a2j=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.cbz(),$async$a2j)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dlz(t))
u=!1
w=1
break}if(s.b===!1){t.b94()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a2j,v)},
t9(d,e,f){return this.bxy(d,e,f)},
IH(d){return this.t9(d,null,null)},
aH8(d,e){return this.t9(d,e,null)},
bHJ(d,e){return this.t9(d,null,e)},
bxy(a2,a3,a4){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$t9=C.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a2j(),$async$t9)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.dlh(a0,q))}if(a2===B.rD){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.alM(a0.a,a0.b),$async$t9)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.dli(a0,q))
case 5:q.l(new A.dlj(q))
C.vN()
t=8
i=a2===B.iQ
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.t7(),$async$t9)
case 13:if(!q.id){o=q.r
o=F.bwx(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.c5k(),$async$t9)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbCi()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.amH(n,new A.dlk(q),new A.dll(q),new A.dlm(q),!i,p)
q.dx=m
w=15
return C.b(m.zN(),$async$t9)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bxE(p.e)
q.l(new A.dln(q))
if(i)q.bxD()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a0(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.t_?l.a:"Falha ao iniciar."
q.l(new A.dlo(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lc()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.dlp(q))
w=r.pop()
break
case 10:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$t9,v)},
bxD(){var w=this,v=w.p2
if(v!=null)v.T(0)
C.cx(D.D5,w.gbnW())
w.p2=C.mE(D.y1,new A.dlc(w))},
BT(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$BT=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.kU||k===E.jZ)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.ul(),$async$BT)
case 7:p=e
w=8
return C.b(p.mG(),$async$BT)
case 8:o=e
l.c_X(o)
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.p3=!1
w=r.pop()
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$BT,v)},
air(d){var w,v=this,u=D.b.q(d)
if(u.length===0)return
if(!v.gGt()){v.db.cb(0,D.bG)
if(v.ghY()===B.rD)v.IH(B.rD)
else if(v.ghY()===B.iQ)v.IH(B.iQ)
else v.aH8(D.fN,u)
return}w=v.dx
if(w!=null)w.aQI(u)
H.ps()
v.a2u(new F.kO("aluno",u,0))
v.db.cb(0,D.bG)},
G8(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$G8=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dp(D.K,null,new A.dkz(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$G8)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.y0()
t.a_V()
t.l(new A.dkA(t,s))
t.bHJ(B.rD,s)
case 1:return C.j(u,v)}})
return C.k($async$G8,v)},
b94(){var w=null,v=this.c
v.toString
C.dp(D.K,w,new A.dkq(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
auH(){var w=null,v=this.c
v.toString
C.dp(D.K,w,new A.dkB(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.ghY()===B.GL?A8.xE:D.C
return C.w_(D.iJ,C.bx(v,u,w.ghY()===B.GL?w.bOY(d):w.bP_(d),v,v,v),v,v,new A.dlU(w),v,v,v,v,v)},
bOY(d){var w,v,u=this,t=null,s=x.l,r=C.ac(d,D.bt,s).w,q=C.ac(d,D.bt,s).w,p=C.cW(0,C.dR(y.G,D.x,t,t,D.f.j(0.75),D.K2,new A.dlF(),!1,D.aY,D.aV,!1,t,t,A1.VG,t,t),t,0,0,0),o=x.V,n=C.be(t,C.aR(C.r(t,t,D.h,t,t,new C.u(t,t,t,t,C.a([new C.bv(40,D.ap,D.o.j(0.15),D.N,90)],o),t,D.af),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.C.j(0.5),l=x.p
m=C.aR(new C.b4(T.n_,C.M(C.a([u.bHF(new A.dlG(u,d),D.f.j(0.15),m,D.cN,"Voltar para a p\xe1gina anterior"),C.Z(C.x(C.a([C.M(C.a([B.egs,D.aS,C.r(t,t,D.h,t,t,D.hI,t,6,t,t,t,t,t,6)],l),D.j,t,D.am,D.e,0,t,t),D.aF,C.d("Escolha como deseja aprender",t,t,t,t,t,C.ae(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.j,t,D.d,D.e,0,D.i),1),B.dNw],l),D.j,t,D.d,D.e,0,t,t),t),t,t,t)
s=Math.max(0,C.ac(d,D.T,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.p(12)
v=u.axx(new A.dlH(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.Em,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.r(t,B.bvh,D.h,t,t,new C.u(w,t,C.ah(D.o.j(0.3),1),v,t,t,D.k),t,44,t,t,t,t,t,44),!0)
w=C.ah(D.o.j(0.8),2)
o=C.a([new C.bv(0,D.ap,D.o.j(0.2),D.N,12)],o)
return new C.aN(D.U,t,D.Z,D.v,C.a([p,B.drD,n,C.cg(!1,C.x(C.a([new C.C(new C.O(16,r.r.b+14,16,8),m,t),C.Z(C.dF(C.aR(new C.b4(D.om,C.x(C.a([new C.aa(t,s,t,t),v,D.z,u.axx(new A.dlI(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fK,"Conversar com Professor","Modo Livre (Dialogar)",C.r(t,C.b7r(C.dR("assets/images/professor/lady-justice-avatar.webp",D.x,t,240,t,t,new A.dlJ(),!1,D.aY,D.aV,!1,t,t,t,t,t),t),D.h,t,t,new C.u(D.C,t,w,t,o,t,D.af),t,48,t,t,AZ.MY,t,t,48),!1),new C.C(new C.O(0,8,0,q.r.d+20),C.no(B.brP,t,B.eg7,new A.dlK(u),C.hz(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.j,t,D.am,D.e,0,D.i),t),t,t,t),t,D.G,t,D.ac,t,t,!1,D.B),1)],l),D.j,t,D.d,D.e,0,D.i),D.W,!1)],l),t)},
axx(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.e1t,D.I,w,w),u=C.d(e,w,w,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.p(999),r=C.ah(D.o.j(0.4),1),q=x.p,p=new C.C(D.ac,C.x(C.a([i,D.X,v,D.aa,new C.b4(B.aHK,u,w),D.z,C.r(w,C.M(C.a([C.al(f,D.o,w,w,w,12),D.aS,C.d(g,w,w,w,w,w,A6.AK,w,w,w),D.bx,B.bqd],q),D.j,w,D.d,D.E,0,w,w),D.h,w,w,new C.u(t,w,r,s,w,w,D.k),w,w,w,w,B.b2V,w,w,w)],q),D.j,w,D.d,D.e,0,D.i),w)
q=D.C.j(0.6)
s=C.p(16)
r=C.p(16)
if(j)v=C.eW(p,w,w,new A.af5(D.f.j(0.35),16,2,w),D.b_)
else{v=C.p(16)
v=C.r(w,p,D.h,w,w,new C.u(w,w,C.ah(D.f.j(0.2),1),v,w,w,D.k),w,w,w,w,w,w,w,w)}return C.aX(!1,D.H,!0,s,C.az(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.S)},
Rg(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.K:e
return C.by(w,!0,w,C.aX(!1,D.H,!0,w,C.az(!1,w,!0,new C.aa(k,k,C.al(h,f,w,w,w,i),w),D.b1,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hf(0,new C.as(u,1,D.D,-1)),w,w,D.S),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.a6,w)},
bHG(d,e,f,g,h,i,j){return this.Rg(d,e,f,g,h,20,i,j)},
a2t(d,e,f,g,h){return this.Rg(d,null,D.f,null,e,f,g,h)},
bHE(d,e,f){return this.Rg(d,null,D.f,null,e,20,f,40)},
bHH(d,e,f,g,h,i,j){return this.Rg(d,null,e,f,g,h,i,j)},
bHF(d,e,f,g,h){return this.Rg(d,e,D.f,f,g,20,h,40)},
bP_(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ac(d,D.T,n).w.a.a
switch(p.ghY().a){case 3:w=B.czo
break
case 2:w=B.c9_
break
default:w=B.coI
break}v=C.cW(0,p.bqy(d),o,0,0,0)
u=p.bg_(d,m)
t=C.Z(p.bi6(d),1)
w=p.bcQ(d,w)
n=C.ac(d,D.bt,n).w
s=p.gGt()?p.bKG():p.bKH(d)
r=x.p
s=C.a([v,B.drw,C.cg(!1,C.x(C.a([u,t,w,C.aR(new C.b4(D.on,new C.C(new C.O(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.j,o,D.d,D.e,0,D.i),D.W,!1)],r)
if(p.Q!=null)s.push(C.cW(0,new C.fX(D.C.j(0.55),!0,C.aR(C.x(C.a([D.tR,D.a7,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.hd,o,o,o)],r),D.j,o,D.d,D.E,0,D.i),o,o,o),o),o,0,0,0))
if(p.e===E.pG)s.push(B.dru)
q=new C.aN(D.U,o,D.Z,D.v,s,o)
if(m>=1024)return C.M(C.a([p.bBx(),C.Z(q,1)],r),D.j,o,D.d,D.e,0,o,o)
return q},
bqy(d){var w,v,u,t,s,r=this,q=null
if(r.ghY()===B.iQ){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.kU||v===E.jZ?D.cQ:D.aV
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
v=C.a([C.db(D.x,new C.aa(s,u,new Y.a5E(w,q),q),D.v,v)],x.p)
u=r.p1
if(u!=null){t=u.a
u=u.b
v.push(C.be(q,C.r(q,q,D.h,q,q,new C.u(q,q,C.ah(D.f.j(0.9),2),q,q,q,D.af),q,80,q,q,q,q,q,80),q,q,t-40,q,u-40,q))}return C.cL(q,new C.aN(D.U,q,D.bZ,D.v,v,q),D.G,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.dl8(r),new A.dl9(r,w),q,q,q,q,q,q,q,new A.dla(r,d),q,q,q,q,q,q,q,!1,D.aJ)}return Ao.LR}if(r.ghY()===D.fN)return new C.aN(D.U,q,D.bZ,D.v,C.a([B.aWW,C.dR(y.G,D.x,q,q,D.f.j(0.25),D.K2,new A.dlb(),!1,D.aY,D.aV,!1,q,q,B.aAY,q,q),B.b_q,r.awY(D.o.j(0.1),384)],x.p),q)
return new C.aN(D.U,q,D.bZ,D.v,C.a([B.b_7,r.awY(D.o.j(0.1),384)],x.p),q)},
awY(d,e){var w=null
return C.be(w,C.aR(C.r(w,w,D.h,w,w,new C.u(w,w,w,w,C.a([new C.bv(30,D.ap,d,D.N,90)],x.V),w,D.af),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bPU(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ac(e,D.T,x.l).w.a
t.l(new A.dlM(t,d))
H.ps()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.Xs(new C.v(u,v)).bU(new A.dlN())
s.Xp(new C.v(u,v)).bU(new A.dlO())
C.cx(D.lj,new A.dlP(t))},
bg_(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ac(d,D.bt,x.l).w
if(o.ghY()===B.rD)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.ghY()===D.fN&&o.e===E.Aa)w="Di\xe1logo aberto com o professor"
else{v=B.cYV.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bHE(o.gb9o(),D.yw,"Conversas do Professor"),D.O],v))
u.push(new C.dL(new A.dkQ(o),"Voltar",n))
u.push(D.ad)
t=D.f.j(0.15)
s=C.p(999)
if(o.ghY()===B.iQ)r="C\xc2MERA"
else r=o.ghY()===D.fN?"CONVERSA":"LEIS"
u.push(C.Z(C.x(C.a([C.M(C.a([B.b9f,D.O,new C.bO(1,D.al,C.r(n,C.d(r,n,1,D.w,n,n,C.ae(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.Y,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.u(t,n,n,s,n,n,D.k),n,n,n,n,Av.fd,n,n,n),n)],v),D.j,n,D.d,D.e,0,n,n),C.d(w,n,1,D.w,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.i),1))
u.push(D.O)
u.push(o.a2t(new A.dkR(o),D.cN,16,"Fechar Professor",36))
u=C.M(u,D.j,n,D.d,D.e,0,n,n)
s=C.a([o.aii(new A.dkS(o,d),!0,D.dR,"Cards IA")],v)
if(e>=1024)s.push(o.bGQ(new A.dkT(o),At.hr,"Nova janela"))
if(o.ghY()===B.rD)D.c.v(s,C.a([o.aii(new A.dkU(o),!0,D.c1,"Trocar")],v))
if(o.ghY()===B.iQ&&o.k2){t=o.k1
r=t?B.bm8:B.bnf
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.C:D.f
D.c.v(s,C.a([o.bHH(new A.dkV(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aN(D.U,n,D.Z,D.h,C.a([o.a2t(new A.dkW(o),D.bU,16,"Ver explica\xe7\xe3o gravada",36),C.be(n,C.r(D.x,C.d(""+t.length,n,n,n,n,n,A1.avt,n,n,n),D.h,n,B.aHv,D.hI,n,16,n,n,D.cD,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gGt()){t=o.y
r=t?D.dw:D.nx
t=t?"Retomar conversa":"Pausar conversa"
t=o.a2t(o.gbbA(),r,16,t,36)
r=D.f.j(0.15)
q=C.p(999)
p=o.ax
D.c.v(s,C.a([t,C.r(n,C.d(""+D.m.ah(p,60)+":"+D.b.aN(D.m.n(D.m.a4(p,60)),2,"0"),n,n,n,n,n,A3.lM,n,n,n),D.h,n,n,new C.u(r,n,n,q,n,n,D.k),n,n,n,n,D.nv,n,n,n)],v))}t=o.e
if(t===E.kU||t===E.jZ)D.c.v(s,C.a([C.r(n,B.dHQ,D.h,n,n,new C.u(D.ei,n,n,C.p(999),n,n,D.k),n,n,n,n,D.fJ,n,n,n)],v))
return new C.C(new C.O(16,m.r.b+14,16,8),C.x(C.a([u,D.M,C.cv(D.ayT,s,D.aM,n,6,8)],v),D.av,n,D.d,D.e,0,D.i),n)},
aii(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.al(f,D.o,w,w,w,14)],t)
D.c.v(s,C.a([D.aS,C.d(g,w,w,w,w,w,C.ae(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,D.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.aX(!1,D.H,!0,w,C.az(!1,w,!0,C.r(w,C.M(s,D.j,w,D.d,D.E,0,w,w),D.h,w,w,w,w,36,w,w,D.dP,w,w,w),D.b0,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lh(new C.as(u,1,D.D,-1)),w,w,D.S)},
bGQ(d,e,f){return this.aii(d,!1,e,f)},
bi6(d){return C.dn(new A.dl_(this))},
bi4(d){var w,v,u,t,s,r=null
if(this.gGt())return D.b5
w=Math.min(384,C.ac(d,D.T,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.C.j(0.2)
t=C.p(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.dZ(!0,new C.b4(new C.aC(0,w,0,1/0),C.eW(C.r(r,C.x(C.a([B.btD,D.z,B.e8U,D.aa,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.ae(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.j,r,D.d,D.E,0,D.i),D.h,r,r,new C.u(u,r,r,t,r,r,D.k),r,r,r,r,D.c9,r,r,r),r,r,new A.af5(v,24,2,r),D.b_),r),r)},
a0d(d,e,f,g){var w=null
return new C.C(D.bk,C.by(w,!0,w,C.aX(!1,D.H,!0,w,C.az(!1,C.p(16),!0,C.x(C.a([this.a2t(g,e,19,f,44),D.cx,new C.aa(56,w,C.d(f,w,2,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.j,w,D.d,D.E,0,D.i),w,!0,w,w,w,w,new C.z(d,x.O),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.K,0,w,w,w,w,w,D.S),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.a6,w),w)},
bi5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.ac(d,D.T,x.l).w.a.a
if(j>=640)w=350
else{v=D.l.U(j*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=l.ay
v=t.length
if(v>2)t=D.c.fg(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.h0.j(0.94)
r=C.p(14)
q=C.ah(K.jb,1)
u.push(C.r(k,C.d(l.gGt()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",k,k,k,k,k,B.dZz,D.I,k,k),D.h,k,k,new C.u(s,k,q,r,k,k,D.k),k,k,k,k,D.bb,k,k,k))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.I)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.h0.j(0.95):D.o.j(0.92)
n=new C.ap(14,14)
if(r){m=new C.as(K.jb,1,D.D,-1)
r=new C.bq(m,m,m,m)}else r=k
u.push(C.r(k,new X.jv(C.d(o.b,k,4,D.w,k,k,B.dXa,D.I,k,k),k),D.h,k,k,new C.u(q,k,r,new C.ay(n,n,n,n),k,k,D.k),k,k,k,D.bO,AW.Ds,k,k,k))}u=C.x(u,D.av,k,D.d,D.E,0,D.i)
s=l.z
r=s?B.dcx:D.N
s=s?0:1
q=l.e
n=q===E.jZ&&!l.y
s=AK.MT(C.tL(new C.Y8(n,q===E.kU&&!l.y,w,!0,B.f96),D.aG,D.uj,s),D.kk,D.uj,r)
r=l.y?B.ejN:l.bOi()
r=C.a([new C.b4(AJ.tB,u,k),D.aa,s,B.eij,D.aa,r],v)
u=l.e
if((u===E.kU||u===E.jZ)&&!l.y)D.c.v(r,C.a([D.M,B.flp],v))
u=l.as
if(u!=null)D.c.v(r,C.a([D.M,AX.b76(B.bqm,G.h0,C.d(u,k,k,k,k,k,AA.t9,k,k,k),L.mZ,k)],v))
r.push(D.a7)
r.push(C.cv(D.o9,C.a([l.a0d("professor-funcao-camera",B.Em,"C\xe2mera",new A.dkZ(l)),l.a0d("professor-funcao-arquivo",Z.E3,"Imagem ou PDF",l.gbnT()),l.a0d("professor-funcao-leis",D.c1,"Leis",l.gauE()),l.a0d("professor-funcao-transcricao",D.bU,"Transcri\xe7\xe3o",l.gba0())],v),D.aM,k,4,10))
return C.aR(new C.b4(D.BA,C.x(r,D.j,k,D.d,D.E,0,D.i),k),k,k,k)},
bOi(){var w,v=null
switch(this.e.a){case 3:w=C.M(C.a([V.OP,D.aS,new C.bO(1,D.al,C.d("Explicando em voz alta\u2026",v,1,D.w,v,v,D.lN.pq(D.o,D.p),v,v,v),v)],x.p),D.j,v,D.am,D.E,0,v,v)
break
case 2:w=C.M(C.a([B.d4r,D.O,new C.bO(1,D.al,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.w,v,v,D.lN.pq(A7.bB,D.p),v,v,v),v)],x.p),D.j,v,D.am,D.E,0,v,v)
break
case 1:w=C.M(C.a([Ap.HY,D.aS,new C.bO(1,D.al,C.d("Conectando com o professor\u2026",v,1,D.w,v,v,D.lN.ck(D.o),v,v,v),v)],x.p),D.j,v,D.am,D.E,0,v,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,D.lN.ck(D.c7),D.I,v,v)
break}return w},
bcQ(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m="Permitir microfone",l=o.ghY()===D.fN||o.ay.length===0?n:D.c.gam(o.ay),k=o.f
if(k==null)k=o.ghY()===B.iQ?o.r:n
w=x.p
v=C.a([],w)
if(l!=null){u=l.a==="professor"
t=u?G.h0.j(0.95):D.o.j(0.9)
s=C.p(16)
r=u?C.ah(K.jb,1):n
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,n,n,n,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,10,n,n,D.Y,n,n,!0,n,0.8,n,n,n,n,n,n),n,n,n)
p=l.b
D.c.v(v,C.a([C.r(n,C.dF(C.x(C.a([q,D.aF,new X.jv(C.d(p,n,n,n,n,n,C.ae(n,n,u?D.CE:D.f,n,n,n,n,n,n,n,n,13,n,n,D.p,n,1.5,!0,n,n,n,n,n,n,n,n),n,n,n),n)],w),D.n,n,D.d,D.e,0,D.i),n,D.G,n,n,n,n,!1,D.B),D.h,n,B.aHp,new C.u(t,n,r,s,n,n,D.k),n,n,n,n,AM.jP,n,n,1/0),D.M],w))}if(k!=null){u=D.o.j(0.9)
t=C.p(16)
s=C.ah(D.f.j(0.2),1)
r=C.a([C.d(k,n,n,n,n,n,D.Iz,n,n,n)],w)
q=o.f
p=!1
if(q!=null)if(o.dx==null)q=D.b.k(q,m)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.M,o.Zg(new A.dkG(o),D.f,D.f.j(0.2),W.v0,m)],w))
if(o.f===y.V&&o.dx!=null)D.c.v(r,C.a([D.M,o.Zg(new A.dkH(o),D.f,D.f.j(0.2),Ae.v5,"Ouvir a voz")],w))
if(o.r!=null&&o.f==null&&o.ghY()===B.iQ)D.c.v(r,C.a([D.M,C.cv(D.az,C.a([o.Zg(new A.dkI(o),D.f,D.f.j(0.2),A4.hs,"Tentar de novo"),o.Zg(new A.dkJ(o),D.f,D.o,D.fK,"Conversar sem c\xe2mera")],w),D.aM,n,8,8)],w))
D.c.v(v,C.a([C.r(n,C.x(r,D.n,n,D.d,D.e,0,D.i),D.h,n,n,new C.u(u,n,s,t,n,n,D.k),n,n,n,n,A9.e5,n,n,1/0),D.M],w))}if(o.ghY()===D.fN){u=G.h0.j(0.9)
t=C.p(999)
s=C.ah(K.jb,1)
r=o.db
D.c.v(v,C.a([C.r(n,C.M(C.a([C.Z(C.cT(n,D.t,!1,n,!0,D.v,n,C.cX(),r,n,n,n,n,n,2,B.by6,D.G,!0,n,n,!0,n,!1,n,D.aI,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,o.gbHK(),n,!1,n,n,!1,n,!0,n,D.ak,n,n,n,n,n,n,n,n,n,n,n,D.AH,!0,D.ag,n,D.aP,n,D.Ih,n,n),1),new C.f6(r,new A.dkK(o),n,n,x.iO)],w),D.j,n,D.d,D.e,0,n,n),D.h,n,n,new C.u(u,n,s,t,n,n,D.k),n,n,n,n,B.b2W,n,n,n),D.M],w))}v.push(new C.aa(n,34,A2.fO(!0,n,n,new A.dkL(o,e),4,n,n,n,n,D.F,new A.dkM(),!1),n))
v.push(D.aa)
return C.aR(new C.b4(T.n_,new C.C(D.cc,C.x(v,D.j,n,D.d,D.E,0,D.i),n),n),n,n,n)},
Zg(d,e,f,g,h){var w=null
return C.aX(!1,D.H,!0,w,C.az(!1,w,!0,C.r(w,C.M(C.a([C.al(g,e,w,w,w,14),D.aS,new C.bO(1,D.al,C.d(h,w,1,D.w,w,w,C.ae(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.j,w,D.d,D.E,0,w,w),D.h,w,w,w,w,36,w,w,D.dP,w,w,w),D.b0,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.b0,w,w,D.S)},
bKG(){var w,v,u=this,t=null,s=u.w,r=s?W.v0:B.bnE,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.h0.j(0.9):D.f
w=u.w
v=w?D.xR:D.f
w=w?D.f:D.cV
q=u.bHG(new A.dlC(u),v,w,s,r,q,48)
r=C.bN(D.ei,t,t,t,t,D.f,t,t,t,t,new C.bd(C.p(999),D.A),t,t,M.II)
s=u.e===E.pG?B.arR:B.dH3
return C.M(C.a([q,D.V,C.Z(new C.aa(t,48,C.cp(s,t,new A.dlD(u),r),t),1)],x.p),D.j,t,D.d,D.e,0,t,t)},
bKH(d){var w,v,u=this,t=null,s=C.ac(d,D.T,x.l).w,r=u.e,q=r===E.wl||r===E.rZ
r=u.x?t:new A.dlE(u)
s=s.a.a>=640
w=s?32:24
v=C.p(999)
w=C.bN(D.o,t,t,t,t,D.f,t,t,new C.O(w,0,w,0),t,new C.bd(v,D.A),t,t,C.ae(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.p,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.arR
else{if(q)s=A4.hs
else s=u.ghY()===D.fN?W.v0:D.dR
s=C.al(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.ghY()===D.fN?"Falar agora":"Me explique"
v=C.M(C.a([s,D.O,new C.bO(1,D.al,C.d(v,t,1,D.w,t,t,t,t,t,t),t)],x.p),D.j,t,D.d,D.E,0,t,t)
s=v}return C.M(C.a([new C.bO(1,D.al,new C.b4(B.aHF,new C.aa(1/0,48,C.cp(s,t,r,w),t),t),t)],x.p),D.j,t,D.am,D.e,0,t,t)}}
A.af5.prototype={
aM(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.aH(),l=C.b3()
l.r=this.b.gB(0)
l.b=D.b8
w=l.c=this.d
v=x.eh
u=new C.bV(m.r,D.ao,null,null,C.a([],v))
m=w/2
t=this.c
u.L(new C.kc(C.d2(new C.ag(m,m,m+(e.a-w),m+(e.b-w)),new C.ap(t,t))))
for(m=C.a7g(u),w=C.a([],x.ds),t=new C.a7h(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.aF(C.k1('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.Wh(t,r)
p=0
for(;;){t.Dt()
o=w[r].b
o===$&&C.f()
if(!(p<o.a.length()))break
t.Dt()
o=w[r].b
o===$&&C.f()
n=Math.min(p+7,o.a.length())
d.bv(new C.bV(s,m.b,null,new C.d0([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
cL(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a1P.prototype={
K(){return new A.aPC(null,null)}}
A.aPC.prototype={
gt8(){var w,v=this,u=v.d
if(u===$){w=C.ct(null,D.i6,null,1,null,v)
v.d!==$&&C.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(C.ac(w,D.aw,x.l).w.ax){w=u.gt8()
w.aX(0)
w.sB(0,1)}else{w=u.gt8()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.gt8().p()
this.b5W()},
A(d){var w=null,v=x.bA,u=this.gt8(),t=this.a.c
return new C.e7(new C.b1(u,new C.aZ(0.45,1,v),v.i("b1<bu.T>")),!1,C.r(w,w,D.h,w,w,AE.BD,w,t,w,w,w,w,w,t),w)}}
A.a1C.prototype={
K(){return new A.aO9(null,null)}}
A.aO9.prototype={
gt8(){var w,v=this,u=v.d
if(u===$){w=C.ct(null,Aa.iF,null,1,null,v)
v.d!==$&&C.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(C.ac(w,D.aw,x.l).w.ax){w=u.gt8()
w.aX(0)
w.sB(0,0.5)}else{w=u.gt8()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.gt8().p()
this.b5Q()},
A(d){var w=this.a.c?B.bZR:B.cCY
return C.dl(this.gt8(),new A.clf(this,w),null,null)}}
A.Tb.prototype={
K(){return new A.aSB(new C.ci(D.aQ,$.aD()))},
alM(d,e){return this.e.$2(d,e)}}
A.aSB.prototype={
gCe(){var w=this.d
return w===$?this.d=this.a.c:w},
gRf(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.ci(new C.em(w,D.dB,D.cs),$.aD())}return v},
a2(){this.a7()
this.Cz()},
p(){var w=this.gRf(),v=$.aD()
w.a1$=v
w.Y$=0
w=this.f
w.a1$=v
w.Y$=0
this.a5()},
Cz(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$Cz=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cB0(t))
s=t.a
s.toString
w=3
return C.b(s.alM(t.gCe(),D.b.q(t.gRf().a.a)),$async$Cz)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cB1(t,r))
case 1:return C.j(u,v)}})
return C.k($async$Cz,v)},
gbHI(){var w,v,u=D.b.q(this.f.a.a).toLowerCase()
if(u.length===0)return B.a6W
w=this.a.f
v=C.a2(w).i("R<1>")
v=C.kB(new C.R(w,new A.cB3(u),v),15,v.i("J.E"))
w=C.G(v,C.N(v).i("J.E"))
return w},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=x.l,a8=C.ac(b0,D.T,a7).w,a9=B.cSY.h(0,a5.gCe().a)
if(a9==null)a9=B.crU
w=C.ac(b0,D.T,a7).w
a8=a8.a.a>=640
v=a8?16:0
u=a8?16:0
t=a8?24:0
t=B_.dZT(new C.ap(t,t),D.w3)
s=C.ah(K.jb,1)
r=a8?24:20
a8=a8?24:20
a7=C.ac(b0,D.bt,a7).w
q=D.o.j(0.2)
p=C.p(12)
o=x.p
p=C.M(C.a([C.r(a6,B.bsq,D.h,a6,a6,new C.u(q,a6,C.ah(D.o.j(0.3),1),p,a6,a6,D.k),a6,32,a6,a6,a6,a6,a6,32),D.ad,B.b75,C.aX(!1,D.H,!0,a6,C.az(!1,a6,!0,B.dO7,D.b1,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cB8(b0),a6,a6,a6,a6,a6,a6,a6),D.h,G.h0,0,a6,a6,B.aQo,a6,a6,D.S)],o),D.j,a6,D.d,D.e,0,a6,a6)
q=C.M(C.a([B.b6C,new C.bO(1,D.al,C.d(a5.gCe().c+" \xb7 "+a5.gCe().b,a6,1,D.w,a6,a6,Ab.ww,D.t2,a6,a6),a6)],o),D.j,a6,D.d,D.e,0,a6,a6)
n=C.cT(a6,D.t,!1,a6,!0,D.v,a6,C.cX(),a5.f,a6,a6,a6,a6,a6,2,a5.blJ("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cS),D.G,!0,a6,a6,!0,a6,!1,a6,D.aI,a6,a6,a6,B.f7E,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cB9(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ak,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,D.kX,!0,D.ag,a6,D.aP,a6,a6,a6,a6)
m=C.a([],o)
for(l=a5.gbHI(),k=l.length,j=0;j<l.length;l.length===k||(0,C.I)(l),++j){i=l[j]
h=i.a
g=a5.d
if(g===$){g=a5.d=a5.a.c
f=g}else f=g
e=h===g.a?D.o:G.h0
d=h===f.a?D.o:K.jb
a0=C.a([],o)
g=a5.d
if(h===(g===$?a5.d=a5.a.c:g).a)D.c.v(a0,C.a([B.bq0,D.aS],o))
g=a5.d
if(g===$)g=a5.d=a5.a.c
h=h===g.a?D.f:D.j6
a0.push(C.d(i.c,a6,a6,a6,a6,a6,new C.t(!0,h,a6,a6,a6,a6,12,D.p,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6))
m.push(new C.fZ(C.az(!1,a6,!0,new C.C(D.fb,new C.aV(D.F,D.d,D.E,D.j,a6,D.i,a6,0,a0,a6),a6),D.b0,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cBa(a5,i),a6,a6,a6,a6,a6,a6,a6),D.S,!1,0,e,a6,a6,a6,new C.lh(new C.as(d,1,D.D,-1)),!0,D.h,D.H,a6,a6))}m=C.cv(D.az,m,D.aM,a6,6,6)
l=a5.gRf()
k=C.cT(a6,D.t,!1,a6,!0,D.v,a6,C.cX(),l,a6,a6,a6,a6,a6,2,a5.blK(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.G,!0,a6,a6,!0,a6,!1,a6,D.aI,a6,a6,a6,B.fbL,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cBb(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ak,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,AC.dI,!0,D.ag,a6,D.aP,a6,a6,a6,a6)
h=C.a([],o)
for(e=a9.length,j=0;j<e;++j){a1=a9[j]
d=l.a.a===a1?D.o.j(0.2):G.h0
a0=new C.ap(8,8)
a2=l.a.a===a1?D.o.j(0.4):K.jb
a3=new C.ap(8,8)
a4=l.a
a4=a4.a===a1?D.o:D.c7
h.push(new C.fZ(C.az(!1,new C.ay(a3,a3,a3,a3),!0,new C.C(D.fJ,C.d("Art. "+a1,a6,a6,a6,a6,a6,new C.t(!0,a4,a6,a6,a6,a6,12,D.p,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6),a6,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cBc(a5,a1),a6,a6,a6,a6,a6,a6,a6),D.S,!1,0,d,a6,a6,a6,new C.bd(new C.ay(a0,a0,a0,a0),new C.as(a2,1,D.D,-1)),!0,D.h,D.H,a6,a6))}q=C.a([q,D.M,n,D.M,m,B.b0o,B.eeR,D.M,k,D.M,B.ebo,D.aa,C.cv(D.az,h,D.aM,a6,6,6)],o)
if(a5.r.length!==0||a5.w){n=G.h0.j(0.7)
m=C.p(16)
k=C.ah(K.jb,1)
h=C.a([C.M(C.a([B.bwW,D.aS,new C.bO(1,D.al,C.d(a5.gCe().c+" \xb7 Artigo "+l.a.a,a6,1,D.w,a6,a6,B.e6B,a6,a6,a6),a6)],o),D.j,a6,D.d,D.e,0,a6,a6),D.ah],o)
if(a5.w)h.push(B.dHd)
else h.push(C.d('"'+a5.r+'"',a6,3,D.w,a6,a6,B.e3u,a6,a6,a6))
D.c.v(q,C.a([D.J,C.r(a6,C.x(h,D.n,a6,D.d,D.e,0,D.i),D.h,a6,a6,new C.u(n,a6,k,m,a6,a6,D.k),a6,a6,a6,a6,D.bd,a6,a6,1/0)],o))}q=C.dF(C.x(q,D.n,a6,D.d,D.e,0,D.i),a6,D.G,a6,a6,a6,a6,!1,D.B)
n=D.b.q(l.a.a).length===0?a6:new A.cBd(a5,b0)
m=C.bN(D.o,a6,a6,a6,a6,D.f,a6,a6,a6,a6,new C.bd(C.p(16),D.A),a6,a6,M.II)
l=D.b.q(l.a.a)
if(l.length===0)l="..."
return C.aR(new C.b4(new C.aC(0,576,0,w.a.b*0.9),C.r(a6,C.x(C.a([p,B.ZX,new C.bO(1,D.al,q,a6),B.ZX,new C.aa(1/0,48,C.cp(C.M(C.a([V.a3G,D.O,new C.bO(1,D.al,C.d("Explicar Art. "+l+" da "+a5.gCe().c,a6,1,D.w,a6,a6,a6,a6,a6,a6),a6)],o),D.j,a6,D.d,D.E,0,a6,a6),a6,n,m),a6)],o),D.j,a6,D.d,D.E,0,D.i),D.h,a6,a6,new C.u(S.qm,a6,s,t,a6,a6,D.k),a6,a6,a6,new C.O(v,16,u,0),new C.O(r,20,a8,20+a7.r.d),a6,a6,a6),a6),a6,a6,a6)},
azv(d,e,f,g){var w=null,v=f==null?w:C.al(f,B.oz,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.eb(w,new C.cb(4,C.p(12),L.mZ),w,new C.O(12,t,12,t),w,w,w,w,!0,new C.cb(4,C.p(12),L.mZ),w,w,w,w,w,G.h0,!0,w,w,w,w,new C.cb(4,C.p(12),new C.as(D.o.j(0.6),1,D.D,-1)),w,w,w,w,w,w,w,w,B.dZL,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.dWu,u,w,w,w,w,w,w,w,w,w)},
blJ(d,e){return this.azv(40,d,e,null)},
blK(d,e,f){return this.azv(d,e,null,f)}}
A.a13.prototype={
gaFs(){var w=new C.aK(Date.now(),0,!1),v=new A.ceA()
return"me-explique-"+C.cH(w)+"-"+C.n(v.$1(C.cB(w)))+"-"+C.n(v.$1(C.d8(w)))},
Ov(d,e,f,g){return this.bjp(d,e,f,g)},
bjp(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s,r,q,p
var $async$Ov=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.ps()
s=$.ro()
r=C.a([AN.RQ(e,g,f)],x.gr)
w=6
return C.b(s.hr(0,Az.t9(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$Ov)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a_(x.aU).f.aK(B.dPv)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$Ov,v)},
A(d){var w,v,u=this,t=null,s=C.aA(d),r=x.l,q=C.ac(d,D.T,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.M(C.a([C.Z(C.x(C.a([B.eeA,C.d(""+o+" "+n,t,t,t,t,t,Ai.mO,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1),C.aX(!1,D.H,!0,t,C.az(!1,t,!0,B.dNJ,D.b1,!0,t,t,t,t,t,t,t,t,t,t,t,new A.ceB(d),t,t,t,t,t,t,t),D.h,R.ev,0,t,t,D.b1,t,t,D.S)],m),D.j,t,D.d,D.e,0,t,t)
o=p.length
o=o===0?B.df3:A2.fO(!0,t,t,new A.ceC(u),o,t,D.ac,t,t,D.B,new A.ceD(),!0)
r=C.ac(d,D.bt,r).w
w=p.length===0?t:new A.ceE(u,d)
w=C.Z(Q.d_(B.bwb,t,B.ekt,w,C.bN(D.o,D.o.j(0.6),t,t,t,D.f,t,D.ha,t,t,new C.bd(C.p(999),D.A),t,t,M.II)),1)
v=p.length===0?t:new A.ceF(u,d)
v=Q.d_(B.bwH,t,B.ecR,v,C.bN(R.ev,t,t,t,t,D.a5,t,D.hU,Am.MR,t,new C.bd(C.p(999),D.A),t,t,AV.ir))
return C.r(t,C.x(C.a([new C.C(D.fr,n,t),B.ZV,new C.bO(1,D.al,o,t),B.ZV,new C.C(new C.O(16,12,16,12+r.r.d),C.M(C.a([w,D.O,v,D.O,C.aX(!1,D.H,!0,t,C.az(!1,t,!0,B.dOo,D.b1,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.ceG(u,d),t,t,t,t,t,t,t),D.h,R.ev,0,t,t,D.b1,t,t,D.S)],m),D.j,t,D.d,D.e,0,t,t),t)],m),D.j,t,D.d,D.E,0,D.i),D.h,t,new C.aC(0,1/0,0,q.a.b*0.85),new C.u(s.fx,t,t,A_.i0,t,t,D.k),t,t,t,t,t,t,t,t)}}
A.apb.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
A.apj.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
A.aXV.prototype={}
A.aa6.prototype={
K(){return new A.aje(C.a([],x.gJ))}}
A.aje.prototype={
a2(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.aD()
p.w!==$&&C.c0()
p.w=new C.ci(new C.em(w,D.dB,D.cs),v)
u=$.dXy()
v=x.bL
w=A.e_e(C.a([$.efH(),$.efJ(),$.efG(),$.efK(),$.efI(),$.efF()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",AF.rm,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bR,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.c0()
p.d=w
v=A.e2n(o,C.a([w],x.k1),B.bR,o,o,!1,B.f3y,v)
p.e!==$&&C.c0()
p.e=v
w=C.a([new A.Hw(w)],x.fO)
t=A.eRt(w,new A.b0z(C.a5([B.bR,new A.arB(C.a([n],x.s),B.csH)],x.e,x.aj)))
w=new A.b0r(w,B.WQ).boq(A.aqA(t))
s=C.fH(t,x.e_)
r=C.fH(w,x.lj)
q=C.aD4(B.dLr,x.N)
A.eLj(t)
r=new A.b0A(t,w,o,new A.bag(q,!1,new A.baj(s,r,o)))
r.b6R(t,w,B.WQ,o)
p.f!==$&&C.c0()
p.f=r
v.a.d.kZ(0,new A.cqf(p))
v.a.e.kZ(0,new A.cqg(p))
v.a.f.kZ(0,p.gbbQ())
r=p.a
w=r.c
v.aUH(A.ePD(r.d,w))
p.O8()},
p(){var w=this.w
w===$&&C.f()
w.a1$=$.aD()
w.Y$=0
w=this.e
w===$&&C.f()
w.ax=!0
w.a.p()
w.gaap().p()
this.a5()},
O8(){var w=0,v=C.l(x.H),u=this,t
var $async$O8=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.aZY(null),$async$O8)
case 2:t=e
if(u.c!=null)u.l(new A.cq1(u,t))
return C.j(null,v)}})
return C.k($async$O8,v)},
bbR(d){var w=J.elb(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cq0(this,w))},
gawz(){var w,v,u,t,s
this.a.toString
w=$.GS()
v=w.a
v=v.Uo("firebase_ai_professor")
this.a.toString
u=$.dS9
w=w.a
t=w.r
s=this.z
return A.eKe(s,u,v,w.w,t)},
C3(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$C3=C.h(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gawz()
if(a3.length!==0){q.l(new A.cq4(q,a3))
w=1
break}q.a.toString
a4=$.GS().a
a5=J.x9(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.lT(null,null,!0,null,new A.cq5(q,a5,a6),a4,null,!0,x.y),$async$C3)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cq6(q))
t=5
a7={}
a4=q.f
a4===$&&C.f()
a8=a4.f
p="Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Responda em portugu\xeas simples, com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos.\n"+(a8==null?a4.f=A.ebF(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no m\xe1ximo 5 cards curtos. N\xe3o invente artigo, s\xfamula, banca, precedente ou n\xfamero de lei.\n"
a8=q.w
a8===$&&C.f()
o="Tema: "+D.b.q(a8.a.a)+"\nContexto da conversa: "+A.dUO(q.a.d,900)
q.a.toString
n=q.gbqJ()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$C3)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a3K(),$async$C3)
case 9:w=10
return C.b(q.O8(),$async$C3)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fH(a8.c.a,x.e_)
C.aD4(a8.a,x.N)
a4.r!==$&&C.ba()
a9=a4.r=new A.bai(b0)}l=a9.c7c(m,a4.bK0(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.I)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.FD){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.x9(d).length!==0)J.bh(k,J.x9(d))
continue}a0=null
if(i instanceof A.a48){if(e)b3=f
else{e=!0
b6=i.a
f=b6
b3=b6}b3=b0.b(b3)
if(b3){if(e)b7=f
else{e=!0
b6=i.a
f=b6
b7=b6}a0=b7}}else b3=!1
if(b3)for(b3=a0,b8=b3.length,b9=0;b9<b3.length;b3.length===b8||(0,C.I)(b3),++b9){a1=b3[b9]
c0=q.e
c0===$&&C.f()
c1=C.iK([a1],!1,b1)
c1.$flags=3
c0.aUH(new A.a4j(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cq7(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a0(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cq8(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cq9(q))
w=r.pop()
break
case 7:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$C3,v)},
HF(d,e){return this.bqK(d,e)},
bqK(d,e){var w=0,v=C.l(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$HF=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:j=D.b.q($.GS().a.r)
i=$.or
h=(i==null?$.or=$.GR():i).tt("[DEFAULT]")
i=$.GQ()
C.iA(h,i,!0)
w=3
return C.b(A.e0T(new C.u6(h)).gafx().z9(B.aLH,B.aLJ,null,B.aN7),$async$HF)
case 3:t=$.or
h=(t==null?$.or=$.GR():t).tt("[DEFAULT]")
C.iA(h,i,!0)
w=4
return C.b(A.e0T(new C.u6(h)).WW(),$async$HF)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aS("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.epV(!0)
t=x.ce
r=C.a([A.e5U(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.auC()
n=A.eA1(j)
m=q.a.b
l=An.dvo("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.emi(i.d,i.e,q,i.r)
q=C.ar6()
if(q==null)q=new C.zT(C.a([],x.kG))
t=C.a([new A.xr("user",C.a([A.e5U(e)],t))],x.od)
t=o.aXB(t,n,p,new A.bgO(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.xr("system",r))
w=5
return C.b(new A.bjt(m.a,q,i).V8(new A.cfW(l,n).cat(B.dQO),t).b3(o.gc77(),x.io).aF(0,AT.a_6),$async$HF)
case 5:o=g.gd1(0)
k=o==null?null:D.b.q(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aS("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$HF,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gawz(),k=x.p,j=C.M(C.a([B.bsw,D.O,B.b78,C.b5(m,m,m,m,AD.eb,m,m,new A.cqa(d),m,m,m,"Fechar cards",m)],k),D.j,m,D.d,D.e,0,m,m),i=n.w
i===$&&C.f()
i=C.cT(m,D.t,!1,m,!0,D.v,m,C.cX(),i,m,m,m,m,m,2,B.byh,D.G,!0,m,m,!0,m,!1,m,D.aI,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.ak,m,m,m,m,m,m,m,m,m,m,m,D.bz,!0,D.ag,m,D.aP,m,m,m,m)
w=n.y
v=w?m:n.gbqH()
u=w?B.dNO:B.bwl
v=Q.d_(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.e3l,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e_r,m,m,m)
t=C.aA(d).bYJ(D.dL,B.aOa,C.aA(d).ok.bUu(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.I)(r),++p){o=r[p]
s.push(new A.a4d(o,new A.IN(o)))}return C.aX(!1,D.H,!0,m,C.cg(!0,C.dF(C.x(C.a([j,D.ah,B.egE,D.z,i,D.X,v,D.M,w,D.M,u,D.a7,new C.FE(t,C.x(s,D.av,m,D.d,D.e,0,D.i),m)],k),D.av,m,D.d,D.e,0,D.i),m,D.G,m,B.b3l,m,m,!1,D.B),D.W,!1),D.h,D.L,0,m,m,m,m,m,D.S)}}
A.aCA.prototype={}
A.WG.prototype={
gd1(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.aaP){t=u.a
s=u.b
r=t!=null?" due to "+t.n(0):""
q=s!=null?": "+s:""
C.aF(A.dQC("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a1n!==r)r=B.a1o===o
else r=!0
m=!0
l=!0}else{m=!1
l=!1
r=!1}if(r){k=!0
if(m)j=o
else{if(l)r=n
else{n=a2[0]
r=n
l=k}o=r.d
j=o}if(l)r=n
else{n=a2[0]
r=n
l=k}i=r.e
r=C.n(j)
q=i!=null&&D.b.gby(i)?": "+i:""
q=C.aF(A.dQC("Candidate was blocked due to "+r+q))
r=q}else r=v
h=a1
q=!1
if(p){if(l)g=n
else{n=a2[0]
g=n
l=!0}h=g.a.b
g=h
if(g.length===1){f=h[0]
g=f
if(g instanceof A.uQ){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aO(a0,new A.bgL())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eL(new C.R(new C.e2(a0,v),new A.bgM(),v.i("R<J.E>")),new A.bgN(),v.i("eL<J.E,c>")).hR(0)
break A}if(p)break A
v=r}return v}}
A.aaP.prototype={}
A.bT3.prototype={}
A.Ni.prototype={}
A.bDz.prototype={}
A.WK.prototype={}
A.Ow.prototype={}
A.bir.prototype={}
A.RI.prototype={
R(){return"UrlRetrievalStatus."+this.b},
aE(){return this.c}}
A.a_N.prototype={}
A.bSZ.prototype={}
A.Qa.prototype={}
A.Hm.prototype={
R(){return"BlockReason."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.xG.prototype={
R(){return"HarmCategory."+this.b},
n(d){return this.b},
aE(){return this.c}}
A.Ox.prototype={
R(){return"HarmProbability."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.atk.prototype={}
A.Vw.prototype={}
A.lA.prototype={
R(){return"FinishReason."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.Pa.prototype={}
A.HD.prototype={
R(){return"ContentModality."+this.b},
n(d){return this.b},
aE(){return this.c}}
A.P5.prototype={
R(){return"MediaResolution."+this.b},
aE(){return this.c}}
A.asE.prototype={
aE(){var w=C.H(x.N,x.X)
w.m(0,"maxOutputTokens",this.b)
w.m(0,"temperature",this.c)
return w}}
A.bgO.prototype={
aE(){var w=C.c9(this.b13(),x.N,x.X)
return w}}
A.atG.prototype={
R(){return"CodeLanguage."+this.b},
aE(){return this.c}}
A.XM.prototype={
R(){return"Outcome."+this.b},
aE(){return this.c}}
A.bLd.prototype={
R(){return"Task."+this.b}}
A.dST.prototype={}
A.cfW.prototype={
cat(d){var w=this.a,v=w.gnC(),u=this.b
return w.aq3(0,C.dQN(v,C.a([u.b,u.a+":"+d.b],x.s),C.a2(v).c))}}
A.b49.prototype={}
A.b47.prototype={}
A.dQV.prototype={}
A.bjt.prototype={
a0O(){var w=0,v=C.l(x.R),u,t=this,s,r,q
var $async$a0O=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.H(r,r)
r.m(0,"x-goog-api-key",t.a)
r.m(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.m(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.dc(s,x.R),$async$a0O)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a0O,v)},
V8(d,e){return this.c4x(d,e)},
c4x(d,e){var w=0,v=C.l(x.G),u,t=this,s,r,q,p
var $async$V8=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a0O(),$async$V8)
case 3:s=g
r=$.ekv()
w=4
return C.b(t.b.qs("POST",d,s,r.gjN().bF(e),null),$async$V8)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.dQC("Server Error ["+p+"]: "+q.gvU(0)))
p=q.w
p=r.gob().bF(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$V8,v)}}
A.xr.prototype={
aE(){var w,v,u=C.H(x.N,x.X),t=this.a
if(t!=null)u.m(0,"role",t==="function"?"user":t)
w=this.b
v=C.a2(w).i("ab<1,Q>")
w=C.G(new C.ab(w,new A.b8f(),v),v.i("at.E"))
u.m(0,"parts",w)
return u}}
A.nc.prototype={
aE(){var w,v=C.H(x.N,x.K),u=this.a
if(u!=null)v.m(0,"thought",u)
w=this.b
if(w!=null)v.m(0,"thoughtSignature",w)
return v}}
A.RF.prototype={
aE(){var w=C.c9(x.G.a(this.B9()),x.N,x.X)
w.v(0,this.c)
return w}}
A.uQ.prototype={
aE(){var w,v=C.c9(x.G.a(this.B9()),x.N,x.X)
v.m(0,"text",this.c)
w=this.d
if(w!=null)v.m(0,"speechMetadata",w.aE())
return v}}
A.axp.prototype={
aE(){var w,v=this,u=x.N,t=x.X,s=C.c9(x.G.a(v.B9()),u,t)
t=C.H(u,t)
t.m(0,"data",D.lW.gjN().bF(v.d))
t.m(0,"mimeType",v.c)
w=v.e
if(w!=null)t.m(0,"willContinue",w)
s.m(0,"inlineData",t)
t=v.f
if(t!=null)s.m(0,"mediaResolution",C.a5(["level",t.c],u,u))
return s}}
A.awl.prototype={
aE(){var w=this,v=x.N,u=x.X,t=C.c9(x.G.a(w.B9()),v,u)
u=C.H(v,u)
u.m(0,"name",w.c)
u.m(0,"args",w.d)
v=w.e
if(v!=null)u.m(0,"id",v)
t.m(0,"functionCall",u)
return t},
gbK(d){return this.c}}
A.avA.prototype={
aE(){var w,v=this,u=x.N,t=C.c9(x.G.a(v.B9()),u,x.X)
t.m(0,"file_data",C.a5(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.m(0,"mediaResolution",C.a5(["level",w.c],u,u))
return t}}
A.avo.prototype={
aE(){var w=x.N,v=C.c9(x.G.a(this.B9()),w,x.X)
v.m(0,"executableCode",C.a5(["language",this.c.c,"code",this.d],w,w))
return v}}
A.atF.prototype={
aE(){var w=x.N,v=C.c9(x.G.a(this.B9()),w,x.X)
v.m(0,"codeExecutionResult",C.a5(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.auC.prototype={
c78(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.P(d)
v=w.h(d,l)
if(v==null)w=w.V(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.w(d,l)
throw C.y(A.eQi(u==null?C.TJ(u):u))}A:{g=!1
if(h){w=J.P(d)
t=w.h(d,k)
if(t==null)w=w.V(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.w(d,k)
g=J.bB(x.W.a(g),A.eJJ(),x.ho)
g=C.G(g,g.$ti.i("at.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.P(d)
r=s.h(d,j)
if(r==null)s=s.V(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.w(d,j)
w=A.eHF(q==null?C.TJ(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.P(d)
o=p.h(d,i)
if(o==null)p=p.V(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.w(d,i)
A.eQm(n==null?C.TJ(n):n)
break C}break C}return new A.WG(g,w)},
aXB(d,e,f,g,h,i,j){var w,v=C.H(x.N,x.X)
v.m(0,"model",e.b+"/"+e.a)
w=C.a2(d).i("ab<1,V<c,Q?>>")
w=C.G(new C.ab(d,new A.bac(),w),w.i("at.E"))
v.m(0,"contents",w)
v.m(0,"generationConfig",g.aE())
v.m(0,"systemInstruction",j.aE())
return v}}
A.avJ.prototype={
n(d){return"FirebaseAIException: "+this.a},
$ibw:1}
A.axx.prototype={
n(d){return this.a},
$ibw:1}
A.aFc.prototype={$ibw:1}
A.aCY.prototype={
n(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a6(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibw:1}
A.aAK.prototype={
n(d){return this.a},
$ibw:1}
A.aCX.prototype={
n(d){return this.a},
$ibw:1}
A.avK.prototype={
n(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibw:1}
A.avI.prototype={}
A.bHJ.prototype={
aE(){var w,v=C.H(x.N,x.X),u=this.a
if(u!=null)v.m(0,"speaker",u)
w=this.b
if(w!=null)v.m(0,"style",w)
return v}}
A.HZ.prototype={
gafx(){var w,v=this.d
if(v==null){v=$.dQF
if(v==null){v=$.b_X()
w=new A.P7(new A.avM(""),null)
$.lV().m(0,w,v)
$.dQF=w
v=w}v=this.d=v.TQ(this.c).aso()}return v},
a04(){var w=0,v=C.l(x.H),u=this,t,s
var $async$a04=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:$.e0S.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.p()
w=2
return C.b(x.B.b(s)?s:C.dc(s,x.H),$async$a04)
case 2:return C.j(null,v)}})
return C.k($async$a04,v)},
WW(){var w=0,v=C.l(x.x),u,t=this,s
var $async$WW=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.gafx()
u=s.xe(!1)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$WW,v)}}
A.b19.prototype={}
A.b1e.prototype={}
A.b1D.prototype={}
A.b1E.prototype={}
A.a2U.prototype={
ab4(){var w=0,v=C.l(x.j6),u=this,t
var $async$ab4=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:t=u.a
$.dRp.h(0,t)
t=C.aS("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.j(null,v)}})
return C.k($async$ab4,v)}}
A.P7.prototype={
b7c(d){var w=d.a.a
A.e0Q($.e2t.bm(0,w,new A.bpw(d)),w)
$.dRo.m(0,w,new C.eZ(null,null,x.og))
w=this.a2I(d)
this.c!==$&&C.c0()
this.c=w},
a2I(d){return this.bJ5(d)},
bJ5(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a2I=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.aa3(d.a.a),$async$a2I)
case 7:q=f
if(r.e){w=1
break}p=new C.HQ(q)
r.d=A.epA(p,A.eMK()).cQ(new A.bpv(r,d))
t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a2I,v)},
TQ(d){return $.e2s.bm(0,d.a.a,new A.bpx(d))},
p(){var w=0,v=C.l(x.H),u=this,t
var $async$p=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:u.e=!0
t=u.c
t===$&&C.f()
w=2
return C.b(t,$async$p)
case 2:t=u.d
t=t==null?null:t.T(0)
w=3
return C.b(x.B.b(t)?t:C.dc(t,x.H),$async$p)
case 3:u.d=null
t=$.dRo.H(0,u.gh5().a.a)
t=t==null?null:t.aI(0)
w=4
return C.b(x._.b(t)?t:C.dc(t,x.z),$async$p)
case 4:$.dRp.H(0,u.gh5().a.a)
if($.e2t.H(0,u.gh5().a.a)!=null)A.e0Q(null,u.gh5().a.a)
$.e2s.H(0,u.gh5().a.a)
return C.j(null,v)}})
return C.k($async$p,v)},
aso(){return this},
z9(d,e,f,g){return this.bTp(d,e,f,g)},
bTp(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$z9=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.dRp.H(0,s.gh5().a.a)
p=s.gh5()
o=C.ch()
if(o===D.cH){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.ch()!==D.bV)n=C.ch()===D.e0
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a4C(p.a.a,o,n,A.eFP(d,e,g),A.eFW(d,e),null),$async$z9)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a0(l)
if(p instanceof C.hO){r=p
q=C.ak(l)
A.dH2(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$z9,v)},
xe(d){return this.aYC(!1)},
aYC(d){var w=0,v=C.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xe=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.WX(r.gh5().a.a,!1),$async$xe)
case 7:o=f
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a0(m)
if(o instanceof C.hO){q=o
p=C.ak(m)
A.dH2(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$xe,v)},
AA(){var w=0,v=C.l(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$AA=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.WP(r.gh5().a.a),$async$AA)
case 7:o=e
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a0(m)
if(o instanceof C.hO){q=o
p=C.ak(m)
A.dH2(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$AA,v)}}
A.a8C.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.a8C)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dz3(w.a,e.a)&&A.dz3(w.b,e.b)},
gG(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aYz(w)},
n(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.VX.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.VX)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dz3(w.a,e.a)&&A.dz3(w.b,e.b)},
gG(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aYz(w)},
n(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.ctk.prototype={
hW(d,e,f){if(C.kZ(f)){e.iw(0,4)
e.a9K(f)}else if(f instanceof A.a8C){e.iw(0,129)
this.hW(0,e,[f.a,f.b])}else if(f instanceof A.VX){e.iw(0,130)
this.hW(0,e,[f.a,f.b])}else this.acg(0,e,f)},
ow(d,e){var w,v,u
switch(d){case 129:w=this.m2(0,e)
w.toString
x.W.a(w)
v=J.P(w)
u=v.h(w,0)
u.toString
return new A.a8C(C.bf(u),C.ew(v.h(w,1)))
case 130:w=this.m2(0,e)
w.toString
x.W.a(w)
v=J.P(w)
u=v.h(w,0)
u.toString
C.bf(u)
w=v.h(w,1)
w.toString
return new A.VX(u,C.e9(w))
default:return this.acf(d,e)}}}
A.avM.prototype={
a4C(d,e,f,g,h,i){return this.bTm(d,e,f,g,h,i)},
bTm(d,e,f,g,h,i){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$a4C=C.h(function(j,k){if(j===1)return C.i(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.lY(t,B.xg,null,x.q).f6(0,[d,e,f,g,h,i]),$async$a4C)
case 2:s.dzf(r.a(k),t,!0)
return C.j(null,v)}})
return C.k($async$a4C,v)},
WX(d,e){return this.aYA(d,!1)},
aYA(d,e){var w=0,v=C.l(x.x),u,t=this,s,r,q,p
var $async$WX=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.lY(s,B.xg,null,x.q).f6(0,[d,!1]),$async$WX)
case 3:u=r.bg(q.dzf(p.a(g),s,!0))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$WX,v)},
aa3(d){return this.c9_(d)},
c9_(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$aa3=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.lY(s,B.xg,null,x.q).f6(0,[d]),$async$aa3)
case 3:r=q.dzf(p.a(f),s,!1)
r.toString
u=C.bf(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aa3,v)},
WP(d){return this.aY8(d)},
aY8(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$WP=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.lY(s,B.xg,null,x.q).f6(0,[d]),$async$WP)
case 3:r=q.dzf(p.a(f),s,!1)
r.toString
u=C.bf(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$WP,v)}}
A.bej.prototype={}
A.bU4.prototype={}
A.bU5.prototype={}
A.IN.prototype={
u(d,e){if(e==null)return!1
if(J.b6(e)!==C.ax(this))return!1
return e instanceof A.IN&&e.a==this.a},
gG(d){return C.aP(C.ax(this),C.vj(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w="<optimized out>#"
if(C.ax(this)===B.f2B)return"["+(w+C.dr(this.a))+"]"
return"[ObjectKey "+(w+C.dr(this.a))+"]"}}
A.auk.prototype={
n(d){return this.a}}
A.XJ.prototype={
n(d){return this.a}}
A.brA.prototype={
Ej(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.l.gu_(d)?u.a:u.b
return w+u.fy.y}w=D.l.gu_(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bqn(w)
else u.afM(w)
w=D.l.gu_(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bqn(d){var w,v,u,t=this
if(d===0){t.afM(d)
t.aBw(0)
return}w=D.l.eL(Math.log(d)/$.dYx())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a4(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.afM(v)
t.aBw(w)},
aBw(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.n(d)
if(v.k4===0)t.a=u+D.b.aN(w,s,"0")
else v.bNQ(s,w)},
aBk(d){var w
if(D.l.gu_(d)&&!D.l.gu_(Math.abs(d)))throw C.y(C.d1("Internal error: expected positive number, got "+C.n(d),null))
w=D.l.eL(d)
return w},
bKT(d){if(d==1/0||d==-1/0)return $.dOx()
else return D.l.ab(d)},
afM(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.l.a8(a1)
v=0
u=0
t=0}else{w={}
s=d.aBk(a1)
a0.a=s
r=a1-s
w.a=r
if(D.l.a8(r)!==0){a0.a=a1
w.a=0}new A.brE(a0,w,d,a1).$0()
t=C.e9(Math.pow(10,a0.b))
q=t*d.dx
p=D.l.a8(d.bKT(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.e2I(p)>A.e2I(D.m.a8(d.aBk(w.a*q))))w.a=p/q
u=D.m.jZ(p,t)
v=D.m.a4(p,t)}s=a0.a
if(typeof s=="number"&&s>$.dOx()){o=D.l.f9(Math.log(s)/$.dYx())-$.eh3()
n=D.l.ab(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aV("0",D.m.a8(o))
s=D.l.a8(s/n)}else m=""
l=u===0?"":D.m.n(u)
k=d.bAQ(s)
j=k+(k.length===0?l:D.b.aN(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aV("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.fb(j.charCodeAt(f)+g)
w.a+=e
d.brU(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bqo(D.m.n(v+t),a0.c)},
bAQ(d){var w
if(d===0)return""
w=J.a1(d)
return D.b.O(w,"-")?D.b.aA(w,1):w},
bqo(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.dYQ()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.fb(d.charCodeAt(u)+v)
r.a+=t}},
bNQ(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.fb(e.charCodeAt(s)+v)
t.a+=u}},
brU(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a4(u-w,v.e)===1)v.k2.a+=v.fy.c},
n(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.ayW.prototype={}
A.brB.prototype={
bFN(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a22()
w=n.bFY()
m.d=n.a22()
v=n.b
if(v.cm()===";"){++v.b
m.a=n.a22()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Z(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Z(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eD("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a22()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.ekC()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a22(){var w,v,u,t=new C.es(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.c75(t)){w=r.b
v=w+1
u=D.b.Z(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
c75(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.cm()
if(w==="'"){v=s.ln(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a1v)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a1v)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bFY(){var w,v,u,t,s,r=this,q=new C.es(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Z(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.c7d(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.eD('Malformed pattern "'+o+'"',null,null))
o=r.y
p=o+p
t=p+r.Q
n=r.f
w=u>=0
s=w?t-u:0
n.x=s
if(w){p-=u
n.y=p
if(p<0)n.y=0}p=n.w=(w?u:t)-o
if(n.ax){n.r=o+p
if(s===0&&p===0)n.w=1}p=Math.max(0,r.as)
n.Q=p
if(!r.r)n.z=p
n.as=u===0||u===t
p=q.a
return p.charCodeAt(0)==0?p:p},
c7d(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cm()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.eD('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.eD('Multiple decimal separators in pattern "'+p.n(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.eD('Multiple exponential symbols in pattern "'+p.n(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.cm()==="+"){v=p.c8L(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Z(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eD('Malformed exponential pattern "'+p.n(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bIK.prototype={
c8L(d){var w=this.ln(1);++this.b
return w},
ln(d){var w=this.a,v=this.b
return D.b.Z(w,v,Math.min(v+d,w.length))},
cm(){return this.ln(1)},
n(d){return this.a+" at "+this.b}}
A.y5.prototype={
R(){return"PluralCase."+this.b}}
A.aC3.prototype={
n(d){return"Synchronous validation requires the schema at "+this.a.n(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibw:1}
A.oB.prototype={
R(){return"JsonType."+this.b}}
A.bC3.prototype={}
A.bC4.prototype={}
A.bC5.prototype={
aYE(d){var w,v
for(w=this.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
v.toString
if($.b0h().$2(v.b,d))return v.a}return null},
bJ4(d,e){A.ebo(d,e,new A.bC7(this))},
brx(d,e){var w
if(!d.gUv()||d.glh().length===0)return e
w=d.glh()
if(D.b.O(w,"/"))return this.bJW(e,w)
else return this.bpO(w,e)},
bJW(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.aA(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kD(q,0,q.length,D.aU,!1)
p=C.a6(p,"~1","/")
o=C.a6(p,"~0","~")
if(t.b(s)){p=J.d3(s)
if(!p.V(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eH(s,o))s=J.w(s,o)
else if(v.b(s)&&C.b8(o,l)!=null){n=C.eT(o,l,l)
p=J.P(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hB(s)){w=x.N
v=x.X
if(s)m=C.H(w,v)
else{u=x.z
m=C.a5(["not",C.H(u,u)],w,v)}return m}return l},
bpO(d,e){var w={}
w.a=null
new A.bC6(w,C.au(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.aeh.prototype={
aIj(d){var w,v=d.F_(),u=this.r
if(u.V(0,v)){u.h(0,v)
return null}u=this.d
v=d.F_()
w=u.b.h(0,v)
if(w==null)C.aF(new A.aC3(v))
return u.brx(d,w)},
alc(d){var w=this
return new A.aeh(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aNg(d){var w=this
return new A.aeh(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hb.prototype={
R(){return"ValidationErrorType."+this.b}}
A.mn.prototype={
cj(d){var w=this.a.kR(d.a)
return A.dPg(this.b.kR(d.b),w)},
aTF(d){var w,v,u,t=C.h6(this.a,x.N),s=C.h6(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.dPg(s,t)},
n(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.ti.prototype={}
A.Qr.prototype={$ibw:1}
A.a6c.prototype={
UP(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.dIS
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aTO()){p.r&=4294967294
return!0}r=$.nv
try{p.aUB()
$.nv=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.f()
o=!J.B(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a0(q)
u=C.ak(q)
p.w=new A.Qr(v,u)
p.r|=16;++p.z}$.nv=r
p.aON()
p.r&=4294967294
return!0},
XP(d){var w,v,u=this
if(u.tS$==null){u.r|=36
for(w=u.np$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.XP(w)}}u.aSH(d)},
Wh(d){var w,v=this
if(v.tS$!=null){v.asF(d)
if(v.tS$==null){v.r&=4294967263
for(d=v.np$;d!=null;d=d.c){w=d.a
w===$&&C.f()
w.Wh(d)}}}},
aoY(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.tS$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.aoY()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.dO3()
w=u.lJ()
u.UP()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.dXi(v)}v=u.y
v===$&&C.f()
return v},
kZ(d,e){return this.abN(e)},
gbK(d){return this.c},
gar5(){return this.d},
gaqF(){return this.e},
gaRe(){return this.r},
gx0(d){return this.z}}
A.aIe.prototype={}
A.afV.prototype={}
A.av0.prototype={
alN(){var w,v,u=this,t=u.jY(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
jY(d){var w,v=this,u=v.e
if((u&1)!==0)A.dO3()
u|=1
v.e=u
v.e=u&4294967287
v.aOM()
v.aUB()
$.wZ=$.wZ+1
w=$.nv
$.nv=v
return new A.bc8(v,w)},
aoY(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dEZ
$.dEZ=w}},
p(){if(((this.e|=8)&1)===0)this.an8()},
$0(){var w
try{this.alN()}catch(w){this.p()
throw w}return this.geh()},
aOM(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.wZ=$.wZ+1
w=$.nv
$.nv=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.an8()
throw v}finally{$.nv=w
A.dHD()}}},
an8(){var w,v,u=this
for(w=u.np$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.Wh(w)}u.np$=u.a=null
u.aOM()},
gaRe(){return this.e},
gbK(d){return this.f}}
A.aK6.prototype={}
A.aD9.prototype={}
A.aDa.prototype={}
A.b4n.prototype={}
A.ay8.prototype={
aTO(){var w,v,u,t
for(w=this.np$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v=v.gx0(v)
u=w.r
u===$&&C.f()
t=!0
if(v===u)if(w.a.UP()){v=w.a
v=v.gx0(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aUB(){var w,v,u,t
for(w=this.np$;w!=null;w=t){v=w.a
v===$&&C.f()
u=v.Ku$
if(u!=null)w.w=u
v.Ku$=w
w.r=-1
t=w.c
if(t==null){this.np$=w
break}}},
aON(){var w,v,u,t,s=this.np$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.f()
if(u===-1){u=s.a
u===$&&C.f()
u.Wh(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.f()
t=s.w
u.Ku$=t
if(t!=null)s.w=null}this.np$=w}}
A.br5.prototype={}
A.qU.prototype={
gB(d){return C.aF(C.eY(null))},
gbK(d){return null},
gar5(){return null},
gaqF(){return null},
n(d){return J.a1(this.gB(this))},
aE(){return this.gB(this)},
$0(){return this.gB(this)},
cm(){var w,v=$.nv
$.nv=null
try{w=this.gB(this)
return w}finally{$.nv=v}},
kZ(d,e){return C.aF(C.eY(null))},
XP(d){return C.aF(C.eY(null))},
Wh(d){return C.aF(C.eY(null))},
aSH(d){var w=this.tS$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.efj(new A.bxd(this))
this.tS$=d}},
gx0(d){return C.aF(C.eY(null))},
UP(){return C.aF(C.eY(null))},
lJ(){var w,v,u,t,s=this,r=$.nv
if(r==null)return null
w=s.Ku$
if(w!=null){v=w.d
v===$&&C.f()
v=v!==r}else v=!0
if(v){u=new A.br5()
u.r=0
u.a=s
v=u.b=r.np$
u.d=r
u.w=w
if(v!=null)v.c=u
s.Ku$=r.np$=u
if((r.gaRe()&32)!==0)s.XP(u)
return u}else{v=w.r
v===$&&C.f()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.np$
w.b=v
w.c=null
r.np$=v.c=w}return w}}return null},
abN(d){return A.e0t(new A.bxe(this,d),null).$0()},
asF(d){var w,v,u,t=this.tS$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.tS$=v
if(u)A.efj(new A.bxf(this))}}}}
A.Ex.prototype={
UP(){return!0},
XP(d){this.aSH(d)},
Wh(d){this.asF(d)},
kZ(d,e){return this.abN(e)},
gB(d){var w,v=this.lJ()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.f()
return w},
ma(d,e){var w=this.w
w===$&&C.f()
w=!J.B(e,w)
if(w){this.c35(e)
return!0}return!1},
c35(d){var w,v,u=this
if($.aZq>100)A.dO3()
A.eRc(u)
u.w=d
u.f=!0;++u.x
$.dIS=$.dIS+1
$.wZ=$.wZ+1
try{for(w=u.tS$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.aoY()}}finally{A.dHD()}},
gbK(d){return this.b},
gar5(){return this.c},
gaqF(){return this.d},
gx0(d){return this.x}}
A.alr.prototype={}
var z=a.updateTypes(["y5()","A(V<c,Q?>)","m(D,mX<jJ>,V<c,Q?>,m(mX<jJ>))","ib(V<c,@>)","a9<~>()","A(j6)","c(jY)","A(c)","~()","c(c)","A(jY)","A(V<c,@>,l7)","~(pm)","l3(l3)","L<fJ>(L<fJ>,j6)","Q?(c,V<c,@>,l7)","Q?(c,V<c,@>,l7)(c)","hT?()","A(Q?)","Q?(Q?)","A(ml)","Q?(V<c,@>,l7)","J<De>(c)","~(mk)","~(c)","A(rA)","V<c,@>(rA)","A(tb<jJ>)","c(XJ)","A(oB)","o(Q?)","~(c,a04)","L<Wj>()","V<c,tX>()","~(c,tX)","tX()","Q?(V<c,@>,l7)(ib(V<c,@>))","abG()","L<El>()","Q?(V<c,@>,l7)(c(Q?,V<c,@>))","lG<Q?>(Q?)","a9<~>([dP8?])","L<nJ>(Q?)","nJ(@)","A(ib?)","ib?(+pending,value(A,Q?))","c(V<c,@>,l7)","~(hT)","~(c,c?,l7)","i4<l5,lB>(i4<l5,lB>,e_g)","~(mX<jJ>?)","m?(D,mX<jJ>)","Pg(mX<jJ>)","po()","a9<~>?(V<c,@>,l7)","A(jY,L<ml>)","o(rA,rA)","A(kO)","ib(ib)","cj<c>(J<l5>,J<lB>,V<c,Q?>?)","~(r4)","~(kO)","Tb(D)","a13(D)","~(@)","a9<c>({instrucaoSistema!c,pedido!c})","~(tb<jJ>)","J<c>(c)","hU(D)","c(kO)","A(nc)","A(uQ)","c(uQ)","Q(nc)","RF()","0&(Q,du)","V<c,Q?>(xr)","HZ()","a9<~>(HZ)","a2U()","P7()","jY(Hw)","A(jY,jY)","oB(@)","c(oB)","A(hb)","V<c,Q?>(ml)","o(+(o,pm),+(o,pm))","c(Q?)","A(c,C3<Ex<Q?>>)","A(+(c,kV),C3<qU<Q?>>)","a18(lB)","a9<Q?>(Oo)","A(i4<l5,lB>)","A(uD)","+(o,A)(mX<jJ>)","~(Q?)","A(c[A,A])","a9<yW>()","a9<c>(lC,c)","Pa(Q?)","Vw(Q?)","WK(Q?)","Ow?(Q?)","a_N(Q?)","nc(Q?)","Ni(Q?)","Qa(Q?)","A(c?)","c(c?)","o(fJ,fJ)","c(i4<l5,lB>)","a9<+logado,premium(A,A?)>()","WG(Q)"])
A.bWF.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:48}
A.bWG.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:57}
A.bWH.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gDs(s):16;--w.c}w.b=D.m.oI(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.XJ(v,t)
w.b=v-D.m.oI(q,t)
w.a=t
return q},
$S:57}
A.bWI.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bM(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.bd9.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1126}
A.cxW.prototype={
$0(){return this.a.bIu(this.b)},
$S:237}
A.cxV.prototype={
$0(){return this.a.bIt(this.c,this.b)},
$S:303}
A.cxX.prototype={
$0(){return this.b.bx1(this.a.a)},
$S:303}
A.bt4.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.e3K(this.b.gtB(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+37}
A.bt3.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.au(a8),b0=C.au(a8)
a8=a6.a
i=a8.cb8(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.I)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.FD){J.bh(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.Jb){if(s)a0=t
else{s=!0
a1=u.a
t=a1
a0=a1}if(typeof a0=="string"){if(s)a2=t
else{s=!0
a1=u.a
t=a1
a2=a1}p=a2
if(q)d=r
else{q=!0
a3=u.b
r=a3
d=a3}d=C.hB(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.bWi(p)
m=f.$0().cW(n)
J.ej(a9,m)
if(!o)J.ej(b0,m)
J.bh(a7,new A.a48(n))}}}catch(a5){l=C.a0(a5)
a8=l
if(a8 instanceof A.hT)$.dYD().m(0,a8,C.fH(a7,x.dR))
throw a5}k=a9.cX(b0)
try{if(J.cf(k))a6.d.$0().aOI(k)}catch(a5){j=C.a0(a5)
a8=j
h=x.bm
h=C.G(new C.e2(a7,h),h.i("J.E"))
if(a8 instanceof A.hT)$.dYD().m(0,a8,C.fH(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aTA(b0)
return a7},
$S:z+38}
A.b6x.prototype={
$2(d,e){return e.ar(0,d)},
$S:z+49}
A.b0s.prototype={
$2(d,e){return J.zE(e,new A.b0t(d))},
$S:z+55}
A.b0t.prototype={
$1(d){return A.GG(this.a.c,d.a)},
$S:z+20}
A.b0u.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dEv.prototype={
$1(d){return d.length!==0},
$S:1}
A.dMB.prototype={
$1(d){return d.c},
$S:z+6}
A.dy5.prototype={
$1(d){return A.aqA(C.a([d.a],x.Q))},
$S:z+81}
A.dy4.prototype={
$2(d,e){return A.GG(d.c,e.c)},
$S:z+82}
A.dy3.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dGu.prototype={
$1(d){return A.GG(d.c,this.a.c)},
$S:z+10}
A.dGv.prototype={
$1(d){return d.gXg()},
$S:z+6}
A.bAJ.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bcM(w,t)
if(s!=null)u.E(0,s)}},
$S:12}
A.bAK.prototype={
$0(){var w=this.a,v=this.b,u=A.e6k(!0,!1,v),t=w.a,s=C.N(t).i("bs<1>"),r=s.i("J.E")
w=w.gbIX()
A.ebY(C.cl(new C.bs(t,s),r),w,u,"root")
return A.eco(C.cl(new C.bs(t,s),r),w,!1,null,v)},
$S:456}
A.bAL.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bAn.prototype={
$0(){var w=this
return A.dTX(new A.bAo(w.a,w.b,w.c,w.d))},
$S:0}
A.bAo.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.f()
w=v.b
u.bVN(w,v.c&&v.d==null)
A.ebZ(w.aE())},
$S:0}
A.bAE.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bAF.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bAG.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bAH.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bAz.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bAA.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.cU(u),s=0;s<w.length;w.length===v||(0,C.I)(w),++s)t.H(u,w[s])},
$S:0}
A.bAB.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bAC.prototype={
$0(){return this.a.jR(this.b)},
$S:0}
A.bAx.prototype={
$0(){var w=this.c
this.a.y.m(0,this.b,w)
return w},
$S:0}
A.bAy.prototype={
$0(){var w=this.c
this.a.z.m(0,this.b,w)
return w},
$S:0}
A.bAD.prototype={
$0(){var w=this.a.e
w===$&&C.f()
return w.aUI(this.b,B.ay8)},
$S:0}
A.bAI.prototype={
$0(){return this.b.a6g(this.a.a)},
$S:0}
A.bAt.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.f()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a2(e).i("ef<1>"),e=new C.ef(e,u),e=new C.bk(e,e.gD(0),u.i("bk<at.E>")),t=g.d,s=w.a,u=u.i("at.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.aab(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.sc4T(0,p.e)
m.e=C.bR(p.d,r,q)
m.f.lQ(m)}else{w.aab(n)
v.push(new C.Y(t.h(0,n),A.e_G(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.I)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.Y(k,j))}D.c.b9(e,new A.bAs())
w.c2U(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.I)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aNw(j)}w.ca5(g.e)},
$S:0}
A.bAs.prototype={
$2(d,e){return D.m.ac(d.a,e.a)},
$S:z+87}
A.bAu.prototype={
$0(){var w=this.a.e
w===$&&C.f()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.AQ(0,"/",this.c)},
$S:0}
A.bAv.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.f()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.G(q,x.N)
u=r.e
v.push(u)
t=A.ebi(v)
s=w.fR(0,A.ebi(q))
if(x.j.b(s)){q=r.a
if(q.b)w.AQ(0,t,q.a)
else{q=J.P(s)
v=r.f
if(q.gD(s)>v){w.AQ(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.AQ(0,t,q.a)
if(q.b&&q.a==null)J.bn(s,u,null)
q=q.c
if(q!=null)A.eHh(s,u,q)}},
$S:0}
A.bAw.prototype={
$0(){var w=this.c
this.b.alo(w)
this.a.as.H(0,w)},
$S:0}
A.bAp.prototype={
$1(d){return d.a===this.a},
$S:z+93}
A.bAq.prototype={
$1(d){return d.a},
$S:z+111}
A.bAm.prototype={
$1(d){return A.dCE(d)===this.a},
$S:z+20}
A.bAr.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dCN.prototype={
$1(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
$S:7}
A.dz2.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dGD.prototype={
$1(d){return d instanceof A.ib?d.aE():J.a1(d)},
$S:1130}
A.dIa.prototype={
$1(d){return x.f.b(d)},
$S:19}
A.dIb.prototype={
$0(){var w=this.a
return new C.ab(w,new A.dI9(),C.a2(w).i("ab<1,c>")).hR(0)},
$S:40}
A.dI9.prototype={
$1(d){return A.x0(x.a.b(d)?d.gB(d):d)},
$S:103}
A.dEW.prototype={
$1(d){return new A.dEX(this.a,d)},
$S:z+36}
A.dEX.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dEU.prototype={
$1(d){return new A.dEV(d)},
$S:z+39}
A.dEV.prototype={
$2(d,e){return this.a.$2(J.w(d,"value"),d)},
$S:z+46}
A.dEK.prototype={
$1(d){var w,v=J.w(d,"value"),u=!0
if(v!=null){w=J.fF(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gad(v)
u=v}}return u?new A.ib(!1,"This field is required.",null,null):B.wJ},
$S:z+3}
A.dEL.prototype={
$1(d){var w=J.P(d)
return A.eUz(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dEM.prototype={
$1(d){var w=J.P(d)
return A.eUw(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dEN.prototype={
$1(d){var w=J.P(d)
return A.eUx(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dEO.prototype={
$1(d){var w,v=J.w(d,"value")
if(typeof v=="string"){w=$.eiW()
v=w.b.test(v)}else v=!1
return v?B.wJ:B.f3G},
$S:z+3}
A.dEP.prototype={
$2(d,e){return A.eNh(J.w(d,"value"),e)},
$S:z+21}
A.dEQ.prototype={
$2(d,e){return A.eQ6(J.w(d,"url"),this.a)},
$S:z+54}
A.dER.prototype={
$2(d,e){return J.zE(A.ead("and",J.w(d,"values")),this.a)},
$S:z+11}
A.dES.prototype={
$2(d,e){return J.iX(A.ead("or",J.w(d,"values")),this.a)},
$S:z+11}
A.dET.prototype={
$2(d,e){return!this.a.$1(J.w(d,"value"))},
$S:z+11}
A.dMC.prototype={
$1(d){return"en_US"},
$S:7}
A.dzj.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eT(w,null,null)}return w},
$S:1131}
A.dCM.prototype={
$2(d,e){return D.b.aN(D.m.n(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1132}
A.dI8.prototype={
$1(d){return D.b.aN(D.m.n(d),2,"0")},
$S:32}
A.dI7.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.cH(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a4(C.cH(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.cB(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.cB(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.cB(v.a))
break A}if("M"===u){w=""+C.cB(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.d8(v.a))
break A}if("d"===u){w=""+C.d8(v.a)
break A}if("HH"===u){w=v.b.$1(C.j5(v.a))
break A}if("H"===u){w=""+C.j5(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.kw(v.a))
break A}if("ss"===u){w=v.b.$1(C.Bd(v.a))
break A}if("a"===u){w=C.j5(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:14}
A.dEJ.prototype={
$1(d){return d},
$S:z+58}
A.dEH.prototype={
$2(d,e){var w="grouping",v=J.P(e),u=v.h(e,"decimals"),t=A.aFv(v.h(e,w))
v=t==null?v.h(e,w):t
return A.eNg(d,u,v,this.a)},
$S:239}
A.dEF.prototype={
$2(d,e){var w="grouping",v=J.P(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aFv(v.h(e,w))
v=s==null?v.h(e,w):s
return A.eNe(d,u,t,v,this.a)},
$S:239}
A.dEG.prototype={
$2(d,e){return A.eNf(d,this.a,J.w(e,"format"))},
$S:239}
A.dEI.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.ME(d)
if(r===0&&J.eH(e,t))w=t
else if(r===1&&J.eH(e,"one"))w="one"
else if(r===2&&J.eH(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.erb(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.P(e)
u=v.h(e,w)
return A.x0(u==null?v.h(e,s):u)},
$S:239}
A.b6F.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.b6G.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1134}
A.b6I.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.P(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cJ(v,"/ComponentCommon"))return
if(D.b.cJ(v,"/Checkable")){l.a.a=!0
return}if(D.b.O(v,"#/")&&l.b.E(0,v))l.$1(A.e_k(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.d3(u)
s=t.V(u,"id")
for(t=t.gbW(u),t=t.gS(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.en6(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.PM[n])
if(t.b(m))J.ka(m,l)}},
$S:20}
A.b6K.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.P(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.O(u,"#/")){t=D.b.O(u,"#/$defs/")
if(t){s=D.c.gN(D.b.aA(u,8).split("/"))
s=C.a6(s,"~1","/")
r=C.a6(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.HD.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a3s(n.c,D.b.aA(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.kH("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cl(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.c9(J.cZ(o,t,w),t,w)
for(v=v.gbW(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
if(!J.B(s,"$ref")){s.toString
w.m(0,C.bf(s),n.$2(t.b,e))}}v=$.zz()
C.h4(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.h4(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.m(0,w,!0)
return w}}w=C.H(x.N,x.X)
for(v=v.gbW(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.bf(s),n.$2(t.b,e))}v=$.zz()
C.h4(d)
t=v.a.get(d)
if(t==null?!1:t)v.m(0,w,!0)
return w},
$S:1135}
A.b6C.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.b6D.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.bf(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.O(s,"#/$defs/")){r="common_types.json"+s
w.m(0,"$ref",r)
w.m(0,"commonTypesRef",r)}return w},
$S:150}
A.b6N.prototype={
$1(d){return C.fW(d,C.S("~([01])",!0,!1,!1,!1),new A.b6M(),null)},
$S:7}
A.b6M.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:14}
A.b6L.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.ka(d,this)
else if(x.f.b(d)){w=J.P(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.O(v,"#")){u=D.b.cd(v,"#/$defs/")
if(u>0){t=D.b.aA(v,u)
w.m(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.ka(w.gey(d),this)}},
$S:20}
A.b6O.prototype={
$2(d,e){return!B.zR.k(0,d)},
$S:454}
A.b6P.prototype={
$2(d,e){var w
if(B.zR.k(0,d)){w=this.a
w=w!=null&&A.ate(e,w.h(0,d))}else w=!0
return w},
$S:454}
A.b6E.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.aj(d);w.t();)u.push(w.gC(w).b)
for(w=J.aj(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bIW(u)},
$S:z+59}
A.b6H.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.P(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.cf(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.iX(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.O(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a3s(r.b,"/"+J.a45(s,8))))return!0
return!1},
$S:19}
A.bgv.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.b7N.prototype={
$1(d){return this.a.V(0,d)||this.b.$1(d)},
$S:1}
A.b7L.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ac(v,w==null?0:w)},
$S:63}
A.b7M.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ac(v,w==null?0:w)},
$S:63}
A.bKv.prototype={
$1(d){return this.a.d++},
$S:z+12}
A.bKw.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.aqC(t,this.b.h(0,w))},
$S:z+22}
A.b9E.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.b9G.prototype={
$1(d){return d.length!==0},
$S:1}
A.b9H.prototype={
$1(d){var w=C.a6(d,"~1","/")
return C.a6(w,"~0","~")},
$S:7}
A.b9D.prototype={
$1(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
$S:7}
A.b9K.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.H(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a3U().b
n=(o.test(p)?C.b8(p,j):j)!=null
if(u.b(v)){o=J.d3(v)
if(!o.V(v,q)||o.h(v,q)==null)o.m(v,q,n?[]:C.H(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.b8(q,j):j
o.toString
for(m=J.P(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.m(v,o,n?[]:C.H(t,s))
v=m.h(v,o)}}l=D.c.gam(i)
if(u.b(v)){w=k.c
u=J.cU(v)
if(w==null)u.H(v,l)
else u.m(v,l,w)}else{v.toString
w.a(v)
w=$.a3U()
w=w.b.test(l)?C.b8(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.P(v);t.gD(v)<=w;)t.E(v,j)
t.m(v,w,u)}else{u=J.P(v)
if(w<u.gD(v))u.m(v,w,j)}}}k.a.bCu(i)},
$S:12}
A.b9L.prototype={
$0(){var w=this.a.a,v=w.lJ()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.b9I.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+89}
A.b9J.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dBL.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.dyG.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dzz.prototype={
$1(d){return typeof d=="string"},
$S:34}
A.bKx.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.zg(A.pb("Surface '"+u.a+"' has been disposed.",B.rQ,v,v,v,v,v),v)
w=new C.aT($.b9,x.ny)
w.n2(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+92}
A.bKy.prototype={
$0(){return this.a.ay.lQ(this.b)},
$S:0}
A.bKz.prototype={
$0(){return this.a.ch.lQ(this.b)},
$S:0}
A.bKA.prototype={
$0(){var w=this.a
w.ay.p()
w.ch.p()},
$S:0}
A.dz7.prototype={
$1(d){return typeof d=="string"},
$S:34}
A.bdq.prototype={
$1(d){return d!=null&&!J.B(d,"")},
$S:19}
A.b0C.prototype={
$1(d){return d.aaX(this.a)},
$S:z+13}
A.b0v.prototype={
$1(d){return d.aaX(this.a)},
$S:z+13}
A.b0y.prototype={
$1(d){return d.aaX(this.a)},
$S:z+13}
A.b0w.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.byK.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cZ(d,x.N,x.X)
o.c.push(w)
v=J.P(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.O(u,"#/")){t=o.a
s=A.dzo(t.a,u)
if(s==null)s=A.dzo(t.b,u)
o.$1(s==null?A.dzo(t.c,u):s)}else{r=A.eEw(u)
if(typeof r=="string")o.$1(A.dzo(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.PM[q])
if(t.b(p))for(s=J.aj(p);s.t();)o.$1(s.gC(s))}},
$S:20}
A.dBK.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ac(w,v):D.m.ac(d.b,e.b)},
$S:z+110}
A.dI5.prototype={
$2(d,e){return A.dCV(d,A.b_d(e))},
$S:z+14}
A.dGw.prototype={
$2(d,e){return A.dCV(d,A.aqB(e))},
$S:z+14}
A.dGx.prototype={
$2(d,e){return A.dCV(d,A.aqB(e))},
$S:z+14}
A.dAl.prototype={
$0(){var w=this.a,v=A.dCW(w.a)
if(w.b==null&&v instanceof A.vp&&A.eDX(v.a))return!0
return A.dAk(w.a)},
$S:44}
A.bTn.prototype={
$1(d){return d.c},
$S:z+6}
A.bpf.prototype={
$0(){var w=this
return A.et6(w.b,null,A.e6k(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("XZ<1,j1>()")}}
A.bpc.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(i4<1,j1>)")}}
A.bpe.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bQS(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bL1(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.I)(o),++t)for(s=q.bcO(o[t],u).length,r=0;r<s;++r);},
$S:12}
A.bpd.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.e2q(g.b)}catch(n){m=C.a0(n)
if(m instanceof A.hT){w=m
J.bh(f,g.a.P6(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.aq(e);++v){u=J.w(e,v)
t=null
try{s=m.ajd(u)
t=s.a
for(k=m.avQ(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a0(n)
if(k instanceof A.hT){q=k
h=t
p=h==null?u:h
o=A.e2o(q,p,v)
J.bh(f,m.P6(o,p))}else throw n}}return f},
$S:z+32}
A.bp2.prototype={
$1(d){var w=d.f.ac(0,B.bR)
return w>=0},
$S(){return this.a.$ti.i("A(i4<1,j1>)")}}
A.bp0.prototype={
$1(d){},
$S:33}
A.bp8.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bpb.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.boU.prototype={
$2(d,e){var w=null,v=this.a,u=v.gtB(),t=u.eD(u,new A.boW(v,d),new A.boX(v,e,d)),s=this.b.a.c
if(!A.GG(t.f.c,s))throw C.y(A.cG(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aC,w,w,w))
return t},
$S(){return this.a.$ti.i("i4<1,j1>(c,c)")}}
A.boW.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("A(i4<1,j1>)")}}
A.boX.prototype={
$0(){var w=null,v=this.a,u=v.gtB()
return C.aF(A.cG(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.dK(u,new A.boV(v),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aC,w,w,w))},
$S:188}
A.boV.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(i4<1,j1>)")}}
A.bp4.prototype={
$0(){return A.dW4(this.a)},
$S:z+33}
A.bp5.prototype={
$2(d,e){return this.a.bm(0,d,new A.bp3(e))},
$S:z+34}
A.bp3.prototype={
$0(){return this.a},
$S:z+35}
A.bp_.prototype={
$2(d,e){return this.a.bm(0,d,new A.boZ(e))},
$S:1137}
A.boZ.prototype={
$0(){return this.a},
$S:1138}
A.bp9.prototype={
$0(){return A.eMR(this.a)},
$S:1139}
A.boR.prototype={
$1(d){return J.cf(this.a.ajg(this.b.rf(d)))},
$S:1}
A.boS.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:163}
A.boT.prototype={
$1(d){return J.B(J.w(d,"id"),this.a.a)},
$S:94}
A.boQ.prototype={
$0(){return this.a.bcJ(this.b,this.c)},
$S:0}
A.boP.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.Uj(r)
w=A.aZZ(r)
v=!D.km.jn(t.e,s)
r=t.d
r===$&&C.f()
u=!D.km.jn(r.cm(),w)
if(v)t.e=C.bR(s,x.N,x.z)
if(u)r.ma(0,w)
if(v)t.f.lQ(t)
if(u)t.r.lQ(w)},
$S:12}
A.bp6.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.bp7.prototype={
$2(d,e){return this.b.LC(d,e)},
$S(){return this.a.$ti.i("i4<1,j1>(c?,c)")}}
A.bpa.prototype={
$2(d,e){var w=this
return w.a.aMW(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:300}
A.boY.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bCa(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cG(v,s,"VALIDATION_FAILED",C.a([A.ML("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.Wr(d,t.r)
if(t.w)u.aWs(t.x)
if(!A.edC(t.y,t.z.a,t.Q))u.cbu(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(i4<1,j1>)")}}
A.b7I.prototype={
$1(d){var w=this.a
return w.pw(A.e_F(w,d))},
$S:z+23}
A.b9y.prototype={
$1(d){return d.length!==0},
$S:1}
A.b9z.prototype={
$0(){return""},
$S:40}
A.b93.prototype={
$1(d){return this.a.qb(d,this.b+1)},
$S:34}
A.b94.prototype={
$1(d){return typeof d=="string"&&D.b.O(d,"@")},
$S:34}
A.b95.prototype={
$1(d){return this.a.qb(d,this.b+1)},
$S:34}
A.b9q.prototype={
$0(){this.b.aiR(this.a.a)
return this.c?B.fn:null},
$S:451}
A.b9r.prototype={
$0(){var w,v,u,t,s=C.H(x.N,x.X)
for(w=this.a,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:237}
A.b9s.prototype={
$0(){var w,v,u,t,s=C.H(x.N,x.X)
for(w=this.a,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:237}
A.b9t.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:303}
A.b9p.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.b9o.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.O(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.H(x.N,x.z)
for(v=p.d,v=new C.bt(v,C.N(v).i("bt<1,2>")).gS(0);v.t();){t=v.d
u=t.a
s=t.b
w.m(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ac(0,B.bR)>=0&&A.zd(w,B.fn)){p.e.$0()
return p.f?B.fn:null}if(A.zd(w,B.ob)){p.e.$0()
return p.r?B.ob:null}s=p.a
if(s.a!=null&&A.dQ2(s.b,w)){o=s.a
o.toString
return A.e_W(o,p.f,p.r)}p.e.$0()
r=A.auf(w)
v=u&&v.ac(0,B.bR)>=0
u=p.c
if(v){v=s.d
q=o.afh(u,w,!0,p.f,s.c,v,new A.b9m(s))}else q=o.aAK(u,w)
if(x._.b(q)){t=o.bOb(q,u.a)
s.a=t
s.b=r
return A.e_W(t,p.f,p.r)}return q},
$S:451}
A.b9m.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+31}
A.b9n.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.dO3()
u=v.lJ()
v.UP()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.dXi(t)}v=v.y
v===$&&C.f()
r=v}catch(s){v=C.a0(s)
if(v instanceof A.Qr){w=v
v=w.a
t=w.b
C.m1(v,t==null?C.oV():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:348}
A.b9w.prototype={
$1(d){var w=this.a
if(w.e)return
A.Cv(new A.b9v(w,d))},
$S:214}
A.b9v.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.ma(0,this.b)
u=u.b
w=u.lJ()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.ma(0,v+1)},
$S:12}
A.b9x.prototype={
$1(d){var w=this.b
if(w.e)return
A.Cv(new A.b9u(w))
this.a.IR(d,this.c)},
$S:33}
A.b9u.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.lJ()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.ma(0,v+1)},
$S:12}
A.b91.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.b9_.prototype={
$1(d){A.Cv(new A.b8Z(this.a,this.b,this.c,d))},
$S:214}
A.b8Z.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b_T(u.c,t)
t.c.ma(0,A.auf(u.d))
t=t.d
w=t.lJ()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.f()
t.ma(0,v+1)},
$S:12}
A.b90.prototype={
$1(d){var w,v=this
if(d instanceof A.pa&&d.f===B.rQ){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Cv(new A.b8Y(v.b,v.c))
v.a.IR(d,v.d.a)},
$S:33}
A.b8Y.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.lJ()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.ma(0,u+1)},
$S:12}
A.b92.prototype={
$1(d){return J.a1(d)},
$S:24}
A.b96.prototype={
$2(d,e){return new C.aU(d,A.auf(e),x.d7)},
$S:1143}
A.b97.prototype={
$2(d,e){return new C.aU(d,A.auf(e),x.d7)},
$S:1144}
A.b9B.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.zd(v,B.ob)
return new C.aQv(u,u?null:A.dD5(v))},
$S:1145}
A.b98.prototype={
$1(d){return d===B.fn?null:d},
$S:150}
A.b9a.prototype={
$1(d){var w,v,u,t,s,r=C.H(x.N,x.z)
for(w=J.P(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.O(v[t],"@@")?D.b.aA(v[t],1):v[t]
r.m(0,s,w.h(d,t))}return r},
$S:1146}
A.b9l.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.zd(e,B.fn))this.c.b=!0},
$S:1147}
A.b9h.prototype={
$1(d){return C.m1(this.a,this.b)},
$S:1148}
A.b9i.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:20}
A.b9j.prototype={
$2(d,e){this.a.b=!0
C.m1(d,e)},
$S:170}
A.b9k.prototype={
$1(d){return this.a},
$S:1149}
A.b9b.prototype={
$1(d){this.a.push(d)
return this.b&&A.zd(d,B.fn)},
$S:19}
A.b9d.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mk(w,w,v+" is invalid: "+C.n(e instanceof A.hT?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fn:w},
$S:1150}
A.b9e.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bJN(s.b[d],s.c,s.d)}catch(u){w=C.a0(u)
v=C.ak(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.d_(new A.b9f(),new A.b9g(s.e,d),x.X)},
$S:450}
A.b9f.prototype={
$1(d){return d},
$S:150}
A.b9g.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1152}
A.b9c.prototype={
$0(){var w=0,v=C.l(x.W),u,t=this,s,r,q,p,o,n,m
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:n=t.a
m=n
w=3
return C.b(t.b,$async$$0)
case 3:if(m.$1(e)){u=t.c
w=1
break}s=t.d+1,r=t.e,q=x._,p=t.f
case 4:if(!(s<r.length)){w=6
break}o=p.$1(s)
m=n
w=q.b(o)?7:9
break
case 7:w=10
return C.b(o,$async$$0)
case 10:w=8
break
case 9:e=o
case 8:if(m.$1(e)){w=6
break}case 5:++s
w=4
break
case 6:u=t.c
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:1153}
A.b9A.prototype={
$1(d){var w
if(d==null)return null
w=C.c9(this.a,x.N,x.z)
w.m(0,"event",d)
return w},
$S:1154}
A.b99.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ac(0,B.bR)>=0&&J.iX(d,A.eci())){r.b.$0()
return null}q=r.c
w=C.H(x.N,x.X)
for(v=r.d,u=J.P(d),t=0;t<v.length;++t)w.m(0,v[t],u.h(d,t))
q.m(0,"context",w)
if(r.e){s=u.gam(d)
if(s!=null&&typeof s!="string")return null
q.m(0,"userMessage",s)}return q},
$S:1155}
A.dyO.prototype={
$1(d){return A.zd(d,this.a)},
$S:34}
A.dyP.prototype={
$1(d){return A.zd(d,this.a)},
$S:34}
A.dHd.prototype={
$3(d,e,f){return A.dPG(this.a.rf(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.dHe.prototype={
$1(d){return A.Vm(this.a.rf(d))},
$S:z+16}
A.b6z.prototype={
$3(d,e,f){return A.dPG(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.b6A.prototype={
$1(d){return A.aFu(d)},
$S:243}
A.b6y.prototype={
$1(d){var w
if(x.f.b(d)){w=J.P(d)
w=J.B(w.h(d,"type"),"object")&&!w.V(d,"properties")&&!w.V(d,"required")}else w=!1
return w},
$S:19}
A.bgR.prototype={
$0(){var w,v,u,t=this.a
t.aA5()
w=t.a.b.e
v=t.c
v===$&&C.f()
u=t.aIa(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.f()
t.ma(0,x.P.a(u))}},
$S:12}
A.bhk.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:20}
A.bh8.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.dVM(d)
else w=u.e?A.eEu(d):d
v=A.dCr(w)
u=this.c
return u==null?new A.lG(v):new A.a02(u,v)},
$S:z+40}
A.bgU.prototype={
$1(d){this.a.akG(this.b,this.c.$1(d))},
$S:20}
A.bgV.prototype={
aWU(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.P(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.UU(r)?5:6
break
case 5:w=7
return C.b(s.RL(C.bR(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bJU(q.c.aWz(),m,new A.bh2(n))
w=x._.b(p)?8:10
break
case 8:w=11
return C.b(p,$async$$1)
case 11:w=9
break
case 10:f=p
case 9:o=f
w=l.b(o)?12:14
break
case 12:n=C.bR(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.TY(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pw(A.CM("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.j(u,v)}})
return C.k($async$$1,v)},
$1(d){return this.aWU(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bh2.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bgW.prototype={
$1(d){return typeof d=="string"},
$S:34}
A.bh3.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dv(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a6y(r.a,r.b,r.Af(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.P(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.iw(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.nJ(r,p.Af(D.m.n(u)),u)
return v},
$S:z+42}
A.bgX.prototype={
$1(d){this.a.akG(this.b,this.c.$1(d))},
$S:20}
A.bgY.prototype={
$1(d){return new A.nJ(J.a1(d),this.a.a.c.x,null)},
$S:z+43}
A.bgS.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.I)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aO(w,new A.bgT()))},
$S:1157}
A.bgT.prototype={
$1(d){return d==null},
$S:z+44}
A.bh5.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.t:D.c.dW(w,0,v-1)
A.Cv(new A.bh7(this.a,this.c,u))},
$S:0}
A.bh7.prototype={
$0(){this.b.$1(new A.bh6(this.a,this.c))},
$S:12}
A.bh6.prototype={
$2(d,e){var w=C.G(this.b,x.N)
w.push(d)
return this.a.akG(w,e)},
$S:145}
A.bgZ.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.bh4.prototype={
$1(d){return d.a?null:A.ez_(d.b,this.a,this.b)},
$S:z+45}
A.bh_.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:20}
A.bh0.prototype={
$2(d,e){this.a.m(0,d,e)
return e},
$S:145}
A.bh1.prototype={
$1(d){var w=this,v=C.G(w.c,x.N)
v.push(D.m.n(d.a))
return w.a.aIa(d.b,w.b,v,w.d)},
$S:1158}
A.bha.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:94}
A.bhb.prototype={
$1(d){this.a.d===$&&C.f()
return A.q9(this.b,"/$defs/"+d)},
$S:1}
A.bhc.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.ecU())}else w=!1
return w},
$S:94}
A.bhd.prototype={
$1(d){this.a.d===$&&C.f()
return A.q9(this.b,"/$defs/"+d)},
$S:1}
A.bhe.prototype={
$1(d){return this.a.HU(d,this.b)},
$S:94}
A.bhf.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),new A.bh9())}else w=!1
return w},
$S:94}
A.bh9.prototype={
$1(d){return J.B(J.w(d,"type"),"boolean")},
$S:94}
A.bhg.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.eNC())}else w=!1
return w},
$S:94}
A.bhh.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.eND())}else w=!1
return w},
$S:94}
A.bhi.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.ecU())}else w=!1
return w},
$S:94}
A.bhj.prototype={
$1(d){return J.B(J.w(d,"type"),"object")},
$S:94}
A.bgQ.prototype={
$1(d){return this.a.a3f(d,this.b,this.c).e},
$S:19}
A.bgP.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cZ(d,x.N,x.X)
v=r.a
v.d===$&&C.f()
u=x.d
if(A.q9(C.a([w],u),"/$defs/DataBinding")||A.q9(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bQL(w)
if(t!=null){D.c.aU(t,r)
return}s=v.bK7(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:20}
A.dCs.prototype={
$2(d,e){return new C.aU(d,A.dCr(e),x.eB)},
$S:1159}
A.dCt.prototype={
$2(d,e){return new C.aU(d,A.dCr(e),x.kF)},
$S:1160}
A.dAz.prototype={
$1(d){var w=J.fF(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:34}
A.brr.prototype={
$1(d){var w=this.a
w.a3c(new A.bra(w,d))},
$S:z+12}
A.bra.prototype={
$0(){return this.a.bCW(this.b)},
$S:0}
A.brs.prototype={
$1(d){var w=this.a
w.a3c(new A.br9(w,d))},
$S:3}
A.br9.prototype={
$0(){return this.a.bCX(this.b)},
$S:0}
A.brt.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.adC()},
$S:0}
A.brp.prototype={
$0(){return C.au(x.N)},
$S:456}
A.brq.prototype={
$1(d){return d.Q||!this.a.d.V(0,d)},
$S(){return this.a.$ti.i("A(j3<1>)")}}
A.bru.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.f()
t.uu(0)
t=u.z
t===$&&C.f()
t.uu(0)
u.Q=null
u.c.ma(0,null)
t=u.d
t=C.G(new C.bs(t,C.N(t).i("bs<1>")),u.$ti.i("j3<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.I)(t),++v)u.P_(t[v])
u.w.a6(0)
u.x.a6(0)
u.r.a6(0)
u.cx.a6(0)
u.cy.a6(0)
u.db.a6(0)
u.ax=!1},
$S:12}
A.brn.prototype={
$2(d,e){return d.a===this.a},
$S:1161}
A.brd.prototype={
$0(){return C.au(this.a.$ti.i("j3<1>"))},
$S(){return this.a.$ti.i("cj<j3<1>>()")}}
A.bre.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lJ()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:298}
A.brf.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lJ()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:298}
A.brg.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lJ()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:298}
A.brh.prototype={
$1(d){var w=this.a
w.a3c(new A.brc(w,this.b))},
$S:228}
A.brc.prototype={
$0(){return this.a.a1E(this.b)},
$S:0}
A.bro.prototype={
$0(){return C.au(this.a.$ti.i("j3<1>"))},
$S(){return this.a.$ti.i("cj<j3<1>>()")}}
A.br6.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("A(j3<1>)")}}
A.br7.prototype={
$0(){return C.au(this.a.$ti.i("j3<1>"))},
$S(){return this.a.$ti.i("cj<j3<1>>()")}}
A.br8.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("A(j3<1>)")}}
A.brb.prototype={
$3(d,e,f){var w,v=this,u=new C.Y(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.m(0,u,r)
t=d.b
if(t==null)t=r
w=new C.d0([v.b.a,new C.aG(d.a,t,d.c),e,f])
if(v.c.V(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1163}
A.brk.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.ik(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.brm.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.Y(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.m(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.d0([i,new C.aG(d.a,r,d.c),e,f])
v=null
try{v=l.b.biJ(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.N(i),p=new C.bt(i,r.i("bt<1,2>")).gS(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.aeU(u.b,!1)}for(i=new C.bs(i,r.i("bs<1>")).aRn(0,C.a([w],x.mg)),i=new C.Wz(J.aj(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.m(0,t,s)
p.jR(o.ZV(s))}}p.jR(l.f)
throw q}if(v!=null){if(j.z.V(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.m(0,m,(i==null?0:i)+1)}l.e.m(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("j3<1>?(+(c,o?,c?),c,c{index:o?})")}}
A.brl.prototype={
$1(d){return d.f!==B.nL&&d.b===this.b},
$S(){return this.a.$ti.i("A(j3<1>)")}}
A.brj.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.nJ){if(this.a.cy.E(0,e))$.ejD().co(D.iO,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.aj(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.nJ?e:v)}else if(x.f.b(d))for(w=J.dj(d),w=w.gS(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.bf(t.a)
r=$.ek9()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.R.bh(s,null)+"]"
this.$2(t.b,e+q)}},
$S:300}
A.bri.prototype={
$1(d){return d.f===B.GS&&d.d===this.b.d},
$S(){return this.a.$ti.i("A(j3<1>)")}}
A.dzb.prototype={
$1(d){var w=B.cTO.h(0,d.h(0,0))
w.toString
return w},
$S:14}
A.dCw.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.aq(w),u=v?J.w(w,d):null,t=A.dVb(u,J.w(this.c,d))
if(!v||!A.dMY(t,u))this.a.a=!1
return t},
$S:450}
A.dCZ.prototype={
$1(d){return C.aP(d.a,A.dVn(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1164}
A.bBr.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.dJu(d))if(w.a==null)w.a=d},
$S:z+47}
A.bBw.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null
if(e!=null){w=r.a
if(w.a===e)v=w
else{w=r.b
u=w==null
t=u?q:w.c.h(0,e)
if(t==null){if(u)t=q
else{t=w.b
t=t==null?q:t.a}if(t===e)w=u?q:w.b
else w=q}else w=t
v=w}}else{w=r.b
v=w!=null?w.b:r.a}s=v==null?q:v.y.h(0,d)
if(s!=null)A.ebG(s,d,f)},
$S:z+48}
A.bBt.prototype={
$0(){return this.a.a},
$S:z+17}
A.bBs.prototype={
$0(){return this.a.b},
$S:z+17}
A.bBu.prototype={
$1(d){return A.aFu(d)},
$S:243}
A.bBv.prototype={
$0(){return this.a.a},
$S:z+17}
A.bBo.prototype={
$3(d,e,f){return A.dPG(this.a.rf(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.bBp.prototype={
$1(d){var w=this.a
if(d===w.a)return A.Vm(w)
return A.Vm(this.b.rf(d))},
$S:z+16}
A.bBq.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.Vm(v)
throw C.y(A.ary("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.dMv.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:14}
A.dGz.prototype={
$2(d,e){var w=this,v=A.e91(d,w.a,w.b,new A.dGA(w.c),new A.dGB(w.e),e,w.d,w.f)
if(v instanceof A.lW)throw C.y(v)},
$S:1165}
A.dGA.prototype={
$1(d){return this.a.h(0,d)},
$S:163}
A.dGB.prototype={
$1(d){return this.a.h(0,d)},
$S:163}
A.dCT.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dHr.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.arA("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bp(0),B.aC,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.aj(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.erH(w,!0,x.N)
p.push(s)
throw C.y(A.CL("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aC,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:447}
A.dyu.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.V(0,d))return
w=j.b
v=C.a([new C.a21([d,0,J.kb(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gam(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.arA(h+u,i,g,D.t,B.aC,i,i,i))
v[l-1]=new C.a21([s[0],q-1,r,p])
v.push(new C.a21([n,0,J.kb(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.arA(h+u,i,g,D.t,B.aC,i,i,i))
p+=k}if(!o){f.m(0,s[0],p)
v.pop()}}},
$S:3}
A.dGC.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.arA("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.t,B.aC,m,m,m))
if(x.j.b(d)){for(w=J.P(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.dj(d),w=w.gS(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.P(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.V(d,"version")
else w=!1
if(w){w=J.P(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.dYE()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cG(q,m,j,C.a([A.ML("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gbW(s),w=w.gS(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.B(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.V(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.dYE()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cG(k+o+"'",m,j,B.aC,m,m,m))
for(w=v.gbW(d),w=w.gS(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1167}
A.bt9.prototype={
$1(d){return A.aFu(d)},
$S:243}
A.btb.prototype={
$1(d){var w=C.a6(d,"~","~0")
return"/"+C.a6(w,"/","~1")},
$S:7}
A.bte.prototype={
$1(d){return A.aFu(d)},
$S:243}
A.bta.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.P(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fm(J.iD(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.PM[t])
if(u.b(s))J.ka(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.O(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a45(q,8)))},
$S:20}
A.btf.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cZ(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.O(t,"#/$defs/")){s=D.b.aA(t,8)
if(h.a.E(0,s)&&h.b.V(0,s)){r=h.b
r.m(0,s,h.$1(r.h(0,s)))}}r=C.H(w,v)
for(q=u.gbW(u),q=q.gS(q),p=x.j,o=h.c;q.t();){n=q.gC(q)
m=n.a
A:{if("required"===m&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.aj(p.a(n))
while(n.t()){k=n.gC(n)
if(!o.k(0,k))l.push(k)}n=l
break A}if("properties"===m&&g.b(n.b)){l=C.H(w,v)
n=n.b
n.toString
n=J.dj(g.a(n))
n=n.gS(n)
while(n.t()){j=n.gC(n)
i=j.a
if(!o.k(0,i)){i.toString
l.m(0,C.bf(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.aj(p.a(n))
while(n.t())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.m(0,m,n)}return r},
$S:150}
A.btd.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gaaS(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cZ(r,x.N,x.X)
if(t.e)w=B.cU2
else w=A.eti(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.c9(s,t,r)
r=C.H(t,r)
if(q!=null)r.v(0,q)
r.m(0,u,w)
v.m(0,"$defs",r)
return v},
$S:237}
A.bUw.prototype={
$1(d){return this.a.MG()},
$S:z+50}
A.c8Q.prototype={
$1(d){var w=this.a,v=w.e,u=C.a2(v).i("ab<1,+(o,A)>")
v=C.G(new C.ab(v,A.edm(),u),u.i("at.E"))
if(!C.fq(v,w.f))w.MG()},
$S:297}
A.c8S.prototype={
$1(d){return d.a>0},
$S:1169}
A.c8R.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.Y(u,t):new C.Y(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.c8T(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.E
l=w.d
w=w.e
if(w===D.av&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.eqd(k,w,v,h,l,t,8,h,h,D.i)},
$S:129}
A.c8T.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.P:D.al
s=r.c&&v===0?r.f:1/0
return new C.h5(new C.bO(v,t,new C.b4(new C.aC(0,s,0,1/0),r.r[d],q),q),new A.a9Q(u.a))},
$S:1171}
A.dNC.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.eG2(v)
if(d.h(0,1)==null)v=w
else{v=$.eiM()
v=v+w+v}return v},
$S:14}
A.dND.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:14}
A.dBu.prototype={
$1(d){return C.n(d.b[1])+$.eiG()},
$S:14}
A.dBv.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dBw.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dCv.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.an
else w=w?q:v.w
t=p.b>0?D.bA:q
s=p.a>0?D.t3:q
p=p.d
r=p?"monospace":q
return C.ae(q,q,q,q,s,q,q,q,r,p?B.c6V:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1172}
A.dCu.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bA(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dAn.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.fb(w.charCodeAt(0)+57344)},
$S:14}
A.dzc.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.oW(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:14}
A.dF8.prototype={
$1(d){var w,v=this
switch(d){case"h1":w=v.a.d
break
case"h2":w=v.a.e
break
case"h3":w=v.a.f
break
case"h4":w=v.a.r
break
case"h5":w=v.a.w
break
case"caption":w=v.a.Q
break
default:w=null
break}return w},
$S:1173}
A.dF7.prototype={
$1(d){var w=null
return d==null?w:C.ae(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1174}
A.dF6.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1175}
A.cl0.prototype={
$1(d){var w=this.a
w.aKH()
w.MG()},
$S:297}
A.cl_.prototype={
$1(d){return this.a.MG()},
$S:20}
A.dxW.prototype={
$2(d,e){return A.eDZ(d,e,this.a.c)},
$S:z+51}
A.c_d.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sf1(v.f.$4(u.e,w,s.a.d,new A.c_c(w)))
t.a=!1}else s.MG()},
$S:12}
A.c_c.prototype={
$1(d){return A.dRw(d,null,this.a.c)},
$S:z+52}
A.dK8.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bH7.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bH6())},
$S:5}
A.bH6.prototype={
$0(){},
$S:0}
A.bH8.prototype={
$0(){},
$S:0}
A.b9U.prototype={
$0(){var w,v=this.a,u=$.dXC(),t=v.ac(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.dOK()
w=u.a4(0,t).ac(0,$.ej4())
if(w===0){if(t.c===0)C.aF(B.Kq)
v=new A.po(u.aA6(t),v.b-1)}else break}return v},
$S:z+53}
A.dlV.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.ghY()===B.iQ)w.t7()
else if(w.ghY()===D.fN)w.IH(D.fN)},
$S:5}
A.dlA.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iF(q,0)
r=r.ch
w=r.length===0?null:D.c.gam(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.S("\\s+",!0,!1,!1,!1)
r[q-1]=new F.kO(p,D.b.q(C.a6(u+" "+v,t," ")),w.c)}else r.push(new F.kO(p.a,v,s.c))},
$S:0}
A.dkX.prototype={
$2(d,e){return D.m.ac(e.d,d.d)},
$S:z+56}
A.dkY.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dlv.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dlw.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dlx.prototype={
$0(){},
$S:0}
A.dly.prototype={
$1(d){return d.aE()},
$S:z+26}
A.dlu.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a6(w.ay)
D.c.a6(w.ch)
w.f=null
w.d=D.fN},
$S:0}
A.dkn.prototype={
$0(){var w,v,u=this.a,t=this.b
u.cx=t.a
w=u.ch
D.c.a6(w)
t=t.c
D.c.v(w,t)
w=u.ay
D.c.a6(w)
v=t.length
D.c.v(w,v>4?D.c.fg(t,v-4):t)
u.f=null
u.d=D.fN},
$S:0}
A.dl5.prototype={
$0(){var w=this.a,v=w.CW,u=C.a2(v).i("R<1>")
v=C.G(new C.R(v,new A.dl4(this.b),u),u.i("J.E"))
return w.CW=v},
$S:0}
A.dl4.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.dl6.prototype={
$1(d){return d.aE()},
$S:z+26}
A.dls.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bCy()},
$S:0}
A.dlt.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.CW[e],s=u.cx,r=new C.aK(C.iu(t.d,0),0,!1),q=C.p(12)
s=t.a===s?D.o.j(0.16):D.K
w=C.d(t.b,v,1,D.w,v,v,C.ae(v,v,D.f,v,v,v,v,v,v,v,v,v,v,v,D.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return C.hZ(!1,v,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,new A.dlq(u,this.b,t),!1,v,v,new C.bd(q,D.A),v,v,C.d(D.b.aN(D.m.n(C.d8(r)),2,"0")+"/"+D.b.aN(D.m.n(C.cB(r)),2,"0")+"/"+C.cH(r),v,v,v,v,v,B.avH,v,v,v),s,w,C.b5(v,v,v,v,B.bvT,v,v,new A.dlr(u,t),v,v,v,"Excluir conversa",v),v)},
$S:244}
A.dlr.prototype={
$0(){return this.a.Pf(this.b)},
$S:0}
A.dlq.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8E(this.c)},
$S:0}
A.dkt.prototype={
$4(d,e,f,g){var w=x.eR
return C.hP(g,new C.b1(C.dm(D.aA,e,null),new C.aZ(D.zv,D.N,w),w.i("b1<bu.T>")),null,!0)},
$S:102}
A.dks.prototype={
$3(d,e,f){var w=null
return new C.bW(D.a8,w,w,C.aX(!1,D.H,!0,w,this.a.aFf(new A.dkr(d)),D.h,D.K,0,w,w,w,w,w,D.S),w)},
$C:"$3",
$R:3,
$S:295}
A.dkr.prototype={
$0(){return C.ad(this.a,!1).bZ()},
$S:0}
A.dle.prototype={
$1(d){var w=this.a
if(w.c==null||w.dx==null)return
w.l(new A.dld(w))
if(w.ax<=0)w.a_p(!0)},
$S:42}
A.dld.prototype={
$0(){return this.a.ax--},
$S:0}
A.dl0.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dkC.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.dl2.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.dl3.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dku.prototype={
$1(d){return d.b===D.tM},
$S:442}
A.dkv.prototype={
$0(){return J.eK(this.a)},
$S:441}
A.dkw.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dkx.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.dWx(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dky.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.t_?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dlQ.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a6(w.ay)},
$S:0}
A.dlR.prototype={
$0(){return this.a.r=null},
$S:0}
A.dl1.prototype={
$0(){return this.a.e=E.Aa},
$S:0}
A.dlz.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.wl},
$S:0}
A.dlh.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.dli.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.dlj.prototype={
$0(){var w=this.a
w.f=null
D.c.a6(w.ay)
w.x=!0
w.e=E.pG},
$S:0}
A.dll.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.dlf(v,d))
if(d===E.rZ){w=v.at
if(w!=null)w.T(0)
w=v.p2
if(w!=null)w.T(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.dlf.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.dlm.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a2u(d)},
$S:z+61}
A.dlk.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.dlg(w,d))},
$S:3}
A.dlg.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.dln.prototype={
$0(){return this.a.w=!0},
$S:0}
A.dlo.prototype={
$0(){var w=this.a,v=C.S("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.dWx(this.c===B.iQ):u
w.e=E.wl},
$S:0}
A.dlp.prototype={
$0(){return this.a.x=!1},
$S:0}
A.dlc.prototype={
$1(d){return this.a.BT()},
$S:42}
A.dkz.prototype={
$1(d){var w=this.a
return new A.Tb(w.fr,w.fx,A.eea(),w.a.y,null)},
$S:z+62}
A.dkA.prototype={
$0(){var w,v=this.a
v.d=B.rD
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.dkq.prototype={
$1(d){var w=null,v=C.ac(d,D.bt,x.l).w
return C.r(w,C.x(C.a([C.r(w,B.bsv,D.h,w,w,new C.u(D.o.j(0.15),w,C.ah(D.o.j(0.3),1),w,w,w,D.af),w,48,w,w,w,w,w,48),D.a7,B.ebi,D.ah,B.ekr,D.bK,new C.aa(1/0,48,C.cp(B.ea6,w,new A.dko(this.a,d),C.bN(D.o,w,w,w,w,D.f,w,w,w,w,new C.bd(C.p(999),D.A),w,w,Ar.Il)),w),C.dk(B.eaM,w,w,w,new A.dkp(d),w,w)],x.p),D.j,w,D.d,D.E,0,D.i),D.h,w,w,B.aIb,w,w,w,w,new C.O(20,20,20,20+v.r.d),w,w,w)},
$S:440}
A.dko.prototype={
$0(){C.ad(this.b,!1).aH(null)
this.a.a.d.$0()},
$S:0}
A.dkp.prototype={
$0(){C.ad(this.a,!1).aH(null)
return null},
$S:0}
A.dkB.prototype={
$1(d){return new A.a13(this.a.ch,null)},
$S:z+63}
A.dlU.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.ee6()
else if(w.f===y.V)v.gvE().F6().b3(new A.dlT(w),x.iV)},
$S:86}
A.dlT.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dlS(w))}},
$S:127}
A.dlS.prototype={
$0(){return this.a.f=null},
$S:0}
A.dlF.prototype={
$3(d,e,f){return B.aWS},
$S:62}
A.dlG.prototype={
$0(){var w=this.a
w.y0()
w.a.c.$0()},
$S:0}
A.dlH.prototype={
$0(){C.vN()
this.a.a2v(B.iQ)},
$S:0}
A.dlJ.prototype={
$3(d,e,f){return B.bv8},
$S:121}
A.dlI.prototype={
$0(){C.vN()
this.a.a2v(D.fN)},
$S:0}
A.dlK.prototype={
$0(){H.ps()
this.a.G8()},
$S:0}
A.dla.prototype={
$1(d){return this.a.bPU(d,this.b)},
$S:84}
A.dl8.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:438}
A.dl9.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.l.U(v.ok*d.d,1,u)
v.k3=w
this.b.b_Q(w).bU(new A.dl7())},
$S:437}
A.dl7.prototype={
$1(d){},
$S:16}
A.dlb.prototype={
$3(d,e,f){return D.b5},
$S:58}
A.dlM.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dlN.prototype={
$1(d){},
$S:16}
A.dlO.prototype={
$1(d){},
$S:16}
A.dlP.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dlL(w))
w.BT()},
$S:0}
A.dlL.prototype={
$0(){return this.a.p1=null},
$S:0}
A.dkQ.prototype={
$0(){return this.a.azF()},
$S:0}
A.dkR.prototype={
$0(){return this.a.azF()},
$S:0}
A.dkS.prototype={
$0(){var w,v,u
H.ps()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gam(v).b
else{v=w.fy
u=v==null?"":v}A.eJn(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.dkT.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.ps()
w=2
return C.b(A.dVp("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.dkP(t))}return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
A.dkP.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.dkU.prototype={
$0(){H.ps()
this.a.G8()},
$S:0}
A.dkV.prototype={
$0(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.ps()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.b8W:D.a1r
w=7
return C.b(q.Xq(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.dkN(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.dkO(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$0,v)},
$S:2}
A.dkN.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.dkO.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dkW.prototype={
$0(){H.ps()
this.a.auH()},
$S:0}
A.dl_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ac(d,D.T,x.l).w.a.b-430),m=this.a
switch(m.ghY().a){case 1:o=m.bi4(d)
break
case 2:o=m.bi5(d,o)
break
case 3:o=C.ac(d,D.T,x.l).w.a.a>=640
w=o?20:16
v=G.h0.j(0.9)
u=C.p(24)
t=C.ah(K.jb,1)
s=D.o.j(0.2)
r=C.p(8)
r=C.r(p,B.brp,D.h,p,p,new C.u(s,p,C.ah(D.o.j(0.3),1),r,p,p,D.k),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.M(C.a([r,D.O,C.Z(C.x(C.a([C.d(s.b+" ("+s.c+")",p,1,D.w,p,p,B.dXY,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,A6.AK,p,p,p)],q),D.n,p,D.d,D.e,0,D.i),1),C.dk(B.eag,p,p,p,m.gauE(),p,C.hz(p,p,K.jb.j(0.8),p,p,p,p,p,p,p,p,D.c7,p,p,p,D.hU,p,D.fJ,p,new C.bd(C.p(8),new C.as(D.xR.j(0.6),1,D.D,-1)),p,p,p,D.ef,p,p))],q),D.j,p,D.d,D.e,0,p,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.ZW,new C.b4(B.aHT,C.dF(C.d(r,p,p,p,p,p,C.ae(p,p,D.eU,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.G,p,p,p,p,!1,D.B),p)],q)
o=m.e
if(o===E.kU||o===E.jZ)D.c.v(s,C.a([B.ZW,C.M(C.a([V.OP,D.O,C.Z(C.d(o===E.jZ?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,Ab.ww,p,p,p),1),B.flq],q),D.j,p,D.d,D.e,0,p,p)],q))
o=new C.b4(T.n_,C.r(p,C.x(s,D.n,p,D.d,D.E,0,D.i),D.h,p,p,new C.u(v,p,t,u,B.cg3,p,D.k),p,p,p,p,new C.O(w,w,w,w),p,p,p),p)
break
case 0:o=D.b5
break
default:o=p}return C.dF(new C.b4(new C.aC(0,1/0,n,1/0),C.aR(o,p,p,p),p),p,D.G,p,D.cc,p,p,!1,D.B)},
$S:245}
A.dkZ.prototype={
$0(){return this.a.a2v(B.iQ)},
$S:0}
A.dkG.prototype={
$0(){var w=this.a
return w.IH(w.ghY())},
$S:0}
A.dkH.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gvE().F6(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.dkF(s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:2}
A.dkF.prototype={
$0(){return this.a.f=null},
$S:0}
A.dkI.prototype={
$0(){var w=this.a
w.a_V()
w.t7()},
$S:0}
A.dkJ.prototype={
$0(){return this.a.a2v(D.fN)},
$S:0}
A.dkK.prototype={
$3(d,e,f){var w=null,v=D.b.q(e.a).length===0,u=D.o.j(v?0.4:1)
return C.aX(!1,D.H,!0,w,C.az(!1,w,!0,B.dO0,D.b1,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.dkE(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.b1,w,w,D.S)},
$S:1186}
A.dkE.prototype={
$0(){var w=this.a
return w.air(w.db.a.a)},
$S:0}
A.dkM.prototype={
$2(d,e){return D.O},
$S:11}
A.dkL.prototype={
$2(d,e){var w=null,v=G.h0.j(0.9),u=this.b
return C.aX(!1,D.H,!0,w,C.az(!1,w,!0,new C.C(D.fb,C.M(C.a([B.brZ,D.aS,C.d(u[e],w,w,w,w,w,U.o1,w,w,w)],x.p),D.j,w,D.d,D.E,0,w,w),w),D.b0,!0,w,w,w,w,w,w,w,w,w,w,w,new A.dkD(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lh(L.mZ),w,w,D.S)},
$S:70}
A.dkD.prototype={
$0(){return this.a.air(this.b[this.c])},
$S:0}
A.dlC.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.ps()
w.l(new A.dlB(w,v))},
$S:0}
A.dlB.prototype={
$0(){return this.a.w=this.b.aNJ()},
$S:0}
A.dlD.prototype={
$0(){C.vN()
this.a.y0()},
$S:0}
A.dlE.prototype={
$0(){H.ps()
var w=this.a
w.IH(w.ghY())},
$S:0}
A.clf.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aS)
r=u.a.c?4:6
q=w[t]
p=u.gt8().x
p===$&&C.f()
o=new C.ap(999,999)
s.push(C.r(n,n,D.h,n,n,new C.u(D.o,n,n,new C.ay(o,o,o,o),n,n,D.k),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.M(l,D.j,n,D.d,D.E,0,n,n)},
$S:246}
A.cB0.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cB1.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cB3.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aO(d.f,new A.cB2(w))},
$S:1189}
A.cB2.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cB8.prototype={
$0(){C.ad(this.a,!1).aH(null)
return null},
$S:0}
A.cB9.prototype={
$1(d){return this.a.l(new A.cB7())},
$S:3}
A.cB7.prototype={
$0(){},
$S:0}
A.cBa.prototype={
$0(){C.ue()
var w=this.a
w.l(new A.cB6(w,this.b))
w.Cz()},
$S:0}
A.cB6.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cBb.prototype={
$1(d){var w=this.a
w.l(new A.cB5())
w.Cz()},
$S:3}
A.cB5.prototype={
$0(){},
$S:0}
A.cBc.prototype={
$0(){C.ue()
var w=this.a
w.l(new A.cB4(w,this.b))
w.Cz()},
$S:0}
A.cB4.prototype={
$0(){var w=this.b
this.a.gRf().sd1(0,w)
return w},
$S:0}
A.cBd.prototype={
$0(){var w,v,u
C.vN()
w=this.a
v=w.gCe()
u=D.b.q(w.gRf().a.a)
w=w.r
if(w.length===0)w=null
C.ad(this.b,!1).aH(new A.aCA(v,u,w))},
$S:0}
A.ceA.prototype={
$1(d){return D.b.aN(D.m.n(d),2,"0")},
$S:32}
A.ceB.prototype={
$0(){C.ad(this.a,!1).aH(null)
return null},
$S:0}
A.ceD.prototype={
$2(d,e){return D.z},
$S:11}
A.ceC.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.ev:D.o.j(0.1),s=C.p(16),r=u?"Professor":"Voc\xea",q=new C.aK(C.iu(v.c,0),0,!1)
return C.r(w,C.x(C.a([C.d((r+" \xb7 "+(D.b.aN(D.m.n(C.j5(q)),2,"0")+":"+D.b.aN(D.m.n(C.kw(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.dTF,w,w,w),D.aa,new X.jv(C.d(v.b,w,w,w,w,w,B.e37,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new C.u(t,w,w,s,w,w,D.k),w,w,w,w,A9.e5,w,w,w)},
$S:128}
A.ceE.prototype={
$0(){var w=this.a
return w.Ov(this.b,A.eQp(w.c),w.gaFs()+".pdf","application/pdf")},
$S:0}
A.ceF.prototype={
$0(){var w=this.a
return w.Ov(this.b,new Uint8Array(C.jc(D.d2.bF(A.edz(w.c)))),w.gaFs()+".txt","text/plain")},
$S:0}
A.ceG.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.ps()
w=2
return C.b(C.nK(new C.mt(A.edz(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a_(x.aU).f.aK(B.dPL)
return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
A.dKB.prototype={
$5$acao$rotuloAcao(d,e,f,g,h){var w=C.H(x.N,x.X)
w.m(0,"id",d)
w.m(0,"component","Card")
w.m(0,"child",d+"Coluna")
w.m(0,"_titulo",e)
w.m(0,"_texto",f)
if(g!=null)w.m(0,"_acao",g)
if(h!=null)w.m(0,"_rotuloAcao",h)
return w},
$3(d,e,f){return this.$5$acao$rotuloAcao(d,e,f,null,null)},
$S:1191}
A.cqf.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cqe(w,d))},
$S:z+66}
A.cqe.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cZ(w,new A.cqc(v))
w.push(v)},
$S:0}
A.cqc.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cqg.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cqd(w,d))},
$S:3}
A.cqd.prototype={
$0(){return D.c.cZ(this.a.r,new A.cqb(this.b))},
$S:0}
A.cqb.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cq1.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cq0.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cq4.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cq5.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return Ad.nB(C.a([C.dk(AH.o3,w,w,w,new A.cq2(d),w,w),C.cp(B.ekW,w,new A.cq3(d),w)],x.p),w,v,w,w,B.el3)},
$S:z+68}
A.cq2.prototype={
$0(){C.ad(this.a,!1).aH(!1)
return null},
$S:0}
A.cq3.prototype={
$0(){C.ad(this.a,!1).aH(!0)
return null},
$S:0}
A.cq6.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cq7.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a3(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cq8.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cq9.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cqa.prototype={
$0(){return C.dy(this.a)},
$S:0}
A.dDA.prototype={
$1(d){return C.rL(D.x,new A.aa6(this.a,this.b,null),0.92,null)},
$S:193}
A.dL4.prototype={
$1(d){var w=new C.aK(C.iu(d,0),0,!1)
return D.b.aN(D.m.n(C.j5(w)),2,"0")+":"+D.b.aN(D.m.n(C.kw(w)),2,"0")},
$S:32}
A.dL3.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.dLU.prototype={
$1(d){return D.b.aN(D.m.n(d),2,"0")},
$S:32}
A.dLX.prototype={
$1(d){var w=new C.aK(C.iu(d,0),0,!1),v=this.a
return C.n(v.$1(C.j5(w)))+":"+C.n(v.$1(C.kw(w)))},
$S:32}
A.dLV.prototype={
$1(d){var w=C.a6(d,"\\","\\\\")
w=C.a6(w,"(","\\(")
w=C.a6(w,")","\\)")
w=C.a6(w,"\xb7","-")
w=C.a6(w,"\u2014","-")
w=C.a6(w,"\u2013","-")
w=C.a6(w,"\u2026","...")
w=C.a6(w,"\u201c",'"')
w=C.a6(w,"\u201d",'"')
w=C.a6(w,"\u2018","'")
return C.a6(w,"\u2019","'")},
$S:7}
A.dM0.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){for(t=D.b.dt(w[u],C.S("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Z(r,0,e))
r=D.b.aA(r,e)}}m.push(r)}return m},
$S:434}
A.dLZ.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.dLY.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gam(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1194}
A.dM_.prototype={
$1(d){return this.a.push(D.fv.bF(d))},
$S:3}
A.dLW.prototype={
$1(d){return this.a.E(0,D.fv.bF(d))},
$S:3}
A.bgL.prototype={
$1(d){return d instanceof A.uQ&&d.a!==!0},
$S:z+70}
A.bgM.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bgN.prototype={
$1(d){return d.c},
$S:z+72}
A.b4a.prototype={
$0(){var w=0,v=C.l(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.H(q,q)
o=t.a
if(o==null)o=t.b.WU(x.r)
q=t.b
q.WU(x.kL)
p.m(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gafx().AA(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.WW(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.m(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaSM()
if(r)p.m(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.dWd(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:426}
A.b8f.prototype={
$1(d){return d.aE()},
$S:z+73}
A.dLN.prototype={
$0(){var w=this.a
C.n(w)
return new A.RF(w,!1,null)},
$S:z+74}
A.bac.prototype={
$1(d){return d.aE()},
$S:z+76}
A.bet.prototype={
$0(){var w=this.a,v=new A.HZ(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.c8Z(v,new A.bes(),x.r)
return v},
$S:z+77}
A.bes.prototype={
$1(d){return d.a04()},
$S:z+78}
A.bpw.prototype={
$0(){return new A.a2U(this.a.a.a)},
$S:z+79}
A.bpv.prototype={
$1(d){var w,v=$.dRo.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bg(J.w(w,"token")))}},
$S:43}
A.bpx.prototype={
$0(){return A.esi(this.a)},
$S:z+80}
A.bek.prototype={
$1(d){var w=0,v=C.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.ab4(),$async$$1)
case 7:q=f
n=A.dXv(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a0(l)
if(n instanceof C.hO){p=n
u=A.dXv(p,null)
w=1
break}else{o=n
n=A.dXv(new C.hO("error",J.a1(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$1,v)},
$S:1195}
A.bkt.prototype={
$1(d){return"default"},
$S:7}
A.brC.prototype={
$1(d){return d.Q},
$S:z+28}
A.brD.prototype={
$1(d){return d.ax},
$S:z+28}
A.brE.prototype={
$0(){},
$S:0}
A.dOh.prototype={
$1(d){return A.dVZ(A.edl(d))},
$S:24}
A.dOi.prototype={
$1(d){return A.dVZ(A.dVD(d))},
$S:24}
A.dOj.prototype={
$1(d){return"fallback"},
$S:24}
A.dId.prototype={
$1(d){return C.e6(d)!=null&&C.e6(d+"T00:00:00Z")==null&&C.e6("0000-01-01T"+d)==null},
$S:1}
A.dIe.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cG(w,new A.dIc())},
$S:1}
A.dIc.prototype={
$1(d){var w=C.b8(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.dIf.prototype={
$1(d){var w
try{C.dSG(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.bls.prototype={
$1(d){if(C.hB(d))return d
return x.G.a(d)},
$S:1196}
A.brH.prototype={
$2(d,e){return new C.aU(C.bf(d),J.dv(x.j.a(e),x.N),x.cW)},
$S:1197}
A.bCe.prototype={
$2(d,e){var w,v,u,t
if(C.hB(e)){C.bf(d)
w=x.N
v=x.X
if(e)u=C.H(w,v)
else{t=x.z
u=C.a5(["not",C.H(t,t)],w,v)}return new C.aU(d,u,x.fE)}return new C.aU(C.bf(d),x.G.a(e),x.fE)},
$S:1198}
A.bC7.prototype={
$2(d,e){if(C.bg(J.w(d,"$id"))!=null)this.a.b.m(0,e.F_(),d)},
$S:1199}
A.bC6.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bg(J.w(d,"$id"))!=null)return
w=J.P(d)
v=u.c
if(C.bg(w.h(d,"$anchor"))===v||C.bg(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.aj(w.gey(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.aj(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:433}
A.dD4.prototype={
$1(d){A.ebo(d,this.a.a,this.b)},
$S:297}
A.dD3.prototype={
$1(d){var w,v,u,t
for(w=J.aj(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:530}
A.bC9.prototype={
$1(d){return $.b0h().$2(this.a,d)},
$S:19}
A.bCb.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bCc.prototype={
$1(d){return D.c.h9(B.af6,new A.bCa(d))},
$S:z+83}
A.bCa.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bCd.prototype={
$1(d){return d.c},
$S:z+84}
A.bC8.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bg(J.w(d,"$id"))!=null)return
w=J.P(d)
if(C.bg(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.aj(w.gey(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.aj(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:433}
A.bTi.prototype={
$1(d){return d.b===J.w(this.a,"error")},
$S:z+85}
A.bTj.prototype={
$1(d){return'["'+d+'"]'},
$S:7}
A.bc8.prototype={
$0(){var w=this.a
if($.nv!==w)A.eU4()
w.aON()
$.nv=this.b
if(((w.e&=4294967294)&8)!==0)w.an8()
A.dHD()
return null},
$S:0}
A.bxd.prototype={
$0(){this.a.gar5()},
$S:12}
A.bxe.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.nv
$.nv=null
try{this.b.$1(v)}finally{$.nv=u}},
$S:12}
A.bxf.prototype={
$0(){this.a.gaqF()},
$S:12};(function aliases(){var w=A.lG.prototype
w.b2G=w.u
w=A.apb.prototype
w.b5Q=w.p
w=A.apj.prototype
w.b5W=w.p
w=A.asE.prototype
w.b13=w.aE
w=A.nc.prototype
w.B9=w.aE})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"eQW","eFj",86)
w(A,"eej","e95",18)
w(A,"eNw","eOR",18)
w(A,"eNv","x0",88)
v(A.atK.prototype,"gc73","c74",67)
var o
u(o=A.aEd.prototype,"gc1X","c1Y",7)
v(o,"gbIX","bIY",22)
t(A.tb.prototype,"gaVy",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["LC","rf"],"i4<1,j1>(c?{subject:c})",0,0)
v(A.lz.prototype,"gaQA","lQ",96)
w(A,"eRe","eGp",1)
w(A,"eRf","eGq",1)
w(A,"eei","b_n",5)
w(A,"eeh","dAm",5)
w(A,"eef","dAj",5)
w(A,"eeg","dAk",5)
w(A,"eee","dUz",5)
w(A,"eQU","eA_",91)
w(A,"eLx","dCm",19)
w(A,"eMb","auf",19)
w(A,"eci","eEJ",18)
w(A,"eNE","dCr",19)
w(A,"eNC","eGB",1)
w(A,"eND","eGK",1)
w(A,"ecU","eGC",1)
w(A,"eNB","eGw",1)
v(A.awq.prototype,"gbCY","bCZ",12)
v(o=A.a9S.prototype,"gbJw","bJx",23)
v(o,"gbJy","bJz",24)
w(A,"eRv","dVn",30)
w(A,"eLy","dUa",94)
w(A,"edm","eIA",95)
s(A,"eTW",4,null,["$4"],["eKn"],2,0)
s(A,"eMA",1,null,["$3","$1","$2"],["dQq",function(d){return A.dQq(d,!1,!0)},function(d,e){return A.dQq(d,e,!0)}],97,0)
r(A,"eQV","dLx",98)
q(o=A.an1.prototype,"gbGG","QY",4)
q(o,"gb9o","b9p",8)
q(o,"gbbA","bbB",8)
q(o,"gbnT","BS",4)
q(o,"gbnW","BT",4)
v(o,"gbHK","air",24)
q(o,"gauE","G8",4)
q(o,"gba0","auH",8)
v(o=A.aje.prototype,"gbbQ","bbR",64)
q(o,"gbqH","C3",4)
t(o,"gbqJ",0,0,null,["$2$instrucaoSistema$pedido"],["HF"],65,0,0)
p(A,"eea","dFv",99)
w(A,"dE4","eHE",100)
w(A,"ebw","eHx",101)
w(A,"eJG","eHz",102)
w(A,"eJH","eHA",103)
w(A,"eJI","eHI",104)
w(A,"ec3","eQk",105)
w(A,"eJJ","eHw",106)
w(A,"ebx","eHG",107)
v(A.auC.prototype,"gc77","c78",113)
w(A,"ePI","aYz",30)
w(A,"edK","esT",108)
w(A,"eOE","dVD",109)
w(A,"eOD","eIS",9)
w(A,"eOF","dVZ",9)
w(A,"eOG","edl",9)
w(A,"eOH","eOZ",9)
r(A,"rm","eF2",0)
r(A,"mh","eDK",0)
r(A,"k8","eDC",0)
r(A,"Uf","eDF",0)
r(A,"dWL","eDG",0)
r(A,"eQu","eDQ",0)
r(A,"eQv","eDW",0)
r(A,"dM7","eDY",0)
r(A,"dM8","eE5",0)
r(A,"ee0","eEP",0)
r(A,"eQw","eEQ",0)
r(A,"eQx","eER",0)
r(A,"b_y","eFf",0)
r(A,"ee_","eEk",0)
r(A,"dWM","eFy",0)
r(A,"eQz","eFB",0)
r(A,"ee1","eG1",0)
r(A,"eQy","eFs",0)
r(A,"eQA","eGP",0)
r(A,"dWK","eDD",0)
r(A,"eQB","eH6",0)
r(A,"eQC","eH7",0)
r(A,"eQD","eHf",0)
r(A,"eQF","eHj",0)
r(A,"eQG","eHK",0)
r(A,"ee2","eHT",0)
r(A,"eQE","eHg",0)
r(A,"ee3","eIg",0)
r(A,"eQH","eIx",0)
r(A,"eQI","eIz",0)
w(A,"eQJ","ePf",7)
w(A,"eNk","eGM",7)
w(A,"eNj","eGr",7)
q(A.av0.prototype,"geh","p",8)
s(A,"eKJ",4,null,["$4"],["eKi"],2,0)
s(A,"eKT",4,null,["$4"],["eKj"],2,0)
s(A,"eLu",4,null,["$4"],["eKk"],2,0)
s(A,"eMw",4,null,["$4"],["eKl"],2,0)
s(A,"eT8",4,null,["$4"],["eKm"],2,0)
r(A,"eSX","b_T",112)
p(A,"eMK","dH2",75)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.Q,[A.mH,A.bkb,A.bka,A.a5f,A.V0,A.dvk,A.cxU,A.bpg,A.bt2,A.bwB,A.bI9,A.PT,A.Hw,A.b0r,A.b0A,A.abG,A.aIc,A.lB,A.l5,A.i4,A.aL3,A.c3h,A.b8X,A.Oo,A.b75,A.atK,A.pm,A.bBB,A.aEd,A.b9C,A.ml,A.H0,A.Us,A.a4j,A.a4b,A.a4c,A.bAM,A.arB,A.b0z,A.aEe,A.Uv,A.tb,A.ib,A.bdp,A.aSa,A.l3,A.hT,A.rc,A.lz,A.uD,A.b7O,A.aAZ,A.fJ,A.j6,A.YH,A.aba,A.cqo,A.cBe,A.RJ,A.bTm,A.xK,A.ayy,A.b7H,A.j3,A.c0O,A.l7,A.aNp,A.a0T,A.bUF,A.cjs,A.a04,A.aeN,A.ko,A.nJ,A.awq,A.aiU,A.a9S,A.lG,A.bdd,A.bBn,A.tX,A.De,A.Se,A.cy6,A.a_O,A.XZ,A.arz,A.Qs,A.po,A.rA,A.aCA,A.WG,A.aaP,A.bT3,A.Ni,A.bDz,A.WK,A.Ow,A.bir,A.a_N,A.bSZ,A.Qa,A.atk,A.Vw,A.Pa,A.asE,A.dST,A.cfW,A.b49,A.bjt,A.xr,A.nc,A.auC,A.avJ,A.axx,A.aFc,A.aCY,A.aAK,A.aCX,A.avK,A.bHJ,A.b19,A.b1D,A.bej,A.a8C,A.VX,A.avM,A.bU4,A.auk,A.XJ,A.brA,A.ayW,A.brB,A.bIK,A.aC3,A.bC3,A.bC4,A.bC5,A.aeh,A.mn,A.ti,A.Qr,A.aIe,A.aK6,A.aD9,A.b4n,A.ay8,A.br5,A.qU,A.alr])
u(C.cK,[A.bWF,A.b6x,A.b0s,A.dy4,A.bAs,A.dEX,A.dEV,A.dEP,A.dEQ,A.dER,A.dES,A.dET,A.dEH,A.dEF,A.dEG,A.dEI,A.b6G,A.b6K,A.b6O,A.b6P,A.b7L,A.b7M,A.b9I,A.b9J,A.dBK,A.dI5,A.dGw,A.dGx,A.boU,A.bp5,A.bp_,A.bp7,A.bpa,A.b9m,A.b96,A.b97,A.b9l,A.b9j,A.b9g,A.bh6,A.bh0,A.dCs,A.dCt,A.brn,A.brj,A.dGz,A.dHr,A.c8R,A.dxW,A.dkX,A.dlt,A.dl_,A.dkM,A.dkL,A.clf,A.ceD,A.ceC,A.dM0,A.brH,A.bCe,A.bC7])
u(C.bY,[A.bWG,A.bWH,A.bd9,A.b0t,A.b0u,A.dEv,A.dMB,A.dy5,A.dy3,A.dGu,A.dGv,A.bAL,A.bAp,A.bAq,A.bAm,A.bAr,A.dCN,A.dz2,A.dGD,A.dIa,A.dI9,A.dEW,A.dEU,A.dEK,A.dEL,A.dEM,A.dEN,A.dEO,A.dMC,A.dzj,A.dCM,A.dI8,A.dI7,A.dEJ,A.b6F,A.b6I,A.b6C,A.b6D,A.b6N,A.b6M,A.b6L,A.b6E,A.b6H,A.bgv,A.b7N,A.bKv,A.bKw,A.b9E,A.b9G,A.b9H,A.b9D,A.dBL,A.dyG,A.dzz,A.bKx,A.dz7,A.bdq,A.b0C,A.b0v,A.b0y,A.b0w,A.byK,A.bTn,A.bpc,A.bp2,A.bp0,A.bp8,A.bpb,A.boW,A.boV,A.boR,A.boS,A.boT,A.bp6,A.boY,A.b7I,A.b9y,A.b93,A.b94,A.b95,A.b9w,A.b9x,A.b9_,A.b90,A.b92,A.b98,A.b9a,A.b9h,A.b9i,A.b9k,A.b9b,A.b9d,A.b9e,A.b9f,A.b9A,A.b99,A.dyO,A.dyP,A.dHd,A.dHe,A.b6z,A.b6A,A.b6y,A.bhk,A.bh8,A.bgU,A.bgV,A.bgW,A.bh3,A.bgX,A.bgY,A.bgS,A.bgT,A.bgZ,A.bh4,A.bh_,A.bh1,A.bha,A.bhb,A.bhc,A.bhd,A.bhe,A.bhf,A.bh9,A.bhg,A.bhh,A.bhi,A.bhj,A.bgQ,A.bgP,A.dAz,A.brr,A.brs,A.brq,A.brh,A.br6,A.br8,A.brb,A.brk,A.brm,A.brl,A.bri,A.dzb,A.dCw,A.dCZ,A.bBr,A.bBw,A.bBu,A.bBo,A.bBp,A.bBq,A.dMv,A.dGA,A.dGB,A.dCT,A.dyu,A.dGC,A.bt9,A.btb,A.bte,A.bta,A.btf,A.bUw,A.c8Q,A.c8S,A.c8T,A.dNC,A.dND,A.dBu,A.dBv,A.dBw,A.dAn,A.dzc,A.dF8,A.dF7,A.dF6,A.cl0,A.cl_,A.c_c,A.dK8,A.bH7,A.dlV,A.dlv,A.dlw,A.dly,A.dl4,A.dl6,A.dkt,A.dks,A.dle,A.dku,A.dll,A.dlm,A.dlk,A.dlc,A.dkz,A.dkq,A.dkB,A.dlU,A.dlT,A.dlF,A.dlJ,A.dla,A.dl8,A.dl9,A.dl7,A.dlb,A.dlN,A.dlO,A.dkK,A.cB3,A.cB2,A.cB9,A.cBb,A.ceA,A.dKB,A.cqf,A.cqc,A.cqg,A.cqb,A.cq5,A.dDA,A.dL4,A.dL3,A.dLU,A.dLX,A.dLV,A.dLY,A.dM_,A.dLW,A.bgL,A.bgM,A.bgN,A.b8f,A.bac,A.bes,A.bpv,A.bek,A.bkt,A.brC,A.brD,A.dOh,A.dOi,A.dOj,A.dId,A.dIe,A.dIc,A.dIf,A.bls,A.bC6,A.dD4,A.dD3,A.bC9,A.bCb,A.bCc,A.bCa,A.bCd,A.bC8,A.bTi,A.bTj])
u(C.ck,[A.bWI,A.cxW,A.cxV,A.cxX,A.bt4,A.bt3,A.bAJ,A.bAK,A.bAn,A.bAo,A.bAE,A.bAF,A.bAG,A.bAH,A.bAz,A.bAA,A.bAB,A.bAC,A.bAx,A.bAy,A.bAD,A.bAI,A.bAt,A.bAu,A.bAv,A.bAw,A.dIb,A.b9K,A.b9L,A.bKy,A.bKz,A.bKA,A.dAl,A.bpf,A.bpe,A.bpd,A.boX,A.bp4,A.bp3,A.boZ,A.bp9,A.boQ,A.boP,A.b9z,A.b9q,A.b9r,A.b9s,A.b9t,A.b9p,A.b9o,A.b9n,A.b9v,A.b9u,A.b91,A.b8Z,A.b8Y,A.b9B,A.b9c,A.bgR,A.bh2,A.bh5,A.bh7,A.bra,A.br9,A.brt,A.brp,A.bru,A.brd,A.bre,A.brf,A.brg,A.brc,A.bro,A.br7,A.bBt,A.bBs,A.bBv,A.btd,A.dCv,A.dCu,A.c_d,A.bH6,A.bH8,A.b9U,A.dlA,A.dkY,A.dlx,A.dlu,A.dkn,A.dl5,A.dls,A.dlr,A.dlq,A.dkr,A.dld,A.dl0,A.dkC,A.dl2,A.dl3,A.dkv,A.dkw,A.dkx,A.dky,A.dlQ,A.dlR,A.dl1,A.dlz,A.dlh,A.dli,A.dlj,A.dlf,A.dlg,A.dln,A.dlo,A.dlp,A.dkA,A.dko,A.dkp,A.dlS,A.dlG,A.dlH,A.dlI,A.dlK,A.dlM,A.dlP,A.dlL,A.dkQ,A.dkR,A.dkS,A.dkT,A.dkP,A.dkU,A.dkV,A.dkN,A.dkO,A.dkW,A.dkZ,A.dkG,A.dkH,A.dkF,A.dkI,A.dkJ,A.dkE,A.dkD,A.dlC,A.dlB,A.dlD,A.dlE,A.cB0,A.cB1,A.cB8,A.cB7,A.cBa,A.cB6,A.cB5,A.cBc,A.cB4,A.cBd,A.ceB,A.ceE,A.ceF,A.ceG,A.cqe,A.cqd,A.cq1,A.cq0,A.cq4,A.cq2,A.cq3,A.cq6,A.cq7,A.cq8,A.cq9,A.cqa,A.dLZ,A.b4a,A.dLN,A.bet,A.bpw,A.bpx,A.brE,A.bc8,A.bxd,A.bxe,A.bxf])
u(A.bkb,[A.bah,A.bdo])
t(A.bag,A.bka)
t(A.bai,A.bt2)
t(A.baj,A.bwB)
t(A.El,A.bI9)
u(A.El,[A.FD,A.a48])
t(A.Jb,A.PT)
t(A.j1,A.lB)
u(A.j1,[A.asH,A.a18])
u(C.fg,[A.xa,A.arR,A.uH,A.jY,A.UB,A.PX,A.XI,A.CY,A.ad7,A.RI,A.Hm,A.xG,A.Ox,A.lA,A.HD,A.P5,A.atG,A.XM,A.bLd,A.y5,A.oB,A.hb])
u(A.ml,[A.pn,A.C0,A.Li,A.Ah,A.zZ,A.MQ])
u(A.bAM,[A.Wj,A.aBF])
u(A.hT,[A.lW,A.Uq,A.mk,A.Uu,A.a47,A.zG,A.pa])
t(A.H_,A.zG)
u(A.lW,[A.Ut,A.a4a])
u(A.uD,[A.wo,A.vZ,A.DS])
u(A.j6,[A.xw,A.qk,A.ud,A.w2,A.qg,A.xq,A.vp,A.uE])
u(A.RJ,[A.aFq,A.aFr])
u(A.xK,[A.VR,A.a_L,A.a_M,A.W1,A.Va,A.a4i])
t(A.aSb,A.H_)
t(A.a02,A.lG)
u(C.X,[A.a4d,A.ah7,A.Pg,A.afR,A.KU,A.a1P,A.a1C,A.Tb,A.aa6])
u(C.a7,[A.aWK,A.aWZ,A.aXa,A.aWQ,A.aXV,A.apj,A.apb,A.aSB,A.aje])
t(A.aFX,A.aWK)
u(C.a_,[A.aRZ,A.a13])
t(A.aL4,A.aWZ)
u(C.cN,[A.Vt,A.a7w,A.adb])
t(A.a9Q,C.z)
t(A.jJ,A.l5)
t(A.aNY,A.aXa)
t(A.aIb,A.aWQ)
t(A.an1,A.aXV)
t(A.af5,C.kr)
t(A.aPC,A.apj)
t(A.aO9,A.apb)
t(A.bgO,A.asE)
t(A.b47,A.b49)
t(A.dQV,A.b47)
u(A.nc,[A.RF,A.uQ,A.axp,A.awl,A.avA,A.avo,A.atF])
u(C.avT,[A.avI,A.HZ])
t(A.b1e,A.b19)
t(A.b1E,A.b1D)
t(A.a2U,A.bej)
t(A.P7,C.avN)
t(A.ctk,C.Zy)
t(A.bU5,A.bU4)
t(A.IN,C.w1)
t(A.afV,A.aIe)
t(A.a6c,A.afV)
t(A.av0,A.aK6)
t(A.aDa,A.aD9)
t(A.Ex,A.alr)
w(A.aWK,A.Qs)
w(A.aWZ,A.Qs)
w(A.aWQ,A.Qs)
w(A.aXa,A.Qs)
v(A.apb,C.er)
v(A.apj,C.er)
w(A.aXV,C.h0)
w(A.aIe,A.ay8)
w(A.afV,A.qU)
w(A.aK6,A.ay8)
w(A.alr,A.qU)})()
C.bF(b.typeUniverse,JSON.parse('{"dZS":{"f9":["dZS"]},"mH":{"f9":["dZS"]},"FD":{"El":[],"PT":[]},"Jb":{"PT":[]},"a48":{"El":[]},"asH":{"j1":[],"lB":[]},"j1":{"lB":[]},"e0_":{"bIO":[]},"zZ":{"ml":[]},"pn":{"ml":[]},"C0":{"ml":[]},"Li":{"ml":[]},"Ah":{"ml":[]},"MQ":{"ml":[]},"hT":{"bw":[]},"lW":{"hT":[],"bw":[]},"mk":{"hT":[],"bw":[]},"Uq":{"hT":[],"bw":[]},"Uu":{"hT":[],"bw":[]},"a47":{"hT":[],"bw":[]},"zG":{"hT":[],"bw":[]},"H_":{"hT":[],"bw":[]},"pa":{"hT":[],"bw":[]},"Ut":{"lW":[],"hT":[],"bw":[]},"a4a":{"lW":[],"hT":[],"bw":[]},"rc":{"bIO":[]},"jY":{"f9":["jY"]},"wo":{"uD":[]},"vZ":{"uD":[]},"DS":{"uD":[]},"xw":{"j6":[]},"qk":{"j6":[]},"ud":{"j6":[]},"w2":{"j6":[]},"qg":{"j6":[]},"xq":{"j6":[]},"vp":{"j6":[]},"uE":{"j6":[]},"aba":{"bw":[]},"aFq":{"RJ":[]},"aFr":{"RJ":[]},"VR":{"xK":[]},"a_L":{"xK":[]},"a_M":{"xK":[]},"W1":{"xK":[]},"Va":{"xK":[]},"a4i":{"xK":[]},"a18":{"j1":[],"lB":[]},"j3":{"mX":["1"]},"e6W":{"bIO":[]},"a0T":{"bw":[]},"a4d":{"X":[],"m":[]},"aFX":{"a7":["a4d"]},"aRZ":{"a_":[],"m":[]},"ah7":{"X":[],"m":[]},"aL4":{"a7":["ah7"]},"Vt":{"cN":[],"cO":[],"m":[]},"jJ":{"l5":[]},"a9Q":{"z":["c"],"w1":[],"c1":[],"z.T":"c"},"a7w":{"cN":[],"cO":[],"m":[]},"Pg":{"X":[],"m":[]},"afR":{"X":[],"m":[]},"aNY":{"a7":["Pg"]},"aIb":{"a7":["afR"]},"adb":{"cN":[],"cO":[],"m":[]},"po":{"f9":["po"]},"a1P":{"X":[],"m":[]},"a1C":{"X":[],"m":[]},"Tb":{"X":[],"m":[]},"a13":{"a_":[],"m":[]},"KU":{"X":[],"m":[]},"an1":{"a7":["KU"],"h0":[]},"af5":{"b7":[]},"aPC":{"a7":["a1P"]},"aO9":{"a7":["a1C"]},"aSB":{"a7":["Tb"]},"aa6":{"X":[],"m":[]},"aje":{"a7":["aa6"]},"RF":{"nc":[]},"uQ":{"nc":[]},"axp":{"nc":[]},"awl":{"nc":[]},"avA":{"nc":[]},"avo":{"nc":[]},"atF":{"nc":[]},"avJ":{"bw":[]},"axx":{"bw":[]},"aFc":{"bw":[]},"aCY":{"bw":[]},"aAK":{"bw":[]},"aCX":{"bw":[]},"avK":{"bw":[]},"IN":{"w1":[],"c1":[]},"ev5":{"bw":[]},"aC3":{"bw":[]},"Qr":{"bw":[]},"a6c":{"qU":["1"]},"Ex":{"qU":["1"]},"elA":{"cN":[],"cO":[],"m":[]}}'))
C.aWd(b.typeUniverse,JSON.parse('{"e0_":1,"lG":1,"a02":1,"Qs":1,"afV":1,"aD9":1,"aDa":1,"alr":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.K
return{mr:w("@<c>"),v:w("l3"),p6:w("H0"),bI:w("elA"),e:w("jY"),aj:w("arB"),i:w("ml"),q:w("lY<Q?>"),o:w("ko"),m4:w("zZ"),ho:w("Ni"),a4:w("Hw"),e_:w("i4<l5,lB>"),gx:w("nJ"),nB:w("Vt"),hm:w("Vw"),T:w("fJ"),mc:w("l5"),bL:w("jJ"),fQ:w("pm"),jn:w("mX<jJ>"),ht:w("tX"),m:w("a3<c,c>"),jk:w("a3<c,A>"),g8:w("a3<c,V<c,c>>"),J:w("a3<c,Q?>"),M:w("c5<c>"),dB:w("rA"),j6:w("VX"),aV:w("e0_<Q?>"),fY:w("auk"),aK:w("lz<a4b>"),bo:w("lz<a4c>"),du:w("lz<Uv>"),iT:w("lz<pm>"),cj:w("lz<c>"),oO:w("lz<V<c,Q?>?>"),at:w("kO"),oP:w("a7w"),r:w("HZ"),kL:w("eWs"),lW:w("kQ"),gY:w("rM"),h:w("j1"),e7:w("a9<L<Q?>>"),dj:w("a9<V<c,c>>"),_:w("a9<@>"),c4:w("a9<V<c,@>?>"),B:w("a9<~>"),hC:w("a9<~>([dP8?])"),io:w("WG"),kh:w("WK"),fg:w("J<@>"),w:w("q<l3>"),mu:w("q<jY>"),mz:w("q<lW>"),k:w("q<ml>"),kb:w("q<mn>"),ds:w("q<dPp>"),V:w("q<bv>"),fo:w("q<zZ>"),ko:w("q<Ni>"),fO:w("q<Hw>"),Q:w("q<i4<l5,lB>>"),k1:w("q<i4<jJ,j1>>"),I:w("q<fJ>"),Z:w("q<F>"),f9:w("q<jJ>"),jO:w("q<mX<jJ>>"),od:w("q<xr>"),kC:w("q<rA>"),l2:w("q<Wj>"),oW:w("q<kO>"),hL:w("q<j1>"),iw:w("q<a9<~>>"),L:w("q<xK>"),kG:w("q<aQ>"),jf:w("q<oB>"),iK:w("q<L<ml>>"),dX:w("q<L<fJ>>"),l0:w("q<L<c>>"),fC:w("q<L<o>>"),ic:w("q<V<c,Q>>"),hq:w("q<V<c,c>>"),bV:w("q<V<c,@>>"),d:w("q<V<c,Q?>>"),hd:w("q<V<Q?,Q?>>"),ce:w("q<nc>"),eh:w("q<fk>"),ei:w("q<PT>"),j4:w("q<qU<Q?>>"),oc:w("q<+json,operations(V<c,Q?>,L<xK>)>"),m_:w("q<+(c,c)>"),c7:w("q<+(o,pm)>"),iR:w("q<+depth,value(o,Q?)>"),oh:w("q<+(Q?,A)>"),is:w("q<+(o?,pm)>"),eF:w("q<+id,index,refs,total(c,o,L<De>,o)>"),nY:w("q<+childIndex,expandedSize,height,id(o,o,o,c)>"),mg:w("q<+(mX<l5>?,+(c,o?,c?),c,c)>"),n6:w("q<j6>"),fF:w("q<El>"),mG:w("q<eYI>"),s:w("q<c>"),gJ:w("q<tb<jJ>>"),mH:w("q<bm>"),j1:w("q<ib>"),p:w("q<m>"),gr:w("q<pX>"),ow:w("q<rc<a4b>>"),ec:w("q<rc<a4c>>"),il:w("q<rc<Uv>>"),mD:w("q<rc<pm>>"),eE:w("q<rc<c>>"),dz:w("q<rc<V<c,Q?>?>>"),l4:w("q<aIc>"),lL:w("q<e6W>"),n:w("q<U>"),t:w("q<o>"),o0:w("q<a9<~>?>"),c:w("q<Q?>"),kc:w("q<ib?>"),u:w("q<~()>"),kz:w("qC<l5,aL3>"),gq:w("qC<j1,V<c,Q?>>"),h1:w("oB"),lj:w("L<ml>"),ew:w("L<Hw>"),l_:w("L<V<c,c>>"),j7:w("L<V<Q?,Q?>>"),bF:w("L<c>"),j:w("L<@>"),W:w("L<Q?>"),b7:w("AP"),d7:w("aU<@,@>"),cW:w("aU<c,L<c>>"),fE:w("aU<c,V<c,Q?>>"),eB:w("aU<c,Q?>"),kF:w("aU<@,Q?>"),au:w("V<c,tX>"),lK:w("V<c,Q>"),pk:w("V<c,uD>"),R:w("V<c,c>"),P:w("V<c,@>"),dV:w("V<c,o>"),f:w("V<@,@>"),co:w("V<c,+allowedChildren,allowedParents(L<c>?,L<c>?)>"),G:w("V<c,Q?>"),gd:w("V<c,+catalog,metadata,position,properties,type(c?,V<c,Q?>?,o,V<c,@>,c)?>"),F:w("V<Q?,Q?>"),ca:w("eL<c,c>"),hV:w("ab<jY,c>"),gQ:w("ab<c,c>"),bl:w("ab<mX<jJ>,+(o,A)>"),l:w("d5"),D:w("Pa"),iV:w("bH"),K:w("Q"),j9:w("nc"),a:w("qU<@>"),kr:w("qU<Q?>"),lQ:w("+closure,raw(a9<~>([dP8?]),Q?)"),hN:w("+(c,V<c,Q?>)"),ot:w("+(c,c)"),d6:w("+(c,kV)"),oo:w("+logado,premium(A,A?)"),i2:w("+pending,value(A,Q?)"),eq:w("+(o,pm)"),dx:w("+allowedChildren,allowedParents(L<c>?,L<c>?)"),gA:w("+(c,jY,A)"),U:w("+(mX<l5>?,+(c,o?,c?),c,c)"),lH:w("uD"),iW:w("j6"),j5:w("aBF"),dR:w("El"),av:w("ef<jY>"),hF:w("ef<c>"),mO:w("t2"),ev:w("Qa"),lP:w("aCA"),C:w("cj<c>"),N:w("c"),it:w("bIO"),lY:w("adb"),ff:w("uQ"),in:w("yW"),eR:w("aZ<v>"),bA:w("aZ<U>"),Y:w("lK<V<c,Q?>>"),fk:w("lK<Q?>"),bj:w("m8<c,Q?>"),cq:w("m8<@,Q?>"),jJ:w("th"),j2:w("a_N"),O:w("z<c>"),iO:w("f6<em>"),op:w("RJ"),he:w("C3<qU<Q?>>"),cG:w("C3<Ex<Q?>>"),cF:w("R<c>"),mB:w("e2<Ow>"),jB:w("e2<uQ>"),bm:w("e2<FD>"),dI:w("a04"),og:w("eZ<c?>"),kH:w("e6W"),ny:w("aT<Q?>"),bX:w("wH<Q>"),gF:w("v2<Q>"),b0:w("v2<tb<l5>>"),eu:w("f_g"),aU:w("fl"),gN:w("jb<De>"),E:w("jb<c>"),nR:w("o9<qU<Q?>>"),oZ:w("o9<Ex<Q?>>"),y:w("A"),z:w("@"),S:w("o"),mi:w("Vt?"),a7:w("mX<jJ>?"),mw:w("tX?"),dN:w("Ow?"),g:w("L<@>?"),A:w("L<Q?>?"),dZ:w("V<c,@>?"),eO:w("V<@,@>?"),b:w("V<c,Q?>?"),X:w("Q?"),jZ:w("Q?(V<c,@>,l7)"),c1:w("+catalog,metadata,position,properties,type(c?,V<c,Q?>?,o,V<c,@>,c)?"),l7:w("ev5?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.tm=new A.jY("v0.9",0,9,0,0,"v0_9")
B.bR=new A.jY("1.0",1,0,0,2,"v1_0")
B.tn=new A.xa(0,"string")
B.Bk=new A.xa(2,"boolean")
B.q_=new A.xa(5,"validationResult")
B.Vq=new A.xa(6,"any")
B.of=new A.xa(7,"void_")
B.VC=new A.arR("agentOnly",1,"agentOnly")
B.VD=new A.arR("rendererOnly",0,"rendererOnly")
B.aAY=new C.f4(0.15,C.K("f4<U>"))
B.lX=new A.CY(0,"dynamic")
B.VZ=new A.CY(1,"action")
B.aFy=new A.CY(2,"structural")
B.tw=new A.CY(3,"checkable")
B.x2=new A.CY(4,"static")
B.Bt=new A.CY(5,"object")
B.aFz=new A.CY(6,"array")
B.aFE=new A.Hm("BLOCKLIST",2,"blocklist")
B.aFF=new A.Hm("IMAGE_SAFETY",4,"imageSafety")
B.aFG=new A.Hm("OTHER",5,"other")
B.aFH=new A.Hm("SAFETY",1,"safety")
B.W1=new A.Hm("UNKNOWN",0,"unknown")
B.aFI=new A.Hm("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aHp=new C.aC(0,1/0,0,128)
B.aHv=new C.aC(16,1/0,0,1/0)
B.aHF=new C.aC(150,320,0,1/0)
B.aHK=new C.aC(0,270,0,1/0)
B.aHT=new C.aC(0,1/0,0,144)
B.aGU=new C.bq(L.mZ,D.A,D.A,D.A)
B.aIb=new C.u(S.qm,null,B.aGU,A_.i0,null,null,D.k)
B.aH_=new C.bq(D.A,L.mZ,D.A,D.A)
B.aJf=new C.u(Al.YX,null,B.aH_,null,null,null,D.k)
B.fnu=new A.UB(0,"caret")
B.aLB=new A.qg()
B.fnv=new A.UB(1,"dollar")
B.aLC=new A.qg()
B.fnx=new A.UB(3,"nonWordBoundary")
B.aLE=new A.qg()
B.fnw=new A.UB(2,"wordBoundary")
B.aLD=new A.qg()
B.aLH=new A.b1e()
B.aLJ=new A.b1E()
B.d8j={text:0,label:1}
B.dLr=new C.c5(B.d8j,2,x.M)
B.WQ=new A.bah()
B.aM_=new A.xw()
B.fon=new C.c5(E.alJ,1,x.M)
B.fnB=new A.bdo()
B.Kq=new C.a8A()
B.aMP=new A.aDa()
B.X6=new A.wo()
B.aN7=new A.bU5()
B.aNf=new A.c3h()
B.xg=new A.ctk()
B.aOa=new C.Hu(null,D.y,null,null,null,D.bk,null)
B.aQo=new C.hf(0,L.mZ)
B.aQM=new A.atG("PYTHON",1,"python")
B.XH=new A.atG("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aQT=new A.fJ(55296,57343)
B.oz=new C.F(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.q)
B.aWS=new C.fX(A8.xE,!0,null,null)
B.aWf=new C.F(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.q)
B.aWW=new C.fX(B.aWf,!0,null,null)
B.aZ3=new A.HD("AUDIO",4,"audio")
B.aZ4=new A.HD("DOCUMENT",5,"document")
B.aZ5=new A.HD("IMAGE",2,"image")
B.ZD=new A.HD("MODALITY_UNSPECIFIED",0,"unspecified")
B.aZ6=new A.HD("TEXT",1,"text")
B.aZ7=new A.HD("VIDEO",3,"video")
B.chk=w([S.qm,G.h0,D.C],x.Z)
B.bXJ=new C.aY(D.aR,D.b4,D.Q,B.chk,null,null)
B.aIO=new C.u(null,null,null,null,null,B.bXJ,D.k)
B.b_7=new C.co(B.aIO,D.aH,null,null)
B.c6a=w([A0.Co,D.xP,D.qd],x.Z)
B.bY0=new C.aY(D.aR,D.b4,D.Q,B.c6a,null,null)
B.aJb=new C.u(null,null,null,null,null,B.bY0,D.k)
B.b_q=new C.co(B.aJb,D.aH,null,null)
B.ZV=new C.hV(1,null,null,null,D.ka,null)
B.b0o=new C.hV(25,null,null,null,G.h0,null)
B.XU=new C.F(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.q)
B.ZW=new C.hV(21,null,null,null,B.XU,null)
B.ZX=new C.hV(25,null,null,null,B.XU,null)
B.b1x=new C.b2(8e5)
B.b2V=new C.O(14,4,14,4)
B.b2W=new C.O(14,6,6,6)
B.b3l=new C.O(16,14,16,24)
B.avi=new C.t(!0,D.c7,null,null,null,null,12,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekz=new C.E("1. ESCOLHA A LEI",null,B.avi,null,null,null,null,null,null,null,null)
B.b6C=new C.aO(1,D.P,B.ekz,null)
B.eaW=new C.E("Me Explique de Leis",null,A5.IQ,null,null,null,D.w,null,1,null,null)
B.ehB=new C.E("Selecione a lei e o artigo para ouvir o professor explicar",null,Ag.o_,null,null,null,D.w,null,2,null,null)
B.cwk=w([B.eaW,B.ehB],x.p)
B.aXM=new C.ea(D.B,D.d,D.e,D.n,null,D.i,null,0,B.cwk,null)
B.b75=new C.aO(1,D.P,B.aXM,null)
B.ed1=new C.E("Cards do Professor",null,AB.cI,null,null,null,null,null,null,null,null)
B.b78=new C.aO(1,D.P,B.ed1,null)
B.ek_=new C.E("Professor",null,A5.IQ,null,null,null,null,null,null,null,null)
B.b7x=new C.aO(1,D.P,B.ek_,null)
B.b8u=new A.lA("BLOCKLIST",6,"blocklist")
B.b8v=new A.lA("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.b8w=new A.lA("IMAGE_OTHER",11,"imageOther")
B.b8x=new A.lA("IMAGE_SAFETY",9,"imageSafety")
B.b8y=new A.lA("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.b8z=new A.lA("LANGUAGE",14,"language")
B.b8A=new A.lA("MAX_TOKENS",2,"maxTokens")
B.b8B=new A.lA("NO_IMAGE",12,"noImage")
B.b8C=new A.lA("OTHER",19,"other")
B.a1n=new A.lA("RECITATION",4,"recitation")
B.a1o=new A.lA("SAFETY",3,"safety")
B.b8D=new A.lA("SPII",8,"spii")
B.b8E=new A.lA("STOP",1,"stop")
B.b8F=new A.lA("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.NO=new A.lA("UNKNOWN",0,"unknown")
B.b8G=new A.lA("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.b8H=new A.lA("MALFORMED_RESPONSE",18,"malformedResponse")
B.b8I=new A.lA("IMAGE_RECITATION",13,"imageRecitation")
B.b8J=new A.lA("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.b8K=new A.lA("PROHIBITED_CONTENT",7,"prohibitedContent")
B.e_e=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,16,D.p,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.edB=new C.E("Professor",null,B.e_e,null,null,null,D.w,null,1,null,null)
B.b9f=new C.bO(1,D.al,B.edB,null)
B.a1v=new C.kQ("Too many percent/permill",null,null)
B.blx=new A.xG("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a1F=new A.xG("UNKNOWN",0,"unknown")
B.bly=new A.xG("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.blz=new A.xG("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.blA=new A.xG("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.blB=new A.xG("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.blC=new A.xG("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.blD=new A.xG("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.blE=new A.xG("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.blF=new A.Ox("HIGH",4,"high")
B.blG=new A.Ox("LOW",2,"low")
B.blH=new A.Ox("MEDIUM",3,"medium")
B.blI=new A.Ox("NEGLIGIBLE",1,"negligible")
B.a1G=new A.Ox("UNKNOWN",0,"unknown")
B.bm8=new C.af(58005,"MaterialIcons",!1)
B.bnf=new C.af(61569,"MaterialIcons",!1)
B.bnE=new C.af(61898,"MaterialIcons",!1)
B.Em=new C.af(62107,"MaterialIcons",!1)
B.bq0=new C.a4(AG.dp,12,D.f,null,null,null)
B.bqd=new C.a4(D.ll,12,D.o,null,null,null)
B.bqm=new C.a4(Z.E3,14,D.f,null,null,null)
B.brl=new C.a4(D.cN,null,D.c7,null,null,null)
B.brp=new C.a4(D.aK,16,D.o,null,null,null)
B.brP=new C.a4(D.c1,12,null,null,null,null)
B.brX=new C.a4(Ay.Oc,18,null,null,null,null)
B.brZ=new C.a4(D.fK,12,D.o,null,null,null)
B.bsq=new C.a4(D.c1,16,D.o,null,null,null)
B.bsv=new C.a4(D.h5,24,D.o,null,null,null)
B.bsw=new C.a4(D.dR,null,D.o,null,null,null)
B.btD=new C.a4(B.Em,32,D.bc,null,null,null)
B.bv8=new C.a4(D.ck,null,D.o,null,null,null)
B.bvh=new C.a4(B.Em,24,D.o,null,null,null)
B.bvT=new C.a4(D.cN,18,B.oz,null,null,null)
B.bwb=new C.a4(D.bU,20,null,null,null,null)
B.bwl=new C.a4(D.fu,null,null,null,null,null)
B.bwH=new C.a4(AU.r1,20,null,null,null,null)
B.bwW=new C.a4(D.aK,14,D.o,null,null,null)
B.dUb=new C.t(!0,B.oz,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.by6=new C.fN(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.dUb,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B1.jO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.lU,null,null,D.lU,D.lU,!0,null,null,null,null,null)
B.byh=new C.fN(null,null,null,"Tema dos cards",Ah.j_,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.y,null,null,null,null,null,null,null,AI.vQ,!0,null,null,null,null,null)
B.a4h=new A.oB("array",1,"list")
B.a4i=new A.oB("boolean",5,"boolean")
B.EL=new A.oB("integer",4,"int")
B.a4j=new A.oB("null",6,"nil")
B.P1=new A.oB("number",3,"num")
B.a4k=new A.oB("object",0,"object")
B.a4l=new A.oB("string",2,"string")
B.feD=new Aq.RK(null,null,null)
B.bXd=new C.a90(1/0,24,B.feD,null)
B.a4x=new A.vZ(!1)
B.bZc=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a4D=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.bZj=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a4E=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.bZn=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.bZw=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.bZH=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a4I=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.bZR=w([10,16,12,8],x.n)
B.a4J=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.EQ=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.bZV=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.bZX=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a4M=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c_1=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c_5=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c_6=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c_9=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a4N=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a4O=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a4P=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a4Q=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c_d=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.vc=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c_i=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.P7=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c_n=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a4U=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c_s=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a4V=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a4X=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a4Z=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.P9=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c_G=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a50=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c_K=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c_M=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c_P=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a53=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.ER=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a56=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a57=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.ES=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a5c=w(["d","h","m","m","e","p","sh"],x.s)
B.a5f=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c0e=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a5h=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a5i=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a5j=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c0m=w([3,4],x.t)
B.c0o=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c0p=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c0q=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.ET=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a5l=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a5m=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c0x=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a5n=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c0B=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a5o=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c0F=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c14=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c16=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a5t=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c1d=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c1h=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a5v=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c1i=w([4,4],x.t)
B.yP=w([4,5],x.t)
B.vd=w(["f.Kr.","e.Kr."],x.s)
B.a5z=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.ce=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a5A=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a5B=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c1p=w(["prije Krista","poslije Krista"],x.s)
B.a5C=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a5D=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a5E=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c1y=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.Pa=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a5F=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c1J=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a5G=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a5H=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a5I=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c1O=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c1S=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c1Y=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.aO=w([5,6],x.t)
B.c25=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c27=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a5P=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a5Q=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c2c=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a5R=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c2g=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a5T=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c2l=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c2o=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c2y=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c2A=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a5V=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c2E=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.EW=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.ay9=new A.hb(0,"custom")
B.aya=new A.hb(1,"typeMismatch")
B.ayg=new A.hb(2,"constMismatch")
B.ayo=new A.hb(3,"enumValueNotAllowed")
B.ayv=new A.hb(4,"formatInvalid")
B.UR=new A.hb(5,"refResolutionError")
B.US=new A.hb(6,"allOfNotMet")
B.Ja=new A.hb(7,"anyOfNotMet")
B.Jb=new A.hb(8,"oneOfNotMet")
B.ayw=new A.hb(9,"notConditionViolated")
B.f3z=new A.hb(10,"ifThenElseInvalid")
B.J9=new A.hb(11,"requiredPropertyMissing")
B.ayb=new A.hb(12,"dependentRequiredMissing")
B.ayc=new A.hb(13,"additionalPropertyNotAllowed")
B.ayd=new A.hb(14,"minPropertiesNotMet")
B.aye=new A.hb(15,"maxPropertiesExceeded")
B.f3A=new A.hb(16,"propertyNamesInvalid")
B.f3B=new A.hb(17,"patternPropertyValueInvalid")
B.f3C=new A.hb(18,"unevaluatedPropertyNotAllowed")
B.ayf=new A.hb(19,"minItemsNotMet")
B.ayh=new A.hb(20,"maxItemsExceeded")
B.ayi=new A.hb(21,"uniqueItemsViolated")
B.ayj=new A.hb(22,"containsInvalid")
B.ayk=new A.hb(23,"minContainsNotMet")
B.ayl=new A.hb(24,"maxContainsExceeded")
B.f3D=new A.hb(25,"itemInvalid")
B.f3E=new A.hb(26,"prefixItemInvalid")
B.f3F=new A.hb(27,"unevaluatedItemNotAllowed")
B.aym=new A.hb(28,"minLengthNotMet")
B.ayn=new A.hb(29,"maxLengthExceeded")
B.ayp=new A.hb(30,"patternMismatch")
B.ayq=new A.hb(31,"minimumNotMet")
B.ayr=new A.hb(32,"maximumExceeded")
B.ays=new A.hb(33,"exclusiveMinimumNotMet")
B.ayt=new A.hb(34,"exclusiveMaximumExceeded")
B.ayu=new A.hb(35,"multipleOfInvalid")
B.c2K=w([B.ay9,B.aya,B.ayg,B.ayo,B.ayv,B.UR,B.US,B.Ja,B.Jb,B.ayw,B.f3z,B.J9,B.ayb,B.ayc,B.ayd,B.aye,B.f3A,B.f3B,B.f3C,B.ayf,B.ayh,B.ayi,B.ayj,B.ayk,B.ayl,B.f3D,B.f3E,B.f3F,B.aym,B.ayn,B.ayp,B.ayq,B.ayr,B.ays,B.ayt,B.ayu],C.K("q<hb>"))
B.a5W=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.JM=new A.jY("v0.9.1",0,9,1,1,"v0_9_1")
B.Pb=w([B.tm,B.JM,B.bR],x.mu)
B.a5X=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.lu=w([6,6],x.t)
B.c2Q=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.EX=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a6_=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a60=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a61=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a62=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a64=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.c2Y=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a65=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.vf=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a66=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.c32=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.c35=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.c37=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.rd=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.c3b=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.EZ=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a6a=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.c3d=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a6b=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a6c=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.c3i=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a6d=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a6f=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a6g=w(["pr. Kr.","po Kr."],x.s)
B.c3v=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a6h=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a6i=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.c3x=w(["vorm.","nam."],x.s)
B.a6k=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a6l=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.c3G=w(["voor Christus","n\xe1 Christus"],x.s)
B.a6r=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.c3U=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a6s=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.c3V=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a6t=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.c40=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.c42=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.c44=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.c45=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6u=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.c4e=w(["\u0561","\u0570"],x.s)
B.c4n=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cl=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a6w=w(["n","p","u","s","\u0161","p","s"],x.s)
B.c4s=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.c4w=w(["prije nove ere","nove ere"],x.s)
B.c4B=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.c4F=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.c4G=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.c4H=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a6x=w(["p. n. e.","n. e."],x.s)
B.c4M=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.F1=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.vi=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.c4U=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.c4V=w(["v.Chr.","n.Chr."],x.s)
B.c4X=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.c4Z=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a6A=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.c51=w(["A.M.","G.M."],x.s)
B.a6B=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.F2=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a6C=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.dg=w(["AM","PM"],x.s)
B.c5k=w(["\xee.Hr.","d.Hr."],x.s)
B.eC=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a6D=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.c5q=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a6E=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.c5z=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.c5G=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a6F=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.c5J=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.vj=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a6G=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.c5O=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.c5S=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a6H=w(["BCE","CE"],x.s)
B.fw=w(["BC","AD"],x.s)
B.c5T=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a6I=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.c5Z=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a6J=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.pb=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.c65=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a6L=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.c6e=w(["a.","p."],x.s)
B.a6M=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c6f=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.yS=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a6N=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.c6k=w(["pred Kr.","po Kr."],x.s)
B.c6p=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.c6r=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.c6s=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.c6v=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a6P=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a6Q=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.c6y=w(["CC","OC"],x.s)
B.a6S=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.c6B=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.mm=w(["S","M","T","O","T","F","L"],x.s)
B.c6H=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.c6J=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.c6N=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.c6P=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a6U=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.XI=new A.fJ(48,57)
B.c6S=w([B.XI],x.I)
B.c6V=w(["Courier"],x.s)
B.ie=w(["D","L","M","M","J","V","S"],x.s)
B.a6V=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bUP=new C.lC("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.t)
B.bUJ=new C.lC("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.t)
B.bUQ=new C.lC("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.t)
B.bUR=new C.lC("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.t)
B.bUI=new C.lC("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.t)
B.bUK=new C.lC("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.t)
B.bUO=new C.lC("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.t)
B.bUN=new C.lC("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.t)
B.bUL=new C.lC("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.t)
B.bUM=new C.lC("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.t)
B.a6W=w([B.bUP,B.bUJ,B.bUQ,B.bUR,B.bUI,B.bUK,B.bUO,B.bUN,B.bUL,B.bUM],C.K("q<lC>"))
B.a6X=w(["avanti Cristo","dopo Cristo"],x.s)
B.a6Y=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.c75=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a6Z=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.c79=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c7e=w(["ap.","ip."],x.s)
B.vl=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.F4=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.c7m=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.c7r=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.vm=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a73=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a74=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eD=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a75=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.pd=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.c7J=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.c7K=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.F5=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.c7Q=w(["pred Kristom","po Kristovi"],x.s)
B.c7U=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a77=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.c83=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.c85=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a78=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a7a=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a7b=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a7c=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.c8m=w(["F1","F2","F3","F4"],x.s)
B.c8n=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.c8s=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.c8u=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a7d=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.Pl=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a7f=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aQW=new A.fJ(65,90)
B.aR1=new A.fJ(95,95)
B.aR2=new A.fJ(97,122)
B.c8H=w([B.XI,B.aQW,B.aR1,B.aR2],x.I)
B.c8O=w([D.d,D.js,D.am,D.em,D.Gz,D.zk],C.K("q<AP>"))
B.c8R=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.c8S=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a7h=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a7j=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.c9_=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a7l=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a7m=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.c97=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a7n=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.c99=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a7o=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.F6=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c9e=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a7q=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.c9j=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a7r=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.c9n=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.c9o=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a7s=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.c9u=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a7t=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a7u=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vn=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.F7=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.c9B=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.c9E=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.c9G=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.Po=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a7x=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.c9P=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a7z=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mn=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a7B=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a7C=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.c9Z=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.ca1=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.ca5=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a7E=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.ca7=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a7F=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.F8=w(["M","S","S","R","K","J","S"],x.s)
B.a7I=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.F9=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.caj=w(["f.h.","e.h."],x.s)
B.a7J=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a7K=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a7L=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a7M=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.cau=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.cay=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.caA=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.caE=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.caF=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.caH=w(["p.d.","m.d."],x.s)
B.caJ=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.caK=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.caO=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a7Q=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aR3=new A.fJ(9,13)
B.aQS=new A.fJ(32,32)
B.aQR=new A.fJ(160,160)
B.aQU=new A.fJ(5760,5760)
B.aQX=new A.fJ(8192,8202)
B.aQY=new A.fJ(8232,8233)
B.aR_=new A.fJ(8239,8239)
B.aR0=new A.fJ(8287,8287)
B.aQP=new A.fJ(12288,12288)
B.aQV=new A.fJ(65279,65279)
B.caS=w([B.aR3,B.aQS,B.aQR,B.aQU,B.aQX,B.aQY,B.aR_,B.aR0,B.aQP,B.aQV],x.I)
B.a7R=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.caV=w(["\xd6\xd6","\xd6S"],x.s)
B.caW=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.caX=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.caY=w(["prie\u0161piet","popiet"],x.s)
B.cb_=w(["K.a.","K.o."],x.s)
B.cb1=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a7S=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.cb7=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a7T=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a7U=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.cbc=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.cbf=w(["de.","du."],x.s)
B.cbj=w(["i. e.","i. sz."],x.s)
B.a7V=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a7W=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.cbo=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.cbr=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a7Y=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a7Z=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.Fb=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a8_=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.Fc=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lv=w(["K1","K2","K3","K4"],x.s)
B.cbO=w(["KK","BK"],x.s)
B.cbS=w(["KS1","KS2","KS3","KS4"],x.s)
B.vo=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a86=w(["m.","p."],x.s)
B.cbU=w(["KV1","KV2","KV3","KV4"],x.s)
B.cc0=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.Fd=w(["n","p","u","s","\u010d","p","s"],x.s)
B.cc3=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a88=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a89=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.cc6=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.cc8=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.Ff=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.Fg=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a8c=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a8d=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.ccn=w(["m.a.","milodiy"],x.s)
B.cco=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.ccw=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a8e=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nG=w(["a.C.","d.C."],x.s)
B.ccK=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kH=w(["a.m.","p.m."],x.s)
B.ccL=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.ccO=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a8f=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a8g=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.ccR=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Fh=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.ccS=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.ccU=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.ccV=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.Pq=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.cd4=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a8j=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a8k=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.cdm=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.Fi=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.cdq=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a8t=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.cdy=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.cdA=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a8u=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.cdD=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cdE=w(["pre nove ere","nove ere"],x.s)
B.a8v=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.a8w=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.Fj=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.a8x=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.a8y=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.cdU=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.Pr=w(["av. J.-C.","ap. J.-C."],x.s)
B.a8A=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.Ps=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.ce0=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.a8B=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.a8C=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.ce3=w(["p.K.","mb.K."],x.s)
B.a8D=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.cec=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.ced=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.cef=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.cej=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.cek=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.a8F=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.a8H=w(["S","M","D","W","D","V","S"],x.s)
B.cew=w(["vm.","nm."],x.s)
B.a8J=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.ceC=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.ceD=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.ceH=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.a8L=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kI=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.ceJ=w(["antes de Cristo","despois de Cristo"],x.s)
B.Pt=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.ceM=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.ceP=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.a8N=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.a8O=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cf0=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cf1=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cf2=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dyV=new C.Y("@catalogId","catalogId")
B.arg=new C.Y("@metadata","metadata")
B.are=new C.Y("@accessibility","accessibility")
B.arf=new C.Y("@checks","checks")
B.cf3=w([B.dyV,B.arg,B.are,B.arf],x.m_)
B.cf4=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aQN=new A.fJ(0,9)
B.aQO=new A.fJ(11,12)
B.aQQ=new A.fJ(14,8231)
B.aQZ=new A.fJ(8234,1114111)
B.cf5=w([B.aQN,B.aQO,B.aQQ,B.aQZ],x.I)
B.cf6=w(["r.n.","i.n."],x.s)
B.a8R=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cf7=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.Pv=w(["\u0635","\u0645"],x.s)
B.cfe=w(["para Krishtit","mbas Krishtit"],x.s)
B.cff=w(["PG","PTG"],x.s)
B.cfg=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cfj=w(["D","L","M","M","X","V","S"],x.s)
B.cfl=w(["N","P","W","\u015a","C","P","S"],x.s)
B.a8W=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cfm=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.a8X=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cfu=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cfw=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.a8Z=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.a90=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.a91=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.a92=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.azV=new A.xa(1,"number")
B.azW=new A.xa(3,"array")
B.azX=new A.xa(4,"object")
B.cfF=w([B.tn,B.azV,B.Bk,B.azW,B.azX,B.q_,B.Vq,B.of],C.K("q<xa>"))
B.Px=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cfG=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.a93=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.a95=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.a96=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cfL=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cfO=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cfT=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dh=w(["Q1","Q2","Q3","Q4"],x.s)
B.a97=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.a98=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cfX=w(["v.C.","n.C."],x.s)
B.cg_=w(["fyrir Krist","eftir Krist"],x.s)
B.cg1=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aKd=new C.bv(0,D.ap,D.xL,D.GZ,32)
B.cg3=w([B.aKd],x.V)
B.a9a=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cg7=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cgb=w(["QK","WK"],x.s)
B.a9b=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.a9c=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.cgd=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.cgh=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.pf=w(["S","M","D","M","D","F","S"],x.s)
B.cgw=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.a9f=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vp=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.a9g=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.yV=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.cgy=w(["R1","R2","R3","R4"],x.s)
B.a9j=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.a9l=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.cgF=w(["RC","AD"],x.s)
B.a9m=w(["P","P","S","\xc7","P","C","C"],x.s)
B.cgL=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cgO=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.a9n=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.a9o=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.a9q=w(["S","P","O","T","C","P","S"],x.s)
B.a9r=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.a9s=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.a9t=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.ch1=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.ch8=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.chb=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a9v=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.Fl=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.a9w=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.chg=w(["S1","S2","S3","S4"],x.s)
B.a9y=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.a9z=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.chn=w(["SA","CH"],x.s)
B.a9C=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.a9D=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.chx=w(["SM1","SM2","SM3","SM4"],x.s)
B.a9F=w(["SM","M"],x.s)
B.a9G=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.a9H=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.chD=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eE=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.a9I=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.a9J=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.Fm=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.a9K=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.a9L=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.chS=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.ig=w(["T1","T2","T3","T4"],x.s)
B.a9M=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.a9N=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.ci0=w(["TCN","SCN"],x.s)
B.a9O=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.ci4=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.ci7=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cia=w(["TO","TK"],x.s)
B.cig=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.a9R=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.ciI=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.ciJ=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.ih=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.a9X=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.a9Y=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.a9Z=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.aa_=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.Fn=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.aa1=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.aa2=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.aa4=w(["e","y","m","m","m","m","p"],x.s)
B.cjb=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cjc=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.cjh=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.cjk=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.cjm=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.aa7=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aN2=new A.aFq()
B.aN3=new A.aFr()
B.cjx=w([B.aN2,B.aN3],C.K("q<RJ>"))
B.cjy=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.cjB=w(["\u0642.\u0645.","\u0645."],x.s)
B.aa9=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.PE=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dz9=new C.Y("true",!0)
B.dxm=new C.Y("false",!1)
B.dyd=new C.Y("null",null)
B.cjG=w([B.dz9,B.dxm,B.dyd],C.K("q<+(c,Q?)>"))
B.cjJ=w(["dop.","pop."],x.s)
B.cjK=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.cjM=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.aac=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.aad=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.cjS=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.Fo=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.pg=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.cjW=w(["M\xd6","MS"],x.s)
B.aaf=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c5=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.aah=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.ck1=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.ck4=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.ck8=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.ck9=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.ckb=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.Fp=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.ckk=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.aak=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.ckp=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.ckq=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.ph=w(["v. Chr.","n. Chr."],x.s)
B.aal=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.aam=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.aao=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.aap=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.ckK=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.aar=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.aas=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.ckN=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.Fq=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.ckT=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.aau=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.ckV=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.aav=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.aaw=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.PJ=w(["\u0642.\u0645","\u0645"],x.s)
B.ckY=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.cl0=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.cl4=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.cl5=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.aay=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.cl7=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.aaA=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.aaB=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.clb=w(["pr. Kr.","po. Kr."],x.s)
B.clc=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vr=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.clh=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.aaD=w(["a. C.","d. C."],x.s)
B.clo=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.clr=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.clv=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.clw=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.clF=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.aaG=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.aaI=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.clV=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.aaJ=w(["Z","M","D","W","D","V","Z"],x.s)
B.cm_=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.cm5=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.Fs=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.aaL=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.aaM=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.aaN=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.aaO=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.aaP=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cmt=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.aaS=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.aaT=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cmz=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.aaU=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.cmC=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.cmD=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.cmG=w(["aC","dC"],x.s)
B.aaV=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.cmT=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.Ft=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mp=w(["a","p"],x.s)
B.Fu=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.cnb=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.PM=w(["allOf","anyOf","oneOf"],x.s)
B.cnj=w(["allOf","anyOf","oneOf","not"],x.s)
B.cnk=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jn=w(["am","pm"],x.s)
B.pj=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.cnS=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.ab_=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.cnV=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.ab2=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.ab1=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.co3=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.ab4=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.cob=w(["b","h"],x.s)
B.cog=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cok=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.con=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.ab5=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cow=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.ab6=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.coG=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.coI=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.ab8=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.coT=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.abc=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.abd=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cp1=w(["eKr.","jKr."],x.s)
B.jo=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cpM=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.PR=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mq=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.cqw=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.cqy=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cqF=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.abi=w(["Y","D","S","C","P","J","S"],x.s)
B.abj=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.Fx=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.abl=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.cra=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.Fy=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.crt=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.abn=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.crU=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.abp=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.abq=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.abr=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.cs1=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.cs7=w(["eKr","pKr"],x.s)
B.cs9=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.csd=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.Fz=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.abw=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.css=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.abx=w(["S","M","\xde","M","F","F","L"],x.s)
B.csL=w([],x.u)
B.aC=w([],x.w)
B.csH=w([],x.Q)
B.ct2=w([],C.K("q<i4<0&,j1>>"))
B.csJ=w([],C.K("q<e_g>"))
B.mr=w([],x.I)
B.abB=w([],x.jO)
B.abA=w([],C.K("q<De>"))
B.csI=w([],x.iK)
B.FA=w([],x.d)
B.abz=w([],C.K("q<j3<0&>>"))
B.csM=w([],C.K("q<+(o,A)>"))
B.ctG=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.z4=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.FT=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.acd=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.ace=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.ctV=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.ctW=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.acf=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.FU=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.Qf=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.acg=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.Qg=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cu0=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.ach=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.aci=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.FV=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cu5=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.acj=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.Qh=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cu7=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.Qi=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.ack=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.acl=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cui=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.acm=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.acn=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cur=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cuA=w(["fm","em"],x.s)
B.acp=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.acq=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cuP=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cuS=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vw=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.FW=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vx=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cvg=w(["1T","2T","3T","4T"],x.s)
B.acv=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cvm=w(["g","a"],x.s)
B.cvD=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cvM=w(["dop.","odp."],x.s)
B.cw2=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.acy=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.acz=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cw9=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.acB=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.acC=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cwg=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cwi=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.br=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cwn=w(["I k.","II k.","III k.","IV k."],x.s)
B.cwo=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.acE=w(["7","1","2","3","4","5","6"],x.s)
B.cwr=w(["p.n.e.","n.e."],x.s)
B.cwu=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.acF=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cwv=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cwy=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acH=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cwB=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.acI=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cwC=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cwE=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cwF=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.acJ=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cx3=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.acK=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cxe=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.acL=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cxg=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.acM=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.acO=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cxo=w(["a-raok J.K.","goude J.K."],x.s)
B.acP=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.acQ=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.acS=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.acU=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.acV=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cxt=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.FZ=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cxx=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.acX=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.acY=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cxC=w(["pred Kristusom","po Kristusu"],x.s)
B.cxI=w(["id","component"],x.s)
B.acZ=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.G_=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cy5=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.ad0=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.G0=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cyi=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.ad2=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cym=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.G1=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cyn=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.ad3=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.ad4=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cyq=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cyt=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cyv=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cyx=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cyF=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cyJ=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cyM=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cyT=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.ad5=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cyW=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cyZ=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.ad7=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cz2=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.ada=w(["S","Ll","M","M","I","G","S"],x.s)
B.czi=w(["Cyn Crist","Oed Crist"],x.s)
B.czm=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.czo=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.adc=w(["A","A","T","A","A","Z","A"],x.s)
B.czy=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.G2=w(["D","L","M","X","J","V","S"],x.s)
B.ade=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.adf=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.czN=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.rn=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.pl=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.adj=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.adk=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.adl=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cAj=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.ado=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cAs=w(["p\u0159. n. l.","n. l."],x.s)
B.adp=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cAx=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cAz=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.adq=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iP=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.ads=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cAI=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cAJ=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.G7=w(["D","L","M","M","G","V","S"],x.s)
B.cB_=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.G8=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cB6=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.adt=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cBk=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cBp=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.G9=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cBH=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.ady=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cC2=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cC3=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cCh=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.adz=w(["S","M","T","K","T","P","L"],x.s)
B.adB=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cCA=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.adC=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cCM=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.adD=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.adE=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cCP=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cCQ=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cCR=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cCW=w(["voor Christus","na Christus"],x.s)
B.adF=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cCX=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cCY=w([12,24,32,20,12],x.n)
B.adH=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.adI=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.adJ=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.Qm=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.adK=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.Ga=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.adL=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.mu=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cDQ=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cDU=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cEE=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vA=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cEM=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.Gb=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.adQ=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.adR=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.adT=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cEX=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cEZ=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.adU=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cF1=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cF2=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cF5=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.adX=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.adY=w(["pdC","ddC"],x.s)
B.cFk=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.ae_=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cFs=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cFu=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.ae0=w(["S","K","R","S","N","T","M"],x.s)
B.cFF=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.ae1=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.ae2=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cGc=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.ae4=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cGm=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cGs=w(["miloddan avvalgi","milodiy"],x.s)
B.ae6=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cGv=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.Gd=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.ae8=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.ae9=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.aea=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cGU=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cH0=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.aee=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.Qo=w(["antes de Cristo","depois de Cristo"],x.s)
B.aeg=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cHd=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cHf=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.jV=new A.uH("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.zG=new A.uH("EXECUTION_ERROR",1,"executionError")
B.dId=new A.uH("UNKNOWN_FUNCTION",2,"unknownFunction")
B.arT=new A.uH("UNKNOWN_ERROR",3,"unknownError")
B.dIe=new A.uH("TIMEOUT",4,"timeout")
B.rQ=new A.uH("CANCELLED",5,"cancelled")
B.arS=new A.uH("DISPOSED",6,"disposed")
B.dIb=new A.uH("DUPLICATE",7,"duplicate")
B.dIf=new A.uH("TOO_MANY_PENDING",8,"tooManyPending")
B.dIc=new A.uH("NO_LISTENER",9,"noListener")
B.cHJ=w([B.jV,B.zG,B.dId,B.arT,B.dIe,B.rQ,B.arS,B.dIb,B.dIf,B.dIc],C.K("q<uH>"))
B.aen=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.aeo=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.aep=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cHZ=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cIS=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.aeu=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.aew=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cJY=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cK_=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.aex=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cK4=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cK8=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.kK=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cKa=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.aez=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cKd=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.aeA=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.aeD=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cKj=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cKo=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.aeH=w(["S","M","B","T","S","H","M"],x.s)
B.cKF=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.z8=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.Ge=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.aeJ=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.ii=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cL9=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.aeL=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.aeN=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cLf=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cLg=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cLl=w(["1kv","2kv","3kv","4kv"],x.s)
B.cLr=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cLt=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.aeR=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.Gg=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.aeS=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.Gh=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.aeT=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cM6=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cM9=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cMf=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.aeV=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.Gi=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cMh=w(["n","p","w","\u015b","c","p","s"],x.s)
B.Gj=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.aeW=w(["A","I","S","R","K","J","S"],x.s)
B.aeX=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.Gk=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rs=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cMk=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pm=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cMr=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mw=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cMz=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cMP=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.af1=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cMW=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.af4=w(["K","N","T","A","A","J","S"],x.s)
B.af5=w(["S.M.","TM"],x.s)
B.af6=w([B.a4k,B.a4h,B.a4l,B.P1,B.EL,B.a4i,B.a4j],x.jf)
B.cNo=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.af8=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.af9=w(["Sebelum Masehi","Masehi"],x.s)
B.Gl=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cO_=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cO4=w(["e.\u0259.","y.e."],x.s)
B.Gm=w(["P","E","T","K","N","R","L"],x.s)
B.afb=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cO7=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cO8=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.afc=w(["D","L","M","C","D","A","S"],x.s)
B.afd=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.afe=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cOd=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cOe=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.Gn=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jp=w(["Before Christ","Anno Domini"],x.s)
B.cOw=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.afh=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.afj=w(["I","A","A","A","O","O","L"],x.s)
B.cP9=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cPh=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cPi=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.afl=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.afm=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cPj=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cPm=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cPq=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cPt=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.afo=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.z9=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.afq=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.afr=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cPH=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cPJ=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.afs=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.aft=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cPS=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cPT=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.afv=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cQf=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.afA=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.afB=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.afD=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cQr=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.afE=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.d6M={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cIo=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.c8q=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.c8T=w(["1\xba","186","421","927","1228","1511"],x.s)
B.cho=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c__=w(["1\xba","485","489","994","1015"],x.s)
B.ciS=w(["5\xba","158","310","312","386"],x.s)
B.cN5=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cfk=w(["3\xba","97","106","142","150"],x.s)
B.cLJ=w(["1\xba","4\xba","18","103","112"],x.s)
B.cs4=w(["1\xba","7\xba","22","34"],x.s)
B.cSY=new C.a3(B.d6M,[B.cIo,B.c8q,B.c8T,B.cho,B.c__,B.ciS,B.cN5,B.cfk,B.cLJ,B.cs4],C.K("a3<c,L<c>>"))
B.d6g={"v0.9":0,"v0.9.1":1}
B.asC=new C.c5(B.d6g,2,x.M)
B.d85={"1.0":0}
B.asI=new C.c5(B.d85,1,x.M)
B.cT0=new C.dx([B.tm,B.asC,B.JM,B.asC,B.bR,B.asI],C.K("dx<jY,cj<c>>"))
B.d66={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.d88={"0.8":0}
B.dK2=new C.c5(B.d88,1,x.M)
B.d6X={"0.9":0,"0.9.1":1}
B.dKB=new C.c5(B.d6X,2,x.M)
B.d7K={"0.9.1":0,"0.9":1}
B.dKi=new C.c5(B.d7K,2,x.M)
B.cT8=new C.a3(B.d66,[B.dK2,B.dKB,B.dKi,B.asI],C.K("a3<c,cj<c>>"))
B.d8h={accessibility:0,metadata:1,checks:2}
B.nM={$ref:0}
B.cUU=new C.a3(B.nM,[y.w],x.J)
B.d5z={type:0,properties:1,additionalProperties:2}
B.alF={extensions:0}
B.akW=new C.a3(D.zs,["object"],x.m)
B.cYx=new C.a3(B.alF,[B.akW],x.g8)
B.cT7=new C.a3(B.d5z,["object",B.cYx,!1],x.J)
B.d8q={type:0,items:1}
B.cUT=new C.a3(B.nM,["common_types.json#/$defs/CheckRule"],x.m)
B.d_1=new C.a3(B.d8q,["array",B.cUT],x.J)
B.akH=new C.a3(B.d8h,[B.cUU,B.cT7,B.d_1],C.K("a3<c,V<c,Q?>>"))
B.d5G={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.cTO=new C.a3(B.d5G,["~0","~1","~2","~3","~4","~5"],x.m)
B.hy={type:0,properties:1,required:2}
B.d5V={component:0,url:1,description:2,weight:3}
B.h7={const:0}
B.cVf=new C.a3(B.h7,["AudioPlayer"],x.J)
B.GU={$ref:0,description:1,"x-a2ui-url-context":2}
B.d_J=new C.a3(B.GU,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.zr={description:0,$ref:1}
B.cZz=new C.a3(B.zr,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.d6u={type:0,description:1,catalogDefRef:2}
B.hv=new C.a3(B.d6u,["number",y.v,"#/$defs/Weight"],x.J)
B.cUj=new C.a3(B.d5V,[B.cVf,B.d_J,B.cZz,B.hv],x.J)
B.PQ=w(["component","url"],x.c)
B.cTT=new C.a3(B.hy,["object",B.cUj,B.PQ],x.J)
B.d6Y={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.cVk=new C.a3(B.h7,["Image"],x.J)
B.d_I=new C.a3(B.GU,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dk={$ref:0,description:1}
B.cZ5=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.jt={type:0,description:1,enum:2,default:3}
B.c0c=w(["contain","cover","fill","none","scaleDown"],x.c)
B.cVN=new C.a3(B.jt,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c0c,"fill"],x.J)
B.cP3=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.cVK=new C.a3(B.jt,["string","A hint for the image size and style.",B.cP3,"mediumFeature"],x.J)
B.cXb=new C.a3(B.d6Y,[B.cVk,B.d_I,B.cZ5,B.cVN,B.cVK,B.hv],x.J)
B.cTX=new C.a3(B.hy,["object",B.cXb,B.PQ],x.J)
B.d7v={component:0,name:1,weight:2}
B.cVi=new C.a3(B.h7,["Icon"],x.J)
B.Rl={description:0,oneOf:1}
B.d8o={type:0,enum:1}
B.cGL=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.cSN=new C.a3(B.d8o,["string",B.cGL],x.J)
B.Rk={type:0,properties:1,required:2,additionalProperties:3}
B.d8f={svgPath:0}
B.GD=new C.a3(B.nM,["common_types.json#/$defs/DynamicString"],x.J)
B.d_R=new C.a3(B.d8f,[B.GD],x.J)
B.cJD=w(["svgPath"],x.c)
B.cTK=new C.a3(B.Rk,["object",B.d_R,B.cJD,!1],x.J)
B.QM=new C.a3(B.nM,["common_types.json#/$defs/DataBinding"],x.J)
B.cao=w([B.cSN,B.cTK,B.QM],x.c)
B.cT4=new C.a3(B.Rl,["The name of the icon to display.",B.cao],x.J)
B.cVq=new C.a3(B.d7v,[B.cVi,B.cT4,B.hv],x.J)
B.cpX=w(["component","name"],x.c)
B.cTY=new C.a3(B.hy,["object",B.cVq,B.cpX],x.J)
B.d79={component:0,tabs:1,weight:2}
B.cVd=new C.a3(B.h7,["Tabs"],x.J)
B.d5e={type:0,description:1,minItems:2,items:3}
B.d8l={title:0,child:1}
B.cZA=new C.a3(B.zr,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.cZc=new C.a3(B.dk,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d_A=new C.a3(B.d8l,[B.cZA,B.cZc],x.J)
B.cKD=w(["title","child"],x.c)
B.cTL=new C.a3(B.Rk,["object",B.d_A,B.cKD,!1],x.J)
B.cUL=new C.a3(B.d5e,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.cTL],x.J)
B.cVs=new C.a3(B.d79,[B.cVd,B.cUL,B.hv],x.J)
B.cpZ=w(["component","tabs"],x.c)
B.cTZ=new C.a3(B.hy,["object",B.cVs,B.cpZ],x.J)
B.d8B={component:0,children:1,direction:2,align:3,weight:4}
B.cV7=new C.a3(B.h7,["List"],x.J)
B.cZB=new C.a3(B.zr,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cMB=w(["vertical","horizontal"],x.c)
B.cVM=new C.a3(B.jt,["string","The direction in which the list items are laid out.",B.cMB,"vertical"],x.J)
B.aes=w(["start","center","end","stretch"],x.c)
B.cVF=new C.a3(B.jt,["string","Defines the alignment of children along the cross axis.",B.aes,"stretch"],x.J)
B.cTG=new C.a3(B.d8B,[B.cV7,B.cZB,B.cVM,B.cVF,B.hv],x.J)
B.PP=w(["component","children"],x.c)
B.cU_=new C.a3(B.hy,["object",B.cTG,B.PP],x.J)
B.d8E={component:0,text:1,variant:2,weight:3}
B.cVb=new C.a3(B.h7,["Text"],x.J)
B.cZb=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cp7=w(["caption","body"],x.c)
B.cVI=new C.a3(B.jt,["string","A hint for the base text style.",B.cp7,"body"],x.J)
B.cUZ=new C.a3(B.d8E,[B.cVb,B.cZb,B.cVI,B.hv],x.J)
B.cq_=w(["component","text"],x.c)
B.cU0=new C.a3(B.hy,["object",B.cUZ,B.cq_],x.J)
B.d8x={valid:0}
B.cYF=new C.a3(D.zs,["boolean"],x.m)
B.cZT=new C.a3(B.d8x,[B.cYF],x.g8)
B.cMm=w(["valid"],x.s)
B.cU1=new C.a3(B.hy,["object",B.cZT,B.cMm],x.J)
B.d6e={"@call":0,args:1}
B.d8r={type:0,not:1}
B.cVg=new C.a3(B.h7,["@index"],x.m)
B.cWM=new C.a3(B.d8r,["string",B.cVg],C.K("a3<c,Q>"))
B.cXa=new C.a3(B.d6e,[B.cWM,B.akW],C.K("a3<c,V<c,Q>>"))
B.cn3=w(["@call"],x.s)
B.cU2=new C.a3(B.hy,["object",B.cXa,B.cn3],x.J)
B.d7G={component:0,trigger:1,content:2,weight:3}
B.cVh=new C.a3(B.h7,["Modal"],x.J)
B.cYY=new C.a3(B.dk,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.cZ4=new C.a3(B.dk,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d0a=new C.a3(B.d7G,[B.cVh,B.cYY,B.cZ4,B.hv],x.J)
B.cq0=w(["component","trigger","content"],x.c)
B.cU3=new C.a3(B.hy,["object",B.d0a,B.cq0],x.J)
B.d8Q={component:0,url:1,posterUrl:2,weight:3}
B.cVl=new C.a3(B.h7,["Video"],x.J)
B.d_G=new C.a3(B.GU,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d_H=new C.a3(B.GU,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.cUa=new C.a3(B.d8Q,[B.cVl,B.d_G,B.d_H,B.hv],x.J)
B.cU6=new C.a3(B.hy,["object",B.cUa,B.PQ],x.J)
B.d5C={component:0,axis:1,weight:2}
B.cV4=new C.a3(B.h7,["Divider"],x.J)
B.cwZ=w(["horizontal","vertical"],x.c)
B.cVG=new C.a3(B.jt,["string","The orientation of the divider.",B.cwZ,"horizontal"],x.J)
B.cXj=new C.a3(B.d5C,[B.cV4,B.cVG,B.hv],x.J)
B.cpU=w(["component"],x.c)
B.cU8=new C.a3(B.hy,["object",B.cXj,B.cpU],x.J)
B.d5r={component:0,child:1,weight:2}
B.cV9=new C.a3(B.h7,["Card"],x.J)
B.cZ0=new C.a3(B.dk,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.cYC=new C.a3(B.d5r,[B.cV9,B.cZ0,B.hv],x.J)
B.cpV=w(["component","child"],x.c)
B.cU9=new C.a3(B.hy,["object",B.cYC,B.cpV],x.J)
B.d5J={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.akQ=new C.a3(B.d5J,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zt={type:0,allOf:1}
B.vG=new C.a3(B.nM,["common_types.json#/$defs/Checkable"],x.J)
B.d5Q={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.cV5=new C.a3(B.h7,["DateTimeInput"],x.J)
B.cZ9=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.GT={type:0,description:1,default:2}
B.cSI=new C.a3(B.GT,["boolean","If true, allows the user to select a date.",!1],x.J)
B.cSK=new C.a3(B.GT,["boolean","If true, allows the user to select a time.",!1],x.J)
B.alE={allOf:0,description:1}
B.d7p={if:0,then:1}
B.QQ=new C.a3(D.zs,["string"],x.J)
B.d7V={oneOf:0}
B.Rm={format:0}
B.cTg=new C.a3(B.Rm,["date"],x.J)
B.cTh=new C.a3(B.Rm,["time"],x.J)
B.cTf=new C.a3(B.Rm,["date-time"],x.J)
B.cag=w([B.cTg,B.cTh,B.cTf],x.c)
B.cUb=new C.a3(B.d7V,[B.cag],x.J)
B.cTD=new C.a3(B.d7p,[B.QQ,B.cUb],x.J)
B.a8q=w([B.GD,B.cTD],x.c)
B.cZH=new C.a3(B.alE,[B.a8q,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.cZG=new C.a3(B.alE,[B.a8q,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.al4=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d_u=new C.a3(B.d5Q,[B.cV5,B.cZ9,B.cSI,B.cSK,B.cZH,B.cZG,B.al4,B.hv],x.J)
B.cq1=w(["component","value"],x.c)
B.cTV=new C.a3(B.hy,["object",B.d_u,B.cq1],x.J)
B.cdg=w([B.vG,B.cTV],x.c)
B.cXm=new C.a3(B.zt,["object",B.cdg],x.J)
B.d5I={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.cV3=new C.a3(B.h7,["Slider"],x.J)
B.cZg=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.cSH=new C.a3(B.GT,["number","The minimum value of the slider.",0],x.J)
B.vO={type:0,description:1}
B.cVy=new C.a3(B.vO,["number","The maximum value of the slider."],x.J)
B.cZd=new C.a3(B.dk,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.Rj={type:0,minimum:1,description:2}
B.cXi=new C.a3(B.Rj,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d_K=new C.a3(B.d5I,[B.cV3,B.cZg,B.cSH,B.cVy,B.cZd,B.cXi,B.hv],x.J)
B.cq2=w(["component","value","max"],x.c)
B.cU4=new C.a3(B.hy,["object",B.d_K,B.cq2],x.J)
B.cdi=w([B.vG,B.cU4],x.c)
B.cXn=new C.a3(B.zt,["object",B.cdi],x.J)
B.d5Y={component:0,child:1,variant:2,action:3,weight:4}
B.cV8=new C.a3(B.h7,["Button"],x.J)
B.cZa=new C.a3(B.dk,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.crc=w(["default","primary","borderless"],x.c)
B.cVH=new C.a3(B.jt,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.crc,"default"],x.J)
B.cUV=new C.a3(B.nM,["common_types.json#/$defs/Action"],x.J)
B.cUM=new C.a3(B.d5Y,[B.cV8,B.cZa,B.cVH,B.cUV,B.hv],x.J)
B.cpW=w(["component","child","action"],x.c)
B.cTU=new C.a3(B.hy,["object",B.cUM,B.cpW],x.J)
B.cdf=w([B.vG,B.cTU],x.c)
B.cXo=new C.a3(B.zt,["object",B.cdf],x.J)
B.d6r={component:0,label:1,value:2,weight:3}
B.cVe=new C.a3(B.h7,["CheckBox"],x.J)
B.cZe=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.cZ6=new C.a3(B.dk,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.cTH=new C.a3(B.d6r,[B.cVe,B.cZe,B.cZ6,B.hv],x.J)
B.abf=w(["component","label","value"],x.c)
B.cTW=new C.a3(B.hy,["object",B.cTH,B.abf],x.J)
B.cdh=w([B.vG,B.cTW],x.c)
B.cXp=new C.a3(B.zt,["object",B.cdh],x.J)
B.d8n={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.cVa=new C.a3(B.h7,["TextField"],x.J)
B.cZf=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.cZn=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cAN=w(["longText","number","shortText","obscured"],x.c)
B.cVC=new C.a3(B.jt,["string","The type of input field to display.",B.cAN,"shortText"],x.J)
B.cYt=new C.a3(B.d8n,[B.cVa,B.al4,B.cZf,B.cZn,B.cVC,B.hv],x.J)
B.cU5=new C.a3(B.hy,["object",B.cYt,B.abf],x.J)
B.cdj=w([B.vG,B.cU5],x.c)
B.cXq=new C.a3(B.zt,["object",B.cdj],x.J)
B.alI={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.alG={value:0,min:1,max:2}
B.cYD=new C.a3(D.zs,["array"],x.J)
B.akK=new C.a3(B.nM,["common_types.json#/$defs/FunctionCall"],x.J)
B.c76=w([B.QQ,B.cYD,B.QM,B.akK],x.c)
B.cT2=new C.a3(B.Rl,["The string or array whose length to check.",B.c76],x.J)
B.cXg=new C.a3(B.Rj,["integer",0,"The minimum allowed length."],x.J)
B.cXh=new C.a3(B.Rj,["integer",0,"The maximum allowed length."],x.J)
B.cZR=new C.a3(B.alG,[B.cT2,B.cXg,B.cXh],x.J)
B.vB=w(["value"],x.c)
B.alH={required:0}
B.cBO=w(["min"],x.c)
B.cZK=new C.a3(B.alH,[B.cBO],x.J)
B.cBo=w(["max"],x.c)
B.cZL=new C.a3(B.alH,[B.cBo],x.J)
B.a8r=w([B.cZK,B.cZL],x.c)
B.cYo=new C.a3(B.alI,["object",B.cZR,B.vB,B.a8r,!1],x.J)
B.cUW=new C.a3(B.nM,["common_types.json#/$defs/DynamicNumber"],x.J)
B.cVu=new C.a3(B.vO,["number","The minimum allowed value."],x.J)
B.cVv=new C.a3(B.vO,["number","The maximum allowed value."],x.J)
B.cZQ=new C.a3(B.alG,[B.cUW,B.cVu,B.cVv],x.J)
B.cYp=new C.a3(B.alI,["object",B.cZQ,B.vB,B.a8r,!1],x.J)
B.cYG=new C.a3(D.cO,[],C.K("a3<c,tX>"))
B.zn=new C.a3(D.cO,[],C.K("a3<c,uD>"))
B.mz=new C.a3(D.cO,[],x.J)
B.cYV=new C.dx([E.Aa,"Toque para iniciar",E.pG,"Conectando com o professor\u2026",E.kU,"Ouvindo voc\xea\u2026",E.jZ,"Professor explicando\u2026",E.wl,"Ocorreu um erro",E.rZ,"Sess\xe3o encerrada"],C.K("dx<r4,c>"))
B.d7r={invalidFunctionCall:0}
B.QT=new C.a3(B.d7r,[!0],x.jk)
B.mC={type:0,properties:1,required:2,unevaluatedProperties:3}
B.d5x={value:0,currency:1,decimals:2,grouping:3}
B.cYX=new C.a3(B.dk,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.cZ8=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.al3=new C.a3(B.dk,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.al2=new C.a3(B.dk,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.cTQ=new C.a3(B.d5x,[B.cYX,B.cZ8,B.al3,B.al2],x.J)
B.cqr=w(["currency","value"],x.c)
B.cZr=new C.a3(B.mC,["object",B.cTQ,B.cqr,!1],x.J)
B.GY={value:0}
B.d76={description:0}
B.cSZ=new C.a3(B.d76,["The value to check."],x.J)
B.cSR=new C.a3(B.GY,[B.cSZ],x.J)
B.cZs=new C.a3(B.mC,["object",B.cSR,B.vB,!1],x.J)
B.cSQ=new C.a3(B.GY,[B.GD],x.J)
B.al9=new C.a3(B.mC,["object",B.cSQ,B.vB,!1],x.J)
B.d8A={values:0}
B.d6f={type:0,description:1,items:2,minItems:3}
B.cUX=new C.a3(B.nM,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d_z=new C.a3(B.d6f,["array","The list of boolean values to evaluate.",B.cUX,2],x.J)
B.cUY=new C.a3(B.d8A,[B.d_z],x.J)
B.cMp=w(["values"],x.c)
B.ala=new C.a3(B.mC,["object",B.cUY,B.cMp,!1],x.J)
B.d8v={url:0}
B.d8p={type:0,format:1}
B.cYn=new C.a3(B.d8p,["string","uri"],x.J)
B.cv0=w([B.cYn,B.QM,B.akK],x.c)
B.cT3=new C.a3(B.Rl,["The URL to open.",B.cv0],x.J)
B.d_E=new C.a3(B.d8v,[B.cT3],x.J)
B.cLE=w(["url"],x.c)
B.cZt=new C.a3(B.mC,["object",B.d_E,B.cLE,!1],x.J)
B.d8z={value:0,pattern:1}
B.cVz=new C.a3(B.vO,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.cT_=new C.a3(B.d8z,[B.GD,B.cVz],x.J)
B.cMo=w(["value","pattern"],x.c)
B.cZu=new C.a3(B.mC,["object",B.cT_,B.cMo,!1],x.J)
B.cZm=new C.a3(B.dk,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.cSO=new C.a3(B.GY,[B.cZm],x.J)
B.cZv=new C.a3(B.mC,["object",B.cSO,B.vB,!1],x.J)
B.d6j={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.cZh=new C.a3(B.dk,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.cZ3=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.cZj=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.cZ7=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.cZk=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.cZ2=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.cZl=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.cSS=new C.a3(B.d6j,[B.cZh,B.cZ3,B.cZj,B.cZ7,B.cZk,B.cZ2,B.cZl],x.J)
B.cMn=w(["value","other"],x.c)
B.cZw=new C.a3(B.mC,["object",B.cSS,B.cMn,!1],x.J)
B.d8y={value:0,format:1}
B.cZ_=new C.a3(B.dk,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.cYZ=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.cYU=new C.a3(B.d8y,[B.cZ_,B.cYZ],x.J)
B.cuC=w(["format","value"],x.c)
B.cZx=new C.a3(B.mC,["object",B.cYU,B.cuC,!1],x.J)
B.d5b={value:0,decimals:1,grouping:2}
B.cZ1=new C.a3(B.dk,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d_P=new C.a3(B.d5b,[B.cZ1,B.al3,B.al2],x.J)
B.cZy=new C.a3(B.mC,["object",B.d_P,B.vB,!1],x.J)
B.alz={type:0,description:1,properties:2,required:3}
B.alD={component:0,children:1,justify:2,align:3,weight:4}
B.cVc=new C.a3(B.h7,["Column"],x.J)
B.alb=new C.a3(B.zr,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.cbI=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.cVB=new C.a3(B.jt,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.cbI,"start"],x.J)
B.cpn=w(["center","end","start","stretch"],x.c)
B.cVE=new C.a3(B.jt,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cpn,"stretch"],x.J)
B.cXe=new C.a3(B.alD,[B.cVc,B.alb,B.cVB,B.cVE,B.hv],x.J)
B.cZI=new C.a3(B.alz,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.cXe,B.PP],x.J)
B.cVj=new C.a3(B.h7,["Row"],x.J)
B.cjY=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.cVJ=new C.a3(B.jt,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.cjY,"start"],x.J)
B.cVD=new C.a3(B.jt,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.aes,"stretch"],x.J)
B.cXf=new C.a3(B.alD,[B.cVj,B.alb,B.cVJ,B.cVD,B.hv],x.J)
B.cZJ=new C.a3(B.alz,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.cXf,B.PP],x.J)
B.d6O={Weight:0}
B.cVw=new C.a3(B.vO,["number",y.v],x.J)
B.d_0=new C.a3(B.d6O,[B.cVw],x.J)
B.d8w={type:0,description:1,allOf:2}
B.d7U={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.cV6=new C.a3(B.h7,["ChoicePicker"],x.J)
B.cZi=new C.a3(B.dk,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cI9=w(["multipleSelection","mutuallyExclusive"],x.c)
B.cVA=new C.a3(B.jt,["string","A hint for how the choice picker should be displayed and behave.",B.cI9,"mutuallyExclusive"],x.J)
B.d5w={type:0,description:1,items:2}
B.d7C={label:0,value:1}
B.cZC=new C.a3(B.zr,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.cVx=new C.a3(B.vO,["string","The stable value associated with this option."],x.J)
B.d_y=new C.a3(B.d7C,[B.cZC,B.cVx],x.J)
B.cAA=w(["label","value"],x.c)
B.cTM=new C.a3(B.Rk,["object",B.d_y,B.cAA,!1],x.J)
B.cUS=new C.a3(B.d5w,["array","The list of available options to choose from.",B.cTM],x.J)
B.cYW=new C.a3(B.dk,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cpv=w(["checkbox","chips"],x.c)
B.cVL=new C.a3(B.jt,["string","The display style of the component.",B.cpv,"checkbox"],x.J)
B.cSJ=new C.a3(B.GT,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.cZo=new C.a3(B.d7U,[B.cV6,B.cZi,B.cVA,B.cUS,B.cYW,B.cVL,B.cSJ,B.hv],x.J)
B.cpY=w(["component","options","value"],x.c)
B.cU7=new C.a3(B.hy,["object",B.cZo,B.cpY],x.J)
B.cdk=w([B.vG,B.cU7],x.c)
B.d_F=new C.a3(B.d8w,["object","A component that allows selecting one or more options from a list.",B.cdk],x.J)
B.d8J={t:0,n:1,r:2,f:3,v:4}
B.d_O=new C.a3(B.d8J,[9,10,13,12,11],C.K("a3<c,o>"))
B.d4h=new A.P5("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.d4i=new A.P5("MEDIA_RESOLUTION_HIGH",3,"high")
B.d4j=new A.P5("MEDIA_RESOLUTION_LOW",1,"low")
B.d4k=new A.P5("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.d4l=new A.P5("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.d4r=new AP.DO(A7.bB,"Ouvindo voc\xea no Professor",null)
B.GL=new C.Xy(0,"escolha")
B.iQ=new C.Xy(1,"camera")
B.rD=new C.Xy(3,"leis")
B.GS=new A.XI("cyclic",3,"cyclic")
B.Rg=new A.XI("pending",1,"pending")
B.nL=new A.XI("resolved",0,"resolved")
B.Rh=new A.XI("unknown-type",2,"unknownType")
B.dcx=new C.v(0.35,-0.12)
B.ddz=new A.XM("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.ddA=new A.XM("OUTCOME_FAILED",2,"failed")
B.ddB=new A.XM("OUTCOME_OK",1,"ok")
B.amu=new A.XM("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b3u=new C.O(16,18,16,6)
B.dWd=new C.t(!0,D.c7,null,null,null,null,12,D.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecT=new C.E("Conversas passadas",null,B.dWd,null,null,null,null,null,null,null,null)
B.ddU=new C.C(B.b3u,B.ecT,null)
B.efz=new C.E("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Aj.AF,null,null,null,null,null,null,null,null)
B.dez=new C.C(D.ac,B.efz,null)
B.b3C=new C.O(16,32,16,32)
B.emO=new C.E("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.eN,D.I,null,null,null,null,null,null,null)
B.df3=new C.C(B.b3C,B.emO,null)
B.RP=new A.y5(0,"ZERO")
B.dG=new A.y5(1,"ONE")
B.rL=new A.y5(2,"TWO")
B.jU=new A.y5(3,"FEW")
B.ju=new A.y5(4,"MANY")
B.dz=new A.y5(5,"OTHER")
B.dNG=new C.aa(14,14,D.os,null)
B.eeH=new C.E("Conectando\u2026",null,As.o0,null,null,null,null,null,null,null,null)
B.aQk=new AY.Vu(B.dNG,B.eeH,null,L.mZ,G.h0,null,null)
B.aP7=new C.cV(D.x,null,null,B.aQk,null)
B.dru=new C.e0(0,110,0,null,null,null,B.aP7,null)
B.chU=w([D.xP,D.K,D.qq],x.Z)
B.bXG=new C.aY(D.aR,D.b4,D.Q,B.chU,D.yY,null)
B.aJH=new C.u(null,null,null,null,null,B.bXG,D.k)
B.b_g=new C.co(B.aJH,D.aH,null,null)
B.bxi=new C.dZ(!0,B.b_g,null)
B.drw=new C.e0(0,0,0,0,null,null,B.bxi,null)
B.cl6=w([A0.Co,D.u4,D.xP],x.Z)
B.bXg=new C.aY(D.b4,D.aR,D.Q,B.cl6,Aw.rg,null)
B.aIE=new C.u(null,null,null,null,null,B.bXg,D.k)
B.b_B=new C.co(B.aIE,D.aH,null,null)
B.drD=new C.e0(0,0,0,0,null,null,B.b_B,null)
B.ds6=new F.t_(y.K)
B.ds7=new F.t_("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.ds9=new F.t_("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dt2=new C.Y(0,!1)
B.dwu=new C.Y("accessibility","accessibility")
B.dwT=new C.Y("checks","checks")
B.dy_=new C.ak1(!0,null)
B.dy7=new C.Y("metadata","metadata")
B.dCG=new C.aG("root",null,null)
B.dDw=new C.d0([null,B.dCG,"root","/"])
B.dFv=new A.PX("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dFw=new A.PX("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dFx=new A.PX("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dFy=new A.PX("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.arF=new A.PX("PATTERN_TOO_LONG",0,"patternTooLong")
B.arJ=new A.lG(null)
B.flR=new A.a1P(10,null)
B.ebe=new C.E("Ao vivo \xb7 encerrar",null,null,null,null,null,D.w,null,1,null,null)
B.b9e=new C.bO(1,D.al,B.ebe,null)
B.cdp=w([B.flR,D.O,B.b9e],x.p)
B.dH3=new C.aV(D.F,D.d,D.E,D.j,null,D.i,null,0,B.cdp,null)
B.aQu=new C.hJ(2,null,null,null,null,B.oz,null,null,null,null)
B.dNS=new C.aa(14,14,B.aQu,null)
B.e6m=new C.t(!0,B.oz,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eim=new C.E("Carregando reda\xe7\xe3o do artigo\u2026",null,B.e6m,null,null,null,D.w,null,1,null,null)
B.b9h=new C.bO(1,D.al,B.eim,null)
B.cka=w([B.dNS,D.O,B.b9h],x.p)
B.dHd=new C.aV(D.F,D.d,D.e,D.j,null,D.i,null,0,B.cka,null)
B.egd=new C.E("Conectando\u2026",null,null,null,null,null,D.w,null,1,null,null)
B.b90=new C.bO(1,D.al,B.egd,null)
B.cil=w([D.lH,D.O,B.b90],x.p)
B.arR=new C.aV(D.F,D.d,D.E,D.j,null,D.i,null,0,B.cil,null)
B.flS=new A.a1P(8,null)
B.eh5=new C.E("AO VIVO",null,A3.lM,null,null,null,null,null,null,null,null)
B.c0s=w([B.flS,D.aS,B.eh5],x.p)
B.dHQ=new C.aV(D.F,D.d,D.E,D.j,null,D.i,null,0,B.c0s,null)
B.d7n={icon:0,avatar:1}
B.dJT=new C.c5(B.d7n,2,x.M)
B.d6A={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dJW=new C.c5(B.d6A,14,x.M)
B.d8D={http:0,https:1,mailto:2,tel:3}
B.dJX=new C.c5(B.d8D,4,x.M)
B.d78={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.zR=new C.c5(B.d78,8,x.M)
B.d5k={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dK_=new C.c5(B.d5k,4,x.M)
B.d7o={id:0,component:1}
B.dK5=new C.c5(B.d7o,2,x.M)
B.d7m={functionCallId:0,value:1,error:2}
B.dKa=new C.c5(B.d7m,3,x.M)
B.d5a={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dKe=new C.c5(B.d5a,3,x.M)
B.d8F={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dKg=new C.c5(B.d8F,6,x.M)
B.d6x={surfaceId:0,path:1,value:2}
B.dKh=new C.c5(B.d6x,3,x.M)
B.d8e={surfaceId:0,components:1}
B.dKk=new C.c5(B.d8e,2,x.M)
B.d5s={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.HD=new C.c5(B.d5s,19,x.M)
B.d6T={surfaceId:0,functionCallId:1,callFunction:2}
B.dKp=new C.c5(B.d6T,3,x.M)
B.d72={code:0,message:1}
B.dKr=new C.c5(B.d72,2,x.M)
B.d7M={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dKt=new C.c5(B.d7M,14,x.M)
B.dKu=new C.hL([B.tm,B.JM],C.K("hL<jY>"))
B.d7z={allOf:0,properties:1,required:2,description:3}
B.dKv=new C.c5(B.d7z,4,x.M)
B.d63={"@call":0,catalogId:1,args:2}
B.asG=new C.c5(B.d63,3,x.M)
B.d7d={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dKx=new C.c5(B.d7d,5,x.M)
B.d5m={"@path":0,"@call":1}
B.HE=new C.c5(B.d5m,2,x.M)
B.dKC=new C.c5(B.alF,1,x.M)
B.dKM=new C.c5(D.cO,0,C.K("c5<Q>"))
B.d5H={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dKO=new C.c5(B.d5H,7,x.M)
B.d6W={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dKR=new C.c5(B.d6W,4,x.M)
B.d6F={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dKT=new C.c5(B.d6F,9,x.M)
B.dKX=new C.c5(B.GY,1,x.M)
B.d8a={const:0,default:1,enum:2,examples:3}
B.dKY=new C.c5(B.d8a,4,x.M)
B.d6h={callRendererFunction:0,agentFunctionResponse:1}
B.dKZ=new C.c5(B.d6h,2,x.M)
B.d5q={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dL2=new C.c5(B.d5q,21,x.M)
B.d8d={surfaceId:0}
B.dL6=new C.c5(B.d8d,1,x.M)
B.dL7=new C.hL(["__proto__","constructor","prototype"],C.K("hL<c>"))
B.d6R={theme:0,anyComponent:1,anyFunction:2}
B.asN=new C.c5(B.d6R,3,x.M)
B.d7S={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dLc=new C.c5(B.d7S,4,x.M)
B.d7j={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dLd=new C.c5(B.d7j,9,x.M)
B.d5K={theme:0,styles:1,themeSchema:2}
B.dLg=new C.c5(B.d5K,3,x.M)
B.d5t={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dLj=new C.c5(B.d5t,15,x.M)
B.d6n={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dLn=new C.c5(B.d6n,2,x.M)
B.d7g={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dLp=new C.c5(B.d7g,4,x.M)
B.d5f={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dLq=new C.c5(B.d5f,4,x.M)
B.dNw=new C.aa(40,null,null,null)
B.bvA=new C.a4(D.cN,20,D.a5,null,null,null)
B.dNJ=new C.aa(44,44,B.bvA,null)
B.dNO=new C.aa(16,16,AR.KG,null)
B.bsJ=new C.a4(Ax.uS,14,D.f,null,null,null)
B.dO0=new C.aa(32,32,B.bsJ,null)
B.bve=new C.a4(D.cN,16,D.c7,null,null,null)
B.dO7=new C.aa(32,32,B.bve,null)
B.bss=new C.a4(Ac.lp,20,D.a5,null,null,null)
B.dOo=new C.aa(48,48,B.bss,null)
B.ehb=new C.E("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dPv=new C.eg(B.ehb,null,null,null,null,null,null,null,null,null,null,null,null,D.a9,!1,null,null,null,D.v,null)
B.ecL=new C.E("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dPL=new C.eg(B.ecL,null,null,null,null,null,null,null,null,null,null,null,null,D.a9,!1,null,null,null,D.v,null)
B.atS=new A.ad7(0,"None")
B.I3=new A.ad7(1,"Alphabetic")
B.T6=new A.ad7(2,"Numeric")
B.atX=new C.m5("preact-signals")
B.dQl=new C.m5("Intl.locale")
B.dQO=new A.bLd(0,"generateContent")
B.dSv=new C.bm("\u2022 ",null,null,D.a3,null,null,"",null,null,null,null)
B.dSy=new C.bm("",null,null,D.a3,null,null,null,null,null,null,null)
B.dTF=new C.t(!0,D.a2,null,null,null,null,11,D.Y,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dWu=new C.t(!0,B.oz,null,null,null,null,12,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dXa=new C.t(!0,D.f,null,null,null,null,12,D.p,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dXY=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,14,D.p,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dZz=new C.t(!0,D.eU,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dZL=new C.t(!0,B.oz,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.avH=new C.t(!0,B.oz,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_r=new C.t(!0,D.eU,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e1t=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,15,D.p,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e37=new C.t(!0,D.a5,null,null,null,null,15,D.p,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e3l=new C.t(!0,D.bc,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e3u=new C.t(!0,D.c7,null,null,null,null,12,null,D.bA,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6B=new C.t(!0,D.j6,null,null,null,null,12,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8U=new C.E("Aponte para o livro, slide ou caderno",null,AL.er,D.I,null,null,null,null,null,null,null)
B.ea6=new C.E("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.eag=new C.E("Alterar Artigo",null,D.pH,null,null,null,null,null,null,null,null)
B.eaM=new C.E("Agora n\xe3o",null,U.U1,null,null,null,null,null,null,null,null)
B.ebi=new C.E("Professor ao vivo por IA",null,B0.Im,D.I,null,null,null,null,null,null,null)
B.ebo=new C.E("Artigos mais estudados:",null,B.avH,null,null,null,null,null,null,null,null)
B.ecR=new C.E("TXT",null,null,null,null,null,null,null,null,null,null)
B.e3g=new C.t(!0,D.a5,null,"PlusJakartaSans",null,null,16,D.p,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eeA=new C.E("Explica\xe7\xe3o salva",null,B.e3g,null,null,null,null,null,null,null,null)
B.eeR=new C.E("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.avi,null,null,null,null,null,null,null,null)
B.dYo=new C.t(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eg7=new C.E("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.dYo,null,null,null,null,null,null,null,null)
B.e5d=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,16,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.PA,null,null,null)
B.egs=new C.E("PROFESSOR",null,B.e5d,null,null,null,null,null,null,null,null)
B.dWC=new C.t(!0,D.c7,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.egE=new C.E("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.dWC,null,null,null,null,null,null,null,null)
B.eij=new C.E("Professor Jur\xeddico IA",null,Af.IM,D.I,null,null,null,null,null,null,null)
B.ejN=new C.E("Conversa pausada",null,U.U1,D.I,null,null,null,null,null,null,null)
B.dZd=new C.t(!0,D.c7,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekr=new C.E("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.dZd,D.I,null,null,null,null,null,null,null)
B.ekt=new C.E("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.ekW=new C.E("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.el3=new C.E("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.f2B=C.cJ("IN")
B.f2Q=C.cJ("lG<@>")
B.f33=C.cJ("a02<@>")
B.f3a=C.cJ("@")
B.f3r=new A.RI("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.ay7=new A.RI("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.f3s=new A.RI("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.f3t=new A.RI("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.f3u=new A.RI("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.ay8=new A.a_O(!0,!0,!0,!1,null)
B.fou=new A.a_O(!1,!1,!1,!1,null)
B.f3y=new A.a_O(!0,!0,!0,!0,null)
B.f3G=new A.ib(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wJ=new A.ib(!0,null,null,null)
B.f4A=new C.z("professor-nova-conversa",x.O)
B.f7E=new C.z("professor-leis-busca",x.O)
B.f96=new C.z("professor-personagem-central",x.O)
B.fbL=new C.z("professor-leis-artigo",x.O)
B.fcc=new C.z("professor-menu-conversas",x.O)
B.fn=new A.aNp("failed")
B.ob=new A.aNp("pending")
B.flp=new A.a1C(!1,null)
B.flq=new A.a1C(!0,null)})();(function staticFields(){$.e6H=null
$.e6I=null
$.e6J=null
$.e6K=null
$.dSX=C.v_("_lastQuoRemDigits")
$.dSY=C.v_("_lastQuoRemUsed")
$.af_=C.v_("_lastRemUsed")
$.dSZ=C.v_("_lastRem_nsh")
$.e9e=null
$.hW=0
$.NW=B.atS
$.dQD=C.H(x.N,C.K("avI"))
$.eaH=!1
$.e0S=C.H(x.N,x.r)
$.dRo=C.H(x.N,C.K("pM<c?>"))
$.e2s=C.H(x.N,C.K("P7"))
$.e2t=C.H(x.N,C.K("a2U"))
$.dRp=C.H(x.N,C.K("eZG"))
$.e1A=null
$.e1z=null
$.e9l=null
$.jC=0
$.k6=0
$.eHP=null
$.l_=0
$.Gv=0
$.dCC=0
$.dEZ=null
$.wZ=0
$.aZq=0
$.nv=null
$.dIS=0
$.aqN=0
$.ebK=0
$.ech=0
$.dEY=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eZU","vk",()=>A.a0g(0))
w($,"eZS","Ul",()=>A.a0g(1))
w($,"eZT","ei_",()=>A.a0g(2))
w($,"eZQ","dYa",()=>$.Ul().mU(0))
w($,"eZO","dY9",()=>A.a0g(1e4))
v($,"eZR","ehZ",()=>C.S("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"eZP","ehY",()=>C.ayM(8))
w($,"f3t","ekL",()=>C.S("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"f2X","art",()=>C.S("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"f_Z","eiK",()=>C.S("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"f19","dON",()=>C.S("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"f2B","dOT",()=>C.S("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"f1F","dYB",()=>C.S("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"f0_","eiL",()=>C.S("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"f0H","ejf",()=>C.S('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"f3s","dP_",()=>C.S("^`*$",!0,!1,!1,!1))
w($,"f0g","arp",()=>C.S("^`+|`+$",!0,!1,!1,!1))
w($,"f_j","eid",()=>C.S("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"f1B","ejR",()=>C.S("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"f1J","dYD",()=>C.l8("partialResults"))
w($,"f2C","eks",()=>C.l8("CatalogConfig.transformedCatalog"))
w($,"f_L","eiz",()=>C.S("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"f0C","eja",()=>C.S("~(?![01])",!0,!1,!1,!1))
w($,"f0y","ej6",()=>C.S("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"f0a","eiT",()=>C.S(y.F,!0,!1,!1,!1))
w($,"f0h","eiW",()=>C.S("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"f07","eiS",()=>C.S("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"f2y","ekp",()=>C.S("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"f2M","ekA",()=>C.S("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"eVo","dXA",()=>{var u=J.w(A.b_1(B.bR),"$defs")
u.toString
return x.G.a(u)})
w($,"eVn","b_U",()=>C.l8("read schemas"))
w($,"eVm","zz",()=>C.l8("inlined catalogDefRef nodes"))
w($,"eVM","a3U",()=>C.S("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"eVL","efY",()=>C.S("~(?![01])",!0,!1,!1,!1))
w($,"f1A","ejQ",()=>C.S(y.F,!0,!1,!1,!1))
w($,"f2N","ekB",()=>C.S("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"f1m","ejF",()=>C.h7("a2ui.EventNotifier"))
w($,"f0d","dYo",()=>A.a37(B.c6S))
w($,"f1v","ejM",()=>A.dyE($.dYo()))
w($,"f2L","dYP",()=>A.a37(B.c8H))
w($,"f1x","ejO",()=>A.dyE($.dYP()))
w($,"f2q","dYJ",()=>A.a37(B.caS))
w($,"f1w","ejN",()=>A.dyE($.dYJ()))
w($,"f0f","eiV",()=>A.a37(B.cf5))
w($,"f_V","dYk",()=>C.a5(["d",$.dYo(),"D",$.ejM(),"w",$.dYP(),"W",$.ejO(),"s",$.dYJ(),"S",$.ejN()],x.N,C.K("L<fJ>")))
w($,"f03","eiP",()=>C.um(null,null,x.N,C.K("ab9")))
w($,"f20","ek6",()=>C.S("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"f1E","ejU",()=>C.S("^\\d+$",!0,!1,!1,!1))
w($,"f2E","eku",()=>C.S("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"eXQ","eh0",()=>C.S("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"eXP","eh_",()=>C.S("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"f1k","dYy",()=>C.h7("a2ui_core.resolution"))
w($,"eVK","efX",()=>C.S("^\\d+$",!0,!1,!1,!1))
w($,"f2s","dYL",()=>C.l8(null))
w($,"f1W","ek1",()=>C.l8(null))
w($,"f_K","eiy",()=>C.l8(null))
w($,"f2r","dYK",()=>C.l8("a2ui.stringNumericArgs"))
w($,"f1l","ejD",()=>C.h7("a2ui_core.resolution"))
w($,"f26","ek9",()=>C.S("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"f1K","dYE",()=>C.S("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"f2I","ekx",()=>C.l8(null))
w($,"f1V","ek0",()=>C.S("^@([^@]|$)",!0,!1,!1,!1))
w($,"eY4","eh7",()=>C.S('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"eV7","dXy",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.emj(t,C.a([A.ub(u,A.j7(B.cZs),u,"Checks that the value is not null, undefined, or empty.","required",u,B.q_),A.ub(u,A.j7(B.cZu),u,"Checks that the value matches a regular expression string.","regex",u,B.q_),A.ub(u,A.j7(B.cYo),u,"Checks string or array length constraints.","length",u,B.q_),A.ub(u,A.j7(B.cYp),u,"Checks numeric range constraints.","numeric",u,B.q_),A.ub(u,A.j7(B.al9),u,"Checks that the value is a valid email address.","email",u,B.q_),A.ub(u,A.j7(B.al9),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.tn),A.ub(u,A.j7(B.cZy),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.tn),A.ub(u,A.j7(B.cZr),u,"Formats a number as a currency string.","formatCurrency",u,B.tn),A.ub(u,A.j7(B.cZx),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.tn),A.ub(u,A.j7(B.cZw),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.tn),A.ub(u,A.j7(B.cZt),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.of),A.ub(u,A.j7(B.ala),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.Bk),A.ub(u,A.j7(B.ala),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.Bk),A.ub(u,A.j7(B.cZv),u,"Performs a logical NOT operation on a boolean value.","not",u,B.Bk)],C.K("q<lB>")),A.eK6("en-US",u))
return A.e_e(C.a([A.om(u,u,"Text",A.j7(B.cU0)),A.om(u,u,"Image",A.j7(B.cTX)),A.om(u,u,"Icon",A.j7(B.cTY)),A.om(u,u,"Video",A.j7(B.cU6)),A.om(u,u,"AudioPlayer",A.j7(B.cTT)),A.om(u,u,"Row",A.j7(B.cZJ)),A.om(u,u,"Column",A.j7(B.cZI)),A.om(u,u,"List",A.j7(B.cU_)),A.om(u,u,"Card",A.j7(B.cU9)),A.om(u,u,"Tabs",A.j7(B.cTZ)),A.om(u,u,"Modal",A.j7(B.cU3)),A.om(u,u,"Divider",A.j7(B.cU8)),A.om(u,u,"Button",A.j7(B.cXo)),A.om(u,u,"TextField",A.j7(B.cXq)),A.om(u,u,"CheckBox",A.j7(B.cXp)),A.om(u,u,"ChoicePicker",A.j7(B.d_F)),A.om(u,u,"Slider",A.j7(B.cXn)),A.om(u,u,"DateTimeInput",A.j7(B.cXm))],C.K("q<l5>")),B.d_0,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bR,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"eV8","efF",()=>A.a5d("Button",A.eKJ()))
w($,"eV9","efG",()=>A.a5d("Card",A.eKT()))
w($,"eVa","efH",()=>A.a5d("Column",A.eLu()))
w($,"eVb","efI",()=>A.a5d("Divider",A.eMw()))
w($,"eVc","efJ",()=>A.a5d("Row",A.eT8()))
w($,"eVd","efK",()=>A.a5d("Text",A.eTW()))
w($,"f00","eiM",()=>C.aE3(57345))
w($,"f_U","eiG",()=>C.aE3(57352))
w($,"f0q","ej2",()=>C.S("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"f1P","ejX",()=>C.S("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"f1c","ejA",()=>C.S("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"f0A","ej8",()=>C.a([new C.Y(C.S("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.Y(C.S("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.aZa(57346,57347)),new C.Y(C.S("__(.+?)__",!0,!1,!1,!1),A.aZa(57346,57347)),new C.Y(C.S("~~(.+?)~~",!0,!1,!1,!1),A.aZa(57350,57351)),new C.Y(C.S("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.aZa(57348,57349)),new C.Y(C.S("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.aZa(57348,57349))],C.K("q<+(ab9,+(c,c)?)>")))
w($,"f1d","ejB",()=>C.S("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"f1O","ejW",()=>C.S("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"f1p","ejI",()=>C.S("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"f0t","ej4",()=>$.vk())
w($,"f0u","dOK",()=>A.e6E(10))
w($,"eVO","eg_",()=>C.S("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"eVP","dXC",()=>A.eog(A.e6E(0),0))
w($,"f2G","ekv",()=>D.R.tV(D.aU,C.K("L<o>")))
v($,"f3r","dYW",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a5(["af",A.cq(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cq(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cq(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cq(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cq("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cq(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cq(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cq(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cq(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cq(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cq("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cq(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cq(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cq(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cq(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cq(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cq(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cq(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cq(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cq(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cq(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cq(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cq(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cq(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cq(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cq(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cq(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cq(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cq(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cq(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cq(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cq(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cq(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cq(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cq(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cq(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cq(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cq(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cq(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cq(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cq("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cq(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cq(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cq(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cq(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cq(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cq(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cq(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cq(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cq(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cq(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cq(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cq(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cq(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cq(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cq(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cq(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cq(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cq(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cq(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cq(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cq(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cq(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cq(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cq(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cq(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cq("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cq(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cq(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cq(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cq(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cq("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cq(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cq(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cq(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cq(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cq(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cq(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cq(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cq(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cq(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cq(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cq(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cq(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cq("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cq(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cq(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cq(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cq(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cq(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cq(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cq("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cq(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cq(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cq(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cq(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cq(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cq(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cq(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cq(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cq(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cq(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cq(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cq(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cq(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cq(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cq(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cq(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cq(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cq(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cq(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cq(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cq(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cq(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cq(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cq(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cq(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cq(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cq(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.K("XJ"))})
w($,"f32","ekC",()=>C.a5(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"f2O","dYQ",()=>48)
w($,"f3C","ekO",()=>{var u=x.N
return C.a5(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"eY_","dOx",()=>C.a3H(2,52))
w($,"eXZ","eh3",()=>D.l.f9(C.a3B($.dOx())/C.a3B(10)))
w($,"f1e","dYx",()=>C.a3B(10))
w($,"f1f","ejC",()=>C.a3B(10))
w($,"f3v","dYX",()=>C.a5(["en_ISO",A.mh(),"af",A.k8(),"am",A.Uf(),"ar",A.dWL(),"ar_DZ",A.dWL(),"ar_EG",A.dWL(),"as",A.Uf(),"az",A.k8(),"be",A.eQu(),"bg",A.k8(),"bm",A.rm(),"bn",A.Uf(),"br",A.eQv(),"bs",A.dM7(),"ca",A.dM8(),"chr",A.k8(),"cs",A.ee0(),"cy",A.eQw(),"da",A.eQx(),"de",A.mh(),"de_AT",A.mh(),"de_CH",A.mh(),"el",A.k8(),"en",A.mh(),"en_AU",A.mh(),"en_CA",A.mh(),"en_GB",A.mh(),"en_IE",A.mh(),"en_IN",A.mh(),"en_MY",A.mh(),"en_NZ",A.mh(),"en_SG",A.mh(),"en_US",A.mh(),"en_ZA",A.mh(),"es",A.b_y(),"es_419",A.b_y(),"es_ES",A.b_y(),"es_MX",A.b_y(),"es_US",A.b_y(),"et",A.mh(),"eu",A.k8(),"fa",A.Uf(),"fi",A.mh(),"fil",A.ee_(),"fr",A.dWM(),"fr_CA",A.dWM(),"fr_CH",A.dWM(),"fur",A.k8(),"ga",A.eQz(),"gl",A.mh(),"gsw",A.k8(),"gu",A.Uf(),"haw",A.k8(),"he",A.ee1(),"hi",A.Uf(),"hr",A.dM7(),"hu",A.k8(),"hy",A.eQy(),"id",A.rm(),"in",A.rm(),"is",A.eQA(),"it",A.dM8(),"it_CH",A.dM8(),"iw",A.ee1(),"ja",A.rm(),"ka",A.k8(),"kk",A.k8(),"km",A.rm(),"kn",A.Uf(),"ko",A.rm(),"ky",A.k8(),"ln",A.dWK(),"lo",A.rm(),"lt",A.eQB(),"lv",A.eQC(),"mg",A.dWK(),"mk",A.eQD(),"ml",A.k8(),"mn",A.k8(),"mr",A.k8(),"ms",A.rm(),"mt",A.eQF(),"my",A.rm(),"nb",A.k8(),"ne",A.k8(),"nl",A.mh(),"no",A.k8(),"no_NO",A.k8(),"nyn",A.k8(),"or",A.k8(),"pa",A.dWK(),"pl",A.eQG(),"ps",A.k8(),"pt",A.ee2(),"pt_BR",A.ee2(),"pt_PT",A.dM8(),"ro",A.eQE(),"ru",A.ee3(),"si",A.eQH(),"sk",A.ee0(),"sl",A.eQI(),"sq",A.k8(),"sr",A.dM7(),"sr_Latn",A.dM7(),"sv",A.mh(),"sw",A.mh(),"ta",A.k8(),"te",A.k8(),"th",A.rm(),"tl",A.ee_(),"tr",A.k8(),"uk",A.ee3(),"ur",A.mh(),"uz",A.k8(),"vi",A.rm(),"zh",A.rm(),"zh_CN",A.rm(),"zh_HK",A.rm(),"zh_TW",A.rm(),"zu",A.Uf(),"default",A.rm()],x.N,C.K("y5()")))
w($,"f3b","ekG",()=>C.a5(["date-time",new A.dId(),"date",A.eNj(),"time",A.eNk(),"email",A.eMA(),"ipv4",new A.dIe(),"ipv6",new A.dIf()],x.N,C.K("A(c)")))
w($,"f34","b0h",()=>D.km.gKb())
w($,"f35","ekE",()=>D.km.gaS7(D.km))})()};
(a=>{a["oCNfiCeKr/k40xmvR72CeR9yUFA="]=a.current})($__dart_deferred_initializers__);