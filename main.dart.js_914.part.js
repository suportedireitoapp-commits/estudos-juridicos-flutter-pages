((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,V,A_,Ac,Ad,Ae,I,Af,Ag,H,A0,Ah,Ai,Aj,Ak,A1,Al,A2,Am,An,Ao,A3,Ap,Q,A4,Aq,Ar,As,At,W,R,Au,Av,S,Aw,Ax,Ay,Az,AA,AB,AC,AD,N,AE,X,A5,AF,AG,AH,A6,AI,A7,AJ,AK,AL,AM,AN,A={
eiC(d,e){var w,v,u=$.uG(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aS(0,$.dIc()).ad(0,A.ZN(w))
w=0
s=0}}if(e)return u.mP(0)
return u},
dRj(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
eiD(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.l.fP(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.dRj(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.dRj(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.uG()
p=A.rR(n,m)
return new A.mq(p===0?!1:f,m,p)},
eiF(d,e){var w,v,u,t,s
if(d==="")return null
w=$.e1e().bD(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.eiC(t,u)
if(s!=null)return A.eiD(s,2,u)
return null},
rR(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
dDo(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
dRi(d){var w
if(d===0)return $.uG()
if(d===1)return $.SJ()
if(d===2)return $.e1f()
if(Math.abs(d)<4294967296)return A.ZN(D.m.a9(d))
w=A.eiz(d)
return w},
ZN(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.rR(4,w)
return new A.mq(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.rR(1,w)
return new A.mq(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.hN(d,16)
v=A.rR(2,w)
return new A.mq(v===0?!1:s,w,v)}v=D.m.ai(D.m.gCK(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ai(d,65536)}v=A.rR(v,w)
return new A.mq(v===0?!1:s,w,v)},
eiz(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.cZ("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.uG()
w=$.e1d()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bI(w)
w[u]=0}v=J.nL(D.bl.gd0(w))
v.$flags&2&&C.bI(v,13)
v.setFloat64(0,d,!0)
v=w[7]
t=w[6]
s=(v<<4>>>0)+(t>>>4)-1075
r=new Uint16Array(4)
r[0]=(w[1]<<8>>>0)+w[0]
r[1]=(w[3]<<8>>>0)+w[2]
r[2]=(w[5]<<8>>>0)+w[4]
r[3]=t&15|16
q=new A.mq(!1,r,4)
if(s<0)p=q.WH(0,-s)
else p=s>0?q.oK(0,s):q
return p},
dDp(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bI(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bI(g)
g[w]=0}return e+f},
dRp(d,e,f,g){var w,v,u,t,s,r=D.m.ai(f,16),q=D.m.a2(f,16),p=16-q,o=D.m.oK(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a25(t,p)
v&2&&C.bI(g)
g[w+r+1]=(s|u)>>>0
u=D.m.oK(t&o,q)}v&2&&C.bI(g)
g[r]=u},
dRk(d,e,f,g){var w,v,u,t,s=D.m.ai(f,16)
if(D.m.a2(f,16)===0)return A.dDp(d,e,s,g)
w=e+s+1
A.dRp(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bI(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
eiE(d,e,f,g){var w,v,u,t,s=D.m.ai(f,16),r=D.m.a2(f,16),q=16-r,p=D.m.oK(1,r)-1,o=D.m.a25(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.oK(u&p,q)
w&2&&C.bI(g)
g[v]=(t|o)>>>0
o=D.m.a25(u,r)}w&2&&C.bI(g)
g[n]=o},
bR2(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
eiA(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bI(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bI(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bI(h)
h[e]=v},
aEu(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bI(h)
h[u]=v&65535
v=0-(D.m.hN(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bI(h)
h[u]=v&65535
v=0-(D.m.hN(v,16)&1)}},
dRq(d,e,f,g,h,i){var w,v,u,t,s,r
if(d===0)return
for(w=g.$flags|0,v=0;--i,i>=0;h=s,f=u){u=f+1
t=d*e[f]+g[h]+v
s=h+1
w&2&&C.bI(g)
g[h]=t&65535
v=D.m.ai(t,65536)}for(;v!==0;h=s){r=g[h]+v
s=h+1
w&2&&C.bI(g)
g[h]=r&65535
v=D.m.ai(r,65536)}},
eiB(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.kh((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
e8A(d,e){var w,v,u=C.I(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.m(0,v.b,v)}return u},
ey7(d){var w=D.b.u(d),v=C.bg(w,null)
if(v==null)v=C.u2(w)
if(v!=null)return v
throw C.y(C.ey(d,null,null))},
mq:function mq(d,e,f){this.a=d
this.b=e
this.c=f},
bR3:function bR3(){},
bR4:function bR4(){},
bR5:function bR5(d,e){this.a=d
this.b=e},
bR6:function bR6(d){this.a=d},
e8K(d,e){var w=C.pe()
return d.anY(null).a5L(new A.b9f(e,w))},
b9f:function b9f(d,e){this.a=d
this.b=e},
bfW:function bfW(){},
bfV:function bfV(){},
dVV(d,e){var w=A.dFT(e)
if(w.length!==0)d.push(new A.Es(w))},
eCl(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Y(a0,a1,a2),e=$.api()
if(!e.b.test(f))return g
e=$.dIE().iT(0,f)
w=C.G(e,C.N(e).i("M.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcK(u)
t=new A.Tm(e,e).pV(f).a
if(t==null)continue
s=D.b.Y(f,u.gcK(u),t)
e=$.e2_()
r=C.h9(s,e,"",0)
e=$.dIE()
if(e.b.test(r))continue
e=D.b.u(r)
q=$.dz7()
e=C.h9(e,q,"",0)
p=$.dzc()
o=D.b.u(C.h9(e,p,"",0))
e=$.dzj().b
n=e.test(o)?"":o
m=$.ape()
l=D.b.u(C.aa(n,m,""))
if(l.length===0)continue
n=D.b.u(D.b.Y(f,0,u.gdB(u)))
q=C.h9(n,q,"",0)
o=D.b.u(C.h9(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.Es(o))
d.push(new A.HM(l,!0))
e=$.api()
if(t<0||t>f.length)C.aE(C.fr(t,0,f.length,g,g))
e=e.ZA(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcK(e)
if(new A.Tm(i,i).pV(f).a==null)break
j+=2}h=C.h7($.e2r().CC(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.Tm(e,e).pV(f).a
if(t==null)return g
q=A.dFT(D.b.Y(f,e,t))
p=$.ape()
l=D.b.u(C.aa(q,p,""))
if(l.length===0)return g
A.dVV(d,D.b.Y(f,0,e))
d.push(new A.HM(l,!0))
return a1+$.api().wb(0,f,t).gcK(0)},
dFT(d){var w=D.b.u(D.b.cE(D.b.cE(D.b.u(d),$.dz7(),""),$.dzc(),"")),v=$.dzj()
return v.b.test(w)?"":w},
a3t:function a3t(d){this.a=d},
Tm:function Tm(d,e){this.a=d
this.b=e
this.c=!1},
b6s:function b6s(){},
b6r:function b6r(d,e,f){this.a=d
this.b=e
this.c=f},
ezh(d){var w,v,u
try{v=A.dSw(d,null).aO6(0)
return v}catch(u){if(x.lW.b(C.a1(u))){v=C.aa(d,"\u201c",'"')
v=C.aa(v,"\u201d",'"')
v=C.aa(v,"\u2018","'")
w=C.aa(v,"\u2019","'")
if(J.z(w,d))throw u
return A.dSw(w,null).aO6(0)}else throw u}},
dSw(d,e){return new A.cqf(d,e,d.length)},
epl(d){return D.b.ag(d,"0")>=0&&D.b.ag(d,"9")<=0},
dh9:function dh9(){},
cqf:function cqf(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cqh:function cqh(d,e){this.a=d
this.b=e},
cqg:function cqg(d,e,f){this.a=d
this.b=e
this.c=f},
cqi:function cqi(d,e,f){this.a=d
this.b=e
this.c=f},
bkY:function bkY(d){this.a=d},
b6t:function b6t(d){this.a=d
this.d=$},
erg(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a3(w,"\n\n")},
eod(d){var w,v,u,t,s,r,q="createSurface",p=d.aC()
if(d instanceof A.oQ&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.ca(p,v,u)
s=C.I(v,u)
for(v=J.cY(w,v,u),v=v.gbP(v),v=v.gR(v);v.q();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.m(0,r,u.b)}t.m(0,q,s)
return t}}return p},
dka(d){var w,v,u,t=C.ay(x.N)
if(x.f.b(d))for(w=J.dj(d),w=w.gR(w);w.q();){v=w.gC(w)
u=J.z(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.be(v))}else t.v(0,A.dka(v))}else if(x.j.b(d))for(w=J.aj(d);w.q();)t.v(0,A.dka(w.gC(w)))
return t},
eqV(d,e){var w,v,u,t,s,r=x.N,q=C.ay(r),p=C.vj(null,r)
p.v(0,e)
for(w=J.R(d);!p.gae(0);){v=p.u3()
if(w.U(d,v)&&q.E(0,v))for(u=A.dka(w.h(d,v)),t=C.N(u),s=new C.ps(u,u.r,t.i("ps<1>")),s.c=u.e,t=t.c;s.q();){u=s.d
if(u==null)u=t.a(u)
if(D.b.S(u,"#/$defs/"))p.iz(0,D.b.aK(u,8))}}r=C.I(r,x.X)
for(w=w.gbP(d),w=w.gR(w);w.q();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.m(0,t,u.b)}return r},
eqK(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.x(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.ay(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.J)(e),++t)for(s=A.dka(e[t]),r=C.N(s),q=new C.ps(s,s.r,r.i("ps<1>")),q.c=s.e,r=r.c;q.q();){s=q.d
if(s==null)s=r.a(s)
if(C.fu(s,"common_types.json#/$defs/",0)||D.b.S(s,p))v.E(0,D.c.gal(s.split(p)))}u=x.X
s=C.ca(d,w,u)
s.m(0,"$defs",A.eqV(J.cY(o,w,u),v))
return s},
b6u:function b6u(d,e,f){this.a=d
this.b=e
this.c=f},
b9u:function b9u(){},
boF:function boF(){},
boH:function boH(d,e,f){this.a=d
this.b=e
this.c=f},
boG:function boG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bDg:function bDg(){},
Df:function Df(){},
Or:function Or(){},
Es:function Es(d){this.a=d},
HM:function HM(d,e){this.a=d
this.b=e},
a2s:function a2s(d){this.a=d},
Gc:function Gc(d){this.a=d},
b2L:function b2L(){},
aXR:function aXR(d,e){this.a=d
this.c=e},
aXS:function aXS(){},
aXT:function aXT(d){this.a=d},
aXU:function aXU(d,e){this.a=d
this.b=e},
aY_:function aY_(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
dW8(d){var w,v,u,t=d.gtn(),s=A.erb(t,t),r=C.a([d.apr()],x.s),q=C.ay(x.N)
if(s){r.push(d.aps())
q.E(0,d.apt())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.Vv(u))
q.E(0,d.Vw(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a3(0,"\n\n"))
return new C.Y(r,new A.dpT(),x.cF).a3(0,"\n\n")},
erb(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bs9:function bs9(){},
dpT:function dpT(){},
ezz(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.emZ(d),k=x.s,j=C.a([],k)
for(w=new C.bz(l,C.N(l).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
t=v.b
s=u
r=e.bWT(s)
if(r==null)continue
q=A.emw(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.aj(t);n.q();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gbT(0).dM(0,new A.dx5(),x.N).a3(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cy("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aD,m,m,m))}throw C.y(A.ko("The renderer supports none of the catalogs registered with this agent. "+D.c.a3(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
emZ(d){var w,v,u,t,s,r,q,p,o=new A.djG(),n=new A.djF(),m=C.a([],x.mu),l=new C.a8(d,o,C.a0(d).i("a8<1,jN>")).dc(0)
l=C.G(l,C.N(l).c)
D.c.eL(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.J)(l),++v){u=l[v]
if(!D.c.aT(m,new A.djE(n,u)))m.push(u)}l=C.I(x.e,x.ew)
for(w=x.av,t=new C.e4(m,w),t=new C.b_(t,t.gD(0),w.i("b_<as.E>")),s=x.fO,w=w.i("as.E");t.q();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.m(0,r,q)}return l},
emw(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.oL(t.gBc())
s.toString
v.a(s)
A.eCv(s,t.a,t.f)}w=x.a4
v=C.I(x.N,w)
for(s=J.aj(d);s.q();){r=s.gC(s)
v.m(0,r.a.a,r)}s=C.a([],x.Q)
w=C.ay(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.J)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.dc(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.q()){r=w.d
s.push((r==null?v.a(r):r).gc64())}return s},
dx5:function dx5(){},
djG:function djG(){},
djF:function djF(){},
djE:function djE(d,e){this.a=d
this.b=e},
aoq(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.ko("No catalog states a protocol version.",r,r,q,r,r))
w=C.ay(x.e)
for(v=0;v<d.length;d.length===p||(0,C.J)(d),++v){u=d[v]
w.E(0,u.f)}t=C.G(w,w.$ti.c)
D.c.eL(t)
s=D.c.gP(t)
if(!D.c.cF(t,new A.drA(s)))throw C.y(A.ko("The catalogs target different protocol versions: "+C.n(D.c.dM(t,new A.drB(),x.N).bu(0))+".",r,r,q,r,r))
return s},
etS(d){var w,v,u,t=C.ay(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.ko("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eoo(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.J)(e),++s){r=e[s]
if(u.b(t)&&J.eB(t,r))t=J.x(t,r)
else{if(v.b(t)){q=$.e1P()
q=q.b.test(r)}else q=!1
if(q){p=C.bg(r,null)
if(p==null||p<0||p>=J.at(t))return null
t=J.x(t,p)}else return null}}return t},
epz(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.S(e,"#/"))return!1
w=x.s
v=C.a(D.b.aK(e,2).split("/"),w)
if(D.c.aT(v,$.e2o().gbYb()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.J)(v),++t){s=v[t]
r=C.aa(s,"~1","/")
w.push(C.aa(r,"~0","~"))}if(x.f.b(A.eoo(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
epm(d){var w,v=J.R(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aT(B.ckY,v.gjj(d))},
epA(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dGl.k(0,f))return!0
return d===e&&f==="theme"&&A.epm(g)},
eo5(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kJ(J.im(d)),v=C.a0(w).i("e4<1>"),w=new C.e4(w,v),w=new C.b_(w,w.gD(0),v.i("b_<as.E>")),v=v.i("as.E");w.q();){u=w.d
g.push(new C.V(u==null?v.a(u):u,!1))}return}for(w=J.dj(d),w=w.bu(w),v=C.a0(w).i("e4<1>"),w=new C.e4(w,v),w=new C.b_(w,w.gD(0),v.i("b_<as.E>")),v=v.i("as.E");w.q();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dGq.k(0,s)){t=t.b
g.push(new C.V(t,A.epA(d,e,s,t)))}}},
eCv(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ag(0,B.bQ),l=m>=0?B.dGw:B.dFr,k=C.a([new C.V(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.dzn(u),q=r.$ti,r=new C.b_(r,r.gD(0),q.i("b_<as.E>")),q=q.i("as.E");r.q();){p=r.d
k.push(new C.V(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.x(u,"$ref")
if(typeof o=="string"&&D.b.S(o,"#")&&!A.epz(d,o,l))throw C.y(A.ko("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eo5(u,d,t,k)}},
drA:function drA(d){this.a=d},
drB:function drB(){},
dOC(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fI(d,x.e_),q=C.kd(D.cO,t,t)
if(d.length===0)C.aE(A.ko("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.aoq(d)
s=new A.a9I(r,w,e,q,!1,u,C.ay(t),C.ay(t),C.I(t,x.C),C.I(t,x.gd),s,new C.ut(x.b0))
u=A.ebd(r,w,B.awB,x.mc)
s.e=u
return s},
edW(d,e){var w,v,u="@catalogId",t="catalogId",s=J.R(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.z(r,e.b))return!0
if(!s.U(d,u)&&s.U(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.z(v,e.c)},
dEh(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a1(u)
if(v instanceof A.lx)throw u
else if(v instanceof A.hD){w=v
throw C.y(A.cy(w.a,w,"VALIDATION_FAILED",B.aD,null,null,null))}else throw u}},
dVN(d){var w
try{d.$0()}catch(w){}},
do3(d){var w,v,u,t
A:{w=d instanceof A.oQ
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.AT){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.JO){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.zn){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
dTH(d){var w,v,u,t
A:{w=d instanceof A.AT
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.oQ
if(w)v=d.f
if(w){t=v==null?B.Eo:v
break A}t=B.Eo
break A}return t},
dTE(d){var w,v,u,t,s=C.ay(x.N)
for(w=A.dTH(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=J.x(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
erC(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.ce(e,f,null,C.a0(e).c),v=w.$ti,w=new C.b_(w,w.gD(0),v.i("b_<as.E>")),v=v.i("as.E");w.q();){u=w.d
if(u==null)u=v.a(u)
if(A.do3(u)!==d)continue
if(s.length!==0)t=u instanceof A.oQ||u instanceof A.zn
else t=!1
if(t)break
s.push(u)}return s},
ent(d){var w,v,u,t,s,r,q,p,o=C.ay(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)for(u=A.dTH(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
q=J.d0(r)
if(!q.U(r,"@catalogId")&&!q.U(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
eqE(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.aa(t,"~1","/")
r.push(C.aa(s,"~0","~"))}}return r},
dVK(d){return d.length===0?"/":"/"+new C.a8(d,new A.doc(),C.a0(d).i("a8<1,c>")).a3(0,"/")},
enk(d,e){var w,v
if(x.j.b(d)){w=$.e2k()
if(!w.b.test(e))return D.G4
v=C.bg(e,null)
if(v==null||v>=J.at(d))return D.G4
return new C.V(!0,J.x(d,v))}if(x.G.b(d)&&J.eB(d,e))return new C.V(!0,J.x(d,e))
return D.G4},
eq9(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.d0(d),v=J.BC(w.gbT(d),f),v=v.gR(v);v.q();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.J)(r),++t){s=r[t]
w.m(d,s,w.H(d,s))}},
a1s(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.yO(J.il(d),new A.dkC())
u=d}else{u=null
v=!1}if(v){w=C.I(x.N,x.z)
for(v=J.dj(u),v=v.gR(v);v.q();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),A.a1s(t.b))}break A}if(w){w=x.X
w=C.I(w,w)
for(v=J.dj(d),v=v.gR(v);v.q();){t=v.gC(v)
w.m(0,t.a,A.a1s(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.a1s(v.gC(v)))
break A}w=d
break A}return w},
dUA(d){var w
if(x.f.b(d)){w=J.R(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
dVz(d,e){return new C.iW(A.erx(d,e),x.E)},
erx(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$dVz(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.dj(w),r=r.gR(r)
case 2:if(!r.q()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.u5?6:7
break
case 6:u=8
return f.vl(A.dVB(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
dVy(d){return new C.iW(A.erw(d),x.E)},
erw(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$dVy(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.dUA(w)||!x.j.b(w)){v=1
break}s=J.aj(w)
case 6:if(!s.q()){v=7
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
dVA(d,e,f){return new C.iW(A.ery(d,e,f),x.E)},
ery(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$dVA(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.dUA(w)||!x.j.b(w)){t=1
break}q=J.aj(w),p=x.f
case 3:if(!q.q()){t=4
break}o=q.gC(q)
t=u&&typeof o=="string"&&o.length!==0?5:7
break
case 5:t=8
return g.b=o,1
case 8:t=6
break
case 7:n=p.b(o)
if(n){m=J.R(o)
m=typeof m.h(o,"componentId")=="string"&&typeof m.h(o,"path")=="string"}else m=!1
t=!m&&n?9:10
break
case 9:t=11
return g.vl(A.dVz(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
dVB(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.vJ){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.u
break A}v=e instanceof A.vk
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.u
break A}if(v)w=!1===u
else w=!1
if(w){w=A.dVy(d)
break A}t=e instanceof A.CK
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.dVA(d,r,s)
break A}w=p}return w},
dVx(d,e){return new C.iW(A.erv(d,e),x.E)},
erv(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$dVx(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.ra(v.c)}catch(k){if(C.a1(k) instanceof A.hD){u=1
break}else throw k}q=l.gao4().aON(v.b)
p=J.R(q)
if(p.gae(q)){u=1
break}o=v.e,o=new C.bz(o,C.N(o).i("bz<1,2>")).gR(0)
case 3:if(!o.q()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.u5?5:6
break
case 5:u=7
return f.vl(A.dVB(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dTJ(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.iI(d,A.dYL())
break A}v=x.f.b(d)
if(v)u=J.eB(d,"@path")
else u=!1
if(u)break A
if(v)u=J.z(J.x(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.iI(J.im(d),A.dYL())
break A}break A}return w},
eni(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.dzt(d.x)
if((n==null?e:n).ag(0,B.bQ)<0)return
w=C.ay(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.dTJ(s.e))throw C.y(A.cy("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aD,o,o,o))
r=A.dVx(d,s)
q=C.G(r,r.$ti.i("M.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
a9I:function a9I(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bwe:function bwe(d,e,f){this.a=d
this.b=e
this.c=f},
bwf:function bwf(d,e){this.a=d
this.b=e},
bwg:function bwg(d){this.a=d},
bvT:function bvT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvU:function bvU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bw9:function bw9(d,e){this.a=d
this.b=e},
bwa:function bwa(d,e){this.a=d
this.b=e},
bwb:function bwb(d,e){this.a=d
this.b=e},
bwc:function bwc(d,e){this.a=d
this.b=e},
bw4:function bw4(d,e){this.a=d
this.b=e},
bw5:function bw5(d,e){this.a=d
this.b=e},
bw6:function bw6(d,e){this.a=d
this.b=e},
bw7:function bw7(d,e){this.a=d
this.b=e},
bw2:function bw2(d,e,f){this.a=d
this.b=e
this.c=f},
bw3:function bw3(d,e,f){this.a=d
this.b=e
this.c=f},
bw8:function bw8(d,e){this.a=d
this.b=e},
bwd:function bwd(d,e){this.a=d
this.b=e},
bvZ:function bvZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bvY:function bvY(){},
bw_:function bw_(d,e,f){this.a=d
this.b=e
this.c=f},
bw0:function bw0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bw1:function bw1(d,e,f){this.a=d
this.b=e
this.c=f},
bvV:function bvV(d){this.a=d},
bvW:function bvW(){},
bvS:function bvS(d){this.a=d},
bvX:function bvX(){},
aFy:function aFy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doc:function doc(){},
dkC:function dkC(){},
du8(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
ex4(d){return A.dFW(d)},
Lb(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.ho(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.eqq(d)
break A}w=0/0
break A}return w},
eqq(d){var w=D.b.u(d),v=$.e27()
if(!v.b.test(w))return 0/0
v=C.u2(w)
return v==null?0/0:v},
wk(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.eqi(d)
if(x.f.b(d)||x.j.b(d))return D.X.bp(A.dFd(d),new A.drJ())
return J.a7(d)},
eqi(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.n(D.l.a9(d))
w=D.l.n(d)
return D.b.cR(w,".0")?D.b.Y(w,0,w.length-2):w},
dFd(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bF(v)
break A}if(x.f.b(d)){w=C.I(x.N,x.X)
for(u=J.dj(d),u=u.gR(u);u.q();){t=u.gC(u)
w.m(0,J.a7(t.a),A.dFd(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.aj(d);u.q();)w.push(A.dFd(u.gC(u)))
break A}w=d
break A}return w},
eCz(d,e){var w=null,v="Value does not match required pattern.",u=A.eu1(A.wk(e)),t=A.wk(d)
if(new C.ry(t).gD(0)>4096)return new A.hZ(!1,v,w,w)
return u.b.test(t)?B.wk:new A.hZ(!1,v,w,w)},
eCw(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.at(d)
break A}w=0
break A}v=A.Lb(e)
u=A.Lb(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.hZ(!1,"Minimum length is "+A.wk(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.hZ(!1,"Maximum length is "+A.wk(u)+".",t,t)
return B.wk},
eCx(d,e,f){var w,v,u=null,t=A.Lb(d)
if(!isFinite(t))return new A.hZ(!1,"Value must be a valid number.",u,u)
w=A.Lb(e)
v=A.Lb(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.hZ(!1,"Minimum value is "+A.wk(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.hZ(!1,"Maximum value is "+A.wk(v)+".",u,u)
return B.wk},
dUO(d,e){var w=null
if(x.j.b(e)&&J.at(e)>=2)return e
throw C.y(A.iJ(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
evB(d,e){var w,v,u,t,s,r,q,p=new A.b9v().anv(0,A.wk(d))
if(!D.c.aT(p,new A.dt1()))return new C.a8(p,A.evO(),C.a0(p).i("a8<1,c>")).hV(0)
w=x.N
v=A.a4G(e.a,e.b,e.x,new A.acK(256,null,C.I(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.J)(p),++r){q=p[r]
if(s.b(q))u.push(v.a1w(v.RC(q),0))
else u.push(q)}return A.yA(new A.dt2(u),w)},
eye(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.u(d).length===0)return t
w=C.jY(D.b.u(d))
if(w==null)throw C.y(A.iJ("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.geJ().toLowerCase()
if(!B.dFs.k(0,v))throw C.y(A.iJ(D.b.gae(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.iJ("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
esQ(d,e,f,g,h,i,j){var w=new A.dqi(j),v=new A.dqg()
return C.a4(["required",w.$1(new A.dq6()),"regex",w.$1(new A.dq7()),"length",w.$1(new A.dq8()),"numeric",w.$1(new A.dq9()),"email",w.$1(new A.dqa()),"formatString",new A.dqb(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dqc(g),"and",new A.dqd(i),"or",new A.dqe(i),"not",new A.dqf(i)],x.N,x.jZ)},
aqC:function aqC(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
drJ:function drJ(){},
dt1:function dt1(){},
dt2:function dt2(d){this.a=d},
dt0:function dt0(){},
dqi:function dqi(d){this.a=d},
dqj:function dqj(d,e){this.a=d
this.b=e},
dqg:function dqg(){},
dqh:function dqh(d){this.a=d},
dq6:function dq6(){},
dq7:function dq7(){},
dq8:function dq8(){},
dq9:function dq9(){},
dqa:function dqa(){},
dqb:function dqb(){},
dqc:function dqc(d){this.a=d},
dqd:function dqd(d){this.a=d},
dqe:function dqe(d){this.a=d},
dqf:function dqf(d){this.a=d},
ezA(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.dHw(A.dFN(d),A.dYc(),new A.dx6())
if(w==null)w=u
return w}catch(v){return u}},
dU_(d){var w
if(d==null)return null
w=A.Lb(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.Z(D.l.a9(w),0,20)},
evA(d,e,f,g){var w,v,u=A.Lb(d)
if(!isFinite(u))return""
w=A.ebT(g)
v=A.dU_(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.du8(f))w.f=w.e=0
return w.DB(u)},
evy(d,e,f,g,h){var w,v,u,t=A.Lb(d)
if(!isFinite(t))return""
w=A.wk(e)
v=A.dU_(f)
if(v==null)v=2
u=A.ebU(v,h,w.toUpperCase())
if(g!=null&&!A.du8(g))u.f=u.e=0
return u.DB(t)},
eqz(d){var w=A.eqv(d)
if(w==null||!A.eon(d,w.b))return null
return w},
eon(d,e){var w,v,u,t=$.e3I().bD(d)
if(t==null)return!1
w=new A.dkT(t)
v=!1
if(J.z(w.$1(1),C.dd(e)))if(J.z(w.$1(2),C.da(e)))if(J.z(w.$1(3),C.ea(e))){u=w.$1(4)
if(u==null)u=C.jS(e)
if(J.z(u,C.jS(e))){u=w.$1(5)
if(u==null)u=C.lK(e)
if(J.z(u,C.lK(e))){w=w.$1(6)
if(w==null)w=C.Ae(e)
w=J.z(w,C.Ae(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
eqv(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.eX(d)
if(l==null)return m
w=$.e3z().bD(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.dAq(C.dd(l),C.da(l),C.ea(l),C.jS(l),C.lK(l),C.Ae(l),C.ayi(l),l.b)
return new C.ai1(t,t)}s=l.dA()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.ff(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.ff(v,m,m)}n=q*(p*60+o)}else n=0
return new C.ai1(s,s.ha(C.cJ(0,0,0,n,0).a))},
erK(d){var w=new A.dob()
return C.n(w.$2(C.dd(d),4))+"-"+C.n(w.$1(C.da(d)))+"-"+C.n(w.$1(C.ea(d)))+"T"+C.n(w.$1(C.jS(d)))+":"+C.n(w.$1(C.lK(d)))+":"+C.n(w.$1(C.Ae(d)))+"."+C.n(w.$2(C.ayi(d),3))+"Z"},
evz(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.du8(d))return""
w=A.eqz(A.wk(d))
if(w==null)return""
v=A.du8(f)?A.wk(f):""
if(v==="ISO")return A.erK(w.a)
u=w.b
t=$.dTQ
if(t==null)t=$.dTQ=C.a4(["en_ISO",A.ci(B.d2,B.cfn,B.c7C,B.iV,B.ff,0,3,D.e1,"en_ISO",B.bq,D.d4,B.ke,D.mc,B.d3,B.eu,D.e1,B.bq,D.d4,D.mc,B.eu,B.et,B.cs_,B.et,B.aO,o),"af",A.ci(B.cci,B.coh,B.cg,B.c1x,B.cdJ,6,5,B.acE,"af",B.bq,B.a7g,B.cdy,B.a4v,B.l4,B.ac6,B.acE,B.bq,B.a7g,B.a4v,B.ac6,B.a8p,B.c2,B.a8p,B.aO,o),"am",A.ci(B.ce_,B.Eh,B.cg,B.bYd,B.ctc,6,5,B.aaU,"am",B.abg,B.a3Y,B.c1T,B.a65,B.cav,B.abk,B.aaU,B.abg,B.a3Y,B.a65,B.abk,B.a3N,B.iU,B.a3N,B.aO,o),"ar",A.ci(B.O_,B.Ol,B.NX,B.NV,B.Od,5,4,B.p8,"ar",B.EF,B.uS,B.uQ,B.p8,B.uQ,B.kc,B.p8,B.EF,B.uS,B.p8,B.kc,B.kc,B.iU,B.kc,B.ys,o),"ar_DZ",A.ci(B.O_,B.Ol,B.NX,B.NV,B.Od,5,4,B.EH,"ar_DZ",B.a9D,B.uS,B.uQ,B.EH,B.uQ,B.kc,B.EH,B.a9D,B.uS,B.EH,B.kc,B.kc,B.iU,B.kc,B.ys,o),"ar_EG",A.ci(B.O_,B.Ol,B.NX,B.NV,B.Od,5,4,B.p8,"ar_EG",B.EF,B.uS,B.uQ,B.p8,B.uQ,B.kc,B.p8,B.EF,B.uS,B.p8,B.kc,B.kc,B.iU,B.kc,B.ys,"\u0660"),"as",A.ci(B.cvY,B.cub,B.cg,B.cmc,B.cv_,6,5,B.a5d,"as",B.a3u,B.a8K,B.cNx,B.a9K,B.cHD,B.a7Z,B.a5d,B.a3u,B.a8K,B.a9K,B.a7Z,B.a9m,B.bZW,B.a9m,B.l3,"\u09e6"),"az",A.ci(B.mh,B.cxV,B.cg,B.cHk,B.cLr,0,6,B.a6S,"az",B.ev,B.abc,B.cj4,B.aby,B.cco,B.c3J,B.a6S,B.ev,B.abc,B.aby,B.cLS,B.abh,B.c2,B.abh,B.aO,o),"be",A.ci(B.iT,B.cyN,B.cb,B.c8z,B.c9Q,0,6,B.cLl,"be",B.acY,B.a4u,B.ccR,B.chy,B.cy6,B.a5o,B.ciN,B.acY,B.a4u,B.c10,B.a5o,B.a8X,B.cb7,B.a8X,B.aO,o),"bg",A.ci(B.iT,B.c0Z,B.cb,B.cGa,B.clz,0,3,B.a5S,"bg",B.ab7,B.EK,B.cyu,B.a9s,B.cah,B.EX,B.a5S,B.ab7,B.EK,B.a9s,B.EX,B.a9l,B.cjz,B.a9l,B.aO,o),"bm",A.ci(B.d2,B.c5v,B.cg,B.c3z,B.caP,0,6,B.acC,"bm",B.a62,B.adz,B.cFi,B.a6V,B.c9E,B.ab_,B.acC,B.a62,B.adz,B.a6V,B.ab_,B.a78,B.c2,B.a78,B.aO,o),"bn",A.ci(B.d2,B.yD,B.cg,B.cu7,B.bZe,6,5,B.abs,"bn",B.aba,B.a5Q,B.adm,B.cEe,B.adm,B.a5B,B.abs,B.aba,B.a5Q,B.c0q,B.a5B,B.ab9,B.iU,B.ab9,B.aO,"\u09e6"),"br",A.ci(B.c2T,B.Eh,B.v_,B.chN,B.cuW,0,6,B.a7k,"br",B.a5w,B.a5n,B.c1a,B.a6A,B.ci6,B.a74,B.a7k,B.a5w,B.a5n,B.a6A,B.a74,B.acx,B.c2,B.acx,B.aO,o),"bs",A.ci(B.yu,B.coa,B.abB,B.c2l,B.a5a,0,6,B.adI,"bs",B.ckd,B.a3s,B.cML,B.abq,B.c9G,B.DJ,B.adI,B.qY,B.E3,B.abq,B.DJ,B.E4,B.c2,B.E4,B.aO,o),"ca",A.ci(B.yu,B.c4o,B.v_,B.cxX,B.ckk,0,3,B.c0V,"ca",B.a9g,B.E_,B.cvO,B.bX4,B.csP,B.E_,B.cwP,B.a9g,B.E_,B.c4I,B.E_,B.aaN,B.OK,B.aaN,B.aO,o),"chr",A.ci(B.cHo,B.r9,B.cb,B.bXy,B.ff,0,6,B.a4E,"chr",B.a9_,B.a3D,B.cj7,B.a7E,B.d3,B.ae6,B.a4E,B.a9_,B.a3D,B.a7E,B.ae6,B.aaS,B.iU,B.aaS,B.aO,o),"cs",A.ci(B.ctl,B.cdj,B.cg,B.c8u,B.cxS,0,3,B.cDQ,"cs",B.ev,B.abZ,B.c7a,B.acJ,B.d3,B.a3A,B.c2v,B.ev,B.abZ,B.acJ,B.a3A,B.a9Z,B.c0c,B.a9Z,B.aO,o),"cy",A.ci(B.clS,B.a8k,B.abB,B.cwL,B.c4r,0,3,B.a77,"cy",B.ab6,B.abH,B.ctK,B.c_B,B.c4G,B.ciU,B.a77,B.ab6,B.abH,B.c75,B.coL,B.a4f,B.c2,B.a4f,B.aO,o),"da",A.ci(B.mh,B.c51,B.cg,B.c2B,B.uR,0,3,B.a4t,"da",B.bq,B.md,B.uV,B.a8l,B.cjD,B.a6u,B.a4t,B.bq,B.md,B.a8l,B.a6u,B.oY,B.EG,B.oY,B.aO,o),"de",A.ci(B.d2,B.Ec,B.cb,B.p3,B.p3,0,3,B.DO,"de",B.bq,B.p1,B.EU,B.abu,B.d3,B.NC,B.DO,B.bq,B.p1,B.DV,B.OL,B.vb,B.c2,B.vb,B.aO,o),"de_AT",A.ci(B.d2,B.Ec,B.cb,B.p3,B.p3,0,3,B.adG,"de_AT",B.bq,B.p1,B.EU,B.cdU,B.d3,B.NC,B.adG,B.bq,B.p1,B.c0P,B.OL,B.vb,B.c2,B.vb,B.aO,o),"de_CH",A.ci(B.d2,B.Ec,B.cb,B.p3,B.p3,0,3,B.DO,"de_CH",B.bq,B.p1,B.EU,B.abu,B.d3,B.NC,B.DO,B.bq,B.p1,B.DV,B.OL,B.vb,B.c2,B.vb,B.aO,o),"el",A.ci(B.ckh,B.NY,B.crQ,B.cD0,B.chk,0,3,B.cjK,"el",B.adS,B.a9V,B.ctS,B.bYF,B.cJq,B.a4P,B.cBd,B.adS,B.a9V,B.chT,B.a4P,B.a41,B.hP,B.a41,B.aO,o),"en",A.ci(B.d2,B.r9,B.cb,B.iV,B.ff,6,5,D.e1,"en",B.bq,D.d4,B.ke,D.mc,B.d3,B.eu,D.e1,B.bq,D.d4,D.mc,B.eu,B.et,B.hP,B.et,B.aO,o),"en_AU",A.ci(B.iT,B.yI,B.cb,B.iV,B.ff,0,6,D.e1,"en_AU",B.bq,B.ciM,B.ke,B.caE,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.hP,B.et,B.aO,o),"en_CA",A.ci(B.kb,B.cdF,B.cb,B.iV,B.ff,6,5,D.e1,"en_CA",B.bq,D.d4,B.ke,D.mc,B.d3,B.eu,D.e1,B.bq,D.d4,D.mc,B.eu,B.et,B.hP,B.et,B.aO,o),"en_GB",A.ci(B.iT,B.yw,B.cb,B.iV,B.ff,0,3,D.e1,"en_GB",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.c2,B.et,B.aO,o),"en_IE",A.ci(B.kb,B.Eh,B.cb,B.iV,B.ff,0,3,D.e1,"en_IE",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.c2,B.et,B.aO,o),"en_IN",A.ci(B.iT,B.a8k,B.cb,B.iV,B.ff,6,5,D.e1,"en_IN",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.hP,B.et,B.l3,o),"en_MY",A.ci(B.iT,B.yw,B.cb,B.iV,B.ff,0,6,D.e1,"en_MY",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.hP,B.et,B.aO,o),"en_NZ",A.ci(B.iT,B.yw,B.cb,B.iV,B.ff,0,6,D.e1,"en_NZ",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.hP,B.et,B.aO,o),"en_SG",A.ci(B.iT,B.yI,B.cb,B.iV,B.ff,6,5,D.e1,"en_SG",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.hP,B.et,B.aO,o),"en_US",A.ci(B.d2,B.r9,B.cb,B.iV,B.ff,6,5,D.e1,"en_US",B.bq,D.d4,B.ke,D.mc,B.d3,B.eu,D.e1,B.bq,D.d4,D.mc,B.eu,B.et,B.hP,B.et,B.aO,o),"en_ZA",A.ci(B.iT,B.c7i,B.cb,B.iV,B.ff,6,5,D.e1,"en_ZA",B.bq,D.d4,B.ke,B.iq,B.d3,B.eu,D.e1,B.bq,D.d4,B.iq,B.eu,B.et,B.c2,B.et,B.aO,o),"es",A.ci(B.yu,B.O8,B.cb,B.yH,B.a9a,0,3,B.mn,"es",B.me,B.EN,B.a6e,B.p5,B.hO,B.mi,B.mn,B.me,B.EN,B.p5,B.mi,B.ml,B.OK,B.ml,B.aO,o),"es_419",A.ci(B.kb,B.O8,B.cb,B.yH,B.nq,0,3,B.mn,"es_419",B.me,B.hN,B.DY,B.p5,B.hO,B.mi,B.mn,B.me,B.hN,B.p5,B.mi,B.ml,B.hP,B.ml,B.aO,o),"es_ES",A.ci(B.yu,B.O8,B.cb,B.yH,B.a9a,0,3,B.mn,"es_ES",B.me,B.EN,B.a6e,B.p5,B.hO,B.mi,B.mn,B.me,B.EN,B.p5,B.mi,B.ml,B.OK,B.ml,B.aO,o),"es_MX",A.ci(B.yu,B.c5R,B.cb,B.yH,B.nq,6,5,B.mn,"es_MX",B.me,B.hN,B.DY,B.a6U,B.hO,B.mi,B.mn,B.me,B.hN,B.a6U,B.mi,B.ml,B.hP,B.ml,B.aO,o),"es_US",A.ci(B.kb,B.cpJ,B.cb,B.yH,B.nq,6,5,B.mn,"es_US",B.me,B.hN,B.cDx,B.p5,B.hO,B.mi,B.mn,B.me,B.hN,B.p5,B.mi,B.ml,B.hP,B.ml,B.aO,o),"et",A.ci(B.d2,B.cq2,B.cg,B.cmx,B.cpH,0,3,B.a5s,"et",B.a83,B.F4,B.uV,B.adX,B.l4,B.F4,B.a5s,B.a83,B.F4,B.adX,B.F4,B.a3w,B.c2,B.a3w,B.aO,o),"eu",A.ci(B.csV,B.bXX,B.c1K,B.cIp,B.c8O,0,3,B.a5l,"eu",B.a7L,B.adN,B.c5h,B.a5W,B.c9O,B.a6s,B.a5l,B.a7L,B.adN,B.a5W,B.a6s,B.a8w,B.a8g,B.a8w,B.aO,o),"fa",A.ci(B.csn,B.cCm,B.c8o,B.c1W,B.chn,5,4,B.ccU,"fa",B.a9e,B.a3q,B.cuP,B.NP,B.cJD,B.Em,B.NP,B.a9e,B.a3q,B.NP,B.Em,B.Em,B.acc,B.Em,B.c_6,"\u06f0"),"fi",A.ci(B.c55,B.cHy,B.cg,B.cMu,B.cmF,0,3,B.c8C,"fi",B.a3K,B.ac4,B.cdB,B.a43,B.chw,B.a40,B.c4i,B.a3K,B.ac4,B.a43,B.a40,B.cpN,B.c7p,B.cAd,B.aO,o),"fil",A.ci(B.iT,B.r9,B.cb,B.iV,B.ff,6,5,B.F5,"fil",B.uZ,B.p2,B.a63,B.uZ,B.d3,B.p2,B.F5,B.ad_,B.p2,B.uZ,B.p2,B.E8,B.hP,B.E8,B.aO,o),"fr",A.ci(B.d2,B.Eh,B.v_,B.OJ,B.NW,0,3,B.uW,"fr",B.bq,B.hN,B.ON,B.DX,B.hO,B.v8,B.uW,B.bq,B.hN,B.DX,B.v8,B.v0,B.c2,B.v0,B.aO,o),"fr_CA",A.ci(B.kb,B.aaW,B.v_,B.OJ,B.NW,6,5,B.uW,"fr_CA",B.bq,B.hN,B.ON,B.a5r,B.hO,B.v8,B.uW,B.bq,B.hN,B.a5r,B.v8,B.v0,B.c_4,B.v0,B.aO,o),"fr_CH",A.ci(B.d2,B.a4K,B.v_,B.OJ,B.NW,0,3,B.uW,"fr_CH",B.bq,B.hN,B.ON,B.DX,B.hO,B.v8,B.uW,B.bq,B.hN,B.DX,B.v8,B.v0,B.c7U,B.v0,B.aO,o),"fur",A.ci(B.c47,B.c7W,B.cg,B.act,B.act,0,6,B.a6O,"fur",B.a57,B.hN,B.bZg,B.a82,B.hO,B.a8O,B.a6O,B.a57,B.hN,B.a82,B.a8O,B.acL,B.c2,B.acL,B.aO,o),"ga",A.ci(B.ccT,B.NY,B.cg,B.cC8,B.cen,0,3,B.a6d,"ga",B.adV,B.adH,B.bZV,B.a55,B.ceg,B.adZ,B.a6d,B.adV,B.adH,B.a55,B.adZ,B.abY,B.c2,B.abY,B.aO,o),"gl",A.ci(B.kb,B.c0G,B.cb,B.ccu,B.nq,0,3,B.a48,"gl",B.ciG,B.cIv,B.DY,B.a7c,B.hO,B.a8S,B.a48,B.c8v,B.cd6,B.a7c,B.a8S,B.acy,B.c2,B.acy,B.aO,o),"gsw",A.ci(B.c1p,B.Ec,B.cg,B.p3,B.p3,0,3,B.aaR,"gsw",B.bq,B.p1,B.EU,B.DV,B.d3,B.a4x,B.aaR,B.bq,B.p1,B.DV,B.a4x,B.abv,B.c2,B.abv,B.aO,o),"gu",A.ci(B.d2,B.yD,B.cg,B.cfP,B.cjk,6,5,B.a64,"gu",B.a6w,B.ac8,B.c8Q,B.abR,B.d3,B.abf,B.a64,B.a6w,B.ac8,B.abR,B.abf,B.a5i,B.a9n,B.a5i,B.l3,o),"haw",A.ci(B.d2,B.yI,B.cg,B.a5m,B.a5m,6,5,B.a5v,"haw",B.ev,D.d4,B.d3,B.aa3,B.d3,B.a8z,B.a5v,B.ev,D.d4,B.aa3,B.a8z,B.ad2,B.hP,B.ad2,B.aO,o),"he",A.ci(B.d2,B.abL,B.cb,B.a60,B.a7A,6,5,B.El,"he",B.ev,B.DT,B.a4A,B.E6,B.d3,B.EJ,B.El,B.ev,B.DT,B.E6,B.EJ,B.Ei,B.F0,B.Ei,B.ys,o),"hi",A.ci(B.iT,B.yI,B.cb,B.cCp,B.c_Z,6,5,B.a4j,"hi",B.a7U,B.Ej,B.cx0,B.a6o,B.cw6,B.a5y,B.a4j,B.a7U,B.Ej,B.a6o,B.a5y,B.a6t,B.iU,B.a6t,B.l3,o),"hr",A.ci(B.d2,B.c3P,B.cg,B.c_c,B.ciT,0,6,B.cA8,"hr",B.a4B,B.a3s,B.uV,B.acp,B.cID,B.DJ,B.cwb,B.a4B,B.E3,B.acp,B.DJ,B.E4,B.clX,B.E4,B.aO,o),"hu",A.ci(B.c93,B.ceU,B.cg,B.cC0,B.c97,0,3,B.a3B,"hu",B.a9j,B.a3H,B.bZu,B.a6R,B.c_w,B.a85,B.a3B,B.a9j,B.a3H,B.a6R,B.a85,B.adr,B.F0,B.adr,B.aO,o),"hy",A.ci(B.c24,B.cwr,B.cb,B.ccO,B.cc_,0,6,B.c4A,"hy",B.a7G,B.a5K,B.c14,B.a8j,B.cd9,B.a8J,B.cue,B.a7G,B.a5K,B.a8j,B.a8J,B.a5P,B.c2,B.a5P,B.aO,o),"id",A.ci(B.d2,B.acl,B.cg,B.adE,B.a8d,6,5,B.EM,"id",B.bq,B.DZ,B.a8W,B.DQ,B.l4,B.EZ,B.EM,B.bq,B.DZ,B.DQ,B.EZ,B.Ee,B.EG,B.Ee,B.aO,o),"in",A.ci(B.d2,B.acl,B.cg,B.adE,B.a8d,6,5,B.EM,"in",B.bq,B.DZ,B.a8W,B.DQ,B.l4,B.EZ,B.EM,B.bq,B.DZ,B.DQ,B.EZ,B.Ee,B.EG,B.Ee,B.aO,o),"is",A.ci(B.c89,B.cxc,B.cb,B.cdM,B.uR,0,3,B.abC,"is",B.a8f,B.aa4,B.cMC,B.ae7,B.c68,B.aaV,B.abC,B.a8f,B.aa4,B.ae7,B.aaV,B.a6y,B.c2,B.a6y,B.aO,o),"it",A.ci(B.a6H,B.cbZ,B.r4,B.a5A,B.nq,0,3,B.F2,"it",B.E2,B.ER,B.F1,B.DS,B.hO,B.DN,B.F2,B.E2,B.ER,B.DS,B.DN,B.Ef,B.c2,B.Ef,B.aO,o),"it_CH",A.ci(B.a6H,B.a4K,B.r4,B.a5A,B.nq,0,3,B.F2,"it_CH",B.E2,B.ER,B.F1,B.DS,B.hO,B.DN,B.F2,B.E2,B.ER,B.DS,B.DN,B.Ef,B.c2,B.Ef,B.aO,o),"iw",A.ci(B.d2,B.abL,B.cb,B.a60,B.a7A,6,5,B.El,"iw",B.ev,B.DT,B.a4A,B.E6,B.d3,B.EJ,B.El,B.ev,B.DT,B.E6,B.EJ,B.Ei,B.F0,B.Ei,B.ys,o),"ja",A.ci(B.bXN,B.cua,B.cg,B.a6v,B.a6v,6,5,B.hQ,"ja",B.ev,B.En,B.chV,B.hQ,B.d3,B.En,B.hQ,B.ev,B.En,B.hQ,B.En,B.a6g,B.cm0,B.a6g,B.aO,o),"ka",A.ci(B.mh,B.cez,B.cb,B.czY,B.cu4,0,6,B.a56,"ka",B.a9z,B.a42,B.c2h,B.a7Q,B.c6W,B.abQ,B.a56,B.a9z,B.a42,B.a7Q,B.abQ,B.adL,B.c2,B.adL,B.aO,o),"kk",A.ci(B.d2,B.bZ4,B.cb,B.c3w,B.bZq,0,6,B.caD,"kk",B.ac9,B.a3m,B.cyn,B.a3F,B.crv,B.a5N,B.bY8,B.ac9,B.a3m,B.a3F,B.a5N,B.a6l,B.c2,B.a6l,B.aO,o),"km",A.ci(B.mh,B.NY,B.cb,B.c2R,B.chE,6,5,B.DW,"km",B.adW,B.a5I,B.a3V,B.DW,B.a3V,B.a6J,B.DW,B.adW,B.a5I,B.DW,B.a6J,B.c8k,B.iU,B.cvz,B.aO,o),"kn",A.ci(B.mh,B.cAc,B.cg,B.cHT,B.c8K,6,5,B.a92,"kn",B.a4J,B.a4Z,B.c70,B.aaP,B.c8q,B.abe,B.a92,B.a4J,B.a4Z,B.aaP,B.abe,B.a7f,B.a9n,B.a7f,B.l3,o),"ko",A.ci(B.c2q,B.cHt,B.cg,B.cwo,B.ff,6,5,B.v3,"ko",B.v3,B.EY,B.c04,B.v3,B.cJL,B.EY,B.v3,B.v3,B.EY,B.v3,B.EY,B.a7C,B.ciD,B.a7C,B.aO,o),"ky",A.ci(B.ce3,B.ctC,B.cg,B.cvV,B.cbk,0,6,B.a6h,"ky",B.Ea,B.a4L,B.cwv,B.c5P,B.ch3,B.adw,B.cBh,B.Ea,B.a4L,B.ca8,B.adw,B.a8b,B.c2,B.a8b,B.aO,o),"ln",A.ci(B.bXL,B.crA,B.cg,B.c8W,B.cgu,0,6,B.a6n,"ln",B.adJ,B.a8C,B.cxJ,B.aaT,B.cfi,B.a4X,B.a6n,B.adJ,B.a8C,B.aaT,B.a4X,B.a4S,B.c2,B.a4S,B.aO,o),"lo",A.ci(B.caz,B.ckg,B.cb,B.cu3,B.c5E,6,5,B.a4g,"lo",B.ev,B.a5f,B.cK9,B.a3v,B.ceN,B.a6m,B.a4g,B.ev,B.a5f,B.a3v,B.a6m,B.a4l,B.cvK,B.a4l,B.aO,o),"lt",A.ci(B.c8M,B.bYA,B.cg,B.c48,B.a4V,0,3,B.cDH,"lt",B.acD,B.a4m,B.c6e,B.abA,B.ctX,B.ae3,B.cd2,B.acD,B.a4m,B.abA,B.ae3,B.aaX,B.c2,B.aaX,B.aO,o),"lv",A.ci(B.cev,B.cbb,B.cg,B.crF,B.cAb,0,6,B.a4a,"lv",B.bq,B.a80,B.c4k,B.abW,B.cKh,B.cbi,B.a4a,B.bq,B.a80,B.abW,B.c6E,B.cwd,B.c2,B.c3E,B.aO,o),"mg",A.ci(B.d2,B.c_M,B.cg,B.cdO,B.ff,0,6,B.a61,"mg",B.bq,B.abI,B.cc8,B.a8e,B.hO,B.aca,B.a61,B.bq,B.abI,B.a8e,B.aca,B.acF,B.c2,B.acF,B.aO,o),"mk",A.ci(B.cw_,B.c4Y,B.cb,B.c3p,B.cNd,0,6,B.a8A,"mk",B.Ed,B.EK,B.bZl,B.a3k,B.bYg,B.a6k,B.a8A,B.Ed,B.EK,B.a3k,B.a6k,B.a8c,B.c2,B.a8c,B.aO,o),"ml",A.ci(B.d2,B.cJU,B.cb,B.cml,B.ccB,6,5,B.acA,"ml",B.a9G,B.cau,B.abE,B.a7I,B.abE,B.a73,B.acA,B.a9G,B.c5w,B.a7I,B.a73,B.ckQ,B.cud,B.cN3,B.l3,o),"mn",A.ci(B.cAk,B.cfS,B.cg,B.ckx,B.c16,0,6,B.c7s,"mn",B.a4U,B.E7,B.c7u,B.a5X,B.c3X,B.E7,B.cz4,B.a4U,B.E7,B.a5X,B.E7,B.cMO,B.a8g,B.cCQ,B.aO,o),"mr",A.ci(B.mh,B.yD,B.cb,B.cJn,B.c6U,6,5,B.adk,"mr",B.a87,B.Ej,B.ctY,B.abr,B.bYw,B.aaQ,B.adk,B.a87,B.Ej,B.abr,B.aaQ,B.a8m,B.iU,B.a8m,B.l3,"\u0966"),"ms",A.ci(B.cd1,B.cjc,B.r4,B.adA,B.adA,0,6,B.a91,"ms",B.a5e,B.adq,B.c79,B.a5C,B.cf1,B.a9Y,B.a91,B.a5e,B.adq,B.a5C,B.a9Y,B.a6x,B.hP,B.a6x,B.aO,o),"mt",A.ci(B.iT,B.c2c,B.cg,B.c_F,B.cdY,6,5,B.acs,"mt",B.ch5,B.c9d,B.cfD,B.acv,B.l4,B.adg,B.acs,B.ciP,B.czE,B.acv,B.adg,B.a6b,B.c2,B.a6b,B.aO,o),"my",A.ci(B.cgt,B.cuN,B.cg,B.c1m,B.czq,6,5,B.a6B,"my",B.a8G,B.a7R,B.cee,B.a4Q,B.d3,B.ES,B.a6B,B.a8G,B.a7R,B.a4Q,B.ES,B.ES,B.c_l,B.ES,B.aO,"\u1040"),"nb",A.ci(B.kb,B.NA,B.cb,B.O0,B.uR,0,3,B.v2,"nb",B.bq,B.md,B.uV,B.OI,B.l4,B.v1,B.v2,B.bq,B.md,B.NE,B.v1,B.oY,B.c2,B.oY,B.aO,o),"ne",A.ci(B.cNI,B.c_0,B.r4,B.a9y,B.a9y,6,5,B.F3,"ne",B.ci0,B.adD,B.a97,B.F3,B.a97,B.a3t,B.F3,B.c09,B.adD,B.F3,B.a3t,B.a3Z,B.c2,B.a3Z,B.aO,"\u0966"),"nl",A.ci(B.kb,B.cdt,B.cb,B.cAi,B.c2L,0,3,B.ad6,"nl",B.bq,B.a9h,B.c90,B.a8i,B.l4,B.a5M,B.ad6,B.bq,B.a9h,B.a8i,B.a5M,B.a8T,B.c2,B.a8T,B.aO,o),"no",A.ci(B.kb,B.NA,B.cb,B.O0,B.uR,0,3,B.v2,"no",B.bq,B.md,B.uV,B.OI,B.l4,B.v1,B.v2,B.bq,B.md,B.NE,B.v1,B.oY,B.c2,B.oY,B.aO,o),"no_NO",A.ci(B.kb,B.NA,B.cb,B.O0,B.uR,0,3,B.v2,"no_NO",B.bq,B.md,B.uV,B.OI,B.l4,B.v1,B.v2,B.bq,B.md,B.NE,B.v1,B.oY,B.c2,B.oY,B.aO,o),"nyn",A.ci(B.d2,B.yw,B.cg,B.c9b,B.ff,0,6,B.acR,"nyn",B.bq,B.acw,B.cno,B.a7B,B.l4,B.acd,B.acR,B.bq,B.acw,B.a7B,B.acd,B.a9k,B.c2,B.a9k,B.aO,o),"or",A.ci(B.d2,B.r9,B.cb,B.cp3,B.ff,6,5,B.EE,"or",B.a69,B.a4G,B.caH,B.EE,B.d3,B.a9L,B.EE,B.a69,B.a4G,B.EE,B.a9L,B.ace,B.iU,B.ace,B.l3,o),"pa",A.ci(B.d2,B.yI,B.r4,B.c1R,B.clw,6,5,B.a8M,"pa",B.abn,B.a7i,B.cc7,B.a8R,B.cIL,B.a54,B.a8M,B.abn,B.a7i,B.a8R,B.a54,B.a9Q,B.iU,B.a9Q,B.l3,o),"pl",A.ci(B.mh,B.coc,B.r4,B.cru,B.cu0,0,3,B.c2w,"pl",B.cwk,B.cJA,B.cvS,B.a7Y,B.chS,B.abV,B.ciu,B.c4v,B.cd8,B.a7Y,B.abV,B.a5q,B.c2,B.a5q,B.aO,o),"ps",A.ci(B.cCs,B.ccP,B.cg,B.cjb,B.chO,5,4,B.a4n,"ps",B.c2u,D.d4,B.a9t,B.a4n,B.a9t,B.DI,B.ceX,B.c0u,D.d4,B.c1X,B.DI,B.DI,B.acc,B.DI,B.bZc,"\u06f0"),"pt",A.ci(B.d2,B.a4o,B.cg,B.OP,B.nq,6,5,N.mg,"pt",B.bq,P.p4,B.F1,M.r6,B.hO,U.yF,N.mg,B.bq,P.p4,M.r6,U.yF,O.r8,B.c2,O.r8,B.aO,o),"pt_BR",A.ci(B.d2,B.a4o,B.cg,B.OP,B.nq,6,5,N.mg,"pt_BR",B.bq,P.p4,B.F1,M.r6,B.hO,U.yF,N.mg,B.bq,P.p4,M.r6,U.yF,O.r8,B.c2,O.r8,B.aO,o),"pt_PT",A.ci(B.kb,B.cLw,B.cb,B.OP,B.nq,6,2,N.mg,"pt_PT",B.bq,P.p4,B.DY,M.r6,B.hO,B.a98,N.mg,B.bq,P.p4,M.r6,B.a98,O.r8,B.c2,O.r8,B.aO,o),"ro",A.ci(B.kb,B.cgY,B.cb,B.c9R,B.c3a,0,6,B.abw,"ro",B.a7p,B.hN,B.cy7,B.a5_,B.cEw,B.a7N,B.abw,B.a7p,B.hN,B.a5_,B.a7N,B.a9q,B.c2,B.a9q,B.aO,o),"ru",A.ci(B.d2,B.cg1,B.cb,B.cKM,B.bXf,0,3,B.cMD,"ru",B.Ea,B.a9E,B.a7b,B.cIJ,B.adc,B.a8Z,B.a6h,B.Ea,B.a9E,B.cLB,B.a8Z,B.ac7,B.c2,B.ac7,B.aO,o),"si",A.ci(B.cHg,B.cEk,B.cg,B.bXm,B.cCk,0,6,B.EL,"si",B.a7W,B.ad0,B.cyI,B.EL,B.ch8,B.a5R,B.EL,B.a7W,B.ad0,B.EL,B.a5R,B.a8v,B.EG,B.a8v,B.aO,o),"sk",A.ci(B.d2,B.ck8,B.v_,B.c5A,B.c4d,0,3,B.cCG,"sk",B.qY,B.a59,B.cIy,B.adP,B.d3,B.acf,B.c3I,B.qY,B.a59,B.adP,B.acf,B.a9X,B.F0,B.a9X,B.aO,o),"sl",A.ci(B.chv,B.c0n,B.r4,B.cv7,B.a4V,0,6,B.ae4,"sl",B.qY,B.ac3,B.c69,B.a66,B.cbF,B.abS,B.ae4,B.qY,B.ac3,B.a66,B.abS,B.a95,B.c2,B.a95,B.aO,o),"sq",A.ci(B.c8w,B.cv3,B.cb,B.cd0,B.cbP,0,6,B.adj,"sq",B.abj,B.a3S,B.cc2,B.ad3,B.ciJ,B.aaO,B.adj,B.abj,B.a3S,B.ad3,B.aaO,B.a5U,B.csq,B.a5U,B.aO,o),"sr",A.ci(B.d2,B.a7n,B.cg,B.cNc,B.crH,0,6,B.aaZ,"sr",B.Ed,B.aco,B.c5d,B.acg,B.c1L,B.ade,B.aaZ,B.Ed,B.aco,B.acg,B.ade,B.ab4,B.c2,B.ab4,B.aO,o),"sr_Latn",A.ci(B.d2,B.a7n,B.cg,B.cbo,B.a5a,0,6,B.a5J,"sr_Latn",B.qY,B.E3,B.cvP,B.a4W,B.cgX,B.a4z,B.a5J,B.qY,B.E3,B.a4W,B.a4z,B.a8x,B.c2,B.a8x,B.aO,o),"sv",A.ci(B.cs8,B.aaW,B.cg,B.cCO,B.uR,0,3,B.a9A,"sv",B.bq,B.md,B.c6g,B.abU,B.l4,B.a6Q,B.a9A,B.bq,B.md,B.abU,B.a6Q,B.adQ,B.c2,B.adQ,B.aO,o),"sw",A.ci(B.iT,B.yw,B.cg,B.cHe,B.c9A,0,6,B.a76,"sw",B.bq,D.d4,B.a7v,B.a7m,B.a7v,B.DK,B.a76,B.bq,D.d4,B.a7m,B.DK,B.DK,B.c2,B.DK,B.aO,o),"ta",A.ci(B.d2,B.yD,B.cb,B.bY3,B.c2O,6,5,B.a6K,"ta",B.a8u,B.a4H,B.cN1,B.a5z,B.bZf,B.abz,B.a6K,B.a8u,B.a4H,B.a5z,B.abz,B.a7u,B.iU,B.a7u,B.l3,o),"te",A.ci(B.d2,B.bXW,B.cg,B.c3g,B.bY_,6,5,B.abi,"te",B.a8h,B.acm,B.caG,B.acT,B.ccn,B.a7H,B.abi,B.a8h,B.acm,B.acT,B.a7H,B.a84,B.iU,B.a84,B.l3,o),"th",A.ci(B.mh,B.c8L,B.cg,B.c7P,B.cHr,6,5,B.a6_,"th",B.ET,B.a7J,B.a5g,B.ET,B.a5g,B.a5h,B.a6_,B.ET,B.a7J,B.ET,B.a5h,B.a5u,B.crf,B.a5u,B.aO,o),"tl",A.ci(B.iT,B.r9,B.cb,B.iV,B.ff,6,5,B.F5,"tl",B.uZ,B.p2,B.a63,B.uZ,B.d3,B.p2,B.F5,B.ad_,B.p2,B.uZ,B.p2,B.E8,B.hP,B.E8,B.aO,o),"tr",A.ci(B.c8J,B.cdh,B.cg,B.bYC,B.chH,0,6,B.acS,"tr",B.a9r,B.a7X,B.c_V,B.a5Z,B.c4C,B.a4h,B.acS,B.a9r,B.a7X,B.a5Z,B.a4h,B.a9C,B.c2,B.a9C,B.aO,o),"uk",A.ci(B.clK,B.cJx,B.cb,B.czp,B.c4l,0,6,B.c6D,"uk",B.ciZ,B.abM,B.a7b,B.a6P,B.adc,B.EX,B.c_T,B.cbM,B.abM,B.a6P,B.EX,B.abm,B.c2,B.abm,B.aO,o),"ur",A.ci(B.mh,B.c2J,B.cg,B.a81,B.a81,6,5,B.DL,"ur",B.bq,D.d4,B.a93,B.DL,B.a93,B.E5,B.DL,B.bq,D.d4,B.DL,B.E5,B.E5,B.iU,B.E5,B.aO,o),"uz",A.ci(B.cfV,B.ci5,B.cb,B.cDN,B.ca7,0,6,B.cuC,"uz",B.a7y,B.a9P,B.c7L,B.cLu,B.cLA,B.a7d,B.cEx,B.a7y,B.a9P,B.cir,B.a7d,B.adp,B.cpB,B.adp,B.aO,o),"vi",A.ci(B.cf8,B.yD,B.bXa,B.ctR,B.cfK,0,6,B.ccx,"vi",B.ev,B.a7M,B.cMH,B.cbn,B.d3,B.a6C,B.adU,B.ev,B.a7M,B.adU,B.a6C,B.a4R,B.c2,B.a4R,B.aO,o),"zh",A.ci(B.F_,B.a3p,B.cg,B.v9,B.v9,0,6,B.EV,"zh",B.ev,B.p7,B.a9S,B.hQ,B.a3O,B.Eb,B.EV,B.ev,B.p7,B.hQ,B.Eb,B.p_,B.a7a,B.p_,B.aO,o),"zh_CN",A.ci(B.F_,B.a3p,B.cg,B.v9,B.v9,0,6,B.EV,"zh_CN",B.ev,B.p7,B.a9S,B.hQ,B.a3O,B.Eb,B.EV,B.ev,B.p7,B.hQ,B.Eb,B.p_,B.a7a,B.p_,B.aO,o),"zh_HK",A.ci(B.F_,B.ccs,B.a75,B.v9,B.v9,6,5,B.hQ,"zh_HK",B.ev,B.p7,B.NS,B.hQ,B.d3,B.E1,B.hQ,B.ev,B.p7,B.hQ,B.E1,B.p_,B.cME,B.p_,B.aO,o),"zh_TW",A.ci(B.F_,B.cCq,B.a75,B.a88,B.a88,6,5,B.hQ,"zh_TW",B.ev,B.p7,B.NS,B.hQ,B.NS,B.E1,B.hQ,B.ev,B.p7,B.hQ,B.E1,B.p_,B.ciC,B.p_,B.aO,o),"zu",A.ci(B.mh,B.r9,B.cg,B.ff,B.ff,6,5,B.a4e,"zu",B.ccN,B.adb,B.c8y,B.a3X,B.d3,B.abo,B.a4e,B.bq,B.adb,B.a3X,B.abo,B.a8E,B.c2,B.a8E,B.aO,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gP(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a2(C.rt(u),7)
p=D.m.a2(C.jS(u),12)===0?12:D.m.a2(C.jS(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.h1(s,$.e26(),new A.dsZ(u,new A.dt_(),r,q,p),o)},
dx6:function dx6(){},
dkT:function dkT(d){this.a=d},
dob:function dob(){},
dt_:function dt_(){},
dsZ:function dsZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
esR(d,e){var w=A.ezA(d)
return A.esQ(new A.dq1(w),new A.dq2(w),new A.dq3(w),e,new A.dq4(w),A.evP(),new A.dq5())},
dq5:function dq5(){},
dq3:function dq3(d){this.a=d},
dq1:function dq1(d){this.a=d},
dq2:function dq2(d){this.a=d},
dq4:function dq4(d){this.a=d},
nV(d,e,f,g){return new A.kM(f,g,e,d)},
e4N(d){var w,v
if(d==="void")return B.nX
for(w=0;w<8;++w){v=B.cds[w]
if(v.b===d)return v}return B.U_},
tE(d,e,f,g,h,i,j){return new A.lg(h,j,e,g,d,i,f)},
dKd(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gWd(),u=A.e6d(h,j,null),t=A.dKh(h,d,m),s=A.dKi(h,g,j,e,n),r=A.anV(e)
r.toString
w=x.G
w.a(r)
u=A.anV(u)
u.toString
return new A.hS(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aLM,new C.q_(x.kz),m.i("@<0>").ci(n).i("hS<1,2>"))},
e6d(d,e,f){return B.mp},
e64(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.dKh(i,d,r),t=A.dKi(i,h,m,f,a0),s=A.anV(f)
s.toString
w=x.G
w.a(s)
v=A.anV(l)
v.toString
return new A.hS(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.q_(x.kz),r.i("@<0>").ci(a0).i("hS<1,2>"))},
dKh(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.I(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.J)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.ko(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.U(0,r))C.aE(A.ko(u+r+"'.",d,q,p,q,q))
n.m(0,r,s)}return C.kd(n,o,f)},
dKi(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ag(0,B.bQ),n=x.N,m=C.I(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.J)(e),++s){w=e[s]
if(D.b.S(w.a,"@"))throw C.y(A.ko(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.pK){o=w.a
n=f.gWd()
throw C.y(A.ko("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.U(0,r))C.aE(A.ko(t+r+"'.",d,q,p,q,q))
m.m(0,r,w)}return C.kd(m,n,h)},
e6f(d,e){var w={},v=x.N,u=C.ay(v)
w.a=!1
new A.b2W(w,C.ay(v),e,u).$1(d)
return new C.aNm(u,w.a)},
e6h(d,e,f){var w,v,u,t,s
if(D.b.S(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.R(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.z(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cR(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cR(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.z(v.h(e,"type"),"object"))if(w.b(t)){w=J.R(t)
w=w.gD(t)===1&&w.U(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.e6g(e,u)
return!1},
e6g(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cR(e,"/Checkable/properties/checks")||D.b.cR(e,s)
else w=!1
if(w)return!0
v=J.x(d,"items")
if(!x.f.b(v))return!1
w=J.R(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cR(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.d0(t)
return w.U(t,"condition")&&w.U(t,"message")}return!1},
b2X(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.ay(x.N)
for(v=J.aj(J.il(j));v.q();){u=v.gC(v)
if(typeof u=="string"&&!B.aqW.k(0,u)&&!B.Gj.k(0,u))w.E(0,u)}t=w}else t=D.q
s=i.b(d)?J.x(d,k):null
i=i.b(s)
r=i?J.fO(J.il(s),x.N).dc(0):D.q
if(i){w=x.N
v=x.X
q=C.ca(e,w,v)
p=C.I(w,v)
if(h)p.v(0,J.cY(j,w,v))
p.v(0,J.cY(s,w,v))
q.m(0,k,p)
o=q}else o=e
n=new A.b2Y(r,t,o).$2(d,D.q)
if(i&&x.G.b(n)){i=x.N
m=C.ca(n,i,x.X)
m.H(0,k)
l=C.ay(i)
A.a3Z(m,l)
if(!r.aT(0,l.ge7(l))){i=$.yK()
C.fR(n)
h=i.a.get(n)
if(h==null?!1:h)i.m(0,m,!0)
return m}}return n},
b2P(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.d0(a9),a8=a7.U(a9,a1)||a7.U(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.aj(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.q();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.d0(k)
if(J.iI(i.gbT(k),new A.b2Q()))throw C.y(A.ko("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mo(k,s,r)}h=J.x(j,"$ref")
if(typeof h=="string"){if(D.b.cR(h,"/ComponentCommon")){i=C.I(s,q)
i.m(0,"id",C.a4(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.m(0,g,C.a4(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.m(0,"@metadata",A.e6b())
t.push(C.a4(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cR(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.x($.dHE(),"Checkable")
g.toString
g=J.x(p.a(g),a1)
g.toString
p.a(g)
f=J.R(g)
e=f.h(g,"@checks")
g=e==null?f.h(g,"checks"):e
g.toString
g=J.x(p.a(g),a2)
g.toString
C.be(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a4(["properties",C.a4([i,C.a4(["type","array","description",g,"items",C.a4(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.S(h,"#/")){d=A.dKj(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cY(d,s,r)
A.b2P(a0,b0,b4?v:u,b2,b3,b4,b5)
A.dA4(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.dA4(j,b5)
continue}A.b2P(j,b0,v,b2,b3,b4,b5)
A.dA4(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
dA4(d,e){var w,v,u,t
if(e==null)return
w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
t=u.a
if(B.dFX.k(0,t))w.m(0,t,u.b)}if(w.a!==0)e.push(w)},
e6b(){var w,v,u=J.x($.dHE(),"ComponentCommon")
u.toString
w=x.f
u=J.x(w.a(u),"properties")
u.toString
w.a(u)
w=J.R(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.b2R().$1(v)
u.toString
return x.G.a(u)},
dKj(d,e){var w,v,u,t,s,r
if(!D.b.S(e,"#/"))return null
w=x.gQ
v=new C.a8(C.a(D.b.aK(e,2).split("/"),x.s),new A.b30(),w)
for(u=new C.b_(v,v.gD(0),w.i("b_<as.E>")),t=x.f,w=w.i("as.E"),s=d;u.q();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eB(s,r))s=J.x(s,r)
else return null}return s},
dA5(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.dA5(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.x(d,q)=="string"){v=$.yK()
C.fR(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.I(x.N,x.X)
for(t=J.dj(d),t=t.gR(t);t.q();){s=t.gC(t)
if(!(u&&J.z(s.a,q))){r=s.a
r.toString
C.be(r)
s=s.b
v.m(0,r,A.dA5(s,!0,w&&r==="properties"))}}return v},
ar6(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.ar6(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.x(d,i)=="string"){if(g){v=$.yK()
C.fR(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cY(d,x.N,x.X)
t=x.N
s=x.X
r=C.c5(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.ar5(C.be(v),e,null)
if(q!=null){v=C.I(t,s)
for(p=q.gbP(q),p=p.gR(p);p.q();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.m(0,n,A.oL(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.dA3(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.m(0,"commonTypesRef",l)
r.m(0,"$ref",l)}}k=C.I(t,s)
for(v=new C.bz(r,C.N(r).i("bz<1,2>")).gR(0);v.q();){j=v.d
t=j.a
s=j.b
k.m(0,t,A.ar6(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.yK()
C.fR(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.yK().m(0,k,!0)
return k},
ar5(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.S(d,l))return k
w=D.b.aK(d,8)
if(D.b.k(w,"/"))return k
v=C.aa(w,"~1","/")
u=C.aa(v,"~0","~")
t=f==null?C.ay(x.N):f
if(!t.E(0,u))return k
s=J.x(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cY(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.S(p,l)){o=A.ar5(p,e,t)
if(o!=null){v=C.I(v,r)
for(r=o.gbP(o),r=r.gR(r);r.q();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}for(r=q.gbP(q),r=r.gR(r);r.q();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}return v}}return q},
dA3(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.aK(d,D.b.cD(d,u)+8)
else if(D.b.S(d,u))w=D.b.aK(d,8)
else return v
if(w.length===0)return v
return B.Gj.k(0,D.c.gP(w.split("/")))?w:v},
e6c(d){var w,v,u,t=J.R(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a4(["not",C.I(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gR(d),v=x.N;t.q();){u=t.gC(t)
u=C.aa(u,"~","~0")
w.push(C.a4(["$ref","#/components/"+C.aa(u,"/","~1")],v,v))}t=C.a4(["oneOf",w,"discriminator",C.a4(["propertyName","component"],v,v)],v,x.X)}return t},
e6e(d){var w,v,u,t=J.R(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a4(["not",C.I(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gR(d),v=x.N;t.q();){u=t.gC(t)
u=C.aa(u,"~","~0")
w.push(C.a4(["$ref","#/functions/"+C.aa(u,"/","~1")],v,v))}t=C.a4(["oneOf",w],v,x.X)}return t},
dA2(d){var w=C.I(x.N,x.X),v=d.f
if(C.ho(v))w.m(0,"requiresUserActivation",v)
return w},
a3Z(d,e){var w,v,u
if(x.j.b(d))for(w=J.aj(d);w.q();)A.a3Z(w.gC(w),e)
else if(x.f.b(d)){w=J.R(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.S(v,"#/$defs/")){u=D.c.gP(D.b.aK(v,8).split("/"))
u=C.aa(u,"~1","/")
e.E(0,C.aa(u,"~0","~"))}for(w=J.aj(w.gel(d));w.q();)A.a3Z(w.gC(w),e)}},
e6i(d){var w={}
w.a=!1
new A.b2Z(w).$1(d)
return w.a},
dKg(d,e){var w=x.N,v=x.X,u=C.ca(e,w,v),t=J.R(d),s=t.h(d,"$defs")
if(s==null)t=t.U(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cY(s,w,v))
return new A.b2V(C.ay(w),u).$1(d)},
oL(d){var w,v,u,t
if(x.f.b(d)){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),A.oL(u.b))}v=$.yK()
C.fR(d)
u=v.a.get(d)
if(u==null?!1:u)v.m(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.oL(v.gC(v)))
return w}return d},
ar4(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.R(d)
w=J.R(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gbP(d),s=s.gR(s);s.q();){v=s.gC(s)
u=v.a
if(!w.U(e,u)||!A.ar4(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.R(d)
w=J.R(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.ar4(s.h(d,t),w.h(e,t)))return!1
return!0}return J.z(d,e)},
anV(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.I(w,w)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),A.anV(u.b))}s=C.kd(w,x.N,x.X)
w=$.yK()
C.fR(d)
v=w.a.get(d)
if(v==null?!1:v)w.m(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.anV(v.gC(v)))
return C.fI(w,x.X)}return d},
kM:function kM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
wu:function wu(d,e){this.a=d
this.b=e},
apI:function apI(d,e,f){this.c=d
this.a=e
this.b=f},
lg:function lg(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
iN:function iN(){},
hS:function hS(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
b2T:function b2T(){},
b2U:function b2U(d){this.a=d},
b2W:function b2W(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b2Y:function b2Y(d,e,f){this.a=d
this.b=e
this.c=f},
b2Q:function b2Q(){},
b2R:function b2R(){},
b30:function b30(){},
b3_:function b3_(){},
b2Z:function b2Z(d){this.a=d},
b31:function b31(){},
b32:function b32(d){this.a=d},
b2S:function b2S(d){this.a=d},
b2V:function b2V(d,e){this.a=d
this.b=e},
aIg:function aIg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bYp:function bYp(){},
dAl(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.d0(d),r=s.U(d,"@path"),q=s.U(d,"path")
if(!r&&!q)throw C.y(A.cy('DataBinding is missing a "path" or "@path" field.',u,t,B.aD,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cy('DataBinding "'+w+'" must be a String, got '+J.b4(v).n(0)+".",u,t,B.aD,u,u,u))
return new A.b57(v,r)},
V4(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.d0(d),m=n.U(d,"@call"),l=n.U(d,"call")
if(!m&&!l)throw C.y(A.cy('FunctionCall is missing a "call" or "@call" field.',p,o,B.aD,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cy('FunctionCall "'+w+'" must be a String, got '+J.b4(v).n(0)+".",p,o,B.aD,p,p,p))
if(n.U(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.iI(J.il(u),new A.bch()))throw C.y(A.cy('FunctionCall "args" must be a string-keyed Map, got '+J.b4(u).n(0)+".",p,o,B.aD,p,p,p))
t=C.c5(u,x.N,x.z)}else t=C.I(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cy('FunctionCall "returnType" must be a String, got '+J.b4(s).n(0)+".",p,o,B.aD,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cy('FunctionCall "catalogId" must be a String, got '+J.b4(q).n(0)+".",p,o,B.aD,p,p,p))
C.bm(s)
n=A.e4N(r?"any":s)
return new A.MZ(v,t,n,m?C.bm(q):p,m)},
b57:function b57(d,e){this.a=d
this.b=e},
MZ:function MZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bch:function bch(){},
b3j:function b3j(d,e){this.a=d
this.b=e},
e6N(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.I(d,x.bF),a1=x.S,a2=C.I(d,a1)
a1=C.I(d,a1)
w=new A.arA(a0,C.I(d,x.C),C.I(d,x.dV),a2,a1,C.I(d,x.mw))
for(d=new C.bz(a3,C.N(a3).i("bz<1,2>")).gR(0);d.q();){v=d.d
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
if(!v)throw C.y(C.aT("Pattern matching error"))
w.aHl(o,t,s,a4)}for(d=new C.i5(a3,a3.r,a3.e),v=x.nY;d.q();){r=d.d
if(a2.U(0,r))continue
n=C.a([new C.a0x([0,1,0,r])],v)
while(n.length!==0){r=D.c.gal(n).a
m=a0.h(0,r[3])
if(m==null)m=D.u
l=r[0]
k=r[2]
j=r[1]
for(;;){if(!(l<m.length)){i=!0
break}A:{h=m[l];++l
if(!a3.U(0,h)){if(j>=9007199254740991)w.w=!0
else ++j
break A}g=a2.h(0,h)
if(g==null){n[n.length-1]=new C.a0x([l-1,j,k,r[3]])
n.push(new C.a0x([0,1,0,h]))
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
arA:function arA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
b3Y:function b3Y(d,e){this.a=d
this.b=e},
b3W:function b3W(d){this.a=d},
b3X:function b3X(d){this.a=d},
dKF(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.oP(d,e,g,C.c5(f,x.N,x.z),new A.le(w,x.iT),new A.le(v,x.oO))
A.SH(h)
v.d=A.qp(A.aWD(h),null,x.b)
return v},
oP:function oP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bxc:function bxc(d){this.a=d},
aBP:function aBP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bFf:function bFf(d){this.a=d},
bFg:function bFg(d,e){this.a=d
this.b=e},
dKW(){var w=x.N,v=A.as6(null)
if(v==null)v=C.I(w,x.X)
return new A.b5N(v,C.I(w,x.cG),C.I(x.d6,x.he),C.ay(x.aV))},
as6(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.yO(J.il(d),new A.b5P())){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,C.be(u.a),A.as6(u.b))}return w}w=x.X
w=C.I(w,w)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,A.as6(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.as6(v.gC(v)))
return w}return d},
b5Q(d){var w,v,u,t=null,s="DATA_ERROR",r=$.e_e()
if(r.b.test(d))throw C.y(A.SP("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.u
r=x.ca
r=C.G(new C.f_(new C.Y(C.a(d.split("/"),x.s),new A.b5R(),x.cF),new A.b5S(),r),r.i("M.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.J)(w),++v){u=w[v]
if(B.dGA.k(0,u))throw C.y(A.SP("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
dKX(d){if(d.length===0)return"/"
return"/"+new C.a8(d,new A.b5O(),C.a0(d).i("a8<1,c>")).a3(0,"/")},
dKY(d,e){var w=null,v="DATA_ERROR",u=$.a2f(),t=u.b.test(d)?C.bg(d,w):w
if(t==null)throw C.y(A.SP("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.SP("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
e7j(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.SP(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a2f()
p=(q.b.test(r)?C.bg(r,l):l)!=null
if(v.b(u)){u=J.x(u,s)
if(u==null)u=p?D.kd:B.mp}else if(w.b(u)){o=A.dKY(s,f)
q=J.R(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kd:B.mp
else u=n}else throw C.y(A.SP(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gal(e)
if(v.b(u))return
if(w.b(u)){A.dKY(m,f)
return}throw C.y(A.SP(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
b5N:function b5N(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5P:function b5P(){},
b5R:function b5R(){},
b5S:function b5S(){},
b5O:function b5O(){},
b5V:function b5V(d,e,f){this.a=d
this.b=e
this.c=f},
b5W:function b5W(d,e){this.a=d
this.b=e},
b5T:function b5T(){},
b5U:function b5U(){},
e4U(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.aj(d),v=x.N,u=x.z,t=e.c;w.q();){s=w.gC(w)
r=A.a2t(J.x(s,"version")).c
if(!A.Fs(r,t))C.aE(A.cy("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aD,q,q,q))
p.push(A.dJq(C.c5(s,v,u)))}return new A.a2C(C.fI(p,x.i))},
dJq(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.eqX(d,B.dGj,B.dGs),i=j.c,h=i.c,g=i.ag(0,B.bQ)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.Sa(f,g?B.dFK:B.dGR,e)
i=x.N
w=A.Bn(f,o,e,i)
i=g?A.dne(f,n,e,i):A.Bn(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a1C(f,"theme",e)
u=A.dne(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.dTG(f,e)
s=f.h(0,m)==null?p:A.a1C(f,m,e)
return new A.oQ(w,i,v,u,t,s,A.eq5(f,e),h)
case"updateComponents":A.Sa(f,B.dFO,e)
return new A.AT(A.Bn(f,o,e,x.N),A.dTG(f,e),h)
case"updateDataModel":A.Sa(f,B.dFL,e)
if(g&&!f.U(0,l))throw C.y(A.cy("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aD,p,p,p))
i=x.N
w=A.Bn(f,o,e,i)
i=A.dne(f,"path",e,i)
v=f.h(0,l)
u=f.U(0,l)
if(!u&&v!=null)C.aE(A.cy("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aD,p,p,p))
return new A.JO(w,i,v,u,h)
case"deleteSurface":A.Sa(f,B.dGz,e)
return new A.zn(A.Bn(f,o,e,x.N),h)
case"callRendererFunction":A.Sa(f,B.dFT,e)
i=x.N
w=A.dne(f,o,e,i)
v=A.Bn(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a1C(f,"callFunction",e)
A.Bn(q,"@call",r,i)
A.Bn(q,n,r,i)
if(q.h(0,"args")!=null)A.a1C(q,"args",r)
return new A.z5(w,v,q,h)
default:return new A.Lo(A.eou(f,e),h)}},
e4V(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.X.bz(0,w,null))},
eqX(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a2t(d.h(0,"version")),o=p.ag(0,B.bQ),n=x.N,m=C.cz(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.i5(d,d.r,d.e);o.q();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cy("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aD,s,s,s))
else if(v==="beginRendering")throw C.y(A.cy("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aD,s,s,s))
else throw C.y(A.cy("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a3(0,q)+".",s,r,B.aD,s,"/"+D.b.aT8(D.b.aT8(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cy("Unknown A2UI message type. Expected one of: "+m.a3(0,q)+".",s,r,B.aD,s,s,s))
if(o>1)throw C.y(A.cy("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a3(0,q)+"; got "+D.c.a3(w,q)+".",s,r,B.aD,s,s,s))
u=D.c.gd2(w)
t=d.h(0,u)
if(!x.f.b(t))C.aE(A.cy("Message body '"+u+"' must be an object.",s,r,B.aD,s,s,s))
return new C.aNM(J.cY(t,n,x.z),u,p)},
Sa(d,e,f){var w,v,u=null
for(w=J.aj(d.gbT(d));w.q();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cy("Unknown field '"+f+"."+v+"'. Expected only: "+e.a3(0,", ")+".",u,"VALIDATION_FAILED",B.aD,u,u,u))}},
Bn(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cy("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aD,v,v,v))
if(!g.b(t)){w=C.eu(g)===D.Tk?" ("+e+" must be a string)":""
throw C.y(A.cy("Field '"+f+"."+e+"' must be a "+C.eu(g).n(0)+", got "+J.b4(t).n(0)+w+".",v,u,B.aD,v,v,v))}return t},
dne(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eu(g)===D.Tk?" ("+e+" must be a string)":""
throw C.y(A.cy("Field '"+f+"."+e+"' must be a "+C.eu(g).n(0)+", got "+J.b4(u).n(0)+w+".",v,"VALIDATION_FAILED",B.aD,v,v,v))}return u},
a1C(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cy("Field '"+f+"."+e+"' must be an object, got "+J.b4(t).n(0)+".",v,u,B.aD,v,v,v))
w=J.d0(t)
if(J.iI(w.gbT(t),new A.dnd()))throw C.y(A.cy("Field '"+f+"."+e+"' must have string keys.",v,u,B.aD,v,v,v))
return w.mo(t,x.N,x.z)},
eq5(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a1C(d,t,e)
if(q==null)return s
w=e+".metadata"
A.Sa(q,B.dG5,w)
v=q.h(0,r)==null?s:A.a1C(q,r,w)
if(v!=null)for(w=J.aj(v.gbT(v));w.q();){u=w.gC(w)
if(!A.wn(u,!1))throw C.y(A.cy("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aD,s,s,s))}return q},
dTG(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cy("Field '"+e+".components' must be a list.",p,o,B.aD,p,p,p))
w=J.R(n)
if(w.gae(n))throw C.y(A.cy("Field '"+e+".components' must hold at least one component.",p,o,B.aD,p,p,p))
v=C.a([],x.bV)
for(w=w.gR(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.q();){q=w.gC(w)
if(t.b(q)&&J.yO(J.il(q),new A.dkg()))v.push(J.cY(q,s,r))
else v.push(C.aE(A.cy(u+J.b4(q).n(0)+".",p,o,B.aD,p,p,p)))}return v},
eou(d,e){var w,v,u,t,s,r=null
A.Sa(d,B.dFF,e)
w=x.N
v=A.Bn(d,"functionCallId",e,w)
u=d.U(0,"value")
if(u===d.U(0,"error"))throw C.y(A.cy("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aD,r,r,r))
if(u)return new A.FK(v,d.h(0,"value"),r)
t=e+".error"
s=A.a1C(d,"error",e)
A.Sa(s,B.dFV,t)
return new A.FK(v,r,new A.SQ(A.Bn(s,"code",t,w),A.Bn(s,"message",t,w)))},
BE(d,e,f,g,h,i){var w=new A.a2w(d,i,g,h,f,e,C.kd(B.mp,x.N,x.X))
w.b4n(null,d,e,f,g,h,i)
return w},
lZ:function lZ(){},
dnd:function dnd(){},
dkg:function dkg(){},
oQ:function oQ(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
AT:function AT(d,e,f){this.b=d
this.c=e
this.a=f},
JO:function JO(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
zn:function zn(d,e){this.b=d
this.a=e},
z5:function z5(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Lo:function Lo(d,e){this.b=d
this.a=e},
FK:function FK(d,e,f){this.a=d
this.b=e
this.c=f},
SQ:function SQ(d,e){this.a=d
this.b=e},
a2C:function a2C(d){this.a=d},
a2v:function a2v(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a2w:function a2w(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bwh:function bwh(){},
UI:function UI(d,e){this.b=d
this.a=e},
azk:function azk(d,e){this.b=d
this.a=e},
SH(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cy("Invalid metadata: expected a JSON object.",r,q,B.aD,r,r,r))
for(v=J.d0(d),u=J.aj(v.gbT(d));u.q();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cy("Invalid metadata: expected string keys, got "+J.b4(t).n(0)+".",r,q,B.aD,r,r,r))
if(t!=="extensions")throw C.y(A.cy("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aD,r,r,r))}if(!v.U(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cy("Invalid metadata.extensions: expected a JSON object.",r,q,B.aD,r,r,r))
for(w=J.aj(J.il(s));w.q();){t=w.gC(w)
if(typeof t!="string"||!A.wn(t,!1))throw C.y(A.cy("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aD,r,r,r))}},
aWD(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.R(d)
if(v.gae(d))return s
if(v.gD(d)===1&&v.U(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bD(u)
else w=!0
if(w)return s}}t=A.dl7(d)
return x.G.b(t)?t:s},
exP(d,e){var w
A.SH(d)
A.SH(e)
if(d==null)return null
w=A.aWD(d)
return w},
dl7(d){var w,v,u
if(x.f.b(d)){w=J.d0(d)
if(J.yO(w.gbT(d),new A.dl8())){v=x.z
v=C.I(v,v)
for(w=w.gbP(d),w=w.gR(w);w.q();){u=w.gC(w)
v.m(0,C.be(u.a),A.dl7(u.b))}return C.kd(v,x.N,x.X)}v=x.z
v=C.I(v,v)
for(w=w.gbP(d),w=w.gR(w);w.q();){u=w.gC(w)
v.m(0,u.a,A.dl7(u.b))}w=x.X
return C.kd(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.dl7(v.gC(v)))
return C.fI(w,x.X)}return d},
dl8:function dl8(){},
aps:function aps(d,e){this.a=d
this.b=e},
aXZ:function aXZ(d){this.a=d},
aBQ:function aBQ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
efm(d,e,f,g){var w,v,u=C.I(x.N,g.i("hS<0,iN>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.J)(f),++v)A.efn(u,d,e,f[v])
return u},
efn(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.ko("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.Fs(w,f)
if(!v)throw C.y(A.ko("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.m(0,s,g)},
aVv(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.yO(J.il(d),new A.dkH())){w=C.I(x.N,x.z)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,C.be(u.a),A.aVv(u.b))}break A}if(w){w=x.X
w=C.I(w,w)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,A.aVv(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.aVv(v.gC(v)))
break A}w=d
break A}return w},
ST:function ST(d,e,f){this.a=d
this.b=e
this.c=f},
rI:function rI(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bFh:function bFh(d,e){this.a=d
this.b=e},
bFi:function bFi(d,e){this.a=d
this.b=e},
bFj:function bFj(d,e){this.a=d
this.b=e},
bFk:function bFk(d){this.a=d},
dkH:function dkH(){},
aD2(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.hZ
v=r
if(w){v=d.a
u=v
u=C.ho(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eB(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.z(J.x(s,"valid"),!0)
break A}u=r
break A}return u},
ei_(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.hZ){w=A.aD2(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.hZ(w,t,d.c,s)}if(x.f.b(d)&&J.eB(d,"valid")){w=A.aD2(d)
w.toString
v=J.R(d)
r=v.h(d,"message")
q=r==null?l:J.a7(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.be(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.ft(n)
if(v.t(n,"warning")||v.t(n,"info")){n.toString
C.be(n)
s=n}else s=w?l:k
return new A.hZ(w,t,o,s)}m=J.z(d,!0)
if(m)w=l
else w=j?e:f
return new A.hZ(m,w,l,m?l:k)},
dFW(d){var w,v,u,t,s
A:{if(C.ho(d)){w=d
break A}v=d instanceof A.hZ
u=null
if(v){u=d.a
w=u
w=C.ho(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.ho(J.x(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.x(s,"valid")
w.toString
C.kn(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
hZ:function hZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dF1(d){var w
if(new C.ry(d).gD(0)!==1)return!1
w=$.e3J()
return w.b.test(d)},
b9v:function b9v(){},
b9w:function b9w(){},
aPj:function aPj(d){this.a=d
this.b=0},
Li(d,e,f,g){return new A.kK(f,d,e,g)},
cy(d,e,f,g,h,i,j){return new A.lx(i,C.fI(g,x.v),d,f,e,j,h)},
SP(d,e,f,g,h,i){return new A.SO(h,d,f,e,i,g)},
iJ(d,e,f,g,h,i,j){return new A.lY(h,g,d,f,e,j,i)},
aY0(d,e,f,g,h){return new A.SS(d,f,e,h,g)},
dJl(d,e,f,g,h,i){return new A.a2r(h,d,f,e,i,g)},
ko(d,e,f,g,h,i){return new A.yP(e,d,g,f,i,h)},
app(d,e,f,g,h,i,j){return new A.FJ(i,e,d,g,f,j,h)},
ee3(d){var w,v
for(w=0;w<10;++w){v=B.cF1[w]
if(v.c===d)return v}return null},
oE(d,e,f,g,h,i,j){return new A.oD(e,h,d,g==null?e.c:g,f,j,i)},
BD(d,e,f,g,h,i,j,k){return new A.SR(C.fI(g,x.N),j,C.fI(h,x.v),d,f,e,k,i)},
apr(d,e,f,g,h,i,j,k){return new A.a2u(C.fI(g,x.N),j,C.fI(h,x.v),d,f,e,k,i)},
kK:function kK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hD:function hD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
lx:function lx(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
aY1:function aY1(d){this.a=d},
SO:function SO(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
lY:function lY(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
SS:function SS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a2r:function a2r(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
yP:function yP(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
FJ:function FJ(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
ua:function ua(d,e,f){this.c=d
this.a=e
this.b=f},
oD:function oD(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
SR:function SR(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
aXV:function aXV(d){this.a=d},
a2u:function a2u(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
aXY:function aXY(d){this.a=d},
qG:function qG(d,e,f){this.a=d
this.b=e
this.$ti=f},
le:function le(d,e){this.a=d
this.b=!1
this.$ti=e},
a2t(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cy("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.dJm()+".",w,v,B.aD,w,w,w))
if(typeof d!="string")throw C.y(A.cy("A2UI payloads must have a string 'version' field (got "+J.b4(d).n(0)+").",w,v,B.aD,w,w,w))
return A.e4M(d)},
e4M(d){var w=null,v=A.dzt(d)
if(v!=null)return v
throw C.y(A.cy("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.dJm()+".",w,"VALIDATION_FAILED",B.aD,w,w,w))},
dzt(d){var w,v
for(w=0;w<3;++w){v=B.NF[w]
if(v.c===d)return v}return null},
aXX(d){var w,v,u,t,s,r,q,p,o=null,n=A.ezv(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.NF[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
dJm(){return new C.a8(B.NF,new A.aXW(),x.hV).a3(0,", ")},
jN:function jN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aXW:function aXW(){},
e6U(d,e,f){var w,v,u,t,s=x.z
s=C.I(s,s)
for(w=new C.bz(d,C.N(d).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
t=v.b
s.m(0,u,new A.ayE(t,f,e).bWE())}return new A.b3Z(C.kd(s,x.N,x.pk))},
edH(d,e,f){return new A.ayE(d,f,e)},
pA(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v]
t=J.R(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cR(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.S(r,"REF:"))if(D.b.cR(D.c.gP(D.b.aK(r,4).split("|")),e))return!0}return!1},
enq(d){var w,v,u=D.b.cD(d,"#")
if(u<=0)return null
w=D.b.Y(d,0,u)
v=D.b.aK(d,u)
if(!D.b.cR(w,"common_types.json"))return null
if(v!=="#"&&!D.b.S(v,"#/"))return null
return v},
epi(d){var w,v=J.x(d,"properties")
if(x.f.b(v)){w=J.R(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
epj(d){var w,v=J.x(d,"properties")
if(x.f.b(v)){w=J.R(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dkY(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.S(e,"#/"))return m
for(w=D.b.aK(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.aa(q,"~1","/")
o=C.aa(p,"~0","~")
if(t.b(s)){p=J.d0(s)
if(!p.U(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.bg(o,m)
if(n==null||n<0||n>=J.at(s)||D.m.n(n)!==o)return m
s=J.x(s,n)}else return m}return s},
u5:function u5(){},
vJ:function vJ(){},
vk:function vk(d){this.a=d},
CK:function CK(d,e){this.a=d
this.b=e},
b3Z:function b3Z(d){this.a=d},
ayE:function ayE(d,e,f){this.a=d
this.b=e
this.c=f},
bui:function bui(d,e,f){this.a=d
this.b=e
this.c=f},
hk(d,e){return new A.a9d(d,e)},
dEJ(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mk
if(u<55296||v>57343)return C.a([new A.fy(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.fy(v,55295))
if(u>57343)w.push(new A.fy(57344,u))
return w},
a1B(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)D.c.v(p,A.dEJ(d[v]))
if(p.length===0)return B.mk
D.c.by(p,new A.dnc())
u=C.a([D.c.gP(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gal(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.fy(r.a,w)}else u.push(s)}return u},
dke(d){var w,v,u,t,s,r,q=C.G(d,x.T)
q.push(B.aPl)
w=A.a1B(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.J)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.dEJ(new A.fy(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.dEJ(new A.fy(u,1114111)))
return v},
dok(d,e){var w
if(J.bD(d))return e
if(J.bD(e))return d
w=C.G(d,x.T)
D.c.v(w,e)
return A.a1B(w)},
dV9(d,e){var w,v,u,t=J.R(d),s=J.R(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
dUw(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
epg(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
ejl(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)u.push(C.f8(d[v]))
return new A.ciT(u)},
aWV(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.wT||d instanceof A.pH||d instanceof A.vn){w=!0
break A}if(d instanceof A.pK){w=!1
break A}v=d instanceof A.tG
u=m
if(v){u=d.b
w=u
w=w instanceof A.iR}else w=!1
if(w){w=A.aWV(v?u:d.b)
break A}t=d instanceof A.wN
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cF(t?s:d.a,A.dYK())
break A}r=d instanceof A.uL
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(r?q:d.a,A.dYK())
break A}p=m
w=!1
if(d instanceof A.u7){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.iR
p=o}if(w){n=v?u:d.a
w=p===0||A.aWV(n)
break A}w=m}return w},
aWP(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.wT||d instanceof A.pH||d instanceof A.vn){w=B.mk
break A}v=d instanceof A.pK
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.tG
r=i
if(s){r=d.b
w=r
w=w instanceof A.iR}else w=!1
if(w){w=A.aWP(s?r:d.b)
break A}q=d instanceof A.uL
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.cq(o,B.mk,new A.dsX())
break A}w=!1
if(d instanceof A.u7){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.iR
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mk:A.aWP(l)
break A}k=d instanceof A.wN
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.enB(k?j:d.a)
break A}w=i}return w},
enB(d){var w,v,u,t
for(w=d.length,v=B.mk,u=0;u<w;++u){t=d[u]
v=A.dok(v,A.aWP(t))
if(!A.aWV(t))break}return v},
aor(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.wT||d instanceof A.pH||d instanceof A.vn){w=B.mk
break A}v=d instanceof A.pK
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.tG
r=h
if(s){r=d.b
w=r
w=w instanceof A.iR}else w=!1
if(w){w=A.aor(s?r:d.b)
break A}q=d instanceof A.wN
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.cq(o,B.mk,new A.drC())
break A}n=d instanceof A.uL
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.cq(l,B.mk,new A.drD())
break A}w=!1
if(d instanceof A.u7){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.iR
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mk:A.aor(i)
break A}w=h}return w},
dlU(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.wT||d instanceof A.pK||d instanceof A.pH){w=!1
break A}v=d instanceof A.tG
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.vn
if(v){t=d.b
w=t
w=w instanceof A.iR
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dlU(u)
break A}s=d instanceof A.wN
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(s?r:d.a,A.dYJ())
break A}q=d instanceof A.uL
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(q?p:d.a,A.dYJ())
break A}w=!1
if(d instanceof A.u7){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.iR
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dlU(u)
break A}w=m}return w},
dlR(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.wT||d instanceof A.pK||d instanceof A.pH){w=!1
break A}v=d instanceof A.tG
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.vn
if(v){t=d.b
w=t
w=w instanceof A.iR
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dlR(u)
break A}s=d instanceof A.wN
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(s?r:d.a,A.dYH())
break A}q=d instanceof A.uL
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(q?p:d.a,A.dYH())
break A}if(d instanceof A.u7){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.iR}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dlU(u)||A.dlR(u)
break A}w=o}return w},
dol(d){var w
for(w=d;w instanceof A.tG;)w=w.b
return w},
emR(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.aWP(A.dol(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.dV9(r[u],r[s]))return!0
return!1},
dlS(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.wT||d instanceof A.pK||d instanceof A.pH){w=!1
break A}v=d instanceof A.tG
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.vn
if(v){t=d.b
w=t
w=w instanceof A.iR
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dlS(u)
break A}s=d instanceof A.wN
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(s?r:d.a,A.dYI())
break A}q=d instanceof A.uL
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(q?p:d.a,A.dYI())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.u7){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.iR}if(n){w.a=v?t:d.a
w=new A.dlT(w).$0()
break A}w=o}return w},
enC(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dol(d[v])
if(!(u instanceof A.u7)||u.c!=null)continue
t=A.aor(u.a)
for(s=v+1;s<w;++s){r=A.dol(d[s])
if(r instanceof A.u7&&r.c==null)if(A.dV9(t,A.aor(r.a)))return!0
if(!A.aWV(d[s]))break}}return!1},
dES(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.wT||d instanceof A.pK||d instanceof A.pH){w=!1
break A}v=d instanceof A.tG
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.vn
if(v){t=d.b
s=t
s=s instanceof A.iR
if(s)u=t}else s=!1
if(!s)if(d instanceof A.u7){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.iR
if(w)u=v?t:d.a}else w=!1}if(w){w=A.dES(u)
break A}r=d instanceof A.uL
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aT(r?q:d.a,A.dYG())
break A}p=d instanceof A.wN
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.enC(n)||D.c.aT(n,A.dYG())
break A}w=m}return w},
etV(d,e){if(new C.ry(d).gD(0)>256)return B.apP
if(A.dlR(e))return B.dBk
if(A.dlS(e))return B.dBh
if(A.dES(e))return B.dBj
return null},
esm(d){var w,v,u,t,s,r,q
if(new C.ry(d).gD(0)>256)return new A.X5(!1,B.apP,"Pattern length ("+new C.ry(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.G(new C.ry(d),x.mO.i("M.E"))
t=A.ejl(u)
s=t.a0G()
if(t.b<t.a.length)C.aE(A.hk("Unexpected token '"+C.n(t.cg())+"'",t.b))
w=s}catch(r){u=C.a1(r)
if(u instanceof A.a9d){v=u
return new A.X5(!1,B.dBi,v.a)}else throw r}q=A.etV(d,w)
if(q!=null)return new A.X5(!1,q,null)
return new A.X5(!0,null,null)},
eu1(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.e23(),m=n.H(0,d)
if(m!=null){n.m(0,d,m)
return m}u=A.esm(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.iJ("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.W(d,!0,!1,!1,!0)}catch(q){n=C.a1(q)
if(x.lW.b(n)){v=n
throw C.y(A.iJ("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.SM(v),p,o,J.SM(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bp(n,C.N(n).i("bp<1>")).gP(0))
n.m(0,d,w)
return w},
fy:function fy(d,e){this.a=d
this.b=e},
SY:function SY(d,e){this.a=d
this.b=e},
iR:function iR(){},
wT:function wT(){},
pK:function pK(d){this.a=d},
tG:function tG(d){this.b=d},
vn:function vn(d){this.b=d},
pH:function pH(){},
wN:function wN(d){this.a=d},
uL:function uL(d){this.a=d},
u7:function u7(d,e,f){this.a=d
this.b=e
this.c=f},
Ou:function Ou(d,e,f){this.c=d
this.a=e
this.b=f},
X5:function X5(d,e,f){this.a=d
this.c=e
this.d=f},
a9d:function a9d(d,e){this.a=d
this.b=e},
dnc:function dnc(){},
ciT:function ciT(d){this.a=d
this.b=0},
dsX:function dsX(){},
drC:function drC(){},
drD:function drD(){},
dlT:function dlT(d){this.a=d},
dFc(d){var w=D.b.cE(D.b.u(d),C.W("^[vV]",!0,!1,!1,!1),""),v=D.b.cD(w,C.W("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Y(w,0,u)
return C.aa(t,"_",".")+D.b.aK(w,u)},
a1D(d){var w,v,u,t,s,r=null,q=$.e3g().bD(A.dFc(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.ff(v,r,r)
u=w[2]
u.toString
u=C.ff(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.ff(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.u
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.ctE(v,u,t,s,w==null?D.u:w)},
dTw(d){var w,v,u,t,s=A.a1D(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a3(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a3(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
Fs(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a1D(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.dTw(d)
u=A.dTw(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.cQp.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a1D(d)
t.toString
s=A.a1D(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.dFc(d)
return r.length!==0&&r===A.dFc(e)},
dG_(d,e){var w,v,u=A.a1D(d),t=A.a1D(e)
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
return A.enr(u.d,t.d)},
ezv(d){var w=A.a1D(d)
if(w==null)return null
return new C.aH(w.a,w.b,w.c)},
enr(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.ens(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
ens(d,e){var w,v=$.e33().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ag(d,e)}if(u)return-1
if(t)return 1
return D.b.ag(d,e)},
ctE:function ctE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aCY:function aCY(){},
aCZ:function aCZ(){},
ei0(d){var w,v,u,t,s=C.I(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gap2(),u=u.gR(u);u.q();){t=u.gC(u)
if(s.U(0,t))throw C.y(C.ha(v,"adapters","More than one adapter serves "+t.c+"."))
s.m(0,t,v)}}return s},
Qj:function Qj(){},
bOn:function bOn(d){this.a=d},
bOo:function bOo(){},
x4:function x4(){},
Ub:function Ub(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
Zi:function Zi(d,e,f){this.b=d
this.c=e
this.a=f},
Zj:function Zj(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Um:function Um(d,e){this.b=d
this.a=e},
Tx:function Tx(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2B:function a2B(d,e){this.b=d
this.a=e},
dNh(d,e,f,g,h,i,j,k){var w=x.N,v=C.G(e,k.i("hS<0,iN>")),u=A.ei0(B.chj),t=x.it,s=C.a([],k.i("r<qG<rI<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.awa(new A.aBQ(C.I(w,k.i("rI<0>")),C.I(w,t),C.I(w,t),new A.le(s,k.i("le<rI<0>>")),new A.le(r,x.cj),new A.le(q,x.aK),new A.le(p,x.bo),k.i("aBQ<0>")),v,f,new A.bOn(u),j,C.I(x.gA,k.i("Wm<0,iN>")),C.I(w,x.au),C.I(w,x.co),h,!1,k.i("awa<0>"))},
ebd(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("r<hS<0,iN>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bC(s.gel(s),A.ez1(),v).bu(0)
s=t.x
q=t.z
p.push(A.e64(J.kJ(s.gel(s)),t.r,t.biq(s.gel(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.dNh(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
dNi(d,e,f){var w,v,u,t,s=A.bkJ(e,"surfaceId"),r=A.bkJ(e,"functionCallId")
if(!(d instanceof A.lx))return d.jP(r,s)
w=null
v=null
if(d.r.length===0){u=A.ebh(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.pR(w,r,t==null?v:t,s)},
ebh(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.S(m,"/")&&!D.b.k(D.b.aK(m,1),"/")){w=D.b.aK(m,1)
w=C.aa(w,"~1","/")
v=C.aa(w,"~0","~")
if(J.eB(e,v))return new C.V(new A.kK("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eB(e,"version")?o:n
return new C.V(new A.kK("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.e0i().bD(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.V(new A.kK("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.aa(t,".","/"))}s=$.e0h().bD(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.ce(q,1,null,x.N).a3(0,"/"):"/"+r
return new C.V(new A.kK("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
bkJ(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.aj(J.im(d));w.q();){v=w.gC(w)
if(t.b(v)){u=J.x(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
dNk(d){var w,v=null
A:{if(d instanceof A.a2C){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.aE(A.cy("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.b4(d).n(0)+".",v,"VALIDATION_FAILED",B.aD,v,v,v))}return w},
dNl(d,e,f){var w,v,u,t=A.ebf(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].a9e(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.kK(r,"invalid_value",d.a,f)],x.w)}return d.apj(u,s+t,f)},
ebf(d){var w,v,u,t,s,r=C.ay(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.S(t,"/"))r.E(0,t)}if(r.a===1)return r.gd2(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.S(s,"/"))return s
return""},
ebg(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.d0(d)
w=w.U(d,u)&&w.U(d,v)}else w=!1
if(w)throw C.y(A.cy("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aD,null,"/@metadata",null))
w=J.d0(d)
if(w.U(d,u))return new C.V(u,w.h(d,u))
if(t&&w.U(d,v))return new C.V(v,w.h(d,v))
return D.apx},
ebi(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.d0(d)
if(k.U(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.U(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.e1(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.I(u,x.X)
for(k=k.gbP(d),k=k.gR(k);k.q();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.m(0,r,s.b)}u.m(0,"component",i)
if(f!=null)u.m(0,"@catalogId",f)
if(g!=null)u.m(0,"@metadata",g)
if(w!=null)u.m(0,q,w)
if(v!=null)u.m(0,o,v)
return u},
ebe(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.R(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cy(v+e+" has a non-string '@path'.",u,t,B.aD,u,f+"/@path",u))
for(s=J.aj(s.gbT(d));s.q();){w=s.gC(s)
if(J.z(w,"@path"))continue
s=C.n(w)
throw C.y(A.cy(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aD,u,f+"/"+C.n(typeof w=="string"?A.dNj(w):w),u))}},
dNj(d){var w=C.aa(d,"~","~0")
return C.aa(w,"/","~1")},
ebj(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cy(g+y.u,u,t,B.aD,u,h,u))
if(J.eB(f,"catalogId"))throw C.y(A.cy(g+y.N,u,t,B.aD,u,h+"/catalogId",u))
for(w=J.aj(e.gbT(e));w.q();){v=w.gC(w)
if(v!=="offset"){w=A.dNj(v)
throw C.y(A.cy(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aD,u,h+"/args/"+w,u))}}},
eiW(d){return new A.a_E(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
awa:function awa(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bkX:function bkX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkU:function bkU(d){this.a=d},
bkW:function bkW(d,e,f){this.a=d
this.b=e
this.c=f},
bkV:function bkV(d,e,f){this.a=d
this.b=e
this.c=f},
bkK:function bkK(d){this.a=d},
bkI:function bkI(){},
bkQ:function bkQ(){},
bkT:function bkT(){},
bkB:function bkB(d,e){this.a=d
this.b=e},
bkD:function bkD(d,e){this.a=d
this.b=e},
bkE:function bkE(d,e,f){this.a=d
this.b=e
this.c=f},
bkC:function bkC(d){this.a=d},
bkM:function bkM(d){this.a=d},
bkN:function bkN(d){this.a=d},
bkL:function bkL(d){this.a=d},
bkH:function bkH(d){this.a=d},
bkG:function bkG(d){this.a=d},
bkR:function bkR(d){this.a=d},
bky:function bky(d,e){this.a=d
this.b=e},
bkz:function bkz(d,e){this.a=d
this.b=e},
bkA:function bkA(d){this.a=d},
bkx:function bkx(d,e,f){this.a=d
this.b=e
this.c=f},
bkw:function bkw(d,e,f){this.a=d
this.b=e
this.c=f},
bkO:function bkO(){},
bkP:function bkP(d,e){this.a=d
this.b=e},
bkS:function bkS(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bkF:function bkF(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
a_E:function a_E(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
e6M(d){return new A.b3T(d)},
dKE(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.oD){w=t.e
v=w==null?d.a:u
v=A.BE(s,e.r,w,e.a,u,v)
s=v}else s=A.BE(s,e.r,u,e.a,u,d.a)
return s},
b3S:function b3S(d,e,f){this.a=d
this.b=e
this.c=f},
b3T:function b3T(d){this.a=d},
dNu(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.qp(h,null,x.G),t=k==null?A.qp(null,null,x.b):k
return new A.iO(d,e,f,g,i,j,u,t,new A.bVS(w),v,l.i("iO<0>"))},
dxq(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.ho(d)&&C.ho(e))return!1
if(d instanceof A.lj&&e instanceof A.lj)return d.t(0,e)
if(d instanceof A.nn&&e instanceof A.nn)return d.t(0,e)
return!1},
dnL(d){var w,v,u
if(d instanceof A.iO)return d.aC()
if(d instanceof A.nn)return d.aC()
if(d instanceof A.lj)return A.dnL(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bC(d,A.eu3(),x.X)
w=C.G(w,w.$ti.i("as.E"))
return w}if(x.f.b(d)){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,C.be(u.a),A.dnL(u.b))}return w}return d},
erm(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.R(d)
v=e.a
u=J.R(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gbP(d),w=w.gR(w);w.q();){t=w.gC(w)
s=t.a
if(!u.U(v,s)||!A.dxq(t.b,u.h(v,s)))return!1}return!0},
W4:function W4(d,e,f){this.c=d
this.a=e
this.b=f},
iO:function iO(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bVS:function bVS(d){this.a=d},
dKS(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.kO(d,e,g,i,w,C.ay(v),w,new A.acK(256,w,C.I(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a4G(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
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
return new A.kO(d,e,l,o,t,s==null?C.ay(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
r6(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.I(x.N,x.z)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cy("Dynamic map keys must be Strings, got "+J.b4(t).n(0)+".",s,"VALIDATION_FAILED",B.aD,s,s,s))
w.m(0,t,u.b)}return w},
dKT(d,e){var w=d.d,v=w.lH()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.e)return e?B.nS:null
if(d.f)return e?B.f5:null
w=d.c
v=w.lH()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return w},
dKV(d,e,f){var w=d.b,v=w.lH()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.c)return f?B.nS:null
if(d.d)return e?B.f5:null
w=d.a
v=w.lH()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
if(x.a.b(w))return w.gB(w)
return w},
dAn(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dAn(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbP(d),w=w.gR(w);w.q();){t=w.gC(w)
s=t.a
if(!v.U(e,s)||!A.dAn(t.b,v.h(e,s)))return!1}return!0}return J.z(d,e)},
dAo(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.d0(d)
v=x.N
u=J.bC(w.gbT(d),new A.b5d(),v).bu(0)
D.c.eL(u)
v=C.I(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
v.m(0,r,A.dAo(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.dAo(v.gC(v)))
return w}return d},
dAm(d,e,f){return D.X.bp(C.a4(["name",d,"catalogId",e,"args",A.dAo(f)],x.N,x.X),null)},
dKU(d,e){var w=null
if(A.dAp(e))return
throw C.y(A.iJ("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
dAp(d){var w
try{D.X.bp(d,null)
return!0}catch(w){if(C.a1(w) instanceof C.Vu)return!1
else throw w}},
as5(d){var w,v
A:{if(x.j.b(d)){w=C.fI(J.bC(d,A.euD(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.kd(J.mB(d,new A.b5h(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.kd(J.mB(d,new A.b5i(),w,w),v,v)
w=v
break A}w=d
break A}return w},
enD(d){return A.yu(d,B.f5)},
yu(d,e){if(d===e)return!0
if(x.j.b(d))return J.iI(d,new A.dko(e))
if(x.f.b(d))return J.iI(J.im(d),new A.dkp(e))
return!1},
dov(d){var w,v,u
if(d===B.f5||d===B.nS)return null
if(!A.yu(d,B.f5)&&!A.yu(d,B.nS))return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.dov(v.gC(v)))
return w}if(x.G.b(d)){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,A.dov(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.I(w,w)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,A.dov(u.b))}return w}return d},
eiN(d,e){return new A.a_o(d,e)},
dHt(d){var w=d
for(;;){if(!(w instanceof A.OY))break
w=w.a}return w},
du7(d){var w=A.dHt(d)
return w instanceof A.lY&&w.r===B.Pf},
euy(d,e,f,g,h,i,j){var w,v=null,u=A.aXX(d.x),t=j==null?v:j.ch,s=d.gbQC(),r=$.dIO()
C.fR(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.acK(d.at,w,C.I(x.N,x.dI))
r.m(0,d,w)
r=w}else r=w
return A.a4G(d.z,new A.dsc(d),e,r,s,"\x00inherit",v,g,new A.dsd(d),t===!0,!1,h,i,j,v,u,v)},
dW9(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.S(e,"@"))if(f.ch){w=A.iJ("Function '"+e+y.Y,v,u,B.Pf,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.Pf:v
throw C.y(A.iJ("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
TH(d){return new A.b2N(d)},
dA1(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.app("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.dW9(m,e,g)
s=A.dFX(m.c,f)
w=x.G.b(s)&&s!==f?C.c5(s,x.N,x.z):f
r=A.dKe(d,m,w)
q=J.R(r)
if(q.gbt(r))throw C.y(A.iJ("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.dM(r,new A.b2O(),x.N).a3(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ag(0,B.bQ)>=0&&!D.b.S(e,"@")?g.Rx(d.a,A.TH(d)):g
if(!p)return m.a5i(w,v)
try{q=m.a5i(w,v)
return q}catch(o){u=C.a1(o)
t=C.an(o)
q=A.eiN(u,t)
throw C.y(q)}},
e69(d,e){var w,v,u=$.e3b()
C.fR(d)
w=u.a.get(d)
if(w==null){w=new C.q_(x.gq)
u.m(0,d,w)}u=J.R(w)
v=u.h(w,e)
if(v==null){v=A.e68(d,e)
u.m(w,e,v)
u=v}else u=v
return u},
e66(d,e){var w,v,u=$.e1O()
C.fR(d)
w=u.a.get(d)
if(w==null){w=new C.q_(x.gq)
u.m(0,d,w)}u=J.R(w)
v=u.h(w,e)
if(v==null){v=A.dx9(e.c,d.ga99(),d.gJ3(),null)
u.m(w,e,v)
u=v}else u=v
return u},
e68(d,e){var w,v=A.e66(d,e),u=$.dIN()
C.fR(e)
w=u.a.get(e)
if(w!=null&&w.gbt(w))v=A.e6a(v,w)
u=d.f.ag(0,B.bQ)
if(u<0)return v
return x.G.a(A.dA0(v))},
e6a(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.x(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.ca(d,w,v)
t=C.I(w,v)
for(s=J.dj(n),s=s.gR(s);s.q();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.m(0,q,p?C.a4(["anyOf",[r,B.Pc]],w,v):r)}u.m(0,o,t)
return u},
dKe(d,e,f){var w,v,u=C.I(x.N,x.X)
for(w=J.dj(f),w=w.gR(w);w.q();){v=w.gC(w)
u.m(0,v.a,A.dA_(v.b))}return A.e67(d,e,u)},
e67(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.ay(m)
for(w=C.N(f).i("bz<1,2>"),v=new C.bz(f,w).gR(0);v.q();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.e69(d,e)
if(l.a===0)return A.azH(t,f,!1)
s=J.x(t,n)
v=x.X
r=C.ca(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.aj(s);p.q();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.m(0,n,q)}m=C.I(m,v)
for(l=new C.bz(f,w).gR(0);l.q();){u=l.d
w=u.b
if(w!=null)m.m(0,u.a,w)}return A.azH(r,m,!1)},
dA_(d){var w,v,u
A:{if(d instanceof A.hZ){w=d.aC()
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.dA_(v.gC(v)))
break A}if(x.G.b(d)){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,A.dA_(u.b))}break A}w=d
break A}return w},
dA0(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.R(d)
u=v.h(d,"type")
if(u==null)v=v.U(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a4(["anyOf",C.a([d,B.cRi],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v),t=x.j;v.q();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.e65(q)}else q=!1
s=s.b
w.m(0,r,q?s:A.dA0(s))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.dA0(v.gC(v)))
break A}w=d
break A}return w},
e65(d){return J.iI(d,new A.b2M())},
kO:function kO(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
b5J:function b5J(){},
b5K:function b5K(){},
b5e:function b5e(d,e){this.a=d
this.b=e},
b5f:function b5f(){},
b5g:function b5g(d,e){this.a=d
this.b=e},
b5B:function b5B(d,e,f){this.a=d
this.b=e
this.c=f},
b5C:function b5C(d){this.a=d},
b5D:function b5D(d){this.a=d},
b5E:function b5E(d){this.a=d},
b5A:function b5A(d){this.a=d},
b5z:function b5z(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b5x:function b5x(d){this.a=d},
b5y:function b5y(d){this.a=d},
b5H:function b5H(d){this.a=d},
b5G:function b5G(d,e){this.a=d
this.b=e},
b5I:function b5I(d,e,f){this.a=d
this.b=e
this.c=f},
b5F:function b5F(d){this.a=d},
b5c:function b5c(d,e,f){this.a=d
this.b=e
this.c=f},
b5a:function b5a(d,e,f){this.a=d
this.b=e
this.c=f},
b59:function b59(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5b:function b5b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b58:function b58(d,e){this.a=d
this.b=e},
b5d:function b5d(){},
b5h:function b5h(){},
b5i:function b5i(){},
b5M:function b5M(d){this.a=d},
b5j:function b5j(){},
b5l:function b5l(d,e){this.a=d
this.b=e},
b5w:function b5w(d,e,f){this.a=d
this.b=e
this.c=f},
b5s:function b5s(d,e){this.a=d
this.b=e},
b5t:function b5t(d,e){this.a=d
this.b=e},
b5u:function b5u(d){this.a=d},
b5v:function b5v(d){this.a=d},
b5m:function b5m(d,e){this.a=d
this.b=e},
b5o:function b5o(d,e,f){this.a=d
this.b=e
this.c=f},
b5p:function b5p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b5q:function b5q(){},
b5r:function b5r(d,e){this.a=d
this.b=e},
b5n:function b5n(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b5L:function b5L(d){this.a=d},
b5k:function b5k(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aKy:function aKy(d){this.a=d},
dko:function dko(d){this.a=d},
dkp:function dkp(d){this.a=d},
a_o:function a_o(d,e){this.a=d
this.b=e},
bPF:function bPF(d){this.a=d
this.b=!1},
ccO:function ccO(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
ZD:function ZD(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
acK:function acK(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dsc:function dsc(d){this.a=d},
dsd:function dsd(d){this.a=d},
aPk:function aPk(){},
b2N:function b2N(d){this.a=d},
b2O:function b2O(){},
b2M:function b2M(){},
eno(d){var w,v,u
if(C.ho(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.l.n(d)
return D.b.cR(w,".0")?D.b.Y(w,0,w.length-2):w}if(typeof d=="number")return D.l.n(d)
if(x.f.b(d)||x.j.b(d))try{v=D.X.bp(d,null)
return v}catch(u){return d}return d},
e9G(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.AM||o==null)return d
w=x.N
v=x.o
u=new A.kb(B.AM,C.a4(["label",new A.kb(B.lA,r,r,!1,!0),"description",new A.kb(B.lA,r,r,!1,!0),"hidden",new A.kb(B.lA,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.ti){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.ti
t=s}}w=C.ca(o,w,v)
w.m(0,"@accessibility",u)
if(!o.U(0,p))w.m(0,p,u)
if(t)w.m(0,"@checks",new A.kb(B.ti,r,r,!1,!1))
if(t&&!o.U(0,q))w.m(0,q,new A.kb(B.ti,r,r,!1,!1))
return new A.kb(B.AM,w,r,!1,!1)},
dnQ(d){if(x.j.b(d))return C.fI(J.bC(d,A.evX(),x.z),x.X)
if(x.G.b(d))return new C.lO(J.mB(d,new A.dnR(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.lO(J.mB(d,new A.dnS(),x.z,x.X),x.cq)
return d},
epu(d){var w=J.x(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
epD(d){var w=J.x(d,"type"),v=J.ft(w)
if(!v.t(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
epv(d){var w=J.x(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.iI(w,new A.dm3())
return!1},
epp(d){var w,v=J.x(d,"properties"),u=!1
if(x.f.b(v)){w=J.R(v)
if(w.gD(v)===1)u=w.U(v,"event")||w.U(v,"functionCall")}return u},
BR:function BR(d,e){this.a=d
this.b=e},
kb:function kb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
nn:function nn(d,e,f){this.a=d
this.b=e
this.c=f},
au7:function au7(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
bcD:function bcD(d){this.a=d},
bd6:function bd6(d,e,f){this.a=d
this.b=e
this.c=f},
bcV:function bcV(d,e,f){this.a=d
this.b=e
this.c=f},
bcG:function bcG(d,e,f){this.a=d
this.b=e
this.c=f},
bcH:function bcH(d,e){this.a=d
this.b=e},
bcP:function bcP(d){this.a=d},
bcI:function bcI(){},
bcQ:function bcQ(d,e){this.a=d
this.b=e},
bcJ:function bcJ(d,e,f){this.a=d
this.b=e
this.c=f},
bcK:function bcK(d){this.a=d},
bcE:function bcE(d){this.a=d},
bcF:function bcF(){},
bcS:function bcS(d,e,f){this.a=d
this.b=e
this.c=f},
bcU:function bcU(d,e,f){this.a=d
this.b=e
this.c=f},
bcT:function bcT(d,e){this.a=d
this.b=e},
bcL:function bcL(){},
bcR:function bcR(d,e){this.a=d
this.b=e},
bcM:function bcM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcN:function bcN(d){this.a=d},
bcO:function bcO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcX:function bcX(d){this.a=d},
bcY:function bcY(d,e){this.a=d
this.b=e},
bcZ:function bcZ(d,e){this.a=d
this.b=e},
bd_:function bd_(d,e){this.a=d
this.b=e},
bd0:function bd0(d,e){this.a=d
this.b=e},
bd1:function bd1(d,e){this.a=d
this.b=e},
bcW:function bcW(){},
bd2:function bd2(d,e){this.a=d
this.b=e},
bd3:function bd3(d,e){this.a=d
this.b=e},
bd4:function bd4(d,e){this.a=d
this.b=e},
bd5:function bd5(){},
bcC:function bcC(d,e,f){this.a=d
this.b=e
this.c=f},
bcB:function bcB(d,e,f){this.a=d
this.b=e
this.c=f},
dnR:function dnR(){},
dnS:function dnS(){},
dm3:function dm3(){},
ebN(d,e){var w=null,v=A.qp(w,w,e.i("mG<0>?")),u=e.i("iO<0>"),t=x.N,s=e.i("cf<iO<0>>")
v=new A.a7Z(d,1e4,v,C.I(u,e.i("agV<0>")),C.I(x.U,u),C.I(t,s),C.ay(u),C.I(t,s),C.ay(u),C.I(x.ot,x.C),C.ay(t),C.ay(t),e.i("a7Z<0>"))
v.b4O(d,w,w,e)
return v},
dEH(d){return C.h1(d,C.W("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dkL(),null)},
dUq(d,e,f){var w,v=C.W("/+$",!0,!1,!1,!1),u=C.aa(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.dEH(d):A.dEH(d)+"-["+A.dEH(u)+"]"
return f>1?w+"#"+f:w},
dFt(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.dxq(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.at(u)===J.at(e)
t=C.a78(J.at(e),new A.dnV(v,u,e),!0,x.X)
return v.a?d:new I.lp(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.at(u)===J.at(e)
t=C.I(x.N,x.X)
for(r=J.dj(e),r=r.gR(r);r.q();){q=r.gC(r)
p=C.be(q.a)
o=w?null:J.x(u,p)
n=A.dFt(o,q.b)
t.m(0,p,n)
if(!v||!J.eB(u,p)||!A.dxq(n,o))s=!1}return s?d:new C.lO(t,x.bj)}return e},
agV:function agV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a7Z:function a7Z(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
bn6:function bn6(d){this.a=d},
bmQ:function bmQ(d,e){this.a=d
this.b=e},
bn7:function bn7(d){this.a=d},
bmP:function bmP(d,e){this.a=d
this.b=e},
bn8:function bn8(d){this.a=d},
bn4:function bn4(){},
bn5:function bn5(d){this.a=d},
bn9:function bn9(d){this.a=d},
bn2:function bn2(d){this.a=d},
bmT:function bmT(d){this.a=d},
bmU:function bmU(d){this.a=d},
bmV:function bmV(d){this.a=d},
bmW:function bmW(d){this.a=d},
bmX:function bmX(d,e){this.a=d
this.b=e},
bmS:function bmS(d,e){this.a=d
this.b=e},
bn3:function bn3(d){this.a=d},
bmM:function bmM(d){this.a=d},
bmN:function bmN(d){this.a=d},
bmO:function bmO(d){this.a=d},
bmR:function bmR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bn_:function bn_(d,e,f){this.a=d
this.b=e
this.c=f},
bn1:function bn1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bn0:function bn0(d,e){this.a=d
this.b=e},
bmZ:function bmZ(d){this.a=d},
bmY:function bmY(d,e){this.a=d
this.b=e},
dkL:function dkL(){},
dnV:function dnV(d,e,f){this.a=d
this.b=e
this.c=f},
dFD(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dFD(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbP(d),w=w.gR(w);w.q();){t=w.gC(w)
s=t.a
if(!v.U(e,s)||!A.dFD(t.b,v.h(e,s)))return!1}return!0}return J.z(d,e)},
dFE(d){var w
if(x.j.b(d))return C.dT(J.bC(d,A.ezB(),x.X))
if(x.f.b(d)){w=J.dj(d)
return C.dND(w.dM(w,new A.doo(),x.X))}return J.aI(d)},
lj:function lj(d){this.a=d},
ZB:function ZB(d,e){this.c=d
this.a=e},
doo:function doo(){},
b9j:function b9j(d){this.a=d},
bwY:function bwY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bx1:function bx1(d){this.a=d},
bx6:function bx6(d,e){this.a=d
this.b=e},
bx3:function bx3(d){this.a=d},
bx2:function bx2(d){this.a=d},
bx4:function bx4(){},
bx5:function bx5(d){this.a=d},
bwZ:function bwZ(d){this.a=d},
bx_:function bx_(d,e){this.a=d
this.b=e},
bx0:function bx0(d){this.a=d},
evc(d){var w
for(w=d.x,w=w.gbP(w),w=w.gR(w);w.q();)w.gC(w)
return C.I(x.N,x.dx)},
ezk(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.h1(d,C.W("\\[(\\d+)\\]",!0,!1,!1,!1),new A.dx0(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.aa(t,"~","~0")
r.push("/"+C.aa(s,"/","~1"))}}return D.c.hV(r)},
etR(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.I(w,w)
for(u=C.dBd(d,g,C.a0(d).c),u=new C.UZ(J.aj(u.a),u.b);u.q();){t=u.a
t=t.gC(t)
s=J.R(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.m(0,o,C.be(p?n:q))}w=C.I(w,w)
for(m=0;m<d.length;++m){l=J.x(d[m],"id")
if(typeof l=="string")w.m(0,l,"/components/"+m)}k=new A.drF(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.J)(g),++i)k.$2(g[i],null)},
eu5(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bD(f))return!0
w=C.ay(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.J)(d),++u){s=J.x(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.J)(d),++u)if(A.dTF(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.dc(w,w.r,w.$ti.c),t=v.$ti.c;v.q();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.aj(g.$1(r));p.q();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.dU1(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
dFA(d){return"["+J.bC(d,new A.doi(),x.N).a3(0,", ")+"]"},
dTF(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.R(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.x(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.lX(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.dFA(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.kK(i,m,v,a1))
return new A.lx(i,C.fI(l,x.v),v,m,n,a1,n)}for(l=J.aj(A.er_(d,e)),u=h==null,t=i==null;l.q();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.ezk(s.b)
o=A.dU1(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.lx)return o}return n},
dU1(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.R(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.lX(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.dFA(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.kK(j,s,w,k))
return new A.lx(j,C.fI(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.lX(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.dFA(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.kK(u,r,w,k))
return new A.lx(u,C.fI(q,x.v),w,r,t,k,t)}return t},
etT(d){var w,v,u,t=null,s=C.ay(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=J.x(d[v],"id")
if(typeof u!="string")continue
if(D.q.k(0,u)||!s.E(0,u))throw C.y(A.BD("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aD,t,t,t))}},
dWQ(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.N(d),v=C.dc(d,d.r,w.c),u=v.$ti.c;v.q();){t=v.d
if(t==null)t=u.a(t)
for(s=J.aj(e.$1(t));s.q();){r=s.gC(s)
if(r.a===t)throw C.y(A.BD("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aD,k,k,k))}}v=x.N
q=C.ay(v)
p=new A.dsn(50,C.ay(v),q,e,d)
o=C.G(d,w.c)
D.c.eL(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.J)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cz(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.J)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
dWo(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.BD("Missing root component: No component has id='"+w+"'",k,j,D.u,B.aD,k,k,k))
if(!f.b){t=C.G(d,C.N(d).c)
D.c.eL(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.J)(t),++r){q=t[r]
for(p=J.aj(e.$1(q));p.q();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.BD("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aD,k,k,k))}}}m=A.dWQ(d,e,v,k,w)
if(!f.a&&u){u=d.dd(m)
l=C.G(u,C.N(u).c)
D.c.eL(l)
if(l.length!==0)throw C.y(A.BD("Component '"+D.c.gP(l)+"' is not reachable from '"+w+"'",k,j,l,B.aD,k,k,k))}A.enh(d,e,v,1e4,w)},
enh(d,e,f,g,h){var w,v,u,t=new A.dk4(C.I(x.N,x.S),e,d,g)
if(f)for(w=C.dc(d,d.r,C.N(d).c),v=w.$ti.c;w.q();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
dWp(d){var w=A.ep7(d)
new A.drI(w).$4$inDataValue(d,null,0,!1)},
ep7(d){var w
A:{w=J.x(d,"version")
break A}if(typeof w!="string")return!1
w=A.aXX(w)
w=w==null?null:w.ag(0,B.bQ)>=0
return w===!0},
er_(d,e){var w=J.x(d,"component")
if(typeof w!="string")return B.aa6
return A.aot(d,e.h(0,w))},
dx0:function dx0(){},
drF:function drF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
drG:function drG(d){this.a=d},
drH:function drH(d){this.a=d},
doi:function doi(){},
dsn:function dsn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dk4:function dk4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
drI:function drI(d){this.a=d},
dGf(d){var w,v=d.gao4(),u=$.e3F()
C.fR(v)
w=u.a.get(v)
if(w==null){w=A.erZ(v)
u.m(0,v,w)
u=w}else u=w
return u},
erZ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.I(h,g)
for(w=d.a,w=w.gbP(w),w=w.gR(w),v=x.C,u=x.lH;w.q();){t=w.gC(w)
s=C.I(h,u)
for(r=J.dj(t.b),r=r.gR(r);r.q();){q=r.gC(r)
p=q.b
if(A.dEu(p))s.m(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.ay(h)
for(q=s.$ti.i("p1<1,2>"),p=new C.p1(s,s.r,s.e,q);p.q();){o=p.d
if(o.b instanceof A.vJ)r.E(0,o.a)}p=C.ay(h)
for(n=new C.p1(s,s.r,s.e,q);n.q();){o=n.d
if(!(o.b instanceof A.vJ))p.E(0,o.a)}n=C.I(h,v)
for(s=new C.p1(s,s.r,s.e,q);s.q();){o=s.d
m=o.b
if(m instanceof A.CK){l=m.a
q=o.a
k=C.ay(h)
for(j=l.gbP(l),j=j.gR(j);j.q();){i=j.gC(j)
if(A.dEu(i.b))k.E(0,i.a)}n.m(0,q,k)}}f.m(0,t,new A.tp(r,p,n))}return C.kd(f,h,g)},
dEu(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.vk
v=q
if(w){v=d.a
u=v
u=C.ho(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.CK
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.iI(r.gel(r),A.eu4())
break A}if(d instanceof A.vJ){u=!0
break A}u=q}return u},
aot(d,e){return new C.iW(A.eu2(d,e),x.gN)},
eu2(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$aot(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dj(w),r=r.gR(r),q=v.a,p=v.b
case 3:if(!r.q()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.vl(A.dnj(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dnj(d,e,f){return new C.iW(A.eqF(d,e,f),x.gN)},
eqF(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dnj(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.C6(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.R(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.vl(A.dnj(q.h(w,o),p+o+"]",u))
case 11:case 9:++o
t=8
break
case 10:t=1
break
case 7:t=x.f.b(w)?12:13
break
case 12:n=J.cY(w,x.N,x.X)
m=n.h(0,"componentId")
if(typeof m=="string"){q=typeof n.h(0,"path")=="string"
l=m}else{l=null
q=!1}t=q?14:15
break
case 14:t=16
return g.b=new A.C6(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gP(D.c.gP(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gbP(n),q=q.gR(q),p=v+"."
case 19:if(!q.q()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.vl(A.dnj(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
tp:function tp(d,e,f){this.a=d
this.b=e
this.c=f},
C6:function C6(d,e){this.a=d
this.b=e},
dx9(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.x(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.ca(e,w,v)
t=C.I(w,v)
s=J.x(e,p)
if(n.b(s))t.v(0,J.cY(s,w,v))
t.v(0,J.cY(o,w,v))
u.m(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.I(n,w)
q=x.G.a(new A.cqs(r,f,g,v,C.I(n,n)).a2V(d,new A.QN(r,"catalog")))
if(v.a===0)return q
u=C.ca(q,n,w)
w=C.I(n,w)
n=x.b.a(J.x(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.m(0,p,w)
return u},
aWT(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.ay(x.N):f
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.aWT(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cY(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.S(s,"#/")){r=D.b.S(s,"#/$defs/")
if(r&&B.Gj.k(0,D.c.gP(D.b.aK(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a1R(e,D.b.aK(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.ko("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cY(q,v,u)
p=C.cz(m,v)
p.E(0,s)
o=A.aWT(r,e,p)
if(!w.b(o))return t
w=C.ca(J.cY(o,v,u),v,u)
for(v=t.gbP(t),v=v.gR(v);v.q();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.m(0,r,A.aWT(u.b,e,m))}return w}w=C.I(v,u)
for(v=t.gbP(t),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,A.aWT(u.b,e,m))}return w},
a1R(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.S(e,"/"))return o
for(w=C.ce(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.b_(w,w.gD(0),v.i("b_<as.E>")),u=x.j,t=x.f,v=v.i("as.E"),s=d;w.q();){r=w.d
if(r==null)r=v.a(r)
r=C.aa(r,"~1","/")
q=C.aa(r,"~0","~")
if(t.b(s)){r=J.d0(s)
if(!r.U(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.bg(q,o)
if(p==null||p<0||p>=J.at(s))return o
s=J.x(s,p)}else return o}return s},
QN:function QN(d,e){this.a=d
this.b=e},
cqs:function cqs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dR1(d,e,f){return new A.Zl(d,!1,!1,e,f)},
Zl:function Zl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
ec8(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ag(0,B.bQ),u=(w?d.f:g).ag(0,B.bQ),t=A.aWG(u>=0?B.t7:B.bQ)
u=t
t=A.aWG(w?d.f:g)
w=t
return new A.Wm(d,w,f,v>=0,u,h.i("@<0>").ci(i).i("Wm<1,2>"))},
ecd(d,e,f){var w,v,u,t,s,r,q
for(w=J.d0(d),v=0;v<4;++v){u=B.ccQ[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.U(d,q)&&w.U(d,s)){u=C.n(q)
A.A3("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
eca(d,e,f){var w,v,u,t
for(w=J.dj(d),w=w.gR(w);w.q();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.aa(u,"~","~0")
A.dC6(v,f,"/"+C.aa(u,"/","~1"))}},
eci(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.R(d)
v=w.h(d,s)
if(v==null)w=w.U(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.x(d,s)
for(r=J.aj(J.il(x.F.a(r)));r.q();){u=r.gC(r)
if(typeof u!="string"||!A.wn(u,!1))throw C.y(A.cy("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aD,t,"/"+e+"/extensions/"+A.axl(C.n(u)),t))}}},
A3(d,e,f){var w=null
return C.aE(A.cy(f,w,"VALIDATION_FAILED",C.a([A.Li(e,f,d,w)],x.w),w,d,w))},
dC6(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.R(d),v=f+"/",u=0;u<w.gD(d);++u)A.dC6(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.R(d)
t=w.h(d,"@call")
if(typeof t=="string")A.ecb(d,t,e,f)
for(w=w.gbP(d),w=w.gR(w),v=f+"/";w.q();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.aa(r,"~","~0")
q=v+C.aa(r,"/","~1")}else q=f
A.dC6(s.b,e,q)}},
ecb(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.R(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cy(r+" has non-object 'args'.",u,t,B.aD,u,A.Wn(g,"/args"),u))
if(D.b.S(e,"@")){A.ecc(d,e,w,r,g)
return}if(!A.wn(e,!1))throw C.y(A.cy(r+" does not name a valid UAX #31 identifier.",u,t,B.aD,u,A.Wn(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cy(r+" has a non-string 'catalogId'.",u,t,B.aD,u,A.Wn(g,"/catalogId"),u))
if(x.f.b(w))A.ec9(w,r,g)},
ec9(d,e,f){var w,v
for(w=J.aj(J.il(d));w.q();){v=w.gC(w)
if(typeof v!="string"||!A.wn(v,!1))throw C.y(A.cy(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aD,null,A.Wn(f,"/args/"+A.axl(C.n(v))),null))}},
ecc(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cy(g+y.u,u,t,B.aD,u,A.Wn(h,""),u))
if(J.eB(d,"catalogId"))throw C.y(A.cy(g+y.N,u,t,B.aD,u,A.Wn(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.aj(J.il(f));w.q();){v=w.gC(w)
if(!J.z(v,"offset"))throw C.y(A.cy(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aD,u,A.Wn(h,"/args/"+A.axl(C.n(v))),u))}},
Wn(d,e){return d.length===0?null:d+e},
ecg(d,e){var w,v,u=A.dR2(d),t=e+new C.a8(u,new A.boO(),C.N(u).i("a8<aU.E,c>")).hV(0)
if(A.aD0(d)===B.HH){u=$.e0o()
w=C.bm(J.x(d,"details"))
v=u.bD(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.aa(u,"~","~0")
return t+"/"+C.aa(u,"/","~1")}}return t.length===0?"/":t},
dNS(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.cT(d),v=w.gR(d);v.q();){u=v.gC(v)
t=A.aD0(u)
if(!(t===B.HJ||t===B.HI||t===B.Tq))q.push(u)}for(w=w.gR(d);w.q();){v=w.gC(w)
u=A.aD0(v)
if(u===B.HJ||u===B.HI||u===B.Tq)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.J)(q),++s){r=q[s]
u=A.ecg(r,e)
t=A.aD0(r)===B.HH?"missing_field":"invalid_value"
w.push(new A.kK(u,t,A.aD1(r),null))}return w},
dNT(d,e,f){var w,v,u,t,s,r,q,p=J.R(d)
if(p.gae(d))return
w=A.dNS(d,f)
v=x.N
u=C.ay(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.J)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gd2(0)
else q=f.length===0?"/":f
throw C.y(A.cy(e+": "+p.dM(d,new A.boR(),v).a3(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
axl(d){var w=C.aa(d,"~","~0")
return C.aa(w,"/","~1")},
ecf(d){var w=x.N,v=C.ay(w),u=J.x(d,"$defs")
A:{if(x.f.b(u)){w=J.cY(u,w,x.X)
break A}w=B.mp
break A}new A.boN(C.ay(x.X),v,w).$1(d)
return v},
ecl(d,e,f){var w,v,u,t,s=x.N,r=C.ay(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=e[v]
if(!f.U(0,u))r.E(0,u)}t=J.x(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.ca(J.cY(t,s,w),s,w)
break A}w=C.I(s,x.X)
break A}r=new A.boS(C.ay(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.ca(r,s,x.X)
s.m(0,"$defs",w)
return s},
ece(d){var w,v,u,t="unevaluatedProperties"
if(!J.z(J.x(d,"type"),"object"))return d
w=C.ca(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.m(0,t,u==null?!1:u)
return w},
eck(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.R(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.ca(w.mo(d,u,t),u,t)
u=[]
for(w=J.aj(v);w.q();){s=w.gC(w)
r=A.ech(s,e)
r=A.ecj(r==null?s:r)
u.push(r==null?s:r)}t.m(0,"oneOf",u)
return t},
ecj(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.R(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.x(v,"args")))return null
s=x.N
u=x.X
w=C.ca(w.mo(d,s,u),s,u)
u=C.ca(J.cY(v,s,u),s,u)
u.m(0,"args",C.a4(["type","object"],s,s))
w.m(0,t,u)
return w},
ech(d,e){var w
if(!x.f.b(d)||J.at(d)!==1)return null
w=J.x(d,"$ref")
if(typeof w!="string"||!D.b.S(w,"#/"))return null
return A.a1R(e,D.b.aK(w,1))},
axk(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.I(x.N,x.X)
for(v=J.d0(d),u=v.gbP(d),u=u.gR(u);u.q();){t=u.gC(u)
s=t.a
if(!(J.z(s,r)&&J.z(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.m(0,C.n(s),A.axk(t.b))}if(J.z(v.h(d,"format"),"uri")&&!v.U(d,r))w.m(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.axk(v.gC(v)))
break A}w=d
break A}return w},
boP(d){var w,v,u
A:{if(x.f.b(d)){w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,C.n(u.a),A.boP(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(A.boP(v.gC(v)))
break A}w=d
break A}return w},
Wm:function Wm(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
boM:function boM(){},
boO:function boO(){},
boR:function boR(){},
boN:function boN(d,e,f){this.a=d
this.b=e
this.c=f},
boS:function boS(d,e,f){this.a=d
this.b=e
this.c=f},
boQ:function boQ(d){this.a=d},
a2x:function a2x(d,e){this.c=d
this.a=e},
aDu:function aDu(){var _=this
_.e=_.d=$
_.c=_.a=null},
bPw:function bPw(d){this.a=d},
aP7:function aP7(d,e){this.c=d
this.a=e},
aTH:function aTH(){},
esk(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.j
break
case"end":w=D.dQ
break
default:w=D.aC
break}return w},
dXa(d,e){var w=J.R(e),v=A.Mb(w.h(e,"justify"))
v=A.e8A(B.c6A,x.b7).h(0,v)
if(v==null)v=D.d
return new A.af4(d,v,A.esk(A.Mb(w.h(e,"align"))),A.e6S(e,"children"),null)},
eqk(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dFo.k(0,A.Mb(J.x(e,"variant")))
break A}w=!1
break A}return w},
err(d){var w,v,u
if(d.f!==B.nu)return B.dpA
w=d.r.cg()
v=A.e6R(J.x(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.l.ab(Math.min(v,1e4)*100)):0
return new C.V(u,A.eqk(d.c,w))},
af4:function af4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aIh:function aIh(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
c2O:function c2O(d){this.a=d},
c2Q:function c2Q(){},
c2P:function c2P(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c2R:function c2R(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aTW:function aTW(){},
eBy(d,e,f){var w,v,u,t,s,r,q=A.eq2(C.h1(A.eob(d),$.e2N(),new A.dy3(),null),e)
for(w=$.e2m(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.h1(q,r,new A.dy4(u),null)}return A.ers(q,f)},
eq2(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.e36()
t=C.h9(v,u,"",0)
s=$.e2h().bD(t)
if(s instanceof C.Rq){v=s.b
r=A.es3(D.b.aK(t,v.index+v[0].length))
q=v[1].length
t=e?C.f8(57360+q)+r+C.f8(57360):r}else if(e){v=$.e2M()
t=C.dHj(t,v,new A.dmY(),0)}o[w]=t}if(!e)return D.c.a3(o,"\n")
p=D.c.mw(o,new A.dmZ())
if(p<0)return""
return D.c.a3(D.c.dN(o,p,D.c.aR0(o,new A.dn_())+1),"\n")},
es3(d){var w,v=D.b.L5(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.u(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.u(D.b.Y(v,0,t)):D.b.u(v)},
ers(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.er("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dnT(j,k,new A.dnU(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.f8(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.f8(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.dNL)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.f8(t)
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
d=p}return C.bu(m,m,m,m,m,m,m,m,m,m,d==null?C.be(d):d)}return v===0?B.dNO:C.bu(k,m,m,m,m,m,m,m,m,m,m)},
aVX(d,e){return new C.V(C.f8(d),C.f8(e))},
eoX(d){return C.h1(d,$.e35(),new A.dlV(),null)},
eob(d){return C.h1(d,$.e2U(),new A.dkM(),null)},
dy3:function dy3(){},
dy4:function dy4(d){this.a=d},
dmY:function dmY(){},
dmZ:function dmZ(){},
dn_:function dn_(){},
dnU:function dnU(d,e){this.a=d
this.b=e},
dnT:function dnT(d,e,f){this.a=d
this.b=e
this.c=f},
dlV:function dlV(){},
dkM:function dkM(){},
et5(d,e,f,g){var w,v,u,t,s=null,r=J.R(f),q=A.Mb(r.h(f,"text"))
if(q==null)q=""
w=new A.dqu(C.aC(d).ok)
v=new A.dqt()
u=w.$1(A.Mb(r.h(f,"variant")))
r=u==null
if(r)d.X(x.bI)
t=A.eBy(q,r,new A.dqs(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eK(t,s,s,s,v.$1(u),s)
return r},
dqu:function dqu(d){this.a=d},
dqt:function dqt(){},
dqs:function dqs(d,e){this.a=d
this.b=e},
TO:function TO(d,e,f){this.f=d
this.b=e
this.a=f},
a7X:function a7X(d){this.a=d},
jy:function jy(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
apq:function apq(d,e){this.a=d
this.b=e},
dLI(d){var w=d.X(x.oP)
return w==null?null:w.f},
a5B:function a5B(d,e,f){this.f=d
this.b=e
this.a=f},
dBY(d,e,f){return new A.NT(d,f,e,new A.a7X(d.a))},
dWf(d,e,f){A.dLI(d)
return null},
emT(d,e,f){if(e.f===B.nu)return A.dBY(e,null,f)
A.dWf(d,e,f)
return null},
eBb(d,e,f){return null},
emV(d,e){var w,v,u,t=null,s=e.r.cg(),r=d.X(x.lY),q=A.dVa(e,s,r==null?t:r.f),p=A.dFm(e,q,"label"),o=A.dFm(e,q,"description"),n=A.dFm(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.eqW(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.fb(w,C.bB(t,t,t,new C.hI(new A.TO(new A.djw(e),new A.adP(e,s,t),t),new A.Hm(e.e)),v,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.aa,t),t)},
eph(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.dG_(u,"1.0")
return w>=0}return!1},
dVa(d,e,f){var w=J.R(e),v=w.h(e,"@accessibility")
if(v instanceof A.lj)v=v.a
if(v!=null)return v
if(A.eph(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.lj?w.a:w},
dVe(d,e){var w=e instanceof A.lj?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.QH(w,0)
return w},
dFm(d,e,f){var w
if(!x.f.b(e))return null
w=A.Mb(A.dVe(d,J.x(e,f)))
return w==null||w.length===0?null:w},
eqW(d,e,f){var w
if(!x.f.b(e))return!1
w=A.e6Q(A.dVe(d,J.x(e,f)))
return w===!0},
NT:function NT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aL6:function aL6(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cev:function cev(d){this.a=d},
ceu:function ceu(d){this.a=d},
djw:function djw(d){this.a=d},
adP:function adP(d,e,f){this.c=d
this.d=e
this.a=f},
aFx:function aFx(){this.c=this.a=this.d=null},
bUr:function bUr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bUq:function bUq(d){this.a=d},
aTN:function aTN(){},
aU7:function aU7(){},
duN(d,e,f){var w,v={}
v.a=!1
w=d.kZ(0,new A.duO(v,e,f))
v.a=!0
return w},
duO:function duO(d,e,f){this.a=d
this.b=e
this.c=f},
OZ:function OZ(){},
bCf:function bCf(d){this.a=d},
bCe:function bCe(){},
bCg:function bCg(){},
ab8:function ab8(d,e,f){this.f=d
this.b=e
this.a=f},
e7r(d,e){return new A.oS(d,e)},
dL1(d){var w,v,u,t,s,r,q=null,p=$.e_g().bD(d)
if(p==null)throw C.y(C.ey(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.eiF(w,q)
if(s==null)C.aE(C.ey("Could not parse BigInt",w,q))
r=t==null?0:-C.ff(t,q,q)
return new A.oS(s,r+u.length)},
dAs(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.V(d,new A.oS(e.a.aS(0,$.dz4().aSj(v-u)),v))
break A}if(v<u){w=new C.V(new A.oS(d.a.aS(0,$.dz4().aSj(u-v)),u),e)
break A}w=new C.V(d,e)
break A}return w},
oS:function oS(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
b63:function b63(d){this.a=d},
dLv(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
dAL(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
e8n(d,e){if(d.charCodeAt(0)<128){if(A.dAL(d)||d==="-"){$.Mx=B.GK
return!0}if(A.dLv(d)){$.Mx=B.Rv
return!0}return!1}$.Mx=B.GK
return!0},
e8o(d,e){if(d.charCodeAt(0)<128){if(A.dAL(d)){$.Mx=B.GK
return!0}if(A.dLv(d)){$.Mx=B.Rv
return!0}$.Mx=B.as4
return!1}$.Mx=B.GK
return!0},
dLw(d,e){var w,v,u=$.hF,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.dAL(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.fu("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.hF+1
$.hF=s}return $.hF>u},
dLy(d,e){var w,v,u=$.hF
if(!A.e8o(d[u],!0))return!1
w=$.hF=$.hF+1
v=d.length
for(;;){if(!(w<v&&A.e8n(d[w],!0)))break
w=$.hF+1
$.hF=w}w=$.hF
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
e8p(d,e,f){var w,v
if(!A.dLy(d,!0))return!1
w=$.hF
v=d.length
if(w<v&&d[w]==="."){do{++w
$.hF=w
if(w===v)return!1
if(!A.dLy(d,!0))return!1
w=$.hF}while(w<v&&d[w]===".")}else return!1
if($.Mx===B.Rv)return!1
return!0},
e8r(d,e){var w,v,u,t=$.hF=$.hF+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.hF=t}if(t>=w||d[t]!=='"')return!1
$.hF=t+1
return!0},
dLx(d){var w,v,u,t,s,r=d.length,q=0
for(;;){w=$.hF
if(!(w<r&&q<4))break
v=w
u=0
for(;;){t=v<r
if(t){s=d[v]
s=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57}else s=!1
if(!s)break
u=u*10+(d[v].charCodeAt(0)-48);++v
$.hF=v}if(v===w||v-w>3||u>255)return!1;++q
if(q<4&&t&&d[v]===".")$.hF=v+1}return q===4},
e8q(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.hF,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.hF=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.hF=t
if(!A.dLx(d))return!1
return v?u<6:u===6}if(s-t>4)return!1
if(d[s]!==":")break
t=s
for(;;){if(!(t<w&&d[t]===":"))break;++t
$.hF=t}p=t-s
if(p>2)return!1
if(p===2){if(v)return!1
u+=2
v=!0}else ++u}if(u<2)return!1
return v?u<7:u===7},
dAM(d,e,f){var w,v,u,t
$.hF=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.e8r(d,!0)||$.hF>=w)return!1}else{if(!A.dLw(d,!0)||$.hF>=w)return!1
while(v=$.hF,d[v]==="."){++v
$.hF=v
if(v>=w)return!1
if(!A.dLw(d,!0))return!1
if($.hF>=w)return!1}}v=$.hF
u=v+1
t=!0
if(u<w)if(v<=64){$.hF=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.e8p(d,!1,!0))return!1
return $.hF===w}v=$.hF=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.aK(d,v-1).toLowerCase(),"ipv6:")){$.hF=v+5
if(!A.e8q(d))return!1}else if(!A.dLx(d))return!1
v=$.hF
if(v<w){u=$.hF=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
ab5:function ab5(d,e){this.a=d
this.b=e},
e70(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
if(!n.b(d))return o
w=C.a([],x.oW)
v=J.R(d)
u=v.h(d,"falas")
if(x.j.b(u))for(t=J.aj(u);t.q();){s=t.gC(t)
if(n.b(s)){r=J.x(s,"texto")
r=D.b.u(C.n(r==null?"":r)).length!==0}else r=!1
if(r){r=J.R(s)
q=r.h(s,"quem")
q=C.n(q==null?"professor":q)
p=C.n(r.h(s,"texto"))
r=C.cc(r.h(s,"em"))
r=r==null?o:D.l.a9(r)
w.push(new F.kt(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.cc(v.h(d,"atualizadaEm"))
v=v==null?o:D.l.a9(v)
return new A.r3(n,t,w,v==null?0:v)},
exN(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
dw8(){var w=0,v=C.l(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dw8=C.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.bb().b
f===$&&C.f()
r=f
q=r.gaL().e.a
if(q==null)throw C.y(B.doE)
t=4
f=r.ax
f===$&&C.f()
j=x.N
i=C.a4(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.jK("me-explique-token",C.a4(["acao","token"],j,j),i).aJ(0,D.lX),$async$dw8)
case 7:p=a0
o=F.dQK(p.a)
if(!A.eBt(o.c))throw C.y(B.doF)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a1(e)
if(f instanceof C.tF){n=f
m=C.an(e)
l=n.b
if(x.f.b(l)){f=J.x(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bs6(A.exN(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dw8,v)},
dQd(d,e,f,g){return new A.Jr(g,f,e,d,null)},
r3:function r3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jr:function Jr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
akW:function akW(d,e,f,g,h,i,j){var _=this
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
d8Z:function d8Z(d){this.a=d},
d8E:function d8E(d,e,f){this.a=d
this.b=e
this.c=f},
d80:function d80(){},
d81:function d81(d,e){this.a=d
this.b=e},
d8z:function d8z(){},
d8A:function d8A(d){this.a=d},
d8B:function d8B(){},
d8C:function d8C(){},
d8y:function d8y(d){this.a=d},
d7r:function d7r(d,e){this.a=d
this.b=e},
d89:function d89(d,e){this.a=d
this.b=e},
d88:function d88(d){this.a=d},
d8a:function d8a(){},
d8w:function d8w(d,e){this.a=d
this.b=e},
d8x:function d8x(d,e){this.a=d
this.b=e},
d8v:function d8v(d,e){this.a=d
this.b=e},
d8u:function d8u(d,e,f){this.a=d
this.b=e
this.c=f},
d7x:function d7x(){},
d7w:function d7w(d){this.a=d},
d7v:function d7v(d){this.a=d},
d8i:function d8i(d){this.a=d},
d8h:function d8h(d){this.a=d},
d84:function d84(d){this.a=d},
d7G:function d7G(d,e){this.a=d
this.b=e},
d86:function d86(d,e){this.a=d
this.b=e},
d87:function d87(d){this.a=d},
d7y:function d7y(){},
d7z:function d7z(d){this.a=d},
d7A:function d7A(d){this.a=d},
d7B:function d7B(d,e){this.a=d
this.b=e},
d7C:function d7C(d,e){this.a=d
this.b=e},
d8U:function d8U(d,e){this.a=d
this.b=e},
d8V:function d8V(d){this.a=d},
d85:function d85(d){this.a=d},
d8D:function d8D(d){this.a=d},
d8l:function d8l(d,e){this.a=d
this.b=e},
d8m:function d8m(d,e){this.a=d
this.b=e},
d8n:function d8n(d){this.a=d},
d8p:function d8p(d){this.a=d},
d8j:function d8j(d,e){this.a=d
this.b=e},
d8q:function d8q(d){this.a=d},
d8o:function d8o(d){this.a=d},
d8k:function d8k(d,e){this.a=d
this.b=e},
d8r:function d8r(d){this.a=d},
d8s:function d8s(d,e,f){this.a=d
this.b=e
this.c=f},
d8t:function d8t(d){this.a=d},
d8g:function d8g(d){this.a=d},
d7D:function d7D(d){this.a=d},
d7E:function d7E(d,e){this.a=d
this.b=e},
d7u:function d7u(d){this.a=d},
d7s:function d7s(d,e){this.a=d
this.b=e},
d7t:function d7t(d){this.a=d},
d7F:function d7F(d){this.a=d},
d8Y:function d8Y(d){this.a=d},
d8X:function d8X(d){this.a=d},
d8W:function d8W(d){this.a=d},
d8J:function d8J(){},
d8K:function d8K(d,e){this.a=d
this.b=e},
d8L:function d8L(d){this.a=d},
d8N:function d8N(){},
d8M:function d8M(d){this.a=d},
d8O:function d8O(d){this.a=d},
d8e:function d8e(d,e){this.a=d
this.b=e},
d8c:function d8c(d){this.a=d},
d8d:function d8d(d,e){this.a=d
this.b=e},
d8b:function d8b(){},
d8f:function d8f(){},
d8Q:function d8Q(d,e){this.a=d
this.b=e},
d8R:function d8R(){},
d8S:function d8S(){},
d8T:function d8T(d){this.a=d},
d8P:function d8P(d){this.a=d},
d7U:function d7U(d){this.a=d},
d7V:function d7V(d){this.a=d},
d7W:function d7W(d,e){this.a=d
this.b=e},
d7X:function d7X(d){this.a=d},
d7T:function d7T(d){this.a=d},
d7Y:function d7Y(d){this.a=d},
d7Z:function d7Z(d){this.a=d},
d7R:function d7R(d){this.a=d},
d7S:function d7S(d){this.a=d},
d8_:function d8_(d){this.a=d},
d83:function d83(d){this.a=d},
d82:function d82(d){this.a=d},
d7K:function d7K(d){this.a=d},
d7L:function d7L(d){this.a=d},
d7J:function d7J(d){this.a=d},
d7M:function d7M(d){this.a=d},
d7N:function d7N(d){this.a=d},
d7O:function d7O(d){this.a=d},
d7I:function d7I(d){this.a=d},
d7Q:function d7Q(){},
d7P:function d7P(d,e){this.a=d
this.b=e},
d7H:function d7H(d,e,f){this.a=d
this.b=e
this.c=f},
d8G:function d8G(d){this.a=d},
d8F:function d8F(d,e){this.a=d
this.b=e},
d8H:function d8H(d){this.a=d},
d8I:function d8I(d){this.a=d},
ad0:function ad0(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a0m:function a0m(d,e){this.c=d
this.a=e},
aML:function aML(d,e){var _=this
_.d=$
_.ce$=d
_.au$=e
_.c=_.a=null},
a09:function a09(d,e){this.c=d
this.a=e},
aLg:function aLg(d,e){var _=this
_.d=$
_.ce$=d
_.au$=e
_.c=_.a=null},
ceK:function ceK(d,e){this.a=d
this.b=e},
RL:function RL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aPK:function aPK(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
ctq:function ctq(d){this.a=d},
ctr:function ctr(d,e){this.a=d
this.b=e},
ctt:function ctt(d){this.a=d},
cts:function cts(d){this.a=d},
cty:function cty(d){this.a=d},
ctz:function ctz(d){this.a=d},
ctx:function ctx(){},
ctA:function ctA(d,e){this.a=d
this.b=e},
ctw:function ctw(d,e){this.a=d
this.b=e},
ctB:function ctB(d){this.a=d},
ctv:function ctv(){},
ctC:function ctC(d,e){this.a=d
this.b=e},
ctu:function ctu(d,e){this.a=d
this.b=e},
ctD:function ctD(d,e){this.a=d
this.b=e},
a_z:function a_z(d,e){this.c=d
this.a=e},
c7Y:function c7Y(){},
c7Z:function c7Z(d){this.a=d},
c80:function c80(){},
c8_:function c8_(d){this.a=d},
c81:function c81(d,e){this.a=d
this.b=e},
c82:function c82(d,e){this.a=d
this.b=e},
c83:function c83(d,e){this.a=d
this.b=e},
an4:function an4(){},
and:function and(){},
aUR:function aUR(){},
dF6(d,e){var w=C.W("\\s+",!0,!1,!1,!1),v=D.b.u(C.aa(d,w," "))
if(v.length<=e)return v
return D.b.u(D.b.Y(v,0,e-1))+"\u2026"},
exO(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.dF6(D.b.u(a2).length===0?"Tema do Professor":a2,90),g=A.dF6(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.dvf(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a4(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.be(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a4(["id",o,"component","Card","child",k],v,u),C.a4(["id",k,"component","Column","children",l],v,u),C.a4(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a4(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a4(["id",o+"Botao","component","Button","child",n,"action",C.a4(["event",C.a4(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a4(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a4(["version","1.0","createSurface",C.a4(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a4(["version","1.0","updateComponents",C.a4(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
esZ(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
aWC(d){var w=0,v=C.l(x.S),u,t,s,r,q
var $async$aWC=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bk(),$async$aWC)
case 3:s=f
r=Date.now()
q=A.dTZ(new C.aQ(r,0,!1))
r=s.a
t=J.R(r)
if(C.bm(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.et(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aWC,v)},
a25(){var w=0,v=C.l(x.H),u,t,s,r
var $async$a25=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bk(),$async$a25)
case 2:u=e
t=Date.now()
s=A.dTZ(new C.aQ(t,0,!1))
w=3
return C.b(A.aWC(null),$async$a25)
case 3:r=e
w=4
return C.b(u.aQ("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a25)
case 4:w=5
return C.b(u.aQ("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a25)
case 5:return C.j(null,v)}})
return C.k($async$a25,v)},
dTZ(d){return""+C.dd(d)+"-"+D.b.aR(D.m.n(C.da(d)),2,"0")+"-"+D.b.aR(D.m.n(C.ea(d)),2,"0")},
esa(d,e,f){var w=null
return C.d6(D.R,w,new A.dp0(f,e),w,d,!0,!0,!0,w,w,!1,!1,x.H)},
dvf:function dvf(){},
a8c:function a8c(d,e,f){this.c=d
this.d=e
this.a=f},
ahg:function ahg(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
ciK:function ciK(d){this.a=d},
ciJ:function ciJ(d,e){this.a=d
this.b=e},
ciH:function ciH(d){this.a=d},
ciL:function ciL(d){this.a=d},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciG:function ciG(d){this.a=d},
ciw:function ciw(d,e){this.a=d
this.b=e},
civ:function civ(d,e){this.a=d
this.b=e},
ciz:function ciz(d,e){this.a=d
this.b=e},
ciA:function ciA(d,e,f){this.a=d
this.b=e
this.c=f},
cix:function cix(d){this.a=d},
ciy:function ciy(d){this.a=d},
ciB:function ciB(d){this.a=d},
ciC:function ciC(d,e,f){this.a=d
this.b=e
this.c=f},
ciD:function ciD(d,e){this.a=d
this.b=e},
ciE:function ciE(d){this.a=d},
ciF:function ciF(d){this.a=d},
dp0:function dp0(d,e){this.a=d
this.b=e},
dqL(d,e){return A.etj(d,e)},
etj(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dqL=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.bb().b
m===$&&C.f()
w=7
return C.b(m.a1(k).aI(0,"*").bR(400).aJ(0,D.eo),$async$dqL)
case 7:r=g
k=C.W("[^0-9]",!0,!1,!1,!1)
q=C.aa(e,k,"")
for(k=J.aj(r);k.q();){p=k.gC(k)
m=J.x(p,"numero")
if(m==null)m=J.x(p,"artigo")
if(m==null)m=J.x(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.W("[^0-9]",!0,!1,!1,!1)
if(C.aa(o,m,"")!==q)continue
m=J.x(p,"caput")
if(m==null)m=J.x(p,"texto")
if(m==null)m=J.x(p,"conteudo")
n=D.b.u(C.n(m==null?"":m))
if(J.at(n)!==0&&!J.z(n,"null")){u=n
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
return C.k($async$dqL,v)},
dY0(d){var w=new C.a8(d,new A.dvI(new A.dvJ()),C.a0(d).i("a8<1,c>")).a3(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aQ(Date.now(),0,!1).iv().n(0)+"\n\n"+w+"\n"},
eyw(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aQ(Date.now(),0,!1),a4=new A.dws(),a5=new A.dwv(a4),a6=new A.dwz(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.dwx(a2,a8)
v=new A.dww(a2,a8,new A.dwt())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.ea(a3)))+"/"+C.n(a4.$1(C.da(a3)))+"/"+C.dd(a3)+", "+C.n(a4.$1(C.jS(a3)))+":"+C.n(a4.$1(C.lK(a3))),120,10)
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
k=new A.dwy(l)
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
k.$1("<< /Length "+D.fd.bL(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.B4($.wr())
e=new A.dwu(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.J)(d),++s)e.$1(D.b.aR(D.m.n(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aTt()},
aAa:function aAa(d,e,f){this.a=d
this.b=e
this.c=f},
dvJ:function dvJ(){},
dvI:function dvI(d){this.a=d},
dws:function dws(){},
dwv:function dwv(d){this.a=d},
dwt:function dwt(){},
dwz:function dwz(){},
dwx:function dwx(d,e){this.a=d
this.b=e},
dww:function dww(d,e,f){this.a=d
this.b=e
this.c=f},
dwy:function dwy(d){this.a=d},
dwu:function dwu(d){this.a=d},
ehW(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.awA
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.f_g
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.f_j
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.f_h
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.f_i
break
default:w=B.awA
break}return w},
e5z(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.Uy
break
case"SAFETY":w=B.aE1
break
case"BLOCKLIST":w=B.aDZ
break
case"PROHIBITED_CONTENT":w=B.aE2
break
case"IMAGE_SAFETY":w=B.aE_
break
case"OTHER":w=B.aE0
break
default:w=B.Uy
break}return w},
e91(d){var w
switch(d){case"UNSPECIFIED":w=B.Mm
break
case"STOP":w=B.b6Y
break
case"MAX_TOKENS":w=B.b6U
break
case"SAFETY":w=B.a06
break
case"RECITATION":w=B.a05
break
case"OTHER":w=B.b6W
break
case"MALFORMED_FUNCTION_CALL":w=B.b6Z
break
case"BLOCKLIST":w=B.b6O
break
case"PROHIBITED_CONTENT":w=B.b73
break
case"SPII":w=B.b6X
break
case"IMAGE_SAFETY":w=B.b6R
break
case"IMAGE_PROHIBITED_CONTENT":w=B.b7_
break
case"IMAGE_OTHER":w=B.b6Q
break
case"NO_IMAGE":w=B.b6V
break
case"IMAGE_RECITATION":w=B.b71
break
case"LANGUAGE":w=B.b6T
break
case"UNEXPECTED_TOOL_CALL":w=B.b6S
break
case"TOO_MANY_TOOL_CALLS":w=B.b6P
break
case"MISSING_THOUGHT_SIGNATURE":w=B.b72
break
case"MALFORMED_RESPONSE":w=B.b70
break
case"UNKNOWN":w=B.Mm
break
default:w=B.Mm
break}return w},
e6X(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.Yi
break
case"TEXT":w=B.aXQ
break
case"IMAGE":w=B.aXP
break
case"VIDEO":w=B.aXR
break
case"AUDIO":w=B.aXN
break
case"DOCUMENT":w=B.aXO
break
default:w=B.Yi
break}return w},
eb4(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.d1o
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.d1p
break
case"MEDIA_RESOLUTION_HIGH":w=B.d1n
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.d1q
break
default:w=B.d1m
break}return w},
eyt(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.kG("UsageMetadata",a7))
A:{w=J.R(a7)
v=w.h(a7,h)
if(v==null)w.U(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.U(a7,g)
else t=!0
if(t)t=C.ls(u)
else t=!1
if(!t){s=w.h(a7,f)
if(s==null)w.U(a7,f)}break B}C:{r=w.h(a7,e)
if(r==null)w.U(a7,e)
break C}D:{q=w.h(a7,d)
if(q==null)w.U(a7,d)
break D}E:{p=w.h(a7,a0)
if(p==null)w.U(a7,a0)
break E}F:{o=w.h(a7,a1)
if(o==null)t=w.U(a7,a1)
else t=!0
if(t)t=x.j.b(o)
else t=!1
if(t){t=J.bC(o,A.dpr(),x.D)
C.G(t,t.$ti.i("as.E"))
break F}break F}G:{n=w.h(a7,a2)
if(n==null)t=w.U(a7,a2)
else t=!0
m=null
if(t){t=x.j.b(n)
if(t)m=n}else t=!1
if(!t){l=w.h(a7,a3)
if(l==null)t=w.U(a7,a3)
else t=!0
if(t){t=x.j.b(l)
if(t)m=l}else t=!1}else t=!0
if(t){t=J.bC(m,A.dpr(),x.D)
C.G(t,t.$ti.i("as.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.U(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bC(k,A.dpr(),x.D)
C.G(t,t.$ti.i("as.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.U(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.U(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bC(i,A.dpr(),x.D)
C.G(w,w.$ti.i("as.E"))
break J}break J}return new A.bO4()},
eqw(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.kG("ModalityTokenCount",d))
w=J.R(d)
A.e6X(w.h(d,"modality"))
if(w.U(d,v)){C.e5(w.h(d,v))
return new A.NN()}else return new A.NN()},
eyn(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.R(d)
t=u.h(d,r)
if(t==null)u=u.U(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.x(d,r)
v=J.bC(x.W.a(v),A.dVZ(),x.hm)
C.G(v,v.$ti.i("as.E"))
v=new A.ara()
break A}v=!1
if(w){u=J.R(d)
s=u.h(d,q)
if(s==null)u=u.U(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.x(d,q)
v=J.bC(x.W.a(v),A.dVZ(),x.hm)
C.G(v,v.$ti.i("as.E"))
v=new A.ara()
break A}v=C.aE(A.kG("CitationMetadata",d))}return v},
eqp(d){var w,v
if(!x.f.b(d))throw C.y(A.kG("CitationSource",d))
w=J.R(d)
v=C.bm(w.h(d,"uri"))
C.et(w.h(d,"startIndex"))
C.et(w.h(d,"endIndex"))
if(v!=null)C.d4(v,0,null)
C.bm(w.h(d,"license"))
return new A.TR()},
eyq(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.kG("GroundingMetadata",d))
A:{w=J.R(d)
v=w.h(d,q)
if(v==null)u=w.U(d,q)
else u=!0
if(u){if(!l.b(v))C.aE(A.kG(p,v))
if(C.bm(J.x(v,"renderedContent"))==null)C.aE(A.kG(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.U(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bC(t,A.esp(),x.kh)
C.G(l,l.$ti.i("as.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.U(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.G(new C.e_(J.bC(s,A.esq(),x.dN),l),l.i("M.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.U(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fO(r,x.N)
C.G(l,l.$ti.i("M.E"))
break D}break D}return new A.beb()},
eqr(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.kG("GroundingChunk",d))
w=J.R(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.aE(A.kG("WebGroundingChunk",v))
u=J.R(v)
C.bm(u.h(v,"uri"))
C.bm(u.h(v,"title"))
C.bm(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.aE(A.kG("GoogleMapsGroundingChunk",w))
t=J.R(w)
C.bm(t.h(w,"uri"))
C.bm(t.h(w,"title"))
C.bm(t.h(w,"placeId"))}return new A.Va()},
eqs(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.kG("GroundingSupport",d))
A:{w=J.R(d)
v=w.h(d,"segment")
if(v==null)u=w.U(d,"segment")
else u=!0
if(u){if(!t.b(v))C.aE(A.kG("Segment",v))
t=J.R(v)
C.et(t.h(v,"partIndex"))
C.et(t.h(v,"startIndex"))
C.et(t.h(v,"endIndex"))
C.bm(t.h(v,"text"))
t=new A.byQ()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dp(t,x.S)
return new A.N5()},
eqA(d){var w,v
if(!x.f.b(d))throw C.y(A.kG("UrlMetadata",d))
w=J.R(d)
v=C.bm(w.h(d,"retrievedUrl"))
if(v!=null)C.d4(v,0,null)
A.ehW(w.h(d,"urlRetrievalStatus"))
return new A.Zk()},
eys(d){var w
if(!x.f.b(d))throw C.y(A.kG("UrlContextMetadata",d))
w=x.A.a(J.x(d,"urlMetadata"))
if(w==null)w=[]
w=J.bC(w,A.esr(),x.j2)
C.G(w,w.$ti.i("as.E"))
return new A.bO_()},
e6D(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.Wg
break
case"PYTHON":w=B.aPe
break
default:w=B.Wg
break}return w},
ec1(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.akH
break
case"OUTCOME_OK":w=B.da5
break
case"OUTCOME_FAILED":w=B.da4
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.da3
break
default:w=B.akH
break}return w},
V5:function V5(d,e){this.a=d
this.b=e},
bcx:function bcx(){},
bcy:function bcy(){},
bcz:function bcz(){},
a8S:function a8S(d,e){this.a=d
this.b=e},
bO4:function bO4(){},
LT:function LT(d,e,f){this.a=d
this.d=e
this.e=f},
byQ:function byQ(){},
Va:function Va(){},
N5:function N5(){},
beb:function beb(){},
Qi:function Qi(d,e,f){this.c=d
this.a=e
this.b=f},
Zk:function Zk(){},
bO_:function bO_(){},
OI:function OI(){},
G5:function G5(d,e,f){this.c=d
this.a=e
this.b=f},
x_:function x_(d,e,f){this.c=d
this.a=e
this.b=f},
N6:function N6(d,e,f){this.c=d
this.a=e
this.b=f},
ara:function ara(){},
TR:function TR(){},
lf:function lf(d,e,f){this.c=d
this.a=e
this.b=f},
NN:function NN(){},
Gh:function Gh(d,e,f){this.c=d
this.a=e
this.b=f},
NI:function NI(d,e,f){this.c=d
this.a=e
this.b=f},
aqx:function aqx(){},
bcA:function bcA(d,e,f,g,h,i,j,k,l,m){var _=this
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
arw:function arw(d,e,f){this.c=d
this.a=e
this.b=f},
W7:function W7(d,e,f){this.c=d
this.a=e
this.b=f},
eiY(d){var w,v
if(!D.b.k(d,"/"))return new C.ai4(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gP(w)
return new C.ai4(C.ce(w,1,null,x.N).a3(0,"/"),v)},
e5t(d,e,f,g){return new A.b0w(d,f,e,g)},
bFX:function bFX(d,e){this.a=d
this.b=e},
dDj:function dDj(d,e){this.a=d
this.b=e},
c9j:function c9j(d,e){this.a=d
this.b=e},
b0v:function b0v(){},
b0w:function b0w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0t:function b0t(){},
dBj:function dBj(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
bfb:function bfb(d,e,f){this.a=d
this.b=e
this.c=f},
eyo(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
A:{w=x.f.b(d)
v=j
u=j
t=!1
s=j
r=!1
q=j
p=!1
if(w){o=J.R(d)
n=o.h(d,i)
m=n==null
if(m){v=o.U(d,i)
l=v}else l=!0
if(l){t=typeof n=="string"
if(t){u=o.h(d,h)
r=u==null
if(r){s=o.U(d,h)
o=s}else o=!0
if(o)p=x.j.b(u)
q=n}}}else{n=j
m=!1}if(p){p=t?u:J.x(d,h)
p=J.bC(x.W.a(p),A.dWu(),x.j9)
p=C.G(p,p.$ti.i("as.E"))
p=new A.wO(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eB(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.wO(C.be(w?n:J.x(d,i)),C.a([],x.ce))
break A}p=!1
if(w){k=!0
if(t)o=u
else{u=J.x(d,h)
o=u
t=k}if(o==null)o=r?s:J.eB(d,h)
else o=!0
if(o){if(t)p=u
else{u=J.x(d,h)
p=u
t=k}p=x.j.b(p)}}if(p){p=t?u:J.x(d,h)
p=J.bC(x.W.a(p),A.dWu(),x.j9)
p=C.G(p,p.$ti.i("as.E"))
p=new A.wO(j,p)
break A}p=C.aE(A.kG("Content",d))}return p},
eyr(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.Qf(C.a4(["unhandled",b9],x.N,x.X),!1,a5)}w=J.d0(b9)
if(w.U(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kn(v)
u=v}else u=!1
if(w.U(b9,a6)){v=w.h(b9,a6)
v.toString
C.be(v)
t=v}else t=a5
s=w.h(b9,"mediaResolution")
A:{v=x.f
r=v.b(s)
q=!1
if(r){p=J.R(s)
o=p.h(s,a7)
if(o==null)p=p.U(s,a7)
else p=!0
if(p)q=typeof o=="string"}else o=a5
if(q){q=A.eb4(C.be(r?o:J.x(s,a7)))
break A}q=a5
break A}if(w.U(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eB(n,"name")){w=J.R(n)
v=C.be(w.h(n,"name"))
b8=w.U(n,"args")?b8.a(w.h(n,"args")):C.I(x.N,x.X)
return new A.au2(v,b8,C.bm(w.h(n,"id")),u,t)}else throw C.y(A.kG(a8,n))}if(w.U(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.d0(m)
b8=b8.U(m,b0)&&b8.U(m,"code")}else b8=!1
if(b8){b8=J.R(m)
return new A.at9(A.e6D(C.be(b8.h(m,b0))),C.be(b8.h(m,"code")),u,t)}else throw C.y(A.kG(a9,m))}if(w.U(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.R(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.ec1(k)
return new A.arv(b8,j==null?"":j,u,t)}}throw C.y(A.kG(b1,l))}if(w.U(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.d0(i)
b8=b8.U(i,b3)&&b8.U(i,"data")}else b8=!1
if(b8){b8=J.R(i)
return new A.av6(C.be(b8.h(i,b3)),D.mT.bL(C.be(b8.h(i,"data"))),C.jp(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.kG(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.U(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.R(g)
b8=new A.bCS(C.bm(b8.h(g,"speaker")),C.bm(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.uh(h,b8,u,t)
break B}f=w.h(b9,b4)
if(f==null)b8=w.U(b9,b4)
else b8=!0
e=a5
d=a5
p=!1
if(b8)if(v.b(f)){a0=J.x(f,"fileUri")
b8=a0
if(b8==null)b8=J.eB(f,"fileUri")
else b8=!0
if(b8)if(typeof a0=="string"){a1=J.x(f,b3)
b8=a1
if(b8==null)b8=J.eB(f,b3)
else b8=!0
if(b8){b8=typeof a1=="string"
if(b8)d=a1}else b8=p
e=a0}else b8=p
else b8=p}else b8=p
else b8=p
if(!b8){a2=w.h(b9,b5)
b8=!1
if(a2==null)w=w.U(b9,b5)
else w=!0
if(w)if(v.b(a2)){a3=J.x(a2,b6)
w=a3
if(w==null)w=J.eB(a2,b6)
else w=!0
if(w)if(typeof a3=="string"){a4=J.x(a2,b7)
w=a4
if(w==null)w=J.eB(a2,b7)
else w=!0
if(w){b8=typeof a4=="string"
if(b8)d=a4}e=a3}}}else b8=!0
if(b8){b8=new A.atk(d,e,q,u,t)
break B}b8=new A.dwl(b9).$0()
break B}return b8},
dQA(d){return new A.uh(d,null,null,null)},
wO:function wO(d,e){this.a=d
this.b=e},
b4q:function b4q(){},
dwl:function dwl(d){this.a=d},
mU:function mU(){},
Qf:function Qf(d,e,f){this.c=d
this.a=e
this.b=f},
uh:function uh(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
av6:function av6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
au2:function au2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
atk:function atk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
at9:function at9(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
arv:function arv(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
eqo(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.kG("Candidate",d))
w=J.d0(d)
if(w.U(d,"content")){v=w.h(d,"content")
v=A.eyo(v==null?C.S7(v):v)}else v=new A.wO(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.U(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bC(u,A.dW_(),x.ev)
C.G(t,t.$ti.i("as.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.U(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.eyn(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.U(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.e91(r)
break C}t=null
break C}D:{q=w.h(d,i)
if(q==null)p=w.U(d,i)
else p=!0
if(p)p=typeof q=="string"
else p=!1
if(p){p=q
break D}p=null
break D}E:{o=w.h(d,h)
if(o==null)n=w.U(d,h)
else n=!0
if(n)n=o!=null
else n=!1
if(n){A.eyq(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.U(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.eys(m)
break F}break F}return new A.LT(v,t,p)},
eqx(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.kG(r,d))
w=J.R(d)
if(w.gae(d))return new A.a8S(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.kG(r,d))
if(x.W.b(v)){u=J.bC(v,A.dW_(),x.ev)
C.G(u,u.$ti.i("as.E"))}A:{t=w.h(d,p)
if(t==null)u=w.U(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.e5z(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.U(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.a8S(u,w)},
eqy(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.kG(s,d))
w=J.R(d)
if(w.gae(d))return new A.OI()
v=w.h(d,"blocked")
if(v!=null&&!C.ho(v))throw C.y(A.kG(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.eqt(u)
if(t!=null)A.equ(t)
C.jp(v)
return new A.OI()},
equ(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a0n
break A}if("NEGLIGIBLE"===d){w=B.bk2
break A}if("LOW"===d){w=B.bk0
break A}if("MEDIUM"===d){w=B.bk1
break A}if("HIGH"===d){w=B.bk_
break A}w=B.a0n
break A}return w},
eqt(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a0m
break
case"HARM_CATEGORY_HARASSMENT":w=B.bjV
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bjT
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bjY
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bjX
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bjU
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bjW
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bjS
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bjZ
break
default:w=B.a0m
break}return w},
ass:function ass(){},
b6m:function b6m(){},
dB0(d){return new A.ats(d)},
eyp(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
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
if(v){j=J.R(b5)
i=j.h(b5,b1)
h=i==null
if(h){u=j.U(b5,b1)
g=u}else g=!0
if(g){s=typeof i=="string"
if(s){t=j.h(b5,b2)
q=t==null
if(q){r=j.U(b5,b2)
j=r}else j=!0
if(j){o=x.j.b(t)
if(o){n=J.at(t)
j=n
p=j>=1
j=p
if(j){f=J.x(t,0)
j=f
if(w.b(j)){x.F.a(f)
e=J.x(f,"reason")
j=e
if(j==null)j=J.eB(x.F.a(f),"reason")
else j=!0
if(j)k="API_KEY_INVALID"===e}}}m=o}l=i}}}else{i=b0
h=!1}if(k){w=new A.ave(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eB(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aCM()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eB(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.be(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.ayp(l)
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
else{u=J.eB(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){j=J.R(b5)
a7=j.h(b5,"status")
if(a7==null)g=j.U(b5,"status")
else g=!0
if(g)if("PERMISSION_DENIED"===a7){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(g==null)g=q?r:j.U(b5,b2)
else g=!0
if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(x.j.b(g)){if(o)g=p
else{if(m)g=n
else{if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}n=J.at(x.W.a(g))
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
s=a5}n=J.at(a8.a(j))
j=n
m=a6}d=J.x(g,j-1)
j=d
a2=w.b(j)
if(a2){x.F.a(d)
a1=J.x(d,b3)
j=a1
if(j==null){x.F.a(d)
j=J.eB(d,b3)}else j=!0
if(j)if(w.b(a1)){a9=J.x(a1,"service")
w=a9
if(w==null)w=J.eB(a1,"service")
else w=!0
if(w){a4="firebasevertexai.googleapis.com"===a9
if(a4){a3=J.x(a1,b4)
w=a3
if(w==null)w=J.eB(a1,b4)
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
else{t=J.x(b5,b2)
w=t
s=!0}k=x.W
k.a(w)
if(m)k=n
else{n=J.at(k.a(s?t:J.x(b5,b2)))
k=n}d=J.x(w,k-1)
w=d}a1=J.x(x.F.a(w),b3)
w=a1}a3=J.x(x.F.a(w),b4)
w=a3}w=new A.aAy(C.be(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eB(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aAx(C.be(v?i:J.x(b5,b1)))
break A}w=C.aE(A.kG("server error",b5))}return w},
kG(d,e){return new A.att("Unhandled format for "+d+": "+C.n(e))},
ats:function ats(d){this.a=d},
ave:function ave(d){this.a=d},
aCM:function aCM(){},
aAy:function aAy(d){this.a=d},
ayp:function ayp(d){this.a=d},
aAx:function aAx(d){this.a=d},
att:function att(d){this.a=d},
e92(d){var w,v,u=$.o_,t=(u==null?$.o_=$.FB():u).tf("[DEFAULT]"),s=new C.tz(t)
C.ih(t,$.FA(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.dB1.U(0,w)){u=$.dB1.h(0,w)
u.toString
return u}v=new A.atr(t,t.VP(x.r),t.VP(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.ezo("flutter-fire-ai","5.3.0")
$.dB1.m(0,w,v)
return v},
atr:function atr(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bCS:function bCS(d,e){this.a=d
this.b=e},
dLR(d){return $.dLQ.bm(0,d.a.a,new A.bar(d))},
GA:function GA(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
bar:function bar(d){this.a=d},
baq:function baq(){},
aYx:function aYx(){},
aYC:function aYC(){},
aZ_:function aZ_(){},
aZ0:function aZ0(){},
ebl(d){var w=$.aXo(),v=new A.NK(new A.atv(""),d)
$.lw().m(0,v,w)
v.b4K(d)
return v},
eoJ(d,e,f){var w=null
switch(C.cb().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eoQ(d,e){switch(C.cb().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a1n:function a1n(d){this.a=d},
NK:function NK(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
bld:function bld(d){this.a=d},
blc:function blc(d,e){this.a=d
this.b=e},
ble:function ble(d){this.a=d},
dkP(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.jB("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.R(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.be(v)
u=C.bm(w.h(d,1))
throw C.y(C.jB(v,w.h(d,2),u,t))}else if(!f&&w.gbt(d)&&w.h(d,0)==null)throw C.y(C.jB("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.h7(d)},
dHy(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dkD(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.z(d,e)},
aVu(d){var w,v,u
if(x.j.b(d))return C.dT(J.bC(d,A.exT(),x.X))
if(x.f.b(d)){for(w=J.dj(d),w=w.gR(w),v=0;w.q();){u=w.gC(w)
v+=(A.aVu(u.a)*31^A.aVu(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gF(9221120237041091e3)
if(w&&d===0)return D.m.gF(0)
return J.aI(d)},
dLO(d,e){var w=new C.lz("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.wQ,null,x.q)
if(d==null)w.F4(null)
else w.F4(new A.bai(d))},
a6H:function a6H(d,e){this.a=d
this.b=e},
Uh:function Uh(d,e){this.a=d
this.b=e},
clQ:function clQ(){},
atv:function atv(d){this.b=d},
bah:function bah(){},
bai:function bai(d){this.a=d},
bP4:function bP4(){},
bP5:function bP5(){},
Hm:function Hm(d){this.a=d},
ci(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.asa(l,s,v,a0,w)},
asa:function asa(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
eah(d,e,f,g,h,i,j,k,l){var w
C.wz(i,"other")
C.wz(d,"howMany")
w=D.l.a9(d)
if(w===d)d=w
switch(A.eag(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
eag(d,e,f){var w,v,u,t,s
$.jq=e
w=$.eqH=f
$.jZ=D.l.ab(e)
v=C.n(e)
u=D.b.cD(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.kF=w
t=C.e5(Math.pow(10,w))
w=D.m.a2(D.l.eE(e*t),t)
$.Fg=w
A.erW($.kF,w)
s=A.dHw(d,A.eyR(),new A.bgd())
if($.dMx==s){w=$.dMy
w.toString
return w}else{w=$.dJ_().h(0,s)
$.dMy=w
$.dMx=s
w.toString
return w}},
bgd:function bgd(){},
ck(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.W5(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
W5:function W5(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
ebT(d){return A.dNA(d,new A.bnh(),null,!1,!1,null)},
ebU(d,e,f){return A.dNA(e,new A.bni(),d,!0,!0,f)},
dNA(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.dHw(a2,A.dYc(),null)
a1.toString
w=$.dIZ().h(0,a1)
v=w.e
u=$.dIT()
if(a7==null)a7=w.ay
t=a6?$.e3W().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.awA(r,a4)
else{r=new A.awA(r,a4)
new A.bng(w,new A.bDP(s),a5,t,a7,r).bBJ()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.l.ab(Math.log(m)/$.e2O())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.bnf(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.er(""),v.charCodeAt(0)-u)},
ebV(d){return $.dIZ().U(0,d)},
dNB(d){var w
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
bnf:function bnf(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
bnh:function bnh(){},
bni:function bni(){},
bnj:function bnj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awA:function awA(d,e){var _=this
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
bng:function bng(d,e,f,g,h,i){var _=this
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
bDP:function bDP(d){this.a=d
this.b=0},
dF3(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
erh(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
dFN(d){var w,v,u,t
if(d==null){if(A.dWO()==null)$.dTX="en_US"
w=A.dWO()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.dF3(d)
if(v===-1)return d
u=D.b.Y(d,0,v)
t=D.b.aK(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
dHw(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.ewS(),A.ewV(),A.ewU(),A.ewT(),new A.dyE(),new A.dyF(),new A.dyG()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.ewR():f).$1(d)},
erI(d){throw C.y(C.cZ('Invalid locale "'+d+'"',null))},
dG9(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
dXN(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.dF3(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Y(d,0,v).toLowerCase()},
exc(d){var w,v,u,t
if(d.length<10)return d
w=A.dF3(d)
if(w===-1)return d
v=D.b.Y(d,0,w)
u=D.b.aK(d,w+1)
t=D.b.aK(u,A.erh(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
dyE:function dyE(){},
dyF:function dyF(){},
dyG:function dyG(){},
enX(){return B.dn},
erW(d,e){if(e===0){$.do1=0
return}while(D.m.a2(e,10)===0){e=D.l.eE(e/10);--d}$.do1=e},
emG(){if($.jZ===1&&$.kF===0)return B.dz
return B.dn},
emy(){if($.jq===1)return B.dz
return B.dn},
emB(){if($.jZ===0||$.jq===1)return B.dz
return B.dn},
emC(){var w,v,u=$.jq
if(u===0)return B.Qa
if(u===1)return B.dz
if(u===2)return B.rq
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a2($.jq,100)))return B.jB
w=J.j7(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.l.a2($.jq,100)))return B.j1
return B.dn},
emL(){var w,v=$.jq,u=D.l.a2(v,10)
if(u===1&&D.l.a2(v,100)!==11)return B.dz
if(u===2||u===3||u===4){w=D.l.a2(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.jB
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.l.a2(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.j1
return B.dn},
emQ(){var w,v=$.jq,u=D.l.a2(v,10)
if(u===1){w=D.l.a2(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dz
if(u===2){v=D.l.a2(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.rq
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.l.a2($.jq,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.l.a2($.jq,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.l.a2($.jq,100)))}else v=!1
if(v)return B.jB
v=$.jq
if(v!==0&&D.l.a2(v,1e6)===0)return B.j1
return B.dn},
emS(){var w,v,u=$.kF===0
if(u){w=$.jZ
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(!w){w=$.Fg
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!0
if(w)return B.dz
w=!1
if(u){u=$.jZ
v=D.m.a2(u,10)
if(v===2||v===3||v===4){u=D.m.a2(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Fg
w=D.m.a2(u,10)
if(w===2||w===3||w===4){u=D.m.a2(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.jB
return B.dn},
en_(){var w=$.jZ
if(w===1&&$.kF===0)return B.dz
if(w!==0&&D.m.a2(w,1e6)===0&&$.kF===0)return B.j1
return B.dn},
enJ(){var w=$.jZ
if(w===1&&$.kF===0)return B.dz
if((w===2||w===3||w===4)&&$.kF===0)return B.jB
if($.kF!==0)return B.j1
return B.dn},
enK(){var w=$.jq
if(w===0)return B.Qa
if(w===1)return B.dz
if(w===2)return B.rq
if(w===3)return B.jB
if(w===6)return B.j1
return B.dn},
enL(){if($.jq!==1)if($.do1!==0){var w=$.jZ
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dz
return B.dn},
eo9(){if($.jq===1)return B.dz
var w=$.jZ
if(w!==0&&D.m.a2(w,1e6)===0&&$.kF===0)return B.j1
return B.dn},
ene(){var w,v,u=$.kF===0
if(u){w=$.jZ
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a2($.jZ,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a2($.Fg,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dz
return B.dn},
eos(){var w=$.jZ,v=w!==0
if(!v||w===1)return B.dz
if(v&&D.m.a2(w,1e6)===0&&$.kF===0)return B.j1
return B.dn},
eov(){var w=$.jq
if(w===1)return B.dz
if(w===2)return B.rq
if(w===3||w===4||w===5||w===6)return B.jB
if(w===7||w===8||w===9||w===10)return B.j1
return B.dn},
eoW(){var w,v=$.jZ
if(!(v===1&&$.kF===0))w=v===0&&$.kF!==0
else w=!0
if(w)return B.dz
if(v===2&&$.kF===0)return B.rq
return B.dn},
eom(){var w=$.jZ
if(w===0||w===1)return B.dz
return B.dn},
epI(){var w,v=$.do1
if(v===0){w=$.jZ
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(!w)v=D.m.a2(v,10)===1&&D.m.a2(v,100)!==11
else v=!0
if(v)return B.dz
return B.dn},
emz(){var w=$.jq
if(w===0||w===1)return B.dz
return B.dn},
epZ(){if(D.l.a2($.jq,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a2($.jq,100)))return B.dz
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.l.a2($.jq,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a2($.jq,100)))return B.jB
if($.Fg!==0)return B.j1
return B.dn},
eq_(){var w,v,u=!0
if(D.l.a2($.jq,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a2($.jq,100)))u=$.kF===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a2($.Fg,100))}if(u)return B.Qa
u=$.jq
w=!0
if(!(D.l.a2(u,10)===1&&D.l.a2(u,100)!==11)){u=$.kF===2
if(u){v=$.Fg
v=D.m.a2(v,10)===1&&D.m.a2(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a2($.Fg,10)===1
else u=w}else u=w
if(u)return B.dz
return B.dn},
eq7(){if($.kF===0){var w=$.jZ
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(!w){w=$.Fg
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!0
if(w)return B.dz
return B.dn},
eqb(){var w=$.jq
if(w===1)return B.dz
if(w===2)return B.rq
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a2($.jq,100)))return B.jB
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a2($.jq,100)))return B.j1
return B.dn},
eqC(){var w,v,u,t=$.jZ,s=t===1
if(s&&$.kF===0)return B.dz
w=$.kF===0
v=!1
if(w){u=D.m.a2(t,10)
if(u===2||u===3||u===4){v=D.m.a2(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.jB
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
if(t)return B.j1
return B.dn},
eqL(){var w=$.jZ,v=w!==0
if(!v||w===1)return B.dz
if(v&&D.m.a2(w,1e6)===0&&$.kF===0)return B.j1
return B.dn},
eq8(){var w,v,u,t,s
if($.jZ===1&&$.kF===0)return B.dz
w=!0
if($.kF===0){v=$.jq
if(v!==0)if(v!==1){u=J.j7(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.l.a2($.jq,100))}else w=!1}if(w)return B.jB
return B.dn},
er8(){var w,v,u,t=$.kF===0
if(t){w=$.jZ
w=D.m.a2(w,10)===1&&D.m.a2(w,100)!==11}else w=!1
if(w)return B.dz
w=!1
if(t){v=$.jZ
u=D.m.a2(v,10)
if(u===2||u===3||u===4){w=D.m.a2(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.jB
w=!0
if(!(t&&D.m.a2($.jZ,10)===0)){if(t){v=D.m.a2($.jZ,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a2($.jZ,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.j1
return B.dn},
ero(){var w=$.jq,v=!0
if(w!==0)if(w!==1)w=$.jZ===0&&$.Fg===1
else w=v
else w=v
if(w)return B.dz
return B.dn},
erq(){var w,v=$.kF===0
if(v&&D.m.a2($.jZ,100)===1)return B.dz
if(v&&D.m.a2($.jZ,100)===2)return B.rq
if(v){w=D.m.a2($.jZ,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.jB
return B.dn},
exr(d){return $.dJ_().U(0,d)},
xs:function xs(d,e){this.a=d
this.b=e},
azG:function azG(d){this.a=d},
epF(d){return C.eX("0000-01-01T"+d)!=null},
epk(d){return C.eX(d+"T00:00:00Z")!=null},
dt4:function dt4(){},
dt5:function dt5(){},
dt3:function dt3(){},
dt6:function dt6(){},
o7:function o7(d,e,f){this.c=d
this.a=e
this.b=f},
dMX(d){var w,v=x.g.a(J.x(d,"prefixItems"))
if(v==null)return null
w=J.bC(v,new A.bha(),x.X)
w=C.G(w,w.$ti.i("as.E"))
return w},
dBH(d){var w=C.cc(J.x(d,"minContains"))
return w==null?null:D.l.a9(w)},
bha:function bha(){},
ebW(d){var w=J.x(d,"dependentRequired")
if(x.f.b(w))return J.mB(w,new A.bnm(),x.N,x.bF)
return null},
bnm:function bnm(){},
iS(d){return d},
bxR(d,e){var w,v,u,t=J.x(d,e)
if(t==null)return null
if(C.ho(t)){w=x.N
v=x.X
if(t)d=C.I(w,v)
else{u=x.z
d=C.a4(["not",C.I(u,u)],w,v)}return d}return x.G.a(t)},
dCt(d,e){var w=J.x(d,e)
if(x.f.b(w))return J.mB(w,new A.bxQ(),x.N,x.G)
return null},
bxQ:function bxQ(){},
bxF:function bxF(d,e){this.c=d
this.e=e},
bxG:function bxG(){},
dVR(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.R(d),k=C.bm(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cR(k,"/")&&D.b.cR(e.gf5(e),"/"+k))){w=e.ah(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dou(m,f)
t=new A.dot(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cm3[s])
if(r!=null&&v.b(r))for(q=J.aj(J.im(r));q.q();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.bXS[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.ckZ[s])
if(v.b(n))t.$1(n)}},
bxH:function bxH(d,e){this.a=d
this.b=e},
bxJ:function bxJ(d){this.a=d},
bxI:function bxI(d,e,f){this.a=d
this.b=e
this.c=f},
dou:function dou(d,e){this.a=d
this.b=e},
dot:function dot(d){this.a=d},
wh(d,e,f,g,h){if(C.ho(d)){if(!d)return new A.rP(!1,new I.lp(C.a([A.jE(B.awC,"Schema is false",f)],x.d),x.Y),new A.m0(C.ay(x.N),C.ay(x.S)))
return new A.rP(!0,B.Eo,new A.m0(C.ay(x.N),C.ay(x.S)))}if(x.f.b(d))return A.Dk(J.cY(d,x.N,x.X),e,f,g,h,null)
return new A.rP(!0,B.Eo,new A.m0(C.ay(x.N),C.ay(x.S)))},
azH(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bxH(new A.bxF(C.I(x.N,u),new A.bxG()),C.I(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.d4("local://schema",0,null)
s=t.Ek()
u.b.m(0,s,d)
u.bEL(d,s)
v=new A.ace(d,f,t,u,B.ajg,r,C.I(x.jJ,x.l7))
u=A.Dk(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Dk(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.R(c6)
if(C.bm(c5.h(c6,c2))!=null){s=C.bm(c5.h(c6,c2))
s.toString
if(D.b.cR(s,"/")){s=c9.c
s=D.b.cR(s.gf5(s),"/"+C.n(C.bm(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bm(c5.h(c6,c2))
s.toString
c4=c9.ajf(c9.c.ah(s))}}s=x.G
r=C.G(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.m0(C.ay(x.N),C.ay(x.S)):d1
if(C.bm(c5.h(c6,"$schema"))!=null)try{o=C.bm(c5.h(c6,"$schema"))
o.toString
v=C.d4(o,0,c1)
u=c4.aFZ(v)
if(u!=null){t=J.x(u,"$vocabulary")
if(x.f.b(t))c4=c4.aKU(J.cY(t,x.N,x.y))
else c4=c4.aKU(B.ajg)}}catch(n){throw n}m=C.bm(c5.h(c6,c3))
if(m!=null){l=A.eea(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Dk(k,c7,c8,c4.ajf(j),r,c1)
J.ev(w,i.b)
p=p.ca(i.c)
c5=C.ca(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Dk(c5,c7,c8,c4,r,p)
J.ev(w,h.b)
p=p.ca(h.c)}c5=w
return new A.rP(J.at(c5)===0,new I.lp(c5,x.Y),p)}else return new A.rP(!1,new I.lp(C.a([A.jE(B.Tp,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.m0(C.ay(c5),C.ay(x.S)))}g=C.bm(c5.h(c6,"$ref"))
if(g!=null){l=A.dOG(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Dk(k,c7,c8,c4.ajf(j),r,c1)
J.ev(w,i.b)
p=p.ca(i.c)
c5=C.ca(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Dk(c5,c7,c8,c4,r,p)
J.ev(w,h.b)
p=p.ca(h.c)}c5=w
return new A.rP(J.at(c5)===0,new I.lp(c5,x.Y),p)}else return new A.rP(!1,new I.lp(C.a([A.jE(B.Tp,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.m0(C.ay(x.N),C.ay(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.wh(f,c7,c8,c4,r)
if(e.a){p=p.ca(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.wh(d,c7,c8,c4,r)
J.ev(w,a0.b)
if(a0.a)p=p.ca(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.wh(a1,c7,c8,c4,r)
J.ev(w,a2.b)
if(a2.a)p=p.ca(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dp(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.N(a3),a3=new C.b_(a3,a3.gD(a3),a6.i("b_<aU.E>")),a6=a6.i("aU.E");a3.q();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.wh(a7,c7,c8,c4,r)
J.ev(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aRr(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dp(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.N(a3),a3=new C.b_(a3,a3.gD(a3),q.i("b_<aU.E>")),q=q.i("aU.E"),b1=0;a3.q();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.wh(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.bc(w,A.jE(B.HI,c1,c8))
p=p.aRr(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dp(q,x.X)
if(a4.b(q)){for(a3=C.N(q),q=new C.b_(q,q.gD(q),a3.i("b_<aU.E>")),a3=a3.i("aU.E"),b2=c1,b1=0;q.q();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.wh(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.bc(w,A.jE(B.HJ,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.ca(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.wh(b3,c7,c8,c4,r).a)J.bc(w,A.jE(B.awZ,c1,c8))
if(c5.U(c6,"const")){b4=c5.h(c6,"const")
if(!$.aXJ().$2(c7,b4))J.bc(w,A.jE(B.awJ,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dp(q,x.X)
if(q!=null)if(!q.aT(q,new A.bxL(c7)))J.bc(w,A.jE(B.awR,"Value is not one of the allowed enum values",c8))
b5=A.eed(c6,c7,c8,c4,r)
J.ev(w,b5.b)
p=p.ca(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.ay(c5)
for(s=J.d0(c7),q=J.aj(s.gbT(c7));q.q();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.G(c8,c5)
a4.push(o)
a8=A.wh(b6,s.h(c7,o),a4,c4,r)
J.ev(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.kc(a4.a)
a4=p.b.kc(a4.b)
p=new A.m0(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.ay(x.S)
for(c5=J.R(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.G(c8,s)
o.push(D.m.n(c0))
a8=A.wh(b8,c5.h(c7,c0),o,c4,r)
J.ev(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.kc(o.a)
o=q.kc(o.b)
p=new A.m0(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.rP(J.at(c5)===0,new I.lp(c5,x.Y),p)},
eed(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.eee(a8,a9),a5=C.a([],x.d),a6=J.R(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.h1(B.adB,new A.bxN(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bC(a7,new A.bxO(),x.h1).bu(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.Nt)&&a4===B.DD))if(!D.c.k(w,a4)){a6=new C.a8(w,new A.bxP(),C.a0(w).i("a8<1,c>")).a3(0," or ")
a5.push(A.jE(B.awD,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.rP(!1,new I.lp(a5,x.Y),new A.m0(C.ay(x.N),C.ay(x.S)))}}switch(a4.a){case 0:return A.eec(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.eeb(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.cc(a6.h(a8,"maxLength"))
v=w==null?a1:D.l.a9(w)
w=!1
if(v!=null){C.be(a9)
w=(a9.length===0?D.fS:new C.jm(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.jE(B.awQ,"String length "+(a9.length===0?D.fS:new C.jm(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.cc(a6.h(a8,"minLength"))
t=w==null?a1:D.l.a9(w)
w=!1
if(t!=null){C.be(a9)
w=(a9.length===0?D.fS:new C.jm(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.jE(B.awP,"String length "+(a9.length===0?D.fS:new C.jm(a9)).gD(0)+a3+C.n(s),b0))
r=C.bm(a6.h(a8,"pattern"))
if(r!=null){w=C.W(r,!0,!1,!1,!1)
C.be(a9)
if(!w.b.test(a9))a5.push(A.jE(B.awS,'String does not match pattern "'+r+'"',b0))}}q=C.bm(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.e3O().h(0,p)
if(o!=null&&!o.$1(C.be(a9)))a5.push(A.jE(B.awY,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.hB(a9)
n=C.cc(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.dAs(A.dL1(D.l.n(a9)),A.dL1(D.l.n(n)))
l=m.a
k=l.a.a2(0,m.b.a)
j=$.dHG()
w=new A.oS(k,l.b).ag(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.jE(B.awX,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.cc(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.jE(B.awU,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.cc(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.jE(B.awW,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.cc(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.jE(B.awT,C.n(a9)+a3+C.n(s),b0))
d=C.cc(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.jE(B.awV,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.rP(a5.length===0,new I.lp(a5,x.Y),new A.m0(C.ay(x.N),C.ay(x.S)))},
eec(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.m0(C.ay(a3),C.ay(x.S))
if(a8.e.h(0,y.H)===!0){w=J.R(a5)
v=C.cc(w.h(a5,"minProperties"))
u=v==null?a1:D.l.a9(v)
if(u!=null){v=J.at(J.il(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.jE(B.awG,"There should be at least "+C.n(t)+" properties. Only "+J.at(J.il(a6))+" were found",a7))
v=C.cc(w.h(a5,"maxProperties"))
s=v==null?a1:D.l.a9(v)
if(s!=null){v=J.at(J.il(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.jE(B.awH,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.at(J.il(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dp(w,a3)
w=J.aj(w==null?D.u:w)
v=J.d0(a6)
while(w.q()){q=w.gC(w)
if(!v.U(a6,q))a2.push(A.jE(B.HH,'Required property "'+q+'" is missing',a7))}p=A.ebW(a5)
if(p!=null)for(w=new C.bz(p,C.N(p).i("bz<1,2>")).gR(0);w.q();){o=w.d
q=o.a
if(v.U(a6,q))for(n=J.aj(o.b);n.q();){m=n.gC(n)
if(!v.U(a6,m))a2.push(A.jE(B.awE,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.dCt(a5,"dependentSchemas")
if(l!=null)for(w=new C.bz(l,C.N(l).i("bz<1,2>")).gR(0),v=J.d0(a6);w.q();){o=w.d
if(v.U(a6,o.a)){k=A.wh(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kc(q.a)
q=a4.b.kc(q.b)
a4=new A.m0(n,q)}}j=C.ay(a3)
i=A.dCt(a5,"properties")
if(i!=null)for(w=new C.bz(i,C.N(i).i("bz<1,2>")).gR(0),v=J.d0(a6);w.q();){o=w.d
q=o.a
if(v.U(a6,q)){n=C.G(a7,a3)
n.push(q)
j.E(0,q)
k=A.Dk(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kc(q.a)
q=a4.b.kc(q.b)
a4=new A.m0(n,q)}}h=A.dCt(a5,"patternProperties")
if(h!=null)for(w=new C.bz(h,C.N(h).i("bz<1,2>")).gR(0),v=J.d0(a6);w.q();){o=w.d
g=C.W(o.a,!0,!1,!1,!1)
for(q=J.aj(v.gbT(a6)),n=g.b,m=o.b;q.q();){f=q.gC(q)
if(n.test(f)){e=C.G(a7,a3)
e.push(f)
j.E(0,f)
k=A.Dk(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.kc(f.a)
f=a4.b.kc(f.b)
a4=new A.m0(e,f)}}}d=A.bxR(a5,"propertyNames")
if(d!=null)for(w=J.aj(J.il(a6));w.q();){k=A.Dk(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.kc(v.a)
v=a4.b.kc(v.b)
a4=new A.m0(q,v)}for(w=J.d0(a6),v=J.aj(w.gbT(a6));v.q();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bxR(a5,"additionalProperties")
if(a0!=null){n=C.G(a7,a3)
n.push(q)
k=A.Dk(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.jE(B.awF,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.kc(n.a)
n=a4.b.kc(n.b)
a4=new A.m0(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.rP(a2.length===0,new I.lp(a2,x.Y),a4)},
eeb(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.ay(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.R(a3)
v=C.cc(w.h(a3,"minItems"))
u=v==null?e:D.l.a9(v)
if(u!=null){v=J.at(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.jE(B.awI,"List has "+J.at(a4)+" items, but must have at least "+C.n(t),a5))
v=C.cc(w.h(a3,"maxItems"))
s=v==null?e:D.l.a9(v)
if(s!=null){v=J.at(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.jE(B.awK,"List has "+J.at(a4)+" items, but must have less than "+C.n(r),a5))
if(C.jp(w.h(a3,"uniqueItems"))===!0){q=C.j5($.aXJ(),$.e3M(),x.X)
for(w=J.aj(a4);w.q();)if(!q.E(0,w.gC(w))){a0.push(A.jE(B.awL,"List contains duplicate items",a5))
break}}}p=A.bxR(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.R(a4),n=0;n<w.gD(a4);++n)if(A.wh(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.J)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.dBH(a3)!=null){a2=A.dBH(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.jE(B.awM,"Array does not contain a valid item",a5))
k=A.dBH(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.jE(B.awN,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.cc(J.x(a3,"maxContains"))
j=a2==null?e:D.l.a9(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.jE(B.awO,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.dMX(a3)
if(i!=null){a2=J.R(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wh(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bxR(a3,"items")
if(h!=null){a2=A.dMX(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.R(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wh(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.dzD(a1,e)
return new A.rP(a0.length===0,new I.lp(a0,x.Y),a2)},
eee(d,e){if(x.f.b(e))return B.a32
if(x.j.b(e))return B.a3_
if(typeof e=="string")return B.a33
if(C.ls(e))return B.DD
if(typeof e=="number"){if(e%1===0)return B.DD
return B.Nt}if(C.ho(e))return B.a30
if(e==null)return B.a31
throw C.y(C.aT("Unknown JSON type for value: "+C.n(e)))},
dOG(d,e,f,g){var w,v,u=g.c.ah(e)
try{w=g.aFZ(u)
if(w==null)return null
return new C.V(w,u)}catch(v){throw v}},
eea(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.dOG(d,e,D.c.gal(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aT("Pattern matching error"))
r=u.glg()
if(r.length===0||D.b.S(r,"/"))return l
if(C.bm(J.x(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.J)(f),++p){o=f[p]
if(C.bm(J.x(o,"$id"))!=null){n=A.ee9(d,r,o)
if(n!=null){m=q.aWj(o)
if(m!=null)return new C.V(n,m.aT5(0,r))}}}return l},
ee9(d,e,f){var w={}
w.a=null
new A.bxK(w,C.ay(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ace:function ace(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bxL:function bxL(d){this.a=d},
bxN:function bxN(d){this.a=d},
bxO:function bxO(){},
bxM:function bxM(d){this.a=d},
bxP:function bxP(){},
bxK:function bxK(d,e,f){this.a=d
this.b=e
this.c=f},
jE(d,e,f){var w,v=C.I(x.N,x.X)
v.m(0,"error",d.b)
w=C.a(f.slice(0),C.a0(f))
v.m(0,"path",w)
if(e!=null)v.m(0,"details",e)
return v},
aD0(d){return D.c.h1(B.c0A,new A.bOj(d))},
dR2(d){return J.dp(x.j.a(J.x(d,"path")),x.N)},
aD1(d){var w,v=J.R(d)
v=C.bm(v.h(d,"details"))!=null?C.n(C.bm(v.h(d,"details"))):A.aD0(d).b
w=A.dR2(d)
return v+" at path #root"+new C.a8(w,new A.bOk(),C.N(w).i("a8<aU.E,c>")).a3(0,"")},
h0:function h0(d,e){this.a=d
this.b=e},
bOj:function bOj(d){this.a=d},
bOk:function bOk(){},
dzD(d,e){var w=e==null?C.ay(x.N):e
return new A.m0(w,d)},
m0:function m0(d,e){this.a=d
this.b=e},
rP:function rP(d,e,f){this.a=d
this.b=e
this.c=f},
ezj(d){var w,v
if($.wj===0||$.aWa!==0)return
w=d.r
v=$.dWI
if(w!==v){d.r=v
w=d.w
w===$&&C.f()
$.dqk=new A.b0J(d,w,d.x,$.dqk)}},
ezi(){var w,v,u=$.dqk
$.dqk=null
while(u!=null){w=u.a
v=w.w
v===$&&C.f()
if(J.z(v,u.b))w.x=u.c
u=u.d}},
dsz(){var w,v,u,t,s,r,q,p=$.wj
if(p>1){$.wj=p-1
return}w=null
v=!1
A.ezi()
while(p=$.dql,p!=null){u=p
$.dql=null
$.aWa=$.aWa+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aRz())try{u.ajO()}catch(q){t=C.a1(q)
s=C.an(q)
if(!v){w=new A.OY(t,s)
v=!0}}u=r}}$.aWa=0
$.wj=$.wj-1
if(v){p=w
p.toString
A.dHl(p)}},
Bq(d){var w=$.wj
if(w>0)return d.$0()
$.dWI=$.dWc=$.dWc+1
$.wj=w+1
try{w=d.$0()
return w}finally{A.dsz()}},
OY:function OY(d,e){this.a=d
this.b=e},
yA(d,e){var w=null,v=$.dtF
$.aoD=$.aoD+1
return new A.a4m(d,w,w,w,v-1,w,w,B.as9,w,e.i("a4m<0>"))},
a4m:function a4m(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.JI$=i
_.tF$=j
_.bWD$=k
_.nn$=l
_.$ti=m},
aFA:function aFA(){},
adT:function adT(){},
dLt(d,e){$.aoD=$.aoD+1
return new A.asP(d,null,null)},
asP:function asP(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nn$=f},
b8f:function b8f(d,e){this.a=d
this.b=e},
aHo:function aHo(){},
aAK:function aAK(){},
aAL:function aAL(){},
dyq(){throw C.y(C.hG("Cycle detected"))},
eC3(){throw C.y(C.hG("Out-of-order effect"))},
dHl(d){throw C.y(d)},
b0J:function b0J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
avM:function avM(){},
bmL:function bmL(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
qh:function qh(){},
bsM:function bsM(d){this.a=d},
bsN:function bsN(d,e){this.a=d
this.b=e},
bsO:function bsO(d){this.a=d},
qp(d,e,f){var w=null
$.aoD=$.aoD+1
return new A.Ds(w,w,w,B.aLm,d,w,w,B.as9,f.i("Ds<0>"))},
Ds:function Ds(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.JI$=i
_.tF$=j
_.bWD$=k
_.$ti=l},
ajq:function ajq(){},
eCy(d,e){var w=A.dOC(d,!0)
try{w.aMp(w.cQ(e))}finally{w.p()}},
e5u(d,e,f){var w,v,u,t,s,r,q,p=C.ay(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.N(f).i("bp<1>")
u=v.i("M.E")
t=p.dd(C.cz(new C.bp(f,v),u))
s=C.cz(new C.bp(f,v),u).dd(p)
if(t.gbt(t)||s.gbt(s))throw C.y(C.aT("Basic catalog "+d+": functions without an implementation "+t.n(0)+", implementations the document does not declare "+s.n(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.aqC(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dGS.k(0,v)){v=$.dIN()
v.a.set(q,B.dGp)}p.push(q)}return p},
aWG(d){var w=d.ag(0,B.bQ)
return x.G.a(D.X.bz(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
wn(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.S(d,"@")?D.b.aK(d,1):d
if(w.length===0)return!1
v=$.e3C()
return v.b.test(w)},
ebc(d,e){var w
if(x.f.b(d)){w=J.x(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dG0.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
dNg(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.R(d),v=0;v<6;++v){u=w.h(d,B.c9M[v])
if(s.b(u)){t=J.x(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
eb9(d,e,f){var w
if(f)return d instanceof A.oD?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.yP)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a2u))if(d instanceof A.SR){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.SR)return"INTEGRITY_ERROR"
if(d instanceof A.SS)return"STATE_ERROR"
if(d instanceof A.lY)return"EXECUTION_ERROR"
if(d instanceof A.lx)return A.eba(d,e)
return d.b},
eba(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.dG_(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
ebb(d,e){var w
if(!B.dFI.k(0,e))return null
if(d instanceof A.lx){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.SO){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
ewZ(d){var w=J.x(d,"$ref")
return typeof w=="string"&&D.b.cR(w,"/$defs/DynamicBoolean")},
dFX(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.ewZ(d))return A.dFW(e)
if(e==null)return e
w=J.R(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.aj(e),t=!1;m.q();){s=m.gC(m)
r=A.dFX(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.I(x.N,x.X)
for(m=J.dj(e),m=m.gR(m),w=J.R(q),t=!1;m.q();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.dFX(n,p)
if(r==null?p!=null:r!==p)t=!0
u.m(0,J.a7(o),r)}return t?u:e}return e},
dY3(d,e,f){if(d==null)return f
return J.z(d,e)},
a3r(d,e){var w=$.dHC().x.h(0,d)
return new A.jy(e,d,w.b,w.c,w.d)},
et0(d,e,f,g){var w,v,u=null,t=A.dKG(f,"child"),s=t==null?D.bg:g.$1(t),r=J.R(f),q=!J.z(r.h(f,"isValid"),!1)?A.e6P(f,"action"):u
switch(A.Mb(r.h(f,"variant"))){case"primary":w=C.cr(s,u,q,u)
break
case"borderless":w=C.dx(s,u,u,u,q,u,u)
break
default:w=C.hz(s,u,q,u)
break}v=!J.z(r.h(f,"isValid"),!1)?u:C.h7(A.e6T(f))
return v==null?w:C.pk(w,v)},
et1(d,e,f,g){var w=null,v=A.dKG(f,"child")
return C.qZ(new C.B(D.dG,v==null?w:g.$1(v),w),w,w,w,w)},
et2(d,e,f,g){return A.dXa(D.C,f)},
et3(d,e,f,g){return A.Mb(J.x(f,"axis"))==="vertical"?B.bV1:M.KR},
et4(d,e,f,g){return A.dXa(D.G,f)},
Mb(d){var w,v=d instanceof A.lj?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.e6O(v)
break A}if(C.ho(v)){w=C.n(v)
break A}w=null
break A}return w},
e6R(d){var w,v=d instanceof A.lj?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
e6Q(d){var w,v=d instanceof A.lj?d.a:d
A:{if(C.ho(v)){w=v
break A}w=A.aD2(v)
break A}return w},
e6O(d){var w
if(C.ls(d))return C.n(d)
if(d===0)return"0"
w=D.l.n(d)
return D.b.cR(w,".0")?D.b.Y(w,0,w.length-2):w},
e6P(d,e){var w,v=J.x(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
dKG(d,e){var w,v=J.x(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
e6S(d,e){var w,v=J.x(d,e)
A:{if(x.j.b(v)){w=J.fO(v,x.jn)
w=C.G(w,w.$ti.i("M.E"))
w.$flags=1
w=w
break A}w=B.aa7
break A}return w},
e6T(d){var w,v=J.x(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fO(v,x.N)
w=C.G(w,w.$ti.i("M.E"))
w.$flags=1
w=w
break A}w=D.u
break A}return w},
eCo(d,e){var w,v,u=C.jY(e),t=u==null,s=t?null:u.gf5(u)
if(s==null)s=D.c.gP(e.split("?"))
if(!B.dGF.k(0,s))return null
w=d.ah(s)
v=C.I(x.N,x.z)
t=t?null:u.gjv()
if(t!=null)v.v(0,t)
v.m(0,"janela","1")
return w.u5(0,v)},
dFF(d){var w=0,v=C.l(x.y),u,t
var $async$dFF=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=A.eCo(C.EA(),d)
if(t==null){u=!1
w=1
break}u=C.i0(t,D.dU,null)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dFF,v)},
eBt(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.z(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
v=J.R(w)
u=v.h(w,"speechConfig")
t=x.f
s=t.b(u)
r=s?J.x(u,"voiceConfig"):null
q=t.b(r)?J.x(r,"prebuiltVoiceConfig"):null
p=v.h(w,"thinkingConfig")
o=d.h(0,"realtimeInputConfig")
n=d.h(0,"contextWindowCompression")
m=d.h(0,"systemInstruction")
l=x.j
return l.b(v.h(w,k))&&J.lX(l.a(v.h(w,k)),"AUDIO")&&s&&J.z(J.x(u,"languageCode"),"pt-BR")&&t.b(q)&&J.z(J.x(q,"voiceName"),"Charon")&&t.b(p)&&J.z(J.x(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.z(J.x(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
aXj(){var w=0,v=C.l(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$aXj=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bW.iR(D.bW,C.dH2(),x.B),$async$aXj)
case 7:C.co("chat_juridico")
w=8
return C.b(As.Lc(),$async$aXj)
case 8:r=e
q=r.a
p=r.b
u=new C.ai3(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dun
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aXj,v)},
dGn(){var w=0,v=C.l(x.R),u
var $async$dGn=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:u=D.cO
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dGn,v)},
ezo(d,e){var w,v,u,t,s
if($.dVc)return
try{t=b.G
w=C.aVi(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.aVi(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.avh(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.avh(t,"setItem",u,e,x.X)
C.avh(w,"registerVersion",d,e,x.X)}$.dVc=!0}}catch(s){}},
ds2(d,e){C.dG2(d,e,"firebase_app_check")},
dWO(){var w=C.bm($.b5.h(0,B.dLE))
return w==null?$.dTX:w},
dZB(d){var w,v=$.n7
$.n7=null
try{w=d.$0()
return w}finally{$.n7=v}}},B,F,E,AO,L,K,AP,AQ,AR,AS,Y,A8,G,Z,T,A9,AT,Aa,AU,AV,AW,AX,AY,M,O,U,P,AZ,Ab,B_,B0
J=c[1]
C=c[0]
D=c[2]
V=c[732]
A_=c[254]
Ac=c[639]
Ad=c[460]
Ae=c[689]
I=c[129]
Af=c[872]
Ag=c[272]
H=c[202]
A0=c[71]
Ah=c[476]
Ai=c[556]
Aj=c[485]
Ak=c[529]
A1=c[310]
Al=c[571]
A2=c[326]
Am=c[548]
An=c[366]
Ao=c[370]
A3=c[446]
Ap=c[219]
Q=c[242]
A4=c[866]
Aq=c[549]
Ar=c[173]
As=c[24]
At=c[195]
W=c[86]
R=c[515]
Au=c[142]
Av=c[542]
S=c[496]
Aw=c[516]
Ax=c[218]
Ay=c[521]
Az=c[527]
AA=c[727]
AB=c[351]
AC=c[524]
AD=c[854]
N=c[629]
AE=c[267]
X=c[871]
A5=c[385]
AF=c[374]
AG=c[229]
AH=c[777]
A6=c[239]
AI=c[742]
A7=c[686]
AJ=c[504]
AK=c[165]
AL=c[177]
AM=c[389]
AN=c[680]
A=a.updateHolder(c[29],A)
B=c[30]
F=c[143]
E=c[865]
AO=c[487]
L=c[870]
K=c[345]
AP=c[273]
AQ=c[363]
AR=c[359]
AS=c[170]
Y=c[652]
A8=c[357]
G=c[582]
Z=c[770]
T=c[834]
A9=c[662]
AT=c[843]
Aa=c[873]
AU=c[867]
AV=c[868]
AW=c[874]
AX=c[148]
AY=c[543]
M=c[842]
O=c[628]
U=c[768]
P=c[611]
AZ=c[146]
Ab=c[636]
B_=c[869]
B0=c[832]
A.mq.prototype={
mP(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.rR(t,v)
return new A.mq(t===0?!1:w,v,t)},
bjo(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.uG()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.rR(w,u)
return new A.mq(r===0?!1:s,u,r)},
bjB(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.uG()
w=o-d
if(w<=0)return p.a?$.dId():$.uG()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.rR(w,u)
q=new A.mq(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.am(0,$.SJ())
return q},
oK(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.cZ("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ai(e,16)
if(D.m.a2(e,16)===0)return r.bjo(v)
u=w+v+1
t=new Uint16Array(u)
A.dRp(r.b,w,e,t)
w=r.a
s=A.rR(u,t)
return new A.mq(s===0?!1:w,t,s)},
WH(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.cZ("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ai(e,16)
u=D.m.a2(e,16)
if(u===0)return n.bjB(v)
t=w-v
if(t<=0)return n.a?$.dId():$.uG()
s=n.b
r=new Uint16Array(t)
A.eiE(s,w,e,r)
w=n.a
q=A.rR(t,r)
p=new A.mq(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.oK(1,u)-1)!==0)return p.am(0,$.SJ())
for(o=0;o<v;++o)if(s[o]!==0)return p.am(0,$.SJ())}return p},
ag(d,e){var w,v=this.a
if(v===e.a){w=A.bR2(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
aaS(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.aaS(t,e)
if(s===0)return $.uG()
if(r===0)return t.a===e?t:t.mP(0)
w=s+1
v=new Uint16Array(w)
A.eiA(t.b,s,d.b,r,v)
u=A.rR(w,v)
return new A.mq(u===0?!1:e,v,u)},
Xe(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.uG()
w=d.c
if(w===0)return t.a===e?t:t.mP(0)
v=new Uint16Array(s)
A.aEu(t.b,s,d.b,w,v)
u=A.rR(s,v)
return new A.mq(u===0?!1:e,v,u)},
ad(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.aaS(e,v)
if(A.bR2(u.b,t,e.b,w)>=0)return u.Xe(e,v)
return e.Xe(u,!v)},
am(d,e){var w,v,u=this,t=u.c
if(t===0)return e.mP(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.aaS(e,v)
if(A.bR2(u.b,t,e.b,w)>=0)return u.Xe(e,v)
return e.Xe(u,!v)},
aS(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.uG()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.dRq(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.rR(w,t)
return new A.mq(q===0?!1:r,t,q)},
ay4(d){var w,v,u,t
if(this.c<d.c)return $.uG()
this.ay5(d)
w=$.dDm.bO()-$.acV.bO()
v=A.dDo($.dDl.bO(),$.acV.bO(),$.dDm.bO(),w)
u=A.rR(w,v)
t=new A.mq(!1,v,u)
return this.a!==d.a&&u>0?t.mP(0):t},
aFv(d){var w,v,u,t=this
if(t.c<d.c)return t
t.ay5(d)
w=A.dDo($.dDl.bO(),0,$.acV.bO(),$.acV.bO())
v=A.rR($.acV.bO(),w)
u=new A.mq(!1,w,v)
if($.dDn.bO()>0)u=u.WH(0,$.dDn.bO())
return t.a&&u.c>0?u.mP(0):u},
ay5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.dRm&&d.c===$.dRo&&g.b===$.dRl&&d.b===$.dRn)return
w=d.b
v=d.c
u=16-D.m.gCK(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.dRk(w,v,u,t)
r=new Uint16Array(f+5)
q=A.dRk(g.b,f,u,r)}else{r=A.dDo(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.dDp(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.bR2(r,q,n,m)>=0){k&2&&C.bI(r)
r[q]=1
A.aEu(r,l,n,m,r)}else{k&2&&C.bI(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aEu(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.eiB(p,r,i);--o
A.dRq(h,j,0,r,o,s)
if(r[i]<h){m=A.dDp(j,s,o,n)
A.aEu(r,l,n,m,r)
while(--h,r[i]<h)A.aEu(r,l,n,m,r)}--i}$.dRl=g.b
$.dRm=f
$.dRn=w
$.dRo=v
$.dDl.b=r
$.dDm.b=l
$.acV.b=s
$.dDn.b=u},
gF(d){var w,v,u,t=new A.bR3(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.bR4().$1(w)},
t(d,e){if(e==null)return!1
return e instanceof A.mq&&this.ag(0,e)===0},
gCK(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gCK(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a2(d,e){var w
if(e.c===0)throw C.y(B.J4)
w=this.aFv(e)
if(w.a)w=e.a?w.am(0,e):w.ad(0,e)
return w},
aSj(d){var w,v
if(d<0)throw C.y(C.cZ("Exponent must not be negative: "+d,null))
if(d===0)return $.SJ()
w=$.SJ()
for(v=this;d!==0;){if((d&1)===1)w=w.aS(0,v)
d=D.m.hN(d,1)
if(d!==0)v=v.aS(0,v)}return w},
gbZL(){var w,v
if(this.c<=3)return!0
w=this.a9(0)
if(!isFinite(w))return!1
v=this.ag(0,A.ZN(w))
return v===0},
a9(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
Ex(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gCK(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.hN(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.bR5(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.bR6(w)
if(J.z(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.nL(D.bl.gd0(w)).getFloat64(0,!0)},
n(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.n(-r.b[0])
return D.m.n(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.mP(0):r
while(v.c>1){u=$.dIc()
if(u.c===0)C.aE(B.J4)
t=v.aFv(u).n(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.ay4(u)}w.push(D.m.n(v.b[0]))
if(q)w.push("-")
return new C.e4(w,x.hF).hV(0)},
$ieV:1}
A.bfW.prototype={}
A.bfV.prototype={}
A.a3t.prototype={}
A.Tm.prototype={
pV(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.api()
if(v<0||v>w)C.aE(C.fr(v,0,w,q,q))
if(t.ZA(d,v)!=null)return new A.a3t(r.b)
s=D.b.aK(d,r.b).toLowerCase()
if(!D.b.S("</a2ui-json>",s)){v=$.e1Z()
v=v.b.test(s)}else v=!0
if(v)return new A.a3t(q)}++r.b}return new A.a3t(q)}}
A.b6s.prototype={}
A.b6r.prototype={}
A.dh9.prototype={}
A.cqf.prototype={
aO6(d){var w,v=this
v.yy()
w=v.bvc(!1)
v.yy()
if(v.e<v.f)v.qk("unexpected text after the JSON value")
return w},
a_P(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.H1()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.byJ()
if(u==="[")return o.ba_()
if(u==='"')return o.aIl(!1,e)
if(u==="-"||A.epl(u))return o.byH()
for(t=0;t<3;++t){s=B.chs[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.dR(w,r,v)){o.e=s
return q}}o.qk("unexpected character '"+u+"'")},
bvc(d){return this.a_P(d,!1)},
aDu(d){return this.awH(new A.cqh(this,d),x.G)},
byJ(){return this.aDu(null)},
awH(d,e){var w=d.$0()
return w},
bE9(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.I(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.yy()
p=m.e
if(p>=s){m.H1()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qk("expected a key")
v=m.aIl(!1,!m.w)
m.yy()
if(m.e>=s)m.H1()
if(t[m.e]!==":")m.qk("expected ':' after key '"+C.n(v)+"'");++m.e
m.yy()
if(!m.w)if(!(r&&J.z(v,"value"))){p=q&&J.z(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.au4(J.z(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aDu(v)
else p=m.a_P(!1,B.dGg.k(0,v)&&!m.w)
J.bq(w,v,p)}finally{if(u)m.w=!1}m.yy()
p=m.e
if(p>=s){m.H1()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qk("expected ',' or '}'")}},
au4(d,e){return this.awH(new A.cqg(this,e,d),x.W)},
ba_(){return this.au4(!1,!1)},
bE8(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cqi(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.yy()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qk("expected ',' or ']'")}o.yy()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a_P(!1,d)}catch(p){if(C.a1(p) instanceof A.dh9)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a_P(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
btg(d){this.H1()
this.r=!0
return d},
btf(d){return this.btg(d,x.z)},
aIl(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.er("")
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
continue}r=C.bg(D.b.Y(v,p+2,t),16)
if(r==null)q.qk("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.e1t()
t=D.b.Y(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.f8(r)
o.a+=p
q.e+=4
break A}q.qk("invalid escape '\\"+s+"'")}p=q.e+=2}q.H1()},
byH(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.fu("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Y(p,q,r.e)
s=C.bg(t,null)
if(s==null)s=C.u2(t)
if(s!=null){p=$.e32()
p=!p.b.test(t)}else p=!0
if(p)r.qk("invalid number '"+t+"'")
if(!isFinite(s))r.qk("number '"+t+"' is out of range")
return s},
yy(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.fu(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
H1(){this.qk("unexpected end of the JSON text")},
qk(d){return C.aE(C.ey("Invalid JSON: "+d,this.a,this.e))}}
A.bkY.prototype={}
A.b6t.prototype={
c6c(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.h7($.e3T().CC(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.eCl(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Y(d,v,p)
if(D.b.cR(o,"`")){n=C.W("`+$",!0,!1,!1,!1)
o=C.aa(o,n,"")}n=D.b.u(o)
m=$.dz7()
n=C.h9(n,m,"",0)
l=$.dzc()
k=D.b.u(C.h9(n,l,"",0))
n=$.dzj().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.Es(k))
s=p+s[0].length
j=new A.Tm(s,s).pV(d).a
if(j==null){s=D.b.u(D.b.aK(d,s))
s=C.h9(s,m,"",0)
k=D.b.u(C.h9(s,l,"",0))
s=n.test(k)?"":k
p=$.ape()
i.push(new A.HM(D.b.u(C.aa(s,p,"")),!1))
return i}s=D.b.u(D.b.Y(d,s,j))
s=C.h9(s,m,"",0)
k=D.b.u(C.h9(s,l,"",0))
s=n.test(k)?"":k
p=$.ape()
i.push(new A.HM(D.b.u(C.aa(s,p,"")),!0))
s=$.api()
if(j<0||j>w)C.aE(C.fr(j,0,w,null,null))
s=s.ZA(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.dVV(i,D.b.aK(d,v))
return i},
bRw(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.dFT(d),k=$.ape(),j=D.b.u(C.aa(l,k,""))
if(J.at(j)===0)throw C.y(A.dJl("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.ezh(j)}catch(u){l=C.a1(u)
if(x.lW.b(l)){v=l
throw C.y(A.dJl("The direct JSON block is not JSON: "+J.SM(v)+" at offset "+C.n(J.dJb(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.aE(A.ko("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.aoq(l)
o.d!==$&&C.ba()
t=o.d=new A.bkY(l)}l=C.a([],x.k)
k=J.aj(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.q()){p=k.gC(k)
if(!q.b(p))C.aE(A.cy("A direct JSON payload must be a list of message objects, got "+J.b4(p).n(0)+".",n,"VALIDATION_FAILED",B.aD,n,n,n))
l.push(D.c.gd2(A.e4U(C.a([p],s),r).a))}return l},
gtn(){return this.a}}
A.b6u.prototype={
apr(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.ko("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.aoq(k)
v=A.e4V(w)
u=A.aWG(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.oL(k[r].gBc())
q.toString
t.push(s.a(q))}t.push(v)
p=A.eqK(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.X.bp(v,l)],x.s)
n=J.x(p,"$defs")
if(x.f.b(n)&&J.ct(n))o.push("### Common Types Schema:\n"+D.X.bp(p,l))
m=w.ag(0,B.bQ)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.erg(o)},
Vv(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.J)(s),++p){w=A.oL(s[p].gBc())
w.toString
w=C.a(["### Catalog Schema:\n"+D.X.bp(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a3(v,"\n\n"))}return D.c.a3(t,"\n\n")},
aps(){return this.Vv(null)},
Vw(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bC(w[t],A.ez3(),u)
s=C.G(s,s.$ti.i("as.E"))
r=new C.er("")
q=new C.aJS("  ",0,r,[],C.aWH())
q.wI(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a3(p,"\n\n")},
apt(){return this.Vw(null)},
gtn(){return this.a}}
A.b9u.prototype={}
A.boF.prototype={
c2g(d,e,f){var w,v,u={}
u.a=null
w=new A.boG(this,!0,d,new A.boH(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.p()}}}
A.bDg.prototype={}
A.Df.prototype={}
A.Or.prototype={}
A.Es.prototype={$iOr:1}
A.HM.prototype={}
A.a2s.prototype={}
A.Gc.prototype={
gc64(){var w,v=this,u=$.e3A()
C.fR(v)
w=u.a.get(v)
if(w==null){w=D.c.cq(B.cqi,v.a,new A.b2L())
u.m(0,v,w)
u=w}else u=w
return u}}
A.aXR.prototype={
bkO(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.aXS(),j=C.ay(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.aoq(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.tK(B.cqh,0,x.lj),v=J.aj(w.a),w=w.b,s=new C.o4(v,w);s.q();){r={}
q=s.c
q=q>=0?new C.V(w+q,v.gC(v)):C.aE(C.eo())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aT(0,new A.aXU(r,k))){j=C.ay(x.N)
for(w=J.aj(r.a);w.q();)j.E(0,w.gC(w).a)
throw C.y(A.cy(j.a===1?"Example turn "+(m+1)+" is written in "+j.gd2(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a3(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aD,l,l,l))}}return t}}
A.aY_.prototype={
b4o(d,e,f,g){var w,v,u,t,s,r=this
r.bDv(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.J)(w),++t)A.eCy(u,w[t])
if(s!==0)r.f=A.dW8(r.e.c)},
bFG(d){return this.d},
bDv(d){return}}
A.bs9.prototype={
apr(){return""},
Vv(d){return""},
aps(){return this.Vv(null)},
Vw(d){return""},
apt(){return this.Vw(null)}}
A.a9I.prototype={
cQ(d){var w,v,u,t,s,r,q,p,o,n=J.kJ(d)
if(n.length===0)return C.a([],x.s)
for(w=C.tK(n,0,x.i),v=J.aj(w.a),w=w.b,u=new C.o4(v,w);u.q();){t=u.c
t=t>=0?new C.V(w+t,v.gC(v)):C.aE(C.eo())
s=t.a
r=null
q=t.b
r=q
p=s
this.bfa(r,p)}o=C.ay(x.N)
this.bmK(new A.bwe(this,n,o))
w=C.G(o,o.$ti.c)
return w},
aMp(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cz(d,x.N),f=C.G(g,C.N(g).c)
for(g=f.length,w=i.b,v=i.y,u=x.s,t=i.w,s=0;s<f.length;f.length===g||(0,C.J)(f),++s){r=f[s]
if(t.k(0,r))continue
q=i.e
q===$&&C.f()
p=q.a.a.h(0,r)
if(p==null)continue
o=p.Q
q=o.a
if(q.a===0)continue
n=p.y
m=A.dEh(new A.bwf(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.q
k=k.gR(k)
while(k.q()){j=k.gC(k)
if(q.U(0,j)&&!m.k(0,j))l.push(j)}D.c.eL(l)
if(l.length!==0)throw C.y(A.BD("Component '"+D.c.gP(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aD,h,h,h))
A.eni(p,w,n)}i.aRm(new C.Y(f,new A.bwg(i),C.a0(f).i("Y<1>")))},
aRm(d){var w,v,u
for(w=C.cz(d,x.N),w=C.dc(w,w.r,C.N(w).c),v=w.$ti.c;w.q();){u=w.d
this.azt(u==null?v.a(u):u)}},
p(){if(!this.f){var w=this.e
w===$&&C.f()
w.a.p()}this.ay1()},
bmL(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bGe(s)
throw v}finally{if(--u.at===0){D.c.a4(t)
u.ay1()}}if(u.at===0)u.bGH()
return w},
bmK(d){return this.bmL(d,x.z)},
bGH(){var w,v=this.r
if(v.length===0)return
w=C.G(v,x.m4)
D.c.a4(v)
v=this.e
v===$&&C.f()
v.c3f(w)},
aw4(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.f()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cy("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aD,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aAl(q):r
w=new A.bvT(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.f()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a13(C.a([new A.oQ(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.f()
p.a.a4L(q)}},
beV(d){return this.aw4(d,!1)},
bac(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.f()
w=w.a.a.h(0,v)==null&&this.aua(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bGe(d){var w
for(w=this.Q;w.length>d;)A.dVN(w.pop())},
o1(d){if(this.at>0)this.Q.push(d)},
aHk(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.o1(new A.bw9(w,d))}else{v.H(0,d)
w.o1(new A.bwa(w,d))}},
aHn(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.o1(new A.bwb(v,d))}else{w.H(0,d)
v.o1(new A.bwc(v,d))}},
byo(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.G(a5,C.N(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.I(x.N,x.c1)
w.m(0,a4,v)
a1.o1(new A.bw4(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.cT(v),s=0;s<a3.length;a3.length===u||(0,C.J)(a3),++s){r=a3[s]
if(!t.U(v,r))w.push(r)}if(w.length===0)return
if(a1.w.k(0,a4))q=a2
else{u=a1.e
u===$&&C.f()
q=u.a.a.h(0,a4)}p=q==null?a2:q.Q
u=x.N
o=C.I(u,x.S)
n=p==null
if(!n){m=C.ay(u)
for(l=w.length,k=p.a,s=0;s<w.length;w.length===l||(0,C.J)(w),++s){r=w[s]
if(k.U(0,r))m.E(0,r)}if(m.a!==0)for(u=C.tK(new C.bp(k,C.N(k).i("bp<1>")),0,u),l=J.aj(u.a),u=u.b,k=new C.o4(l,u);k.q();){j=k.c
j=j>=0?new C.V(u+j,l.gC(l)):C.aE(C.eo())
i=j.a
r=a2
h=j.b
r=h
g=i
if(!m.k(0,r))continue
o.m(0,r,g)
if(o.a===m.a)break}}for(u=w.length,m=x.P,l=x.b,s=0;s<w.length;w.length===u||(0,C.J)(w),++s){r=w[s]
f=n?a2:p.a.h(0,r)
if(f==null)t.m(v,r,a2)
else{k=o.h(0,r)
if(k==null)k=p.a.a
j=f.b
e=A.a1s(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.f()
t.m(v,r,new C.aOb([d,l.a(A.a1s(a0.cg())),k,e,j]))}}a1.o1(new A.bw5(w,v))},
byp(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.ay(x.N)
s.m(0,d,r)
t.o1(new A.bw6(t,d))}s=C.a([],x.s)
for(w=C.dc(e,e.r,C.N(e).c),v=w.$ti.c;w.q();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.o1(new A.bw7(r,s))},
azt(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.o1(new A.bw2(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.o1(new A.bw3(v,d,w))},
QE(d){var w,v=this,u=v.at>0?v.bM2(d):null
try{v.a13(C.a([d],x.k))}catch(w){if(u!=null)A.dVN(u)
throw w}if(u!=null)v.o1(u)},
a13(d){return A.dEh(new A.bw8(this,d))},
bM2(d){var w,v,u,t,s=this.e
s===$&&C.f()
w=s.a
s={}
s.a=null
v=d instanceof A.oQ
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bwd(s,w)}if(d instanceof A.AT)return this.bg6(d)
if(d instanceof A.JO)return this.bhW(d)
return null},
bg6(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
a3===$&&C.f()
w=a3.a.a.h(0,a2)
if(w==null)return a1
v=w.Q
u=C.a([],x.l4)
a3=x.N
t=C.ay(a3)
for(s=a4.c,r=s.length,q=x.b,p=x.P,o=v.a,n=0;n<s.length;s.length===r||(0,C.J)(s),++n){m=s[n]
l=J.x(m,"id")
if(typeof l=="string"){k=o.h(0,l)
j=k==null
if(!j&&A.edW(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.c_
else{h=A.a1s(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.f()
j=j.cg()}u.push(new A.aFy(l,k,i,h,q.a(A.a1s(j))))}}if(u.length===0)return a1
s=v.y
g=C.I(a3,x.S)
if(t.a!==0)for(a3=C.tK(new C.bp(o,C.N(o).i("bp<1>")),0,a3),r=J.aj(a3.a),a3=a3.b,q=new C.o4(r,a3);q.q();){p=q.c
p=p>=0?new C.V(a3+p,r.gC(r)):C.aE(C.eo())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.m(0,e,a0)
if(g.a===t.a)break}return new A.bvZ(this,a2,u,g,new A.bxc(s))},
bhW(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.f()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.eqE(a3==null?"/":a3)
u=w.z.fK(0,"/")
if(v.length===0)return new A.bw_(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.enk(s,o)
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
i=D.c.dN(v,0,r)
h=t.b(s)?J.at(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.tK(J.il(s),0,x.N),t=J.aj(a3.a),a3=a3.b,p=new C.o4(t,a3);p.q();){m=p.c
m=m>=0?new C.V(a3+m,t.gC(t)):C.aE(C.eo())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bw0(q,this,a2,i,o,h)}return a0},
bis(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.f()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.e44(q,u)
if(t!=null)q.e.lN(u)}else t=null
v=t
try{r.a13(C.a([d],x.k))}catch(s){if(v!=null)w.ajq(v)
throw s}if(v==null)return
r.as.E(0,v)
r.o1(new A.bw1(r,w,v))},
ay1(){var w,v,u,t
for(w=this.as,v=C.dc(w,w.r,w.$ti.c),u=v.$ti.c;v.q();){t=v.d;(t==null?u.a(t):t).p()}w.a4(0)},
b9U(d,e){var w,v=this,u=d[e],t=A.do3(u)
if(t==null){w=u instanceof A.z5
if(w&&v.f){v.beV(u)
w=v.r
w.push(u)
v.o1(D.c.gc4s(w))}else if(w&&v.bac(u,d,e))v.aw4(u,!0)
else v.QE(u)
return null}w=u instanceof A.zn
if(!w)v.byo(t,A.dTE(u))
A:{if(u instanceof A.oQ){v.beX(u)
v.QE(u)
v.aHn(t,!1)
break A}if(w){v.bis(u)
v.aHk(t,!1)
v.aHn(t,!0)
v.azt(t)
return t}w=v.e
w===$&&C.f()
w=w.a.a.h(0,t)==null&&v.aua(t,d,e)
if(w){v.bab(t,d,e)
break A}v.QE(u)}v.byp(t,A.dTE(u))
return t},
beX(d){var w=null,v=d.c
if(v==null||D.c.aT(this.a,new A.bvV(v)))return
throw C.y(A.cy("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.dM(this.a,new A.bvW(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aD,w,w,w))},
aua(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a0(e).c
if(C.ce(e,0,C.cS(f,"count",x.S),w).aT(0,new A.bvS(d)))return!1
for(w=C.ce(e,f+1,null,w),v=w.$ti,w=new C.b_(w,w.gD(0),v.i("b_<as.E>")),v=v.i("as.E");w.q();){u=w.d
if(u==null)u=v.a(u)
if(A.do3(u)!==d)continue
if(u instanceof A.oQ)return!1
if(u instanceof A.zn)break}return!0},
bab(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.erC(a0,a1,a2),f=A.ent(g),e=j.aAl(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cF(0,m.gjj(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gP(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.J)(d),++o){v=new A.oQ(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.ev(u,g)
j.a13(u)}catch(l){m=C.a1(l)
if(m instanceof A.lx){t=m
J.bc(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.f()
u=u.a
k=u.a2m(0,a0)
if(k!=null){k.p()
u.e.lN(a0)}}j.QE(v)
j.QE(h)
j.aHk(a0,!0)
return}throw C.y(J.f6(w))},
aAl(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cy("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aD,s,s,s))},
bfa(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.cQh.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cy("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.dM(0,new A.bvX(),x.N).a3(0," or ")+".",w,v,B.aD,w,w,w))
if(d instanceof A.oQ){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cy("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aD,w,w,w))
if(d instanceof A.AT&&d.c.length===0)throw C.y(A.cy("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aD,w,w,w))}}
A.aFy.prototype={}
A.aqC.prototype={
a5i(d,e){return this.ax.$2(d,e)}}
A.kM.prototype={
gbH(d){return this.a}}
A.wu.prototype={
N(){return"A2uiReturnType."+this.b}}
A.apI.prototype={
N(){return"AllowedCallers."+this.b}}
A.lg.prototype={
gbH(d){return this.a}}
A.iN.prototype={}
A.hS.prototype={
gJ3(){var w,v=this,u=v.ch
if(u===$){w=A.aWG(v.f)
v.ch!==$&&C.ba()
v.ch=w
u=w}return u},
gao4(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.I(x.N,x.G)
for(v=s.x,v=v.gbP(v),v=v.gR(v);v.q();){u=v.gC(v)
w.m(0,u.a,s.GI(u.b).a)}v=s.ga99()
t=A.e6U(w,s.gJ3(),v)
s.CW!==$&&C.ba()
s.CW=t
r=t}return r},
gc55(){var w,v,u=x.z
u=C.I(u,u)
for(w=this.x,w=w.gbP(w),w=w.gR(w);w.q();){v=w.gC(w)
u.m(0,v.a,this.GI(v.b).a)}return C.kd(u,x.N,x.G)},
c54(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.GI(v).a
break A}if(v==null)break A}return w},
a4D(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.GI(v).c
break A}if(v==null){w=D.q
break A}w=null}return w},
amu(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.GI(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
GI(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.bme(d.a,d.b)
w.m(0,d,v)
w=v}else w=v
return w},
bme(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gBc(),b8=a9.grO(),b9=A.e6f(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.b2P(c4,b7,u,C.ay(s),b8,!1,t)
r=x.X
q=C.I(s,r)
p=C.ay(s)
o=J.R(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.ko("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.J)(u),++g){f=u[g]
e=J.R(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.ko("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.be(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.d0(a1)
if(J.iI(a0.gbT(a1),new A.b2T()))throw C.y(A.ko("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mo(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.aj(a2);e.q();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.b2P(c4,b7,a4,C.ay(s),b8,!0,b0)
v=C.I(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.J)(a4),++g){a5=J.x(a4[g],b4)
if(j.b(a5))for(k=J.fO(J.il(a5),s),k=k.gR(k);k.q();){i=k.gC(k)
if(q.U(0,i))v.m(0,i,q.h(0,i))}}C.bm(n)
a6=m?h:n
m=C.e1(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cY(v,new A.b2U(m))
p.kO(m)
m=$.aXl()
C.fR(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.I(s,r)
for(o=o.gbP(c4),o=o.gR(o);o.q();){l=o.gC(o)
k=l.a
if(!B.dFZ.k(0,k))m.m(0,k,l.b)}if(a6!=null)m.m(0,b1,a6)
o=C.I(s,r)
for(l=v.$ti.i("bz<1,2>"),k=new C.bz(v,l).gR(0),j=a9.at;k.q();){a8=k.d
o.m(0,a8.a,A.ar6(A.aWT(A.ar6(A.dA5(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.m(0,b4,o)
if(p.a!==0){o=C.G(p,p.$ti.c)
D.c.eL(o)
m.m(0,b5,o)}if(t.length!==0)m.m(0,"allOf",t)
r=C.I(s,r)
for(v=new C.bz(v,l).gR(0);v.q();){a8=v.d
r.m(0,a8.a,A.ar6(A.b2X(a8.b,b7),j,!1,a7,!1))}return new A.aIg(m,r,C.aAF(w,s),c1)},
ga99(){var w=this.cy
return w==null?this.cy=this.bck():w},
grO(){var w=this.f.ag(0,B.bQ)
return w>=0},
gBc(){var w,v=this,u=v.db
if(u===$){w=v.bbS()
v.db!==$&&C.ba()
v.db=w
u=w}return u},
aC(){var w=A.oL(this.gBc())
w.toString
return x.G.a(w)},
bbS(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.grO()
w=x.N
v=x.X
u=C.I(w,v)
for(t=l.at,s=J.d0(t),r=s.gbP(t),r=r.gR(r),q=l.f;r.q();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ag(0,B.bQ)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.m(0,o,A.oL(p.b))}r=l.x
u.m(0,"anyComponent",A.e6c(r.gbT(r)))
if(s.U(t,k))u.m(0,k,A.oL(s.h(t,k)))
t=l.y
t=t.gbt(t)||l.grO()
if(t){t=l.y
u.m(0,k,A.e6e(t.gbT(t)))}t=C.I(w,v)
t.m(0,"$schema",l.b)
t.m(0,"$id",l.c)
s=l.r
if(s!=null)t.m(0,"protocolVersion",s)
t.m(0,"title",l.d)
t.m(0,"description",l.e)
t.m(0,"catalogId",l.a)
t.m(0,"instructions",l.w)
s=C.I(w,v)
for(r=r.gbP(r),r=r.gR(r),p=x.G;r.q();){o=r.gC(r)
n=o.a
o=l.abs(o.b.b)
o.toString
p.a(o)
m=C.xa(null,null,w,v)
m.v(0,o)
s.m(0,n,m)}t.m(0,"components",s)
s=l.y
r=s.gbt(s)
if(r){w=C.I(w,v)
for(v=s.gbP(s),v=v.gR(v);v.q();){s=v.gC(v)
r=s.a
w.m(0,r,l.bmQ(r,s.b))}t.m(0,"functions",w)}w=u.a
if(w!==0)t.m(0,"$defs",u)
for(w=J.dj(l.ax),w=w.gR(w);w.q();){v=w.gC(w)
u=q.ag(0,B.bQ)
if(!(u>=0&&B.dGI.k(0,v.a)))t.m(0,v.a,A.oL(v.b))}return t},
bmQ(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.grO()?"@call":"call"
o.grO()
w=e.c
v=$.aXl()
C.fR(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eB(w,"$defs")?o.abs(A.b2X(w,C.a4(["$defs",o.at],x.N,x.X))):o.abs(w)
v=C.a([k],x.s)
if(A.dKg(w,o.at))v.push("args")
if(o.grO()){t=x.N
s=x.X
r=C.I(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
q=e.b
r.m(0,"returnType",q===B.nX?"void":q.b)
r.v(0,A.dA2(e))
r.m(0,n,C.a4([k,C.a4(["const",d],t,s),"args",u],t,s))
r.m(0,l,v)
return r}t=x.N
s=x.X
r=C.I(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
r.v(0,A.dA2(e))
q=C.a4(["const",d],t,s)
p=e.b
r.m(0,n,C.a4([k,q,"args",u,"returnType",C.a4(["const",p===B.nX?"void":p.b],t,s)],t,s))
r.m(0,l,v)
r.m(0,"unevaluatedProperties",!1)
return r},
abs(d){var w
if(x.f.b(d)){w=$.aXl()
C.fR(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.aiF(d):this.aJo(d)},
aiF(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(this.aiF(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.yK()
C.fR(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.x(d,p)=="string"){w=J.R(d)
v=w.h(d,p)
v.toString
C.be(v)
u=A.ar5(v,this.at,null)
t=C.I(x.N,x.X)
t.m(0,"$ref",v)
for(w=w.gbP(d),w=w.gR(w),v=u!=null;w.q();){s=w.gC(w)
r=s.a
if(B.zr.k(0,r))q=!v||!A.ar4(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.m(0,C.be(r),A.oL(s.b))}}return t}w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),this.aiF(t.b))}return w},
aJp(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(this.aJo(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.R(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.I(x.N,x.X)
t=D.b.cD(u,"#")
w.m(0,"$ref",t===-1?u:"common_types.json"+D.b.aK(u,t))
for(v=v.gbP(d),v=v.gR(v);v.q();){s=v.gC(v)
r=s.a
if(B.zr.k(0,r)){r.toString
w.m(0,C.be(r),A.oL(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.ar5(q,this.at,null)
w=C.I(x.N,x.X)
w.m(0,"$ref",q)
for(v=v.gbP(d),v=v.gR(v),s=p!=null;v.q();){r=v.gC(v)
o=r.a
if(B.zr.k(0,o))n=!s||!A.ar4(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.m(0,C.be(o),A.oL(r.b))}}return w}}v=C.I(x.N,x.X)
for(s=J.dj(d),s=s.gR(s);s.q();){r=s.gC(s)
o=r.a
o.toString
C.be(o)
r=r.b
v.m(0,o,this.aJp(r,w&&o==="properties"))}return v},
aJo(d){return this.aJp(d,!1)},
bck(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.I(h,g)
for(w=j.x,v=w.gbP(w),v=v.gR(v);v.q();){u=v.gC(v)
t=u.a
f.m(0,t,j.bIo(t,u.b))}v=C.I(h,g)
for(u=j.y,t=u.gbP(u),t=t.gR(t);t.q();){s=t.gC(t)
r=s.a
v.m(0,r,j.bIq(r,s.b))}t=C.I(h,g)
j.grO()
s=x.hq
r=C.a([],s)
for(w=J.aj(w.gbT(w));w.q();)r.push(C.a4(["$ref","#/components/"+w.gC(w)],h,h))
t.m(0,"anyComponent",C.a4(["oneOf",r,"discriminator",C.a4(["propertyName","component"],h,h)],h,x.K))
if(u.gbt(u)){w=C.a([],s)
for(u=J.aj(u.gbT(u));u.q();)w.push(C.a4(["$ref","#/functions/"+u.gC(u)],h,h))
t.m(0,i,C.a4(["oneOf",w],h,x.l_))}w=J.x(j.gJ3(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gWd()
p=j.at
u=J.d0(p)
s=J.d0(w)
do{o=t.a
n=C.ay(h)
A.a3Z(f,n)
A.a3Z(v,n)
A.a3Z(t,n)
for(r=C.dc(n,n.r,n.$ti.c),m=r.$ti.c;r.q();){l=r.d
if(l==null)l=m.a(l)
if(t.U(0,l))continue
if(s.U(w,l))t.m(0,l,A.oL(s.h(w,l)))
else if(u.U(p,l)&&!B.aqW.k(0,l)){k=A.oL(A.b2X(u.h(p,l),j.gBc()))
j.aG2(k)
t.m(0,l,k)}}}while(t.a>o)
if(A.e6i(t)&&!t.U(0,i))t.m(0,i,C.a4(["not",C.I(h,g)],h,g))
h=C.I(h,g)
h.m(0,"$schema",y.l)
if(q!=null)h.m(0,"protocolVersion",q)
h.m(0,"catalogId",j.a)
h.m(0,"instructions",j.w)
h.m(0,"components",f)
if(v.a!==0)h.m(0,"functions",v)
h.m(0,"$defs",t)
return h},
bIq(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.grO()?"@call":"call",i=e.c,h=A.oL(A.b2X(i,q.gBc()))
q.aG2(h)
if(x.G.b(h)&&J.z(J.x(h,p),o)){w=J.cT(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.m(h,n,u==null?!1:u)}w=[j]
if(A.dKg(i,q.at))w.push("args")
if(q.grO()){i=x.N
u=x.X
t=C.I(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=e.b
t.m(0,"returnType",s===B.nX?"void":s.b)
t.v(0,A.dA2(e))
t.m(0,l,C.a4([j,C.a4(["const",d],i,u),"args",h],i,u))
t.m(0,k,w)
return t}i=x.N
u=x.X
t=C.I(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=C.a4(["const",d],i,u)
r=e.b
t.m(0,l,C.a4([j,s,"args",h,"returnType",C.a4(["const",r===B.nX?"void":r.b],i,u)],i,u))
t.m(0,k,w)
t.m(0,n,!1)
return t},
bIo(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.GI(e),i=j.a,h=$.aXl(),g=e.b
C.fR(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.oL(j.b)
h.toString
x.G.a(h)
o.a1z(h,!0,w)
g=J.cT(h)
g.H(h,"id")
g.H(h,n)
g=x.N
v=x.X
u=C.I(g,v)
o.afv(u,"ComponentId")
t=J.R(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.I(g,v)
r.m(0,"id",u)
r.m(0,n,C.a4(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.aj(q==null?D.kd:q)
while(q.q()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.I(g,v)
g.m(0,"type","object")
if(t.U(i,k))g.m(0,k,t.h(i,k))
g.m(0,"properties",r)
g.m(0,l,h)
h=s==null
if(!h||!o.grO())g.m(0,m,h?!1:s)
return g},
a1z(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.aj(d);w.q();)q.bFV(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.R(d)
if(typeof v.h(d,p)=="string"){u=C.be(v.h(d,p))
v.cY(d,new A.b31())
w=A.dA3(u)
q.afv(d,w==null?D.c.gal(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.yK()
C.fR(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.be(v.h(d,o))
v.cY(d,new A.b32(A.ar5(u,q.at,null)))
v.m(d,"$ref",u)
return}s=A.dA3(v.h(d,"$ref"))
if(s!=null){v=J.x(q.gJ3(),"$defs")
v.toString
v=J.eB(x.G.a(v),D.c.gP(s.split("/")))}else v=!1
if(v)q.afv(d,s)}for(v=J.dj(d),v=v.gR(v);v.q();){t=v.gC(v)
r=t.b
q.a1z(r,w&&J.z(t.a,"properties"),f)}}},
aG2(d){return this.a1z(d,!1,!1)},
bFV(d,e){return this.a1z(d,!1,e)},
afv(d,e){var w,v,u="description",t=J.cT(d)
t.m(d,"$ref","#/$defs/"+e)
if(t.U(d,u)||D.b.k(e,"/"))return
w=J.x(this.gJ3(),"$defs")
w.toString
v=J.x(x.G.a(w),e)
if(x.f.b(v)&&typeof J.x(v,u)=="string")t.m(d,u,J.x(v,u))},
biq(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.R(q)
if(p.gae(q))return q
w=new A.b2S(r)
v=r.x
u=r.y
t=w.$3(v.gel(v),u.gel(u),r.z)
s=w.$3(d,e,f)
u=C.I(x.N,x.X)
for(q=p.gbP(q),q=q.gR(q);q.q();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.m(0,v,p.b)}return u},
bEC(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.ay(x.N),i=C.G(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.R(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.R(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.S(o,"#/"))n=o
else{m=D.b.S(o,u)
n=m?D.b.aK(o,t):null}if(n!=null&&D.b.S(n,"#/$defs/")){m=D.c.gP(D.b.aK(n,8).split("/"))
m=C.aa(m,"~1","/")
l=C.aa(m,"~0","~")
if(j.E(0,l)&&r.U(s,l))i.push(r.h(s,l))}}D.c.v(i,p.gel(q))}}return j}}
A.aIg.prototype={}
A.bYp.prototype={}
A.b57.prototype={
aC(){var w=this.b?"@path":"path"
return C.a4([w,this.a],x.N,x.z)}}
A.MZ.prototype={
c5M(d){var w=this,v=d==null?w.e:d,u=C.I(x.N,x.z),t=v?"@call":"call"
u.m(0,t,w.a)
u.m(0,"args",w.b)
if(!v){t=w.c
u.m(0,"returnType",t===B.nX?"void":t.b)}if(v&&w.d!=null)u.m(0,"catalogId",w.d)
return u},
aC(){return this.c5M(null)},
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
$3$bodyColor$decorationColor$displayColor(d,e,f){return this.a.$3$bodyColor$decorationColor$displayColor(d,e,f)},
$1$fontFamily(d){return this.a.$1$fontFamily(d)},
$1$fontFamilyFallback(d){return this.a.$1$fontFamilyFallback(d)},
$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return this.a.$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4)},
$2$maxScaleFactor$minScaleFactor(d,e){return this.a.$2$maxScaleFactor$minScaleFactor(d,e)},
$3$padding$textScaler$viewPadding(d,e,f){return this.a.$3$padding$textScaler$viewPadding(d,e,f)},
$3$forgottenChildren(d,e,f){return this.a.$3$forgottenChildren(d,e,f)},
$2$after(d,e){return this.a.$2$after(d,e)},
$1$alpha(d){return this.a.$1$alpha(d)},
$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$minimum(d){return this.a.$1$minimum(d)},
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
$3$textDirection(d,e,f){return this.a.$3$textDirection(d,e,f)},
$2$primaryTextTheme$textTheme(d,e){return this.a.$2$primaryTextTheme$textTheme(d,e)},
$1$brightness(d){return this.a.$1$brightness(d)},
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
$2$initialRestore(d,e){return this.a.$2$initialRestore(d,e)},
$3$curve$duration(d,e,f){return this.a.$3$curve$duration(d,e,f)},
$1$hasImplicitScrolling(d){return this.a.$1$hasImplicitScrolling(d)},
$3$cancel$down$reason(d,e,f){return this.a.$3$cancel$down$reason(d,e,f)},
$1$move(d){return this.a.$1$move(d)},
$2$down$up(d,e){return this.a.$2$down$up(d,e)},
$1$down(d){return this.a.$1$down(d)},
$3$debugReport(d,e,f){return this.a.$3$debugReport(d,e,f)},
$1$colorSpace(d){return this.a.$1$colorSpace(d)},
$5$alpha$blue$colorSpace$green$red(d,e,f,g,h){return this.a.$5$alpha$blue$colorSpace$green$red(d,e,f,g,h)},
$2$reversed(d,e){return this.a.$2$reversed(d,e)},
$2$bottom$top(d,e){return this.a.$2$bottom$top(d,e)},
$2$left$right(d,e){return this.a.$2$left$right(d,e)},
$1$padding(d){return this.a.$1$padding(d)},
$2$hitTest$paintTransform(d,e){return this.a.$2$hitTest$paintTransform(d,e)},
$3$crossAxisPosition$mainAxisPosition(d,e,f){return this.a.$3$crossAxisPosition$mainAxisPosition(d,e,f)},
$2$hitTest$paintOffset(d,e){return this.a.$2$hitTest$paintOffset(d,e)},
$2$cabecalho(d,e){return this.a.$2$cabecalho(d,e)},
$5$pesoBase$tamanho(d,e,f,g,h){return this.a.$5$pesoBase$tamanho(d,e,f,g,h)},
$4$italico(d,e,f,g){return this.a.$4$italico(d,e,f,g)},
$4$destaque(d,e,f,g){return this.a.$4$destaque(d,e,f,g)},
$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i){return this.a.$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i)},
$4$axis$rect(d,e,f,g){return this.a.$4$axis$rect(d,e,f,g)},
$2$tamanho(d,e){return this.a.$2$tamanho(d,e)},
$4$chave$filhos$icone$titulo(d,e,f,g){return this.a.$4$chave$filhos$icone$titulo(d,e,f,g)},
$2$reverse(d,e){return this.a.$2$reverse(d,e)},
$2$textDirection(d,e){return this.a.$2$textDirection(d,e)},
$1$iconColor(d){return this.a.$1$iconColor(d)},
$2$maxWidth$minWidth(d,e){return this.a.$2$maxWidth$minWidth(d,e)},
$2$maxHeight$minHeight(d,e){return this.a.$2$maxHeight$minHeight(d,e)},
$1$iconTheme(d){return this.a.$1$iconTheme(d)},
$1$side(d){return this.a.$1$side(d)},
$1$color(d){return this.a.$1$color(d)},
$2$color$fontSize(d,e){return this.a.$2$color$fontSize(d,e)},
$3$padding$viewInsets$viewPadding(d,e,f){return this.a.$3$padding$viewInsets$viewPadding(d,e,f)},
$1$withDelay(d){return this.a.$1$withDelay(d)},
$4$borderRadius$circularity$eccentricity$side(d,e,f,g){return this.a.$4$borderRadius$circularity$eccentricity$side(d,e,f,g)},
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
$1$fontWeight(d){return this.a.$1$fontWeight(d)},
$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g){return this.a.$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g)},
$3$icone$onPressed$tooltip(d,e,f){return this.a.$3$icone$onPressed$tooltip(d,e,f)},
$1$maxScaleFactor(d){return this.a.$1$maxScaleFactor(d)},
$1$isSlider(d){return this.a.$1$isSlider(d)},
$3$isDiscrete$parentBox$sliderTheme(d,e,f){return this.a.$3$isDiscrete$parentBox$sliderTheme(d,e,f)},
$1$maxWidth(d){return this.a.$1$maxWidth(d)},
$1$selectable(d){return this.a.$1$selectable(d)},
$2$value(d,e){return this.a.$2$value(d,e)},
$1$details(d){return this.a.$1$details(d)},
$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n)},
$1$context(d){return this.a.$1$context(d)},
$2$onTimeout(d,e){return this.a.$2$onTimeout(d,e)},
$3$3$body$method$url(d,e,f,g,h,i){return this.a.$3$3$body$method$url(d,e,f,g,h,i)},
$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l){return this.a.$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l)},
$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k){return this.a.$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k)},
$1$app(d){return this.a.$1$app(d)},
$1$remoteConfigValues(d){return this.a.$1$remoteConfigValues(d)},
$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j){return this.a.$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j)},
$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$1$floatingActionButtonScale(d){return this.a.$1$floatingActionButtonScale(d)},
$1$removeBottom(d){return this.a.$1$removeBottom(d)},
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
$3$foregroundColor$iconSize$overlayColor(d,e,f){return this.a.$3$foregroundColor$iconSize$overlayColor(d,e,f)},
$1$textScaler(d){return this.a.$1$textScaler(d)},
$1$inherit(d){return this.a.$1$inherit(d)},
$1$scrollbars(d){return this.a.$1$scrollbars(d)},
$2$body(d,e){return this.a.$2$body(d,e)},
$6$aoEnviar$autofill$controller$hint$icone$teclado(d,e,f,g,h,i){return this.a.$6$aoEnviar$autofill$controller$hint$icone$teclado(d,e,f,g,h,i)},
$5$autofill$controller$hint$icone$teclado(d,e,f,g,h){return this.a.$5$autofill$controller$hint$icone$teclado(d,e,f,g,h)},
$7$aoEnviar$autofill$controller$hint$icone$obscure$sufixo(d,e,f,g,h,i,j){return this.a.$7$aoEnviar$autofill$controller$hint$icone$obscure$sufixo(d,e,f,g,h,i,j)},
$2$headers(d,e){return this.a.$2$headers(d,e)},
$3$body$headers(d,e,f){return this.a.$3$body$headers(d,e,f)},
$2$signOutReason(d,e){return this.a.$2$signOutReason(d,e)},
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
$1$scaffoldBackgroundColor(d){return this.a.$1$scaffoldBackgroundColor(d)},
$2$mode(d,e){return this.a.$2$mode(d,e)},
$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j)},
$4$opcoes$selecionados$titulo$unica(d,e,f,g){return this.a.$4$opcoes$selecionados$titulo$unica(d,e,f,g)},
$3$opcoes$selecionados$titulo(d,e,f){return this.a.$3$opcoes$selecionados$titulo(d,e,f)},
$5$buscavel$opcoes$selecionados$titulo$vazio(d,e,f,g,h){return this.a.$5$buscavel$opcoes$selecionados$titulo$vazio(d,e,f,g,h)},
$5$buscavel$opcoes$selecionados$titulo$unica(d,e,f,g,h){return this.a.$5$buscavel$opcoes$selecionados$titulo$unica(d,e,f,g,h)},
$3$body$headers$method(d,e,f){return this.a.$3$body$headers$method(d,e,f)},
$2$viewInsets$viewPadding(d,e){return this.a.$2$viewInsets$viewPadding(d,e)},
$1$borderRadius(d){return this.a.$1$borderRadius(d)},
$1$hour(d){return this.a.$1$hour(d)},
$2$color$height(d,e){return this.a.$2$color$height(d,e)},
$2$fillColor$hintText(d,e){return this.a.$2$fillColor$hintText(d,e)},
$1$errorText(d){return this.a.$1$errorText(d)},
$1$minute(d){return this.a.$1$minute(d)},
$6$animation$controller$max$min$target$tween(d,e,f,g,h,i){return this.a.$6$animation$controller$max$min$target$tween(d,e,f,g,h,i)},
$2$newRoute$oldRoute(d,e){return this.a.$2$newRoute$oldRoute(d,e)},
$1$5(d,e,f,g,h,i){return this.a.$1$5(d,e,f,g,h,i)},
$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g){return this.a.$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g)},
$2$isClosing(d,e){return this.a.$2$isClosing(d,e)},
$1$reversed(d){return this.a.$1$reversed(d)},
$2$imperativeRemoval(d,e){return this.a.$2$imperativeRemoval(d,e)},
$3$error$errorText$hintText(d,e,f){return this.a.$3$error$errorText$hintText(d,e,f)},
$3$enabled$suffixIcon$suffixIconConstraints(d,e,f){return this.a.$3$enabled$suffixIcon$suffixIconConstraints(d,e,f)},
$1$fillColor(d){return this.a.$1$fillColor(d)},
$4$overscroll$physics$platform$scrollbars(d,e,f,g){return this.a.$4$overscroll$physics$platform$scrollbars(d,e,f,g)},
$1$acertou(d){return this.a.$1$acertou(d)},
$1$assunto(d){return this.a.$1$assunto(d)},
$2$assunto$temaCentral(d,e){return this.a.$2$assunto$temaCentral(d,e)},
$2$rotulo(d,e){return this.a.$2$rotulo(d,e)},
$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j)},
$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k){return this.a.$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k)},
$3$backgroundColor$foregroundColor$overlayColor(d,e,f){return this.a.$3$backgroundColor$foregroundColor$overlayColor(d,e,f)},
$4$cor(d,e,f,g){return this.a.$4$cor(d,e,f,g)},
$2$orElse(d,e){return this.a.$2$orElse(d,e)},
$3$composing$selection$text(d,e,f){return this.a.$3$composing$selection$text(d,e,f)},
$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n)},
$1$isTakingPicture(d){return this.a.$1$isTakingPicture(d)},
$2$imageFormatGroup(d,e){return this.a.$2$imageFormatGroup(d,e)},
$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j){return this.a.$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j)},
$1$errorDescription(d){return this.a.$1$errorDescription(d)},
$1$deviceOrientation(d){return this.a.$1$deviceOrientation(d)},
$2$fontSize$fontWeight(d,e){return this.a.$2$fontSize$fontWeight(d,e)},
$1$fontSize(d){return this.a.$1$fontSize(d)},
$3$color$fontFamily$fontSize(d,e,f){return this.a.$3$color$fontFamily$fontSize(d,e,f)},
$2$color$fontWeight(d,e){return this.a.$2$color$fontWeight(d,e)},
$1$fontStyle(d){return this.a.$1$fontStyle(d)},
$2$color$decoration(d,e){return this.a.$2$color$decoration(d,e)},
$1$decoration(d){return this.a.$1$decoration(d)},
$3$backgroundColor$color$fontFamily(d,e,f){return this.a.$3$backgroundColor$color$fontFamily(d,e,f)},
$3$dica$icone$onTap(d,e,f){return this.a.$3$dica$icone$onTap(d,e,f)},
$3$1$count(d,e,f,g){return this.a.$3$1$count(d,e,f,g)},
$5$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h){return this.a.$5$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h)},
$3$controller$placeholder$rotulo(d,e,f){return this.a.$3$controller$placeholder$rotulo(d,e,f)},
$6$autofill$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h,i){return this.a.$6$autofill$controller$mascara$placeholder$rotulo$teclado(d,e,f,g,h,i)},
$5$autofill$controller$maiusculas$placeholder$rotulo(d,e,f,g,h){return this.a.$5$autofill$controller$maiusculas$placeholder$rotulo(d,e,f,g,h)},
$7$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado(d,e,f,g,h,i,j){return this.a.$7$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado(d,e,f,g,h,i,j)},
$3$colunas$construir$total(d,e,f){return this.a.$3$colunas$construir$total(d,e,f)},
$6(d,e,f,g,h,i){return this.a.$6(d,e,f,g,h,i)},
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
$1$locationSettings(d){return this.a.$1$locationSettings(d)},
$1$minhaNota(d){return this.a.$1$minhaNota(d)},
$1$progresso(d){return this.a.$1$progresso(d)},
$1$episodio(d){return this.a.$1$episodio(d)},
$1$temporada(d){return this.a.$1$temporada(d)},
$2$progresso$status(d,e){return this.a.$2$progresso$status(d,e)},
$2$preload(d,e){return this.a.$2$preload(d,e)},
$3$color$fontSize$fontWeight(d,e,f){return this.a.$3$color$fontSize$fontWeight(d,e,f)},
$2$fontSize$height(d,e){return this.a.$2$fontSize$height(d,e)},
$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j){return this.a.$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j)},
$3$color$fontSize$fontStyle(d,e,f){return this.a.$3$color$fontSize$fontStyle(d,e,f)},
$3$backgroundColor$color$shadows(d,e,f){return this.a.$3$backgroundColor$color$shadows(d,e,f)},
$3$backgroundColor$fontFamily$fontSize(d,e,f){return this.a.$3$backgroundColor$fontFamily$fontSize(d,e,f)},
$3$fontSize$fontWeight$height(d,e,f){return this.a.$3$fontSize$fontWeight$height(d,e,f)},
$5$filtros$limite$ordem$select(d,e,f,g,h){return this.a.$5$filtros$limite$ordem$select(d,e,f,g,h)},
$4$ordem$paginar$select(d,e,f,g){return this.a.$4$ordem$paginar$select(d,e,f,g)},
$2$cancelOnError(d,e){return this.a.$2$cancelOnError(d,e)},
$5$filtros$ordem$paginar$select(d,e,f,g,h){return this.a.$5$filtros$ordem$paginar$select(d,e,f,g,h)},
$5$cor$fundo$onTap$rotulo(d,e,f,g,h){return this.a.$5$cor$fundo$onTap$rotulo(d,e,f,g,h)},
$3$onTap$rotulo(d,e,f){return this.a.$3$onTap$rotulo(d,e,f)},
$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h){return this.a.$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h)},
$3$isVisible(d,e,f){return this.a.$3$isVisible(d,e,f)},
$1$offset(d){return this.a.$1$offset(d)},
$2$offset$textGranularity(d,e){return this.a.$2$offset$textGranularity(d,e)},
$2$continuous$offset(d,e){return this.a.$2$continuous$offset(d,e)},
$3$color$decoration$fontWeight(d,e,f){return this.a.$3$color$decoration$fontWeight(d,e,f)},
$2$contentPadding$counterText(d,e){return this.a.$2$contentPadding$counterText(d,e)},
$1$counterText(d){return this.a.$1$counterText(d)},
$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i){return this.a.$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
$2$request(d,e){return this.a.$2$request(d,e)},
$4$callback$event$schema$table(d,e,f,g){return this.a.$4$callback$event$schema$table(d,e,f,g)},
$5$corIcone$estrela(d,e,f,g,h){return this.a.$5$corIcone$estrela(d,e,f,g,h)},
$4$perigo(d,e,f,g){return this.a.$4$perigo(d,e,f,g)},
$2$result(d,e){return this.a.$2$result(d,e)},
$8$compacto$cor$icone$online$subtitulo$tipo$titulo$valor(d,e,f,g,h,i,j,k){return this.a.$8$compacto$cor$icone$online$subtitulo$tipo$titulo$valor(d,e,f,g,h,i,j,k)},
$7$compacto$cor$icone$subtitulo$tipo$titulo$valor(d,e,f,g,h,i,j){return this.a.$7$compacto$cor$icone$subtitulo$tipo$titulo$valor(d,e,f,g,h,i,j)},
$8$compacto$cor$icone$selo$subtitulo$tipo$titulo$valor(d,e,f,g,h,i,j,k){return this.a.$8$compacto$cor$icone$selo$subtitulo$tipo$titulo$valor(d,e,f,g,h,i,j,k)},
$5$abrir(d,e,f,g,h){return this.a.$5$abrir(d,e,f,g,h)},
$6$abrir$oculta(d,e,f,g,h,i){return this.a.$6$abrir$oculta(d,e,f,g,h,i)},
$6$dinamica$oculta(d,e,f,g,h,i){return this.a.$6$dinamica$oculta(d,e,f,g,h,i)},
$7$dinamica$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$dinamica$oculta$seguro(d,e,f,g,h,i,j)},
$6$abrir$seguro(d,e,f,g,h,i){return this.a.$6$abrir$seguro(d,e,f,g,h,i)},
$6$oculta$seguro(d,e,f,g,h,i){return this.a.$6$oculta$seguro(d,e,f,g,h,i)},
$7$abrir$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$abrir$oculta$seguro(d,e,f,g,h,i,j)},
$5$dinamica(d,e,f,g,h){return this.a.$5$dinamica(d,e,f,g,h)},
$6$dinamica$seguro(d,e,f,g,h,i){return this.a.$6$dinamica$seguro(d,e,f,g,h,i)},
$7$obs$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$obs$oculta$seguro(d,e,f,g,h,i,j)},
$6$obs$oculta(d,e,f,g,h,i){return this.a.$6$obs$oculta(d,e,f,g,h,i)},
$4$filtros$limite$select(d,e,f,g){return this.a.$4$filtros$limite$select(d,e,f,g)},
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
$4$body$id$notificationDetails$title(d,e,f,g){return this.a.$4$body$id$notificationDetails$title(d,e,f,g)},
$1$textoCompleto(d){return this.a.$1$textoCompleto(d)},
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
$3$ascending$nullsFirst(d,e,f){return this.a.$3$ascending$nullsFirst(d,e,f)},
$2$subtitulo(d,e){return this.a.$2$subtitulo(d,e)},
$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h){return this.a.$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h)},
$2$icone(d,e){return this.a.$2$icone(d,e)},
$3$icone$subtitulo(d,e,f){return this.a.$3$icone$subtitulo(d,e,f)},
$3$acao$subtitulo(d,e,f){return this.a.$3$acao$subtitulo(d,e,f)},
$2$acao(d,e){return this.a.$2$acao(d,e)},
$5$onTap$selecionada(d,e,f,g,h){return this.a.$5$onTap$selecionada(d,e,f,g,h)},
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
$4$filho$icone$titulo(d,e,f,g){return this.a.$4$filho$icone$titulo(d,e,f,g)},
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
$1$letterSpacing(d){return this.a.$1$letterSpacing(d)},
$3$decoration$decorationColor$decorationThickness(d,e,f){return this.a.$3$decoration$decorationColor$decorationThickness(d,e,f)},
$1$backgroundColor(d){return this.a.$1$backgroundColor(d)},
$2$color$shadows(d,e){return this.a.$2$color$shadows(d,e)},
$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j){return this.a.$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j)},
$2$posicaoInicial(d,e){return this.a.$2$posicaoInicial(d,e)},
$1$animado(d){return this.a.$1$animado(d)},
$1$2$params(d,e,f){return this.a.$1$2$params(d,e,f)},
$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i){return this.a.$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i)},
$4$heroTagCapa(d,e,f,g){return this.a.$4$heroTagCapa(d,e,f,g)},
$4$disableAnimations$padding$size$viewPadding(d,e,f,g){return this.a.$4$disableAnimations$padding$size$viewPadding(d,e,f,g)},
$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j){return this.a.$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j)},
$2$heroTagCapa(d,e){return this.a.$2$heroTagCapa(d,e)},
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
$3$fechar(d,e,f){return this.a.$3$fechar(d,e,f)},
$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i){return this.a.$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i)},
$3$color$endFraction$startFraction(d,e,f){return this.a.$3$color$endFraction$startFraction(d,e,f)},
$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i){return this.a.$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i)},
$2$parentUsesSize(d,e){return this.a.$2$parentUsesSize(d,e)},
$1$width(d){return this.a.$1$width(d)},
$1$maxHeight(d){return this.a.$1$maxHeight(d)},
$2$maxExtent$minExtent(d,e){return this.a.$2$maxExtent$minExtent(d,e)},
$2$bottomNavigationBarTop$floatingActionButtonArea(d,e){return this.a.$2$bottomNavigationBarTop$floatingActionButtonArea(d,e)},
$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g){return this.a.$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g)},
$2$scheduleNewFrame(d,e){return this.a.$2$scheduleNewFrame(d,e)},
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
$6$corIcone$estrela$perigo(d,e,f,g,h,i){return this.a.$6$corIcone$estrela$perigo(d,e,f,g,h,i)},
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o)}}
A.b3j.prototype={
aC(){return C.a4(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.arA.prototype={
c28(d){var w=this.b.h(0,d)
return w==null?D.q:w},
aHl(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.u
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.J)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.H(0,d)
r=v.h(0,s)
if(r!=null)r.H(0,d)}q=C.a([],x.s)
for(l=new C.nI(A.aot(f,g.h(0,e)).a()),w=x.N,r=x.S;l.q();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.ay(w)
u.m(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.I(w,r)
v.m(0,s,o)}p=o.h(0,d)
o.m(0,d,(p==null?0:p)+1)}m.m(0,d,q)
n.x.m(0,e,g.h(0,e))},
bPb(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.b3Y(a4,a7)
for(w=new C.bz(a4,C.N(a4).i("bz<1,2>")).gR(0),v=a1.a;w.q();){p=w.d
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
if(!p)throw C.y(C.aT(a3))
a1.aHl(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.u:p,j))return!1}i=C.vj(a2,x.N)
for(w=new C.i5(a4,a4.r,a4.e),p=a1.d;w.q();){m=w.d
h=v.h(0,m)
if(h==null)h=D.u
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.J)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.m(0,m,f)
i.iz(0,m)}for(w=a1.b;!i.gae(0);){j=i.u3()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.q
v=v.gR(v)
m=f+1
while(v.q()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.m(0,h,m)
i.iz(0,h)}}}return a1.b84(a4,q,a8)},
at2(d,e,f,g,h){var w,v
if(f>D.m.kh(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.m(0,e,v+w)
return!0},
b84(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.N(b4).i("bp<1>")
v=C.G(new C.bp(b4,w),w.i("M.E"))
D.c.by(v,new A.b3W(b1))
w=x.N
u=C.I(w,x.S)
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
k+=g}s.m(0,o,k)
if(k>b1.r)b1.r=k
f=k-n
if(f>0){e=q.h(0,o)
if(e!=null)for(m=new C.p1(e,e.r,e.e,C.N(e).i("p1<1,2>"));m.q();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.U(0,a2)&&!b1.at2(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bp<1>")
a3=C.cz(new C.bp(u,t),w)
a4=C.G(new C.bp(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.q
t=t.gR(t)
while(t.q()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.G(a3,C.N(a3).c)
D.c.by(a6,new A.b3X(b1))
for(w=a6.length,p=0;p<a6.length;a6.length===w||(0,C.J)(a6),++p){o=a6[p]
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
if(e!=null)for(t=new C.p1(e,e.r,e.e,C.N(e).i("p1<1,2>"));t.q();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.at2(u,a2,f,a0,b6))return!1}}return!0}}
A.oP.prototype={
sc_Z(d,e){var w,v
A.SH(e)
w=A.aWD(e)
v=this.d
v===$&&C.f()
if(D.k2.jk(v.cg(),w))return
v.m5(0,w)
this.r.lN(w)},
aC(){var w,v=this,u=C.ca(v.e,x.N,x.z)
u.m(0,"id",v.a)
u.m(0,"component",v.b)
w=v.c
if(w!=null)u.m(0,"@catalogId",w)
w=v.d
w===$&&C.f()
if(w.cg()!=null)u.m(0,"@metadata",w.cg())
return u}}
A.bxc.prototype={}
A.aBP.prototype={
c58(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
bY7(d,e){return this.a.U(0,e)},
gbQV(){var w,v=this.w
if(v==null){v=C.ay(x.x)
for(w=this.a,w=new C.eZ(w,w.r,w.e);w.q();)v.E(0,w.d.c)
v=C.G(v,v.$ti.c)
this.w=v}return v},
aLa(d){var w,v,u,t=this
t.bfd(d)
t.a.m(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.at6(d)},
bZ2(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a0(b1))
if(b0.length===0)return
w=C.ay(x.N)
for(v=C.tK(b0,0,x.eq),u=J.aj(v.a),v=v.b,t=new C.o4(u,v),s=this.a,r=-1;t.q();r=o){q=t.c
q=q>=0?new C.V(v+q,u.gC(u)):C.aE(C.eo())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.ls(q)){j=l.b
q=j
q=q instanceof A.oP
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aT(a7))
q=n.a
if(s.U(0,q))C.aE(A.aY0(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.aY0(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.aE(C.fr(o,q,m,"index",a6))}h=D.c.gP(b0).a
v=C.N(s).i("bz<1,2>")
v=C.dCJ(new C.bz(s,v),h,v.i("M.E"))
g=C.G(v,C.N(v).i("M.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.J)(g),++f)s.H(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.J)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.m(0,a3.a,a3.b);++e}s.m(0,n.a,n);++e}s.RD(s,C.ce(g,d,a6,C.a0(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.J)(b0),++f){a4=b0[f].b
a5=a4
this.at6(a5)}},
bfd(d){var w=d.a
if(this.a.U(0,w))throw C.y(A.aY0("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
at6(d){++this.d
d.f.kZ(0,new A.bFf(this))
this.b.lN(d)},
a8u(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.p()
v.r.p()
w.c.lN(d)}},
bEE(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.aa6
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.cVV
else v=A.dGf(v)
v=u.y=v}return A.aot(w,J.x(v,t.b))},
bR_(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.etT(a0)
w=x.N
v=x.hN
u=C.I(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.J)(a0),++r){q=a0[r]
p=J.R(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cy("Component missing an 'id'.",e,d,B.aD,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.m(0,o,new C.V(n,q))
else if(m!=null)u.m(0,o,new C.V(m.b,q))
else throw C.y(A.cy("Cannot create component "+o+" without a 'component' type.",e,d,B.aD,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.U(0,h?a3:i))p=s.U(0,h?a3:i)}if(p)t=k.bPb(u,a2,50,f.gbY6(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.I(w,v)
for(v=new C.bz(s,C.N(s).i("bz<1,2>")).gR(0);v.q();){g=v.d
t=g.a
s=g.b
w.m(0,t,new C.V(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bp<1>")
A.dWo(C.cz(new C.bp(w,v),v.i("M.E")),new A.bFg(w,a2),a1,a3)
if(l){f.e=A.e6N(w,a2)
f.r=a0}return e},
p(){var w,v=this,u=v.a,t=C.N(u).i("bp<1>")
u=C.G(new C.bp(u,t),t.i("M.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.J)(u),++w)v.a8u(u[w])
v.e=null
v.b.p()
v.c.p()}}
A.b5N.prototype={
fK(d,e){var w,v,u,t,s,r,q,p=null,o=A.b5Q(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.J)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.x(w,s)
else if(v.b(w)){r=$.a2f()
q=r.b.test(s)?C.bg(s,p):p
if(q==null||q<0||q>=J.at(w))return p
w=J.x(w,q)}else return p}return w},
aBm(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.J)(d),++t){s=d[t]
if(u.b(w)){r=J.d0(w)
if(!r.U(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a2f()
q=r.b.test(s)?C.bg(s,null):null
if(q==null||q<0||q>=J.at(w))return!1
w=J.x(w,q)}else return!1}return!0},
Ap(d,e,f){var w=A.b5Q(e)
if(w.length!==0&&f==null&&!this.aBm(w))return
if(w.length!==0)A.e7j(this.a,w,e)
A.Bq(new A.b5V(this,w,f==null?null:A.as6(f)))},
c6H(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.dKX(A.b5Q(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.qp(o.fK(0,m),null,x.X)
w.m(0,m,new C.px(new ($.Le())(u),x.oZ))
o.bDJ()
w=u}else w=t
if(C.eu(e)===D.awo||C.eu(e)===B.f__||e.i("L<0>").b([]))return e.i("qh<0?>").a(w)
s=new C.V(m,C.eu(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("qh<0?>").a(q)}p=A.yA(new A.b5W(n,e),e.i("0?"))
w.m(0,s,new C.px(new ($.Le())(p),x.nR))
return p},
byw(d){var w,v,u,t=A.dKX(d),s=t==="/"?"/":t+"/",r=this.b,q=C.N(r).i("bp<1>")
r=C.G(new C.bp(r,q),q.i("M.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.J)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.S(v,s))u=D.b.S(t,v==="/"?"/":v+"/")
if(u)this.bn9(v)}},
bn9(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.H(0,d)
return}v=this.fK(0,d)
A:{if(x.G.b(v)){u=C.ca(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.ca(v,u,u)
break A}if(x.j.b(v)){u=C.G(v,x.X)
break A}u=v
break A}w.m5(0,u)},
bDJ(){var w=this.b
w.cY(w,new A.b5T())
w=this.c
w.cY(w,new A.b5U())},
p(){var w=this.d,v=C.G(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.J)(v),++t)v[t].ue(0)
w.a4(0)
this.b.a4(0)
this.c.a4(0)}}
A.lZ.prototype={}
A.oQ.prototype={
aC(){var w,v=this,u=x.N,t=C.I(u,x.X)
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
return C.a4(["version",v.a,"createSurface",t],u,x.z)}}
A.AT.prototype={
aC(){var w=x.N
return C.a4(["version",this.a,"updateComponents",C.a4(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.JO.prototype={
aC(){var w,v=this,u=v.a,t=x.N,s=C.I(t,x.X)
s.m(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.m(0,"path",w)
if(v.e||A.dG_(u,"v1.0")>=0)s.m(0,"value",v.d)
return C.a4(["version",u,"updateDataModel",s],t,x.z)}}
A.zn.prototype={
aC(){var w=x.N
return C.a4(["version",this.a,"deleteSurface",C.a4(["surfaceId",this.b],w,w)],w,x.z)}}
A.z5.prototype={
aC(){var w=this,v=x.N,u=C.I(v,x.X),t=w.b
if(t!=null)u.m(0,"surfaceId",t)
u.m(0,"functionCallId",w.c)
u.m(0,"callFunction",w.d)
return C.a4(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.Lo.prototype={
aC(){return C.a4(["version",this.a,"agentFunctionResponse",this.b.aC()],x.N,x.z)}}
A.FK.prototype={
aC(){var w,v=C.I(x.N,x.X)
v.m(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.SQ)v.m(0,"error",w.aC())
else v.m(0,"value",this.b)
return v}}
A.SQ.prototype={
aC(){return C.a4(["code",this.a,"message",this.b],x.N,x.X)}}
A.a2C.prototype={
aC(){return C.a4(["messages",this.c5O()],x.N,x.X)},
c5O(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aC())
return t}}
A.a2v.prototype={
aC(){var w,v=this,u=C.I(x.N,x.z)
u.m(0,"name",v.a)
u.m(0,"surfaceId",v.b)
u.m(0,"sourceComponentId",v.c)
u.m(0,"timestamp",v.d.dA().cc())
u.m(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.m(0,"userMessage",w)
w=v.r
if(w!=null)u.m(0,"catalogId",w)
w=v.w
if(w!=null)u.m(0,"metadata",w)
return u},
gbH(d){return this.a}}
A.a2w.prototype={
b4n(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cy("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aD,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gbt(w)}if(w)throw C.y(A.cy("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aD,t,t,t))},
aC(){var w,v=this,u=C.ca(v.r,x.N,x.z)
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
A.bwh.prototype={}
A.UI.prototype={
aC(){return C.a4(["version",this.a,"error",this.b.aC()],x.N,x.z)}}
A.azk.prototype={
aC(){return C.a4(["version",this.a,"rendererFunctionResponse",this.b.aC()],x.N,x.z)}}
A.aps.prototype={
c5N(d){var w=C.I(x.N,x.X)
w.m(0,"supportedCatalogIds",this.a)
return w}}
A.aXZ.prototype={
bWT(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bz(u,C.N(u).i("bz<1,2>")).gR(0),w=d.c;u.q();){v=u.d
if(A.Fs(v.a.c,w))return v.b}return null},
aC(){var w,v,u,t=C.I(x.N,x.X)
for(w=this.a,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
t.m(0,u.c,v.b.c5N(u))}return t}}
A.aBQ.prototype={
ajq(d){var w=this,v=w.a,u=d.a
if(v.U(0,u))throw C.y(A.aY0("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.m(0,u,d)
w.b.m(0,u,d.ax.kZ(0,w.f.gaOi()))
w.c.m(0,u,d.ay.kZ(0,w.r.gaOi()))
w.d.lN(d)},
a4L(d){var w=this.a2m(0,d)
if(w!=null){w.p()
this.e.lN(d)}},
a2m(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.ue(0)
w=this.c.H(0,e)
if(w!=null)w.ue(0)}return v},
p(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.is(new C.bp(w,C.N(w).i("bp<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a2m(0,s)
if(r!=null){r.p()
u.lN(s)}}q.d.p()
u.p()
q.f.p()
q.r.p()}}
A.ST.prototype={
n(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.rI.prototype={
gbQ2(){return new C.lO(this.c,x.mr.ci(this.$ti.i("hS<1,iN>")).i("lO<1,2>"))},
gbQC(){var w=this.as
if(w==null)return null
return new A.bFh(this,w)},
KO(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.aE(A.app("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.BB(v.gbQ2().gbT(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.aE(A.app(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
ra(d){return this.KO(d,"Item")},
ST(d,e,f,g){return this.bVl(d,e,f,g)},
bVl(d,e,f,g){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$ST=C.h(function(h,a0){if(h===1)return C.i(a0,v)
for(;;)switch(w){case 0:A.SH(f)
w=d.U(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.c5(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.U(0,"name")?6:7
break
case 6:w=8
return C.b(t.ps(A.BE("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$ST)
case 8:w=1
break
case 7:s=d
case 4:r=A.exP(s.U(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.ps(A.BE("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$ST)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.aVv(p)
if(x.P.b(o))n=o
else{m=C.I(x.N,x.z)
for(l=J.dj(p),l=l.gR(l);l.q();){k=l.gC(l)
m.m(0,J.a7(k.a),A.aVv(k.b))}n=m}}else n=D.c_
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aQ(Date.now(),0,!1).dA()
l=typeof s.h(0,"userMessage")=="string"?C.be(s.h(0,"userMessage")):null
t.ax.lN(new A.a2v(q,t.a,e,m,n,l,i,r))
case 1:return C.j(u,v)}})
return C.k($async$ST,v)},
ps(d){return this.bVm(d)},
bVm(d){var w=0,v=C.l(x.H),u,t=this
var $async$ps=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jt(new A.bFi(t,d))
case 1:return C.j(u,v)}})
return C.k($async$ps,v)},
ala(d){return this.bVr(d)},
bVr(d){var w=0,v=C.l(x.H),u,t=this
var $async$ala=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jt(new A.bFj(t,new A.ST(d.a,d.b,d.c)))
case 1:return C.j(u,v)}})
return C.k($async$ala,v)},
p(){var w,v,u=this
u.CW=!0
w=$.dIO()
C.fR(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a4(0)}w.m(0,u,null)
u.z.p()
u.Q.p()
u.f.p()
u.ax.p()
C.jt(new A.bFk(u))}}
A.hZ.prototype={
aC(){var w,v=this,u=C.I(x.N,x.X)
u.m(0,"valid",v.a)
w=v.b
if(w!=null)u.m(0,"message",w)
w=v.c
if(w!=null)u.m(0,"code",w)
w=v.d
if(w!=null)u.m(0,"severity",w)
return u},
t(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.hZ&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gF(d){var w=this
return C.aL(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.b9v.prototype={
anv(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.iJ("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aPj(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.iJ("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.dR(e,"${",u)){v.CB(0,2)
t=this.aS9(this.ayJ(v),1)
if(t!=null)w.push(t)}else if(D.b.dR(e,"\\${",u)){v.CB(0,1)
s=v.b
v.CB(0,2)
r=D.b.Y(e,s,v.b)
if(w.length!==0&&typeof D.c.gal(w)=="string")w[w.length-1]=C.be(D.c.gal(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.dR(e,"${",q)||D.b.dR(e,"\\${",q))break
v.jE(0)}r=D.b.Y(e,u,q)
if(w.length!==0&&typeof D.c.gal(w)=="string")w[w.length-1]=C.be(D.c.gal(w))+r
else w.push(r)}}n=C.a0(w).i("Y<1>")
n=C.G(new C.Y(w,new A.b9w(),n),n.i("M.E"))
return n},
ayJ(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.jE(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.jE(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.iJ("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.jE(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.iJ("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.iJ("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Y(p,q,w-1)},
aS9(d,e){var w,v,u,t=null,s=D.b.u(d),r=s.length
if(r===0)return""
w=new A.aPj(s)
v=this.aEg(w,e)
w.x0()
u=w.b
if(u<r)throw C.y(A.iJ("Unexpected characters at end of expression: '"+D.b.aK(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aEg(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.iJ("Max recursion depth reached in parse",s,r,s,s,s,s))
d.x0()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.dR(v,"${",w)){d.CB(0,2)
return t.aS9(t.ayJ(d),e+1)}if(d.cg()==="'"||d.cg()==='"')return t.bBT(d)
if(t.buS(d))return t.bBP(d)
if(d.amT("true"))return!0
if(d.amT("false"))return!1
if(d.amT("null"))return s
u=t.bHb(d)
d.x0()
if(d.cg()==="(")return t.bBN(u,d,e)
else{if(D.b.S(u,"@"))throw C.y(A.iJ("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a4(["path",u],w,w)}},
bHb(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cg()==="@"){w=d.lm(1)
if(!this.buF(w)&&w!=="_")throw C.y(A.iJ("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.jE(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cg()
if(this.buE(t)||t==="_")d.jE(0)
else break}return D.b.Y(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cg()
if(A.dF1(t)||t==="/"||t==="."||t==="-")d.jE(0)
else if(t==="~"){w=d.lm(1)
if(w!=="0"&&w!=="1")throw C.y(A.iJ("Invalid escape sequence '~"+(D.b.gae(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.CB(0,2)}else break}return D.b.Y(v,q,d.b)},
bBN(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.S(d,"@")&&!A.wn(d,!1))throw C.y(A.iJ("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.amR(0,"(")
e.x0()
w=x.N
v=C.I(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cg()!==")"))break
s=this.bHa(e)
e.x0()
if(!e.amR(0,":"))throw C.y(A.iJ("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.iJ("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.x0()
v.m(0,s,this.aEg(e,u))
e.x0()
if(e.cg()===","){e.jE(0)
e.x0()}}if(!e.amR(0,")"))throw C.y(A.iJ("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a4(["call",d,"args",v,"returnType","any"],w,x.K)},
bHa(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.wn(d.cg(),!1))return""
w=d.b
d.jE(0)
for(;;){if(!(d.b<u&&A.dF1(d.cg())))break
d.jE(0)}return D.b.Y(v,w,d.b)},
bBT(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.jE(0)
for(w=d.a.length,v="";d.b<w;){u=d.jE(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.iJ("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.jE(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.iJ("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
buS(d){var w=d.cg(),v=w==="-"||w==="+"?1:0
if(this.a_I(d.lm(v)))return!0
return d.lm(v)==="."&&this.a_I(d.lm(v+1))},
bBP(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cg()==="-"||d.cg()==="+")d.jE(0)
for(;;){if(!(this.a_I(d.cg())||d.cg()==="."))break
d.jE(0)}this.bJ0(d)
w=D.b.Y(d.a,r,d.b)
v=$.e31()
if(!v.b.test(w))throw C.y(A.iJ("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.ey7(w)
if(!isFinite(u))throw C.y(A.iJ("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bJ0(d){if(d.cg()!=="e"&&d.cg()!=="E")return
d.jE(0)
if(d.cg()==="+"||d.cg()==="-")d.jE(0)
while(this.a_I(d.cg()))d.jE(0)},
buF(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
buE(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a_I(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aPj.prototype={
lm(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.f8(new C.ry(D.b.Y(u,v,w<=t?w:t)).gP(0))},
cg(){return this.lm(0)},
CB(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cg().length===0?1:q.cg().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Y(u,s,r)},
jE(d){return this.CB(0,null)},
amR(d,e){if(this.cg()===e){this.jE(0)
return!0}return!1},
amT(d){var w,v,u=this
if(D.b.dR(u.a,d,u.b)){w=d.length
v=u.lm(w)
if(v.length===0||!A.dF1(v)){u.CB(0,w)
return!0}}return!1},
x0(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cg().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.jE(0)}}}
A.kK.prototype={
a9e(d){var w=this
if(w.d!=null||d==null)return w
return new A.kK(w.a,w.b,w.c,d)},
aC(){var w,v=this,u=C.I(x.N,x.X)
u.m(0,"path",v.a)
u.m(0,"code",v.b)
u.m(0,"message",v.c)
w=v.d
if(w!=null)u.m(0,"surfaceId",w)
return u},
t(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.kK&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gF(d){var w=this
return C.aL(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.hD.prototype={
jP(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.hD(w.a,w.b,w.c,u,s)},
rg(d){return this.jP(null,d)},
n(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.ax(w).n(0)+" ["+w.b+"]: "+w.a+u},
$ibr:1}
A.lx.prototype={
pR(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a0(u).i("a8<1,kK>")
s=C.G(new C.a8(u,new A.aY1(q),t),t.i("as.E"))
return new A.lx(v,C.fI(s,x.v),r.a,r.b,r.c,q,w)},
jP(d,e){return this.pR(null,d,null,e)},
rg(d){return this.pR(null,null,null,d)},
apj(d,e,f){return this.pR(d,null,e,f)},
n(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.SO.prototype={
jP(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.SO(v.f,v.a,v.b,v.c,u,w)},
rg(d){return this.jP(null,d)},
n(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.lY.prototype={
jP(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.lY(v.f,v.r,v.a,v.b,v.c,u,w)},
rg(d){return this.jP(null,d)}}
A.SS.prototype={
jP(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.SS(v.a,v.b,v.c,u,w)},
rg(d){return this.jP(null,d)}}
A.a2r.prototype={
jP(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a2r(v.f,v.a,v.b,v.c,u,w)},
rg(d){return this.jP(null,d)}}
A.yP.prototype={
jP(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.yP(v.f,v.a,v.b,v.c,u,w)},
rg(d){return this.jP(null,d)}}
A.FJ.prototype={
jP(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.app(v.a,v.f,v.c,v.b,w,v.Q,u)},
rg(d){return this.jP(null,d)}}
A.ua.prototype={
N(){return"RpcErrorCode."+this.b}}
A.oD.prototype={
jP(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.oE(v.a,v.f,v.c,v.b,v.r,u,w)},
rg(d){return this.jP(null,d)},
n(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.SR.prototype={
pR(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a0(u).i("a8<1,kK>")
u=C.G(new C.a8(u,new A.aXV(r),t),t.i("as.E"))
return A.BD(s.a,s.c,s.b,s.as,u,w,v,r)},
jP(d,e){return this.pR(null,d,null,e)},
rg(d){return this.pR(null,null,null,d)},
apj(d,e,f){return this.pR(d,null,e,f)}}
A.a2u.prototype={
pR(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a0(u).i("a8<1,kK>")
u=C.G(new C.a8(u,new A.aXY(r),t),t.i("as.E"))
return A.apr(s.a,s.c,s.b,s.as,u,w,v,r)},
jP(d,e){return this.pR(null,d,null,e)},
rg(d){return this.pR(null,null,null,d)},
apj(d,e,f){return this.pR(d,null,e,f)}}
A.qG.prototype={
ue(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibDT:1}
A.le.prototype={
lN(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.G(o,this.$ti.i("qG<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.J)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a1(q)
t=C.an(q)
p=$.e2R()
p.cr(D.Nx,"Error in EventNotifier listener",u,t)}}},
kZ(d,e){var w,v=this
if(v.b)return new A.qG(v,null,v.$ti.i("qG<1>"))
w=new A.qG(v,e,v.$ti.i("qG<1>"))
v.a.push(w)
return w},
p(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a4(w)}}
A.jN.prototype={
N(){return"A2uiProtocolVersion."+this.b},
gWd(){var w=this.c
return D.b.S(w,"v")?D.b.aK(w,1):w},
ag(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$ieV:1}
A.u5.prototype={}
A.vJ.prototype={}
A.vk.prototype={}
A.CK.prototype={
gbT(d){var w,v,u=C.ay(x.N)
for(w=this.a,w=w.gbP(w),w=w.gR(w);w.q();){v=w.gC(w)
if(v.b instanceof A.vJ)u.E(0,v.a)}return u}}
A.b3Z.prototype={
aON(d){var w=this.a.h(0,d)
return w==null?B.yV:w}}
A.ayE.prototype={
kV(d){var w=C.a([],x.d)
new A.bui(this,new C.w1(x.bX),w).$1(d)
return w},
Ky(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.I(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.J)(d),++u){t=J.x(d[u],"properties")
if(!v.b(t))continue
for(s=J.dj(t),s=s.gR(s);s.q();){r=s.gC(s)
q=r.a
q.toString
C.be(q)
p=m.U(0,q)
r=r.b
m.m(0,q,p?C.a4(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
a6w(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.J)(e),++u){t=e[u]
s=J.R(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gd2(r)
break
default:r=C.a4(["allOf",r],x.N,x.X)
break}return r},
bZv(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.pA(d,t))return!0
if(A.pA(d,"/$defs/Checkable")&&!u.Ky(d).U(0,"@checks")&&!u.Ky(d).U(0,"checks"))return!0
w=u.a6w(0,d)
if(w==null)return!1
v=u.kV(w)
return A.pA(v,t)||D.c.aT(v,A.ezl())},
a8l(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.pA(d,"/$defs/ChildList"))return B.a3e
w=D.c.aT(d,A.ezm())
if(w){v=this.kV(this.a6w(0,d))
return new A.vk(!A.pA(v,u)&&!A.pA(v,t))}if(A.pA(d,u)||A.pA(d,t))return B.VB
return null},
bWE(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.I(k,j)
for(w=l.Ky(l.kV(l.a)),w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.kV(v.b)
s=l.a8l(t)
if(s!=null){i.m(0,u,s)
continue}r=l.kV(l.a6w(0,t))
q=l.a8l(r)
p=C.I(k,j)
for(o=l.Ky(r),o=new C.p1(o,o.r,o.e,C.N(o).i("p1<1,2>"));o.q();){n=o.d
m=l.a8l(l.kV(n.b))
if(m!=null)p.m(0,n.a,m)}if(p.a!==0)i.m(0,u,new A.CK(C.kd(p,k,j),q instanceof A.vJ))
else if(q!=null)i.m(0,u,new A.vk(q instanceof A.vk&&q.a))}l.b7G(i)
return C.kd(i,k,j)},
b7G(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.kV(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.J)(w),++t){s=J.x(w[t],"properties")
if(!u.b(s))continue
r=J.R(s)
q=n.aid(r.h(s,m))
if(!d.U(0,m))p=J.z(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.m(0,m,B.VB)
o=n.aid(r.h(s,j))
r=!1
if(!d.U(0,j)){p=o==null
if(J.z(p?l:o.h(0,k),"array")){r=n.aid(p?l:o.h(0,"items"))
r=J.z(r==null?l:r.h(0,k),"string")}}if(r)d.m(0,j,B.a3e)}},
aid(d){var w,v,u,t=new C.w1(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.R(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mo(q,s,x.X)
u=this.kV(C.a4(["$ref",v],s,s))
if(u.length<2)return w.mo(q,s,x.X)
q=u[1]}return null}}
A.fy.prototype={
t(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.fy&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gF(d){return C.aL(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.SY.prototype={
N(){return"AnchorKind."+this.b}}
A.iR.prototype={}
A.wT.prototype={}
A.pK.prototype={}
A.tG.prototype={}
A.vn.prototype={}
A.pH.prototype={}
A.wN.prototype={}
A.uL.prototype={}
A.u7.prototype={}
A.Ou.prototype={
N(){return"RegexRejection."+this.b}}
A.X5.prototype={}
A.a9d.prototype={
n(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibr:1}
A.ciT.prototype={
lm(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cg(){return this.lm(0)},
hh(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hk("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a0G(){var w=this,v=C.a([w.aEd()],x.n6)
while(w.cg()==="|"){w.hh(0)
v.push(w.aEd())}return v.length===1?D.c.gP(v):new A.uL(C.fI(v,x.iW))},
aEd(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cg()
if(v==="|"||v===")")break
t.push(u.bBQ())}w=t.length
if(w===0)return B.aKx
if(w===1)return D.c.gP(t)
return new A.wN(C.fI(t,x.iW))},
bBQ(){var w,v,u,t,s,r,q=this,p=q.bBK(),o=q.cg()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.pH||p instanceof A.vn)throw C.y(A.hk("Zero-width assertion cannot be quantified",q.b))
w=q.bBR()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cg()==="?")q.hh(0)
r=q.cg()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hk("Possessive or chained quantifiers are not supported",q.b))
return new A.u7(p,s,u)}return p},
bBR(){var w,v,u,t,s=this,r=s.hh(0)
if(r==="*")return new C.RC(null,0)
if(r==="+")return new C.RC(null,1)
if(r==="?")return new C.RC(1,0)
w=s.b-1
v=s.aF2()
if(v==null)throw C.y(A.hk("Malformed quantifier: expected digits after '{'",w))
if(s.cg()===","){s.hh(0)
if(s.cg()==="}")u=null
else{t=s.aF2()
if(t==null)throw C.y(A.hk("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cg()!=="}")throw C.y(A.hk("Unclosed or malformed '{m,n}' quantifier",w))
s.hh(0)
if(v>65535)throw C.y(A.hk("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hk("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hk("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.RC(u,v)},
aF2(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cg()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hh(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hk("Quantifier bound overflow",t))}return u.b===t?null:r},
bBK(){var w,v=this,u=v.cg()
if(u==null)throw C.y(A.hk("Unexpected end of pattern",v.b))
switch(u){case"^":v.hh(0)
return B.aK8
case"$":v.hh(0)
return B.aK9
case".":v.hh(0)
return new A.pK(C.fI($.e29(),x.T))
case"(":return v.bBO()
case"[":return v.bBM()
case"\\":return v.bBL()
case"*":case"+":case"?":case"{":throw C.y(A.hk("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hk("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hk("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hk("Unmatched ')'",v.b))
default:v.hh(0)
w=new C.ry(u).gP(0)
return new A.pK(C.fI(C.a([new A.fy(w,w)],x.I),x.T))}},
bBO(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hh(0)
if(u.cg()==="?"){u.hh(0)
w=u.cg()
if(w===":"){u.hh(0)
v=u.a0G()
if(u.cg()!==")")throw C.y(A.hk(t,s))
u.hh(0)
return new A.tG(v)}if(w==="="||w==="!"){u.hh(0)
v=u.a0G()
if(u.cg()!==")")throw C.y(A.hk("Unclosed lookahead '('",s))
u.hh(0)
return new A.vn(v)}throw C.y(A.hk("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a0G()
if(u.cg()!==")")throw C.y(A.hk(t,s))
u.hh(0)
return new A.tG(v)},
bBL(){var w,v,u,t=this,s=t.b
t.hh(0)
if(t.b>=t.a.length)throw C.y(A.hk("Trailing '\\' at end of pattern",s))
w=t.hh(0)
if(w==="b")return B.aKa
if(w==="B")return B.aKb
v=$.dIm().h(0,w)
if(v!=null)return new A.pK(C.fI(v,x.T))
u=t.aEl(w,s)
if(u!=null)return new A.pK(C.fI(C.a([new A.fy(u,u)],x.I),x.T))
throw C.y(A.hk("Unsupported escape sequence '\\"+w+"'",s))},
aEl(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.cY1.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cg()!=null){w=s.cg()
w.toString
w=A.epg(w)}else w=!1
if(w)throw C.y(A.hk("Octal escape sequences are not supported",e))
return 0}if(B.dGL.k(0,d))return new C.ry(d).gP(0)
if(d==="x")return s.aF3(2,e,"\\xHH")
if(d==="u"){if(s.cg()==="{"){s.hh(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cg()!=="}"))break
t=s.hh(0)
if(!A.dUw(t))throw C.y(A.hk("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.ff(t,null,16))>>>0
if(u>1114111)throw C.y(A.hk(r+D.m.mJ(u,16),e))}if(s.cg()!=="}"||v===0)throw C.y(A.hk("Malformed '\\u{...}' Unicode escape",e))
s.hh(0)
if(u>=55296&&u<=57343)throw C.y(A.hk(r+D.m.mJ(u,16),e))
return u}u=s.aF3(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hk("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aF3(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cg()
if(u==null||!A.dUw(u))throw C.y(A.hk("Malformed '"+f+"' escape",e))
w+=this.hh(0)}return C.ff(w,null,16)},
bBM(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hh(0)
w=n.cg()==="^"
if(w)n.hh(0)
if(n.cg()==="]")throw C.y(A.hk("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cg()!=="]"))break
if(n.cg()==="[")t=n.lm(1)===":"||n.lm(1)==="."||n.lm(1)==="="
else t=!1
if(t)throw C.y(A.hk("POSIX character classes are not supported",n.b))
s=n.aEc()
if(n.cg()==="-"&&n.lm(1)!=="]"){r=n.b
n.hh(0)
if(n.cg()==="-")throw C.y(A.hk("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hk(m,l))
q=n.aEc()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hk("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hk("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.fy(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.fy(t,t))}}}if(n.cg()!=="]")throw C.y(A.hk(m,l))
n.hh(0)
o=w?A.dke(v):A.a1B(v)
return new A.pK(C.fI(o,x.T))},
aEc(){var w,v,u,t=this,s=t.b,r=t.hh(0)
if(r==="[")throw C.y(A.hk("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cg()==="&")throw C.y(A.hk("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hk("Trailing '\\' inside character class",s))
w=t.hh(0)
if(w==="b")return new C.Kn([8,!1,s,null])
if(w==="-")return new C.Kn([45,!1,s,null])
v=$.dIm().h(0,w)
if(v!=null)return new C.Kn([null,!0,s,v])
u=t.aEl(w,s)
if(u!=null)return new C.Kn([u,!1,s,null])
throw C.y(A.hk("Unsupported escape '\\"+w+"' inside character class",s))}return new C.Kn([new C.ry(r).gP(0),!1,s,null])}}
A.ctE.prototype={}
A.aCY.prototype={
gwG(d){return B.t7},
gap2(){return B.dFY},
ano(d){var w,v,u,t,s,r,q=this,p=null,o=q.aqk(d)
A:{if(d instanceof A.oQ){w=C.a([new A.Ub(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.AT){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.J)(v),++r)w.push(J.cY(v[r],t,s))
w=C.a([new A.Zi(d.b,w,o)],x.L)
break A}if(d instanceof A.JO){w=C.a([new A.Zj(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.zn){w=C.a([new A.Um(d.b,o)],x.L)
break A}if(d instanceof A.z5)q.a8q("callRendererFunction")
if(d instanceof A.Lo)q.a8q("agentFunctionResponse")
w=q.a8q(C.qO(C.ax(d).a,p))}return w}}
A.aCZ.prototype={
gwG(d){return B.bQ},
ano(d){var w,v,u,t,s,r,q=this.aqk(d)
A:{if(d instanceof A.oQ){w=C.a([new A.Ub(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.AT){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.J)(v),++r)w.push(J.cY(v[r],t,s))
w=C.a([new A.Zi(d.b,w,q)],x.L)
break A}if(d instanceof A.JO){w=C.a([new A.Zj(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.zn){w=C.a([new A.Um(d.b,q)],x.L)
break A}if(d instanceof A.z5){w=C.a([new A.Tx(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.Lo){w=C.a([new A.a2B(d.b,q)],x.L)
break A}w=this.a8q(C.qO(C.ax(d).a,null))}return w}}
A.Qj.prototype={
gap2(){return C.e1([this.gwG(this)],x.e)},
aMo(d){var w=null
if(this.gap2().k(0,d))return
throw C.y(A.cy("Invalid "+this.gwG(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aD,w,w,w))},
aqk(d){var w=A.a2t(d.a)
this.aMo(w)
return w},
a8q(d){var w=null
return C.aE(A.cy("Invalid "+this.gwG(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aD,w,w,w))}}
A.bOn.prototype={
aL9(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.aE(A.cy("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gbT(0).dM(0,new A.bOo(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aD,w,w,w)):u}}
A.x4.prototype={}
A.Ub.prototype={}
A.Zi.prototype={}
A.Zj.prototype={}
A.Um.prototype={}
A.Tx.prototype={}
A.a2B.prototype={}
A.awa.prototype={
gtn(){var w=this,v=w.b
return v===$?w.b=new I.lp(w.c,w.$ti.i("lp<hS<1,iN>>")):v},
ga8I(){var w,v=this,u=v.Q
if(u===$){w=v.gtn()
v.Q!==$&&C.ba()
u=v.Q=new A.bwY(w,D.lX,v.as,C.I(x.N,x.eu),D.f6)}return u},
Vn(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bm(0,new C.aH(d.a,e,u),new A.bkX(w,d,e,u))},
c6A(d){return this.Vn(d,B.t7)},
bQU(d){var w,v,u,t
for(w=this.gtn(),v=w.$ti,u=new C.b_(w,w.gD(0),v.i("b_<aU.E>")),v=v.i("aU.E");u.q();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.ko("Catalog '"+d+"' is not supported by this processor. Supported: "+w.dM(w,new A.bkU(this),x.N).a3(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aSr(d,e){this.aKT(e,new A.bkW(this,d,!1))},
aSq(d){return this.aSr(d,null)},
c3g(d,e,f){return this.aKT(f,new A.bkV(this,d,!1))},
c3f(d){return this.c3g(d,!1,null)},
bOl(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aKT(d,e){return this.bOl(d,e,x.z)},
bMe(d){var w,v,u
try{v=A.dNk(d)
return v}catch(u){v=C.a1(u)
if(v instanceof A.hD){w=v
this.Om(w,d)
throw u}else throw u}},
bGB(d,e){var w,v,u,t
try{u=this.ahi(d)
return u}catch(t){u=C.a1(t)
if(u instanceof A.hD){w=u
v=A.dNi(w,d,e)
this.Om(v,d)
throw C.y(v)}else throw t}},
b9W(d,e){var w,v,u,t,s
try{u=this.au_(d,!1)
return u}catch(t){u=C.a1(t)
if(u instanceof A.hD){w=u
u=d.a
s=A.bkJ(u,"surfaceId")
v=w.jP(A.bkJ(u,"functionCallId"),s)
this.Om(v,u)
throw C.y(v)}else throw t}},
bli(){var w,v=this.d.c
if(v!=null)return v
w=this.gtn()
return!w.gae(w)&&w.cF(w,new A.bkK(this))?"1.0":"v0.9"},
Om(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.ebc(e,k.bli()),h=x.f.b(e)&&J.eB(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.dNg(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.dNg(e,"functionCallId")
r=A.eb9(d,i,h)
q=A.ebb(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.UI(A.BE(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.ps(w.b)
else k.a.r.lN(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bZ(new A.bkI())}catch(l){}return w},
ahi(d){var w,v,u,t=null,s=d instanceof A.lZ,r=s?d:t
if(s)return new C.ai2(r.aC(),this.e.aL9(A.a2t(r.a)).ano(r))
if(x.f.b(d)){s=J.yO(J.il(d),new A.bkQ())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bOm(J.cY(w,s,x.X))
u=this.e.aL9(A.a2t(v.h(0,"version")))
u.aMo(A.a2t(v.h(0,"version")))
return new C.ai2(v,u.ano(A.dJq(C.c5(v,s,x.z))))}throw C.y(A.cy("Invalid JSON: Each message must be a JSON object with string keys; got "+J.b4(d).n(0)+".",t,"VALIDATION_FAILED",B.aD,t,t,t))},
bOm(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.d0(w)
q=!q.U(w,"theme")||!J.yO(q.gbT(w),new A.bkT())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.dzt(v):null
if(u==null||u.ag(0,B.bQ)<0)return d
q=x.N
t=x.X
s=C.ca(d,q,t)
t=C.c5(w,q,t)
t.H(0,"theme")
s.m(0,r,t)
return s},
au_(d,e){var w,v
A.dWp(d.a)
w=C.a([],x.o0)
for(v=J.aj(d.b);v.q();)w.push(this.bDu(v.gC(v),!1))
return w},
bDu(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.Ub){r.bhK(d)
break A}if(d instanceof A.Zi){w=r.aIt(d.b)
r.au0(w,r.aw6(w,d.c,d.a))
break A}if(d instanceof A.Zj){v=d.b
w=r.aIt(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.S(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cy(t,q,"VALIDATION_FAILED",C.a([A.Li("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.Ap(0,v,d.d)
break A}if(d instanceof A.Um){v=d.b
r.a.a4L(v)
r.ga8I().bQL(v)
break A}if(d instanceof A.Tx){if(r.cx){r.awi(d,!1)
return q}r.awi(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.ga8I().Tl(new A.z5(v,d.c,d.d,d.a.c),new A.b9j(!1),s)}if(d instanceof A.a2B)r.ga8I().bX_(new A.Lo(d.b,d.a.c))}return q},
bR0(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.ahi(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
if(r instanceof A.Tx)this.awe(r,!1,w)}},
awi(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.aE(A.cy("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aD,v,v,v))}else w=v
this.awe(d,!1,w)},
awe(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.V4(d.d),r=s.a,q=s.d
if(q==null)q=C.aE(A.cy(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aD,v,v,v))
if(new A.bkB(this,d).$2(q,t).y.h(0,r)==null)C.aE(A.cy(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aD,v,v,v))
w=A.cy(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aD,v,v,v)
throw C.y(w)},
bhK(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bK1(a6),a5=a4!=null
if(a5)a2.beY(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.BD("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.u,B.aD,a3,a3,a3))
if(a5&&a6.a.ag(0,B.bQ)<0)a2.c6A(a4).c6y(a6.d)
w=C.ec()
m=a2.$ti
l=m.i("r<hS<1,iN>>")
k=C.a([],l)
for(j=a2.gtn(),i=j.$ti,j=new C.b_(j,j.gD(0),i.i("b_<aU.E>")),h=a6.a,g=h.c,i=i.i("aU.E");j.q();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.Fs(e.c,g))k.push(f)}j=a2.r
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
m=new A.rI(n,a4,A.efm(n,g,l,m.c),new A.le(f,x.oO),g,j,A.dKW(),new A.aBP(C.I(a5,x.fQ),new A.le(C.a([],x.mD),x.iT),new A.le(C.a([],x.eE),x.cj),a4),a3,256,new A.le(e,x.aK),new A.le(d,x.bo),new A.le(a0,x.du),m.i("rI<1>"))
A.SH(i)
m.e=A.qp(A.aWD(i),a3,x.b)
w.sf0(m)
v=null
u=a6.f
if(u!=null&&J.at(u)!==0)try{v=a2.aw6(w.bl(),u,h)}catch(a1){w.bl().p()
throw a1}o.ajq(w.bl())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dj(s),m=m.gR(m),l=x.X,k=x.eO;m.q();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.aE(C.x9(j.a))
j=k.a(i.z.fK(0,"/"))
j=j==null?a3:J.cY(j,a5,l)
q=C.c5(j==null?D.Pd:j,a5,l)
if(r.b==null)J.kI(q,"")
else J.bq(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.aE(C.x9(j.a))
i.z.Ap(0,"/",q)}else{j=r.a
j=C.aa(j,"~","~0")
p=C.aa(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.aE(C.x9(j.a))
i.z.Ap(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.au0(w.bl(),v)}catch(a1){o.a4L(n)
throw a1}},
bK1(d){var w=null,v=d.c
if(typeof v=="string")return this.bQU(v)
if(d.a.ag(0,B.bQ)<0)throw C.y(A.cy("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aD,w,w,w))
return w},
beY(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.Fs(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.ko("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bEz(d,e){var w,v,u,t,s,r=x.N,q=C.ay(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").ci(this.$ti.i("hS<1,iN>")).i("lC<1,2>")
t=C.I(r,x.ht)
for(r=new C.zV(q.gR(0),d.gaTf(),w.i("zV<1,2>")),q=this.y,w=w.y[1];r.q();){s=r.a
if(s==null)s=w.a(s)
J.k2(q.bm(0,s.a,new A.bkM(s)),new A.bkN(t))}return t},
bga(d,e){var w,v,u,t,s=x.N,r=C.ay(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=J.x(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").ci(this.$ti.i("hS<1,iN>")).i("lC<1,2>")
t=C.I(s,x.dx)
for(s=new C.zV(r.gR(0),d.gaTf(),w.i("zV<1,2>")),w=w.y[1];s.q();){r=s.a
J.k2(this.ahl(r==null?w.a(r):r),new A.bkH(t))}return t},
ahl(d){return this.z.bm(0,d.a,new A.bkR(d))},
aIt(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.BD("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.u,B.aD,null,null,d))
return w},
aw6(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ag(0,B.bQ)>=0)for(w=0;w<a8.length;++w){v=J.x(a8[w],"id")
if(typeof v=="string"&&!A.wn(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.dNl(A.cy(u,a4,"VALIDATION_FAILED",C.a([A.Li("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bFy(a8[w],w,a7,a9))
r=C.G(a6.gbQV(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p)r.push(C.bm(J.x(s[p],a5)))
o=a3.bEz(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.bR_(s,n,o,q)
l=a7.b
k=x.N
j=C.ay(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.J)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("Y<1>")
g=C.cz(new C.Y(j,new A.bky(a3,a7),r),r.i("M.E"))
r=g.a
if(r===0)return new C.a0w(o,s,a9)
if(m!=null&&i&&r===1&&g.gd2(0)===l.a){r=C.I(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.J)(s),++p){f=s[p]
i=J.R(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.m(0,v,C.be(a0?a1:d))}if(A.eu5(s,o,a3.ahl(l),m.gc27(),q,new A.bkz(r,a6)))return new C.a0w(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.eZ(r,r.r,r.e),j=x.X;r.q();){i=r.d
if(!D.c.aT(s,new A.bkA(i))){h=i.aC()
a2=C.xa(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.m(0,a5,i)
t.push(a2)}}r=C.G(s,x.G)
D.c.v(r,t)
A.etR(s,o,a3.bga(a7,r),t,q,a7.a)
return new C.a0w(o,s,a9)},
au0(d,e){var w
A.Bq(new A.bkx(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
b9R(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ag(0,B.bQ)>=0
v=w?B.dFv:B.dFA
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.J)(u),++n){m=u[n]
l=J.R(m)
k=l.h(m,"id")
k.toString
C.be(k)
j=l.h(m,"component")
j.toString
C.be(j)
i=w?C.bm(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.c5(g,r,o)
break A}f=h
break A}h=f}f=C.I(r,q)
for(l=l.gbP(m),l=l.gR(l);l.q();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.m(0,d,e.b)}a0=a3.KO(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.ra(a1.c)===a0){A.Bq(new A.bkw(a1,f,h))
continue}if(l)a2.a8u(k)
a2.aLa(A.dKF(k,j,f,i,h))}},
bFy(d,e,f,g){var w,v,u,t
try{u=this.bFx(d,f,g)
return u}catch(t){u=C.a1(t)
if(u instanceof A.lx){w=u
throw C.y(A.dNl(w,e,f.a))}else if(u instanceof A.hD){v=u
throw C.y(v.rg(f.a))}else throw t}},
bFx(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.R(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cy("Component missing an 'id'.",s,r,B.aD,s,"/id",s))
w=o.h(d,q)
v=f.ag(0,B.bQ)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cy("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aD,s,p,s))
u=e.Q.a.h(0,n)
C.bm(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cy("Cannot create component "+n+" without a 'component' type.",s,r,B.aD,s,p,s))
if(v&&o)throw C.y(A.cy("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aD,s,p,s))
if(!v){o=C.ca(d,x.N,x.X)
o.m(0,q,t)
this.Vn(e.KO(s,"Component '"+n+"'"),f).aU8(o)
return o}return this.bFH(d,n,t,e,f)},
bFH(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.blc(d,e,f,g),j="Component '"+e,i=g.KO(k,j+"'"),h=i.a4D(f)
if(k!=null&&!J.eB(d,"@catalogId")&&h.k(0,m)){w=C.cz(h,x.N)
w.H(0,m)
h=w}v=i.amu(f)
u=A.ebg(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.iI(J.il(t),new A.bkO())){w=C.n(u.a)
throw C.y(A.cy(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aD,n,"/"+w,n))}A.SH(t)}o.Vn(i,a0).aU8(o.bg5(d,i,g,h))
j=x.N
w=C.e1(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.I(j,x.X)
for(r=J.dj(d),r=r.gR(r);r.q();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.m(0,p,q.b)}o.bNw(j,e,i,i===g.b,new A.bkP(o,g),a0,"in component '"+e+"'")
return A.ebi(d,h,k,t,v,f)},
blc(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.d0(d)
if(q.U(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cy("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aD,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a4D(f).k(0,r)
if(v!==!0&&q.U(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cy("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aD,t,"/catalogId",t))
return w}return t},
bg5(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.d0(d)
v=w.U(d,n)&&w.U(d,o)}else v=!1
u=g.k(0,o)||v
w=C.I(x.N,x.X)
for(t=J.d0(d),s=t.gbP(d),s=s.gR(s);s.q();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.m(0,q,r.b)}if(v)w.m(0,n,t.h(d,n))
else if(e!==f.b)w.m(0,n,e.a)
return w},
aKz(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.bkS(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.R(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eB(d,"@path"))A.ebe(d,p+" at "+l,l)
t=l.length===0?null:J.x(d,"@call")
if(typeof t=="string")this.bfc(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dj(d),w=w.gR(w),v=l+"/";w.q();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.aa(s,"~","~0")
s=v+C.aa(s,"/","~1")}else s=l
q.$2(r,s)}},
bNw(d,e,f,g,h,i,j){return this.aKz(d,B.cqC,!1,!1,e,!1,f,g,"",h,!1,i,j)},
byd(d,e,f,g){var w,v,u
A:{w=d instanceof A.iN
if(w){v=f
u=B.Uc}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.Ub===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
bfc(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.R(d),e=f.h(d,j)
if(f.U(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cy(f,i,h,B.aD,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.U(d,"args")){f=B.mp
break A}if(x.f.b(s)){f=J.cY(s,x.N,x.X)
break A}if(r)C.aE(A.cy(g+" has null 'args', and 'args' must be an object.",i,h,B.aD,i,a8+"/args",i))
f=C.aE(A.cy(g+" has non-object 'args'.",i,h,B.aD,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cy(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aD,i,a8,i))
if(D.b.S(a0,"@")){A.ebj(a0,f,d,g,a8)
if(a3)this.Vn(a6,b1).aU9(d)
return}w=new A.bkF(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bm(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("r<hS<1,iN>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.J)(a1),++o){n=a1[o]
if(n.y.U(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cy(m,i,h,C.a([A.Li("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.J)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a1(l)
if(k instanceof A.lx){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a_E.prototype={
a5i(d,e){return C.aE(C.bK("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.b3S.prototype={}
A.W4.prototype={
N(){return"NodeState."+this.b}}
A.iO.prototype={
aXX(d){var w
if(this.Q)return
w=this.r
if(!A.erm(w.cg(),d))w.m5(0,d)},
p(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bGI(w[v])
u.z=null
u.x.wh(u.a)},
bGI(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a1(u)
v=C.an(u)
t=$.dIB()
t.cr(D.Nx,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aC(){var w,v,u,t=this,s=t.f
if(s!==B.nu)return C.a4(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a4(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cg()
if(v!=null)w.m(0,"metadata",v)
for(s=J.dj(t.r.cg()),s=s.gR(s);s.q();){u=s.gC(s)
w.m(0,u.a,A.dnL(u.b))}return w},
$imG:1}
A.bVS.prototype={
wh(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.G(o,x.kH)
D.c.a4(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.J)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a1(q)
u=C.an(q)
p=$.dIB()
p.cr(D.Nx,t,v,u)}}}}}
A.kO.prototype={
asX(d){return this.as===d?this.at:null},
gw0(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.TX(C.a(v.x.split("/"),w),new A.b5J(),new A.b5K())
s=$.e_d()
r=s.b.test(t)?C.bg(t,null):null
if(r!=null)return r}return null},
aLX(d){var w,v,u=this.y
u=u!=null&&u.ag(0,B.bQ)>=0
w=x.N
v=x.X
return u?C.a4(["@path",d],w,v):C.a4(["path",d],w,v)},
TO(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ag(0,B.bQ)>=0)w=typeof J.x(d,"@path")=="string"
else{w=J.R(d)
w=typeof w.h(d,"path")=="string"&&!w.U(d,"componentId")}return w},
TP(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ag(0,B.bQ)>=0
v=J.R(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
RC(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ag(0,B.bQ)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.aj(d);w.q();)i.push(l.RC(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.R(d)
if(typeof w.h(d,"path")=="string"&&!w.U(d,"componentId")&&!w.U(d,"@path"))return l.aLX(C.be(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.I(v,t)
for(w=w.gbP(d),w=w.gR(w);w.q();){r=w.gC(w)
q=r.a
p=J.ft(q)
if(!p.t(q,k))s.m(0,p.n(q),r.b)}w=C.I(v,t)
if(i.b(u))for(i=J.dj(u),i=i.gR(i);i.q();){v=i.gC(i)
w.m(0,J.a7(v.a),l.RC(v.b))}s.m(0,k,w)
return s}if(typeof v=="string"){o=C.be(w.h(d,"call"))
u=w.h(d,k)
n=w.h(d,j)
m=!D.b.S(o,"@")?l.as:null
w=x.N
v=x.X
t=C.I(w,v)
t.m(0,"@call",o)
if(n!=null)t.m(0,j,n)
else if(m!=null)t.m(0,j,m)
w=C.I(w,v)
if(i.b(u))for(i=J.dj(u),i=i.gR(i);i.q();){v=i.gC(i)
w.m(0,J.a7(v.a),l.RC(v.b))}t.m(0,k,w)
return t}i=C.I(x.N,x.X)
for(w=w.gbP(d),w=w.gR(w);w.q();){v=w.gC(w)
i.m(0,J.a7(v.a),l.RC(v.b))}return i},
aj7(d){var w,v,u,t=null
for(w=J.aj(d);w.q();){v=w.gC(w)
if(typeof v=="string")u=D.b.S(v,"@")&&!D.b.S(v,"@@")&&!B.Gk.k(0,v)
else u=!1
if(u)throw C.y(A.cy(y.J+v+y.R+B.Gk.a3(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aD,t,t,t))}},
zS(d){var w,v,u
if(D.b.S(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cR(w,"/"))u=D.b.Y(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a1v(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a1q()
return f?B.f5:k}w=l.y
if(w!=null&&w.ag(0,B.bQ)>=0){w=x.f.b(d)
if(w&&J.eB(d,"@path")){w=l.zS(A.dAl(A.r6(d)).a)
l.NB(w)
return l.a.fK(0,w)}if(w&&J.eB(d,"@call")){v=l.aia(d)
if(v instanceof A.lY){l.agY(v)
return f?B.f5:k}u=A.V4(A.r6(d))
if(l.ch&&!D.b.S(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.I(x.N,x.z)
for(w=u.b,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0),t=e+1;w.q();){r=w.d
s.m(0,r.a,l.a1v(r.b,t,!0))}if(A.yu(s,B.f5))return f?B.f5:k
if(A.yu(s,B.nS))return f?B.nS:k
q=l.bkM(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.r6(d)
w=J.d0(p)
l.aj7(w.gbT(p))
if(!l.q9(d,e))return d
q=C.I(x.N,x.z)
for(w=w.gbP(p),w=w.gR(w),t=e+1;w.q();){o=w.gC(w)
n=o.a
m=D.b.S(n,"@@")?D.b.aK(n,1):n
q.m(0,m,l.a1v(o.b,t,f))}return q}}else{if(l.TO(d)){w=l.zS(C.be(J.x(x.f.a(d),"path")))
l.NB(w)
return l.a.fK(0,w)}if(l.TP(d)){u=A.V4(A.r6(x.f.a(d)))
s=C.I(x.N,x.z)
for(w=u.b,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0),t=e+1;w.q();){r=w.d
s.m(0,r.a,l.QH(r.b,t))}q=l.ayD(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.r6(d)
if(!l.q9(d,e))return d
q=C.I(x.N,x.z)
for(w=J.dj(p),w=w.gR(w),t=e+1;w.q();){o=w.gC(w)
q.m(0,o.a,l.QH(o.b,t))}return q}}if(x.j.b(d)){if(!l.q9(d,e))return d
w=[]
for(t=J.aj(d),o=e+1;t.q();)w.push(l.a1v(t.gC(t),o,f))
return w}return d},
QH(d,e){return this.a1v(d,e,!1)},
q9(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.iI(d,new A.b5e(v,e))
if(x.f.b(d)){if(v.TO(d)||v.TP(d))return!0
w=v.y
if(w!=null&&w.ag(0,B.bQ)>=0&&J.iI(J.il(d),new A.b5f()))return!0
return J.iI(J.im(d),new A.b5g(v,e))}return!1},
HZ(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a1q()
w=f?B.f5:o
return A.qp(w,o,x.X)}w=p.y
if(w!=null&&w.ag(0,B.bQ)>=0){w=x.f.b(d)
if(w&&J.eB(d,"@path"))return p.aKP(p.zS(A.dAl(A.r6(d)).a))
if(w&&J.eB(d,"@call")){v=p.aia(d)
w={}
w.a=null
if(v instanceof A.lY){w.a=v
return A.yA(new A.b5B(w,p,f),x.X)}return p.aFV(A.V4(A.r6(d)),e,f,n)}if(w){u=A.r6(d)
w=J.d0(u)
p.aj7(w.gbT(u))
if(!p.q9(d,e))return A.qp(d,o,x.X)
t=C.I(x.N,x.kr)
for(w=w.gbP(u),w=w.gR(w),s=e+1;w.q();){r=w.gC(w)
q=r.a
if(D.b.S(q,"@@"))q=D.b.aK(q,1)
t.m(0,q,p.HZ(r.b,s,f,n))}return A.yA(new A.b5C(t),x.X)}}else{if(p.TO(d))return p.aKP(p.zS(C.be(J.x(x.f.a(d),"path"))))
if(p.TP(d))return p.aFV(A.V4(A.r6(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.r6(d)
if(!p.q9(d,e))return A.qp(d,o,x.X)
w=C.I(x.N,x.kr)
for(t=J.dj(u),t=t.gR(t),s=e+1;t.q();){r=t.gC(t)
w.m(0,r.a,p.bFF(r.b,s,n))}return A.yA(new A.b5D(w),x.X)}}if(x.j.b(d)){if(!p.q9(d,e))return A.qp(d,o,x.X)
w=C.a([],x.j4)
for(t=J.aj(d),s=e+1;t.q();)w.push(p.HZ(t.gC(t),s,f,n))
return A.yA(new A.b5E(w),x.X)}return A.qp(d,o,x.X)},
a1w(d,e){return this.HZ(d,e,!1,!1)},
bFE(d,e,f){return this.HZ(d,e,f,!1)},
bFF(d,e,f){return this.HZ(d,e,!1,f)},
aFV(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.I(x.N,x.kr)
for(w=d.b,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0),v=this.y,u=v!=null,t=e+1;w.q();){s=w.d
r=s.a
q=s.b
o.m(0,r,this.HZ(q,t,u&&v.ag(0,B.bQ)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.yA(new A.b5y(A.yA(new A.b5z(p,this,d,o,new A.b5A(p),f,g),w)),w)},
aia(d){var w=null,v=J.R(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ag(0,B.bQ)>=0)||typeof u!="string"||!D.b.S(u,"@")||!v.U(d,"catalogId"))return w
return new A.lY(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
agY(d){this.d.$1(d)
return null},
adv(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ag(0,B.bQ)>=0&&J.FI(f,"@")&&!J.z(f,"@index")){o=A.iJ("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aBV(d,e)
return m}catch(l){m=C.a1(l)
if(m instanceof A.FJ){w=m
v=i.aGq(w,f)
if(v==null)throw l
if(a0)k=n&&o.ag(0,B.bQ)>=0?i.r:h
else k=h
u=k
if(!A.dAp(e)){if(u==null)throw l
A.dKU(g,e)}t=A.dAm(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aRh(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.dKT(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aPk?o.cx:e
q=i.b8b(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.dKT(q,a1)
return o}else throw l}}catch(l){p=C.a1(l)
if(i.ch&&A.du7(p))throw l
i.HW(p,g)
o=a1?B.f5:h
return o}},
ayD(d,e){return this.adv(d,e,!1,!1,null,null,null)},
bkM(d,e,f){return this.adv(d,e,!1,f,null,null,null)},
bJE(d,e){var w=new A.ccO(A.qp(null,null,x.X),A.qp(0,null,x.S))
d.d_(new A.b5H(w),new A.b5I(this,w,e),x.H)
return w},
a1q(){var w=null,v=new A.lY(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aKP(d){this.NB(d)
return this.a.c6H(d,x.K)},
NB(d){var w=this.e
if(w==null||this.a.aBm(A.b5Q(d))||!this.f.E(0,d))return
w.$1(d)},
aBV(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ag(0,B.bQ)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.aE(A.iJ("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gw0(0)
if(v==null)C.aE(A.cy("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aD,p,p,p))
return m?v:v+C.hB(w)}if(e.a>1000)throw C.y(A.iJ("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ag(0,B.bQ)>=0?d.d:p
if(u==null){if(l&&m.ag(0,B.bQ)>=0&&q.as!=null){t=q.bOk(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.asX(u)
if(s!=null){t=q.Rx(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.Rx(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aGq(d,e){var w=this.y
if(!(w!=null&&w.ag(0,B.bQ)>=0)||D.b.S(e,"@"))return null
if(d.Q!==e)return null
return d.f},
HW(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a_o
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.lY(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.hD?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.lY){u=d
break A}if(d instanceof A.yP){u=d instanceof A.FJ&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.lY(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.hD){u=new A.lY(e,s,d.a,r,d,s,s)
break A}u=new A.lY(e,s,J.a7(d),r,d,s,s)
break A}this.d.$1(u)},
b8b(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aRh(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.dAm(s,e,f)
q=new A.ZD(s,A.qp(null,null,x.X),A.qp(0,null,x.S))
m.d.m(0,r,q)
w=new A.MZ(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a1(p)
t=C.an(p)
m=C.yx(u,t)
o=new C.aS($.b5,x.ny)
o.mY(m)
v=o}v.d_(new A.b5a(n,q,r),new A.b5b(n,new A.b5c(n,r,q),q,d),x.H)
return q},
c52(d){return A.yA(new A.b5M(this.bFE(d,0,!0)),x.i2)},
Bl(d,e,f,g){return this.bkK(d,e,f,g)},
bkJ(d,e,f){return this.Bl(d,e,null,f)},
bkK(b6,b7,b8,b9){var w=0,v=C.l(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$Bl=C.h(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.f5:null
if(b7>1000){q.a1q()
u=b3
w=1
break}a4=q.aia(b6)
if(a4 instanceof A.lY){q.agY(a4)
u=b3
w=1
break}p=A.V4(A.r6(b6))
a5=p.b
a6=C.N(a5).i("bz<1,2>")
a7=C.G(new C.bz(a5,a6),a6.i("M.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.J)(a5),++a8){l=a5[a8]
J.bc(m,l.b)}a5=q.y
a5=a5!=null&&a5.ag(0,B.bQ)>=0
k=q.ah5(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$Bl)
case 10:w=8
break
case 9:c2=k
case 8:n=c2
t=2
w=6
break
case 4:t=3
b4=s.pop()
j=C.a1(b4)
q.HW(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ag(0,B.bQ)>=0)if(!J.iI(n,A.dWK())){a6=b8==null?null:b8.ga34()
a6=a6===!0}else a6=!0
else a6=!1
if(a6){u=b3
w=1
break}a6=C.I(x.N,x.z)
for(b0=0;b0<J.at(o);++b0)a6.m(0,J.x(o,b0).a,J.x(n,b0))
i=a6
h=null
g=null
f=null
e=i
try{if(a5&&m.ag(0,B.bQ)>=0&&D.b.S(p.a,"@")&&p.a!=="@index"){m=A.iJ("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aBV(p,i)}catch(c0){a6=C.a1(c0)
if(a6 instanceof A.FJ){d=a6
f=q.aGq(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ag(0,B.bQ)>=0?q.r:null
g=b1
if(g==null)throw c0
A.dKU(p.a,i)
m=d
b2=i
e=m instanceof A.aPk?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a1(c0)
a1=C.an(c0)
q.HW(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.MZ(p.a,e,p.c,f,!0)),$async$Bl)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$Bl)
case 21:h=c2
case 20:case 16:t=2
w=14
break
case 12:t=11
b5=s.pop()
a2=C.a1(b5)
a3=C.an(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.oD&&m.f===B.ru)){m=b8==null?null:b8.ga34()
m=m===!0}else m=!0
if(m){u=B.f5
w=1
break}m=g!=null?a2:new A.a_o(a2,a3)
q.HW(m,p.a)
u=B.f5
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
return C.k($async$Bl,v)},
aFP(d,e,f,g){var w,v,u=this
if(e>1000){u.a1q()
return g?B.f5:null}w=u.y
if(w!=null&&w.ag(0,B.bQ)>=0){w=x.f.b(d)
if(w&&J.eB(d,"@path")){w=u.zS(A.dAl(A.r6(d)).a)
u.NB(w)
return u.a.fK(0,w)}if(w&&J.eB(d,"@call"))return u.aFM(d,e,f,g)
if(w){v=A.r6(d)
u.aj7(J.il(v))
if(!u.q9(d,e))return d
return u.aFO(v,e,f,g,!0)}}else{if(u.TO(d)){w=u.zS(C.be(J.x(x.f.a(d),"path")))
u.NB(w)
return u.a.fK(0,w)}if(u.TP(d))return u.bFq(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.r6(d)
if(!u.q9(d,e))return d
return u.bFr(v,e,!1,!1)}}if(x.j.b(d)){if(!u.q9(d,e))return d
return u.ah5(d,e+1,f,g)}return d},
bFs(d,e,f){return this.aFP(d,e,null,f)},
aFM(d,e,f,g){var w=this.Bl(A.r6(d),e,f,!0)
if(g)return w
return w.b5(new A.b5j(),x.X)},
bFq(d,e,f){return this.aFM(d,e,null,f)},
aFO(d,e,f,g,h){var w=J.d0(d),v=new A.b5l(h,J.kJ(w.gbT(d))),u=this.ah5(J.kJ(w.gel(d)),e+1,f,g)
return x.e7.b(u)?u.b5(v,x.P):v.$1(u)},
bFr(d,e,f,g){return this.aFO(d,e,null,f,g)},
ah5(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.bPF(f),m=J.R(d),l=C.dh(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.b5w(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga34()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aFP(m.h(d,w),e,n,g)}catch(p){u=C.a1(p)
t=C.an(p)
n.b=!0
if(J.at(k)===0)throw p
return C.ez(k,!1,r).b5(new A.b5s(u,t),x.W)}if(s.b(v)){o=w
J.bc(k,v.d_(new A.b5t(j,o),new A.b5u(n),r))}else j.$2(w,v)}if(J.at(k)===0)return l
return C.ez(k,!1,r).b5(new A.b5v(l),x.W)},
bFt(d,e,f,g){var w,v,u,t=[],s=new A.b5m(t,f),r=new A.b5p(this,d,e,f,new A.b5o(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.b5n(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
aUg(){var w=this
return A.a4G(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
Rx(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.asX(d):null
else w=e
return A.a4G(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bOk(d){return this.Rx(d,null)},
aTe(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a4(["event",C.a4(["name",d,"context",C.I(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.c5(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.x(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aFN(C.c5(s,v,u),e)
if(x.c4.b(q))return q.b5(new A.b5L(t),x.dZ)
if(q==null)return p
w=C.ca(t,v,u)
w.m(0,"event",q)
return w}if(t.U(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aFN(t,e)}return p},
aFN(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.c5(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.aj(J.il(m));v.q();)w.push(J.a7(v.gC(v)))
u=w}else u=D.u
t=n.U(0,o)
s=new A.b5k(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.im(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ag(0,B.bQ)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.J)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bFt(w,0,l,v)
return x.e7.b(p)?p.b5(s,x.dZ):s.$1(p)}}
A.aKy.prototype={
n(d){return"<"+this.a+">"},
gbH(d){return this.a}}
A.a_o.prototype={$ibr:1}
A.bPF.prototype={
ga34(){if(!this.b){var w=this.a
w=w==null?null:w.ga34()
w=w===!0}else w=!0
return w}}
A.ccO.prototype={}
A.ZD.prototype={}
A.acK.prototype={
aRh(d,e,f){var w
if(!A.dAp(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.dAm(d.a,w,f))},
aYu(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.H(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.H(0,d)
w.m(0,d,e)
for(v=new C.eZ(w,w.r,w.e),u=0;v.q();)if(!v.d.e)++u
v=C.N(w).i("bp<1>")
v=C.G(new C.bp(w,v),v.i("M.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.J)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.H(0,q);--u}}}}
A.aPk.prototype={}
A.BR.prototype={
N(){return"Behavior."+this.b}}
A.kb.prototype={}
A.nn.prototype={
t(d,e){if(e==null)return!1
return e instanceof A.nn&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gF(d){return C.aL(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aC(){return C.a4(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.au7.prototype={
vI(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.kZ(0,w.gbyX())
w.aF7()},
byY(d){return this.aF7()},
aF7(){if(this.x)return
A.Bq(new A.bcD(this))},
ay3(){var w,v=this.f,u=C.G(v,x.lD)
D.c.a4(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.J)(u),++w)u[w].$0()},
ae2(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.kZ(0,new A.bd6(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aFR(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.lA&&c7.d)
else w=!1
if(w)return c7.a===B.lA?B.apT:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ag(0,B.bQ)>=0
t=w.a1w(c6,0)
if(x.f.b(c6))if(u)w=J.eB(c6,c1)
else{w=J.d0(c6)
w=w.U(c6,c2)&&!w.U(c6,c3)}else w=!1
if(w)s=C.be(J.x(c6,u?c1:c2))
else s=c0
w=new A.bcV(b9,c7,s)
r=b9.ae2(t,new A.bcG(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a3(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.k2.jk(p.b,c6))return p.a
v=new A.bcH(b9,c6)
w.m(0,q,new C.aNl(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.R(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.yO(w.gbT(c6),new A.bcI())}else w=!1
if(w){w=C.c5(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.aE(A.cy('ChildListTemplate "componentId" must be a String, got '+J.b4(o).n(0)+".",c0,c4,B.aD,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.aE(A.cy('ChildListTemplate "path" must be a String, got '+J.b4(n).n(0)+".",c0,c4,B.aD,c0,c0,c0))
w=b9.a.c
v=new A.bcQ(b9,new A.b3j(o,n))
r=b9.ae2(w.a1w(w.aLX(n),0),new A.bcJ(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.nc(c6,1e4)
v=w.$ti.i("a8<as.E,nn>")
w=C.G(new C.a8(w,new A.bcK(b9),v),v.i("as.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dp(c6,x.X):D.kd
l=C.a([],x.kc)
k=new A.bcE(l)
j=new A.bcS(b9,c8,k)
for(w=J.R(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.iI(J.il(a1),new A.bcL())){a2=C.G(c8,d)
a2.push(D.m.n(a0))
a2=D.c.a3(a2,"/")
i.ps(A.BE(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.b4(a1).n(0)+".","/"+a2,e))
continue}a2=J.d0(a1)
a3=a2.U(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.d0(a3)
if(!(a4.U(a3,c1)&&!a4.U(a3,"@call"))){a4=a4.U(a3,c2)&&!a4.U(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a7(a6).length!==0?J.a7(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wk)
a2=new A.bcR(a9,a8)
b1=b9.ae2(h.c52(a3),new A.bcM(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bcN(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.I(w,x.z)
b3=c7.b
if(b3==null)b3=C.I(w,x.o)
for(v=J.dj(c6),v=v.gR(v);v.q();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.kb(B.wE,c0,c0,!1,!1)
i=i.b
h=C.G(c8,w)
h.push(b4)
b6=b9.aFR(i,b5,h,!1,b2)
if(b5.a!==B.ti)b2.m(0,b4,b6)}for(w=new C.bz(b3,C.N(b3).i("bz<1,2>")).gR(0);w.q();){b7=w.d
if(b7.b.a===B.lA&&!b2.U(0,b7.a))b2.m(0,b7.a,B.apT)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.kb(B.wE,c0,c0,!1,!1)
w=J.e49(c6)
return w.gbP(w).dM(0,new A.bcO(b9,b8,c8,!1),x.X).bu(0)
case 4:return c6}},
aFQ(d,e,f,g){return this.aFR(d,e,f,g,null)},
aiL(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.f()
v=w.lH()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.m5(0,this.bfH(u,d,e))},
bfH(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.c5(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.R(p)
if(s.b(m.h(p,n)))l=C.c5(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.is(r.a(m.h(p,n)),!0,q):C.I(w,v)
m.m(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.ff(n,i,i)
m=J.R(p)
if(s.b(m.h(p,k)))l=C.c5(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.is(r.a(m.h(p,k)),!0,q):C.I(w,v)
m.m(p,k,l)
p=m.h(p,k)}}j=D.c.gal(e)
if(s.b(p))J.bq(p,j,f)
else if(t.b(p))J.bq(p,C.ff(j,i,i),f)
return u},
a1Q(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.ut(x.gF),g=f==null
h.v(0,g?C.ay(x.K):f)
if(d==null||!h.E(0,d))return new A.kb(B.wE,i,i,!1,!1)
w=j.d
w===$&&C.f()
v=w.kV(d)
if(w.a8l(v) instanceof A.vk)return new A.kb(B.aDT,i,i,!1,!1)
if(D.c.aT(v,new A.bcX(f)))return new A.kb(B.wE,i,i,!1,!1)
h.v(0,v)
if(w.bZv(v))return new A.kb(B.ti,i,i,!1,!1)
if(A.pA(v,"/$defs/Action"))return new A.kb(B.Uv,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ag(0,B.bQ)>=0
s=j.bfP(d)
if(A.pA(v,"/$defs/DynamicBoolean"))return new A.kb(B.lA,i,i,!0,!1)
if(A.pA(v,"/$defs/DynamicString")&&!D.c.aT(B.a4F,new A.bcY(j,v))&&!D.c.aT(s,new A.bcZ(j,t)))return new A.kb(B.lA,i,i,!1,!0)
if(D.c.aT(B.a4F,new A.bd_(j,v)))return new A.kb(B.lA,i,i,!1,j.buD(d,e,f))
if(!g&&D.c.aT(v,A.evU()))return new A.kb(B.Uv,i,i,!1,!1)
if(D.c.aT(s,new A.bd0(j,t))){r=D.c.aT(s,new A.bd1(j,t))
q=D.c.aT(s,new A.bd2(j,t))
p=D.c.aT(s,new A.bd3(j,t))
o=D.c.aT(s,new A.bd4(j,t))
g=r&&!q
return new A.kb(B.lA,i,i,g,!r&&p&&!o)}n=w.Ky(v)
if(D.c.aT(v,new A.bd5())||n.a!==0){m=C.I(x.N,x.o)
for(g=new C.bz(n,C.N(n).i("bz<1,2>")).gR(0);g.q();){l=g.d
w=l.a
m.m(0,w,j.a1Q(l.b,w,h))}return new A.kb(B.AM,m,i,!1,!1)}k=w.a6w(0,v)
if(k!=null)return new A.kb(B.aDU,i,j.a1Q(k,i,h),!1,!1)
return new A.kb(B.wE,i,i,!1,!1)},
bHo(d){return this.a1Q(d,null,null)},
buD(d,e,f){var w,v,u,t,s,r,q,p,o=new C.ut(x.gF)
o.v(0,f==null?B.dGe:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.R(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.iI(r,new A.bcC(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.f()
p=s.kV(C.a4(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
H_(d,e){var w,v,u,t,s=this.d
s===$&&C.f()
w=s.kV(d)
if(A.pA(w,"/$defs/DataBinding")||A.pA(w,"/$defs/FunctionCall"))return!0
v=s.Ky(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
bfP(d){var w=C.a([],x.d)
new A.bcB(this,new C.ut(x.gF),w).$1(d)
return w},
bM7(d){var w,v,u=J.R(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bFN(d){var w,v,u,t,s=J.x(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.f()
v=x.N
u=w.kV(C.a4(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.R(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
QN(d){return this.bGK(d)},
bGK(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$QN=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.aUg().bkJ(d,0,!1),$async$QN)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a1(h)
if(q instanceof A.oD&&q.f===B.ru){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.oD?q.e:null
l=r.a
k=l.a
j=q instanceof A.oD?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.ps(A.BE(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$QN)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$QN,v)},
bFz(d,e,f){var w=d.aTe(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.TO(e))return d.aTe(d.QH(e,0),f)
return null},
p(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.ue(0)
v.r=null
v.ay3()}}
A.agV.prototype={}
A.a7Z.prototype={
b4O(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.WZ(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.kZ(0,new A.bn6(v))
v.y!==$&&C.bX()
v.y=w
u=u.c.kZ(0,new A.bn7(v))
v.z!==$&&C.bX()
v.z=u
v.a1N(new A.bn8(v))},
a1N(d){var w=this
if(w.as)return;++w.CW
try{A.Bq(d)}finally{if(--w.CW===0&&w.at)w.p()}},
agX(d,e,f,g){var w
if(!this.cx.bm(0,new C.V(e,f),new A.bn4()).E(0,d))return
w=this.a
w.ps(A.BE(d,null,null,g,null,w.a))},
bFc(d){var w
if(this.as)return
w=this.a
w.ps(A.dKE(w,d))},
bFe(d){if(this.as||!this.db.E(0,d))return
this.a.ala(new A.ST("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bFf(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.ps(A.BE("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
adJ(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bEt()
w.bKa()},
bEt(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("iO<1>")
for(;;){if(!(h.a!==0&&q.a<p&&!i.as&&!i.at))break
w=q.a
n=C.G(h,o)
v=n
u=!1
for(m=v,l=m.length,k=0;k<m.length;m.length===l||(0,C.J)(m),++k){t=m[k]
if(i.as||i.at)break
s=q.h(0,t)
if(s==null||t.Q){h.H(0,t)
u=!0
continue}j=q.a
if(j>=p)break
r=j
i.a0e(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bKa(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.GG(new A.bn5(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bFf()},
YL(d){var w,v,u,t=this.$ti.i("r<iO<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bo(u,C.N(u).i("bo<2>")))}return s},
p(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.Bq(new A.bn9(w))},
abN(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.byk(v.a.y,"/",B.dzo,null)
if(w.Q||!v.d.U(0,w))return
v.Q=v.d.h(0,w)
v.c.m5(0,w)},
byV(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.abN()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gR(t),s=r.d;t.q();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a0e(u)}}finally{--r.ch
r.adJ()}},
byW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cY(q,new A.bn2(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("iO<1>")
w=C.ay(q)
v=!1
q=C.G(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.J)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.bc(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.m5(0,null)
j.Of(t)
if(o.h(0,q.y)!=null)j.abN()}}for(q=w,q=C.dc(q,q.r,C.N(q).c),o=q.$ti.c;q.q();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a0e(r)}}finally{--j.ch
j.adJ()}},
aDi(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aFn(j.aEw(d,e,B.PE,a1),f,a1,g,B.yV)
if(g!=null){j.w.bm(0,d,new A.bmT(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.ra(h.c)}catch(p){i=C.a1(p)
if(i instanceof A.yP){v=i
j.agX("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aFo(j.agt(d,e,B.PF,A.yA(new A.bmU(h),x.b),a1,i),h,f,a1,g,B.yV).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.agX("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aFo(j.agt(d,e,B.PF,A.yA(new A.bmV(h),x.b),a1,i),h,f,a1,g,B.yV).a}j.cx.H(0,new C.V(d,e))
n=w.c54(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.b3S(i,h,A.euy(i,e,A.e6M(i),a0,j.gbFb(),j.gbFd(),n))
n=A.dNu(A.dUq(d,e,a1),d,h.b,e,B.mp,o,B.nu,A.yA(new A.bmW(h),x.b),j.$ti.c)
n.y=t
s=j.agM(n,h,f,a0,a1,g,w.gao4().aON(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.au7(i,n,C.a([],x.u),C.I(m,x.lQ))
k=i.a
i=i.b
w=k.ra(i.c)
k=w.ga99()
l.d=A.edH(n,w.gJ3(),k)
i=A.e9G(l.bHo(n),w.amu(i.b))
l.c!==$&&C.bX()
l.c=i
m=A.qp(C.I(m,x.z),null,x.P)
l.e!==$&&C.bX()
l.e=m
l.vI()
r=l}catch(p){j.Of(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.p()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.f()
q=i.aa5(new A.bmX(j,s))}catch(p){r.p()
j.Of(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.p()}else s.y=q
return s.a},
byk(d,e,f,g){return this.aDi(d,e,f,g,null,1)},
bg4(d){var w,v
try{w=this.a.ra(d.c).x.h(0,d.b)
return w}catch(v){if(C.a1(v) instanceof A.yP)return null
else throw v}},
agt(d,e,f,g,h,i){return A.dNu(A.dUq(d,e,h),d,i,e,B.mp,null,f,g,this.$ti.c)},
aEw(d,e,f,g){return this.agt(d,e,f,null,g,"Placeholder")},
agM(d,e,f,g,h,i,j){var w=this,v=d.f===B.FA?w.cx.h(0,new C.V(d.b,d.d)):null,u=w.$ti,t=new A.agV(d,f,h,i,j,e,g,v,C.I(x.U,u.i("iO<1>")),C.ay(x.N),u.i("agV<1>"))
w.d.m(0,d,t)
w.e.m(0,f,d)
w.f.bm(0,d.b,new A.bn3(w)).E(0,d)
return t},
aFn(d,e,f,g,h){return this.agM(d,null,e,null,f,g,h)},
aFo(d,e,f,g,h,i){return this.agM(d,e,f,null,g,h,i)},
bfj(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.buH(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.nu){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.YL(e):B.aa5
r=new C.Y(s,new A.bmM(g),C.a0(s).i("Y<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("r<iO<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.agX("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aFn(g.aEw(d,a0,B.FA,a3),a1,a3,a2,B.yV)
return t.a}catch(n){u.kO(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bg4(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.nu
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.PE))if(!t)if(l==null)if(j===B.PF){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.PE){g.w.bm(0,d,new A.bmN(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.YL(e):B.aa5
r=new C.Y(s,new A.bmO(g),C.a0(s).i("Y<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("r<iO<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aDi(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kO(v)
throw n}},
buH(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
bfO(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.ay(x.U)
if(a3===0)return a4
w=new A.bmR(C.I(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dj(a5.e),v=v.gR(v),u=a5.a.d,t=x.f,s=x.j;v.q();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.vJ){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aH(q,a1,a1),p,u))return a4
continue}if(o instanceof A.vk){if(!s.b(p))continue
r=J.R(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.nn){if(w.$3(new C.aH(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aH(q,a1,a1),l,u))return a4}continue}r=o instanceof A.CK
k=a1
j=a1
if(r){i=o.gbT(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.R(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aH(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.N(k),f=new C.ps(k,k.r,g.i("ps<1>")),f.c=k.e,e=J.R(l),g=g.c;f.q();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aH(q,m,d),a0,u))return a4}}}}return a4},
a0e(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bxi(d)}finally{--w.ch
w.adJ()}},
bxi(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.f()
c7=c7.cg()
w=c7}if(w==null)w=B.mp
c7=x.N
v=x.X
u=C.c5(w,c7,v)
t=C.ay(c7)
s=c4.$ti
r=s.i("r<iO<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.bfO(c8,u)
o=C.I(c7,x.S)
for(n=c8.z,n=new C.bz(n,C.N(n).i("bz<1,2>")).gR(0),m=c4.r;n.q();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.m(0,j,(k==null?0:k)+1)}else for(k=c4.YL(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.J)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.I(x.U,s.i("iO<1>"))
s=x.S
e=C.I(c7,s)
c6.b=!1
d=new A.bn_(c6,c8,e)
a0=new A.bn1(c6,c4,C.I(x.ot,s),c8,f,q,e)
for(s=J.dj(c8.e),s=s.gR(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.q();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.vJ){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aH(a2,c5,c5),a3,m)
if(a5!=null)u.m(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.vk){if(!i.b(a3))continue
a1=J.R(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.nn){b0=a9.c
a5=a0.$4$index(new C.aH(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aH(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.m(0,a2,a7)
continue}a1=a4 instanceof A.CK
b1=c5
if(a1){b2=a4.gbT(0)
b3=a4.b
b1=b3
b4=b2}else b4=c5
if(a1){if(!i.b(a3))continue
a1=J.R(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
b5=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aH(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.N(b4),b6=new C.ps(b4,b4.r,b0.i("ps<1>")),b6.c=b4.e,b7=J.R(a9),b0=b0.c,a7=c5;b6.q();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.c5(a9,c7,v)
a5=a0.$3(new C.aH(a2,a8,b8),b9,m)
if(a5!=null)a7.m(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.m(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kO(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bz(v,C.N(v).i("bz<1,2>")).gR(0);v.q();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.nu)t.E(0,r.b)}for(v=C.dc(t,t.r,t.$ti.c),s=f.$ti.i("bo<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.q();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bo(f,s).aT(0,new A.bn0(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gae(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cg()
c7=C.G(new C.bp(u,C.N(u).i("bp<1>")),c7)
v=c7.length
s=J.R(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.J)(c7),++h){a2=c7[h]
u.m(0,a2,A.dFt(s.h(c3,a2),u.h(0,a2)))}n.aXX(new C.lO(u,x.bj))
if(!n.Q)c4.bwK(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.J)(c0),++h)c4.Of(c0[h])},
bwK(d){new A.bmZ(this).$2(d,"")},
ad5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.G(new C.bo(v,C.N(v).i("bo<2>")),l.$ti.i("iO<1>"))
w.z.a4(0)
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
if(s.gae(s))v.H(0,t)}for(v=w.Q,v=C.dc(v,v.r,C.N(v).c),q=l.w,p=v.$ti.c;v.q();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gae(n))q.H(0,o)}}if(e&&d.f===B.FA)if(!(r&&s.aT(0,new A.bmY(l,d)))&&l.cx.h(0,new C.V(t,d.d))==w.w)l.cx.H(0,new C.V(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.J)(u),++m)l.ad5(u[m],e)
d.p()},
Of(d){return this.ad5(d,!0)}}
A.lj.prototype={
gZu(){return B.eZF},
t(d,e){if(e==null)return!1
if(!(e instanceof A.lj))return!1
if(this.gZu()!==e.gZu())return!1
return A.dFD(this.a,e.a)},
gF(d){return C.aL(this.gZu(),A.dFE(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.ZB.prototype={
gZu(){return B.eZT},
t(d,e){if(e==null)return!1
if(!(e instanceof A.ZB))return!1
if(this.c!==e.c)return!1
return this.b0h(0,e)},
gF(d){return C.aL(A.lj.prototype.gF.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.b9j.prototype={}
A.bwY.prototype={
bX_(d){var w,v,u,t=d.b,s=t.a
if(!this.d.U(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.ee3(w.a)
if(u==null)u=B.aq2
this.ahk(s,A.oE(v,u,null,null,w.aC(),s,null))
return}this.bGF(s,t.b)},
Tl(d,e,f){return this.bX2(d,e,f)},
bX2(d,e,f){var w=0,v=C.l(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Tl=C.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.ahj(d,f,k),$async$Tl)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a1(h)
if(m instanceof A.oD){q=m
i=new A.FK(j,null,new A.SQ(q.f.c,q.a))}else{p=m
o=p instanceof A.hD?p.a:J.a7(p)
m=J.at(o)===0?y.X:o
i=new A.FK(j,null,new A.SQ("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.azk(i,d.a)
w=8
return C.b(r.Zr(l),$async$Tl)
case 8:u=l
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Tl,v)},
ahj(d,e,f){return this.bkY(d,e,f)},
bkY(d,e,f){var w=0,v=C.l(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$ahj=C.h(function(a0,a1){if(a0===1)return C.i(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.oE("RpcHandler is disposed.",B.aq1,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.oE("Surface not found: "+q,B.jC,null,null,null,null,null))
s=null
try{s=A.V4(d.d)}catch(g){h=C.a1(g)
if(h instanceof A.hD){r=h
throw C.y(A.oE(r.a,B.jC,null,null,null,null,null))}else throw g}n=s.a
m=t.bFw(s.d,n,e)
q=m.f.c
p=d.a
if(!A.Fs(q,p)){h=q
throw C.y(A.oE("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.jC,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.oE("Function not found: "+n,B.jC,null,null,null,null,null))
t.awc(l,n,f)
t.bfb(s.b,e,m,f)
h.a=h.b=null
q=t.bhS(e,m,p,f,new A.bx1(h))
k=A.a4G(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bx6(m,e),q.y,q.f).Rx(m.a,A.TH(m))
j=t.bFv(s.b,k,new A.bx2(h),new A.bx3(h))
i=A.dKe(m,l,j)
q=J.R(i)
if(q.gbt(i))throw C.y(A.oE("Invalid function arguments for '"+n+"': "+q.dM(i,new A.bx4(),x.N).a3(0,"; "),B.jC,null,null,null,null,null))
h.a=h.b=null
u=t.a_F(d.c,l,j,k,new A.bx5(h))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$ahj,v)},
awc(d,e,f){var w=null,v=A.oE("Function '"+e+y.Y,B.jC,w,w,w,w,w)
throw C.y(v)},
bfb(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.N(d).i("bo<2>")
o=C.G(new C.bo(d,o),o.i("M.E"))
w=C.a0(o).i("e4<1>")
o=new C.e4(o,w)
o=new C.b_(o,o.gD(0),w.i("b_<as.E>"))
w=w.i("as.E")
while(o.q()){v=o.d
p.push(new C.ahW(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.bud(t.b,e,f,g)
for(w=J.R(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.ahW(o,w.h(s,r)))}if(u)throw C.y(A.oE(y.o,B.ze,q,q,q,q,q))},
bud(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kd
v=J.R(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.S(u,"@")){t=this.bFD(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.awc(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kJ(J.im(r))
return r!=null?[r]:D.kd}return J.kJ(v.gel(d))},
bFD(d,e,f){var w,v="catalogId",u=null,t=J.R(d),s=t.h(d,v)
if(t.U(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bFv(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.I(x.N,x.z)
for(p=new C.bz(d,C.N(d).i("bz<1,2>")).gR(0);p.q();){o=p.d
o.toString
v=o
J.bq(w,v.a,e.QH(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bD(t)?j:t
o=g.$0()!=null?B.jC:B.ze
o=A.oE(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a1(m)
if(p instanceof A.oD)throw m
else{s=p
l=g.$0()
r=l==null?A.dHt(s):l
q=r instanceof A.hD?r.a:J.a7(r)
p=J.bD(q)?j:q
o=A.du7(r)?B.jC:B.ze
throw C.y(A.oE(p,o,r,k,k,k,k))}}},
a_F(d,e,f,g,h){return this.buw(d,e,f,g,h)},
buw(d,e,f,g,a0){var w=0,v=C.l(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a_F=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a5i(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a_F)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bD(p)?y.X:p
l=A.oE(l,B.jC,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.FK(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a1(h)
if(l instanceof A.oD)throw h
else{o=l
j=a0.$0()
n=j==null?A.dHt(o):j
m=n instanceof A.hD?n.a:J.a7(n)
l=J.bD(m)?y.X:m
i=A.du7(n)?B.jC:B.ze
throw C.y(A.oE(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a_F,v)},
bFw(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.b_(t,t.gD(0),s.i("b_<aU.E>")),s=s.i("aU.E");t.q();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.oE("Catalog not found: "+d,B.jC,q,q,q,q,q))}throw C.y(A.oE("No catalog available for function resolution.",B.jC,q,q,q,q,q))},
bhS(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.aXX(d.x)
return A.dKS(w,new A.bwZ(d),"/",new A.bx_(e,d),!1,h,v)}w=A.dKW()
v=A.TH(e)
u=A.aXX(f)
if(u==null)u=B.bQ
return A.dKS(w,v,"/",new A.bx0(e),!1,h,u)},
Zr(d){return this.bk2(d)},
bk2(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Zr=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.db(q,x.H),$async$Zr)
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
return C.k($async$Zr,v)},
bQL(d){var w,v,u=null,t=this.d,s=C.G(new C.bp(t,C.N(t).i("bp<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.J)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.ahk(w,new A.oD(B.ru,u,q,"CANCELLED",u,u,w))}},
ff(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.G(new C.bp(w,C.N(w).i("bp<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
s.ahk(t,new A.oD(B.ru,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
p(){return this.ff(null)},
aGu(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.T(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.iB(e,f)
else w.cH(0,g)},
ahk(d,e){return this.aGu(d,e,null,null)},
bGF(d,e){return this.aGu(d,null,null,e)}}
A.tp.prototype={}
A.C6.prototype={}
A.QN.prototype={
gbH(d){return this.b}}
A.cqs.prototype={
a2V(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(this.a2V(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cY(d,w,v)
t=C.I(w,v)
for(s=u.gbP(u),s=s.gR(s);s.q();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.m(0,q,this.a2V(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.btp(p,e)
if(o==null)return t
w=C.I(w,v)
w.m(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
btp(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.cD(d,"#"),h=i<0,g=h?d:D.b.Y(d,0,i),f=h?"":D.b.aK(d,i+1),e=m.bjv(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.ko(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a1R(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.S(f,"/$defs/")){r=m.b
h=J.bD(r)
if(h)return l
q=new A.QN(r,"commonTypes")
t=A.a1R(r,f)}else q=e
h=!s.b(t)
if(h&&B.dGP.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.QN(p,"fallbackCommonTypes")
t=A.a1R(p,f)}if(!s.b(t))throw C.y(A.ko(k+d+"'",l,l,j,l,l))
o=m.bif(w)
v.m(0,w,o)
h=m.d
h.m(0,o,l)
v=x.N
s=x.X
n=C.ca(J.cY(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.m(0,o,m.a2V(n,q))
return o},
bjv(d,e){var w,v
if(d.length===0)return e
if(D.b.cR(d,"common_types.json")){w=this.b
v=J.bD(w)
return v?null:new A.QN(w,"commonTypes")}if(D.b.cR(d,"catalog.json"))return new A.QN(this.a,"catalog")
return null},
bif(d){var w,v,u=C.W("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.aa(d,u,"_")
u=this.d
if(!u.U(0,t))return t
for(w=2;;++w){v=t+w
if(!u.U(0,v))return v}}}
A.Zl.prototype={
n(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.Wm.prototype={
aU8(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.boP(a6)
a5.toString
x.G.a(a5)
w=J.R(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.wn(v,!1))A.A3("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.A3(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.wn(t,!1))A.A3(a0,e,"Component type '"+t+d)
if(u){if(w.U(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.A3("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a4D(t).k(0,a2)&&w.U(a5,a2)&&typeof w.h(a5,a2)!="string")A.A3("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a4D(t):D.q
q=u&&f.a.amu(t)
if(u){A.ecd(a5,r,v)
A.eca(a5,r,v)}p=f.gbFK().h(0,t)
o=p==null
if(o&&!f.d.d)A.A3(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.U(a5,"@checks"))A.A3("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.q:A.ecf(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cvd
l=C.I(x.N,x.X)
for(j=w.gbP(a5),j=j.gR(j);j.q();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.m(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.Rp(l,"",g,v,!0)
if(o){if(u)f.aKA(a5,r,v,!0,g)
return}w=f.a
A.dNT(A.azH(A.ecl(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.bfg(l,n,p,v,t)
if(u){for(w=new C.nI(A.aot(a5,J.x(A.dGf(w),t)).a());w.q();){u=w.b
o=u.a
if(!A.wn(o,!1)){u=u.b
l=C.aa(u,"~","~0")
A.A3("/"+C.aa(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aKA(a5,r,v,q,g)}},
bfg(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.i5(d,d.r,d.e),v=s.a.a;w.q();){u=w.d
if(B.dGE.k(0,u)&&!e.k(0,u)){t=C.aa(u,"~","~0")
A.A3("/"+C.aa(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gae(e)||J.z(J.x(f,"additionalProperties"),!0))return
for(w=new C.i5(d,d.r,d.e),v=s.a.a;w.q();){u=w.d
if(!e.k(0,u)){t=C.aa(u,"~","~0")
A.A3("/"+C.aa(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aKA(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.aps],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dsT)
m.push(B.apu)
if(!e.k(0,"metadata"))m.push(B.duv)
if(g)m.push(B.apt)
if(g&&!e.k(0,"checks"))m.push(B.dth)
for(w=m.length,v=J.d0(d),u=0;u<m.length;m.length===w||(0,C.J)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.U(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.Rp(o,"/"+C.n(p),h,f,!0)
t=this.gbFL().h(0,r)
t.toString
n=C.n(p)
A.dNT(A.azH(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.eci(o,p,f)}},
c6x(d,e,f,g){var w=A.boP(e)
w.toString
return this.ace(d,x.G.a(w),f,g,f!=null)},
aU9(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.R(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cy("A function call has no string '@call'.",u,t,B.aD,u,u,u))
this.a.y.h(0,r)
for(s=J.aj(s.gbT(d));s.q();){w=s.gC(s)
v=B.aqQ.k(0,w)
if(v)continue
throw C.y(A.cy("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.aqQ.a3(0,", ")+".",u,t,B.aD,u,u,u))}},
ace(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbFM().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gbt(g))v.push(A.Li("unrecognized_function",w,g,r))
throw C.y(A.cy(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.Uc
v=v===B.Ub}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gbt(g))v.push(A.Li("invalid_function_call",w,g,r))
throw C.y(A.cy(w,r,q,v,r,g,r))}u=A.azH(o,e,!0)
v=J.R(u)
if(v.gbt(u)){t=A.dNS(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cy(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.dM(u,new A.boM(),x.N).a3(0,"; "),r,q,t,r,g,r))}},
c6y(d){return},
beW(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.R(e)
if(s.gD(e)>1000)throw C.y(A.cy("Function call '"+d+y.W,v,u,B.aD,v,f,v))
if(!this.e)return
if(!A.wn(d,!0))throw C.y(A.cy("Function name '"+d+t,v,u,B.aD,v,f,v))
for(s=J.aj(s.gbT(e));s.q();){w=s.gC(s)
if(!A.wn(w,!0))throw C.y(A.cy("Function argument '"+w+"' in function '"+d+t,v,u,B.aD,v,f+"/args/"+A.axl(w),v))}},
Rp(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.R(d),v=e+"/",u=0;u<w.gD(d);++u)j.Rp(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cY(d,v,t)
r=j.e
if(r)for(q=J.aj(s.gbT(s));q.q();){p=q.gC(q)
o=$.e3a()
if(o.b.test(p)&&!B.Gk.k(0,p))throw C.y(A.cy(y.J+p+y.R+B.Gk.a3(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aD,i,e+"/"+A.axl(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mp
break A}if(w.b(m)){w=J.cY(m,v,t)
break A}w=C.aE(A.cy("Call to '"+n+"' passes 'args' that is not an object (got "+J.b4(m).n(0)+").",i,"VALIDATION_FAILED",B.aD,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.dY3(l,j.a.a,f==null)
j.beW(n,w,e)
for(v=w.gbP(w),v=v.gR(v),t=e+"/args/";v.q();){q=v.gC(v)
p=q.b
q=q.a
q=C.aa(q,"~","~0")
j.Rp(p,t+C.aa(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.S(n,"@"))j.ace(n,w,g,e,h)}else j.ace(n,w,g,e,h)
return}for(w=s.gbP(s),w=w.gR(w),v=e+"/";w.q();){t=w.gC(w)
r=t.b
t=t.a
t=C.aa(t,"~","~0")
j.Rp(r,v+C.aa(t,"/","~1"),f,g,h)}},
gbFK(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.I(x.N,p)
for(v=q.a.gc55(),v=v.gbP(v),v=v.gR(v),u=q.c,t=q.f;v.q();){s=v.gC(v)
r=s.a
s=A.axk(A.dx9(s.b,q.gah3(),u,t))
s.toString
w.m(0,r,p.a(s))}q.r=w
p=w}return p},
gbFM(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.I(x.N,o)
for(v=p.a.y,v=v.gbP(v),v=v.gR(v),u=p.c,t=p.f,s=p.e;v.q();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.ece(r)
r=A.axk(A.dx9(r,p.gah3(),u,t))
r.toString
w.m(0,q,o.a(r))}p.w=w
o=w}return o},
gbFL(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.I(x.N,p)
for(v=B.aj8.gbP(B.aj8),v=v.gR(v),u=q.c,t=q.f;v.q();){s=v.gC(v)
r=s.a
s=A.axk(A.dx9(s.b,q.gah3(),u,t))
s.toString
w.m(0,r,p.a(s))}q.x=w
p=w}return p},
gah3(){var w,v=this,u=v.y
if(u===$){w=new A.boQ(v).$0()
v.y!==$&&C.ba()
v.y=w
u=w}return u}}
A.a2x.prototype={
M(){return new A.aDu()}}
A.aDu.prototype={
gb5o(){var w=this.e
w===$&&C.f()
return w},
aso(){var w=this,v=A.ebN(w.a.c,x.bL)
w.d=v
w.e=A.duN(v.c,new A.bPw(w),x.a7)},
a0(){this.a6()
this.aso()},
b1(d){var w,v=this
v.bd(d)
if(d.c!==v.a.c){v.asp()
w=v.d
w===$&&C.f()
w.p()
v.aso()}},
p(){this.asp()
var w=this.d
w===$&&C.f()
w.p()
this.a7()},
A(d){var w,v,u=null,t=this.d
t===$&&C.f()
w=t.c.cg()
t=this.a.c
v=w==null?new A.aP7(t,u):A.dBY(w,u,u)
return new A.ab8(t,new A.a5B(u,new C.hI(v,new A.Hm(t)),u),u)},
asp(){return this.gb5o().$0()}}
A.aP7.prototype={
A(d){A.dLI(d)
A.eBb(d,null,new A.apq(this.c.y,null))
return D.bg}}
A.aTH.prototype={}
A.af4.prototype={
M(){return new A.aIh(B.cqj,B.aa7,B.cql)}}
A.aIh.prototype={
aCf(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.J)(w),++t)s.push(A.duN(w[t].r,new A.c2O(this),u))
this.d=s},
aCg(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u)w[u].$0()},
a0(){this.a6()
this.aCf()},
b1(d){var w=this
w.bd(d)
if(!C.fa(d.f,w.a.f)){w.aCg()
w.aCf()}},
p(){this.aCg()
this.a7()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.J)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eu(t)
q=q.a
q=q==null?null:q.mN(0,0,p,p.gF(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.aE(C.o1("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.m){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.G(new C.a8(l,A.dXO(),w),w.i("as.E"))
n.f=o
return C.dO(new A.c2P(n,m===D.G,l,o,D.c.aT(o,new A.c2Q()),k))}}
A.aTW.prototype={}
A.TO.prototype={
dt(d){return!1}}
A.a7X.prototype={}
A.jy.prototype={}
A.apq.prototype={
t(d,e){if(e==null)return!1
return e instanceof A.apq&&e.a===this.a&&e.b==this.b},
gF(d){return C.aL(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a5B.prototype={
dt(d){return!1}}
A.NT.prototype={
M(){return new A.aL6(C.a([],x.u))}}
A.aL6.prototype={
gbMd(){var w=this.d
w===$&&C.f()
return w},
aDj(){var w=this
w.d=A.duN(w.a.c.r,new A.cev(w),x.G)
w.aIn()},
aIn(){var w,v,u,t,s,r,q,p,o,n,m=this
m.aiI()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cg()
t=A.dVa(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.aj(J.im(t)),r=m.e,q=v.c,p=x.X;s.q();){o=s.gC(s)
n=o instanceof A.lj?o.a:o
if(w.b(n))r.push(A.duN(q.a1w(n,0),new A.ceu(m),p))}},
aiI(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u)w[u].$0()
D.c.a4(w)},
a0(){this.a6()
this.aDj()},
b1(d){var w=this
w.bd(d)
if(d.c!==w.a.c){w.aiI()
w.aJu()
w.aDj()}},
p(){this.aiI()
this.aJu()
this.a7()},
A(d){var w=this.a,v=w.c
if(v.f!==B.nu){A.dWf(d,v,w.d)
return D.bg}return A.emV(d,v)},
aJu(){return this.gbMd().$0()}}
A.adP.prototype={
M(){return new A.aFx()}}
A.aFx.prototype={
p(){var w=this.d
if(w!=null)w.$0()
this.a7()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.ec()
t.a=!0
u.d=A.dLt(new A.bUr(t,u,v,w,d),null).$0()
return v.bl()}}
A.aTN.prototype={}
A.aU7.prototype={}
A.OZ.prototype={
LT(){if(this.c==null)return
var w=$.eq
if(w.p4$===D.mx)w.p1$.push(new A.bCf(this))
else this.l(new A.bCg())}}
A.ab8.prototype={
dt(d){return this.f!==d.f}}
A.oS.prototype={
t(d,e){if(e==null)return!1
return e instanceof A.oS&&this.ag(0,e)===0},
gF(d){var w=this.gaFJ()
return C.aL(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.gaFJ(),v=w.a,u=(v.a?v.mP(0):v).n(0),t=w.b
if(t<=0)u+=D.b.aS("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aS("0",t-v)+u
else{v-=t
u=D.b.Y(u,0,v)+"."+D.b.aK(u,v)}}return this.a.a?"-"+u:u},
aC(){return this.n(0)},
ag(d,e){var w=A.dAs(this,e)
return w.a.a.ag(0,w.b.a)},
ad(d,e){var w=A.dAs(this,e),v=w.a
return new A.oS(v.a.ad(0,w.b.a),v.b)},
am(d,e){return this.ad(0,new A.oS(e.a.mP(0),e.b))},
aS(d,e){return new A.oS(this.a.aS(0,e.gc70()),D.m.ad(this.b,e.gc76()))},
Ex(d){var w,v=this.a
if(v.gCK(0)<=53){w=this.b
if(w>=0&&w<=22)return v.Ex(0)/B.a4k[w]
if(w<0&&w>=-22)return v.Ex(0)*B.a4k[-w]}return C.dst((v.gbZL()?D.m.n(v.a9(0)):v.n(0))+"e"+-this.b)},
gaFJ(){var w,v=this,u=v.d
if(u===$){w=new A.b63(v).$0()
v.d!==$&&C.ba()
v.d=w
u=w}return u},
$ieV:1}
A.ab5.prototype={
N(){return"SubdomainType."+this.b}}
A.r3.prototype={
aC(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.J)(w),++s){r=w[s]
p.push(C.a4(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a4(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)}}
A.Jr.prototype={
M(){var w,v,u=x.oW,t=C.a([],u)
u=C.a([],u)
w=C.a([],x.kC)
v=Date.now()
return new A.akW(E.zK,t,u,w,""+v,new C.cR(D.bj,$.aF()),D.c.gP(B.NM))},
c6C(){return A.eAZ().$0()},
c0p(){return A.ez2().$0()},
akK(d,e,f,g,h,i){return F.dYB().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
ajN(d,e){return A.dYC().$2(d,e)}}
A.akW.prototype={
ghM(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.Ft?D.fi:w}return w},
gFO(){var w=this.e
return w===E.kn||w===E.jG||w===E.pr},
a0(){var w=this
w.a6()
$.aM.dh$.push(w)
w.Yq()
$.aM.p1$.push(new A.d8Z(w))},
oe(d){var w=this
if(d===D.AI||d===D.wB||d===D.nZ){w.xE()
w.ZH()}else if(d===D.fn&&w.ghM()===B.ir)w.rW()},
p(){var w,v=this
v.dy=!0
$.aM.jN(v)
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
w.a5$=$.aF()
w.a_$=0
v.a7()},
a15(d){var w,v=this
v.l(new A.d8E(v,d,Date.now()))
w=v.cy
if(w!=null)w.T(0)
v.cy=C.cw(B.b09,v.gbCD())},
Yq(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Yq=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bk(),$async$Yq)
case 7:q=e
p=C.bm(J.x(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.X.bz(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.aj(o);i.q();){m=i.gC(i)
l=A.e70(m)
if(l!=null)J.bc(n,l)}J.th(n,new A.d80())
if(r.c!=null)r.l(new A.d81(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a1(g)
j=C.an(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Yq,v)},
Q6(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Q6=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.h7(new C.Y(i,new A.d8z(),C.a0(i).i("Y<1>")))
m=D.b.u((n==null?D.c.gP(i):n).b)
l=r.cx
k=m.length>60?D.b.Y(m,0,60):m
i=C.G(i,x.at)
i=C.a([new A.r3(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.Y(l,new A.d8A(r),C.a0(l).i("Y<1>")))
r.CW=C.ce(i,0,C.cS(100,"count",x.S),x.dB).bu(0)
if(r.c!=null)r.l(new A.d8B())
t=4
w=7
return C.b(C.bk(),$async$Q6)
case 7:q=e
i=r.CW
l=C.a0(i).i("a8<1,U<c,@>>")
i=C.G(new C.a8(i,new A.d8C(),l),l.i("as.E"))
w=8
return C.b(q.aQ("String","professor_conversas_v1",D.X.bp(i,null)),$async$Q6)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a1(h)
o=C.an(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Q6,v)},
byA(){this.xE()
this.l(new A.d8y(this))},
b61(d){this.xE()
this.l(new A.d7r(this,d))},
Ov(d){return this.bkV(d)},
bkV(d){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Ov=C.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.d89(s,d))
u=3
w=6
return C.b(C.bk(),$async$Ov)
case 6:r=f
o=s.CW
n=C.a0(o).i("a8<1,U<c,@>>")
o=C.G(new C.a8(o,new A.d8a(),n),n.i("as.E"))
w=7
return C.b(r.aQ("String","professor_conversas_v1",D.X.bp(o,null)),$async$Ov)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a1(l)
p=C.an(l)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$Ov,v)},
aD7(d){var w,v,u=null,t=x.p,s=C.a([B.b5L],t)
if(d!=null)s.push(C.aW(u,u,u,u,AQ.a1X,u,u,d,u,u,u,"Fechar conversas",u))
s=C.K(s,D.j,u,D.d,D.e,0,u,u)
w=Q.d3(B.bq6,B.f0a,R.avD,new A.d8w(this,d),C.bW(D.o,u,u,u,u,u,u,Aw.jE,u,u,new C.bh(C.p(12),D.z),u,u,u))
v=this.CW.length
return C.q(u,C.cj(!0,C.w(C.a([new C.B(AP.ZJ,s,u),new C.B(D.e9,w,u),B.dao,C.Z(v===0?B.daW:C.lG(!0,u,u,new A.d8x(this,d),v,u,u,u,D.eK,u,u,D.C,!1),1)],t),D.aC,u,D.d,D.e,0,D.i),D.W,!0),D.h,u,u,B.aHN,u,u,B.f67,u,u,u,u,288)},
bxw(){return this.aD7(null)},
b6H(){var w=this.c
w.toString
Ax.Fx(D.B.j(0.5),!0,"Fechar conversas",w,new A.d7w(this),new A.d7x(),D.d9,x.H)},
gbyl(){var w,v,u,t,s,r,q,p,o,n
try{q=$.bb().b
q===$&&C.f()
q=q.gaL().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.c_:p
q=J.x(v,"full_name")
if(q==null)q=J.x(v,"name")
u=D.b.u(C.n(q==null?"":q))
if(J.at(u)!==0){q=D.c.gP(J.Lh(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.lX(t,"@")){q=D.c.gP(J.Lh(t,"@"))
return q}}catch(n){s=C.a1(n)
r=C.an(n)}return"aluno"},
btN(d){var w=this,v=w.at
if(v!=null)v.T(0)
w.ax=D.m.Z(d,30,300)
w.at=C.ml(D.jo,new A.d8i(w))},
Zc(d){return this.biI(d)},
axE(){return this.Zc(!1)},
biI(d){var w=0,v=C.l(x.H),u,t=this
var $async$Zc=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.xE()
t.l(new A.d84(t))
t.a.c.$0()
case 1:return C.j(u,v)}})
return C.k($async$Zc,v)},
b8R(){var w,v=this,u=v.dx
if(u==null)return
H.oX()
w=!v.y
v.l(new A.d7G(v,w))
u.SG(w)},
Bi(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Bi=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(Au.dAY(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.Mj),$async$Bi)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.d86(t,n))
w=4
return C.b(C.fS(A5.iJ,null,x.H),$async$Bi)
case 4:if(t.c==null){w=1
break}t.l(new A.d87(t))
s=n.gaOA()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gFO()?5:7
break
case 5:t.a15(new F.kt("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aET(D.fi,q),$async$Bi)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaOA()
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
return C.b(n.nB(),$async$Bi)
case 13:m.aOp(e,p)
case 12:case 10:t.a15(new F.kt("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aOq(q)
case 6:case 1:return C.j(u,v)}})
return C.k($async$Bi,v)},
rW(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$rW=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ghM()!==B.ir||r.id){w=1
break}t=4
w=7
return C.b(W.dq0(),$async$rW)
case 7:q=e
if(J.bD(q))throw C.y(B.doH)
p=J.apm(q,new A.d7y(),new A.d7z(q))
o=W.dKa(p,D.dBA,!1)
r.go=o
l=o
w=8
return C.b(l.BC(l.a.CW),$async$rW)
case 8:t=10
w=13
return C.b(o.aVT(),$async$rW)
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
break}r.l(new A.d7A(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a1(i)
if(l instanceof C.Tz){n=l
if(r.c==null){w=1
break}r.l(new A.d7B(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.d7C(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$rW,v)},
ZH(){var w,v=this,u=v.p2
if(u!=null)u.T(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.p()},
a16(d){var w=this,v=d===B.Ft?D.fi:d
w.xE()
w.l(new A.d8U(w,v))
if(v===B.ir)w.rW()
else{w.ZH()
w.l(new A.d8V(w))
if(v===D.fi)w.HM(D.fi)}},
xE(){var w,v,u=this,t=u.at
if(t!=null)t.T(0)
t=u.y=!1
w=u.p2
if(w!=null)w.T(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lc()
if(u.c!=null?!u.dy:t)u.l(new A.d85(u))},
a0V(){var w=0,v=C.l(x.y),u,t=this,s
var $async$a0V=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.c6C(),$async$a0V)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.d8D(t))
u=!1
w=1
break}if(s.b===!1){t.b6n()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a0V,v)},
rX(d,e,f){return this.btJ(d,e,f)},
HM(d){return this.rX(d,null,null)},
aET(d,e){return this.rX(d,e,null)},
bDA(d,e){return this.rX(d,null,e)},
btJ(a2,a3,a4){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rX=C.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a0V(),$async$rX)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.d8l(a0,q))}if(a2===B.rk){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.ajN(a0.a,a0.b),$async$rX)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.d8m(a0,q))
case 5:q.l(new A.d8n(q))
C.v6()
t=8
i=a2===B.ir
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.rW(),$async$rX)
case 13:if(!q.id){o=q.r
o=F.bs6(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.c0p(),$async$rX)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbyl()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.akK(n,new A.d8o(q),new A.d8p(q),new A.d8q(q),!i,p)
q.dx=m
w=15
return C.b(m.zo(),$async$rX)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.btN(p.e)
q.l(new A.d8r(q))
if(i)q.btM()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a1(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.ru?l.a:"Falha ao iniciar."
q.l(new A.d8s(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lc()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.d8t(q))
w=r.pop()
break
case 10:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$rX,v)},
btM(){var w=this,v=w.p2
if(v!=null)v.T(0)
C.cw(D.C4,w.gbkm())
w.p2=C.ml(D.xM,new A.d8g(w))},
Bj(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$Bj=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.kn||k===E.jG)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.u7(),$async$Bj)
case 7:p=e
w=8
return C.b(p.nB(),$async$Bj)
case 8:o=e
l.bW5(o)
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
return C.k($async$Bj,v)},
agB(d){var w,v=this,u=D.b.u(d)
if(u.length===0)return
if(!v.gFO()){v.db.cA(0,D.ch)
if(v.ghM()===B.rk)v.HM(B.rk)
else if(v.ghM()===B.ir)v.HM(B.ir)
else v.aET(D.fi,u)
return}w=v.dx
if(w!=null)w.aOq(u)
H.oX()
v.a15(new F.kt("aluno",u,0))
v.db.cA(0,D.ch)},
Ft(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$Ft=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.d6(D.H,null,new A.d7D(t),null,r,!0,!0,!0,null,null,!1,!1,x.lP),$async$Ft)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.xE()
t.ZH()
t.l(new A.d7E(t,s))
t.bDA(B.rk,s)
case 1:return C.j(u,v)}})
return C.k($async$Ft,v)},
b6n(){var w=null,v=this.c
v.toString
C.d6(D.H,w,new A.d7u(this),w,v,!0,!0,!1,w,w,!1,!1,x.H)},
asS(){var w=null,v=this.c
v.toString
C.d6(D.H,w,new A.d7F(this),w,v,!0,!0,!0,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.ghM()===B.Ft?A4.xm:D.B
return C.rm(D.h1,C.bP(v,u,w.ghM()===B.Ft?w.bKq(d):w.bKu(d),v,v,v),v,v,new A.d8Y(w),v,v,v,v,v)},
bKq(d){var w,v,u=this,t=null,s=x.l,r=C.af(d,D.bz,s).w,q=C.af(d,D.bz,s).w,p=C.cW(0,C.dS(y.G,D.x,t,t,D.f.j(0.75),D.IE,new A.d8J(),!1,D.b_,D.b0,!1,t,t,B.azk,t,t),t),o=x.V,n=C.bj(t,C.aZ(C.q(t,t,D.h,t,t,new C.u(t,t,t,t,C.a([new C.bx(40,D.at,D.o.j(0.15),D.M,90)],o),t,D.ad),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.B.j(0.5),l=x.p
m=C.aZ(new C.bd(V.mS,C.K(C.a([u.bDw(new A.d8K(u,d),D.f.j(0.15),m,D.cN,"Voltar para a p\xe1gina anterior"),C.Z(C.w(C.a([C.K(C.a([B.eeC,D.aQ,C.q(t,t,D.h,t,t,D.fp,t,6,t,t,t,t,t,6)],l),D.j,t,D.ak,D.e,0,t,t),D.aK,C.d("Escolha como deseja aprender",t,t,t,t,t,C.ad(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.j,t,D.d,D.e,0,D.i),1),B.dIY],l),D.j,t,D.d,D.e,0,t,t),t),t,t,t)
s=Math.max(0,C.af(d,D.Z,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.p(12)
v=u.avJ(new A.d8L(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.Dg,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.q(t,B.btm,D.h,t,t,new C.u(w,t,C.ab(D.o.j(0.3),1),v,t,t,D.k),t,44,t,t,t,t,t,44),!0)
w=C.ab(D.o.j(0.8),2)
o=C.a([new C.bx(0,D.at,D.o.j(0.2),D.M,12)],o)
return new C.aO(D.U,t,D.a1,D.r,C.a([p,B.do3,n,C.cj(!1,C.w(C.a([new C.B(new C.O(16,r.r.b+14,16,8),m,t),C.Z(C.dE(C.aZ(new C.bd(D.o2,C.w(C.a([new C.ac(t,s,t,t),v,D.y,u.avJ(new A.d8M(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fc,"Conversar com Professor","Modo Livre (Dialogar)",C.q(t,C.b3C(C.dS("assets/images/professor/lady-justice-avatar.webp",D.x,t,t,t,t,new A.d8N(),!1,D.b_,D.b0,!1,t,t,t,t,t),t),D.h,t,t,new C.u(D.B,t,w,t,o,t,D.ad),t,48,t,t,AU.a_i,t,t,48),!1),new C.B(new C.O(0,8,0,q.r.d+20),C.or(B.bpY,t,B.ecb,new A.d8O(u),C.iB(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.j,t,D.ak,D.e,0,D.i),t),t,t,t),t,D.E,t,D.ae,t,t,!1,D.C),1)],l),D.j,t,D.d,D.e,0,D.i),D.W,!1)],l),t)},
avJ(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.dZ2,D.K,w,w),u=C.d(e,w,w,w,w,w,C.ad(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.K,w,w),t=D.o.j(0.2),s=C.p(999),r=C.ab(D.o.j(0.4),1),q=x.p,p=new C.B(D.ae,C.w(C.a([i,D.Y,v,D.af,new C.bd(B.aG9,u,w),D.y,C.q(w,C.K(C.a([C.al(f,D.o,w,w,w,12),D.aQ,C.d(g,w,w,w,w,w,AV.av5,w,w,w),D.bG,B.boy],q),D.j,w,D.d,D.J,0,w,w),D.h,w,w,new C.u(t,w,r,s,w,w,D.k),w,w,w,w,B.b1r,w,w,w)],q),D.j,w,D.d,D.e,0,D.i),w)
q=D.B.j(0.6)
s=C.p(16)
r=C.p(16)
if(j)v=C.eO(p,w,w,new A.ad0(D.f.j(0.35),16,2,w),D.aZ)
else{v=C.p(16)
v=C.q(w,p,D.h,w,w,new C.u(w,w,C.ab(D.f.j(0.2),1),v,w,w,D.k),w,w,w,w,w,w,w,w)}return C.aR(!1,D.D,!0,s,C.au(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.O)},
Qn(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.H:e
return C.bB(w,!0,w,C.aR(!1,D.D,!0,w,C.au(!1,w,!0,new C.ac(k,k,C.al(h,f,w,w,w,i),w),D.au,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.fE(0,new C.ar(u,1,D.A,-1)),w,w,D.O),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.aa,w)},
bDx(d,e,f,g,h,i,j){return this.Qn(d,e,f,g,h,20,i,j)},
a14(d,e,f,g,h){return this.Qn(d,null,D.f,null,e,f,g,h)},
aES(d,e,f){return this.Qn(d,null,D.f,null,e,20,f,40)},
bDy(d,e,f,g,h,i,j){return this.Qn(d,null,e,f,g,h,i,j)},
bDw(d,e,f,g,h){return this.Qn(d,e,D.f,f,g,20,h,40)},
bKu(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.af(d,D.Z,n).w.a.a
switch(p.ghM().a){case 3:w=B.cwR
break
case 2:w=B.c6L
break
default:w=B.cmn
break}v=C.cW(0,p.bmU(d),o)
u=p.bcR(d,m)
t=C.Z(p.beI(d),1)
w=p.b9Y(d,w)
n=C.af(d,D.bz,n).w
s=p.gFO()?p.bGh():p.bGi(d)
r=x.p
s=C.a([v,B.do0,C.cj(!1,C.w(C.a([u,t,w,C.aZ(new C.bd(D.o3,new C.B(new C.O(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.j,o,D.d,D.e,0,D.i),D.W,!1)],r)
if(p.Q!=null)s.push(C.cW(0,new C.h3(D.B.j(0.55),!0,C.aZ(C.w(C.a([D.tE,D.ag,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.w6,o,o,o)],r),D.j,o,D.d,D.J,0,D.i),o,o,o),o),o))
if(p.e===E.pr)s.push(B.do_)
q=new C.aO(D.U,o,D.a1,D.r,s,o)
if(m>=1024)return C.K(C.a([p.bxw(),C.Z(q,1)],r),D.j,o,D.d,D.e,0,o,o)
return q},
bmU(d){var w,v,u,t,s,r=this,q=null
if(r.ghM()===B.ir){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.kn||v===E.jG?D.cE:D.b0
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
v=C.a([C.dF(D.x,new C.ac(s,u,new W.a3Q(w,q),q),D.r,v)],x.p)
u=r.p1
if(u!=null){t=u.a
u=u.b
v.push(C.bj(q,C.q(q,q,D.h,q,q,new C.u(q,q,C.ab(D.f.j(0.9),2),q,q,q,D.ad),q,80,q,q,q,q,q,80),q,q,t-40,q,u-40,q))}return C.cx(q,new C.aO(D.U,q,D.c6,D.r,v,q),D.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.d8c(r),new A.d8d(r,w),q,q,q,q,q,q,q,new A.d8e(r,d),q,q,q,q,q,q,q,!1,D.aF)}return AM.Ku}if(r.ghM()===D.fi)return new C.aO(D.U,q,D.c6,D.r,C.a([B.aVJ,C.dS(y.G,D.x,q,q,D.f.j(0.25),D.IE,new A.d8f(),!1,D.b_,D.b0,!1,q,q,B.azj,q,q),B.aZc,r.av8(D.o.j(0.1),384)],x.p),q)
return new C.aO(D.U,q,D.c6,D.r,C.a([B.aYS,r.av8(D.o.j(0.1),384)],x.p),q)},
av8(d,e){var w=null
return C.bj(w,C.aZ(C.q(w,w,D.h,w,w,new C.u(w,w,w,w,C.a([new C.bx(30,D.at,d,D.M,90)],x.V),w,D.ad),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bLn(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.af(e,D.Z,x.l).w.a
t.l(new A.d8Q(t,d))
H.oX()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.Wp(new C.v(u,v)).bZ(new A.d8R())
s.Wm(new C.v(u,v)).bZ(new A.d8S())
C.cw(D.m_,new A.d8T(t))},
bcR(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.af(d,D.bz,x.l).w
if(o.ghM()===B.rk)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.ghM()===D.fi&&o.e===E.zK)w="Di\xe1logo aberto com o professor"
else{v=B.cW9.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.aES(o.gb6G(),D.y8,"Conversas do Professor"),D.Q],v))
u.push(o.aES(new A.d7U(o),D.eL,"Voltar"))
u.push(D.ai)
t=D.f.j(0.15)
s=C.p(999)
if(o.ghM()===B.ir)r="C\xc2MERA"
else r=o.ghM()===D.fi?"CONVERSA":"LEIS"
u.push(C.Z(C.w(C.a([C.K(C.a([B.b7t,D.Q,new C.bQ(1,D.am,C.q(n,C.d(r,n,1,D.v,n,n,C.ad(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.F,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.u(t,n,n,s,n,n,D.k),n,n,n,n,Ad.fa,n,n,n),n)],v),D.j,n,D.d,D.e,0,n,n),C.d(w,n,1,D.v,n,n,C.ad(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.i),1))
u.push(D.Q)
u.push(o.a14(new A.d7V(o),D.cN,16,"Fechar Professor",36))
u=C.K(u,D.j,n,D.d,D.e,0,n,n)
s=C.a([o.agq(new A.d7W(o,d),!0,D.dw,"Cards IA")],v)
if(e>=1024)s.push(o.bCM(new A.d7X(o),Ac.hj,"Nova janela"))
if(o.ghM()===B.rk)D.c.v(s,C.a([o.agq(new A.d7Y(o),!0,D.c7,"Trocar")],v))
if(o.ghM()===B.ir&&o.k2){t=o.k1
r=t?B.bkt:B.blx
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.B:D.f
D.c.v(s,C.a([o.bDy(new A.d7Z(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aO(D.U,n,D.a1,D.h,C.a([o.a14(new A.d8_(o),D.bX,16,"Ver explica\xe7\xe3o gravada",36),C.bj(n,C.q(D.x,C.d(""+t.length,n,n,n,n,n,B.e_1,n,n,n),D.h,n,B.aFW,D.fp,n,16,n,n,D.cJ,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gFO()){t=o.y
r=t?D.dT:D.nj
t=t?"Retomar conversa":"Pausar conversa"
t=o.a14(o.gb8Q(),r,16,t,36)
r=D.f.j(0.15)
q=C.p(999)
p=o.ax
D.c.v(s,C.a([t,C.q(n,C.d(""+D.m.ai(p,60)+":"+D.b.aR(D.m.n(D.m.a2(p,60)),2,"0"),n,n,n,n,n,Ab.Hl,n,n,n),D.h,n,n,new C.u(r,n,n,q,n,n,D.k),n,n,n,n,D.oE,n,n,n)],v))}t=o.e
if(t===E.kn||t===E.jG)D.c.v(s,C.a([C.q(n,B.dDK,D.h,n,n,new C.u(D.e6,n,n,C.p(999),n,n,D.k),n,n,n,n,D.eV,n,n,n)],v))
return new C.B(new C.O(16,m.r.b+14,16,8),C.w(C.a([u,D.N,C.cs(D.axg,s,D.aM,n,6,8)],v),D.aC,n,D.d,D.e,0,D.i),n)},
agq(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.al(f,D.o,w,w,w,14)],t),r=e?D.F:D.a_
D.c.v(s,C.a([D.aQ,C.d(g,w,w,w,w,w,C.ad(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,r,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.aR(!1,D.D,!0,w,C.au(!1,w,!0,C.q(w,C.K(s,D.j,w,D.d,D.J,0,w,w),D.h,w,w,w,w,36,w,w,D.e9,w,w,w),D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.ll(new C.ar(u,1,D.A,-1)),w,w,D.O)},
bCM(d,e,f){return this.agq(d,!1,e,f)},
beI(d){return C.dO(new A.d83(this))},
beG(d){var w,v,u,t,s,r=null
if(this.gFO())return D.bg
w=Math.min(384,C.af(d,D.Z,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.B.j(0.2)
t=C.p(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.ej(!0,new C.bd(new C.aB(0,w,0,1/0),C.eO(C.q(r,C.w(C.a([B.brO,D.y,B.eey,D.af,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.ad(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.K,r,r)],x.p),D.j,r,D.d,D.J,0,D.i),D.h,r,r,new C.u(u,r,r,t,r,r,D.k),r,r,r,r,D.cj,r,r,r),r,r,new A.ad0(v,24,2,r),D.aZ),r),r)},
ZT(d,e,f,g){var w=null
return new C.B(A_.bp,C.bB(w,!0,w,C.aR(!1,D.D,!0,w,C.au(!1,C.p(16),!0,C.w(C.a([this.a14(g,e,19,f,44),D.cd,new C.ac(56,w,C.d(f,w,2,w,w,w,C.ad(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.K,w,w),w)],x.p),D.j,w,D.d,D.J,0,D.i),w,!0,w,w,w,w,new C.F(d,x.O),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.H,0,w,w,w,w,w,D.O),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.aa,w),w)},
beH(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.af(d,D.Z,x.l).w.a.a
if(j>=640)w=350
else{v=D.l.Z(j*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=l.ay
v=t.length
if(v>2)t=D.c.fn(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.fK.j(0.94)
r=C.p(14)
q=C.ab(K.i9,1)
u.push(C.q(k,C.d(l.gFO()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",k,k,k,k,k,B.dVH,D.K,k,k),D.h,k,k,new C.u(s,k,q,r,k,k,D.k),k,k,k,k,D.b5,k,k,k))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.J)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.fK.j(0.95):D.o.j(0.92)
n=new C.ao(14,14)
if(r){m=new C.ar(K.i9,1,D.A,-1)
r=new C.bi(m,m,m,m)}else r=k
u.push(C.q(k,C.d(o.b,k,4,D.v,k,k,B.dRS,D.K,k,k),D.h,k,k,new C.u(q,k,r,new C.az(n,n,n,n),k,k,D.k),k,k,k,D.bY,B_.Cq,k,k,k))}u=C.w(u,D.aC,k,D.d,D.J,0,D.i)
s=l.z
r=s?B.d99:D.M
s=s?0:1
q=l.e
n=q===E.jG&&!l.y
s=Ap.T4(C.wx(new C.Ww(n,q===E.kn&&!l.y,w,B.f3I),D.aJ,D.xJ,s),D.lV,D.xJ,r)
r=l.y?B.efO:l.bJL()
r=C.a([new C.bd(D.pP,u,k),D.af,s,B.eeo,D.af,r],v)
u=l.e
if((u===E.kn||u===E.jG)&&!l.y)D.c.v(r,C.a([D.N,B.fdM],v))
u=l.as
if(u!=null)D.c.v(r,C.a([D.N,AK.b3k(B.boE,G.fK,C.d(u,k,k,k,k,k,AY.Af,k,k,k),L.mQ,k)],v))
r.push(D.ag)
r.push(C.cs(D.pB,C.a([l.ZT("professor-funcao-camera",B.Dg,"C\xe2mera",new A.d82(l)),l.ZT("professor-funcao-arquivo",R.CZ,"Imagem ou PDF",l.gbkj()),l.ZT("professor-funcao-leis",D.c7,"Leis",l.gasP()),l.ZT("professor-funcao-transcricao",D.bX,"Transcri\xe7\xe3o",l.gb79())],v),D.aM,k,4,10))
return C.aZ(new C.bd(D.AS,C.w(r,D.j,k,D.d,D.J,0,D.i),k),k,k,k)},
bJL(){var w,v=null
switch(this.e.a){case 3:w=C.K(C.a([T.Ni,D.aQ,new C.bQ(1,D.am,C.d("Explicando em voz alta\u2026",v,1,D.v,v,v,B.Ha.qM(D.o,D.F),v,v,v),v)],x.p),D.j,v,D.ak,D.J,0,v,v)
break
case 2:w=C.K(C.a([B.d1w,D.Q,new C.bQ(1,D.am,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.v,v,v,B.Ha.qM(A3.bE,D.F),v,v,v),v)],x.p),D.j,v,D.ak,D.J,0,v,v)
break
case 1:w=C.K(C.a([AN.GE,D.aQ,new C.bQ(1,D.am,C.d("Conectando com o professor\u2026",v,1,D.v,v,v,B.Ha.cd(D.o),v,v,v),v)],x.p),D.j,v,D.ak,D.J,0,v,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,B.Ha.cd(D.c9),D.K,v,v)
break}return w},
b9Y(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="Permitir microfone",k=n.ghM()===D.fi||n.ay.length===0?m:D.c.gal(n.ay),j=n.f
if(j==null)j=n.ghM()===B.ir?n.r:m
w=x.p
v=C.a([],w)
if(k!=null){u=k.a==="professor"
t=u?G.fK.j(0.95):D.o.j(0.9)
s=C.p(16)
r=u?C.ab(K.i9,1):m
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,m,m,m,m,m,C.ad(m,m,D.f.j(0.7),m,m,m,m,m,m,m,m,10,m,m,D.F,m,m,!0,m,0.8,m,m,m,m,m,m),m,m,m)
p=k.b
o=u?D.a9:D.aI
D.c.v(v,C.a([C.q(m,C.dE(C.w(C.a([q,D.aK,C.d(p,m,m,m,m,m,C.ad(m,m,u?D.BI:D.f,m,m,m,m,m,m,m,m,13,m,m,o,m,1.5,!0,m,m,m,m,m,m,m,m),m,m,m)],w),D.n,m,D.d,D.e,0,D.i),m,D.E,m,m,m,m,!1,D.C),D.h,m,B.aFP,new C.u(t,m,r,s,m,m,D.k),m,m,m,m,AC.iM,m,m,1/0),D.N],w))}if(j!=null){u=D.o.j(0.9)
t=C.p(16)
s=C.ab(D.f.j(0.2),1)
r=C.a([C.d(j,m,m,m,m,m,D.H8,m,m,m)],w)
q=n.f
p=!1
if(q!=null)if(n.dx==null)q=D.b.k(q,l)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.N,n.Y5(new A.d7K(n),D.f,D.f.j(0.2),X.uF,l)],w))
if(n.f===y.V&&n.dx!=null)D.c.v(r,C.a([D.N,n.Y5(new A.d7L(n),D.f,D.f.j(0.2),B0.uI,"Ouvir a voz")],w))
if(n.r!=null&&n.f==null&&n.ghM()===B.ir)D.c.v(r,C.a([D.N,C.cs(D.aA,C.a([n.Y5(new A.d7M(n),D.f,D.f.j(0.2),A1.hk,"Tentar de novo"),n.Y5(new A.d7N(n),D.f,D.o,D.fc,"Conversar sem c\xe2mera")],w),D.aM,m,8,8)],w))
D.c.v(v,C.a([C.q(m,C.w(r,D.n,m,D.d,D.e,0,D.i),D.h,m,m,new C.u(u,m,s,t,m,m,D.k),m,m,m,m,D.eJ,m,m,1/0),D.N],w))}if(n.ghM()===D.fi){u=G.fK.j(0.9)
t=C.p(999)
s=C.ab(K.i9,1)
r=n.db
D.c.v(v,C.a([C.q(m,C.K(C.a([C.Z(C.cU(m,D.u,!1,m,!0,D.r,m,C.cX(),r,m,m,m,m,m,2,B.bw6,D.E,!0,m,m,!0,m,!1,m,D.aL,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,n.gbDB(),m,!1,m,m,!1,m,!0,m,D.aq,m,m,m,m,m,m,m,m,m,m,m,D.A6,!0,D.ah,m,D.aU,m,D.GX,m,m),1),new C.f9(r,new A.d7O(n),m,m,x.iO)],w),D.j,m,D.d,D.e,0,m,m),D.h,m,m,new C.u(u,m,s,t,m,m,D.k),m,m,m,m,B.b1s,m,m,m),D.N],w))}v.push(new C.ac(m,34,A6.hh(!0,m,m,new A.d7P(n,e),4,m,m,m,m,D.G,new A.d7Q(),!1),m))
v.push(D.af)
return C.aZ(new C.bd(V.mS,new C.B(D.cn,C.w(v,D.j,m,D.d,D.J,0,D.i),m),m),m,m,m)},
Y5(d,e,f,g,h){var w=null
return C.aR(!1,D.D,!0,w,C.au(!1,w,!0,C.q(w,C.K(C.a([C.al(g,e,w,w,w,14),D.aQ,new C.bQ(1,D.am,C.d(h,w,1,D.v,w,w,C.ad(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.j,w,D.d,D.J,0,w,w),D.h,w,w,w,w,36,w,w,D.e9,w,w,w),D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.bb,w,w,D.O)},
bGh(){var w,v,u=this,t=null,s=u.w,r=s?X.uF:B.blR,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.fK.j(0.9):D.f
w=u.w
v=w?D.u_:D.f
w=w?D.f:D.cH
q=u.bDx(new A.d8G(u),v,w,s,r,q,48)
r=C.bW(D.e6,t,t,t,t,D.f,t,t,t,t,new C.bh(C.p(999),D.z),t,t,Z.nL)
s=u.e===E.pr?B.aq0:B.dCP
return C.K(C.a([q,D.S,C.Z(new C.ac(t,48,C.cr(s,t,new A.d8H(u),r),t),1)],x.p),D.j,t,D.d,D.e,0,t,t)},
bGi(d){var w,v,u=this,t=null,s=C.af(d,D.Z,x.l).w,r=u.e,q=r===E.vX||r===E.rD
r=u.x?t:new A.d8I(u)
s=s.a.a>=640
w=s?32:24
v=C.p(999)
w=C.bW(D.o,t,t,t,t,D.f,t,t,new C.O(w,0,w,0),t,new C.bh(v,D.z),t,t,C.ad(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.F,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.aq0
else{if(q)s=A1.hk
else s=u.ghM()===D.fi?X.uF:D.dw
s=C.al(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.ghM()===D.fi?"Falar agora":"Me explique"
v=C.K(C.a([s,D.Q,new C.bQ(1,D.am,C.d(v,t,1,D.v,t,t,t,t,t,t),t)],x.p),D.j,t,D.d,D.J,0,t,t)
s=v}return C.K(C.a([new C.bQ(1,D.am,new C.bd(B.aG6,new C.ac(1/0,48,C.cr(s,t,r,w),t),t),t)],x.p),D.j,t,D.ak,D.e,0,t,t)}}
A.ad0.prototype={
aH(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.aG(),l=C.b0()
l.r=this.b.gB(0)
l.b=D.bd
w=l.c=this.d
v=x.eh
u=new C.bR(m.r,D.ao,null,null,C.a([],v))
m=w/2
t=this.c
u.K(new C.k3(C.d_(new C.ae(m,m,m+(e.a-w),m+(e.b-w)),new C.ao(t,t))))
for(m=C.a5m(u),w=C.a([],x.ds),t=new C.a5n(m,!1,w),s=m.a;t.q();){r=t.c
if(r===0||t.f)C.aE(C.jT('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.UG(t,r)
p=0
for(;;){t.CM()
o=w[r].b
o===$&&C.f()
if(!(p<o.a.length()))break
t.CM()
o=w[r].b
o===$&&C.f()
n=Math.min(p+7,o.a.length())
d.br(new C.bR(s,m.b,null,new C.d5([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
cT(d){return!this.b.t(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a0m.prototype={
M(){return new A.aML(null,null)}}
A.aML.prototype={
gHL(){var w,v=this,u=v.d
if(u===$){w=C.cp(null,D.jo,null,1,null,v)
w.wu(0,!0)
v.d!==$&&C.ba()
v.d=w
u=w}return u},
p(){this.gHL().p()
this.b3v()},
A(d){var w=null,v=x.bA,u=this.gHL(),t=this.a.c
return new C.ei(new C.b7(u,new C.b2(0.45,1,v),v.i("b7<bw.T>")),!1,C.q(w,w,D.h,w,w,Ay.wJ,w,t,w,w,w,w,w,t),w)}}
A.a09.prototype={
M(){return new A.aLg(null,null)}}
A.aLg.prototype={
gHL(){var w,v=this,u=v.d
if(u===$){w=C.cp(null,A5.iJ,null,1,null,v)
w.wu(0,!0)
v.d!==$&&C.ba()
v.d=w
u=w}return u},
p(){this.gHL().p()
this.b3o()},
A(d){var w=this.a.c?B.bXH:B.cAl
return C.dq(this.gHL(),new A.ceK(this,w),null,null)}}
A.RL.prototype={
M(){return new A.aPK(new C.cR(D.bj,$.aF()))},
ajN(d,e){return this.e.$2(d,e)}}
A.aPK.prototype={
gBF(){var w=this.d
return w===$?this.d=this.a.c:w},
gQm(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.cR(new C.en(w,D.dJ,D.cs),$.aF())}return v},
a0(){this.a6()
this.BW()},
p(){var w=this.gQm(),v=$.aF()
w.a5$=v
w.a_$=0
w=this.f
w.a5$=v
w.a_$=0
this.a7()},
BW(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$BW=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.ctq(t))
s=t.a
s.toString
w=3
return C.b(s.ajN(t.gBF(),D.b.u(t.gQm().a.a)),$async$BW)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.ctr(t,r))
case 1:return C.j(u,v)}})
return C.k($async$BW,v)},
gbDz(){var w,v,u=D.b.u(this.f.a.a).toLowerCase()
if(u.length===0)return B.NM
w=this.a.f
v=C.a0(w).i("Y<1>")
v=C.k8(new C.Y(w,new A.ctt(u),v),15,v.i("M.E"))
w=C.G(v,C.N(v).i("M.E"))
return w},
A(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=x.l,a9=C.af(b1,D.Z,a8).w,b0=B.cQe.h(0,a6.gBF().a)
if(b0==null)b0=B.cpt
w=C.af(b1,D.Z,a8).w
a9=a9.a.a>=640
v=a9?16:0
u=a9?16:0
t=a9?24:0
t=AS.dJV(new C.ao(t,t),D.vF)
s=C.ab(K.i9,1)
r=a9?24:20
a9=a9?24:20
a8=C.af(b1,D.bz,a8).w
q=D.o.j(0.2)
p=C.p(12)
o=x.p
p=C.K(C.a([C.q(a7,B.bqA,D.h,a7,a7,new C.u(q,a7,C.ab(D.o.j(0.3),1),p,a7,a7,D.k),a7,32,a7,a7,a7,a7,a7,32),D.ai,B.b5o,C.aR(!1,D.D,!0,a7,C.au(!1,a7,!0,B.dJz,D.au,!0,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,new A.cty(b1),a7,a7,a7,a7,a7,a7,a7),D.h,G.fK,0,a7,a7,B.aOP,a7,a7,D.O)],o),D.j,a7,D.d,D.e,0,a7,a7)
q=C.K(C.a([B.b4S,new C.bQ(1,D.am,C.d(a6.gBF().c+" \xb7 "+a6.gBF().b,a7,1,D.v,a7,a7,Az.Ss,D.rJ,a7,a7),a7)],o),D.j,a7,D.d,D.e,0,a7,a7)
n=C.cU(a7,D.u,!1,a7,!0,D.r,a7,C.cX(),a6.f,a7,a7,a7,a7,a7,2,a6.bid("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.dl),D.E,!0,a7,a7,!0,a7,!1,a7,D.aL,a7,a7,a7,B.f2y,a7,a7,a7,a7,a7,1,a7,a7,!1,"\u2022",a7,new A.ctz(a6),a7,a7,a7,!1,a7,a7,!1,a7,!0,a7,D.aq,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,D.ks,!0,D.ah,a7,D.aU,a7,a7,a7,a7)
m=C.a([],o)
for(l=a6.gbDz(),k=l.length,j=0;j<l.length;l.length===k||(0,C.J)(l),++j){i=l[j]
h=i.a
g=a6.d
if(g===$){g=a6.d=a6.a.c
f=g}else f=g
e=h===g.a?D.o:G.fK
d=h===f.a?D.o:K.i9
a0=C.a([],o)
g=a6.d
if(h===(g===$?a6.d=a6.a.c:g).a)D.c.v(a0,C.a([B.bol,D.aQ],o))
g=a6.d
if(g===$){g=a6.d=a6.a.c
f=g}else f=g
a1=h===g.a?D.F:D.aI
h=h===f.a?D.f:D.i4
a0.push(C.d(i.c,a7,a7,a7,a7,a7,new C.o(!0,h,a7,a7,a7,a7,12,a1,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7))
m.push(new C.fn(C.au(!1,a7,!0,new C.B(D.eW,new C.aV(D.G,D.d,D.J,D.j,a7,D.i,a7,0,a0,a7),a7),D.bb,!0,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,new A.ctA(a6,i),a7,a7,a7,a7,a7,a7,a7),D.O,!1,0,e,a7,a7,a7,new C.ll(new C.ar(d,1,D.A,-1)),!0,D.h,D.D,a7,a7))}m=C.cs(D.aA,m,D.aM,a7,6,6)
l=a6.gQm()
k=C.cU(a7,D.u,!1,a7,!0,D.r,a7,C.cX(),l,a7,a7,a7,a7,a7,2,a6.bie(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.E,!0,a7,a7,!0,a7,!1,a7,D.aL,a7,a7,a7,B.f5R,a7,a7,a7,a7,a7,1,a7,a7,!1,"\u2022",a7,new A.ctB(a6),a7,a7,a7,!1,a7,a7,!1,a7,!0,a7,D.aq,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.e2Q,!0,D.ah,a7,D.aU,a7,a7,a7,a7)
h=C.a([],o)
for(e=b0.length,j=0;j<e;++j){a2=b0[j]
d=l.a.a===a2?D.o.j(0.2):G.fK
a0=new C.ao(8,8)
a1=l.a.a===a2?D.o.j(0.4):K.i9
a3=new C.ao(8,8)
a4=l.a.a===a2
a5=a4?D.F:D.aI
a4=a4?D.o:D.c9
h.push(new C.fn(C.au(!1,new C.az(a3,a3,a3,a3),!0,new C.B(D.eV,C.d("Art. "+a2,a7,a7,a7,a7,a7,new C.o(!0,a4,a7,a7,a7,a7,12,a5,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),a7),a7,!0,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,new A.ctC(a6,a2),a7,a7,a7,a7,a7,a7,a7),D.O,!1,0,d,a7,a7,a7,new C.bh(new C.az(a0,a0,a0,a0),new C.ar(a1,1,D.A,-1)),!0,D.h,D.D,a7,a7))}q=C.a([q,D.N,n,D.N,m,B.b_a,B.eb_,D.N,k,D.N,B.e7Q,D.af,C.cs(D.aA,h,D.aM,a7,6,6)],o)
if(a6.r.length!==0||a6.w){n=G.fK.j(0.7)
m=C.p(16)
k=C.ab(K.i9,1)
h=C.a([C.K(C.a([B.buX,D.aQ,new C.bQ(1,D.am,C.d(a6.gBF().c+" \xb7 Artigo "+l.a.a,a7,1,D.v,a7,a7,B.e2p,a7,a7,a7),a7)],o),D.j,a7,D.d,D.e,0,a7,a7),D.al],o)
if(a6.w)h.push(B.dCX)
else h.push(C.d('"'+a6.r+'"',a7,3,D.v,a7,a7,B.e_R,a7,a7,a7))
D.c.v(q,C.a([D.L,C.q(a7,C.w(h,D.n,a7,D.d,D.e,0,D.i),D.h,a7,a7,new C.u(n,a7,k,m,a7,a7,D.k),a7,a7,a7,a7,D.bc,a7,a7,1/0)],o))}q=C.dE(C.w(q,D.n,a7,D.d,D.e,0,D.i),a7,D.E,a7,a7,a7,a7,!1,D.C)
n=D.b.u(l.a.a).length===0?a7:new A.ctD(a6,b1)
m=C.bW(D.o,a7,a7,a7,a7,D.f,a7,a7,a7,a7,new C.bh(C.p(16),D.z),a7,a7,Z.nL)
l=D.b.u(l.a.a)
if(l.length===0)l="..."
return C.aZ(new C.bd(new C.aB(0,576,0,w.a.b*0.9),C.q(a7,C.w(C.a([p,B.YD,new C.bQ(1,D.am,q,a7),B.YD,new C.ac(1/0,48,C.cr(C.K(C.a([T.a2p,D.Q,new C.bQ(1,D.am,C.d("Explicar Art. "+l+" da "+a6.gBF().c,a7,1,D.v,a7,a7,a7,a7,a7,a7),a7)],o),D.j,a7,D.d,D.J,0,a7,a7),a7,n,m),a7)],o),D.j,a7,D.d,D.J,0,D.i),D.h,a7,a7,new C.u(Y.oe,a7,s,t,a7,a7,D.k),a7,a7,a7,new C.O(v,16,u,0),new C.O(r,20,a9,20+a8.r.d),a7,a7,a7),a7),a7,a7,a7)},
axy(d,e,f,g){var w=null,v=f==null?w:C.al(f,B.od,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.ef(w,new C.cd(4,C.p(12),L.mQ),w,new C.O(12,t,12,t),w,w,w,w,!0,new C.cd(4,C.p(12),L.mQ),w,w,w,w,w,G.fK,!0,w,w,w,w,new C.cd(4,C.p(12),new C.ar(D.o.j(0.6),1,D.A,-1)),w,w,w,w,w,w,w,w,B.dVT,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.dQj,u,w,w,w,w,w,w,w,w,w)},
bid(d,e){return this.axy(40,d,e,null)},
bie(d,e,f){return this.axy(d,e,null,f)}}
A.a_z.prototype={
gaDk(){var w=new C.aQ(Date.now(),0,!1),v=new A.c7Y()
return"me-explique-"+C.dd(w)+"-"+C.n(v.$1(C.da(w)))+"-"+C.n(v.$1(C.ea(w)))},
NL(d,e,f,g){return this.bfY(d,e,f,g)},
bfY(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s,r,q,p
var $async$NL=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.oX()
s=$.qS()
r=C.a([Ar.Qp(e,g,f)],x.gr)
w=6
return C.b(s.hk(0,AG.rG(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$NL)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.X(x.aU).f.ap(B.dKP)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$NL,v)},
A(d){var w,v,u=this,t=null,s=C.aC(d),r=x.l,q=C.af(d,D.Z,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.K(C.a([C.Z(C.w(C.a([B.eeE,C.d(""+o+" "+n,t,t,t,t,t,Al.lt,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1),C.aR(!1,D.D,!0,t,C.au(!1,t,!0,B.dJ9,D.au,!0,t,t,t,t,t,t,t,t,t,t,t,new A.c7Z(d),t,t,t,t,t,t,t),D.h,S.e7,0,t,t,D.au,t,t,D.O)],m),D.j,t,D.d,D.e,0,t,t)
o=p.length
o=o===0?B.dbq:A6.hh(!0,t,t,new A.c8_(u),o,t,D.ae,t,t,D.C,new A.c80(),!0)
r=C.af(d,D.bz,r).w
w=p.length===0?t:new A.c81(u,d)
w=C.Z(Q.d3(B.bud,t,B.egu,w,C.bW(D.o,D.o.j(0.6),t,t,t,D.f,t,AD.iu,t,t,new C.bh(C.p(999),D.z),t,t,Z.nL)),1)
v=p.length===0?t:new A.c82(u,d)
v=Q.d3(B.buL,t,B.e9h,v,C.bW(S.e7,t,t,t,t,D.a7,t,D.lk,AH.Ls,t,new C.bh(C.p(999),D.z),t,t,AT.A9))
return C.q(t,C.w(C.a([new C.B(D.ih,n,t),B.YB,new C.bQ(1,D.am,o,t),B.YB,new C.B(new C.O(16,12,16,12+r.r.d),C.K(C.a([w,D.Q,v,D.Q,C.aR(!1,D.D,!0,t,C.au(!1,t,!0,B.dJL,D.au,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.c83(u,d),t,t,t,t,t,t,t),D.h,S.e7,0,t,t,D.au,t,t,D.O)],m),D.j,t,D.d,D.e,0,t,t),t)],m),D.j,t,D.d,D.J,0,D.i),D.h,t,new C.aB(0,1/0,0,q.a.b*0.85),new C.u(s.fx,t,t,A2.i3,t,t,D.k),t,t,t,t,t,t,t,t)}}
A.an4.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
A.and.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
A.aUR.prototype={}
A.a8c.prototype={
M(){return new A.ahg(C.a([],x.gJ))}}
A.ahg.prototype={
a0(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a6()
w=p.a.c
v=$.aF()
p.w!==$&&C.bX()
p.w=new C.cR(new C.en(w,D.dJ,D.cs),v)
u=$.dHC()
v=x.bL
w=A.dKd(C.a([$.dZY(),$.e__(),$.dZX(),$.e_0(),$.dZZ(),$.dZW()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",Af.r3,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bQ,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.bX()
p.d=w
v=A.dNh(o,C.a([w],x.k1),B.bQ,o,o,!1,B.f_n,v)
p.e!==$&&C.bX()
p.e=v
w=C.a([new A.Gc(w)],x.fO)
t=A.ezz(w,new A.aXZ(C.a4([B.bQ,new A.aps(C.a([n],x.s),B.cqg)],x.e,x.aj)))
w=new A.aXR(w,B.Vl).bkO(A.aoq(t))
s=C.fI(t,x.e_)
r=C.fI(w,x.lj)
q=C.aAF(B.dGT,x.N)
A.etS(t)
r=new A.aY_(t,w,o,new A.b6r(q,!1,new A.b6u(s,r,o)))
r.b4o(t,w,B.Vl,o)
p.f!==$&&C.bX()
p.f=r
v.a.d.kZ(0,new A.ciK(p))
v.a.e.kZ(0,new A.ciL(p))
v.a.f.kZ(0,p.gb94())
r=p.a
w=r.c
v.aSq(A.exO(r.d,w))
p.Nm()},
p(){var w=this.w
w===$&&C.f()
w.a5$=$.aF()
w.a_$=0
w=this.e
w===$&&C.f()
w.ax=!0
w.a.p()
w.ga8I().p()
this.a7()},
Nm(){var w=0,v=C.l(x.H),u=this,t
var $async$Nm=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.aWC(null),$async$Nm)
case 2:t=e
if(u.c!=null)u.l(new A.ciw(u,t))
return C.j(null,v)}})
return C.k($async$Nm,v)},
b95(d){var w=J.e4j(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.civ(this,w))},
gauK(){var w,v,u,t,s
this.a.toString
w=$.FC()
v=w.a
v=v.Tk("firebase_ai_professor")
this.a.toString
u=$.dCB
w=w.a
t=w.r
s=this.z
return A.esZ(s,u,v,w.w,t)},
Bt(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Bt=C.h(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gauK()
if(a3.length!==0){q.l(new A.ciz(q,a3))
w=1
break}q.a.toString
a4=$.FC().a
a5=J.apo(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(A0.lW(null,null,!0,null,new A.ciA(q,a5,a6),a4,null,!0,x.y),$async$Bt)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.ciB(q))
t=5
a7={}
a4=q.f
a4===$&&C.f()
a8=a4.f
p="Voce e o Professor Juridico do Estudos Juridicos. Responda em portugues simples.\n"+(a8==null?a4.f=A.dW8(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no maximo 5 cards curtos. Nao invente artigo, sumula, banca, precedente ou numero de lei.\n"
a8=q.w
a8===$&&C.f()
o="Tema: "+D.b.u(a8.a.a)+"\nContexto da conversa: "+A.dF6(q.a.d,900)
q.a.toString
n=q.gbn4()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$Bt)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a25(),$async$Bt)
case 9:w=10
return C.b(q.Nm(),$async$Bt)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fI(a8.c.a,x.e_)
C.aAF(a8.a,x.N)
a4.r!==$&&C.ba()
a9=a4.r=new A.b6t(b0)}l=a9.c2g(m,a4.bFG(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.J)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.Es){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.apo(d).length!==0)J.bc(k,J.apo(d))
continue}a0=null
if(i instanceof A.a2s){if(e)b3=f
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
c0===$&&C.f()
c1=C.is([a1],!1,b1)
c1.$flags=3
c0.aSq(new A.a2C(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.ciC(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a1(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.ciD(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.ciE(q))
w=r.pop()
break
case 7:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Bt,v)},
GN(d,e){return this.bn5(d,e)},
bn5(d,e){var w=0,v=C.l(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$GN=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:j=D.b.u($.FC().a.r)
i=$.o_
h=(i==null?$.o_=$.FB():i).tf("[DEFAULT]")
i=$.FA()
C.ih(h,i,!0)
w=3
return C.b(A.dLR(new C.tz(h)).gadK().yK(B.aKe,B.aKg,null,B.aLF),$async$GN)
case 3:t=$.o_
h=(t==null?$.o_=$.FB():t).tf("[DEFAULT]")
C.ih(h,i,!0)
w=4
return C.b(A.dLR(new C.tz(h)).VR(),$async$GN)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aT("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.e92(!0)
t=x.ce
r=C.a([A.dQA(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.ass()
n=A.eiY(j)
m=q.a.b
l=AX.dhd("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.e5t(i.d,i.e,q,i.r)
q=C.aXk()
if(q==null)q=new C.BX(C.a([],x.kG))
t=C.a([new A.wO("user",C.a([A.dQA(e)],t))],x.od)
t=o.aVg(t,n,p,new A.bcA(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.wO("system",r))
w=5
return C.b(new A.bfb(m.a,q,i).U2(new A.c9j(l,n).c5w(B.dM6),t).b5(o.gc2b(),x.io).aJ(0,AA.YR),$async$GN)
case 5:o=g.gcZ(0)
k=o==null?null:D.b.u(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aT("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$GN,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gauK(),k=x.p,j=C.K(C.a([B.bqH,D.Q,B.b4R,C.aW(m,m,m,m,An.eM,m,m,new A.ciF(d),m,m,m,"Fechar cards",m)],k),D.j,m,D.d,D.e,0,m,m),i=n.w
i===$&&C.f()
i=C.cU(m,D.u,!1,m,!0,D.r,m,C.cX(),i,m,m,m,m,m,2,B.bwf,D.E,!0,m,m,!0,m,!1,m,D.aL,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.aq,m,m,m,m,m,m,m,m,m,m,m,D.bD,!0,D.ah,m,D.aU,m,m,m,m)
w=n.y
v=w?m:n.gbn2()
u=w?B.dJe:B.bup
v=Q.d3(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.e_F,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.dWN,m,m,m)
t=C.aC(d).bTT(D.dC,B.aMH,C.aC(d).ok.bPK(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.J)(r),++p){o=r[p]
s.push(new A.a2x(o,new A.Hm(o)))}return C.aR(!1,D.D,!0,m,C.cj(!0,C.dE(C.w(C.a([j,D.al,B.ecF,D.y,i,D.Y,v,D.N,w,D.N,u,D.ag,new C.AN(t,C.w(s,D.aC,m,D.d,D.e,0,D.i),m)],k),D.aC,m,D.d,D.e,0,D.i),m,D.E,m,B.b1Q,m,m,!1,D.C),D.W,!1),D.h,D.R,0,m,m,m,m,m,D.O)}}
A.aAa.prototype={}
A.V5.prototype={
gcZ(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.a8S){t=u.a
s=u.b
r=t!=null?" due to "+t.n(0):""
q=s!=null?": "+s:""
C.aE(A.dB0("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a05!==r)r=B.a06===o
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
q=i!=null&&D.b.gbt(i)?": "+i:""
q=C.aE(A.dB0("Candidate was blocked due to "+r+q))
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
if(g instanceof A.uh){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aT(a0,new A.bcx())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.f_(new C.Y(new C.e_(a0,v),new A.bcy(),v.i("Y<M.E>")),new A.bcz(),v.i("f_<M.E,c>")).hV(0)
break A}if(p)break A
v=r}return v}}
A.a8S.prototype={}
A.bO4.prototype={}
A.LT.prototype={}
A.byQ.prototype={}
A.Va.prototype={}
A.N5.prototype={}
A.beb.prototype={}
A.Qi.prototype={
N(){return"UrlRetrievalStatus."+this.b},
aC(){return this.c}}
A.Zk.prototype={}
A.bO_.prototype={}
A.OI.prototype={}
A.G5.prototype={
N(){return"BlockReason."+this.b},
aC(){return this.c},
n(d){return this.b}}
A.x_.prototype={
N(){return"HarmCategory."+this.b},
n(d){return this.b},
aC(){return this.c}}
A.N6.prototype={
N(){return"HarmProbability."+this.b},
aC(){return this.c},
n(d){return this.b}}
A.ara.prototype={}
A.TR.prototype={}
A.lf.prototype={
N(){return"FinishReason."+this.b},
aC(){return this.c},
n(d){return this.b}}
A.NN.prototype={}
A.Gh.prototype={
N(){return"ContentModality."+this.b},
n(d){return this.b},
aC(){return this.c}}
A.NI.prototype={
N(){return"MediaResolution."+this.b},
aC(){return this.c}}
A.aqx.prototype={
aC(){var w=C.I(x.N,x.X)
w.m(0,"maxOutputTokens",this.b)
w.m(0,"temperature",this.c)
return w}}
A.bcA.prototype={
aC(){var w=C.ca(this.aZD(),x.N,x.X)
return w}}
A.arw.prototype={
N(){return"CodeLanguage."+this.b},
aC(){return this.c}}
A.W7.prototype={
N(){return"Outcome."+this.b},
aC(){return this.c}}
A.bFX.prototype={
N(){return"Task."+this.b}}
A.dDj.prototype={}
A.c9j.prototype={
c5w(d){var w=this.a,v=w.gnA(),u=this.b
return w.aoc(0,C.dBd(v,C.a([u.b,u.a+":"+d.b],x.s),C.a0(v).c))}}
A.b0v.prototype={}
A.b0t.prototype={}
A.dBj.prototype={}
A.bfb.prototype={
a_s(){var w=0,v=C.l(x.R),u,t=this,s,r,q
var $async$a_s=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.I(r,r)
r.m(0,"x-goog-api-key",t.a)
r.m(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.m(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.db(s,x.R),$async$a_s)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a_s,v)},
U2(d,e){return this.c_G(d,e)},
c_G(d,e){var w=0,v=C.l(x.G),u,t=this,s,r,q,p
var $async$U2=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a_s(),$async$U2)
case 3:s=g
r=$.e3D()
w=4
return C.b(t.b.qu("POST",d,s,r.gjG().bL(e),null),$async$U2)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.dB0("Server Error ["+p+"]: "+q.gCL(0)))
p=q.w
p=r.god().bL(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$U2,v)}}
A.wO.prototype={
aC(){var w,v,u=C.I(x.N,x.X),t=this.a
if(t!=null)u.m(0,"role",t==="function"?"user":t)
w=this.b
v=C.a0(w).i("a8<1,P>")
w=C.G(new C.a8(w,new A.b4q(),v),v.i("as.E"))
u.m(0,"parts",w)
return u}}
A.mU.prototype={
aC(){var w,v=C.I(x.N,x.K),u=this.a
if(u!=null)v.m(0,"thought",u)
w=this.b
if(w!=null)v.m(0,"thoughtSignature",w)
return v}}
A.Qf.prototype={
aC(){var w=C.ca(x.G.a(this.AJ()),x.N,x.X)
w.v(0,this.c)
return w}}
A.uh.prototype={
aC(){var w,v=C.ca(x.G.a(this.AJ()),x.N,x.X)
v.m(0,"text",this.c)
w=this.d
if(w!=null)v.m(0,"speechMetadata",w.aC())
return v}}
A.av6.prototype={
aC(){var w,v=this,u=x.N,t=x.X,s=C.ca(x.G.a(v.AJ()),u,t)
t=C.I(u,t)
t.m(0,"data",D.lz.gjG().bL(v.d))
t.m(0,"mimeType",v.c)
w=v.e
if(w!=null)t.m(0,"willContinue",w)
s.m(0,"inlineData",t)
t=v.f
if(t!=null)s.m(0,"mediaResolution",C.a4(["level",t.c],u,u))
return s}}
A.au2.prototype={
aC(){var w=this,v=x.N,u=x.X,t=C.ca(x.G.a(w.AJ()),v,u)
u=C.I(v,u)
u.m(0,"name",w.c)
u.m(0,"args",w.d)
v=w.e
if(v!=null)u.m(0,"id",v)
t.m(0,"functionCall",u)
return t},
gbH(d){return this.c}}
A.atk.prototype={
aC(){var w,v=this,u=x.N,t=C.ca(x.G.a(v.AJ()),u,x.X)
t.m(0,"file_data",C.a4(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.m(0,"mediaResolution",C.a4(["level",w.c],u,u))
return t}}
A.at9.prototype={
aC(){var w=x.N,v=C.ca(x.G.a(this.AJ()),w,x.X)
v.m(0,"executableCode",C.a4(["language",this.c.c,"code",this.d],w,w))
return v}}
A.arv.prototype={
aC(){var w=x.N,v=C.ca(x.G.a(this.AJ()),w,x.X)
v.m(0,"codeExecutionResult",C.a4(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.ass.prototype={
c2c(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.R(d)
v=w.h(d,l)
if(v==null)w=w.U(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.x(d,l)
throw C.y(A.eyp(u==null?C.S7(u):u))}A:{g=!1
if(h){w=J.R(d)
t=w.h(d,k)
if(t==null)w=w.U(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.x(d,k)
g=J.bC(x.W.a(g),A.ess(),x.ho)
g=C.G(g,g.$ti.i("as.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.R(d)
r=s.h(d,j)
if(r==null)s=s.U(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.x(d,j)
w=A.eqx(q==null?C.S7(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.R(d)
o=p.h(d,i)
if(o==null)p=p.U(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.x(d,i)
A.eyt(n==null?C.S7(n):n)
break C}break C}return new A.V5(g,w)},
aVg(d,e,f,g,h,i,j){var w,v=C.I(x.N,x.X)
v.m(0,"model",e.b+"/"+e.a)
w=C.a0(d).i("a8<1,U<c,P?>>")
w=C.G(new C.a8(d,new A.b6m(),w),w.i("as.E"))
v.m(0,"contents",w)
v.m(0,"generationConfig",g.aC())
v.m(0,"systemInstruction",j.aC())
return v}}
A.ats.prototype={
n(d){return"FirebaseAIException: "+this.a},
$ibr:1}
A.ave.prototype={
n(d){return this.a},
$ibr:1}
A.aCM.prototype={$ibr:1}
A.aAy.prototype={
n(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.aa(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibr:1}
A.ayp.prototype={
n(d){return this.a},
$ibr:1}
A.aAx.prototype={
n(d){return this.a},
$ibr:1}
A.att.prototype={
n(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibr:1}
A.atr.prototype={}
A.bCS.prototype={
aC(){var w,v=C.I(x.N,x.X),u=this.a
if(u!=null)v.m(0,"speaker",u)
w=this.b
if(w!=null)v.m(0,"style",w)
return v}}
A.GA.prototype={
gadK(){var w,v=this.d
if(v==null){v=$.dB3
if(v==null){v=$.aXo()
w=new A.NK(new A.atv(""),null)
$.lw().m(0,w,v)
$.dB3=w
v=w}v=this.d=v.SJ(this.c).aqw()}return v},
ZN(){var w=0,v=C.l(x.H),u=this,t,s
var $async$ZN=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:$.dLQ.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.p()
w=2
return C.b(x.B.b(s)?s:C.db(s,x.H),$async$ZN)
case 2:return C.j(null,v)}})
return C.k($async$ZN,v)},
VR(){var w=0,v=C.l(x.x),u,t=this,s
var $async$VR=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.gadK()
u=s.wS(!1)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$VR,v)}}
A.aYx.prototype={}
A.aYC.prototype={}
A.aZ_.prototype={}
A.aZ0.prototype={}
A.a1n.prototype={
a9m(){var w=0,v=C.l(x.j6),u=this,t
var $async$a9m=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:t=u.a
$.dBQ.h(0,t)
t=C.aT("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.j(null,v)}})
return C.k($async$a9m,v)}}
A.NK.prototype={
b4K(d){var w=d.a.a
A.dLO($.dNn.bm(0,w,new A.bld(d)),w)
$.dBP.m(0,w,new C.eM(null,null,x.og))
w=this.a1i(d)
this.c!==$&&C.bX()
this.c=w},
a1i(d){return this.bEM(d)},
bEM(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a1i=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.a8m(d.a.a),$async$a1i)
case 7:q=f
if(r.e){w=1
break}p=new C.Gt(q)
r.d=A.e8K(p,A.ev6()).cM(new A.blc(r,d))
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
return C.k($async$a1i,v)},
SJ(d){return $.dNm.bm(0,d.a.a,new A.ble(d))},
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
return C.b(x.B.b(t)?t:C.db(t,x.H),$async$p)
case 3:u.d=null
t=$.dBP.H(0,u.gh_().a.a)
t=t==null?null:t.aE(0)
w=4
return C.b(x._.b(t)?t:C.db(t,x.z),$async$p)
case 4:$.dBQ.H(0,u.gh_().a.a)
if($.dNn.H(0,u.gh_().a.a)!=null)A.dLO(null,u.gh_().a.a)
$.dNm.H(0,u.gh_().a.a)
return C.j(null,v)}})
return C.k($async$p,v)},
aqw(){return this},
yK(d,e,f,g){return this.bOJ(d,e,f,g)},
bOJ(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$yK=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.dBQ.H(0,s.gh_().a.a)
p=s.gh_()
o=C.cb()
if(o===D.cC){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cb()!==D.bT)n=C.cb()===D.dX
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a37(p.a.a,o,n,A.eoJ(d,e,g),A.eoQ(d,e),null),$async$yK)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a1(l)
if(p instanceof C.hA){r=p
q=C.an(l)
A.ds2(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$yK,v)},
wS(d){return this.aWh(!1)},
aWh(d){var w=0,v=C.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$wS=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.VS(r.gh_().a.a,!1),$async$wS)
case 7:o=f
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a1(m)
if(o instanceof C.hA){q=o
p=C.an(m)
A.ds2(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$wS,v)},
A9(){var w=0,v=C.l(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$A9=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.VK(r.gh_().a.a),$async$A9)
case 7:o=e
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a1(m)
if(o instanceof C.hA){q=o
p=C.an(m)
A.ds2(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$A9,v)}}
A.a6H.prototype={
t(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.a6H)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dkD(w.a,e.a)&&A.dkD(w.b,e.b)},
gF(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aVu(w)},
n(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.Uh.prototype={
t(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.Uh)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dkD(w.a,e.a)&&A.dkD(w.b,e.b)},
gF(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aVu(w)},
n(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.clQ.prototype={
hH(d,e,f){if(C.ls(f)){e.ij(0,4)
e.a82(f)}else if(f instanceof A.a6H){e.ij(0,129)
this.hH(0,e,[f.a,f.b])}else if(f instanceof A.Uh){e.ij(0,130)
this.hH(0,e,[f.a,f.b])}else this.aaA(0,e,f)},
ox(d,e){var w,v,u
switch(d){case 129:w=this.lY(0,e)
w.toString
x.W.a(w)
v=J.R(w)
u=v.h(w,0)
u.toString
return new A.a6H(C.be(u),C.et(v.h(w,1)))
case 130:w=this.lY(0,e)
w.toString
x.W.a(w)
v=J.R(w)
u=v.h(w,0)
u.toString
C.be(u)
w=v.h(w,1)
w.toString
return new A.Uh(u,C.e5(w))
default:return this.aaz(d,e)}}}
A.atv.prototype={
a37(d,e,f,g,h,i){return this.bOG(d,e,f,g,h,i)},
bOG(d,e,f,g,h,i){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$a37=C.h(function(j,k){if(j===1)return C.i(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.lz(t,B.wQ,null,x.q).fb(0,[d,e,f,g,h,i]),$async$a37)
case 2:s.dkP(r.a(k),t,!0)
return C.j(null,v)}})
return C.k($async$a37,v)},
VS(d,e){return this.aWf(d,!1)},
aWf(d,e){var w=0,v=C.l(x.x),u,t=this,s,r,q,p
var $async$VS=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.lz(s,B.wQ,null,x.q).fb(0,[d,!1]),$async$VS)
case 3:u=r.bm(q.dkP(p.a(g),s,!0))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$VS,v)},
a8m(d){return this.c42(d)},
c42(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$a8m=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.lz(s,B.wQ,null,x.q).fb(0,[d]),$async$a8m)
case 3:r=q.dkP(p.a(f),s,!1)
r.toString
u=C.be(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a8m,v)},
VK(d){return this.aVO(d)},
aVO(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$VK=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.lz(s,B.wQ,null,x.q).fb(0,[d]),$async$VK)
case 3:r=q.dkP(p.a(f),s,!1)
r.toString
u=C.be(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$VK,v)}}
A.bah.prototype={}
A.bP4.prototype={}
A.bP5.prototype={}
A.Hm.prototype={
t(d,e){if(e==null)return!1
if(J.b4(e)!==C.ax(this))return!1
return e instanceof A.Hm&&e.a==this.a},
gF(d){return C.aL(C.ax(this),C.uF(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w="<optimized out>#"
if(C.ax(this)===B.eZq)return"["+(w+C.dm(this.a))+"]"
return"[ObjectKey "+(w+C.dm(this.a))+"]"}}
A.asa.prototype={
n(d){return this.a}}
A.W5.prototype={
n(d){return this.a}}
A.bnf.prototype={
DB(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.l.gtN(d)?u.a:u.b
return w+u.fy.y}w=D.l.gtN(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bmH(w)
else u.ae_(w)
w=D.l.gtN(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bmH(d){var w,v,u,t=this
if(d===0){t.ae_(d)
t.azv(0)
return}w=D.l.eE(Math.log(d)/$.dIA())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a2(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.ae_(v)
t.azv(w)},
azv(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.n(d)
if(v.k4===0)t.a=u+D.b.aR(w,s,"0")
else v.bJk(s,w)},
azg(d){var w
if(D.l.gtN(d)&&!D.l.gtN(Math.abs(d)))throw C.y(C.cZ("Internal error: expected positive number, got "+C.n(d),null))
w=D.l.eE(d)
return w},
bGq(d){if(d==1/0||d==-1/0)return $.dyT()
else return D.l.ab(d)},
ae_(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.l.a9(a1)
v=0
u=0
t=0}else{w={}
s=d.azg(a1)
a0.a=s
r=a1-s
w.a=r
if(D.l.a9(r)!==0){a0.a=a1
w.a=0}new A.bnj(a0,w,d,a1).$0()
t=C.e5(Math.pow(10,a0.b))
q=t*d.dx
p=D.l.a9(d.bGq(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.dNB(p)>A.dNB(D.m.a9(d.azg(w.a*q))))w.a=p/q
u=D.m.kh(p,t)
v=D.m.a2(p,t)}s=a0.a
if(typeof s=="number"&&s>$.dyT()){o=D.l.fP(Math.log(s)/$.dIA())-$.e0k()
n=D.l.ab(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aS("0",D.m.a9(o))
s=D.l.a9(s/n)}else m=""
l=u===0?"":D.m.n(u)
k=d.bwS(s)
j=k+(k.length===0?l:D.b.aR(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aS("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.f8(j.charCodeAt(f)+g)
w.a+=e
d.boc(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bmI(D.m.n(v+t),a0.c)},
bwS(d){var w
if(d===0)return""
w=J.a7(d)
return D.b.S(w,"-")?D.b.aK(w,1):w},
bmI(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.dIT()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.f8(d.charCodeAt(u)+v)
r.a+=t}},
bJk(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.f8(e.charCodeAt(s)+v)
t.a+=u}},
boc(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a2(u-w,v.e)===1)v.k2.a+=v.fy.c},
n(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.awA.prototype={}
A.bng.prototype={
bBJ(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a0F()
w=n.bBU()
m.d=n.a0F()
v=n.b
if(v.cg()===";"){++v.b
m.a=n.a0F()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Y(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Y(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.ey("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a0F()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.e3K()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a0F(){var w,v,u,t=new C.er(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.c29(t)){w=r.b
v=w+1
u=D.b.Y(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
c29(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.cg()
if(w==="'"){v=s.lm(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a0c)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a0c)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bBU(){var w,v,u,t,s,r=this,q=new C.er(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Y(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.c2h(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.ey('Malformed pattern "'+o+'"',null,null))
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
c2h(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cg()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.ey('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.ey('Multiple decimal separators in pattern "'+p.n(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.ey('Multiple exponential symbols in pattern "'+p.n(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.cg()==="+"){v=p.c3O(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Y(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.ey('Malformed exponential pattern "'+p.n(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bDP.prototype={
c3O(d){var w=this.lm(1);++this.b
return w},
lm(d){var w=this.a,v=this.b
return D.b.Y(w,v,Math.min(v+d,w.length))},
cg(){return this.lm(1)},
n(d){return this.a+" at "+this.b}}
A.xs.prototype={
N(){return"PluralCase."+this.b}}
A.azG.prototype={
n(d){return"Synchronous validation requires the schema at "+this.a.n(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibr:1}
A.o7.prototype={
N(){return"JsonType."+this.b}}
A.bxF.prototype={}
A.bxG.prototype={}
A.bxH.prototype={
aWj(d){var w,v
for(w=this.b,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0);w.q();){v=w.d
v.toString
if($.aXJ().$2(v.b,d))return v.a}return null},
bEL(d,e){A.dVR(d,e,new A.bxJ(this))},
bnR(d,e){var w
if(!d.gTq()||d.glg().length===0)return e
w=d.glg()
if(D.b.S(w,"/"))return this.bFB(e,w)
else return this.bm1(w,e)},
bFB(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.aK(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.km(q,0,q.length,D.aR,!1)
p=C.aa(p,"~1","/")
o=C.aa(p,"~0","~")
if(t.b(s)){p=J.d0(s)
if(!p.U(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eB(s,o))s=J.x(s,o)
else if(v.b(s)&&C.bg(o,l)!=null){n=C.ff(o,l,l)
p=J.R(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.ho(s)){w=x.N
v=x.X
if(s)m=C.I(w,v)
else{u=x.z
m=C.a4(["not",C.I(u,u)],w,v)}return m}return l},
bm1(d,e){var w={}
w.a=null
new A.bxI(w,C.ay(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ace.prototype={
aFZ(d){var w,v=d.Ek(),u=this.r
if(u.U(0,v)){u.h(0,v)
return null}u=this.d
v=d.Ek()
w=u.b.h(0,v)
if(w==null)C.aE(new A.azG(v))
return u.bnR(d,w)},
ajf(d){var w=this
return new A.ace(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aKU(d){var w=this
return new A.ace(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.h0.prototype={
N(){return"ValidationErrorType."+this.b}}
A.m0.prototype={
ca(d){var w=this.a.kc(d.a)
return A.dzD(this.b.kc(d.b),w)},
aRr(d){var w,v,u,t=C.fU(this.a,x.N),s=C.fU(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.dzD(s,t)},
n(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.rP.prototype={}
A.OY.prototype={$ibr:1}
A.a4m.prototype={
TK(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.dtF
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aRz()){p.r&=4294967294
return!0}r=$.n7
try{p.aSk()
$.n7=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.f()
o=!J.z(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a1(q)
u=C.an(q)
p.w=new A.OY(v,u)
p.r|=16;++p.z}$.n7=r
p.aMu()
p.r&=4294967294
return!0},
WM(d){var w,v,u=this
if(u.tF$==null){u.r|=36
for(w=u.nn$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.WM(w)}}u.aQs(d)},
Ve(d){var w,v=this
if(v.tF$!=null){v.aqO(d)
if(v.tF$==null){v.r&=4294967263
for(d=v.nn$;d!=null;d=d.c){w=d.a
w===$&&C.f()
w.Ve(d)}}}},
an5(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.tF$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.an5()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.dyq()
w=u.lH()
u.TK()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.dHl(v)}v=u.y
v===$&&C.f()
return v},
kZ(d,e){return this.aa5(e)},
gbH(d){return this.c},
gapg(){return this.d},
gaoP(){return this.e},
gaOX(){return this.r},
gwG(d){return this.z}}
A.aFA.prototype={}
A.adT.prototype={}
A.asP.prototype={
ajO(){var w,v,u=this,t=u.jT(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
jT(d){var w,v=this,u=v.e
if((u&1)!==0)A.dyq()
u|=1
v.e=u
v.e=u&4294967287
v.aMt()
v.aSk()
$.wj=$.wj+1
w=$.n7
$.n7=v
return new A.b8f(v,w)},
an5(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dql
$.dql=w}},
p(){if(((this.e|=8)&1)===0)this.alc()},
$0(){var w
try{this.ajO()}catch(w){this.p()
throw w}return this.gec()},
aMt(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.wj=$.wj+1
w=$.n7
$.n7=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.alc()
throw v}finally{$.n7=w
A.dsz()}}},
alc(){var w,v,u=this
for(w=u.nn$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.Ve(w)}u.nn$=u.a=null
u.aMt()},
gaOX(){return this.e},
gbH(d){return this.f}}
A.aHo.prototype={}
A.aAK.prototype={}
A.aAL.prototype={}
A.b0J.prototype={}
A.avM.prototype={
aRz(){var w,v,u,t
for(w=this.nn$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v=v.gwG(v)
u=w.r
u===$&&C.f()
t=!0
if(v===u)if(w.a.TK()){v=w.a
v=v.gwG(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aSk(){var w,v,u,t
for(w=this.nn$;w!=null;w=t){v=w.a
v===$&&C.f()
u=v.JI$
if(u!=null)w.w=u
v.JI$=w
w.r=-1
t=w.c
if(t==null){this.nn$=w
break}}},
aMu(){var w,v,u,t,s=this.nn$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.f()
if(u===-1){u=s.a
u===$&&C.f()
u.Ve(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.f()
t=s.w
u.JI$=t
if(t!=null)s.w=null}this.nn$=w}}
A.bmL.prototype={}
A.qh.prototype={
gB(d){return C.aE(C.eL(null))},
gbH(d){return null},
gapg(){return null},
gaoP(){return null},
n(d){return J.a7(this.gB(this))},
aC(){return this.gB(this)},
$0(){return this.gB(this)},
cg(){var w,v=$.n7
$.n7=null
try{w=this.gB(this)
return w}finally{$.n7=v}},
kZ(d,e){return C.aE(C.eL(null))},
WM(d){return C.aE(C.eL(null))},
Ve(d){return C.aE(C.eL(null))},
aQs(d){var w=this.tF$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.dZB(new A.bsM(this))
this.tF$=d}},
gwG(d){return C.aE(C.eL(null))},
TK(){return C.aE(C.eL(null))},
lH(){var w,v,u,t,s=this,r=$.n7
if(r==null)return null
w=s.JI$
if(w!=null){v=w.d
v===$&&C.f()
v=v!==r}else v=!0
if(v){u=new A.bmL()
u.r=0
u.a=s
v=u.b=r.nn$
u.d=r
u.w=w
if(v!=null)v.c=u
s.JI$=r.nn$=u
if((r.gaOX()&32)!==0)s.WM(u)
return u}else{v=w.r
v===$&&C.f()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nn$
w.b=v
w.c=null
r.nn$=v.c=w}return w}}return null},
aa5(d){return A.dLt(new A.bsN(this,d),null).$0()},
aqO(d){var w,v,u,t=this.tF$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.tF$=v
if(u)A.dZB(new A.bsO(this))}}}}
A.Ds.prototype={
TK(){return!0},
WM(d){this.aQs(d)},
Ve(d){this.aqO(d)},
kZ(d,e){return this.aa5(e)},
gB(d){var w,v=this.lH()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.f()
return w},
m5(d,e){var w=this.w
w===$&&C.f()
w=!J.z(e,w)
if(w){this.bZe(e)
return!0}return!1},
bZe(d){var w,v,u=this
if($.aWa>100)A.dyq()
A.ezj(u)
u.w=d
u.f=!0;++u.x
$.dtF=$.dtF+1
$.wj=$.wj+1
try{for(w=u.tF$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.an5()}}finally{A.dsz()}},
gbH(d){return this.b},
gapg(){return this.c},
gaoP(){return this.d},
gwG(d){return this.x}}
A.ajq.prototype={}
var z=a.updateTypes(["xs()","A(U<c,P?>)","m(E,mG<jy>,U<c,P?>,m(mG<jy>))","hZ(U<c,@>)","a9<~>()","A(iR)","c(jN)","A(c)","~()","c(c)","A(jN)","A(U<c,@>,kO)","~(oP)","kK(kK)","L<fy>(L<fy>,iR)","P?(c,U<c,@>,kO)","P?(c,U<c,@>,kO)(c)","hD?()","A(P?)","P?(P?)","A(lZ)","P?(U<c,@>,kO)","M<C6>(c)","~(lY)","~(c)","A(r3)","U<c,@>(r3)","A(rI<jy>)","c(W5)","A(o7)","t(P?)","~(c,ZD)","L<UI>()","U<c,tp>()","~(c,tp)","tp()","P?(U<c,@>,kO)(hZ(U<c,@>))","a9I()","L<Df>()","P?(U<c,@>,kO)(c(P?,U<c,@>))","lj<P?>(P?)","a9<~>([dzu?])","L<nn>(P?)","nn(@)","A(hZ?)","hZ?(+pending,value(A,P?))","c(U<c,@>,kO)","~(hD)","~(c,c?,kO)","hS<kM,lg>(hS<kM,lg>,dKf)","~(mG<jy>?)","m?(E,mG<jy>)","NT(mG<jy>)","oS()","a9<~>?(U<c,@>,kO)","A(jN,L<lZ>)","t(r3,r3)","A(kt)","hZ(hZ)","cf<c>(M<kM>,M<lg>,U<c,P?>?)","~(qv)","~(kt)","RL(E)","a_z(E)","~(@)","a9<c>({instrucaoSistema!c,pedido!c})","~(rI<jy>)","M<c>(c)","hE(E)","c(kt)","A(mU)","A(uh)","c(uh)","P(mU)","Qf()","0&(P,du)","U<c,P?>(wO)","GA()","a9<~>(GA)","a1n()","NK()","jN(Gc)","A(jN,jN)","o7(@)","c(o7)","A(h0)","U<c,P?>(lZ)","t(+(t,oP),+(t,oP))","c(P?)","A(c,AW<Ds<P?>>)","A(+(c,kA),AW<qh<P?>>)","a_E(lg)","a9<P?>(MZ)","A(hS<kM,lg>)","A(u5)","+(t,A)(mG<jy>)","~(P?)","A(c[A,A])","a9<yf>()","a9<c>(kR,c)","NN(P?)","TR(P?)","Va(P?)","N5?(P?)","Zk(P?)","mU(P?)","LT(P?)","OI(P?)","A(c?)","c(c?)","t(fy,fy)","c(hS<kM,lg>)","a9<+logado,premium(A,A?)>()","V5(P)"])
A.bR3.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:46}
A.bR4.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:59}
A.bR5.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gCK(s):16;--w.c}w.b=D.m.oK(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.WH(v,t)
w.b=v-D.m.oK(q,t)
w.a=t
return q},
$S:59}
A.bR6.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bI(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.b9f.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1064}
A.cqh.prototype={
$0(){return this.a.bE9(this.b)},
$S:208}
A.cqg.prototype={
$0(){return this.a.bE8(this.c,this.b)},
$S:261}
A.cqi.prototype={
$0(){return this.b.btf(this.a.a)},
$S:261}
A.boH.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.dOC(this.b.gtn(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+37}
A.boG.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.ay(a8),b0=C.ay(a8)
a8=a6.a
i=a8.c6c(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.J)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.Es){J.bc(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.HM){if(s)a0=t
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
d=a3}d=C.ho(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.bRw(p)
m=f.$0().cQ(n)
J.ev(a9,m)
if(!o)J.ev(b0,m)
J.bc(a7,new A.a2s(n))}}}catch(a5){l=C.a1(a5)
a8=l
if(a8 instanceof A.hD)$.dIG().m(0,a8,C.fI(a7,x.dR))
throw a5}k=a9.dd(b0)
try{if(J.ct(k))a6.d.$0().aMp(k)}catch(a5){j=C.a1(a5)
a8=j
h=x.bm
h=C.G(new C.e_(a7,h),h.i("M.E"))
if(a8 instanceof A.hD)$.dIG().m(0,a8,C.fI(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aRm(b0)
return a7},
$S:z+38}
A.b2L.prototype={
$2(d,e){return e.az(0,d)},
$S:z+49}
A.aXS.prototype={
$2(d,e){return J.yO(e,new A.aXT(d))},
$S:z+55}
A.aXT.prototype={
$1(d){return A.Fs(this.a.c,d.a)},
$S:z+20}
A.aXU.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dpT.prototype={
$1(d){return d.length!==0},
$S:1}
A.dx5.prototype={
$1(d){return d.c},
$S:z+6}
A.djG.prototype={
$1(d){return A.aoq(C.a([d.a],x.Q))},
$S:z+81}
A.djF.prototype={
$2(d,e){return A.Fs(d.c,e.c)},
$S:z+82}
A.djE.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.drA.prototype={
$1(d){return A.Fs(d.c,this.a.c)},
$S:z+10}
A.drB.prototype={
$1(d){return d.gWd()},
$S:z+6}
A.bwe.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.b9U(w,t)
if(s!=null)u.E(0,s)}},
$S:11}
A.bwf.prototype={
$0(){var w=this.a,v=this.b,u=A.dR1(!0,!1,v),t=w.a,s=C.N(t).i("bp<1>"),r=s.i("M.E")
w=w.gbED()
A.dWo(C.cz(new C.bp(t,s),r),w,u,"root")
return A.dWQ(C.cz(new C.bp(t,s),r),w,!1,null,v)},
$S:490}
A.bwg.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bvT.prototype={
$0(){var w=this
return A.dEh(new A.bvU(w.a,w.b,w.c,w.d))},
$S:0}
A.bvU.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.f()
w=v.b
u.bR0(w,v.c&&v.d==null)
A.dWp(w.aC())},
$S:0}
A.bw9.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bwa.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bwb.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bwc.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bw4.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bw5.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.cT(u),s=0;s<w.length;w.length===v||(0,C.J)(w),++s)t.H(u,w[s])},
$S:0}
A.bw6.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bw7.prototype={
$0(){return this.a.kO(this.b)},
$S:0}
A.bw2.prototype={
$0(){var w=this.c
this.a.y.m(0,this.b,w)
return w},
$S:0}
A.bw3.prototype={
$0(){var w=this.c
this.a.z.m(0,this.b,w)
return w},
$S:0}
A.bw8.prototype={
$0(){var w=this.a.e
w===$&&C.f()
return w.aSr(this.b,B.awB)},
$S:0}
A.bwd.prototype={
$0(){return this.b.a4L(this.a.a)},
$S:0}
A.bvZ.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.f()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a0(e).i("e4<1>"),e=new C.e4(e,u),e=new C.b_(e,e.gD(0),u.i("b_<as.E>")),t=g.d,s=w.a,u=u.i("as.E"),r=x.N,q=x.z;e.q();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.a8u(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.sc_Z(0,p.e)
m.e=C.c5(p.d,r,q)
m.f.lN(m)}else{w.a8u(n)
v.push(new C.V(t.h(0,n),A.dKF(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.J)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.V(k,j))}D.c.by(e,new A.bvY())
w.bZ2(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.J)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aLa(j)}w.c58(g.e)},
$S:0}
A.bvY.prototype={
$2(d,e){return D.m.ag(d.a,e.a)},
$S:z+87}
A.bw_.prototype={
$0(){var w=this.a.e
w===$&&C.f()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.Ap(0,"/",this.c)},
$S:0}
A.bw0.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.f()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.G(q,x.N)
u=r.e
v.push(u)
t=A.dVK(v)
s=w.fK(0,A.dVK(q))
if(x.j.b(s)){q=r.a
if(q.b)w.Ap(0,t,q.a)
else{q=J.R(s)
v=r.f
if(q.gD(s)>v){w.Ap(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.Ap(0,t,q.a)
if(q.b&&q.a==null)J.bq(s,u,null)
q=q.c
if(q!=null)A.eq9(s,u,q)}},
$S:0}
A.bw1.prototype={
$0(){var w=this.c
this.b.ajq(w)
this.a.as.H(0,w)},
$S:0}
A.bvV.prototype={
$1(d){return d.a===this.a},
$S:z+93}
A.bvW.prototype={
$1(d){return d.a},
$S:z+111}
A.bvS.prototype={
$1(d){return A.do3(d)===this.a},
$S:z+20}
A.bvX.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.doc.prototype={
$1(d){var w=C.aa(d,"~","~0")
return C.aa(w,"/","~1")},
$S:7}
A.dkC.prototype={
$1(d){return typeof d=="string"},
$S:17}
A.drJ.prototype={
$1(d){return d instanceof A.hZ?d.aC():J.a7(d)},
$S:1068}
A.dt1.prototype={
$1(d){return x.f.b(d)},
$S:17}
A.dt2.prototype={
$0(){var w=this.a
return new C.a8(w,new A.dt0(),C.a0(w).i("a8<1,c>")).hV(0)},
$S:37}
A.dt0.prototype={
$1(d){return A.wk(x.a.b(d)?d.gB(d):d)},
$S:94}
A.dqi.prototype={
$1(d){return new A.dqj(this.a,d)},
$S:z+36}
A.dqj.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dqg.prototype={
$1(d){return new A.dqh(d)},
$S:z+39}
A.dqh.prototype={
$2(d,e){return this.a.$2(J.x(d,"value"),d)},
$S:z+46}
A.dq6.prototype={
$1(d){var w,v=J.x(d,"value"),u=!0
if(v!=null){w=J.ft(v)
if(!w.t(v,"")){v=x.j.b(v)&&w.gae(v)
u=v}}return u?new A.hZ(!1,"This field is required.",null,null):B.wk},
$S:z+3}
A.dq7.prototype={
$1(d){var w=J.R(d)
return A.eCz(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dq8.prototype={
$1(d){var w=J.R(d)
return A.eCw(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dq9.prototype={
$1(d){var w=J.R(d)
return A.eCx(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dqa.prototype={
$1(d){var w,v=J.x(d,"value")
if(typeof v=="string"){w=$.e2a()
v=w.b.test(v)}else v=!1
return v?B.wk:B.f_v},
$S:z+3}
A.dqb.prototype={
$2(d,e){return A.evB(J.x(d,"value"),e)},
$S:z+21}
A.dqc.prototype={
$2(d,e){return A.eye(J.x(d,"url"),this.a)},
$S:z+54}
A.dqd.prototype={
$2(d,e){return J.yO(A.dUO("and",J.x(d,"values")),this.a)},
$S:z+11}
A.dqe.prototype={
$2(d,e){return J.iI(A.dUO("or",J.x(d,"values")),this.a)},
$S:z+11}
A.dqf.prototype={
$2(d,e){return!this.a.$1(J.x(d,"value"))},
$S:z+11}
A.dx6.prototype={
$1(d){return"en_US"},
$S:7}
A.dkT.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.ff(w,null,null)}return w},
$S:1069}
A.dob.prototype={
$2(d,e){return D.b.aR(D.m.n(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1070}
A.dt_.prototype={
$1(d){return D.b.aR(D.m.n(d),2,"0")},
$S:31}
A.dsZ.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.dd(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a2(C.dd(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.da(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.da(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.da(v.a))
break A}if("M"===u){w=""+C.da(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.ea(v.a))
break A}if("d"===u){w=""+C.ea(v.a)
break A}if("HH"===u){w=v.b.$1(C.jS(v.a))
break A}if("H"===u){w=""+C.jS(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.lK(v.a))
break A}if("ss"===u){w=v.b.$1(C.Ae(v.a))
break A}if("a"===u){w=C.jS(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:14}
A.dq5.prototype={
$1(d){return d},
$S:z+58}
A.dq3.prototype={
$2(d,e){var w="grouping",v=J.R(e),u=v.h(e,"decimals"),t=A.aD2(v.h(e,w))
v=t==null?v.h(e,w):t
return A.evA(d,u,v,this.a)},
$S:207}
A.dq1.prototype={
$2(d,e){var w="grouping",v=J.R(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aD2(v.h(e,w))
v=s==null?v.h(e,w):s
return A.evy(d,u,t,v,this.a)},
$S:207}
A.dq2.prototype={
$2(d,e){return A.evz(d,this.a,J.x(e,"format"))},
$S:207}
A.dq4.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.Lb(d)
if(r===0&&J.eB(e,t))w=t
else if(r===1&&J.eB(e,"one"))w="one"
else if(r===2&&J.eB(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.eah(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.R(e)
u=v.h(e,w)
return A.wk(u==null?v.h(e,s):u)},
$S:207}
A.b2T.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.b2U.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1072}
A.b2W.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.R(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cR(v,"/ComponentCommon"))return
if(D.b.cR(v,"/Checkable")){l.a.a=!0
return}if(D.b.S(v,"#/")&&l.b.E(0,v))l.$1(A.dKj(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.d0(u)
s=t.U(u,"id")
for(t=t.gbP(u),t=t.gR(t),r=l.d,q=l.a;t.q();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.e6h(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.Oh[n])
if(t.b(m))J.k2(m,l)}},
$S:18}
A.b2Y.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.R(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.S(u,"#/")){t=D.b.S(u,"#/$defs/")
if(t){s=D.c.gP(D.b.aK(u,8).split("/"))
s=C.aa(s,"~1","/")
r=C.aa(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.Gj.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a1R(n.c,D.b.aK(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.ko("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cz(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.ca(J.cY(o,t,w),t,w)
for(v=v.gbP(d),v=v.gR(v);v.q();){t=v.gC(v)
s=t.a
if(!J.z(s,"$ref")){s.toString
w.m(0,C.be(s),n.$2(t.b,e))}}v=$.yK()
C.fR(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.fR(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.m(0,w,!0)
return w}}w=C.I(x.N,x.X)
for(v=v.gbP(d),v=v.gR(v);v.q();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),n.$2(t.b,e))}v=$.yK()
C.fR(d)
t=v.a.get(d)
if(t==null?!1:t)v.m(0,w,!0)
return w},
$S:1073}
A.b2Q.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.b2R.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.q();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.I(x.N,x.X)
for(v=J.dj(d),v=v.gR(v);v.q();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.S(s,"#/$defs/")){r="common_types.json"+s
w.m(0,"$ref",r)
w.m(0,"commonTypesRef",r)}return w},
$S:151}
A.b30.prototype={
$1(d){return C.h1(d,C.W("~([01])",!0,!1,!1,!1),new A.b3_(),null)},
$S:7}
A.b3_.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:14}
A.b2Z.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.k2(d,this)
else if(x.f.b(d)){w=J.R(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.S(v,"#")){u=D.b.cD(v,"#/$defs/")
if(u>0){t=D.b.aK(v,u)
w.m(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.k2(w.gel(d),this)}},
$S:18}
A.b31.prototype={
$2(d,e){return!B.zr.k(0,d)},
$S:491}
A.b32.prototype={
$2(d,e){var w
if(B.zr.k(0,d)){w=this.a
w=w!=null&&A.ar4(e,w.h(0,d))}else w=!0
return w},
$S:491}
A.b2S.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.aj(d);w.q();)u.push(w.gC(w).b)
for(w=J.aj(e);w.q();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bEC(u)},
$S:z+59}
A.b2V.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.R(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.ct(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.iI(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.S(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a1R(r.b,"/"+J.dzr(s,8))))return!0
return!1},
$S:17}
A.bch.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.b3Y.prototype={
$1(d){return this.a.U(0,d)||this.b.$1(d)},
$S:1}
A.b3W.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ag(v,w==null?0:w)},
$S:81}
A.b3X.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ag(v,w==null?0:w)},
$S:81}
A.bFf.prototype={
$1(d){return this.a.d++},
$S:z+12}
A.bFg.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.aot(t,this.b.h(0,w))},
$S:z+22}
A.b5P.prototype={
$1(d){return typeof d=="string"},
$S:17}
A.b5R.prototype={
$1(d){return d.length!==0},
$S:1}
A.b5S.prototype={
$1(d){var w=C.aa(d,"~1","/")
return C.aa(w,"~0","~")},
$S:7}
A.b5O.prototype={
$1(d){var w=C.aa(d,"~","~0")
return C.aa(w,"/","~1")},
$S:7}
A.b5V.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.I(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a2f().b
n=(o.test(p)?C.bg(p,j):j)!=null
if(u.b(v)){o=J.d0(v)
if(!o.U(v,q)||o.h(v,q)==null)o.m(v,q,n?[]:C.I(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.bg(q,j):j
o.toString
for(m=J.R(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.m(v,o,n?[]:C.I(t,s))
v=m.h(v,o)}}l=D.c.gal(i)
if(u.b(v)){w=k.c
u=J.cT(v)
if(w==null)u.H(v,l)
else u.m(v,l,w)}else{v.toString
w.a(v)
w=$.a2f()
w=w.b.test(l)?C.bg(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.R(v);t.gD(v)<=w;)t.E(v,j)
t.m(v,w,u)}else{u=J.R(v)
if(w<u.gD(v))u.m(v,w,j)}}}k.a.byw(i)},
$S:11}
A.b5W.prototype={
$0(){var w=this.a.a,v=w.lH()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.b5T.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+89}
A.b5U.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dnd.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.dkg.prototype={
$1(d){return typeof d=="string"},
$S:17}
A.dl8.prototype={
$1(d){return typeof d=="string"},
$S:33}
A.bFh.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.yx(A.oE("Surface '"+u.a+"' has been disposed.",B.ru,v,v,v,v,v),v)
w=new C.aS($.b5,x.ny)
w.mY(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+92}
A.bFi.prototype={
$0(){return this.a.ay.lN(this.b)},
$S:0}
A.bFj.prototype={
$0(){return this.a.ch.lN(this.b)},
$S:0}
A.bFk.prototype={
$0(){var w=this.a
w.ay.p()
w.ch.p()},
$S:0}
A.dkH.prototype={
$1(d){return typeof d=="string"},
$S:33}
A.b9w.prototype={
$1(d){return d!=null&&!J.z(d,"")},
$S:17}
A.aY1.prototype={
$1(d){return d.a9e(this.a)},
$S:z+13}
A.aXV.prototype={
$1(d){return d.a9e(this.a)},
$S:z+13}
A.aXY.prototype={
$1(d){return d.a9e(this.a)},
$S:z+13}
A.aXW.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.bui.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cY(d,x.N,x.X)
o.c.push(w)
v=J.R(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.S(u,"#/")){t=o.a
s=A.dkY(t.a,u)
if(s==null)s=A.dkY(t.b,u)
o.$1(s==null?A.dkY(t.c,u):s)}else{r=A.enq(u)
if(typeof r=="string")o.$1(A.dkY(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.Oh[q])
if(t.b(p))for(s=J.aj(p);s.q();)o.$1(s.gC(s))}},
$S:18}
A.dnc.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ag(w,v):D.m.ag(d.b,e.b)},
$S:z+110}
A.dsX.prototype={
$2(d,e){return A.dok(d,A.aWP(e))},
$S:z+14}
A.drC.prototype={
$2(d,e){return A.dok(d,A.aor(e))},
$S:z+14}
A.drD.prototype={
$2(d,e){return A.dok(d,A.aor(e))},
$S:z+14}
A.dlT.prototype={
$0(){var w=this.a,v=A.dol(w.a)
if(w.b==null&&v instanceof A.uL&&A.emR(v.a))return!0
return A.dlS(w.a)},
$S:44}
A.bOo.prototype={
$1(d){return d.c},
$S:z+6}
A.bkX.prototype={
$0(){var w=this
return A.ec8(w.b,null,A.dR1(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("Wm<1,iN>()")}}
A.bkU.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(hS<1,iN>)")}}
A.bkW.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bMe(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bGB(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.J)(o),++t)for(s=q.b9W(o[t],u).length,r=0;r<s;++r);},
$S:11}
A.bkV.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.dNk(g.b)}catch(n){m=C.a1(n)
if(m instanceof A.hD){w=m
J.bc(f,g.a.Om(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.at(e);++v){u=J.x(e,v)
t=null
try{s=m.ahi(u)
t=s.a
for(k=m.au_(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a1(n)
if(k instanceof A.hD){q=k
h=t
p=h==null?u:h
o=A.dNi(q,p,v)
J.bc(f,m.Om(o,p))}else throw n}}return f},
$S:z+32}
A.bkK.prototype={
$1(d){var w=d.f.ag(0,B.bQ)
return w>=0},
$S(){return this.a.$ti.i("A(hS<1,iN>)")}}
A.bkI.prototype={
$1(d){},
$S:32}
A.bkQ.prototype={
$1(d){return typeof d=="string"},
$S:17}
A.bkT.prototype={
$1(d){return typeof d=="string"},
$S:17}
A.bkB.prototype={
$2(d,e){var w=null,v=this.a,u=v.gtn(),t=u.f1(u,new A.bkD(v,d),new A.bkE(v,e,d)),s=this.b.a.c
if(!A.Fs(t.f.c,s))throw C.y(A.cy(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aD,w,w,w))
return t},
$S(){return this.a.$ti.i("hS<1,iN>(c,c)")}}
A.bkD.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("A(hS<1,iN>)")}}
A.bkE.prototype={
$0(){var w=null,v=this.a,u=v.gtn()
return C.aE(A.cy(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.dM(u,new A.bkC(v),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aD,w,w,w))},
$S:164}
A.bkC.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(hS<1,iN>)")}}
A.bkM.prototype={
$0(){return A.dGf(this.a)},
$S:z+33}
A.bkN.prototype={
$2(d,e){return this.a.bm(0,d,new A.bkL(e))},
$S:z+34}
A.bkL.prototype={
$0(){return this.a},
$S:z+35}
A.bkH.prototype={
$2(d,e){return this.a.bm(0,d,new A.bkG(e))},
$S:1075}
A.bkG.prototype={
$0(){return this.a},
$S:1076}
A.bkR.prototype={
$0(){return A.evc(this.a)},
$S:1077}
A.bky.prototype={
$1(d){return J.ct(this.a.ahl(this.b.ra(d)))},
$S:1}
A.bkz.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:145}
A.bkA.prototype={
$1(d){return J.z(J.x(d,"id"),this.a.a)},
$S:91}
A.bkx.prototype={
$0(){return this.a.b9R(this.b,this.c)},
$S:0}
A.bkw.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.SH(r)
w=A.aWD(r)
v=!D.k2.jk(t.e,s)
r=t.d
r===$&&C.f()
u=!D.k2.jk(r.cg(),w)
if(v)t.e=C.c5(s,x.N,x.z)
if(u)r.m5(0,w)
if(v)t.f.lN(t)
if(u)t.r.lN(w)},
$S:11}
A.bkO.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.bkP.prototype={
$2(d,e){return this.b.KO(d,e)},
$S(){return this.a.$ti.i("hS<1,iN>(c?,c)")}}
A.bkS.prototype={
$2(d,e){var w=this
return w.a.aKz(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:264}
A.bkF.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.byd(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cy(v,s,"VALIDATION_FAILED",C.a([A.Li("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.Vn(d,t.r)
if(t.w)u.aU9(t.x)
if(!A.dY3(t.y,t.z.a,t.Q))u.c6x(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(hS<1,iN>)")}}
A.b3T.prototype={
$1(d){var w=this.a
return w.ps(A.dKE(w,d))},
$S:z+23}
A.b5J.prototype={
$1(d){return d.length!==0},
$S:1}
A.b5K.prototype={
$0(){return""},
$S:37}
A.b5e.prototype={
$1(d){return this.a.q9(d,this.b+1)},
$S:33}
A.b5f.prototype={
$1(d){return typeof d=="string"&&D.b.S(d,"@")},
$S:33}
A.b5g.prototype={
$1(d){return this.a.q9(d,this.b+1)},
$S:33}
A.b5B.prototype={
$0(){this.b.agY(this.a.a)
return this.c?B.f5:null},
$S:492}
A.b5C.prototype={
$0(){var w,v,u,t,s=C.I(x.N,x.X)
for(w=this.a,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:208}
A.b5D.prototype={
$0(){var w,v,u,t,s=C.I(x.N,x.X)
for(w=this.a,w=new C.bz(w,C.N(w).i("bz<1,2>")).gR(0);w.q();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:208}
A.b5E.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:261}
A.b5A.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.b5z.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.S(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.I(x.N,x.z)
for(v=p.d,v=new C.bz(v,C.N(v).i("bz<1,2>")).gR(0);v.q();){t=v.d
u=t.a
s=t.b
w.m(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ag(0,B.bQ)>=0&&A.yu(w,B.f5)){p.e.$0()
return p.f?B.f5:null}if(A.yu(w,B.nS)){p.e.$0()
return p.r?B.nS:null}s=p.a
if(s.a!=null&&A.dAn(s.b,w)){o=s.a
o.toString
return A.dKV(o,p.f,p.r)}p.e.$0()
r=A.as5(w)
v=u&&v.ag(0,B.bQ)>=0
u=p.c
if(v){v=s.d
q=o.adv(u,w,!0,p.f,s.c,v,new A.b5x(s))}else q=o.ayD(u,w)
if(x._.b(q)){t=o.bJE(q,u.a)
s.a=t
s.b=r
return A.dKV(t,p.f,p.r)}return q},
$S:492}
A.b5x.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+31}
A.b5y.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.dyq()
u=v.lH()
v.TK()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.dHl(t)}v=v.y
v===$&&C.f()
r=v}catch(s){v=C.a1(s)
if(v instanceof A.OY){w=v
v=w.a
t=w.b
C.lE(v,t==null?C.pe():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:332}
A.b5H.prototype={
$1(d){var w=this.a
if(w.e)return
A.Bq(new A.b5G(w,d))},
$S:234}
A.b5G.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.m5(0,this.b)
u=u.b
w=u.lH()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.m5(0,v+1)},
$S:11}
A.b5I.prototype={
$1(d){var w=this.b
if(w.e)return
A.Bq(new A.b5F(w))
this.a.HW(d,this.c)},
$S:32}
A.b5F.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.lH()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.m5(0,v+1)},
$S:11}
A.b5c.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.b5a.prototype={
$1(d){A.Bq(new A.b59(this.a,this.b,this.c,d))},
$S:234}
A.b59.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.aYu(u.c,t)
t.c.m5(0,A.as5(u.d))
t=t.d
w=t.lH()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.f()
t.m5(0,v+1)},
$S:11}
A.b5b.prototype={
$1(d){var w,v=this
if(d instanceof A.oD&&d.f===B.ru){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Bq(new A.b58(v.b,v.c))
v.a.HW(d,v.d.a)},
$S:32}
A.b58.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.lH()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.m5(0,u+1)},
$S:11}
A.b5d.prototype={
$1(d){return J.a7(d)},
$S:23}
A.b5h.prototype={
$2(d,e){return new C.aX(d,A.as5(e),x.d7)},
$S:1081}
A.b5i.prototype={
$2(d,e){return new C.aX(d,A.as5(e),x.d7)},
$S:1082}
A.b5M.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.yu(v,B.nS)
return new C.aNE(u,u?null:A.dov(v))},
$S:1083}
A.b5j.prototype={
$1(d){return d===B.f5?null:d},
$S:151}
A.b5l.prototype={
$1(d){var w,v,u,t,s,r=C.I(x.N,x.z)
for(w=J.R(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.S(v[t],"@@")?D.b.aK(v[t],1):v[t]
r.m(0,s,w.h(d,t))}return r},
$S:1084}
A.b5w.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.yu(e,B.f5))this.c.b=!0},
$S:1085}
A.b5s.prototype={
$1(d){return C.lE(this.a,this.b)},
$S:1086}
A.b5t.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:18}
A.b5u.prototype={
$2(d,e){this.a.b=!0
C.lE(d,e)},
$S:175}
A.b5v.prototype={
$1(d){return this.a},
$S:1087}
A.b5m.prototype={
$1(d){this.a.push(d)
return this.b&&A.yu(d,B.f5)},
$S:17}
A.b5o.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.lY(w,w,v+" is invalid: "+C.n(e instanceof A.hD?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.f5:w},
$S:1088}
A.b5p.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bFs(s.b[d],s.c,s.d)}catch(u){w=C.a1(u)
v=C.an(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.d_(new A.b5q(),new A.b5r(s.e,d),x.X)},
$S:493}
A.b5q.prototype={
$1(d){return d},
$S:151}
A.b5r.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1090}
A.b5n.prototype={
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
$S:1091}
A.b5L.prototype={
$1(d){var w
if(d==null)return null
w=C.ca(this.a,x.N,x.z)
w.m(0,"event",d)
return w},
$S:1092}
A.b5k.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ag(0,B.bQ)>=0&&J.iI(d,A.dWK())){r.b.$0()
return null}q=r.c
w=C.I(x.N,x.X)
for(v=r.d,u=J.R(d),t=0;t<v.length;++t)w.m(0,v[t],u.h(d,t))
q.m(0,"context",w)
if(r.e){s=u.gal(d)
if(s!=null&&typeof s!="string")return null
q.m(0,"userMessage",s)}return q},
$S:1093}
A.dko.prototype={
$1(d){return A.yu(d,this.a)},
$S:33}
A.dkp.prototype={
$1(d){return A.yu(d,this.a)},
$S:33}
A.dsc.prototype={
$3(d,e,f){return A.dA1(this.a.ra(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.dsd.prototype={
$1(d){return A.TH(this.a.ra(d))},
$S:z+16}
A.b2N.prototype={
$3(d,e,f){return A.dA1(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.b2O.prototype={
$1(d){return A.aD1(d)},
$S:199}
A.b2M.prototype={
$1(d){var w
if(x.f.b(d)){w=J.R(d)
w=J.z(w.h(d,"type"),"object")&&!w.U(d,"properties")&&!w.U(d,"required")}else w=!1
return w},
$S:17}
A.bcD.prototype={
$0(){var w,v,u,t=this.a
t.ay3()
w=t.a.b.e
v=t.c
v===$&&C.f()
u=t.aFQ(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.f()
t.m5(0,x.P.a(u))}},
$S:11}
A.bd6.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:18}
A.bcV.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.dFW(d)
else w=u.e?A.eno(d):d
v=A.dnQ(w)
u=this.c
return u==null?new A.lj(v):new A.ZB(u,v)},
$S:z+40}
A.bcG.prototype={
$1(d){this.a.aiL(this.b,this.c.$1(d))},
$S:18}
A.bcH.prototype={
aUB(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.R(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.TP(r)?5:6
break
case 5:w=7
return C.b(s.QN(C.c5(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bFz(q.c.aUg(),m,new A.bcP(n))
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
case 12:n=C.c5(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.ST(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.ps(A.BE("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.j(u,v)}})
return C.k($async$$1,v)},
$1(d){return this.aUB(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bcP.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bcI.prototype={
$1(d){return typeof d=="string"},
$S:33}
A.bcQ.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dp(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a4G(r.a,r.b,r.zS(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.R(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.j7(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.nn(r,p.zS(D.m.n(u)),u)
return v},
$S:z+42}
A.bcJ.prototype={
$1(d){this.a.aiL(this.b,this.c.$1(d))},
$S:18}
A.bcK.prototype={
$1(d){return new A.nn(J.a7(d),this.a.a.c.x,null)},
$S:z+43}
A.bcE.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.J)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aT(w,new A.bcF()))},
$S:1095}
A.bcF.prototype={
$1(d){return d==null},
$S:z+44}
A.bcS.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.u:D.c.dN(w,0,v-1)
A.Bq(new A.bcU(this.a,this.c,u))},
$S:0}
A.bcU.prototype={
$0(){this.b.$1(new A.bcT(this.a,this.c))},
$S:11}
A.bcT.prototype={
$2(d,e){var w=C.G(this.b,x.N)
w.push(d)
return this.a.aiL(w,e)},
$S:155}
A.bcL.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.bcR.prototype={
$1(d){return d.a?null:A.ei_(d.b,this.a,this.b)},
$S:z+45}
A.bcM.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:18}
A.bcN.prototype={
$2(d,e){this.a.m(0,d,e)
return e},
$S:155}
A.bcO.prototype={
$1(d){var w=this,v=C.G(w.c,x.N)
v.push(D.m.n(d.a))
return w.a.aFQ(d.b,w.b,v,w.d)},
$S:1096}
A.bcX.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:91}
A.bcY.prototype={
$1(d){this.a.d===$&&C.f()
return A.pA(this.b,"/$defs/"+d)},
$S:1}
A.bcZ.prototype={
$1(d){var w=this.a
if(!w.H_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aT(w.kV(d),A.dXk())}else w=!1
return w},
$S:91}
A.bd_.prototype={
$1(d){this.a.d===$&&C.f()
return A.pA(this.b,"/$defs/"+d)},
$S:1}
A.bd0.prototype={
$1(d){return this.a.H_(d,this.b)},
$S:91}
A.bd1.prototype={
$1(d){var w=this.a
if(!w.H_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aT(w.kV(d),new A.bcW())}else w=!1
return w},
$S:91}
A.bcW.prototype={
$1(d){return J.z(J.x(d,"type"),"boolean")},
$S:91}
A.bd2.prototype={
$1(d){var w=this.a
if(!w.H_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aT(w.kV(d),A.evV())}else w=!1
return w},
$S:91}
A.bd3.prototype={
$1(d){var w=this.a
if(!w.H_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aT(w.kV(d),A.evW())}else w=!1
return w},
$S:91}
A.bd4.prototype={
$1(d){var w=this.a
if(!w.H_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aT(w.kV(d),A.dXk())}else w=!1
return w},
$S:91}
A.bd5.prototype={
$1(d){return J.z(J.x(d,"type"),"object")},
$S:91}
A.bcC.prototype={
$1(d){return this.a.a1Q(d,this.b,this.c).e},
$S:17}
A.bcB.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cY(d,x.N,x.X)
v=r.a
v.d===$&&C.f()
u=x.d
if(A.pA(C.a([w],u),"/$defs/DataBinding")||A.pA(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bM7(w)
if(t!=null){D.c.aW(t,r)
return}s=v.bFN(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:18}
A.dnR.prototype={
$2(d,e){return new C.aX(d,A.dnQ(e),x.eB)},
$S:1097}
A.dnS.prototype={
$2(d,e){return new C.aX(d,A.dnQ(e),x.kF)},
$S:1098}
A.dm3.prototype={
$1(d){var w=J.ft(d)
return!w.t(d,"string")&&!w.t(d,"null")},
$S:33}
A.bn6.prototype={
$1(d){var w=this.a
w.a1N(new A.bmQ(w,d))},
$S:z+12}
A.bmQ.prototype={
$0(){return this.a.byV(this.b)},
$S:0}
A.bn7.prototype={
$1(d){var w=this.a
w.a1N(new A.bmP(w,d))},
$S:2}
A.bmP.prototype={
$0(){return this.a.byW(this.b)},
$S:0}
A.bn8.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.abN()},
$S:0}
A.bn4.prototype={
$0(){return C.ay(x.N)},
$S:490}
A.bn5.prototype={
$1(d){return d.Q||!this.a.d.U(0,d)},
$S(){return this.a.$ti.i("A(iO<1>)")}}
A.bn9.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.f()
t.ue(0)
t=u.z
t===$&&C.f()
t.ue(0)
u.Q=null
u.c.m5(0,null)
t=u.d
t=C.G(new C.bp(t,C.N(t).i("bp<1>")),u.$ti.i("iO<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.J)(t),++v)u.Of(t[v])
u.w.a4(0)
u.x.a4(0)
u.r.a4(0)
u.cx.a4(0)
u.cy.a4(0)
u.db.a4(0)
u.ax=!1},
$S:11}
A.bn2.prototype={
$2(d,e){return d.a===this.a},
$S:1099}
A.bmT.prototype={
$0(){return C.ay(this.a.$ti.i("iO<1>"))},
$S(){return this.a.$ti.i("cf<iO<1>>()")}}
A.bmU.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lH()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:266}
A.bmV.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lH()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:266}
A.bmW.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lH()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:266}
A.bmX.prototype={
$1(d){var w=this.a
w.a1N(new A.bmS(w,this.b))},
$S:285}
A.bmS.prototype={
$0(){return this.a.a0e(this.b)},
$S:0}
A.bn3.prototype={
$0(){return C.ay(this.a.$ti.i("iO<1>"))},
$S(){return this.a.$ti.i("cf<iO<1>>()")}}
A.bmM.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("A(iO<1>)")}}
A.bmN.prototype={
$0(){return C.ay(this.a.$ti.i("iO<1>"))},
$S(){return this.a.$ti.i("cf<iO<1>>()")}}
A.bmO.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("A(iO<1>)")}}
A.bmR.prototype={
$3(d,e,f){var w,v=this,u=new C.V(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.m(0,u,r)
t=d.b
if(t==null)t=r
w=new C.d5([v.b.a,new C.aH(d.a,t,d.c),e,f])
if(v.c.U(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1101}
A.bn_.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.i5(t,t.r,t.e),u=0;t.q();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.bn1.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.V(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.m(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.d5([i,new C.aH(d.a,r,d.c),e,f])
v=null
try{v=l.b.bfj(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.N(i),p=new C.bz(i,r.i("bz<1,2>")).gR(0),o=l.b;p.q();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.ad5(u.b,!1)}for(i=new C.bp(i,r.i("bp<1>")).aP5(0,C.a([w],x.mg)),i=new C.UZ(J.aj(i.a),i.b),r=o.e,p=o.r;i.q();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.m(0,t,s)
p.kO(o.YL(s))}}p.kO(l.f)
throw q}if(v!=null){if(j.z.U(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.m(0,m,(i==null?0:i)+1)}l.e.m(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("iO<1>?(+(c,t?,c?),c,c{index:t?})")}}
A.bn0.prototype={
$1(d){return d.f!==B.nu&&d.b===this.b},
$S(){return this.a.$ti.i("A(iO<1>)")}}
A.bmZ.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.nn){if(this.a.cy.E(0,e))$.e2P().cr(D.ip,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.aj(d),v=e+"[]";w.q();){u=w.gC(w)
this.$2(u,u instanceof A.nn?e:v)}else if(x.f.b(d))for(w=J.dj(d),w=w.gR(w),v=e.length===0;w.q();){t=w.gC(w)
s=C.be(t.a)
r=$.e3j()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.X.bp(s,null)+"]"
this.$2(t.b,e+q)}},
$S:264}
A.bmY.prototype={
$1(d){return d.f===B.FA&&d.d===this.b.d},
$S(){return this.a.$ti.i("A(iO<1>)")}}
A.dkL.prototype={
$1(d){var w=B.cR4.h(0,d.h(0,0))
w.toString
return w},
$S:14}
A.dnV.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.at(w),u=v?J.x(w,d):null,t=A.dFt(u,J.x(this.c,d))
if(!v||!A.dxq(t,u))this.a.a=!1
return t},
$S:493}
A.doo.prototype={
$1(d){return C.aL(d.a,A.dFE(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1102}
A.bx1.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.du7(d))if(w.a==null)w.a=d},
$S:z+47}
A.bx6.prototype={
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
if(s!=null)A.dW9(s,d,f)},
$S:z+48}
A.bx3.prototype={
$0(){return this.a.a},
$S:z+17}
A.bx2.prototype={
$0(){return this.a.b},
$S:z+17}
A.bx4.prototype={
$1(d){return A.aD1(d)},
$S:199}
A.bx5.prototype={
$0(){return this.a.a},
$S:z+17}
A.bwZ.prototype={
$3(d,e,f){return A.dA1(this.a.ra(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.bx_.prototype={
$1(d){var w=this.a
if(d===w.a)return A.TH(w)
return A.TH(this.b.ra(d))},
$S:z+16}
A.bx0.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.TH(v)
throw C.y(A.app("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.dx0.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:14}
A.drF.prototype={
$2(d,e){var w=this,v=A.dTF(d,w.a,w.b,new A.drG(w.c),new A.drH(w.e),e,w.d,w.f)
if(v instanceof A.lx)throw C.y(v)},
$S:1103}
A.drG.prototype={
$1(d){return this.a.h(0,d)},
$S:145}
A.drH.prototype={
$1(d){return this.a.h(0,d)},
$S:145}
A.doi.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dsn.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.apr("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bu(0),B.aD,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.aj(r.d.$1(d)),u=r.e,t=e+1;v.q();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.eaK(w,!0,x.N)
p.push(s)
throw C.y(A.BD("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aD,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:494}
A.dk4.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.U(0,d))return
w=j.b
v=C.a([new C.a0y([d,0,J.kJ(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gal(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.apr(h+u,i,g,D.u,B.aD,i,i,i))
v[l-1]=new C.a0y([s[0],q-1,r,p])
v.push(new C.a0y([n,0,J.kJ(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.apr(h+u,i,g,D.u,B.aD,i,i,i))
p+=k}if(!o){f.m(0,s[0],p)
v.pop()}}},
$S:2}
A.drI.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.apr("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.u,B.aD,m,m,m))
if(x.j.b(d)){for(w=J.R(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.dj(d),w=w.gR(w),v=f+1;w.q();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.R(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.U(d,"version")
else w=!1
if(w){w=J.R(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.dIH()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cy(q,m,j,C.a([A.Li("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gbP(s),w=w.gR(w),v=f+2;w.q();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.z(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.U(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.dIH()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cy(k+o+"'",m,j,B.aD,m,m,m))
for(w=v.gbP(d),w=w.gR(w),v=f+1;w.q();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1105}
A.boM.prototype={
$1(d){return A.aD1(d)},
$S:199}
A.boO.prototype={
$1(d){var w=C.aa(d,"~","~0")
return"/"+C.aa(w,"/","~1")},
$S:7}
A.boR.prototype={
$1(d){return A.aD1(d)},
$S:199}
A.boN.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.R(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fO(J.il(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.Oh[t])
if(u.b(s))J.k2(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.S(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.dzr(q,8)))},
$S:18}
A.boS.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cY(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.S(t,"#/$defs/")){s=D.b.aK(t,8)
if(h.a.E(0,s)&&h.b.U(0,s)){r=h.b
r.m(0,s,h.$1(r.h(0,s)))}}r=C.I(w,v)
for(q=u.gbP(u),q=q.gR(q),p=x.j,o=h.c;q.q();){n=q.gC(q)
m=n.a
A:{if("required"===m&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.aj(p.a(n))
while(n.q()){k=n.gC(n)
if(!o.k(0,k))l.push(k)}n=l
break A}if("properties"===m&&g.b(n.b)){l=C.I(w,v)
n=n.b
n.toString
n=J.dj(g.a(n))
n=n.gR(n)
while(n.q()){j=n.gC(n)
i=j.a
if(!o.k(0,i)){i.toString
l.m(0,C.be(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.aj(p.a(n))
while(n.q())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.m(0,m,n)}return r},
$S:151}
A.boQ.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.ga99(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cY(r,x.N,x.X)
if(t.e)w=B.cRj
else w=A.eck(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.ca(s,t,r)
r=C.I(t,r)
if(q!=null)r.v(0,q)
r.m(0,u,w)
v.m(0,"$defs",r)
return v},
$S:208}
A.bPw.prototype={
$1(d){return this.a.LT()},
$S:z+50}
A.c2O.prototype={
$1(d){var w=this.a,v=w.e,u=C.a0(v).i("a8<1,+(t,A)>")
v=C.G(new C.a8(v,A.dXO(),u),u.i("as.E"))
if(!C.fa(v,w.f))w.LT()},
$S:267}
A.c2Q.prototype={
$1(d){return d.a>0},
$S:1107}
A.c2P.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.V(u,t):new C.V(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.c2R(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.J
l=w.d
w=w.e
if(w===D.aC&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.e9k(k,w,v,h,l,t,8,h,h,D.i)},
$S:124}
A.c2R.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.P:D.am
s=r.c&&v===0?r.f:1/0
return new C.hI(new C.bQ(v,t,new C.bd(new C.aB(0,s,0,1/0),r.r[d],q),q),new A.a7X(u.a))},
$S:1109}
A.dy3.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.eoX(v)
if(d.h(0,1)==null)v=w
else{v=$.e20()
v=v+w+v}return v},
$S:14}
A.dy4.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:14}
A.dmY.prototype={
$1(d){return C.n(d.b[1])+$.e1V()},
$S:14}
A.dmZ.prototype={
$1(d){return D.b.u(d).length!==0},
$S:1}
A.dn_.prototype={
$1(d){return D.b.u(d).length!==0},
$S:1}
A.dnU.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.F
else w=w?q:v.w
t=p.b>0?D.bw:q
s=p.a>0?D.rK:q
p=p.d
r=p?"monospace":q
return C.ad(q,q,q,q,s,q,q,q,r,p?B.c4O:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1110}
A.dnT.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bu(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dlV.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.f8(w.charCodeAt(0)+57344)},
$S:14}
A.dkM.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.pg(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:14}
A.dqu.prototype={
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
$S:1111}
A.dqt.prototype={
$1(d){var w=null
return d==null?w:C.ad(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1112}
A.dqs.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1113}
A.cev.prototype={
$1(d){var w=this.a
w.aIn()
w.LT()},
$S:267}
A.ceu.prototype={
$1(d){return this.a.LT()},
$S:18}
A.djw.prototype={
$2(d,e){return A.emT(d,e,this.a.c)},
$S:z+51}
A.bUr.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sf0(v.f.$4(u.e,w,s.a.d,new A.bUq(w)))
t.a=!1}else s.LT()},
$S:11}
A.bUq.prototype={
$1(d){return A.dBY(d,null,this.a.c)},
$S:z+52}
A.duO.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bCf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bCe())},
$S:5}
A.bCe.prototype={
$0(){},
$S:0}
A.bCg.prototype={
$0(){},
$S:0}
A.b63.prototype={
$0(){var w,v=this.a,u=$.dHG(),t=v.ag(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.dz4()
w=u.a2(0,t).ag(0,$.e2j())
if(w===0){if(t.c===0)C.aE(B.J4)
v=new A.oS(u.ay4(t),v.b-1)}else break}return v},
$S:z+53}
A.d8Z.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.ghM()===B.ir)w.rW()
else if(w.ghM()===D.fi)w.HM(D.fi)},
$S:5}
A.d8E.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iK(q,0)
r=r.ch
w=r.length===0?null:D.c.gal(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.W("\\s+",!0,!1,!1,!1)
r[q-1]=new F.kt(p,D.b.u(C.aa(u+" "+v,t," ")),w.c)}else r.push(new F.kt(p.a,v,s.c))},
$S:0}
A.d80.prototype={
$2(d,e){return D.m.ag(e.d,d.d)},
$S:z+56}
A.d81.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.d8z.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.d8A.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.d8B.prototype={
$0(){},
$S:0}
A.d8C.prototype={
$1(d){return d.aC()},
$S:z+26}
A.d8y.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a4(w.ay)
D.c.a4(w.ch)
w.f=null
w.d=D.fi},
$S:0}
A.d7r.prototype={
$0(){var w,v,u=this.a,t=this.b
u.cx=t.a
w=u.ch
D.c.a4(w)
t=t.c
D.c.v(w,t)
w=u.ay
D.c.a4(w)
v=t.length
D.c.v(w,v>4?D.c.fn(t,v-4):t)
u.f=null
u.d=D.fi},
$S:0}
A.d89.prototype={
$0(){var w=this.a,v=w.CW,u=C.a0(v).i("Y<1>")
v=C.G(new C.Y(v,new A.d88(this.b),u),u.i("M.E"))
return w.CW=v},
$S:0}
A.d88.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.d8a.prototype={
$1(d){return d.aC()},
$S:z+26}
A.d8w.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.byA()},
$S:0}
A.d8x.prototype={
$2(d,e){var w=null,v=this.a,u=v.CW[e],t=u.a===v.cx,s=new C.aQ(C.ic(u.d,0),0,!1),r=C.p(12),q=t?D.o.j(0.16):D.H,p=C.d(u.b,w,1,D.v,w,w,C.ad(w,w,D.f,w,w,w,w,w,w,w,w,w,w,w,t?D.F:D.a9,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return C.hw(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,new A.d8u(v,this.b,u),!1,w,w,new C.bh(r,D.z),w,w,C.d(D.b.aR(D.m.n(C.ea(s)),2,"0")+"/"+D.b.aR(D.m.n(C.da(s)),2,"0")+"/"+C.dd(s),w,w,w,w,w,B.au3,w,w,w),q,p,C.aW(w,w,w,w,B.btV,w,w,new A.d8v(v,u),w,w,w,"Excluir conversa",w),w)},
$S:195}
A.d8v.prototype={
$0(){return this.a.Ov(this.b)},
$S:0}
A.d8u.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b61(this.c)},
$S:0}
A.d7x.prototype={
$4(d,e,f,g){var w=x.eR
return C.ix(g,new C.b7(C.dr(D.aN,e,null),new C.b2(D.FL,D.M,w),w.i("b7<bw.T>")),null,!0)},
$S:97}
A.d7w.prototype={
$3(d,e,f){var w=null
return new C.c_(D.ac,w,w,C.aR(!1,D.D,!0,w,this.a.aD7(new A.d7v(d)),D.h,D.H,0,w,w,w,w,w,D.O),w)},
$C:"$3",
$R:3,
$S:271}
A.d7v.prototype={
$0(){return C.ai(this.a,!1).c5()},
$S:0}
A.d8i.prototype={
$1(d){var w=this.a
if(w.c==null||w.dx==null)return
w.l(new A.d8h(w))
if(w.ax<=0)w.Zc(!0)},
$S:43}
A.d8h.prototype={
$0(){return this.a.ax--},
$S:0}
A.d84.prototype={
$0(){return this.a.z=!1},
$S:0}
A.d7G.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.d86.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.d87.prototype={
$0(){return this.a.Q=null},
$S:0}
A.d7y.prototype={
$1(d){return d.b===D.tA},
$S:495}
A.d7z.prototype={
$0(){return J.f6(this.a)},
$S:496}
A.d7A.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.d7B.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.dGH(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.d7C.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.ru?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.d8U.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a4(w.ay)},
$S:0}
A.d8V.prototype={
$0(){return this.a.r=null},
$S:0}
A.d85.prototype={
$0(){return this.a.e=E.zK},
$S:0}
A.d8D.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.vX},
$S:0}
A.d8l.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.d8m.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.d8n.prototype={
$0(){var w=this.a
w.f=null
D.c.a4(w.ay)
w.x=!0
w.e=E.pr},
$S:0}
A.d8p.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.d8j(v,d))
if(d===E.rD){w=v.at
if(w!=null)w.T(0)
w=v.p2
if(w!=null)w.T(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.d8j.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.d8q.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a15(d)},
$S:z+61}
A.d8o.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.d8k(w,d))},
$S:2}
A.d8k.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.d8r.prototype={
$0(){return this.a.w=!0},
$S:0}
A.d8s.prototype={
$0(){var w=this.a,v=C.W("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.dGH(this.c===B.ir):u
w.e=E.vX},
$S:0}
A.d8t.prototype={
$0(){return this.a.x=!1},
$S:0}
A.d8g.prototype={
$1(d){return this.a.Bj()},
$S:43}
A.d7D.prototype={
$1(d){var w=this.a
return new A.RL(w.fr,w.fx,A.dYC(),w.a.y,null)},
$S:z+62}
A.d7E.prototype={
$0(){var w,v=this.a
v.d=B.rk
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.d7u.prototype={
$1(d){var w=null,v=C.af(d,D.bz,x.l).w
return C.q(w,C.w(C.a([C.q(w,B.bqG,D.h,w,w,new C.u(D.o.j(0.15),w,C.ab(D.o.j(0.3),1),w,w,w,D.ad),w,48,w,w,w,w,w,48),D.ag,B.e7J,D.al,B.egr,Ag.bH,new C.ac(1/0,48,C.cr(B.e6L,w,new A.d7s(this.a,d),C.bW(D.o,w,w,w,w,D.f,w,w,w,w,new C.bh(C.p(999),D.z),w,w,T.SU)),w),C.dx(B.e7f,w,w,w,new A.d7t(d),w,w)],x.p),D.j,w,D.d,D.J,0,D.i),D.h,w,w,B.aGD,w,w,w,w,new C.O(20,20,20,20+v.r.d),w,w,w)},
$S:497}
A.d7s.prototype={
$0(){C.ai(this.b,!1).aG(null)
var w=this.a.a.d
if(w!=null)w.$0()},
$S:0}
A.d7t.prototype={
$0(){C.ai(this.a,!1).aG(null)
return null},
$S:0}
A.d7F.prototype={
$1(d){return new A.a_z(this.a.ch,null)},
$S:z+63}
A.d8Y.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.dYy()
else if(w.f===y.V)v.gvk().Et().b5(new A.d8X(w),x.iV)},
$S:78}
A.d8X.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.d8W(w))}},
$S:117}
A.d8W.prototype={
$0(){return this.a.f=null},
$S:0}
A.d8J.prototype={
$3(d,e,f){return B.aVF},
$S:62}
A.d8K.prototype={
$0(){var w=this.a
w.xE()
w.a.c.$0()},
$S:0}
A.d8L.prototype={
$0(){C.v6()
this.a.a16(B.ir)},
$S:0}
A.d8N.prototype={
$3(d,e,f){return B.btc},
$S:102}
A.d8M.prototype={
$0(){C.v6()
this.a.a16(D.fi)},
$S:0}
A.d8O.prototype={
$0(){H.oX()
this.a.Ft()},
$S:0}
A.d8e.prototype={
$1(d){return this.a.bLn(d,this.b)},
$S:92}
A.d8c.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:498}
A.d8d.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.l.Z(v.ok*d.d,1,u)
v.k3=w
this.b.aYr(w).bZ(new A.d8b())},
$S:499}
A.d8b.prototype={
$1(d){},
$S:19}
A.d8f.prototype={
$3(d,e,f){return D.bg},
$S:69}
A.d8Q.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.d8R.prototype={
$1(d){},
$S:19}
A.d8S.prototype={
$1(d){},
$S:19}
A.d8T.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.d8P(w))
w.Bj()},
$S:0}
A.d8P.prototype={
$0(){return this.a.p1=null},
$S:0}
A.d7U.prototype={
$0(){return this.a.axE()},
$S:0}
A.d7V.prototype={
$0(){return this.a.axE()},
$S:0}
A.d7W.prototype={
$0(){var w,v,u
H.oX()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gal(v).b
else{v=w.fy
u=v==null?"":v}A.esa(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.d7X.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.oX()
w=2
return C.b(A.dFF("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.d7T(t))}return C.j(null,v)}})
return C.k($async$$0,v)},
$S:4}
A.d7T.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.d7Y.prototype={
$0(){H.oX()
this.a.Ft()},
$S:0}
A.d7Z.prototype={
$0(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.oX()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.b7f:D.a08
w=7
return C.b(q.Wn(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.d7R(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.d7S(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$0,v)},
$S:4}
A.d7R.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.d7S.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.d8_.prototype={
$0(){H.oX()
this.a.asS()},
$S:0}
A.d83.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.af(d,D.Z,x.l).w.a.b-430),m=this.a
switch(m.ghM().a){case 1:o=m.beG(d)
break
case 2:o=m.beH(d,o)
break
case 3:o=C.af(d,D.Z,x.l).w.a.a>=640
w=o?20:16
v=G.fK.j(0.9)
u=C.p(24)
t=C.ab(K.i9,1)
s=D.o.j(0.2)
r=C.p(8)
r=C.q(p,B.bpy,D.h,p,p,new C.u(s,p,C.ab(D.o.j(0.3),1),r,p,p,D.k),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.K(C.a([r,D.Q,C.Z(C.w(C.a([C.d(s.b+" ("+s.c+")",p,1,D.v,p,p,B.e0F,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,Ae.Sz,p,p,p)],q),D.n,p,D.d,D.e,0,D.i),1),C.dx(B.egd,p,p,p,m.gasP(),p,C.iB(p,p,K.i9.j(0.8),p,p,p,p,p,p,p,p,D.c9,p,p,p,D.aZ,p,D.eV,p,new C.bh(C.p(8),new C.ar(D.u_.j(0.6),1,D.A,-1)),p,p,p,D.j_,p,p))],q),D.j,p,D.d,D.e,0,p,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.YC,new C.bd(B.aGh,C.dE(C.d(r,p,p,p,p,p,C.ad(p,p,D.em,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.E,p,p,p,p,!1,D.C),p)],q)
o=m.e
if(o===E.kn||o===E.jG)D.c.v(s,C.a([B.YC,C.K(C.a([T.Ni,D.Q,C.Z(C.d(o===E.jG?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,B.dTm,p,p,p),1),B.fdN],q),D.j,p,D.d,D.e,0,p,p)],q))
o=new C.bd(V.mS,C.q(p,C.w(s,D.n,p,D.d,D.J,0,D.i),D.h,p,p,new C.u(v,p,t,u,B.cdQ,p,D.k),p,p,p,p,new C.O(w,w,w,w),p,p,p),p)
break
case 0:o=D.bg
break
default:o=p}return C.dE(new C.bd(new C.aB(0,1/0,n,1/0),C.aZ(o,p,p,p),p),p,D.E,p,D.cn,p,p,!1,D.C)},
$S:274}
A.d82.prototype={
$0(){return this.a.a16(B.ir)},
$S:0}
A.d7K.prototype={
$0(){var w=this.a
return w.HM(w.ghM())},
$S:0}
A.d7L.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gvk().Et(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.d7J(s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:4}
A.d7J.prototype={
$0(){return this.a.f=null},
$S:0}
A.d7M.prototype={
$0(){var w=this.a
w.ZH()
w.rW()},
$S:0}
A.d7N.prototype={
$0(){return this.a.a16(D.fi)},
$S:0}
A.d7O.prototype={
$3(d,e,f){var w=null,v=D.b.u(e.a).length===0,u=D.o.j(v?0.4:1)
return C.aR(!1,D.D,!0,w,C.au(!1,w,!0,B.dJs,D.au,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.d7I(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.au,w,w,D.O)},
$S:1125}
A.d7I.prototype={
$0(){var w=this.a
return w.agB(w.db.a.a)},
$S:0}
A.d7Q.prototype={
$2(d,e){return D.Q},
$S:12}
A.d7P.prototype={
$2(d,e){var w=null,v=G.fK.j(0.9),u=this.b
return C.aR(!1,D.D,!0,w,C.au(!1,w,!0,new C.B(D.eW,C.K(C.a([B.bq8,D.aQ,C.d(u[e],w,w,w,w,w,B.e_0,w,w,w)],x.p),D.j,w,D.d,D.J,0,w,w),w),D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,new A.d7H(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.ll(L.mQ),w,w,D.O)},
$S:63}
A.d7H.prototype={
$0(){return this.a.agB(this.b[this.c])},
$S:0}
A.d8G.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.oX()
w.l(new A.d8F(w,v))},
$S:0}
A.d8F.prototype={
$0(){return this.a.w=this.b.aLn()},
$S:0}
A.d8H.prototype={
$0(){C.v6()
this.a.xE()},
$S:0}
A.d8I.prototype={
$0(){H.oX()
var w=this.a
w.HM(w.ghM())},
$S:0}
A.ceK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aQ)
r=u.a.c?4:6
q=w[t]
p=u.gHL().x
p===$&&C.f()
o=new C.ao(999,999)
s.push(C.q(n,n,D.h,n,n,new C.u(D.o,n,n,new C.az(o,o,o,o),n,n,D.k),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.K(l,D.j,n,D.d,D.J,0,n,n)},
$S:221}
A.ctq.prototype={
$0(){return this.a.w=!0},
$S:0}
A.ctr.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.ctt.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aT(d.f,new A.cts(w))},
$S:1128}
A.cts.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cty.prototype={
$0(){C.ai(this.a,!1).aG(null)
return null},
$S:0}
A.ctz.prototype={
$1(d){return this.a.l(new A.ctx())},
$S:2}
A.ctx.prototype={
$0(){},
$S:0}
A.ctA.prototype={
$0(){C.v7()
var w=this.a
w.l(new A.ctw(w,this.b))
w.BW()},
$S:0}
A.ctw.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.ctB.prototype={
$1(d){var w=this.a
w.l(new A.ctv())
w.BW()},
$S:2}
A.ctv.prototype={
$0(){},
$S:0}
A.ctC.prototype={
$0(){C.v7()
var w=this.a
w.l(new A.ctu(w,this.b))
w.BW()},
$S:0}
A.ctu.prototype={
$0(){var w=this.b
this.a.gQm().scZ(0,w)
return w},
$S:0}
A.ctD.prototype={
$0(){var w,v,u
C.v6()
w=this.a
v=w.gBF()
u=D.b.u(w.gQm().a.a)
w=w.r
if(w.length===0)w=null
C.ai(this.b,!1).aG(new A.aAa(v,u,w))},
$S:0}
A.c7Y.prototype={
$1(d){return D.b.aR(D.m.n(d),2,"0")},
$S:31}
A.c7Z.prototype={
$0(){C.ai(this.a,!1).aG(null)
return null},
$S:0}
A.c80.prototype={
$2(d,e){return D.y},
$S:12}
A.c8_.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?S.e7:D.o.j(0.1),s=C.p(16),r=u?"Professor":"Voc\xea",q=new C.aQ(C.ic(v.c,0),0,!1)
return C.q(w,C.w(C.a([C.d((r+" \xb7 "+(D.b.aR(D.m.n(C.jS(q)),2,"0")+":"+D.b.aR(D.m.n(C.lK(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.e19,w,w,w),D.af,C.d(v.b,w,w,w,w,w,B.dYY,w,w,w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new C.u(t,w,w,s,w,w,D.k),w,w,w,w,D.eJ,w,w,w)},
$S:126}
A.c81.prototype={
$0(){var w=this.a
return w.NL(this.b,A.eyw(w.c),w.gaDk()+".pdf","application/pdf")},
$S:0}
A.c82.prototype={
$0(){var w=this.a
return w.NL(this.b,new Uint8Array(C.jb(D.e_.bL(A.dY0(w.c)))),w.gaDk()+".txt","text/plain")},
$S:0}
A.c83.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.oX()
w=2
return C.b(C.no(new C.m7(A.dY0(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.X(x.aU).f.ap(B.dL4)
return C.j(null,v)}})
return C.k($async$$0,v)},
$S:4}
A.dvf.prototype={
$5$acao$rotuloAcao(d,e,f,g,h){var w=C.I(x.N,x.X)
w.m(0,"id",d)
w.m(0,"component","Card")
w.m(0,"child",d+"Coluna")
w.m(0,"_titulo",e)
w.m(0,"_texto",f)
if(g!=null)w.m(0,"_acao",g)
if(h!=null)w.m(0,"_rotuloAcao",h)
return w},
$3(d,e,f){return this.$5$acao$rotuloAcao(d,e,f,null,null)},
$S:1130}
A.ciK.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.ciJ(w,d))},
$S:z+66}
A.ciJ.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cY(w,new A.ciH(v))
w.push(v)},
$S:0}
A.ciH.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.ciL.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.ciI(w,d))},
$S:2}
A.ciI.prototype={
$0(){return D.c.cY(this.a.r,new A.ciG(this.b))},
$S:0}
A.ciG.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.ciw.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.civ.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.ciz.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.ciA.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return A0.ne(C.a([C.dx(Ah.mF,w,w,w,new A.cix(d),w,w),C.cr(B.eh0,w,new A.ciy(d),w)],x.p),w,v,w,w,B.eh9)},
$S:z+68}
A.cix.prototype={
$0(){C.ai(this.a,!1).aG(!1)
return null},
$S:0}
A.ciy.prototype={
$0(){C.ai(this.a,!1).aG(!0)
return null},
$S:0}
A.ciB.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.ciC.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a3(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.ciD.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.ciE.prototype={
$0(){return this.a.y=!1},
$S:0}
A.ciF.prototype={
$0(){return C.hi(this.a)},
$S:0}
A.dp0.prototype={
$1(d){return C.tD(D.x,new A.a8c(this.a,this.b,null),0.92,null)},
$S:189}
A.dvJ.prototype={
$1(d){var w=new C.aQ(C.ic(d,0),0,!1)
return D.b.aR(D.m.n(C.jS(w)),2,"0")+":"+D.b.aR(D.m.n(C.lK(w)),2,"0")},
$S:31}
A.dvI.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.dws.prototype={
$1(d){return D.b.aR(D.m.n(d),2,"0")},
$S:31}
A.dwv.prototype={
$1(d){var w=new C.aQ(C.ic(d,0),0,!1),v=this.a
return C.n(v.$1(C.jS(w)))+":"+C.n(v.$1(C.lK(w)))},
$S:31}
A.dwt.prototype={
$1(d){var w=C.aa(d,"\\","\\\\")
w=C.aa(w,"(","\\(")
w=C.aa(w,")","\\)")
w=C.aa(w,"\xb7","-")
w=C.aa(w,"\u2014","-")
w=C.aa(w,"\u2013","-")
w=C.aa(w,"\u2026","...")
w=C.aa(w,"\u201c",'"')
w=C.aa(w,"\u201d",'"')
w=C.aa(w,"\u2018","'")
return C.aa(w,"\u2019","'")},
$S:7}
A.dwz.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){for(t=D.b.e_(w[u],C.W("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Y(r,0,e))
r=D.b.aK(r,e)}}m.push(r)}return m},
$S:500}
A.dwx.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.dww.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gal(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1701}
A.dwy.prototype={
$1(d){return this.a.push(D.fd.bL(d))},
$S:2}
A.dwu.prototype={
$1(d){return this.a.E(0,D.fd.bL(d))},
$S:2}
A.bcx.prototype={
$1(d){return d instanceof A.uh&&d.a!==!0},
$S:z+70}
A.bcy.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bcz.prototype={
$1(d){return d.c},
$S:z+72}
A.b0w.prototype={
$0(){var w=0,v=C.l(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.I(q,q)
o=t.a
if(o==null)o=t.b.VP(x.r)
q=t.b
q.VP(x.kL)
p.m(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gadK().A9(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.VR(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.m(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaQx()
if(r)p.m(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.dGn(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:456}
A.b4q.prototype={
$1(d){return d.aC()},
$S:z+73}
A.dwl.prototype={
$0(){var w=this.a
C.n(w)
return new A.Qf(w,!1,null)},
$S:z+74}
A.b6m.prototype={
$1(d){return d.aC()},
$S:z+76}
A.bar.prototype={
$0(){var w=this.a,v=new A.GA(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.c41(v,new A.baq(),x.r)
return v},
$S:z+77}
A.baq.prototype={
$1(d){return d.ZN()},
$S:z+78}
A.bld.prototype={
$0(){return new A.a1n(this.a.a.a)},
$S:z+79}
A.blc.prototype={
$1(d){var w,v=$.dBP.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bm(J.x(w,"token")))}},
$S:41}
A.ble.prototype={
$0(){return A.ebl(this.a)},
$S:z+80}
A.bai.prototype={
$1(d){var w=0,v=C.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.a9m(),$async$$1)
case 7:q=f
n=A.dHy(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a1(l)
if(n instanceof C.hA){p=n
u=A.dHy(p,null)
w=1
break}else{o=n
n=A.dHy(new C.hA("error",J.a7(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$1,v)},
$S:1134}
A.bgd.prototype={
$1(d){return"default"},
$S:7}
A.bnh.prototype={
$1(d){return d.Q},
$S:z+28}
A.bni.prototype={
$1(d){return d.ax},
$S:z+28}
A.bnj.prototype={
$0(){},
$S:0}
A.dyE.prototype={
$1(d){return A.dG9(A.dXN(d))},
$S:23}
A.dyF.prototype={
$1(d){return A.dG9(A.dFN(d))},
$S:23}
A.dyG.prototype={
$1(d){return"fallback"},
$S:23}
A.dt4.prototype={
$1(d){return C.eX(d)!=null&&C.eX(d+"T00:00:00Z")==null&&C.eX("0000-01-01T"+d)==null},
$S:1}
A.dt5.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cF(w,new A.dt3())},
$S:1}
A.dt3.prototype={
$1(d){var w=C.bg(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.dt6.prototype={
$1(d){var w
try{C.dD5(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.bha.prototype={
$1(d){if(C.ho(d))return d
return x.G.a(d)},
$S:1135}
A.bnm.prototype={
$2(d,e){return new C.aX(C.be(d),J.dp(x.j.a(e),x.N),x.cW)},
$S:1136}
A.bxQ.prototype={
$2(d,e){var w,v,u,t
if(C.ho(e)){C.be(d)
w=x.N
v=x.X
if(e)u=C.I(w,v)
else{t=x.z
u=C.a4(["not",C.I(t,t)],w,v)}return new C.aX(d,u,x.fE)}return new C.aX(C.be(d),x.G.a(e),x.fE)},
$S:1137}
A.bxJ.prototype={
$2(d,e){if(C.bm(J.x(d,"$id"))!=null)this.a.b.m(0,e.Ek(),d)},
$S:1138}
A.bxI.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bm(J.x(d,"$id"))!=null)return
w=J.R(d)
v=u.c
if(C.bm(w.h(d,"$anchor"))===v||C.bm(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.aj(w.gel(d));t.q();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.aj(d);t.q();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:501}
A.dou.prototype={
$1(d){A.dVR(d,this.a.a,this.b)},
$S:267}
A.dot.prototype={
$1(d){var w,v,u,t
for(w=J.aj(d),v=x.G,u=this.a;w.q();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:416}
A.bxL.prototype={
$1(d){return $.aXJ().$2(this.a,d)},
$S:17}
A.bxN.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bxO.prototype={
$1(d){return D.c.h1(B.adB,new A.bxM(d))},
$S:z+83}
A.bxM.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bxP.prototype={
$1(d){return d.c},
$S:z+84}
A.bxK.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bm(J.x(d,"$id"))!=null)return
w=J.R(d)
if(C.bm(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.aj(w.gel(d));u.q();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.aj(d);u.q();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:501}
A.bOj.prototype={
$1(d){return d.b===J.x(this.a,"error")},
$S:z+85}
A.bOk.prototype={
$1(d){return'["'+d+'"]'},
$S:7}
A.b8f.prototype={
$0(){var w=this.a
if($.n7!==w)A.eC3()
w.aMu()
$.n7=this.b
if(((w.e&=4294967294)&8)!==0)w.alc()
A.dsz()
return null},
$S:0}
A.bsM.prototype={
$0(){this.a.gapg()},
$S:11}
A.bsN.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.n7
$.n7=null
try{this.b.$1(v)}finally{$.n7=u}},
$S:11}
A.bsO.prototype={
$0(){this.a.gaoP()},
$S:11};(function aliases(){var w=A.lj.prototype
w.b0h=w.t
w=A.an4.prototype
w.b3o=w.p
w=A.and.prototype
w.b3v=w.p
w=A.aqx.prototype
w.aZD=w.aC
w=A.mU.prototype
w.AJ=w.aC})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"ez3","eod",86)
w(A,"dYL","dTJ",18)
w(A,"evP","ex4",18)
w(A,"evO","wk",88)
v(A.arA.prototype,"gc27","c28",67)
var o
u(o=A.aBP.prototype,"gbY6","bY7",7)
v(o,"gbED","bEE",22)
t(A.rI.prototype,"gaTf",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["KO","ra"],"hS<1,iN>(c?{subject:c})",0,0)
v(A.le.prototype,"gaOi","lN",96)
w(A,"ezl","epi",1)
w(A,"ezm","epj",1)
w(A,"dYK","aWV",5)
w(A,"dYJ","dlU",5)
w(A,"dYH","dlR",5)
w(A,"dYI","dlS",5)
w(A,"dYG","dES",5)
w(A,"ez1","eiW",91)
w(A,"eu3","dnL",19)
w(A,"euD","as5",19)
w(A,"dWK","enD",18)
w(A,"evX","dnQ",19)
w(A,"evV","epu",1)
w(A,"evW","epD",1)
w(A,"dXk","epv",1)
w(A,"evU","epp",1)
v(A.au7.prototype,"gbyX","byY",12)
v(o=A.a7Z.prototype,"gbFb","bFc",23)
v(o,"gbFd","bFe",24)
w(A,"ezB","dFE",30)
w(A,"eu4","dEu",94)
w(A,"dXO","err",95)
s(A,"eBV",4,null,["$4"],["et5"],2,0)
s(A,"euY",1,null,["$3","$1","$2"],["dAM",function(d){return A.dAM(d,!1,!0)},function(d,e){return A.dAM(d,e,!0)}],97,0)
r(A,"ez2","dw8",98)
q(o=A.akW.prototype,"gbCD","Q6",4)
q(o,"gb6G","b6H",8)
q(o,"gb8Q","b8R",8)
q(o,"gbkj","Bi",4)
q(o,"gbkm","Bj",4)
v(o,"gbDB","agB",24)
q(o,"gasP","Ft",4)
q(o,"gb79","asS",8)
v(o=A.ahg.prototype,"gb94","b95",64)
q(o,"gbn2","Bt",4)
t(o,"gbn4",0,0,null,["$2$instrucaoSistema$pedido"],["GN"],65,0,0)
p(A,"dYC","dqL",99)
w(A,"dpr","eqw",100)
w(A,"dVZ","eqp",101)
w(A,"esp","eqr",102)
w(A,"esq","eqs",103)
w(A,"esr","eqA",104)
w(A,"dWu","eyr",105)
w(A,"ess","eqo",106)
w(A,"dW_","eqy",107)
v(A.ass.prototype,"gc2b","c2c",113)
w(A,"exT","aVu",30)
w(A,"dYc","ebV",108)
w(A,"ewS","dFN",109)
w(A,"ewR","erI",9)
w(A,"ewT","dG9",9)
w(A,"ewU","dXN",9)
w(A,"ewV","exc",9)
r(A,"qR","enX",0)
r(A,"lV","emG",0)
r(A,"k1","emy",0)
r(A,"SC","emB",0)
r(A,"dGS","emC",0)
r(A,"eyC","emL",0)
r(A,"eyD","emQ",0)
r(A,"dwG","emS",0)
r(A,"dwH","en_",0)
r(A,"dYt","enJ",0)
r(A,"eyE","enK",0)
r(A,"eyF","enL",0)
r(A,"aX3","eo9",0)
r(A,"dYs","ene",0)
r(A,"dGT","eos",0)
r(A,"eyH","eov",0)
r(A,"dYu","eoW",0)
r(A,"eyG","eom",0)
r(A,"eyI","epI",0)
r(A,"dGR","emz",0)
r(A,"eyJ","epZ",0)
r(A,"eyK","eq_",0)
r(A,"eyL","eq7",0)
r(A,"eyN","eqb",0)
r(A,"eyO","eqC",0)
r(A,"dYv","eqL",0)
r(A,"eyM","eq8",0)
r(A,"dYw","er8",0)
r(A,"eyP","ero",0)
r(A,"eyQ","erq",0)
w(A,"eyR","exr",7)
w(A,"evE","epF",7)
w(A,"evD","epk",7)
q(A.asP.prototype,"gec","p",8)
s(A,"eto",4,null,["$4"],["et0"],2,0)
s(A,"etu",4,null,["$4"],["et1"],2,0)
s(A,"eu0",4,null,["$4"],["et2"],2,0)
s(A,"euW",4,null,["$4"],["et3"],2,0)
s(A,"eBa",4,null,["$4"],["et4"],2,0)
r(A,"eAZ","aXj",112)
p(A,"ev6","ds2",75)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.P,[A.mq,A.bfW,A.bfV,A.a3t,A.Tm,A.dh9,A.cqf,A.bkY,A.boF,A.bs9,A.bDg,A.Or,A.Gc,A.aXR,A.aY_,A.a9I,A.aFy,A.lg,A.kM,A.hS,A.aIg,A.bYp,A.b57,A.MZ,A.b3j,A.arA,A.oP,A.bxc,A.aBP,A.b5N,A.lZ,A.FK,A.SQ,A.a2C,A.a2v,A.a2w,A.bwh,A.aps,A.aXZ,A.aBQ,A.ST,A.rI,A.hZ,A.b9v,A.aPj,A.kK,A.hD,A.qG,A.le,A.u5,A.b3Z,A.ayE,A.fy,A.iR,A.X5,A.a9d,A.ciT,A.ctE,A.Qj,A.bOn,A.x4,A.awa,A.b3S,A.iO,A.bVS,A.kO,A.aKy,A.a_o,A.bPF,A.ccO,A.ZD,A.acK,A.kb,A.nn,A.au7,A.agV,A.a7Z,A.lj,A.b9j,A.bwY,A.tp,A.C6,A.QN,A.cqs,A.Zl,A.Wm,A.apq,A.OZ,A.oS,A.r3,A.aAa,A.V5,A.a8S,A.bO4,A.LT,A.byQ,A.Va,A.N5,A.beb,A.Zk,A.bO_,A.OI,A.ara,A.TR,A.NN,A.aqx,A.dDj,A.c9j,A.b0v,A.bfb,A.wO,A.mU,A.ass,A.ats,A.ave,A.aCM,A.aAy,A.ayp,A.aAx,A.att,A.bCS,A.aYx,A.aZ_,A.bah,A.a6H,A.Uh,A.atv,A.bP4,A.asa,A.W5,A.bnf,A.awA,A.bng,A.bDP,A.azG,A.bxF,A.bxG,A.bxH,A.ace,A.m0,A.rP,A.OY,A.aFA,A.aHo,A.aAK,A.b0J,A.avM,A.bmL,A.qh,A.ajq])
u(C.cG,[A.bR3,A.b2L,A.aXS,A.djF,A.bvY,A.dqj,A.dqh,A.dqb,A.dqc,A.dqd,A.dqe,A.dqf,A.dq3,A.dq1,A.dq2,A.dq4,A.b2U,A.b2Y,A.b31,A.b32,A.b3W,A.b3X,A.b5T,A.b5U,A.dnc,A.dsX,A.drC,A.drD,A.bkB,A.bkN,A.bkH,A.bkP,A.bkS,A.b5x,A.b5h,A.b5i,A.b5w,A.b5u,A.b5r,A.bcT,A.bcN,A.dnR,A.dnS,A.bn2,A.bmZ,A.drF,A.dsn,A.c2P,A.djw,A.d80,A.d8x,A.d83,A.d7Q,A.d7P,A.ceK,A.c80,A.c8_,A.dwz,A.bnm,A.bxQ,A.bxJ])
u(C.bV,[A.bR4,A.bR5,A.b9f,A.aXT,A.aXU,A.dpT,A.dx5,A.djG,A.djE,A.drA,A.drB,A.bwg,A.bvV,A.bvW,A.bvS,A.bvX,A.doc,A.dkC,A.drJ,A.dt1,A.dt0,A.dqi,A.dqg,A.dq6,A.dq7,A.dq8,A.dq9,A.dqa,A.dx6,A.dkT,A.dob,A.dt_,A.dsZ,A.dq5,A.b2T,A.b2W,A.b2Q,A.b2R,A.b30,A.b3_,A.b2Z,A.b2S,A.b2V,A.bch,A.b3Y,A.bFf,A.bFg,A.b5P,A.b5R,A.b5S,A.b5O,A.dnd,A.dkg,A.dl8,A.bFh,A.dkH,A.b9w,A.aY1,A.aXV,A.aXY,A.aXW,A.bui,A.bOo,A.bkU,A.bkK,A.bkI,A.bkQ,A.bkT,A.bkD,A.bkC,A.bky,A.bkz,A.bkA,A.bkO,A.bkF,A.b3T,A.b5J,A.b5e,A.b5f,A.b5g,A.b5H,A.b5I,A.b5a,A.b5b,A.b5d,A.b5j,A.b5l,A.b5s,A.b5t,A.b5v,A.b5m,A.b5o,A.b5p,A.b5q,A.b5L,A.b5k,A.dko,A.dkp,A.dsc,A.dsd,A.b2N,A.b2O,A.b2M,A.bd6,A.bcV,A.bcG,A.bcH,A.bcI,A.bcQ,A.bcJ,A.bcK,A.bcE,A.bcF,A.bcL,A.bcR,A.bcM,A.bcO,A.bcX,A.bcY,A.bcZ,A.bd_,A.bd0,A.bd1,A.bcW,A.bd2,A.bd3,A.bd4,A.bd5,A.bcC,A.bcB,A.dm3,A.bn6,A.bn7,A.bn5,A.bmX,A.bmM,A.bmO,A.bmR,A.bn_,A.bn1,A.bn0,A.bmY,A.dkL,A.dnV,A.doo,A.bx1,A.bx6,A.bx4,A.bwZ,A.bx_,A.bx0,A.dx0,A.drG,A.drH,A.doi,A.dk4,A.drI,A.boM,A.boO,A.boR,A.boN,A.boS,A.bPw,A.c2O,A.c2Q,A.c2R,A.dy3,A.dy4,A.dmY,A.dmZ,A.dn_,A.dlV,A.dkM,A.dqu,A.dqt,A.dqs,A.cev,A.ceu,A.bUq,A.duO,A.bCf,A.d8Z,A.d8z,A.d8A,A.d8C,A.d88,A.d8a,A.d7x,A.d7w,A.d8i,A.d7y,A.d8p,A.d8q,A.d8o,A.d8g,A.d7D,A.d7u,A.d7F,A.d8Y,A.d8X,A.d8J,A.d8N,A.d8e,A.d8c,A.d8d,A.d8b,A.d8f,A.d8R,A.d8S,A.d7O,A.ctt,A.cts,A.ctz,A.ctB,A.c7Y,A.dvf,A.ciK,A.ciH,A.ciL,A.ciG,A.ciA,A.dp0,A.dvJ,A.dvI,A.dws,A.dwv,A.dwt,A.dww,A.dwy,A.dwu,A.bcx,A.bcy,A.bcz,A.b4q,A.b6m,A.baq,A.blc,A.bai,A.bgd,A.bnh,A.bni,A.dyE,A.dyF,A.dyG,A.dt4,A.dt5,A.dt3,A.dt6,A.bha,A.bxI,A.dou,A.dot,A.bxL,A.bxN,A.bxO,A.bxM,A.bxP,A.bxK,A.bOj,A.bOk])
u(C.cg,[A.bR6,A.cqh,A.cqg,A.cqi,A.boH,A.boG,A.bwe,A.bwf,A.bvT,A.bvU,A.bw9,A.bwa,A.bwb,A.bwc,A.bw4,A.bw5,A.bw6,A.bw7,A.bw2,A.bw3,A.bw8,A.bwd,A.bvZ,A.bw_,A.bw0,A.bw1,A.dt2,A.b5V,A.b5W,A.bFi,A.bFj,A.bFk,A.dlT,A.bkX,A.bkW,A.bkV,A.bkE,A.bkM,A.bkL,A.bkG,A.bkR,A.bkx,A.bkw,A.b5K,A.b5B,A.b5C,A.b5D,A.b5E,A.b5A,A.b5z,A.b5y,A.b5G,A.b5F,A.b5c,A.b59,A.b58,A.b5M,A.b5n,A.bcD,A.bcP,A.bcS,A.bcU,A.bmQ,A.bmP,A.bn8,A.bn4,A.bn9,A.bmT,A.bmU,A.bmV,A.bmW,A.bmS,A.bn3,A.bmN,A.bx3,A.bx2,A.bx5,A.boQ,A.dnU,A.dnT,A.bUr,A.bCe,A.bCg,A.b63,A.d8E,A.d81,A.d8B,A.d8y,A.d7r,A.d89,A.d8w,A.d8v,A.d8u,A.d7v,A.d8h,A.d84,A.d7G,A.d86,A.d87,A.d7z,A.d7A,A.d7B,A.d7C,A.d8U,A.d8V,A.d85,A.d8D,A.d8l,A.d8m,A.d8n,A.d8j,A.d8k,A.d8r,A.d8s,A.d8t,A.d7E,A.d7s,A.d7t,A.d8W,A.d8K,A.d8L,A.d8M,A.d8O,A.d8Q,A.d8T,A.d8P,A.d7U,A.d7V,A.d7W,A.d7X,A.d7T,A.d7Y,A.d7Z,A.d7R,A.d7S,A.d8_,A.d82,A.d7K,A.d7L,A.d7J,A.d7M,A.d7N,A.d7I,A.d7H,A.d8G,A.d8F,A.d8H,A.d8I,A.ctq,A.ctr,A.cty,A.ctx,A.ctA,A.ctw,A.ctv,A.ctC,A.ctu,A.ctD,A.c7Z,A.c81,A.c82,A.c83,A.ciJ,A.ciI,A.ciw,A.civ,A.ciz,A.cix,A.ciy,A.ciB,A.ciC,A.ciD,A.ciE,A.ciF,A.dwx,A.b0w,A.dwl,A.bar,A.bld,A.ble,A.bnj,A.b8f,A.bsM,A.bsN,A.bsO])
u(A.bfW,[A.b6s,A.b9u])
t(A.b6r,A.bfV)
t(A.b6t,A.boF)
t(A.b6u,A.bs9)
t(A.Df,A.bDg)
u(A.Df,[A.Es,A.a2s])
t(A.HM,A.Or)
t(A.iN,A.lg)
u(A.iN,[A.aqC,A.a_E])
u(C.eQ,[A.wu,A.apI,A.ua,A.jN,A.SY,A.Ou,A.W4,A.BR,A.ab5,A.Qi,A.G5,A.x_,A.N6,A.lf,A.Gh,A.NI,A.arw,A.W7,A.bFX,A.xs,A.o7,A.h0])
u(A.lZ,[A.oQ,A.AT,A.JO,A.zn,A.z5,A.Lo])
u(A.bwh,[A.UI,A.azk])
u(A.hD,[A.lx,A.SO,A.lY,A.SS,A.a2r,A.yP,A.oD])
t(A.FJ,A.yP)
u(A.lx,[A.SR,A.a2u])
u(A.u5,[A.vJ,A.vk,A.CK])
u(A.iR,[A.wT,A.pK,A.tG,A.vn,A.pH,A.wN,A.uL,A.u7])
u(A.Qj,[A.aCY,A.aCZ])
u(A.x4,[A.Ub,A.Zi,A.Zj,A.Um,A.Tx,A.a2B])
t(A.aPk,A.FJ)
t(A.ZB,A.lj)
u(C.X,[A.a2x,A.af4,A.NT,A.adP,A.Jr,A.a0m,A.a09,A.RL,A.a8c])
u(C.a6,[A.aTH,A.aTW,A.aU7,A.aTN,A.aUR,A.and,A.an4,A.aPK,A.ahg])
t(A.aDu,A.aTH)
u(C.a2,[A.aP7,A.a_z])
t(A.aIh,A.aTW)
u(C.cH,[A.TO,A.a5B,A.ab8])
t(A.a7X,C.F)
t(A.jy,A.kM)
t(A.aL6,A.aU7)
t(A.aFx,A.aTN)
t(A.akW,A.aUR)
t(A.ad0,C.kr)
t(A.aML,A.and)
t(A.aLg,A.an4)
t(A.bcA,A.aqx)
t(A.b0t,A.b0v)
t(A.dBj,A.b0t)
u(A.mU,[A.Qf,A.uh,A.av6,A.au2,A.atk,A.at9,A.arv])
u(C.atC,[A.atr,A.GA])
t(A.aYC,A.aYx)
t(A.aZ0,A.aZ_)
t(A.a1n,A.bah)
t(A.NK,C.atw)
t(A.clQ,C.Y_)
t(A.bP5,A.bP4)
t(A.Hm,C.vm)
t(A.adT,A.aFA)
t(A.a4m,A.adT)
t(A.asP,A.aHo)
t(A.aAL,A.aAK)
t(A.Ds,A.ajq)
w(A.aTH,A.OZ)
w(A.aTW,A.OZ)
w(A.aTN,A.OZ)
w(A.aU7,A.OZ)
v(A.an4,C.em)
v(A.and,C.em)
w(A.aUR,C.fM)
w(A.aFA,A.avM)
w(A.adT,A.qh)
w(A.aHo,A.avM)
w(A.ajq,A.qh)})()
C.bH(b.typeUniverse,JSON.parse('{"dJU":{"eV":["dJU"]},"mq":{"eV":["dJU"]},"Es":{"Df":[],"Or":[]},"HM":{"Or":[]},"a2s":{"Df":[]},"aqC":{"iN":[],"lg":[]},"iN":{"lg":[]},"dKZ":{"bDT":[]},"z5":{"lZ":[]},"oQ":{"lZ":[]},"AT":{"lZ":[]},"JO":{"lZ":[]},"zn":{"lZ":[]},"Lo":{"lZ":[]},"hD":{"br":[]},"lx":{"hD":[],"br":[]},"lY":{"hD":[],"br":[]},"SO":{"hD":[],"br":[]},"SS":{"hD":[],"br":[]},"a2r":{"hD":[],"br":[]},"yP":{"hD":[],"br":[]},"FJ":{"hD":[],"br":[]},"oD":{"hD":[],"br":[]},"SR":{"lx":[],"hD":[],"br":[]},"a2u":{"lx":[],"hD":[],"br":[]},"qG":{"bDT":[]},"jN":{"eV":["jN"]},"vJ":{"u5":[]},"vk":{"u5":[]},"CK":{"u5":[]},"wT":{"iR":[]},"pK":{"iR":[]},"tG":{"iR":[]},"vn":{"iR":[]},"pH":{"iR":[]},"wN":{"iR":[]},"uL":{"iR":[]},"u7":{"iR":[]},"a9d":{"br":[]},"aCY":{"Qj":[]},"aCZ":{"Qj":[]},"Ub":{"x4":[]},"Zi":{"x4":[]},"Zj":{"x4":[]},"Um":{"x4":[]},"Tx":{"x4":[]},"a2B":{"x4":[]},"a_E":{"iN":[],"lg":[]},"iO":{"mG":["1"]},"dRz":{"bDT":[]},"a_o":{"br":[]},"a2x":{"X":[],"m":[]},"aDu":{"a6":["a2x"]},"aP7":{"a2":[],"m":[]},"af4":{"X":[],"m":[]},"aIh":{"a6":["af4"]},"TO":{"cH":[],"cK":[],"m":[]},"jy":{"kM":[]},"a7X":{"F":["c"],"vm":[],"ch":[],"F.T":"c"},"a5B":{"cH":[],"cK":[],"m":[]},"NT":{"X":[],"m":[]},"adP":{"X":[],"m":[]},"aL6":{"a6":["NT"]},"aFx":{"a6":["adP"]},"ab8":{"cH":[],"cK":[],"m":[]},"oS":{"eV":["oS"]},"a0m":{"X":[],"m":[]},"a09":{"X":[],"m":[]},"RL":{"X":[],"m":[]},"a_z":{"a2":[],"m":[]},"Jr":{"X":[],"m":[]},"akW":{"a6":["Jr"],"fM":[]},"ad0":{"b3":[]},"aML":{"a6":["a0m"]},"aLg":{"a6":["a09"]},"aPK":{"a6":["RL"]},"a8c":{"X":[],"m":[]},"ahg":{"a6":["a8c"]},"Qf":{"mU":[]},"uh":{"mU":[]},"av6":{"mU":[]},"au2":{"mU":[]},"atk":{"mU":[]},"at9":{"mU":[]},"arv":{"mU":[]},"ats":{"br":[]},"ave":{"br":[]},"aCM":{"br":[]},"aAy":{"br":[]},"ayp":{"br":[]},"aAx":{"br":[]},"att":{"br":[]},"Hm":{"vm":[],"ch":[]},"ee8":{"br":[]},"azG":{"br":[]},"OY":{"br":[]},"a4m":{"qh":["1"]},"Ds":{"qh":["1"]},"e4L":{"cH":[],"cK":[],"m":[]}}'))
C.alG(b.typeUniverse,JSON.parse('{"dKZ":1,"lj":1,"ZB":1,"OZ":1,"adT":1,"aAK":1,"aAL":1,"ajq":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.H
return{mr:w("@<c>"),v:w("kK"),p6:w("FK"),bI:w("e4L"),e:w("jN"),aj:w("aps"),i:w("lZ"),ks:w("fx<S>"),q:w("lz<P?>"),o:w("kb"),m4:w("z5"),ho:w("LT"),a4:w("Gc"),e_:w("hS<kM,lg>"),gx:w("nn"),nB:w("TO"),hm:w("TR"),T:w("fy"),mc:w("kM"),bL:w("jy"),fQ:w("oP"),jn:w("mG<jy>"),ht:w("tp"),m:w("a_<c,c>"),jk:w("a_<c,A>"),g8:w("a_<c,U<c,c>>"),J:w("a_<c,P?>"),M:w("c9<c>"),dB:w("r3"),j6:w("Uh"),aV:w("dKZ<P?>"),fY:w("asa"),aK:w("le<a2v>"),bo:w("le<a2w>"),du:w("le<ST>"),iT:w("le<oP>"),cj:w("le<c>"),oO:w("le<U<c,P?>?>"),at:w("kt"),oP:w("a5B"),r:w("GA"),kL:w("eEs"),lW:w("ku"),gY:w("rf"),h:w("iN"),e7:w("a9<L<P?>>"),dj:w("a9<U<c,c>>"),_:w("a9<@>"),c4:w("a9<U<c,@>?>"),B:w("a9<~>"),hC:w("a9<~>([dzu?])"),io:w("V5"),kh:w("Va"),fg:w("M<@>"),w:w("r<kK>"),mu:w("r<jN>"),mz:w("r<lx>"),k:w("r<lZ>"),kb:w("r<m0>"),ds:w("r<dzL>"),V:w("r<bx>"),fo:w("r<z5>"),ko:w("r<LT>"),fO:w("r<Gc>"),Q:w("r<hS<kM,lg>>"),k1:w("r<hS<jy,iN>>"),I:w("r<fy>"),Z:w("r<C>"),f9:w("r<jy>"),jO:w("r<mG<jy>>"),od:w("r<wO>"),kC:w("r<r3>"),l2:w("r<UI>"),oW:w("r<kt>"),hL:w("r<iN>"),iw:w("r<a9<~>>"),L:w("r<x4>"),kG:w("r<aP>"),jf:w("r<o7>"),iK:w("r<L<lZ>>"),dX:w("r<L<fy>>"),l0:w("r<L<c>>"),fC:w("r<L<t>>"),ic:w("r<U<c,P>>"),hq:w("r<U<c,c>>"),bV:w("r<U<c,@>>"),d:w("r<U<c,P?>>"),hd:w("r<U<P?,P?>>"),ce:w("r<mU>"),eh:w("r<f0>"),ei:w("r<Or>"),j4:w("r<qh<P?>>"),oc:w("r<+json,operations(U<c,P?>,L<x4>)>"),m_:w("r<+(c,c)>"),c7:w("r<+(t,oP)>"),iR:w("r<+depth,value(t,P?)>"),oh:w("r<+(P?,A)>"),is:w("r<+(t?,oP)>"),eF:w("r<+id,index,refs,total(c,t,L<C6>,t)>"),nY:w("r<+childIndex,expandedSize,height,id(t,t,t,c)>"),mg:w("r<+(mG<kM>?,+(c,t?,c?),c,c)>"),n6:w("r<iR>"),fF:w("r<Df>"),mG:w("r<eGH>"),s:w("r<c>"),gJ:w("r<rI<jy>>"),mH:w("r<bl>"),j1:w("r<hZ>"),p:w("r<m>"),gr:w("r<po>"),ow:w("r<qG<a2v>>"),ec:w("r<qG<a2w>>"),il:w("r<qG<ST>>"),mD:w("r<qG<oP>>"),eE:w("r<qG<c>>"),dz:w("r<qG<U<c,P?>?>>"),l4:w("r<aFy>"),lL:w("r<dRz>"),n:w("r<S>"),t:w("r<t>"),o0:w("r<a9<~>?>"),c:w("r<P?>"),kc:w("r<hZ?>"),u:w("r<~()>"),kz:w("q_<kM,aIg>"),gq:w("q_<iN,U<c,P?>>"),h1:w("o7"),lj:w("L<lZ>"),ew:w("L<Gc>"),l_:w("L<U<c,c>>"),j7:w("L<U<P?,P?>>"),bF:w("L<c>"),j:w("L<@>"),W:w("L<P?>"),b7:w("zT"),d7:w("aX<@,@>"),cW:w("aX<c,L<c>>"),fE:w("aX<c,U<c,P?>>"),eB:w("aX<c,P?>"),kF:w("aX<@,P?>"),au:w("U<c,tp>"),lK:w("U<c,P>"),pk:w("U<c,u5>"),R:w("U<c,c>"),P:w("U<c,@>"),dV:w("U<c,t>"),f:w("U<@,@>"),co:w("U<c,+allowedChildren,allowedParents(L<c>?,L<c>?)>"),G:w("U<c,P?>"),gd:w("U<c,+catalog,metadata,position,properties,type(c?,U<c,P?>?,t,U<c,@>,c)?>"),F:w("U<P?,P?>"),ca:w("f_<c,c>"),hV:w("a8<jN,c>"),gQ:w("a8<c,c>"),bl:w("a8<mG<jy>,+(t,A)>"),l:w("d7"),D:w("NN"),iV:w("bL"),K:w("P"),j9:w("mU"),a:w("qh<@>"),kr:w("qh<P?>"),lQ:w("+closure,raw(a9<~>([dzu?]),P?)"),hN:w("+(c,U<c,P?>)"),ot:w("+(c,c)"),d6:w("+(c,kA)"),oo:w("+logado,premium(A,A?)"),i2:w("+pending,value(A,P?)"),eq:w("+(t,oP)"),dx:w("+allowedChildren,allowedParents(L<c>?,L<c>?)"),gA:w("+(c,jN,A)"),U:w("+(mG<kM>?,+(c,t?,c?),c,c)"),lH:w("u5"),iW:w("iR"),j5:w("azk"),dR:w("Df"),av:w("e4<jN>"),hF:w("e4<c>"),mO:w("ry"),ev:w("OI"),lP:w("aAa"),C:w("cf<c>"),N:w("c"),it:w("bDT"),lY:w("ab8"),ff:w("uh"),in:w("yf"),eR:w("b2<v>"),bA:w("b2<S>"),Y:w("lp<U<c,P?>>"),fk:w("lp<P?>"),bj:w("lO<c,P?>"),cq:w("lO<@,P?>"),jJ:w("rN"),j2:w("Zk"),O:w("F<c>"),iO:w("f9<en>"),op:w("Qj"),he:w("AW<qh<P?>>"),cG:w("AW<Ds<P?>>"),cF:w("Y<c>"),mB:w("e_<N5>"),jB:w("e_<uh>"),bm:w("e_<Es>"),dI:w("ZD"),og:w("eM<c?>"),kH:w("dRz"),ny:w("aS<P?>"),bX:w("w1<P>"),gF:w("ut<P>"),b0:w("ut<rI<kM>>"),eu:w("eIe"),aU:w("f5"),gN:w("iW<C6>"),E:w("iW<c>"),nR:w("px<qh<P?>>"),oZ:w("px<Ds<P?>>"),y:w("A"),z:w("@"),S:w("t"),mi:w("TO?"),a7:w("mG<jy>?"),mw:w("tp?"),dN:w("N5?"),g:w("L<@>?"),A:w("L<P?>?"),dZ:w("U<c,@>?"),eO:w("U<@,@>?"),b:w("U<c,P?>?"),X:w("P?"),jZ:w("P?(U<c,@>,kO)"),c1:w("+catalog,metadata,position,properties,type(c?,U<c,P?>?,t,U<c,@>,c)?"),l7:w("ee8?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.t7=new A.jN("v0.9",0,9,0,0,"v0_9")
B.bQ=new A.jN("1.0",1,0,0,2,"v1_0")
B.t8=new A.wu(0,"string")
B.AF=new A.wu(2,"boolean")
B.pK=new A.wu(5,"validationResult")
B.U_=new A.wu(6,"any")
B.nX=new A.wu(7,"void_")
B.Ub=new A.apI("agentOnly",1,"agentOnly")
B.Uc=new A.apI("rendererOnly",0,"rendererOnly")
B.azj=new C.fx(0.15,x.ks)
B.azk=new C.fx(0.45,x.ks)
B.lA=new A.BR(0,"dynamic")
B.Uv=new A.BR(1,"action")
B.aDT=new A.BR(2,"structural")
B.ti=new A.BR(3,"checkable")
B.wE=new A.BR(4,"static")
B.AM=new A.BR(5,"object")
B.aDU=new A.BR(6,"array")
B.aDZ=new A.G5("BLOCKLIST",2,"blocklist")
B.aE_=new A.G5("IMAGE_SAFETY",4,"imageSafety")
B.aE0=new A.G5("OTHER",5,"other")
B.aE1=new A.G5("SAFETY",1,"safety")
B.Uy=new A.G5("UNKNOWN",0,"unknown")
B.aE2=new A.G5("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aFP=new C.aB(0,1/0,0,128)
B.aFW=new C.aB(16,1/0,0,1/0)
B.aG6=new C.aB(150,320,0,1/0)
B.aG9=new C.aB(0,270,0,1/0)
B.aGh=new C.aB(0,1/0,0,144)
B.aFf=new C.bi(L.mQ,D.z,D.z,D.z)
B.aGD=new C.u(Y.oe,null,B.aFf,A2.i3,null,null,D.k)
B.aFm=new C.bi(D.z,L.mQ,D.z,D.z)
B.aHN=new C.u(AO.XE,null,B.aFm,null,null,null,D.k)
B.ffU=new A.SY(0,"caret")
B.aK8=new A.pH()
B.ffV=new A.SY(1,"dollar")
B.aK9=new A.pH()
B.ffX=new A.SY(3,"nonWordBoundary")
B.aKb=new A.pH()
B.ffW=new A.SY(2,"wordBoundary")
B.aKa=new A.pH()
B.aKe=new A.aYC()
B.aKg=new A.aZ0()
B.d50={text:0,label:1}
B.dGT=new C.c9(B.d50,2,x.M)
B.Vl=new A.b6s()
B.aKx=new A.wT()
B.fgG=new C.c9(E.ak4,1,x.M)
B.fg0=new A.b9u()
B.J4=new C.a6F()
B.aLm=new A.aAL()
B.VB=new A.vJ()
B.aLF=new A.bP5()
B.aLM=new A.bYp()
B.wQ=new A.clQ()
B.aMH=new C.Ga(null,D.w,null,null,null,A_.bp,null)
B.aOP=new C.fE(0,L.mQ)
B.aPe=new A.arw("PYTHON",1,"python")
B.Wg=new A.arw("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aPl=new A.fy(55296,57343)
B.od=new C.C(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.aVF=new C.h3(A4.xm,!0,null,null)
B.aV0=new C.C(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.aVJ=new C.h3(B.aV0,!0,null,null)
B.aXN=new A.Gh("AUDIO",4,"audio")
B.aXO=new A.Gh("DOCUMENT",5,"document")
B.aXP=new A.Gh("IMAGE",2,"image")
B.Yi=new A.Gh("MODALITY_UNSPECIFIED",0,"unspecified")
B.aXQ=new A.Gh("TEXT",1,"text")
B.aXR=new A.Gh("VIDEO",3,"video")
B.cf4=w([Y.oe,G.fK,D.B],x.Z)
B.bVz=new C.b1(D.aW,D.b8,D.T,B.cf4,null,null)
B.aHh=new C.u(null,null,null,null,null,B.bVz,D.k)
B.aYS=new C.cM(B.aHh,D.aS,null,null)
B.c42=w([Aa.xd,D.xx,D.pY],x.Z)
B.bVR=new C.b1(D.aW,D.b8,D.T,B.c42,null,null)
B.aHI=new C.u(null,null,null,null,null,B.bVR,D.k)
B.aZc=new C.cM(B.aHI,D.aS,null,null)
B.YB=new C.hu(1,null,null,null,D.jR,null)
B.b_a=new C.hu(25,null,null,null,G.fK,null)
B.Wt=new C.C(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.YC=new C.hu(21,null,null,null,B.Wt,null)
B.YD=new C.hu(25,null,null,null,B.Wt,null)
B.b09=new C.b6(8e5)
B.b1r=new C.O(14,4,14,4)
B.b1s=new C.O(14,6,6,6)
B.b1Q=new C.O(16,14,16,24)
B.egZ=new C.D("Cards do Professor",null,AF.dK,null,null,null,null,null,null,null,null)
B.b4R=new C.aN(1,D.P,B.egZ,null)
B.atz=new C.o(!0,D.c9,null,null,null,null,12,D.a_,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.egA=new C.D("1. ESCOLHA A LEI",null,B.atz,null,null,null,null,null,null,null,null)
B.b4S=new C.aN(1,D.P,B.egA,null)
B.e7o=new C.D("Me Explique de Leis",null,A7.Hm,null,null,null,D.v,null,1,null,null)
B.edH=new C.D("Selecione a lei e o artigo para ouvir o professor explicar",null,A8.jb,null,null,null,D.v,null,2,null,null)
B.ctU=w([B.e7o,B.edH],x.p)
B.aWA=new C.e8(D.C,D.d,D.e,D.n,null,D.i,null,0,B.ctU,null)
B.b5o=new C.aN(1,D.P,B.aWA,null)
B.efX=new C.D("Professor",null,A7.Hm,null,null,null,null,null,null,null,null)
B.b5L=new C.aN(1,D.P,B.efX,null)
B.b6O=new A.lf("BLOCKLIST",6,"blocklist")
B.b6P=new A.lf("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.b6Q=new A.lf("IMAGE_OTHER",11,"imageOther")
B.b6R=new A.lf("IMAGE_SAFETY",9,"imageSafety")
B.b6S=new A.lf("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.b6T=new A.lf("LANGUAGE",14,"language")
B.b6U=new A.lf("MAX_TOKENS",2,"maxTokens")
B.b6V=new A.lf("NO_IMAGE",12,"noImage")
B.b6W=new A.lf("OTHER",19,"other")
B.a05=new A.lf("RECITATION",4,"recitation")
B.a06=new A.lf("SAFETY",3,"safety")
B.b6X=new A.lf("SPII",8,"spii")
B.b6Y=new A.lf("STOP",1,"stop")
B.b6Z=new A.lf("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.Mm=new A.lf("UNKNOWN",0,"unknown")
B.b7_=new A.lf("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.b70=new A.lf("MALFORMED_RESPONSE",18,"malformedResponse")
B.b71=new A.lf("IMAGE_RECITATION",13,"imageRecitation")
B.b72=new A.lf("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.b73=new A.lf("PROHIBITED_CONTENT",7,"prohibitedContent")
B.dPj=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,16,D.F,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8g=new C.D("Professor",null,B.dPj,null,null,null,D.v,null,1,null,null)
B.b7t=new C.bQ(1,D.am,B.e8g,null)
B.a0c=new C.ku("Too many percent/permill",null,null)
B.bjS=new A.x_("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a0m=new A.x_("UNKNOWN",0,"unknown")
B.bjT=new A.x_("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bjU=new A.x_("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bjV=new A.x_("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bjW=new A.x_("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bjX=new A.x_("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bjY=new A.x_("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bjZ=new A.x_("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bk_=new A.N6("HIGH",4,"high")
B.bk0=new A.N6("LOW",2,"low")
B.bk1=new A.N6("MEDIUM",3,"medium")
B.bk2=new A.N6("NEGLIGIBLE",1,"negligible")
B.a0n=new A.N6("UNKNOWN",0,"unknown")
B.bkt=new C.ag(58005,"MaterialIcons",!1)
B.blx=new C.ag(61569,"MaterialIcons",!1)
B.blR=new C.ag(61898,"MaterialIcons",!1)
B.Dg=new C.ag(62107,"MaterialIcons",!1)
B.bol=new C.a3(Aq.du,12,D.f,null,null,null)
B.boy=new C.a3(D.kR,12,D.o,null,null,null)
B.boE=new C.a3(R.CZ,14,D.f,null,null,null)
B.bpy=new C.a3(D.b6,16,D.o,null,null,null)
B.bpY=new C.a3(D.c7,12,null,null,null,null)
B.bq6=new C.a3(R.a0O,18,null,null,null,null)
B.bq8=new C.a3(D.fc,12,D.o,null,null,null)
B.bqA=new C.a3(D.c7,16,D.o,null,null,null)
B.bqG=new C.a3(AE.il,24,D.o,null,null,null)
B.bqH=new C.a3(D.dw,null,D.o,null,null,null)
B.brO=new C.a3(B.Dg,32,D.bs,null,null,null)
B.btc=new C.a3(D.cK,null,D.o,null,null,null)
B.btm=new C.a3(B.Dg,24,D.o,null,null,null)
B.btV=new C.a3(D.cN,18,B.od,null,null,null)
B.bud=new C.a3(D.bX,20,null,null,null,null)
B.bup=new C.a3(D.fN,null,null,null,null,null)
B.buL=new C.a3(AB.qI,20,null,null,null,null)
B.buX=new C.a3(D.b6,14,D.o,null,null,null)
B.dPD=new C.o(!0,B.od,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bw6=new C.fT(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.dPD,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.iL,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.mL,null,null,D.mL,D.mL,!0,null,null,null,null,null)
B.bwf=new C.fT(null,null,null,"Tema dos cards",A8.hY,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.w,null,null,null,null,null,null,null,Ai.z3,!0,null,null,null,null,null)
B.a3_=new A.o7("array",1,"list")
B.a30=new A.o7("boolean",5,"boolean")
B.DD=new A.o7("integer",4,"int")
B.a31=new A.o7("null",6,"nil")
B.Nt=new A.o7("number",3,"num")
B.a32=new A.o7("object",0,"object")
B.a33=new A.o7("string",2,"string")
B.f81=new AZ.Qk(null,null,null)
B.bV1=new C.a75(1/0,24,B.f81,null)
B.a3e=new A.vk(!1)
B.bX4=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a3k=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.bXa=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a3m=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.bXf=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.bXm=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.bXy=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a3p=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.bXH=w([10,16,12,8],x.n)
B.a3q=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.DI=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.bXL=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.bXN=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a3s=w(["N","P","U","S","\u010c","P","S"],x.s)
B.bXS=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.bXW=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.bXX=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.bY_=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a3t=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a3u=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a3v=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a3w=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.bY3=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.uQ=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.bY8=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.NA=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.bYd=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a3A=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.bYg=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a3B=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a3D=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a3F=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.NC=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.bYw=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a3H=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.bYA=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.bYC=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.bYF=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a3K=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.DJ=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a3N=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a3O=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.DK=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a3S=w(["d","h","m","m","e","p","sh"],x.s)
B.a3V=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.bZ4=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a3X=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a3Y=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a3Z=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.bZc=w([3,4],x.t)
B.bZe=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.bZf=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.bZg=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.DL=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a40=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a41=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.bZl=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a42=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.bZq=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a43=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.bZu=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.bZV=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.bZW=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a48=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c_0=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c_4=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a4a=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c_6=w([4,4],x.t)
B.ys=w([4,5],x.t)
B.uR=w(["f.Kr.","e.Kr."],x.s)
B.a4e=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.cb=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a4f=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a4g=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c_c=w(["prije Krista","poslije Krista"],x.s)
B.a4h=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a4j=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a4k=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c_l=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.NE=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a4l=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c_w=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a4m=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a4n=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a4o=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c_B=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c_F=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c_M=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.aO=w([5,6],x.t)
B.c_T=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c_V=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a4t=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a4u=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c_Z=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a4v=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c04=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a4x=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c09=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c0c=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c0n=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c0q=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a4z=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c0u=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.DN=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.awC=new A.h0(0,"custom")
B.awD=new A.h0(1,"typeMismatch")
B.awJ=new A.h0(2,"constMismatch")
B.awR=new A.h0(3,"enumValueNotAllowed")
B.awY=new A.h0(4,"formatInvalid")
B.Tp=new A.h0(5,"refResolutionError")
B.Tq=new A.h0(6,"allOfNotMet")
B.HI=new A.h0(7,"anyOfNotMet")
B.HJ=new A.h0(8,"oneOfNotMet")
B.awZ=new A.h0(9,"notConditionViolated")
B.f_o=new A.h0(10,"ifThenElseInvalid")
B.HH=new A.h0(11,"requiredPropertyMissing")
B.awE=new A.h0(12,"dependentRequiredMissing")
B.awF=new A.h0(13,"additionalPropertyNotAllowed")
B.awG=new A.h0(14,"minPropertiesNotMet")
B.awH=new A.h0(15,"maxPropertiesExceeded")
B.f_p=new A.h0(16,"propertyNamesInvalid")
B.f_q=new A.h0(17,"patternPropertyValueInvalid")
B.f_r=new A.h0(18,"unevaluatedPropertyNotAllowed")
B.awI=new A.h0(19,"minItemsNotMet")
B.awK=new A.h0(20,"maxItemsExceeded")
B.awL=new A.h0(21,"uniqueItemsViolated")
B.awM=new A.h0(22,"containsInvalid")
B.awN=new A.h0(23,"minContainsNotMet")
B.awO=new A.h0(24,"maxContainsExceeded")
B.f_s=new A.h0(25,"itemInvalid")
B.f_t=new A.h0(26,"prefixItemInvalid")
B.f_u=new A.h0(27,"unevaluatedItemNotAllowed")
B.awP=new A.h0(28,"minLengthNotMet")
B.awQ=new A.h0(29,"maxLengthExceeded")
B.awS=new A.h0(30,"patternMismatch")
B.awT=new A.h0(31,"minimumNotMet")
B.awU=new A.h0(32,"maximumExceeded")
B.awV=new A.h0(33,"exclusiveMinimumNotMet")
B.awW=new A.h0(34,"exclusiveMaximumExceeded")
B.awX=new A.h0(35,"multipleOfInvalid")
B.c0A=w([B.awC,B.awD,B.awJ,B.awR,B.awY,B.Tp,B.Tq,B.HI,B.HJ,B.awZ,B.f_o,B.HH,B.awE,B.awF,B.awG,B.awH,B.f_p,B.f_q,B.f_r,B.awI,B.awK,B.awL,B.awM,B.awN,B.awO,B.f_s,B.f_t,B.f_u,B.awP,B.awQ,B.awS,B.awT,B.awU,B.awV,B.awW,B.awX],C.H("r<h0>"))
B.a4A=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.Il=new A.jN("v0.9.1",0,9,1,1,"v0_9_1")
B.NF=w([B.t7,B.Il,B.bQ],x.mu)
B.a4B=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.l3=w([6,6],x.t)
B.c0G=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.DO=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a4E=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a4F=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a4G=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a4H=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a4J=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.c0P=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a4K=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.uS=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a4L=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.c0V=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.c0Z=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.c10=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.qY=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.c14=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.DQ=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a4P=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.c16=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a4Q=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a4R=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.c1a=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a4S=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a4U=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a4V=w(["pr. Kr.","po Kr."],x.s)
B.c1m=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a4W=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a4X=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.c1p=w(["vorm.","nam."],x.s)
B.a4Z=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a5_=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.c1x=w(["voor Christus","n\xe1 Christus"],x.s)
B.a54=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.c1K=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a55=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.c1L=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a56=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.c1R=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.c1T=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.c1W=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.c1X=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a57=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.c24=w(["\u0561","\u0570"],x.s)
B.c2c=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cg=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a59=w(["n","p","u","s","\u0161","p","s"],x.s)
B.c2h=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.c2l=w(["prije nove ere","nove ere"],x.s)
B.c2q=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.c2u=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.c2v=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.c2w=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a5a=w(["p. n. e.","n. e."],x.s)
B.c2B=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.DS=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.uV=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.c2J=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.c2L=w(["v.Chr.","n.Chr."],x.s)
B.c2O=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.c2R=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a5d=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.c2T=w(["A.M.","G.M."],x.s)
B.a5e=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.DT=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a5f=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.d2=w(["AM","PM"],x.s)
B.c3a=w(["\xee.Hr.","d.Hr."],x.s)
B.et=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a5g=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.c3g=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a5h=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.c3p=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.c3w=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a5i=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.c3z=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.uW=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a5l=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.c3E=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.c3I=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a5m=w(["BCE","CE"],x.s)
B.ff=w(["BC","AD"],x.s)
B.c3J=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a5n=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.c3P=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a5o=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.oY=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.c3X=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a5q=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.c47=w(["a.","p."],x.s)
B.a5r=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c48=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.yu=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a5s=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.c4d=w(["pred Kr.","po Kr."],x.s)
B.c4i=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.c4k=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.c4l=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.c4o=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a5u=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a5v=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.c4r=w(["CC","OC"],x.s)
B.a5w=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.c4v=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.md=w(["S","M","T","O","T","F","L"],x.s)
B.c4A=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.c4C=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.c4G=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.c4I=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a5y=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.Wh=new A.fy(48,57)
B.c4L=w([B.Wh],x.I)
B.c4O=w(["Courier"],x.s)
B.hN=w(["D","L","M","M","J","V","S"],x.s)
B.a5z=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bSM=new C.kR("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.u)
B.bSG=new C.kR("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.u)
B.bSN=new C.kR("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.u)
B.bSO=new C.kR("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.u)
B.bSF=new C.kR("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.u)
B.bSH=new C.kR("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.u)
B.bSL=new C.kR("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.u)
B.bSK=new C.kR("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.u)
B.bSI=new C.kR("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.u)
B.bSJ=new C.kR("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.u)
B.NM=w([B.bSM,B.bSG,B.bSN,B.bSO,B.bSF,B.bSH,B.bSL,B.bSK,B.bSI,B.bSJ],C.H("r<kR>"))
B.a5A=w(["avanti Cristo","dopo Cristo"],x.s)
B.a5B=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.c4Y=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a5C=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.c51=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c55=w(["ap.","ip."],x.s)
B.uZ=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.DV=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.c5d=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.c5h=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.v_=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a5I=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a5J=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eu=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a5K=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.p_=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.c5v=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.c5w=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.DW=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.c5A=w(["pred Kristom","po Kristovi"],x.s)
B.c5E=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a5M=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.c5P=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.c5R=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a5N=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a5P=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a5Q=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a5R=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.c68=w(["F1","F2","F3","F4"],x.s)
B.c69=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.c6e=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.c6g=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a5S=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.NP=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a5U=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aPo=new A.fy(65,90)
B.aPu=new A.fy(95,95)
B.aPv=new A.fy(97,122)
B.c6u=w([B.Wh,B.aPo,B.aPu,B.aPv],x.I)
B.c6A=w([D.d,D.iY,D.ak,D.ec,D.Fh,D.yT],C.H("r<zT>"))
B.c6D=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.c6E=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a5W=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a5X=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.c6L=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a5Z=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a6_=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.c6U=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a60=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.c6W=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a61=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.DX=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c70=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a62=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.c75=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a63=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.c79=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.c7a=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a64=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.c7i=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a65=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a66=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.v0=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.DY=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.c7p=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.c7s=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.c7u=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.NS=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a69=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.c7C=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a6b=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.me=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a6d=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a6e=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.c7L=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.c7P=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.c7U=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a6g=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.c7W=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a6h=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.DZ=w(["M","S","S","R","K","J","S"],x.s)
B.a6k=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.E_=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.c89=w(["f.h.","e.h."],x.s)
B.a6l=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a6m=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a6n=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a6o=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.c8k=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.c8o=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.c8q=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.c8u=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.c8v=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.c8w=w(["p.d.","m.d."],x.s)
B.c8y=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.c8z=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.c8C=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a6s=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aPw=new A.fy(9,13)
B.aPk=new A.fy(32,32)
B.aPj=new A.fy(160,160)
B.aPm=new A.fy(5760,5760)
B.aPp=new A.fy(8192,8202)
B.aPq=new A.fy(8232,8233)
B.aPs=new A.fy(8239,8239)
B.aPt=new A.fy(8287,8287)
B.aPh=new A.fy(12288,12288)
B.aPn=new A.fy(65279,65279)
B.c8G=w([B.aPw,B.aPk,B.aPj,B.aPm,B.aPp,B.aPq,B.aPs,B.aPt,B.aPh,B.aPn],x.I)
B.a6t=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.c8J=w(["\xd6\xd6","\xd6S"],x.s)
B.c8K=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.c8L=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.c8M=w(["prie\u0161piet","popiet"],x.s)
B.c8O=w(["K.a.","K.o."],x.s)
B.c8Q=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a6u=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.c8W=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a6v=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a6w=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.c90=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.c93=w(["de.","du."],x.s)
B.c97=w(["i. e.","i. sz."],x.s)
B.a6x=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a6y=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.c9b=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.c9d=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a6A=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a6B=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.E1=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a6C=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.E2=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.l4=w(["K1","K2","K3","K4"],x.s)
B.c9A=w(["KK","BK"],x.s)
B.c9E=w(["KS1","KS2","KS3","KS4"],x.s)
B.v1=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a6H=w(["m.","p."],x.s)
B.c9G=w(["KV1","KV2","KV3","KV4"],x.s)
B.c9M=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.E3=w(["n","p","u","s","\u010d","p","s"],x.s)
B.c9O=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a6J=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a6K=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.c9Q=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.c9R=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.E4=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.E5=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a6O=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a6P=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.ca7=w(["m.a.","milodiy"],x.s)
B.ca8=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.cah=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a6Q=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nq=w(["a.C.","d.C."],x.s)
B.cau=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kb=w(["a.m.","p.m."],x.s)
B.cav=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.caz=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a6R=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a6S=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.caD=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.E6=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.caE=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.caG=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.caH=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.NV=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.caP=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a6U=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a6V=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.cb7=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.E7=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.cbb=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a73=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.cbi=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.cbk=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a74=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.cbn=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cbo=w(["pre nove ere","nove ere"],x.s)
B.a75=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.a76=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.E8=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.a77=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.a78=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.cbF=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.NW=w(["av. J.-C.","ap. J.-C."],x.s)
B.a7a=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.NX=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.cbM=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.a7b=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.a7c=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.cbP=w(["p.K.","mb.K."],x.s)
B.a7d=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.cbZ=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.cc_=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.cc2=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.cc7=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.cc8=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.a7f=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.a7g=w(["S","M","D","W","D","V","S"],x.s)
B.cci=w(["vm.","nm."],x.s)
B.a7i=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.ccn=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cco=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.ccs=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.a7k=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kc=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.ccu=w(["antes de Cristo","despois de Cristo"],x.s)
B.NY=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.ccx=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.ccB=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.a7m=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.a7n=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.ccN=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.ccO=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.ccP=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dvg=new C.V("@catalogId","catalogId")
B.apu=new C.V("@metadata","metadata")
B.aps=new C.V("@accessibility","accessibility")
B.apt=new C.V("@checks","checks")
B.ccQ=w([B.dvg,B.apu,B.aps,B.apt],x.m_)
B.ccR=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aPf=new A.fy(0,9)
B.aPg=new A.fy(11,12)
B.aPi=new A.fy(14,8231)
B.aPr=new A.fy(8234,1114111)
B.ccS=w([B.aPf,B.aPg,B.aPi,B.aPr],x.I)
B.ccT=w(["r.n.","i.n."],x.s)
B.a7p=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.ccU=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.O_=w(["\u0635","\u0645"],x.s)
B.cd0=w(["para Krishtit","mbas Krishtit"],x.s)
B.cd1=w(["PG","PTG"],x.s)
B.cd2=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cd6=w(["D","L","M","M","X","V","S"],x.s)
B.cd8=w(["N","P","W","\u015a","C","P","S"],x.s)
B.a7u=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cd9=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.a7v=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cdh=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cdj=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.a7y=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.a7A=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.a7B=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.a7C=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.ayj=new A.wu(1,"number")
B.ayk=new A.wu(3,"array")
B.ayl=new A.wu(4,"object")
B.cds=w([B.t8,B.ayj,B.AF,B.ayk,B.ayl,B.pK,B.U_,B.nX],C.H("r<wu>"))
B.O0=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cdt=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.a7E=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.a7G=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.a7H=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cdy=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cdB=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cdF=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.d3=w(["Q1","Q2","Q3","Q4"],x.s)
B.a7I=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.a7J=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cdJ=w(["v.C.","n.C."],x.s)
B.cdM=w(["fyrir Krist","eftir Krist"],x.s)
B.cdO=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aIL=new C.bx(0,D.at,AI.xs,D.FH,32)
B.cdQ=w([B.aIL],x.V)
B.a7L=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cdU=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cdY=w(["QK","WK"],x.s)
B.a7M=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.a7N=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.ce_=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.ce3=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.p1=w(["S","M","D","M","D","F","S"],x.s)
B.cee=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.a7Q=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.v2=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.a7R=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.yw=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.ceg=w(["R1","R2","R3","R4"],x.s)
B.a7U=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.a7W=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.cen=w(["RC","AD"],x.s)
B.a7X=w(["P","P","S","\xc7","P","C","C"],x.s)
B.cev=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cez=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.a7Y=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.a7Z=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.a80=w(["S","P","O","T","C","P","S"],x.s)
B.a81=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.a82=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.a83=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.ceN=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.ceU=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.ceX=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a84=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.Ea=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.a85=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.cf1=w(["S1","S2","S3","S4"],x.s)
B.a87=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.a88=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.cf8=w(["SA","CH"],x.s)
B.a8b=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.a8c=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.cfi=w(["SM1","SM2","SM3","SM4"],x.s)
B.a8d=w(["SM","M"],x.s)
B.a8e=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.a8f=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cfn=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.ev=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.a8g=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.a8h=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.Eb=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.a8i=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.a8j=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.cfD=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.hO=w(["T1","T2","T3","T4"],x.s)
B.a8k=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.a8l=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.cfK=w(["TCN","SCN"],x.s)
B.a8m=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cfP=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.cfS=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cfV=w(["TO","TK"],x.s)
B.cg1=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.a8p=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.cgt=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.cgu=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.hP=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.a8u=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.a8v=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.a8w=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.a8x=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.Ec=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.a8z=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.a8A=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.a8C=w(["e","y","m","m","m","m","p"],x.s)
B.cgX=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cgY=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.ch3=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.ch5=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.ch8=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.a8E=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aLA=new A.aCY()
B.aLB=new A.aCZ()
B.chj=w([B.aLA,B.aLB],C.H("r<Qj>"))
B.chk=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.chn=w(["\u0642.\u0645.","\u0645."],x.s)
B.a8G=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.O8=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dvs=new C.V("true",!0)
B.dtK=new C.V("false",!1)
B.duC=new C.V("null",null)
B.chs=w([B.dvs,B.dtK,B.duC],C.H("r<+(c,P?)>"))
B.chv=w(["dop.","pop."],x.s)
B.chw=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.chy=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.a8J=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.a8K=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.chE=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.Ed=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.p2=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.chH=w(["M\xd6","MS"],x.s)
B.a8M=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c2=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a8O=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.chN=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.chO=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.chS=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.chT=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.chV=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.Ee=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.ci0=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.a8R=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.ci5=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.ci6=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.p3=w(["v. Chr.","n. Chr."],x.s)
B.a8S=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.a8T=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.a8W=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.a8X=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cir=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.a8Z=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.a9_=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.ciu=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.Ef=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.ciC=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.a91=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.ciD=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.a92=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.a93=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Od=w(["\u0642.\u0645","\u0645"],x.s)
B.ciG=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.ciJ=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.ciM=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.ciN=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.a95=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.ciP=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.a97=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.a98=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.ciT=w(["pr. Kr.","po. Kr."],x.s)
B.ciU=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.v3=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.ciZ=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.a9a=w(["a. C.","d. C."],x.s)
B.cj4=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.cj7=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.cjb=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.cjc=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.cjk=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.a9e=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.a9g=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.cjz=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.a9h=w(["Z","M","D","W","D","V","Z"],x.s)
B.cjD=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.cjK=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.Eh=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.a9j=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.a9k=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.a9l=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.a9m=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.a9n=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.ck8=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.a9q=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.a9r=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.ckd=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.a9s=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.ckg=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.ckh=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.ckk=w(["aC","dC"],x.s)
B.a9t=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.ckx=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.Ei=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mh=w(["a","p"],x.s)
B.Ej=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.ckQ=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.Oh=w(["allOf","anyOf","oneOf"],x.s)
B.ckY=w(["allOf","anyOf","oneOf","not"],x.s)
B.ckZ=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.iT=w(["am","pm"],x.s)
B.p5=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.clw=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.a9y=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.clz=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.a9A=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.a9z=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.clK=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.a9C=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.clS=w(["b","h"],x.s)
B.clX=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cm0=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cm3=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.a9D=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cmc=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.a9E=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cml=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cmn=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.a9G=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cmx=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.a9K=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.a9L=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cmF=w(["eKr.","jKr."],x.s)
B.iU=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cno=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.Ol=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mi=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.coa=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.coc=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.coh=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.a9P=w(["Y","D","S","C","P","J","S"],x.s)
B.a9Q=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.El=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.a9S=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.coL=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.Em=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.cp3=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.a9V=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.cpt=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.a9X=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.a9Y=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.a9Z=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.cpB=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.cpH=w(["eKr","pKr"],x.s)
B.cpJ=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.cpN=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.En=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.aa3=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.cq2=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.aa4=w(["S","M","\xde","M","F","F","L"],x.s)
B.cqj=w([],x.u)
B.aD=w([],x.w)
B.cqg=w([],x.Q)
B.cqC=w([],C.H("r<hS<0&,iN>>"))
B.cqi=w([],C.H("r<dKf>"))
B.mk=w([],x.I)
B.aa7=w([],x.jO)
B.aa6=w([],C.H("r<C6>"))
B.cqh=w([],x.iK)
B.Eo=w([],x.d)
B.aa5=w([],C.H("r<iO<0&>>"))
B.cql=w([],C.H("r<+(t,A)>"))
B.crf=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.yD=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.EE=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.aaN=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.aaO=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cru=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.crv=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.aaP=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.EF=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.OI=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.aaQ=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.OJ=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.crA=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.aaR=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.aaS=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.EG=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.crF=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.aaT=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.OK=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.crH=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.OL=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.aaU=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.aaV=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.crQ=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.aaW=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.aaX=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cs_=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cs8=w(["fm","em"],x.s)
B.aaZ=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.ab_=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.csn=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.csq=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.v8=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.EH=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.v9=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.csP=w(["1T","2T","3T","4T"],x.s)
B.ab4=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.csV=w(["g","a"],x.s)
B.ctc=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.ctl=w(["dop.","odp."],x.s)
B.ctC=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.ab6=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.ab7=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.ctK=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.ab9=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.aba=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.ctR=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.ctS=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.bq=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.ctX=w(["I k.","II k.","III k.","IV k."],x.s)
B.ctY=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.abc=w(["7","1","2","3","4","5","6"],x.s)
B.cu0=w(["p.n.e.","n.e."],x.s)
B.cu3=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.abe=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cu4=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cu7=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.abf=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cua=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.abg=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cub=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cud=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cue=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.abh=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cuC=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.abi=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cuN=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.abj=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cuP=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.abk=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.abm=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cuW=w(["a-raok J.K.","goude J.K."],x.s)
B.abn=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.abo=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.abq=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.abr=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.abs=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cv_=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.EJ=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cv3=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.abu=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.abv=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cv7=w(["pred Kristusom","po Kristusu"],x.s)
B.cvd=w(["id","component"],x.s)
B.abw=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.EK=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cvz=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.aby=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.EL=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cvK=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.abz=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cvO=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.EM=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cvP=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.abA=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.abB=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cvS=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cvV=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cvY=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cw_=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cw6=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cwb=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cwd=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cwk=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.abC=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cwo=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cwr=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.abE=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cwv=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.abH=w(["S","Ll","M","M","I","G","S"],x.s)
B.cwL=w(["Cyn Crist","Oed Crist"],x.s)
B.cwP=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cwR=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.abI=w(["A","A","T","A","A","Z","A"],x.s)
B.cx0=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.EN=w(["D","L","M","X","J","V","S"],x.s)
B.abL=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.abM=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cxc=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.r4=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.p7=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.abQ=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.abR=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.abS=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cxJ=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.abU=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cxS=w(["p\u0159. n. l.","n. l."],x.s)
B.abV=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cxV=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cxX=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.abW=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iq=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.abY=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cy6=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cy7=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.ER=w(["D","L","M","M","G","V","S"],x.s)
B.cyn=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.ES=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cyu=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.abZ=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cyI=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cyN=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.ET=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cz4=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.ac3=w(["n","p","t","s","\u010d","p","s"],x.s)
B.czp=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.czq=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.czE=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.ac4=w(["S","M","T","K","T","P","L"],x.s)
B.ac6=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.czY=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.ac7=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cA8=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.ac8=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.ac9=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cAb=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cAc=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cAd=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cAi=w(["voor Christus","na Christus"],x.s)
B.aca=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cAk=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cAl=w([12,24,32,20,12],x.n)
B.acc=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.acd=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.ace=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.ON=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.acf=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.EU=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.acg=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.ml=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cBd=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cBh=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cC0=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vb=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cC8=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.EV=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.acl=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.acm=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.aco=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cCk=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cCm=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.acp=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cCp=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cCq=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cCs=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.acs=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.act=w(["pdC","ddC"],x.s)
B.cCG=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.acv=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cCO=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cCQ=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.acw=w(["S","K","R","S","N","T","M"],x.s)
B.cD0=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.acx=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.acy=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cDx=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.acA=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cDH=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cDN=w(["miloddan avvalgi","milodiy"],x.s)
B.acC=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cDQ=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.EX=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.acD=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.acE=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.acF=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cEe=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cEk=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.acJ=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.OP=w(["antes de Cristo","depois de Cristo"],x.s)
B.acL=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cEw=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cEx=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.jC=new A.ua("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.ze=new A.ua("EXECUTION_ERROR",1,"executionError")
B.dDX=new A.ua("UNKNOWN_FUNCTION",2,"unknownFunction")
B.aq2=new A.ua("UNKNOWN_ERROR",3,"unknownError")
B.dDY=new A.ua("TIMEOUT",4,"timeout")
B.ru=new A.ua("CANCELLED",5,"cancelled")
B.aq1=new A.ua("DISPOSED",6,"disposed")
B.dDV=new A.ua("DUPLICATE",7,"duplicate")
B.dDZ=new A.ua("TOO_MANY_PENDING",8,"tooManyPending")
B.dDW=new A.ua("NO_LISTENER",9,"noListener")
B.cF1=w([B.jC,B.ze,B.dDX,B.aq2,B.dDY,B.ru,B.aq1,B.dDV,B.dDZ,B.dDW],C.H("r<ua>"))
B.acR=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.acS=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.acT=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cFi=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cGa=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.acY=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.ad_=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cHe=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cHg=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.ad0=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cHk=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cHo=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.ke=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cHr=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.ad2=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cHt=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.ad3=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.ad6=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cHy=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cHD=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.adb=w(["S","M","B","T","S","H","M"],x.s)
B.cHT=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.yH=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.EY=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.adc=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.hQ=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cIp=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.ade=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.adg=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cIv=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cIy=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cID=w(["1kv","2kv","3kv","4kv"],x.s)
B.cIJ=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cIL=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.adj=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.EZ=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.adk=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.F_=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.adm=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cJn=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cJq=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cJx=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.adp=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.F0=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cJA=w(["n","p","w","\u015b","c","p","s"],x.s)
B.F1=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.adq=w(["A","I","S","R","K","J","S"],x.s)
B.adr=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.F2=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.r9=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cJD=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.p8=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cJL=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mn=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cJU=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cK9=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.adw=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cKh=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.adz=w(["K","N","T","A","A","J","S"],x.s)
B.adA=w(["S.M.","TM"],x.s)
B.adB=w([B.a32,B.a3_,B.a33,B.Nt,B.DD,B.a30,B.a31],x.jf)
B.cKM=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.adD=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.adE=w(["Sebelum Masehi","Masehi"],x.s)
B.F3=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cLl=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cLr=w(["e.\u0259.","y.e."],x.s)
B.F4=w(["P","E","T","K","N","R","L"],x.s)
B.adG=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cLu=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cLw=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.adH=w(["D","L","M","C","D","A","S"],x.s)
B.adI=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.adJ=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cLA=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cLB=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.F5=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.iV=w(["Before Christ","Anno Domini"],x.s)
B.cLS=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.adL=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.adN=w(["I","A","A","A","O","O","L"],x.s)
B.cMu=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cMC=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cMD=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.adP=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.adQ=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cME=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cMH=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cML=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cMO=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.adS=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.yI=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.adU=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.adV=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cN1=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cN3=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.adW=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.adX=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cNc=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cNd=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.adZ=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cNx=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.ae3=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.ae4=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.ae6=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cNI=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.ae7=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.d3D={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cFH=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.c6c=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.c6F=w(["1\xba","186","421","927","1228","1511"],x.s)
B.cf9=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.bXQ=w(["1\xba","485","489","994","1015"],x.s)
B.cgB=w(["5\xba","158","310","312","386"],x.s)
B.cKs=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cd7=w(["3\xba","97","106","142","150"],x.s)
B.cJ_=w(["1\xba","4\xba","18","103","112"],x.s)
B.cpE=w(["1\xba","7\xba","22","34"],x.s)
B.cQe=new C.a_(B.d3D,[B.cFH,B.c6c,B.c6F,B.cf9,B.bXQ,B.cgB,B.cKs,B.cd7,B.cJ_,B.cpE],C.H("a_<c,L<c>>"))
B.d38={"v0.9":0,"v0.9.1":1}
B.aqM=new C.c9(B.d38,2,x.M)
B.d4P={"1.0":0}
B.aqS=new C.c9(B.d4P,1,x.M)
B.cQh=new C.dv([B.t7,B.aqM,B.Il,B.aqM,B.bQ,B.aqS],C.H("dv<jN,cf<c>>"))
B.d2Z={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.d4S={"0.8":0}
B.dFx=new C.c9(B.d4S,1,x.M)
B.d3M={"0.9":0,"0.9.1":1}
B.dG3=new C.c9(B.d3M,2,x.M)
B.d4v={"0.9.1":0,"0.9":1}
B.dFM=new C.c9(B.d4v,2,x.M)
B.cQp=new C.a_(B.d2Z,[B.dFx,B.dG3,B.dFM,B.aqS],C.H("a_<c,cf<c>>"))
B.d4Z={accessibility:0,metadata:1,checks:2}
B.nv={$ref:0}
B.cS9=new C.a_(B.nv,[y.w],x.J)
B.d2s={type:0,properties:1,additionalProperties:2}
B.ak0={extensions:0}
B.ajl=new C.a_(D.z0,["object"],x.m)
B.cVM=new C.a_(B.ak0,[B.ajl],x.g8)
B.cQo=new C.a_(B.d2s,["object",B.cVM,!1],x.J)
B.d57={type:0,items:1}
B.cS8=new C.a_(B.nv,["common_types.json#/$defs/CheckRule"],x.m)
B.cXg=new C.a_(B.d57,["array",B.cS8],x.J)
B.aj8=new C.a_(B.d4Z,[B.cS9,B.cQo,B.cXg],C.H("a_<c,U<c,P?>>"))
B.d2z={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.cR4=new C.a_(B.d2z,["~0","~1","~2","~3","~4","~5"],x.m)
B.h7={type:0,properties:1,required:2}
B.d2N={component:0,url:1,description:2,weight:3}
B.fP={const:0}
B.cSv=new C.a_(B.fP,["AudioPlayer"],x.J)
B.FC={$ref:0,description:1,"x-a2ui-url-context":2}
B.cXX=new C.a_(B.FC,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.z_={description:0,$ref:1}
B.cWO=new C.a_(B.z_,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.d3m={type:0,description:1,catalogDefRef:2}
B.h4=new C.a_(B.d3m,["number",y.v,"#/$defs/Weight"],x.J)
B.cRz=new C.a_(B.d2N,[B.cSv,B.cXX,B.cWO,B.h4],x.J)
B.Ok=w(["component","url"],x.c)
B.cR9=new C.a_(B.h7,["object",B.cRz,B.Ok],x.J)
B.d3N={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.cSA=new C.a_(B.fP,["Image"],x.J)
B.cXW=new C.a_(B.FC,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.d5={$ref:0,description:1}
B.cWk=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.j0={type:0,description:1,enum:2,default:3}
B.bZ2=w(["contain","cover","fill","none","scaleDown"],x.c)
B.cT2=new C.a_(B.j0,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.bZ2,"fill"],x.J)
B.cMp=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.cT_=new C.a_(B.j0,["string","A hint for the image size and style.",B.cMp,"mediumFeature"],x.J)
B.cUr=new C.a_(B.d3N,[B.cSA,B.cXW,B.cWk,B.cT2,B.cT_,B.h4],x.J)
B.cRd=new C.a_(B.h7,["object",B.cUr,B.Ok],x.J)
B.d4h={component:0,name:1,weight:2}
B.cSy=new C.a_(B.fP,["Icon"],x.J)
B.PJ={description:0,oneOf:1}
B.d55={type:0,enum:1}
B.cE5=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.cQ3=new C.a_(B.d55,["string",B.cE5],x.J)
B.PI={type:0,properties:1,required:2,additionalProperties:3}
B.d4Y={svgPath:0}
B.Fl=new C.a_(B.nv,["common_types.json#/$defs/DynamicString"],x.J)
B.cY4=new C.a_(B.d4Y,[B.Fl],x.J)
B.cGW=w(["svgPath"],x.c)
B.cR0=new C.a_(B.PI,["object",B.cY4,B.cGW,!1],x.J)
B.P9=new C.a_(B.nv,["common_types.json#/$defs/DataBinding"],x.J)
B.c8e=w([B.cQ3,B.cR0,B.P9],x.c)
B.cQl=new C.a_(B.PJ,["The name of the icon to display.",B.c8e],x.J)
B.cSG=new C.a_(B.d4h,[B.cSy,B.cQl,B.h4],x.J)
B.cnz=w(["component","name"],x.c)
B.cRe=new C.a_(B.h7,["object",B.cSG,B.cnz],x.J)
B.d3X={component:0,tabs:1,weight:2}
B.cSt=new C.a_(B.fP,["Tabs"],x.J)
B.d2b={type:0,description:1,minItems:2,items:3}
B.d52={title:0,child:1}
B.cWP=new C.a_(B.z_,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.cWr=new C.a_(B.d5,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.cXO=new C.a_(B.d52,[B.cWP,B.cWr],x.J)
B.cHR=w(["title","child"],x.c)
B.cR1=new C.a_(B.PI,["object",B.cXO,B.cHR,!1],x.J)
B.cS0=new C.a_(B.d2b,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.cR1],x.J)
B.cSI=new C.a_(B.d3X,[B.cSt,B.cS0,B.h4],x.J)
B.cnB=w(["component","tabs"],x.c)
B.cRf=new C.a_(B.h7,["object",B.cSI,B.cnB],x.J)
B.d5i={component:0,children:1,direction:2,align:3,weight:4}
B.cSn=new C.a_(B.fP,["List"],x.J)
B.cWQ=new C.a_(B.z_,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cJW=w(["vertical","horizontal"],x.c)
B.cT1=new C.a_(B.j0,["string","The direction in which the list items are laid out.",B.cJW,"vertical"],x.J)
B.acW=w(["start","center","end","stretch"],x.c)
B.cSV=new C.a_(B.j0,["string","Defines the alignment of children along the cross axis.",B.acW,"stretch"],x.J)
B.cQX=new C.a_(B.d5i,[B.cSn,B.cWQ,B.cT1,B.cSV,B.h4],x.J)
B.Oj=w(["component","children"],x.c)
B.cRg=new C.a_(B.h7,["object",B.cQX,B.Oj],x.J)
B.d5l={component:0,text:1,variant:2,weight:3}
B.cSr=new C.a_(B.fP,["Text"],x.J)
B.cWq=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cmL=w(["caption","body"],x.c)
B.cSY=new C.a_(B.j0,["string","A hint for the base text style.",B.cmL,"body"],x.J)
B.cSe=new C.a_(B.d5l,[B.cSr,B.cWq,B.cSY,B.h4],x.J)
B.cnC=w(["component","text"],x.c)
B.cRh=new C.a_(B.h7,["object",B.cSe,B.cnC],x.J)
B.d5e={valid:0}
B.cVT=new C.a_(D.z0,["boolean"],x.m)
B.cX7=new C.a_(B.d5e,[B.cVT],x.g8)
B.cJG=w(["valid"],x.s)
B.cRi=new C.a_(B.h7,["object",B.cX7,B.cJG],x.J)
B.d36={"@call":0,args:1}
B.d58={type:0,not:1}
B.cSw=new C.a_(B.fP,["@index"],x.m)
B.cU1=new C.a_(B.d58,["string",B.cSw],C.H("a_<c,P>"))
B.cUq=new C.a_(B.d36,[B.cU1,B.ajl],C.H("a_<c,U<c,P>>"))
B.ckI=w(["@call"],x.s)
B.cRj=new C.a_(B.h7,["object",B.cUq,B.ckI],x.J)
B.d4r={component:0,trigger:1,content:2,weight:3}
B.cSx=new C.a_(B.fP,["Modal"],x.J)
B.cWc=new C.a_(B.d5,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.cWj=new C.a_(B.d5,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.cYo=new C.a_(B.d4r,[B.cSx,B.cWc,B.cWj,B.h4],x.J)
B.cnD=w(["component","trigger","content"],x.c)
B.cRk=new C.a_(B.h7,["object",B.cYo,B.cnD],x.J)
B.d5w={component:0,url:1,posterUrl:2,weight:3}
B.cSB=new C.a_(B.fP,["Video"],x.J)
B.cXU=new C.a_(B.FC,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.cXV=new C.a_(B.FC,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.cRr=new C.a_(B.d5w,[B.cSB,B.cXU,B.cXV,B.h4],x.J)
B.cRn=new C.a_(B.h7,["object",B.cRr,B.Ok],x.J)
B.d2v={component:0,axis:1,weight:2}
B.cSk=new C.a_(B.fP,["Divider"],x.J)
B.cux=w(["horizontal","vertical"],x.c)
B.cSW=new C.a_(B.j0,["string","The orientation of the divider.",B.cux,"horizontal"],x.J)
B.cUy=new C.a_(B.d2v,[B.cSk,B.cSW,B.h4],x.J)
B.cnw=w(["component"],x.c)
B.cRp=new C.a_(B.h7,["object",B.cUy,B.cnw],x.J)
B.d2k={component:0,child:1,weight:2}
B.cSp=new C.a_(B.fP,["Card"],x.J)
B.cWf=new C.a_(B.d5,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.cVQ=new C.a_(B.d2k,[B.cSp,B.cWf,B.h4],x.J)
B.cnx=w(["component","child"],x.c)
B.cRq=new C.a_(B.h7,["object",B.cVQ,B.cnx],x.J)
B.d2C={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.ajg=new C.a_(B.d2C,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.z1={type:0,allOf:1}
B.vg=new C.a_(B.nv,["common_types.json#/$defs/Checkable"],x.J)
B.d2J={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.cSl=new C.a_(B.fP,["DateTimeInput"],x.J)
B.cWo=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.FB={type:0,description:1,default:2}
B.cPZ=new C.a_(B.FB,["boolean","If true, allows the user to select a date.",!1],x.J)
B.cQ0=new C.a_(B.FB,["boolean","If true, allows the user to select a time.",!1],x.J)
B.ak_={allOf:0,description:1}
B.d4c={if:0,then:1}
B.Pc=new C.a_(D.z0,["string"],x.J)
B.d4F={oneOf:0}
B.PK={format:0}
B.cQx=new C.a_(B.PK,["date"],x.J)
B.cQy=new C.a_(B.PK,["time"],x.J)
B.cQw=new C.a_(B.PK,["date-time"],x.J)
B.c86=w([B.cQx,B.cQy,B.cQw],x.c)
B.cRs=new C.a_(B.d4F,[B.c86],x.J)
B.cQU=new C.a_(B.d4c,[B.Pc,B.cRs],x.J)
B.a70=w([B.Fl,B.cQU],x.c)
B.cWW=new C.a_(B.ak_,[B.a70,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.cWV=new C.a_(B.ak_,[B.a70,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.aju=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.cXI=new C.a_(B.d2J,[B.cSl,B.cWo,B.cPZ,B.cQ0,B.cWW,B.cWV,B.aju,B.h4],x.J)
B.cnE=w(["component","value"],x.c)
B.cRb=new C.a_(B.h7,["object",B.cXI,B.cnE],x.J)
B.cb1=w([B.vg,B.cRb],x.c)
B.cUB=new C.a_(B.z1,["object",B.cb1],x.J)
B.d2B={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.cSj=new C.a_(B.fP,["Slider"],x.J)
B.cWv=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.cPY=new C.a_(B.FB,["number","The minimum value of the slider.",0],x.J)
B.vo={type:0,description:1}
B.cSO=new C.a_(B.vo,["number","The maximum value of the slider."],x.J)
B.cWs=new C.a_(B.d5,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.PH={type:0,minimum:1,description:2}
B.cUx=new C.a_(B.PH,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.cXY=new C.a_(B.d2B,[B.cSj,B.cWv,B.cPY,B.cSO,B.cWs,B.cUx,B.h4],x.J)
B.cnF=w(["component","value","max"],x.c)
B.cRl=new C.a_(B.h7,["object",B.cXY,B.cnF],x.J)
B.cb3=w([B.vg,B.cRl],x.c)
B.cUC=new C.a_(B.z1,["object",B.cb3],x.J)
B.d2Q={component:0,child:1,variant:2,action:3,weight:4}
B.cSo=new C.a_(B.fP,["Button"],x.J)
B.cWp=new C.a_(B.d5,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.coN=w(["default","primary","borderless"],x.c)
B.cSX=new C.a_(B.j0,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.coN,"default"],x.J)
B.cSa=new C.a_(B.nv,["common_types.json#/$defs/Action"],x.J)
B.cS1=new C.a_(B.d2Q,[B.cSo,B.cWp,B.cSX,B.cSa,B.h4],x.J)
B.cny=w(["component","child","action"],x.c)
B.cRa=new C.a_(B.h7,["object",B.cS1,B.cny],x.J)
B.cb0=w([B.vg,B.cRa],x.c)
B.cUD=new C.a_(B.z1,["object",B.cb0],x.J)
B.d3j={component:0,label:1,value:2,weight:3}
B.cSu=new C.a_(B.fP,["CheckBox"],x.J)
B.cWt=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.cWl=new C.a_(B.d5,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.cQY=new C.a_(B.d3j,[B.cSu,B.cWt,B.cWl,B.h4],x.J)
B.a9N=w(["component","label","value"],x.c)
B.cRc=new C.a_(B.h7,["object",B.cQY,B.a9N],x.J)
B.cb2=w([B.vg,B.cRc],x.c)
B.cUE=new C.a_(B.z1,["object",B.cb2],x.J)
B.d54={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.cSq=new C.a_(B.fP,["TextField"],x.J)
B.cWu=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.cWC=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cya=w(["longText","number","shortText","obscured"],x.c)
B.cSS=new C.a_(B.j0,["string","The type of input field to display.",B.cya,"shortText"],x.J)
B.cVI=new C.a_(B.d54,[B.cSq,B.aju,B.cWu,B.cWC,B.cSS,B.h4],x.J)
B.cRm=new C.a_(B.h7,["object",B.cVI,B.a9N],x.J)
B.cb4=w([B.vg,B.cRm],x.c)
B.cUF=new C.a_(B.z1,["object",B.cb4],x.J)
B.ak3={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.ak1={value:0,min:1,max:2}
B.cVR=new C.a_(D.z0,["array"],x.J)
B.ajb=new C.a_(B.nv,["common_types.json#/$defs/FunctionCall"],x.J)
B.c4Z=w([B.Pc,B.cVR,B.P9,B.ajb],x.c)
B.cQj=new C.a_(B.PJ,["The string or array whose length to check.",B.c4Z],x.J)
B.cUv=new C.a_(B.PH,["integer",0,"The minimum allowed length."],x.J)
B.cUw=new C.a_(B.PH,["integer",0,"The maximum allowed length."],x.J)
B.cX5=new C.a_(B.ak1,[B.cQj,B.cUv,B.cUw],x.J)
B.vc=w(["value"],x.c)
B.ak2={required:0}
B.czb=w(["min"],x.c)
B.cWZ=new C.a_(B.ak2,[B.czb],x.J)
B.cyM=w(["max"],x.c)
B.cX_=new C.a_(B.ak2,[B.cyM],x.J)
B.a71=w([B.cWZ,B.cX_],x.c)
B.cVD=new C.a_(B.ak3,["object",B.cX5,B.vc,B.a71,!1],x.J)
B.cSb=new C.a_(B.nv,["common_types.json#/$defs/DynamicNumber"],x.J)
B.cSK=new C.a_(B.vo,["number","The minimum allowed value."],x.J)
B.cSL=new C.a_(B.vo,["number","The maximum allowed value."],x.J)
B.cX4=new C.a_(B.ak1,[B.cSb,B.cSK,B.cSL],x.J)
B.cVE=new C.a_(B.ak3,["object",B.cX4,B.vc,B.a71,!1],x.J)
B.cVV=new C.a_(D.cB,[],C.H("a_<c,tp>"))
B.yV=new C.a_(D.cB,[],C.H("a_<c,u5>"))
B.mp=new C.a_(D.cB,[],x.J)
B.cW9=new C.dv([E.zK,"Toque para iniciar",E.pr,"Conectando com o professor\u2026",E.kn,"Ouvindo voc\xea\u2026",E.jG,"Professor explicando\u2026",E.vX,"Ocorreu um erro",E.rD,"Sess\xe3o encerrada"],C.H("dv<qv,c>"))
B.d4e={invalidFunctionCall:0}
B.Pf=new C.a_(B.d4e,[!0],x.jk)
B.ms={type:0,properties:1,required:2,unevaluatedProperties:3}
B.d2q={value:0,currency:1,decimals:2,grouping:3}
B.cWb=new C.a_(B.d5,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.cWn=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.ajt=new C.a_(B.d5,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.ajs=new C.a_(B.d5,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.cR6=new C.a_(B.d2q,[B.cWb,B.cWn,B.ajt,B.ajs],x.J)
B.co4=w(["currency","value"],x.c)
B.cWG=new C.a_(B.ms,["object",B.cR6,B.co4,!1],x.J)
B.FG={value:0}
B.d3U={description:0}
B.cQf=new C.a_(B.d3U,["The value to check."],x.J)
B.cQ7=new C.a_(B.FG,[B.cQf],x.J)
B.cWH=new C.a_(B.ms,["object",B.cQ7,B.vc,!1],x.J)
B.cQ6=new C.a_(B.FG,[B.Fl],x.J)
B.ajy=new C.a_(B.ms,["object",B.cQ6,B.vc,!1],x.J)
B.d5h={values:0}
B.d37={type:0,description:1,items:2,minItems:3}
B.cSc=new C.a_(B.nv,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.cXN=new C.a_(B.d37,["array","The list of boolean values to evaluate.",B.cSc,2],x.J)
B.cSd=new C.a_(B.d5h,[B.cXN],x.J)
B.cJJ=w(["values"],x.c)
B.ajz=new C.a_(B.ms,["object",B.cSd,B.cJJ,!1],x.J)
B.d5c={url:0}
B.d56={type:0,format:1}
B.cVC=new C.a_(B.d56,["string","uri"],x.J)
B.csz=w([B.cVC,B.P9,B.ajb],x.c)
B.cQk=new C.a_(B.PJ,["The URL to open.",B.csz],x.J)
B.cXS=new C.a_(B.d5c,[B.cQk],x.J)
B.cIV=w(["url"],x.c)
B.cWI=new C.a_(B.ms,["object",B.cXS,B.cIV,!1],x.J)
B.d5g={value:0,pattern:1}
B.cSP=new C.a_(B.vo,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.cQg=new C.a_(B.d5g,[B.Fl,B.cSP],x.J)
B.cJI=w(["value","pattern"],x.c)
B.cWJ=new C.a_(B.ms,["object",B.cQg,B.cJI,!1],x.J)
B.cWB=new C.a_(B.d5,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.cQ4=new C.a_(B.FG,[B.cWB],x.J)
B.cWK=new C.a_(B.ms,["object",B.cQ4,B.vc,!1],x.J)
B.d3b={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.cWw=new C.a_(B.d5,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.cWi=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.cWy=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.cWm=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.cWz=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.cWh=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.cWA=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.cQ8=new C.a_(B.d3b,[B.cWw,B.cWi,B.cWy,B.cWm,B.cWz,B.cWh,B.cWA],x.J)
B.cJH=w(["value","other"],x.c)
B.cWL=new C.a_(B.ms,["object",B.cQ8,B.cJH,!1],x.J)
B.d5f={value:0,format:1}
B.cWe=new C.a_(B.d5,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.cWd=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.cW8=new C.a_(B.d5f,[B.cWe,B.cWd],x.J)
B.csa=w(["format","value"],x.c)
B.cWM=new C.a_(B.ms,["object",B.cW8,B.csa,!1],x.J)
B.d28={value:0,decimals:1,grouping:2}
B.cWg=new C.a_(B.d5,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.cY2=new C.a_(B.d28,[B.cWg,B.ajt,B.ajs],x.J)
B.cWN=new C.a_(B.ms,["object",B.cY2,B.vc,!1],x.J)
B.ajU={type:0,description:1,properties:2,required:3}
B.ajZ={component:0,children:1,justify:2,align:3,weight:4}
B.cSs=new C.a_(B.fP,["Column"],x.J)
B.ajA=new C.a_(B.z_,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.c9v=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.cSR=new C.a_(B.j0,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.c9v,"start"],x.J)
B.cn0=w(["center","end","start","stretch"],x.c)
B.cSU=new C.a_(B.j0,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cn0,"stretch"],x.J)
B.cUt=new C.a_(B.ajZ,[B.cSs,B.ajA,B.cSR,B.cSU,B.h4],x.J)
B.cWX=new C.a_(B.ajU,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.cUt,B.Oj],x.J)
B.cSz=new C.a_(B.fP,["Row"],x.J)
B.chI=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.cSZ=new C.a_(B.j0,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.chI,"start"],x.J)
B.cST=new C.a_(B.j0,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.acW,"stretch"],x.J)
B.cUu=new C.a_(B.ajZ,[B.cSz,B.ajA,B.cSZ,B.cST,B.h4],x.J)
B.cWY=new C.a_(B.ajU,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.cUu,B.Oj],x.J)
B.d3F={Weight:0}
B.cSM=new C.a_(B.vo,["number",y.v],x.J)
B.cXf=new C.a_(B.d3F,[B.cSM],x.J)
B.d5d={type:0,description:1,allOf:2}
B.d4E={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.cSm=new C.a_(B.fP,["ChoicePicker"],x.J)
B.cWx=new C.a_(B.d5,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cFr=w(["multipleSelection","mutuallyExclusive"],x.c)
B.cSQ=new C.a_(B.j0,["string","A hint for how the choice picker should be displayed and behave.",B.cFr,"mutuallyExclusive"],x.J)
B.d2p={type:0,description:1,items:2}
B.d4n={label:0,value:1}
B.cWR=new C.a_(B.z_,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.cSN=new C.a_(B.vo,["string","The stable value associated with this option."],x.J)
B.cXM=new C.a_(B.d4n,[B.cWR,B.cSN],x.J)
B.cxY=w(["label","value"],x.c)
B.cR2=new C.a_(B.PI,["object",B.cXM,B.cxY,!1],x.J)
B.cS7=new C.a_(B.d2p,["array","The list of available options to choose from.",B.cR2],x.J)
B.cWa=new C.a_(B.d5,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cn7=w(["checkbox","chips"],x.c)
B.cT0=new C.a_(B.j0,["string","The display style of the component.",B.cn7,"checkbox"],x.J)
B.cQ_=new C.a_(B.FB,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.cWD=new C.a_(B.d4E,[B.cSm,B.cWx,B.cSQ,B.cS7,B.cWa,B.cT0,B.cQ_,B.h4],x.J)
B.cnA=w(["component","options","value"],x.c)
B.cRo=new C.a_(B.h7,["object",B.cWD,B.cnA],x.J)
B.cb5=w([B.vg,B.cRo],x.c)
B.cXT=new C.a_(B.d5d,["object","A component that allows selecting one or more options from a list.",B.cb5],x.J)
B.d5q={t:0,n:1,r:2,f:3,v:4}
B.cY1=new C.a_(B.d5q,[9,10,13,12,11],C.H("a_<c,t>"))
B.d1m=new A.NI("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.d1n=new A.NI("MEDIA_RESOLUTION_HIGH",3,"high")
B.d1o=new A.NI("MEDIA_RESOLUTION_LOW",1,"low")
B.d1p=new A.NI("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.d1q=new A.NI("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.d1w=new At.CF(A3.bE,"Ouvindo voc\xea no Professor",null)
B.Ft=new C.VW(0,"escolha")
B.ir=new C.VW(1,"camera")
B.rk=new C.VW(3,"leis")
B.FA=new A.W4("cyclic",3,"cyclic")
B.PE=new A.W4("pending",1,"pending")
B.nu=new A.W4("resolved",0,"resolved")
B.PF=new A.W4("unknown-type",2,"unknownType")
B.d99=new C.v(0.35,-0.12)
B.da3=new A.W7("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.da4=new A.W7("OUTCOME_FAILED",2,"failed")
B.da5=new A.W7("OUTCOME_OK",1,"ok")
B.akH=new A.W7("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b2_=new C.O(16,18,16,6)
B.dS_=new C.o(!0,D.c9,null,null,null,null,12,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e9k=new C.D("Conversas passadas",null,B.dS_,null,null,null,null,null,null,null,null)
B.dao=new C.B(B.b2_,B.e9k,null)
B.ebK=new C.D("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,AR.He,null,null,null,null,null,null,null,null)
B.daW=new C.B(D.ae,B.ebK,null)
B.b27=new C.O(16,32,16,32)
B.eiS=new C.D("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.eP,D.K,null,null,null,null,null,null,null)
B.dbq=new C.B(B.b27,B.eiS,null)
B.Qa=new A.xs(0,"ZERO")
B.dz=new A.xs(1,"ONE")
B.rq=new A.xs(2,"TWO")
B.jB=new A.xs(3,"FEW")
B.j1=new A.xs(4,"MANY")
B.dn=new A.xs(5,"OTHER")
B.dJ5=new C.ac(14,14,D.o8,null)
B.eaP=new C.D("Conectando\u2026",null,Ak.rO,null,null,null,null,null,null,null,null)
B.aOL=new AL.TP(B.dJ5,B.eaP,null,L.mQ,G.fK,null,null)
B.aNC=new C.cP(D.x,null,null,B.aOL,null)
B.do_=new C.dw(0,110,0,null,null,null,B.aNC,null)
B.cfF=w([D.xx,D.H,D.tN],x.Z)
B.bVv=new C.b1(D.aW,D.b8,D.T,B.cfF,D.yx,null)
B.aIg=new C.u(null,null,null,null,null,B.bVv,D.k)
B.aZ0=new C.cM(B.aIg,D.aS,null,null)
B.bvj=new C.ej(!0,B.aZ0,null)
B.do0=new C.dw(0,0,0,0,null,null,B.bvj,null)
B.ciO=w([Aa.xd,D.tR,D.xx],x.Z)
B.bV5=new C.b1(D.b8,D.aW,D.T,B.ciO,Aj.r_,null)
B.aH7=new C.u(null,null,null,null,null,B.bV5,D.k)
B.aZn=new C.cM(B.aH7,D.aS,null,null)
B.do3=new C.dw(0,0,0,0,null,null,B.aZn,null)
B.doE=new F.ru(y.K)
B.doF=new F.ru("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.doH=new F.ru("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dpA=new C.V(0,!1)
B.dsT=new C.V("accessibility","accessibility")
B.dth=new C.V("checks","checks")
B.dun=new C.ai3(!0,null)
B.duv=new C.V("metadata","metadata")
B.dyJ=new C.aH("root",null,null)
B.dzo=new C.d5([null,B.dyJ,"root","/"])
B.dBh=new A.Ou("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dBi=new A.Ou("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dBj=new A.Ou("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dBk=new A.Ou("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.apP=new A.Ou("PATTERN_TOO_LONG",0,"patternTooLong")
B.apT=new A.lj(null)
B.fed=new A.a0m(10,null)
B.e7D=new C.D("Ao vivo \xb7 encerrar",null,null,null,null,null,D.v,null,1,null,null)
B.b7u=new C.bQ(1,D.am,B.e7D,null)
B.cba=w([B.fed,D.Q,B.b7u],x.p)
B.dCP=new C.aV(D.G,D.d,D.J,D.j,null,D.i,null,0,B.cba,null)
B.aOV=new C.ht(2,null,null,null,null,B.od,null,null,null,null)
B.dJi=new C.ac(14,14,B.aOV,null)
B.e2M=new C.o(!0,B.od,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eer=new C.D("Carregando reda\xe7\xe3o do artigo\u2026",null,B.e2M,null,null,null,D.v,null,1,null,null)
B.b7C=new C.bQ(1,D.am,B.eer,null)
B.chU=w([B.dJi,D.Q,B.b7C],x.p)
B.dCX=new C.aV(D.G,D.d,D.e,D.j,null,D.i,null,0,B.chU,null)
B.ece=new C.D("Conectando\u2026",null,null,null,null,null,D.v,null,1,null,null)
B.b7i=new C.bQ(1,D.am,B.ece,null)
B.cg5=w([D.kk,D.Q,B.b7i],x.p)
B.aq0=new C.aV(D.G,D.d,D.J,D.j,null,D.i,null,0,B.cg5,null)
B.fee=new A.a0m(8,null)
B.ehL=new C.D("AO VIVO",null,Ab.Hl,null,null,null,null,null,null,null,null)
B.ceb=w([B.fee,D.aQ,B.ehL],x.p)
B.dDK=new C.aV(D.G,D.d,D.J,D.j,null,D.i,null,0,B.ceb,null)
B.d4a={icon:0,avatar:1}
B.dFo=new C.c9(B.d4a,2,x.M)
B.d3s={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dFr=new C.c9(B.d3s,14,x.M)
B.d5k={http:0,https:1,mailto:2,tel:3}
B.dFs=new C.c9(B.d5k,4,x.M)
B.d3W={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.zr=new C.c9(B.d3W,8,x.M)
B.d2f={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dFv=new C.c9(B.d2f,4,x.M)
B.d4b={id:0,component:1}
B.dFA=new C.c9(B.d4b,2,x.M)
B.d49={functionCallId:0,value:1,error:2}
B.dFF=new C.c9(B.d49,3,x.M)
B.d27={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dFI=new C.c9(B.d27,3,x.M)
B.d5m={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dFK=new C.c9(B.d5m,6,x.M)
B.d3p={surfaceId:0,path:1,value:2}
B.dFL=new C.c9(B.d3p,3,x.M)
B.d4X={surfaceId:0,components:1}
B.dFO=new C.c9(B.d4X,2,x.M)
B.d2l={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.Gj=new C.c9(B.d2l,19,x.M)
B.d3I={surfaceId:0,functionCallId:1,callFunction:2}
B.dFT=new C.c9(B.d3I,3,x.M)
B.d3R={code:0,message:1}
B.dFV=new C.c9(B.d3R,2,x.M)
B.d4w={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dFX=new C.c9(B.d4w,14,x.M)
B.dFY=new C.hy([B.t7,B.Il],C.H("hy<jN>"))
B.d4k={allOf:0,properties:1,required:2,description:3}
B.dFZ=new C.c9(B.d4k,4,x.M)
B.d2W={"@call":0,catalogId:1,args:2}
B.aqQ=new C.c9(B.d2W,3,x.M)
B.d40={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dG0=new C.c9(B.d40,5,x.M)
B.d2h={"@path":0,"@call":1}
B.Gk=new C.c9(B.d2h,2,x.M)
B.dG5=new C.c9(B.ak0,1,x.M)
B.dGe=new C.c9(D.cB,0,C.H("c9<P>"))
B.d2A={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dGg=new C.c9(B.d2A,7,x.M)
B.d3L={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dGj=new C.c9(B.d3L,4,x.M)
B.d3w={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dGl=new C.c9(B.d3w,9,x.M)
B.dGp=new C.c9(B.FG,1,x.M)
B.d4T={const:0,default:1,enum:2,examples:3}
B.dGq=new C.c9(B.d4T,4,x.M)
B.d39={callRendererFunction:0,agentFunctionResponse:1}
B.dGs=new C.c9(B.d39,2,x.M)
B.d2j={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dGw=new C.c9(B.d2j,21,x.M)
B.d4W={surfaceId:0}
B.dGz=new C.c9(B.d4W,1,x.M)
B.dGA=new C.hy(["__proto__","constructor","prototype"],C.H("hy<c>"))
B.d3G={theme:0,anyComponent:1,anyFunction:2}
B.aqW=new C.c9(B.d3G,3,x.M)
B.d4C={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dGE=new C.c9(B.d4C,4,x.M)
B.d46={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dGF=new C.c9(B.d46,9,x.M)
B.d2D={theme:0,styles:1,themeSchema:2}
B.dGI=new C.c9(B.d2D,3,x.M)
B.d2m={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dGL=new C.c9(B.d2m,15,x.M)
B.d3f={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dGP=new C.c9(B.d3f,2,x.M)
B.d43={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dGR=new C.c9(B.d43,4,x.M)
B.d2c={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dGS=new C.c9(B.d2c,4,x.M)
B.dIY=new C.ac(40,null,null,null)
B.btD=new C.a3(D.cN,20,D.a7,null,null,null)
B.dJ9=new C.ac(44,44,B.btD,null)
B.dJe=new C.ac(16,16,Av.Jm,null)
B.bqV=new C.a3(AJ.uz,14,D.f,null,null,null)
B.dJs=new C.ac(32,32,B.bqV,null)
B.btj=new C.a3(D.cN,16,D.c9,null,null,null)
B.dJz=new C.ac(32,32,B.btj,null)
B.bqD=new C.a3(Am.kZ,20,D.a7,null,null,null)
B.dJL=new C.ac(48,48,B.bqD,null)
B.ede=new C.D("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dKP=new C.eh(B.ede,null,null,null,null,null,null,null,null,null,null,null,null,D.a3,!1,null,null,null,D.r,null)
B.e9b=new C.D("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dL4=new C.eh(B.e9b,null,null,null,null,null,null,null,null,null,null,null,null,D.a3,!1,null,null,null,D.r,null)
B.as4=new A.ab5(0,"None")
B.GK=new A.ab5(1,"Alphabetic")
B.Rv=new A.ab5(2,"Numeric")
B.as9=new C.lM("preact-signals")
B.dLE=new C.lM("Intl.locale")
B.dM6=new A.bFX(0,"generateContent")
B.dNL=new C.bl("\u2022 ",null,null,D.a6,null,null,"",null,null,null,null)
B.dNO=new C.bl("",null,null,D.a6,null,null,null,null,null,null,null)
B.dQj=new C.o(!0,B.od,null,null,null,null,12,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dRS=new C.o(!0,D.f,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dTm=new C.o(!0,D.o,null,null,null,null,12,D.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.Ha=new C.o(!0,null,null,null,null,null,13,D.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dVH=new C.o(!0,D.em,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dVT=new C.o(!0,B.od,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.au3=new C.o(!0,B.od,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dWN=new C.o(!0,D.em,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dYY=new C.o(!0,D.a7,null,null,null,null,15,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dZ2=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,15,D.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_0=new C.o(!0,D.em,null,null,null,null,12,D.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_1=new C.o(!0,D.f,null,null,null,null,9,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_F=new C.o(!0,D.bs,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_R=new C.o(!0,D.c9,null,null,null,null,12,null,D.bw,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e0F=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,14,D.F,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e19=new C.o(!0,D.a0,null,null,null,null,11,D.F,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e2p=new C.o(!0,D.i4,null,null,null,null,12,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e2Q=new C.o(!0,D.f,null,null,null,null,16,D.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6L=new C.D("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.e7f=new C.D("Agora n\xe3o",null,A9.SE,null,null,null,null,null,null,null,null)
B.dPw=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,18,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e7J=new C.D("Professor ao vivo por IA",null,B.dPw,D.K,null,null,null,null,null,null,null)
B.e7Q=new C.D("Artigos mais estudados:",null,B.au3,null,null,null,null,null,null,null,null)
B.e9h=new C.D("TXT",null,null,null,null,null,null,null,null,null,null)
B.eb_=new C.D("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.atz,null,null,null,null,null,null,null,null)
B.dUm=new C.o(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecb=new C.D("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.dUm,null,null,null,null,null,null,null,null)
B.dSo=new C.o(!0,D.c9,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecF=new C.D("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.dSo,null,null,null,null,null,null,null,null)
B.dZC=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,20,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eeo=new C.D("Professor Jur\xeddico IA",null,B.dZC,D.K,null,null,null,null,null,null,null)
B.eey=new C.D("Aponte para o livro, slide ou caderno",null,Ao.mE,D.K,null,null,null,null,null,null,null)
B.dY7=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,16,D.F,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.O3,null,null,null)
B.eeC=new C.D("PROFESSOR",null,B.dY7,null,null,null,null,null,null,null,null)
B.dZv=new C.o(!0,D.a7,null,"PlusJakartaSans",null,null,16,D.F,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eeE=new C.D("Explica\xe7\xe3o salva",null,B.dZv,null,null,null,null,null,null,null,null)
B.efO=new C.D("Conversa pausada",null,A9.SE,D.K,null,null,null,null,null,null,null)
B.egd=new C.D("Alterar Artigo",null,AW.Ad,null,null,null,null,null,null,null,null)
B.dVj=new C.o(!0,D.c9,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.egr=new C.D("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.dVj,D.K,null,null,null,null,null,null,null)
B.egu=new C.D("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.eh0=new C.D("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.eh9=new C.D("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.eZq=C.cA("Hm")
B.eZF=C.cA("lj<@>")
B.eZT=C.cA("ZB<@>")
B.f__=C.cA("@")
B.f_g=new A.Qi("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.awA=new A.Qi("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.f_h=new A.Qi("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.f_i=new A.Qi("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.f_j=new A.Qi("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.awB=new A.Zl(!0,!0,!0,!1,null)
B.fgM=new A.Zl(!1,!1,!1,!1,null)
B.f_n=new A.Zl(!0,!0,!0,!0,null)
B.f_v=new A.hZ(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wk=new A.hZ(!0,null,null,null)
B.f0a=new C.F("professor-nova-conversa",x.O)
B.f2y=new C.F("professor-leis-busca",x.O)
B.f3I=new C.F("professor-personagem-central",x.O)
B.f5R=new C.F("professor-leis-artigo",x.O)
B.f67=new C.F("professor-menu-conversas",x.O)
B.f5=new A.aKy("failed")
B.nS=new A.aKy("pending")
B.fdM=new A.a09(!1,null)
B.fdN=new A.a09(!0,null)})();(function staticFields(){$.dRl=null
$.dRm=null
$.dRn=null
$.dRo=null
$.dDl=C.uo("_lastQuoRemDigits")
$.dDm=C.uo("_lastQuoRemUsed")
$.acV=C.uo("_lastRemUsed")
$.dDn=C.uo("_lastRem_nsh")
$.dTQ=null
$.hF=0
$.Mx=B.as4
$.dB1=C.I(x.N,C.H("atr"))
$.dVc=!1
$.dLQ=C.I(x.N,x.r)
$.dBP=C.I(x.N,C.H("pf<c?>"))
$.dNm=C.I(x.N,C.H("NK"))
$.dNn=C.I(x.N,C.H("a1n"))
$.dBQ=C.I(x.N,C.H("eHE"))
$.dMy=null
$.dMx=null
$.dTX=null
$.jq=0
$.jZ=0
$.eqH=null
$.kF=0
$.Fg=0
$.do1=0
$.dql=null
$.wj=0
$.aWa=0
$.n7=null
$.dtF=0
$.aoD=0
$.dWc=0
$.dWI=0
$.dqk=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eHS","uG",()=>A.ZN(0))
w($,"eHQ","SJ",()=>A.ZN(1))
w($,"eHR","e1f",()=>A.ZN(2))
w($,"eHO","dId",()=>$.SJ().mP(0))
w($,"eHM","dIc",()=>A.ZN(1e4))
v($,"eHP","e1e",()=>C.W("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"eHN","e1d",()=>C.awp(8))
w($,"eMh","e3T",()=>C.W("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"eLL","api",()=>C.W("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"eIV","e1Z",()=>C.W("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"eK2","dz7",()=>C.W("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"eLp","dzc",()=>C.W("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"eKv","dIE",()=>C.W("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"eIW","e2_",()=>C.W("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"eJA","e2r",()=>C.W('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"eMg","dzj",()=>C.W("^`*$",!0,!1,!1,!1))
w($,"eJc","ape",()=>C.W("^`+|`+$",!0,!1,!1,!1))
w($,"eIh","e1t",()=>C.W("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"eKt","e32",()=>C.W("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"eKz","dIG",()=>C.kP("partialResults"))
w($,"eLq","e3A",()=>C.kP("CatalogConfig.transformedCatalog"))
w($,"eIJ","e1P",()=>C.W("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"eJx","e2o",()=>C.W("~(?![01])",!0,!1,!1,!1))
w($,"eJt","e2k",()=>C.W("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"eJ6","e27",()=>C.W(y.F,!0,!1,!1,!1))
w($,"eJd","e2a",()=>C.W("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"eJ3","e26",()=>C.W("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"eLo","e3z",()=>C.W("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"eLA","e3I",()=>C.W("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"eDo","dHE",()=>{var u=J.x(A.aWG(B.bQ),"$defs")
u.toString
return x.G.a(u)})
w($,"eDn","aXl",()=>C.kP("read schemas"))
w($,"eDm","yK",()=>C.kP("inlined catalogDefRef nodes"))
w($,"eDM","a2f",()=>C.W("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"eDL","e_e",()=>C.W("~(?![01])",!0,!1,!1,!1))
w($,"eKs","e31",()=>C.W(y.F,!0,!1,!1,!1))
w($,"eLB","e3J",()=>C.W("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"eKf","e2R",()=>C.it("a2ui.EventNotifier"))
w($,"eJ9","dIq",()=>A.a1B(B.c4L))
w($,"eKn","e2Y",()=>A.dke($.dIq()))
w($,"eLz","dIS",()=>A.a1B(B.c6u))
w($,"eKp","e3_",()=>A.dke($.dIS()))
w($,"eLg","dIM",()=>A.a1B(B.c8G))
w($,"eKo","e2Z",()=>A.dke($.dIM()))
w($,"eJb","e29",()=>A.a1B(B.ccS))
w($,"eIR","dIm",()=>C.a4(["d",$.dIq(),"D",$.e2Y(),"w",$.dIS(),"W",$.e3_(),"s",$.dIM(),"S",$.e2Z()],x.N,C.H("L<fy>")))
w($,"eJ_","e23",()=>C.xa(null,null,x.N,C.H("a9c")))
w($,"eKR","e3g",()=>C.W("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"eKu","e33",()=>C.W("^\\d+$",!0,!1,!1,!1))
w($,"eLs","e3C",()=>C.W("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"eFQ","e0i",()=>C.W("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"eFP","e0h",()=>C.W("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"eKd","dIB",()=>C.it("a2ui_core.resolution"))
w($,"eDK","e_d",()=>C.W("^\\d+$",!0,!1,!1,!1))
w($,"eLi","dIO",()=>C.kP(null))
w($,"eKM","e3b",()=>C.kP(null))
w($,"eII","e1O",()=>C.kP(null))
w($,"eLh","dIN",()=>C.kP("a2ui.stringNumericArgs"))
w($,"eKe","e2P",()=>C.it("a2ui_core.resolution"))
w($,"eKX","e3j",()=>C.W("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"eKA","dIH",()=>C.W("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"eLw","e3F",()=>C.kP(null))
w($,"eKL","e3a",()=>C.W("^@([^@]|$)",!0,!1,!1,!1))
w($,"eG3","e0o",()=>C.W('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"eD7","dHC",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.e5u(t,C.a([A.tE(u,A.iS(B.cWH),u,"Checks that the value is not null, undefined, or empty.","required",u,B.pK),A.tE(u,A.iS(B.cWJ),u,"Checks that the value matches a regular expression string.","regex",u,B.pK),A.tE(u,A.iS(B.cVD),u,"Checks string or array length constraints.","length",u,B.pK),A.tE(u,A.iS(B.cVE),u,"Checks numeric range constraints.","numeric",u,B.pK),A.tE(u,A.iS(B.ajy),u,"Checks that the value is a valid email address.","email",u,B.pK),A.tE(u,A.iS(B.ajy),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.t8),A.tE(u,A.iS(B.cWN),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.t8),A.tE(u,A.iS(B.cWG),u,"Formats a number as a currency string.","formatCurrency",u,B.t8),A.tE(u,A.iS(B.cWM),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.t8),A.tE(u,A.iS(B.cWL),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.t8),A.tE(u,A.iS(B.cWI),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.nX),A.tE(u,A.iS(B.ajz),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.AF),A.tE(u,A.iS(B.ajz),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.AF),A.tE(u,A.iS(B.cWK),u,"Performs a logical NOT operation on a boolean value.","not",u,B.AF)],C.H("r<lg>")),A.esR("en-US",u))
return A.dKd(C.a([A.nV(u,u,"Text",A.iS(B.cRh)),A.nV(u,u,"Image",A.iS(B.cRd)),A.nV(u,u,"Icon",A.iS(B.cRe)),A.nV(u,u,"Video",A.iS(B.cRn)),A.nV(u,u,"AudioPlayer",A.iS(B.cR9)),A.nV(u,u,"Row",A.iS(B.cWY)),A.nV(u,u,"Column",A.iS(B.cWX)),A.nV(u,u,"List",A.iS(B.cRg)),A.nV(u,u,"Card",A.iS(B.cRq)),A.nV(u,u,"Tabs",A.iS(B.cRf)),A.nV(u,u,"Modal",A.iS(B.cRk)),A.nV(u,u,"Divider",A.iS(B.cRp)),A.nV(u,u,"Button",A.iS(B.cUD)),A.nV(u,u,"TextField",A.iS(B.cUF)),A.nV(u,u,"CheckBox",A.iS(B.cUE)),A.nV(u,u,"ChoicePicker",A.iS(B.cXT)),A.nV(u,u,"Slider",A.iS(B.cUC)),A.nV(u,u,"DateTimeInput",A.iS(B.cUB))],C.H("r<kM>")),B.cXf,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bQ,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"eD8","dZW",()=>A.a3r("Button",A.eto()))
w($,"eD9","dZX",()=>A.a3r("Card",A.etu()))
w($,"eDa","dZY",()=>A.a3r("Column",A.eu0()))
w($,"eDb","dZZ",()=>A.a3r("Divider",A.euW()))
w($,"eDc","e__",()=>A.a3r("Row",A.eBa()))
w($,"eDd","e_0",()=>A.a3r("Text",A.eBV()))
w($,"eIX","e20",()=>C.aBF(57345))
w($,"eIQ","e1V",()=>C.aBF(57352))
w($,"eJm","e2h",()=>C.W("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"eKF","e36",()=>C.W("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"eK5","e2M",()=>C.W("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"eJv","e2m",()=>C.a([new C.V(C.W("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.V(C.W("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.aVX(57346,57347)),new C.V(C.W("__(.+?)__",!0,!1,!1,!1),A.aVX(57346,57347)),new C.V(C.W("~~(.+?)~~",!0,!1,!1,!1),A.aVX(57350,57351)),new C.V(C.W("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.aVX(57348,57349)),new C.V(C.W("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.aVX(57348,57349))],C.H("r<+(a9c,+(c,c)?)>")))
w($,"eK6","e2N",()=>C.W("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"eKE","e35",()=>C.W("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"eKi","e2U",()=>C.W("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"eJp","e2j",()=>$.uG())
w($,"eJq","dz4",()=>A.dRi(10))
w($,"eDO","e_g",()=>C.W("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"eDP","dHG",()=>A.e7r(A.dRi(0),0))
w($,"eLu","e3D",()=>D.X.tI(D.aR,C.H("L<t>")))
v($,"eMf","dIZ",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a4(["af",A.ck(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.ck(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.ck(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.ck(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.ck("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.ck(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.ck(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.ck(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.ck(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.ck(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.ck("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.ck(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.ck(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.ck(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.ck(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.ck(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.ck(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.ck(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.ck(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.ck(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.ck(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.ck(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.ck(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.ck(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.ck(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.ck(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.ck(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.ck(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.ck(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.ck(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.ck(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.ck(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.ck(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.ck(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.ck(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.ck(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.ck(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.ck(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.ck(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.ck(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.ck("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.ck(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.ck(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.ck(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.ck(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.ck(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.ck(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.ck(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.ck(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.ck(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.ck(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.ck(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.ck(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.ck(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.ck(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.ck(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.ck(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.ck(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.ck(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.ck(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.ck(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.ck(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.ck(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.ck(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.ck(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.ck(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.ck("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.ck(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.ck(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.ck(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.ck(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.ck("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.ck(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.ck(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.ck(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.ck(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.ck(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.ck(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.ck(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.ck(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.ck(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.ck(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.ck(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.ck(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.ck("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.ck(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.ck(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.ck(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.ck(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.ck(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.ck(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.ck("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.ck(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.ck(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.ck(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.ck(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.ck(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.ck(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.ck(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.ck(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.ck(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.ck(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.ck(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.ck(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.ck(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.ck(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.ck(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.ck(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.ck(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.ck(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.ck(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.ck(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.ck(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.ck(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.ck(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.ck(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.ck(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.ck(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.ck(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.H("W5"))})
w($,"eLR","e3K",()=>C.a4(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"eLC","dIT",()=>48)
w($,"eMq","e3W",()=>{var u=x.N
return C.a4(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"eFZ","dyT",()=>C.a24(2,52))
w($,"eFY","e0k",()=>D.l.fP(C.a2_($.dyT())/C.a2_(10)))
w($,"eK7","dIA",()=>C.a2_(10))
w($,"eK8","e2O",()=>C.a2_(10))
w($,"eMj","dJ_",()=>C.a4(["en_ISO",A.lV(),"af",A.k1(),"am",A.SC(),"ar",A.dGS(),"ar_DZ",A.dGS(),"ar_EG",A.dGS(),"as",A.SC(),"az",A.k1(),"be",A.eyC(),"bg",A.k1(),"bm",A.qR(),"bn",A.SC(),"br",A.eyD(),"bs",A.dwG(),"ca",A.dwH(),"chr",A.k1(),"cs",A.dYt(),"cy",A.eyE(),"da",A.eyF(),"de",A.lV(),"de_AT",A.lV(),"de_CH",A.lV(),"el",A.k1(),"en",A.lV(),"en_AU",A.lV(),"en_CA",A.lV(),"en_GB",A.lV(),"en_IE",A.lV(),"en_IN",A.lV(),"en_MY",A.lV(),"en_NZ",A.lV(),"en_SG",A.lV(),"en_US",A.lV(),"en_ZA",A.lV(),"es",A.aX3(),"es_419",A.aX3(),"es_ES",A.aX3(),"es_MX",A.aX3(),"es_US",A.aX3(),"et",A.lV(),"eu",A.k1(),"fa",A.SC(),"fi",A.lV(),"fil",A.dYs(),"fr",A.dGT(),"fr_CA",A.dGT(),"fr_CH",A.dGT(),"fur",A.k1(),"ga",A.eyH(),"gl",A.lV(),"gsw",A.k1(),"gu",A.SC(),"haw",A.k1(),"he",A.dYu(),"hi",A.SC(),"hr",A.dwG(),"hu",A.k1(),"hy",A.eyG(),"id",A.qR(),"in",A.qR(),"is",A.eyI(),"it",A.dwH(),"it_CH",A.dwH(),"iw",A.dYu(),"ja",A.qR(),"ka",A.k1(),"kk",A.k1(),"km",A.qR(),"kn",A.SC(),"ko",A.qR(),"ky",A.k1(),"ln",A.dGR(),"lo",A.qR(),"lt",A.eyJ(),"lv",A.eyK(),"mg",A.dGR(),"mk",A.eyL(),"ml",A.k1(),"mn",A.k1(),"mr",A.k1(),"ms",A.qR(),"mt",A.eyN(),"my",A.qR(),"nb",A.k1(),"ne",A.k1(),"nl",A.lV(),"no",A.k1(),"no_NO",A.k1(),"nyn",A.k1(),"or",A.k1(),"pa",A.dGR(),"pl",A.eyO(),"ps",A.k1(),"pt",A.dYv(),"pt_BR",A.dYv(),"pt_PT",A.dwH(),"ro",A.eyM(),"ru",A.dYw(),"si",A.eyP(),"sk",A.dYt(),"sl",A.eyQ(),"sq",A.k1(),"sr",A.dwG(),"sr_Latn",A.dwG(),"sv",A.lV(),"sw",A.lV(),"ta",A.k1(),"te",A.k1(),"th",A.qR(),"tl",A.dYs(),"tr",A.k1(),"uk",A.dYw(),"ur",A.lV(),"uz",A.k1(),"vi",A.qR(),"zh",A.qR(),"zh_CN",A.qR(),"zh_HK",A.qR(),"zh_TW",A.qR(),"zu",A.SC(),"default",A.qR()],x.N,C.H("xs()")))
w($,"eM_","e3O",()=>C.a4(["date-time",new A.dt4(),"date",A.evD(),"time",A.evE(),"email",A.euY(),"ipv4",new A.dt5(),"ipv6",new A.dt6()],x.N,C.H("A(c)")))
w($,"eLT","aXJ",()=>D.k2.gJp())
w($,"eLU","e3M",()=>D.k2.gaPR(D.k2))})()};
(a=>{a["EYly9xqak/cKge+seuGHjKmee6U="]=a.current})($__dart_deferred_initializers__);