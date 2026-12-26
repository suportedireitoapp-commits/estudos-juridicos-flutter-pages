((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,L,S,T,F,E,Ag,Ah,M,Ai,Aj,Ak,U,Al,Am,An,Ao,Ap,Aq,Ar,As,At,A_,O,Au,Av,Aw,A0,P,V,A1,G,N,A2,Q,A={
ePt(d,e){var w,v,u=$.vT(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aY(0,$.eco()).ak(0,A.a1K(w))
w=0
s=0}}if(e)return u.na(0)
return u},
em8(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
ePu(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.k.es(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.em8(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.em8(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.vT()
p=A.tU(n,m)
return new A.n8(p===0?!1:f,m,p)},
ePw(d,e){var w,v,u,t,s
if(d==="")return null
w=$.exE().br(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.ePt(t,u)
if(s!=null)return A.ePu(s,2,u)
return null},
tU(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
e7b(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
em7(d){var w
if(d===0)return $.vT()
if(d===1)return $.Vy()
if(d===2)return $.exF()
if(Math.abs(d)<4294967296)return A.a1K(D.m.aa(d))
w=A.ePq(d)
return w},
a1K(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.tU(4,w)
return new A.n8(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.tU(1,w)
return new A.n8(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.ia(d,16)
v=A.tU(2,w)
return new A.n8(v===0?!1:s,w,v)}v=D.m.ai(D.m.gE5(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ai(d,65536)}v=A.tU(v,w)
return new A.n8(v===0?!1:s,w,v)},
ePq(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d6("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.vT()
w=$.exD()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bq(w)
w[u]=0}v=J.o0(D.bo.gcQ(w))
v.$flags&2&&C.bq(v,13)
v.setFloat64(0,d,!0)
v=w[7]
t=w[6]
s=(v<<4>>>0)+(t>>>4)-1075
r=new Uint16Array(4)
r[0]=(w[1]<<8>>>0)+w[0]
r[1]=(w[3]<<8>>>0)+w[2]
r[2]=(w[5]<<8>>>0)+w[4]
r[3]=t&15|16
q=new A.n8(!1,r,4)
if(s<0)p=q.Z5(0,-s)
else p=s>0?q.p7(0,s):q
return p},
e7c(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bq(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bq(g)
g[w]=0}return e+f},
eme(d,e,f,g){var w,v,u,t,s,r=D.m.ai(f,16),q=D.m.a2(f,16),p=16-q,o=D.m.p7(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a5e(t,p)
v&2&&C.bq(g)
g[w+r+1]=(s|u)>>>0
u=D.m.p7(t&o,q)}v&2&&C.bq(g)
g[r]=u},
em9(d,e,f,g){var w,v,u,t,s=D.m.ai(f,16)
if(D.m.a2(f,16)===0)return A.e7c(d,e,s,g)
w=e+s+1
A.eme(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bq(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
ePv(d,e,f,g){var w,v,u,t,s=D.m.ai(f,16),r=D.m.a2(f,16),q=16-r,p=D.m.p7(1,r)-1,o=D.m.a5e(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.p7(u&p,q)
w&2&&C.bq(g)
g[v]=(t|o)>>>0
o=D.m.a5e(u,r)}w&2&&C.bq(g)
g[n]=o},
c3Q(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
ePr(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bq(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bq(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bq(h)
h[e]=v},
aMD(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bq(h)
h[u]=v&65535
v=0-(D.m.ia(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bq(h)
h[u]=v&65535
v=0-(D.m.ia(v,16)&1)}},
emf(d,e,f,g,h,i){var w,v,u,t,s,r
if(d===0)return
for(w=g.$flags|0,v=0;--i,i>=0;h=s,f=u){u=f+1
t=d*e[f]+g[h]+v
s=h+1
w&2&&C.bq(g)
g[h]=t&65535
v=D.m.ai(t,65536)}for(;v!==0;h=s){r=g[h]+v
s=h+1
w&2&&C.bq(g)
g[h]=r&65535
v=D.m.ai(r,65536)}},
ePs(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.hG((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
eF5(d,e){var w,v,u=C.K(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.n(0,v.b,v)}return u},
f53(d){var w=D.b.q(d),v=C.bb(w,null)
if(v==null)v=C.v8(w)
if(v!=null)return v
throw C.y(C.eM(d,null,null))},
n8:function n8(d,e,f){this.a=d
this.b=e
this.c=f},
c3R:function c3R(){},
c3S:function c3S(){},
c3T:function c3T(d,e){this.a=d
this.b=e},
c3U:function c3U(d){this.a=d},
eFf(d,e){var w=C.pr()
return d.ase(null).a9e(new A.bkT(e,w))},
bkT:function bkT(d,e){this.a=d
this.b=e},
brL:function brL(){},
brK:function brK(){},
er_(d,e){var w=A.e9X(e)
if(w.length!==0)d.push(new A.Gv(w))},
f9u(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.a_(a0,a1,a2),e=$.avE()
if(!e.b.test(f))return g
e=$.ecT().hd(0,f)
w=C.I(e,C.N(e).i("L.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcX(u)
t=new A.Wg(e,e).ql(f).a
if(t==null)continue
s=D.b.a_(f,u.gcX(u),t)
e=$.eyq()
r=C.h6(s,e,"",0)
e=$.ecT()
if(e.b.test(r))continue
e=D.b.q(r)
q=$.e2N()
e=C.h6(e,q,"",0)
p=$.e2T()
o=D.b.q(C.h6(e,p,"",0))
e=$.e3_().b
n=e.test(o)?"":o
m=$.avB()
l=D.b.q(C.a5(n,m,""))
if(l.length===0)continue
n=D.b.q(D.b.a_(f,0,u.gdP(u)))
q=C.h6(n,q,"",0)
o=D.b.q(C.h6(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.Gv(o))
d.push(new A.Kc(l,!0))
e=$.avE()
if(t<0||t>f.length)C.az(C.fL(t,0,f.length,g,g))
e=e.a1i(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcX(e)
if(new A.Wg(i,i).ql(f).a==null)break
j+=2}h=C.eW($.eyU().DY(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.Wg(e,e).ql(f).a
if(t==null)return g
q=A.e9X(D.b.a_(f,e,t))
p=$.avB()
l=D.b.q(C.a5(q,p,""))
if(l.length===0)return g
A.er_(d,D.b.a_(f,0,e))
d.push(new A.Kc(l,!0))
return a1+$.avE().wZ(0,f,t).gcX(0)},
e9X(d){var w=D.b.q(D.b.cD(D.b.cD(D.b.q(d),$.e2N(),""),$.e2T(),"")),v=$.e3_()
return v.b.test(w)?"":w},
a6Q:function a6Q(d){this.a=d},
Wg:function Wg(d,e){this.a=d
this.b=e
this.c=!1},
bhO:function bhO(){},
bhN:function bhN(d,e,f){this.a=d
this.b=e
this.c=f},
f6f(d){var w,v,u
try{v=A.eno(d,null).aTA(0)
return v}catch(u){if(x.lW.b(C.a3(u))){v=C.a5(d,"\u201c",'"')
v=C.a5(v,"\u201d",'"')
v=C.a5(v,"\u2018","'")
w=C.a5(v,"\u2019","'")
if(J.D(w,d))throw u
return A.eno(w,null).aTA(0)}else throw u}},
eno(d,e){return new A.cJe(d,e,d.length)},
eWp(d){return D.b.ad(d,"0")>=0&&D.b.ad(d,"9")<=0},
dJJ:function dJJ(){},
cJe:function cJe(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cJg:function cJg(d,e){this.a=d
this.b=e},
cJf:function cJf(d,e,f){this.a=d
this.b=e
this.c=f},
cJh:function cJh(d,e,f){this.a=d
this.b=e
this.c=f},
bx3:function bx3(d){this.a=d},
bhP:function bhP(d){this.a=d
this.d=$},
eYq(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a5(w,"\n\n")},
eVc(d){var w,v,u,t,s,r,q="createSurface",p=d.aJ()
if(d instanceof A.pU&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.ci(p,v,u)
s=C.K(v,u)
for(v=J.cL(w,v,u),v=v.gc0(v),v=v.gU(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.n(0,r,u.b)}t.n(0,q,s)
return t}}return p},
dNn(d){var w,v,u,t=C.as(x.N)
if(x.f.b(d))for(w=J.dw(d),w=w.gU(w);w.t();){v=w.gC(w)
u=J.D(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.bk(v))}else t.v(0,A.dNn(v))}else if(x.j.b(d))for(w=J.ag(d);w.t();)t.v(0,A.dNn(w.gC(w)))
return t},
eY3(d,e){var w,v,u,t,s,r=x.N,q=C.as(r),p=C.wx(null,r)
p.v(0,e)
for(w=J.S(d);!p.gae(0);){v=p.uM()
if(w.W(d,v)&&q.E(0,v))for(u=A.dNn(w.h(d,v)),t=C.N(u),s=new C.qC(u,u.r,t.i("qC<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.S(u,"#/$defs/"))p.j0(0,D.b.aC(u,8))}}r=C.K(r,x.X)
for(w=w.gc0(d),w=w.gU(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.n(0,t,u.b)}return r},
eXT(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.w(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.as(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.J)(e),++t)for(s=A.dNn(e[t]),r=C.N(s),q=new C.qC(s,s.r,r.i("qC<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.dn(s,"common_types.json#/$defs/",0)||D.b.S(s,p))v.E(0,D.c.gam(s.split(p)))}u=x.X
s=C.ci(d,w,u)
s.n(0,"$defs",A.eY3(J.cL(o,w,u),v))
return s},
bhQ:function bhQ(d,e,f){this.a=d
this.b=e
this.c=f},
bl7:function bl7(){},
bAX:function bAX(){},
bAZ:function bAZ(d,e,f){this.a=d
this.b=e
this.c=f},
bAY:function bAY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQn:function bQn(){},
Fc:function Fc(){},
R_:function R_(){},
Gv:function Gv(d){this.a=d},
Kc:function Kc(d,e){this.a=d
this.b=e},
a5E:function a5E(d){this.a=d},
Io:function Io(d){this.a=d},
be2:function be2(){},
b7Q:function b7Q(d,e){this.a=d
this.c=e},
b7R:function b7R(){},
b7S:function b7S(d){this.a=d},
b7T:function b7T(d,e){this.a=d
this.b=e},
b7Z:function b7Z(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
erc(d){var w,v,u,t=d.gu_(),s=A.eYl(t,t),r=C.a([d.atD()],x.s),q=C.as(x.N)
if(s){r.push(d.atE())
q.E(0,d.atF())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.Y0(u))
q.E(0,d.Y1(u))}q.I(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a5(0,"\n\n"))
return new C.V(r,new A.dTo(),x.cF).a5(0,"\n\n")},
eYl(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bEv:function bEv(){},
dTo:function dTo(){},
f6y(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eTW(d),k=x.s,j=C.a([],k)
for(w=new C.by(l,C.N(l).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c6Z(s)
if(r==null)continue
q=A.eTr(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.ag(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gc2(0).e1(0,new A.e0z(),x.N).a5(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cU("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aN,m,m,m))}throw C.y(A.kY("The renderer supports none of the catalogs registered with this agent. "+D.c.a5(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eTW(d){var w,v,u,t,s,r,q,p,o=new A.dMT(),n=new A.dMS(),m=C.a([],x.mu),l=new C.ab(d,o,C.a2(d).i("ab<1,kj>")).di(0)
l=C.I(l,C.N(l).c)
D.c.ek(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.J)(l),++v){u=l[v]
if(!D.c.aN(m,new A.dMR(n,u)))m.push(u)}l=C.K(x.e,x.ew)
for(w=x.av,t=new C.e0(m,w),t=new C.b9(t,t.gD(0),w.i("b9<at.E>")),s=x.fO,w=w.i("at.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.n(0,r,q)}return l},
eTr(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pQ(t.gCg())
s.toString
v.a(s)
A.f9E(s,t.a,t.f)}w=x.a4
v=C.K(x.N,w)
for(s=J.ag(d);s.t();){r=s.gC(s)
v.n(0,r.a.a,r)}s=C.a([],x.Q)
w=C.as(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.J)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.cd(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gcht())}return s},
e0z:function e0z(){},
dMT:function dMT(){},
dMS:function dMS(){},
dMR:function dMR(d,e){this.a=d
this.b=e},
auK(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.kY("No catalog states a protocol version.",r,r,q,r,r))
w=C.as(x.e)
for(v=0;v<d.length;d.length===p||(0,C.J)(d),++v){u=d[v]
w.E(0,u.f)}t=C.I(w,w.$ti.c)
D.c.ek(t)
s=D.c.gN(t)
if(!D.c.cK(t,new A.dVp(s)))throw C.y(A.kY("The catalogs target different protocol versions: "+C.n(D.c.e1(t,new A.dVq(),x.N).bv(0))+".",r,r,q,r,r))
return s},
f0m(d){var w,v,u,t=C.as(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.kY("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eVp(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.J)(e),++s){r=e[s]
if(u.b(t)&&J.eR(t,r))t=J.w(t,r)
else{if(v.b(t)){q=$.eye()
q=q.b.test(r)}else q=!1
if(q){p=C.bb(r,null)
if(p==null||p<0||p>=J.aq(t))return null
t=J.w(t,p)}else return null}}return t},
eWD(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.S(e,"#/"))return!1
w=x.s
v=C.a(D.b.aC(e,2).split("/"),w)
if(D.c.aN(v,$.eyP().gc8g()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.J)(v),++t){s=v[t]
r=C.a5(s,"~1","/")
w.push(C.a5(r,"~0","~"))}if(x.f.b(A.eVp(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
eWq(d){var w,v=J.S(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aN(B.cuZ,v.gjD(d))},
eWE(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dTN.k(0,f))return!0
return d===e&&f==="theme"&&A.eWq(g)},
eV3(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kw(J.hI(d)),v=C.a2(w).i("e0<1>"),w=new C.e0(w,v),w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
g.push(new C.W(u==null?v.a(u):u,!1))}return}for(w=J.dw(d),w=w.bv(w),v=C.a2(w).i("e0<1>"),w=new C.e0(w,v),w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dTS.k(0,s)){t=t.b
g.push(new C.W(t,A.eWE(d,e,s,t)))}}},
f9E(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ad(0,B.bS),l=m>=0?B.dTX:B.dSN,k=C.a([new C.W(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.e35(u),q=r.$ti,r=new C.b9(r,r.gD(0),q.i("b9<at.E>")),q=q.i("at.E");r.t();){p=r.d
k.push(new C.W(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.w(u,"$ref")
if(typeof o=="string"&&D.b.S(o,"#")&&!A.eWD(d,o,l))throw C.y(A.kY("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eV3(u,d,t,k)}},
dVp:function dVp(d){this.a=d},
dVq:function dVq(){},
eja(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fX(d,x.e_),q=C.kl(D.cy,t,t)
if(d.length===0)C.az(A.kY("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.auK(d)
s=new A.ae2(r,w,e,q,!1,u,C.as(t),C.as(t),C.K(t,x.C),C.K(t,x.gd),s,new C.vz(x.b0))
u=A.eHQ(r,w,B.azF,x.mc)
s.e=u
return s},
eKB(d,e){var w,v,u="@catalogId",t="catalogId",s=J.S(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.D(r,e.b))return!0
if(!s.W(d,u)&&s.W(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.D(v,e.c)},
e89(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a3(u)
if(v instanceof A.mc)throw u
else if(v instanceof A.ic){w=v
throw C.y(A.cU(w.a,w,"VALIDATION_FAILED",B.aN,null,null,null))}else throw u}},
eqT(d){var w
try{d.$0()}catch(w){}},
dRw(d){var w,v,u,t
A:{w=d instanceof A.pU
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.CJ){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Mj){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.B0){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
eoB(d){var w,v,u,t
A:{w=d instanceof A.CJ
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.pU
if(w)v=d.f
if(w){t=v==null?B.FS:v
break A}t=B.FS
break A}return t},
eoy(d){var w,v,u,t,s=C.as(x.N)
for(w=A.eoB(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=J.w(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
eYO(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.bV(e,f,null,C.a2(e).c),v=w.$ti,w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dRw(u)!==d)continue
if(s.length!==0)t=u instanceof A.pU||u instanceof A.B0
else t=!1
if(t)break
s.push(u)}return s},
eUq(d){var w,v,u,t,s,r,q,p,o=C.as(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)for(u=A.eoB(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
q=J.df(r)
if(!q.W(r,"@catalogId")&&!q.W(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
eXM(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a5(t,"~1","/")
r.push(C.a5(s,"~0","~"))}}return r},
eqQ(d){return d.length===0?"/":"/"+new C.ab(d,new A.dRF(),C.a2(d).i("ab<1,c>")).a5(0,"/")},
eUh(d,e){var w,v
if(x.j.b(d)){w=$.eyL()
if(!w.b.test(e))return D.HK
v=C.bb(e,null)
if(v==null||v>=J.aq(d))return D.HK
return new C.W(!0,J.w(d,v))}if(x.G.b(d)&&J.eR(d,e))return new C.W(!0,J.w(d,e))
return D.HK},
eXg(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.df(d),v=J.Dt(w.gc2(d),f),v=v.gU(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.J)(r),++t){s=r[t]
w.n(d,s,w.I(d,s))}},
a4r(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.An(J.iZ(d),new A.dNQ())
u=d}else{u=null
v=!1}if(v){w=C.K(x.N,x.z)
for(v=J.dw(u),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bk(s),A.a4r(t.b))}break A}if(w){w=x.X
w=C.K(w,w)
for(v=J.dw(d),v=v.gU(v);v.t();){t=v.gC(v)
w.n(0,t.a,A.a4r(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.a4r(v.gC(v)))
break A}w=d
break A}return w},
epy(d){var w
if(x.f.b(d)){w=J.S(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
eqD(d,e){return new C.jy(A.eYJ(d,e),x.E)},
eYJ(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$eqD(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.dw(w),r=r.gU(r)
case 2:if(!r.t()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.vb?6:7
break
case 6:u=8
return f.w8(A.eqF(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
eqC(d){return new C.jy(A.eYI(d),x.E)},
eYI(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$eqC(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.epy(w)||!x.j.b(w)){v=1
break}s=J.ag(w)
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
eqE(d,e,f){return new C.jy(A.eYK(d,e,f),x.E)},
eYK(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$eqE(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.epy(w)||!x.j.b(w)){t=1
break}q=J.ag(w),p=x.f
case 3:if(!q.t()){t=4
break}o=q.gC(q)
t=u&&typeof o=="string"&&o.length!==0?5:7
break
case 5:t=8
return g.b=o,1
case 8:t=6
break
case 7:n=p.b(o)
if(n){m=J.S(o)
m=typeof m.h(o,"componentId")=="string"&&typeof m.h(o,"path")=="string"}else m=!1
t=!m&&n?9:10
break
case 9:t=11
return g.w8(A.eqD(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
eqF(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.wX){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.u
break A}v=e instanceof A.wy
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.u
break A}if(v)w=!1===u
else w=!1
if(w){w=A.eqC(d)
break A}t=e instanceof A.EJ
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.eqE(d,r,s)
break A}w=p}return w},
eqB(d,e){return new C.jy(A.eYH(d,e),x.E)},
eYH(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$eqB(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.rH(v.c)}catch(k){if(C.a3(k) instanceof A.ic){u=1
break}else throw k}q=l.gask().aUi(v.b)
p=J.S(q)
if(p.gae(q)){u=1
break}o=v.e,o=new C.by(o,C.N(o).i("by<1,2>")).gU(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.vb?5:6
break
case 5:u=7
return f.w8(A.eqF(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
eoD(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.jg(d,A.etY())
break A}v=x.f.b(d)
if(v)u=J.eR(d,"@path")
else u=!1
if(u)break A
if(v)u=J.D(J.w(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.jg(J.hI(d),A.etY())
break A}break A}return w},
eUf(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.e3b(d.x)
if((n==null?e:n).ad(0,B.bS)<0)return
w=C.as(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.eoD(s.e))throw C.y(A.cU("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aN,o,o,o))
r=A.eqB(d,s)
q=C.I(r,r.$ti.i("L.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
ae2:function ae2(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bIE:function bIE(d,e,f){this.a=d
this.b=e
this.c=f},
bIF:function bIF(d,e){this.a=d
this.b=e},
bIG:function bIG(d){this.a=d},
bIi:function bIi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIj:function bIj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIz:function bIz(d,e){this.a=d
this.b=e},
bIA:function bIA(d,e){this.a=d
this.b=e},
bIB:function bIB(d,e){this.a=d
this.b=e},
bIC:function bIC(d,e){this.a=d
this.b=e},
bIu:function bIu(d,e){this.a=d
this.b=e},
bIv:function bIv(d,e){this.a=d
this.b=e},
bIw:function bIw(d,e){this.a=d
this.b=e},
bIx:function bIx(d,e){this.a=d
this.b=e},
bIs:function bIs(d,e,f){this.a=d
this.b=e
this.c=f},
bIt:function bIt(d,e,f){this.a=d
this.b=e
this.c=f},
bIy:function bIy(d,e){this.a=d
this.b=e},
bID:function bID(d,e){this.a=d
this.b=e},
bIo:function bIo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bIn:function bIn(){},
bIp:function bIp(d,e,f){this.a=d
this.b=e
this.c=f},
bIq:function bIq(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bIr:function bIr(d,e,f){this.a=d
this.b=e
this.c=f},
bIk:function bIk(d){this.a=d},
bIl:function bIl(){},
bIh:function bIh(d){this.a=d},
bIm:function bIm(){},
aO1:function aO1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dRF:function dRF(){},
dNQ:function dNQ(){},
dYo(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
f3W(d){return A.ea_(d)},
ND(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hG(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.eXy(d)
break A}w=0/0
break A}return w},
eXy(d){var w=D.b.q(d),v=$.eyy()
if(!v.b.test(w))return 0/0
v=C.v8(w)
return v==null?0/0:v},
xE(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.eXp(d)
if(x.f.b(d)||x.j.b(d))return D.R.bn(A.e98(d),new A.dVy())
return J.a0(d)},
eXp(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.p(D.k.aa(d))
w=D.k.p(d)
return D.b.cS(w,".0")?D.b.a_(w,0,w.length-2):w},
e98(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bC(v)
break A}if(x.f.b(d)){w=C.K(x.N,x.X)
for(u=J.dw(d),u=u.gU(u);u.t();){t=u.gC(u)
w.n(0,J.a0(t.a),A.e98(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.ag(d);u.t();)w.push(A.e98(u.gC(u)))
break A}w=d
break A}return w},
f9I(d,e){var w=null,v="Value does not match required pattern.",u=A.f0z(A.xE(e)),t=A.xE(d)
if(new C.tC(t).gD(0)>4096)return new A.iz(!1,v,w,w)
return u.b.test(t)?B.wN:new A.iz(!1,v,w,w)},
f9F(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.aq(d)
break A}w=0
break A}v=A.ND(e)
u=A.ND(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.iz(!1,"Minimum length is "+A.xE(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.iz(!1,"Maximum length is "+A.xE(u)+".",t,t)
return B.wN},
f9G(d,e,f){var w,v,u=null,t=A.ND(d)
if(!isFinite(t))return new A.iz(!1,"Value must be a valid number.",u,u)
w=A.ND(e)
v=A.ND(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.iz(!1,"Minimum value is "+A.xE(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.iz(!1,"Maximum value is "+A.xE(v)+".",u,u)
return B.wN},
epL(d,e){var w=null
if(x.j.b(e)&&J.aq(e)>=2)return e
throw C.y(A.jh(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
f2l(d,e){var w,v,u,t,s,r,q,p=new A.bl8().arM(0,A.xE(d))
if(!D.c.aN(p,new A.dX2()))return new C.ab(p,A.f2A(),C.a2(p).i("ab<1,c>")).hy(0)
w=x.N
v=A.a8f(e.a,e.b,e.x,new A.ahH(256,null,C.K(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.J)(p),++r){q=p[r]
if(s.b(q))u.push(v.a4F(v.TZ(q),0))
else u.push(q)}return A.A3(new A.dX3(u),w)},
f5b(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.q(d).length===0)return t
w=C.jT(D.b.q(d))
if(w==null)throw C.y(A.jh("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.gew().toLowerCase()
if(!B.dSO.k(0,v))throw C.y(A.jh(D.b.gae(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.jh("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
f_8(d,e,f,g,h,i,j){var w=new A.dTP(j),v=new A.dTN()
return C.a6(["required",w.$1(new A.dTD()),"regex",w.$1(new A.dTE()),"length",w.$1(new A.dTF()),"numeric",w.$1(new A.dTG()),"email",w.$1(new A.dTH()),"formatString",new A.dTI(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dTJ(g),"and",new A.dTK(i),"or",new A.dTL(i),"not",new A.dTM(i)],x.N,x.jZ)},
awX:function awX(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dVy:function dVy(){},
dX2:function dX2(){},
dX3:function dX3(d){this.a=d},
dX1:function dX1(){},
dTP:function dTP(d){this.a=d},
dTQ:function dTQ(d,e){this.a=d
this.b=e},
dTN:function dTN(){},
dTO:function dTO(d){this.a=d},
dTD:function dTD(){},
dTE:function dTE(){},
dTF:function dTF(){},
dTG:function dTG(){},
dTH:function dTH(){},
dTI:function dTI(){},
dTJ:function dTJ(d){this.a=d},
dTK:function dTK(d){this.a=d},
dTL:function dTL(d){this.a=d},
dTM:function dTM(d){this.a=d},
f6z(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.ebH(A.e9R(d),A.etl(),new A.e0A())
if(w==null)w=u
return w}catch(v){return u}},
eoW(d){var w
if(d==null)return null
w=A.ND(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.K(D.k.aa(w),0,20)},
f2k(d,e,f,g){var w,v,u=A.ND(d)
if(!isFinite(u))return""
w=A.eIy(g)
v=A.eoW(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.dYo(f))w.f=w.e=0
return w.EZ(u)},
f2i(d,e,f,g,h){var w,v,u,t=A.ND(d)
if(!isFinite(t))return""
w=A.xE(e)
v=A.eoW(f)
if(v==null)v=2
u=A.eIz(v,h,w.toUpperCase())
if(g!=null&&!A.dYo(g))u.f=u.e=0
return u.EZ(t)},
eXH(d){var w=A.eXD(d)
if(w==null||!A.eVo(d,w.b))return null
return w},
eVo(d,e){var w,v,u,t=$.eAg().br(d)
if(t==null)return!1
w=new A.dO6(t)
v=!1
if(J.D(w.$1(1),C.cW(e)))if(J.D(w.$1(2),C.cO(e)))if(J.D(w.$1(3),C.dk(e))){u=w.$1(4)
if(u==null)u=C.jp(e)
if(J.D(u,C.jp(e))){u=w.$1(5)
if(u==null)u=C.kP(e)
if(J.D(u,C.kP(e))){w=w.$1(6)
if(w==null)w=C.C_(e)
w=J.D(w,C.C_(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
eXD(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.ej(d)
if(l==null)return m
w=$.eA5().br(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.bhi(C.cW(l),C.cO(l),C.dk(l),C.jp(l),C.kP(l),C.C_(l),C.aFN(l),l.b)
return new C.ana(t,t)}s=l.d4()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eV(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eV(v,m,m)}n=q*(p*60+o)}else n=0
return new C.ana(s,s.eI(C.cI(0,0,0,n,0).a))},
eYX(d){var w=new A.dRE()
return C.n(w.$2(C.cW(d),4))+"-"+C.n(w.$1(C.cO(d)))+"-"+C.n(w.$1(C.dk(d)))+"T"+C.n(w.$1(C.jp(d)))+":"+C.n(w.$1(C.kP(d)))+":"+C.n(w.$1(C.C_(d)))+"."+C.n(w.$2(C.aFN(d),3))+"Z"},
f2j(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.dYo(d))return""
w=A.eXH(A.xE(d))
if(w==null)return""
v=A.dYo(f)?A.xE(f):""
if(v==="ISO")return A.eYX(w.a)
u=w.b
t=$.eoM
if(t==null)t=$.eoM=C.a6(["en_ISO",A.cz(B.di,B.cpa,B.ch8,B.jJ,B.fA,0,3,D.ej,"en_ISO",B.bt,D.dk,B.kU,D.mw,B.dj,B.eM,D.ej,B.bt,D.dk,D.mw,B.eM,B.eL,B.cCk,B.eL,B.aZ,o),"af",A.cz(B.cm_,B.cyr,B.cp,B.caP,B.cnq,6,5,B.afF,"af",B.bt,B.aa5,B.cnf,B.a7i,B.lz,B.af5,B.afF,B.bt,B.aa5,B.a7i,B.af5,B.abi,B.c9,B.abi,B.aZ,o),"am",A.cz(B.cnH,B.FK,B.cp,B.c6p,B.cDw,6,5,B.adQ,"am",B.aec,B.a6J,B.cbe,B.a8U,B.cka,B.aeg,B.adQ,B.aec,B.a6J,B.a8U,B.aeg,B.a6x,B.jI,B.a6x,B.aZ,o),"ar",A.cz(B.Qc,B.Qv,B.Q9,B.Q7,B.Qn,5,4,B.pI,"ar",B.Gd,B.vl,B.vi,B.pI,B.vi,B.kS,B.pI,B.Gd,B.vl,B.pI,B.kS,B.kS,B.jI,B.kS,B.z5,o),"ar_DZ",A.cz(B.Qc,B.Qv,B.Q9,B.Q7,B.Qn,5,4,B.Gf,"ar_DZ",B.acz,B.vl,B.vi,B.Gf,B.vi,B.kS,B.Gf,B.acz,B.vl,B.Gf,B.kS,B.kS,B.jI,B.kS,B.z5,o),"ar_EG",A.cz(B.Qc,B.Qv,B.Q9,B.Q7,B.Qn,5,4,B.pI,"ar_EG",B.Gd,B.vl,B.vi,B.pI,B.vi,B.kS,B.pI,B.Gd,B.vl,B.pI,B.kS,B.kS,B.jI,B.kS,B.z5,"\u0660"),"as",A.cz(B.cGt,B.cEw,B.cp,B.cwe,B.cFn,6,5,B.a80,"as",B.a6f,B.abF,B.cYL,B.acG,B.cST,B.aaO,B.a80,B.a6f,B.abF,B.acG,B.aaO,B.ach,B.c8e,B.ach,B.ly,"\u09e6"),"az",A.cz(B.mB,B.cIA,B.cp,B.cSz,B.cWC,0,6,B.a9G,"az",B.eN,B.ae8,B.ct3,B.aev,B.cm5,B.cd5,B.a9G,B.eN,B.ae8,B.aev,B.cX3,B.aed,B.c9,B.aed,B.aZ,o),"be",A.cz(B.jH,B.cJy,B.ch,B.ci6,B.cjt,0,6,B.cWx,"be",B.ag_,B.a7h,B.cmz,B.cro,B.cIP,B.a89,B.csJ,B.ag_,B.a7h,B.cah,B.a89,B.abS,B.ckO,B.abS,B.aZ,o),"bg",A.cz(B.jH,B.caf,B.ch,B.cRk,B.cvC,0,3,B.a8E,"bg",B.ae4,B.Gj,B.cJf,B.acn,B.cjW,B.Gv,B.a8E,B.ae4,B.Gj,B.acn,B.Gv,B.acg,B.ctx,B.acg,B.aZ,o),"bm",A.cz(B.di,B.cf1,B.cp,B.ccW,B.ckv,0,6,B.afC,"bm",B.a8R,B.agA,B.cQp,B.a9K,B.cje,B.adW,B.afC,B.a8R,B.agA,B.a9K,B.adW,B.a9X,B.c9,B.a9X,B.aZ,o),"bn",A.cz(B.di,B.zl,B.cp,B.cEs,B.c7u,6,5,B.aep,"bn",B.ae6,B.a8C,B.ago,B.cPe,B.ago,B.a8o,B.aep,B.ae6,B.a8C,B.c9H,B.a8o,B.ae5,B.jI,B.ae5,B.aZ,"\u09e6"),"br",A.cz(B.ccd,B.FK,B.vs,B.crF,B.cFi,0,6,B.aa9,"br",B.a8i,B.a88,B.cas,B.a9o,B.cs2,B.a9T,B.aa9,B.a8i,B.a88,B.a9o,B.a9T,B.afx,B.c9,B.afx,B.aZ,o),"bs",A.cz(B.z7,B.cyi,B.aey,B.cbI,B.a7Y,0,6,B.agJ,"bs",B.cud,B.a6d,B.cXY,B.aem,B.cjg,B.F8,B.agJ,B.rw,B.Fu,B.aem,B.F8,B.Fw,B.c9,B.Fw,B.aZ,o),"ca",A.cz(B.z7,B.cdO,B.vs,B.cIC,B.cul,0,3,B.cac,"ca",B.acb,B.Fq,B.cGj,B.c5g,B.cD9,B.Fq,B.cHm,B.acb,B.Fq,B.ce8,B.Fq,B.adJ,B.QV,B.adJ,B.aZ,o),"chr",A.cz(B.cSD,B.rL,B.ch,B.c5K,B.fA,0,6,B.a7r,"chr",B.abV,B.a6n,B.ct6,B.aas,B.dj,B.ah8,B.a7r,B.abV,B.a6n,B.aas,B.ah8,B.adO,B.jI,B.adO,B.aZ,o),"cs",A.cz(B.cDF,B.cn0,B.cp,B.ci0,B.cIu,0,3,B.cOO,"cs",B.eN,B.aeY,B.cgH,B.afL,B.dj,B.a6l,B.cbS,B.eN,B.aeY,B.afL,B.a6l,B.acV,B.c9v,B.acV,B.aZ,o),"cy",A.cz(B.cvT,B.abc,B.aey,B.cHi,B.cdR,0,3,B.a9W,"cy",B.ae3,B.aeE,B.cE3,B.c8W,B.ce6,B.csQ,B.a9W,B.ae3,B.aeE,B.cgC,B.cyY,B.a71,B.c9,B.a71,B.aZ,o),"da",A.cz(B.mB,B.ces,B.cp,B.cbY,B.vj,0,3,B.a7g,"da",B.bt,B.mx,B.vo,B.abd,B.ctC,B.a9i,B.a7g,B.bt,B.mx,B.abd,B.a9i,B.pw,B.Ge,B.pw,B.aZ,o),"de",A.cz(B.di,B.FF,B.ch,B.pC,B.pC,0,3,B.Fd,"de",B.bt,B.pA,B.Gs,B.aer,B.dj,B.PR,B.Fd,B.bt,B.pA,B.Fl,B.QW,B.vG,B.c9,B.vG,B.aZ,o),"de_AT",A.cz(B.di,B.FF,B.ch,B.pC,B.pC,0,3,B.agH,"de_AT",B.bt,B.pA,B.Gs,B.cnB,B.dj,B.PR,B.agH,B.bt,B.pA,B.ca6,B.QW,B.vG,B.c9,B.vG,B.aZ,o),"de_CH",A.cz(B.di,B.FF,B.ch,B.pC,B.pC,0,3,B.Fd,"de_CH",B.bt,B.pA,B.Gs,B.aer,B.dj,B.PR,B.Fd,B.bt,B.pA,B.Fl,B.QW,B.vG,B.c9,B.vG,B.aZ,o),"el",A.cz(B.cuh,B.Qa,B.cCb,B.cNZ,B.cra,0,3,B.ctJ,"el",B.agU,B.acR,B.cEb,B.c6S,B.cUF,B.a7B,B.cM_,B.agU,B.acR,B.crN,B.a7B,B.a6N,B.iq,B.a6N,B.aZ,o),"en",A.cz(B.di,B.rL,B.ch,B.jJ,B.fA,6,5,D.ej,"en",B.bt,D.dk,B.kU,D.mw,B.dj,B.eM,D.ej,B.bt,D.dk,D.mw,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_AU",A.cz(B.jH,B.zs,B.ch,B.jJ,B.fA,0,6,D.ej,"en_AU",B.bt,B.csI,B.kU,B.cki,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_CA",A.cz(B.kR,B.cnm,B.ch,B.jJ,B.fA,6,5,D.ej,"en_CA",B.bt,D.dk,B.kU,D.mw,B.dj,B.eM,D.ej,B.bt,D.dk,D.mw,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_GB",A.cz(B.jH,B.zb,B.ch,B.jJ,B.fA,0,3,D.ej,"en_GB",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.c9,B.eL,B.aZ,o),"en_IE",A.cz(B.kR,B.FK,B.ch,B.jJ,B.fA,0,3,D.ej,"en_IE",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.c9,B.eL,B.aZ,o),"en_IN",A.cz(B.jH,B.abc,B.ch,B.jJ,B.fA,6,5,D.ej,"en_IN",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.iq,B.eL,B.ly,o),"en_MY",A.cz(B.jH,B.zb,B.ch,B.jJ,B.fA,0,6,D.ej,"en_MY",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_NZ",A.cz(B.jH,B.zb,B.ch,B.jJ,B.fA,0,6,D.ej,"en_NZ",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_SG",A.cz(B.jH,B.zs,B.ch,B.jJ,B.fA,6,5,D.ej,"en_SG",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_US",A.cz(B.di,B.rL,B.ch,B.jJ,B.fA,6,5,D.ej,"en_US",B.bt,D.dk,B.kU,D.mw,B.dj,B.eM,D.ej,B.bt,D.dk,D.mw,B.eM,B.eL,B.iq,B.eL,B.aZ,o),"en_ZA",A.cz(B.jH,B.cgN,B.ch,B.jJ,B.fA,6,5,D.ej,"en_ZA",B.bt,D.dk,B.kU,B.iW,B.dj,B.eM,D.ej,B.bt,D.dk,B.iW,B.eM,B.eL,B.c9,B.eL,B.aZ,o),"es",A.cz(B.z7,B.Qj,B.ch,B.zr,B.ac6,0,3,B.mH,"es",B.mz,B.Gm,B.a92,B.pE,B.ip,B.mC,B.mH,B.mz,B.Gm,B.pE,B.mC,B.mF,B.QV,B.mF,B.aZ,o),"es_419",A.cz(B.kR,B.Qj,B.ch,B.zr,B.nX,0,3,B.mH,"es_419",B.mz,B.io,B.Fo,B.pE,B.ip,B.mC,B.mH,B.mz,B.io,B.pE,B.mC,B.mF,B.iq,B.mF,B.aZ,o),"es_ES",A.cz(B.z7,B.Qj,B.ch,B.zr,B.ac6,0,3,B.mH,"es_ES",B.mz,B.Gm,B.a92,B.pE,B.ip,B.mC,B.mH,B.mz,B.Gm,B.pE,B.mC,B.mF,B.QV,B.mF,B.aZ,o),"es_MX",A.cz(B.z7,B.cfm,B.ch,B.zr,B.nX,6,5,B.mH,"es_MX",B.mz,B.io,B.Fo,B.a9J,B.ip,B.mC,B.mH,B.mz,B.io,B.a9J,B.mC,B.mF,B.iq,B.mF,B.aZ,o),"es_US",A.cz(B.kR,B.czX,B.ch,B.zr,B.nX,6,5,B.mH,"es_US",B.mz,B.io,B.cOw,B.pE,B.ip,B.mC,B.mH,B.mz,B.io,B.pE,B.mC,B.mF,B.iq,B.mF,B.aZ,o),"et",A.cz(B.di,B.cAg,B.cp,B.cwC,B.czV,0,3,B.a8d,"et",B.aaT,B.GF,B.vo,B.agZ,B.lz,B.GF,B.a8d,B.aaT,B.GF,B.agZ,B.GF,B.a6h,B.c9,B.a6h,B.aZ,o),"eu",A.cz(B.cDf,B.c69,B.cb3,B.cTF,B.cim,0,3,B.a86,"eu",B.aaz,B.agP,B.ceL,B.a8I,B.cjq,B.a9g,B.a86,B.aaz,B.agP,B.a8I,B.a9g,B.abq,B.ab7,B.abq,B.aZ,o),"fa",A.cz(B.cCI,B.cNc,B.chV,B.cbg,B.crd,5,4,B.cmC,"fa",B.ac9,B.a6a,B.cFa,B.Q2,B.cUR,B.FQ,B.Q2,B.ac9,B.a6a,B.Q2,B.FQ,B.FQ,B.afb,B.FQ,B.c8q,"\u06f0"),"fi",A.cz(B.cex,B.cSO,B.cp,B.cXH,B.cwL,0,3,B.cia,"fi",B.a6u,B.af3,B.cni,B.a6P,B.crm,B.a6M,B.cdG,B.a6u,B.af3,B.a6P,B.a6M,B.cA0,B.cgU,B.cL_,B.aZ,o),"fil",A.cz(B.jH,B.rL,B.ch,B.jJ,B.fA,6,5,B.GG,"fil",B.vr,B.pB,B.a8S,B.vr,B.dj,B.pB,B.GG,B.ag1,B.pB,B.vr,B.pB,B.FA,B.iq,B.FA,B.aZ,o),"fr",A.cz(B.di,B.FK,B.vs,B.QU,B.Q8,0,3,B.vp,"fr",B.bt,B.io,B.R0,B.Fn,B.ip,B.vC,B.vp,B.bt,B.io,B.Fn,B.vC,B.vt,B.c9,B.vt,B.aZ,o),"fr_CA",A.cz(B.kR,B.adS,B.vs,B.QU,B.Q8,6,5,B.vp,"fr_CA",B.bt,B.io,B.R0,B.a8c,B.ip,B.vC,B.vp,B.bt,B.io,B.a8c,B.vC,B.vt,B.c8p,B.vt,B.aZ,o),"fr_CH",A.cz(B.di,B.a7w,B.vs,B.QU,B.Q8,0,3,B.vp,"fr_CH",B.bt,B.io,B.R0,B.Fn,B.ip,B.vC,B.vp,B.bt,B.io,B.Fn,B.vC,B.vt,B.chr,B.vt,B.aZ,o),"fur",A.cz(B.cdr,B.cht,B.cp,B.aft,B.aft,0,6,B.a9C,"fur",B.a7U,B.io,B.c7w,B.aaS,B.ip,B.abJ,B.a9C,B.a7U,B.io,B.aaS,B.abJ,B.afN,B.c9,B.afN,B.aZ,o),"ga",A.cz(B.cmB,B.Qa,B.cp,B.cMY,B.cob,0,3,B.a91,"ga",B.agX,B.agI,B.c8b,B.a7S,B.co3,B.ah0,B.a91,B.agX,B.agI,B.a7S,B.ah0,B.aeX,B.c9,B.aeX,B.aZ,o),"gl",A.cz(B.kR,B.c9Y,B.ch,B.cmc,B.nX,0,3,B.a6V,"gl",B.csC,B.cTM,B.Fo,B.aa0,B.ip,B.abO,B.a6V,B.ci1,B.cmO,B.aa0,B.abO,B.afy,B.c9,B.afy,B.aZ,o),"gsw",A.cz(B.caG,B.FF,B.cp,B.pC,B.pC,0,3,B.adN,"gsw",B.bt,B.pA,B.Gs,B.Fl,B.dj,B.a7k,B.adN,B.bt,B.pA,B.Fl,B.a7k,B.aes,B.c9,B.aes,B.aZ,o),"gu",A.cz(B.di,B.zl,B.cp,B.cpC,B.cti,6,5,B.a8T,"gu",B.a9k,B.af7,B.cio,B.aeP,B.dj,B.aeb,B.a8T,B.a9k,B.af7,B.aeP,B.aeb,B.a85,B.aci,B.a85,B.ly,o),"haw",A.cz(B.di,B.zs,B.cp,B.a87,B.a87,6,5,B.a8g,"haw",B.eN,D.dk,B.dj,B.ad_,B.dj,B.abt,B.a8g,B.eN,D.dk,B.ad_,B.abt,B.ag4,B.iq,B.ag4,B.aZ,o),"he",A.cz(B.di,B.aeJ,B.ch,B.a8O,B.aap,6,5,B.FP,"he",B.eN,B.Fj,B.a7n,B.Fy,B.dj,B.Gi,B.FP,B.eN,B.Fj,B.Fy,B.Gi,B.FL,B.GB,B.FL,B.z5,o),"hi",A.cz(B.jH,B.zs,B.ch,B.cNf,B.c9j,6,5,B.a74,"hi",B.aaJ,B.FM,B.cHy,B.a9c,B.cGE,B.a8k,B.a74,B.aaJ,B.FM,B.a9c,B.a8k,B.a9h,B.jI,B.a9h,B.ly,o),"hr",A.cz(B.di,B.cdb,B.cp,B.c8x,B.csP,0,6,B.cKV,"hr",B.a7o,B.a6d,B.vo,B.afp,B.cTT,B.F8,B.cGI,B.a7o,B.Fu,B.afp,B.F8,B.Fw,B.cvY,B.Fw,B.aZ,o),"hu",A.cz(B.ciC,B.coG,B.cp,B.cMQ,B.ciG,0,3,B.a6m,"hu",B.ace,B.a6r,B.c7L,B.a9F,B.c8R,B.aaW,B.a6m,B.ace,B.a6r,B.a9F,B.aaW,B.ags,B.GB,B.ags,B.aZ,o),"hy",A.cz(B.cbq,B.cGZ,B.ch,B.cmw,B.clJ,0,6,B.ce_,"hy",B.aau,B.a8w,B.cal,B.abb,B.cmR,B.abE,B.cEz,B.aau,B.a8w,B.abb,B.abE,B.a8B,B.c9,B.a8B,B.aZ,o),"id",A.cz(B.di,B.afl,B.cp,B.agF,B.ab4,6,5,B.Gl,"id",B.bt,B.Fp,B.abR,B.Ff,B.lz,B.Gz,B.Gl,B.bt,B.Fp,B.Ff,B.Gz,B.FH,B.Ge,B.FH,B.aZ,o),"in",A.cz(B.di,B.afl,B.cp,B.agF,B.ab4,6,5,B.Gl,"in",B.bt,B.Fp,B.abR,B.Ff,B.lz,B.Gz,B.Gl,B.bt,B.Fp,B.Ff,B.Gz,B.FH,B.Ge,B.FH,B.aZ,o),"is",A.cz(B.chG,B.cHN,B.ch,B.cnt,B.vj,0,3,B.aez,"is",B.ab6,B.ad0,B.cXP,B.ah9,B.cfD,B.adR,B.aez,B.ab6,B.ad0,B.ah9,B.adR,B.a9m,B.c9,B.a9m,B.aZ,o),"it",A.cz(B.a9w,B.clI,B.rF,B.a8n,B.nX,0,3,B.GD,"it",B.Ft,B.Gp,B.GC,B.Fi,B.ip,B.Fc,B.GD,B.Ft,B.Gp,B.Fi,B.Fc,B.FI,B.c9,B.FI,B.aZ,o),"it_CH",A.cz(B.a9w,B.a7w,B.rF,B.a8n,B.nX,0,3,B.GD,"it_CH",B.Ft,B.Gp,B.GC,B.Fi,B.ip,B.Fc,B.GD,B.Ft,B.Gp,B.Fi,B.Fc,B.FI,B.c9,B.FI,B.aZ,o),"iw",A.cz(B.di,B.aeJ,B.ch,B.a8O,B.aap,6,5,B.FP,"iw",B.eN,B.Fj,B.a7n,B.Fy,B.dj,B.Gi,B.FP,B.eN,B.Fj,B.Fy,B.Gi,B.FL,B.GB,B.FL,B.z5,o),"ja",A.cz(B.c6_,B.cEv,B.cp,B.a9j,B.a9j,6,5,B.ir,"ja",B.eN,B.FR,B.crP,B.ir,B.dj,B.FR,B.ir,B.eN,B.FR,B.ir,B.FR,B.a94,B.cw1,B.a94,B.aZ,o),"ka",A.cz(B.mB,B.cok,B.ch,B.cKJ,B.cEp,0,6,B.a7T,"ka",B.acv,B.a6O,B.cbE,B.aaF,B.cgq,B.aeO,B.a7T,B.acv,B.a6O,B.aaF,B.aeO,B.agN,B.c9,B.agN,B.aZ,o),"kk",A.cz(B.di,B.c7j,B.ch,B.ccS,B.c7H,0,6,B.ckh,"kk",B.af8,B.a65,B.cJ6,B.a6p,B.cBN,B.a8z,B.c6l,B.af8,B.a65,B.a6p,B.a8z,B.a99,B.c9,B.a99,B.aZ,o),"km",A.cz(B.mB,B.Qa,B.ch,B.ccb,B.cru,6,5,B.Fm,"km",B.agY,B.a8u,B.a6G,B.Fm,B.a6G,B.a9y,B.Fm,B.agY,B.a8u,B.Fm,B.a9y,B.chR,B.jI,B.cG2,B.aZ,o),"kn",A.cz(B.mB,B.cKZ,B.cp,B.cTa,B.cih,6,5,B.abY,"kn",B.a7v,B.a7L,B.cgw,B.adL,B.chX,B.ae9,B.abY,B.a7v,B.a7L,B.adL,B.ae9,B.aa3,B.aci,B.aa3,B.ly,o),"ko",A.cz(B.cbN,B.cSI,B.cp,B.cGW,B.fA,6,5,B.vx,"ko",B.vx,B.Gx,B.c9n,B.vx,B.cUY,B.Gx,B.vx,B.vx,B.Gx,B.vx,B.Gx,B.aar,B.csy,B.aar,B.aZ,o),"ky",A.cz(B.cnM,B.cDW,B.cp,B.cGq,B.cl1,0,6,B.a95,"ky",B.FC,B.a7x,B.cH2,B.cfk,B.cqU,B.agy,B.cM4,B.FC,B.a7x,B.cjO,B.agy,B.ab1,B.c9,B.ab1,B.aZ,o),"ln",A.cz(B.c5Y,B.cBS,B.cp,B.ciu,B.cqi,0,6,B.a9b,"ln",B.agK,B.abw,B.cIl,B.adP,B.cp4,B.a7J,B.a9b,B.agK,B.abw,B.adP,B.a7J,B.a7E,B.c9,B.a7E,B.aZ,o),"lo",A.cz(B.ckd,B.cug,B.ch,B.cEo,B.cfb,6,5,B.a72,"lo",B.eN,B.a82,B.cVl,B.a6g,B.coz,B.a9a,B.a72,B.eN,B.a82,B.a6g,B.a9a,B.a76,B.cGf,B.a76,B.aZ,o),"lt",A.cz(B.cij,B.c6N,B.cp,B.cds,B.a7H,0,3,B.cOG,"lt",B.afE,B.a77,B.cfJ,B.aex,B.cEg,B.ah5,B.cmL,B.afE,B.a77,B.aex,B.ah5,B.adT,B.c9,B.adT,B.aZ,o),"lv",A.cz(B.coh,B.ckS,B.cp,B.cBX,B.cKY,0,6,B.a6X,"lv",B.bt,B.aaQ,B.cdJ,B.aeV,B.cVs,B.cl_,B.a6X,B.bt,B.aaQ,B.aeV,B.cg8,B.cGL,B.c9,B.cd0,B.aZ,o),"mg",A.cz(B.di,B.c94,B.cp,B.cnw,B.fA,0,6,B.a8P,"mg",B.bt,B.aeG,B.clQ,B.ab5,B.ip,B.af9,B.a8P,B.bt,B.aeG,B.ab5,B.af9,B.afG,B.c9,B.afG,B.aZ,o),"mk",A.cz(B.cGw,B.ceo,B.ch,B.ccL,B.cYr,0,6,B.abu,"mk",B.FG,B.Gj,B.c7D,B.a64,B.c6u,B.a98,B.abu,B.FG,B.Gj,B.a64,B.a98,B.ab2,B.c9,B.ab2,B.aZ,o),"ml",A.cz(B.di,B.cV5,B.ch,B.cwo,B.cmi,6,5,B.afA,"ml",B.acC,B.ck9,B.aeB,B.aaw,B.aeB,B.a9S,B.afA,B.acC,B.cf2,B.aaw,B.a9S,B.cuR,B.cEy,B.cYg,B.ly,o),"mn",A.cz(B.cL5,B.cpG,B.cp,B.cuy,B.can,0,6,B.cgX,"mn",B.a7G,B.Fz,B.cgZ,B.a8K,B.cdi,B.Fz,B.cJQ,B.a7G,B.Fz,B.a8K,B.Fz,B.cY0,B.ab7,B.cNO,B.aZ,o),"mr",A.cz(B.mB,B.zl,B.ch,B.cUC,B.cgo,6,5,B.agn,"mr",B.aaY,B.FM,B.cEh,B.aeo,B.c6J,B.adM,B.agn,B.aaY,B.FM,B.aeo,B.adM,B.abf,B.jI,B.abf,B.ly,"\u0966"),"ms",A.cz(B.cmK,B.ctb,B.rF,B.agB,B.agB,0,6,B.abX,"ms",B.a81,B.agr,B.cgG,B.a8p,B.coN,B.acU,B.abX,B.a81,B.agr,B.a8p,B.acU,B.a9l,B.iq,B.a9l,B.aZ,o),"mt",A.cz(B.jH,B.cbz,B.cp,B.c8Z,B.cnF,6,5,B.afs,"mt",B.cqX,B.ciO,B.cpp,B.afv,B.lz,B.agi,B.afs,B.csL,B.cKq,B.afv,B.agi,B.a9_,B.c9,B.a9_,B.aZ,o),"my",A.cz(B.cqh,B.cF8,B.cp,B.caE,B.cKc,6,5,B.a9p,"my",B.abB,B.aaG,B.co1,B.a7C,B.dj,B.Gq,B.a9p,B.abB,B.aaG,B.a7C,B.Gq,B.Gq,B.c8F,B.Gq,B.aZ,"\u1040"),"nb",A.cz(B.kR,B.PP,B.ch,B.Qe,B.vj,0,3,B.vv,"nb",B.bt,B.mx,B.vo,B.QT,B.lz,B.vu,B.vv,B.bt,B.mx,B.PS,B.vu,B.pw,B.c9,B.pw,B.aZ,o),"ne",A.cz(B.cYW,B.c8l,B.rF,B.act,B.act,6,5,B.GE,"ne",B.crW,B.agE,B.ac3,B.GE,B.ac3,B.a6e,B.GE,B.c9s,B.agE,B.GE,B.a6e,B.a6K,B.c9,B.a6K,B.aZ,"\u0966"),"nl",A.cz(B.kR,B.cna,B.ch,B.cL4,B.cc7,0,3,B.ag8,"nl",B.bt,B.acc,B.ciz,B.aba,B.lz,B.a8y,B.ag8,B.bt,B.acc,B.aba,B.a8y,B.abP,B.c9,B.abP,B.aZ,o),"no",A.cz(B.kR,B.PP,B.ch,B.Qe,B.vj,0,3,B.vv,"no",B.bt,B.mx,B.vo,B.QT,B.lz,B.vu,B.vv,B.bt,B.mx,B.PS,B.vu,B.pw,B.c9,B.pw,B.aZ,o),"no_NO",A.cz(B.kR,B.PP,B.ch,B.Qe,B.vj,0,3,B.vv,"no_NO",B.bt,B.mx,B.vo,B.QT,B.lz,B.vu,B.vv,B.bt,B.mx,B.PS,B.vu,B.pw,B.c9,B.pw,B.aZ,o),"nyn",A.cz(B.di,B.zb,B.cp,B.ciL,B.fA,0,6,B.afT,"nyn",B.bt,B.afw,B.cxv,B.aaq,B.lz,B.afc,B.afT,B.bt,B.afw,B.aaq,B.afc,B.acf,B.c9,B.acf,B.aZ,o),"or",A.cz(B.di,B.rL,B.ch,B.czf,B.fA,6,5,B.Gc,"or",B.a8Y,B.a7t,B.ckl,B.Gc,B.dj,B.acH,B.Gc,B.a8Y,B.a7t,B.Gc,B.acH,B.afd,B.jI,B.afd,B.ly,o),"pa",A.cz(B.di,B.zs,B.rF,B.cbb,B.cvz,6,5,B.abH,"pa",B.aej,B.aa7,B.clP,B.abN,B.cU_,B.a7R,B.abH,B.aej,B.aa7,B.abN,B.a7R,B.acN,B.jI,B.acN,B.ly,o),"pl",A.cz(B.mB,B.cyk,B.rF,B.cBL,B.cEk,0,3,B.cbT,"pl",B.cGT,B.cUO,B.cGn,B.aaN,B.crM,B.aeU,B.csr,B.cdU,B.cmQ,B.aaN,B.aeU,B.a8b,B.c9,B.a8b,B.aZ,o),"ps",A.cz(B.cNj,B.cmx,B.cp,B.cta,B.crI,5,4,B.a78,"ps",B.cbR,D.dk,B.aco,B.a78,B.aco,B.F7,B.coJ,B.c9L,D.dk,B.cbh,B.F7,B.F7,B.afb,B.F7,B.c7s,"\u06f0"),"pt",A.cz(B.di,B.a79,B.cp,B.R2,B.nX,6,5,D.jG,"pt",B.bt,P.pD,B.GC,N.rH,B.ip,M.zn,D.jG,B.bt,P.pD,N.rH,M.zn,O.rJ,B.c9,O.rJ,B.aZ,o),"pt_BR",A.cz(B.di,B.a79,B.cp,B.R2,B.nX,6,5,D.jG,"pt_BR",B.bt,P.pD,B.GC,N.rH,B.ip,M.zn,D.jG,B.bt,P.pD,N.rH,M.zn,O.rJ,B.c9,O.rJ,B.aZ,o),"pt_PT",A.cz(B.kR,B.cWG,B.ch,B.R2,B.nX,6,2,D.jG,"pt_PT",B.bt,P.pD,B.Fo,N.rH,B.ip,B.ac4,D.jG,B.bt,P.pD,N.rH,B.ac4,O.rJ,B.c9,O.rJ,B.aZ,o),"ro",A.cz(B.kR,B.cqN,B.ch,B.cjv,B.ccw,0,6,B.aet,"ro",B.aaf,B.io,B.cIQ,B.a7M,B.cPz,B.aaC,B.aet,B.aaf,B.io,B.a7M,B.aaC,B.acl,B.c9,B.acl,B.aZ,o),"ru",A.cz(B.di,B.cpQ,B.ch,B.cVV,B.c5q,0,3,B.cXQ,"ru",B.FC,B.acA,B.aa_,B.cTY,B.agf,B.abU,B.a95,B.FC,B.acA,B.cWM,B.abU,B.af6,B.c9,B.af6,B.aZ,o),"si",A.cz(B.cSt,B.cPk,B.cp,B.c5z,B.cN8,0,6,B.Gk,"si",B.aaL,B.ag2,B.cJt,B.Gk,B.cqZ,B.a8D,B.Gk,B.aaL,B.ag2,B.Gk,B.a8D,B.abp,B.Ge,B.abp,B.aZ,o),"sk",A.cz(B.di,B.cu7,B.vs,B.cf7,B.cdy,0,3,B.cNE,"sk",B.rw,B.a7W,B.cTN,B.agR,B.dj,B.afe,B.cd4,B.rw,B.a7W,B.agR,B.afe,B.acT,B.GB,B.acT,B.aZ,o),"sl",A.cz(B.crl,B.c9F,B.rF,B.cFx,B.a7H,0,6,B.ah6,"sl",B.rw,B.af2,B.cfE,B.a8V,B.clm,B.aeQ,B.ah6,B.rw,B.af2,B.a8V,B.aeQ,B.ac1,B.c9,B.ac1,B.aZ,o),"sq",A.cz(B.ci3,B.cFr,B.ch,B.cmJ,B.clz,0,6,B.agm,"sq",B.aef,B.a6D,B.clL,B.ag5,B.csF,B.adK,B.agm,B.aef,B.a6D,B.ag5,B.adK,B.a8G,B.cCL,B.a8G,B.aZ,o),"sr",A.cz(B.di,B.aac,B.cp,B.cYq,B.cBZ,0,6,B.adV,"sr",B.FG,B.afo,B.ceG,B.aff,B.cb4,B.agg,B.adV,B.FG,B.afo,B.aff,B.agg,B.ae0,B.c9,B.ae0,B.aZ,o),"sr_Latn",A.cz(B.di,B.aac,B.cp,B.cl5,B.a7Y,0,6,B.a8v,"sr_Latn",B.rw,B.Fu,B.cGk,B.a7I,B.cqM,B.a7m,B.a8v,B.rw,B.Fu,B.a7I,B.a7m,B.abr,B.c9,B.abr,B.aZ,o),"sv",A.cz(B.cCt,B.adS,B.cp,B.cNM,B.vj,0,3,B.acw,"sv",B.bt,B.mx,B.cfL,B.aeT,B.lz,B.a9E,B.acw,B.bt,B.mx,B.aeT,B.a9E,B.agS,B.c9,B.agS,B.aZ,o),"sw",A.cz(B.jH,B.zb,B.cp,B.cSr,B.cja,0,6,B.a9V,"sw",B.bt,D.dk,B.aal,B.aab,B.aal,B.F9,B.a9V,B.bt,D.dk,B.aab,B.F9,B.F9,B.c9,B.F9,B.aZ,o),"ta",A.cz(B.di,B.zl,B.ch,B.c6g,B.cc9,6,5,B.a9z,"ta",B.abo,B.a7u,B.cYe,B.a8l,B.c7v,B.aew,B.a9z,B.abo,B.a7u,B.a8l,B.aew,B.aak,B.jI,B.aak,B.ly,o),"te",A.cz(B.di,B.c68,B.cp,B.ccC,B.c6c,6,5,B.aee,"te",B.ab8,B.afm,B.ckk,B.afV,B.cm4,B.aav,B.aee,B.ab8,B.afm,B.afV,B.aav,B.aaV,B.jI,B.aaV,B.ly,o),"th",A.cz(B.mB,B.cii,B.cp,B.chm,B.cSF,6,5,B.a8N,"th",B.Gr,B.aax,B.a83,B.Gr,B.a83,B.a84,B.a8N,B.Gr,B.aax,B.Gr,B.a84,B.a8f,B.cBw,B.a8f,B.aZ,o),"tl",A.cz(B.jH,B.rL,B.ch,B.jJ,B.fA,6,5,B.GG,"tl",B.vr,B.pB,B.a8S,B.vr,B.dj,B.pB,B.GG,B.ag1,B.pB,B.vr,B.pB,B.FA,B.iq,B.FA,B.aZ,o),"tr",A.cz(B.cig,B.cmZ,B.cp,B.c6P,B.cry,0,6,B.afU,"tr",B.acm,B.aaM,B.c9e,B.a8M,B.ce2,B.a73,B.afU,B.acm,B.aaM,B.a8M,B.a73,B.acy,B.c9,B.acy,B.aZ,o),"uk",A.cz(B.cvL,B.cUM,B.ch,B.cKb,B.cdK,0,6,B.cg7,"uk",B.csX,B.aeK,B.aa_,B.a9D,B.agf,B.Gv,B.c9c,B.clx,B.aeK,B.a9D,B.Gv,B.aei,B.c9,B.aei,B.aZ,o),"ur",A.cz(B.mB,B.cc6,B.cp,B.aaR,B.aaR,6,5,B.Fa,"ur",B.bt,D.dk,B.abZ,B.Fa,B.abZ,B.Fx,B.Fa,B.bt,D.dk,B.Fa,B.Fx,B.Fx,B.jI,B.Fx,B.aZ,o),"uz",A.cz(B.cpK,B.cs0,B.ch,B.cOL,B.cjN,0,6,B.cEY,"uz",B.aan,B.acM,B.chj,B.cWF,B.cWL,B.aa1,B.cPB,B.aan,B.acM,B.cso,B.aa1,B.agq,B.czP,B.agq,B.aZ,o),"vi",A.cz(B.coU,B.zl,B.c5m,B.cEa,B.cpy,0,6,B.cmf,"vi",B.eN,B.aaB,B.cXU,B.cl4,B.dj,B.a9q,B.agW,B.eN,B.aaB,B.agW,B.a9q,B.a7D,B.c9,B.a7D,B.aZ,o),"zh",A.cz(B.GA,B.a69,B.cp,B.vD,B.vD,0,6,B.Gt,"zh",B.eN,B.pH,B.acP,B.ir,B.a6y,B.FD,B.Gt,B.eN,B.pH,B.ir,B.FD,B.py,B.a9Z,B.py,B.aZ,o),"zh_CN",A.cz(B.GA,B.a69,B.cp,B.vD,B.vD,0,6,B.Gt,"zh_CN",B.eN,B.pH,B.acP,B.ir,B.a6y,B.FD,B.Gt,B.eN,B.pH,B.ir,B.FD,B.py,B.a9Z,B.py,B.aZ,o),"zh_HK",A.cz(B.GA,B.cm9,B.a9U,B.vD,B.vD,6,5,B.ir,"zh_HK",B.eN,B.pH,B.Q5,B.ir,B.dj,B.Fs,B.ir,B.eN,B.pH,B.ir,B.Fs,B.py,B.cXR,B.py,B.aZ,o),"zh_TW",A.cz(B.GA,B.cNg,B.a9U,B.aaZ,B.aaZ,6,5,B.ir,"zh_TW",B.eN,B.pH,B.Q5,B.ir,B.Q5,B.Fs,B.ir,B.eN,B.pH,B.ir,B.Fs,B.py,B.csw,B.py,B.aZ,o),"zu",A.cz(B.mB,B.rL,B.cp,B.fA,B.fA,6,5,B.a70,"zu",B.cmv,B.agd,B.ci5,B.a6I,B.dj,B.aek,B.a70,B.bt,B.agd,B.a6I,B.aek,B.abz,B.c9,B.abz,B.aZ,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gN(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a2(C.mY(u),7)
p=D.m.a2(C.jp(u),12)===0?12:D.m.a2(C.jp(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.h5(s,$.eyx(),new A.dX_(u,new A.dX0(),r,q,p),o)},
e0A:function e0A(){},
dO6:function dO6(d){this.a=d},
dRE:function dRE(){},
dX0:function dX0(){},
dX_:function dX_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f_9(d,e){var w=A.f6z(d)
return A.f_8(new A.dTy(w),new A.dTz(w),new A.dTA(w),e,new A.dTB(w),A.f2B(),new A.dTC())},
dTC:function dTC(){},
dTA:function dTA(d){this.a=d},
dTy:function dTy(d){this.a=d},
dTz:function dTz(d){this.a=d},
dTB:function dTB(d){this.a=d},
oT(d,e,f,g){return new A.lm(f,g,e,d)},
eBg(d){var w,v
if(d==="void")return B.ow
for(w=0;w<8;++w){v=B.cn9[w]
if(v.b===d)return v}return B.Wx},
uK(d,e,f,g,h,i,j){return new A.lT(h,j,e,g,d,i,f)},
eex(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gYF(),u=A.eCH(h,j,null),t=A.eeB(h,d,m),s=A.eeC(h,g,j,e,n),r=A.aue(e)
r.toString
w=x.G
w.a(r)
u=A.aue(u)
u.toString
return new A.io(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aP7,new C.rb(x.kz),m.i("@<0>").cw(n).i("io<1,2>"))},
eCH(d,e,f){return B.mK},
eCy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.eeB(i,d,r),t=A.eeC(i,h,m,f,a0),s=A.aue(f)
s.toString
w=x.G
w.a(s)
v=A.aue(l)
v.toString
return new A.io(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.rb(x.kz),r.i("@<0>").cw(a0).i("io<1,2>"))},
eeB(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.K(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.J)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.kY(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.W(0,r))C.az(A.kY(u+r+"'.",d,q,p,q,q))
n.n(0,r,s)}return C.kl(n,o,f)},
eeC(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ad(0,B.bS),n=x.N,m=C.K(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.J)(e),++s){w=e[s]
if(D.b.S(w.a,"@"))throw C.y(A.kY(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.ql){o=w.a
n=f.gYF()
throw C.y(A.kY("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.W(0,r))C.az(A.kY(t+r+"'.",d,q,p,q,q))
m.n(0,r,w)}return C.kl(m,n,h)},
eCJ(d,e){var w={},v=x.N,u=C.as(v)
w.a=!1
new A.bed(w,C.as(v),e,u).$1(d)
return new C.aWY(u,w.a)},
eCL(d,e,f){var w,v,u,t,s
if(D.b.S(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.S(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.D(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cS(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cS(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.D(v.h(e,"type"),"object"))if(w.b(t)){w=J.S(t)
w=w.gD(t)===1&&w.W(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.eCK(e,u)
return!1},
eCK(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cS(e,"/Checkable/properties/checks")||D.b.cS(e,s)
else w=!1
if(w)return!0
v=J.w(d,"items")
if(!x.f.b(v))return!1
w=J.S(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cS(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.df(t)
return w.W(t,"condition")&&w.W(t,"message")}return!1},
bee(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.as(x.N)
for(v=J.ag(J.iZ(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.aue.k(0,u)&&!B.I1.k(0,u))w.E(0,u)}t=w}else t=D.r
s=i.b(d)?J.w(d,k):null
i=i.b(s)
r=i?J.fx(J.iZ(s),x.N).di(0):D.r
if(i){w=x.N
v=x.X
q=C.ci(e,w,v)
p=C.K(w,v)
if(h)p.v(0,J.cL(j,w,v))
p.v(0,J.cL(s,w,v))
q.n(0,k,p)
o=q}else o=e
n=new A.bef(r,t,o).$2(d,D.r)
if(i&&x.G.b(n)){i=x.N
m=C.ci(n,i,x.X)
m.I(0,k)
l=C.as(i)
A.a7r(m,l)
if(!r.aN(0,l.gdZ(l))){i=$.Ai()
C.hn(n)
h=i.a.get(n)
if(h==null?!1:h)i.n(0,m,!0)
return m}}return n},
be6(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.df(a9),a8=a7.W(a9,a1)||a7.W(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.ag(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.t();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.df(k)
if(J.jg(i.gc2(k),new A.be7()))throw C.y(A.kY("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mK(k,s,r)}h=J.w(j,"$ref")
if(typeof h=="string"){if(D.b.cS(h,"/ComponentCommon")){i=C.K(s,q)
i.n(0,"id",C.a6(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.n(0,g,C.a6(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.n(0,"@metadata",A.eCF())
t.push(C.a6(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cS(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.w($.ebO(),"Checkable")
g.toString
g=J.w(p.a(g),a1)
g.toString
p.a(g)
f=J.S(g)
e=f.h(g,"@checks")
g=e==null?f.h(g,"checks"):e
g.toString
g=J.w(p.a(g),a2)
g.toString
C.bk(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a6(["properties",C.a6([i,C.a6(["type","array","description",g,"items",C.a6(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.S(h,"#/")){d=A.eeD(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cL(d,s,r)
A.be6(a0,b0,b4?v:u,b2,b3,b4,b5)
A.e3O(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.e3O(j,b5)
continue}A.be6(j,b0,v,b2,b3,b4,b5)
A.e3O(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
e3O(d,e){var w,v,u,t
if(e==null)return
w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
if(B.dTm.k(0,t))w.n(0,t,u.b)}if(w.a!==0)e.push(w)},
eCF(){var w,v,u=J.w($.ebO(),"ComponentCommon")
u.toString
w=x.f
u=J.w(w.a(u),"properties")
u.toString
w.a(u)
w=J.S(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.be8().$1(v)
u.toString
return x.G.a(u)},
eeD(d,e){var w,v,u,t,s,r
if(!D.b.S(e,"#/"))return null
w=x.gQ
v=new C.ab(C.a(D.b.aC(e,2).split("/"),x.s),new A.bei(),w)
for(u=new C.b9(v,v.gD(0),w.i("b9<at.E>")),t=x.f,w=w.i("at.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eR(s,r))s=J.w(s,r)
else return null}return s},
e3P(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e3P(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,q)=="string"){v=$.Ai()
C.hn(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.K(x.N,x.X)
for(t=J.dw(d),t=t.gU(t);t.t();){s=t.gC(t)
if(!(u&&J.D(s.a,q))){r=s.a
r.toString
C.bk(r)
s=s.b
v.n(0,r,A.e3P(s,!0,w&&r==="properties"))}}return v},
axI(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.axI(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,i)=="string"){if(g){v=$.Ai()
C.hn(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cL(d,x.N,x.X)
t=x.N
s=x.X
r=C.bX(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.axH(C.bk(v),e,null)
if(q!=null){v=C.K(t,s)
for(p=q.gc0(q),p=p.gU(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.n(0,n,A.pQ(o.b))}v.v(0,r)
r=v}if(h)r.I(0,i)}if(w){m=A.e3N(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.n(0,"commonTypesRef",l)
r.n(0,"$ref",l)}}k=C.K(t,s)
for(v=new C.by(r,C.N(r).i("by<1,2>")).gU(0);v.t();){j=v.d
t=j.a
s=j.b
k.n(0,t,A.axI(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.Ai()
C.hn(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.Ai().n(0,k,!0)
return k},
axH(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.S(d,l))return k
w=D.b.aC(d,8)
if(D.b.k(w,"/"))return k
v=C.a5(w,"~1","/")
u=C.a5(v,"~0","~")
t=f==null?C.as(x.N):f
if(!t.E(0,u))return k
s=J.w(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cL(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.S(p,l)){o=A.axH(p,e,t)
if(o!=null){v=C.K(v,r)
for(r=o.gc0(o),r=r.gU(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}for(r=q.gc0(q),r=r.gU(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}return v}}return q},
e3N(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.aC(d,D.b.cc(d,u)+8)
else if(D.b.S(d,u))w=D.b.aC(d,8)
else return v
if(w.length===0)return v
return B.I1.k(0,D.c.gN(w.split("/")))?w:v},
eCG(d){var w,v,u,t=J.S(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a6(["not",C.K(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gU(d),v=x.N;t.t();){u=t.gC(t)
u=C.a5(u,"~","~0")
w.push(C.a6(["$ref","#/components/"+C.a5(u,"/","~1")],v,v))}t=C.a6(["oneOf",w,"discriminator",C.a6(["propertyName","component"],v,v)],v,x.X)}return t},
eCI(d){var w,v,u,t=J.S(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a6(["not",C.K(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gU(d),v=x.N;t.t();){u=t.gC(t)
u=C.a5(u,"~","~0")
w.push(C.a6(["$ref","#/functions/"+C.a5(u,"/","~1")],v,v))}t=C.a6(["oneOf",w],v,x.X)}return t},
e3M(d){var w=C.K(x.N,x.X),v=d.f
if(C.hG(v))w.n(0,"requiresUserActivation",v)
return w},
a7r(d,e){var w,v,u
if(x.j.b(d))for(w=J.ag(d);w.t();)A.a7r(w.gC(w),e)
else if(x.f.b(d)){w=J.S(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.S(v,"#/$defs/")){u=D.c.gN(D.b.aC(v,8).split("/"))
u=C.a5(u,"~1","/")
e.E(0,C.a5(u,"~0","~"))}for(w=J.ag(w.geN(d));w.t();)A.a7r(w.gC(w),e)}},
eCM(d){var w={}
w.a=!1
new A.beg(w).$1(d)
return w.a},
eeA(d,e){var w=x.N,v=x.X,u=C.ci(e,w,v),t=J.S(d),s=t.h(d,"$defs")
if(s==null)t=t.W(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cL(s,w,v))
return new A.bec(C.as(w),u).$1(d)},
pQ(d){var w,v,u,t
if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bk(t),A.pQ(u.b))}v=$.Ai()
C.hn(d)
u=v.a.get(d)
if(u==null?!1:u)v.n(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.pQ(v.gC(v)))
return w}return d},
axG(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.S(d)
w=J.S(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gc0(d),s=s.gU(s);s.t();){v=s.gC(s)
u=v.a
if(!w.W(e,u)||!A.axG(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.S(d)
w=J.S(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.axG(s.h(d,t),w.h(e,t)))return!1
return!0}return J.D(d,e)},
aue(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.K(w,w)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bk(t),A.aue(u.b))}s=C.kl(w,x.N,x.X)
w=$.Ai()
C.hn(d)
v=w.a.get(d)
if(v==null?!1:v)w.n(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.aue(v.gC(v)))
return C.fX(w,x.X)}return d},
lm:function lm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xN:function xN(d,e){this.a=d
this.b=e},
aw0:function aw0(d,e,f){this.c=d
this.a=e
this.b=f},
lT:function lT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
jm:function jm(){},
io:function io(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
bea:function bea(){},
beb:function beb(d){this.a=d},
bed:function bed(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bef:function bef(d,e,f){this.a=d
this.b=e
this.c=f},
be7:function be7(){},
be8:function be8(){},
bei:function bei(){},
beh:function beh(){},
beg:function beg(d){this.a=d},
bej:function bej(){},
bek:function bek(d){this.a=d},
be9:function be9(d){this.a=d},
bec:function bec(d,e){this.a=d
this.b=e},
aR2:function aR2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cca:function cca(){},
e45(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.df(d),r=s.W(d,"@path"),q=s.W(d,"path")
if(!r&&!q)throw C.y(A.cU('DataBinding is missing a "path" or "@path" field.',u,t,B.aN,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cU('DataBinding "'+w+'" must be a String, got '+J.ba(v).p(0)+".",u,t,B.aN,u,u,u))
return new A.bgt(v,r)},
XW(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.df(d),m=n.W(d,"@call"),l=n.W(d,"call")
if(!m&&!l)throw C.y(A.cU('FunctionCall is missing a "call" or "@call" field.',p,o,B.aN,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cU('FunctionCall "'+w+'" must be a String, got '+J.ba(v).p(0)+".",p,o,B.aN,p,p,p))
if(n.W(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.jg(J.iZ(u),new A.bo4()))throw C.y(A.cU('FunctionCall "args" must be a string-keyed Map, got '+J.ba(u).p(0)+".",p,o,B.aN,p,p,p))
t=C.bX(u,x.N,x.z)}else t=C.K(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cU('FunctionCall "returnType" must be a String, got '+J.ba(s).p(0)+".",p,o,B.aN,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cU('FunctionCall "catalogId" must be a String, got '+J.ba(q).p(0)+".",p,o,B.aN,p,p,p))
C.bh(s)
n=A.eBg(r?"any":s)
return new A.Ps(v,t,n,m?C.bh(q):p,m)},
bgt:function bgt(d,e){this.a=d
this.b=e},
Ps:function Ps(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bo4:function bo4(){},
beB:function beB(d,e){this.a=d
this.b=e},
eDg(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.K(d,x.bF),a1=x.S,a2=C.K(d,a1)
a1=C.K(d,a1)
w=new A.aye(a0,C.K(d,x.C),C.K(d,x.dV),a2,a1,C.K(d,x.mw))
for(d=new C.by(a3,C.N(a3).i("by<1,2>")).gU(0);d.t();){v=d.d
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
if(!v)throw C.y(C.aX("Pattern matching error"))
w.aMt(o,t,s,a4)}for(d=new C.iG(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.W(0,r))continue
n=C.a([new C.a3r([0,1,0,r])],v)
while(n.length!==0){r=D.c.gam(n).a
m=a0.h(0,r[3])
if(m==null)m=D.u
l=r[0]
k=r[2]
j=r[1]
for(;;){if(!(l<m.length)){i=!0
break}A:{h=m[l];++l
if(!a3.W(0,h)){if(j>=9007199254740991)w.w=!0
else ++j
break A}g=a2.h(0,h)
if(g==null){n[n.length-1]=new C.a3r([l-1,j,k,r[3]])
n.push(new C.a3r([0,1,0,h]))
i=!1
break}if(g>=k)k=g+1
f=a1.h(0,h)
if(f==null)f=1
if(f>9007199254740991-j){w.w=!0
j=9007199254740991}else j+=f}}if(!i)continue
a2.n(0,r[3],k)
if(k>w.e)w.e=k
a1.n(0,r[3],j)
if(j>w.r)w.r=j
n.pop()}}return w},
aye:function aye(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
bff:function bff(d,e){this.a=d
this.b=e},
bfd:function bfd(d){this.a=d},
bfe:function bfe(d){this.a=d},
eeY(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.pT(d,e,g,C.bX(f,x.N,x.z),new A.lR(w,x.iT),new A.lR(v,x.oO))
A.Vw(h)
v.d=A.rx(A.b6r(h),null,x.b)
return v},
pT:function pT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bJE:function bJE(d){this.a=d},
aJz:function aJz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bSJ:function bSJ(d){this.a=d},
bSK:function bSK(d,e){this.a=d
this.b=e},
eff(){var w=x.N,v=A.ayQ(null)
if(v==null)v=C.K(w,x.X)
return new A.bh8(v,C.K(w,x.cG),C.K(x.d6,x.he),C.as(x.aV))},
ayQ(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.An(J.iZ(d),new A.bha())){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.bk(u.a),A.ayQ(u.b))}return w}w=x.X
w=C.K(w,w)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.ayQ(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.ayQ(v.gC(v)))
return w}return d},
bhb(d){var w,v,u,t=null,s="DATA_ERROR",r=$.evC()
if(r.b.test(d))throw C.y(A.VH("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.u
r=x.ca
r=C.I(new C.eT(new C.V(C.a(d.split("/"),x.s),new A.bhc(),x.cF),new A.bhd(),r),r.i("L.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.J)(w),++v){u=w[v]
if(B.dU1.k(0,u))throw C.y(A.VH("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
efg(d){if(d.length===0)return"/"
return"/"+new C.ab(d,new A.bh9(),C.a2(d).i("ab<1,c>")).a5(0,"/")},
efh(d,e){var w=null,v="DATA_ERROR",u=$.a5q(),t=u.b.test(d)?C.bb(d,w):w
if(t==null)throw C.y(A.VH("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.VH("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
eDN(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.VH(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a5q()
p=(q.b.test(r)?C.bb(r,l):l)!=null
if(v.b(u)){u=J.w(u,s)
if(u==null)u=p?D.kT:B.mK}else if(w.b(u)){o=A.efh(s,f)
q=J.S(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kT:B.mK
else u=n}else throw C.y(A.VH(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gam(e)
if(v.b(u))return
if(w.b(u)){A.efh(m,f)
return}throw C.y(A.VH(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
bh8:function bh8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bha:function bha(){},
bhc:function bhc(){},
bhd:function bhd(){},
bh9:function bh9(){},
bhg:function bhg(d,e,f){this.a=d
this.b=e
this.c=f},
bhh:function bhh(d,e){this.a=d
this.b=e},
bhe:function bhe(){},
bhf:function bhf(){},
eBn(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.ag(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a5F(J.w(s,"version")).c
if(!A.HA(r,t))C.az(A.cU("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aN,q,q,q))
p.push(A.edF(C.bX(s,v,u)))}return new A.a5R(C.fX(p,x.i))},
edF(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.eY5(d,B.dTL,B.dTT),i=j.c,h=i.c,g=i.ad(0,B.bS)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.V1(f,g?B.dT9:B.dUj,e)
i=x.N
w=A.Db(f,o,e,i)
i=g?A.dQC(f,n,e,i):A.Db(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a4B(f,"theme",e)
u=A.dQC(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.eoA(f,e)
s=f.h(0,m)==null?p:A.a4B(f,m,e)
return new A.pU(w,i,v,u,t,s,A.eXc(f,e),h)
case"updateComponents":A.V1(f,B.dTd,e)
return new A.CJ(A.Db(f,o,e,x.N),A.eoA(f,e),h)
case"updateDataModel":A.V1(f,B.dTa,e)
if(g&&!f.W(0,l))throw C.y(A.cU("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aN,p,p,p))
i=x.N
w=A.Db(f,o,e,i)
i=A.dQC(f,"path",e,i)
v=f.h(0,l)
u=f.W(0,l)
if(!u&&v!=null)C.az(A.cU("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aN,p,p,p))
return new A.Mj(w,i,v,u,h)
case"deleteSurface":A.V1(f,B.dU0,e)
return new A.B0(A.Db(f,o,e,x.N),h)
case"callRendererFunction":A.V1(f,B.dTi,e)
i=x.N
w=A.dQC(f,o,e,i)
v=A.Db(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a4B(f,"callFunction",e)
A.Db(q,"@call",r,i)
A.Db(q,n,r,i)
if(q.h(0,"args")!=null)A.a4B(q,"args",r)
return new A.AH(w,v,q,h)
default:return new A.NP(A.eVw(f,e),h)}},
eBo(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.R.bx(0,w,null))},
eY5(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a5F(d.h(0,"version")),o=p.ad(0,B.bS),n=x.N,m=C.cw(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.iG(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cU("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aN,s,s,s))
else if(v==="beginRendering")throw C.y(A.cU("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aN,s,s,s))
else throw C.y(A.cU("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a5(0,q)+".",s,r,B.aN,s,"/"+D.b.aYE(D.b.aYE(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cU("Unknown A2UI message type. Expected one of: "+m.a5(0,q)+".",s,r,B.aN,s,s,s))
if(o>1)throw C.y(A.cU("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a5(0,q)+"; got "+D.c.a5(w,q)+".",s,r,B.aN,s,s,s))
u=D.c.gd9(w)
t=d.h(0,u)
if(!x.f.b(t))C.az(A.cU("Message body '"+u+"' must be an object.",s,r,B.aN,s,s,s))
return new C.aXn(J.cL(t,n,x.z),u,p)},
V1(d,e,f){var w,v,u=null
for(w=J.ag(d.gc2(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cU("Unknown field '"+f+"."+v+"'. Expected only: "+e.a5(0,", ")+".",u,"VALIDATION_FAILED",B.aN,u,u,u))}},
Db(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cU("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aN,v,v,v))
if(!g.b(t)){w=C.eH(g)===D.VO?" ("+e+" must be a string)":""
throw C.y(A.cU("Field '"+f+"."+e+"' must be a "+C.eH(g).p(0)+", got "+J.ba(t).p(0)+w+".",v,u,B.aN,v,v,v))}return t},
dQC(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eH(g)===D.VO?" ("+e+" must be a string)":""
throw C.y(A.cU("Field '"+f+"."+e+"' must be a "+C.eH(g).p(0)+", got "+J.ba(u).p(0)+w+".",v,"VALIDATION_FAILED",B.aN,v,v,v))}return u},
a4B(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cU("Field '"+f+"."+e+"' must be an object, got "+J.ba(t).p(0)+".",v,u,B.aN,v,v,v))
w=J.df(t)
if(J.jg(w.gc2(t),new A.dQB()))throw C.y(A.cU("Field '"+f+"."+e+"' must have string keys.",v,u,B.aN,v,v,v))
return w.mK(t,x.N,x.z)},
eXc(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a4B(d,t,e)
if(q==null)return s
w=e+".metadata"
A.V1(q,B.dTv,w)
v=q.h(0,r)==null?s:A.a4B(q,r,w)
if(v!=null)for(w=J.ag(v.gc2(v));w.t();){u=w.gC(w)
if(!A.xG(u,!1))throw C.y(A.cU("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aN,s,s,s))}return q},
eoA(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cU("Field '"+e+".components' must be a list.",p,o,B.aN,p,p,p))
w=J.S(n)
if(w.gae(n))throw C.y(A.cU("Field '"+e+".components' must hold at least one component.",p,o,B.aN,p,p,p))
v=C.a([],x.bV)
for(w=w.gU(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.An(J.iZ(q),new A.dNt()))v.push(J.cL(q,s,r))
else v.push(C.az(A.cU(u+J.ba(q).p(0)+".",p,o,B.aN,p,p,p)))}return v},
eVw(d,e){var w,v,u,t,s,r=null
A.V1(d,B.dT3,e)
w=x.N
v=A.Db(d,"functionCallId",e,w)
u=d.W(0,"value")
if(u===d.W(0,"error"))throw C.y(A.cU("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aN,r,r,r))
if(u)return new A.HV(v,d.h(0,"value"),r)
t=e+".error"
s=A.a4B(d,"error",e)
A.V1(s,B.dTk,t)
return new A.HV(v,r,new A.VI(A.Db(s,"code",t,w),A.Db(s,"message",t,w)))},
Dv(d,e,f,g,h,i){var w=new A.a5I(d,i,g,h,f,e,C.kl(B.mK,x.N,x.X))
w.bbq(null,d,e,f,g,h,i)
return w},
mF:function mF(){},
dQB:function dQB(){},
dNt:function dNt(){},
pU:function pU(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
CJ:function CJ(d,e,f){this.b=d
this.c=e
this.a=f},
Mj:function Mj(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
B0:function B0(d,e){this.b=d
this.a=e},
AH:function AH(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
NP:function NP(d,e){this.b=d
this.a=e},
HV:function HV(d,e,f){this.a=d
this.b=e
this.c=f},
VI:function VI(d,e){this.a=d
this.b=e},
a5R:function a5R(d){this.a=d},
a5H:function a5H(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a5I:function a5I(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bIH:function bIH(){},
XE:function XE(d,e){this.b=d
this.a=e},
aGY:function aGY(d,e){this.b=d
this.a=e},
Vw(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cU("Invalid metadata: expected a JSON object.",r,q,B.aN,r,r,r))
for(v=J.df(d),u=J.ag(v.gc2(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cU("Invalid metadata: expected string keys, got "+J.ba(t).p(0)+".",r,q,B.aN,r,r,r))
if(t!=="extensions")throw C.y(A.cU("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aN,r,r,r))}if(!v.W(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cU("Invalid metadata.extensions: expected a JSON object.",r,q,B.aN,r,r,r))
for(w=J.ag(J.iZ(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.xG(t,!1))throw C.y(A.cU("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aN,r,r,r))}},
b6r(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.S(d)
if(v.gae(d))return s
if(v.gD(d)===1&&v.W(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bG(u)
else w=!0
if(w)return s}}t=A.dOl(d)
return x.G.b(t)?t:s},
f4I(d,e){var w
A.Vw(d)
A.Vw(e)
if(d==null)return null
w=A.b6r(d)
return w},
dOl(d){var w,v,u
if(x.f.b(d)){w=J.df(d)
if(J.An(w.gc2(d),new A.dOm())){v=x.z
v=C.K(v,v)
for(w=w.gc0(d),w=w.gU(w);w.t();){u=w.gC(w)
v.n(0,C.bk(u.a),A.dOl(u.b))}return C.kl(v,x.N,x.X)}v=x.z
v=C.K(v,v)
for(w=w.gc0(d),w=w.gU(w);w.t();){u=w.gC(w)
v.n(0,u.a,A.dOl(u.b))}w=x.X
return C.kl(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.dOl(v.gC(v)))
return C.fX(w,x.X)}return d},
dOm:function dOm(){},
avM:function avM(d,e){this.a=d
this.b=e},
b7Y:function b7Y(d){this.a=d},
aJA:function aJA(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
eM4(d,e,f,g){var w,v,u=C.K(x.N,g.i("io<0,jm>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.J)(f),++v)A.eM5(u,d,e,f[v])
return u},
eM5(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.kY("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.HA(w,f)
if(!v)throw C.y(A.kY("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.n(0,s,g)},
b52(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.An(J.iZ(d),new A.dNV())){w=C.K(x.N,x.z)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.bk(u.a),A.b52(u.b))}break A}if(w){w=x.X
w=C.K(w,w)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b52(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.b52(v.gC(v)))
break A}w=d
break A}return w},
VL:function VL(d,e,f){this.a=d
this.b=e
this.c=f},
tM:function tM(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bSL:function bSL(d,e){this.a=d
this.b=e},
bSM:function bSM(d,e){this.a=d
this.b=e},
bSN:function bSN(d,e){this.a=d
this.b=e},
bSO:function bSO(d){this.a=d},
dNV:function dNV(){},
aKY(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.iz
v=r
if(w){v=d.a
u=v
u=C.hG(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eR(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.D(J.w(s,"valid"),!0)
break A}u=r
break A}return u},
eOL(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.iz){w=A.aKY(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.iz(w,t,d.c,s)}if(x.f.b(d)&&J.eR(d,"valid")){w=A.aKY(d)
w.toString
v=J.S(d)
r=v.h(d,"message")
q=r==null?l:J.a0(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.bk(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.fT(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.bk(n)
s=n}else s=w?l:k
return new A.iz(w,t,o,s)}m=J.D(d,!0)
if(m)w=l
else w=j?e:f
return new A.iz(m,w,l,m?l:k)},
ea_(d){var w,v,u,t,s
A:{if(C.hG(d)){w=d
break A}v=d instanceof A.iz
u=null
if(v){u=d.a
w=u
w=C.hG(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.hG(J.w(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.w(s,"valid")
w.toString
C.kH(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
iz:function iz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e8X(d){var w
if(new C.tC(d).gD(0)!==1)return!1
w=$.eAh()
return w.b.test(d)},
bl8:function bl8(){},
bl9:function bl9(){},
aZ1:function aZ1(d){this.a=d
this.b=0},
NK(d,e,f,g){return new A.lj(f,d,e,g)},
cU(d,e,f,g,h,i,j){return new A.mc(i,C.fX(g,x.v),d,f,e,j,h)},
VH(d,e,f,g,h,i){return new A.VG(h,d,f,e,i,g)},
jh(d,e,f,g,h,i,j){return new A.mE(h,g,d,f,e,j,i)},
b8_(d,e,f,g,h){return new A.VK(d,f,e,h,g)},
edA(d,e,f,g,h,i){return new A.a5D(h,d,f,e,i,g)},
kY(d,e,f,g,h,i){return new A.Ao(e,d,g,f,i,h)},
avJ(d,e,f,g,h,i,j){return new A.HU(i,e,d,g,f,j,h)},
eKK(d){var w,v
for(w=0;w<10;++w){v=B.cQ7[w]
if(v.c===d)return v}return null},
pJ(d,e,f,g,h,i,j){return new A.pI(e,h,d,g==null?e.c:g,f,j,i)},
Du(d,e,f,g,h,i,j,k){return new A.VJ(C.fX(g,x.N),j,C.fX(h,x.v),d,f,e,k,i)},
avL(d,e,f,g,h,i,j,k){return new A.a5G(C.fX(g,x.N),j,C.fX(h,x.v),d,f,e,k,i)},
lj:function lj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ic:function ic(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
mc:function mc(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
b80:function b80(d){this.a=d},
VG:function VG(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
mE:function mE(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VK:function VK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5D:function a5D(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Ao:function Ao(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
HU:function HU(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
vf:function vf(d,e,f){this.c=d
this.a=e
this.b=f},
pI:function pI(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VJ:function VJ(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b7U:function b7U(d){this.a=d},
a5G:function a5G(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b7X:function b7X(d){this.a=d},
rM:function rM(d,e,f){this.a=d
this.b=e
this.$ti=f},
lR:function lR(d,e){this.a=d
this.b=!1
this.$ti=e},
a5F(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cU("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.edB()+".",w,v,B.aN,w,w,w))
if(typeof d!="string")throw C.y(A.cU("A2UI payloads must have a string 'version' field (got "+J.ba(d).p(0)+").",w,v,B.aN,w,w,w))
return A.eBf(d)},
eBf(d){var w=null,v=A.e3b(d)
if(v!=null)return v
throw C.y(A.cU("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.edB()+".",w,"VALIDATION_FAILED",B.aN,w,w,w))},
e3b(d){var w,v
for(w=0;w<3;++w){v=B.PT[w]
if(v.c===d)return v}return null},
b7W(d){var w,v,u,t,s,r,q,p,o=null,n=A.f6u(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.PT[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
edB(){return new C.ab(B.PT,new A.b7V(),x.hV).a5(0,", ")},
kj:function kj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b7V:function b7V(){},
eDn(d,e,f){var w,v,u,t,s=x.z
s=C.K(s,s)
for(w=new C.by(d,C.N(d).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,new A.aGf(t,f,e).c6K())}return new A.bfg(C.kl(s,x.N,x.pk))},
eKm(d,e,f){return new A.aGf(d,f,e)},
qJ(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v]
t=J.S(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cS(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.S(r,"REF:"))if(D.b.cS(D.c.gN(D.b.aC(r,4).split("|")),e))return!0}return!1},
eUn(d){var w,v,u=D.b.cc(d,"#")
if(u<=0)return null
w=D.b.a_(d,0,u)
v=D.b.aC(d,u)
if(!D.b.cS(w,"common_types.json"))return null
if(v!=="#"&&!D.b.S(v,"#/"))return null
return v},
eWm(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.S(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
eWn(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.S(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dOb(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.S(e,"#/"))return m
for(w=D.b.aC(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a5(q,"~1","/")
o=C.a5(p,"~0","~")
if(t.b(s)){p=J.df(s)
if(!p.W(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.bb(o,m)
if(n==null||n<0||n>=J.aq(s)||D.m.p(n)!==o)return m
s=J.w(s,n)}else return m}return s},
vb:function vb(){},
wX:function wX(){},
wy:function wy(d){this.a=d},
EJ:function EJ(d,e){this.a=d
this.b=e},
bfg:function bfg(d){this.a=d},
aGf:function aGf(d,e,f){this.a=d
this.b=e
this.c=f},
bGE:function bGE(d,e,f){this.a=d
this.b=e
this.c=f},
hS(d,e){return new A.adw(d,e)},
e8E(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mD
if(u<55296||v>57343)return C.a([new A.h_(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.h_(v,55295))
if(u>57343)w.push(new A.h_(57344,u))
return w},
a4A(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)D.c.v(p,A.e8E(d[v]))
if(p.length===0)return B.mD
D.c.bh(p,new A.dQA())
u=C.a([D.c.gN(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gam(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.h_(r.a,w)}else u.push(s)}return u},
dNr(d){var w,v,u,t,s,r,q=C.I(d,x.T)
q.push(B.aSU)
w=A.a4A(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.J)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.e8E(new A.h_(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.e8E(new A.h_(u,1114111)))
return v},
dRN(d,e){var w
if(J.bG(d))return e
if(J.bG(e))return d
w=C.I(d,x.T)
D.c.v(w,e)
return A.a4A(w)},
eqb(d,e){var w,v,u,t=J.S(d),s=J.S(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
epu(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
eWk(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
eQb(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)u.push(C.fd(d[v]))
return new A.cBo(u)},
b6N(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ya||d instanceof A.qQ||d instanceof A.wB){w=!0
break A}if(d instanceof A.qU){w=!1
break A}v=d instanceof A.uM
u=m
if(v){u=d.b
w=u
w=w instanceof A.js}else w=!1
if(w){w=A.b6N(v?u:d.b)
break A}t=d instanceof A.y2
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cK(t?s:d.a,A.etW())
break A}r=d instanceof A.vW
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(r?q:d.a,A.etW())
break A}p=m
w=!1
if(d instanceof A.vc){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.js
p=o}if(w){n=v?u:d.a
w=p===0||A.b6N(n)
break A}w=m}return w},
b6E(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.ya||d instanceof A.qQ||d instanceof A.wB){w=B.mD
break A}v=d instanceof A.qU
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uM
r=i
if(s){r=d.b
w=r
w=w instanceof A.js}else w=!1
if(w){w=A.b6E(s?r:d.b)
break A}q=d instanceof A.vW
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.c1(o,B.mD,new A.dWY())
break A}w=!1
if(d instanceof A.vc){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.js
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mD:A.b6E(l)
break A}k=d instanceof A.y2
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eUy(k?j:d.a)
break A}w=i}return w},
eUy(d){var w,v,u,t
for(w=d.length,v=B.mD,u=0;u<w;++u){t=d[u]
v=A.dRN(v,A.b6E(t))
if(!A.b6N(t))break}return v},
auL(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.ya||d instanceof A.qQ||d instanceof A.wB){w=B.mD
break A}v=d instanceof A.qU
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uM
r=h
if(s){r=d.b
w=r
w=w instanceof A.js}else w=!1
if(w){w=A.auL(s?r:d.b)
break A}q=d instanceof A.y2
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.c1(o,B.mD,new A.dVr())
break A}n=d instanceof A.vW
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.c1(l,B.mD,new A.dVs())
break A}w=!1
if(d instanceof A.vc){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.js
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mD:A.auL(i)
break A}w=h}return w},
dP9(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ya||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uM
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wB
if(v){t=d.b
w=t
w=w instanceof A.js
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dP9(u)
break A}s=d instanceof A.y2
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(s?r:d.a,A.etV())
break A}q=d instanceof A.vW
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(q?p:d.a,A.etV())
break A}w=!1
if(d instanceof A.vc){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.js
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dP9(u)
break A}w=m}return w},
dP6(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.ya||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uM
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.wB
if(v){t=d.b
w=t
w=w instanceof A.js
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dP6(u)
break A}s=d instanceof A.y2
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(s?r:d.a,A.etT())
break A}q=d instanceof A.vW
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(q?p:d.a,A.etT())
break A}if(d instanceof A.vc){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.js}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dP9(u)||A.dP6(u)
break A}w=o}return w},
dRO(d){var w
for(w=d;w instanceof A.uM;)w=w.b
return w},
eTO(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.b6E(A.dRO(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.eqb(r[u],r[s]))return!0
return!1},
dP7(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ya||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uM
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wB
if(v){t=d.b
w=t
w=w instanceof A.js
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dP7(u)
break A}s=d instanceof A.y2
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(s?r:d.a,A.etU())
break A}q=d instanceof A.vW
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(q?p:d.a,A.etU())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.vc){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.js}if(n){w.a=v?t:d.a
w=new A.dP8(w).$0()
break A}w=o}return w},
eUz(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dRO(d[v])
if(!(u instanceof A.vc)||u.c!=null)continue
t=A.auL(u.a)
for(s=v+1;s<w;++s){r=A.dRO(d[s])
if(r instanceof A.vc&&r.c==null)if(A.eqb(t,A.auL(r.a)))return!0
if(!A.b6N(d[s]))break}}return!1},
e8N(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ya||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uM
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.wB
if(v){t=d.b
s=t
s=s instanceof A.js
if(s)u=t}else s=!1
if(!s)if(d instanceof A.vc){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.js
if(w)u=v?t:d.a}else w=!1}if(w){w=A.e8N(u)
break A}r=d instanceof A.vW
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(r?q:d.a,A.etS())
break A}p=d instanceof A.y2
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eUz(n)||D.c.aN(n,A.etS())
break A}w=m}return w},
f0p(d,e){if(new C.tC(d).gD(0)>256)return B.at9
if(A.dP6(e))return B.dOn
if(A.dP7(e))return B.dOk
if(A.e8N(e))return B.dOm
return null},
eZG(d){var w,v,u,t,s,r,q
if(new C.tC(d).gD(0)>256)return new A.a_2(!1,B.at9,"Pattern length ("+new C.tC(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.I(new C.tC(d),x.mO.i("L.E"))
t=A.eQb(u)
s=t.a3J()
if(t.b<t.a.length)C.az(A.hS("Unexpected token '"+C.n(t.ct())+"'",t.b))
w=s}catch(r){u=C.a3(r)
if(u instanceof A.adw){v=u
return new A.a_2(!1,B.dOl,v.a)}else throw r}q=A.f0p(d,w)
if(q!=null)return new A.a_2(!1,q,null)
return new A.a_2(!0,null,null)},
f0z(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.eyu(),m=n.I(0,d)
if(m!=null){n.n(0,d,m)
return m}u=A.eZG(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.jh("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.U(d,!0,!1,!1,!0)}catch(q){n=C.a3(q)
if(x.lW.b(n)){v=n
throw C.y(A.jh("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.VE(v),p,o,J.VE(v),"regex",p,p))}else throw q}if(n.a>=256)n.I(0,new C.bz(n,C.N(n).i("bz<1>")).gN(0))
n.n(0,d,w)
return w},
h_:function h_(d,e){this.a=d
this.b=e},
VU:function VU(d,e){this.a=d
this.b=e},
js:function js(){},
ya:function ya(){},
qU:function qU(d){this.a=d},
uM:function uM(d){this.b=d},
wB:function wB(d){this.b=d},
qQ:function qQ(){},
y2:function y2(d){this.a=d},
vW:function vW(d){this.a=d},
vc:function vc(d,e,f){this.a=d
this.b=e
this.c=f},
R2:function R2(d,e,f){this.c=d
this.a=e
this.b=f},
a_2:function a_2(d,e,f){this.a=d
this.c=e
this.d=f},
adw:function adw(d,e){this.a=d
this.b=e},
dQA:function dQA(){},
cBo:function cBo(d){this.a=d
this.b=0},
dWY:function dWY(){},
dVr:function dVr(){},
dVs:function dVs(){},
dP8:function dP8(d){this.a=d},
e97(d){var w=D.b.cD(D.b.q(d),C.U("^[vV]",!0,!1,!1,!1),""),v=D.b.cc(w,C.U("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.a_(w,0,u)
return C.a5(t,"_",".")+D.b.aC(w,u)},
a4C(d){var w,v,u,t,s,r=null,q=$.ezL().br(A.e97(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eV(v,r,r)
u=w[2]
u.toString
u=C.eV(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eV(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.u
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cMV(v,u,t,s,w==null?D.u:w)},
eop(d){var w,v,u,t,s=A.a4C(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a5(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a5(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
HA(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a4C(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.eop(d)
u=A.eop(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.d0F.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a4C(d)
t.toString
s=A.a4C(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.e97(d)
return r.length!==0&&r===A.e97(e)},
ea3(d,e){var w,v,u=A.a4C(d),t=A.a4C(e)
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
return A.eUo(u.d,t.d)},
f6u(d){var w=A.a4C(d)
if(w==null)return null
return new C.aJ(w.a,w.b,w.c)},
eUo(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eUp(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eUp(d,e){var w,v=$.ezy().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ad(d,e)}if(u)return-1
if(t)return 1
return D.b.ad(d,e)},
cMV:function cMV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aKS:function aKS(){},
aKT:function aKT(){},
eOM(d){var w,v,u,t,s=C.K(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gate(),u=u.gU(u);u.t();){t=u.gC(u)
if(s.W(0,t))throw C.y(C.hJ(v,"adapters","More than one adapter serves "+t.c+"."))
s.n(0,t,v)}}return s},
SX:function SX(){},
c0v:function c0v(d){this.a=d},
c0w:function c0w(){},
yn:function yn(){},
Xb:function Xb(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a1e:function a1e(d,e,f){this.b=d
this.c=e
this.a=f},
a1f:function a1f(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Xl:function Xl(d,e){this.b=d
this.a=e},
Wu:function Wu(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a5P:function a5P(d,e){this.b=d
this.a=e},
ehK(d,e,f,g,h,i,j,k){var w=x.N,v=C.I(e,k.i("io<0,jm>")),u=A.eOM(B.cr9),t=x.it,s=C.a([],k.i("o<rM<tM<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.aDG(new A.aJA(C.K(w,k.i("tM<0>")),C.K(w,t),C.K(w,t),new A.lR(s,k.i("lR<tM<0>>")),new A.lR(r,x.cj),new A.lR(q,x.aK),new A.lR(p,x.bo),k.i("aJA<0>")),v,f,new A.c0v(u),j,C.K(x.gA,k.i("Zh<0,jm>")),C.K(w,x.au),C.K(w,x.co),h,!1,k.i("aDG<0>"))},
eHQ(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("o<io<0,jm>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bI(s.geN(s),A.f5Z(),v).bv(0)
s=t.x
q=t.z
p.push(A.eCy(J.kw(s.geN(s)),t.r,t.bqI(s.geN(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.ehK(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
ehL(d,e,f){var w,v,u,t,s=A.bwP(e,"surfaceId"),r=A.bwP(e,"functionCallId")
if(!(d instanceof A.mc))return d.kg(r,s)
w=null
v=null
if(d.r.length===0){u=A.eHU(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.qh(w,r,t==null?v:t,s)},
eHU(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.S(m,"/")&&!D.b.k(D.b.aC(m,1),"/")){w=D.b.aC(m,1)
w=C.a5(w,"~1","/")
v=C.a5(w,"~0","~")
if(J.eR(e,v))return new C.W(new A.lj("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eR(e,"version")?o:n
return new C.W(new A.lj("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.ewF().br(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.W(new A.lj("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a5(t,".","/"))}s=$.ewE().br(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.bV(q,1,null,x.N).a5(0,"/"):"/"+r
return new C.W(new A.lj("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
bwP(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.ag(J.hI(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.w(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
ehN(d){var w,v=null
A:{if(d instanceof A.a5R){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.az(A.cU("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.ba(d).p(0)+".",v,"VALIDATION_FAILED",B.aN,v,v,v))}return w},
ehO(d,e,f){var w,v,u,t=A.eHS(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].acV(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.lj(r,"invalid_value",d.a,f)],x.w)}return d.atv(u,s+t,f)},
eHS(d){var w,v,u,t,s,r=C.as(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.S(t,"/"))r.E(0,t)}if(r.a===1)return r.gd9(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.S(s,"/"))return s
return""},
eHT(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.df(d)
w=w.W(d,u)&&w.W(d,v)}else w=!1
if(w)throw C.y(A.cU("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aN,null,"/@metadata",null))
w=J.df(d)
if(w.W(d,u))return new C.W(u,w.h(d,u))
if(t&&w.W(d,v))return new C.W(v,w.h(d,v))
return D.asS},
eHV(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.df(d)
if(k.W(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.W(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.dZ(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.K(u,x.X)
for(k=k.gc0(d),k=k.gU(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.n(0,r,s.b)}u.n(0,"component",i)
if(f!=null)u.n(0,"@catalogId",f)
if(g!=null)u.n(0,"@metadata",g)
if(w!=null)u.n(0,q,w)
if(v!=null)u.n(0,o,v)
return u},
eHR(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.S(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cU(v+e+" has a non-string '@path'.",u,t,B.aN,u,f+"/@path",u))
for(s=J.ag(s.gc2(d));s.t();){w=s.gC(s)
if(J.D(w,"@path"))continue
s=C.n(w)
throw C.y(A.cU(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aN,u,f+"/"+C.n(typeof w=="string"?A.ehM(w):w),u))}},
ehM(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
eHW(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cU(g+y.u,u,t,B.aN,u,h,u))
if(J.eR(f,"catalogId"))throw C.y(A.cU(g+y.N,u,t,B.aN,u,h+"/catalogId",u))
for(w=J.ag(e.gc2(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.ehM(v)
throw C.y(A.cU(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aN,u,h+"/args/"+w,u))}}},
ePO(d){return new A.a2A(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
aDG:function aDG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bx2:function bx2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bx_:function bx_(d){this.a=d},
bx1:function bx1(d,e,f){this.a=d
this.b=e
this.c=f},
bx0:function bx0(d,e,f){this.a=d
this.b=e
this.c=f},
bwQ:function bwQ(d){this.a=d},
bwO:function bwO(){},
bwW:function bwW(){},
bwZ:function bwZ(){},
bwH:function bwH(d,e){this.a=d
this.b=e},
bwJ:function bwJ(d,e){this.a=d
this.b=e},
bwK:function bwK(d,e,f){this.a=d
this.b=e
this.c=f},
bwI:function bwI(d){this.a=d},
bwS:function bwS(d){this.a=d},
bwT:function bwT(d){this.a=d},
bwR:function bwR(d){this.a=d},
bwN:function bwN(d){this.a=d},
bwM:function bwM(d){this.a=d},
bwX:function bwX(d){this.a=d},
bwE:function bwE(d,e){this.a=d
this.b=e},
bwF:function bwF(d,e){this.a=d
this.b=e},
bwG:function bwG(d){this.a=d},
bwD:function bwD(d,e,f){this.a=d
this.b=e
this.c=f},
bwC:function bwC(d,e,f){this.a=d
this.b=e
this.c=f},
bwU:function bwU(){},
bwV:function bwV(d,e){this.a=d
this.b=e},
bwY:function bwY(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bwL:function bwL(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
a2A:function a2A(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
eDf(d){return new A.bfa(d)},
eeX(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.pI){w=t.e
v=w==null?d.a:u
v=A.Dv(s,e.r,w,e.a,u,v)
s=v}else s=A.Dv(s,e.r,u,e.a,u,d.a)
return s},
bf9:function bf9(d,e,f){this.a=d
this.b=e
this.c=f},
bfa:function bfa(d){this.a=d},
ehZ(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.rx(h,null,x.G),t=k==null?A.rx(null,null,x.b):k
return new A.jn(d,e,f,g,i,j,u,t,new A.c9D(w),v,l.i("jn<0>"))},
e0W(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hG(d)&&C.hG(e))return!1
if(d instanceof A.lY&&e instanceof A.lY)return d.u(0,e)
if(d instanceof A.o9&&e instanceof A.o9)return d.u(0,e)
return!1},
dRe(d){var w,v,u
if(d instanceof A.jn)return d.aJ()
if(d instanceof A.o9)return d.aJ()
if(d instanceof A.lY)return A.dRe(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bI(d,A.f0B(),x.X)
w=C.I(w,w.$ti.i("at.E"))
return w}if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.bk(u.a),A.dRe(u.b))}return w}return d},
eYy(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.S(d)
v=e.a
u=J.S(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gc0(d),w=w.gU(w);w.t();){t=w.gC(w)
s=t.a
if(!u.W(v,s)||!A.e0W(t.b,u.h(v,s)))return!1}return!0},
Z2:function Z2(d,e,f){this.c=d
this.a=e
this.b=f},
jn:function jn(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
c9D:function c9D(d){this.a=d},
efb(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.lo(d,e,g,i,w,C.as(v),w,new A.ahH(256,w,C.K(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a8f(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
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
return new A.lo(d,e,l,o,t,s==null?C.as(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
td(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.K(x.N,x.z)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cU("Dynamic map keys must be Strings, got "+J.ba(t).p(0)+".",s,"VALIDATION_FAILED",B.aN,s,s,s))
w.n(0,t,u.b)}return w},
efc(d,e){var w=d.d,v=w.m0()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.e)return e?B.or:null
if(d.f)return e?B.fp:null
w=d.c
v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return w},
efe(d,e,f){var w=d.b,v=w.m0()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.c)return f?B.or:null
if(d.d)return e?B.fp:null
w=d.a
v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
if(x.a.b(w))return w.gB(w)
return w},
e47(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.S(d)
v=J.S(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.e47(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.S(d)
v=J.S(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc0(d),w=w.gU(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.e47(t.b,v.h(e,s)))return!1}return!0}return J.D(d,e)},
e48(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.df(d)
v=x.N
u=J.bI(w.gc2(d),new A.bgz(),v).bv(0)
D.c.ek(u)
v=C.K(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
v.n(0,r,A.e48(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e48(v.gC(v)))
return w}return d},
e46(d,e,f){return D.R.bn(C.a6(["name",d,"catalogId",e,"args",A.e48(f)],x.N,x.X),null)},
efd(d,e){var w=null
if(A.e49(e))return
throw C.y(A.jh("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
e49(d){var w
try{D.R.bn(d,null)
return!0}catch(w){if(C.a3(w) instanceof C.Yl)return!1
else throw w}},
ayP(d){var w,v
A:{if(x.j.b(d)){w=C.fX(J.bI(d,A.f1f(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.kl(J.mD(d,new A.bgD(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.kl(J.mD(d,new A.bgE(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eUA(d){return A.zV(d,B.fp)},
zV(d,e){if(d===e)return!0
if(x.j.b(d))return J.jg(d,new A.dNB(e))
if(x.f.b(d))return J.jg(J.hI(d),new A.dNC(e))
return!1},
dRY(d){var w,v,u
if(d===B.fp||d===B.or)return null
if(!A.zV(d,B.fp)&&!A.zV(d,B.or))return d
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.dRY(v.gC(v)))
return w}if(x.G.b(d)){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dRY(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.K(w,w)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dRY(u.b))}return w}return d},
ePF(d,e){return new A.a2m(d,e)},
ebE(d){var w=d
for(;;){if(!(w instanceof A.Rx))break
w=w.a}return w},
dYn(d){var w=A.ebE(d)
return w instanceof A.mE&&w.r===B.Rz},
f19(d,e,f,g,h,i,j){var w,v=null,u=A.b7W(d.x),t=j==null?v:j.ch,s=d.gc0q(),r=$.ed1()
C.hn(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.ahH(d.at,w,C.K(x.N,x.dI))
r.n(0,d,w)
r=w}else r=w
return A.a8f(d.z,new A.dW5(d),e,r,s,"\x00inherit",v,g,new A.dW6(d),t===!0,!1,h,i,j,v,u,v)},
erd(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.S(e,"@"))if(f.ch){w=A.jh("Function '"+e+y.Y,v,u,B.Rz,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.Rz:v
throw C.y(A.jh("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
WG(d){return new A.be4(d)},
e3L(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.avJ("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.erd(m,e,g)
s=A.ea0(m.c,f)
w=x.G.b(s)&&s!==f?C.bX(s,x.N,x.z):f
r=A.eey(d,m,w)
q=J.S(r)
if(q.gbE(r))throw C.y(A.jh("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.e1(r,new A.be5(),x.N).a5(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ad(0,B.bS)>=0&&!D.b.S(e,"@")?g.TU(d.a,A.WG(d)):g
if(!p)return m.a8M(w,v)
try{q=m.a8M(w,v)
return q}catch(o){u=C.a3(o)
t=C.al(o)
q=A.ePF(u,t)
throw C.y(q)}},
eCD(d,e){var w,v,u=$.ezG()
C.hn(d)
w=u.a.get(d)
if(w==null){w=new C.rb(x.gq)
u.n(0,d,w)}u=J.S(w)
v=u.h(w,e)
if(v==null){v=A.eCC(d,e)
u.n(w,e,v)
u=v}else u=v
return u},
eCA(d,e){var w,v,u=$.eyd()
C.hn(d)
w=u.a.get(d)
if(w==null){w=new C.rb(x.gq)
u.n(0,d,w)}u=J.S(w)
v=u.h(w,e)
if(v==null){v=A.e0D(e.c,d.gacQ(),d.gKF(),null)
u.n(w,e,v)
u=v}else u=v
return u},
eCC(d,e){var w,v=A.eCA(d,e),u=$.ed0()
C.hn(e)
w=u.a.get(e)
if(w!=null&&w.gbE(w))v=A.eCE(v,w)
u=d.f.ad(0,B.bS)
if(u<0)return v
return x.G.a(A.e3K(v))},
eCE(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.w(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.ci(d,w,v)
t=C.K(w,v)
for(s=J.dw(n),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.n(0,q,p?C.a6(["anyOf",[r,B.Rw]],w,v):r)}u.n(0,o,t)
return u},
eey(d,e,f){var w,v,u=C.K(x.N,x.X)
for(w=J.dw(f),w=w.gU(w);w.t();){v=w.gC(w)
u.n(0,v.a,A.e3J(v.b))}return A.eCB(d,e,u)},
eCB(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.as(m)
for(w=C.N(f).i("by<1,2>"),v=new C.by(f,w).gU(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.eCD(d,e)
if(l.a===0)return A.aHp(t,f,!1)
s=J.w(t,n)
v=x.X
r=C.ci(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.ag(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.n(0,n,q)}m=C.K(m,v)
for(l=new C.by(f,w).gU(0);l.t();){u=l.d
w=u.b
if(w!=null)m.n(0,u.a,w)}return A.aHp(r,m,!1)},
e3J(d){var w,v,u
A:{if(d instanceof A.iz){w=d.aJ()
break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e3J(v.gC(v)))
break A}if(x.G.b(d)){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.e3J(u.b))}break A}w=d
break A}return w},
e3K(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.S(d)
u=v.h(d,"type")
if(u==null)v=v.W(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a6(["anyOf",C.a([d,B.d1y],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.eCz(q)}else q=!1
s=s.b
w.n(0,r,q?s:A.e3K(s))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e3K(v.gC(v)))
break A}w=d
break A}return w},
eCz(d){return J.jg(d,new A.be3())},
lo:function lo(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
bh4:function bh4(){},
bh5:function bh5(){},
bgA:function bgA(d,e){this.a=d
this.b=e},
bgB:function bgB(){},
bgC:function bgC(d,e){this.a=d
this.b=e},
bgX:function bgX(d,e,f){this.a=d
this.b=e
this.c=f},
bgY:function bgY(d){this.a=d},
bgZ:function bgZ(d){this.a=d},
bh_:function bh_(d){this.a=d},
bgW:function bgW(d){this.a=d},
bgV:function bgV(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bgT:function bgT(d){this.a=d},
bgU:function bgU(d){this.a=d},
bh2:function bh2(d){this.a=d},
bh1:function bh1(d,e){this.a=d
this.b=e},
bh3:function bh3(d,e,f){this.a=d
this.b=e
this.c=f},
bh0:function bh0(d){this.a=d},
bgy:function bgy(d,e,f){this.a=d
this.b=e
this.c=f},
bgw:function bgw(d,e,f){this.a=d
this.b=e
this.c=f},
bgv:function bgv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgx:function bgx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgu:function bgu(d,e){this.a=d
this.b=e},
bgz:function bgz(){},
bgD:function bgD(){},
bgE:function bgE(){},
bh7:function bh7(d){this.a=d},
bgF:function bgF(){},
bgH:function bgH(d,e){this.a=d
this.b=e},
bgS:function bgS(d,e,f){this.a=d
this.b=e
this.c=f},
bgO:function bgO(d,e){this.a=d
this.b=e},
bgP:function bgP(d,e){this.a=d
this.b=e},
bgQ:function bgQ(d){this.a=d},
bgR:function bgR(d){this.a=d},
bgI:function bgI(d,e){this.a=d
this.b=e},
bgK:function bgK(d,e,f){this.a=d
this.b=e
this.c=f},
bgL:function bgL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bgM:function bgM(){},
bgN:function bgN(d,e){this.a=d
this.b=e},
bgJ:function bgJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bh6:function bh6(d){this.a=d},
bgG:function bgG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aTP:function aTP(d){this.a=d},
dNB:function dNB(d){this.a=d},
dNC:function dNC(d){this.a=d},
a2m:function a2m(d,e){this.a=d
this.b=e},
c1S:function c1S(d){this.a=d
this.b=!1},
ctO:function ctO(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
a1A:function a1A(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
ahH:function ahH(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dW5:function dW5(d){this.a=d},
dW6:function dW6(d){this.a=d},
aZ2:function aZ2(){},
be4:function be4(d){this.a=d},
be5:function be5(){},
be3:function be3(){},
eUl(d){var w,v,u
if(C.hG(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.k.p(d)
return D.b.cS(w,".0")?D.b.a_(w,0,w.length-2):w}if(typeof d=="number")return D.k.p(d)
if(x.f.b(d)||x.j.b(d))try{v=D.R.bn(d,null)
return v}catch(u){return d}return d},
eGf(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.BH||o==null)return d
w=x.N
v=x.o
u=new A.kJ(B.BH,C.a6(["label",new A.kJ(B.lZ,r,r,!1,!0),"description",new A.kJ(B.lZ,r,r,!1,!0),"hidden",new A.kJ(B.lZ,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.tP){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.tP
t=s}}w=C.ci(o,w,v)
w.n(0,"@accessibility",u)
if(!o.W(0,p))w.n(0,p,u)
if(t)w.n(0,"@checks",new A.kJ(B.tP,r,r,!1,!1))
if(t&&!o.W(0,q))w.n(0,q,new A.kJ(B.tP,r,r,!1,!1))
return new A.kJ(B.BH,w,r,!1,!1)},
dRj(d){if(x.j.b(d))return C.fX(J.bI(d,A.f2J(),x.z),x.X)
if(x.G.b(d))return new C.mt(J.mD(d,new A.dRk(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.mt(J.mD(d,new A.dRl(),x.z,x.X),x.cq)
return d},
eWy(d){var w=J.w(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
eWH(d){var w=J.w(d,"type"),v=J.fT(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
eWz(d){var w=J.w(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.jg(w,new A.dPm())
return!1},
eWt(d){var w,v=J.w(d,"properties"),u=!1
if(x.f.b(v)){w=J.S(v)
if(w.gD(v)===1)u=w.W(v,"event")||w.W(v,"functionCall")}return u},
DO:function DO(d,e){this.a=d
this.b=e},
kJ:function kJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
o9:function o9(d,e,f){this.a=d
this.b=e
this.c=f},
aBk:function aBk(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
boq:function boq(d){this.a=d},
boU:function boU(d,e,f){this.a=d
this.b=e
this.c=f},
boI:function boI(d,e,f){this.a=d
this.b=e
this.c=f},
bot:function bot(d,e,f){this.a=d
this.b=e
this.c=f},
bou:function bou(d,e){this.a=d
this.b=e},
boC:function boC(d){this.a=d},
bov:function bov(){},
boD:function boD(d,e){this.a=d
this.b=e},
bow:function bow(d,e,f){this.a=d
this.b=e
this.c=f},
box:function box(d){this.a=d},
bor:function bor(d){this.a=d},
bos:function bos(){},
boF:function boF(d,e,f){this.a=d
this.b=e
this.c=f},
boH:function boH(d,e,f){this.a=d
this.b=e
this.c=f},
boG:function boG(d,e){this.a=d
this.b=e},
boy:function boy(){},
boE:function boE(d,e){this.a=d
this.b=e},
boz:function boz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
boA:function boA(d){this.a=d},
boB:function boB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
boK:function boK(d){this.a=d},
boL:function boL(d,e){this.a=d
this.b=e},
boM:function boM(d,e){this.a=d
this.b=e},
boN:function boN(d,e){this.a=d
this.b=e},
boO:function boO(d,e){this.a=d
this.b=e},
boP:function boP(d,e){this.a=d
this.b=e},
boJ:function boJ(){},
boQ:function boQ(d,e){this.a=d
this.b=e},
boR:function boR(d,e){this.a=d
this.b=e},
boS:function boS(d,e){this.a=d
this.b=e},
boT:function boT(){},
bop:function bop(d,e,f){this.a=d
this.b=e
this.c=f},
boo:function boo(d,e,f){this.a=d
this.b=e
this.c=f},
dRk:function dRk(){},
dRl:function dRl(){},
dPm:function dPm(){},
eIs(d,e){var w=null,v=A.rx(w,w,e.i("np<0>?")),u=e.i("jn<0>"),t=x.N,s=e.i("cs<jn<0>>")
v=new A.ac0(d,1e4,v,C.K(u,e.i("am3<0>")),C.K(x.U,u),C.K(t,s),C.as(u),C.K(t,s),C.as(u),C.K(x.ot,x.C),C.as(t),C.as(t),e.i("ac0<0>"))
v.bbS(d,w,w,e)
return v},
e8C(d){return C.h5(d,C.U("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dNZ(),null)},
epo(d,e,f){var w,v=C.U("/+$",!0,!1,!1,!1),u=C.a5(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.e8C(d):A.e8C(d)+"-["+A.e8C(u)+"]"
return f>1?w+"#"+f:w},
e9p(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.e0W(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.aq(u)===J.aq(e)
t=C.ab8(J.aq(e),new A.dRo(v,u,e),!0,x.X)
return v.a?d:new I.m1(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.aq(u)===J.aq(e)
t=C.K(x.N,x.X)
for(r=J.dw(e),r=r.gU(r);r.t();){q=r.gC(r)
p=C.bk(q.a)
o=w?null:J.w(u,p)
n=A.e9p(o,q.b)
t.n(0,p,n)
if(!v||!J.eR(u,p)||!A.e0W(n,o))s=!1}return s?d:new C.mt(t,x.bj)}return e},
am3:function am3(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ac0:function ac0(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
bzk:function bzk(d){this.a=d},
bz3:function bz3(d,e){this.a=d
this.b=e},
bzl:function bzl(d){this.a=d},
bz2:function bz2(d,e){this.a=d
this.b=e},
bzm:function bzm(d){this.a=d},
bzi:function bzi(){},
bzj:function bzj(d){this.a=d},
bzn:function bzn(d){this.a=d},
bzg:function bzg(d){this.a=d},
bz6:function bz6(d){this.a=d},
bz7:function bz7(d){this.a=d},
bz8:function bz8(d){this.a=d},
bz9:function bz9(d){this.a=d},
bza:function bza(d,e){this.a=d
this.b=e},
bz5:function bz5(d,e){this.a=d
this.b=e},
bzh:function bzh(d){this.a=d},
bz_:function bz_(d){this.a=d},
bz0:function bz0(d){this.a=d},
bz1:function bz1(d){this.a=d},
bz4:function bz4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bzd:function bzd(d,e,f){this.a=d
this.b=e
this.c=f},
bzf:function bzf(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bze:function bze(d,e){this.a=d
this.b=e},
bzc:function bzc(d){this.a=d},
bzb:function bzb(d,e){this.a=d
this.b=e},
dNZ:function dNZ(){},
dRo:function dRo(d,e,f){this.a=d
this.b=e
this.c=f},
e9A(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.S(d)
v=J.S(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.e9A(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.S(d)
v=J.S(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc0(d),w=w.gU(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.e9A(t.b,v.h(e,s)))return!1}return!0}return J.D(d,e)},
e9B(d){var w
if(x.j.b(d))return C.e4(J.bI(d,A.f6A(),x.X))
if(x.f.b(d)){w=J.dw(d)
return C.ei8(w.e1(w,new A.dRR(),x.X))}return J.aR(d)},
lY:function lY(d){this.a=d},
a1y:function a1y(d,e){this.c=d
this.a=e},
dRR:function dRR(){},
bkX:function bkX(d){this.a=d},
bJq:function bJq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bJu:function bJu(d){this.a=d},
bJz:function bJz(d,e){this.a=d
this.b=e},
bJw:function bJw(d){this.a=d},
bJv:function bJv(d){this.a=d},
bJx:function bJx(){},
bJy:function bJy(d){this.a=d},
bJr:function bJr(d){this.a=d},
bJs:function bJs(d,e){this.a=d
this.b=e},
bJt:function bJt(d){this.a=d},
f1V(d){var w
for(w=d.x,w=w.gc0(w),w=w.gU(w);w.t();)w.gC(w)
return C.K(x.N,x.dx)},
f6i(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.h5(d,C.U("\\[(\\d+)\\]",!0,!1,!1,!1),new A.e0s(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a5(t,"~","~0")
r.push("/"+C.a5(s,"/","~1"))}}return D.c.hy(r)},
f0l(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.K(w,w)
for(u=C.e4X(d,g,C.a2(d).c),u=new C.XR(J.ag(u.a),u.b);u.t();){t=u.a
t=t.gC(t)
s=J.S(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.n(0,o,C.bk(p?n:q))}w=C.K(w,w)
for(m=0;m<d.length;++m){l=J.w(d[m],"id")
if(typeof l=="string")w.n(0,l,"/components/"+m)}k=new A.dVu(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.J)(g),++i)k.$2(g[i],null)},
f0D(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bG(f))return!0
w=C.as(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.J)(d),++u){s=J.w(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.J)(d),++u)if(A.eoz(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.cd(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.ag(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.eoZ(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
e9x(d){return"["+J.bI(d,new A.dRL(),x.N).a5(0,", ")+"]"},
eoz(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.S(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.w(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.mb(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.e9x(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.lj(i,m,v,a1))
return new A.mc(i,C.fX(l,x.v),v,m,n,a1,n)}for(l=J.ag(A.eY8(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.f6i(s.b)
o=A.eoZ(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.mc)return o}return n},
eoZ(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.S(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.mb(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.e9x(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.lj(j,s,w,k))
return new A.mc(j,C.fX(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.mb(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.e9x(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.lj(u,r,w,k))
return new A.mc(u,C.fX(q,x.v),w,r,t,k,t)}return t},
f0n(d){var w,v,u,t=null,s=C.as(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=J.w(d[v],"id")
if(typeof u!="string")continue
if(D.r.k(0,u)||!s.E(0,u))throw C.y(A.Du("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aN,t,t,t))}},
erX(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.N(d),v=C.cd(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.ag(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.Du("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aN,k,k,k))}}v=x.N
q=C.as(v)
p=new A.dWj(50,C.as(v),q,e,d)
o=C.I(d,w.c)
D.c.ek(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.J)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cw(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.J)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
erw(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.Du("Missing root component: No component has id='"+w+"'",k,j,D.u,B.aN,k,k,k))
if(!f.b){t=C.I(d,C.N(d).c)
D.c.ek(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.J)(t),++r){q=t[r]
for(p=J.ag(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.Du("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aN,k,k,k))}}}m=A.erX(d,e,v,k,w)
if(!f.a&&u){u=d.cR(m)
l=C.I(u,C.N(u).c)
D.c.ek(l)
if(l.length!==0)throw C.y(A.Du("Component '"+D.c.gN(l)+"' is not reachable from '"+w+"'",k,j,l,B.aN,k,k,k))}A.eUe(d,e,v,1e4,w)},
eUe(d,e,f,g,h){var w,v,u,t=new A.dNh(C.K(x.N,x.S),e,d,g)
if(f)for(w=C.cd(d,d.r,C.N(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
erx(d){var w=A.eWb(d)
new A.dVx(w).$4$inDataValue(d,null,0,!1)},
eWb(d){var w
A:{w=J.w(d,"version")
break A}if(typeof w!="string")return!1
w=A.b7W(w)
w=w==null?null:w.ad(0,B.bS)>=0
return w===!0},
eY8(d,e){var w=J.w(d,"component")
if(typeof w!="string")return B.ad3
return A.auM(d,e.h(0,w))},
e0s:function e0s(){},
dVu:function dVu(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dVv:function dVv(d){this.a=d},
dVw:function dVw(d){this.a=d},
dRL:function dRL(){},
dWj:function dWj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dNh:function dNh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dVx:function dVx(d){this.a=d},
eaj(d){var w,v=d.gask(),u=$.eAd()
C.hn(v)
w=u.a.get(v)
if(w==null){w=A.eZb(v)
u.n(0,v,w)
u=w}else u=w
return u},
eZb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.K(h,g)
for(w=d.a,w=w.gc0(w),w=w.gU(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.K(h,u)
for(r=J.dw(t.b),r=r.gU(r);r.t();){q=r.gC(r)
p=q.b
if(A.e8n(p))s.n(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.as(h)
for(q=s.$ti.i("q4<1,2>"),p=new C.q4(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.wX)r.E(0,o.a)}p=C.as(h)
for(n=new C.q4(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.wX))p.E(0,o.a)}n=C.K(h,v)
for(s=new C.q4(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.EJ){l=m.a
q=o.a
k=C.as(h)
for(j=l.gc0(l),j=j.gU(j);j.t();){i=j.gC(j)
if(A.e8n(i.b))k.E(0,i.a)}n.n(0,q,k)}}f.n(0,t,new A.uv(r,p,n))}return C.kl(f,h,g)},
e8n(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.wy
v=q
if(w){v=d.a
u=v
u=C.hG(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.EJ
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.jg(r.geN(r),A.f0C())
break A}if(d instanceof A.wX){u=!0
break A}u=q}return u},
auM(d,e){return new C.jy(A.f0A(d,e),x.gN)},
f0A(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$auM(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dw(w),r=r.gU(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.w8(A.dQI(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dQI(d,e,f){return new C.jy(A.eXN(d,e,f),x.gN)},
eXN(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dQI(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.E3(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.S(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.w8(A.dQI(q.h(w,o),p+o+"]",u))
case 11:case 9:++o
t=8
break
case 10:t=1
break
case 7:t=x.f.b(w)?12:13
break
case 12:n=J.cL(w,x.N,x.X)
m=n.h(0,"componentId")
if(typeof m=="string"){q=typeof n.h(0,"path")=="string"
l=m}else{l=null
q=!1}t=q?14:15
break
case 14:t=16
return g.b=new A.E3(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gN(D.c.gN(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gc0(n),q=q.gU(q),p=v+"."
case 19:if(!q.t()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.w8(A.dQI(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
uv:function uv(d,e,f){this.a=d
this.b=e
this.c=f},
E3:function E3(d,e){this.a=d
this.b=e},
e0D(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.w(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.ci(e,w,v)
t=C.K(w,v)
s=J.w(e,p)
if(n.b(s))t.v(0,J.cL(s,w,v))
t.v(0,J.cL(o,w,v))
u.n(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.K(n,w)
q=x.G.a(new A.cJv(r,f,g,v,C.K(n,n)).a6f(d,new A.Ts(r,"catalog")))
if(v.a===0)return q
u=C.ci(q,n,w)
w=C.K(n,w)
n=x.b.a(J.w(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.n(0,p,w)
return u},
b6L(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.as(x.N):f
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.b6L(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cL(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.S(s,"#/")){r=D.b.S(s,"#/$defs/")
if(r&&B.I1.k(0,D.c.gN(D.b.aC(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a4Y(e,D.b.aC(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.kY("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cL(q,v,u)
p=C.cw(m,v)
p.E(0,s)
o=A.b6L(r,e,p)
if(!w.b(o))return t
w=C.ci(J.cL(o,v,u),v,u)
for(v=t.gc0(t),v=v.gU(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.n(0,r,A.b6L(u.b,e,m))}return w}w=C.K(v,u)
for(v=t.gc0(t),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b6L(u.b,e,m))}return w},
a4Y(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.S(e,"/"))return o
for(w=C.bV(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),u=x.j,t=x.f,v=v.i("at.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a5(r,"~1","/")
q=C.a5(r,"~0","~")
if(t.b(s)){r=J.df(s)
if(!r.W(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.bb(q,o)
if(p==null||p<0||p>=J.aq(s))return o
s=J.w(s,p)}else return o}return s},
Ts:function Ts(d,e){this.a=d
this.b=e},
cJv:function cJv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
elQ(d,e,f){return new A.a1h(d,!1,!1,e,f)},
a1h:function a1h(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
eIP(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ad(0,B.bS),u=(w?d.f:g).ad(0,B.bS),t=A.b6u(u>=0?B.tF:B.bS)
u=t
t=A.b6u(w?d.f:g)
w=t
return new A.Zh(d,w,f,v>=0,u,h.i("@<0>").cw(i).i("Zh<1,2>"))},
eIU(d,e,f){var w,v,u,t,s,r,q
for(w=J.df(d),v=0;v<4;++v){u=B.cmy[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.W(d,q)&&w.W(d,s)){u=C.n(q)
A.BP("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
eIR(d,e,f){var w,v,u,t
for(w=J.dw(d),w=w.gU(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a5(u,"~","~0")
A.e5Q(v,f,"/"+C.a5(u,"/","~1"))}},
eIZ(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.S(d)
v=w.h(d,s)
if(v==null)w=w.W(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.w(d,s)
for(r=J.ag(J.iZ(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.xG(u,!1))throw C.y(A.cU("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aN,t,"/"+e+"/extensions/"+A.aEY(C.n(u)),t))}}},
BP(d,e,f){var w=null
return C.az(A.cU(f,w,"VALIDATION_FAILED",C.a([A.NK(e,f,d,w)],x.w),w,d,w))},
e5Q(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.S(d),v=f+"/",u=0;u<w.gD(d);++u)A.e5Q(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.S(d)
t=w.h(d,"@call")
if(typeof t=="string")A.eIS(d,t,e,f)
for(w=w.gc0(d),w=w.gU(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a5(r,"~","~0")
q=v+C.a5(r,"/","~1")}else q=f
A.e5Q(s.b,e,q)}},
eIS(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.S(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cU(r+" has non-object 'args'.",u,t,B.aN,u,A.Zi(g,"/args"),u))
if(D.b.S(e,"@")){A.eIT(d,e,w,r,g)
return}if(!A.xG(e,!1))throw C.y(A.cU(r+" does not name a valid UAX #31 identifier.",u,t,B.aN,u,A.Zi(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cU(r+" has a non-string 'catalogId'.",u,t,B.aN,u,A.Zi(g,"/catalogId"),u))
if(x.f.b(w))A.eIQ(w,r,g)},
eIQ(d,e,f){var w,v
for(w=J.ag(J.iZ(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.xG(v,!1))throw C.y(A.cU(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aN,null,A.Zi(f,"/args/"+A.aEY(C.n(v))),null))}},
eIT(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cU(g+y.u,u,t,B.aN,u,A.Zi(h,""),u))
if(J.eR(d,"catalogId"))throw C.y(A.cU(g+y.N,u,t,B.aN,u,A.Zi(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.ag(J.iZ(f));w.t();){v=w.gC(w)
if(!J.D(v,"offset"))throw C.y(A.cU(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aN,u,A.Zi(h,"/args/"+A.aEY(C.n(v))),u))}},
Zi(d,e){return d.length===0?null:d+e},
eIX(d,e){var w,v,u=A.elR(d),t=e+new C.ab(u,new A.bB7(),C.N(u).i("ab<b7.E,c>")).hy(0)
if(A.aKW(d)===B.JD){u=$.ewM()
w=C.bh(J.w(d,"details"))
v=u.br(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a5(u,"~","~0")
return t+"/"+C.a5(u,"/","~1")}}return t.length===0?"/":t},
ein(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.d3(d),v=w.gU(d);v.t();){u=v.gC(v)
t=A.aKW(u)
if(!(t===B.JF||t===B.JE||t===B.VU))q.push(u)}for(w=w.gU(d);w.t();){v=w.gC(w)
u=A.aKW(v)
if(u===B.JF||u===B.JE||u===B.VU)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.J)(q),++s){r=q[s]
u=A.eIX(r,e)
t=A.aKW(r)===B.JD?"missing_field":"invalid_value"
w.push(new A.lj(u,t,A.aKX(r),null))}return w},
eio(d,e,f){var w,v,u,t,s,r,q,p=J.S(d)
if(p.gae(d))return
w=A.ein(d,f)
v=x.N
u=C.as(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.J)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gd9(0)
else q=f.length===0?"/":f
throw C.y(A.cU(e+": "+p.e1(d,new A.bBa(),v).a5(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
aEY(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
eIW(d){var w=x.N,v=C.as(w),u=J.w(d,"$defs")
A:{if(x.f.b(u)){w=J.cL(u,w,x.X)
break A}w=B.mK
break A}new A.bB6(C.as(x.X),v,w).$1(d)
return v},
eJ1(d,e,f){var w,v,u,t,s=x.N,r=C.as(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=e[v]
if(!f.W(0,u))r.E(0,u)}t=J.w(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.ci(J.cL(t,s,w),s,w)
break A}w=C.K(s,x.X)
break A}r=new A.bBb(C.as(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.ci(r,s,x.X)
s.n(0,"$defs",w)
return s},
eIV(d){var w,v,u,t="unevaluatedProperties"
if(!J.D(J.w(d,"type"),"object"))return d
w=C.ci(d,x.N,x.X)
v=w.I(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.n(0,t,u==null?!1:u)
return w},
eJ0(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.S(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.ci(w.mK(d,u,t),u,t)
u=[]
for(w=J.ag(v);w.t();){s=w.gC(w)
r=A.eIY(s,e)
r=A.eJ_(r==null?s:r)
u.push(r==null?s:r)}t.n(0,"oneOf",u)
return t},
eJ_(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.S(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.w(v,"args")))return null
s=x.N
u=x.X
w=C.ci(w.mK(d,s,u),s,u)
u=C.ci(J.cL(v,s,u),s,u)
u.n(0,"args",C.a6(["type","object"],s,s))
w.n(0,t,u)
return w},
eIY(d,e){var w
if(!x.f.b(d)||J.aq(d)!==1)return null
w=J.w(d,"$ref")
if(typeof w!="string"||!D.b.S(w,"#/"))return null
return A.a4Y(e,D.b.aC(w,1))},
aEX(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.df(d),u=v.gc0(d),u=u.gU(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.D(s,r)&&J.D(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.n(0,C.n(s),A.aEX(t.b))}if(J.D(v.h(d,"format"),"uri")&&!v.W(d,r))w.n(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.aEX(v.gC(v)))
break A}w=d
break A}return w},
bB8(d){var w,v,u
A:{if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.n(u.a),A.bB8(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.bB8(v.gC(v)))
break A}w=d
break A}return w},
Zh:function Zh(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bB5:function bB5(){},
bB7:function bB7(){},
bBa:function bBa(){},
bB6:function bB6(d,e,f){this.a=d
this.b=e
this.c=f},
bBb:function bBb(d,e,f){this.a=d
this.b=e
this.c=f},
bB9:function bB9(d){this.a=d},
a5J:function a5J(d,e){this.c=d
this.a=e},
aLq:function aLq(){var _=this
_.e=_.d=$
_.c=_.a=null},
c1G:function c1G(d){this.a=d},
aYP:function aYP(d,e){this.c=d
this.a=e},
b36:function b36(){},
eZD(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.i
break
case"end":w=D.d7
break
default:w=D.as
break}return w},
esh(d,e){var w=J.S(e),v=A.Oz(w.h(e,"justify"))
v=A.eF5(B.cg4,x.b7).h(0,v)
if(v==null)v=D.d
return new A.ak6(d,v,A.eZD(A.Oz(w.h(e,"align"))),A.eDl(e,"children"),null)},
eXr(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dSK.k(0,A.Oz(J.w(e,"variant")))
break A}w=!1
break A}return w},
eYD(d){var w,v,u
if(d.f!==B.o2)return B.dBz
w=d.r.ct()
v=A.eDk(J.w(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.k.a6(Math.min(v,1e4)*100)):0
return new C.W(u,A.eXr(d.c,w))},
ak6:function ak6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aR3:function aR3(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
chE:function chE(d){this.a=d},
chG:function chG(){},
chF:function chF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
chH:function chH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b3n:function b3n(){},
f8C(d,e,f){var w,v,u,t,s,r,q=A.eX9(C.h5(A.eV9(d),$.ezf(),new A.e1A(),null),e)
for(w=$.eyN(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.h5(q,r,new A.e1B(u),null)}return A.eYE(q,f)},
eX9(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.ezB()
t=C.h6(v,u,"",0)
s=$.eyH().br(t)
if(s instanceof C.U5){v=s.b
r=A.eZi(D.b.aC(t,v.index+v[0].length))
q=v[1].length
t=e?C.fd(57360+q)+r+C.fd(57360):r}else if(e){v=$.eze()
t=C.e1M(t,v,new A.dQk(),0)}o[w]=t}if(!e)return D.c.a5(o,"\n")
p=D.c.kv(o,new A.dQl())
if(p<0)return""
return D.c.a5(D.c.dY(o,p,D.c.aWs(o,new A.dQm())+1),"\n")},
eZi(d){var w,v=D.b.G_(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.q(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.q(D.b.a_(v,0,t)):D.b.q(v)},
eYE(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.ez("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dRm(j,k,new A.dRn(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.fd(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.fd(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.e0G)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.fd(t)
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
d=p}return C.bB(m,m,m,m,m,m,m,m,m,m,d==null?C.bk(d):d)}return v===0?B.e0J:C.bB(k,m,m,m,m,m,m,m,m,m,m)},
b5E(d,e){return new C.W(C.fd(d),C.fd(e))},
eW_(d){return C.h5(d,$.ezA(),new A.dPa(),null)},
eV9(d){return C.h5(d,$.ezm(),new A.dO_(),null)},
e1A:function e1A(){},
e1B:function e1B(d){this.a=d},
dQk:function dQk(){},
dQl:function dQl(){},
dQm:function dQm(){},
dRn:function dRn(d,e){this.a=d
this.b=e},
dRm:function dRm(d,e,f){this.a=d
this.b=e
this.c=f},
dPa:function dPa(){},
dO_:function dO_(){},
f_q(d,e,f,g){var w,v,u,t,s=null,r=J.S(f),q=A.Oz(r.h(f,"text"))
if(q==null)q=""
w=new A.dU1(C.aw(d).ok)
v=new A.dU0()
u=w.$1(A.Oz(r.h(f,"variant")))
r=u==null
if(r)d.a0(x.bI)
t=A.f8C(q,r,new A.dU_(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eO(t,s,s,s,v.$1(u),s)
return r},
dU1:function dU1(d){this.a=d},
dU0:function dU0(){},
dU_:function dU_(d,e){this.a=d
this.b=e},
WN:function WN(d,e,f){this.f=d
this.b=e
this.a=f},
abZ:function abZ(d){this.a=d},
k1:function k1(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
avK:function avK(d,e){this.a=d
this.b=e},
eg2(d){var w=d.a0(x.oP)
return w==null?null:w.f},
a9j:function a9j(d,e,f){this.f=d
this.b=e
this.a=f},
e5I(d,e,f){return new A.Qm(d,f,e,new A.abZ(d.a))},
erk(d,e,f){A.eg2(d)
return null},
eTQ(d,e,f){if(e.f===B.o2)return A.e5I(e,null,f)
A.erk(d,e,f)
return null},
f8f(d,e,f){return null},
eTS(d,e){var w,v,u,t=null,s=e.r.ct(),r=d.a0(x.lY),q=A.eqd(e,s,r==null?t:r.f),p=A.e9i(e,q,"label"),o=A.e9i(e,q,"description"),n=A.e9i(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.eY4(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.ew(w,C.b4(t,t,t,new C.hh(new A.WN(new A.dMJ(e),new A.aiO(e,s,t),t),new A.JM(e.e)),v,t,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.S,t),t)},
eWl(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.ea3(u,"1.0")
return w>=0}return!1},
eqd(d,e,f){var w=J.S(e),v=w.h(e,"@accessibility")
if(v instanceof A.lY)v=v.a
if(v!=null)return v
if(A.eWl(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.lY?w.a:w},
eqh(d,e){var w=e instanceof A.lY?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.SS(w,0)
return w},
e9i(d,e,f){var w
if(!x.f.b(e))return null
w=A.Oz(A.eqh(d,J.w(e,f)))
return w==null||w.length===0?null:w},
eY4(d,e,f){var w
if(!x.f.b(e))return!1
w=A.eDj(A.eqh(d,J.w(e,f)))
return w===!0},
Qm:function Qm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aUr:function aUr(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cvJ:function cvJ(d){this.a=d},
cvI:function cvI(d){this.a=d},
dMJ:function dMJ(d){this.a=d},
aiO:function aiO(d,e,f){this.c=d
this.d=e
this.a=f},
aO0:function aO0(){this.c=this.a=this.d=null},
c7S:function c7S(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c7R:function c7R(d){this.a=d},
b3d:function b3d(){},
b3B:function b3B(){},
dZ4(d,e,f){var w,v={}
v.a=!1
w=d.lk(0,new A.dZ5(v,e,f))
v.a=!0
return w},
dZ5:function dZ5(d,e,f){this.a=d
this.b=e
this.c=f},
Ry:function Ry(){},
bPj:function bPj(d){this.a=d},
bPi:function bPi(){},
bPk:function bPk(){},
afP:function afP(d,e,f){this.f=d
this.b=e
this.a=f},
eDV(d,e){return new A.pV(d,e)},
efl(d){var w,v,u,t,s,r,q=null,p=$.evE().br(d)
if(p==null)throw C.y(C.eM(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.ePw(w,q)
if(s==null)C.az(C.eM("Could not parse BigInt",w,q))
r=t==null?0:-C.eV(t,q,q)
return new A.pV(s,r+u.length)},
e4b(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.W(d,new A.pV(e.a.aY(0,$.e2K().aXO(v-u)),v))
break A}if(v<u){w=new C.W(new A.pV(d.a.aY(0,$.e2K().aXO(u-v)),u),e)
break A}w=new C.W(d,e)
break A}return w},
pV:function pV(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
bhq:function bhq(d){this.a=d},
efP(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
e4t(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
eER(d,e){if(d.charCodeAt(0)<128){if(A.e4t(d)||d==="-"){$.OU=B.Ix
return!0}if(A.efP(d)){$.OU=B.U0
return!0}return!1}$.OU=B.Ix
return!0},
eES(d,e){if(d.charCodeAt(0)<128){if(A.e4t(d)){$.OU=B.Ix
return!0}if(A.efP(d)){$.OU=B.U0
return!0}$.OU=B.avh
return!1}$.OU=B.Ix
return!0},
efQ(d,e){var w,v,u=$.ie,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.e4t(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.dn("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.ie+1
$.ie=s}return $.ie>u},
efS(d,e){var w,v,u=$.ie
if(!A.eES(d[u],!0))return!1
w=$.ie=$.ie+1
v=d.length
for(;;){if(!(w<v&&A.eER(d[w],!0)))break
w=$.ie+1
$.ie=w}w=$.ie
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
eET(d,e,f){var w,v
if(!A.efS(d,!0))return!1
w=$.ie
v=d.length
if(w<v&&d[w]==="."){do{++w
$.ie=w
if(w===v)return!1
if(!A.efS(d,!0))return!1
w=$.ie}while(w<v&&d[w]===".")}else return!1
if($.OU===B.U0)return!1
return!0},
eEV(d,e){var w,v,u,t=$.ie=$.ie+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.ie=t}if(t>=w||d[t]!=='"')return!1
$.ie=t+1
return!0},
efR(d){var w,v,u,t,s,r=d.length,q=0
for(;;){w=$.ie
if(!(w<r&&q<4))break
v=w
u=0
for(;;){t=v<r
if(t){s=d[v]
s=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57}else s=!1
if(!s)break
u=u*10+(d[v].charCodeAt(0)-48);++v
$.ie=v}if(v===w||v-w>3||u>255)return!1;++q
if(q<4&&t&&d[v]===".")$.ie=v+1}return q===4},
eEU(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.ie,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.ie=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.ie=t
if(!A.efR(d))return!1
return v?u<6:u===6}if(s-t>4)return!1
if(d[s]!==":")break
t=s
for(;;){if(!(t<w&&d[t]===":"))break;++t
$.ie=t}p=t-s
if(p>2)return!1
if(p===2){if(v)return!1
u+=2
v=!0}else ++u}if(u<2)return!1
return v?u<7:u===7},
e4u(d,e,f){var w,v,u,t
$.ie=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.eEV(d,!0)||$.ie>=w)return!1}else{if(!A.efQ(d,!0)||$.ie>=w)return!1
while(v=$.ie,d[v]==="."){++v
$.ie=v
if(v>=w)return!1
if(!A.efQ(d,!0))return!1
if($.ie>=w)return!1}}v=$.ie
u=v+1
t=!0
if(u<w)if(v<=64){$.ie=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.eET(d,!1,!0))return!1
return $.ie===w}v=$.ie=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.aC(d,v-1).toLowerCase(),"ipv6:")){$.ie=v+5
if(!A.eEU(d))return!1}else if(!A.efR(d))return!1
v=$.ie
if(v<w){u=$.ie=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
afK:function afK(d,e){this.a=d
this.b=e},
OY:function OY(d,e){this.a=d
this.b=e},
aKb:function aKb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEm:function aEm(d,e,f){this.c=d
this.e=e
this.a=f},
eDu(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
if(!n.b(d))return o
w=C.a([],x.oW)
v=J.S(d)
u=v.h(d,"falas")
if(x.j.b(u))for(t=J.ag(u);t.t();){s=t.gC(t)
if(n.b(s)){r=J.w(s,"texto")
r=D.b.q(C.n(r==null?"":r)).length!==0}else r=!1
if(r){r=J.S(s)
q=r.h(s,"quem")
q=C.n(q==null?"professor":q)
p=C.n(r.h(s,"texto"))
r=C.c9(r.h(s,"em"))
r=r==null?o:D.k.aa(r)
w.push(new F.l1(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c9(v.h(d,"atualizadaEm"))
v=v==null?o:D.k.aa(v)
return new A.tb(n,t,w,v==null?0:v)},
f4G(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
e_u(){var w=0,v=C.m(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$e_u=C.i(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b5().b
f===$&&C.e()
r=f
q=r.gaO().e.a
if(q==null)throw C.y(B.dAB)
t=4
f=r.ax
f===$&&C.e()
j=x.N
i=C.a6(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.kw("me-explique-token",C.a6(["acao","token"],j,j),i).aH(0,D.lm),$async$e_u)
case 7:p=a0
o=F.elv(p.a)
if(!A.f8x(o.c))throw C.y(B.dAC)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a3(e)
if(f instanceof C.wl){n=f
m=C.al(e)
l=n.b
if(x.f.b(l)){f=J.w(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bEq(A.f4G(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$e_u,v)},
eNA(d,e,f,g){return new A.LV(g,f,e,d,null)},
tb:function tb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
LV:function LV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
aqf:function aqf(d,e,f,g,h,i,j){var _=this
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
dzD:function dzD(d){this.a=d},
dzi:function dzi(d,e,f){this.a=d
this.b=e
this.c=f},
dyF:function dyF(){},
dyG:function dyG(d,e){this.a=d
this.b=e},
dzd:function dzd(){},
dze:function dze(d){this.a=d},
dzf:function dzf(){},
dzg:function dzg(){},
dzc:function dzc(d){this.a=d},
dy5:function dy5(d,e){this.a=d
this.b=e},
dyO:function dyO(d,e){this.a=d
this.b=e},
dyN:function dyN(d){this.a=d},
dyP:function dyP(){},
dza:function dza(d,e){this.a=d
this.b=e},
dzb:function dzb(d,e){this.a=d
this.b=e},
dz9:function dz9(d,e){this.a=d
this.b=e},
dz8:function dz8(d,e,f){this.a=d
this.b=e
this.c=f},
dyb:function dyb(){},
dya:function dya(d){this.a=d},
dy9:function dy9(d){this.a=d},
dyX:function dyX(d){this.a=d},
dyW:function dyW(d){this.a=d},
dyJ:function dyJ(d){this.a=d},
dyk:function dyk(d,e){this.a=d
this.b=e},
dyL:function dyL(d,e){this.a=d
this.b=e},
dyM:function dyM(d){this.a=d},
dyc:function dyc(){},
dyd:function dyd(d){this.a=d},
dye:function dye(d){this.a=d},
dyf:function dyf(d,e){this.a=d
this.b=e},
dyg:function dyg(d,e){this.a=d
this.b=e},
dzy:function dzy(d,e){this.a=d
this.b=e},
dzz:function dzz(d){this.a=d},
dyK:function dyK(d){this.a=d},
dzh:function dzh(d){this.a=d},
dz_:function dz_(d,e){this.a=d
this.b=e},
dz0:function dz0(d,e){this.a=d
this.b=e},
dz1:function dz1(d){this.a=d},
dz3:function dz3(d){this.a=d},
dyY:function dyY(d,e){this.a=d
this.b=e},
dz4:function dz4(d){this.a=d},
dz2:function dz2(d){this.a=d},
dyZ:function dyZ(d,e){this.a=d
this.b=e},
dz5:function dz5(d){this.a=d},
dz6:function dz6(d,e,f){this.a=d
this.b=e
this.c=f},
dz7:function dz7(d){this.a=d},
dyV:function dyV(d){this.a=d},
dyh:function dyh(d){this.a=d},
dyi:function dyi(d,e){this.a=d
this.b=e},
dy8:function dy8(d){this.a=d},
dy6:function dy6(d,e){this.a=d
this.b=e},
dy7:function dy7(d){this.a=d},
dyj:function dyj(d){this.a=d},
dzC:function dzC(d){this.a=d},
dzB:function dzB(d){this.a=d},
dzA:function dzA(d){this.a=d},
dzn:function dzn(){},
dzo:function dzo(d,e){this.a=d
this.b=e},
dzp:function dzp(d){this.a=d},
dzr:function dzr(){},
dzq:function dzq(d){this.a=d},
dzs:function dzs(d){this.a=d},
dyT:function dyT(d,e){this.a=d
this.b=e},
dyR:function dyR(d){this.a=d},
dyS:function dyS(d,e){this.a=d
this.b=e},
dyQ:function dyQ(){},
dyU:function dyU(){},
dzu:function dzu(d,e){this.a=d
this.b=e},
dzv:function dzv(){},
dzw:function dzw(){},
dzx:function dzx(d){this.a=d},
dzt:function dzt(d){this.a=d},
dyy:function dyy(d){this.a=d},
dyz:function dyz(d){this.a=d},
dyA:function dyA(d,e){this.a=d
this.b=e},
dyB:function dyB(d){this.a=d},
dyx:function dyx(d){this.a=d},
dyC:function dyC(d){this.a=d},
dyD:function dyD(d){this.a=d},
dyv:function dyv(d){this.a=d},
dyw:function dyw(d){this.a=d},
dyE:function dyE(d){this.a=d},
dyI:function dyI(d){this.a=d},
dyH:function dyH(d){this.a=d},
dyo:function dyo(d){this.a=d},
dyp:function dyp(d){this.a=d},
dyn:function dyn(d){this.a=d},
dyq:function dyq(d){this.a=d},
dyr:function dyr(d){this.a=d},
dys:function dys(d){this.a=d},
dym:function dym(d){this.a=d},
dyu:function dyu(){},
dyt:function dyt(d,e){this.a=d
this.b=e},
dyl:function dyl(d,e,f){this.a=d
this.b=e
this.c=f},
dzk:function dzk(d){this.a=d},
dzj:function dzj(d,e){this.a=d
this.b=e},
dzl:function dzl(d){this.a=d},
dzm:function dzm(d){this.a=d},
ahZ:function ahZ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a3f:function a3f(d,e){this.c=d
this.a=e},
aWd:function aWd(d,e){var _=this
_.d=$
_.cr$=d
_.az$=e
_.c=_.a=null},
a32:function a32(d,e){this.c=d
this.a=e},
aUE:function aUE(d,e){var _=this
_.d=$
_.cr$=d
_.az$=e
_.c=_.a=null},
cw0:function cw0(d,e){this.a=d
this.b=e},
Ur:function Ur(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aZu:function aZu(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cMH:function cMH(d){this.a=d},
cMI:function cMI(d,e){this.a=d
this.b=e},
cMK:function cMK(d){this.a=d},
cMJ:function cMJ(d){this.a=d},
cMP:function cMP(d){this.a=d},
cMQ:function cMQ(d){this.a=d},
cMO:function cMO(){},
cMR:function cMR(d,e){this.a=d
this.b=e},
cMN:function cMN(d,e){this.a=d
this.b=e},
cMS:function cMS(d){this.a=d},
cMM:function cMM(){},
cMT:function cMT(d,e){this.a=d
this.b=e},
cML:function cML(d,e){this.a=d
this.b=e},
cMU:function cMU(d,e){this.a=d
this.b=e},
a2v:function a2v(d,e){this.c=d
this.a=e},
cnA:function cnA(){},
cnB:function cnB(d){this.a=d},
cnD:function cnD(){},
cnC:function cnC(d){this.a=d},
cnE:function cnE(d,e){this.a=d
this.b=e},
cnF:function cnF(d,e){this.a=d
this.b=e},
cnG:function cnG(d,e){this.a=d
this.b=e},
asZ:function asZ(){},
at7:function at7(){},
b4m:function b4m(){},
e91(d,e){var w=C.U("\\s+",!0,!1,!1,!1),v=D.b.q(C.a5(d,w," "))
if(v.length<=e)return v
return D.b.q(D.b.a_(v,0,e-1))+"\u2026"},
f4H(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.e91(D.b.q(a2).length===0?"Tema do Professor":a2,90),g=A.e91(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.dZy(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a6(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.bk(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a6(["id",o,"component","Card","child",k],v,u),C.a6(["id",k,"component","Column","children",l],v,u),C.a6(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a6(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a6(["id",o+"Botao","component","Button","child",n,"action",C.a6(["event",C.a6(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a6(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a6(["version","1.0","createSurface",C.a6(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a6(["version","1.0","updateComponents",C.a6(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
f_h(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
b6q(d){var w=0,v=C.m(x.S),u,t,s,r,q
var $async$b6q=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bj(),$async$b6q)
case 3:s=f
r=Date.now()
q=A.eoV(new C.aN(r,0,!1))
r=s.a
t=J.S(r)
if(C.bh(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.eE(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$b6q,v)},
a5g(){var w=0,v=C.m(x.H),u,t,s,r
var $async$a5g=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bj(),$async$a5g)
case 2:u=e
t=Date.now()
s=A.eoV(new C.aN(t,0,!1))
w=3
return C.b(A.b6q(null),$async$a5g)
case 3:r=e
w=4
return C.b(u.aW("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a5g)
case 4:w=5
return C.b(u.aW("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a5g)
case 5:return C.k(null,v)}})
return C.l($async$a5g,v)},
eoV(d){return""+C.cW(d)+"-"+D.b.aP(D.m.p(C.cO(d)),2,"0")+"-"+D.b.aP(D.m.p(C.dk(d)),2,"0")},
eZq(d,e,f){var w=null
return C.dI(D.L,w,new A.dSt(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
dZy:function dZy(){},
acj:function acj(d,e,f){this.c=d
this.d=e
this.a=f},
amo:function amo(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cBd:function cBd(d){this.a=d},
cBc:function cBc(d,e){this.a=d
this.b=e},
cBa:function cBa(d){this.a=d},
cBe:function cBe(d){this.a=d},
cBb:function cBb(d,e){this.a=d
this.b=e},
cB9:function cB9(d){this.a=d},
cB_:function cB_(d,e){this.a=d
this.b=e},
cAZ:function cAZ(d,e){this.a=d
this.b=e},
cB2:function cB2(d,e){this.a=d
this.b=e},
cB3:function cB3(d,e,f){this.a=d
this.b=e
this.c=f},
cB0:function cB0(d){this.a=d},
cB1:function cB1(d){this.a=d},
cB4:function cB4(d){this.a=d},
cB5:function cB5(d,e,f){this.a=d
this.b=e
this.c=f},
cB6:function cB6(d,e){this.a=d
this.b=e},
cB7:function cB7(d){this.a=d},
cB8:function cB8(d){this.a=d},
dSt:function dSt(d,e){this.a=d
this.b=e},
dUo(d,e){return A.f_H(d,e)},
f_H(d,e){var w=0,v=C.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dUo=C.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b5().b
m===$&&C.e()
w=7
return C.b(m.a3(k).aB(0,"*").bH(400).aH(0,D.dq),$async$dUo)
case 7:r=g
k=C.U("[^0-9]",!0,!1,!1,!1)
q=C.a5(e,k,"")
for(k=J.ag(r);k.t();){p=k.gC(k)
m=J.w(p,"numero")
if(m==null)m=J.w(p,"artigo")
if(m==null)m=J.w(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.U("[^0-9]",!0,!1,!1,!1)
if(C.a5(o,m,"")!==q)continue
m=J.w(p,"caput")
if(m==null)m=J.w(p,"texto")
if(m==null)m=J.w(p,"conteudo")
n=D.b.q(C.n(m==null?"":m))
if(J.aq(n)!==0&&!J.D(n,"null")){u=n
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
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$dUo,v)},
et9(d){var w=new C.ab(d,new A.e_0(new A.e_1()),C.a2(d).i("ab<1,c>")).a5(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aN(Date.now(),0,!1).hS().p(0)+"\n\n"+w+"\n"},
f5t(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aN(Date.now(),0,!1),a4=new A.e_R(),a5=new A.e_U(a4),a6=new A.e_Y(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.e_W(a2,a8)
v=new A.e_V(a2,a8,new A.e_S())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.dk(a3)))+"/"+C.n(a4.$1(C.cO(a3)))+"/"+C.cW(a3)+", "+C.n(a4.$1(C.jp(a3)))+":"+C.n(a4.$1(C.kP(a3))),120,10)
u=a2.a+=26
for(t=a9.length,s=0;s<a9.length;a9.length===t||(0,C.J)(a9),++s){r=a9[s]
q=r.a==="professor"
if(u>754)w.$0()
u=q?"PROFESSOR":"VOC\xca"
p=C.n(a5.$1(r.c))
o=q?130:40
v.$4$cinza$negrito$tamanho(u+" - "+p,o,!0,10)
a2.a+=14
for(u=a6.$2(r.b,88),p=u.length,n=0;n<u.length;u.length===p||(0,C.J)(u),++n){m=u[n]
if(a2.a>794)w.$0()
v.$1(m)
a2.a+=16}u=a2.a+=12}l=C.a([],x.fC)
k=new A.e_X(l)
j=a8.length
a7=C.a([],a7)
for(i=0;i<j;++i)a7.push(""+(5+i*2)+" 0 R")
h=D.c.a5(a7," ")
k.$1("<< /Type /Catalog /Pages 2 0 R >>")
k.$1("<< /Type /Pages /Kids ["+h+"] /Count "+j+" >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
for(i=0;i<j;++i){g=D.c.a5(a8[i],"\n")
k.$1("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(6+i*2)+" 0 R >>")
k.$1("<< /Length "+D.fz.bL(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.CT($.xK())
e=new A.e_T(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.J)(d),++s)e.$1(D.b.aP(D.m.p(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aZ3()},
aHS:function aHS(d,e,f){this.a=d
this.b=e
this.c=f},
e_1:function e_1(){},
e_0:function e_0(d){this.a=d},
e_R:function e_R(){},
e_U:function e_U(d){this.a=d},
e_S:function e_S(){},
e_Y:function e_Y(){},
e_W:function e_W(d,e){this.a=d
this.b=e},
e_V:function e_V(d,e,f){this.a=d
this.b=e
this.c=f},
e_X:function e_X(d){this.a=d},
e_T:function e_T(d){this.a=d},
eOH(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.azE
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.fd5
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.fd8
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.fd6
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.fd7
break
default:w=B.azE
break}return w},
eC3(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.X9
break
case"SAFETY":w=B.aHp
break
case"BLOCKLIST":w=B.aHm
break
case"PROHIBITED_CONTENT":w=B.aHq
break
case"IMAGE_SAFETY":w=B.aHn
break
case"OTHER":w=B.aHo
break
default:w=B.X9
break}return w},
eFz(d){var w
switch(d){case"UNSPECIFIED":w=B.On
break
case"STOP":w=B.bcA
break
case"MAX_TOKENS":w=B.bcw
break
case"SAFETY":w=B.a2M
break
case"RECITATION":w=B.a2L
break
case"OTHER":w=B.bcy
break
case"MALFORMED_FUNCTION_CALL":w=B.bcB
break
case"BLOCKLIST":w=B.bcq
break
case"PROHIBITED_CONTENT":w=B.bcG
break
case"SPII":w=B.bcz
break
case"IMAGE_SAFETY":w=B.bct
break
case"IMAGE_PROHIBITED_CONTENT":w=B.bcC
break
case"IMAGE_OTHER":w=B.bcs
break
case"NO_IMAGE":w=B.bcx
break
case"IMAGE_RECITATION":w=B.bcE
break
case"LANGUAGE":w=B.bcv
break
case"UNEXPECTED_TOOL_CALL":w=B.bcu
break
case"TOO_MANY_TOOL_CALLS":w=B.bcr
break
case"MISSING_THOUGHT_SIGNATURE":w=B.bcF
break
case"MALFORMED_RESPONSE":w=B.bcD
break
case"UNKNOWN":w=B.On
break
default:w=B.On
break}return w},
eDq(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.a01
break
case"TEXT":w=B.b1t
break
case"IMAGE":w=B.b1s
break
case"VIDEO":w=B.b1u
break
case"AUDIO":w=B.b1q
break
case"DOCUMENT":w=B.b1r
break
default:w=B.a01
break}return w},
eHH(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.dcU
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.dcV
break
case"MEDIA_RESOLUTION_HIGH":w=B.dcT
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.dcW
break
default:w=B.dcS
break}return w},
f5q(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.lh("UsageMetadata",a7))
A:{w=J.S(a7)
v=w.h(a7,h)
if(v==null)w.W(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.W(a7,g)
else t=!0
if(t)t=C.jJ(u)
else t=!1
if(!t){s=w.h(a7,f)
if(s==null)w.W(a7,f)}break B}C:{r=w.h(a7,e)
if(r==null)w.W(a7,e)
break C}D:{q=w.h(a7,d)
if(q==null)w.W(a7,d)
break D}E:{p=w.h(a7,a0)
if(p==null)w.W(a7,a0)
break E}F:{o=w.h(a7,a1)
if(o==null)t=w.W(a7,a1)
else t=!0
if(t)t=x.j.b(o)
else t=!1
if(t){t=J.bI(o,A.dSY(),x.D)
C.I(t,t.$ti.i("at.E"))
break F}break F}G:{n=w.h(a7,a2)
if(n==null)t=w.W(a7,a2)
else t=!0
m=null
if(t){t=x.j.b(n)
if(t)m=n}else t=!1
if(!t){l=w.h(a7,a3)
if(l==null)t=w.W(a7,a3)
else t=!0
if(t){t=x.j.b(l)
if(t)m=l}else t=!1}else t=!0
if(t){t=J.bI(m,A.dSY(),x.D)
C.I(t,t.$ti.i("at.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.W(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bI(k,A.dSY(),x.D)
C.I(t,t.$ti.i("at.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.W(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.W(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bI(i,A.dSY(),x.D)
C.I(w,w.$ti.i("at.E"))
break J}break J}return new A.c0c()},
eXE(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.lh("ModalityTokenCount",d))
w=J.S(d)
A.eDq(w.h(d,"modality"))
if(w.W(d,v)){C.ei(w.h(d,v))
return new A.Qg()}else return new A.Qg()},
f5k(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.S(d)
t=u.h(d,r)
if(t==null)u=u.W(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.w(d,r)
v=J.bI(x.W.a(v),A.er3(),x.hm)
C.I(v,v.$ti.i("at.E"))
v=new A.axO()
break A}v=!1
if(w){u=J.S(d)
s=u.h(d,q)
if(s==null)u=u.W(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.w(d,q)
v=J.bI(x.W.a(v),A.er3(),x.hm)
C.I(v,v.$ti.i("at.E"))
v=new A.axO()
break A}v=C.az(A.lh("CitationMetadata",d))}return v},
eXx(d){var w,v
if(!x.f.b(d))throw C.y(A.lh("CitationSource",d))
w=J.S(d)
v=C.bh(w.h(d,"uri"))
C.eE(w.h(d,"startIndex"))
C.eE(w.h(d,"endIndex"))
if(v!=null)C.dh(v,0,null)
C.bh(w.h(d,"license"))
return new A.WQ()},
f5n(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.lh("GroundingMetadata",d))
A:{w=J.S(d)
v=w.h(d,q)
if(v==null)u=w.W(d,q)
else u=!0
if(u){if(!l.b(v))C.az(A.lh(p,v))
if(C.bh(J.w(v,"renderedContent"))==null)C.az(A.lh(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.W(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bI(t,A.eZJ(),x.kh)
C.I(l,l.$ti.i("at.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.W(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.I(new C.ed(J.bI(s,A.eZK(),x.dN),l),l.i("L.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.W(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fx(r,x.N)
C.I(l,l.$ti.i("L.E"))
break D}break D}return new A.bq0()},
eXz(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lh("GroundingChunk",d))
w=J.S(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.az(A.lh("WebGroundingChunk",v))
u=J.S(v)
C.bh(u.h(v,"uri"))
C.bh(u.h(v,"title"))
C.bh(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.az(A.lh("GoogleMapsGroundingChunk",w))
t=J.S(w)
C.bh(t.h(w,"uri"))
C.bh(t.h(w,"title"))
C.bh(t.h(w,"placeId"))}return new A.Y0()},
eXA(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lh("GroundingSupport",d))
A:{w=J.S(d)
v=w.h(d,"segment")
if(v==null)u=w.W(d,"segment")
else u=!0
if(u){if(!t.b(v))C.az(A.lh("Segment",v))
t=J.S(v)
C.eE(t.h(v,"partIndex"))
C.eE(t.h(v,"startIndex"))
C.eE(t.h(v,"endIndex"))
C.bh(t.h(v,"text"))
t=new A.bLF()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dB(t,x.S)
return new A.PA()},
eXI(d){var w,v
if(!x.f.b(d))throw C.y(A.lh("UrlMetadata",d))
w=J.S(d)
v=C.bh(w.h(d,"retrievedUrl"))
if(v!=null)C.dh(v,0,null)
A.eOH(w.h(d,"urlRetrievalStatus"))
return new A.a1g()},
f5p(d){var w
if(!x.f.b(d))throw C.y(A.lh("UrlContextMetadata",d))
w=x.A.a(J.w(d,"urlMetadata"))
if(w==null)w=[]
w=J.bI(w,A.eZL(),x.j2)
C.I(w,w.$ti.i("at.E"))
return new A.c07()},
eD6(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.YW
break
case"PYTHON":w=B.aSN
break
default:w=B.YW
break}return w},
eIH(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.ao0
break
case"OUTCOME_OK":w=B.dlT
break
case"OUTCOME_FAILED":w=B.dlS
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.dlR
break
default:w=B.ao0
break}return w},
XX:function XX(d,e){this.a=d
this.b=e},
bok:function bok(){},
bol:function bol(){},
bom:function bom(){},
ad6:function ad6(d,e){this.a=d
this.b=e},
c0c:function c0c(){},
Ok:function Ok(d,e,f){this.a=d
this.d=e
this.e=f},
bLF:function bLF(){},
Y0:function Y0(){},
PA:function PA(){},
bq0:function bq0(){},
SV:function SV(d,e,f){this.c=d
this.a=e
this.b=f},
a1g:function a1g(){},
c07:function c07(){},
Rg:function Rg(){},
Id:function Id(d,e,f){this.c=d
this.a=e
this.b=f},
yj:function yj(d,e,f){this.c=d
this.a=e
this.b=f},
PB:function PB(d,e,f){this.c=d
this.a=e
this.b=f},
axO:function axO(){},
WQ:function WQ(){},
lS:function lS(d,e,f){this.c=d
this.a=e
this.b=f},
Qg:function Qg(){},
Iw:function Iw(d,e,f){this.c=d
this.a=e
this.b=f},
Qb:function Qb(d,e,f){this.c=d
this.a=e
this.b=f},
awU:function awU(){},
bon:function bon(d,e,f,g,h,i,j,k,l,m){var _=this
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
ay9:function ay9(d,e,f){this.c=d
this.a=e
this.b=f},
Z6:function Z6(d,e,f){this.c=d
this.a=e
this.b=f},
ePQ(d){var w,v
if(!D.b.k(d,"/"))return new C.and(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gN(w)
return new C.and(C.bV(w,1,null,x.N).a5(0,"/"),v)},
eBY(d,e,f,g){return new A.bbB(d,f,e,g)},
bTq:function bTq(d,e){this.a=d
this.b=e},
e75:function e75(d,e){this.a=d
this.b=e},
cpf:function cpf(d,e){this.a=d
this.b=e},
bbA:function bbA(){},
bbB:function bbB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bby:function bby(){},
e54:function e54(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
br2:function br2(d,e,f){this.a=d
this.b=e
this.c=f},
f5l(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
A:{w=x.f.b(d)
v=j
u=j
t=!1
s=j
r=!1
q=j
p=!1
if(w){o=J.S(d)
n=o.h(d,i)
m=n==null
if(m){v=o.W(d,i)
l=v}else l=!0
if(l){t=typeof n=="string"
if(t){u=o.h(d,h)
r=u==null
if(r){s=o.W(d,h)
o=s}else o=!0
if(o)p=x.j.b(u)
q=n}}}else{n=j
m=!1}if(p){p=t?u:J.w(d,h)
p=J.bI(x.W.a(p),A.erC(),x.j9)
p=C.I(p,p.$ti.i("at.E"))
p=new A.y3(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eR(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.y3(C.bk(w?n:J.w(d,i)),C.a([],x.ce))
break A}p=!1
if(w){k=!0
if(t)o=u
else{u=J.w(d,h)
o=u
t=k}if(o==null)o=r?s:J.eR(d,h)
else o=!0
if(o){if(t)p=u
else{u=J.w(d,h)
p=u
t=k}p=x.j.b(p)}}if(p){p=t?u:J.w(d,h)
p=J.bI(x.W.a(p),A.erC(),x.j9)
p=C.I(p,p.$ti.i("at.E"))
p=new A.y3(j,p)
break A}p=C.az(A.lh("Content",d))}return p},
f5o(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.SS(C.a6(["unhandled",b9],x.N,x.X),!1,a5)}w=J.df(b9)
if(w.W(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kH(v)
u=v}else u=!1
if(w.W(b9,a6)){v=w.h(b9,a6)
v.toString
C.bk(v)
t=v}else t=a5
s=w.h(b9,"mediaResolution")
A:{v=x.f
r=v.b(s)
q=!1
if(r){p=J.S(s)
o=p.h(s,a7)
if(o==null)p=p.W(s,a7)
else p=!0
if(p)q=typeof o=="string"}else o=a5
if(q){q=A.eHH(C.bk(r?o:J.w(s,a7)))
break A}q=a5
break A}if(w.W(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eR(n,"name")){w=J.S(n)
v=C.bk(w.h(n,"name"))
b8=w.W(n,"args")?b8.a(w.h(n,"args")):C.K(x.N,x.X)
return new A.aBf(v,b8,C.bh(w.h(n,"id")),u,t)}else throw C.y(A.lh(a8,n))}if(w.W(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.df(m)
b8=b8.W(m,b0)&&b8.W(m,"code")}else b8=!1
if(b8){b8=J.S(m)
return new A.aA7(A.eD6(C.bk(b8.h(m,b0))),C.bk(b8.h(m,"code")),u,t)}else throw C.y(A.lh(a9,m))}if(w.W(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.S(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.eIH(k)
return new A.ay8(b8,j==null?"":j,u,t)}}throw C.y(A.lh(b1,l))}if(w.W(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.df(i)
b8=b8.W(i,b3)&&b8.W(i,"data")}else b8=!1
if(b8){b8=J.S(i)
return new A.aCp(C.bk(b8.h(i,b3)),D.n9.bL(C.bk(b8.h(i,"data"))),C.ja(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.lh(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.W(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.S(g)
b8=new A.bPW(C.bh(b8.h(g,"speaker")),C.bh(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.vo(h,b8,u,t)
break B}f=w.h(b9,b4)
if(f==null)b8=w.W(b9,b4)
else b8=!0
e=a5
d=a5
p=!1
if(b8)if(v.b(f)){a0=J.w(f,"fileUri")
b8=a0
if(b8==null)b8=J.eR(f,"fileUri")
else b8=!0
if(b8)if(typeof a0=="string"){a1=J.w(f,b3)
b8=a1
if(b8==null)b8=J.eR(f,b3)
else b8=!0
if(b8){b8=typeof a1=="string"
if(b8)d=a1}else b8=p
e=a0}else b8=p
else b8=p}else b8=p
else b8=p
if(!b8){a2=w.h(b9,b5)
b8=!1
if(a2==null)w=w.W(b9,b5)
else w=!0
if(w)if(v.b(a2)){a3=J.w(a2,b6)
w=a3
if(w==null)w=J.eR(a2,b6)
else w=!0
if(w)if(typeof a3=="string"){a4=J.w(a2,b7)
w=a4
if(w==null)w=J.eR(a2,b7)
else w=!0
if(w){b8=typeof a4=="string"
if(b8)d=a4}e=a3}}}else b8=!0
if(b8){b8=new A.aAm(d,e,q,u,t)
break B}b8=new A.e_K(b9).$0()
break B}return b8},
elm(d){return new A.vo(d,null,null,null)},
y3:function y3(d,e){this.a=d
this.b=e},
bfJ:function bfJ(){},
e_K:function e_K(d){this.a=d},
nE:function nE(){},
SS:function SS(d,e,f){this.c=d
this.a=e
this.b=f},
vo:function vo(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
aCp:function aCp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aBf:function aBf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAm:function aAm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aA7:function aA7(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
ay8:function ay8(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
eXw(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.lh("Candidate",d))
w=J.df(d)
if(w.W(d,"content")){v=w.h(d,"content")
v=A.f5l(v==null?C.UZ(v):v)}else v=new A.y3(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.W(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bI(u,A.er4(),x.ev)
C.I(t,t.$ti.i("at.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.W(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.f5k(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.W(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.eFz(r)
break C}t=null
break C}D:{q=w.h(d,i)
if(q==null)p=w.W(d,i)
else p=!0
if(p)p=typeof q=="string"
else p=!1
if(p){p=q
break D}p=null
break D}E:{o=w.h(d,h)
if(o==null)n=w.W(d,h)
else n=!0
if(n)n=o!=null
else n=!1
if(n){A.f5n(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.W(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.f5p(m)
break F}break F}return new A.Ok(v,t,p)},
eXF(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.lh(r,d))
w=J.S(d)
if(w.gae(d))return new A.ad6(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.lh(r,d))
if(x.W.b(v)){u=J.bI(v,A.er4(),x.ev)
C.I(u,u.$ti.i("at.E"))}A:{t=w.h(d,p)
if(t==null)u=w.W(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.eC3(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.W(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.ad6(u,w)},
eXG(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.lh(s,d))
w=J.S(d)
if(w.gae(d))return new A.Rg()
v=w.h(d,"blocked")
if(v!=null&&!C.hG(v))throw C.y(A.lh(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.eXB(u)
if(t!=null)A.eXC(t)
C.ja(v)
return new A.Rg()},
eXC(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a34
break A}if("NEGLIGIBLE"===d){w=B.bpS
break A}if("LOW"===d){w=B.bpQ
break A}if("MEDIUM"===d){w=B.bpR
break A}if("HIGH"===d){w=B.bpP
break A}w=B.a34
break A}return w},
eXB(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a33
break
case"HARM_CATEGORY_HARASSMENT":w=B.bpK
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bpI
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bpN
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bpM
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bpJ
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bpL
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bpH
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bpO
break
default:w=B.a33
break}return w},
azb:function azb(){},
bhJ:function bhJ(){},
e4J(d){return new A.aAv(d)},
f5m(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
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
if(v){j=J.S(b5)
i=j.h(b5,b1)
h=i==null
if(h){u=j.W(b5,b1)
g=u}else g=!0
if(g){s=typeof i=="string"
if(s){t=j.h(b5,b2)
q=t==null
if(q){r=j.W(b5,b2)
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
if(j==null)j=J.eR(x.F.a(f),"reason")
else j=!0
if(j)k="API_KEY_INVALID"===e}}}m=o}l=i}}}else{i=b0
h=!1}if(k){w=new A.aCy(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eR(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aKE()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eR(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.bk(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aFX(l)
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
else{u=J.eR(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){j=J.S(b5)
a7=j.h(b5,"status")
if(a7==null)g=j.W(b5,"status")
else g=!0
if(g)if("PERMISSION_DENIED"===a7){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(g==null)g=q?r:j.W(b5,b2)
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
j=J.eR(d,b3)}else j=!0
if(j)if(w.b(a1)){a9=J.w(a1,"service")
w=a9
if(w==null)w=J.eR(a1,"service")
else w=!0
if(w){a4="firebasevertexai.googleapis.com"===a9
if(a4){a3=J.w(a1,b4)
w=a3
if(w==null)w=J.eR(a1,b4)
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
w=a3}w=new A.aIg(C.bk(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eR(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aIf(C.bk(v?i:J.w(b5,b1)))
break A}w=C.az(A.lh("server error",b5))}return w},
lh(d,e){return new A.aAw("Unhandled format for "+d+": "+C.n(e))},
aAv:function aAv(d){this.a=d},
aCy:function aCy(d){this.a=d},
aKE:function aKE(){},
aIg:function aIg(d){this.a=d},
aFX:function aFX(d){this.a=d},
aIf:function aIf(d){this.a=d},
aAw:function aAw(d){this.a=d},
eFA(d){var w,v,u=$.oZ,t=(u==null?$.oZ=$.HK():u).tT("[DEFAULT]"),s=new C.uF(t)
C.iW(t,$.HJ(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.e4K.W(0,w)){u=$.e4K.h(0,w)
u.toString
return u}v=new A.aAu(t,t.Yj(x.r),t.Yj(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.f6m("flutter-fire-ai","5.3.0")
$.e4K.n(0,w,v)
return v},
aAu:function aAu(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bPW:function bPW(d,e){this.a=d
this.b=e},
egd(d){return $.egc.bu(0,d.a.a,new A.bme(d))},
IT:function IT(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
bme:function bme(d){this.a=d},
bmd:function bmd(){},
b8z:function b8z(){},
b8E:function b8E(){},
b92:function b92(){},
b93:function b93(){},
eHY(d){var w=$.b7l(),v=new A.Qd(new A.aAy(""),d)
$.ma().n(0,v,w)
v.bbO(d)
return v},
eVL(d,e,f){var w=null
switch(C.cr().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eVS(d,e){switch(C.cr().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a4l:function a4l(d){this.a=d},
Qd:function Qd(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
bxj:function bxj(d){this.a=d},
bxi:function bxi(d,e){this.a=d
this.b=e},
bxk:function bxk(d){this.a=d},
dO2(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.k6("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.S(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.bk(v)
u=C.bh(w.h(d,1))
throw C.y(C.k6(v,w.h(d,2),u,t))}else if(!f&&w.gbE(d)&&w.h(d,0)==null)throw C.y(C.k6("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.eW(d)},
ebJ(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dNR(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.D(d,e)},
b51(d){var w,v,u
if(x.j.b(d))return C.e4(J.bI(d,A.f4M(),x.X))
if(x.f.b(d)){for(w=J.dw(d),w=w.gU(w),v=0;w.t();){u=w.gC(w)
v+=(A.b51(u.a)*31^A.b51(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aR(d)},
ega(d,e){var w=new C.mf("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.xn,null,x.q)
if(d==null)w.Gr(null)
else w.Gr(new A.bm5(d))},
aaB:function aaB(d,e){this.a=d
this.b=e},
Xh:function Xh(d,e){this.a=d
this.b=e},
cEk:function cEk(){},
aAy:function aAy(d){this.b=d},
bm4:function bm4(){},
bm5:function bm5(d){this.a=d},
c1e:function c1e(){},
c1f:function c1f(){},
JM:function JM(d){this.a=d},
enC(d){var w,v,u,t,s=C.a([],x.s)
for(w=C.U("\\s*\\S+|\\s+$",!0,!1,!1,!1).hd(0,d),w=new C.nT(w.a,w.b,w.c),v=x.lu;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.push(t)}return s},
afG:function afG(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aoW:function aoW(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.w=1
_.x=f
_.y=!1
_.b4$=g
_.b2$=h
_.bS$=i
_.b6$=j
_.c=_.a=null},
cQ1:function cQ1(d){this.a=d},
cQ2:function cQ2(d,e){this.a=d
this.b=e},
aty:function aty(){},
JP:function JP(d,e){this.a=d
this.b=e},
ahh:function ahh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
arl:function arl(d,e,f,g,h,i){var _=this
_.d=$
_.e=d
_.r=_.f=0
_.w=$
_.x=e
_.b4$=f
_.b2$=g
_.bS$=h
_.b6$=i
_.c=_.a=null},
aUH:function aUH(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cw2:function cw2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cw3:function cw3(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
atW:function atW(){},
cz(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.ayU(l,s,v,a0,w)},
ayU:function ayU(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
eGR(d,e,f,g,h,i,j,k,l){var w
C.xR(i,"other")
C.xR(d,"howMany")
w=D.k.aa(d)
if(w===d)d=w
switch(A.eGQ(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
eGQ(d,e,f){var w,v,u,t,s
$.jV=e
w=$.eXP=f
$.ks=D.k.a6(e)
v=C.n(e)
u=D.b.cc(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.ld=w
t=C.ei(Math.pow(10,w))
w=D.m.a2(D.k.dr(e*t),t)
$.Ho=w
A.eZ8($.ld,w)
s=A.ebH(d,A.f5O(),new A.bs7())
if($.egY==s){w=$.egZ
w.toString
return w}else{w=$.edd().h(0,s)
$.egZ=w
$.egY=s
w.toString
return w}},
bs7:function bs7(){},
cC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.Z3(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
Z3:function Z3(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
eIy(d){return A.ei5(d,new A.bzv(),null,!1,!1,null)},
eIz(d,e,f){return A.ei5(e,new A.bzw(),d,!0,!0,f)},
ei5(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.ebH(a2,A.etl(),null)
a1.toString
w=$.edc().h(0,a1)
v=w.e
u=$.ed6()
if(a7==null)a7=w.ay
t=a6?$.eAu().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.aE5(r,a4)
else{r=new A.aE5(r,a4)
new A.bzu(w,new A.bQY(s),a5,t,a7,r).bLc()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.k.a6(Math.log(m)/$.ezg())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.bzt(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.ez(""),v.charCodeAt(0)-u)},
eIA(d){return $.edc().W(0,d)},
ei6(d){var w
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
bzt:function bzt(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
bzv:function bzv(){},
bzw:function bzw(){},
bzx:function bzx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aE5:function aE5(d,e){var _=this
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
bzu:function bzu(d,e,f,g,h,i){var _=this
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
bQY:function bQY(d){this.a=d
this.b=0},
e8Z(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
eYr(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
e9R(d){var w,v,u,t
if(d==null){if(A.erV()==null)$.eoT="en_US"
w=A.erV()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.e8Z(d)
if(v===-1)return d
u=D.b.a_(d,0,v)
t=D.b.aC(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
ebH(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.f3J(),A.f3M(),A.f3L(),A.f3K(),new A.e2h(),new A.e2i(),new A.e2j()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.f3I():f).$1(d)},
eYV(d){throw C.y(C.d6('Invalid locale "'+d+'"',null))},
eac(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
esV(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.e8Z(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.a_(d,0,v).toLowerCase()},
f43(d){var w,v,u,t
if(d.length<10)return d
w=A.e8Z(d)
if(w===-1)return d
v=D.b.a_(d,0,w)
u=D.b.aC(d,w+1)
t=D.b.aC(u,A.eYr(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
e2h:function e2h(){},
e2i:function e2i(){},
e2j:function e2j(){},
eUU(){return B.dC},
eZ8(d,e){if(e===0){$.dRu=0
return}while(D.m.a2(e,10)===0){e=D.k.dr(e/10);--d}$.dRu=e},
eTB(){if($.ks===1&&$.ld===0)return B.dK
return B.dC},
eTt(){if($.jV===1)return B.dK
return B.dC},
eTw(){if($.ks===0||$.jV===1)return B.dK
return B.dC},
eTx(){var w,v,u=$.jV
if(u===0)return B.Sv
if(u===1)return B.dK
if(u===2)return B.t5
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a2($.jV,100)))return B.ke
w=J.ir(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.k.a2($.jV,100)))return B.jN
return B.dC},
eTH(){var w,v=$.jV,u=D.k.a2(v,10)
if(u===1&&D.k.a2(v,100)!==11)return B.dK
if(u===2||u===3||u===4){w=D.k.a2(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.ke
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.k.a2(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.jN
return B.dC},
eTN(){var w,v=$.jV,u=D.k.a2(v,10)
if(u===1){w=D.k.a2(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dK
if(u===2){v=D.k.a2(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.t5
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.k.a2($.jV,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.k.a2($.jV,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.k.a2($.jV,100)))}else v=!1
if(v)return B.ke
v=$.jV
if(v!==0&&D.k.a2(v,1e6)===0)return B.jN
return B.dC},
eTP(){var w,v,u=$.ld===0
if(u){w=$.ks
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(!w){w=$.Ho
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!0
if(w)return B.dK
w=!1
if(u){u=$.ks
v=D.m.a2(u,10)
if(v===2||v===3||v===4){u=D.m.a2(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Ho
w=D.m.a2(u,10)
if(w===2||w===3||w===4){u=D.m.a2(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.ke
return B.dC},
eTX(){var w=$.ks
if(w===1&&$.ld===0)return B.dK
if(w!==0&&D.m.a2(w,1e6)===0&&$.ld===0)return B.jN
return B.dC},
eUG(){var w=$.ks
if(w===1&&$.ld===0)return B.dK
if((w===2||w===3||w===4)&&$.ld===0)return B.ke
if($.ld!==0)return B.jN
return B.dC},
eUH(){var w=$.jV
if(w===0)return B.Sv
if(w===1)return B.dK
if(w===2)return B.t5
if(w===3)return B.ke
if(w===6)return B.jN
return B.dC},
eUI(){if($.jV!==1)if($.dRu!==0){var w=$.ks
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dK
return B.dC},
eV7(){if($.jV===1)return B.dK
var w=$.ks
if(w!==0&&D.m.a2(w,1e6)===0&&$.ld===0)return B.jN
return B.dC},
eUb(){var w,v,u=$.ld===0
if(u){w=$.ks
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a2($.ks,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a2($.Ho,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dK
return B.dC},
eVu(){var w=$.ks,v=w!==0
if(!v||w===1)return B.dK
if(v&&D.m.a2(w,1e6)===0&&$.ld===0)return B.jN
return B.dC},
eVx(){var w=$.jV
if(w===1)return B.dK
if(w===2)return B.t5
if(w===3||w===4||w===5||w===6)return B.ke
if(w===7||w===8||w===9||w===10)return B.jN
return B.dC},
eVZ(){var w,v=$.ks
if(!(v===1&&$.ld===0))w=v===0&&$.ld!==0
else w=!0
if(w)return B.dK
if(v===2&&$.ld===0)return B.t5
return B.dC},
eVn(){var w=$.ks
if(w===0||w===1)return B.dK
return B.dC},
eWM(){var w,v=$.dRu
if(v===0){w=$.ks
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(!w)v=D.m.a2(v,10)===1&&D.m.a2(v,100)!==11
else v=!0
if(v)return B.dK
return B.dC},
eTu(){var w=$.jV
if(w===0||w===1)return B.dK
return B.dC},
eX3(){if(D.k.a2($.jV,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a2($.jV,100)))return B.dK
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.k.a2($.jV,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a2($.jV,100)))return B.ke
if($.Ho!==0)return B.jN
return B.dC},
eX4(){var w,v,u=!0
if(D.k.a2($.jV,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a2($.jV,100)))u=$.ld===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a2($.Ho,100))}if(u)return B.Sv
u=$.jV
w=!0
if(!(D.k.a2(u,10)===1&&D.k.a2(u,100)!==11)){u=$.ld===2
if(u){v=$.Ho
v=D.m.a2(v,10)===1&&D.m.a2(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a2($.Ho,10)===1
else u=w}else u=w
if(u)return B.dK
return B.dC},
eXe(){if($.ld===0){var w=$.ks
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(!w){w=$.Ho
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!0
if(w)return B.dK
return B.dC},
eXi(){var w=$.jV
if(w===1)return B.dK
if(w===2)return B.t5
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a2($.jV,100)))return B.ke
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a2($.jV,100)))return B.jN
return B.dC},
eXK(){var w,v,u,t=$.ks,s=t===1
if(s&&$.ld===0)return B.dK
w=$.ld===0
v=!1
if(w){u=D.m.a2(t,10)
if(u===2||u===3||u===4){v=D.m.a2(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.ke
v=!1
if(w)if(!s){s=D.m.a2(t,10)
s=s===0||s===1}else s=v
else s=v
v=!0
if(!s){if(w){s=D.m.a2(t,10)
s=s===5||s===6||s===7||s===8||s===9}else s=!1
if(!s)if(w){t=D.m.a2(t,100)
t=t===12||t===13||t===14}else t=!1
else t=v}else t=v
if(t)return B.jN
return B.dC},
eXU(){var w=$.ks,v=w!==0
if(!v||w===1)return B.dK
if(v&&D.m.a2(w,1e6)===0&&$.ld===0)return B.jN
return B.dC},
eXf(){var w,v,u,t,s
if($.ks===1&&$.ld===0)return B.dK
w=!0
if($.ld===0){v=$.jV
if(v!==0)if(v!==1){u=J.ir(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.k.a2($.jV,100))}else w=!1}if(w)return B.ke
return B.dC},
eYh(){var w,v,u,t=$.ld===0
if(t){w=$.ks
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(w)return B.dK
w=!1
if(t){v=$.ks
u=D.m.a2(v,10)
if(u===2||u===3||u===4){w=D.m.a2(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.ke
w=!0
if(!(t&&D.m.a2($.ks,10)===0)){if(t){v=D.m.a2($.ks,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a2($.ks,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.jN
return B.dC},
eYA(){var w=$.jV,v=!0
if(w!==0)if(w!==1)w=$.ks===0&&$.Ho===1
else w=v
else w=v
if(w)return B.dK
return B.dC},
eYC(){var w,v=$.ld===0
if(v&&D.m.a2($.ks,100)===1)return B.dK
if(v&&D.m.a2($.ks,100)===2)return B.t5
if(v){w=D.m.a2($.ks,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.ke
return B.dC},
f4l(d){return $.edd().W(0,d)},
yK:function yK(d,e){this.a=d
this.b=e},
aHo:function aHo(d){this.a=d},
eWJ(d){return C.ej("0000-01-01T"+d)!=null},
eWo(d){return C.ej(d+"T00:00:00Z")!=null},
dX5:function dX5(){},
dX6:function dX6(){},
dX4:function dX4(){},
dX7:function dX7(){},
p7:function p7(d,e,f){this.c=d
this.a=e
this.b=f},
ehp(d){var w,v=x.g.a(J.w(d,"prefixItems"))
if(v==null)return null
w=J.bI(v,new A.bt9(),x.X)
w=C.I(w,w.$ti.i("at.E"))
return w},
e5s(d){var w=C.c9(J.w(d,"minContains"))
return w==null?null:D.k.aa(w)},
bt9:function bt9(){},
eIB(d){var w=J.w(d,"dependentRequired")
if(x.f.b(w))return J.mD(w,new A.bzA(),x.N,x.bF)
return null},
bzA:function bzA(){},
jt(d){return d},
bKj(d,e){var w,v,u,t=J.w(d,e)
if(t==null)return null
if(C.hG(t)){w=x.N
v=x.X
if(t)d=C.K(w,v)
else{u=x.z
d=C.a6(["not",C.K(u,u)],w,v)}return d}return x.G.a(t)},
e6c(d,e){var w=J.w(d,e)
if(x.f.b(w))return J.mD(w,new A.bKi(),x.N,x.G)
return null},
bKi:function bKi(){},
bK7:function bK7(d,e){this.c=d
this.e=e},
bK8:function bK8(){},
eqW(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.S(d),k=C.bh(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cS(k,"/")&&D.b.cS(e.geW(e),"/"+k))){w=e.ao(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dRX(m,f)
t=new A.dRW(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cw4[s])
if(r!=null&&v.b(r))for(q=J.ag(J.hI(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c64[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.cv_[s])
if(v.b(n))t.$1(n)}},
bK9:function bK9(d,e){this.a=d
this.b=e},
bKb:function bKb(d){this.a=d},
bKa:function bKa(d,e,f){this.a=d
this.b=e
this.c=f},
dRX:function dRX(d,e){this.a=d
this.b=e},
dRW:function dRW(d){this.a=d},
xz(d,e,f,g,h){if(C.hG(d)){if(!d)return new A.tS(!1,new I.m1(C.a([A.k9(B.azG,"Schema is false",f)],x.d),x.Y),new A.mJ(C.as(x.N),C.as(x.S)))
return new A.tS(!0,B.FS,new A.mJ(C.as(x.N),C.as(x.S)))}if(x.f.b(d))return A.Fi(J.cL(d,x.N,x.X),e,f,g,h,null)
return new A.tS(!0,B.FS,new A.mJ(C.as(x.N),C.as(x.S)))},
aHp(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bK9(new A.bK7(C.K(x.N,u),new A.bK8()),C.K(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.dh("local://schema",0,null)
s=t.FI()
u.b.n(0,s,d)
u.bOv(d,s)
v=new A.ah6(d,f,t,u,B.amk,r,C.K(x.jJ,x.l7))
u=A.Fi(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Fi(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.S(c6)
if(C.bh(c5.h(c6,c2))!=null){s=C.bh(c5.h(c6,c2))
s.toString
if(D.b.cS(s,"/")){s=c9.c
s=D.b.cS(s.geW(s),"/"+C.n(C.bh(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bh(c5.h(c6,c2))
s.toString
c4=c9.anE(c9.c.ao(s))}}s=x.G
r=C.I(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mJ(C.as(x.N),C.as(x.S)):d1
if(C.bh(c5.h(c6,"$schema"))!=null)try{o=C.bh(c5.h(c6,"$schema"))
o.toString
v=C.dh(o,0,c1)
u=c4.aL1(v)
if(u!=null){t=J.w(u,"$vocabulary")
if(x.f.b(t))c4=c4.aQs(J.cL(t,x.N,x.y))
else c4=c4.aQs(B.amk)}}catch(n){throw n}m=C.bh(c5.h(c6,c3))
if(m!=null){l=A.eKR(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Fi(k,c7,c8,c4.anE(j),r,c1)
J.em(w,i.b)
p=p.c3(i.c)
c5=C.ci(c6,c5,x.X)
c5.I(0,c3)
if(c5.a!==0){h=A.Fi(c5,c7,c8,c4,r,p)
J.em(w,h.b)
p=p.c3(h.c)}c5=w
return new A.tS(J.aq(c5)===0,new I.m1(c5,x.Y),p)}else return new A.tS(!1,new I.m1(C.a([A.k9(B.VT,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mJ(C.as(c5),C.as(x.S)))}g=C.bh(c5.h(c6,"$ref"))
if(g!=null){l=A.ejg(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Fi(k,c7,c8,c4.anE(j),r,c1)
J.em(w,i.b)
p=p.c3(i.c)
c5=C.ci(c6,x.N,x.X)
c5.I(0,"$ref")
if(c5.a!==0){h=A.Fi(c5,c7,c8,c4,r,p)
J.em(w,h.b)
p=p.c3(h.c)}c5=w
return new A.tS(J.aq(c5)===0,new I.m1(c5,x.Y),p)}else return new A.tS(!1,new I.m1(C.a([A.k9(B.VT,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mJ(C.as(x.N),C.as(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.xz(f,c7,c8,c4,r)
if(e.a){p=p.c3(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.xz(d,c7,c8,c4,r)
J.em(w,a0.b)
if(a0.a)p=p.c3(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.xz(a1,c7,c8,c4,r)
J.em(w,a2.b)
if(a2.a)p=p.c3(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dB(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.N(a3),a3=new C.b9(a3,a3.gD(a3),a6.i("b9<b7.E>")),a6=a6.i("b7.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.xz(a7,c7,c8,c4,r)
J.em(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aWS(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dB(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.N(a3),a3=new C.b9(a3,a3.gD(a3),q.i("b9<b7.E>")),q=q.i("b7.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.xz(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.bf(w,A.k9(B.JE,c1,c8))
p=p.aWS(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dB(q,x.X)
if(a4.b(q)){for(a3=C.N(q),q=new C.b9(q,q.gD(q),a3.i("b9<b7.E>")),a3=a3.i("b7.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.xz(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.bf(w,A.k9(B.JF,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.c3(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.xz(b3,c7,c8,c4,r).a)J.bf(w,A.k9(B.aA2,c1,c8))
if(c5.W(c6,"const")){b4=c5.h(c6,"const")
if(!$.b7H().$2(c7,b4))J.bf(w,A.k9(B.azN,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dB(q,x.X)
if(q!=null)if(!q.aN(q,new A.bKd(c7)))J.bf(w,A.k9(B.azV,"Value is not one of the allowed enum values",c8))
b5=A.eKU(c6,c7,c8,c4,r)
J.em(w,b5.b)
p=p.c3(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.as(c5)
for(s=J.df(c7),q=J.ag(s.gc2(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.I(c8,c5)
a4.push(o)
a8=A.xz(b6,s.h(c7,o),a4,c4,r)
J.em(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.lb(a4.a)
a4=p.b.lb(a4.b)
p=new A.mJ(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.as(x.S)
for(c5=J.S(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.I(c8,s)
o.push(D.m.p(c0))
a8=A.xz(b8,c5.h(c7,c0),o,c4,r)
J.em(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.lb(o.a)
o=q.lb(o.b)
p=new A.mJ(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.tS(J.aq(c5)===0,new I.m1(c5,x.Y),p)},
eKU(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.eKV(a8,a9),a5=C.a([],x.d),a6=J.S(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.hi(B.agC,new A.bKf(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bI(a7,new A.bKg(),x.h1).bv(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.PI)&&a4===B.F2))if(!D.c.k(w,a4)){a6=new C.ab(w,new A.bKh(),C.a2(w).i("ab<1,c>")).a5(0," or ")
a5.push(A.k9(B.azH,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.tS(!1,new I.m1(a5,x.Y),new A.mJ(C.as(x.N),C.as(x.S)))}}switch(a4.a){case 0:return A.eKT(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.eKS(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c9(a6.h(a8,"maxLength"))
v=w==null?a1:D.k.aa(w)
w=!1
if(v!=null){C.bk(a9)
w=(a9.length===0?D.hk:new C.jS(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.k9(B.azU,"String length "+(a9.length===0?D.hk:new C.jS(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c9(a6.h(a8,"minLength"))
t=w==null?a1:D.k.aa(w)
w=!1
if(t!=null){C.bk(a9)
w=(a9.length===0?D.hk:new C.jS(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.k9(B.azT,"String length "+(a9.length===0?D.hk:new C.jS(a9)).gD(0)+a3+C.n(s),b0))
r=C.bh(a6.h(a8,"pattern"))
if(r!=null){w=C.U(r,!0,!1,!1,!1)
C.bk(a9)
if(!w.b.test(a9))a5.push(A.k9(B.azW,'String does not match pattern "'+r+'"',b0))}}q=C.bh(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.eAm().h(0,p)
if(o!=null&&!o.$1(C.bk(a9)))a5.push(A.k9(B.aA1,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.i1(a9)
n=C.c9(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.e4b(A.efl(D.k.p(a9)),A.efl(D.k.p(n)))
l=m.a
k=l.a.a2(0,m.b.a)
j=$.ebQ()
w=new A.pV(k,l.b).ad(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.k9(B.aA0,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c9(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.k9(B.azY,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c9(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.k9(B.aA_,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c9(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.k9(B.azX,C.n(a9)+a3+C.n(s),b0))
d=C.c9(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.k9(B.azZ,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.tS(a5.length===0,new I.m1(a5,x.Y),new A.mJ(C.as(x.N),C.as(x.S)))},
eKT(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mJ(C.as(a3),C.as(x.S))
if(a8.e.h(0,y.H)===!0){w=J.S(a5)
v=C.c9(w.h(a5,"minProperties"))
u=v==null?a1:D.k.aa(v)
if(u!=null){v=J.aq(J.iZ(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.k9(B.azK,"There should be at least "+C.n(t)+" properties. Only "+J.aq(J.iZ(a6))+" were found",a7))
v=C.c9(w.h(a5,"maxProperties"))
s=v==null?a1:D.k.aa(v)
if(s!=null){v=J.aq(J.iZ(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.k9(B.azL,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.aq(J.iZ(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dB(w,a3)
w=J.ag(w==null?D.u:w)
v=J.df(a6)
while(w.t()){q=w.gC(w)
if(!v.W(a6,q))a2.push(A.k9(B.JD,'Required property "'+q+'" is missing',a7))}p=A.eIB(a5)
if(p!=null)for(w=new C.by(p,C.N(p).i("by<1,2>")).gU(0);w.t();){o=w.d
q=o.a
if(v.W(a6,q))for(n=J.ag(o.b);n.t();){m=n.gC(n)
if(!v.W(a6,m))a2.push(A.k9(B.azI,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.e6c(a5,"dependentSchemas")
if(l!=null)for(w=new C.by(l,C.N(l).i("by<1,2>")).gU(0),v=J.df(a6);w.t();){o=w.d
if(v.W(a6,o.a)){k=A.xz(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.lb(q.a)
q=a4.b.lb(q.b)
a4=new A.mJ(n,q)}}j=C.as(a3)
i=A.e6c(a5,"properties")
if(i!=null)for(w=new C.by(i,C.N(i).i("by<1,2>")).gU(0),v=J.df(a6);w.t();){o=w.d
q=o.a
if(v.W(a6,q)){n=C.I(a7,a3)
n.push(q)
j.E(0,q)
k=A.Fi(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.lb(q.a)
q=a4.b.lb(q.b)
a4=new A.mJ(n,q)}}h=A.e6c(a5,"patternProperties")
if(h!=null)for(w=new C.by(h,C.N(h).i("by<1,2>")).gU(0),v=J.df(a6);w.t();){o=w.d
g=C.U(o.a,!0,!1,!1,!1)
for(q=J.ag(v.gc2(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.I(a7,a3)
e.push(f)
j.E(0,f)
k=A.Fi(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.lb(f.a)
f=a4.b.lb(f.b)
a4=new A.mJ(e,f)}}}d=A.bKj(a5,"propertyNames")
if(d!=null)for(w=J.ag(J.iZ(a6));w.t();){k=A.Fi(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.lb(v.a)
v=a4.b.lb(v.b)
a4=new A.mJ(q,v)}for(w=J.df(a6),v=J.ag(w.gc2(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bKj(a5,"additionalProperties")
if(a0!=null){n=C.I(a7,a3)
n.push(q)
k=A.Fi(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.k9(B.azJ,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.lb(n.a)
n=a4.b.lb(n.b)
a4=new A.mJ(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.tS(a2.length===0,new I.m1(a2,x.Y),a4)},
eKS(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.as(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.S(a3)
v=C.c9(w.h(a3,"minItems"))
u=v==null?e:D.k.aa(v)
if(u!=null){v=J.aq(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.k9(B.azM,"List has "+J.aq(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c9(w.h(a3,"maxItems"))
s=v==null?e:D.k.aa(v)
if(s!=null){v=J.aq(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.k9(B.azO,"List has "+J.aq(a4)+" items, but must have less than "+C.n(r),a5))
if(C.ja(w.h(a3,"uniqueItems"))===!0){q=C.jF($.b7H(),$.eAk(),x.X)
for(w=J.ag(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.k9(B.azP,"List contains duplicate items",a5))
break}}}p=A.bKj(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.S(a4),n=0;n<w.gD(a4);++n)if(A.xz(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.J)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.e5s(a3)!=null){a2=A.e5s(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.k9(B.azQ,"Array does not contain a valid item",a5))
k=A.e5s(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.k9(B.azR,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c9(J.w(a3,"maxContains"))
j=a2==null?e:D.k.aa(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.k9(B.azS,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.ehp(a3)
if(i!=null){a2=J.S(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.p(n))
D.c.v(a0,A.xz(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bKj(a3,"items")
if(h!=null){a2=A.ehp(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.S(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.p(n))
D.c.v(a0,A.xz(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.e3k(a1,e)
return new A.tS(a0.length===0,new I.m1(a0,x.Y),a2)},
eKV(d,e){if(x.f.b(e))return B.a5M
if(x.j.b(e))return B.a5J
if(typeof e=="string")return B.a5N
if(C.jJ(e))return B.F2
if(typeof e=="number"){if(e%1===0)return B.F2
return B.PI}if(C.hG(e))return B.a5K
if(e==null)return B.a5L
throw C.y(C.aX("Unknown JSON type for value: "+C.n(e)))},
ejg(d,e,f,g){var w,v,u=g.c.ao(e)
try{w=g.aL1(u)
if(w==null)return null
return new C.W(w,u)}catch(v){throw v}},
eKR(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.ejg(d,e,D.c.gam(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aX("Pattern matching error"))
r=u.glB()
if(r.length===0||D.b.S(r,"/"))return l
if(C.bh(J.w(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.J)(f),++p){o=f[p]
if(C.bh(J.w(o,"$id"))!=null){n=A.eKQ(d,r,o)
if(n!=null){m=q.b0Z(o)
if(m!=null)return new C.W(n,m.aYB(0,r))}}}return l},
eKQ(d,e,f){var w={}
w.a=null
new A.bKc(w,C.as(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ah6:function ah6(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bKd:function bKd(d){this.a=d},
bKf:function bKf(d){this.a=d},
bKg:function bKg(){},
bKe:function bKe(d){this.a=d},
bKh:function bKh(){},
bKc:function bKc(d,e,f){this.a=d
this.b=e
this.c=f},
k9(d,e,f){var w,v=C.K(x.N,x.X)
v.n(0,"error",d.b)
w=C.a(f.slice(0),C.a2(f))
v.n(0,"path",w)
if(e!=null)v.n(0,"details",e)
return v},
aKW(d){return D.c.hi(B.c9S,new A.c0r(d))},
elR(d){return J.dB(x.j.a(J.w(d,"path")),x.N)},
aKX(d){var w,v=J.S(d)
v=C.bh(v.h(d,"details"))!=null?C.n(C.bh(v.h(d,"details"))):A.aKW(d).b
w=A.elR(d)
return v+" at path #root"+new C.ab(w,new A.c0s(),C.N(w).i("ab<b7.E,c>")).a5(0,"")},
hu:function hu(d,e){this.a=d
this.b=e},
c0r:function c0r(d){this.a=d},
c0s:function c0s(){},
e3k(d,e){var w=e==null?C.as(x.N):e
return new A.mJ(w,d)},
mJ:function mJ(d,e){this.a=d
this.b=e},
tS:function tS(d,e,f){this.a=d
this.b=e
this.c=f},
f6h(d){var w,v
if($.xC===0||$.b5T!==0)return
w=d.r
v=$.erQ
if(w!==v){d.r=v
w=d.w
w===$&&C.e()
$.dTR=new A.bbO(d,w,d.x,$.dTR)}},
f6g(){var w,v,u=$.dTR
$.dTR=null
while(u!=null){w=u.a
v=w.w
v===$&&C.e()
if(J.D(v,u.b))w.x=u.c
u=u.d}},
dWv(){var w,v,u,t,s,r,q,p=$.xC
if(p>1){$.xC=p-1
return}w=null
v=!1
A.f6g()
while(p=$.dTS,p!=null){u=p
$.dTS=null
$.b5T=$.b5T+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aX0())try{u.aob()}catch(q){t=C.a3(q)
s=C.al(q)
if(!v){w=new A.Rx(t,s)
v=!0}}u=r}}$.b5T=0
$.xC=$.xC-1
if(v){p=w
p.toString
A.ebw(p)}},
Dd(d){var w=$.xC
if(w>0)return d.$0()
$.erQ=$.erh=$.erh+1
$.xC=w+1
try{w=d.$0()
return w}finally{A.dWv()}},
Rx:function Rx(d,e){this.a=d
this.b=e},
A3(d,e){var w=null,v=$.dXL
$.auY=$.auY+1
return new A.a7T(d,w,w,w,v-1,w,w,B.avm,w,e.i("a7T<0>"))},
a7T:function a7T(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.Lh$=i
_.ui$=j
_.c6J$=k
_.nG$=l
_.$ti=m},
aO3:function aO3(){},
aiS:function aiS(){},
efN(d,e){$.auY=$.auY+1
return new A.azA(d,null,null)},
azA:function azA(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nG$=f},
bjL:function bjL(d,e){this.a=d
this.b=e},
aQ4:function aQ4(){},
aIs:function aIs(){},
aIt:function aIt(){},
e23(){throw C.y(C.i4("Cycle detected"))},
f9b(){throw C.y(C.i4("Out-of-order effect"))},
ebw(d){throw C.y(d)},
bbO:function bbO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDb:function aDb(){},
byZ:function byZ(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
rt:function rt(){},
bF7:function bF7(d){this.a=d},
bF8:function bF8(d,e){this.a=d
this.b=e},
bF9:function bF9(d){this.a=d},
rx(d,e,f){var w=null
$.auY=$.auY+1
return new A.Fp(w,w,w,B.aOH,d,w,w,B.avm,f.i("Fp<0>"))},
Fp:function Fp(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.Lh$=i
_.ui$=j
_.c6J$=k
_.$ti=l},
aoA:function aoA(){},
f9H(d,e){var w=A.eja(d,!0)
try{w.aRU(w.bw(e))}finally{w.m()}},
eBZ(d,e,f){var w,v,u,t,s,r,q,p=C.as(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.N(f).i("bz<1>")
u=v.i("L.E")
t=p.cR(C.cw(new C.bz(f,v),u))
s=C.cw(new C.bz(f,v),u).cR(p)
if(t.gbE(t)||s.gbE(s))throw C.y(C.aX("Basic catalog "+d+": functions without an implementation "+t.p(0)+", implementations the document does not declare "+s.p(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.awX(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dUk.k(0,v)){v=$.ed0()
v.a.set(q,B.dTR)}p.push(q)}return p},
b6u(d){var w=d.ad(0,B.bS)
return x.G.a(D.R.bx(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
xG(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.S(d,"@")?D.b.aC(d,1):d
if(w.length===0)return!1
v=$.eAa()
return v.b.test(w)},
eHP(d,e){var w
if(x.f.b(d)){w=J.w(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dTq.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
ehJ(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.S(d),v=0;v<6;++v){u=w.h(d,B.cjn[v])
if(s.b(u)){t=J.w(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
eHM(d,e,f){var w
if(f)return d instanceof A.pI?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.Ao)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a5G))if(d instanceof A.VJ){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.VJ)return"INTEGRITY_ERROR"
if(d instanceof A.VK)return"STATE_ERROR"
if(d instanceof A.mE)return"EXECUTION_ERROR"
if(d instanceof A.mc)return A.eHN(d,e)
return d.b},
eHN(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.ea3(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
eHO(d,e){var w
if(!B.dT7.k(0,e))return null
if(d instanceof A.mc){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.VG){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
f3Q(d){var w=J.w(d,"$ref")
return typeof w=="string"&&D.b.cS(w,"/$defs/DynamicBoolean")},
ea0(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.f3Q(d))return A.ea_(e)
if(e==null)return e
w=J.S(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.ag(e),t=!1;m.t();){s=m.gC(m)
r=A.ea0(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.K(x.N,x.X)
for(m=J.dw(e),m=m.gU(m),w=J.S(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.ea0(n,p)
if(r==null?p!=null:r!==p)t=!0
u.n(0,J.a0(o),r)}return t?u:e}return e},
etc(d,e,f){if(d==null)return f
return J.D(d,e)},
a6O(d,e){var w=$.ebM().x.h(0,d)
return new A.k1(e,d,w.b,w.c,w.d)},
f_l(d,e,f,g){var w,v,u=null,t=A.eeZ(f,"child"),s=t==null?D.ba:g.$1(t),r=J.S(f),q=!J.D(r.h(f,"isValid"),!1)?A.eDi(f,"action"):u
switch(A.Oz(r.h(f,"variant"))){case"primary":w=C.cK(s,u,q,u)
break
case"borderless":w=C.ds(s,u,u,u,q,u,u)
break
default:w=C.fu(s,u,q,u)
break}v=!J.D(r.h(f,"isValid"),!1)?u:C.eW(A.eDm(f))
return v==null?w:C.oz(w,v)},
f_m(d,e,f,g){var w=null,v=A.eeZ(f,"child")
return C.t7(new C.B(D.dV,v==null?w:g.$1(v),w),w,w,w,w)},
f_n(d,e,f,g){return A.esh(D.B,f)},
f_o(d,e,f,g){return A.Oz(J.w(f,"axis"))==="vertical"?B.c33:N.MK},
f_p(d,e,f,g){return A.esh(D.a9,f)},
Oz(d){var w,v=d instanceof A.lY?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.eDh(v)
break A}if(C.hG(v)){w=C.n(v)
break A}w=null
break A}return w},
eDk(d){var w,v=d instanceof A.lY?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
eDj(d){var w,v=d instanceof A.lY?d.a:d
A:{if(C.hG(v)){w=v
break A}w=A.aKY(v)
break A}return w},
eDh(d){var w
if(C.jJ(d))return C.n(d)
if(d===0)return"0"
w=D.k.p(d)
return D.b.cS(w,".0")?D.b.a_(w,0,w.length-2):w},
eDi(d,e){var w,v=J.w(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
eeZ(d,e){var w,v=J.w(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
eDl(d,e){var w,v=J.w(d,e)
A:{if(x.j.b(v)){w=J.fx(v,x.jn)
w=C.I(w,w.$ti.i("L.E"))
w.$flags=1
w=w
break A}w=B.ad4
break A}return w},
eDm(d){var w,v=J.w(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fx(v,x.N)
w=C.I(w,w.$ti.i("L.E"))
w.$flags=1
w=w
break A}w=D.u
break A}return w},
f9y(d,e){var w,v,u=C.jT(e),t=u==null,s=t?null:u.geW(u)
if(s==null)s=D.c.gN(e.split("?"))
if(!B.dU7.k(0,s))return null
w=d.ao(s)
v=C.K(x.N,x.z)
t=t?null:u.gj9()
if(t!=null)v.v(0,t)
v.n(0,"janela","1")
return w.uP(0,v)},
e9D(d){var w=0,v=C.m(x.y),u,t
var $async$e9D=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:t=A.f9y(C.GE(),d)
if(t==null){u=!1
w=1
break}u=C.je(t,D.ei,null)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$e9D,v)},
f8x(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.D(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
v=J.S(w)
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
return l.b(v.h(w,k))&&J.mb(l.a(v.h(w,k)),"AUDIO")&&s&&J.D(J.w(u,"languageCode"),"pt-BR")&&t.b(q)&&J.D(J.w(q,"voiceName"),"Charon")&&t.b(p)&&J.D(J.w(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.D(J.w(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
b7h(){var w=0,v=C.m(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b7h=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bH.i9(D.bH,C.eb9(),x.B),$async$b7h)
case 7:C.cx("chat_juridico")
w=8
return C.b(AS.NE(),$async$b7h)
case 8:r=e
q=r.a
p=r.b
u=new C.anc(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dGD
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$b7h,v)},
eas(){var w=0,v=C.m(x.R),u
var $async$eas=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u=D.cy
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$eas,v)},
f6m(d,e){var w,v,u,t,s
if($.eqf)return
try{t=b.G
w=C.b4O(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.b4O(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.aCC(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.aCC(t,"setItem",u,e,x.X)
C.aCC(w,"registerVersion",d,e,x.X)}$.eqf=!0}}catch(s){}},
dVV(d,e){C.ea6(d,e,"firebase_app_check")},
erV(){var w=C.bh($.bc.h(0,B.dZv))
return w==null?$.eoT:w},
euY(d){var w,v=$.nX
$.nX=null
try{w=d.$0()
return w}finally{$.nX=v}}},B,Ax,Ay,Az,W,AA,A3,A4,AB,AC,A5,AD,AE,A6,AF,A7,AG,AH,AI,A8,I,AJ,H,AK,AL,A9,AM,Aa,AN,Ab,AO,AP,Ac,X,AQ,AR,AS,AT,Y,Z,AU,Ad,AV,AW,R,AX,AY,Ae,AZ,Af,B_,B0,B1,B2,B3,B4,B5,B6,K,B7
J=c[1]
C=c[0]
D=c[2]
L=c[980]
S=c[856]
T=c[781]
F=c[136]
E=c[977]
Ag=c[947]
Ah=c[745]
M=c[882]
Ai=c[297]
Aj=c[426]
Ak=c[437]
U=c[785]
Al=c[428]
Am=c[589]
An=c[891]
Ao=c[985]
Ap=c[169]
Aq=c[463]
Ar=c[290]
As=c[563]
At=c[167]
A_=c[983]
O=c[759]
Au=c[700]
Av=c[631]
Aw=c[954]
A0=c[978]
P=c[742]
V=c[948]
A1=c[394]
G=c[710]
N=c[957]
A2=c[984]
Q=c[310]
A=a.updateHolder(c[33],A)
B=c[976]
Ax=c[335]
Ay=c[640]
Az=c[664]
W=c[981]
AA=c[546]
A3=c[306]
A4=c[459]
AB=c[587]
AC=c[284]
A5=c[814]
AD=c[590]
AE=c[669]
A6=c[818]
AF=c[444]
A7=c[343]
AG=c[489]
AH=c[436]
AI=c[933]
A8=c[844]
I=c[115]
AJ=c[982]
H=c[250]
AK=c[786]
AL=c[665]
A9=c[309]
AM=c[496]
Aa=c[308]
AN=c[285]
Ab=c[307]
AO=c[488]
AP=c[674]
Ac=c[791]
X=c[282]
AQ=c[928]
AR=c[217]
AS=c[28]
AT=c[251]
Y=c[90]
Z=c[630]
AU=c[636]
Ad=c[374]
AV=c[185]
AW=c[668]
R=c[595]
AX=c[662]
AY=c[270]
Ae=c[639]
AZ=c[385]
Af=c[458]
B_=c[422]
B0=c[852]
B1=c[884]
B2=c[523]
B3=c[203]
B4=c[223]
B5=c[979]
B6=c[212]
K=c[418]
B7=c[986]
A.n8.prototype={
na(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.tU(t,v)
return new A.n8(t===0?!1:w,v,t)},
brK(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.vT()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.tU(w,u)
return new A.n8(r===0?!1:s,u,r)},
brY(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.vT()
w=o-d
if(w<=0)return p.a?$.ecp():$.vT()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.tU(w,u)
q=new A.n8(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.an(0,$.Vy())
return q},
p7(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d6("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ai(e,16)
if(D.m.a2(e,16)===0)return r.brK(v)
u=w+v+1
t=new Uint16Array(u)
A.eme(r.b,w,e,t)
w=r.a
s=A.tU(u,t)
return new A.n8(s===0?!1:w,t,s)},
Z5(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d6("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ai(e,16)
u=D.m.a2(e,16)
if(u===0)return n.brY(v)
t=w-v
if(t<=0)return n.a?$.ecp():$.vT()
s=n.b
r=new Uint16Array(t)
A.ePv(s,w,e,r)
w=n.a
q=A.tU(t,r)
p=new A.n8(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.p7(1,u)-1)!==0)return p.an(0,$.Vy())
for(o=0;o<v;++o)if(s[o]!==0)return p.an(0,$.Vy())}return p},
ad(d,e){var w,v=this.a
if(v===e.a){w=A.c3Q(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
aey(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.aey(t,e)
if(s===0)return $.vT()
if(r===0)return t.a===e?t:t.na(0)
w=s+1
v=new Uint16Array(w)
A.ePr(t.b,s,d.b,r,v)
u=A.tU(w,v)
return new A.n8(u===0?!1:e,v,u)},
ZK(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.vT()
w=d.c
if(w===0)return t.a===e?t:t.na(0)
v=new Uint16Array(s)
A.aMD(t.b,s,d.b,w,v)
u=A.tU(s,v)
return new A.n8(u===0?!1:e,v,u)},
ak(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.aey(e,v)
if(A.c3Q(u.b,t,e.b,w)>=0)return u.ZK(e,v)
return e.ZK(u,!v)},
an(d,e){var w,v,u=this,t=u.c
if(t===0)return e.na(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.aey(e,v)
if(A.c3Q(u.b,t,e.b,w)>=0)return u.ZK(e,v)
return e.ZK(u,!v)},
aY(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.vT()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.emf(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.tU(w,t)
return new A.n8(q===0?!1:r,t,q)},
aCy(d){var w,v,u,t
if(this.c<d.c)return $.vT()
this.aCz(d)
w=$.e79.bZ()-$.ahT.bZ()
v=A.e7b($.e78.bZ(),$.ahT.bZ(),$.e79.bZ(),w)
u=A.tU(w,v)
t=new A.n8(!1,v,u)
return this.a!==d.a&&u>0?t.na(0):t},
aKx(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aCz(d)
w=A.e7b($.e78.bZ(),0,$.ahT.bZ(),$.ahT.bZ())
v=A.tU($.ahT.bZ(),w)
u=new A.n8(!1,w,v)
if($.e7a.bZ()>0)u=u.Z5(0,$.e7a.bZ())
return t.a&&u.c>0?u.na(0):u},
aCz(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.emb&&d.c===$.emd&&g.b===$.ema&&d.b===$.emc)return
w=d.b
v=d.c
u=16-D.m.gE5(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.em9(w,v,u,t)
r=new Uint16Array(f+5)
q=A.em9(g.b,f,u,r)}else{r=A.e7b(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.e7c(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.c3Q(r,q,n,m)>=0){k&2&&C.bq(r)
r[q]=1
A.aMD(r,l,n,m,r)}else{k&2&&C.bq(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aMD(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.ePs(p,r,i);--o
A.emf(h,j,0,r,o,s)
if(r[i]<h){m=A.e7c(j,s,o,n)
A.aMD(r,l,n,m,r)
while(--h,r[i]<h)A.aMD(r,l,n,m,r)}--i}$.ema=g.b
$.emb=f
$.emc=w
$.emd=v
$.e78.b=r
$.e79.b=l
$.ahT.b=s
$.e7a.b=u},
gG(d){var w,v,u,t=new A.c3R(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.c3S().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.n8&&this.ad(0,e)===0},
gE5(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gE5(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a2(d,e){var w
if(e.c===0)throw C.y(B.KU)
w=this.aKx(e)
if(w.a)w=e.a?w.an(0,e):w.ak(0,e)
return w},
aXO(d){var w,v
if(d<0)throw C.y(C.d6("Exponent must not be negative: "+d,null))
if(d===0)return $.Vy()
w=$.Vy()
for(v=this;d!==0;){if((d&1)===1)w=w.aY(0,v)
d=D.m.ia(d,1)
if(d!==0)v=v.aY(0,v)}return w},
gc9R(){var w,v
if(this.c<=3)return!0
w=this.aa(0)
if(!isFinite(w))return!1
v=this.ad(0,A.a1K(w))
return v===0},
aa(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
FT(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gE5(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.ia(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.c3T(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.c3U(w)
if(J.D(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.o0(D.bo.gcQ(w)).getFloat64(0,!0)},
p(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.p(-r.b[0])
return D.m.p(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.na(0):r
while(v.c>1){u=$.eco()
if(u.c===0)C.az(B.KU)
t=v.aKx(u).p(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aCy(u)}w.push(D.m.p(v.b[0]))
if(q)w.push("-")
return new C.e0(w,x.hF).hy(0)},
$ifn:1}
A.brL.prototype={}
A.brK.prototype={}
A.a6Q.prototype={}
A.Wg.prototype={
ql(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.avE()
if(v<0||v>w)C.az(C.fL(v,0,w,q,q))
if(t.a1i(d,v)!=null)return new A.a6Q(r.b)
s=D.b.aC(d,r.b).toLowerCase()
if(!D.b.S("</a2ui-json>",s)){v=$.eyp()
v=v.b.test(s)}else v=!0
if(v)return new A.a6Q(q)}++r.b}return new A.a6Q(q)}}
A.bhO.prototype={}
A.bhN.prototype={}
A.dJJ.prototype={}
A.cJe.prototype={
aTA(d){var w,v=this
v.zq()
w=v.bE3(!1)
v.zq()
if(v.e<v.f)v.qJ("unexpected text after the JSON value")
return w},
a2K(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.ID()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bHW()
if(u==="[")return o.bhF()
if(u==='"')return o.aNE(!1,e)
if(u==="-"||A.eWp(u))return o.bHU()
for(t=0;t<3;++t){s=B.cri[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.ed(w,r,v)){o.e=s
return q}}o.qJ("unexpected character '"+u+"'")},
bE3(d){return this.a2K(d,!1)},
aIk(d){return this.aB_(new A.cJg(this,d),x.G)},
bHW(){return this.aIk(null)},
aB_(d,e){var w=d.$0()
return w},
bNT(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.K(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.zq()
p=m.e
if(p>=s){m.ID()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qJ("expected a key")
v=m.aNE(!1,!m.w)
m.zq()
if(m.e>=s)m.ID()
if(t[m.e]!==":")m.qJ("expected ':' after key '"+C.n(v)+"'");++m.e
m.zq()
if(!m.w)if(!(r&&J.D(v,"value"))){p=q&&J.D(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.ayk(J.D(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aIk(v)
else p=m.a2K(!1,B.dTH.k(0,v)&&!m.w)
J.bv(w,v,p)}finally{if(u)m.w=!1}m.zq()
p=m.e
if(p>=s){m.ID()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qJ("expected ',' or '}'")}},
ayk(d,e){return this.aB_(new A.cJf(this,e,d),x.W)},
bhF(){return this.ayk(!1,!1)},
bNS(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cJh(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.zq()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qJ("expected ',' or ']'")}o.zq()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a2K(!1,d)}catch(p){if(C.a3(p) instanceof A.dJJ)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a2K(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bBU(d){this.ID()
this.r=!0
return d},
bBT(d){return this.bBU(d,x.z)},
aNE(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.ez("")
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
continue}r=C.bb(D.b.a_(v,p+2,t),16)
if(r==null)q.qJ("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.exT()
t=D.b.a_(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.fd(r)
o.a+=p
q.e+=4
break A}q.qJ("invalid escape '\\"+s+"'")}p=q.e+=2}q.ID()},
bHU(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.dn("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.a_(p,q,r.e)
s=C.bb(t,null)
if(s==null)s=C.v8(t)
if(s!=null){p=$.ezv()
p=!p.b.test(t)}else p=!0
if(p)r.qJ("invalid number '"+t+"'")
if(!isFinite(s))r.qJ("number '"+t+"' is out of range")
return s},
zq(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.dn(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
ID(){this.qJ("unexpected end of the JSON text")},
qJ(d){return C.az(C.eM("Invalid JSON: "+d,this.a,this.e))}}
A.bx3.prototype={}
A.bhP.prototype={
chB(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.eW($.eAr().DY(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.f9u(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.a_(d,v,p)
if(D.b.cS(o,"`")){n=C.U("`+$",!0,!1,!1,!1)
o=C.a5(o,n,"")}n=D.b.q(o)
m=$.e2N()
n=C.h6(n,m,"",0)
l=$.e2T()
k=D.b.q(C.h6(n,l,"",0))
n=$.e3_().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.Gv(k))
s=p+s[0].length
j=new A.Wg(s,s).ql(d).a
if(j==null){s=D.b.q(D.b.aC(d,s))
s=C.h6(s,m,"",0)
k=D.b.q(C.h6(s,l,"",0))
s=n.test(k)?"":k
p=$.avB()
i.push(new A.Kc(D.b.q(C.a5(s,p,"")),!1))
return i}s=D.b.q(D.b.a_(d,s,j))
s=C.h6(s,m,"",0)
k=D.b.q(C.h6(s,l,"",0))
s=n.test(k)?"":k
p=$.avB()
i.push(new A.Kc(D.b.q(C.a5(s,p,"")),!0))
s=$.avE()
if(j<0||j>w)C.az(C.fL(j,0,w,null,null))
s=s.a1i(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.er_(i,D.b.aC(d,v))
return i},
c1m(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.e9X(d),k=$.avB(),j=D.b.q(C.a5(l,k,""))
if(J.aq(j)===0)throw C.y(A.edA("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.f6f(j)}catch(u){l=C.a3(u)
if(x.lW.b(l)){v=l
throw C.y(A.edA("The direct JSON block is not JSON: "+J.VE(v)+" at offset "+C.n(J.edo(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.az(A.kY("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.auK(l)
o.d!==$&&C.aW()
t=o.d=new A.bx3(l)}l=C.a([],x.k)
k=J.ag(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.az(A.cU("A direct JSON payload must be a list of message objects, got "+J.ba(p).p(0)+".",n,"VALIDATION_FAILED",B.aN,n,n,n))
l.push(D.c.gd9(A.eBn(C.a([p],s),r).a))}return l},
gu_(){return this.a}}
A.bhQ.prototype={
atD(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.kY("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.auK(k)
v=A.eBo(w)
u=A.b6u(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pQ(k[r].gCg())
q.toString
t.push(s.a(q))}t.push(v)
p=A.eXT(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.R.bn(v,l)],x.s)
n=J.w(p,"$defs")
if(x.f.b(n)&&J.ch(n))o.push("### Common Types Schema:\n"+D.R.bn(p,l))
m=w.ad(0,B.bS)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.eYq(o)},
Y0(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.J)(s),++p){w=A.pQ(s[p].gCg())
w.toString
w=C.a(["### Catalog Schema:\n"+D.R.bn(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a5(v,"\n\n"))}return D.c.a5(t,"\n\n")},
atE(){return this.Y0(null)},
Y1(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bI(w[t],A.f60(),u)
s=C.I(s,s.$ti.i("at.E"))
r=new C.ez("")
q=new C.aSW("  ",0,r,[],C.b6v())
q.xw(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a5(p,"\n\n")},
atF(){return this.Y1(null)},
gu_(){return this.a}}
A.bl7.prototype={}
A.bAX.prototype={
cdC(d,e,f){var w,v,u={}
u.a=null
w=new A.bAY(this,!0,d,new A.bAZ(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.m()}}}
A.bQn.prototype={}
A.Fc.prototype={}
A.R_.prototype={}
A.Gv.prototype={$iR_:1}
A.Kc.prototype={}
A.a5E.prototype={}
A.Io.prototype={
gcht(){var w,v=this,u=$.eA8()
C.hn(v)
w=u.a.get(v)
if(w==null){w=D.c.c1(B.cAy,v.a,new A.be2())
u.n(0,v,w)
u=w}else u=w
return u}}
A.b7Q.prototype={
bte(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b7R(),j=C.as(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.auK(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.h1(B.cAw,0,x.lj),v=J.ag(w.a),w=w.b,s=new C.fP(v,w);s.t();){r={}
q=s.c
q=q>=0?new C.W(w+q,v.gC(v)):C.az(C.de())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aN(0,new A.b7T(r,k))){j=C.as(x.N)
for(w=J.ag(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cU(j.a===1?"Example turn "+(m+1)+" is written in "+j.gd9(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a5(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aN,l,l,l))}}return t}}
A.b7Z.prototype={
bbr(d,e,f,g){var w,v,u,t,s,r=this
r.bN4(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.J)(w),++t)A.f9H(u,w[t])
if(s!==0)r.f=A.erc(r.e.c)},
bPt(d){return this.d},
bN4(d){return}}
A.bEv.prototype={
atD(){return""},
Y0(d){return""},
atE(){return this.Y0(null)},
Y1(d){return""},
atF(){return this.Y1(null)}}
A.ae2.prototype={
bw(d){var w,v,u,t,s,r,q,p,o,n=J.kw(d)
if(n.length===0)return C.a([],x.s)
for(w=C.h1(n,0,x.i),v=J.ag(w.a),w=w.b,u=new C.fP(v,w);u.t();){t=u.c
t=t>=0?new C.W(w+t,v.gC(v)):C.az(C.de())
s=t.a
r=null
q=t.b
r=q
p=s
this.bnk(r,p)}o=C.as(x.N)
this.bvf(new A.bIE(this,n,o))
w=C.I(o,o.$ti.c)
return w},
aRU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cw(d,x.N),f=C.I(g,C.N(g).c)
for(g=f.length,w=i.b,v=i.y,u=x.s,t=i.w,s=0;s<f.length;f.length===g||(0,C.J)(f),++s){r=f[s]
if(t.k(0,r))continue
q=i.e
q===$&&C.e()
p=q.a.a.h(0,r)
if(p==null)continue
o=p.Q
q=o.a
if(q.a===0)continue
n=p.y
m=A.e89(new A.bIF(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.r
k=k.gU(k)
while(k.t()){j=k.gC(k)
if(q.W(0,j)&&!m.k(0,j))l.push(j)}D.c.ek(l)
if(l.length!==0)throw C.y(A.Du("Component '"+D.c.gN(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aN,h,h,h))
A.eUf(p,w,n)}i.aWN(new C.V(f,new A.bIG(i),C.a2(f).i("V<1>")))},
aWN(d){var w,v,u
for(w=C.cw(d,x.N),w=C.cd(w,w.r,C.N(w).c),v=w.$ti.c;w.t();){u=w.d
this.aE0(u==null?v.a(u):u)}},
m(){if(!this.f){var w=this.e
w===$&&C.e()
w.a.m()}this.aCv()},
bvg(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bQ4(s)
throw v}finally{if(--u.at===0){D.c.a9(t)
u.aCv()}}if(u.at===0)u.bQF()
return w},
bvf(d){return this.bvg(d,x.z)},
bQF(){var w,v=this.r
if(v.length===0)return
w=C.I(v,x.m4)
D.c.a9(v)
v=this.e
v===$&&C.e()
v.ceC(w)},
aAo(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.e()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cU("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aN,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aET(q):r
w=new A.bIi(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.e()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a48(C.a([new A.pU(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.e()
p.a.a8a(q)}},
bn4(d){return this.aAo(d,!1)},
bhV(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.e()
w=w.a.a.h(0,v)==null&&this.ayr(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bQ4(d){var w
for(w=this.Q;w.length>d;)A.eqT(w.pop())},
oi(d){if(this.at>0)this.Q.push(d)},
aMs(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.oi(new A.bIz(w,d))}else{v.I(0,d)
w.oi(new A.bIA(w,d))}},
aMv(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.oi(new A.bIB(v,d))}else{w.I(0,d)
v.oi(new A.bIC(v,d))}},
bHz(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.I(a5,C.N(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.K(x.N,x.c1)
w.n(0,a4,v)
a1.oi(new A.bIu(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.d3(v),s=0;s<a3.length;a3.length===u||(0,C.J)(a3),++s){r=a3[s]
if(!t.W(v,r))w.push(r)}if(w.length===0)return
if(a1.w.k(0,a4))q=a2
else{u=a1.e
u===$&&C.e()
q=u.a.a.h(0,a4)}p=q==null?a2:q.Q
u=x.N
o=C.K(u,x.S)
n=p==null
if(!n){m=C.as(u)
for(l=w.length,k=p.a,s=0;s<w.length;w.length===l||(0,C.J)(w),++s){r=w[s]
if(k.W(0,r))m.E(0,r)}if(m.a!==0)for(u=C.h1(new C.bz(k,C.N(k).i("bz<1>")),0,u),l=J.ag(u.a),u=u.b,k=new C.fP(l,u);k.t();){j=k.c
j=j>=0?new C.W(u+j,l.gC(l)):C.az(C.de())
i=j.a
r=a2
h=j.b
r=h
g=i
if(!m.k(0,r))continue
o.n(0,r,g)
if(o.a===m.a)break}}for(u=w.length,m=x.P,l=x.b,s=0;s<w.length;w.length===u||(0,C.J)(w),++s){r=w[s]
f=n?a2:p.a.h(0,r)
if(f==null)t.n(v,r,a2)
else{k=o.h(0,r)
if(k==null)k=p.a.a
j=f.b
e=A.a4r(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.e()
t.n(v,r,new C.aXN([d,l.a(A.a4r(a0.ct())),k,e,j]))}}a1.oi(new A.bIv(w,v))},
bHA(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.as(x.N)
s.n(0,d,r)
t.oi(new A.bIw(t,d))}s=C.a([],x.s)
for(w=C.cd(e,e.r,C.N(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.oi(new A.bIx(r,s))},
aE0(d){var w,v=this,u=v.y.I(0,d)
if(u!=null)v.oi(new A.bIs(v,d,u))
w=v.z.I(0,d)
if(w!=null)v.oi(new A.bIt(v,d,w))},
SP(d){var w,v=this,u=v.at>0?v.bWA(d):null
try{v.a48(C.a([d],x.k))}catch(w){if(u!=null)A.eqT(u)
throw w}if(u!=null)v.oi(u)},
a48(d){return A.e89(new A.bIy(this,d))},
bWA(d){var w,v,u,t,s=this.e
s===$&&C.e()
w=s.a
s={}
s.a=null
v=d instanceof A.pU
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bID(s,w)}if(d instanceof A.CJ)return this.bom(d)
if(d instanceof A.Mj)return this.bqd(d)
return null},
bom(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a1
v=w.Q
u=C.a([],x.l4)
a3=x.N
t=C.as(a3)
for(s=a4.c,r=s.length,q=x.b,p=x.P,o=v.a,n=0;n<s.length;s.length===r||(0,C.J)(s),++n){m=s[n]
l=J.w(m,"id")
if(typeof l=="string"){k=o.h(0,l)
j=k==null
if(!j&&A.eKB(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bN
else{h=A.a4r(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.e()
j=j.ct()}u.push(new A.aO1(l,k,i,h,q.a(A.a4r(j))))}}if(u.length===0)return a1
s=v.y
g=C.K(a3,x.S)
if(t.a!==0)for(a3=C.h1(new C.bz(o,C.N(o).i("bz<1>")),0,a3),r=J.ag(a3.a),a3=a3.b,q=new C.fP(r,a3);q.t();){p=q.c
p=p>=0?new C.W(a3+p,r.gC(r)):C.az(C.de())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.n(0,e,a0)
if(g.a===t.a)break}return new A.bIo(this,a2,u,g,new A.bJE(s))},
bqd(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.eXM(a3==null?"/":a3)
u=w.z.fZ(0,"/")
if(v.length===0)return new A.bIp(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eUh(s,o)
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
i=D.c.dY(v,0,r)
h=t.b(s)?J.aq(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.h1(J.iZ(s),0,x.N),t=J.ag(a3.a),a3=a3.b,p=new C.fP(t,a3);p.t();){m=p.c
m=m>=0?new C.W(a3+m,t.gC(t)):C.az(C.de())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bIq(q,this,a2,i,o,h)}return a0},
bqK(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.e()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.eAD(q,u)
if(t!=null)q.e.m6(u)}else t=null
v=t
try{r.a48(C.a([d],x.k))}catch(s){if(v!=null)w.anP(v)
throw s}if(v==null)return
r.as.E(0,v)
r.oi(new A.bIr(r,w,v))},
aCv(){var w,v,u,t
for(w=this.as,v=C.cd(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).m()}w.a9(0)},
bhu(d,e){var w,v=this,u=d[e],t=A.dRw(u)
if(t==null){w=u instanceof A.AH
if(w&&v.f){v.bn4(u)
w=v.r
w.push(u)
v.oi(D.c.gcfS(w))}else if(w&&v.bhV(u,d,e))v.aAo(u,!0)
else v.SP(u)
return null}w=u instanceof A.B0
if(!w)v.bHz(t,A.eoy(u))
A:{if(u instanceof A.pU){v.bn6(u)
v.SP(u)
v.aMv(t,!1)
break A}if(w){v.bqK(u)
v.aMs(t,!1)
v.aMv(t,!0)
v.aE0(t)
return t}w=v.e
w===$&&C.e()
w=w.a.a.h(0,t)==null&&v.ayr(t,d,e)
if(w){v.bhU(t,d,e)
break A}v.SP(u)}v.bHA(t,A.eoy(u))
return t},
bn6(d){var w=null,v=d.c
if(v==null||D.c.aN(this.a,new A.bIk(v)))return
throw C.y(A.cU("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.e1(this.a,new A.bIl(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aN,w,w,w))},
ayr(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a2(e).c
if(C.bV(e,0,C.cu(f,"count",x.S),w).aN(0,new A.bIh(d)))return!1
for(w=C.bV(e,f+1,null,w),v=w.$ti,w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dRw(u)!==d)continue
if(u instanceof A.pU)return!1
if(u instanceof A.B0)break}return!0},
bhU(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.eYO(a0,a1,a2),f=A.eUq(g),e=j.aET(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cK(0,m.gjD(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gN(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.J)(d),++o){v=new A.pU(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.em(u,g)
j.a48(u)}catch(l){m=C.a3(l)
if(m instanceof A.mc){t=m
J.bf(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.e()
u=u.a
k=u.a5x(0,a0)
if(k!=null){k.m()
u.e.m6(a0)}}j.SP(v)
j.SP(h)
j.aMs(a0,!0)
return}throw C.y(J.eL(w))},
aET(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cU("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aN,s,s,s))},
bnk(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.d0x.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cU("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.e1(0,new A.bIm(),x.N).a5(0," or ")+".",w,v,B.aN,w,w,w))
if(d instanceof A.pU){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cU("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aN,w,w,w))
if(d instanceof A.CJ&&d.c.length===0)throw C.y(A.cU("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aN,w,w,w))}}
A.aO1.prototype={}
A.awX.prototype={
a8M(d,e){return this.ax.$2(d,e)}}
A.lm.prototype={
gbI(d){return this.a}}
A.xN.prototype={
P(){return"A2uiReturnType."+this.b}}
A.aw0.prototype={
P(){return"AllowedCallers."+this.b}}
A.lT.prototype={
gbI(d){return this.a}}
A.jm.prototype={}
A.io.prototype={
gKF(){var w,v=this,u=v.ch
if(u===$){w=A.b6u(v.f)
v.ch!==$&&C.aW()
v.ch=w
u=w}return u},
gask(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.K(x.N,x.G)
for(v=s.x,v=v.gc0(v),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,s.If(u.b).a)}v=s.gacQ()
t=A.eDn(w,s.gKF(),v)
s.CW!==$&&C.aW()
s.CW=t
r=t}return r},
gcgv(){var w,v,u=x.z
u=C.K(u,u)
for(w=this.x,w=w.gc0(w),w=w.gU(w);w.t();){v=w.gC(w)
u.n(0,v.a,this.If(v.b).a)}return C.kl(u,x.N,x.G)},
cgu(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.If(v).a
break A}if(v==null)break A}return w},
a83(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.If(v).c
break A}if(v==null){w=D.r
break A}w=null}return w},
aqL(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.If(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
If(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.buS(d.a,d.b)
w.n(0,d,v)
w=v}else w=v
return w},
buS(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gCg(),b8=a9.gtm(),b9=A.eCJ(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.be6(c4,b7,u,C.as(s),b8,!1,t)
r=x.X
q=C.K(s,r)
p=C.as(s)
o=J.S(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.kY("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.J)(u),++g){f=u[g]
e=J.S(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.kY("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.bk(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.df(a1)
if(J.jg(a0.gc2(a1),new A.bea()))throw C.y(A.kY("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mK(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.ag(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.be6(c4,b7,a4,C.as(s),b8,!0,b0)
v=C.K(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.J)(a4),++g){a5=J.w(a4[g],b4)
if(j.b(a5))for(k=J.fx(J.iZ(a5),s),k=k.gU(k);k.t();){i=k.gC(k)
if(q.W(0,i))v.n(0,i,q.h(0,i))}}C.bh(n)
a6=m?h:n
m=C.dZ(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cP(v,new A.beb(m))
p.kd(m)
m=$.b7i()
C.hn(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.K(s,r)
for(o=o.gc0(c4),o=o.gU(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dTo.k(0,k))m.n(0,k,l.b)}if(a6!=null)m.n(0,b1,a6)
o=C.K(s,r)
for(l=v.$ti.i("by<1,2>"),k=new C.by(v,l).gU(0),j=a9.at;k.t();){a8=k.d
o.n(0,a8.a,A.axI(A.b6L(A.axI(A.e3P(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.n(0,b4,o)
if(p.a!==0){o=C.I(p,p.$ti.c)
D.c.ek(o)
m.n(0,b5,o)}if(t.length!==0)m.n(0,"allOf",t)
r=C.K(s,r)
for(v=new C.by(v,l).gU(0);v.t();){a8=v.d
r.n(0,a8.a,A.axI(A.bee(a8.b,b7),j,!1,a7,!1))}return new A.aR2(m,r,C.aIn(w,s),c1)},
gacQ(){var w=this.cy
return w==null?this.cy=this.bkb():w},
gtm(){var w=this.f.ad(0,B.bS)
return w>=0},
gCg(){var w,v=this,u=v.db
if(u===$){w=v.bjD()
v.db!==$&&C.aW()
v.db=w
u=w}return u},
aJ(){var w=A.pQ(this.gCg())
w.toString
return x.G.a(w)},
bjD(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.gtm()
w=x.N
v=x.X
u=C.K(w,v)
for(t=l.at,s=J.df(t),r=s.gc0(t),r=r.gU(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ad(0,B.bS)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.n(0,o,A.pQ(p.b))}r=l.x
u.n(0,"anyComponent",A.eCG(r.gc2(r)))
if(s.W(t,k))u.n(0,k,A.pQ(s.h(t,k)))
t=l.y
t=t.gbE(t)||l.gtm()
if(t){t=l.y
u.n(0,k,A.eCI(t.gc2(t)))}t=C.K(w,v)
t.n(0,"$schema",l.b)
t.n(0,"$id",l.c)
s=l.r
if(s!=null)t.n(0,"protocolVersion",s)
t.n(0,"title",l.d)
t.n(0,"description",l.e)
t.n(0,"catalogId",l.a)
t.n(0,"instructions",l.w)
s=C.K(w,v)
for(r=r.gc0(r),r=r.gU(r),p=x.G;r.t();){o=r.gC(r)
n=o.a
o=l.afd(o.b.b)
o.toString
p.a(o)
m=C.uV(null,null,w,v)
m.v(0,o)
s.n(0,n,m)}t.n(0,"components",s)
s=l.y
r=s.gbE(s)
if(r){w=C.K(w,v)
for(v=s.gc0(s),v=v.gU(v);v.t();){s=v.gC(v)
r=s.a
w.n(0,r,l.bvj(r,s.b))}t.n(0,"functions",w)}w=u.a
if(w!==0)t.n(0,"$defs",u)
for(w=J.dw(l.ax),w=w.gU(w);w.t();){v=w.gC(w)
u=q.ad(0,B.bS)
if(!(u>=0&&B.dUa.k(0,v.a)))t.n(0,v.a,A.pQ(v.b))}return t},
bvj(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.gtm()?"@call":"call"
o.gtm()
w=e.c
v=$.b7i()
C.hn(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eR(w,"$defs")?o.afd(A.bee(w,C.a6(["$defs",o.at],x.N,x.X))):o.afd(w)
v=C.a([k],x.s)
if(A.eeA(w,o.at))v.push("args")
if(o.gtm()){t=x.N
s=x.X
r=C.K(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
q=e.b
r.n(0,"returnType",q===B.ow?"void":q.b)
r.v(0,A.e3M(e))
r.n(0,n,C.a6([k,C.a6(["const",d],t,s),"args",u],t,s))
r.n(0,l,v)
return r}t=x.N
s=x.X
r=C.K(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
r.v(0,A.e3M(e))
q=C.a6(["const",d],t,s)
p=e.b
r.n(0,n,C.a6([k,q,"args",u,"returnType",C.a6(["const",p===B.ow?"void":p.b],t,s)],t,s))
r.n(0,l,v)
r.n(0,"unevaluatedProperties",!1)
return r},
afd(d){var w
if(x.f.b(d)){w=$.b7i()
C.hn(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.an1(d):this.aOT(d)},
an1(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.an1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.Ai()
C.hn(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.w(d,p)=="string"){w=J.S(d)
v=w.h(d,p)
v.toString
C.bk(v)
u=A.axH(v,this.at,null)
t=C.K(x.N,x.X)
t.n(0,"$ref",v)
for(w=w.gc0(d),w=w.gU(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.A7.k(0,r))q=!v||!A.axG(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.n(0,C.bk(r),A.pQ(s.b))}}return t}w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bk(s),this.an1(t.b))}return w},
aOU(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.aOT(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.S(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.K(x.N,x.X)
t=D.b.cc(u,"#")
w.n(0,"$ref",t===-1?u:"common_types.json"+D.b.aC(u,t))
for(v=v.gc0(d),v=v.gU(v);v.t();){s=v.gC(v)
r=s.a
if(B.A7.k(0,r)){r.toString
w.n(0,C.bk(r),A.pQ(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.axH(q,this.at,null)
w=C.K(x.N,x.X)
w.n(0,"$ref",q)
for(v=v.gc0(d),v=v.gU(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.A7.k(0,o))n=!s||!A.axG(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.n(0,C.bk(o),A.pQ(r.b))}}return w}}v=C.K(x.N,x.X)
for(s=J.dw(d),s=s.gU(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.bk(o)
r=r.b
v.n(0,o,this.aOU(r,w&&o==="properties"))}return v},
aOT(d){return this.aOU(d,!1)},
bkb(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.K(h,g)
for(w=j.x,v=w.gc0(w),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
f.n(0,t,j.bSr(t,u.b))}v=C.K(h,g)
for(u=j.y,t=u.gc0(u),t=t.gU(t);t.t();){s=t.gC(t)
r=s.a
v.n(0,r,j.bSt(r,s.b))}t=C.K(h,g)
j.gtm()
s=x.hq
r=C.a([],s)
for(w=J.ag(w.gc2(w));w.t();)r.push(C.a6(["$ref","#/components/"+w.gC(w)],h,h))
t.n(0,"anyComponent",C.a6(["oneOf",r,"discriminator",C.a6(["propertyName","component"],h,h)],h,x.K))
if(u.gbE(u)){w=C.a([],s)
for(u=J.ag(u.gc2(u));u.t();)w.push(C.a6(["$ref","#/functions/"+u.gC(u)],h,h))
t.n(0,i,C.a6(["oneOf",w],h,x.l_))}w=J.w(j.gKF(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gYF()
p=j.at
u=J.df(p)
s=J.df(w)
do{o=t.a
n=C.as(h)
A.a7r(f,n)
A.a7r(v,n)
A.a7r(t,n)
for(r=C.cd(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.W(0,l))continue
if(s.W(w,l))t.n(0,l,A.pQ(s.h(w,l)))
else if(u.W(p,l)&&!B.aue.k(0,l)){k=A.pQ(A.bee(u.h(p,l),j.gCg()))
j.aL5(k)
t.n(0,l,k)}}}while(t.a>o)
if(A.eCM(t)&&!t.W(0,i))t.n(0,i,C.a6(["not",C.K(h,g)],h,g))
h=C.K(h,g)
h.n(0,"$schema",y.l)
if(q!=null)h.n(0,"protocolVersion",q)
h.n(0,"catalogId",j.a)
h.n(0,"instructions",j.w)
h.n(0,"components",f)
if(v.a!==0)h.n(0,"functions",v)
h.n(0,"$defs",t)
return h},
bSt(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.gtm()?"@call":"call",i=e.c,h=A.pQ(A.bee(i,q.gCg()))
q.aL5(h)
if(x.G.b(h)&&J.D(J.w(h,p),o)){w=J.d3(h)
v=w.I(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.n(h,n,u==null?!1:u)}w=[j]
if(A.eeA(i,q.at))w.push("args")
if(q.gtm()){i=x.N
u=x.X
t=C.K(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=e.b
t.n(0,"returnType",s===B.ow?"void":s.b)
t.v(0,A.e3M(e))
t.n(0,l,C.a6([j,C.a6(["const",d],i,u),"args",h],i,u))
t.n(0,k,w)
return t}i=x.N
u=x.X
t=C.K(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=C.a6(["const",d],i,u)
r=e.b
t.n(0,l,C.a6([j,s,"args",h,"returnType",C.a6(["const",r===B.ow?"void":r.b],i,u)],i,u))
t.n(0,k,w)
t.n(0,n,!1)
return t},
bSr(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.If(e),i=j.a,h=$.b7i(),g=e.b
C.hn(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pQ(j.b)
h.toString
x.G.a(h)
o.a4I(h,!0,w)
g=J.d3(h)
g.I(h,"id")
g.I(h,n)
g=x.N
v=x.X
u=C.K(g,v)
o.ajs(u,"ComponentId")
t=J.S(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.K(g,v)
r.n(0,"id",u)
r.n(0,n,C.a6(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.ag(q==null?D.kT:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.K(g,v)
g.n(0,"type","object")
if(t.W(i,k))g.n(0,k,t.h(i,k))
g.n(0,"properties",r)
g.n(0,l,h)
h=s==null
if(!h||!o.gtm())g.n(0,m,h?!1:s)
return g},
a4I(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.ag(d);w.t();)q.bPI(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.S(d)
if(typeof v.h(d,p)=="string"){u=C.bk(v.h(d,p))
v.cP(d,new A.bej())
w=A.e3N(u)
q.ajs(d,w==null?D.c.gam(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.Ai()
C.hn(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.bk(v.h(d,o))
v.cP(d,new A.bek(A.axH(u,q.at,null)))
v.n(d,"$ref",u)
return}s=A.e3N(v.h(d,"$ref"))
if(s!=null){v=J.w(q.gKF(),"$defs")
v.toString
v=J.eR(x.G.a(v),D.c.gN(s.split("/")))}else v=!1
if(v)q.ajs(d,s)}for(v=J.dw(d),v=v.gU(v);v.t();){t=v.gC(v)
r=t.b
q.a4I(r,w&&J.D(t.a,"properties"),f)}}},
aL5(d){return this.a4I(d,!1,!1)},
bPI(d,e){return this.a4I(d,!1,e)},
ajs(d,e){var w,v,u="description",t=J.d3(d)
t.n(d,"$ref","#/$defs/"+e)
if(t.W(d,u)||D.b.k(e,"/"))return
w=J.w(this.gKF(),"$defs")
w.toString
v=J.w(x.G.a(w),e)
if(x.f.b(v)&&typeof J.w(v,u)=="string")t.n(d,u,J.w(v,u))},
bqI(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.S(q)
if(p.gae(q))return q
w=new A.be9(r)
v=r.x
u=r.y
t=w.$3(v.geN(v),u.geN(u),r.z)
s=w.$3(d,e,f)
u=C.K(x.N,x.X)
for(q=p.gc0(q),q=q.gU(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.n(0,v,p.b)}return u},
bOm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.as(x.N),i=C.I(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.S(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.S(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.S(o,"#/"))n=o
else{m=D.b.S(o,u)
n=m?D.b.aC(o,t):null}if(n!=null&&D.b.S(n,"#/$defs/")){m=D.c.gN(D.b.aC(n,8).split("/"))
m=C.a5(m,"~1","/")
l=C.a5(m,"~0","~")
if(j.E(0,l)&&r.W(s,l))i.push(r.h(s,l))}}D.c.v(i,p.geN(q))}}return j}}
A.aR2.prototype={}
A.cca.prototype={}
A.bgt.prototype={
aJ(){var w=this.b?"@path":"path"
return C.a6([w,this.a],x.N,x.z)}}
A.Ps.prototype={
cha(d){var w=this,v=d==null?w.e:d,u=C.K(x.N,x.z),t=v?"@call":"call"
u.n(0,t,w.a)
u.n(0,"args",w.b)
if(!v){t=w.c
u.n(0,"returnType",t===B.ow?"void":t.b)}if(v&&w.d!=null)u.n(0,"catalogId",w.d)
return u},
aJ(){return this.cha(null)},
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
$1$isSlider(d){return this.a.$1$isSlider(d)},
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
$3$debugReport(d,e,f){return this.a.$3$debugReport(d,e,f)},
$1$color(d){return this.a.$1$color(d)},
$2$tamanho(d,e){return this.a.$2$tamanho(d,e)},
$2$reversed(d,e){return this.a.$2$reversed(d,e)},
$2$reverse(d,e){return this.a.$2$reverse(d,e)},
$2$textDirection(d,e){return this.a.$2$textDirection(d,e)},
$1$iconColor(d){return this.a.$1$iconColor(d)},
$2$maxWidth$minWidth(d,e){return this.a.$2$maxWidth$minWidth(d,e)},
$2$maxHeight$minHeight(d,e){return this.a.$2$maxHeight$minHeight(d,e)},
$1$iconTheme(d){return this.a.$1$iconTheme(d)},
$1$side(d){return this.a.$1$side(d)},
$4$borderRadius$circularity$eccentricity$side(d,e,f,g){return this.a.$4$borderRadius$circularity$eccentricity$side(d,e,f,g)},
$1$colorSpace(d){return this.a.$1$colorSpace(d)},
$5$alpha$blue$colorSpace$green$red(d,e,f,g,h){return this.a.$5$alpha$blue$colorSpace$green$red(d,e,f,g,h)},
$1$textTheme(d){return this.a.$1$textTheme(d)},
$2$minHeight$minWidth(d,e){return this.a.$2$minHeight$minWidth(d,e)},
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
$2$grande(d,e){return this.a.$2$grande(d,e)},
$2$ordem(d,e){return this.a.$2$ordem(d,e)},
$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g){return this.a.$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g)},
$3$icone$onPressed$tooltip(d,e,f){return this.a.$3$icone$onPressed$tooltip(d,e,f)},
$1$maxScaleFactor(d){return this.a.$1$maxScaleFactor(d)},
$3$padding$viewInsets$viewPadding(d,e,f){return this.a.$3$padding$viewInsets$viewPadding(d,e,f)},
$3$isDiscrete$parentBox$sliderTheme(d,e,f){return this.a.$3$isDiscrete$parentBox$sliderTheme(d,e,f)},
$1$maxWidth(d){return this.a.$1$maxWidth(d)},
$2$onTimeout(d,e){return this.a.$2$onTimeout(d,e)},
$3$3$body$method$url(d,e,f,g,h,i){return this.a.$3$3$body$method$url(d,e,f,g,h,i)},
$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l){return this.a.$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l)},
$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k){return this.a.$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k)},
$1$app(d){return this.a.$1$app(d)},
$1$remoteConfigValues(d){return this.a.$1$remoteConfigValues(d)},
$3$boldText$disableAnimations$textScaler(d,e,f){return this.a.$3$boldText$disableAnimations$textScaler(d,e,f)},
$1$baseUrl(d){return this.a.$1$baseUrl(d)},
$2$test(d,e){return this.a.$2$test(d,e)},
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
$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i){return this.a.$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i)},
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
$2$fontFeatures$fontWeight(d,e){return this.a.$2$fontFeatures$fontWeight(d,e)},
$2$fontFeatures$height(d,e){return this.a.$2$fontFeatures$height(d,e)},
$1$fontFeatures(d){return this.a.$1$fontFeatures(d)},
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
$1$disableAnimations(d){return this.a.$1$disableAnimations(d)},
$2$preload(d,e){return this.a.$2$preload(d,e)},
$2$fontSize$height(d,e){return this.a.$2$fontSize$height(d,e)},
$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j){return this.a.$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j)},
$2$color$fontWeight(d,e){return this.a.$2$color$fontWeight(d,e)},
$3$color$fontSize$fontStyle(d,e,f){return this.a.$3$color$fontSize$fontStyle(d,e,f)},
$3$backgroundColor$color$shadows(d,e,f){return this.a.$3$backgroundColor$color$shadows(d,e,f)},
$3$backgroundColor$fontFamily$fontSize(d,e,f){return this.a.$3$backgroundColor$fontFamily$fontSize(d,e,f)},
$3$fontSize$fontWeight$height(d,e,f){return this.a.$3$fontSize$fontWeight$height(d,e,f)},
$1$textoCompleto(d){return this.a.$1$textoCompleto(d)},
$2$color$fontFeatures(d,e){return this.a.$2$color$fontFeatures(d,e)},
$5$cor$fundo$onTap$rotulo(d,e,f,g,h){return this.a.$5$cor$fundo$onTap$rotulo(d,e,f,g,h)},
$3$onTap$rotulo(d,e,f){return this.a.$3$onTap$rotulo(d,e,f)},
$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h){return this.a.$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h)},
$3$isVisible(d,e,f){return this.a.$3$isVisible(d,e,f)},
$1$offset(d){return this.a.$1$offset(d)},
$2$offset$textGranularity(d,e){return this.a.$2$offset$textGranularity(d,e)},
$2$continuous$offset(d,e){return this.a.$2$continuous$offset(d,e)},
$3$color$decoration$fontWeight(d,e,f){return this.a.$3$color$decoration$fontWeight(d,e,f)},
$4$color$fontSize$height$letterSpacing(d,e,f,g){return this.a.$4$color$fontSize$height$letterSpacing(d,e,f,g)},
$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h){return this.a.$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h)},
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
$2$overscroll$physics(d,e){return this.a.$2$overscroll$physics(d,e)},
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
$4$fade$lift(d,e,f,g){return this.a.$4$fade$lift(d,e,f,g)},
$4$alignment$curve$duration(d,e,f,g){return this.a.$4$alignment$curve$duration(d,e,f,g)},
$4$artigos(d,e,f,g){return this.a.$4$artigos(d,e,f,g)},
$3$rotulo(d,e,f){return this.a.$3$rotulo(d,e,f)},
$1$fontSize(d){return this.a.$1$fontSize(d)},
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
$2$chave(d,e){return this.a.$2$chave(d,e)},
$2$etapasFeitas$favorito(d,e){return this.a.$2$etapasFeitas$favorito(d,e)},
$2$aberturas$ultimoAcesso(d,e){return this.a.$2$aberturas$ultimoAcesso(d,e)},
$2$etapasFeitas$ultimoAcesso(d,e){return this.a.$2$etapasFeitas$ultimoAcesso(d,e)},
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
$5$chave$cor$icone$onTap$titulo(d,e,f,g,h){return this.a.$5$chave$cor$icone$onTap$titulo(d,e,f,g,h)},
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
$6$oldLayer(d,e,f,g,h,i){return this.a.$6$oldLayer(d,e,f,g,h,i)},
$5$olhosFechados(d,e,f,g,h){return this.a.$5$olhosFechados(d,e,f,g,h)},
$5$barba(d,e,f,g,h){return this.a.$5$barba(d,e,f,g,h)},
$6$escalaX$frente$verso(d,e,f,g,h,i){return this.a.$6$escalaX$frente$verso(d,e,f,g,h,i)},
$2$radius(d,e){return this.a.$2$radius(d,e)},
$2$fechar(d,e){return this.a.$2$fechar(d,e)},
$2$blend(d,e){return this.a.$2$blend(d,e)},
$3$fechar(d,e,f){return this.a.$3$fechar(d,e,f)},
$3$color$fontSize$letterSpacing(d,e,f){return this.a.$3$color$fontSize$letterSpacing(d,e,f)},
$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i){return this.a.$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i)},
$3$color$endFraction$startFraction(d,e,f){return this.a.$3$color$endFraction$startFraction(d,e,f)},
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
A.beB.prototype={
aJ(){return C.a6(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.aye.prototype={
cdu(d){var w=this.b.h(0,d)
return w==null?D.r:w},
aMt(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.u
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.J)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.I(0,d)
r=v.h(0,s)
if(r!=null)r.I(0,d)}q=C.a([],x.s)
for(l=new C.oE(A.auM(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.as(w)
u.n(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.K(w,r)
v.n(0,s,o)}p=o.h(0,d)
o.n(0,d,(p==null?0:p)+1)}m.n(0,d,q)
n.x.n(0,e,g.h(0,e))},
bZV(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.bff(a4,a7)
for(w=new C.by(a4,C.N(a4).i("by<1,2>")).gU(0),v=a1.a;w.t();){p=w.d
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
if(!p)throw C.y(C.aX(a3))
a1.aMt(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.u:p,j))return!1}i=C.wx(a2,x.N)
for(w=new C.iG(a4,a4.r,a4.e),p=a1.d;w.t();){m=w.d
h=v.h(0,m)
if(h==null)h=D.u
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.J)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.n(0,m,f)
i.j0(0,m)}for(w=a1.b;!i.gae(0);){j=i.uM()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.r
v=v.gU(v)
m=f+1
while(v.t()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.n(0,h,m)
i.j0(0,h)}}}return a1.bfr(a4,q,a8)},
axg(d,e,f,g,h){var w,v
if(f>D.m.hG(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.n(0,e,v+w)
return!0},
bfr(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.N(b4).i("bz<1>")
v=C.I(new C.bz(b4,w),w.i("L.E"))
D.c.bh(v,new A.bfd(b1))
w=x.N
u=C.K(w,x.S)
for(t=v.length,s=b1.f,r=b1.a,q=b1.c,p=0;p<v.length;v.length===t||(0,C.J)(v),++p){o=v[p]
n=s.h(0,o)
if(n==null)n=1
m=r.h(0,o)
if(m==null)m=D.u
l=m.length
k=1
j=0
for(;j<m.length;m.length===l||(0,C.J)(m),++j){i=m[j]
if(b5.$1(i)){h=s.h(0,i)
g=h==null?1:h}else g=1
if(g>b6-k)return!1
k+=g}s.n(0,o,k)
if(k>b1.r)b1.r=k
f=k-n
if(f>0){e=q.h(0,o)
if(e!=null)for(m=new C.q4(e,e.r,e.e,C.N(e).i("q4<1,2>"));m.t();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.W(0,a2)&&!b1.axg(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bz<1>")
a3=C.cw(new C.bz(u,t),w)
a4=C.I(new C.bz(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.r
t=t.gU(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.I(a3,C.N(a3).c)
D.c.bh(a6,new A.bfe(b1))
for(w=a6.length,p=0;p<a6.length;a6.length===w||(0,C.J)(a6),++p){o=a6[p]
f=u.h(0,o)
if(f==null)f=0
if(f<=0)continue
a7=s.h(0,o)
if(a7==null)a7=1
if(f>b6-a7)return!1
a8=a7+f
s.n(0,o,a8)
if(a8>b1.r)b1.r=a8
e=q.h(0,o)
if(e!=null)for(t=new C.q4(e,e.r,e.e,C.N(e).i("q4<1,2>"));t.t();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.axg(u,a2,f,a0,b6))return!1}}return!0}}
A.pT.prototype={
scba(d,e){var w,v
A.Vw(e)
w=A.b6r(e)
v=this.d
v===$&&C.e()
if(D.kE.jF(v.ct(),w))return
v.mq(0,w)
this.r.m6(w)},
aJ(){var w,v=this,u=C.ci(v.e,x.N,x.z)
u.n(0,"id",v.a)
u.n(0,"component",v.b)
w=v.c
if(w!=null)u.n(0,"@catalogId",w)
w=v.d
w===$&&C.e()
if(w.ct()!=null)u.n(0,"@metadata",w.ct())
return u}}
A.bJE.prototype={}
A.aJz.prototype={
cgy(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c8c(d,e){return this.a.W(0,e)},
gc0K(){var w,v=this.w
if(v==null){v=C.as(x.x)
for(w=this.a,w=new C.fi(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.I(v,v.$ti.c)
this.w=v}return v},
aQI(d){var w,v,u,t=this
t.bnn(d)
t.a.n(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.axk(d)},
c99(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a2(b1))
if(b0.length===0)return
w=C.as(x.N)
for(v=C.h1(b0,0,x.eq),u=J.ag(v.a),v=v.b,t=new C.fP(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.W(v+q,u.gC(u)):C.az(C.de())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.jJ(q)){j=l.b
q=j
q=q instanceof A.pT
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aX(a7))
q=n.a
if(s.W(0,q))C.az(A.b8_(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b8_(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.az(C.fL(o,q,m,"index",a6))}h=D.c.gN(b0).a
v=C.N(s).i("by<1,2>")
v=C.e6r(new C.by(s,v),h,v.i("L.E"))
g=C.I(v,C.N(v).i("L.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.J)(g),++f)s.I(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.J)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.n(0,a3.a,a3.b);++e}s.n(0,n.a,n);++e}s.U_(s,C.bV(g,d,a6,C.a2(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.J)(b0),++f){a4=b0[f].b
a5=a4
this.axk(a5)}},
bnn(d){var w=d.a
if(this.a.W(0,w))throw C.y(A.b8_("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
axk(d){++this.d
d.f.lk(0,new A.bSJ(this))
this.b.m6(d)},
ac7(d){var w=this,v=w.a.I(0,d)
if(v!=null){++w.d
w.w=null
v.f.m()
v.r.m()
w.c.m6(d)}},
bOo(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.ad3
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.d6d
else v=A.eaj(v)
v=u.y=v}return A.auM(w,J.w(v,t.b))},
c0Q(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.f0n(a0)
w=x.N
v=x.hN
u=C.K(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.J)(a0),++r){q=a0[r]
p=J.S(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cU("Component missing an 'id'.",e,d,B.aN,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.n(0,o,new C.W(n,q))
else if(m!=null)u.n(0,o,new C.W(m.b,q))
else throw C.y(A.cU("Cannot create component "+o+" without a 'component' type.",e,d,B.aN,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.W(0,h?a3:i))p=s.W(0,h?a3:i)}if(p)t=k.bZV(u,a2,50,f.gc8b(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.K(w,v)
for(v=new C.by(s,C.N(s).i("by<1,2>")).gU(0);v.t();){g=v.d
t=g.a
s=g.b
w.n(0,t,new C.W(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bz<1>")
A.erw(C.cw(new C.bz(w,v),v.i("L.E")),new A.bSK(w,a2),a1,a3)
if(l){f.e=A.eDg(w,a2)
f.r=a0}return e},
m(){var w,v=this,u=v.a,t=C.N(u).i("bz<1>")
u=C.I(new C.bz(u,t),t.i("L.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.J)(u),++w)v.ac7(u[w])
v.e=null
v.b.m()
v.c.m()}}
A.bh8.prototype={
fZ(d,e){var w,v,u,t,s,r,q,p=null,o=A.bhb(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.J)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.w(w,s)
else if(v.b(w)){r=$.a5q()
q=r.b.test(s)?C.bb(s,p):p
if(q==null||q<0||q>=J.aq(w))return p
w=J.w(w,q)}else return p}return w},
aFR(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.J)(d),++t){s=d[t]
if(u.b(w)){r=J.df(w)
if(!r.W(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a5q()
q=r.b.test(s)?C.bb(s,null):null
if(q==null||q<0||q>=J.aq(w))return!1
w=J.w(w,q)}else return!1}return!0},
Bi(d,e,f){var w=A.bhb(e)
if(w.length!==0&&f==null&&!this.aFR(w))return
if(w.length!==0)A.eDN(this.a,w,e)
A.Dd(new A.bhg(this,w,f==null?null:A.ayQ(f)))},
ci7(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.efg(A.bhb(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.rx(o.fZ(0,m),null,x.X)
w.n(0,m,new C.oF(new ($.HN())(u),x.oZ))
o.bNi()
w=u}else w=t
if(C.eH(e)===D.azr||C.eH(e)===B.fcC||e.i("O<0>").b([]))return e.i("rt<0?>").a(w)
s=new C.W(m,C.eH(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("rt<0?>").a(q)}p=A.A3(new A.bhh(n,e),e.i("0?"))
w.n(0,s,new C.oF(new ($.HN())(p),x.nR))
return p},
bHI(d){var w,v,u,t=A.efg(d),s=t==="/"?"/":t+"/",r=this.b,q=C.N(r).i("bz<1>")
r=C.I(new C.bz(r,q),q.i("L.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.J)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.S(v,s))u=D.b.S(t,v==="/"?"/":v+"/")
if(u)this.bvF(v)}},
bvF(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.I(0,d)
return}v=this.fZ(0,d)
A:{if(x.G.b(v)){u=C.ci(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.ci(v,u,u)
break A}if(x.j.b(v)){u=C.I(v,x.X)
break A}u=v
break A}w.mq(0,u)},
bNi(){var w=this.b
w.cP(w,new A.bhe())
w=this.c
w.cP(w,new A.bhf())},
m(){var w=this.d,v=C.I(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.J)(v),++t)v[t].uX(0)
w.a9(0)
this.b.a9(0)
this.c.a9(0)}}
A.mF.prototype={}
A.pU.prototype={
aJ(){var w,v=this,u=x.N,t=C.K(u,x.X)
t.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)t.n(0,"catalogId",w)
w=v.d
if(w!=null)t.n(0,"theme",w)
t.n(0,"sendDataModel",v.e)
w=v.f
if(w!=null)t.n(0,"components",w)
w=v.r
if(w!=null)t.n(0,"dataModel",w)
w=v.w
if(w!=null)t.n(0,"metadata",w)
return C.a6(["version",v.a,"createSurface",t],u,x.z)}}
A.CJ.prototype={
aJ(){var w=x.N
return C.a6(["version",this.a,"updateComponents",C.a6(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.Mj.prototype={
aJ(){var w,v=this,u=v.a,t=x.N,s=C.K(t,x.X)
s.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.n(0,"path",w)
if(v.e||A.ea3(u,"v1.0")>=0)s.n(0,"value",v.d)
return C.a6(["version",u,"updateDataModel",s],t,x.z)}}
A.B0.prototype={
aJ(){var w=x.N
return C.a6(["version",this.a,"deleteSurface",C.a6(["surfaceId",this.b],w,w)],w,x.z)}}
A.AH.prototype={
aJ(){var w=this,v=x.N,u=C.K(v,x.X),t=w.b
if(t!=null)u.n(0,"surfaceId",t)
u.n(0,"functionCallId",w.c)
u.n(0,"callFunction",w.d)
return C.a6(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.NP.prototype={
aJ(){return C.a6(["version",this.a,"agentFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.HV.prototype={
aJ(){var w,v=C.K(x.N,x.X)
v.n(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.VI)v.n(0,"error",w.aJ())
else v.n(0,"value",this.b)
return v}}
A.VI.prototype={
aJ(){return C.a6(["code",this.a,"message",this.b],x.N,x.X)}}
A.a5R.prototype={
aJ(){return C.a6(["messages",this.chc()],x.N,x.X)},
chc(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aJ())
return t}}
A.a5H.prototype={
aJ(){var w,v=this,u=C.K(x.N,x.z)
u.n(0,"name",v.a)
u.n(0,"surfaceId",v.b)
u.n(0,"sourceComponentId",v.c)
u.n(0,"timestamp",v.d.d4().cd())
u.n(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.n(0,"userMessage",w)
w=v.r
if(w!=null)u.n(0,"catalogId",w)
w=v.w
if(w!=null)u.n(0,"metadata",w)
return u},
gbI(d){return this.a}}
A.a5I.prototype={
bbq(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cU("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aN,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gbE(w)}if(w)throw C.y(A.cU("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aN,t,t,t))},
aJ(){var w,v=this,u=C.ci(v.r,x.N,x.z)
u.n(0,"code",v.a)
w=v.b
if(w!=null)u.n(0,"surfaceId",w)
w=v.e
if(w!=null)u.n(0,"functionCallId",w)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"path",w)
w=v.f
if(w!=null)u.n(0,"details",w)
return u}}
A.bIH.prototype={}
A.XE.prototype={
aJ(){return C.a6(["version",this.a,"error",this.b.aJ()],x.N,x.z)}}
A.aGY.prototype={
aJ(){return C.a6(["version",this.a,"rendererFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.avM.prototype={
chb(d){var w=C.K(x.N,x.X)
w.n(0,"supportedCatalogIds",this.a)
return w}}
A.b7Y.prototype={
c6Z(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.by(u,C.N(u).i("by<1,2>")).gU(0),w=d.c;u.t();){v=u.d
if(A.HA(v.a.c,w))return v.b}return null},
aJ(){var w,v,u,t=C.K(x.N,x.X)
for(w=this.a,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t.n(0,u.c,v.b.chb(u))}return t}}
A.aJA.prototype={
anP(d){var w=this,v=w.a,u=d.a
if(v.W(0,u))throw C.y(A.b8_("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.n(0,u,d)
w.b.n(0,u,d.ax.lk(0,w.f.gaTN()))
w.c.n(0,u,d.ay.lk(0,w.r.gaTN()))
w.d.m6(d)},
a8a(d){var w=this.a5x(0,d)
if(w!=null){w.m()
this.e.m6(d)}},
a5x(d,e){var w,v=this.a.I(0,e)
if(v!=null){w=this.b.I(0,e)
if(w!=null)w.uX(0)
w=this.c.I(0,e)
if(w!=null)w.uX(0)}return v},
m(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.it(new C.bz(w,C.N(w).i("bz<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a5x(0,s)
if(r!=null){r.m()
u.m6(s)}}q.d.m()
u.m()
q.f.m()
q.r.m()}}
A.VL.prototype={
p(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.tM.prototype={
gc_R(){return new C.mt(this.c,x.mr.cw(this.$ti.i("io<1,jm>")).i("mt<1,2>"))},
gc0q(){var w=this.as
if(w==null)return null
return new A.bSL(this,w)},
Mp(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.az(A.avJ("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.NI(v.gc_R().gc2(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.az(A.avJ(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
rH(d){return this.Mp(d,"Item")},
Vl(d,e,f,g){return this.c5o(d,e,f,g)},
c5o(d,e,f,g){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Vl=C.i(function(h,a0){if(h===1)return C.j(a0,v)
for(;;)switch(w){case 0:A.Vw(f)
w=d.W(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bX(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.W(0,"name")?6:7
break
case 6:w=8
return C.b(t.pT(A.Dv("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$Vl)
case 8:w=1
break
case 7:s=d
case 4:r=A.f4I(s.W(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pT(A.Dv("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$Vl)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.b52(p)
if(x.P.b(o))n=o
else{m=C.K(x.N,x.z)
for(l=J.dw(p),l=l.gU(l);l.t();){k=l.gC(l)
m.n(0,J.a0(k.a),A.b52(k.b))}n=m}}else n=D.bN
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aN(Date.now(),0,!1).d4()
l=typeof s.h(0,"userMessage")=="string"?C.bk(s.h(0,"userMessage")):null
t.ax.m6(new A.a5H(q,t.a,e,m,n,l,i,r))
case 1:return C.k(u,v)}})
return C.l($async$Vl,v)},
pT(d){return this.c5p(d)},
c5p(d){var w=0,v=C.m(x.H),u,t=this
var $async$pT=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jY(new A.bSM(t,d))
case 1:return C.k(u,v)}})
return C.l($async$pT,v)},
apt(d){return this.c5u(d)},
c5u(d){var w=0,v=C.m(x.H),u,t=this
var $async$apt=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jY(new A.bSN(t,new A.VL(d.a,d.b,d.c)))
case 1:return C.k(u,v)}})
return C.l($async$apt,v)},
m(){var w,v,u=this
u.CW=!0
w=$.ed1()
C.hn(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a9(0)}w.n(0,u,null)
u.z.m()
u.Q.m()
u.f.m()
u.ax.m()
C.jY(new A.bSO(u))}}
A.iz.prototype={
aJ(){var w,v=this,u=C.K(x.N,x.X)
u.n(0,"valid",v.a)
w=v.b
if(w!=null)u.n(0,"message",w)
w=v.c
if(w!=null)u.n(0,"code",w)
w=v.d
if(w!=null)u.n(0,"severity",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.iz&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.bl8.prototype={
arM(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.jh("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aZ1(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.jh("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.ed(e,"${",u)){v.oq(0,2)
t=this.aXB(this.aDh(v),1)
if(t!=null)w.push(t)}else if(D.b.ed(e,"\\${",u)){v.oq(0,1)
s=v.b
v.oq(0,2)
r=D.b.a_(e,s,v.b)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bk(D.c.gam(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.ed(e,"${",q)||D.b.ed(e,"\\${",q))break
v.k5(0)}r=D.b.a_(e,u,q)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bk(D.c.gam(w))+r
else w.push(r)}}n=C.a2(w).i("V<1>")
n=C.I(new C.V(w,new A.bl9(),n),n.i("L.E"))
return n},
aDh(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.k5(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.k5(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.jh("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.k5(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.jh("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.jh("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.a_(p,q,w-1)},
aXB(d,e){var w,v,u,t=null,s=D.b.q(d),r=s.length
if(r===0)return""
w=new A.aZ1(s)
v=this.aJa(w,e)
w.xP()
u=w.b
if(u<r)throw C.y(A.jh("Unexpected characters at end of expression: '"+D.b.aC(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aJa(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.jh("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xP()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.ed(v,"${",w)){d.oq(0,2)
return t.aXB(t.aDh(d),e+1)}if(d.ct()==="'"||d.ct()==='"')return t.bLm(d)
if(t.bDG(d))return t.bLi(d)
if(d.ara("true"))return!0
if(d.ara("false"))return!1
if(d.ara("null"))return s
u=t.bRa(d)
d.xP()
if(d.ct()==="(")return t.bLg(u,d,e)
else{if(D.b.S(u,"@"))throw C.y(A.jh("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a6(["path",u],w,w)}},
bRa(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.ct()==="@"){w=d.lG(1)
if(!this.bDt(w)&&w!=="_")throw C.y(A.jh("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.k5(0)
for(v=d.a,u=v.length;d.b<u;){t=d.ct()
if(this.bDs(t)||t==="_")d.k5(0)
else break}return D.b.a_(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.ct()
if(A.e8X(t)||t==="/"||t==="."||t==="-")d.k5(0)
else if(t==="~"){w=d.lG(1)
if(w!=="0"&&w!=="1")throw C.y(A.jh("Invalid escape sequence '~"+(D.b.gae(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.oq(0,2)}else break}return D.b.a_(v,q,d.b)},
bLg(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.S(d,"@")&&!A.xG(d,!1))throw C.y(A.jh("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.ar8(0,"(")
e.xP()
w=x.N
v=C.K(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.ct()!==")"))break
s=this.bR9(e)
e.xP()
if(!e.ar8(0,":"))throw C.y(A.jh("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.jh("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xP()
v.n(0,s,this.aJa(e,u))
e.xP()
if(e.ct()===","){e.k5(0)
e.xP()}}if(!e.ar8(0,")"))throw C.y(A.jh("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a6(["call",d,"args",v,"returnType","any"],w,x.K)},
bR9(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.xG(d.ct(),!1))return""
w=d.b
d.k5(0)
for(;;){if(!(d.b<u&&A.e8X(d.ct())))break
d.k5(0)}return D.b.a_(v,w,d.b)},
bLm(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.k5(0)
for(w=d.a.length,v="";d.b<w;){u=d.k5(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.jh("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.k5(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.jh("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
bDG(d){var w=d.ct(),v=w==="-"||w==="+"?1:0
if(this.a2D(d.lG(v)))return!0
return d.lG(v)==="."&&this.a2D(d.lG(v+1))},
bLi(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.ct()==="-"||d.ct()==="+")d.k5(0)
for(;;){if(!(this.a2D(d.ct())||d.ct()==="."))break
d.k5(0)}this.bT6(d)
w=D.b.a_(d.a,r,d.b)
v=$.ezu()
if(!v.b.test(w))throw C.y(A.jh("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.f53(w)
if(!isFinite(u))throw C.y(A.jh("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bT6(d){if(d.ct()!=="e"&&d.ct()!=="E")return
d.k5(0)
if(d.ct()==="+"||d.ct()==="-")d.k5(0)
while(this.a2D(d.ct()))d.k5(0)},
bDt(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
bDs(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a2D(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aZ1.prototype={
lG(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.fd(new C.tC(D.b.a_(u,v,w<=t?w:t)).gN(0))},
ct(){return this.lG(0)},
oq(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.ct().length===0?1:q.ct().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.a_(u,s,r)},
k5(d){return this.oq(0,null)},
ar8(d,e){if(this.ct()===e){this.k5(0)
return!0}return!1},
ara(d){var w,v,u=this
if(D.b.ed(u.a,d,u.b)){w=d.length
v=u.lG(w)
if(v.length===0||!A.e8X(v)){u.oq(0,w)
return!0}}return!1},
xP(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.ct().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.k5(0)}}}
A.lj.prototype={
acV(d){var w=this
if(w.d!=null||d==null)return w
return new A.lj(w.a,w.b,w.c,d)},
aJ(){var w,v=this,u=C.K(x.N,x.X)
u.n(0,"path",v.a)
u.n(0,"code",v.b)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"surfaceId",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.lj&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.ic.prototype={
kg(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.ic(w.a,w.b,w.c,u,s)},
rN(d){return this.kg(null,d)},
p(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.aB(w).p(0)+" ["+w.b+"]: "+w.a+u},
$ibE:1}
A.mc.prototype={
qh(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a2(u).i("ab<1,lj>")
s=C.I(new C.ab(u,new A.b80(q),t),t.i("at.E"))
return new A.mc(v,C.fX(s,x.v),r.a,r.b,r.c,q,w)},
kg(d,e){return this.qh(null,d,null,e)},
rN(d){return this.qh(null,null,null,d)},
atv(d,e,f){return this.qh(d,null,e,f)},
p(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aB(v).p(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VG.prototype={
kg(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VG(v.f,v.a,v.b,v.c,u,w)},
rN(d){return this.kg(null,d)},
p(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aB(v).p(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mE.prototype={
kg(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mE(v.f,v.r,v.a,v.b,v.c,u,w)},
rN(d){return this.kg(null,d)}}
A.VK.prototype={
kg(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VK(v.a,v.b,v.c,u,w)},
rN(d){return this.kg(null,d)}}
A.a5D.prototype={
kg(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a5D(v.f,v.a,v.b,v.c,u,w)},
rN(d){return this.kg(null,d)}}
A.Ao.prototype={
kg(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Ao(v.f,v.a,v.b,v.c,u,w)},
rN(d){return this.kg(null,d)}}
A.HU.prototype={
kg(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.avJ(v.a,v.f,v.c,v.b,w,v.Q,u)},
rN(d){return this.kg(null,d)}}
A.vf.prototype={
P(){return"RpcErrorCode."+this.b}}
A.pI.prototype={
kg(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.pJ(v.a,v.f,v.c,v.b,v.r,u,w)},
rN(d){return this.kg(null,d)},
p(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aB(v).p(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VJ.prototype={
qh(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a2(u).i("ab<1,lj>")
u=C.I(new C.ab(u,new A.b7U(r),t),t.i("at.E"))
return A.Du(s.a,s.c,s.b,s.as,u,w,v,r)},
kg(d,e){return this.qh(null,d,null,e)},
rN(d){return this.qh(null,null,null,d)},
atv(d,e,f){return this.qh(d,null,e,f)}}
A.a5G.prototype={
qh(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a2(u).i("ab<1,lj>")
u=C.I(new C.ab(u,new A.b7X(r),t),t.i("at.E"))
return A.avL(s.a,s.c,s.b,s.as,u,w,v,r)},
kg(d,e){return this.qh(null,d,null,e)},
rN(d){return this.qh(null,null,null,d)},
atv(d,e,f){return this.qh(d,null,e,f)}}
A.rM.prototype={
uX(d){var w=this
if(w.b==null)return
w.b=null
D.c.I(w.a.a,w)},
$ibR1:1}
A.lR.prototype={
m6(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.I(o,this.$ti.i("rM<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.J)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a3(q)
t=C.al(q)
p=$.ezj()
p.cv(D.PL,"Error in EventNotifier listener",u,t)}}},
lk(d,e){var w,v=this
if(v.b)return new A.rM(v,null,v.$ti.i("rM<1>"))
w=new A.rM(v,e,v.$ti.i("rM<1>"))
v.a.push(w)
return w},
m(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a9(w)}}
A.kj.prototype={
P(){return"A2uiProtocolVersion."+this.b},
gYF(){var w=this.c
return D.b.S(w,"v")?D.b.aC(w,1):w},
ad(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$ifn:1}
A.vb.prototype={}
A.wX.prototype={}
A.wy.prototype={}
A.EJ.prototype={
gc2(d){var w,v,u=C.as(x.N)
for(w=this.a,w=w.gc0(w),w=w.gU(w);w.t();){v=w.gC(w)
if(v.b instanceof A.wX)u.E(0,v.a)}return u}}
A.bfg.prototype={
aUi(d){var w=this.a.h(0,d)
return w==null?B.zF:w}}
A.aGf.prototype={
lg(d){var w=C.a([],x.d)
new A.bGE(this,new C.xg(x.bX),w).$1(d)
return w},
Ma(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.K(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.J)(d),++u){t=J.w(d[u],"properties")
if(!v.b(t))continue
for(s=J.dw(t),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.bk(q)
p=m.W(0,q)
r=r.b
m.n(0,q,p?C.a6(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
aa_(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.J)(e),++u){t=e[u]
s=J.S(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gd9(r)
break
default:r=C.a6(["allOf",r],x.N,x.X)
break}return r},
c9C(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.qJ(d,t))return!0
if(A.qJ(d,"/$defs/Checkable")&&!u.Ma(d).W(0,"@checks")&&!u.Ma(d).W(0,"checks"))return!0
w=u.aa_(0,d)
if(w==null)return!1
v=u.lg(w)
return A.qJ(v,t)||D.c.aN(v,A.f6j())},
abZ(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.qJ(d,"/$defs/ChildList"))return B.a5Z
w=D.c.aN(d,A.f6k())
if(w){v=this.lg(this.aa_(0,d))
return new A.wy(!A.qJ(v,u)&&!A.qJ(v,t))}if(A.qJ(d,u)||A.qJ(d,t))return B.Yh
return null},
c6K(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.K(k,j)
for(w=l.Ma(l.lg(l.a)),w=new C.by(w,C.N(w).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.lg(v.b)
s=l.abZ(t)
if(s!=null){i.n(0,u,s)
continue}r=l.lg(l.aa_(0,t))
q=l.abZ(r)
p=C.K(k,j)
for(o=l.Ma(r),o=new C.q4(o,o.r,o.e,C.N(o).i("q4<1,2>"));o.t();){n=o.d
m=l.abZ(l.lg(n.b))
if(m!=null)p.n(0,n.a,m)}if(p.a!==0)i.n(0,u,new A.EJ(C.kl(p,k,j),q instanceof A.wX))
else if(q!=null)i.n(0,u,new A.wy(q instanceof A.wy&&q.a))}l.bf4(i)
return C.kl(i,k,j)},
bf4(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.lg(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.J)(w),++t){s=J.w(w[t],"properties")
if(!u.b(s))continue
r=J.S(s)
q=n.amy(r.h(s,m))
if(!d.W(0,m))p=J.D(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.n(0,m,B.Yh)
o=n.amy(r.h(s,j))
r=!1
if(!d.W(0,j)){p=o==null
if(J.D(p?l:o.h(0,k),"array")){r=n.amy(p?l:o.h(0,"items"))
r=J.D(r==null?l:r.h(0,k),"string")}}if(r)d.n(0,j,B.a5Z)}},
amy(d){var w,v,u,t=new C.xg(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.S(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mK(q,s,x.X)
u=this.lg(C.a6(["$ref",v],s,s))
if(u.length<2)return w.mK(q,s,x.X)
q=u[1]}return null}}
A.h_.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.h_&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.VU.prototype={
P(){return"AnchorKind."+this.b}}
A.js.prototype={}
A.ya.prototype={}
A.qU.prototype={}
A.uM.prototype={}
A.wB.prototype={}
A.qQ.prototype={}
A.y2.prototype={}
A.vW.prototype={}
A.vc.prototype={}
A.R2.prototype={
P(){return"RegexRejection."+this.b}}
A.a_2.prototype={}
A.adw.prototype={
p(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibE:1}
A.cBo.prototype={
lG(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
ct(){return this.lG(0)},
hz(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hS("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a3J(){var w=this,v=C.a([w.aJ7()],x.n6)
while(w.ct()==="|"){w.hz(0)
v.push(w.aJ7())}return v.length===1?D.c.gN(v):new A.vW(C.fX(v,x.iW))},
aJ7(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.ct()
if(v==="|"||v===")")break
t.push(u.bLj())}w=t.length
if(w===0)return B.aNS
if(w===1)return D.c.gN(t)
return new A.y2(C.fX(t,x.iW))},
bLj(){var w,v,u,t,s,r,q=this,p=q.bLd(),o=q.ct()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qQ||p instanceof A.wB)throw C.y(A.hS("Zero-width assertion cannot be quantified",q.b))
w=q.bLk()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.ct()==="?")q.hz(0)
r=q.ct()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hS("Possessive or chained quantifiers are not supported",q.b))
return new A.vc(p,s,u)}return p},
bLk(){var w,v,u,t,s=this,r=s.hz(0)
if(r==="*")return new C.Uh(null,0)
if(r==="+")return new C.Uh(null,1)
if(r==="?")return new C.Uh(1,0)
w=s.b-1
v=s.aK1()
if(v==null)throw C.y(A.hS("Malformed quantifier: expected digits after '{'",w))
if(s.ct()===","){s.hz(0)
if(s.ct()==="}")u=null
else{t=s.aK1()
if(t==null)throw C.y(A.hS("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.ct()!=="}")throw C.y(A.hS("Unclosed or malformed '{m,n}' quantifier",w))
s.hz(0)
if(v>65535)throw C.y(A.hS("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hS("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hS("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.Uh(u,v)},
aK1(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.ct()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hz(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hS("Quantifier bound overflow",t))}return u.b===t?null:r},
bLd(){var w,v=this,u=v.ct()
if(u==null)throw C.y(A.hS("Unexpected end of pattern",v.b))
switch(u){case"^":v.hz(0)
return B.aNt
case"$":v.hz(0)
return B.aNu
case".":v.hz(0)
return new A.qU(C.fX($.eyA(),x.T))
case"(":return v.bLh()
case"[":return v.bLf()
case"\\":return v.bLe()
case"*":case"+":case"?":case"{":throw C.y(A.hS("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hS("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hS("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hS("Unmatched ')'",v.b))
default:v.hz(0)
w=new C.tC(u).gN(0)
return new A.qU(C.fX(C.a([new A.h_(w,w)],x.I),x.T))}},
bLh(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hz(0)
if(u.ct()==="?"){u.hz(0)
w=u.ct()
if(w===":"){u.hz(0)
v=u.a3J()
if(u.ct()!==")")throw C.y(A.hS(t,s))
u.hz(0)
return new A.uM(v)}if(w==="="||w==="!"){u.hz(0)
v=u.a3J()
if(u.ct()!==")")throw C.y(A.hS("Unclosed lookahead '('",s))
u.hz(0)
return new A.wB(v)}throw C.y(A.hS("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a3J()
if(u.ct()!==")")throw C.y(A.hS(t,s))
u.hz(0)
return new A.uM(v)},
bLe(){var w,v,u,t=this,s=t.b
t.hz(0)
if(t.b>=t.a.length)throw C.y(A.hS("Trailing '\\' at end of pattern",s))
w=t.hz(0)
if(w==="b")return B.aNv
if(w==="B")return B.aNw
v=$.ecB().h(0,w)
if(v!=null)return new A.qU(C.fX(v,x.T))
u=t.aJf(w,s)
if(u!=null)return new A.qU(C.fX(C.a([new A.h_(u,u)],x.I),x.T))
throw C.y(A.hS("Unsupported escape sequence '\\"+w+"'",s))},
aJf(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d8l.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.ct()!=null){w=s.ct()
w.toString
w=A.eWk(w)}else w=!1
if(w)throw C.y(A.hS("Octal escape sequences are not supported",e))
return 0}if(B.dUd.k(0,d))return new C.tC(d).gN(0)
if(d==="x")return s.aK2(2,e,"\\xHH")
if(d==="u"){if(s.ct()==="{"){s.hz(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.ct()!=="}"))break
t=s.hz(0)
if(!A.epu(t))throw C.y(A.hS("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eV(t,null,16))>>>0
if(u>1114111)throw C.y(A.hS(r+D.m.n3(u,16),e))}if(s.ct()!=="}"||v===0)throw C.y(A.hS("Malformed '\\u{...}' Unicode escape",e))
s.hz(0)
if(u>=55296&&u<=57343)throw C.y(A.hS(r+D.m.n3(u,16),e))
return u}u=s.aK2(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hS("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aK2(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.ct()
if(u==null||!A.epu(u))throw C.y(A.hS("Malformed '"+f+"' escape",e))
w+=this.hz(0)}return C.eV(w,null,16)},
bLf(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hz(0)
w=n.ct()==="^"
if(w)n.hz(0)
if(n.ct()==="]")throw C.y(A.hS("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.ct()!=="]"))break
if(n.ct()==="[")t=n.lG(1)===":"||n.lG(1)==="."||n.lG(1)==="="
else t=!1
if(t)throw C.y(A.hS("POSIX character classes are not supported",n.b))
s=n.aJ6()
if(n.ct()==="-"&&n.lG(1)!=="]"){r=n.b
n.hz(0)
if(n.ct()==="-")throw C.y(A.hS("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hS(m,l))
q=n.aJ6()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hS("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hS("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.h_(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.h_(t,t))}}}if(n.ct()!=="]")throw C.y(A.hS(m,l))
n.hz(0)
o=w?A.dNr(v):A.a4A(v)
return new A.qU(C.fX(o,x.T))},
aJ6(){var w,v,u,t=this,s=t.b,r=t.hz(0)
if(r==="[")throw C.y(A.hS("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.ct()==="&")throw C.y(A.hS("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hS("Trailing '\\' inside character class",s))
w=t.hz(0)
if(w==="b")return new C.MU([8,!1,s,null])
if(w==="-")return new C.MU([45,!1,s,null])
v=$.ecB().h(0,w)
if(v!=null)return new C.MU([null,!0,s,v])
u=t.aJf(w,s)
if(u!=null)return new C.MU([u,!1,s,null])
throw C.y(A.hS("Unsupported escape '\\"+w+"' inside character class",s))}return new C.MU([new C.tC(r).gN(0),!1,s,null])}}
A.cMV.prototype={}
A.aKS.prototype={
gxu(d){return B.tF},
gate(){return B.dTn},
arF(d){var w,v,u,t,s,r,q=this,p=null,o=q.auy(d)
A:{if(d instanceof A.pU){w=C.a([new A.Xb(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.CJ){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.J)(v),++r)w.push(J.cL(v[r],t,s))
w=C.a([new A.a1e(d.b,w,o)],x.L)
break A}if(d instanceof A.Mj){w=C.a([new A.a1f(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.B0){w=C.a([new A.Xl(d.b,o)],x.L)
break A}if(d instanceof A.AH)q.ac3("callRendererFunction")
if(d instanceof A.NP)q.ac3("agentFunctionResponse")
w=q.ac3(C.rU(C.aB(d).a,p))}return w}}
A.aKT.prototype={
gxu(d){return B.bS},
arF(d){var w,v,u,t,s,r,q=this.auy(d)
A:{if(d instanceof A.pU){w=C.a([new A.Xb(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.CJ){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.J)(v),++r)w.push(J.cL(v[r],t,s))
w=C.a([new A.a1e(d.b,w,q)],x.L)
break A}if(d instanceof A.Mj){w=C.a([new A.a1f(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.B0){w=C.a([new A.Xl(d.b,q)],x.L)
break A}if(d instanceof A.AH){w=C.a([new A.Wu(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.NP){w=C.a([new A.a5P(d.b,q)],x.L)
break A}w=this.ac3(C.rU(C.aB(d).a,null))}return w}}
A.SX.prototype={
gate(){return C.dZ([this.gxu(this)],x.e)},
aRT(d){var w=null
if(this.gate().k(0,d))return
throw C.y(A.cU("Invalid "+this.gxu(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aN,w,w,w))},
auy(d){var w=A.a5F(d.a)
this.aRT(w)
return w},
ac3(d){var w=null
return C.az(A.cU("Invalid "+this.gxu(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aN,w,w,w))}}
A.c0v.prototype={
aQH(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.az(A.cU("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gc2(0).e1(0,new A.c0w(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aN,w,w,w)):u}}
A.yn.prototype={}
A.Xb.prototype={}
A.a1e.prototype={}
A.a1f.prototype={}
A.Xl.prototype={}
A.Wu.prototype={}
A.a5P.prototype={}
A.aDG.prototype={
gu_(){var w=this,v=w.b
return v===$?w.b=new I.m1(w.c,w.$ti.i("m1<io<1,jm>>")):v},
gacl(){var w,v=this,u=v.Q
if(u===$){w=v.gu_()
v.Q!==$&&C.aW()
u=v.Q=new A.bJq(w,D.lm,v.as,C.K(x.N,x.eu),D.eY)}return u},
XR(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bu(0,new C.aJ(d.a,e,u),new A.bx2(w,d,e,u))},
ci_(d){return this.XR(d,B.tF)},
c0J(d){var w,v,u,t
for(w=this.gu_(),v=w.$ti,u=new C.b9(w,w.gD(0),v.i("b9<b7.E>")),v=v.i("b7.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.kY("Catalog '"+d+"' is not supported by this processor. Supported: "+w.e1(w,new A.bx_(this),x.N).a5(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aXW(d,e){this.aQr(e,new A.bx1(this,d,!1))},
aXV(d){return this.aXW(d,null)},
ceD(d,e,f){return this.aQr(f,new A.bx0(this,d,!1))},
ceC(d){return this.ceD(d,!1,null)},
bZ0(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aQr(d,e){return this.bZ0(d,e,x.z)},
bWM(d){var w,v,u
try{v=A.ehN(d)
return v}catch(u){v=C.a3(u)
if(v instanceof A.ic){w=v
this.Q5(w,d)
throw u}else throw u}},
bQy(d,e){var w,v,u,t
try{u=this.aly(d)
return u}catch(t){u=C.a3(t)
if(u instanceof A.ic){w=u
v=A.ehL(w,d,e)
this.Q5(v,d)
throw C.y(v)}else throw t}},
bhw(d,e){var w,v,u,t,s
try{u=this.ayf(d,!1)
return u}catch(t){u=C.a3(t)
if(u instanceof A.ic){w=u
u=d.a
s=A.bwP(u,"surfaceId")
v=w.kg(A.bwP(u,"functionCallId"),s)
this.Q5(v,u)
throw C.y(v)}else throw t}},
btJ(){var w,v=this.d.c
if(v!=null)return v
w=this.gu_()
return!w.gae(w)&&w.cK(w,new A.bwQ(this))?"1.0":"v0.9"},
Q5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eHP(e,k.btJ()),h=x.f.b(e)&&J.eR(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.ehJ(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.ehJ(e,"functionCallId")
r=A.eHM(d,i,h)
q=A.eHO(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.XE(A.Dv(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pT(w.b)
else k.a.r.m6(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.c4(new A.bwO())}catch(l){}return w},
aly(d){var w,v,u,t=null,s=d instanceof A.mF,r=s?d:t
if(s)return new C.anb(r.aJ(),this.e.aQH(A.a5F(r.a)).arF(r))
if(x.f.b(d)){s=J.An(J.iZ(d),new A.bwW())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bZ1(J.cL(w,s,x.X))
u=this.e.aQH(A.a5F(v.h(0,"version")))
u.aRT(A.a5F(v.h(0,"version")))
return new C.anb(v,u.arF(A.edF(C.bX(v,s,x.z))))}throw C.y(A.cU("Invalid JSON: Each message must be a JSON object with string keys; got "+J.ba(d).p(0)+".",t,"VALIDATION_FAILED",B.aN,t,t,t))},
bZ1(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.df(w)
q=!q.W(w,"theme")||!J.An(q.gc2(w),new A.bwZ())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.e3b(v):null
if(u==null||u.ad(0,B.bS)<0)return d
q=x.N
t=x.X
s=C.ci(d,q,t)
t=C.bX(w,q,t)
t.I(0,"theme")
s.n(0,r,t)
return s},
ayf(d,e){var w,v
A.erx(d.a)
w=C.a([],x.o0)
for(v=J.ag(d.b);v.t();)w.push(this.bN3(v.gC(v),!1))
return w},
bN3(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.Xb){r.bq0(d)
break A}if(d instanceof A.a1e){w=r.aNN(d.b)
r.ayg(w,r.aAq(w,d.c,d.a))
break A}if(d instanceof A.a1f){v=d.b
w=r.aNN(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.S(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cU(t,q,"VALIDATION_FAILED",C.a([A.NK("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.Bi(0,v,d.d)
break A}if(d instanceof A.Xl){v=d.b
r.a.a8a(v)
r.gacl().c0x(v)
break A}if(d instanceof A.Wu){if(r.cx){r.aAC(d,!1)
return q}r.aAC(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gacl().VM(new A.AH(v,d.c,d.d,d.a.c),new A.bkX(!1),s)}if(d instanceof A.a5P)r.gacl().c74(new A.NP(d.b,d.a.c))}return q},
c0R(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.aly(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
if(r instanceof A.Wu)this.aAy(r,!1,w)}},
aAC(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.az(A.cU("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aN,v,v,v))}else w=v
this.aAy(d,!1,w)},
aAy(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.XW(d.d),r=s.a,q=s.d
if(q==null)q=C.az(A.cU(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aN,v,v,v))
if(new A.bwH(this,d).$2(q,t).y.h(0,r)==null)C.az(A.cU(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aN,v,v,v))
w=A.cU(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aN,v,v,v)
throw C.y(w)},
bq0(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bUj(a6),a5=a4!=null
if(a5)a2.bn7(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.Du("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.u,B.aN,a3,a3,a3))
if(a5&&a6.a.ad(0,B.bS)<0)a2.ci_(a4).chY(a6.d)
w=C.el()
m=a2.$ti
l=m.i("o<io<1,jm>>")
k=C.a([],l)
for(j=a2.gu_(),i=j.$ti,j=new C.b9(j,j.gD(0),i.i("b9<b7.E>")),h=a6.a,g=h.c,i=i.i("b7.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.HA(e.c,g))k.push(f)}j=a2.r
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
m=new A.tM(n,a4,A.eM4(n,g,l,m.c),new A.lR(f,x.oO),g,j,A.eff(),new A.aJz(C.K(a5,x.fQ),new A.lR(C.a([],x.mD),x.iT),new A.lR(C.a([],x.eE),x.cj),a4),a3,256,new A.lR(e,x.aK),new A.lR(d,x.bo),new A.lR(a0,x.du),m.i("tM<1>"))
A.Vw(i)
m.e=A.rx(A.b6r(i),a3,x.b)
w.sfb(m)
v=null
u=a6.f
if(u!=null&&J.aq(u)!==0)try{v=a2.aAq(w.bp(),u,h)}catch(a1){w.bp().m()
throw a1}o.anP(w.bp())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dw(s),m=m.gU(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.az(C.ys(j.a))
j=k.a(i.z.fZ(0,"/"))
j=j==null?a3:J.cL(j,a5,l)
q=C.bX(j==null?D.zE:j,a5,l)
if(r.b==null)J.li(q,"")
else J.bv(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.az(C.ys(j.a))
i.z.Bi(0,"/",q)}else{j=r.a
j=C.a5(j,"~","~0")
p=C.a5(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.az(C.ys(j.a))
i.z.Bi(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.ayg(w.bp(),v)}catch(a1){o.a8a(n)
throw a1}},
bUj(d){var w=null,v=d.c
if(typeof v=="string")return this.c0J(v)
if(d.a.ad(0,B.bS)<0)throw C.y(A.cU("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aN,w,w,w))
return w},
bn7(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.HA(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.kY("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bOj(d,e){var w,v,u,t,s,r=x.N,q=C.as(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cw(this.$ti.i("io<1,jm>")).i("kN<1,2>")
t=C.K(r,x.ht)
for(r=new C.BC(q.gU(0),d.gaYM(),w.i("BC<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.kv(q.bu(0,s.a,new A.bwS(s)),new A.bwT(t))}return t},
boq(d,e){var w,v,u,t,s=x.N,r=C.as(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=J.w(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cw(this.$ti.i("io<1,jm>")).i("kN<1,2>")
t=C.K(s,x.dx)
for(s=new C.BC(r.gU(0),d.gaYM(),w.i("BC<1,2>")),w=w.y[1];s.t();){r=s.a
J.kv(this.alB(r==null?w.a(r):r),new A.bwN(t))}return t},
alB(d){return this.z.bu(0,d.a,new A.bwX(d))},
aNN(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.Du("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.u,B.aN,null,null,d))
return w},
aAq(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ad(0,B.bS)>=0)for(w=0;w<a8.length;++w){v=J.w(a8[w],"id")
if(typeof v=="string"&&!A.xG(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.ehO(A.cU(u,a4,"VALIDATION_FAILED",C.a([A.NK("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bPl(a8[w],w,a7,a9))
r=C.I(a6.gc0K(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p)r.push(C.bh(J.w(s[p],a5)))
o=a3.bOj(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.c0Q(s,n,o,q)
l=a7.b
k=x.N
j=C.as(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.J)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("V<1>")
g=C.cw(new C.V(j,new A.bwE(a3,a7),r),r.i("L.E"))
r=g.a
if(r===0)return new C.a3q(o,s,a9)
if(m!=null&&i&&r===1&&g.gd9(0)===l.a){r=C.K(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.J)(s),++p){f=s[p]
i=J.S(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.n(0,v,C.bk(a0?a1:d))}if(A.f0D(s,o,a3.alB(l),m.gcdt(),q,new A.bwF(r,a6)))return new C.a3q(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.fi(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aN(s,new A.bwG(i))){h=i.aJ()
a2=C.uV(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.n(0,a5,i)
t.push(a2)}}r=C.I(s,x.G)
D.c.v(r,t)
A.f0l(s,o,a3.boq(a7,r),t,q,a7.a)
return new C.a3q(o,s,a9)},
ayg(d,e){var w
A.Dd(new A.bwD(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bhr(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ad(0,B.bS)>=0
v=w?B.dSR:B.dSZ
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.J)(u),++n){m=u[n]
l=J.S(m)
k=l.h(m,"id")
k.toString
C.bk(k)
j=l.h(m,"component")
j.toString
C.bk(j)
i=w?C.bh(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bX(g,r,o)
break A}f=h
break A}h=f}f=C.K(r,q)
for(l=l.gc0(m),l=l.gU(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.n(0,d,e.b)}a0=a3.Mp(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.rH(a1.c)===a0){A.Dd(new A.bwC(a1,f,h))
continue}if(l)a2.ac7(k)
a2.aQI(A.eeY(k,j,f,i,h))}},
bPl(d,e,f,g){var w,v,u,t
try{u=this.bPk(d,f,g)
return u}catch(t){u=C.a3(t)
if(u instanceof A.mc){w=u
throw C.y(A.ehO(w,e,f.a))}else if(u instanceof A.ic){v=u
throw C.y(v.rN(f.a))}else throw t}},
bPk(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.S(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cU("Component missing an 'id'.",s,r,B.aN,s,"/id",s))
w=o.h(d,q)
v=f.ad(0,B.bS)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cU("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aN,s,p,s))
u=e.Q.a.h(0,n)
C.bh(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cU("Cannot create component "+n+" without a 'component' type.",s,r,B.aN,s,p,s))
if(v&&o)throw C.y(A.cU("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aN,s,p,s))
if(!v){o=C.ci(d,x.N,x.X)
o.n(0,q,t)
this.XR(e.Mp(s,"Component '"+n+"'"),f).aZG(o)
return o}return this.bPu(d,n,t,e,f)},
bPu(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.btB(d,e,f,g),j="Component '"+e,i=g.Mp(k,j+"'"),h=i.a83(f)
if(k!=null&&!J.eR(d,"@catalogId")&&h.k(0,m)){w=C.cw(h,x.N)
w.I(0,m)
h=w}v=i.aqL(f)
u=A.eHT(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.jg(J.iZ(t),new A.bwU())){w=C.n(u.a)
throw C.y(A.cU(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aN,n,"/"+w,n))}A.Vw(t)}o.XR(i,a0).aZG(o.bol(d,i,g,h))
j=x.N
w=C.dZ(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.K(j,x.X)
for(r=J.dw(d),r=r.gU(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.n(0,p,q.b)}o.bY2(j,e,i,i===g.b,new A.bwV(o,g),a0,"in component '"+e+"'")
return A.eHV(d,h,k,t,v,f)},
btB(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.df(d)
if(q.W(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cU("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aN,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a83(f).k(0,r)
if(v!==!0&&q.W(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cU("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aN,t,"/catalogId",t))
return w}return t},
bol(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.df(d)
v=w.W(d,n)&&w.W(d,o)}else v=!1
u=g.k(0,o)||v
w=C.K(x.N,x.X)
for(t=J.df(d),s=t.gc0(d),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.n(0,q,r.b)}if(v)w.n(0,n,t.h(d,n))
else if(e!==f.b)w.n(0,n,e.a)
return w},
aQ4(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.bwY(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.S(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eR(d,"@path"))A.eHR(d,p+" at "+l,l)
t=l.length===0?null:J.w(d,"@call")
if(typeof t=="string")this.bnm(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dw(d),w=w.gU(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a5(s,"~","~0")
s=v+C.a5(s,"/","~1")}else s=l
q.$2(r,s)}},
bY2(d,e,f,g,h,i,j){return this.aQ4(d,B.cAS,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bHn(d,e,f,g){var w,v,u
A:{w=d instanceof A.jm
if(w){v=f
u=B.WK}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.WJ===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
bnm(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.S(d),e=f.h(d,j)
if(f.W(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cU(f,i,h,B.aN,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.W(d,"args")){f=B.mK
break A}if(x.f.b(s)){f=J.cL(s,x.N,x.X)
break A}if(r)C.az(A.cU(g+" has null 'args', and 'args' must be an object.",i,h,B.aN,i,a8+"/args",i))
f=C.az(A.cU(g+" has non-object 'args'.",i,h,B.aN,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cU(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aN,i,a8,i))
if(D.b.S(a0,"@")){A.eHW(a0,f,d,g,a8)
if(a3)this.XR(a6,b1).aZH(d)
return}w=new A.bwL(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bh(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("o<io<1,jm>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.J)(a1),++o){n=a1[o]
if(n.y.W(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cU(m,i,h,C.a([A.NK("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.J)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a3(l)
if(k instanceof A.mc){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a2A.prototype={
a8M(d,e){return C.az(C.bU("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.bf9.prototype={}
A.Z2.prototype={
P(){return"NodeState."+this.b}}
A.jn.prototype={
b2G(d){var w
if(this.Q)return
w=this.r
if(!A.eYy(w.ct(),d))w.mq(0,d)},
m(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bQG(w[v])
u.z=null
u.x.x5(u.a)},
bQG(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a3(u)
v=C.al(u)
t=$.ecQ()
t.cv(D.PL,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aJ(){var w,v,u,t=this,s=t.f
if(s!==B.o2)return C.a6(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a6(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.ct()
if(v!=null)w.n(0,"metadata",v)
for(s=J.dw(t.r.ct()),s=s.gU(s);s.t();){u=s.gC(s)
w.n(0,u.a,A.dRe(u.b))}return w},
$inp:1}
A.c9D.prototype={
x5(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.I(o,x.kH)
D.c.a9(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.J)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a3(q)
u=C.al(q)
p=$.ecQ()
p.cv(D.PL,t,v,u)}}}}}
A.lo.prototype={
axa(d){return this.as===d?this.at:null},
gwP(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.LH(C.a(v.x.split("/"),w),new A.bh4(),new A.bh5())
s=$.evB()
r=s.b.test(t)?C.bb(t,null):null
if(r!=null)return r}return null},
aRu(d){var w,v,u=this.y
u=u!=null&&u.ad(0,B.bS)>=0
w=x.N
v=x.X
return u?C.a6(["@path",d],w,v):C.a6(["path",d],w,v)},
Wf(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ad(0,B.bS)>=0)w=typeof J.w(d,"@path")=="string"
else{w=J.S(d)
w=typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")}return w},
Wg(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ad(0,B.bS)>=0
v=J.S(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
TZ(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ad(0,B.bS)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.ag(d);w.t();)i.push(l.TZ(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.S(d)
if(typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")&&!w.W(d,"@path"))return l.aRu(C.bk(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.K(v,t)
for(w=w.gc0(d),w=w.gU(w);w.t();){r=w.gC(w)
q=r.a
p=J.fT(q)
if(!p.u(q,k))s.n(0,p.p(q),r.b)}w=C.K(v,t)
if(i.b(u))for(i=J.dw(u),i=i.gU(i);i.t();){v=i.gC(i)
w.n(0,J.a0(v.a),l.TZ(v.b))}s.n(0,k,w)
return s}if(typeof v=="string"){o=C.bk(w.h(d,"call"))
u=w.h(d,k)
n=w.h(d,j)
m=!D.b.S(o,"@")?l.as:null
w=x.N
v=x.X
t=C.K(w,v)
t.n(0,"@call",o)
if(n!=null)t.n(0,j,n)
else if(m!=null)t.n(0,j,m)
w=C.K(w,v)
if(i.b(u))for(i=J.dw(u),i=i.gU(i);i.t();){v=i.gC(i)
w.n(0,J.a0(v.a),l.TZ(v.b))}t.n(0,k,w)
return t}i=C.K(x.N,x.X)
for(w=w.gc0(d),w=w.gU(w);w.t();){v=w.gC(w)
i.n(0,J.a0(v.a),l.TZ(v.b))}return i},
ant(d){var w,v,u,t=null
for(w=J.ag(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.S(v,"@")&&!D.b.S(v,"@@")&&!B.I2.k(0,v)
else u=!1
if(u)throw C.y(A.cU(y.J+v+y.R+B.I2.a5(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aN,t,t,t))}},
AL(d){var w,v,u
if(D.b.S(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cS(w,"/"))u=D.b.a_(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a4E(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a4z()
return f?B.fp:k}w=l.y
if(w!=null&&w.ad(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eR(d,"@path")){w=l.AL(A.e45(A.td(d)).a)
l.Pl(w)
return l.a.fZ(0,w)}if(w&&J.eR(d,"@call")){v=l.amw(d)
if(v instanceof A.mE){l.al7(v)
return f?B.fp:k}u=A.XW(A.td(d))
if(l.ch&&!D.b.S(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.K(x.N,x.z)
for(w=u.b,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.a4E(r.b,t,!0))}if(A.zV(s,B.fp))return f?B.fp:k
if(A.zV(s,B.or))return f?B.or:k
q=l.btc(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.td(d)
w=J.df(p)
l.ant(w.gc2(p))
if(!l.qx(d,e))return d
q=C.K(x.N,x.z)
for(w=w.gc0(p),w=w.gU(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.S(n,"@@")?D.b.aC(n,1):n
q.n(0,m,l.a4E(o.b,t,f))}return q}}else{if(l.Wf(d)){w=l.AL(C.bk(J.w(x.f.a(d),"path")))
l.Pl(w)
return l.a.fZ(0,w)}if(l.Wg(d)){u=A.XW(A.td(x.f.a(d)))
s=C.K(x.N,x.z)
for(w=u.b,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.SS(r.b,t))}q=l.aDd(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.td(d)
if(!l.qx(d,e))return d
q=C.K(x.N,x.z)
for(w=J.dw(p),w=w.gU(w),t=e+1;w.t();){o=w.gC(w)
q.n(0,o.a,l.SS(o.b,t))}return q}}if(x.j.b(d)){if(!l.qx(d,e))return d
w=[]
for(t=J.ag(d),o=e+1;t.t();)w.push(l.a4E(t.gC(t),o,f))
return w}return d},
SS(d,e){return this.a4E(d,e,!1)},
qx(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.jg(d,new A.bgA(v,e))
if(x.f.b(d)){if(v.Wf(d)||v.Wg(d))return!0
w=v.y
if(w!=null&&w.ad(0,B.bS)>=0&&J.jg(J.iZ(d),new A.bgB()))return!0
return J.jg(J.hI(d),new A.bgC(v,e))}return!1},
Jz(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a4z()
w=f?B.fp:o
return A.rx(w,o,x.X)}w=p.y
if(w!=null&&w.ad(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eR(d,"@path"))return p.aQm(p.AL(A.e45(A.td(d)).a))
if(w&&J.eR(d,"@call")){v=p.amw(d)
w={}
w.a=null
if(v instanceof A.mE){w.a=v
return A.A3(new A.bgX(w,p,f),x.X)}return p.aKY(A.XW(A.td(d)),e,f,n)}if(w){u=A.td(d)
w=J.df(u)
p.ant(w.gc2(u))
if(!p.qx(d,e))return A.rx(d,o,x.X)
t=C.K(x.N,x.kr)
for(w=w.gc0(u),w=w.gU(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.S(q,"@@"))q=D.b.aC(q,1)
t.n(0,q,p.Jz(r.b,s,f,n))}return A.A3(new A.bgY(t),x.X)}}else{if(p.Wf(d))return p.aQm(p.AL(C.bk(J.w(x.f.a(d),"path"))))
if(p.Wg(d))return p.aKY(A.XW(A.td(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.td(d)
if(!p.qx(d,e))return A.rx(d,o,x.X)
w=C.K(x.N,x.kr)
for(t=J.dw(u),t=t.gU(t),s=e+1;t.t();){r=t.gC(t)
w.n(0,r.a,p.bPs(r.b,s,n))}return A.A3(new A.bgZ(w),x.X)}}if(x.j.b(d)){if(!p.qx(d,e))return A.rx(d,o,x.X)
w=C.a([],x.j4)
for(t=J.ag(d),s=e+1;t.t();)w.push(p.Jz(t.gC(t),s,f,n))
return A.A3(new A.bh_(w),x.X)}return A.rx(d,o,x.X)},
a4F(d,e){return this.Jz(d,e,!1,!1)},
bPr(d,e,f){return this.Jz(d,e,f,!1)},
bPs(d,e,f){return this.Jz(d,e,!1,f)},
aKY(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.K(x.N,x.kr)
for(w=d.b,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.n(0,r,this.Jz(q,t,u&&v.ad(0,B.bS)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.A3(new A.bgU(A.A3(new A.bgV(p,this,d,o,new A.bgW(p),f,g),w)),w)},
amw(d){var w=null,v=J.S(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ad(0,B.bS)>=0)||typeof u!="string"||!D.b.S(u,"@")||!v.W(d,"catalogId"))return w
return new A.mE(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
al7(d){this.d.$1(d)
return null},
ahm(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ad(0,B.bS)>=0&&J.xL(f,"@")&&!J.D(f,"@index")){o=A.jh("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aGx(d,e)
return m}catch(l){m=C.a3(l)
if(m instanceof A.HU){w=m
v=i.aLu(w,f)
if(v==null)throw l
if(a0)k=n&&o.ad(0,B.bS)>=0?i.r:h
else k=h
u=k
if(!A.e49(e)){if(u==null)throw l
A.efd(g,e)}t=A.e46(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aWI(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.efc(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aZ2?o.cx:e
q=i.bfy(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.efc(q,a1)
return o}else throw l}}catch(l){p=C.a3(l)
if(i.ch&&A.dYn(p))throw l
i.Jw(p,g)
o=a1?B.fp:h
return o}},
aDd(d,e){return this.ahm(d,e,!1,!1,null,null,null)},
btc(d,e,f){return this.ahm(d,e,!1,f,null,null,null)},
bTO(d,e){var w=new A.ctO(A.rx(null,null,x.X),A.rx(0,null,x.S))
d.d3(new A.bh2(w),new A.bh3(this,w,e),x.H)
return w},
a4z(){var w=null,v=new A.mE(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aQm(d){this.Pl(d)
return this.a.ci7(d,x.K)},
Pl(d){var w=this.e
if(w==null||this.a.aFR(A.bhb(d))||!this.f.E(0,d))return
w.$1(d)},
aGx(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ad(0,B.bS)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.az(A.jh("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwP(0)
if(v==null)C.az(A.cU("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aN,p,p,p))
return m?v:v+C.i1(w)}if(e.a>1000)throw C.y(A.jh("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ad(0,B.bS)>=0?d.d:p
if(u==null){if(l&&m.ad(0,B.bS)>=0&&q.as!=null){t=q.bZ_(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.axa(u)
if(s!=null){t=q.TU(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.TU(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aLu(d,e){var w=this.y
if(!(w!=null&&w.ad(0,B.bS)>=0)||D.b.S(e,"@"))return null
if(d.Q!==e)return null
return d.f},
Jw(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a2m
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mE(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.ic?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mE){u=d
break A}if(d instanceof A.Ao){u=d instanceof A.HU&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mE(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.ic){u=new A.mE(e,s,d.a,r,d,s,s)
break A}u=new A.mE(e,s,J.a0(d),r,d,s,s)
break A}this.d.$1(u)},
bfy(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aWI(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.e46(s,e,f)
q=new A.a1A(s,A.rx(null,null,x.X),A.rx(0,null,x.S))
m.d.n(0,r,q)
w=new A.Ps(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a3(p)
t=C.al(p)
m=C.zY(u,t)
o=new C.b1($.bc,x.ny)
o.nk(m)
v=o}v.d3(new A.bgw(n,q,r),new A.bgx(n,new A.bgy(n,r,q),q,d),x.H)
return q},
cgs(d){return A.A3(new A.bh7(this.bPr(d,0,!0)),x.i2)},
Cp(d,e,f,g){return this.bta(d,e,f,g)},
bt9(d,e,f){return this.Cp(d,e,null,f)},
bta(b6,b7,b8,b9){var w=0,v=C.m(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$Cp=C.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fp:null
if(b7>1000){q.a4z()
u=b3
w=1
break}a4=q.amw(b6)
if(a4 instanceof A.mE){q.al7(a4)
u=b3
w=1
break}p=A.XW(A.td(b6))
a5=p.b
a6=C.N(a5).i("by<1,2>")
a7=C.I(new C.by(a5,a6),a6.i("L.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.J)(a5),++a8){l=a5[a8]
J.bf(m,l.b)}a5=q.y
a5=a5!=null&&a5.ad(0,B.bS)>=0
k=q.alf(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$Cp)
case 10:w=8
break
case 9:c2=k
case 8:n=c2
t=2
w=6
break
case 4:t=3
b4=s.pop()
j=C.a3(b4)
q.Jw(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ad(0,B.bS)>=0)if(!J.jg(n,A.erR())){a6=b8==null?null:b8.ga6s()
a6=a6===!0}else a6=!0
else a6=!1
if(a6){u=b3
w=1
break}a6=C.K(x.N,x.z)
for(b0=0;b0<J.aq(o);++b0)a6.n(0,J.w(o,b0).a,J.w(n,b0))
i=a6
h=null
g=null
f=null
e=i
try{if(a5&&m.ad(0,B.bS)>=0&&D.b.S(p.a,"@")&&p.a!=="@index"){m=A.jh("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aGx(p,i)}catch(c0){a6=C.a3(c0)
if(a6 instanceof A.HU){d=a6
f=q.aLu(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ad(0,B.bS)>=0?q.r:null
g=b1
if(g==null)throw c0
A.efd(p.a,i)
m=d
b2=i
e=m instanceof A.aZ2?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a3(c0)
a1=C.al(c0)
q.Jw(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.Ps(p.a,e,p.c,f,!0)),$async$Cp)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$Cp)
case 21:h=c2
case 20:case 16:t=2
w=14
break
case 12:t=11
b5=s.pop()
a2=C.a3(b5)
a3=C.al(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.pI&&m.f===B.t9)){m=b8==null?null:b8.ga6s()
m=m===!0}else m=!0
if(m){u=B.fp
w=1
break}m=g!=null?a2:new A.a2m(a2,a3)
q.Jw(m,p.a)
u=B.fp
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
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cp,v)},
aKS(d,e,f,g){var w,v,u=this
if(e>1000){u.a4z()
return g?B.fp:null}w=u.y
if(w!=null&&w.ad(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eR(d,"@path")){w=u.AL(A.e45(A.td(d)).a)
u.Pl(w)
return u.a.fZ(0,w)}if(w&&J.eR(d,"@call"))return u.aKP(d,e,f,g)
if(w){v=A.td(d)
u.ant(J.iZ(v))
if(!u.qx(d,e))return d
return u.aKR(v,e,f,g,!0)}}else{if(u.Wf(d)){w=u.AL(C.bk(J.w(x.f.a(d),"path")))
u.Pl(w)
return u.a.fZ(0,w)}if(u.Wg(d))return u.bPd(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.td(d)
if(!u.qx(d,e))return d
return u.bPe(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qx(d,e))return d
return u.alf(d,e+1,f,g)}return d},
bPf(d,e,f){return this.aKS(d,e,null,f)},
aKP(d,e,f,g){var w=this.Cp(A.td(d),e,f,!0)
if(g)return w
return w.b9(new A.bgF(),x.X)},
bPd(d,e,f){return this.aKP(d,e,null,f)},
aKR(d,e,f,g,h){var w=J.df(d),v=new A.bgH(h,J.kw(w.gc2(d))),u=this.alf(J.kw(w.geN(d)),e+1,f,g)
return x.e7.b(u)?u.b9(v,x.P):v.$1(u)},
bPe(d,e,f,g){return this.aKR(d,e,null,f,g)},
alf(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.c1S(f),m=J.S(d),l=C.db(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.bgS(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga6s()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aKS(m.h(d,w),e,n,g)}catch(p){u=C.a3(p)
t=C.al(p)
n.b=!0
if(J.aq(k)===0)throw p
return C.eG(k,!1,r).b9(new A.bgO(u,t),x.W)}if(s.b(v)){o=w
J.bf(k,v.d3(new A.bgP(j,o),new A.bgQ(n),r))}else j.$2(w,v)}if(J.aq(k)===0)return l
return C.eG(k,!1,r).b9(new A.bgR(l),x.W)},
bPg(d,e,f,g){var w,v,u,t=[],s=new A.bgI(t,f),r=new A.bgL(this,d,e,f,new A.bgK(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.bgJ(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
aZO(){var w=this
return A.a8f(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
TU(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.axa(d):null
else w=e
return A.a8f(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bZ_(d){return this.TU(d,null)},
aYL(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a6(["event",C.a6(["name",d,"context",C.K(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bX(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.w(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aKQ(C.bX(s,v,u),e)
if(x.c4.b(q))return q.b9(new A.bh6(t),x.dZ)
if(q==null)return p
w=C.ci(t,v,u)
w.n(0,"event",q)
return w}if(t.W(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aKQ(t,e)}return p},
aKQ(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bX(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.ag(J.iZ(m));v.t();)w.push(J.a0(v.gC(v)))
u=w}else u=D.u
t=n.W(0,o)
s=new A.bgG(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.hI(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ad(0,B.bS)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.J)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bPg(w,0,l,v)
return x.e7.b(p)?p.b9(s,x.dZ):s.$1(p)}}
A.aTP.prototype={
p(d){return"<"+this.a+">"},
gbI(d){return this.a}}
A.a2m.prototype={$ibE:1}
A.c1S.prototype={
ga6s(){if(!this.b){var w=this.a
w=w==null?null:w.ga6s()
w=w===!0}else w=!0
return w}}
A.ctO.prototype={}
A.a1A.prototype={}
A.ahH.prototype={
aWI(d,e,f){var w
if(!A.e49(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.e46(d.a,w,f))},
b3d(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.I(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.I(0,d)
w.n(0,d,e)
for(v=new C.fi(w,w.r,w.e),u=0;v.t();)if(!v.d.e)++u
v=C.N(w).i("bz<1>")
v=C.I(new C.bz(w,v),v.i("L.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.J)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.I(0,q);--u}}}}
A.aZ2.prototype={}
A.DO.prototype={
P(){return"Behavior."+this.b}}
A.kJ.prototype={}
A.o9.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.o9&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aU(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aJ(){return C.a6(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.aBk.prototype={
wu(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.lk(0,w.gbIc())
w.aK6()},
bId(d){return this.aK6()},
aK6(){if(this.x)return
A.Dd(new A.boq(this))},
aCx(){var w,v=this.f,u=C.I(v,x.lD)
D.c.a9(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.J)(u),++w)u[w].$0()},
ahT(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.lk(0,new A.boU(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aKU(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.lZ&&c7.d)
else w=!1
if(w)return c7.a===B.lZ?B.atd:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ad(0,B.bS)>=0
t=w.a4F(c6,0)
if(x.f.b(c6))if(u)w=J.eR(c6,c1)
else{w=J.df(c6)
w=w.W(c6,c2)&&!w.W(c6,c3)}else w=!1
if(w)s=C.bk(J.w(c6,u?c1:c2))
else s=c0
w=new A.boI(b9,c7,s)
r=b9.ahT(t,new A.bot(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a5(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.kE.jF(p.b,c6))return p.a
v=new A.bou(b9,c6)
w.n(0,q,new C.aWX(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.S(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.An(w.gc2(c6),new A.bov())}else w=!1
if(w){w=C.bX(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.az(A.cU('ChildListTemplate "componentId" must be a String, got '+J.ba(o).p(0)+".",c0,c4,B.aN,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.az(A.cU('ChildListTemplate "path" must be a String, got '+J.ba(n).p(0)+".",c0,c4,B.aN,c0,c0,c0))
w=b9.a.c
v=new A.boD(b9,new A.beB(o,n))
r=b9.ahT(w.a4F(w.aRu(n),0),new A.bow(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.oL(c6,1e4)
v=w.$ti.i("ab<at.E,o9>")
w=C.I(new C.ab(w,new A.box(b9),v),v.i("at.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dB(c6,x.X):D.kT
l=C.a([],x.kc)
k=new A.bor(l)
j=new A.boF(b9,c8,k)
for(w=J.S(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.jg(J.iZ(a1),new A.boy())){a2=C.I(c8,d)
a2.push(D.m.p(a0))
a2=D.c.a5(a2,"/")
i.pT(A.Dv(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.ba(a1).p(0)+".","/"+a2,e))
continue}a2=J.df(a1)
a3=a2.W(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.df(a3)
if(!(a4.W(a3,c1)&&!a4.W(a3,"@call"))){a4=a4.W(a3,c2)&&!a4.W(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a0(a6).length!==0?J.a0(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wN)
a2=new A.boE(a9,a8)
b1=b9.ahT(h.cgs(a3),new A.boz(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.boA(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.K(w,x.z)
b3=c7.b
if(b3==null)b3=C.K(w,x.o)
for(v=J.dw(c6),v=v.gU(v);v.t();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.kJ(B.x8,c0,c0,!1,!1)
i=i.b
h=C.I(c8,w)
h.push(b4)
b6=b9.aKU(i,b5,h,!1,b2)
if(b5.a!==B.tP)b2.n(0,b4,b6)}for(w=new C.by(b3,C.N(b3).i("by<1,2>")).gU(0);w.t();){b7=w.d
if(b7.b.a===B.lZ&&!b2.W(0,b7.a))b2.n(0,b7.a,B.atd)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.kJ(B.x8,c0,c0,!1,!1)
w=J.eAH(c6)
return w.gc0(w).e1(0,new A.boB(b9,b8,c8,!1),x.X).bv(0)
case 4:return c6}},
aKT(d,e,f,g){return this.aKU(d,e,f,g,null)},
an7(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.e()
v=w.m0()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.mq(0,this.bnV(u,d,e))},
bnV(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bX(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.S(p)
if(s.b(m.h(p,n)))l=C.bX(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.it(r.a(m.h(p,n)),!0,q):C.K(w,v)
m.n(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eV(n,i,i)
m=J.S(p)
if(s.b(m.h(p,k)))l=C.bX(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.it(r.a(m.h(p,k)),!0,q):C.K(w,v)
m.n(p,k,l)
p=m.h(p,k)}}j=D.c.gam(e)
if(s.b(p))J.bv(p,j,f)
else if(t.b(p))J.bv(p,C.eV(j,i,i),f)
return u},
a4Z(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.vz(x.gF),g=f==null
h.v(0,g?C.as(x.K):f)
if(d==null||!h.E(0,d))return new A.kJ(B.x8,i,i,!1,!1)
w=j.d
w===$&&C.e()
v=w.lg(d)
if(w.abZ(v) instanceof A.wy)return new A.kJ(B.aHi,i,i,!1,!1)
if(D.c.aN(v,new A.boK(f)))return new A.kJ(B.x8,i,i,!1,!1)
h.v(0,v)
if(w.c9C(v))return new A.kJ(B.tP,i,i,!1,!1)
if(A.qJ(v,"/$defs/Action"))return new A.kJ(B.X5,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ad(0,B.bS)>=0
s=j.bo2(d)
if(A.qJ(v,"/$defs/DynamicBoolean"))return new A.kJ(B.lZ,i,i,!0,!1)
if(A.qJ(v,"/$defs/DynamicString")&&!D.c.aN(B.a7s,new A.boL(j,v))&&!D.c.aN(s,new A.boM(j,t)))return new A.kJ(B.lZ,i,i,!1,!0)
if(D.c.aN(B.a7s,new A.boN(j,v)))return new A.kJ(B.lZ,i,i,!1,j.bDr(d,e,f))
if(!g&&D.c.aN(v,A.f2G()))return new A.kJ(B.X5,i,i,!1,!1)
if(D.c.aN(s,new A.boO(j,t))){r=D.c.aN(s,new A.boP(j,t))
q=D.c.aN(s,new A.boQ(j,t))
p=D.c.aN(s,new A.boR(j,t))
o=D.c.aN(s,new A.boS(j,t))
g=r&&!q
return new A.kJ(B.lZ,i,i,g,!r&&p&&!o)}n=w.Ma(v)
if(D.c.aN(v,new A.boT())||n.a!==0){m=C.K(x.N,x.o)
for(g=new C.by(n,C.N(n).i("by<1,2>")).gU(0);g.t();){l=g.d
w=l.a
m.n(0,w,j.a4Z(l.b,w,h))}return new A.kJ(B.BH,m,i,!1,!1)}k=w.aa_(0,v)
if(k!=null)return new A.kJ(B.aHj,i,j.a4Z(k,i,h),!1,!1)
return new A.kJ(B.x8,i,i,!1,!1)},
bRn(d){return this.a4Z(d,null,null)},
bDr(d,e,f){var w,v,u,t,s,r,q,p,o=new C.vz(x.gF)
o.v(0,f==null?B.dTF:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.S(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.jg(r,new A.bop(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.e()
p=s.lg(C.a6(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
IA(d,e){var w,v,u,t,s=this.d
s===$&&C.e()
w=s.lg(d)
if(A.qJ(w,"/$defs/DataBinding")||A.qJ(w,"/$defs/FunctionCall"))return!0
v=s.Ma(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
bo2(d){var w=C.a([],x.d)
new A.boo(this,new C.vz(x.gF),w).$1(d)
return w},
bWF(d){var w,v,u=J.S(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bPA(d){var w,v,u,t,s=J.w(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.e()
v=x.N
u=w.lg(C.a6(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.S(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
T1(d){return this.bQI(d)},
bQI(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$T1=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.aZO().bt9(d,0,!1),$async$T1)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a3(h)
if(q instanceof A.pI&&q.f===B.t9){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.pI?q.e:null
l=r.a
k=l.a
j=q instanceof A.pI?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pT(A.Dv(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$T1)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$T1,v)},
bPm(d,e,f){var w=d.aYL(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.Wf(e))return d.aYL(d.SS(e,0),f)
return null},
m(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.uX(0)
v.r=null
v.aCx()}}
A.am3.prototype={}
A.ac0.prototype={
bbS(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.ZX(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.lk(0,new A.bzk(v))
v.y!==$&&C.bQ()
v.y=w
u=u.c.lk(0,new A.bzl(v))
v.z!==$&&C.bQ()
v.z=u
v.a4W(new A.bzm(v))},
a4W(d){var w=this
if(w.as)return;++w.CW
try{A.Dd(d)}finally{if(--w.CW===0&&w.at)w.m()}},
al6(d,e,f,g){var w
if(!this.cx.bu(0,new C.W(e,f),new A.bzi()).E(0,d))return
w=this.a
w.pT(A.Dv(d,null,null,g,null,w.a))},
bP_(d){var w
if(this.as)return
w=this.a
w.pT(A.eeX(w,d))},
bP1(d){if(this.as||!this.db.E(0,d))return
this.a.apt(new A.VL("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bP2(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pT(A.Dv("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
ahB(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bOd()
w.bUv()},
bOd(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("jn<1>")
for(;;){if(!(h.a!==0&&q.a<p&&!i.as&&!i.at))break
w=q.a
n=C.I(h,o)
v=n
u=!1
for(m=v,l=m.length,k=0;k<m.length;m.length===l||(0,C.J)(m),++k){t=m[k]
if(i.as||i.at)break
s=q.h(0,t)
if(s==null||t.Q){h.I(0,t)
u=!0
continue}j=q.a
if(j>=p)break
r=j
i.a3h(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bUv(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.Ic(new A.bzj(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bP2()},
a0n(d){var w,v,u,t=this.$ti.i("o<jn<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bs(u,C.N(u).i("bs<2>")))}return s},
m(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.Dd(new A.bzn(w))},
afB(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bHv(v.a.y,"/",B.dMn,null)
if(w.Q||!v.d.W(0,w))return
v.Q=v.d.h(0,w)
v.c.mq(0,w)},
bIa(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.afB()
w=r.w.I(0,s)
if(w!=null)for(t=w,t=t.gU(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a3h(u)}}finally{--r.ch
r.ahB()}},
bIb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cP(q,new A.bzg(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("jn<1>")
w=C.as(q)
v=!1
q=C.I(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.J)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.bf(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.mq(0,null)
j.PZ(t)
if(o.h(0,q.y)!=null)j.afB()}}for(q=w,q=C.cd(q,q.r,C.N(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a3h(r)}}finally{--j.ch
j.ahB()}},
aI5(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aKn(j.aJs(d,e,B.RX,a1),f,a1,g,B.zF)
if(g!=null){j.w.bu(0,d,new A.bz6(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.rH(h.c)}catch(p){i=C.a3(p)
if(i instanceof A.Ao){v=i
j.al6("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aKo(j.aky(d,e,B.RY,A.A3(new A.bz7(h),x.b),a1,i),h,f,a1,g,B.zF).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.al6("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aKo(j.aky(d,e,B.RY,A.A3(new A.bz8(h),x.b),a1,i),h,f,a1,g,B.zF).a}j.cx.I(0,new C.W(d,e))
n=w.cgu(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.bf9(i,h,A.f19(i,e,A.eDf(i),a0,j.gbOZ(),j.gbP0(),n))
n=A.ehZ(A.epo(d,e,a1),d,h.b,e,B.mK,o,B.o2,A.A3(new A.bz9(h),x.b),j.$ti.c)
n.y=t
s=j.akW(n,h,f,a0,a1,g,w.gask().aUi(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.aBk(i,n,C.a([],x.u),C.K(m,x.lQ))
k=i.a
i=i.b
w=k.rH(i.c)
k=w.gacQ()
l.d=A.eKm(n,w.gKF(),k)
i=A.eGf(l.bRn(n),w.aqL(i.b))
l.c!==$&&C.bQ()
l.c=i
m=A.rx(C.K(m,x.z),null,x.P)
l.e!==$&&C.bQ()
l.e=m
l.wu()
r=l}catch(p){j.PZ(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.m()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.e()
q=i.adM(new A.bza(j,s))}catch(p){r.m()
j.PZ(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.m()}else s.y=q
return s.a},
bHv(d,e,f,g){return this.aI5(d,e,f,g,null,1)},
bok(d){var w,v
try{w=this.a.rH(d.c).x.h(0,d.b)
return w}catch(v){if(C.a3(v) instanceof A.Ao)return null
else throw v}},
aky(d,e,f,g,h,i){return A.ehZ(A.epo(d,e,h),d,i,e,B.mK,null,f,g,this.$ti.c)},
aJs(d,e,f,g){return this.aky(d,e,f,null,g,"Placeholder")},
akW(d,e,f,g,h,i,j){var w=this,v=d.f===B.Hb?w.cx.h(0,new C.W(d.b,d.d)):null,u=w.$ti,t=new A.am3(d,f,h,i,j,e,g,v,C.K(x.U,u.i("jn<1>")),C.as(x.N),u.i("am3<1>"))
w.d.n(0,d,t)
w.e.n(0,f,d)
w.f.bu(0,d.b,new A.bzh(w)).E(0,d)
return t},
aKn(d,e,f,g,h){return this.akW(d,null,e,null,f,g,h)},
aKo(d,e,f,g,h,i){return this.akW(d,e,f,null,g,h,i)},
bnu(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.bDv(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.o2){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.a0n(e):B.ad2
r=new C.V(s,new A.bz_(g),C.a2(s).i("V<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jn<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.al6("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aKn(g.aJs(d,a0,B.Hb,a3),a1,a3,a2,B.zF)
return t.a}catch(n){u.kd(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bok(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.o2
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.RX))if(!t)if(l==null)if(j===B.RY){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.RX){g.w.bu(0,d,new A.bz0(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.a0n(e):B.ad2
r=new C.V(s,new A.bz1(g),C.a2(s).i("V<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jn<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aI5(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kd(v)
throw n}},
bDv(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
bo1(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.as(x.U)
if(a3===0)return a4
w=new A.bz4(C.K(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dw(a5.e),v=v.gU(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.wX){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aJ(q,a1,a1),p,u))return a4
continue}if(o instanceof A.wy){if(!s.b(p))continue
r=J.S(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.o9){if(w.$3(new C.aJ(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aJ(q,a1,a1),l,u))return a4}continue}r=o instanceof A.EJ
k=a1
j=a1
if(r){i=o.gc2(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.S(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aJ(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.N(k),f=new C.qC(k,k.r,g.i("qC<1>")),f.c=k.e,e=J.S(l),g=g.c;f.t();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aJ(q,m,d),a0,u))return a4}}}}return a4},
a3h(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bGt(d)}finally{--w.ch
w.ahB()}},
bGt(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.e()
c7=c7.ct()
w=c7}if(w==null)w=B.mK
c7=x.N
v=x.X
u=C.bX(w,c7,v)
t=C.as(c7)
s=c4.$ti
r=s.i("o<jn<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.bo1(c8,u)
o=C.K(c7,x.S)
for(n=c8.z,n=new C.by(n,C.N(n).i("by<1,2>")).gU(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.n(0,j,(k==null?0:k)+1)}else for(k=c4.a0n(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.J)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.K(x.U,s.i("jn<1>"))
s=x.S
e=C.K(c7,s)
c6.b=!1
d=new A.bzd(c6,c8,e)
a0=new A.bzf(c6,c4,C.K(x.ot,s),c8,f,q,e)
for(s=J.dw(c8.e),s=s.gU(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.wX){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aJ(a2,c5,c5),a3,m)
if(a5!=null)u.n(0,a2,a5)
else u.I(0,a2)}continue}if(a4 instanceof A.wy){if(!i.b(a3))continue
a1=J.S(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.o9){b0=a9.c
a5=a0.$4$index(new C.aJ(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aJ(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.n(0,a2,a7)
continue}a1=a4 instanceof A.EJ
b1=c5
if(a1){b2=a4.gc2(0)
b3=a4.b
b1=b3
b4=b2}else b4=c5
if(a1){if(!i.b(a3))continue
a1=J.S(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
b5=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aJ(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.N(b4),b6=new C.qC(b4,b4.r,b0.i("qC<1>")),b6.c=b4.e,b7=J.S(a9),b0=b0.c,a7=c5;b6.t();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bX(a9,c7,v)
a5=a0.$3(new C.aJ(a2,a8,b8),b9,m)
if(a5!=null)a7.n(0,b8,a5)
else a7.I(0,b8)}}b5.push(a7==null?a9:a7)}u.n(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kd(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.I(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.by(v,C.N(v).i("by<1,2>")).gU(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.o2)t.E(0,r.b)}for(v=C.cd(t,t.r,t.$ti.c),s=f.$ti.i("bs<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bs(f,s).aN(0,new A.bze(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.I(0,n)
if(c2.gae(c2))k.I(0,i)}m.I(0,i)}}c8.z=f
c3=n.r.ct()
c7=C.I(new C.bz(u,C.N(u).i("bz<1>")),c7)
v=c7.length
s=J.S(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.J)(c7),++h){a2=c7[h]
u.n(0,a2,A.e9p(s.h(c3,a2),u.h(0,a2)))}n.b2G(new C.mt(u,x.bj))
if(!n.Q)c4.bFV(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.J)(c0),++h)c4.PZ(c0[h])},
bFV(d){new A.bzc(this).$2(d,"")},
agV(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.I(0,d)
l.r.I(0,d)
l.x.I(0,d)
if(w==null)return
v=w.z
u=C.I(new C.bs(v,C.N(v).i("bs<2>")),l.$ti.i("jn<1>"))
w.z.a9(0)
v=w.y
if(v!=null)v.$0()
w.y=null
v=w.x
if(v!=null)v.m()
v=l.e
t=w.b
if(v.h(0,t)===d)v.I(0,t)
v=l.f
t=d.b
s=v.h(0,t)
r=s!=null
if(r){s.I(0,d)
if(s.gae(s))v.I(0,t)}for(v=w.Q,v=C.cd(v,v.r,C.N(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.I(0,d)
if(n.gae(n))q.I(0,o)}}if(e&&d.f===B.Hb)if(!(r&&s.aN(0,new A.bzb(l,d)))&&l.cx.h(0,new C.W(t,d.d))==w.w)l.cx.I(0,new C.W(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.J)(u),++m)l.agV(u[m],e)
d.m()},
PZ(d){return this.agV(d,!0)}}
A.lY.prototype={
ga1b(){return B.fch},
u(d,e){if(e==null)return!1
if(!(e instanceof A.lY))return!1
if(this.ga1b()!==e.ga1b())return!1
return A.e9A(this.a,e.a)},
gG(d){return C.aU(this.ga1b(),A.e9B(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a1y.prototype={
ga1b(){return B.fcv},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a1y))return!1
if(this.c!==e.c)return!1
return this.b6_(0,e)},
gG(d){return C.aU(A.lY.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.bkX.prototype={}
A.bJq.prototype={
c74(d){var w,v,u,t=d.b,s=t.a
if(!this.d.W(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.eKK(w.a)
if(u==null)u=B.atn
this.alA(s,A.pJ(v,u,null,null,w.aJ(),s,null))
return}this.bQD(s,t.b)},
VM(d,e,f){return this.c77(d,e,f)},
c77(d,e,f){var w=0,v=C.m(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$VM=C.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.alz(d,f,k),$async$VM)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a3(h)
if(m instanceof A.pI){q=m
i=new A.HV(j,null,new A.VI(q.f.c,q.a))}else{p=m
o=p instanceof A.ic?p.a:J.a0(p)
m=J.aq(o)===0?y.X:o
i=new A.HV(j,null,new A.VI("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aGY(i,d.a)
w=8
return C.b(r.a16(l),$async$VM)
case 8:u=l
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$VM,v)},
alz(d,e,f){return this.bto(d,e,f)},
bto(d,e,f){var w=0,v=C.m(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$alz=C.i(function(a0,a1){if(a0===1)return C.j(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.pJ("RpcHandler is disposed.",B.atm,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.pJ("Surface not found: "+q,B.kf,null,null,null,null,null))
s=null
try{s=A.XW(d.d)}catch(g){h=C.a3(g)
if(h instanceof A.ic){r=h
throw C.y(A.pJ(r.a,B.kf,null,null,null,null,null))}else throw g}n=s.a
m=t.bPj(s.d,n,e)
q=m.f.c
p=d.a
if(!A.HA(q,p)){h=q
throw C.y(A.pJ("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.kf,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.pJ("Function not found: "+n,B.kf,null,null,null,null,null))
t.aAw(l,n,f)
t.bnl(s.b,e,m,f)
h.a=h.b=null
q=t.bq9(e,m,p,f,new A.bJu(h))
k=A.a8f(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bJz(m,e),q.y,q.f).TU(m.a,A.WG(m))
j=t.bPi(s.b,k,new A.bJv(h),new A.bJw(h))
i=A.eey(m,l,j)
q=J.S(i)
if(q.gbE(i))throw C.y(A.pJ("Invalid function arguments for '"+n+"': "+q.e1(i,new A.bJx(),x.N).a5(0,"; "),B.kf,null,null,null,null,null))
h.a=h.b=null
u=t.a2A(d.c,l,j,k,new A.bJy(h))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$alz,v)},
aAw(d,e,f){var w=null,v=A.pJ("Function '"+e+y.Y,B.kf,w,w,w,w,w)
throw C.y(v)},
bnl(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.N(d).i("bs<2>")
o=C.I(new C.bs(d,o),o.i("L.E"))
w=C.a2(o).i("e0<1>")
o=new C.e0(o,w)
o=new C.b9(o,o.gD(0),w.i("b9<at.E>"))
w=w.i("at.E")
while(o.t()){v=o.d
p.push(new C.an4(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.bD1(t.b,e,f,g)
for(w=J.S(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.an4(o,w.h(s,r)))}if(u)throw C.y(A.pJ(y.o,B.zX,q,q,q,q,q))},
bD1(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kT
v=J.S(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.S(u,"@")){t=this.bPq(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.aAw(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kw(J.hI(r))
return r!=null?[r]:D.kT}return J.kw(v.geN(d))},
bPq(d,e,f){var w,v="catalogId",u=null,t=J.S(d),s=t.h(d,v)
if(t.W(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bPi(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.K(x.N,x.z)
for(p=new C.by(d,C.N(d).i("by<1,2>")).gU(0);p.t();){o=p.d
o.toString
v=o
J.bv(w,v.a,e.SS(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bG(t)?j:t
o=g.$0()!=null?B.kf:B.zX
o=A.pJ(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a3(m)
if(p instanceof A.pI)throw m
else{s=p
l=g.$0()
r=l==null?A.ebE(s):l
q=r instanceof A.ic?r.a:J.a0(r)
p=J.bG(q)?j:q
o=A.dYn(r)?B.kf:B.zX
throw C.y(A.pJ(p,o,r,k,k,k,k))}}},
a2A(d,e,f,g,h){return this.bDk(d,e,f,g,h)},
bDk(d,e,f,g,a0){var w=0,v=C.m(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a2A=C.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a8M(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a2A)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bG(p)?y.X:p
l=A.pJ(l,B.kf,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.HV(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a3(h)
if(l instanceof A.pI)throw h
else{o=l
j=a0.$0()
n=j==null?A.ebE(o):j
m=n instanceof A.ic?n.a:J.a0(n)
l=J.bG(m)?y.X:m
i=A.dYn(n)?B.kf:B.zX
throw C.y(A.pJ(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a2A,v)},
bPj(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.b9(t,t.gD(0),s.i("b9<b7.E>")),s=s.i("b7.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.pJ("Catalog not found: "+d,B.kf,q,q,q,q,q))}throw C.y(A.pJ("No catalog available for function resolution.",B.kf,q,q,q,q,q))},
bq9(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b7W(d.x)
return A.efb(w,new A.bJr(d),"/",new A.bJs(e,d),!1,h,v)}w=A.eff()
v=A.WG(e)
u=A.b7W(f)
if(u==null)u=B.bS
return A.efb(w,v,"/",new A.bJt(e),!1,h,u)},
a16(d){return this.bsn(d)},
bsn(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a16=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.dq(q,x.H),$async$a16)
case 7:t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a16,v)},
c0x(d){var w,v,u=null,t=this.d,s=C.I(new C.bz(t,C.N(t).i("bz<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.J)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.alA(w,new A.pI(B.t9,u,q,"CANCELLED",u,u,w))}},
fG(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.I(new C.bz(w,C.N(w).i("bz<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
s.alA(t,new A.pI(B.t9,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
m(){return this.fG(null)},
aLy(d,e,f,g){var w,v=this.d.I(0,d)
if(v==null)return
w=v.d
if(w!=null)w.V(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.j2(e,f)
else w.cV(0,g)},
alA(d,e){return this.aLy(d,e,null,null)},
bQD(d,e){return this.aLy(d,null,null,e)}}
A.uv.prototype={}
A.E3.prototype={}
A.Ts.prototype={
gbI(d){return this.b}}
A.cJv.prototype={
a6f(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.a6f(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cL(d,w,v)
t=C.K(w,v)
for(s=u.gc0(u),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.n(0,q,this.a6f(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bC6(p,e)
if(o==null)return t
w=C.K(w,v)
w.n(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bC6(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.cc(d,"#"),h=i<0,g=h?d:D.b.a_(d,0,i),f=h?"":D.b.aC(d,i+1),e=m.brR(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.kY(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a4Y(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.S(f,"/$defs/")){r=m.b
h=J.bG(r)
if(h)return l
q=new A.Ts(r,"commonTypes")
t=A.a4Y(r,f)}else q=e
h=!s.b(t)
if(h&&B.dUh.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.Ts(p,"fallbackCommonTypes")
t=A.a4Y(p,f)}if(!s.b(t))throw C.y(A.kY(k+d+"'",l,l,j,l,l))
o=m.bqy(w)
v.n(0,w,o)
h=m.d
h.n(0,o,l)
v=x.N
s=x.X
n=C.ci(J.cL(t,v,s),v,s)
n.I(0,"$id")
n.I(0,"$schema")
h.n(0,o,m.a6f(n,q))
return o},
brR(d,e){var w,v
if(d.length===0)return e
if(D.b.cS(d,"common_types.json")){w=this.b
v=J.bG(w)
return v?null:new A.Ts(w,"commonTypes")}if(D.b.cS(d,"catalog.json"))return new A.Ts(this.a,"catalog")
return null},
bqy(d){var w,v,u=C.U("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a5(d,u,"_")
u=this.d
if(!u.W(0,t))return t
for(w=2;;++w){v=t+w
if(!u.W(0,v))return v}}}
A.a1h.prototype={
p(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.Zh.prototype={
aZG(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.bB8(a6)
a5.toString
x.G.a(a5)
w=J.S(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.xG(v,!1))A.BP("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.BP(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.xG(t,!1))A.BP(a0,e,"Component type '"+t+d)
if(u){if(w.W(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.BP("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a83(t).k(0,a2)&&w.W(a5,a2)&&typeof w.h(a5,a2)!="string")A.BP("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a83(t):D.r
q=u&&f.a.aqL(t)
if(u){A.eIU(a5,r,v)
A.eIR(a5,r,v)}p=f.gbPx().h(0,t)
o=p==null
if(o&&!f.d.d)A.BP(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.W(a5,"@checks"))A.BP("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.r:A.eIW(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cFD
l=C.K(x.N,x.X)
for(j=w.gc0(a5),j=j.gU(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.n(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.TL(l,"",g,v,!0)
if(o){if(u)f.aQ5(a5,r,v,!0,g)
return}w=f.a
A.eio(A.aHp(A.eJ1(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.bnq(l,n,p,v,t)
if(u){for(w=new C.oE(A.auM(a5,J.w(A.eaj(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.xG(o,!1)){u=u.b
l=C.a5(u,"~","~0")
A.BP("/"+C.a5(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aQ5(a5,r,v,q,g)}},
bnq(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.iG(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dU6.k(0,u)&&!e.k(0,u)){t=C.a5(u,"~","~0")
A.BP("/"+C.a5(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gae(e)||J.D(J.w(f,"additionalProperties"),!0))return
for(w=new C.iG(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a5(u,"~","~0")
A.BP("/"+C.a5(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aQ5(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.asK],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dF6)
m.push(B.asM)
if(!e.k(0,"metadata"))m.push(B.dGL)
if(g)m.push(B.asL)
if(g&&!e.k(0,"checks"))m.push(B.dFv)
for(w=m.length,v=J.df(d),u=0;u<m.length;m.length===w||(0,C.J)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.W(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.TL(o,"/"+C.n(p),h,f,!0)
t=this.gbPy().h(0,r)
t.toString
n=C.n(p)
A.eio(A.aHp(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.eIZ(o,p,f)}},
chX(d,e,f,g){var w=A.bB8(e)
w.toString
return this.ag1(d,x.G.a(w),f,g,f!=null)},
aZH(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.S(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cU("A function call has no string '@call'.",u,t,B.aN,u,u,u))
this.a.y.h(0,r)
for(s=J.ag(s.gc2(d));s.t();){w=s.gC(s)
v=B.au8.k(0,w)
if(v)continue
throw C.y(A.cU("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.au8.a5(0,", ")+".",u,t,B.aN,u,u,u))}},
ag1(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbPz().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gbE(g))v.push(A.NK("unrecognized_function",w,g,r))
throw C.y(A.cU(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.WK
v=v===B.WJ}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gbE(g))v.push(A.NK("invalid_function_call",w,g,r))
throw C.y(A.cU(w,r,q,v,r,g,r))}u=A.aHp(o,e,!0)
v=J.S(u)
if(v.gbE(u)){t=A.ein(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cU(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.e1(u,new A.bB5(),x.N).a5(0,"; "),r,q,t,r,g,r))}},
chY(d){return},
bn5(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.S(e)
if(s.gD(e)>1000)throw C.y(A.cU("Function call '"+d+y.W,v,u,B.aN,v,f,v))
if(!this.e)return
if(!A.xG(d,!0))throw C.y(A.cU("Function name '"+d+t,v,u,B.aN,v,f,v))
for(s=J.ag(s.gc2(e));s.t();){w=s.gC(s)
if(!A.xG(w,!0))throw C.y(A.cU("Function argument '"+w+"' in function '"+d+t,v,u,B.aN,v,f+"/args/"+A.aEY(w),v))}},
TL(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.S(d),v=e+"/",u=0;u<w.gD(d);++u)j.TL(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cL(d,v,t)
r=j.e
if(r)for(q=J.ag(s.gc2(s));q.t();){p=q.gC(q)
o=$.ezF()
if(o.b.test(p)&&!B.I2.k(0,p))throw C.y(A.cU(y.J+p+y.R+B.I2.a5(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aN,i,e+"/"+A.aEY(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mK
break A}if(w.b(m)){w=J.cL(m,v,t)
break A}w=C.az(A.cU("Call to '"+n+"' passes 'args' that is not an object (got "+J.ba(m).p(0)+").",i,"VALIDATION_FAILED",B.aN,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.etc(l,j.a.a,f==null)
j.bn5(n,w,e)
for(v=w.gc0(w),v=v.gU(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a5(q,"~","~0")
j.TL(p,t+C.a5(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.S(n,"@"))j.ag1(n,w,g,e,h)}else j.ag1(n,w,g,e,h)
return}for(w=s.gc0(s),w=w.gU(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a5(t,"~","~0")
j.TL(r,v+C.a5(t,"/","~1"),f,g,h)}},
gbPx(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.K(x.N,p)
for(v=q.a.gcgv(),v=v.gc0(v),v=v.gU(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aEX(A.e0D(s.b,q.gald(),u,t))
s.toString
w.n(0,r,p.a(s))}q.r=w
p=w}return p},
gbPz(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.K(x.N,o)
for(v=p.a.y,v=v.gc0(v),v=v.gU(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.eIV(r)
r=A.aEX(A.e0D(r,p.gald(),u,t))
r.toString
w.n(0,q,o.a(r))}p.w=w
o=w}return o},
gbPy(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.K(x.N,p)
for(v=B.amc.gc0(B.amc),v=v.gU(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aEX(A.e0D(s.b,q.gald(),u,t))
s.toString
w.n(0,r,p.a(s))}q.x=w
p=w}return p},
gald(){var w,v=this,u=v.y
if(u===$){w=new A.bB9(v).$0()
v.y!==$&&C.aW()
v.y=w
u=w}return u}}
A.a5J.prototype={
J(){return new A.aLq()}}
A.aLq.prototype={
gbcs(){var w=this.e
w===$&&C.e()
return w},
awA(){var w=this,v=A.eIs(w.a.c,x.bL)
w.d=v
w.e=A.dZ4(v.c,new A.c1G(w),x.a7)},
a1(){this.a7()
this.awA()},
aI(d){var w,v=this
v.aS(d)
if(d.c!==v.a.c){v.awB()
w=v.d
w===$&&C.e()
w.m()
v.awA()}},
m(){this.awB()
var w=this.d
w===$&&C.e()
w.m()
this.Z()},
A(d){var w,v,u=null,t=this.d
t===$&&C.e()
w=t.c.ct()
t=this.a.c
v=w==null?new A.aYP(t,u):A.e5I(w,u,u)
return new A.afP(t,new A.a9j(u,new C.hh(v,new A.JM(t)),u),u)},
awB(){return this.gbcs().$0()}}
A.aYP.prototype={
A(d){A.eg2(d)
A.f8f(d,null,new A.avK(this.c.y,null))
return D.ba}}
A.b36.prototype={}
A.ak6.prototype={
J(){return new A.aR3(B.cAz,B.ad4,B.cAA)}}
A.aR3.prototype={
aGU(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.J)(w),++t)s.push(A.dZ4(w[t].r,new A.chE(this),u))
this.d=s},
aGV(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u)w[u].$0()},
a1(){this.a7()
this.aGU()},
aI(d){var w=this
w.aS(d)
if(!C.fD(d.f,w.a.f)){w.aGV()
w.aGU()}},
m(){this.aGV()
this.Z()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.J)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eH(t)
q=q.a
q=q==null?null:q.n8(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.az(C.p0("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.h){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.I(new C.ab(l,A.esW(),w),w.i("at.E"))
n.f=o
return C.d9(new A.chF(n,m===D.a9,l,o,D.c.aN(o,new A.chG()),k))}}
A.b3n.prototype={}
A.WN.prototype={
dM(d){return!1}}
A.abZ.prototype={}
A.k1.prototype={}
A.avK.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.avK&&e.a===this.a&&e.b==this.b},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a9j.prototype={
dM(d){return!1}}
A.Qm.prototype={
J(){return new A.aUr(C.a([],x.u))}}
A.aUr.prototype={
gbWL(){var w=this.d
w===$&&C.e()
return w},
aI6(){var w=this
w.d=A.dZ4(w.a.c.r,new A.cvJ(w),x.G)
w.aNH()},
aNH(){var w,v,u,t,s,r,q,p,o,n,m=this
m.an4()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.ct()
t=A.eqd(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.ag(J.hI(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.lY?o.a:o
if(w.b(n))r.push(A.dZ4(q.a4F(n,0),new A.cvI(m),p))}},
an4(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u)w[u].$0()
D.c.a9(w)},
a1(){this.a7()
this.aI6()},
aI(d){var w=this
w.aS(d)
if(d.c!==w.a.c){w.an4()
w.aOZ()
w.aI6()}},
m(){this.an4()
this.aOZ()
this.Z()},
A(d){var w=this.a,v=w.c
if(v.f!==B.o2){A.erk(d,v,w.d)
return D.ba}return A.eTS(d,v)},
aOZ(){return this.gbWL().$0()}}
A.aiO.prototype={
J(){return new A.aO0()}}
A.aO0.prototype={
m(){var w=this.d
if(w!=null)w.$0()
this.Z()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.el()
t.a=!0
u.d=A.efN(new A.c7S(t,u,v,w,d),null).$0()
return v.bp()}}
A.b3d.prototype={}
A.b3B.prototype={}
A.Ry.prototype={
Nt(){if(this.c==null)return
var w=$.eD
if(w.p4$===D.lH)w.p1$.push(new A.bPj(this))
else this.l(new A.bPk())}}
A.afP.prototype={
dM(d){return this.f!==d.f}}
A.pV.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.pV&&this.ad(0,e)===0},
gG(d){var w=this.gaKL()
return C.aU(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){var w=this.gaKL(),v=w.a,u=(v.a?v.na(0):v).p(0),t=w.b
if(t<=0)u+=D.b.aY("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aY("0",t-v)+u
else{v-=t
u=D.b.a_(u,0,v)+"."+D.b.aC(u,v)}}return this.a.a?"-"+u:u},
aJ(){return this.p(0)},
ad(d,e){var w=A.e4b(this,e)
return w.a.a.ad(0,w.b.a)},
ak(d,e){var w=A.e4b(this,e),v=w.a
return new A.pV(v.a.ak(0,w.b.a),v.b)},
an(d,e){return this.ak(0,new A.pV(e.a.na(0),e.b))},
aY(d,e){return new A.pV(this.a.aY(0,e.gcir()),D.m.ak(this.b,e.gcix()))},
FT(d){var w,v=this.a
if(v.gE5(0)<=53){w=this.b
if(w>=0&&w<=22)return v.FT(0)/B.a75[w]
if(w<0&&w>=-22)return v.FT(0)*B.a75[-w]}return C.dWp((v.gc9R()?D.m.p(v.aa(0)):v.p(0))+"e"+-this.b)},
gaKL(){var w,v=this,u=v.d
if(u===$){w=new A.bhq(v).$0()
v.d!==$&&C.aW()
v.d=w
u=w}return u},
$ifn:1}
A.afK.prototype={
P(){return"SubdomainType."+this.b}}
A.OY.prototype={
P(){return"EstadoOrbeVozEstudos."+this.b}}
A.aKb.prototype={
A(d){return new A.afG(this.c,this.d,this.e,16,AD.fQ,null,null,null)}}
A.aEm.prototype={
A(d){var w,v,u,t,s,r=null
switch(this.c.a){case 0:w=B.Se
break
case 1:w=B.Hn
break
case 2:w=B.Sf
break
case 3:w=B.Ho
break
default:w=r}v=C.K(x.jc,x.N)
for(u=B.amA.gc0(B.amA),u=u.gU(u);u.t();){t=u.gC(u)
switch(t.a.a){case 0:s=B.Se
break
case 1:s=B.Hn
break
case 2:s=B.Sf
break
case 3:s=B.Ho
break
default:s=r}v.n(0,s,t.b)}return new A.ahh(w,r,this.e,B.cHS,1,v,r)}}
A.tb.prototype={
aJ(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.J)(w),++s){r=w[s]
p.push(C.a6(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a6(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.LV.prototype={
J(){var w,v,u=x.oW,t=C.a([],u)
u=C.a([],u)
w=C.a([],x.kC)
v=Date.now()
return new A.aqf(E.Aq,t,u,w,""+v,new C.cq(D.aX,$.aA()),D.c.gN(B.a8m))},
ci1(){return A.f82().$0()},
cbC(){return A.f6_().$0()},
ap4(d,e,f,g,h,i){return F.etN().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
aoa(d,e){return A.etO().$2(d,e)}}
A.aqf.prototype={
gi8(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.H3?D.fY:w}return w},
gHa(){var w=this.e
return w===E.l2||w===E.j4||w===E.oe},
a1(){var w=this
w.a7()
$.aM.dF$.push(w)
w.a_Z()
$.aM.p1$.push(new A.dzD(w))},
ox(d){var w=this
if(d===D.BD||d===D.x5||d===D.ox){w.yt()
w.a1p()}else if(d===D.fs&&w.gi8()===B.iX)w.tx()},
m(){var w,v=this
v.dy=!0
$.aM.ke(v)
w=v.p2
if(w!=null)w.V(0)
w=v.at
if(w!=null)w.V(0)
w=v.cy
if(w!=null)w.V(0)
w=v.dx
if(w!=null)w.lx()
w=v.go
if(w!=null)w.m()
w=v.db
w.a4$=$.aA()
w.Y$=0
v.Z()},
a4a(d){var w,v=this
v.l(new A.dzi(v,d,Date.now()))
w=v.cy
if(w!=null)w.V(0)
v.cy=C.cD(B.b55,v.gbM5())},
a_Z(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$a_Z=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bj(),$async$a_Z)
case 7:q=e
p=C.bh(J.w(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.R.bx(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.ag(o);i.t();){m=i.gC(i)
l=A.eDu(m)
if(l!=null)J.bf(n,l)}J.ug(n,new A.dyF())
if(r.c!=null)r.l(new A.dyG(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a3(g)
j=C.al(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a_Z,v)},
Sa(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Sa=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.eW(new C.V(i,new A.dzd(),C.a2(i).i("V<1>")))
m=D.b.q((n==null?D.c.gN(i):n).b)
l=r.cx
k=m.length>60?D.b.a_(m,0,60):m
i=C.I(i,x.at)
i=C.a([new A.tb(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.V(l,new A.dze(r),C.a2(l).i("V<1>")))
r.CW=C.bV(i,0,C.cu(100,"count",x.S),x.dB).bv(0)
if(r.c!=null)r.l(new A.dzf())
t=4
w=7
return C.b(C.bj(),$async$Sa)
case 7:q=e
i=r.CW
l=C.a2(i).i("ab<1,X<c,@>>")
i=C.I(new C.ab(i,new A.dzg(),l),l.i("at.E"))
w=8
return C.b(q.aW("String","professor_conversas_v1",D.R.bn(i,null)),$async$Sa)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a3(h)
o=C.al(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Sa,v)},
bHM(){this.yt()
this.l(new A.dzc(this))},
bdg(d){this.yt()
this.l(new A.dy5(this,d))},
Qf(d){return this.btl(d)},
btl(d){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Qf=C.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.dyO(s,d))
u=3
w=6
return C.b(C.bj(),$async$Qf)
case 6:r=f
o=s.CW
n=C.a2(o).i("ab<1,X<c,@>>")
o=C.I(new C.ab(o,new A.dyP(),n),n.i("at.E"))
w=7
return C.b(r.aW("String","professor_conversas_v1",D.R.bn(o,null)),$async$Qf)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a3(l)
p=C.al(l)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Qf,v)},
aHT(d){var w,v,u=null,t=x.p,s=C.a([B.bbq],t)
if(d!=null)s.push(C.bd(u,u,u,u,B.bvr,u,u,d,u,u,u,"Fechar conversas",u))
s=C.F(s,D.i,u,D.d,D.e,0,u)
w=Q.dd(B.bvZ,B.feh,Z.ayF,new A.dza(this,d),C.c_(D.o,u,u,u,u,u,u,Av.kh,u,u,new C.bl(C.r(12),D.A),u,u,u))
v=this.CW.length
return C.v(u,C.cp(!0,C.x(C.a([new C.B(Ax.a1l,s,u),new C.B(D.e5,w,u),B.dmd,C.a1(v===0?B.dmW:C.jO(!0,u,u,new A.dzb(this,d),v,u,u,u,D.f4,u,u,D.B),1)],t),D.as,u,D.d,D.e,0,D.j),D.W,!0),D.h,u,u,B.aL2,u,u,B.fm0,u,u,u,u,288)},
bGK(){return this.aHT(null)},
be2(){var w=this.c
w.toString
AY.HG(D.C.j(0.5),!0,"Fechar conversas",w,new A.dya(this),new A.dyb(),D.cR,x.H)},
gbHw(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b5().b
q===$&&C.e()
q=q.gaO().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bN:p
q=J.w(v,"full_name")
if(q==null)q=J.w(v,"name")
u=D.b.q(C.n(q==null?"":q))
if(J.aq(u)!==0){q=D.c.gN(J.NJ(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.mb(t,"@")){q=D.c.gN(J.NJ(t,"@"))
return q}}catch(n){s=C.a3(n)
r=C.al(n)}return"aluno"},
bCA(d){var w=this,v=w.at
if(v!=null)v.V(0)
w.ax=D.m.K(d,30,300)
w.at=C.n6(D.fv,new A.dyX(w))},
a0S(d){return this.br0(d)},
aC8(){return this.a0S(!1)},
br0(d){var w=0,v=C.m(x.H),u,t=this
var $async$a0S=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.yt()
t.l(new A.dyJ(t))
t.a.c.$0()
case 1:return C.k(u,v)}})
return C.l($async$a0S,v)},
bgg(){var w,v=this,u=v.dx
if(u==null)return
H.pY()
w=!v.y
v.l(new A.dyk(v,w))
u.V9(w)},
Cl(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Cl=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AV.blS(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.Ok),$async$Cl)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.dyL(t,n))
w=4
return C.b(C.fO(Af.dg,null,x.H),$async$Cl)
case 4:if(t.c==null){w=1
break}t.l(new A.dyM(t))
s=n.gaU5()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gHa()?5:7
break
case 5:t.a4a(new F.l1("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aJR(D.fY,q),$async$Cl)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaU5()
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
return C.b(n.mY(),$async$Cl)
case 13:m.aTV(e,p)
case 12:case 10:t.a4a(new F.l1("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aTW(q)
case 6:case 1:return C.k(u,v)}})
return C.l($async$Cl,v)},
tx(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$tx=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.gi8()!==B.iX||r.id){w=1
break}t=4
w=7
return C.b(Y.dTx(),$async$tx)
case 7:q=e
if(J.bG(q))throw C.y(B.dAE)
p=J.avH(q,new A.dyc(),new A.dyd(q))
o=Y.eer(p,D.dOC,!1)
r.go=o
l=o
w=8
return C.b(l.CH(l.a.CW),$async$tx)
case 8:t=10
w=13
return C.b(o.b0x(),$async$tx)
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
break}r.l(new A.dye(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a3(i)
if(l instanceof C.Ww){n=l
if(r.c==null){w=1
break}r.l(new A.dyf(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dyg(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tx,v)},
a1p(){var w,v=this,u=v.p2
if(u!=null)u.V(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.m()},
a4b(d){var w=this,v=d===B.H3?D.fY:d
w.yt()
w.l(new A.dzy(w,v))
if(v===B.iX)w.tx()
else{w.a1p()
w.l(new A.dzz(w))
if(v===D.fY)w.Jm(D.fY)}},
yt(){var w,v,u=this,t=u.at
if(t!=null)t.V(0)
t=u.y=!1
w=u.p2
if(w!=null)w.V(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lx()
if(u.c!=null?!u.dy:t)u.l(new A.dyK(u))},
a4_(){var w=0,v=C.m(x.y),u,t=this,s
var $async$a4_=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.ci1(),$async$a4_)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dzh(t))
u=!1
w=1
break}if(s.b===!1){t.bdH()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a4_,v)},
tz(d,e,f){return this.bCu(d,e,f)},
Jm(d){return this.tz(d,null,null)},
aJR(d,e){return this.tz(d,e,null)},
bNa(d,e){return this.tz(d,null,e)},
bCu(a2,a3,a4){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$tz=C.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a4_(),$async$tz)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.dz_(a0,q))}if(a2===B.rY){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.aoa(a0.a,a0.b),$async$tz)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.dz0(a0,q))
case 5:q.l(new A.dz1(q))
C.wm()
t=8
i=a2===B.iX
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.tx(),$async$tz)
case 13:if(!q.id){o=q.r
o=F.bEq(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.cbC(),$async$tz)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbHw()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.ap4(n,new A.dz2(q),new A.dz3(q),new A.dz4(q),!i,p)
q.dx=m
w=15
return C.b(m.Ah(),$async$tz)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bCA(p.e)
q.l(new A.dz5(q))
if(i)q.bCz()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a3(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.tz?l.a:"Falha ao iniciar."
q.l(new A.dz6(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lx()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.dz7(q))
w=r.pop()
break
case 10:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tz,v)},
bCz(){var w=this,v=w.p2
if(v!=null)v.V(0)
C.cD(D.Dn,w.gbsK())
w.p2=C.n6(D.yd,new A.dyV(w))},
Cm(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$Cm=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.l2||k===E.j4)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.uQ(),$async$Cm)
case 7:p=e
w=8
return C.b(p.mY(),$async$Cm)
case 8:o=e
l.c6b(o)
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
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cm,v)},
akI(d){var w,v=this,u=D.b.q(d)
if(u.length===0)return
if(!v.gHa()){v.db.cm(0,D.bO)
if(v.gi8()===B.rY)v.Jm(B.rY)
else if(v.gi8()===B.iX)v.Jm(B.iX)
else v.aJR(D.fY,u)
return}w=v.dx
if(w!=null)w.aTW(u)
H.pY()
v.a4a(new F.l1("aluno",u,0))
v.db.cm(0,D.bO)},
GQ(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$GQ=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dI(D.K,null,new A.dyh(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$GQ)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.yt()
t.a1p()
t.l(new A.dyi(t,s))
t.bNa(B.rY,s)
case 1:return C.k(u,v)}})
return C.l($async$GQ,v)},
bdH(){var w=null,v=this.c
v.toString
C.dI(D.K,w,new A.dy8(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
ax5(){var w=null,v=this.c
v.toString
C.dI(D.K,w,new A.dyj(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.gi8()===B.H3?Ac.xO:D.C
return C.q6(D.ii,C.bD(v,u,w.gi8()===B.H3?w.bUK(d):w.bUM(d),v,v,v),v,v,new A.dzC(w),v,v,v,v,v)},
bUK(d){var w,v,u=this,t=null,s=x.l,r=C.ad(d,D.bw,s).w,q=C.ad(d,D.bw,s).w,p=C.cN(0,C.dY(y.G,D.v,t,t,D.f.j(0.75),D.Kv,new A.dzn(),!1,D.b5,D.b3,!1,t,t,A0.WN,t,t),t,0,0,0),o=x.V,n=C.b8(t,C.aP(C.v(t,t,D.h,t,t,new C.t(t,t,t,t,C.a([new C.bt(40,D.am,D.o.j(0.15),D.G,90)],o),t,D.af),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.C.j(0.5),l=x.p
m=C.aP(new C.b6(S.n8,C.F(C.a([u.bN6(new A.dzo(u,d),D.f.j(0.15),m,D.cP,"Voltar para a p\xe1gina anterior"),C.a1(C.x(C.a([C.F(C.a([B.epM,D.b_,C.v(t,t,D.h,t,t,D.i9,t,6,t,t,t,t,t,6)],l),D.i,t,D.aq,D.e,0,t),D.aO,C.d("Escolha como deseja aprender",t,t,t,t,t,C.ae(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.i,t,D.d,D.e,0,D.j),1),B.dWA],l),D.i,t,D.d,D.e,0,t),t),t,t,t)
s=Math.max(0,C.ad(d,D.X,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.r(12)
v=u.azZ(new A.dzp(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.EF,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.v(t,B.bzj,D.h,t,t,new C.t(w,t,C.ai(D.o.j(0.3),1),v,t,t,D.l),t,44,t,t,t,t,t,44),!0)
w=C.ai(D.o.j(0.8),2)
o=C.a([new C.bt(0,D.am,D.o.j(0.2),D.G,12)],o)
return new C.aK(D.Q,t,D.Y,D.t,C.a([p,B.dA4,n,C.cp(!1,C.x(C.a([new C.B(new C.P(16,r.r.b+14,16,8),m,t),C.a1(C.dp(C.aP(new C.b6(D.oD,C.x(C.a([new C.a9(t,s,t,t),v,D.z,u.azZ(new A.dzq(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fU,"Conversar com Professor","Modo Livre (Dialogar)",C.v(t,C.a7I(C.dY("assets/images/professor/lady-justice-avatar.webp",D.v,t,240,t,t,new A.dzr(),!1,D.b5,D.b3,!1,t,t,t,t,t),t),D.h,t,t,new C.t(D.C,t,w,t,o,t,D.af),t,48,t,t,B5.a1Q,t,t,48),!1),new C.B(new C.P(0,8,0,q.r.d+20),C.nM(B.bvR,t,B.epr,new A.dzs(u),C.hU(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.i,t,D.aq,D.e,0,D.j),t),t,t,t),t,D.E,t,D.ad,t,t,!1,D.B),1)],l),D.i,t,D.d,D.e,0,D.j),D.W,!1)],l),t)},
azZ(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.eaI,D.I,w,w),u=C.d(e,w,w,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.r(999),r=C.ai(D.o.j(0.4),1),q=x.p,p=new C.B(D.ad,C.x(C.a([i,D.a_,v,D.aa,new C.b6(B.aJw,u,w),D.z,C.v(w,C.F(C.a([C.am(f,D.o,w,w,w,12),D.b_,C.d(g,w,w,w,w,w,A6.AZ,w,w,w),D.bC,B.buk],q),D.i,w,D.d,D.F,0,w),D.h,w,w,new C.t(t,w,r,s,w,w,D.l),w,w,w,w,B.b6v,w,w,w)],q),D.i,w,D.d,D.e,0,D.j),w)
q=D.C.j(0.6)
s=C.r(16)
r=C.r(16)
if(j)v=C.cB(p,w,w,new A.ahZ(D.f.j(0.35),16,2,w),D.ay)
else{v=C.r(16)
v=C.v(w,p,D.h,w,w,new C.t(w,w,C.ai(D.f.j(0.2),1),v,w,w,D.l),w,w,w,w,w,w,w,w)}return C.b3(!1,D.H,!0,s,C.aG(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.T)},
Su(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.K:e
return C.b4(w,!0,w,C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,new C.a9(k,k,C.am(h,f,w,w,w,i),w),D.b8,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hz(0,new C.av(u,1,D.D,-1)),w,w,D.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w)},
bN7(d,e,f,g,h,i,j){return this.Su(d,e,f,g,h,20,i,j)},
a49(d,e,f,g,h){return this.Su(d,null,D.f,null,e,f,g,h)},
bN5(d,e,f){return this.Su(d,null,D.f,null,e,20,f,40)},
bN8(d,e,f,g,h,i,j){return this.Su(d,null,e,f,g,h,i,j)},
bN6(d,e,f,g,h){return this.Su(d,e,D.f,f,g,20,h,40)},
bUM(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ad(d,D.X,n).w.a.a
switch(p.gi8().a){case 3:w=B.cHo
break
case 2:w=B.cgh
break
default:w=B.cwq
break}v=C.cN(0,p.bvn(d),o,0,0,0)
u=p.bkN(d,m)
t=C.a1(p.bmT(d),1)
w=p.bhy(d,w)
n=C.ad(d,D.bw,n).w
s=p.gHa()?p.bQc():p.bQd(d)
r=x.p
s=C.a([v,B.dzY,C.cp(!1,C.x(C.a([u,t,w,C.aP(new C.b6(D.oE,new C.B(new C.P(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.i,o,D.d,D.e,0,D.j),D.W,!1)],r)
if(p.Q!=null)s.push(C.cN(0,new C.fr(D.C.j(0.55),!0,C.aP(C.x(C.a([D.u9,D.a8,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.h5,o,o,o)],r),D.i,o,D.d,D.F,0,D.j),o,o,o),o),o,0,0,0))
if(p.e===E.oe)s.push(B.dzW)
q=new C.aK(D.Q,o,D.Y,D.t,s,o)
if(m>=1024)return C.F(C.a([p.bGK(),C.a1(q,1)],r),D.i,o,D.d,D.e,0,o)
return q},
bvn(d){var w,v,u,t,s,r=this,q=null
if(r.gi8()===B.iX){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.l2||v===E.j4?D.cT:D.b3
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
u=C.a([new C.cM(v,D.v,D.t,new C.a9(s,u,new Y.a7g(w,q),q),q)],x.p)
v=r.p1
if(v!=null){t=v.a
v=v.b
u.push(C.b8(q,C.v(q,q,D.h,q,q,new C.t(q,q,C.ai(D.f.j(0.9),2),q,q,q,D.af),q,80,q,q,q,q,q,80),q,q,t-40,q,v-40,q))}return C.ca(q,new C.aK(D.Q,q,D.bK,D.t,u,q),D.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.dyR(r),new A.dyS(r,w),q,q,q,q,q,q,q,new A.dyT(r,d),q,q,q,q,q,q,q,q,!1,D.at)}return Aq.Ml}if(r.gi8()===D.fY)return new C.aK(D.Q,q,D.bK,D.t,C.a([B.b_g,C.dY(y.G,D.v,q,q,D.f.j(0.25),D.Kv,new A.dyU(),!1,D.b5,D.b3,!1,q,q,B.aCH,q,q),B.b2T,r.azo(D.o.j(0.1),384)],x.p),q)
return new C.aK(D.Q,q,D.bK,D.t,C.a([B.b2A,r.azo(D.o.j(0.1),384)],x.p),q)},
azo(d,e){var w=null
return C.b8(w,C.aP(C.v(w,w,D.h,w,w,new C.t(w,w,w,w,C.a([new C.bt(30,D.am,d,D.G,90)],x.V),w,D.af),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bVH(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ad(e,D.X,x.l).w.a
t.l(new A.dzu(t,d))
H.pY()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.YR(new C.q(u,v)).c4(new A.dzv())
s.YO(new C.q(u,v)).c4(new A.dzw())
C.cD(D.ig,new A.dzx(t))},
bkN(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ad(d,D.bw,x.l).w
if(o.gi8()===B.rY)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.gi8()===D.fY&&o.e===E.Aq)w="Di\xe1logo aberto com o professor"
else{v=B.d6s.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bN5(o.gbe1(),D.yL,"Conversas do Professor"),D.N],v))
u.push(new C.dV(new A.dyy(o),"Voltar",n))
u.push(D.ah)
t=D.f.j(0.15)
s=C.r(999)
if(o.gi8()===B.iX)r="C\xc2MERA"
else r=o.gi8()===D.fY?"CONVERSA":"LEIS"
u.push(C.a1(C.x(C.a([C.F(C.a([B.bdd,D.N,new C.bR(1,D.ap,C.v(n,C.d(r,n,1,D.x,n,n,C.ae(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.V,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.t(t,n,n,s,n,n,D.l),n,n,n,n,AA.f5,n,n,n),n)],v),D.i,n,D.d,D.e,0,n),C.d(w,n,1,D.x,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.j),1))
u.push(D.N)
u.push(o.a49(new A.dyz(o),D.cP,16,"Fechar Professor",36))
u=C.F(u,D.i,n,D.d,D.e,0,n)
s=C.a([o.akw(new A.dyA(o,d),!0,D.dX,"Cards IA")],v)
if(e>=1024)s.push(o.bMg(new A.dyB(o),Az.hA,"Nova janela"))
if(o.gi8()===B.rY)D.c.v(s,C.a([o.akw(new A.dyC(o),!0,D.c8,"Trocar")],v))
if(o.gi8()===B.iX&&o.k2){t=o.k1
r=t?B.bqi:B.brm
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.C:D.f
D.c.v(s,C.a([o.bN8(new A.dyD(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aK(D.Q,n,D.Y,D.h,C.a([o.a49(new A.dyE(o),D.bW,16,"Ver explica\xe7\xe3o gravada",36),C.b8(n,C.v(D.v,C.d(""+t.length,n,n,n,n,n,A0.awX,n,n,n),D.h,n,B.aJf,D.i9,n,16,n,n,D.cO,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gHa()){t=o.y
r=t?D.ds:D.nO
t=t?"Retomar conversa":"Pausar conversa"
t=o.a49(o.gbgf(),r,16,t,36)
r=D.f.j(0.15)
q=C.r(999)
p=o.ax
D.c.v(s,C.a([t,C.v(n,C.d(""+D.m.ai(p,60)+":"+D.b.aP(D.m.p(D.m.a2(p,60)),2,"0"),n,n,n,n,n,A4.lN,n,n,n),D.h,n,n,new C.t(r,n,n,q,n,n,D.l),n,n,n,n,D.nL,n,n,n)],v))}t=o.e
if(t===E.l2||t===E.j4)D.c.v(s,C.a([C.v(n,B.dQG,D.h,n,n,new C.t(D.fu,n,n,C.r(999),n,n,D.l),n,n,n,n,D.fS,n,n,n)],v))
return new C.B(new C.P(16,m.r.b+14,16,8),C.x(C.a([u,D.M,C.cH(D.aAq,s,D.b1,n,6,8)],v),D.as,n,D.d,D.e,0,D.j),n)},
akw(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.am(f,D.o,w,w,w,14)],t)
D.c.v(s,C.a([D.b_,C.d(g,w,w,w,w,w,C.ae(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,C.v(w,C.F(s,D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e5,w,w,w),D.bd,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lA(new C.av(u,1,D.D,-1)),w,w,D.T)},
bMg(d,e,f){return this.akw(d,!1,e,f)},
bmT(d){return C.d9(new A.dyI(this))},
bmR(d){var w,v,u,t,s,r=null
if(this.gHa())return D.ba
w=Math.min(384,C.ad(d,D.X,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.C.j(0.2)
t=C.r(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.dL(!0,new C.b6(new C.aE(0,w,0,1/0),C.cB(C.v(r,C.x(C.a([B.bxF,D.z,B.eig,D.aa,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.ae(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.i,r,D.d,D.F,0,D.j),D.h,r,r,new C.t(u,r,r,t,r,r,D.l),r,r,r,r,D.c7,r,r,r),r,r,new A.ahZ(v,24,2,r),D.ay),r),r)},
a1J(d,e,f,g){var w=null
return new C.B(D.bm,C.b4(w,!0,w,C.b3(!1,D.H,!0,w,C.aG(!1,C.r(16),!0,C.x(C.a([this.a49(g,e,19,f,44),D.cz,new C.a9(56,w,C.d(f,w,2,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,!0,w,w,w,w,new C.z(d,x.Z),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.K,0,w,w,w,w,w,D.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w),w)},
bmS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=C.ad(d,D.X,x.l).w.a.a
if(h>=640)w=350
else{v=D.k.K(h*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=j.ay
v=t.length
if(v>2)t=D.c.ft(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.hb.j(0.94)
r=C.r(14)
q=C.ai(K.jo,1)
u.push(C.v(i,C.d(j.gHa()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",i,i,i,i,i,B.e7N,D.I,i,i),D.h,i,i,new C.t(s,i,q,r,i,i,D.l),i,i,i,i,D.bc,i,i,i))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.J)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.hb.j(0.95):D.o.j(0.92)
n=new C.ao(14,14)
if(r){m=new C.av(K.jo,1,D.D,-1)
l=new C.br(m,m,m,m)}else l=i
k=o.b
if(r)r=new A.aKb(k,j.e===E.j4&&!j.y,B.awP,i)
else r=C.d(k,i,4,D.x,i,i,B.awP,D.I,i,i)
u.push(C.v(i,new X.jH(r,i),D.h,i,i,new C.t(q,i,l,new C.aD(n,n,n,n),i,i,D.l),i,i,i,D.bM,B2.ym,i,i,i))}u=C.x(u,D.as,i,D.d,D.F,0,D.j)
s=j.z
r=s?B.dkT:D.G
s=s?0:1
q=j.e
n=q===E.j4&&!j.y
s=AN.NU(C.qR(new C.Zr(n,q===E.l2&&!j.y,w,!0,B.fiW),D.ac,D.p5,s),D.ff,D.p5,r)
r=j.y?B.et8:j.bTW()
r=C.a([new C.b6(AM.tU,u,i),D.aa,s,B.erE,D.aa,r],v)
u=j.e
s=u===E.l2
if((s||u===E.j4)&&!j.y){if(u===E.j4)u=B.a2f
else if(s)u=B.a2d
else u=u===E.oe?B.a2e:B.a2c
D.c.v(r,C.a([D.M,C.F(C.a([new A.aEm(u,64,i),D.U,B.fvg],v),D.i,i,D.aq,D.e,0,i)],v))}u=j.as
if(u!=null)D.c.v(r,C.a([D.M,B3.beC(B.buu,G.hb,C.d(u,i,i,i,i,i,AE.tt,i,i,i),L.n7,i)],v))
r.push(D.a8)
r.push(C.cH(D.n1,C.a([j.a1J("professor-funcao-camera",B.EF,"C\xe2mera",new A.dyH(j)),j.a1J("professor-funcao-arquivo",Z.Em,"Imagem ou PDF",j.gbsH()),j.a1J("professor-funcao-leis",D.c8,"Leis",j.gax2()),j.a1J("professor-funcao-transcricao",D.bW,"Transcri\xe7\xe3o",j.gbeE())],v),D.b1,i,4,10))
return C.aP(new C.b6(D.BP,C.x(r,D.i,i,D.d,D.F,0,D.j),i),i,i,i)},
bTW(){var w,v=null
switch(this.e.a){case 3:w=C.F(C.a([V.Pp,D.b_,new C.bR(1,D.ap,C.d("Explicando em voz alta\u2026",v,1,D.x,v,v,D.lP.pM(D.o,D.q),v,v,v),v)],x.p),D.i,v,D.aq,D.F,0,v)
break
case 2:w=C.F(C.a([B.dd1,D.N,new C.bR(1,D.ap,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.x,v,v,D.lP.pM(A7.bF,D.q),v,v,v),v)],x.p),D.i,v,D.aq,D.F,0,v)
break
case 1:w=C.F(C.a([As.Il,D.b_,new C.bR(1,D.ap,C.d("Conectando com o professor\u2026",v,1,D.x,v,v,D.lP.ca(D.o),v,v,v),v)],x.p),D.i,v,D.aq,D.F,0,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,D.lP.ca(D.cb),D.I,v,v)
break}return w},
bhy(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m="Permitir microfone",l=o.gi8()===D.fY||o.ay.length===0?n:D.c.gam(o.ay),k=o.f
if(k==null)k=o.gi8()===B.iX?o.r:n
w=x.p
v=C.a([],w)
if(l!=null){u=l.a==="professor"
t=u?G.hb.j(0.95):D.o.j(0.9)
s=C.r(16)
r=u?C.ai(K.jo,1):n
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,n,n,n,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,10,n,n,D.V,n,n,!0,n,0.8,n,n,n,n,n,n),n,n,n)
p=l.b
D.c.v(v,C.a([C.v(n,C.dp(C.x(C.a([q,D.aO,new X.jH(C.d(p,n,n,n,n,n,C.ae(n,n,u?D.CW:D.f,n,n,n,n,n,n,n,n,13,n,n,D.q,n,1.5,!0,n,n,n,n,n,n,n,n),n,n,n),n)],w),D.n,n,D.d,D.e,0,D.j),n,D.E,n,n,n,n,!1,D.B),D.h,n,B.aJ9,new C.t(t,n,r,s,n,n,D.l),n,n,n,n,AU.jw,n,n,1/0),D.M],w))}if(k!=null){u=D.o.j(0.9)
t=C.r(16)
s=C.ai(D.f.j(0.2),1)
r=C.a([C.d(k,n,n,n,n,n,D.J1,n,n,n)],w)
q=o.f
p=!1
if(q!=null)if(o.dx==null)q=D.b.k(q,m)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.M,o.a_F(new A.dyo(o),D.f,D.f.j(0.2),W.v8,m)],w))
if(o.f===y.V&&o.dx!=null)D.c.v(r,C.a([D.M,o.a_F(new A.dyp(o),D.f,D.f.j(0.2),Ag.vc,"Ouvir a voz")],w))
if(o.r!=null&&o.f==null&&o.gi8()===B.iX)D.c.v(r,C.a([D.M,C.cH(D.aH,C.a([o.a_F(new A.dyq(o),D.f,D.f.j(0.2),A8.hf,"Tentar de novo"),o.a_F(new A.dyr(o),D.f,D.o,D.fU,"Conversar sem c\xe2mera")],w),D.b1,n,8,8)],w))
D.c.v(v,C.a([C.v(n,C.x(r,D.n,n,D.d,D.e,0,D.j),D.h,n,n,new C.t(u,n,s,t,n,n,D.l),n,n,n,n,Ad.ed,n,n,1/0),D.M],w))}if(o.gi8()===D.fY){u=G.hb.j(0.9)
t=C.r(999)
s=C.ai(K.jo,1)
r=o.db
D.c.v(v,C.a([C.v(n,C.F(C.a([C.a1(C.d5(n,D.u,!1,n,!0,D.t,n,C.d7(),r,n,n,n,n,n,2,B.bCd,D.E,!0,n,n,!0,n,!1,n,D.aT,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,o.gbNb(),n,!1,n,n,!1,n,!0,n,D.ao,n,n,n,n,n,n,n,n,n,n,n,D.AW,!0,D.ag,n,D.b0,n,D.IJ,n,n),1),new C.fe(r,new A.dys(o),n,n,x.iO)],w),D.i,n,D.d,D.e,0,n),D.h,n,n,new C.t(u,n,s,t,n,n,D.l),n,n,n,n,B.b6w,n,n,n),D.M],w))}v.push(new C.a9(n,34,A3.h2(!0,n,n,new A.dyt(o,e),4,n,n,n,n,D.a9,new A.dyu(),!1),n))
v.push(D.aa)
return C.aP(new C.b6(S.n8,new C.B(D.cg,C.x(v,D.i,n,D.d,D.F,0,D.j),n),n),n,n,n)},
a_F(d,e,f,g,h){var w=null
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,C.v(w,C.F(C.a([C.am(g,e,w,w,w,14),D.b_,new C.bR(1,D.ap,C.d(h,w,1,D.x,w,w,C.ae(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e5,w,w,w),D.bd,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.bd,w,w,D.T)},
bQc(){var w,v,u=this,t=null,s=u.w,r=s?W.v8:B.brL,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.hb.j(0.9):D.f
w=u.w
v=w?D.y2:D.f
w=w?D.f:D.cZ
q=u.bN7(new A.dzk(u),v,w,s,r,q,48)
r=C.c_(D.fu,t,t,t,t,D.f,t,t,t,t,new C.bl(C.r(999),D.A),t,t,M.Jc)
s=u.e===E.oe?B.atl:B.dPT
return C.F(C.a([q,D.U,C.a1(new C.a9(t,48,C.cK(s,t,new A.dzl(u),r),t),1)],x.p),D.i,t,D.d,D.e,0,t)},
bQd(d){var w,v,u=this,t=null,s=C.ad(d,D.X,x.l).w,r=u.e,q=r===E.wr||r===E.tj
r=u.x?t:new A.dzm(u)
s=s.a.a>=640
w=s?32:24
v=C.r(999)
w=C.c_(D.o,t,t,t,t,D.f,t,t,new C.P(w,0,w,0),t,new C.bl(v,D.A),t,t,C.ae(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.q,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.atl
else{if(q)s=A8.hf
else s=u.gi8()===D.fY?W.v8:D.dX
s=C.am(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.gi8()===D.fY?"Falar agora":"Me explique"
v=C.F(C.a([s,D.N,new C.bR(1,D.ap,C.d(v,t,1,D.x,t,t,t,t,t,t),t)],x.p),D.i,t,D.d,D.F,0,t)
s=v}return C.F(C.a([new C.bR(1,D.ap,new C.b6(B.aJq,new C.a9(1/0,48,C.cK(s,t,r,w),t),t),t)],x.p),D.i,t,D.aq,D.e,0,t)}}
A.ahZ.prototype={
ag(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.ar(),l=C.aC()
l.r=this.b.gB(0)
l.b=D.aB
w=l.c=this.d
v=x.eh
u=new C.bi(m.r,D.a7,null,null,C.a([],v))
m=w/2
t=this.c
u.H(new C.iN(C.d4(new C.ac(m,m,m+(e.a-w),m+(e.b-w)),new C.ao(t,t))))
for(m=C.oe(u),w=C.a([],x.ds),t=new C.of(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.az(C.jr('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.yb(t,r)
p=0
for(;;){t.hf()
o=w[r].b
o===$&&C.e()
if(!(p<o.a.length()))break
t.hf()
o=w[r].b
o===$&&C.e()
n=Math.min(p+7,o.a.length())
d.b0(new C.bi(s,m.b,null,new C.ct([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
bj(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a3f.prototype={
J(){return new A.aWd(null,null)}}
A.aWd.prototype={
gty(){var w,v=this,u=v.d
if(u===$){w=C.bH(null,D.fv,null,1,null,v)
v.d!==$&&C.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b5()
w=u.c
w.toString
if(C.ad(w,D.ak,x.l).w.ax){w=u.gty()
w.aR(0)
w.sB(0,1)}else{w=u.gty()
v=w.r
if(!(v!=null&&v.a!=null))w.uO(0,!0)}},
m(){this.gty().m()
this.b9V()},
A(d){var w=null,v=x.bA,u=this.gty(),t=this.a.c
return new C.dK(new C.b_(u,new C.aL(0.45,1,v),v.i("b_<bp.T>")),!1,C.v(w,w,D.h,w,w,AI.BS,w,t,w,w,w,w,w,t),w)}}
A.a32.prototype={
J(){return new A.aUE(null,null)}}
A.aUE.prototype={
gty(){var w,v=this,u=v.d
if(u===$){w=C.bH(null,Af.dg,null,1,null,v)
v.d!==$&&C.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b5()
w=u.c
w.toString
if(C.ad(w,D.ak,x.l).w.ax){w=u.gty()
w.aR(0)
w.sB(0,0.5)}else{w=u.gty()
v=w.r
if(!(v!=null&&v.a!=null))w.uO(0,!0)}},
m(){this.gty().m()
this.b9O()},
A(d){var w=this.a.c?B.c5U:B.cL6
return C.cS(this.gty(),new A.cw0(this,w),null,null)}}
A.Ur.prototype={
J(){return new A.aZu(new C.cq(D.aX,$.aA()))},
aoa(d,e){return this.e.$2(d,e)}}
A.aZu.prototype={
gCL(){var w=this.d
return w===$?this.d=this.a.c:w},
gSt(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.cq(new C.eu(w,D.dE,D.cu),$.aA())}return v},
a1(){this.a7()
this.D8()},
m(){var w=this.gSt(),v=$.aA()
w.a4$=v
w.Y$=0
w=this.f
w.a4$=v
w.Y$=0
this.Z()},
D8(){var w=0,v=C.m(x.H),u,t=this,s,r,q
var $async$D8=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cMH(t))
s=t.a
s.toString
w=3
return C.b(s.aoa(t.gCL(),D.b.q(t.gSt().a.a)),$async$D8)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cMI(t,r))
case 1:return C.k(u,v)}})
return C.l($async$D8,v)},
gbN9(){var w,v,u=D.b.q(this.f.a.a).toLowerCase()
if(u.length===0)return B.a8m
w=this.a.f
v=C.a2(w).i("V<1>")
v=C.k8(new C.V(w,new A.cMK(u),v),15,v.i("L.E"))
w=C.I(v,C.N(v).i("L.E"))
return w},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=x.l,a8=C.ad(b0,D.X,a7).w,a9=B.d0u.h(0,a5.gCL().a)
if(a9==null)a9=B.czH
w=C.ad(b0,D.X,a7).w
a8=a8.a.a>=640
v=a8?16:0
u=a8?16:0
t=a8?24:0
t=B6.eea(new C.ao(t,t),D.w6)
s=C.ai(K.jo,1)
r=a8?24:20
a8=a8?24:20
a7=C.ad(b0,D.bw,a7).w
q=D.o.j(0.2)
p=C.r(12)
o=x.p
p=C.F(C.a([C.v(a6,B.bwt,D.h,a6,a6,new C.t(q,a6,C.ai(D.o.j(0.3),1),p,a6,a6,D.l),a6,32,a6,a6,a6,a6,a6,32),D.ah,B.baZ,C.b3(!1,D.H,!0,a6,C.aG(!1,a6,!0,B.dX9,D.b8,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cMP(b0),a6,a6,a6,a6,a6,a6,a6),D.h,G.hb,0,a6,a6,B.aSp,a6,a6,D.T)],o),D.i,a6,D.d,D.e,0,a6)
q=C.F(C.a([B.bas,new C.bR(1,D.ap,C.d(a5.gCL().c+" \xb7 "+a5.gCL().b,a6,1,D.x,a6,a6,Ae.wB,D.tn,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6)
n=C.d5(a6,D.u,!1,a6,!0,D.t,a6,C.d7(),a5.f,a6,a6,a6,a6,a6,2,a5.bqw("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cW),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.fhs,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cMQ(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ao,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,D.l5,!0,D.ag,a6,D.b0,a6,a6,a6,a6)
m=C.a([],o)
for(l=a5.gbN9(),k=l.length,j=0;j<l.length;l.length===k||(0,C.J)(l),++j){i=l[j]
h=i.a
g=a5.d
if(g===$){g=a5.d=a5.a.c
f=g}else f=g
e=h===g.a?D.o:G.hb
d=h===f.a?D.o:K.jo
a0=C.a([],o)
g=a5.d
if(h===(g===$?a5.d=a5.a.c:g).a)D.c.v(a0,C.a([B.bu7,D.b_],o))
g=a5.d
if(g===$)g=a5.d=a5.a.c
h=h===g.a?D.f:D.jj
a0.push(C.d(i.c,a6,a6,a6,a6,a6,new C.u(!0,h,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6))
m.push(new C.fK(C.aG(!1,a6,!0,new C.B(D.fh,C.F(a0,D.i,a6,D.d,D.F,0,a6),a6),D.bd,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cMR(a5,i),a6,a6,a6,a6,a6,a6,a6),D.T,!1,0,e,a6,a6,a6,new C.lA(new C.av(d,1,D.D,-1)),!0,D.h,D.H,a6,a6))}m=C.cH(D.aH,m,D.b1,a6,6,6)
l=a5.gSt()
k=C.d5(a6,D.u,!1,a6,!0,D.t,a6,C.d7(),l,a6,a6,a6,a6,a6,2,a5.bqx(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.flA,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cMS(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ao,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,AG.dN,!0,D.ag,a6,D.b0,a6,a6,a6,a6)
h=C.a([],o)
for(e=a9.length,j=0;j<e;++j){a1=a9[j]
d=l.a.a===a1?D.o.j(0.2):G.hb
a0=new C.ao(8,8)
a2=l.a.a===a1?D.o.j(0.4):K.jo
a3=new C.ao(8,8)
a4=l.a
a4=a4.a===a1?D.o:D.cb
h.push(new C.fK(C.aG(!1,new C.aD(a3,a3,a3,a3),!0,new C.B(D.fS,C.d("Art. "+a1,a6,a6,a6,a6,a6,new C.u(!0,a4,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6),a6,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cMT(a5,a1),a6,a6,a6,a6,a6,a6,a6),D.T,!1,0,d,a6,a6,a6,new C.bl(new C.aD(a0,a0,a0,a0),new C.av(a2,1,D.D,-1)),!0,D.h,D.H,a6,a6))}q=C.a([q,D.M,n,D.M,m,B.b3V,B.eoa,D.M,k,D.M,B.ekK,D.aa,C.cH(D.aH,h,D.b1,a6,6,6)],o)
if(a5.r.length!==0||a5.w){n=G.hb.j(0.7)
m=C.r(16)
k=C.ai(K.jo,1)
h=C.a([C.F(C.a([B.bB_,D.b_,new C.bR(1,D.ap,C.d(a5.gCL().c+" \xb7 Artigo "+l.a.a,a6,1,D.x,a6,a6,B.efW,a6,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6),D.ai],o)
if(a5.w)h.push(B.dQ2)
else h.push(C.d('"'+a5.r+'"',a6,3,D.x,a6,a6,B.ecK,a6,a6,a6))
D.c.v(q,C.a([D.J,C.v(a6,C.x(h,D.n,a6,D.d,D.e,0,D.j),D.h,a6,a6,new C.t(n,a6,k,m,a6,a6,D.l),a6,a6,a6,a6,D.bb,a6,a6,1/0)],o))}q=C.dp(C.x(q,D.n,a6,D.d,D.e,0,D.j),a6,D.E,a6,a6,a6,a6,!1,D.B)
n=D.b.q(l.a.a).length===0?a6:new A.cMU(a5,b0)
m=C.c_(D.o,a6,a6,a6,a6,D.f,a6,a6,a6,a6,new C.bl(C.r(16),D.A),a6,a6,M.Jc)
l=D.b.q(l.a.a)
if(l.length===0)l="..."
return C.aP(new C.b6(new C.aE(0,576,0,w.a.b*0.9),C.v(a6,C.x(C.a([p,B.a0k,new C.bR(1,D.ap,q,a6),B.a0k,new C.a9(1/0,48,C.cK(C.F(C.a([V.a55,D.N,new C.bR(1,D.ap,C.d("Explicar Art. "+l+" da "+a5.gCL().c,a6,1,D.x,a6,a6,a6,a6,a6,a6),a6)],o),D.i,a6,D.d,D.F,0,a6),a6,n,m),a6)],o),D.i,a6,D.d,D.F,0,D.j),D.h,a6,a6,new C.t(T.qB,a6,s,t,a6,a6,D.l),a6,a6,a6,new C.P(v,16,u,0),new C.P(r,20,a8,20+a7.r.d),a6,a6,a6),a6),a6,a6,a6)},
aBZ(d,e,f,g){var w=null,v=f==null?w:C.am(f,B.oS,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.en(w,new C.cb(4,C.r(12),L.n7),w,new C.P(12,t,12,t),w,w,w,w,!0,new C.cb(4,C.r(12),L.n7),w,w,w,w,w,G.hb,!0,w,w,w,w,new C.cb(4,C.r(12),new C.av(D.o.j(0.6),1,D.D,-1)),w,w,w,w,w,w,w,w,B.e80,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.e4K,u,w,w,w,w,w,w,w,w,w)},
bqw(d,e){return this.aBZ(40,d,e,null)},
bqx(d,e,f){return this.aBZ(d,e,null,f)}}
A.a2v.prototype={
gaI7(){var w=new C.aN(Date.now(),0,!1),v=new A.cnA()
return"me-explique-"+C.cW(w)+"-"+C.n(v.$1(C.cO(w)))+"-"+C.n(v.$1(C.dk(w)))},
Pv(d,e,f,g){return this.boc(d,e,f,g)},
boc(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s,r,q,p
var $async$Pv=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.pY()
s=$.rY()
r=C.a([AR.T3(e,g,f)],x.gr)
w=6
return C.b(s.hE(0,AC.tJ(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$Pv)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a0(x.aU).f.aQ(B.dYz)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Pv,v)},
A(d){var w,v,u=this,t=null,s=C.aw(d),r=x.l,q=C.ad(d,D.X,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.F(C.a([C.a1(C.x(C.a([B.enU,C.d(""+o+" "+n,t,t,t,t,t,Au.mX,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1),C.b3(!1,D.H,!0,t,C.aG(!1,t,!0,B.dWN,D.b8,!0,t,t,t,t,t,t,t,t,t,t,t,new A.cnB(d),t,t,t,t,t,t,t),D.h,R.eD,0,t,t,D.b8,t,t,D.T)],m),D.i,t,D.d,D.e,0,t)
o=p.length
o=o===0?B.dnq:A3.h2(!0,t,t,new A.cnC(u),o,t,D.ad,t,t,D.B,new A.cnD(),!0)
r=C.ad(d,D.bw,r).w
w=p.length===0?t:new A.cnE(u,d)
w=C.a1(Q.dd(B.bAd,t,B.etR,w,C.c_(D.o,D.o.j(0.6),t,t,t,D.f,t,D.j1,t,t,new C.bl(C.r(999),D.A),t,t,M.Jc)),1)
v=p.length===0?t:new A.cnF(u,d)
v=Q.dd(B.bAK,t,B.emc,v,C.c_(R.eD,t,t,t,t,D.a5,t,D.hY,An.Ns,t,new C.bl(C.r(999),D.A),t,t,B1.iD))
return C.v(t,C.x(C.a([new C.B(D.fT,n,t),B.a0i,new C.bR(1,D.ap,o,t),B.a0i,new C.B(new C.P(16,12,16,12+r.r.d),C.F(C.a([w,D.N,v,D.N,C.b3(!1,D.H,!0,t,C.aG(!1,t,!0,B.dXt,D.b8,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.cnG(u,d),t,t,t,t,t,t,t),D.h,R.eD,0,t,t,D.b8,t,t,D.T)],m),D.i,t,D.d,D.e,0,t),t)],m),D.i,t,D.d,D.F,0,D.j),D.h,t,new C.aE(0,1/0,0,q.a.b*0.85),new C.t(s.fx,t,t,A1.i6,t,t,D.l),t,t,t,t,t,t,t,t)}}
A.asZ.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
A.at7.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
A.b4m.prototype={}
A.acj.prototype={
J(){return new A.amo(C.a([],x.gJ))}}
A.amo.prototype={
a1(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.aA()
p.w!==$&&C.bQ()
p.w=new C.cq(new C.eu(w,D.dE,D.cu),v)
u=$.ebM()
v=x.bL
w=A.eex(C.a([$.evl(),$.evn(),$.evk(),$.evo(),$.evm(),$.evj()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",AJ.rE,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bS,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.bQ()
p.d=w
v=A.ehK(o,C.a([w],x.k1),B.bS,o,o,!1,B.fdd,v)
p.e!==$&&C.bQ()
p.e=v
w=C.a([new A.Io(w)],x.fO)
t=A.f6y(w,new A.b7Y(C.a6([B.bS,new A.avM(C.a([n],x.s),B.cAv)],x.e,x.aj)))
w=new A.b7Q(w,B.Y0).bte(A.auK(t))
s=C.fX(t,x.e_)
r=C.fX(w,x.lj)
q=C.aIn(B.dUl,x.N)
A.f0m(t)
r=new A.b7Z(t,w,o,new A.bhN(q,!1,new A.bhQ(s,r,o)))
r.bbr(t,w,B.Y0,o)
p.f!==$&&C.bQ()
p.f=r
v.a.d.lk(0,new A.cBd(p))
v.a.e.lk(0,new A.cBe(p))
v.a.f.lk(0,p.gbgv())
r=p.a
w=r.c
v.aXV(A.f4H(r.d,w))
p.P5()},
m(){var w=this.w
w===$&&C.e()
w.a4$=$.aA()
w.Y$=0
w=this.e
w===$&&C.e()
w.ax=!0
w.a.m()
w.gacl().m()
this.Z()},
P5(){var w=0,v=C.m(x.H),u=this,t
var $async$P5=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.b6q(null),$async$P5)
case 2:t=e
if(u.c!=null)u.l(new A.cB_(u,t))
return C.k(null,v)}})
return C.l($async$P5,v)},
bgw(d){var w=J.eAQ(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cAZ(this,w))},
gayZ(){var w,v,u,t,s
this.a.toString
w=$.HM()
v=w.a
v=v.VL("firebase_ai_professor")
this.a.toString
u=$.e6k
w=w.a
t=w.r
s=this.z
return A.f_h(s,u,v,w.w,t)},
Cy(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Cy=C.i(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gayZ()
if(a3.length!==0){q.l(new A.cB2(q,a3))
w=1
break}q.a.toString
a4=$.HM().a
a5=J.xM(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.lg(null,null,!0,null,new A.cB3(q,a5,a6),a4,null,!0,x.y),$async$Cy)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cB4(q))
t=5
a7={}
a4=q.f
a4===$&&C.e()
a8=a4.f
p="Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Responda em portugu\xeas simples, com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos.\n"+(a8==null?a4.f=A.erc(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no m\xe1ximo 5 cards curtos. N\xe3o invente artigo, s\xfamula, banca, precedente ou n\xfamero de lei.\n"
a8=q.w
a8===$&&C.e()
o="Tema: "+D.b.q(a8.a.a)+"\nContexto da conversa: "+A.e91(q.a.d,900)
q.a.toString
n=q.gbvy()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$Cy)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a5g(),$async$Cy)
case 9:w=10
return C.b(q.P5(),$async$Cy)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fX(a8.c.a,x.e_)
C.aIn(a8.a,x.N)
a4.r!==$&&C.aW()
a9=a4.r=new A.bhP(b0)}l=a9.cdC(m,a4.bPt(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.J)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.Gv){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.xM(d).length!==0)J.bf(k,J.xM(d))
continue}a0=null
if(i instanceof A.a5E){if(e)b3=f
else{e=!0
b6=i.a
f=b6
b3=b6}b3=b0.b(b3)
if(b3){if(e)b7=f
else{e=!0
b6=i.a
f=b6
b7=b6}a0=b7}}else b3=!1
if(b3)for(b3=a0,b8=b3.length,b9=0;b9<b3.length;b3.length===b8||(0,C.J)(b3),++b9){a1=b3[b9]
c0=q.e
c0===$&&C.e()
c1=C.it([a1],!1,b1)
c1.$flags=3
c0.aXV(new A.a5R(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cB5(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a3(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cB6(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cB7(q))
w=r.pop()
break
case 7:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cy,v)},
Ik(d,e){return this.bvz(d,e)},
bvz(d,e){var w=0,v=C.m(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Ik=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:j=D.b.q($.HM().a.r)
i=$.oZ
h=(i==null?$.oZ=$.HK():i).tT("[DEFAULT]")
i=$.HJ()
C.iW(h,i,!0)
w=3
return C.b(A.egd(new C.uF(h)).gahC().zE(B.aNz,B.aNB,null,B.aP_),$async$Ik)
case 3:t=$.oZ
h=(t==null?$.oZ=$.HK():t).tT("[DEFAULT]")
C.iW(h,i,!0)
w=4
return C.b(A.egd(new C.uF(h)).Yl(),$async$Ik)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aX("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.eFA(!0)
t=x.ce
r=C.a([A.elm(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.azb()
n=A.ePQ(j)
m=q.a.b
l=Ap.dJT("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.eBY(i.d,i.e,q,i.r)
q=C.avi()
if(q==null)q=new C.AB(C.a([],x.kG))
t=C.a([new A.y3("user",C.a([A.elm(e)],t))],x.od)
t=o.b_V(t,n,p,new A.bon(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.y3("system",r))
w=5
return C.b(new A.br2(m.a,q,i).Wu(new A.cpf(l,n).cgW(B.dZX),t).b9(o.gcdx(),x.io).aH(0,B0.a0u),$async$Ik)
case 5:o=g.gd8(0)
k=o==null?null:D.b.q(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aX("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Ik,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gayZ(),k=x.p,j=C.F(C.a([B.bwz,D.N,B.bb1,C.bd(m,m,m,m,AH.eK,m,m,new A.cB8(d),m,m,m,"Fechar cards",m)],k),D.i,m,D.d,D.e,0,m),i=n.w
i===$&&C.e()
i=C.d5(m,D.u,!1,m,!0,D.t,m,C.d7(),i,m,m,m,m,m,2,B.bCo,D.E,!0,m,m,!0,m,!1,m,D.aT,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.ao,m,m,m,m,m,m,m,m,m,m,m,D.bu,!0,D.ag,m,D.b0,m,m,m,m)
w=n.y
v=w?m:n.gbvw()
u=w?B.dWS:B.bAn
v=Q.dd(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.ecB,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e8I,m,m,m)
t=C.aw(d).c3S(D.dn,B.aQ5,C.aw(d).ok.c_x(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.J)(r),++p){o=r[p]
s.push(new A.a5J(o,new A.JM(o)))}return C.b3(!1,D.H,!0,m,C.cp(!0,C.dp(C.x(C.a([j,D.ai,B.epY,D.z,i,D.a_,v,D.M,w,D.M,u,D.a8,new C.Gw(t,C.x(s,D.as,m,D.d,D.e,0,D.j),m)],k),D.as,m,D.d,D.e,0,D.j),m,D.E,m,B.b6W,m,m,!1,D.B),D.W,!1),D.h,D.L,0,m,m,m,m,m,D.T)}}
A.aHS.prototype={}
A.XX.prototype={
gd8(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.ad6){t=u.a
s=u.b
r=t!=null?" due to "+t.p(0):""
q=s!=null?": "+s:""
C.az(A.e4J("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a2L!==r)r=B.a2M===o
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
q=i!=null&&D.b.gbE(i)?": "+i:""
q=C.az(A.e4J("Candidate was blocked due to "+r+q))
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
if(g instanceof A.vo){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aN(a0,new A.bok())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eT(new C.V(new C.ed(a0,v),new A.bol(),v.i("V<L.E>")),new A.bom(),v.i("eT<L.E,c>")).hy(0)
break A}if(p)break A
v=r}return v}}
A.ad6.prototype={}
A.c0c.prototype={}
A.Ok.prototype={}
A.bLF.prototype={}
A.Y0.prototype={}
A.PA.prototype={}
A.bq0.prototype={}
A.SV.prototype={
P(){return"UrlRetrievalStatus."+this.b},
aJ(){return this.c}}
A.a1g.prototype={}
A.c07.prototype={}
A.Rg.prototype={}
A.Id.prototype={
P(){return"BlockReason."+this.b},
aJ(){return this.c},
p(d){return this.b}}
A.yj.prototype={
P(){return"HarmCategory."+this.b},
p(d){return this.b},
aJ(){return this.c}}
A.PB.prototype={
P(){return"HarmProbability."+this.b},
aJ(){return this.c},
p(d){return this.b}}
A.axO.prototype={}
A.WQ.prototype={}
A.lS.prototype={
P(){return"FinishReason."+this.b},
aJ(){return this.c},
p(d){return this.b}}
A.Qg.prototype={}
A.Iw.prototype={
P(){return"ContentModality."+this.b},
p(d){return this.b},
aJ(){return this.c}}
A.Qb.prototype={
P(){return"MediaResolution."+this.b},
aJ(){return this.c}}
A.awU.prototype={
aJ(){var w=C.K(x.N,x.X)
w.n(0,"maxOutputTokens",this.b)
w.n(0,"temperature",this.c)
return w}}
A.bon.prototype={
aJ(){var w=C.ci(this.b4n(),x.N,x.X)
return w}}
A.ay9.prototype={
P(){return"CodeLanguage."+this.b},
aJ(){return this.c}}
A.Z6.prototype={
P(){return"Outcome."+this.b},
aJ(){return this.c}}
A.bTq.prototype={
P(){return"Task."+this.b}}
A.e75.prototype={}
A.cpf.prototype={
cgW(d){var w=this.a,v=w.gnU(),u=this.b
return w.ass(0,C.e4X(v,C.a([u.b,u.a+":"+d.b],x.s),C.a2(v).c))}}
A.bbA.prototype={}
A.bby.prototype={}
A.e54.prototype={}
A.br2.prototype={
a2l(){var w=0,v=C.m(x.R),u,t=this,s,r,q
var $async$a2l=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.K(r,r)
r.n(0,"x-goog-api-key",t.a)
r.n(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.n(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.dq(s,x.R),$async$a2l)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a2l,v)},
Wu(d,e){return this.caP(d,e)},
caP(d,e){var w=0,v=C.m(x.G),u,t=this,s,r,q,p
var $async$Wu=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a2l(),$async$Wu)
case 3:s=g
r=$.eAb()
w=4
return C.b(t.b.qR("POST",d,s,r.gk7().bL(e),null),$async$Wu)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.e4J("Server Error ["+p+"]: "+q.gwm(0)))
p=q.w
p=r.gow().bL(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Wu,v)}}
A.y3.prototype={
aJ(){var w,v,u=C.K(x.N,x.X),t=this.a
if(t!=null)u.n(0,"role",t==="function"?"user":t)
w=this.b
v=C.a2(w).i("ab<1,T>")
w=C.I(new C.ab(w,new A.bfJ(),v),v.i("at.E"))
u.n(0,"parts",w)
return u}}
A.nE.prototype={
aJ(){var w,v=C.K(x.N,x.K),u=this.a
if(u!=null)v.n(0,"thought",u)
w=this.b
if(w!=null)v.n(0,"thoughtSignature",w)
return v}}
A.SS.prototype={
aJ(){var w=C.ci(x.G.a(this.BC()),x.N,x.X)
w.v(0,this.c)
return w}}
A.vo.prototype={
aJ(){var w,v=C.ci(x.G.a(this.BC()),x.N,x.X)
v.n(0,"text",this.c)
w=this.d
if(w!=null)v.n(0,"speechMetadata",w.aJ())
return v}}
A.aCp.prototype={
aJ(){var w,v=this,u=x.N,t=x.X,s=C.ci(x.G.a(v.BC()),u,t)
t=C.K(u,t)
t.n(0,"data",D.lY.gk7().bL(v.d))
t.n(0,"mimeType",v.c)
w=v.e
if(w!=null)t.n(0,"willContinue",w)
s.n(0,"inlineData",t)
t=v.f
if(t!=null)s.n(0,"mediaResolution",C.a6(["level",t.c],u,u))
return s}}
A.aBf.prototype={
aJ(){var w=this,v=x.N,u=x.X,t=C.ci(x.G.a(w.BC()),v,u)
u=C.K(v,u)
u.n(0,"name",w.c)
u.n(0,"args",w.d)
v=w.e
if(v!=null)u.n(0,"id",v)
t.n(0,"functionCall",u)
return t},
gbI(d){return this.c}}
A.aAm.prototype={
aJ(){var w,v=this,u=x.N,t=C.ci(x.G.a(v.BC()),u,x.X)
t.n(0,"file_data",C.a6(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.n(0,"mediaResolution",C.a6(["level",w.c],u,u))
return t}}
A.aA7.prototype={
aJ(){var w=x.N,v=C.ci(x.G.a(this.BC()),w,x.X)
v.n(0,"executableCode",C.a6(["language",this.c.c,"code",this.d],w,w))
return v}}
A.ay8.prototype={
aJ(){var w=x.N,v=C.ci(x.G.a(this.BC()),w,x.X)
v.n(0,"codeExecutionResult",C.a6(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.azb.prototype={
cdy(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.S(d)
v=w.h(d,l)
if(v==null)w=w.W(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.w(d,l)
throw C.y(A.f5m(u==null?C.UZ(u):u))}A:{g=!1
if(h){w=J.S(d)
t=w.h(d,k)
if(t==null)w=w.W(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.w(d,k)
g=J.bI(x.W.a(g),A.eZM(),x.ho)
g=C.I(g,g.$ti.i("at.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.S(d)
r=s.h(d,j)
if(r==null)s=s.W(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.w(d,j)
w=A.eXF(q==null?C.UZ(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.S(d)
o=p.h(d,i)
if(o==null)p=p.W(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.w(d,i)
A.f5q(n==null?C.UZ(n):n)
break C}break C}return new A.XX(g,w)},
b_V(d,e,f,g,h,i,j){var w,v=C.K(x.N,x.X)
v.n(0,"model",e.b+"/"+e.a)
w=C.a2(d).i("ab<1,X<c,T?>>")
w=C.I(new C.ab(d,new A.bhJ(),w),w.i("at.E"))
v.n(0,"contents",w)
v.n(0,"generationConfig",g.aJ())
v.n(0,"systemInstruction",j.aJ())
return v}}
A.aAv.prototype={
p(d){return"FirebaseAIException: "+this.a},
$ibE:1}
A.aCy.prototype={
p(d){return this.a},
$ibE:1}
A.aKE.prototype={$ibE:1}
A.aIg.prototype={
p(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a5(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibE:1}
A.aFX.prototype={
p(d){return this.a},
$ibE:1}
A.aIf.prototype={
p(d){return this.a},
$ibE:1}
A.aAw.prototype={
p(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibE:1}
A.aAu.prototype={}
A.bPW.prototype={
aJ(){var w,v=C.K(x.N,x.X),u=this.a
if(u!=null)v.n(0,"speaker",u)
w=this.b
if(w!=null)v.n(0,"style",w)
return v}}
A.IT.prototype={
gahC(){var w,v=this.d
if(v==null){v=$.e4M
if(v==null){v=$.b7l()
w=new A.Qd(new A.aAy(""),null)
$.ma().n(0,w,v)
$.e4M=w
v=w}v=this.d=v.Vd(this.c).auK()}return v},
a1z(){var w=0,v=C.m(x.H),u=this,t,s
var $async$a1z=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:$.egc.I(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.m()
w=2
return C.b(x.B.b(s)?s:C.dq(s,x.H),$async$a1z)
case 2:return C.k(null,v)}})
return C.l($async$a1z,v)},
Yl(){var w=0,v=C.m(x.x),u,t=this,s
var $async$Yl=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.gahC()
u=s.xG(!1)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yl,v)}}
A.b8z.prototype={}
A.b8E.prototype={}
A.b92.prototype={}
A.b93.prototype={}
A.a4l.prototype={
ad2(){var w=0,v=C.m(x.j6),u=this,t
var $async$ad2=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:t=u.a
$.e5A.h(0,t)
t=C.aX("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.k(null,v)}})
return C.l($async$ad2,v)}}
A.Qd.prototype={
bbO(d){var w=d.a.a
A.ega($.ehQ.bu(0,w,new A.bxj(d)),w)
$.e5z.n(0,w,new C.fa(null,null,x.og))
w=this.a4q(d)
this.c!==$&&C.bQ()
this.c=w},
a4q(d){return this.bOw(d)},
bOw(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a4q=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.ac_(d.a.a),$async$a4q)
case 7:q=f
if(r.e){w=1
break}p=new C.IL(q)
r.d=A.eFf(p,A.f1O()).cZ(new A.bxi(r,d))
t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a4q,v)},
Vd(d){return $.ehP.bu(0,d.a.a,new A.bxk(d))},
m(){var w=0,v=C.m(x.H),u=this,t
var $async$m=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u.e=!0
t=u.c
t===$&&C.e()
w=2
return C.b(t,$async$m)
case 2:t=u.d
t=t==null?null:t.V(0)
w=3
return C.b(x.B.b(t)?t:C.dq(t,x.H),$async$m)
case 3:u.d=null
t=$.e5z.I(0,u.ghe().a.a)
t=t==null?null:t.aM(0)
w=4
return C.b(x._.b(t)?t:C.dq(t,x.z),$async$m)
case 4:$.e5A.I(0,u.ghe().a.a)
if($.ehQ.I(0,u.ghe().a.a)!=null)A.ega(null,u.ghe().a.a)
$.ehP.I(0,u.ghe().a.a)
return C.k(null,v)}})
return C.l($async$m,v)},
auK(){return this},
zE(d,e,f,g){return this.bZs(d,e,f,g)},
bZs(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$zE=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.e5A.I(0,s.ghe().a.a)
p=s.ghe()
o=C.cr()
if(o===D.cI){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cr()!==D.bX)n=C.cr()===D.e9
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a6w(p.a.a,o,n,A.eVL(d,e,g),A.eVS(d,e),null),$async$zE)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a3(l)
if(p instanceof C.i0){r=p
q=C.al(l)
A.dVV(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$zE,v)},
xG(d){return this.b0X(!1)},
b0X(d){var w=0,v=C.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xG=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Ym(r.ghe().a.a,!1),$async$xG)
case 7:o=f
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a3(m)
if(o instanceof C.i0){q=o
p=C.al(m)
A.dVV(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$xG,v)},
B2(){var w=0,v=C.m(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$B2=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Ye(r.ghe().a.a),$async$B2)
case 7:o=e
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a3(m)
if(o instanceof C.i0){q=o
p=C.al(m)
A.dVV(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$B2,v)}}
A.aaB.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.aaB)||C.aB(e)!==C.aB(w))return!1
if(w===e)return!0
return A.dNR(w.a,e.a)&&A.dNR(w.b,e.b)},
gG(d){var w=[C.aB(this)]
D.c.v(w,[this.a,this.b])
return A.b51(w)},
p(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.Xh.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.Xh)||C.aB(e)!==C.aB(w))return!1
if(w===e)return!0
return A.dNR(w.a,e.a)&&A.dNR(w.b,e.b)},
gG(d){var w=[C.aB(this)]
D.c.v(w,[this.a,this.b])
return A.b51(w)},
p(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.cEk.prototype={
i5(d,e,f){if(C.jJ(f)){e.iK(0,4)
e.abF(f)}else if(f instanceof A.aaB){e.iK(0,129)
this.i5(0,e,[f.a,f.b])}else if(f instanceof A.Xh){e.iK(0,130)
this.i5(0,e,[f.a,f.b])}else this.aeh(0,e,f)},
oR(d,e){var w,v,u
switch(d){case 129:w=this.mj(0,e)
w.toString
x.W.a(w)
v=J.S(w)
u=v.h(w,0)
u.toString
return new A.aaB(C.bk(u),C.eE(v.h(w,1)))
case 130:w=this.mj(0,e)
w.toString
x.W.a(w)
v=J.S(w)
u=v.h(w,0)
u.toString
C.bk(u)
w=v.h(w,1)
w.toString
return new A.Xh(u,C.ei(w))
default:return this.aeg(d,e)}}}
A.aAy.prototype={
a6w(d,e,f,g,h,i){return this.bZp(d,e,f,g,h,i)},
bZp(d,e,f,g,h,i){var w=0,v=C.m(x.H),u=this,t,s,r
var $async$a6w=C.i(function(j,k){if(j===1)return C.j(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.mf(t,B.xn,null,x.q).fi(0,[d,e,f,g,h,i]),$async$a6w)
case 2:s.dO2(r.a(k),t,!0)
return C.k(null,v)}})
return C.l($async$a6w,v)},
Ym(d,e){return this.b0V(d,!1)},
b0V(d,e){var w=0,v=C.m(x.x),u,t=this,s,r,q,p
var $async$Ym=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.mf(s,B.xn,null,x.q).fi(0,[d,!1]),$async$Ym)
case 3:u=r.bh(q.dO2(p.a(g),s,!0))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Ym,v)},
ac_(d){return this.cfs(d)},
cfs(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$ac_=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.mf(s,B.xn,null,x.q).fi(0,[d]),$async$ac_)
case 3:r=q.dO2(p.a(f),s,!1)
r.toString
u=C.bk(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$ac_,v)},
Ye(d){return this.b0s(d)},
b0s(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$Ye=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.mf(s,B.xn,null,x.q).fi(0,[d]),$async$Ye)
case 3:r=q.dO2(p.a(f),s,!1)
r.toString
u=C.bk(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Ye,v)}}
A.bm4.prototype={}
A.c1e.prototype={}
A.c1f.prototype={}
A.JM.prototype={
u(d,e){if(e==null)return!1
if(J.ba(e)!==C.aB(this))return!1
return e instanceof A.JM&&e.a==this.a},
gG(d){return C.aU(C.aB(this),C.vS(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){var w="<optimized out>#"
if(C.aB(this)===B.fc2)return"["+(w+C.dE(this.a))+"]"
return"[ObjectKey "+(w+C.dE(this.a))+"]"}}
A.afG.prototype={
J(){return new A.aoW(C.a([],x.s),C.a([],x.n),D.Z,C.as(x.jx),null,1,!1)}}
A.aoW.prototype={
a1(){var w,v=this
v.a7()
v.e=A.enC(v.a.c)
w=v.mL(v.gbU2())
v.d!==$&&C.bQ()
v.d=w},
ah(){this.baB()
this.aNC()},
aI(d){var w,v,u,t=this
t.aS(d)
w=d.c
if(!D.b.S(t.a.c,w)){D.c.a9(t.f)
t.w=1}v=t.a
u=v.c
if(w!==u||d.d!==v.d){w=A.enC(u)
t.e=w
v=t.f
u=v.length
w=w.length
if(u>w)D.c.sD(v,w)
t.y=!1}t.aNC()},
gbtC(){return Math.max(0.001,this.a.r.a/1e6)},
gazI(){var w,v,u=this,t=!0
if(!u.a.d){w=u.f
v=w.length
if(v>=u.e.length)t=v!==0&&u.r-D.c.gam(w)<u.gbtC()}return t},
aNC(){var w=this,v=w.c
v.toString
v=C.bO(v,D.ak)
v=v==null?null:v.ax
if(v===!0){v=w.d
v===$&&C.e()
v.aR(0)
for(v=w.f;v.length<w.e.length;)v.push(w.r-Math.max(0.001,w.a.r.a/1e6))
w.aO4()}else{if(w.gazI()){v=w.d
v===$&&C.e()
v=v.a==null}else v=!1
if(v){w.x=D.Z
v=w.d
v===$&&C.e()
v.ha(0)}}},
aO4(){var w=this
if(w.y||w.a.d)return
w.y=!0
$.aM.p1$.push(new A.cQ1(w))},
bU3(d){var w,v=this,u=D.k.K((d.a-v.x.a)/1e6,0,0.05)
v.x=d
v.l(new A.cQ2(v,u))
if(!v.gazI()){w=v.d
w===$&&C.e()
w.aR(0)
v.aO4()}},
m(){var w=this.d
w===$&&C.e()
w.m()
this.baC()},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=C.aw(d).ax,h=d.a0(x.mp)
if(h==null)h=D.hS
w=h.w.c3(k.a.e)
v=w.b
if(v==null)v=i.k3
h=k.f
u=h.length
t=k.r
s=k.a
r=0
for(;;){if(!(r<u&&t-h[r]>=Math.max(0.001,s.r.a/1e6)))break;++r}if(s.d){u=C.bO(d,D.ak)
u=u==null?j:u.ax
q=u!==!0}else q=!1
u=Math.sin(k.r*6)
t=w.r
p=(t==null?14:t)*0.62
t=k.a
s=t.c
t=t.d
o=k.e
o=C.a([C.bB(j,j,j,j,j,j,j,j,j,j,C.bV(o,0,C.cu(r,"count",x.S),C.a2(o).c).hy(0))],x.fq)
for(n=r;n<h.length;++n){m=k.e[n]
l=v.j(v.gr0(v)*D.ce.a8(0,D.k.K((k.r-h[n])/Math.max(0.001,k.a.r.a/1e6),0,1)))
o.push(new C.bo(m,j,j,D.a3,j,j,j,j,j,j,new C.u(!0,l,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)))}if(q){k.a.toString
o.push(new C.tT(new C.B(AQ.a1W,C.eP(D.v,C.v(j,j,D.h,j,j,new C.t(i.b,j,j,j,j,j,D.af),j,p,j,j,j,j,j,p),j,0.72+0.28*(0.5+0.5*u),j,j),j),D.Hy,j,j))}return C.b4(j,j,j,C.eO(C.bB(o,j,j,j,j,j,j,j,j,w,j),j,j,j,j,j),!1,j,j,j,j,!0,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,s,j,j,!t,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,D.S,j)}}
A.aty.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=A9.fo(w)
w=s.c
w.toString
v=Aa.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=C.cd(w,w.r,C.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
A.JP.prototype={
P(){return"OrbState."+this.b}}
A.ahh.prototype={
J(){return new A.arl(new C.dR(0,$.aA()),D.Z,C.as(x.jx),null,1,!1)}}
A.arl.prototype={
ga3q(){var w,v,u=this,t=u.w
if(t===$){w=C.a([],x.n)
for(v=0;v<4;++v)w.push(B.Q4[v]===u.a.c?1:0)
u.w!==$&&C.aW()
u.w=w
t=w}return t},
a1(){var w,v=this
v.a7()
w=v.mL(v.gbYE())
v.d!==$&&C.bQ()
v.d=w},
ah(){this.bb9()
this.aQk()},
aI(d){this.aS(d)
this.aQk()},
aQk(){var w,v,u,t=this,s=t.c
s.toString
s=C.bO(s,D.ak)
s=s==null?null:s.ax
if(s===!0){s=t.d
s===$&&C.e()
s.aR(0)
t.f=0
for(w=0;w<4;++w){v=B.Q4[w]
s=t.ga3q()
u=v===t.a.c?1:0
s[v.a]=u}}else{s=t.d
s===$&&C.e()
if(s.a==null){t.x=D.Z
s.ha(0)}}},
bYF(d){var w,v,u,t,s,r,q,p,o,n=this,m=D.k.K((d.a-n.x.a)/1e6,0,0.05)
n.x=d
for(w=-m,v=w*5.5,u=0;u<4;++u){t=B.Q4[u]
s=t===n.a.c?1:0
r=n.ga3q()
q=t.a
p=r[q]
r[q]=p+(s-p)*(1-Math.exp(v))}v=n.a.c
if(!(v===B.Hn||v===B.Ho))o=0
else{v=n.e
o=0.45+0.35*Math.sin(v.a*5.2)*Math.sin(v.a*1.9)}s=D.k.K(o*n.a.r,0,1)
v=n.f
n.f=v+(s-v)*(1-Math.exp(w*(s>v?22:9)))
n.r=n.r+m*(0.5+2.4*n.ga3q()[2]+1.1*n.f)
w=n.e
w.sB(0,w.a+m)},
m(){var w=this.d
w===$&&C.e()
w.m()
w=this.e
w.a4$=$.aA()
w.Y$=0
this.bba()},
A(d){var w,v,u,t=this,s=null,r=t.a
r=r.w.h(0,r.c)
w=t.a
v=w.e
u=t.e
return C.b4(s,s,s,new C.da(C.cB(s,s,s,new A.aUH(u,t,w.f,u),new C.ak(v,v)),s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.S,s)}}
A.aUH.prototype={
bYD(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.a([],x.dP)
for(w=0;w<10;++w)k.push(new A.cw2(w,g,h,d,e,f).$0())
v=$.ar()
u=C.a([],x.eh)
t=new C.bi(v.r,D.a7,null,null,u)
for(w=0;w<10;w=q){s=k[D.m.a2(w-1+10,10)]
r=k[w]
q=w+1
p=k[q%10]
o=k[(w+2)%10]
if(w===0){v=new C.c3(r.a,r.b)
u.push(v)
n=t.f
if(n!=null)v.bw(n)
t.bC()}v=p.a
n=p.b
m=r.a
l=r.b
n=new C.ha(m+(v-s.a)/6,l+(n-s.b)/6,v-(o.a-m)/6,n-(o.b-l)/6,v,n)
u.push(n)
v=t.f
if(v!=null)n.bw(v)
t.bC()}t.H(new C.di())
return t},
ag(b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b.a,a1=b3.eX(D.G),a2=e.c,a3=a2.ga3q(),a4=a3[0],a5=a3[1],a6=a3[2],a7=a3[3],a8=a2.f,a9=a2.r,b0=b3.gdu()/2,b1=b0*(0.6+0.012*Math.sin(a0*1.6)*(a4+a6)-0.07*a6+0.11*a8*a7+0.035*a8*a5)
for(a2=a0*0.55,a3=0.35+0.65*a8,w=a5*a3,a3=a7*a3,v=0;v<3;++v){u=D.k.a2(a2+v/3,1)
t=new A.cw3(e,b2,a1,b1,b0,a8,u)
t.$2(1-u,w)
t.$2(u,a3)}a2=0.12*a8
a3=b1*(1.24+a2)
$.ar()
w=C.aC()
t=e.d
s=x.O
w.sdO(new C.jq(D.v,0.5,D.O,d,0,C.a([t[0].j(0.34),t[0].j(0)],s),B.cjx,d).dT(0,C.fv(a1,a3)))
b2.aX(a1,a3,w)
r=e.bYD(a1,b1,0.028*a4+0.05*a6+0.13*a8*(a5+a7)+0.03,a9,0)
w=b2.c
J.bC(w.save())
b2.zQ(0,r)
a3=C.aC()
a3.r=t[2].gB(0)
b2.b0(r,a3)
for(a3=0.34+0.16*a6,q=a0*0.7,p=1-a6,o=a1.a,n=a1.b,m=0.12*a6,v=0;v<3;){l=a9*(0.9+0.25*v)+v*2.1
k=b1*(a3+0.1*Math.sin(q+v))
j=new C.q(o+Math.cos(l)*k,n+Math.sin(l*(1-0.18*v*p))*k)
i=b1*(1-0.13*v-m+a2)
h=new C.cG(D.aG,D.az,D.aP,D.aS,D.aK);++v
g=v%2
h.sdO(new C.jq(D.v,0.5,D.O,d,0,C.a([t[g].j(0.95),t[g].j(0)],s),d,d).dT(0,C.fv(j,i)))
b2.aX(j,i,h)}f=C.fv(a1.an(0,new C.q(b1*0.32,b1*0.42)),b1*0.72)
a2=f.gbq()
a3=C.aC()
a3.sdO(new C.jq(D.v,0.5,D.O,d,0,C.a([D.f.j(0.5),D.f.j(0)],s),d,d).dT(0,f))
b2.aX(a2,(f.c-f.a)/2,a3)
w.restore()},
bj(d){return d.d!==this.d}}
A.atW.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=A9.fo(w)
w=s.c
w.toString
v=Aa.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=C.cd(w,w.r,C.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
A.ayU.prototype={
p(d){return this.a}}
A.Z3.prototype={
p(d){return this.a}}
A.bzt.prototype={
EZ(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.k.gus(d)?u.a:u.b
return w+u.fy.y}w=D.k.gus(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bvc(w)
else u.ahQ(w)
w=D.k.gus(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bvc(d){var w,v,u,t=this
if(d===0){t.ahQ(d)
t.aE2(0)
return}w=D.k.dr(Math.log(d)/$.ecP())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a2(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.ahQ(v)
t.aE2(w)},
aE2(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.p(d)
if(v.k4===0)t.a=u+D.b.aP(w,s,"0")
else v.bTq(s,w)},
aDO(d){var w
if(D.k.gus(d)&&!D.k.gus(Math.abs(d)))throw C.y(C.d6("Internal error: expected positive number, got "+C.n(d),null))
w=D.k.dr(d)
return w},
bQp(d){if(d==1/0||d==-1/0)return $.e2x()
else return D.k.a6(d)},
ahQ(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.k.aa(a1)
v=0
u=0
t=0}else{w={}
s=d.aDO(a1)
a0.a=s
r=a1-s
w.a=r
if(D.k.aa(r)!==0){a0.a=a1
w.a=0}new A.bzx(a0,w,d,a1).$0()
t=C.ei(Math.pow(10,a0.b))
q=t*d.dx
p=D.k.aa(d.bQp(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.ei6(p)>A.ei6(D.m.aa(d.aDO(w.a*q))))w.a=p/q
u=D.m.hG(p,t)
v=D.m.a2(p,t)}s=a0.a
if(typeof s=="number"&&s>$.e2x()){o=D.k.es(Math.log(s)/$.ecP())-$.ewI()
n=D.k.a6(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aY("0",D.m.aa(o))
s=D.k.aa(s/n)}else m=""
l=u===0?"":D.m.p(u)
k=d.bG2(s)
j=k+(k.length===0?l:D.b.aP(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aY("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.fd(j.charCodeAt(f)+g)
w.a+=e
d.bwJ(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bvd(D.m.p(v+t),a0.c)},
bG2(d){var w
if(d===0)return""
w=J.a0(d)
return D.b.S(w,"-")?D.b.aC(w,1):w},
bvd(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.ed6()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.fd(d.charCodeAt(u)+v)
r.a+=t}},
bTq(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.fd(e.charCodeAt(s)+v)
t.a+=u}},
bwJ(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a2(u-w,v.e)===1)v.k2.a+=v.fy.c},
p(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.aE5.prototype={}
A.bzu.prototype={
bLc(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a3I()
w=n.bLn()
m.d=n.a3I()
v=n.b
if(v.ct()===";"){++v.b
m.a=n.a3I()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.a_(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.a_(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eM("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a3I()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.eAi()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a3I(){var w,v,u,t=new C.ez(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.cdv(t)){w=r.b
v=w+1
u=D.b.a_(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
cdv(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.ct()
if(w==="'"){v=s.lG(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a2U)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a2U)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bLn(){var w,v,u,t,s,r=this,q=new C.ez(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.a_(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.cdD(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.eM('Malformed pattern "'+o+'"',null,null))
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
cdD(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.ct()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.eM('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.eM('Multiple decimal separators in pattern "'+p.p(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.eM('Multiple exponential symbols in pattern "'+p.p(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.ct()==="+"){v=p.cfd(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.a_(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eM('Malformed exponential pattern "'+p.p(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bQY.prototype={
cfd(d){var w=this.lG(1);++this.b
return w},
lG(d){var w=this.a,v=this.b
return D.b.a_(w,v,Math.min(v+d,w.length))},
ct(){return this.lG(1)},
p(d){return this.a+" at "+this.b}}
A.yK.prototype={
P(){return"PluralCase."+this.b}}
A.aHo.prototype={
p(d){return"Synchronous validation requires the schema at "+this.a.p(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibE:1}
A.p7.prototype={
P(){return"JsonType."+this.b}}
A.bK7.prototype={}
A.bK8.prototype={}
A.bK9.prototype={
b0Z(d){var w,v
for(w=this.b,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0);w.t();){v=w.d
v.toString
if($.b7H().$2(v.b,d))return v.a}return null},
bOv(d,e){A.eqW(d,e,new A.bKb(this))},
bwm(d,e){var w
if(!d.gVS()||d.glB().length===0)return e
w=d.glB()
if(D.b.S(w,"/"))return this.bPo(e,w)
else return this.buD(w,e)},
bPo(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.aC(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kU(q,0,q.length,D.aY,!1)
p=C.a5(p,"~1","/")
o=C.a5(p,"~0","~")
if(t.b(s)){p=J.df(s)
if(!p.W(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eR(s,o))s=J.w(s,o)
else if(v.b(s)&&C.bb(o,l)!=null){n=C.eV(o,l,l)
p=J.S(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hG(s)){w=x.N
v=x.X
if(s)m=C.K(w,v)
else{u=x.z
m=C.a6(["not",C.K(u,u)],w,v)}return m}return l},
buD(d,e){var w={}
w.a=null
new A.bKa(w,C.as(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ah6.prototype={
aL1(d){var w,v=d.FI(),u=this.r
if(u.W(0,v)){u.h(0,v)
return null}u=this.d
v=d.FI()
w=u.b.h(0,v)
if(w==null)C.az(new A.aHo(v))
return u.bwm(d,w)},
anE(d){var w=this
return new A.ah6(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aQs(d){var w=this
return new A.ah6(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hu.prototype={
P(){return"ValidationErrorType."+this.b}}
A.mJ.prototype={
c3(d){var w=this.a.lb(d.a)
return A.e3k(this.b.lb(d.b),w)},
aWS(d){var w,v,u,t=C.ho(this.a,x.N),s=C.ho(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.e3k(s,t)},
p(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.tS.prototype={}
A.Rx.prototype={$ibE:1}
A.a7T.prototype={
Wb(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.dXL
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aX0()){p.r&=4294967294
return!0}r=$.nX
try{p.aXP()
$.nX=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.e()
o=!J.D(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a3(q)
u=C.al(q)
p.w=new A.Rx(v,u)
p.r|=16;++p.z}$.nX=r
p.aRZ()
p.r&=4294967294
return!0},
Zb(d){var w,v,u=this
if(u.ui$==null){u.r|=36
for(w=u.nG$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.Zb(w)}}u.aVU(d)},
XI(d){var w,v=this
if(v.ui$!=null){v.av0(d)
if(v.ui$==null){v.r&=4294967263
for(d=v.nG$;d!=null;d=d.c){w=d.a
w===$&&C.e()
w.XI(d)}}}},
arm(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.ui$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arm()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.e23()
w=u.m0()
u.Wb()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.ebw(v)}v=u.y
v===$&&C.e()
return v},
lk(d,e){return this.adM(e)},
gbI(d){return this.c},
gats(){return this.d},
gat0(){return this.e},
gaUs(){return this.r},
gxu(d){return this.z}}
A.aO3.prototype={}
A.aiS.prototype={}
A.azA.prototype={
aob(){var w,v,u=this,t=u.ha(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
ha(d){var w,v=this,u=v.e
if((u&1)!==0)A.e23()
u|=1
v.e=u
v.e=u&4294967287
v.aRY()
v.aXP()
$.xC=$.xC+1
w=$.nX
$.nX=v
return new A.bjL(v,w)},
arm(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dTS
$.dTS=w}},
m(){if(((this.e|=8)&1)===0)this.apv()},
$0(){var w
try{this.aob()}catch(w){this.m()
throw w}return this.gey()},
aRY(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.xC=$.xC+1
w=$.nX
$.nX=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.apv()
throw v}finally{$.nX=w
A.dWv()}}},
apv(){var w,v,u=this
for(w=u.nG$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.XI(w)}u.nG$=u.a=null
u.aRY()},
gaUs(){return this.e},
gbI(d){return this.f}}
A.aQ4.prototype={}
A.aIs.prototype={}
A.aIt.prototype={}
A.bbO.prototype={}
A.aDb.prototype={
aX0(){var w,v,u,t
for(w=this.nG$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v=v.gxu(v)
u=w.r
u===$&&C.e()
t=!0
if(v===u)if(w.a.Wb()){v=w.a
v=v.gxu(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aXP(){var w,v,u,t
for(w=this.nG$;w!=null;w=t){v=w.a
v===$&&C.e()
u=v.Lh$
if(u!=null)w.w=u
v.Lh$=w
w.r=-1
t=w.c
if(t==null){this.nG$=w
break}}},
aRZ(){var w,v,u,t,s=this.nG$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.e()
if(u===-1){u=s.a
u===$&&C.e()
u.XI(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.e()
t=s.w
u.Lh$=t
if(t!=null)s.w=null}this.nG$=w}}
A.byZ.prototype={}
A.rt.prototype={
gB(d){return C.az(C.f8(null))},
gbI(d){return null},
gats(){return null},
gat0(){return null},
p(d){return J.a0(this.gB(this))},
aJ(){return this.gB(this)},
$0(){return this.gB(this)},
ct(){var w,v=$.nX
$.nX=null
try{w=this.gB(this)
return w}finally{$.nX=v}},
lk(d,e){return C.az(C.f8(null))},
Zb(d){return C.az(C.f8(null))},
XI(d){return C.az(C.f8(null))},
aVU(d){var w=this.ui$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.euY(new A.bF7(this))
this.ui$=d}},
gxu(d){return C.az(C.f8(null))},
Wb(){return C.az(C.f8(null))},
m0(){var w,v,u,t,s=this,r=$.nX
if(r==null)return null
w=s.Lh$
if(w!=null){v=w.d
v===$&&C.e()
v=v!==r}else v=!0
if(v){u=new A.byZ()
u.r=0
u.a=s
v=u.b=r.nG$
u.d=r
u.w=w
if(v!=null)v.c=u
s.Lh$=r.nG$=u
if((r.gaUs()&32)!==0)s.Zb(u)
return u}else{v=w.r
v===$&&C.e()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nG$
w.b=v
w.c=null
r.nG$=v.c=w}return w}}return null},
adM(d){return A.efN(new A.bF8(this,d),null).$0()},
av0(d){var w,v,u,t=this.ui$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.ui$=v
if(u)A.euY(new A.bF9(this))}}}}
A.Fp.prototype={
Wb(){return!0},
Zb(d){this.aVU(d)},
XI(d){this.av0(d)},
lk(d,e){return this.adM(e)},
gB(d){var w,v=this.m0()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.e()
return w},
mq(d,e){var w=this.w
w===$&&C.e()
w=!J.D(e,w)
if(w){this.c9l(e)
return!0}return!1},
c9l(d){var w,v,u=this
if($.b5T>100)A.e23()
A.f6h(u)
u.w=d
u.f=!0;++u.x
$.dXL=$.dXL+1
$.xC=$.xC+1
try{for(w=u.ui$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arm()}}finally{A.dWv()}},
gbI(d){return this.b},
gats(){return this.c},
gat0(){return this.d},
gxu(d){return this.x}}
A.aoA.prototype={}
var z=a.updateTypes(["yK()","C(X<c,T?>)","h(A,np<k1>,X<c,T?>,h(np<k1>))","iz(X<c,@>)","aa<~>()","C(js)","c(kj)","C(c)","~()","c(c)","C(kj)","C(X<c,@>,lo)","T?(c,X<c,@>,lo)","~(pT)","lj(lj)","O<h_>(O<h_>,js)","T?(c,X<c,@>,lo)(c)","ic?()","C(T?)","T?(T?)","C(mF)","T?(X<c,@>,lo)","L<E3>(c)","~(mE)","~(c)","C(tb)","X<c,@>(tb)","C(tM<k1>)","~(aS)","c(Z3)","C(p7)","p(T?)","iz(iz)","X<c,uv>()","~(c,uv)","uv()","O<Fc>()","~(c,a1A)","ae2()","T?(X<c,@>,lo)(c(T?,X<c,@>))","lY<T?>(T?)","aa<~>([e3c?])","O<o9>(T?)","o9(@)","C(iz?)","iz?(+pending,value(C,T?))","c(X<c,@>,lo)","~(ic)","~(c,c?,lo)","io<lm,lT>(io<lm,lT>,eez)","~(np<k1>?)","h?(A,np<k1>)","Qm(np<k1>)","pV()","aa<~>?(X<c,@>,lo)","C(kj,O<mF>)","p(tb,tb)","C(l1)","kj(Io)","cs<c>(L<lm>,L<lT>,X<c,T?>?)","~(rD)","~(l1)","Ur(A)","a2v(A)","~(@)","aa<c>({instrucaoSistema!c,pedido!c})","~(tM<k1>)","L<c>(c)","id(A)","c(l1)","C(nE)","C(vo)","c(vo)","T(nE)","SS()","XX(T)","0&(T,dH)","IT()","aa<~>(IT)","a4l()","Qd()","C(kj,kj)","p(+(p,pT),+(p,pT))","C(io<lm,lT>)","p7(@)","c(p7)","C(hu)","X<c,T?>(mF)","C(c,CM<Fp<T?>>)","c(T?)","C(+(c,l7),CM<rt<T?>>)","aa<T?>(Ps)","a2A(lT)","c(io<lm,lT>)","~(T?)","C(vb)","+(p,C)(np<k1>)","p(h_,h_)","C(c[C,C])","aa<zE>()","aa<c>(lU,c)","Qg(T?)","WQ(T?)","Y0(T?)","PA?(T?)","a1g(T?)","nE(T?)","Ok(T?)","Rg(T?)","C(c?)","c(c?)","T?(X<c,@>,lo)(iz(X<c,@>))","O<XE>()","aa<+logado,premium(C,C?)>()","X<c,T?>(y3)"])
A.c3R.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:43}
A.c3S.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:63}
A.c3T.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gE5(s):16;--w.c}w.b=D.m.p7(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.Z5(v,t)
w.b=v-D.m.p7(q,t)
w.a=t
return q},
$S:63}
A.c3U.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bq(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.bkT.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1118}
A.cJg.prototype={
$0(){return this.a.bNT(this.b)},
$S:259}
A.cJf.prototype={
$0(){return this.a.bNS(this.c,this.b)},
$S:282}
A.cJh.prototype={
$0(){return this.b.bBT(this.a.a)},
$S:282}
A.bAZ.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.eja(this.b.gu_(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+38}
A.bAY.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.as(a8),b0=C.as(a8)
a8=a6.a
i=a8.chB(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.J)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.Gv){J.bf(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.Kc){if(s)a0=t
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
d=a3}d=C.hG(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.c1m(p)
m=f.$0().bw(n)
J.em(a9,m)
if(!o)J.em(b0,m)
J.bf(a7,new A.a5E(n))}}}catch(a5){l=C.a3(a5)
a8=l
if(a8 instanceof A.ic)$.ecV().n(0,a8,C.fX(a7,x.dR))
throw a5}k=a9.cR(b0)
try{if(J.ch(k))a6.d.$0().aRU(k)}catch(a5){j=C.a3(a5)
a8=j
h=x.bm
h=C.I(new C.ed(a7,h),h.i("L.E"))
if(a8 instanceof A.ic)$.ecV().n(0,a8,C.fX(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aWN(b0)
return a7},
$S:z+36}
A.be2.prototype={
$2(d,e){return e.a8(0,d)},
$S:z+49}
A.b7R.prototype={
$2(d,e){return J.An(e,new A.b7S(d))},
$S:z+55}
A.b7S.prototype={
$1(d){return A.HA(this.a.c,d.a)},
$S:z+20}
A.b7T.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dTo.prototype={
$1(d){return d.length!==0},
$S:1}
A.e0z.prototype={
$1(d){return d.c},
$S:z+6}
A.dMT.prototype={
$1(d){return A.auK(C.a([d.a],x.Q))},
$S:z+58}
A.dMS.prototype={
$2(d,e){return A.HA(d.c,e.c)},
$S:z+81}
A.dMR.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dVp.prototype={
$1(d){return A.HA(d.c,this.a.c)},
$S:z+10}
A.dVq.prototype={
$1(d){return d.gYF()},
$S:z+6}
A.bIE.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bhu(w,t)
if(s!=null)u.E(0,s)}},
$S:12}
A.bIF.prototype={
$0(){var w=this.a,v=this.b,u=A.elQ(!0,!1,v),t=w.a,s=C.N(t).i("bz<1>"),r=s.i("L.E")
w=w.gbOn()
A.erw(C.cw(new C.bz(t,s),r),w,u,"root")
return A.erX(C.cw(new C.bz(t,s),r),w,!1,null,v)},
$S:523}
A.bIG.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bIi.prototype={
$0(){var w=this
return A.e89(new A.bIj(w.a,w.b,w.c,w.d))},
$S:0}
A.bIj.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.e()
w=v.b
u.c0R(w,v.c&&v.d==null)
A.erx(w.aJ())},
$S:0}
A.bIz.prototype={
$0(){return this.a.w.I(0,this.b)},
$S:0}
A.bIA.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bIB.prototype={
$0(){return this.a.x.I(0,this.b)},
$S:0}
A.bIC.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bIu.prototype={
$0(){return this.a.z.I(0,this.b)},
$S:0}
A.bIv.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.d3(u),s=0;s<w.length;w.length===v||(0,C.J)(w),++s)t.I(u,w[s])},
$S:0}
A.bIw.prototype={
$0(){return this.a.y.I(0,this.b)},
$S:0}
A.bIx.prototype={
$0(){return this.a.kd(this.b)},
$S:0}
A.bIs.prototype={
$0(){var w=this.c
this.a.y.n(0,this.b,w)
return w},
$S:0}
A.bIt.prototype={
$0(){var w=this.c
this.a.z.n(0,this.b,w)
return w},
$S:0}
A.bIy.prototype={
$0(){var w=this.a.e
w===$&&C.e()
return w.aXW(this.b,B.azF)},
$S:0}
A.bID.prototype={
$0(){return this.b.a8a(this.a.a)},
$S:0}
A.bIo.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.e()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a2(e).i("e0<1>"),e=new C.e0(e,u),e=new C.b9(e,e.gD(0),u.i("b9<at.E>")),t=g.d,s=w.a,u=u.i("at.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.ac7(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.scba(0,p.e)
m.e=C.bX(p.d,r,q)
m.f.m6(m)}else{w.ac7(n)
v.push(new C.W(t.h(0,n),A.eeY(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.J)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.W(k,j))}D.c.bh(e,new A.bIn())
w.c99(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.J)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aQI(j)}w.cgy(g.e)},
$S:0}
A.bIn.prototype={
$2(d,e){return D.m.ad(d.a,e.a)},
$S:z+82}
A.bIp.prototype={
$0(){var w=this.a.e
w===$&&C.e()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.Bi(0,"/",this.c)},
$S:0}
A.bIq.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.e()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.I(q,x.N)
u=r.e
v.push(u)
t=A.eqQ(v)
s=w.fZ(0,A.eqQ(q))
if(x.j.b(s)){q=r.a
if(q.b)w.Bi(0,t,q.a)
else{q=J.S(s)
v=r.f
if(q.gD(s)>v){w.Bi(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.Bi(0,t,q.a)
if(q.b&&q.a==null)J.bv(s,u,null)
q=q.c
if(q!=null)A.eXg(s,u,q)}},
$S:0}
A.bIr.prototype={
$0(){var w=this.c
this.b.anP(w)
this.a.as.I(0,w)},
$S:0}
A.bIk.prototype={
$1(d){return d.a===this.a},
$S:z+83}
A.bIl.prototype={
$1(d){return d.a},
$S:z+93}
A.bIh.prototype={
$1(d){return A.dRw(d)===this.a},
$S:z+20}
A.bIm.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dRF.prototype={
$1(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
$S:7}
A.dNQ.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dVy.prototype={
$1(d){return d instanceof A.iz?d.aJ():J.a0(d)},
$S:1122}
A.dX2.prototype={
$1(d){return x.f.b(d)},
$S:19}
A.dX3.prototype={
$0(){var w=this.a
return new C.ab(w,new A.dX1(),C.a2(w).i("ab<1,c>")).hy(0)},
$S:41}
A.dX1.prototype={
$1(d){return A.xE(x.a.b(d)?d.gB(d):d)},
$S:104}
A.dTP.prototype={
$1(d){return new A.dTQ(this.a,d)},
$S:z+111}
A.dTQ.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dTN.prototype={
$1(d){return new A.dTO(d)},
$S:z+39}
A.dTO.prototype={
$2(d,e){return this.a.$2(J.w(d,"value"),d)},
$S:z+46}
A.dTD.prototype={
$1(d){var w,v=J.w(d,"value"),u=!0
if(v!=null){w=J.fT(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gae(v)
u=v}}return u?new A.iz(!1,"This field is required.",null,null):B.wN},
$S:z+3}
A.dTE.prototype={
$1(d){var w=J.S(d)
return A.f9I(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dTF.prototype={
$1(d){var w=J.S(d)
return A.f9F(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dTG.prototype={
$1(d){var w=J.S(d)
return A.f9G(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dTH.prototype={
$1(d){var w,v=J.w(d,"value")
if(typeof v=="string"){w=$.eyB()
v=w.b.test(v)}else v=!1
return v?B.wN:B.fdl},
$S:z+3}
A.dTI.prototype={
$2(d,e){return A.f2l(J.w(d,"value"),e)},
$S:z+21}
A.dTJ.prototype={
$2(d,e){return A.f5b(J.w(d,"url"),this.a)},
$S:z+54}
A.dTK.prototype={
$2(d,e){return J.An(A.epL("and",J.w(d,"values")),this.a)},
$S:z+11}
A.dTL.prototype={
$2(d,e){return J.jg(A.epL("or",J.w(d,"values")),this.a)},
$S:z+11}
A.dTM.prototype={
$2(d,e){return!this.a.$1(J.w(d,"value"))},
$S:z+11}
A.e0A.prototype={
$1(d){return"en_US"},
$S:7}
A.dO6.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eV(w,null,null)}return w},
$S:1123}
A.dRE.prototype={
$2(d,e){return D.b.aP(D.m.p(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1124}
A.dX0.prototype={
$1(d){return D.b.aP(D.m.p(d),2,"0")},
$S:31}
A.dX_.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.cW(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a2(C.cW(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.cO(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.cO(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.cO(v.a))
break A}if("M"===u){w=""+C.cO(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.dk(v.a))
break A}if("d"===u){w=""+C.dk(v.a)
break A}if("HH"===u){w=v.b.$1(C.jp(v.a))
break A}if("H"===u){w=""+C.jp(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.kP(v.a))
break A}if("ss"===u){w=v.b.$1(C.C_(v.a))
break A}if("a"===u){w=C.jp(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:13}
A.dTC.prototype={
$1(d){return d},
$S:z+32}
A.dTA.prototype={
$2(d,e){var w="grouping",v=J.S(e),u=v.h(e,"decimals"),t=A.aKY(v.h(e,w))
v=t==null?v.h(e,w):t
return A.f2k(d,u,v,this.a)},
$S:258}
A.dTy.prototype={
$2(d,e){var w="grouping",v=J.S(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aKY(v.h(e,w))
v=s==null?v.h(e,w):s
return A.f2i(d,u,t,v,this.a)},
$S:258}
A.dTz.prototype={
$2(d,e){return A.f2j(d,this.a,J.w(e,"format"))},
$S:258}
A.dTB.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.ND(d)
if(r===0&&J.eR(e,t))w=t
else if(r===1&&J.eR(e,"one"))w="one"
else if(r===2&&J.eR(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.eGR(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.S(e)
u=v.h(e,w)
return A.xE(u==null?v.h(e,s):u)},
$S:258}
A.bea.prototype={
$1(d){return typeof d!="string"},
$S:36}
A.beb.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1126}
A.bed.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.S(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cS(v,"/ComponentCommon"))return
if(D.b.cS(v,"/Checkable")){l.a.a=!0
return}if(D.b.S(v,"#/")&&l.b.E(0,v))l.$1(A.eeD(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.df(u)
s=t.W(u,"id")
for(t=t.gc0(u),t=t.gU(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.eCL(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.Qq[n])
if(t.b(m))J.kv(m,l)}},
$S:20}
A.bef.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.S(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.S(u,"#/")){t=D.b.S(u,"#/$defs/")
if(t){s=D.c.gN(D.b.aC(u,8).split("/"))
s=C.a5(s,"~1","/")
r=C.a5(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.I1.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a4Y(n.c,D.b.aC(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.kY("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cw(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.ci(J.cL(o,t,w),t,w)
for(v=v.gc0(d),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
if(!J.D(s,"$ref")){s.toString
w.n(0,C.bk(s),n.$2(t.b,e))}}v=$.Ai()
C.hn(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.hn(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.n(0,w,!0)
return w}}w=C.K(x.N,x.X)
for(v=v.gc0(d),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bk(s),n.$2(t.b,e))}v=$.Ai()
C.hn(d)
t=v.a.get(d)
if(t==null?!1:t)v.n(0,w,!0)
return w},
$S:1127}
A.be7.prototype={
$1(d){return typeof d!="string"},
$S:36}
A.be8.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.K(x.N,x.X)
for(v=J.dw(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bk(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.S(s,"#/$defs/")){r="common_types.json"+s
w.n(0,"$ref",r)
w.n(0,"commonTypesRef",r)}return w},
$S:175}
A.bei.prototype={
$1(d){return C.h5(d,C.U("~([01])",!0,!1,!1,!1),new A.beh(),null)},
$S:7}
A.beh.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:13}
A.beg.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.kv(d,this)
else if(x.f.b(d)){w=J.S(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.S(v,"#")){u=D.b.cc(v,"#/$defs/")
if(u>0){t=D.b.aC(v,u)
w.n(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.kv(w.geN(d),this)}},
$S:20}
A.bej.prototype={
$2(d,e){return!B.A7.k(0,d)},
$S:524}
A.bek.prototype={
$2(d,e){var w
if(B.A7.k(0,d)){w=this.a
w=w!=null&&A.axG(e,w.h(0,d))}else w=!0
return w},
$S:524}
A.be9.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.ag(d);w.t();)u.push(w.gC(w).b)
for(w=J.ag(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bOm(u)},
$S:z+59}
A.bec.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.S(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.ch(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.jg(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.S(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a4Y(r.b,"/"+J.a5B(s,8))))return!0
return!1},
$S:19}
A.bo4.prototype={
$1(d){return typeof d!="string"},
$S:36}
A.bff.prototype={
$1(d){return this.a.W(0,d)||this.b.$1(d)},
$S:1}
A.bfd.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ad(v,w==null?0:w)},
$S:61}
A.bfe.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ad(v,w==null?0:w)},
$S:61}
A.bSJ.prototype={
$1(d){return this.a.d++},
$S:z+13}
A.bSK.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.auM(t,this.b.h(0,w))},
$S:z+22}
A.bha.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bhc.prototype={
$1(d){return d.length!==0},
$S:1}
A.bhd.prototype={
$1(d){var w=C.a5(d,"~1","/")
return C.a5(w,"~0","~")},
$S:7}
A.bh9.prototype={
$1(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
$S:7}
A.bhg.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.K(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a5q().b
n=(o.test(p)?C.bb(p,j):j)!=null
if(u.b(v)){o=J.df(v)
if(!o.W(v,q)||o.h(v,q)==null)o.n(v,q,n?[]:C.K(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.bb(q,j):j
o.toString
for(m=J.S(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.n(v,o,n?[]:C.K(t,s))
v=m.h(v,o)}}l=D.c.gam(i)
if(u.b(v)){w=k.c
u=J.d3(v)
if(w==null)u.I(v,l)
else u.n(v,l,w)}else{v.toString
w.a(v)
w=$.a5q()
w=w.b.test(l)?C.bb(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.S(v);t.gD(v)<=w;)t.E(v,j)
t.n(v,w,u)}else{u=J.S(v)
if(w<u.gD(v))u.n(v,w,j)}}}k.a.bHI(i)},
$S:12}
A.bhh.prototype={
$0(){var w=this.a.a,v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.bhe.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+88}
A.bhf.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dQB.prototype={
$1(d){return typeof d!="string"},
$S:36}
A.dNt.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dOm.prototype={
$1(d){return typeof d=="string"},
$S:36}
A.bSL.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.zY(A.pJ("Surface '"+u.a+"' has been disposed.",B.t9,v,v,v,v,v),v)
w=new C.b1($.bc,x.ny)
w.nk(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+91}
A.bSM.prototype={
$0(){return this.a.ay.m6(this.b)},
$S:0}
A.bSN.prototype={
$0(){return this.a.ch.m6(this.b)},
$S:0}
A.bSO.prototype={
$0(){var w=this.a
w.ay.m()
w.ch.m()},
$S:0}
A.dNV.prototype={
$1(d){return typeof d=="string"},
$S:36}
A.bl9.prototype={
$1(d){return d!=null&&!J.D(d,"")},
$S:19}
A.b80.prototype={
$1(d){return d.acV(this.a)},
$S:z+14}
A.b7U.prototype={
$1(d){return d.acV(this.a)},
$S:z+14}
A.b7X.prototype={
$1(d){return d.acV(this.a)},
$S:z+14}
A.b7V.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.bGE.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cL(d,x.N,x.X)
o.c.push(w)
v=J.S(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.S(u,"#/")){t=o.a
s=A.dOb(t.a,u)
if(s==null)s=A.dOb(t.b,u)
o.$1(s==null?A.dOb(t.c,u):s)}else{r=A.eUn(u)
if(typeof r=="string")o.$1(A.dOb(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.Qq[q])
if(t.b(p))for(s=J.ag(p);s.t();)o.$1(s.gC(s))}},
$S:20}
A.dQA.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ad(w,v):D.m.ad(d.b,e.b)},
$S:z+97}
A.dWY.prototype={
$2(d,e){return A.dRN(d,A.b6E(e))},
$S:z+15}
A.dVr.prototype={
$2(d,e){return A.dRN(d,A.auL(e))},
$S:z+15}
A.dVs.prototype={
$2(d,e){return A.dRN(d,A.auL(e))},
$S:z+15}
A.dP8.prototype={
$0(){var w=this.a,v=A.dRO(w.a)
if(w.b==null&&v instanceof A.vW&&A.eTO(v.a))return!0
return A.dP7(w.a)},
$S:48}
A.c0w.prototype={
$1(d){return d.c},
$S:z+6}
A.bx2.prototype={
$0(){var w=this
return A.eIP(w.b,null,A.elQ(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("Zh<1,jm>()")}}
A.bx_.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(io<1,jm>)")}}
A.bx1.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bWM(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bQy(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.J)(o),++t)for(s=q.bhw(o[t],u).length,r=0;r<s;++r);},
$S:12}
A.bx0.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.ehN(g.b)}catch(n){m=C.a3(n)
if(m instanceof A.ic){w=m
J.bf(f,g.a.Q5(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.aq(e);++v){u=J.w(e,v)
t=null
try{s=m.aly(u)
t=s.a
for(k=m.ayf(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a3(n)
if(k instanceof A.ic){q=k
h=t
p=h==null?u:h
o=A.ehL(q,p,v)
J.bf(f,m.Q5(o,p))}else throw n}}return f},
$S:z+112}
A.bwQ.prototype={
$1(d){var w=d.f.ad(0,B.bS)
return w>=0},
$S(){return this.a.$ti.i("C(io<1,jm>)")}}
A.bwO.prototype={
$1(d){},
$S:38}
A.bwW.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bwZ.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bwH.prototype={
$2(d,e){var w=null,v=this.a,u=v.gu_(),t=u.eT(u,new A.bwJ(v,d),new A.bwK(v,e,d)),s=this.b.a.c
if(!A.HA(t.f.c,s))throw C.y(A.cU(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aN,w,w,w))
return t},
$S(){return this.a.$ti.i("io<1,jm>(c,c)")}}
A.bwJ.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("C(io<1,jm>)")}}
A.bwK.prototype={
$0(){var w=null,v=this.a,u=v.gu_()
return C.az(A.cU(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.e1(u,new A.bwI(v),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aN,w,w,w))},
$S:201}
A.bwI.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(io<1,jm>)")}}
A.bwS.prototype={
$0(){return A.eaj(this.a)},
$S:z+33}
A.bwT.prototype={
$2(d,e){return this.a.bu(0,d,new A.bwR(e))},
$S:z+34}
A.bwR.prototype={
$0(){return this.a},
$S:z+35}
A.bwN.prototype={
$2(d,e){return this.a.bu(0,d,new A.bwM(e))},
$S:1129}
A.bwM.prototype={
$0(){return this.a},
$S:1130}
A.bwX.prototype={
$0(){return A.f1V(this.a)},
$S:1131}
A.bwE.prototype={
$1(d){return J.ch(this.a.alB(this.b.rH(d)))},
$S:1}
A.bwF.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:164}
A.bwG.prototype={
$1(d){return J.D(J.w(d,"id"),this.a.a)},
$S:98}
A.bwD.prototype={
$0(){return this.a.bhr(this.b,this.c)},
$S:0}
A.bwC.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.Vw(r)
w=A.b6r(r)
v=!D.kE.jF(t.e,s)
r=t.d
r===$&&C.e()
u=!D.kE.jF(r.ct(),w)
if(v)t.e=C.bX(s,x.N,x.z)
if(u)r.mq(0,w)
if(v)t.f.m6(t)
if(u)t.r.m6(w)},
$S:12}
A.bwU.prototype={
$1(d){return typeof d!="string"},
$S:36}
A.bwV.prototype={
$2(d,e){return this.b.Mp(d,e)},
$S(){return this.a.$ti.i("io<1,jm>(c?,c)")}}
A.bwY.prototype={
$2(d,e){var w=this
return w.a.aQ4(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:285}
A.bwL.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bHn(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cU(v,s,"VALIDATION_FAILED",C.a([A.NK("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.XR(d,t.r)
if(t.w)u.aZH(t.x)
if(!A.etc(t.y,t.z.a,t.Q))u.chX(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(io<1,jm>)")}}
A.bfa.prototype={
$1(d){var w=this.a
return w.pT(A.eeX(w,d))},
$S:z+23}
A.bh4.prototype={
$1(d){return d.length!==0},
$S:1}
A.bh5.prototype={
$0(){return""},
$S:41}
A.bgA.prototype={
$1(d){return this.a.qx(d,this.b+1)},
$S:36}
A.bgB.prototype={
$1(d){return typeof d=="string"&&D.b.S(d,"@")},
$S:36}
A.bgC.prototype={
$1(d){return this.a.qx(d,this.b+1)},
$S:36}
A.bgX.prototype={
$0(){this.b.al7(this.a.a)
return this.c?B.fp:null},
$S:526}
A.bgY.prototype={
$0(){var w,v,u,t,s=C.K(x.N,x.X)
for(w=this.a,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:259}
A.bgZ.prototype={
$0(){var w,v,u,t,s=C.K(x.N,x.X)
for(w=this.a,w=new C.by(w,C.N(w).i("by<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:259}
A.bh_.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:282}
A.bgW.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.bgV.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.S(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.K(x.N,x.z)
for(v=p.d,v=new C.by(v,C.N(v).i("by<1,2>")).gU(0);v.t();){t=v.d
u=t.a
s=t.b
w.n(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ad(0,B.bS)>=0&&A.zV(w,B.fp)){p.e.$0()
return p.f?B.fp:null}if(A.zV(w,B.or)){p.e.$0()
return p.r?B.or:null}s=p.a
if(s.a!=null&&A.e47(s.b,w)){o=s.a
o.toString
return A.efe(o,p.f,p.r)}p.e.$0()
r=A.ayP(w)
v=u&&v.ad(0,B.bS)>=0
u=p.c
if(v){v=s.d
q=o.ahm(u,w,!0,p.f,s.c,v,new A.bgT(s))}else q=o.aDd(u,w)
if(x._.b(q)){t=o.bTO(q,u.a)
s.a=t
s.b=r
return A.efe(t,p.f,p.r)}return q},
$S:526}
A.bgT.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+37}
A.bgU.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.e23()
u=v.m0()
v.Wb()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.ebw(t)}v=v.y
v===$&&C.e()
r=v}catch(s){v=C.a3(s)
if(v instanceof A.Rx){w=v
v=w.a
t=w.b
C.ml(v,t==null?C.pr():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:366}
A.bh2.prototype={
$1(d){var w=this.a
if(w.e)return
A.Dd(new A.bh1(w,d))},
$S:248}
A.bh1.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.mq(0,this.b)
u=u.b
w=u.m0()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.mq(0,v+1)},
$S:12}
A.bh3.prototype={
$1(d){var w=this.b
if(w.e)return
A.Dd(new A.bh0(w))
this.a.Jw(d,this.c)},
$S:38}
A.bh0.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.m0()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.mq(0,v+1)},
$S:12}
A.bgy.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.I(0,v)},
$S:0}
A.bgw.prototype={
$1(d){A.Dd(new A.bgv(this.a,this.b,this.c,d))},
$S:248}
A.bgv.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b3d(u.c,t)
t.c.mq(0,A.ayP(u.d))
t=t.d
w=t.m0()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.e()
t.mq(0,v+1)},
$S:12}
A.bgx.prototype={
$1(d){var w,v=this
if(d instanceof A.pI&&d.f===B.t9){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Dd(new A.bgu(v.b,v.c))
v.a.Jw(d,v.d.a)},
$S:38}
A.bgu.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.m0()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.mq(0,u+1)},
$S:12}
A.bgz.prototype={
$1(d){return J.a0(d)},
$S:25}
A.bgD.prototype={
$2(d,e){return new C.b2(d,A.ayP(e),x.d7)},
$S:1135}
A.bgE.prototype={
$2(d,e){return new C.b2(d,A.ayP(e),x.d7)},
$S:1136}
A.bh7.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.zV(v,B.or)
return new C.aXf(u,u?null:A.dRY(v))},
$S:1137}
A.bgF.prototype={
$1(d){return d===B.fp?null:d},
$S:175}
A.bgH.prototype={
$1(d){var w,v,u,t,s,r=C.K(x.N,x.z)
for(w=J.S(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.S(v[t],"@@")?D.b.aC(v[t],1):v[t]
r.n(0,s,w.h(d,t))}return r},
$S:1138}
A.bgS.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.zV(e,B.fp))this.c.b=!0},
$S:1139}
A.bgO.prototype={
$1(d){return C.ml(this.a,this.b)},
$S:1140}
A.bgP.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:20}
A.bgQ.prototype={
$2(d,e){this.a.b=!0
C.ml(d,e)},
$S:207}
A.bgR.prototype={
$1(d){return this.a},
$S:1141}
A.bgI.prototype={
$1(d){this.a.push(d)
return this.b&&A.zV(d,B.fp)},
$S:19}
A.bgK.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mE(w,w,v+" is invalid: "+C.n(e instanceof A.ic?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fp:w},
$S:1142}
A.bgL.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bPf(s.b[d],s.c,s.d)}catch(u){w=C.a3(u)
v=C.al(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.d3(new A.bgM(),new A.bgN(s.e,d),x.X)},
$S:527}
A.bgM.prototype={
$1(d){return d},
$S:175}
A.bgN.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1144}
A.bgJ.prototype={
$0(){var w=0,v=C.m(x.W),u,t=this,s,r,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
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
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:1145}
A.bh6.prototype={
$1(d){var w
if(d==null)return null
w=C.ci(this.a,x.N,x.z)
w.n(0,"event",d)
return w},
$S:1146}
A.bgG.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ad(0,B.bS)>=0&&J.jg(d,A.erR())){r.b.$0()
return null}q=r.c
w=C.K(x.N,x.X)
for(v=r.d,u=J.S(d),t=0;t<v.length;++t)w.n(0,v[t],u.h(d,t))
q.n(0,"context",w)
if(r.e){s=u.gam(d)
if(s!=null&&typeof s!="string")return null
q.n(0,"userMessage",s)}return q},
$S:1147}
A.dNB.prototype={
$1(d){return A.zV(d,this.a)},
$S:36}
A.dNC.prototype={
$1(d){return A.zV(d,this.a)},
$S:36}
A.dW5.prototype={
$3(d,e,f){return A.e3L(this.a.rH(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.dW6.prototype={
$1(d){return A.WG(this.a.rH(d))},
$S:z+16}
A.be4.prototype={
$3(d,e,f){return A.e3L(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.be5.prototype={
$1(d){return A.aKX(d)},
$S:255}
A.be3.prototype={
$1(d){var w
if(x.f.b(d)){w=J.S(d)
w=J.D(w.h(d,"type"),"object")&&!w.W(d,"properties")&&!w.W(d,"required")}else w=!1
return w},
$S:19}
A.boq.prototype={
$0(){var w,v,u,t=this.a
t.aCx()
w=t.a.b.e
v=t.c
v===$&&C.e()
u=t.aKT(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.e()
t.mq(0,x.P.a(u))}},
$S:12}
A.boU.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:20}
A.boI.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.ea_(d)
else w=u.e?A.eUl(d):d
v=A.dRj(w)
u=this.c
return u==null?new A.lY(v):new A.a1y(u,v)},
$S:z+40}
A.bot.prototype={
$1(d){this.a.an7(this.b,this.c.$1(d))},
$S:20}
A.bou.prototype={
b_9(d){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.S(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.Wg(r)?5:6
break
case 5:w=7
return C.b(s.T1(C.bX(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bPm(q.c.aZO(),m,new A.boC(n))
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
case 12:n=C.bX(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.Vl(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pT(A.Dv("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.k(u,v)}})
return C.l($async$$1,v)},
$1(d){return this.b_9(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.boC.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bov.prototype={
$1(d){return typeof d=="string"},
$S:36}
A.boD.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dB(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a8f(r.a,r.b,r.AL(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.S(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.ir(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.o9(r,p.AL(D.m.p(u)),u)
return v},
$S:z+42}
A.bow.prototype={
$1(d){this.a.an7(this.b,this.c.$1(d))},
$S:20}
A.box.prototype={
$1(d){return new A.o9(J.a0(d),this.a.a.c.x,null)},
$S:z+43}
A.bor.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.J)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aN(w,new A.bos()))},
$S:1149}
A.bos.prototype={
$1(d){return d==null},
$S:z+44}
A.boF.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.u:D.c.dY(w,0,v-1)
A.Dd(new A.boH(this.a,this.c,u))},
$S:0}
A.boH.prototype={
$0(){this.b.$1(new A.boG(this.a,this.c))},
$S:12}
A.boG.prototype={
$2(d,e){var w=C.I(this.b,x.N)
w.push(d)
return this.a.an7(w,e)},
$S:155}
A.boy.prototype={
$1(d){return typeof d!="string"},
$S:36}
A.boE.prototype={
$1(d){return d.a?null:A.eOL(d.b,this.a,this.b)},
$S:z+45}
A.boz.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:20}
A.boA.prototype={
$2(d,e){this.a.n(0,d,e)
return e},
$S:155}
A.boB.prototype={
$1(d){var w=this,v=C.I(w.c,x.N)
v.push(D.m.p(d.a))
return w.a.aKT(d.b,w.b,v,w.d)},
$S:1150}
A.boK.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:98}
A.boL.prototype={
$1(d){this.a.d===$&&C.e()
return A.qJ(this.b,"/$defs/"+d)},
$S:1}
A.boM.prototype={
$1(d){var w=this.a
if(!w.IA(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.lg(d),A.ess())}else w=!1
return w},
$S:98}
A.boN.prototype={
$1(d){this.a.d===$&&C.e()
return A.qJ(this.b,"/$defs/"+d)},
$S:1}
A.boO.prototype={
$1(d){return this.a.IA(d,this.b)},
$S:98}
A.boP.prototype={
$1(d){var w=this.a
if(!w.IA(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.lg(d),new A.boJ())}else w=!1
return w},
$S:98}
A.boJ.prototype={
$1(d){return J.D(J.w(d,"type"),"boolean")},
$S:98}
A.boQ.prototype={
$1(d){var w=this.a
if(!w.IA(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.lg(d),A.f2H())}else w=!1
return w},
$S:98}
A.boR.prototype={
$1(d){var w=this.a
if(!w.IA(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.lg(d),A.f2I())}else w=!1
return w},
$S:98}
A.boS.prototype={
$1(d){var w=this.a
if(!w.IA(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.lg(d),A.ess())}else w=!1
return w},
$S:98}
A.boT.prototype={
$1(d){return J.D(J.w(d,"type"),"object")},
$S:98}
A.bop.prototype={
$1(d){return this.a.a4Z(d,this.b,this.c).e},
$S:19}
A.boo.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cL(d,x.N,x.X)
v=r.a
v.d===$&&C.e()
u=x.d
if(A.qJ(C.a([w],u),"/$defs/DataBinding")||A.qJ(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bWF(w)
if(t!=null){D.c.ar(t,r)
return}s=v.bPA(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:20}
A.dRk.prototype={
$2(d,e){return new C.b2(d,A.dRj(e),x.eB)},
$S:1151}
A.dRl.prototype={
$2(d,e){return new C.b2(d,A.dRj(e),x.kF)},
$S:1152}
A.dPm.prototype={
$1(d){var w=J.fT(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:36}
A.bzk.prototype={
$1(d){var w=this.a
w.a4W(new A.bz3(w,d))},
$S:z+13}
A.bz3.prototype={
$0(){return this.a.bIa(this.b)},
$S:0}
A.bzl.prototype={
$1(d){var w=this.a
w.a4W(new A.bz2(w,d))},
$S:2}
A.bz2.prototype={
$0(){return this.a.bIb(this.b)},
$S:0}
A.bzm.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.afB()},
$S:0}
A.bzi.prototype={
$0(){return C.as(x.N)},
$S:523}
A.bzj.prototype={
$1(d){return d.Q||!this.a.d.W(0,d)},
$S(){return this.a.$ti.i("C(jn<1>)")}}
A.bzn.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.e()
t.uX(0)
t=u.z
t===$&&C.e()
t.uX(0)
u.Q=null
u.c.mq(0,null)
t=u.d
t=C.I(new C.bz(t,C.N(t).i("bz<1>")),u.$ti.i("jn<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.J)(t),++v)u.PZ(t[v])
u.w.a9(0)
u.x.a9(0)
u.r.a9(0)
u.cx.a9(0)
u.cy.a9(0)
u.db.a9(0)
u.ax=!1},
$S:12}
A.bzg.prototype={
$2(d,e){return d.a===this.a},
$S:1153}
A.bz6.prototype={
$0(){return C.as(this.a.$ti.i("jn<1>"))},
$S(){return this.a.$ti.i("cs<jn<1>>()")}}
A.bz7.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:287}
A.bz8.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:287}
A.bz9.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:287}
A.bza.prototype={
$1(d){var w=this.a
w.a4W(new A.bz5(w,this.b))},
$S:244}
A.bz5.prototype={
$0(){return this.a.a3h(this.b)},
$S:0}
A.bzh.prototype={
$0(){return C.as(this.a.$ti.i("jn<1>"))},
$S(){return this.a.$ti.i("cs<jn<1>>()")}}
A.bz_.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jn<1>)")}}
A.bz0.prototype={
$0(){return C.as(this.a.$ti.i("jn<1>"))},
$S(){return this.a.$ti.i("cs<jn<1>>()")}}
A.bz1.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jn<1>)")}}
A.bz4.prototype={
$3(d,e,f){var w,v=this,u=new C.W(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.n(0,u,r)
t=d.b
if(t==null)t=r
w=new C.ct([v.b.a,new C.aJ(d.a,t,d.c),e,f])
if(v.c.W(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1155}
A.bzd.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.iG(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.bzf.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.W(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.n(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.ct([i,new C.aJ(d.a,r,d.c),e,f])
v=null
try{v=l.b.bnu(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.N(i),p=new C.by(i,r.i("by<1,2>")).gU(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.agV(u.b,!1)}for(i=new C.bz(i,r.i("bz<1>")).aUA(0,C.a([w],x.mg)),i=new C.XR(J.ag(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.n(0,t,s)
p.kd(o.a0n(s))}}p.kd(l.f)
throw q}if(v!=null){if(j.z.W(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.n(0,m,(i==null?0:i)+1)}l.e.n(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("jn<1>?(+(c,p?,c?),c,c{index:p?})")}}
A.bze.prototype={
$1(d){return d.f!==B.o2&&d.b===this.b},
$S(){return this.a.$ti.i("C(jn<1>)")}}
A.bzc.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.o9){if(this.a.cy.E(0,e))$.ezh().cv(D.iV,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.ag(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.o9?e:v)}else if(x.f.b(d))for(w=J.dw(d),w=w.gU(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.bk(t.a)
r=$.ezO()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.R.bn(s,null)+"]"
this.$2(t.b,e+q)}},
$S:285}
A.bzb.prototype={
$1(d){return d.f===B.Hb&&d.d===this.b.d},
$S(){return this.a.$ti.i("C(jn<1>)")}}
A.dNZ.prototype={
$1(d){var w=B.d1k.h(0,d.h(0,0))
w.toString
return w},
$S:13}
A.dRo.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.aq(w),u=v?J.w(w,d):null,t=A.e9p(u,J.w(this.c,d))
if(!v||!A.e0W(t,u))this.a.a=!1
return t},
$S:527}
A.dRR.prototype={
$1(d){return C.aU(d.a,A.e9B(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1156}
A.bJu.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.dYn(d))if(w.a==null)w.a=d},
$S:z+47}
A.bJz.prototype={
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
if(s!=null)A.erd(s,d,f)},
$S:z+48}
A.bJw.prototype={
$0(){return this.a.a},
$S:z+17}
A.bJv.prototype={
$0(){return this.a.b},
$S:z+17}
A.bJx.prototype={
$1(d){return A.aKX(d)},
$S:255}
A.bJy.prototype={
$0(){return this.a.a},
$S:z+17}
A.bJr.prototype={
$3(d,e,f){return A.e3L(this.a.rH(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.bJs.prototype={
$1(d){var w=this.a
if(d===w.a)return A.WG(w)
return A.WG(this.b.rH(d))},
$S:z+16}
A.bJt.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.WG(v)
throw C.y(A.avJ("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.e0s.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:13}
A.dVu.prototype={
$2(d,e){var w=this,v=A.eoz(d,w.a,w.b,new A.dVv(w.c),new A.dVw(w.e),e,w.d,w.f)
if(v instanceof A.mc)throw C.y(v)},
$S:1157}
A.dVv.prototype={
$1(d){return this.a.h(0,d)},
$S:164}
A.dVw.prototype={
$1(d){return this.a.h(0,d)},
$S:164}
A.dRL.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dWj.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.avL("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bv(0),B.aN,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.ag(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.eHm(w,!0,x.N)
p.push(s)
throw C.y(A.Du("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aN,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.I(0,d)},
$S:528}
A.dNh.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.W(0,d))return
w=j.b
v=C.a([new C.a3s([d,0,J.kw(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gam(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.avL(h+u,i,g,D.u,B.aN,i,i,i))
v[l-1]=new C.a3s([s[0],q-1,r,p])
v.push(new C.a3s([n,0,J.kw(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.avL(h+u,i,g,D.u,B.aN,i,i,i))
p+=k}if(!o){f.n(0,s[0],p)
v.pop()}}},
$S:2}
A.dVx.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.avL("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.u,B.aN,m,m,m))
if(x.j.b(d)){for(w=J.S(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.dw(d),w=w.gU(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.S(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.W(d,"version")
else w=!1
if(w){w=J.S(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.ecW()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cU(q,m,j,C.a([A.NK("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gc0(s),w=w.gU(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.D(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.W(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.ecW()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cU(k+o+"'",m,j,B.aN,m,m,m))
for(w=v.gc0(d),w=w.gU(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1159}
A.bB5.prototype={
$1(d){return A.aKX(d)},
$S:255}
A.bB7.prototype={
$1(d){var w=C.a5(d,"~","~0")
return"/"+C.a5(w,"/","~1")},
$S:7}
A.bBa.prototype={
$1(d){return A.aKX(d)},
$S:255}
A.bB6.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.S(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fx(J.iZ(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.Qq[t])
if(u.b(s))J.kv(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.S(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a5B(q,8)))},
$S:20}
A.bBb.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cL(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.S(t,"#/$defs/")){s=D.b.aC(t,8)
if(h.a.E(0,s)&&h.b.W(0,s)){r=h.b
r.n(0,s,h.$1(r.h(0,s)))}}r=C.K(w,v)
for(q=u.gc0(u),q=q.gU(q),p=x.j,o=h.c;q.t();){n=q.gC(q)
m=n.a
A:{if("required"===m&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.ag(p.a(n))
while(n.t()){k=n.gC(n)
if(!o.k(0,k))l.push(k)}n=l
break A}if("properties"===m&&g.b(n.b)){l=C.K(w,v)
n=n.b
n.toString
n=J.dw(g.a(n))
n=n.gU(n)
while(n.t()){j=n.gC(n)
i=j.a
if(!o.k(0,i)){i.toString
l.n(0,C.bk(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.ag(p.a(n))
while(n.t())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.n(0,m,n)}return r},
$S:175}
A.bB9.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gacQ(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cL(r,x.N,x.X)
if(t.e)w=B.d1z
else w=A.eJ0(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.ci(s,t,r)
r=C.K(t,r)
if(q!=null)r.v(0,q)
r.n(0,u,w)
v.n(0,"$defs",r)
return v},
$S:259}
A.c1G.prototype={
$1(d){return this.a.Nt()},
$S:z+50}
A.chE.prototype={
$1(d){var w=this.a,v=w.e,u=C.a2(v).i("ab<1,+(p,C)>")
v=C.I(new C.ab(v,A.esW(),u),u.i("at.E"))
if(!C.fD(v,w.f))w.Nt()},
$S:288}
A.chG.prototype={
$1(d){return d.a>0},
$S:1161}
A.chF.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.W(u,t):new C.W(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.chH(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.F
l=w.d
w=w.e
if(w===D.as&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.eFT(k,w,v,h,l,t,8,h,h,D.j)},
$S:130}
A.chH.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.P:D.ap
s=r.c&&v===0?r.f:1/0
return new C.hh(new C.bR(v,t,new C.b6(new C.aE(0,s,0,1/0),r.r[d],q),q),new A.abZ(u.a))},
$S:1163}
A.e1A.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.eW_(v)
if(d.h(0,1)==null)v=w
else{v=$.eyr()
v=v+w+v}return v},
$S:13}
A.e1B.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:13}
A.dQk.prototype={
$1(d){return C.n(d.b[1])+$.eyl()},
$S:13}
A.dQl.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dQm.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dRn.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.al
else w=w?q:v.w
t=p.b>0?D.bG:q
s=p.a>0?D.to:q
p=p.d
r=p?"monospace":q
return C.ae(q,q,q,q,s,q,q,q,r,p?B.cee:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1164}
A.dRm.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bB(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dPa.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.fd(w.charCodeAt(0)+57344)},
$S:13}
A.dO_.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.ps(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:13}
A.dU1.prototype={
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
$S:1165}
A.dU0.prototype={
$1(d){var w=null
return d==null?w:C.ae(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1166}
A.dU_.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1167}
A.cvJ.prototype={
$1(d){var w=this.a
w.aNH()
w.Nt()},
$S:288}
A.cvI.prototype={
$1(d){return this.a.Nt()},
$S:20}
A.dMJ.prototype={
$2(d,e){return A.eTQ(d,e,this.a.c)},
$S:z+51}
A.c7S.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sfb(v.f.$4(u.e,w,s.a.d,new A.c7R(w)))
t.a=!1}else s.Nt()},
$S:12}
A.c7R.prototype={
$1(d){return A.e5I(d,null,this.a.c)},
$S:z+52}
A.dZ5.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bPj.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bPi())},
$S:4}
A.bPi.prototype={
$0(){},
$S:0}
A.bPk.prototype={
$0(){},
$S:0}
A.bhq.prototype={
$0(){var w,v=this.a,u=$.ebQ(),t=v.ad(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.e2K()
w=u.a2(0,t).ad(0,$.eyJ())
if(w===0){if(t.c===0)C.az(B.KU)
v=new A.pV(u.aCy(t),v.b-1)}else break}return v},
$S:z+53}
A.dzD.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.gi8()===B.iX)w.tx()
else if(w.gi8()===D.fY)w.Jm(D.fY)},
$S:4}
A.dzi.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iC(q,0)
r=r.ch
w=r.length===0?null:D.c.gam(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.U("\\s+",!0,!1,!1,!1)
r[q-1]=new F.l1(p,D.b.q(C.a5(u+" "+v,t," ")),w.c)}else r.push(new F.l1(p.a,v,s.c))},
$S:0}
A.dyF.prototype={
$2(d,e){return D.m.ad(e.d,d.d)},
$S:z+56}
A.dyG.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dzd.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dze.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dzf.prototype={
$0(){},
$S:0}
A.dzg.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dzc.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a9(w.ay)
D.c.a9(w.ch)
w.f=null
w.d=D.fY},
$S:0}
A.dy5.prototype={
$0(){var w,v,u=this.a,t=this.b
u.cx=t.a
w=u.ch
D.c.a9(w)
t=t.c
D.c.v(w,t)
w=u.ay
D.c.a9(w)
v=t.length
D.c.v(w,v>4?D.c.ft(t,v-4):t)
u.f=null
u.d=D.fY},
$S:0}
A.dyO.prototype={
$0(){var w=this.a,v=w.CW,u=C.a2(v).i("V<1>")
v=C.I(new C.V(v,new A.dyN(this.b),u),u.i("L.E"))
return w.CW=v},
$S:0}
A.dyN.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.dyP.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dza.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bHM()},
$S:0}
A.dzb.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.CW[e],s=u.cx,r=new C.aN(C.iQ(t.d,0),0,!1),q=C.r(12)
s=t.a===s?D.o.j(0.16):D.K
w=C.d(t.b,v,1,D.x,v,v,C.ae(v,v,D.f,v,v,v,v,v,v,v,v,v,v,v,D.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return C.is(!1,v,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,new A.dz8(u,this.b,t),!1,v,v,new C.bl(q,D.A),v,v,C.d(D.b.aP(D.m.p(C.dk(r)),2,"0")+"/"+D.b.aP(D.m.p(C.cO(r)),2,"0")+"/"+C.cW(r),v,v,v,v,v,B.axa,v,v,v),s,w,C.bd(v,v,v,v,B.bzU,v,v,new A.dz9(u,t),v,v,v,"Excluir conversa",v),v)},
$S:251}
A.dz9.prototype={
$0(){return this.a.Qf(this.b)},
$S:0}
A.dz8.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bdg(this.c)},
$S:0}
A.dyb.prototype={
$4(d,e,f,g){var w=x.eR
return C.hd(g,new C.b_(C.dr(D.aw,e,null),new C.aL(D.zL,D.G,w),w.i("b_<bp.T>")),null,!0)},
$S:107}
A.dya.prototype={
$3(d,e,f){var w=null
return new C.bK(D.a2,w,w,C.b3(!1,D.H,!0,w,this.a.aHT(new A.dy9(d)),D.h,D.K,0,w,w,w,w,w,D.T),w)},
$C:"$3",
$R:3,
$S:292}
A.dy9.prototype={
$0(){return C.af(this.a,!1).cb()},
$S:0}
A.dyX.prototype={
$1(d){var w=this.a
if(w.c==null||w.dx==null)return
w.l(new A.dyW(w))
if(w.ax<=0)w.a0S(!0)},
$S:44}
A.dyW.prototype={
$0(){return this.a.ax--},
$S:0}
A.dyJ.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dyk.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.dyL.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.dyM.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dyc.prototype={
$1(d){return d.b===D.u4},
$S:530}
A.dyd.prototype={
$0(){return J.eL(this.a)},
$S:531}
A.dye.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dyf.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.eaN(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dyg.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.tz?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dzy.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a9(w.ay)},
$S:0}
A.dzz.prototype={
$0(){return this.a.r=null},
$S:0}
A.dyK.prototype={
$0(){return this.a.e=E.Aq},
$S:0}
A.dzh.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.wr},
$S:0}
A.dz_.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.dz0.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.dz1.prototype={
$0(){var w=this.a
w.f=null
D.c.a9(w.ay)
w.x=!0
w.e=E.oe},
$S:0}
A.dz3.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.dyY(v,d))
if(d===E.tj){w=v.at
if(w!=null)w.V(0)
w=v.p2
if(w!=null)w.V(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.dyY.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.dz4.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a4a(d)},
$S:z+61}
A.dz2.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.dyZ(w,d))},
$S:2}
A.dyZ.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.dz5.prototype={
$0(){return this.a.w=!0},
$S:0}
A.dz6.prototype={
$0(){var w=this.a,v=C.U("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.eaN(this.c===B.iX):u
w.e=E.wr},
$S:0}
A.dz7.prototype={
$0(){return this.a.x=!1},
$S:0}
A.dyV.prototype={
$1(d){return this.a.Cm()},
$S:44}
A.dyh.prototype={
$1(d){var w=this.a
return new A.Ur(w.fr,w.fx,A.etO(),w.a.y,null)},
$S:z+62}
A.dyi.prototype={
$0(){var w,v=this.a
v.d=B.rY
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.dy8.prototype={
$1(d){var w=null,v=C.ad(d,D.bw,x.l).w
return C.v(w,C.x(C.a([C.v(w,B.bwy,D.h,w,w,new C.t(D.o.j(0.15),w,C.ai(D.o.j(0.3),1),w,w,w,D.af),w,48,w,w,w,w,w,48),D.a8,B.ekD,D.ai,B.etP,D.by,new C.a9(1/0,48,C.cK(B.ejt,w,new A.dy6(this.a,d),C.c_(D.o,w,w,w,w,D.f,w,w,w,w,new C.bl(C.r(999),D.A),w,w,Aw.IO)),w),C.ds(B.ek8,w,w,w,new A.dy7(d),w,w)],x.p),D.i,w,D.d,D.F,0,D.j),D.h,w,w,B.aJW,w,w,w,w,new C.P(20,20,20,20+v.r.d),w,w,w)},
$S:293}
A.dy6.prototype={
$0(){C.af(this.b,!1).aK(null)
this.a.a.d.$0()},
$S:0}
A.dy7.prototype={
$0(){C.af(this.a,!1).aK(null)
return null},
$S:0}
A.dyj.prototype={
$1(d){return new A.a2v(this.a.ch,null)},
$S:z+63}
A.dzC.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.etK()
else if(w.f===y.V)v.gw7().FP().b9(new A.dzB(w),x.iV)},
$S:66}
A.dzB.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dzA(w))}},
$S:128}
A.dzA.prototype={
$0(){return this.a.f=null},
$S:0}
A.dzn.prototype={
$3(d,e,f){return B.b_c},
$S:71}
A.dzo.prototype={
$0(){var w=this.a
w.yt()
w.a.c.$0()},
$S:0}
A.dzp.prototype={
$0(){C.wm()
this.a.a4b(B.iX)},
$S:0}
A.dzr.prototype={
$3(d,e,f){return B.bzb},
$S:135}
A.dzq.prototype={
$0(){C.wm()
this.a.a4b(D.fY)},
$S:0}
A.dzs.prototype={
$0(){H.pY()
this.a.GQ()},
$S:0}
A.dyT.prototype={
$1(d){return this.a.bVH(d,this.b)},
$S:60}
A.dyR.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:532}
A.dyS.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.k.K(v.ok*d.d,1,u)
v.k3=w
this.b.b3a(w).c4(new A.dyQ())},
$S:533}
A.dyQ.prototype={
$1(d){},
$S:15}
A.dyU.prototype={
$3(d,e,f){return D.ba},
$S:70}
A.dzu.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dzv.prototype={
$1(d){},
$S:15}
A.dzw.prototype={
$1(d){},
$S:15}
A.dzx.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dzt(w))
w.Cm()},
$S:0}
A.dzt.prototype={
$0(){return this.a.p1=null},
$S:0}
A.dyy.prototype={
$0(){return this.a.aC8()},
$S:0}
A.dyz.prototype={
$0(){return this.a.aC8()},
$S:0}
A.dyA.prototype={
$0(){var w,v,u
H.pY()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gam(v).b
else{v=w.fy
u=v==null?"":v}A.eZq(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.dyB.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.pY()
w=2
return C.b(A.e9D("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.dyx(t))}return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
A.dyx.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.dyC.prototype={
$0(){H.pY()
this.a.GQ()},
$S:0}
A.dyD.prototype={
$0(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.pY()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.bcT:D.a2O
w=7
return C.b(q.YP(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.dyv(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.dyw(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$0,v)},
$S:3}
A.dyv.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.dyw.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dyE.prototype={
$0(){H.pY()
this.a.ax5()},
$S:0}
A.dyI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ad(d,D.X,x.l).w.a.b-430),m=this.a
switch(m.gi8().a){case 1:o=m.bmR(d)
break
case 2:o=m.bmS(d,o)
break
case 3:o=C.ad(d,D.X,x.l).w.a.a>=640
w=o?20:16
v=G.hb.j(0.9)
u=C.r(24)
t=C.ai(K.jo,1)
s=D.o.j(0.2)
r=C.r(8)
r=C.v(p,B.bvv,D.h,p,p,new C.t(s,p,C.ai(D.o.j(0.3),1),r,p,p,D.l),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.F(C.a([r,D.N,C.a1(C.x(C.a([C.d(s.b+" ("+s.c+")",p,1,D.x,p,p,B.e6d,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,A6.AZ,p,p,p)],q),D.n,p,D.d,D.e,0,D.j),1),C.ds(B.ejE,p,p,p,m.gax2(),p,C.hU(p,p,K.jo.j(0.8),p,p,p,p,p,p,p,p,D.cb,p,p,p,D.hY,p,D.fS,p,new C.bl(C.r(8),new C.av(D.y2.j(0.6),1,D.D,-1)),p,p,p,D.eu,p,p))],q),D.i,p,D.d,D.e,0,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.a0j,new C.b6(B.aJE,C.dp(C.d(r,p,p,p,p,p,C.ae(p,p,D.f_,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.E,p,p,p,p,!1,D.B),p)],q)
o=m.e
if(o===E.l2||o===E.j4)D.c.v(s,C.a([B.a0j,C.F(C.a([V.Pp,D.N,C.a1(C.d(o===E.j4?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,Ae.wB,p,p,p),1),B.fvh],q),D.i,p,D.d,D.e,0,p)],q))
o=new C.b6(S.n8,C.v(p,C.x(s,D.n,p,D.d,D.F,0,D.j),D.h,p,p,new C.t(v,p,t,u,B.cny,p,D.l),p,p,p,p,new C.P(w,w,w,w),p,p,p),p)
break
case 0:o=D.ba
break
default:o=p}return C.dp(new C.b6(new C.aE(0,1/0,n,1/0),C.aP(o,p,p,p),p),p,D.E,p,D.cg,p,p,!1,D.B)},
$S:176}
A.dyH.prototype={
$0(){return this.a.a4b(B.iX)},
$S:0}
A.dyo.prototype={
$0(){var w=this.a
return w.Jm(w.gi8())},
$S:0}
A.dyp.prototype={
$0(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gw7().FP(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.dyn(s))
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:3}
A.dyn.prototype={
$0(){return this.a.f=null},
$S:0}
A.dyq.prototype={
$0(){var w=this.a
w.a1p()
w.tx()},
$S:0}
A.dyr.prototype={
$0(){return this.a.a4b(D.fY)},
$S:0}
A.dys.prototype={
$3(d,e,f){var w=null,v=D.b.q(e.a).length===0,u=D.o.j(v?0.4:1)
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,B.dX2,D.b8,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.dym(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.b8,w,w,D.T)},
$S:1176}
A.dym.prototype={
$0(){var w=this.a
return w.akI(w.db.a.a)},
$S:0}
A.dyu.prototype={
$2(d,e){return D.N},
$S:11}
A.dyt.prototype={
$2(d,e){var w=null,v=G.hb.j(0.9),u=this.b
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,new C.B(D.fh,C.F(C.a([B.bw0,D.b_,C.d(u[e],w,w,w,w,w,U.oi,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),w),D.bd,!0,w,w,w,w,w,w,w,w,w,w,w,new A.dyl(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lA(L.n7),w,w,D.T)},
$S:76}
A.dyl.prototype={
$0(){return this.a.akI(this.b[this.c])},
$S:0}
A.dzk.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.pY()
w.l(new A.dzj(w,v))},
$S:0}
A.dzj.prototype={
$0(){return this.a.w=this.b.aQV()},
$S:0}
A.dzl.prototype={
$0(){C.wm()
this.a.yt()},
$S:0}
A.dzm.prototype={
$0(){H.pY()
var w=this.a
w.Jm(w.gi8())},
$S:0}
A.cw0.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.b_)
r=u.a.c?4:6
q=w[t]
p=u.gty().x
p===$&&C.e()
o=new C.ao(999,999)
s.push(C.v(n,n,D.h,n,n,new C.t(D.o,n,n,new C.aD(o,o,o,o),n,n,D.l),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.F(l,D.i,n,D.d,D.F,0,n)},
$S:178}
A.cMH.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cMI.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cMK.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aN(d.f,new A.cMJ(w))},
$S:1179}
A.cMJ.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cMP.prototype={
$0(){C.af(this.a,!1).aK(null)
return null},
$S:0}
A.cMQ.prototype={
$1(d){return this.a.l(new A.cMO())},
$S:2}
A.cMO.prototype={
$0(){},
$S:0}
A.cMR.prototype={
$0(){C.uN()
var w=this.a
w.l(new A.cMN(w,this.b))
w.D8()},
$S:0}
A.cMN.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cMS.prototype={
$1(d){var w=this.a
w.l(new A.cMM())
w.D8()},
$S:2}
A.cMM.prototype={
$0(){},
$S:0}
A.cMT.prototype={
$0(){C.uN()
var w=this.a
w.l(new A.cML(w,this.b))
w.D8()},
$S:0}
A.cML.prototype={
$0(){var w=this.b
this.a.gSt().sd8(0,w)
return w},
$S:0}
A.cMU.prototype={
$0(){var w,v,u
C.wm()
w=this.a
v=w.gCL()
u=D.b.q(w.gSt().a.a)
w=w.r
if(w.length===0)w=null
C.af(this.b,!1).aK(new A.aHS(v,u,w))},
$S:0}
A.cnA.prototype={
$1(d){return D.b.aP(D.m.p(d),2,"0")},
$S:31}
A.cnB.prototype={
$0(){C.af(this.a,!1).aK(null)
return null},
$S:0}
A.cnD.prototype={
$2(d,e){return D.z},
$S:11}
A.cnC.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.eD:D.o.j(0.1),s=C.r(16),r=u?"Professor":"Voc\xea",q=new C.aN(C.iQ(v.c,0),0,!1)
return C.v(w,C.x(C.a([C.d((r+" \xb7 "+(D.b.aP(D.m.p(C.jp(q)),2,"0")+":"+D.b.aP(D.m.p(C.kP(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.e1Q,w,w,w),D.aa,new X.jH(C.d(v.b,w,w,w,w,w,B.ecn,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new C.t(t,w,w,s,w,w,D.l),w,w,w,w,Ad.ed,w,w,w)},
$S:138}
A.cnE.prototype={
$0(){var w=this.a
return w.Pv(this.b,A.f5t(w.c),w.gaI7()+".pdf","application/pdf")},
$S:0}
A.cnF.prototype={
$0(){var w=this.a
return w.Pv(this.b,new Uint8Array(C.jb(D.cU.bL(A.et9(w.c)))),w.gaI7()+".txt","text/plain")},
$S:0}
A.cnG.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.pY()
w=2
return C.b(C.oa(new C.mP(A.et9(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a0(x.aU).f.aQ(B.dYP)
return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
A.dZy.prototype={
$5$acao$rotuloAcao(d,e,f,g,h){var w=C.K(x.N,x.X)
w.n(0,"id",d)
w.n(0,"component","Card")
w.n(0,"child",d+"Coluna")
w.n(0,"_titulo",e)
w.n(0,"_texto",f)
if(g!=null)w.n(0,"_acao",g)
if(h!=null)w.n(0,"_rotuloAcao",h)
return w},
$3(d,e,f){return this.$5$acao$rotuloAcao(d,e,f,null,null)},
$S:1180}
A.cBd.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cBc(w,d))},
$S:z+66}
A.cBc.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cP(w,new A.cBa(v))
w.push(v)},
$S:0}
A.cBa.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cBe.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cBb(w,d))},
$S:2}
A.cBb.prototype={
$0(){return D.c.cP(this.a.r,new A.cB9(this.b))},
$S:0}
A.cB9.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cB_.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cAZ.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cB2.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cB3.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return Ar.mG(C.a([C.ds(AK.ok,w,w,w,new A.cB0(d),w,w),C.cK(B.euk,w,new A.cB1(d),w)],x.p),w,v,w,w,B.eus)},
$S:z+68}
A.cB0.prototype={
$0(){C.af(this.a,!1).aK(!1)
return null},
$S:0}
A.cB1.prototype={
$0(){C.af(this.a,!1).aK(!0)
return null},
$S:0}
A.cB4.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cB5.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a5(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cB6.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cB7.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cB8.prototype={
$0(){return C.dy(this.a)},
$S:0}
A.dSt.prototype={
$1(d){return C.r4(D.v,new A.acj(this.a,this.b,null),0.92,null)},
$S:233}
A.e_1.prototype={
$1(d){var w=new C.aN(C.iQ(d,0),0,!1)
return D.b.aP(D.m.p(C.jp(w)),2,"0")+":"+D.b.aP(D.m.p(C.kP(w)),2,"0")},
$S:31}
A.e_0.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.e_R.prototype={
$1(d){return D.b.aP(D.m.p(d),2,"0")},
$S:31}
A.e_U.prototype={
$1(d){var w=new C.aN(C.iQ(d,0),0,!1),v=this.a
return C.n(v.$1(C.jp(w)))+":"+C.n(v.$1(C.kP(w)))},
$S:31}
A.e_S.prototype={
$1(d){var w=C.a5(d,"\\","\\\\")
w=C.a5(w,"(","\\(")
w=C.a5(w,")","\\)")
w=C.a5(w,"\xb7","-")
w=C.a5(w,"\u2014","-")
w=C.a5(w,"\u2013","-")
w=C.a5(w,"\u2026","...")
w=C.a5(w,"\u201c",'"')
w=C.a5(w,"\u201d",'"')
w=C.a5(w,"\u2018","'")
return C.a5(w,"\u2019","'")},
$S:7}
A.e_Y.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){for(t=D.b.dv(w[u],C.U("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.a_(r,0,e))
r=D.b.aC(r,e)}}m.push(r)}return m},
$S:534}
A.e_W.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.e_V.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gam(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1183}
A.e_X.prototype={
$1(d){return this.a.push(D.fz.bL(d))},
$S:2}
A.e_T.prototype={
$1(d){return this.a.E(0,D.fz.bL(d))},
$S:2}
A.bok.prototype={
$1(d){return d instanceof A.vo&&d.a!==!0},
$S:z+70}
A.bol.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bom.prototype={
$1(d){return d.c},
$S:z+72}
A.bbB.prototype={
$0(){var w=0,v=C.m(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.K(q,q)
o=t.a
if(o==null)o=t.b.Yj(x.r)
q=t.b
q.Yj(x.kL)
p.n(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gahC().B2(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.Yl(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.n(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaVZ()
if(r)p.n(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.eas(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:482}
A.bfJ.prototype={
$1(d){return d.aJ()},
$S:z+73}
A.e_K.prototype={
$0(){var w=this.a
C.n(w)
return new A.SS(w,!1,null)},
$S:z+74}
A.bhJ.prototype={
$1(d){return d.aJ()},
$S:z+114}
A.bme.prototype={
$0(){var w=this.a,v=new A.IT(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.cfr(v,new A.bmd(),x.r)
return v},
$S:z+77}
A.bmd.prototype={
$1(d){return d.a1z()},
$S:z+78}
A.bxj.prototype={
$0(){return new A.a4l(this.a.a.a)},
$S:z+79}
A.bxi.prototype={
$1(d){var w,v=$.e5z.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bh(J.w(w,"token")))}},
$S:46}
A.bxk.prototype={
$0(){return A.eHY(this.a)},
$S:z+80}
A.bm5.prototype={
$1(d){var w=0,v=C.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.ad2(),$async$$1)
case 7:q=f
n=A.ebJ(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a3(l)
if(n instanceof C.i0){p=n
u=A.ebJ(p,null)
w=1
break}else{o=n
n=A.ebJ(new C.i0("error",J.a0(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$1,v)},
$S:1184}
A.cQ1.prototype={
$1(d){var w=this.a
if(w.c!=null)w.a.toString},
$S:4}
A.cQ2.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b
r.r=r.r+q
w=r.f
v=r.e.length-w.length
u=r.w
t=r.a
if(v>0){s=Math.min(3,v/14)
s=r.w=u+q*t.f*(1+s)
q=s
for(;;){if(!(q>=1&&w.length<r.e.length))break
w.push(r.r)
q=--r.w}}else r.w=Math.min(1,u+q*t.f)},
$S:0}
A.cw2.prototype={
$0(){var w=this,v=w.a/10*3.141592653589793*2,u=w.b,t=w.c
return w.d.ak(0,Ai.BM(v,w.e*(1+w.f*(Math.sin(v*2+u*1.3+t)*0.5+Math.sin(v*3-u*1.7+t*2.3)*0.5))))},
$S:535}
A.cw3.prototype={
$2(d,e){var w,v,u=this
if(e<0.02)return
w=u.d
$.ar()
v=C.aC()
v.b=D.aB
v.c=2+3*u.f*(1-d)
v.r=u.a.d[1].j(e*0.5*Math.sin(u.r*3.141592653589793)).gB(0)
u.b.aX(u.c,w+(u.e*0.96-w)*d,v)},
$S:297}
A.bs7.prototype={
$1(d){return"default"},
$S:7}
A.bzv.prototype={
$1(d){return d.Q},
$S:z+29}
A.bzw.prototype={
$1(d){return d.ax},
$S:z+29}
A.bzx.prototype={
$0(){},
$S:0}
A.e2h.prototype={
$1(d){return A.eac(A.esV(d))},
$S:25}
A.e2i.prototype={
$1(d){return A.eac(A.e9R(d))},
$S:25}
A.e2j.prototype={
$1(d){return"fallback"},
$S:25}
A.dX5.prototype={
$1(d){return C.ej(d)!=null&&C.ej(d+"T00:00:00Z")==null&&C.ej("0000-01-01T"+d)==null},
$S:1}
A.dX6.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cK(w,new A.dX4())},
$S:1}
A.dX4.prototype={
$1(d){var w=C.bb(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.dX7.prototype={
$1(d){var w
try{C.e6S(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.bt9.prototype={
$1(d){if(C.hG(d))return d
return x.G.a(d)},
$S:1187}
A.bzA.prototype={
$2(d,e){return new C.b2(C.bk(d),J.dB(x.j.a(e),x.N),x.cW)},
$S:1188}
A.bKi.prototype={
$2(d,e){var w,v,u,t
if(C.hG(e)){C.bk(d)
w=x.N
v=x.X
if(e)u=C.K(w,v)
else{t=x.z
u=C.a6(["not",C.K(t,t)],w,v)}return new C.b2(d,u,x.fE)}return new C.b2(C.bk(d),x.G.a(e),x.fE)},
$S:1189}
A.bKb.prototype={
$2(d,e){if(C.bh(J.w(d,"$id"))!=null)this.a.b.n(0,e.FI(),d)},
$S:1190}
A.bKa.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.w(d,"$id"))!=null)return
w=J.S(d)
v=u.c
if(C.bh(w.h(d,"$anchor"))===v||C.bh(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.ag(w.geN(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.ag(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:536}
A.dRX.prototype={
$1(d){A.eqW(d,this.a.a,this.b)},
$S:288}
A.dRW.prototype={
$1(d){var w,v,u,t
for(w=J.ag(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:445}
A.bKd.prototype={
$1(d){return $.b7H().$2(this.a,d)},
$S:19}
A.bKf.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bKg.prototype={
$1(d){return D.c.hi(B.agC,new A.bKe(d))},
$S:z+84}
A.bKe.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bKh.prototype={
$1(d){return d.c},
$S:z+85}
A.bKc.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.w(d,"$id"))!=null)return
w=J.S(d)
if(C.bh(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.ag(w.geN(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.ag(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:536}
A.c0r.prototype={
$1(d){return d.b===J.w(this.a,"error")},
$S:z+86}
A.c0s.prototype={
$1(d){return'["'+d+'"]'},
$S:7}
A.bjL.prototype={
$0(){var w=this.a
if($.nX!==w)A.f9b()
w.aRZ()
$.nX=this.b
if(((w.e&=4294967294)&8)!==0)w.apv()
A.dWv()
return null},
$S:0}
A.bF7.prototype={
$0(){this.a.gats()},
$S:12}
A.bF8.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.nX
$.nX=null
try{this.b.$1(v)}finally{$.nX=u}},
$S:12}
A.bF9.prototype={
$0(){this.a.gat0()},
$S:12};(function aliases(){var w=A.lY.prototype
w.b6_=w.u
w=A.asZ.prototype
w.b9O=w.m
w=A.at7.prototype
w.b9V=w.m
w=A.awU.prototype
w.b4n=w.aJ
w=A.nE.prototype
w.BC=w.aJ
w=A.aty.prototype
w.baB=w.ah
w.baC=w.m
w=A.atW.prototype
w.bb9=w.ah
w.bba=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"f60","eVc",87)
w(A,"etY","eoD",18)
w(A,"f2B","f3W",18)
w(A,"f2A","xE",89)
v(A.aye.prototype,"gcdt","cdu",67)
var o
u(o=A.aJz.prototype,"gc8b","c8c",7)
v(o,"gbOn","bOo",22)
t(A.tM.prototype,"gaYM",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["Mp","rH"],"io<1,jm>(c?{subject:c})",0,0)
v(A.lR.prototype,"gaTN","m6",94)
w(A,"f6j","eWm",1)
w(A,"f6k","eWn",1)
w(A,"etW","b6N",5)
w(A,"etV","dP9",5)
w(A,"etT","dP6",5)
w(A,"etU","dP7",5)
w(A,"etS","e8N",5)
w(A,"f5Z","ePO",92)
w(A,"f0B","dRe",19)
w(A,"f1f","ayP",19)
w(A,"erR","eUA",18)
w(A,"f2J","dRj",19)
w(A,"f2H","eWy",1)
w(A,"f2I","eWH",1)
w(A,"ess","eWz",1)
w(A,"f2G","eWt",1)
v(A.aBk.prototype,"gbIc","bId",13)
v(o=A.ac0.prototype,"gbOZ","bP_",23)
v(o,"gbP0","bP1",24)
w(A,"f6A","e9B",31)
w(A,"f0C","e8n",95)
w(A,"esW","eYD",96)
s(A,"f92",4,null,["$4"],["f_q"],2,0)
s(A,"f1E",1,null,["$3","$1","$2"],["e4u",function(d){return A.e4u(d,!1,!0)},function(d,e){return A.e4u(d,e,!0)}],98,0)
r(A,"f6_","e_u",99)
q(o=A.aqf.prototype,"gbM5","Sa",4)
q(o,"gbe1","be2",8)
q(o,"gbgf","bgg",8)
q(o,"gbsH","Cl",4)
q(o,"gbsK","Cm",4)
v(o,"gbNb","akI",24)
q(o,"gax2","GQ",4)
q(o,"gbeE","ax5",8)
v(o=A.amo.prototype,"gbgv","bgw",64)
q(o,"gbvw","Cy",4)
t(o,"gbvy",0,0,null,["$2$instrucaoSistema$pedido"],["Ik"],65,0,0)
p(A,"etO","dUo",100)
w(A,"dSY","eXE",101)
w(A,"er3","eXx",102)
w(A,"eZJ","eXz",103)
w(A,"eZK","eXA",104)
w(A,"eZL","eXI",105)
w(A,"erC","f5o",106)
w(A,"eZM","eXw",107)
w(A,"er4","eXG",108)
v(A.azb.prototype,"gcdx","cdy",75)
w(A,"f4M","b51",31)
v(A.aoW.prototype,"gbU2","bU3",28)
v(A.arl.prototype,"gbYE","bYF",28)
w(A,"etl","eIA",109)
w(A,"f3J","e9R",110)
w(A,"f3I","eYV",9)
w(A,"f3K","eac",9)
w(A,"f3L","esV",9)
w(A,"f3M","f43",9)
r(A,"rW","eUU",0)
r(A,"mC","eTB",0)
r(A,"ku","eTt",0)
r(A,"Vs","eTw",0)
r(A,"eb_","eTx",0)
r(A,"f5z","eTH",0)
r(A,"f5A","eTN",0)
r(A,"e04","eTP",0)
r(A,"e05","eTX",0)
r(A,"etE","eUG",0)
r(A,"f5B","eUH",0)
r(A,"f5C","eUI",0)
r(A,"b6Y","eV7",0)
r(A,"etD","eUb",0)
r(A,"eb0","eVu",0)
r(A,"f5E","eVx",0)
r(A,"etF","eVZ",0)
r(A,"f5D","eVn",0)
r(A,"f5F","eWM",0)
r(A,"eaZ","eTu",0)
r(A,"f5G","eX3",0)
r(A,"f5H","eX4",0)
r(A,"f5I","eXe",0)
r(A,"f5K","eXi",0)
r(A,"f5L","eXK",0)
r(A,"etG","eXU",0)
r(A,"f5J","eXf",0)
r(A,"etH","eYh",0)
r(A,"f5M","eYA",0)
r(A,"f5N","eYC",0)
w(A,"f5O","f4l",7)
w(A,"f2o","eWJ",7)
w(A,"f2n","eWo",7)
q(A.azA.prototype,"gey","m",8)
s(A,"f_M",4,null,["$4"],["f_l"],2,0)
s(A,"f_W",4,null,["$4"],["f_m"],2,0)
s(A,"f0x",4,null,["$4"],["f_n"],2,0)
s(A,"f1A",4,null,["$4"],["f_o"],2,0)
s(A,"f8e",4,null,["$4"],["f_p"],2,0)
r(A,"f82","b7h",113)
p(A,"f1O","dVV",76)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.T,[A.n8,A.brL,A.brK,A.a6Q,A.Wg,A.dJJ,A.cJe,A.bx3,A.bAX,A.bEv,A.bQn,A.R_,A.Io,A.b7Q,A.b7Z,A.ae2,A.aO1,A.lT,A.lm,A.io,A.aR2,A.cca,A.bgt,A.Ps,A.beB,A.aye,A.pT,A.bJE,A.aJz,A.bh8,A.mF,A.HV,A.VI,A.a5R,A.a5H,A.a5I,A.bIH,A.avM,A.b7Y,A.aJA,A.VL,A.tM,A.iz,A.bl8,A.aZ1,A.lj,A.ic,A.rM,A.lR,A.vb,A.bfg,A.aGf,A.h_,A.js,A.a_2,A.adw,A.cBo,A.cMV,A.SX,A.c0v,A.yn,A.aDG,A.bf9,A.jn,A.c9D,A.lo,A.aTP,A.a2m,A.c1S,A.ctO,A.a1A,A.ahH,A.kJ,A.o9,A.aBk,A.am3,A.ac0,A.lY,A.bkX,A.bJq,A.uv,A.E3,A.Ts,A.cJv,A.a1h,A.Zh,A.avK,A.Ry,A.pV,A.tb,A.aHS,A.XX,A.ad6,A.c0c,A.Ok,A.bLF,A.Y0,A.PA,A.bq0,A.a1g,A.c07,A.Rg,A.axO,A.WQ,A.Qg,A.awU,A.e75,A.cpf,A.bbA,A.br2,A.y3,A.nE,A.azb,A.aAv,A.aCy,A.aKE,A.aIg,A.aFX,A.aIf,A.aAw,A.bPW,A.b8z,A.b92,A.bm4,A.aaB,A.Xh,A.aAy,A.c1e,A.ayU,A.Z3,A.bzt,A.aE5,A.bzu,A.bQY,A.aHo,A.bK7,A.bK8,A.bK9,A.ah6,A.mJ,A.tS,A.Rx,A.aO3,A.aQ4,A.aIs,A.bbO,A.aDb,A.byZ,A.rt,A.aoA])
u(C.co,[A.c3R,A.be2,A.b7R,A.dMS,A.bIn,A.dTQ,A.dTO,A.dTI,A.dTJ,A.dTK,A.dTL,A.dTM,A.dTA,A.dTy,A.dTz,A.dTB,A.beb,A.bef,A.bej,A.bek,A.bfd,A.bfe,A.bhe,A.bhf,A.dQA,A.dWY,A.dVr,A.dVs,A.bwH,A.bwT,A.bwN,A.bwV,A.bwY,A.bgT,A.bgD,A.bgE,A.bgS,A.bgQ,A.bgN,A.boG,A.boA,A.dRk,A.dRl,A.bzg,A.bzc,A.dVu,A.dWj,A.chF,A.dMJ,A.dyF,A.dzb,A.dyI,A.dyu,A.dyt,A.cw0,A.cnD,A.cnC,A.e_Y,A.cw3,A.bzA,A.bKi,A.bKb])
u(C.bA,[A.c3S,A.c3T,A.bkT,A.b7S,A.b7T,A.dTo,A.e0z,A.dMT,A.dMR,A.dVp,A.dVq,A.bIG,A.bIk,A.bIl,A.bIh,A.bIm,A.dRF,A.dNQ,A.dVy,A.dX2,A.dX1,A.dTP,A.dTN,A.dTD,A.dTE,A.dTF,A.dTG,A.dTH,A.e0A,A.dO6,A.dRE,A.dX0,A.dX_,A.dTC,A.bea,A.bed,A.be7,A.be8,A.bei,A.beh,A.beg,A.be9,A.bec,A.bo4,A.bff,A.bSJ,A.bSK,A.bha,A.bhc,A.bhd,A.bh9,A.dQB,A.dNt,A.dOm,A.bSL,A.dNV,A.bl9,A.b80,A.b7U,A.b7X,A.b7V,A.bGE,A.c0w,A.bx_,A.bwQ,A.bwO,A.bwW,A.bwZ,A.bwJ,A.bwI,A.bwE,A.bwF,A.bwG,A.bwU,A.bwL,A.bfa,A.bh4,A.bgA,A.bgB,A.bgC,A.bh2,A.bh3,A.bgw,A.bgx,A.bgz,A.bgF,A.bgH,A.bgO,A.bgP,A.bgR,A.bgI,A.bgK,A.bgL,A.bgM,A.bh6,A.bgG,A.dNB,A.dNC,A.dW5,A.dW6,A.be4,A.be5,A.be3,A.boU,A.boI,A.bot,A.bou,A.bov,A.boD,A.bow,A.box,A.bor,A.bos,A.boy,A.boE,A.boz,A.boB,A.boK,A.boL,A.boM,A.boN,A.boO,A.boP,A.boJ,A.boQ,A.boR,A.boS,A.boT,A.bop,A.boo,A.dPm,A.bzk,A.bzl,A.bzj,A.bza,A.bz_,A.bz1,A.bz4,A.bzd,A.bzf,A.bze,A.bzb,A.dNZ,A.dRo,A.dRR,A.bJu,A.bJz,A.bJx,A.bJr,A.bJs,A.bJt,A.e0s,A.dVv,A.dVw,A.dRL,A.dNh,A.dVx,A.bB5,A.bB7,A.bBa,A.bB6,A.bBb,A.c1G,A.chE,A.chG,A.chH,A.e1A,A.e1B,A.dQk,A.dQl,A.dQm,A.dPa,A.dO_,A.dU1,A.dU0,A.dU_,A.cvJ,A.cvI,A.c7R,A.dZ5,A.bPj,A.dzD,A.dzd,A.dze,A.dzg,A.dyN,A.dyP,A.dyb,A.dya,A.dyX,A.dyc,A.dz3,A.dz4,A.dz2,A.dyV,A.dyh,A.dy8,A.dyj,A.dzC,A.dzB,A.dzn,A.dzr,A.dyT,A.dyR,A.dyS,A.dyQ,A.dyU,A.dzv,A.dzw,A.dys,A.cMK,A.cMJ,A.cMQ,A.cMS,A.cnA,A.dZy,A.cBd,A.cBa,A.cBe,A.cB9,A.cB3,A.dSt,A.e_1,A.e_0,A.e_R,A.e_U,A.e_S,A.e_V,A.e_X,A.e_T,A.bok,A.bol,A.bom,A.bfJ,A.bhJ,A.bmd,A.bxi,A.bm5,A.cQ1,A.bs7,A.bzv,A.bzw,A.e2h,A.e2i,A.e2j,A.dX5,A.dX6,A.dX4,A.dX7,A.bt9,A.bKa,A.dRX,A.dRW,A.bKd,A.bKf,A.bKg,A.bKe,A.bKh,A.bKc,A.c0r,A.c0s])
u(C.c7,[A.c3U,A.cJg,A.cJf,A.cJh,A.bAZ,A.bAY,A.bIE,A.bIF,A.bIi,A.bIj,A.bIz,A.bIA,A.bIB,A.bIC,A.bIu,A.bIv,A.bIw,A.bIx,A.bIs,A.bIt,A.bIy,A.bID,A.bIo,A.bIp,A.bIq,A.bIr,A.dX3,A.bhg,A.bhh,A.bSM,A.bSN,A.bSO,A.dP8,A.bx2,A.bx1,A.bx0,A.bwK,A.bwS,A.bwR,A.bwM,A.bwX,A.bwD,A.bwC,A.bh5,A.bgX,A.bgY,A.bgZ,A.bh_,A.bgW,A.bgV,A.bgU,A.bh1,A.bh0,A.bgy,A.bgv,A.bgu,A.bh7,A.bgJ,A.boq,A.boC,A.boF,A.boH,A.bz3,A.bz2,A.bzm,A.bzi,A.bzn,A.bz6,A.bz7,A.bz8,A.bz9,A.bz5,A.bzh,A.bz0,A.bJw,A.bJv,A.bJy,A.bB9,A.dRn,A.dRm,A.c7S,A.bPi,A.bPk,A.bhq,A.dzi,A.dyG,A.dzf,A.dzc,A.dy5,A.dyO,A.dza,A.dz9,A.dz8,A.dy9,A.dyW,A.dyJ,A.dyk,A.dyL,A.dyM,A.dyd,A.dye,A.dyf,A.dyg,A.dzy,A.dzz,A.dyK,A.dzh,A.dz_,A.dz0,A.dz1,A.dyY,A.dyZ,A.dz5,A.dz6,A.dz7,A.dyi,A.dy6,A.dy7,A.dzA,A.dzo,A.dzp,A.dzq,A.dzs,A.dzu,A.dzx,A.dzt,A.dyy,A.dyz,A.dyA,A.dyB,A.dyx,A.dyC,A.dyD,A.dyv,A.dyw,A.dyE,A.dyH,A.dyo,A.dyp,A.dyn,A.dyq,A.dyr,A.dym,A.dyl,A.dzk,A.dzj,A.dzl,A.dzm,A.cMH,A.cMI,A.cMP,A.cMO,A.cMR,A.cMN,A.cMM,A.cMT,A.cML,A.cMU,A.cnB,A.cnE,A.cnF,A.cnG,A.cBc,A.cBb,A.cB_,A.cAZ,A.cB2,A.cB0,A.cB1,A.cB4,A.cB5,A.cB6,A.cB7,A.cB8,A.e_W,A.bbB,A.e_K,A.bme,A.bxj,A.bxk,A.cQ2,A.cw2,A.bzx,A.bjL,A.bF7,A.bF8,A.bF9])
u(A.brL,[A.bhO,A.bl7])
t(A.bhN,A.brK)
t(A.bhP,A.bAX)
t(A.bhQ,A.bEv)
t(A.Fc,A.bQn)
u(A.Fc,[A.Gv,A.a5E])
t(A.Kc,A.R_)
t(A.jm,A.lT)
u(A.jm,[A.awX,A.a2A])
u(C.eQ,[A.xN,A.aw0,A.vf,A.kj,A.VU,A.R2,A.Z2,A.DO,A.afK,A.OY,A.SV,A.Id,A.yj,A.PB,A.lS,A.Iw,A.Qb,A.ay9,A.Z6,A.bTq,A.JP,A.yK,A.p7,A.hu])
u(A.mF,[A.pU,A.CJ,A.Mj,A.B0,A.AH,A.NP])
u(A.bIH,[A.XE,A.aGY])
u(A.ic,[A.mc,A.VG,A.mE,A.VK,A.a5D,A.Ao,A.pI])
t(A.HU,A.Ao)
u(A.mc,[A.VJ,A.a5G])
u(A.vb,[A.wX,A.wy,A.EJ])
u(A.js,[A.ya,A.qU,A.uM,A.wB,A.qQ,A.y2,A.vW,A.vc])
u(A.SX,[A.aKS,A.aKT])
u(A.yn,[A.Xb,A.a1e,A.a1f,A.Xl,A.Wu,A.a5P])
t(A.aZ2,A.HU)
t(A.a1y,A.lY)
u(C.Q,[A.a5J,A.ak6,A.Qm,A.aiO,A.LV,A.a3f,A.a32,A.Ur,A.acj,A.afG,A.ahh])
u(C.Z,[A.b36,A.b3n,A.b3B,A.b3d,A.b4m,A.at7,A.asZ,A.aZu,A.amo,A.aty,A.atW])
t(A.aLq,A.b36)
u(C.R,[A.aYP,A.aKb,A.aEm,A.a2v])
t(A.aR3,A.b3n)
u(C.cX,[A.WN,A.a9j,A.afP])
t(A.abZ,C.z)
t(A.k1,A.lm)
t(A.aUr,A.b3B)
t(A.aO0,A.b3d)
t(A.aqf,A.b4m)
u(C.bw,[A.ahZ,A.aUH])
t(A.aWd,A.at7)
t(A.aUE,A.asZ)
t(A.bon,A.awU)
t(A.bby,A.bbA)
t(A.e54,A.bby)
u(A.nE,[A.SS,A.vo,A.aCp,A.aBf,A.aAm,A.aA7,A.ay8])
u(C.aAF,[A.aAu,A.IT])
t(A.b8E,A.b8z)
t(A.b93,A.b92)
t(A.a4l,A.bm4)
t(A.Qd,C.aAz)
t(A.cEk,C.a_Z)
t(A.c1f,A.c1e)
t(A.JM,C.wA)
t(A.aoW,A.aty)
t(A.arl,A.atW)
t(A.aiS,A.aO3)
t(A.a7T,A.aiS)
t(A.azA,A.aQ4)
t(A.aIt,A.aIs)
t(A.Fp,A.aoA)
w(A.b36,A.Ry)
w(A.b3n,A.Ry)
w(A.b3d,A.Ry)
w(A.b3B,A.Ry)
v(A.asZ,C.es)
v(A.at7,C.es)
w(A.b4m,C.hk)
v(A.aty,Ab.f6)
v(A.atW,Ab.f6)
w(A.aO3,A.aDb)
w(A.aiS,A.rt)
w(A.aQ4,A.aDb)
w(A.aoA,A.rt)})()
C.bm(b.typeUniverse,JSON.parse('{"ee8":{"fn":["ee8"]},"n8":{"fn":["ee8"]},"Gv":{"Fc":[],"R_":[]},"Kc":{"R_":[]},"a5E":{"Fc":[]},"awX":{"jm":[],"lT":[]},"jm":{"lT":[]},"efi":{"bR1":[]},"AH":{"mF":[]},"pU":{"mF":[]},"CJ":{"mF":[]},"Mj":{"mF":[]},"B0":{"mF":[]},"NP":{"mF":[]},"ic":{"bE":[]},"mc":{"ic":[],"bE":[]},"mE":{"ic":[],"bE":[]},"VG":{"ic":[],"bE":[]},"VK":{"ic":[],"bE":[]},"a5D":{"ic":[],"bE":[]},"Ao":{"ic":[],"bE":[]},"HU":{"ic":[],"bE":[]},"pI":{"ic":[],"bE":[]},"VJ":{"mc":[],"ic":[],"bE":[]},"a5G":{"mc":[],"ic":[],"bE":[]},"rM":{"bR1":[]},"kj":{"fn":["kj"]},"wX":{"vb":[]},"wy":{"vb":[]},"EJ":{"vb":[]},"ya":{"js":[]},"qU":{"js":[]},"uM":{"js":[]},"wB":{"js":[]},"qQ":{"js":[]},"y2":{"js":[]},"vW":{"js":[]},"vc":{"js":[]},"adw":{"bE":[]},"aKS":{"SX":[]},"aKT":{"SX":[]},"Xb":{"yn":[]},"a1e":{"yn":[]},"a1f":{"yn":[]},"Xl":{"yn":[]},"Wu":{"yn":[]},"a5P":{"yn":[]},"a2A":{"jm":[],"lT":[]},"jn":{"np":["1"]},"emp":{"bR1":[]},"a2m":{"bE":[]},"a5J":{"Q":[],"h":[]},"aLq":{"Z":["a5J"]},"aYP":{"R":[],"h":[]},"ak6":{"Q":[],"h":[]},"aR3":{"Z":["ak6"]},"WN":{"cX":[],"d0":[],"h":[]},"k1":{"lm":[]},"abZ":{"z":["c"],"wA":[],"c1":[],"z.T":"c"},"a9j":{"cX":[],"d0":[],"h":[]},"Qm":{"Q":[],"h":[]},"aiO":{"Q":[],"h":[]},"aUr":{"Z":["Qm"]},"aO0":{"Z":["aiO"]},"afP":{"cX":[],"d0":[],"h":[]},"pV":{"fn":["pV"]},"aKb":{"R":[],"h":[]},"aEm":{"R":[],"h":[]},"a3f":{"Q":[],"h":[]},"a32":{"Q":[],"h":[]},"Ur":{"Q":[],"h":[]},"a2v":{"R":[],"h":[]},"LV":{"Q":[],"h":[]},"aqf":{"Z":["LV"],"hk":[]},"ahZ":{"bw":[],"aO":[]},"aWd":{"Z":["a3f"]},"aUE":{"Z":["a32"]},"aZu":{"Z":["Ur"]},"acj":{"Q":[],"h":[]},"amo":{"Z":["acj"]},"SS":{"nE":[]},"vo":{"nE":[]},"aCp":{"nE":[]},"aBf":{"nE":[]},"aAm":{"nE":[]},"aA7":{"nE":[]},"ay8":{"nE":[]},"aAv":{"bE":[]},"aCy":{"bE":[]},"aKE":{"bE":[]},"aIg":{"bE":[]},"aFX":{"bE":[]},"aIf":{"bE":[]},"aAw":{"bE":[]},"JM":{"wA":[],"c1":[]},"afG":{"Q":[],"h":[]},"aoW":{"Z":["afG"]},"ahh":{"Q":[],"h":[]},"arl":{"Z":["ahh"]},"aUH":{"bw":[],"aO":[]},"eKP":{"bE":[]},"aHo":{"bE":[]},"Rx":{"bE":[]},"a7T":{"rt":["1"]},"Fp":{"rt":["1"]},"eBe":{"cX":[],"d0":[],"h":[]}}'))
C.a4e(b.typeUniverse,JSON.parse('{"efi":1,"lY":1,"a1y":1,"Ry":1,"aiS":1,"aIs":1,"aIt":1,"aoA":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.G
return{mr:w("@<c>"),v:w("lj"),p6:w("HV"),bI:w("eBe"),e:w("kj"),aj:w("avM"),i:w("mF"),q:w("mf<T?>"),o:w("kJ"),m4:w("AH"),ho:w("Ok"),a4:w("Io"),e_:w("io<lm,lT>"),gx:w("o9"),nB:w("WN"),hm:w("WQ"),T:w("h_"),mc:w("lm"),bL:w("k1"),fQ:w("pT"),jn:w("np<k1>"),ht:w("uv"),m:w("a4<c,c>"),jk:w("a4<c,C>"),g8:w("a4<c,X<c,c>>"),J:w("a4<c,T?>"),M:w("c5<c>"),dB:w("tb"),j6:w("Xh"),aV:w("efi<T?>"),fY:w("ayU"),mp:w("mh"),aK:w("lR<a5H>"),bo:w("lR<a5I>"),du:w("lR<VL>"),iT:w("lR<pT>"),cj:w("lR<c>"),oO:w("lR<X<c,T?>?>"),at:w("l1"),oP:w("a9j"),r:w("IT"),kL:w("fbB"),lW:w("kA"),gY:w("tl"),h:w("jm"),e7:w("aa<O<T?>>"),dj:w("aa<X<c,c>>"),_:w("aa<@>"),c4:w("aa<X<c,@>?>"),B:w("aa<~>"),hC:w("aa<~>([e3c?])"),io:w("XX"),kh:w("Y0"),fg:w("L<@>"),w:w("o<lj>"),mu:w("o<kj>"),mz:w("o<mc>"),k:w("o<mF>"),kb:w("o<mJ>"),ds:w("o<vY>"),V:w("o<bt>"),fo:w("o<AH>"),ko:w("o<Ok>"),fO:w("o<Io>"),Q:w("o<io<lm,lT>>"),k1:w("o<io<k1,jm>>"),I:w("o<h_>"),O:w("o<E>"),f9:w("o<k1>"),jO:w("o<np<k1>>"),od:w("o<y3>"),kC:w("o<tb>"),l2:w("o<XE>"),oW:w("o<l1>"),hL:w("o<jm>"),iw:w("o<aa<~>>"),fq:w("o<fQ>"),L:w("o<yn>"),kG:w("o<aV>"),jf:w("o<p7>"),iK:w("o<O<mF>>"),dX:w("o<O<h_>>"),l0:w("o<O<c>>"),fC:w("o<O<p>>"),ic:w("o<X<c,T>>"),hq:w("o<X<c,c>>"),bV:w("o<X<c,@>>"),d:w("o<X<c,T?>>"),hd:w("o<X<T?,T?>>"),dP:w("o<q>"),ce:w("o<nE>"),eh:w("o<dG>"),ei:w("o<R_>"),j4:w("o<rt<T?>>"),oc:w("o<+json,operations(X<c,T?>,O<yn>)>"),m_:w("o<+(c,c)>"),c7:w("o<+(p,pT)>"),iR:w("o<+depth,value(p,T?)>"),oh:w("o<+(T?,C)>"),is:w("o<+(p?,pT)>"),eF:w("o<+id,index,refs,total(c,p,O<E3>,p)>"),nY:w("o<+childIndex,expandedSize,height,id(p,p,p,c)>"),mg:w("o<+(np<lm>?,+(c,p?,c?),c,c)>"),n6:w("o<js>"),fF:w("o<Fc>"),mG:w("o<fdU>"),s:w("o<c>"),gJ:w("o<tM<k1>>"),mH:w("o<bo>"),j1:w("o<iz>"),p:w("o<h>"),gr:w("o<qw>"),ow:w("o<rM<a5H>>"),ec:w("o<rM<a5I>>"),il:w("o<rM<VL>>"),mD:w("o<rM<pT>>"),eE:w("o<rM<c>>"),dz:w("o<rM<X<c,T?>?>>"),l4:w("o<aO1>"),lL:w("o<emp>"),n:w("o<M>"),t:w("o<p>"),o0:w("o<aa<~>?>"),c:w("o<T?>"),kc:w("o<iz?>"),u:w("o<~()>"),kz:w("rb<lm,aR2>"),gq:w("rb<jm,X<c,T?>>"),h1:w("p7"),lj:w("O<mF>"),ew:w("O<Io>"),l_:w("O<X<c,c>>"),j7:w("O<X<T?,T?>>"),bF:w("O<c>"),j:w("O<@>"),W:w("O<T?>"),b7:w("BA"),d7:w("b2<@,@>"),cW:w("b2<c,O<c>>"),fE:w("b2<c,X<c,T?>>"),eB:w("b2<c,T?>"),kF:w("b2<@,T?>"),au:w("X<c,uv>"),lK:w("X<c,T>"),pk:w("X<c,vb>"),R:w("X<c,c>"),P:w("X<c,@>"),dV:w("X<c,p>"),f:w("X<@,@>"),co:w("X<c,+allowedChildren,allowedParents(O<c>?,O<c>?)>"),G:w("X<c,T?>"),gd:w("X<c,+catalog,metadata,position,properties,type(c?,X<c,T?>?,p,X<c,@>,c)?>"),F:w("X<T?,T?>"),ca:w("eT<c,c>"),hV:w("ab<kj,c>"),gQ:w("ab<c,c>"),bl:w("ab<np<k1>,+(p,C)>"),l:w("dc"),D:w("Qg"),iV:w("bN"),K:w("T"),jc:w("JP"),j9:w("nE"),a:w("rt<@>"),kr:w("rt<T?>"),lQ:w("+closure,raw(aa<~>([e3c?]),T?)"),hN:w("+(c,X<c,T?>)"),ot:w("+(c,c)"),d6:w("+(c,l7)"),oo:w("+logado,premium(C,C?)"),i2:w("+pending,value(C,T?)"),eq:w("+(p,pT)"),dx:w("+allowedChildren,allowedParents(O<c>?,O<c>?)"),gA:w("+(c,kj,C)"),U:w("+(np<lm>?,+(c,p?,c?),c,c)"),lH:w("vb"),lu:w("oo"),iW:w("js"),j5:w("aGY"),dR:w("Fc"),av:w("e0<kj>"),hF:w("e0<c>"),mO:w("tC"),ev:w("Rg"),lP:w("aHS"),C:w("cs<c>"),N:w("c"),it:w("bR1"),lY:w("afP"),ff:w("vo"),in:w("zE"),eR:w("aL<q>"),bA:w("aL<M>"),Y:w("m1<X<c,T?>>"),fk:w("m1<T?>"),bj:w("mt<c,T?>"),cq:w("mt<@,T?>"),jJ:w("tR"),j2:w("a1g"),Z:w("z<c>"),iO:w("fe<eu>"),op:w("SX"),he:w("CM<rt<T?>>"),cG:w("CM<Fp<T?>>"),cF:w("V<c>"),mB:w("ed<PA>"),jB:w("ed<vo>"),bm:w("ed<Gv>"),dI:w("a1A"),og:w("fa<c?>"),kH:w("emp"),ny:w("b1<T?>"),bX:w("xg<T>"),gF:w("vz<T>"),b0:w("vz<tM<lm>>"),eu:w("fft"),aU:w("fC"),jx:w("hw"),gN:w("jy<E3>"),E:w("jy<c>"),nR:w("oF<rt<T?>>"),oZ:w("oF<Fp<T?>>"),y:w("C"),z:w("@"),S:w("p"),mi:w("WN?"),a7:w("np<k1>?"),mw:w("uv?"),dN:w("PA?"),g:w("O<@>?"),A:w("O<T?>?"),dZ:w("X<c,@>?"),eO:w("X<@,@>?"),b:w("X<c,T?>?"),X:w("T?"),jZ:w("T?(X<c,@>,lo)"),c1:w("+catalog,metadata,position,properties,type(c?,X<c,T?>?,p,X<c,@>,c)?"),l7:w("eKP?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.tF=new A.kj("v0.9",0,9,0,0,"v0_9")
B.bS=new A.kj("1.0",1,0,0,2,"v1_0")
B.tG=new A.xN(0,"string")
B.By=new A.xN(2,"boolean")
B.ql=new A.xN(5,"validationResult")
B.Wx=new A.xN(6,"any")
B.ow=new A.xN(7,"void_")
B.WJ=new A.aw0("agentOnly",1,"agentOnly")
B.WK=new A.aw0("rendererOnly",0,"rendererOnly")
B.aCH=new C.fl(0.15,C.G("fl<M>"))
B.lZ=new A.DO(0,"dynamic")
B.X5=new A.DO(1,"action")
B.aHi=new A.DO(2,"structural")
B.tP=new A.DO(3,"checkable")
B.x8=new A.DO(4,"static")
B.BH=new A.DO(5,"object")
B.aHj=new A.DO(6,"array")
B.aHm=new A.Id("BLOCKLIST",2,"blocklist")
B.aHn=new A.Id("IMAGE_SAFETY",4,"imageSafety")
B.aHo=new A.Id("OTHER",5,"other")
B.aHp=new A.Id("SAFETY",1,"safety")
B.X9=new A.Id("UNKNOWN",0,"unknown")
B.aHq=new A.Id("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aJ9=new C.aE(0,1/0,0,128)
B.aJf=new C.aE(16,1/0,0,1/0)
B.aJq=new C.aE(150,320,0,1/0)
B.aJw=new C.aE(0,270,0,1/0)
B.aJE=new C.aE(0,1/0,0,144)
B.aID=new C.br(L.n7,D.A,D.A,D.A)
B.aJW=new C.t(T.qB,null,B.aID,A1.i6,null,null,D.l)
B.aIJ=new C.br(D.A,L.n7,D.A,D.A)
B.aL2=new C.t(Am.a_e,null,B.aIJ,null,null,null,D.l)
B.fxp=new A.VU(0,"caret")
B.aNt=new A.qQ()
B.fxq=new A.VU(1,"dollar")
B.aNu=new A.qQ()
B.fxs=new A.VU(3,"nonWordBoundary")
B.aNw=new A.qQ()
B.fxr=new A.VU(2,"wordBoundary")
B.aNv=new A.qQ()
B.aNz=new A.b8E()
B.aNB=new A.b93()
B.dh2={text:0,label:1}
B.dUl=new C.c5(B.dh2,2,x.M)
B.Y0=new A.bhO()
B.aNS=new A.ya()
B.fyp=new C.c5(E.ang,1,x.M)
B.fxw=new A.bl7()
B.KU=new C.aaz()
B.aOH=new A.aIt()
B.Yh=new A.wX()
B.aP_=new A.c1f()
B.aP7=new A.cca()
B.xn=new A.cEk()
B.aQ5=new C.Im(null,D.y,null,null,null,D.bm,null)
B.aSp=new C.hz(0,L.n7)
B.aSN=new A.ay9("PYTHON",1,"python")
B.YW=new A.ay9("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aSU=new A.h_(55296,57343)
B.oS=new C.E(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.b_c=new C.fr(Ac.xO,!0,null,null)
B.aZs=new C.E(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.b_g=new C.fr(B.aZs,!0,null,null)
B.b1q=new A.Iw("AUDIO",4,"audio")
B.b1r=new A.Iw("DOCUMENT",5,"document")
B.b1s=new A.Iw("IMAGE",2,"image")
B.a01=new A.Iw("MODALITY_UNSPECIFIED",0,"unspecified")
B.b1t=new A.Iw("TEXT",1,"text")
B.b1u=new A.Iw("VIDEO",3,"video")
B.coR=w([T.qB,G.hb,D.C],x.O)
B.c3I=new C.aZ(D.aQ,D.aW,D.O,B.coR,null,null)
B.aKA=new C.t(null,null,null,null,null,B.c3I,D.l)
B.b2A=new C.c8(B.aKA,D.ax,null,null)
B.cdn=w([A_.CE,D.y0,D.qw],x.O)
B.c41=new C.aZ(D.aQ,D.aW,D.O,B.cdn,null,null)
B.aKZ=new C.t(null,null,null,null,null,B.c41,D.l)
B.b2T=new C.c8(B.aKZ,D.ax,null,null)
B.a0i=new C.ip(1,null,null,null,D.ku,null)
B.b3V=new C.ip(25,null,null,null,G.hb,null)
B.Za=new C.E(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.a0j=new C.ip(21,null,null,null,B.Za,null)
B.a0k=new C.ip(25,null,null,null,B.Za,null)
B.b55=new C.aS(8e5)
B.b6v=new C.P(14,4,14,4)
B.b6w=new C.P(14,6,6,6)
B.b6W=new C.P(16,14,16,24)
B.a2c=new A.OY(0,"pronta")
B.a2d=new A.OY(1,"ouvindo")
B.a2e=new A.OY(2,"pensando")
B.a2f=new A.OY(3,"falando")
B.awK=new C.u(!0,D.cb,null,null,null,null,12,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.etX=new C.H("1. ESCOLHA A LEI",null,B.awK,null,null,null,null,null,null,null,null)
B.bas=new C.aQ(1,D.P,B.etX,null)
B.eki=new C.H("Me Explique de Leis",null,A5.Jj,null,null,null,D.x,null,1,null,null)
B.eqX=new C.H("Selecione a lei e o artigo para ouvir o professor explicar",null,Aj.oh,null,null,null,D.x,null,2,null,null)
B.cEd=w([B.eki,B.eqX],x.p)
B.b08=new C.ee(D.B,D.d,D.e,D.n,null,D.j,null,0,B.cEd,null)
B.baZ=new C.aQ(1,D.P,B.b08,null)
B.emm=new C.H("Cards do Professor",null,AF.cJ,null,null,null,null,null,null,null,null)
B.bb1=new C.aQ(1,D.P,B.emm,null)
B.etl=new C.H("Professor",null,A5.Jj,null,null,null,null,null,null,null,null)
B.bbq=new C.aQ(1,D.P,B.etl,null)
B.bcq=new A.lS("BLOCKLIST",6,"blocklist")
B.bcr=new A.lS("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.bcs=new A.lS("IMAGE_OTHER",11,"imageOther")
B.bct=new A.lS("IMAGE_SAFETY",9,"imageSafety")
B.bcu=new A.lS("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.bcv=new A.lS("LANGUAGE",14,"language")
B.bcw=new A.lS("MAX_TOKENS",2,"maxTokens")
B.bcx=new A.lS("NO_IMAGE",12,"noImage")
B.bcy=new A.lS("OTHER",19,"other")
B.a2L=new A.lS("RECITATION",4,"recitation")
B.a2M=new A.lS("SAFETY",3,"safety")
B.bcz=new A.lS("SPII",8,"spii")
B.bcA=new A.lS("STOP",1,"stop")
B.bcB=new A.lS("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.On=new A.lS("UNKNOWN",0,"unknown")
B.bcC=new A.lS("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.bcD=new A.lS("MALFORMED_RESPONSE",18,"malformedResponse")
B.bcE=new A.lS("IMAGE_RECITATION",13,"imageRecitation")
B.bcF=new A.lS("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.bcG=new A.lS("PROHIBITED_CONTENT",7,"prohibitedContent")
B.e8v=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.emW=new C.H("Professor",null,B.e8v,null,null,null,D.x,null,1,null,null)
B.bdd=new C.bR(1,D.ap,B.emW,null)
B.a2U=new C.kA("Too many percent/permill",null,null)
B.bpH=new A.yj("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a33=new A.yj("UNKNOWN",0,"unknown")
B.bpI=new A.yj("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bpJ=new A.yj("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bpK=new A.yj("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bpL=new A.yj("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bpM=new A.yj("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bpN=new A.yj("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bpO=new A.yj("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bpP=new A.PB("HIGH",4,"high")
B.bpQ=new A.PB("LOW",2,"low")
B.bpR=new A.PB("MEDIUM",3,"medium")
B.bpS=new A.PB("NEGLIGIBLE",1,"negligible")
B.a34=new A.PB("UNKNOWN",0,"unknown")
B.bqi=new C.ah(58005,"MaterialIcons",!1)
B.brm=new C.ah(61569,"MaterialIcons",!1)
B.brL=new C.ah(61898,"MaterialIcons",!1)
B.EF=new C.ah(62107,"MaterialIcons",!1)
B.bu7=new C.a7(D.dI,12,D.f,null,null,null)
B.buk=new C.a7(D.kM,12,D.o,null,null,null)
B.buu=new C.a7(Z.Em,14,D.f,null,null,null)
B.bvr=new C.a7(D.cP,null,D.cb,null,null,null)
B.bvv=new C.a7(D.aU,16,D.o,null,null,null)
B.bvR=new C.a7(D.c8,12,null,null,null,null)
B.bvZ=new C.a7(AX.ON,18,null,null,null,null)
B.bw0=new C.a7(D.fU,12,D.o,null,null,null)
B.bwt=new C.a7(D.c8,16,D.o,null,null,null)
B.bwy=new C.a7(D.hg,24,D.o,null,null,null)
B.bwz=new C.a7(D.dX,null,D.o,null,null,null)
B.bxF=new C.a7(B.EF,32,D.be,null,null,null)
B.bzb=new C.a7(D.co,null,D.o,null,null,null)
B.bzj=new C.a7(B.EF,24,D.o,null,null,null)
B.bzU=new C.a7(D.cP,18,B.oS,null,null,null)
B.bAd=new C.a7(D.bW,20,null,null,null,null)
B.bAn=new C.a7(D.fW,null,null,null,null,null)
B.bAK=new C.a7(B_.ri,20,null,null,null,null)
B.bB_=new C.a7(D.aU,14,D.o,null,null,null)
B.e2n=new C.u(!0,B.oS,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bCd=new C.hc(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.e2n,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,AZ.k5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.jV,null,null,D.jV,D.jV,!0,null,null,null,null,null)
B.bCo=new C.hc(null,null,null,"Tema dos cards",Ak.j9,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.y,null,null,null,null,null,null,null,AL.zO,!0,null,null,null,null,null)
B.a5J=new A.p7("array",1,"list")
B.a5K=new A.p7("boolean",5,"boolean")
B.F2=new A.p7("integer",4,"int")
B.a5L=new A.p7("null",6,"nil")
B.PI=new A.p7("number",3,"num")
B.a5M=new A.p7("object",0,"object")
B.a5N=new A.p7("string",2,"string")
B.fov=new At.SY(null,null,null)
B.c33=new C.ab3(1/0,24,B.fov,null)
B.a5Z=new A.wy(!1)
B.c5g=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a64=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.c5m=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a65=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.c5q=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.c5z=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.c5K=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a69=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.c5U=w([10,16,12,8],x.n)
B.a6a=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.F7=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.c5Y=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.c6_=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a6d=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c64=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c68=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c69=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c6c=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a6e=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a6f=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a6g=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a6h=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c6g=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.vi=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c6l=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.PP=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c6p=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a6l=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c6u=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a6m=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a6n=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a6p=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.PR=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c6J=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a6r=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c6N=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c6P=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c6S=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a6u=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.F8=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a6x=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a6y=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.F9=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a6D=w(["d","h","m","m","e","p","sh"],x.s)
B.a6G=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c7j=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a6I=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a6J=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a6K=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c7s=w([3,4],x.t)
B.c7u=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c7v=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c7w=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.Fa=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6M=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a6N=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c7D=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a6O=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c7H=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a6P=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c7L=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c8b=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c8e=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a6V=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c8l=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c8p=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a6X=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c8q=w([4,4],x.t)
B.z5=w([4,5],x.t)
B.vj=w(["f.Kr.","e.Kr."],x.s)
B.a70=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.ch=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a71=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a72=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c8x=w(["prije Krista","poslije Krista"],x.s)
B.a73=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a74=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a75=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c8F=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.PS=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a76=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c8R=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a77=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a78=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a79=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c8W=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c8Z=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c94=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.aZ=w([5,6],x.t)
B.c9c=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c9e=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a7g=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a7h=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c9j=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a7i=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c9n=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a7k=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c9s=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c9v=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c9F=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c9H=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a7m=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c9L=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.Fc=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.azG=new A.hu(0,"custom")
B.azH=new A.hu(1,"typeMismatch")
B.azN=new A.hu(2,"constMismatch")
B.azV=new A.hu(3,"enumValueNotAllowed")
B.aA1=new A.hu(4,"formatInvalid")
B.VT=new A.hu(5,"refResolutionError")
B.VU=new A.hu(6,"allOfNotMet")
B.JE=new A.hu(7,"anyOfNotMet")
B.JF=new A.hu(8,"oneOfNotMet")
B.aA2=new A.hu(9,"notConditionViolated")
B.fde=new A.hu(10,"ifThenElseInvalid")
B.JD=new A.hu(11,"requiredPropertyMissing")
B.azI=new A.hu(12,"dependentRequiredMissing")
B.azJ=new A.hu(13,"additionalPropertyNotAllowed")
B.azK=new A.hu(14,"minPropertiesNotMet")
B.azL=new A.hu(15,"maxPropertiesExceeded")
B.fdf=new A.hu(16,"propertyNamesInvalid")
B.fdg=new A.hu(17,"patternPropertyValueInvalid")
B.fdh=new A.hu(18,"unevaluatedPropertyNotAllowed")
B.azM=new A.hu(19,"minItemsNotMet")
B.azO=new A.hu(20,"maxItemsExceeded")
B.azP=new A.hu(21,"uniqueItemsViolated")
B.azQ=new A.hu(22,"containsInvalid")
B.azR=new A.hu(23,"minContainsNotMet")
B.azS=new A.hu(24,"maxContainsExceeded")
B.fdi=new A.hu(25,"itemInvalid")
B.fdj=new A.hu(26,"prefixItemInvalid")
B.fdk=new A.hu(27,"unevaluatedItemNotAllowed")
B.azT=new A.hu(28,"minLengthNotMet")
B.azU=new A.hu(29,"maxLengthExceeded")
B.azW=new A.hu(30,"patternMismatch")
B.azX=new A.hu(31,"minimumNotMet")
B.azY=new A.hu(32,"maximumExceeded")
B.azZ=new A.hu(33,"exclusiveMinimumNotMet")
B.aA_=new A.hu(34,"exclusiveMaximumExceeded")
B.aA0=new A.hu(35,"multipleOfInvalid")
B.c9S=w([B.azG,B.azH,B.azN,B.azV,B.aA1,B.VT,B.VU,B.JE,B.JF,B.aA2,B.fde,B.JD,B.azI,B.azJ,B.azK,B.azL,B.fdf,B.fdg,B.fdh,B.azM,B.azO,B.azP,B.azQ,B.azR,B.azS,B.fdi,B.fdj,B.fdk,B.azT,B.azU,B.azW,B.azX,B.azY,B.azZ,B.aA_,B.aA0],C.G("o<hu>"))
B.a7n=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.Kd=new A.kj("v0.9.1",0,9,1,1,"v0_9_1")
B.PT=w([B.tF,B.Kd,B.bS],x.mu)
B.a7o=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.ly=w([6,6],x.t)
B.c9Y=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.Fd=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a7r=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a7s=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a7t=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a7u=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a7v=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.ca6=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a7w=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.vl=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a7x=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.cac=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.caf=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.cah=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.rw=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.cal=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.Ff=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a7B=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.can=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a7C=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a7D=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.cas=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a7E=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a7G=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a7H=w(["pr. Kr.","po Kr."],x.s)
B.caE=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a7I=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a7J=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.caG=w(["vorm.","nam."],x.s)
B.a7L=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a7M=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.caP=w(["voor Christus","n\xe1 Christus"],x.s)
B.a7R=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.cb3=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a7S=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.cb4=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a7T=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.cbb=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.cbe=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.cbg=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.cbh=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a7U=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.cbq=w(["\u0561","\u0570"],x.s)
B.cbz=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cp=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a7W=w(["n","p","u","s","\u0161","p","s"],x.s)
B.cbE=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.cbI=w(["prije nove ere","nove ere"],x.s)
B.cbN=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.cbR=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.cbS=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.cbT=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a7Y=w(["p. n. e.","n. e."],x.s)
B.cbY=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.Fi=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.vo=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.cc6=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.cc7=w(["v.Chr.","n.Chr."],x.s)
B.cc9=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.ccb=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a80=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.ccd=w(["A.M.","G.M."],x.s)
B.a81=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.Fj=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a82=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.di=w(["AM","PM"],x.s)
B.ccw=w(["\xee.Hr.","d.Hr."],x.s)
B.eL=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a83=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.ccC=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a84=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.ccL=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.ccS=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a85=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.ccW=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.vp=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a86=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.cd0=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.cd4=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a87=w(["BCE","CE"],x.s)
B.fA=w(["BC","AD"],x.s)
B.cd5=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a88=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.cdb=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a89=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.pw=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.cdi=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a8b=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.cdr=w(["a.","p."],x.s)
B.a8c=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cds=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.z7=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a8d=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.cdy=w(["pred Kr.","po Kr."],x.s)
B.cdG=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.cdJ=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.cdK=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.cdO=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a8f=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a8g=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.cdR=w(["CC","OC"],x.s)
B.a8i=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.cdU=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.mx=w(["S","M","T","O","T","F","L"],x.s)
B.ce_=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.ce2=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.ce6=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.ce8=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a8k=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.YX=new A.h_(48,57)
B.ceb=w([B.YX],x.I)
B.cee=w(["Courier"],x.s)
B.io=w(["D","L","M","M","J","V","S"],x.s)
B.a8l=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bZB=new C.lU("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.u)
B.bZv=new C.lU("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.u)
B.bZC=new C.lU("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.u)
B.bZD=new C.lU("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.u)
B.bZu=new C.lU("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.u)
B.bZw=new C.lU("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.u)
B.bZA=new C.lU("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.u)
B.bZz=new C.lU("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.u)
B.bZx=new C.lU("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.u)
B.bZy=new C.lU("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.u)
B.a8m=w([B.bZB,B.bZv,B.bZC,B.bZD,B.bZu,B.bZw,B.bZA,B.bZz,B.bZx,B.bZy],C.G("o<lU>"))
B.a8n=w(["avanti Cristo","dopo Cristo"],x.s)
B.a8o=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.ceo=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a8p=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.ces=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.cex=w(["ap.","ip."],x.s)
B.vr=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.Fl=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.ceG=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.ceL=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.vs=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a8u=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a8v=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eM=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a8w=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.py=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.cf1=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.cf2=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.Fm=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.cf7=w(["pred Kristom","po Kristovi"],x.s)
B.cfb=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a8y=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.cfk=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.cfm=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a8z=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a8B=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a8C=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a8D=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.cfD=w(["F1","F2","F3","F4"],x.s)
B.cfE=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.cfJ=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.cfL=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a8E=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.Q2=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a8G=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aSX=new A.h_(65,90)
B.aT2=new A.h_(95,95)
B.aT3=new A.h_(97,122)
B.cfY=w([B.YX,B.aSX,B.aT2,B.aT3],x.I)
B.cg4=w([D.d,D.ka,D.aq,D.es,D.GS,D.zD],C.G("o<BA>"))
B.cg7=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.cg8=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a8I=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a8K=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.cgh=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a8M=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a8N=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.cgo=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a8O=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.cgq=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a8P=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.Fn=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cgw=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a8R=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.cgC=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a8S=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.cgG=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.cgH=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a8T=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.cgN=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a8U=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a8V=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vt=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.Fo=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.cgU=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.cgX=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.Se=new A.JP(0,"idle")
B.Hn=new A.JP(1,"listening")
B.Sf=new A.JP(2,"thinking")
B.Ho=new A.JP(3,"speaking")
B.Q4=w([B.Se,B.Hn,B.Sf,B.Ho],C.G("o<JP>"))
B.cgZ=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.Q5=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a8Y=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.ch8=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a9_=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mz=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a91=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a92=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.chj=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.chm=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.chr=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a94=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.cht=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a95=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.Fp=w(["M","S","S","R","K","J","S"],x.s)
B.a98=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.Fq=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.chG=w(["f.h.","e.h."],x.s)
B.a99=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a9a=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a9b=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a9c=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.chR=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.chV=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.chX=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.ci0=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.ci1=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.ci3=w(["p.d.","m.d."],x.s)
B.ci5=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.ci6=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.cia=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a9g=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aT4=new A.h_(9,13)
B.aST=new A.h_(32,32)
B.aSS=new A.h_(160,160)
B.aSV=new A.h_(5760,5760)
B.aSY=new A.h_(8192,8202)
B.aSZ=new A.h_(8232,8233)
B.aT0=new A.h_(8239,8239)
B.aT1=new A.h_(8287,8287)
B.aSQ=new A.h_(12288,12288)
B.aSW=new A.h_(65279,65279)
B.cie=w([B.aT4,B.aST,B.aSS,B.aSV,B.aSY,B.aSZ,B.aT0,B.aT1,B.aSQ,B.aSW],x.I)
B.a9h=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cig=w(["\xd6\xd6","\xd6S"],x.s)
B.cih=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.cii=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.cij=w(["prie\u0161piet","popiet"],x.s)
B.cim=w(["K.a.","K.o."],x.s)
B.cio=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a9i=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.ciu=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a9j=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a9k=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.ciz=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.ciC=w(["de.","du."],x.s)
B.ciG=w(["i. e.","i. sz."],x.s)
B.a9l=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a9m=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.ciL=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.ciO=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a9o=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a9p=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.Fs=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a9q=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.Ft=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lz=w(["K1","K2","K3","K4"],x.s)
B.cja=w(["KK","BK"],x.s)
B.cje=w(["KS1","KS2","KS3","KS4"],x.s)
B.vu=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a9w=w(["m.","p."],x.s)
B.cjg=w(["KV1","KV2","KV3","KV4"],x.s)
B.cjn=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.Fu=w(["n","p","u","s","\u010d","p","s"],x.s)
B.cjq=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a9y=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a9z=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.cjt=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.cjv=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.cjx=w([0.62,1],x.n)
B.Fw=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.Fx=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a9C=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a9D=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.cjN=w(["m.a.","milodiy"],x.s)
B.cjO=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.cjW=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a9E=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nX=w(["a.C.","d.C."],x.s)
B.ck9=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kR=w(["a.m.","p.m."],x.s)
B.cka=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.ckd=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a9F=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a9G=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.ckh=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Fy=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.cki=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.ckk=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.ckl=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.Q7=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.ckv=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a9J=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a9K=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.ckO=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.Fz=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.ckS=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a9S=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.cl_=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.cl1=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a9T=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.cl4=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cl5=w(["pre nove ere","nove ere"],x.s)
B.a9U=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.a9V=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.FA=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.a9W=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.a9X=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.clm=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.Q8=w(["av. J.-C.","ap. J.-C."],x.s)
B.a9Z=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.Q9=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.clx=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.aa_=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aa0=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.clz=w(["p.K.","mb.K."],x.s)
B.aa1=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.clI=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.clJ=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.clL=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.clP=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.clQ=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.aa3=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.aa5=w(["S","M","D","W","D","V","S"],x.s)
B.cm_=w(["vm.","nm."],x.s)
B.aa7=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.cm4=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cm5=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.cm9=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.aa9=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kS=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.cmc=w(["antes de Cristo","despois de Cristo"],x.s)
B.Qa=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.cmf=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.cmi=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.aab=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.aac=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cmv=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cmw=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cmx=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dHy=new C.W("@catalogId","catalogId")
B.asM=new C.W("@metadata","metadata")
B.asK=new C.W("@accessibility","accessibility")
B.asL=new C.W("@checks","checks")
B.cmy=w([B.dHy,B.asM,B.asK,B.asL],x.m_)
B.cmz=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aSO=new A.h_(0,9)
B.aSP=new A.h_(11,12)
B.aSR=new A.h_(14,8231)
B.aT_=new A.h_(8234,1114111)
B.cmA=w([B.aSO,B.aSP,B.aSR,B.aT_],x.I)
B.cmB=w(["r.n.","i.n."],x.s)
B.aaf=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cmC=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.Qc=w(["\u0635","\u0645"],x.s)
B.cmJ=w(["para Krishtit","mbas Krishtit"],x.s)
B.cmK=w(["PG","PTG"],x.s)
B.cmL=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cmO=w(["D","L","M","M","X","V","S"],x.s)
B.cmQ=w(["N","P","W","\u015a","C","P","S"],x.s)
B.aak=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cmR=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.aal=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cmZ=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cn0=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.aan=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.aap=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.aaq=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.aar=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.aBt=new A.xN(1,"number")
B.aBu=new A.xN(3,"array")
B.aBv=new A.xN(4,"object")
B.cn9=w([B.tG,B.aBt,B.By,B.aBu,B.aBv,B.ql,B.Wx,B.ow],C.G("o<xN>"))
B.Qe=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cna=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.aas=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.aau=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.aav=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cnf=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cni=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cnm=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dj=w(["Q1","Q2","Q3","Q4"],x.s)
B.aaw=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.aax=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cnq=w(["v.C.","n.C."],x.s)
B.cnt=w(["fyrir Krist","eftir Krist"],x.s)
B.cnw=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aM_=new C.bt(0,D.am,D.xW,D.Hj,32)
B.cny=w([B.aM_],x.V)
B.aaz=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cnB=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cnF=w(["QK","WK"],x.s)
B.aaB=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.aaC=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.cnH=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.cnM=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.pA=w(["S","M","D","M","D","F","S"],x.s)
B.co1=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.aaF=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vv=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.aaG=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.zb=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.co3=w(["R1","R2","R3","R4"],x.s)
B.aaJ=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.aaL=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.cob=w(["RC","AD"],x.s)
B.aaM=w(["P","P","S","\xc7","P","C","C"],x.s)
B.coh=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cok=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.aaN=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.aaO=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.aaQ=w(["S","P","O","T","C","P","S"],x.s)
B.aaR=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.aaS=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.aaT=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.coz=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.coG=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.coJ=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.aaV=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.FC=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.aaW=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.coN=w(["S1","S2","S3","S4"],x.s)
B.aaY=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.aaZ=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.coU=w(["SA","CH"],x.s)
B.ab1=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.ab2=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.cp4=w(["SM1","SM2","SM3","SM4"],x.s)
B.ab4=w(["SM","M"],x.s)
B.ab5=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.ab6=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cpa=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eN=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.ab7=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.ab8=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.FD=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.aba=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.abb=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.cpp=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.ip=w(["T1","T2","T3","T4"],x.s)
B.abc=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.abd=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.cpy=w(["TCN","SCN"],x.s)
B.abf=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cpC=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.cpG=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cpK=w(["TO","TK"],x.s)
B.cpQ=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.abi=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.cqh=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.cqi=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.iq=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.abo=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.abp=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.abq=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.abr=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.FF=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.abt=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.abu=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.abw=w(["e","y","m","m","m","m","p"],x.s)
B.cqM=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cqN=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.cqU=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.cqX=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.cqZ=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.abz=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aOV=new A.aKS()
B.aOW=new A.aKT()
B.cr9=w([B.aOV,B.aOW],C.G("o<SX>"))
B.cra=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.crd=w(["\u0642.\u0645.","\u0645."],x.s)
B.abB=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.Qj=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dHN=new C.W("true",!0)
B.dFZ=new C.W("false",!1)
B.dGR=new C.W("null",null)
B.cri=w([B.dHN,B.dFZ,B.dGR],C.G("o<+(c,T?)>"))
B.crl=w(["dop.","pop."],x.s)
B.crm=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.cro=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.abE=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.abF=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.cru=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.FG=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.pB=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.cry=w(["M\xd6","MS"],x.s)
B.abH=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c9=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.abJ=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.crF=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.crI=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.crM=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.crN=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.crP=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.FH=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.crW=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.abN=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.cs0=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.cs2=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.pC=w(["v. Chr.","n. Chr."],x.s)
B.abO=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.abP=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.abR=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.abS=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cso=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.abU=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.abV=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.csr=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.FI=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.csw=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.abX=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.csy=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.abY=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.abZ=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Qn=w(["\u0642.\u0645","\u0645"],x.s)
B.csC=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.csF=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.csI=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.csJ=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.ac1=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.csL=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.ac3=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.ac4=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.csP=w(["pr. Kr.","po. Kr."],x.s)
B.csQ=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vx=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.csX=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.ac6=w(["a. C.","d. C."],x.s)
B.ct3=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.ct6=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.cta=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.ctb=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.cti=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.ac9=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.acb=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.ctx=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.acc=w(["Z","M","D","W","D","V","Z"],x.s)
B.ctC=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.ctJ=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.FK=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.ace=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.acf=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.acg=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.ach=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.aci=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cu7=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.acl=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.acm=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cud=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.acn=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.cug=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.cuh=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.cul=w(["aC","dC"],x.s)
B.aco=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.cuy=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.FL=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mB=w(["a","p"],x.s)
B.FM=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.cuR=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.Qq=w(["allOf","anyOf","oneOf"],x.s)
B.cuZ=w(["allOf","anyOf","oneOf","not"],x.s)
B.cv_=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jH=w(["am","pm"],x.s)
B.pE=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.cvz=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.act=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.cvC=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.acw=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.acv=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.cvL=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.acy=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.cvT=w(["b","h"],x.s)
B.cvY=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cw1=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cw4=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.acz=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cwe=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acA=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cwo=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cwq=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.acC=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cwC=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.acG=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.acH=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cwL=w(["eKr.","jKr."],x.s)
B.jI=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cxv=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.Qv=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mC=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.cyi=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.cyk=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cyr=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.acM=w(["Y","D","S","C","P","J","S"],x.s)
B.acN=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.FP=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.acP=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.cyY=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.FQ=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.czf=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.acR=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.czH=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.acT=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.acU=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.acV=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.czP=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.czV=w(["eKr","pKr"],x.s)
B.czX=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.cA0=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.FR=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.ad_=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.cAg=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.ad0=w(["S","M","\xde","M","F","F","L"],x.s)
B.cAz=w([],x.u)
B.aN=w([],x.w)
B.cAv=w([],x.Q)
B.cAS=w([],C.G("o<io<0&,jm>>"))
B.cAy=w([],C.G("o<eez>"))
B.mD=w([],x.I)
B.ad4=w([],x.jO)
B.ad3=w([],C.G("o<E3>"))
B.cAw=w([],x.iK)
B.FS=w([],x.d)
B.ad2=w([],C.G("o<jn<0&>>"))
B.cAA=w([],C.G("o<+(p,C)>"))
B.cBw=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.zl=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.Gc=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.adJ=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.adK=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cBL=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.cBN=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.adL=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.Gd=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.QT=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.adM=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.QU=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cBS=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.adN=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.adO=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.Ge=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cBX=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.adP=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.QV=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cBZ=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.QW=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.adQ=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.adR=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cCb=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.adS=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.adT=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cCk=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cCt=w(["fm","em"],x.s)
B.adV=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.adW=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cCI=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cCL=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vC=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.Gf=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vD=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cD9=w(["1T","2T","3T","4T"],x.s)
B.ae0=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cDf=w(["g","a"],x.s)
B.cDw=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cDF=w(["dop.","odp."],x.s)
B.cDW=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.ae3=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.ae4=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cE3=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.ae5=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.ae6=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cEa=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cEb=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.bt=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cEg=w(["I k.","II k.","III k.","IV k."],x.s)
B.cEh=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.ae8=w(["7","1","2","3","4","5","6"],x.s)
B.cEk=w(["p.n.e.","n.e."],x.s)
B.cEo=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.ae9=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cEp=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cEs=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.aeb=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cEv=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.aec=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cEw=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cEy=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cEz=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.aed=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cEY=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.aee=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cF8=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.aef=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cFa=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.aeg=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.aei=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cFi=w(["a-raok J.K.","goude J.K."],x.s)
B.aej=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.aek=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.aem=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.aeo=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.aep=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cFn=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.Gi=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cFr=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.aer=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.aes=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cFx=w(["pred Kristusom","po Kristusu"],x.s)
B.cFD=w(["id","component"],x.s)
B.aet=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.Gj=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cG2=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.aev=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.Gk=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cGf=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.aew=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cGj=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.Gl=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cGk=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.aex=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.aey=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cGn=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cGq=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cGt=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cGw=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cGE=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cGI=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cGL=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cGT=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.aez=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cGW=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cGZ=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.aeB=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cH2=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.aeE=w(["S","Ll","M","M","I","G","S"],x.s)
B.cHi=w(["Cyn Crist","Oed Crist"],x.s)
B.cHm=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cHo=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.aeG=w(["A","A","T","A","A","Z","A"],x.s)
B.cHy=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.Gm=w(["D","L","M","X","J","V","S"],x.s)
B.aeJ=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.aeK=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cHN=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.rF=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.aZk=new C.E(1,0.48627450980392156,0.3607843137254902,1,D.p)
B.cHS=w([A2.M8,A2.a_g,B.aZk],x.O)
B.pH=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.aeO=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.aeP=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.aeQ=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cIl=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.aeT=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cIu=w(["p\u0159. n. l.","n. l."],x.s)
B.aeU=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cIA=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cIC=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.aeV=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iW=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.aeX=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cIP=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cIQ=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.Gp=w(["D","L","M","M","G","V","S"],x.s)
B.cJ6=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Gq=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cJf=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.aeY=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cJt=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cJy=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.Gr=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cJQ=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.af2=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cKb=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cKc=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cKq=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.af3=w(["S","M","T","K","T","P","L"],x.s)
B.af5=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cKJ=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.af6=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cKV=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.af7=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.af8=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cKY=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cKZ=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cL_=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cL4=w(["voor Christus","na Christus"],x.s)
B.af9=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cL5=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cL6=w([12,24,32,20,12],x.n)
B.afb=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.afc=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.afd=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.R0=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.afe=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.Gs=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.aff=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.mF=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cM_=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cM4=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cMQ=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vG=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cMY=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.Gt=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.afl=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.afm=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.afo=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cN8=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cNc=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.afp=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cNf=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cNg=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cNj=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.afs=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.aft=w(["pdC","ddC"],x.s)
B.cNE=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.afv=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cNM=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cNO=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.afw=w(["S","K","R","S","N","T","M"],x.s)
B.cNZ=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.afx=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.afy=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cOw=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.afA=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cOG=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cOL=w(["miloddan avvalgi","milodiy"],x.s)
B.afC=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cOO=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.Gv=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.afE=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.afF=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.afG=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cPe=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cPk=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.afL=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.R2=w(["antes de Cristo","depois de Cristo"],x.s)
B.afN=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cPz=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cPB=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.kf=new A.vf("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.zX=new A.vf("EXECUTION_ERROR",1,"executionError")
B.dR4=new A.vf("UNKNOWN_FUNCTION",2,"unknownFunction")
B.atn=new A.vf("UNKNOWN_ERROR",3,"unknownError")
B.dR5=new A.vf("TIMEOUT",4,"timeout")
B.t9=new A.vf("CANCELLED",5,"cancelled")
B.atm=new A.vf("DISPOSED",6,"disposed")
B.dR2=new A.vf("DUPLICATE",7,"duplicate")
B.dR6=new A.vf("TOO_MANY_PENDING",8,"tooManyPending")
B.dR3=new A.vf("NO_LISTENER",9,"noListener")
B.cQ7=w([B.kf,B.zX,B.dR4,B.atn,B.dR5,B.t9,B.atm,B.dR2,B.dR6,B.dR3],C.G("o<vf>"))
B.afT=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.afU=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.afV=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cQp=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cRk=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.ag_=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.ag1=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cSr=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cSt=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.ag2=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cSz=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cSD=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.kU=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cSF=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.ag4=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cSI=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.ag5=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.ag8=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cSO=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cST=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.agd=w(["S","M","B","T","S","H","M"],x.s)
B.cTa=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.zr=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.Gx=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.agf=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.ir=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cTF=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.agg=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.agi=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cTM=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cTN=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cTT=w(["1kv","2kv","3kv","4kv"],x.s)
B.cTY=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cU_=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.agm=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.Gz=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.agn=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.GA=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.ago=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cUC=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cUF=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cUM=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.agq=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.GB=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cUO=w(["n","p","w","\u015b","c","p","s"],x.s)
B.GC=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.agr=w(["A","I","S","R","K","J","S"],x.s)
B.ags=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.GD=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rL=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cUR=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pI=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cUY=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mH=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cV5=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cVl=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.agy=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cVs=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.agA=w(["K","N","T","A","A","J","S"],x.s)
B.agB=w(["S.M.","TM"],x.s)
B.agC=w([B.a5M,B.a5J,B.a5N,B.PI,B.F2,B.a5K,B.a5L],x.jf)
B.cVV=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.agE=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.agF=w(["Sebelum Masehi","Masehi"],x.s)
B.GE=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cWx=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cWC=w(["e.\u0259.","y.e."],x.s)
B.GF=w(["P","E","T","K","N","R","L"],x.s)
B.agH=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cWF=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cWG=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.agI=w(["D","L","M","C","D","A","S"],x.s)
B.agJ=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.agK=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cWL=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cWM=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.GG=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jJ=w(["Before Christ","Anno Domini"],x.s)
B.cX3=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.agN=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.agP=w(["I","A","A","A","O","O","L"],x.s)
B.cXH=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cXP=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cXQ=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.agR=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.agS=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cXR=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cXU=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cXY=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cY0=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.agU=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.zs=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.agW=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.agX=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cYe=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cYg=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.agY=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.agZ=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cYq=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cYr=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.ah0=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cYL=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.ah5=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.ah6=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.ah8=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cYW=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.ah9=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.dfu={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cQQ=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.cfH=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.cg9=w(["1\xba","186","421","927","1228","1511"],x.s)
B.coV=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c62=w(["1\xba","485","489","994","1015"],x.s)
B.cqr=w(["5\xba","158","310","312","386"],x.s)
B.cVC=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cmP=w(["3\xba","97","106","142","150"],x.s)
B.cUe=w(["1\xba","4\xba","18","103","112"],x.s)
B.czS=w(["1\xba","7\xba","22","34"],x.s)
B.d0u=new C.a4(B.dfu,[B.cQQ,B.cfH,B.cg9,B.coV,B.c62,B.cqr,B.cVC,B.cmP,B.cUe,B.czS],C.G("a4<c,O<c>>"))
B.deZ={"v0.9":0,"v0.9.1":1}
B.au4=new C.c5(B.deZ,2,x.M)
B.dgP={"1.0":0}
B.aua=new C.c5(B.dgP,1,x.M)
B.d0x=new C.dx([B.tF,B.au4,B.Kd,B.au4,B.bS,B.aua],C.G("dx<kj,cs<c>>"))
B.deP={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.dgS={"0.8":0}
B.dSV=new C.c5(B.dgS,1,x.M)
B.dfF={"0.9":0,"0.9.1":1}
B.dTu=new C.c5(B.dfF,2,x.M)
B.dgt={"0.9.1":0,"0.9":1}
B.dTb=new C.c5(B.dgt,2,x.M)
B.d0F=new C.a4(B.deP,[B.dSV,B.dTu,B.dTb,B.aua],C.G("a4<c,cs<c>>"))
B.dh0={accessibility:0,metadata:1,checks:2}
B.o3={$ref:0}
B.d2q=new C.a4(B.o3,[y.w],x.J)
B.deg={type:0,properties:1,additionalProperties:2}
B.anc={extensions:0}
B.amq=new C.a4(D.zJ,["object"],x.m)
B.d64=new C.a4(B.anc,[B.amq],x.g8)
B.d0E=new C.a4(B.deg,["object",B.d64,!1],x.J)
B.dh9={type:0,items:1}
B.d2p=new C.a4(B.o3,["common_types.json#/$defs/CheckRule"],x.m)
B.d7z=new C.a4(B.dh9,["array",B.d2p],x.J)
B.amc=new C.a4(B.dh0,[B.d2q,B.d0E,B.d7z],C.G("a4<c,X<c,T?>>"))
B.deo={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.d1k=new C.a4(B.deo,["~0","~1","~2","~3","~4","~5"],x.m)
B.hH={type:0,properties:1,required:2}
B.deD={component:0,url:1,description:2,weight:3}
B.hi={const:0}
B.d2M=new C.a4(B.hi,["AudioPlayer"],x.J)
B.Hd={$ref:0,description:1,"x-a2ui-url-context":2}
B.d8g=new C.a4(B.Hd,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.zI={description:0,$ref:1}
B.d76=new C.a4(B.zI,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.dfc={type:0,description:1,catalogDefRef:2}
B.hE=new C.a4(B.dfc,["number",y.v,"#/$defs/Weight"],x.J)
B.d1Q=new C.a4(B.deD,[B.d2M,B.d8g,B.d76,B.hE],x.J)
B.Qu=w(["component","url"],x.c)
B.d1p=new C.a4(B.hH,["object",B.d1Q,B.Qu],x.J)
B.dfG={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.d2R=new C.a4(B.hi,["Image"],x.J)
B.d8f=new C.a4(B.Hd,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dl={$ref:0,description:1}
B.d6D=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.jM={type:0,description:1,enum:2,default:3}
B.c7h=w(["contain","cover","fill","none","scaleDown"],x.c)
B.d3j=new C.a4(B.jM,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c7h,"fill"],x.J)
B.cXB=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.d3g=new C.a4(B.jM,["string","A hint for the image size and style.",B.cXB,"mediumFeature"],x.J)
B.d4I=new C.a4(B.dfG,[B.d2R,B.d8f,B.d6D,B.d3j,B.d3g,B.hE],x.J)
B.d1t=new C.a4(B.hH,["object",B.d4I,B.Qu],x.J)
B.dge={component:0,name:1,weight:2}
B.d2P=new C.a4(B.hi,["Icon"],x.J)
B.S1={description:0,oneOf:1}
B.dh7={type:0,enum:1}
B.cP4=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.d0j=new C.a4(B.dh7,["string",B.cP4],x.J)
B.S0={type:0,properties:1,required:2,additionalProperties:3}
B.dgZ={svgPath:0}
B.GW=new C.a4(B.o3,["common_types.json#/$defs/DynamicString"],x.J)
B.d8o=new C.a4(B.dgZ,[B.GW],x.J)
B.cS5=w(["svgPath"],x.c)
B.d1g=new C.a4(B.S0,["object",B.d8o,B.cS5,!1],x.J)
B.Rs=new C.a4(B.o3,["common_types.json#/$defs/DataBinding"],x.J)
B.chL=w([B.d0j,B.d1g,B.Rs],x.c)
B.d0B=new C.a4(B.S1,["The name of the icon to display.",B.chL],x.J)
B.d2X=new C.a4(B.dge,[B.d2P,B.d0B,B.hE],x.J)
B.cxH=w(["component","name"],x.c)
B.d1u=new C.a4(B.hH,["object",B.d2X,B.cxH],x.J)
B.dfT={component:0,tabs:1,weight:2}
B.d2K=new C.a4(B.hi,["Tabs"],x.J)
B.ddW={type:0,description:1,minItems:2,items:3}
B.dh4={title:0,child:1}
B.d77=new C.a4(B.zI,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.d6K=new C.a4(B.dl,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d87=new C.a4(B.dh4,[B.d77,B.d6K],x.J)
B.cT8=w(["title","child"],x.c)
B.d1h=new C.a4(B.S0,["object",B.d87,B.cT8,!1],x.J)
B.d2h=new C.a4(B.ddW,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.d1h],x.J)
B.d2Z=new C.a4(B.dfT,[B.d2K,B.d2h,B.hE],x.J)
B.cxJ=w(["component","tabs"],x.c)
B.d1v=new C.a4(B.hH,["object",B.d2Z,B.cxJ],x.J)
B.dhk={component:0,children:1,direction:2,align:3,weight:4}
B.d2E=new C.a4(B.hi,["List"],x.J)
B.d78=new C.a4(B.zI,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cV7=w(["vertical","horizontal"],x.c)
B.d3i=new C.a4(B.jM,["string","The direction in which the list items are laid out.",B.cV7,"vertical"],x.J)
B.afY=w(["start","center","end","stretch"],x.c)
B.d3b=new C.a4(B.jM,["string","Defines the alignment of children along the cross axis.",B.afY,"stretch"],x.J)
B.d1c=new C.a4(B.dhk,[B.d2E,B.d78,B.d3i,B.d3b,B.hE],x.J)
B.Qt=w(["component","children"],x.c)
B.d1w=new C.a4(B.hH,["object",B.d1c,B.Qt],x.J)
B.dhn={component:0,text:1,variant:2,weight:3}
B.d2I=new C.a4(B.hi,["Text"],x.J)
B.d6J=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cwR=w(["caption","body"],x.c)
B.d3e=new C.a4(B.jM,["string","A hint for the base text style.",B.cwR,"body"],x.J)
B.d2v=new C.a4(B.dhn,[B.d2I,B.d6J,B.d3e,B.hE],x.J)
B.cxK=w(["component","text"],x.c)
B.d1x=new C.a4(B.hH,["object",B.d2v,B.cxK],x.J)
B.dhg={valid:0}
B.d6c=new C.a4(D.zJ,["boolean"],x.m)
B.d7q=new C.a4(B.dhg,[B.d6c],x.g8)
B.cUT=w(["valid"],x.s)
B.d1y=new C.a4(B.hH,["object",B.d7q,B.cUT],x.J)
B.deX={"@call":0,args:1}
B.dha={type:0,not:1}
B.d2N=new C.a4(B.hi,["@index"],x.m)
B.d4i=new C.a4(B.dha,["string",B.d2N],C.G("a4<c,T>"))
B.d4H=new C.a4(B.deX,[B.d4i,B.amq],C.G("a4<c,X<c,T>>"))
B.cuJ=w(["@call"],x.s)
B.d1z=new C.a4(B.hH,["object",B.d4H,B.cuJ],x.J)
B.dgp={component:0,trigger:1,content:2,weight:3}
B.d2O=new C.a4(B.hi,["Modal"],x.J)
B.d6v=new C.a4(B.dl,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.d6C=new C.a4(B.dl,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d8J=new C.a4(B.dgp,[B.d2O,B.d6v,B.d6C,B.hE],x.J)
B.cxL=w(["component","trigger","content"],x.c)
B.d1A=new C.a4(B.hH,["object",B.d8J,B.cxL],x.J)
B.dhA={component:0,url:1,posterUrl:2,weight:3}
B.d2S=new C.a4(B.hi,["Video"],x.J)
B.d8d=new C.a4(B.Hd,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d8e=new C.a4(B.Hd,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.d1H=new C.a4(B.dhA,[B.d2S,B.d8d,B.d8e,B.hE],x.J)
B.d1D=new C.a4(B.hH,["object",B.d1H,B.Qu],x.J)
B.dej={component:0,axis:1,weight:2}
B.d2B=new C.a4(B.hi,["Divider"],x.J)
B.cET=w(["horizontal","vertical"],x.c)
B.d3c=new C.a4(B.jM,["string","The orientation of the divider.",B.cET,"horizontal"],x.J)
B.d4Q=new C.a4(B.dej,[B.d2B,B.d3c,B.hE],x.J)
B.cxE=w(["component"],x.c)
B.d1F=new C.a4(B.hH,["object",B.d4Q,B.cxE],x.J)
B.de7={component:0,child:1,weight:2}
B.d2G=new C.a4(B.hi,["Card"],x.J)
B.d6y=new C.a4(B.dl,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.d69=new C.a4(B.de7,[B.d2G,B.d6y,B.hE],x.J)
B.cxF=w(["component","child"],x.c)
B.d1G=new C.a4(B.hH,["object",B.d69,B.cxF],x.J)
B.der={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.amk=new C.a4(B.der,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zK={type:0,allOf:1}
B.vM=new C.a4(B.o3,["common_types.json#/$defs/Checkable"],x.J)
B.dey={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.d2C=new C.a4(B.hi,["DateTimeInput"],x.J)
B.d6H=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.Hc={type:0,description:1,default:2}
B.d0e=new C.a4(B.Hc,["boolean","If true, allows the user to select a date.",!1],x.J)
B.d0g=new C.a4(B.Hc,["boolean","If true, allows the user to select a time.",!1],x.J)
B.anb={allOf:0,description:1}
B.dg8={if:0,then:1}
B.Rw=new C.a4(D.zJ,["string"],x.J)
B.dgE={oneOf:0}
B.S2={format:0}
B.d0N=new C.a4(B.S2,["date"],x.J)
B.d0O=new C.a4(B.S2,["time"],x.J)
B.d0M=new C.a4(B.S2,["date-time"],x.J)
B.chD=w([B.d0N,B.d0O,B.d0M],x.c)
B.d1I=new C.a4(B.dgE,[B.chD],x.J)
B.d19=new C.a4(B.dg8,[B.Rw,B.d1I],x.J)
B.a9Q=w([B.GW,B.d19],x.c)
B.d7e=new C.a4(B.anb,[B.a9Q,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.d7d=new C.a4(B.anb,[B.a9Q,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.amz=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d81=new C.a4(B.dey,[B.d2C,B.d6H,B.d0e,B.d0g,B.d7e,B.d7d,B.amz,B.hE],x.J)
B.cxM=w(["component","value"],x.c)
B.d1r=new C.a4(B.hH,["object",B.d81,B.cxM],x.J)
B.ckI=w([B.vM,B.d1r],x.c)
B.d4T=new C.a4(B.zK,["object",B.ckI],x.J)
B.deq={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.d2A=new C.a4(B.hi,["Slider"],x.J)
B.d6O=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.d0d=new C.a4(B.Hc,["number","The minimum value of the slider.",0],x.J)
B.vU={type:0,description:1}
B.d34=new C.a4(B.vU,["number","The maximum value of the slider."],x.J)
B.d6L=new C.a4(B.dl,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.S_={type:0,minimum:1,description:2}
B.d4P=new C.a4(B.S_,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d8h=new C.a4(B.deq,[B.d2A,B.d6O,B.d0d,B.d34,B.d6L,B.d4P,B.hE],x.J)
B.cxN=w(["component","value","max"],x.c)
B.d1B=new C.a4(B.hH,["object",B.d8h,B.cxN],x.J)
B.ckK=w([B.vM,B.d1B],x.c)
B.d4U=new C.a4(B.zK,["object",B.ckK],x.J)
B.deG={component:0,child:1,variant:2,action:3,weight:4}
B.d2F=new C.a4(B.hi,["Button"],x.J)
B.d6I=new C.a4(B.dl,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.cz_=w(["default","primary","borderless"],x.c)
B.d3d=new C.a4(B.jM,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.cz_,"default"],x.J)
B.d2r=new C.a4(B.o3,["common_types.json#/$defs/Action"],x.J)
B.d2i=new C.a4(B.deG,[B.d2F,B.d6I,B.d3d,B.d2r,B.hE],x.J)
B.cxG=w(["component","child","action"],x.c)
B.d1q=new C.a4(B.hH,["object",B.d2i,B.cxG],x.J)
B.ckH=w([B.vM,B.d1q],x.c)
B.d4V=new C.a4(B.zK,["object",B.ckH],x.J)
B.df9={component:0,label:1,value:2,weight:3}
B.d2L=new C.a4(B.hi,["CheckBox"],x.J)
B.d6M=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.d6E=new C.a4(B.dl,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.d1d=new C.a4(B.df9,[B.d2L,B.d6M,B.d6E,B.hE],x.J)
B.acJ=w(["component","label","value"],x.c)
B.d1s=new C.a4(B.hH,["object",B.d1d,B.acJ],x.J)
B.ckJ=w([B.vM,B.d1s],x.c)
B.d4W=new C.a4(B.zK,["object",B.ckJ],x.J)
B.dh6={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.d2H=new C.a4(B.hi,["TextField"],x.J)
B.d6N=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.d6V=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cIU=w(["longText","number","shortText","obscured"],x.c)
B.d38=new C.a4(B.jM,["string","The type of input field to display.",B.cIU,"shortText"],x.J)
B.d6_=new C.a4(B.dh6,[B.d2H,B.amz,B.d6N,B.d6V,B.d38,B.hE],x.J)
B.d1C=new C.a4(B.hH,["object",B.d6_,B.acJ],x.J)
B.ckL=w([B.vM,B.d1C],x.c)
B.d4X=new C.a4(B.zK,["object",B.ckL],x.J)
B.anf={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.and={value:0,min:1,max:2}
B.d6a=new C.a4(D.zJ,["array"],x.J)
B.ame=new C.a4(B.o3,["common_types.json#/$defs/FunctionCall"],x.J)
B.cep=w([B.Rw,B.d6a,B.Rs,B.ame],x.c)
B.d0z=new C.a4(B.S1,["The string or array whose length to check.",B.cep],x.J)
B.d4N=new C.a4(B.S_,["integer",0,"The minimum allowed length."],x.J)
B.d4O=new C.a4(B.S_,["integer",0,"The maximum allowed length."],x.J)
B.d7o=new C.a4(B.and,[B.d0z,B.d4N,B.d4O],x.J)
B.vH=w(["value"],x.c)
B.ane={required:0}
B.cJX=w(["min"],x.c)
B.d7h=new C.a4(B.ane,[B.cJX],x.J)
B.cJx=w(["max"],x.c)
B.d7i=new C.a4(B.ane,[B.cJx],x.J)
B.a9R=w([B.d7h,B.d7i],x.c)
B.d5V=new C.a4(B.anf,["object",B.d7o,B.vH,B.a9R,!1],x.J)
B.d2s=new C.a4(B.o3,["common_types.json#/$defs/DynamicNumber"],x.J)
B.d30=new C.a4(B.vU,["number","The minimum allowed value."],x.J)
B.d31=new C.a4(B.vU,["number","The maximum allowed value."],x.J)
B.d7n=new C.a4(B.and,[B.d2s,B.d30,B.d31],x.J)
B.d5W=new C.a4(B.anf,["object",B.d7n,B.vH,B.a9R,!1],x.J)
B.d6d=new C.a4(D.cQ,[],C.G("a4<c,uv>"))
B.zF=new C.a4(D.cQ,[],C.G("a4<c,vb>"))
B.mK=new C.a4(D.cQ,[],x.J)
B.d6s=new C.dx([E.Aq,"Toque para iniciar",E.oe,"Conectando com o professor\u2026",E.l2,"Ouvindo voc\xea\u2026",E.j4,"Professor explicando\u2026",E.wr,"Ocorreu um erro",E.tj,"Sess\xe3o encerrada"],C.G("dx<rD,c>"))
B.dga={invalidFunctionCall:0}
B.Rz=new C.a4(B.dga,[!0],x.jk)
B.amA=new C.dx([B.a2c,"Pronto",B.a2d,"Ouvindo",B.a2e,"Pensando",B.a2f,"Falando"],C.G("dx<OY,c>"))
B.mN={type:0,properties:1,required:2,unevaluatedProperties:3}
B.ded={value:0,currency:1,decimals:2,grouping:3}
B.d6u=new C.a4(B.dl,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.d6G=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.amy=new C.a4(B.dl,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.amx=new C.a4(B.dl,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.d1m=new C.a4(B.ded,[B.d6u,B.d6G,B.amy,B.amx],x.J)
B.cyd=w(["currency","value"],x.c)
B.d6Z=new C.a4(B.mN,["object",B.d1m,B.cyd,!1],x.J)
B.Hh={value:0}
B.dfQ={description:0}
B.d0v=new C.a4(B.dfQ,["The value to check."],x.J)
B.d0n=new C.a4(B.Hh,[B.d0v],x.J)
B.d7_=new C.a4(B.mN,["object",B.d0n,B.vH,!1],x.J)
B.d0m=new C.a4(B.Hh,[B.GW],x.J)
B.amF=new C.a4(B.mN,["object",B.d0m,B.vH,!1],x.J)
B.dhj={values:0}
B.deY={type:0,description:1,items:2,minItems:3}
B.d2t=new C.a4(B.o3,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d86=new C.a4(B.deY,["array","The list of boolean values to evaluate.",B.d2t,2],x.J)
B.d2u=new C.a4(B.dhj,[B.d86],x.J)
B.cUW=w(["values"],x.c)
B.amG=new C.a4(B.mN,["object",B.d2u,B.cUW,!1],x.J)
B.dhe={url:0}
B.dh8={type:0,format:1}
B.d5U=new C.a4(B.dh8,["string","uri"],x.J)
B.cCU=w([B.d5U,B.Rs,B.ame],x.c)
B.d0A=new C.a4(B.S1,["The URL to open.",B.cCU],x.J)
B.d8b=new C.a4(B.dhe,[B.d0A],x.J)
B.cU9=w(["url"],x.c)
B.d70=new C.a4(B.mN,["object",B.d8b,B.cU9,!1],x.J)
B.dhi={value:0,pattern:1}
B.d35=new C.a4(B.vU,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.d0w=new C.a4(B.dhi,[B.GW,B.d35],x.J)
B.cUV=w(["value","pattern"],x.c)
B.d71=new C.a4(B.mN,["object",B.d0w,B.cUV,!1],x.J)
B.d6U=new C.a4(B.dl,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.d0k=new C.a4(B.Hh,[B.d6U],x.J)
B.d72=new C.a4(B.mN,["object",B.d0k,B.vH,!1],x.J)
B.df1={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.d6P=new C.a4(B.dl,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.d6B=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.d6R=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.d6F=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.d6S=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.d6A=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.d6T=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.d0o=new C.a4(B.df1,[B.d6P,B.d6B,B.d6R,B.d6F,B.d6S,B.d6A,B.d6T],x.J)
B.cUU=w(["value","other"],x.c)
B.d73=new C.a4(B.mN,["object",B.d0o,B.cUU,!1],x.J)
B.dhh={value:0,format:1}
B.d6x=new C.a4(B.dl,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.d6w=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.d6r=new C.a4(B.dhh,[B.d6x,B.d6w],x.J)
B.cCv=w(["format","value"],x.c)
B.d74=new C.a4(B.mN,["object",B.d6r,B.cCv,!1],x.J)
B.ddT={value:0,decimals:1,grouping:2}
B.d6z=new C.a4(B.dl,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d8m=new C.a4(B.ddT,[B.d6z,B.amy,B.amx],x.J)
B.d75=new C.a4(B.mN,["object",B.d8m,B.vH,!1],x.J)
B.an5={type:0,description:1,properties:2,required:3}
B.ana={component:0,children:1,justify:2,align:3,weight:4}
B.d2J=new C.a4(B.hi,["Column"],x.J)
B.amH=new C.a4(B.zI,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.cj4=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.d37=new C.a4(B.jM,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.cj4,"start"],x.J)
B.cx6=w(["center","end","start","stretch"],x.c)
B.d3a=new C.a4(B.jM,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cx6,"stretch"],x.J)
B.d4L=new C.a4(B.ana,[B.d2J,B.amH,B.d37,B.d3a,B.hE],x.J)
B.d7f=new C.a4(B.an5,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.d4L,B.Qt],x.J)
B.d2Q=new C.a4(B.hi,["Row"],x.J)
B.crB=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.d3f=new C.a4(B.jM,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.crB,"start"],x.J)
B.d39=new C.a4(B.jM,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.afY,"stretch"],x.J)
B.d4M=new C.a4(B.ana,[B.d2Q,B.amH,B.d3f,B.d39,B.hE],x.J)
B.d7g=new C.a4(B.an5,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.d4M,B.Qt],x.J)
B.dfw={Weight:0}
B.d32=new C.a4(B.vU,["number",y.v],x.J)
B.d7y=new C.a4(B.dfw,[B.d32],x.J)
B.dhf={type:0,description:1,allOf:2}
B.dgD={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.d2D=new C.a4(B.hi,["ChoicePicker"],x.J)
B.d6Q=new C.a4(B.dl,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cQB=w(["multipleSelection","mutuallyExclusive"],x.c)
B.d36=new C.a4(B.jM,["string","A hint for how the choice picker should be displayed and behave.",B.cQB,"mutuallyExclusive"],x.J)
B.dec={type:0,description:1,items:2}
B.dgl={label:0,value:1}
B.d79=new C.a4(B.zI,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.d33=new C.a4(B.vU,["string","The stable value associated with this option."],x.J)
B.d85=new C.a4(B.dgl,[B.d79,B.d33],x.J)
B.cID=w(["label","value"],x.c)
B.d1i=new C.a4(B.S0,["object",B.d85,B.cID,!1],x.J)
B.d2o=new C.a4(B.dec,["array","The list of available options to choose from.",B.d1i],x.J)
B.d6t=new C.a4(B.dl,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cxe=w(["checkbox","chips"],x.c)
B.d3h=new C.a4(B.jM,["string","The display style of the component.",B.cxe,"checkbox"],x.J)
B.d0f=new C.a4(B.Hc,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.d6W=new C.a4(B.dgD,[B.d2D,B.d6Q,B.d36,B.d2o,B.d6t,B.d3h,B.d0f,B.hE],x.J)
B.cxI=w(["component","options","value"],x.c)
B.d1E=new C.a4(B.hH,["object",B.d6W,B.cxI],x.J)
B.ckM=w([B.vM,B.d1E],x.c)
B.d8c=new C.a4(B.dhf,["object","A component that allows selecting one or more options from a list.",B.ckM],x.J)
B.dhs={t:0,n:1,r:2,f:3,v:4}
B.d8l=new C.a4(B.dhs,[9,10,13,12,11],C.G("a4<c,p>"))
B.dcS=new A.Qb("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.dcT=new A.Qb("MEDIA_RESOLUTION_HIGH",3,"high")
B.dcU=new A.Qb("MEDIA_RESOLUTION_LOW",1,"low")
B.dcV=new A.Qb("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.dcW=new A.Qb("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.dd1=new AT.EF(A7.bF,"Ouvindo voc\xea no Professor",null)
B.H3=new C.YR(0,"escolha")
B.iX=new C.YR(1,"camera")
B.rY=new C.YR(3,"leis")
B.Hb=new A.Z2("cyclic",3,"cyclic")
B.RX=new A.Z2("pending",1,"pending")
B.o2=new A.Z2("resolved",0,"resolved")
B.RY=new A.Z2("unknown-type",2,"unknownType")
B.dkT=new C.q(0.35,-0.12)
B.dlR=new A.Z6("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.dlS=new A.Z6("OUTCOME_FAILED",2,"failed")
B.dlT=new A.Z6("OUTCOME_OK",1,"ok")
B.ao0=new A.Z6("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b75=new C.P(16,18,16,6)
B.e4r=new C.u(!0,D.cb,null,null,null,null,12,D.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eme=new C.H("Conversas passadas",null,B.e4r,null,null,null,null,null,null,null,null)
B.dmd=new C.B(B.b75,B.eme,null)
B.eoR=new C.H("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Al.AU,null,null,null,null,null,null,null,null)
B.dmW=new C.B(D.ad,B.eoR,null)
B.b7d=new C.P(16,32,16,32)
B.ewa=new C.H("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.fb,D.I,null,null,null,null,null,null,null)
B.dnq=new C.B(B.b7d,B.ewa,null)
B.Sv=new A.yK(0,"ZERO")
B.dK=new A.yK(1,"ONE")
B.t5=new A.yK(2,"TWO")
B.ke=new A.yK(3,"FEW")
B.jN=new A.yK(4,"MANY")
B.dC=new A.yK(5,"OTHER")
B.dWK=new C.a9(14,14,D.oJ,null)
B.eo0=new C.H("Conectando\u2026",null,Ay.mU,null,null,null,null,null,null,null,null)
B.aSl=new B4.WO(B.dWK,B.eo0,null,L.n7,G.hb,null,null)
B.aR7=new C.cV(D.v,null,null,B.aSl,null)
B.dzW=new C.dz(0,110,0,null,null,null,B.aR7,null)
B.cpr=w([D.y0,D.K,D.qF],x.O)
B.c3F=new C.aZ(D.aQ,D.aW,D.O,B.cpr,D.ze,null)
B.aLt=new C.t(null,null,null,null,null,B.c3F,D.l)
B.b2J=new C.c8(B.aLt,D.ax,null,null)
B.bBo=new C.dL(!0,B.b2J,null)
B.dzY=new C.dz(0,0,0,0,null,null,B.bBo,null)
B.csK=w([A_.CE,D.um,D.y0],x.O)
B.c3e=new C.aZ(D.aW,D.aQ,D.O,B.csK,AB.rz,null)
B.aKq=new C.t(null,null,null,null,null,B.c3e,D.l)
B.b33=new C.c8(B.aKq,D.ax,null,null)
B.dA4=new C.dz(0,0,0,0,null,null,B.b33,null)
B.dAB=new F.tz(y.K)
B.dAC=new F.tz("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.dAE=new F.tz("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dBz=new C.W(0,!1)
B.dF6=new C.W("accessibility","accessibility")
B.dFv=new C.W("checks","checks")
B.dGD=new C.anc(!0,null)
B.dGL=new C.W("metadata","metadata")
B.dLo=new C.aJ("root",null,null)
B.dMn=new C.ct([null,B.dLo,"root","/"])
B.dOk=new A.R2("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dOl=new A.R2("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dOm=new A.R2("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dOn=new A.R2("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.at9=new A.R2("PATTERN_TOO_LONG",0,"patternTooLong")
B.atd=new A.lY(null)
B.fvI=new A.a3f(10,null)
B.ekz=new C.H("Ao vivo \xb7 encerrar",null,null,null,null,null,D.x,null,1,null,null)
B.bdc=new C.bR(1,D.ap,B.ekz,null)
B.ckR=w([B.fvI,D.N,B.bdc],x.p)
B.dPT=new C.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.ckR,null)
B.aSv=new C.i3(2,null,null,null,null,B.oS,null,null,null,null)
B.dWV=new C.a9(14,14,B.aSv,null)
B.efG=new C.u(!0,B.oS,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.erH=new C.H("Carregando reda\xe7\xe3o do artigo\u2026",null,B.efG,null,null,null,D.x,null,1,null,null)
B.bdf=new C.bR(1,D.ap,B.erH,null)
B.crO=w([B.dWV,D.N,B.bdf],x.p)
B.dQ2=new C.dl(D.a9,D.d,D.e,D.i,null,D.j,null,0,B.crO,null)
B.epx=new C.H("Conectando\u2026",null,null,null,null,null,D.x,null,1,null,null)
B.bcZ=new C.bR(1,D.ap,B.epx,null)
B.cpV=w([D.th,D.N,B.bcZ],x.p)
B.atl=new C.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.cpV,null)
B.fvJ=new A.a3f(8,null)
B.eqq=new C.H("AO VIVO",null,A4.lN,null,null,null,null,null,null,null,null)
B.c7y=w([B.fvJ,D.b_,B.eqq],x.p)
B.dQG=new C.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.c7y,null)
B.dg6={icon:0,avatar:1}
B.dSK=new C.c5(B.dg6,2,x.M)
B.dfi={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dSN=new C.c5(B.dfi,14,x.M)
B.dhm={http:0,https:1,mailto:2,tel:3}
B.dSO=new C.c5(B.dhm,4,x.M)
B.dfS={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.A7=new C.c5(B.dfS,8,x.M)
B.de1={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dSR=new C.c5(B.de1,4,x.M)
B.dg7={id:0,component:1}
B.dSZ=new C.c5(B.dg7,2,x.M)
B.dg5={functionCallId:0,value:1,error:2}
B.dT3=new C.c5(B.dg5,3,x.M)
B.ddS={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dT7=new C.c5(B.ddS,3,x.M)
B.dho={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dT9=new C.c5(B.dho,6,x.M)
B.dff={surfaceId:0,path:1,value:2}
B.dTa=new C.c5(B.dff,3,x.M)
B.dgY={surfaceId:0,components:1}
B.dTd=new C.c5(B.dgY,2,x.M)
B.de8={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.I1=new C.c5(B.de8,19,x.M)
B.dfB={surfaceId:0,functionCallId:1,callFunction:2}
B.dTi=new C.c5(B.dfB,3,x.M)
B.dfM={code:0,message:1}
B.dTk=new C.c5(B.dfM,2,x.M)
B.dgv={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dTm=new C.c5(B.dgv,14,x.M)
B.dTn=new C.i6([B.tF,B.Kd],C.G("i6<kj>"))
B.dgi={allOf:0,properties:1,required:2,description:3}
B.dTo=new C.c5(B.dgi,4,x.M)
B.deM={"@call":0,catalogId:1,args:2}
B.au8=new C.c5(B.deM,3,x.M)
B.dfX={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dTq=new C.c5(B.dfX,5,x.M)
B.de3={"@path":0,"@call":1}
B.I2=new C.c5(B.de3,2,x.M)
B.dTv=new C.c5(B.anc,1,x.M)
B.dTF=new C.c5(D.cQ,0,C.G("c5<T>"))
B.dep={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dTH=new C.c5(B.dep,7,x.M)
B.dfE={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dTL=new C.c5(B.dfE,4,x.M)
B.dfn={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dTN=new C.c5(B.dfn,9,x.M)
B.dTR=new C.c5(B.Hh,1,x.M)
B.dgU={const:0,default:1,enum:2,examples:3}
B.dTS=new C.c5(B.dgU,4,x.M)
B.df_={callRendererFunction:0,agentFunctionResponse:1}
B.dTT=new C.c5(B.df_,2,x.M)
B.de6={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dTX=new C.c5(B.de6,21,x.M)
B.dgX={surfaceId:0}
B.dU0=new C.c5(B.dgX,1,x.M)
B.dU1=new C.i6(["__proto__","constructor","prototype"],C.G("i6<c>"))
B.dfz={theme:0,anyComponent:1,anyFunction:2}
B.aue=new C.c5(B.dfz,3,x.M)
B.dgB={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dU6=new C.c5(B.dgB,4,x.M)
B.dg2={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dU7=new C.c5(B.dg2,9,x.M)
B.des={theme:0,styles:1,themeSchema:2}
B.dUa=new C.c5(B.des,3,x.M)
B.de9={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dUd=new C.c5(B.de9,15,x.M)
B.df5={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dUh=new C.c5(B.df5,2,x.M)
B.dg_={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dUj=new C.c5(B.dg_,4,x.M)
B.ddX={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dUk=new C.c5(B.ddX,4,x.M)
B.dWA=new C.a9(40,null,null,null)
B.bzC=new C.a7(D.cP,20,D.a5,null,null,null)
B.dWN=new C.a9(44,44,B.bzC,null)
B.dWS=new C.a9(16,16,AW.La,null)
B.dX2=new C.a9(32,32,Ao.a4Q,null)
B.bzg=new C.a7(D.cP,16,D.cb,null,null,null)
B.dX9=new C.a9(32,32,B.bzg,null)
B.bwv=new C.a7(AP.mn,20,D.a5,null,null,null)
B.dXt=new C.a9(48,48,B.bwv,null)
B.eqw=new C.H("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dYz=new C.et(B.eqw,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.t,null)
B.em6=new C.H("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dYP=new C.et(B.em6,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.t,null)
B.avh=new A.afK(0,"None")
B.Ix=new A.afK(1,"Alphabetic")
B.U0=new A.afK(2,"Numeric")
B.avm=new C.mr("preact-signals")
B.dZv=new C.mr("Intl.locale")
B.dZX=new A.bTq(0,"generateContent")
B.e0G=new C.bo("\u2022 ",null,null,D.a3,null,null,"",null,null,null,null)
B.e0J=new C.bo("",null,null,D.a3,null,null,null,null,null,null,null)
B.e1Q=new C.u(!0,D.a4,null,null,null,null,11,D.V,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4K=new C.u(!0,B.oS,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.awP=new C.u(!0,D.f,null,null,null,null,12,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6d=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,14,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e7N=new C.u(!0,D.f_,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e80=new C.u(!0,B.oS,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.axa=new C.u(!0,B.oS,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8I=new C.u(!0,D.f_,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaI=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,15,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecn=new C.u(!0,D.a5,null,null,null,null,15,D.q,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecB=new C.u(!0,D.be,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecK=new C.u(!0,D.cb,null,null,null,null,12,null,D.bG,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.efW=new C.u(!0,D.jj,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eig=new C.H("Aponte para o livro, slide ou caderno",null,AO.ex,D.I,null,null,null,null,null,null,null)
B.ejt=new C.H("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.ejE=new C.H("Alterar Artigo",null,D.q2,null,null,null,null,null,null,null,null)
B.ek8=new C.H("Agora n\xe3o",null,U.V0,null,null,null,null,null,null,null,null)
B.ekD=new C.H("Professor ao vivo por IA",null,B7.IP,D.I,null,null,null,null,null,null,null)
B.ekK=new C.H("Artigos mais estudados:",null,B.axa,null,null,null,null,null,null,null,null)
B.emc=new C.H("TXT",null,null,null,null,null,null,null,null,null,null)
B.ecw=new C.u(!0,D.a5,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.enU=new C.H("Explica\xe7\xe3o salva",null,B.ecw,null,null,null,null,null,null,null,null)
B.eoa=new C.H("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.awK,null,null,null,null,null,null,null,null)
B.e6D=new C.u(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.epr=new C.H("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.e6D,null,null,null,null,null,null,null,null)
B.eex=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,16,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.Qg,null,null,null)
B.epM=new C.H("PROFESSOR",null,B.eex,null,null,null,null,null,null,null,null)
B.e4T=new C.u(!0,D.cb,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.epY=new C.H("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.e4T,null,null,null,null,null,null,null,null)
B.erE=new C.H("Professor Jur\xeddico IA",null,Ah.Jg,D.I,null,null,null,null,null,null,null)
B.et8=new C.H("Conversa pausada",null,U.V0,D.I,null,null,null,null,null,null,null)
B.e7r=new C.u(!0,D.cb,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.etP=new C.H("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.e7r,D.I,null,null,null,null,null,null,null)
B.etR=new C.H("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.euk=new C.H("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.eus=new C.H("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.fc2=C.d_("JM")
B.fch=C.d_("lY<@>")
B.fcv=C.d_("a1y<@>")
B.fcC=C.d_("@")
B.fd5=new A.SV("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.azE=new A.SV("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.fd6=new A.SV("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.fd7=new A.SV("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.fd8=new A.SV("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.azF=new A.a1h(!0,!0,!0,!1,null)
B.fyv=new A.a1h(!1,!1,!1,!1,null)
B.fdd=new A.a1h(!0,!0,!0,!0,null)
B.fdl=new A.iz(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wN=new A.iz(!0,null,null,null)
B.feh=new C.z("professor-nova-conversa",x.Z)
B.fhs=new C.z("professor-leis-busca",x.Z)
B.fiW=new C.z("professor-personagem-central",x.Z)
B.flA=new C.z("professor-leis-artigo",x.Z)
B.fm0=new C.z("professor-menu-conversas",x.Z)
B.fp=new A.aTP("failed")
B.or=new A.aTP("pending")
B.fvg=new A.a32(!1,null)
B.fvh=new A.a32(!0,null)})();(function staticFields(){$.ema=null
$.emb=null
$.emc=null
$.emd=null
$.e78=C.vw("_lastQuoRemDigits")
$.e79=C.vw("_lastQuoRemUsed")
$.ahT=C.vw("_lastRemUsed")
$.e7a=C.vw("_lastRem_nsh")
$.eoM=null
$.ie=0
$.OU=B.avh
$.e4K=C.K(x.N,C.G("aAu"))
$.eqf=!1
$.egc=C.K(x.N,x.r)
$.e5z=C.K(x.N,C.G("qm<c?>"))
$.ehP=C.K(x.N,C.G("Qd"))
$.ehQ=C.K(x.N,C.G("a4l"))
$.e5A=C.K(x.N,C.G("feS"))
$.egZ=null
$.egY=null
$.eoT=null
$.jV=0
$.ks=0
$.eXP=null
$.ld=0
$.Ho=0
$.dRu=0
$.dTS=null
$.xC=0
$.b5T=0
$.nX=null
$.dXL=0
$.auY=0
$.erh=0
$.erQ=0
$.dTR=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"ff6","vT",()=>A.a1K(0))
w($,"ff4","Vy",()=>A.a1K(1))
w($,"ff5","exF",()=>A.a1K(2))
w($,"ff2","ecp",()=>$.Vy().na(0))
w($,"ff0","eco",()=>A.a1K(1e4))
v($,"ff3","exE",()=>C.U("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"ff1","exD",()=>C.aDW(8))
w($,"fjK","eAr",()=>C.U("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"fjd","avE",()=>C.U("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"fgd","eyp",()=>C.U("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"fho","e2N",()=>C.U("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"fiS","e2T",()=>C.U("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"fhU","ecT",()=>C.U("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"fge","eyq",()=>C.U("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"fgW","eyU",()=>C.U('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"fjJ","e3_",()=>C.U("^`*$",!0,!1,!1,!1))
w($,"fgv","avB",()=>C.U("^`+|`+$",!0,!1,!1,!1))
w($,"ffw","exT",()=>C.U("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"fhQ","ezv",()=>C.U("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"fhY","ecV",()=>C.lp("partialResults"))
w($,"fiT","eA8",()=>C.lp("CatalogConfig.transformedCatalog"))
w($,"fg_","eye",()=>C.U("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"fgR","eyP",()=>C.U("~(?![01])",!0,!1,!1,!1))
w($,"fgN","eyL",()=>C.U("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"fgp","eyy",()=>C.U(y.F,!0,!1,!1,!1))
w($,"fgw","eyB",()=>C.U("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"fgm","eyx",()=>C.U("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"fiP","eA5",()=>C.U("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"fj2","eAg",()=>C.U("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"fax","ebO",()=>{var u=J.w(A.b6u(B.bS),"$defs")
u.toString
return x.G.a(u)})
w($,"faw","b7i",()=>C.lp("read schemas"))
w($,"fav","Ai",()=>C.lp("inlined catalogDefRef nodes"))
w($,"faV","a5q",()=>C.U("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"faU","evC",()=>C.U("~(?![01])",!0,!1,!1,!1))
w($,"fhP","ezu",()=>C.U(y.F,!0,!1,!1,!1))
w($,"fj3","eAh",()=>C.U("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"fhB","ezj",()=>C.hp("a2ui.EventNotifier"))
w($,"fgs","ecF",()=>A.a4A(B.ceb))
w($,"fhK","ezq",()=>A.dNr($.ecF()))
w($,"fj1","ed5",()=>A.a4A(B.cfY))
w($,"fhM","ezs",()=>A.dNr($.ed5()))
w($,"fiH","ed_",()=>A.a4A(B.cie))
w($,"fhL","ezr",()=>A.dNr($.ed_()))
w($,"fgu","eyA",()=>A.a4A(B.cmA))
w($,"fg9","ecB",()=>C.a6(["d",$.ecF(),"D",$.ezq(),"w",$.ed5(),"W",$.ezs(),"s",$.ed_(),"S",$.ezr()],x.N,C.G("O<h_>")))
w($,"fgi","eyu",()=>C.uV(null,null,x.N,C.G("adv")))
w($,"fif","ezL",()=>C.U("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"fhT","ezy",()=>C.U("^\\d+$",!0,!1,!1,!1))
w($,"fiV","eAa",()=>C.U("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"fcY","ewF",()=>C.U("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"fcX","ewE",()=>C.U("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"fhz","ecQ",()=>C.hp("a2ui_core.resolution"))
w($,"faT","evB",()=>C.U("^\\d+$",!0,!1,!1,!1))
w($,"fiJ","ed1",()=>C.lp(null))
w($,"fia","ezG",()=>C.lp(null))
w($,"ffZ","eyd",()=>C.lp(null))
w($,"fiI","ed0",()=>C.lp("a2ui.stringNumericArgs"))
w($,"fhA","ezh",()=>C.hp("a2ui_core.resolution"))
w($,"fil","ezO",()=>C.U("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"fhZ","ecW",()=>C.U("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"fiZ","eAd",()=>C.lp(null))
w($,"fi9","ezF",()=>C.U("^@([^@]|$)",!0,!1,!1,!1))
w($,"fdg","ewM",()=>C.U('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"fag","ebM",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.eBZ(t,C.a([A.uK(u,A.jt(B.d7_),u,"Checks that the value is not null, undefined, or empty.","required",u,B.ql),A.uK(u,A.jt(B.d71),u,"Checks that the value matches a regular expression string.","regex",u,B.ql),A.uK(u,A.jt(B.d5V),u,"Checks string or array length constraints.","length",u,B.ql),A.uK(u,A.jt(B.d5W),u,"Checks numeric range constraints.","numeric",u,B.ql),A.uK(u,A.jt(B.amF),u,"Checks that the value is a valid email address.","email",u,B.ql),A.uK(u,A.jt(B.amF),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.tG),A.uK(u,A.jt(B.d75),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.tG),A.uK(u,A.jt(B.d6Z),u,"Formats a number as a currency string.","formatCurrency",u,B.tG),A.uK(u,A.jt(B.d74),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.tG),A.uK(u,A.jt(B.d73),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.tG),A.uK(u,A.jt(B.d70),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.ow),A.uK(u,A.jt(B.amG),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.By),A.uK(u,A.jt(B.amG),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.By),A.uK(u,A.jt(B.d72),u,"Performs a logical NOT operation on a boolean value.","not",u,B.By)],C.G("o<lT>")),A.f_9("en-US",u))
return A.eex(C.a([A.oT(u,u,"Text",A.jt(B.d1x)),A.oT(u,u,"Image",A.jt(B.d1t)),A.oT(u,u,"Icon",A.jt(B.d1u)),A.oT(u,u,"Video",A.jt(B.d1D)),A.oT(u,u,"AudioPlayer",A.jt(B.d1p)),A.oT(u,u,"Row",A.jt(B.d7g)),A.oT(u,u,"Column",A.jt(B.d7f)),A.oT(u,u,"List",A.jt(B.d1w)),A.oT(u,u,"Card",A.jt(B.d1G)),A.oT(u,u,"Tabs",A.jt(B.d1v)),A.oT(u,u,"Modal",A.jt(B.d1A)),A.oT(u,u,"Divider",A.jt(B.d1F)),A.oT(u,u,"Button",A.jt(B.d4V)),A.oT(u,u,"TextField",A.jt(B.d4X)),A.oT(u,u,"CheckBox",A.jt(B.d4W)),A.oT(u,u,"ChoicePicker",A.jt(B.d8c)),A.oT(u,u,"Slider",A.jt(B.d4U)),A.oT(u,u,"DateTimeInput",A.jt(B.d4T))],C.G("o<lm>")),B.d7y,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bS,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"fah","evj",()=>A.a6O("Button",A.f_M()))
w($,"fai","evk",()=>A.a6O("Card",A.f_W()))
w($,"faj","evl",()=>A.a6O("Column",A.f0x()))
w($,"fak","evm",()=>A.a6O("Divider",A.f1A()))
w($,"fal","evn",()=>A.a6O("Row",A.f8e()))
w($,"fam","evo",()=>A.a6O("Text",A.f92()))
w($,"fgf","eyr",()=>C.aJo(57345))
w($,"fg8","eyl",()=>C.aJo(57352))
w($,"fgF","eyH",()=>C.U("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"fi3","ezB",()=>C.U("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"fhr","eze",()=>C.U("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"fgP","eyN",()=>C.a([new C.W(C.U("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.W(C.U("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.b5E(57346,57347)),new C.W(C.U("__(.+?)__",!0,!1,!1,!1),A.b5E(57346,57347)),new C.W(C.U("~~(.+?)~~",!0,!1,!1,!1),A.b5E(57350,57351)),new C.W(C.U("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.b5E(57348,57349)),new C.W(C.U("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.b5E(57348,57349))],C.G("o<+(adv,+(c,c)?)>")))
w($,"fhs","ezf",()=>C.U("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"fi2","ezA",()=>C.U("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"fhE","ezm",()=>C.U("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"fgI","eyJ",()=>$.vT())
w($,"fgJ","e2K",()=>A.em7(10))
w($,"faX","evE",()=>C.U("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"faY","ebQ",()=>A.eDV(A.em7(0),0))
w($,"fiX","eAb",()=>D.R.um(D.aY,C.G("O<p>")))
v($,"fjI","edc",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a6(["af",A.cC(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cC(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cC(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cC(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cC("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cC(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cC(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cC(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cC(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cC(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cC("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cC(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cC(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cC(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cC(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cC(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cC(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cC(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cC(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cC(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cC(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cC(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cC(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cC(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cC(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cC(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cC(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cC(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cC(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cC(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cC(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cC(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cC(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cC(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cC(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cC(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cC(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cC(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cC(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cC(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cC("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cC(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cC(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cC(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cC(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cC(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cC(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cC(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cC(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cC(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cC(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cC(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cC(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cC(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cC(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cC(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cC(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cC(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cC(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cC(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cC(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cC(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cC(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cC(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cC(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cC(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cC("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cC(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cC(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cC(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cC(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cC("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cC(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cC(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cC(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cC(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cC(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cC(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cC(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cC(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cC(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cC(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cC(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cC(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cC("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cC(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cC(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cC(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cC(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cC(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cC(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cC("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cC(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cC(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cC(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cC(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cC(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cC(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cC(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cC(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cC(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cC(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cC(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cC(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cC(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cC(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cC(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cC(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cC(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cC(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cC(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cC(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cC(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cC(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cC(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cC(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cC(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cC(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cC(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.G("Z3"))})
w($,"fjj","eAi",()=>C.a6(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"fj4","ed6",()=>48)
w($,"fjT","eAu",()=>{var u=x.N
return C.a6(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"fdb","e2x",()=>C.a5d(2,52))
w($,"fda","ewI",()=>D.k.es(C.a56($.e2x())/C.a56(10)))
w($,"fht","ecP",()=>C.a56(10))
w($,"fhu","ezg",()=>C.a56(10))
w($,"fjM","edd",()=>C.a6(["en_ISO",A.mC(),"af",A.ku(),"am",A.Vs(),"ar",A.eb_(),"ar_DZ",A.eb_(),"ar_EG",A.eb_(),"as",A.Vs(),"az",A.ku(),"be",A.f5z(),"bg",A.ku(),"bm",A.rW(),"bn",A.Vs(),"br",A.f5A(),"bs",A.e04(),"ca",A.e05(),"chr",A.ku(),"cs",A.etE(),"cy",A.f5B(),"da",A.f5C(),"de",A.mC(),"de_AT",A.mC(),"de_CH",A.mC(),"el",A.ku(),"en",A.mC(),"en_AU",A.mC(),"en_CA",A.mC(),"en_GB",A.mC(),"en_IE",A.mC(),"en_IN",A.mC(),"en_MY",A.mC(),"en_NZ",A.mC(),"en_SG",A.mC(),"en_US",A.mC(),"en_ZA",A.mC(),"es",A.b6Y(),"es_419",A.b6Y(),"es_ES",A.b6Y(),"es_MX",A.b6Y(),"es_US",A.b6Y(),"et",A.mC(),"eu",A.ku(),"fa",A.Vs(),"fi",A.mC(),"fil",A.etD(),"fr",A.eb0(),"fr_CA",A.eb0(),"fr_CH",A.eb0(),"fur",A.ku(),"ga",A.f5E(),"gl",A.mC(),"gsw",A.ku(),"gu",A.Vs(),"haw",A.ku(),"he",A.etF(),"hi",A.Vs(),"hr",A.e04(),"hu",A.ku(),"hy",A.f5D(),"id",A.rW(),"in",A.rW(),"is",A.f5F(),"it",A.e05(),"it_CH",A.e05(),"iw",A.etF(),"ja",A.rW(),"ka",A.ku(),"kk",A.ku(),"km",A.rW(),"kn",A.Vs(),"ko",A.rW(),"ky",A.ku(),"ln",A.eaZ(),"lo",A.rW(),"lt",A.f5G(),"lv",A.f5H(),"mg",A.eaZ(),"mk",A.f5I(),"ml",A.ku(),"mn",A.ku(),"mr",A.ku(),"ms",A.rW(),"mt",A.f5K(),"my",A.rW(),"nb",A.ku(),"ne",A.ku(),"nl",A.mC(),"no",A.ku(),"no_NO",A.ku(),"nyn",A.ku(),"or",A.ku(),"pa",A.eaZ(),"pl",A.f5L(),"ps",A.ku(),"pt",A.etG(),"pt_BR",A.etG(),"pt_PT",A.e05(),"ro",A.f5J(),"ru",A.etH(),"si",A.f5M(),"sk",A.etE(),"sl",A.f5N(),"sq",A.ku(),"sr",A.e04(),"sr_Latn",A.e04(),"sv",A.mC(),"sw",A.mC(),"ta",A.ku(),"te",A.ku(),"th",A.rW(),"tl",A.etD(),"tr",A.ku(),"uk",A.etH(),"ur",A.mC(),"uz",A.ku(),"vi",A.rW(),"zh",A.rW(),"zh_CN",A.rW(),"zh_HK",A.rW(),"zh_TW",A.rW(),"zu",A.Vs(),"default",A.rW()],x.N,C.G("yK()")))
w($,"fjs","eAm",()=>C.a6(["date-time",new A.dX5(),"date",A.f2n(),"time",A.f2o(),"email",A.f1E(),"ipv4",new A.dX6(),"ipv6",new A.dX7()],x.N,C.G("C(c)")))
w($,"fjl","b7H",()=>D.kE.gKY())
w($,"fjm","eAk",()=>D.kE.gaVk(D.kE))})()};
(a=>{a["EG5gzvhyfiJMxDIJsxElWOKGbTs="]=a.current})($__dart_deferred_initializers__);